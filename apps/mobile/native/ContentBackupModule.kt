package com.personal.contenthub.backup

import android.net.Uri
import com.facebook.react.bridge.*
import com.facebook.react.ReactPackage
import com.facebook.react.uimanager.ViewManager
import java.io.*
import java.nio.ByteBuffer
import java.nio.charset.CodingErrorAction
import java.security.MessageDigest
import java.util.UUID
import java.util.concurrent.Executors
import java.util.zip.*
import org.json.JSONArray
import org.json.JSONObject

/** Streaming, app-owned backup IO; JS validates the shared manifest before activation. */
class ContentBackupModule(private val context: ReactApplicationContext): ReactContextBaseJavaModule(context) {
  private val io=Executors.newSingleThreadExecutor()
  private val cache get()=File(context.cacheDir,"content-backups").apply { mkdirs() }.canonicalFile
  private val media get()=File(context.filesDir,"media").apply { mkdirs() }.canonicalFile
  private val stages=mutableMapOf<String,Stage>()
  private val assetLimit=250L*1024*1024
  private val totalLimit=1024L*1024*1024
  private val metadataLimit=10L*1024*1024
  private data class Stage(val directory:File,val manifest:JSONObject,val files:Map<String,File>,val createdAt:Long=System.currentTimeMillis(),var copied:List<File> = emptyList())
  override fun getName()="ContentBackup"
  private fun work(promise:Promise,block:()->Any?) { io.execute { try { expire();promise.resolve(block()) } catch(e:Exception){promise.reject("CONTENT_BACKUP",e.message,e)} } }
  private fun expire(){
    val cutoff=System.currentTimeMillis()-48L*60*60*1000
    // Never delete copied media on expiry: SQLite might already reference it.
    stages.filterValues { it.createdAt<cutoff }.keys.toList().forEach { token -> stages.remove(token)?.let { removeStage(it.directory) } }
    cache.listFiles()?.filter { it.lastModified()<cutoff && (it.name.matches(Regex("export-[a-f0-9-]+\\.zip"))||it.name.matches(Regex("stage-[a-f0-9-]+"))) }?.forEach { if(it.isDirectory)removeStage(it) else it.delete() }
  }
  private fun removeStage(directory:File){require(directory.canonicalFile.parentFile==cache&&directory.name.startsWith("stage-"));directory.deleteRecursively()}
  private fun parseJson(text:String):JSONObject{
    require(text.toByteArray(Charsets.UTF_8).size<=metadataLimit){"Backup metadata exceeds 10 MB."}
    var depth=0;var quoted=false;var escaped=false
    for(c in text){if(quoted){if(escaped)escaped=false else if(c=='\\')escaped=true else if(c=='"')quoted=false} else {if(c=='"')quoted=true else if(c=='{'||c=='['){depth++;require(depth<=64){"Backup metadata nesting is too deep."}} else if(c=='}'||c==']')depth--}}
    return JSONObject(text)
  }
  private fun managed(uri:String):File{
    val parsed=Uri.parse(uri);require(parsed.scheme=="file"){"Only managed media can be backed up."}
    val file=File(requireNotNull(parsed.path)).canonicalFile
    require(file.parentFile==media&&file.isFile&&file.name.matches(Regex("[a-zA-Z0-9_-]+\\.(mp4|mov|webp|png|jpe?g)",RegexOption.IGNORE_CASE))){"A media file is missing or outside managed storage. Relink it first."}
    return file
  }
  private fun digest(bytes:ByteArray)=bytes.joinToString(""){"%02x".format(it.toInt() and 255)}
  @ReactMethod fun create(libraryJson:String,descriptorsJson:String,promise:Promise)=work(promise){
    val library=parseJson(libraryJson);require(descriptorsJson.length<=2*1024*1024)
    val descriptors=JSONArray(descriptorsJson);require(descriptors.length()<=499){"Backup supports up to 499 media files including thumbnails."}
    val assets=JSONArray();val seen=mutableSetOf<String>();var total=0L
    val target=File(cache,"export-${UUID.randomUUID()}.zip")
    try {
      ZipOutputStream(BufferedOutputStream(FileOutputStream(target))).use { zip ->
        zip.setLevel(Deflater.NO_COMPRESSION)
        for(i in 0 until descriptors.length()){
          val descriptor=descriptors.getJSONObject(i);val id=descriptor.getString("id");require(seen.add(id)&&id.length<=4096)
          val source=managed(id);require(source.length()<=assetLimit){"A media file exceeds 250 MB."}
          val entry="media/${i.toString().padStart(6,'0')}.bin";val hash=MessageDigest.getInstance("SHA-256");var size=0L
          zip.putNextEntry(ZipEntry(entry))
          source.inputStream().buffered().use { input -> val buffer=ByteArray(65536);while(true){val n=input.read(buffer);if(n<0)break;size+=n;total+=n;require(size<=assetLimit&&total<=totalLimit){"Backup exceeds media size limits."};hash.update(buffer,0,n);zip.write(buffer,0,n)} }
          zip.closeEntry()
          assets.put(JSONObject().put("id",id).put("entry",entry).put("name",descriptor.getString("name")).put("mime",descriptor.getString("mime")).put("size",size).put("sha256",digest(hash.digest())))
        }
        val manifest=JSONObject().put("format","content-hub-backup").put("version",1).put("createdAt",java.text.SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",java.util.Locale.US).apply{timeZone=java.util.TimeZone.getTimeZone("UTC")}.format(java.util.Date())).put("library",library).put("assets",assets)
        val bytes=manifest.toString().toByteArray(Charsets.UTF_8);require(bytes.size<=metadataLimit){"Backup metadata exceeds 10 MB."}
        zip.putNextEntry(ZipEntry("manifest.json"));zip.write(bytes);zip.closeEntry()
      }
      Arguments.createMap().apply {putString("uri",Uri.fromFile(target).toString())}
    }catch(e:Exception){target.delete();throw e}
  }
  private class BoundedInput(input:InputStream,private val limit:Long):FilterInputStream(input){
    private var count=0L
    private fun add(n:Int){if(n>0){count+=n;require(count<=limit){"Archive exceeds the compressed-size limit."}}}
    override fun read():Int {val value=super.read();if(value>=0)add(1);return value}
    override fun read(b:ByteArray,off:Int,len:Int):Int {val n=`in`.read(b,off,len);add(n);return n}
  }
  @ReactMethod fun inspect(uri:String,promise:Promise)=work(promise){
    val parsed=Uri.parse(uri)
    val input=when(parsed.scheme){
      "content"->context.contentResolver.openInputStream(parsed)?:error("Cannot open the selected backup.")
      "file"->{val file=File(requireNotNull(parsed.path)).canonicalFile;require(file.path.startsWith(context.cacheDir.canonicalFile.path+File.separator)){"Choose the backup with the system file picker."};FileInputStream(file)}
      else->error("Choose a backup ZIP with the system file picker.")
    }
    val token=UUID.randomUUID().toString();val directory=File(cache,"stage-$token").apply{mkdirs()};val files=mutableMapOf<String,File>();val sizes=mutableMapOf<String,Long>();val hashes=mutableMapOf<String,String>();var manifestText:String?=null
    try{
      ZipInputStream(BufferedInputStream(BoundedInput(input,totalLimit+metadataLimit+1024*1024))).use { zip ->
        val names=mutableSetOf<String>();var total=0L
        while(true){
          val entry=zip.nextEntry?:break;val name=entry.name
          require(names.add(name)&&names.size<=501){"Duplicate or excessive archive entries."}
          if(entry.isDirectory){require(name=="media/"){"Unexpected archive directory."};zip.closeEntry();continue}
          require(name=="manifest.json"||name.matches(Regex("media/[0-9]{6}\\.bin"))){"Unsafe or unexpected archive path."}
          val isManifest=name=="manifest.json";val bound=if(isManifest)metadataLimit else assetLimit
          val output=if(isManifest)ByteArrayOutputStream() else FileOutputStream(File(directory,name.substringAfterLast('/')))
          val hash=MessageDigest.getInstance("SHA-256");var size=0L
          output.use { out ->val buffer=ByteArray(65536);while(true){val n=zip.read(buffer);if(n<0)break;size+=n;total+=n;require(size<=bound&&total<=totalLimit+metadataLimit){"Archive exceeds extraction limits."};hash.update(buffer,0,n);out.write(buffer,0,n)} }
          zip.closeEntry();require(entry.compressedSize>=0&&size.toDouble()/maxOf(1L,entry.compressedSize)<=200){"Archive exceeds compression-ratio limits."}
          if(isManifest){manifestText=Charsets.UTF_8.newDecoder().onMalformedInput(CodingErrorAction.REPORT).onUnmappableCharacter(CodingErrorAction.REPORT).decode(ByteBuffer.wrap((output as ByteArrayOutputStream).toByteArray())).toString()}
          else {require(files.size<499){"Too many media files."};files[name]=File(directory,name.substringAfterLast('/'));sizes[name]=size;hashes[name]=digest(hash.digest())}
        }
      }
      val manifest=parseJson(manifestText?:error("Missing backup manifest."));require(manifest.getString("format")=="content-hub-backup"&&manifest.getInt("version")==1){"Unsupported backup format."}
      val assets=manifest.getJSONArray("assets");require(assets.length()==files.size);val ids=mutableSetOf<String>();val entries=mutableSetOf<String>();var mediaBytes=0L
      for(i in 0 until assets.length()){
        val asset=assets.getJSONObject(i);val entry=asset.getString("entry");require(ids.add(asset.getString("id"))&&entries.add(entry)){"Duplicate media identifiers."}
        require(files.containsKey(entry)&&sizes[entry]==asset.getLong("size")&&hashes[entry]==asset.getString("sha256")){"Backup media failed its size or SHA-256 integrity check."};mediaBytes+=asset.getLong("size")
      }
      require(mediaBytes<=totalLimit){"Backup media exceeds 1 GB."}
      stages[token]=Stage(directory,manifest,files)
      Arguments.createMap().apply {putString("token",token);putString("manifest",manifestText)}
    }catch(e:Exception){try{input.close()}catch(_:Exception){};removeStage(directory);throw e}
  }
  @ReactMethod fun copyForRestore(token:String,promise:Promise)=work(promise){
    val stage=stages[token]?:error("Backup review expired. Choose the file again.");require(stage.copied.isEmpty()){"This backup has already been copied."}
    val created=mutableListOf<File>();val mapping=Arguments.createMap()
    try{
      val assets=stage.manifest.getJSONArray("assets")
      for(i in 0 until assets.length()){
        val asset=assets.getJSONObject(i);val candidate=asset.getString("name").substringAfterLast('.').lowercase();val ext=if(candidate in listOf("mp4","mov","webp","png","jpeg","jpg"))candidate else when(asset.getString("mime")){"image/png"->"png";"image/jpeg"->"jpg";"image/webp"->"webp";else->"mp4"}
        val target=File(media,"${UUID.randomUUID()}.$ext");require(target.createNewFile());created.add(target)
        requireNotNull(stage.files[asset.getString("entry")]).inputStream().use { input -> target.outputStream().use { output -> require(input.copyTo(output,65536)==asset.getLong("size")){"Restored media size changed."} } }
        mapping.putString(asset.getString("id"),Uri.fromFile(target).toString())
      }
      stage.copied=created.toList();mapping
    }catch(e:Exception){created.forEach{it.delete()};throw e}
  }
  @ReactMethod fun finishRestore(token:String,committed:Boolean,promise:Promise)=work(promise){
    stages.remove(token)?.let { stage -> if(!committed)stage.copied.forEach { file ->require(file.canonicalFile.parentFile==media);file.delete()};removeStage(stage.directory) };null
  }
}
class ContentBackupPackage:ReactPackage {
  override fun createNativeModules(context:ReactApplicationContext):List<NativeModule> = listOf(ContentBackupModule(context))
  override fun createViewManagers(context:ReactApplicationContext):List<ViewManager<*,*>> = emptyList()
}
