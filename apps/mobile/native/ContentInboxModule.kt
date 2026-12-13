package com.personal.contenthub.inbox

import android.app.Activity
import android.content.ClipData
import android.content.Intent
import android.net.Uri
import android.provider.DocumentsContract
import android.provider.OpenableColumns
import android.provider.MediaStore
import android.os.Build
import androidx.core.content.FileProvider
import com.facebook.react.bridge.*
import com.facebook.react.ReactPackage
import com.facebook.react.uimanager.ViewManager
import java.io.File
import java.util.UUID
import java.util.concurrent.Executors

class ContentInboxModule(private val context: ReactApplicationContext): ReactContextBaseJavaModule(context) {
  private val io = Executors.newSingleThreadExecutor()
  private var picker: Promise? = null
  private var mediaPicker: Promise? = null
  private var exportPicker: Promise? = null
  private var exportSource: String? = null
  private var incoming: Intent? = null
  private val resolver get() = context.contentResolver
  init {
    context.addActivityEventListener(object: BaseActivityEventListener() {
      override fun onActivityResult(activity: Activity, requestCode: Int, resultCode: Int, data: Intent?) {
        if (requestCode == 7243) {
          val promise = exportPicker ?: return
          val source = exportSource
          exportPicker = null; exportSource = null
          val target = data?.data
          if (resultCode != Activity.RESULT_OK || target == null) { promise.resolve(null); return }
          io.execute {
            try {
              require(target.scheme == "content") { "Choose a file using the system picker." }
              val file = managedVideo(requireNotNull(source))
              val output = requireNotNull(resolver.openOutputStream(target, "wt")) { "Cannot write the selected file." }
              output.use { stream ->
                file.inputStream().use { input ->
                  val buffer = ByteArray(65536); var copied = 0L
                  while (true) {
                    val count = input.read(buffer); if (count < 0) break
                    copied += count
                    require(copied <= 250L * 1024 * 1024) { "Video exceeds the export limit." }
                    stream.write(buffer, 0, count)
                  }
                }
              }
              promise.resolve(target.toString())
            } catch (e: Exception) {
              try { DocumentsContract.deleteDocument(resolver, target) } catch (_: Exception) {}
              promise.reject("SAVE_VIDEO_FAILED", "Could not save the video to the selected location.", e)
            }
          }
          return
        }
        if (requestCode == 7242) {
          val promise = mediaPicker ?: return; mediaPicker = null
          if (resultCode != Activity.RESULT_OK || data == null) { promise.resolve(Arguments.createArray()); return }
          io.execute {
            try {
              val uris = (listOfNotNull(data.data) + (0 until (data.clipData?.itemCount ?: 0)).mapNotNull { data.clipData?.getItemAt(it)?.uri }).distinct()
              promise.resolve(describe(uris))
            } catch(e: Exception) { promise.reject("MEDIA_PICKER", e.message, e) }
          }
          return
        }
        if (requestCode != 7241) return
        val promise = picker ?: return; picker = null
        val uri = data?.data
        if (resultCode != Activity.RESULT_OK || uri == null) { promise.resolve(null); return }
        try {
          resolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
          promise.resolve(Arguments.createMap().apply { putString("uri", uri.toString()); putString("name", DocumentsContract.getTreeDocumentId(uri).substringAfterLast('/').substringAfterLast(':')) })
        } catch(e: Exception) { promise.reject("FOLDER_PERMISSION", "Folder access could not be retained. Select another folder.", e) }
      }
      override fun onNewIntent(intent: Intent) { if (intent.action == Intent.ACTION_SEND || intent.action == Intent.ACTION_SEND_MULTIPLE) incoming = intent }
    })
  }
  override fun getName() = "ContentInbox"
  private fun managedVideo(value: String): File {
    val uri = Uri.parse(value)
    val root = File(context.filesDir, "media").canonicalFile
    val file = File(uri.path ?: "").canonicalFile
    require(uri.scheme == "file" && file.parentFile == root && file.isFile && file.extension.lowercase() == "mp4") { "Select an available video from the library." }
    require(file.length() in 1L..250L * 1024 * 1024) { "Video exceeds the export limit." }
    return file
  }
  @ReactMethod fun openVideo(value: String, promise: Promise) {
    try {
      val file = managedVideo(value)
      val uri = FileProvider.getUriForFile(context, context.packageName + ".inbox.files", file)
      val intent = Intent(Intent.ACTION_VIEW).apply {
        setDataAndType(uri, "video/mp4")
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        clipData = ClipData.newUri(resolver, "Content Hub video", uri)
      }
      val activity = context.currentActivity ?: error("Return to Content Hub to open the video.")
      activity.startActivity(Intent.createChooser(intent, "Open video with"))
      promise.resolve(null)
    } catch (e: Exception) { promise.reject("OPEN_VIDEO_FAILED", "Could not open the video. Install an app that supports MP4 videos.", e) }
  }
  @ReactMethod fun saveVideo(value: String, name: String, promise: Promise) {
    val activity = context.currentActivity
    if (activity == null || exportPicker != null) { promise.reject("PICKER_BUSY", "Return to Content Hub and try again."); return }
    try {
      managedVideo(value)
      require(name.length in 1..120 && !name.contains('/') && !name.contains('\\') && name.endsWith(".mp4")) { "Invalid video filename." }
      exportPicker = promise; exportSource = value
      val intent = Intent(Intent.ACTION_CREATE_DOCUMENT).apply {
        addCategory(Intent.CATEGORY_OPENABLE); type = "video/mp4"
        putExtra(Intent.EXTRA_TITLE, name)
        addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
      }
      activity.startActivityForResult(intent, 7243)
    } catch (e: Exception) { exportPicker = null; exportSource = null; promise.reject("SAVE_VIDEO_FAILED", e.message, e) }
  }
  private fun describe(uris: List<Uri>): WritableArray {
    require(uris.size <= 500) { "Select at most 500 files." }
    var total = 0L
    val result = Arguments.createArray()
    for(uri in uris) {
      require(uri.scheme == "content") { "Select media using content URIs." }
      val cursor = resolver.query(uri,arrayOf(OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE),null,null,null) ?: error("Media is unavailable. Select it again.")
      cursor.use { c -> if(c.moveToFirst()) {
        val size = if(c.isNull(1)) 0L else c.getLong(1); total += size
        require(size <= 250L*1024*1024 && total <= 1024L*1024*1024) { "Selected media exceeds import limits." }
        result.pushMap(Arguments.createMap().apply { putString("uri",uri.toString()); putString("name",c.getString(0) ?: "unnamed"); putDouble("size",size.toDouble()); putDouble("modified",0.0) })
      } }
    }
    return result
  }
  @ReactMethod fun pickMedia(promise: Promise) {
    val activity = context.currentActivity
    if(activity == null || mediaPicker != null || picker != null) { promise.reject("PICKER_BUSY","Return to Content Hub and try again."); return }
    mediaPicker = promise
    try {
      val intent = if(Build.VERSION.SDK_INT >= 33) Intent(MediaStore.ACTION_PICK_IMAGES).apply { putExtra(MediaStore.EXTRA_PICK_IMAGES_MAX,100) }
        else Intent(Intent.ACTION_OPEN_DOCUMENT).apply { type="*/*"; addCategory(Intent.CATEGORY_OPENABLE); putExtra(Intent.EXTRA_MIME_TYPES,arrayOf("image/*","video/*"));putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true) }
      activity.startActivityForResult(intent,7242)
    } catch(e: Exception) {mediaPicker=null;promise.reject("MEDIA_PICKER",e.message,e)}
  }
  @ReactMethod fun pickFolder(promise: Promise) {
    val activity = context.currentActivity
    if (activity == null || picker != null) { promise.reject("PICKER_BUSY", "Return to Content Hub and try again."); return }
    picker = promise
    try { activity.startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT_TREE).apply { addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION or Intent.FLAG_GRANT_PREFIX_URI_PERMISSION) }, 7241) }
    catch(e: Exception) { picker = null; promise.reject("FOLDER_PICKER", e.message, e) }
  }
  @ReactMethod fun releaseFolder(value: String, promise: Promise) {
    try { resolver.releasePersistableUriPermission(Uri.parse(value), Intent.FLAG_GRANT_READ_URI_PERMISSION); promise.resolve(null) }
    catch (_: SecurityException) { promise.resolve(null) }
  }
  @ReactMethod fun scan(value: String, promise: Promise) { io.execute {
    try {
      val tree = Uri.parse(value)
      require(resolver.persistedUriPermissions.any { it.uri == tree && it.isReadPermission }) { "Folder permission was revoked. Remove and select this source again." }
      val result = Arguments.createArray(); var total = 0L; var count = 0
      val visited = mutableSetOf<String>()
      fun visit(id: String, prefix: String, depth: Int) {
        require(depth <= 12 && visited.add(id)) { "Folder is too deep or contains a cycle." }
        val uri = DocumentsContract.buildChildDocumentsUriUsingTree(tree, id)
        val columns = arrayOf(DocumentsContract.Document.COLUMN_DOCUMENT_ID, DocumentsContract.Document.COLUMN_DISPLAY_NAME, DocumentsContract.Document.COLUMN_MIME_TYPE, DocumentsContract.Document.COLUMN_SIZE, DocumentsContract.Document.COLUMN_LAST_MODIFIED)
        val cursor = resolver.query(uri, columns, null, null, null) ?: error("Folder is unavailable. Select it again.")
        cursor.use { c -> while(c.moveToNext()) {
          require(++count <= 2000) { "Source contains too many entries. Select a smaller folder." }
          val childId = c.getString(0); val name = c.getString(1) ?: "unnamed"; val mime = c.getString(2)
          val path = if(prefix.isEmpty()) name else "$prefix/$name"
          if (mime == DocumentsContract.Document.MIME_TYPE_DIR) visit(childId, path, depth + 1)
          else if (Regex("(?i).*\\.(mp4|mov|jpe?g|png|webp|docx|txt|md)$").matches(name)) {
            val size = if(c.isNull(3)) 0L else c.getLong(3); total += size
            require(result.size() < 500 && size <= 250L*1024*1024 && total <= 1024L*1024*1024) { "Source exceeds 500 files, 250 MB/file or 1 GB. Select a smaller folder." }
            result.pushMap(Arguments.createMap().apply { putString("uri", DocumentsContract.buildDocumentUriUsingTree(tree, childId).toString()); putString("name", path); putDouble("size", size.toDouble()); putDouble("modified", if(c.isNull(4)) 0.0 else c.getLong(4).toDouble()) })
          }
        } }
      }
      visit(DocumentsContract.getTreeDocumentId(tree), "", 0); promise.resolve(result)
    } catch(e: Exception) { promise.reject("SCAN_FAILED", e.message, e) }
  } }
  /** Stage only granted document URIs; bounded streaming never loads a whole video in Kotlin. */
  @ReactMethod fun stage(value: String, filename: String, promise: Promise) { io.execute {
    var target: File? = null
    try {
      val uri = Uri.parse(value); require(uri.scheme == "content") { "Only granted document URIs can be imported." }
      val ext = filename.substringAfterLast('.').lowercase(); require(ext in listOf("mp4","mov","jpg","jpeg","png","webp","docx","txt","md")) { "Unsupported file type." }
      val root = File(context.cacheDir, "inbox").apply { mkdirs() }
      target = File(root, "${UUID.randomUUID()}.$ext")
      val maximum = if(ext in listOf("docx","txt","md")) 10L*1024*1024 else 250L*1024*1024
      resolver.openInputStream(uri)?.use { input -> target.outputStream().use { output ->
        val buffer = ByteArray(65536); var total = 0L
        while(true) { val size = input.read(buffer); if(size < 0) break; total += size; require(total <= maximum) { "File exceeds import limits." }; output.write(buffer,0,size) }
      } } ?: error("File is no longer available.")
      promise.resolve(Uri.fromFile(target).toString())
    } catch(e: Exception) { target?.delete(); promise.reject("READ_FAILED", e.message, e) }
  } }
  @Suppress("DEPRECATION")
  @ReactMethod fun takeIncoming(promise: Promise) {
    try {
      val intent = incoming ?: context.currentActivity?.intent
      val result = Arguments.createArray()
      if (intent?.action == Intent.ACTION_SEND || intent?.action == Intent.ACTION_SEND_MULTIPLE) {
        val uris = if(intent.action == Intent.ACTION_SEND_MULTIPLE) intent.getParcelableArrayListExtra<Uri>(Intent.EXTRA_STREAM).orEmpty() else listOfNotNull(intent.getParcelableExtra<Uri>(Intent.EXTRA_STREAM))
        val all = (uris + (0 until (intent.clipData?.itemCount ?: 0)).mapNotNull { intent.clipData?.getItemAt(it)?.uri }).distinct()
        require(all.size <= 500) { "Share at most 500 files." }
        var total = 0L
        for (uri in all) {
          require(uri.scheme == "content") { "Share documents using content URIs." }
          resolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE), null, null, null)?.use { c -> if(c.moveToFirst()) {
            val size = if(c.isNull(1)) 0L else c.getLong(1); total += size
            require(size <= 250L*1024*1024 && total <= 1024L*1024*1024) { "Shared files exceed import limits." }
            result.pushMap(Arguments.createMap().apply { putString("uri",uri.toString()); putString("name",c.getString(0) ?: "unnamed"); putDouble("size",size.toDouble()); putDouble("modified",0.0) })
          } }
        }
        // URI permissions remain with the activity until staging completes.
        incoming = null; intent.action = Intent.ACTION_MAIN
      }
      promise.resolve(result)
    } catch(e: Exception) { promise.reject("INCOMING_SHARE", e.message, e) }
  }
  @ReactMethod fun share(values: ReadableArray, promise: Promise) {
    try {
      val root = File(context.filesDir,"media").canonicalFile
      require(values.size() in 1..100) { "Choose between 1 and 100 media assets." }
      val uris = ArrayList<Uri>(); val types = mutableSetOf<String>()
      for(i in 0 until values.size()) {
        val uri = Uri.parse(values.getString(i)); val file = File(uri.path ?: "").canonicalFile
        require(uri.scheme == "file" && file.parentFile == root && file.isFile) { "Relink the missing media before sharing." }
        val video = file.extension.lowercase() in listOf("mp4","mov")
        require(video || file.extension.lowercase() in listOf("jpg","jpeg","png","webp")) { "Unsupported media." }
        types.add(if(video) "video/*" else "image/*")
        uris.add(FileProvider.getUriForFile(context, context.packageName + ".inbox.files", file))
      }
      require(types.size == 1) { "Share videos and photos separately." }
      val send = Intent(if(uris.size == 1) Intent.ACTION_SEND else Intent.ACTION_SEND_MULTIPLE).apply {
        type = types.first(); addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        if(uris.size == 1) putExtra(Intent.EXTRA_STREAM,uris[0]) else putParcelableArrayListExtra(Intent.EXTRA_STREAM,uris)
        clipData = ClipData.newUri(resolver,"Content Hub media",uris[0]).apply { uris.drop(1).forEach { addItem(ClipData.Item(it)) } }
      }
      val activity = context.currentActivity ?: error("Return to Content Hub before sharing.")
      activity.startActivity(Intent.createChooser(send,"Verify your target account, paste caption, then publish")); promise.resolve(null)
    } catch(e: Exception) { promise.reject("SHARE_FAILED", e.message, e) }
  }
}
class ContentInboxPackage: ReactPackage {
  override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> = listOf(ContentInboxModule(context))
  override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*,*>> = emptyList()
}
