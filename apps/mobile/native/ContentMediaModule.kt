package com.personal.contenthub.media

import android.media.MediaExtractor
import android.media.MediaFormat
import android.media.MediaMetadataRetriever
import android.net.Uri
import android.os.Handler
import android.os.Looper
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.common.util.UnstableApi
import androidx.media3.effect.Presentation
import androidx.media3.transformer.*
import com.facebook.react.bridge.*
import com.facebook.react.ReactPackage
import com.facebook.react.uimanager.ViewManager
import java.io.File
import java.util.concurrent.atomic.AtomicInteger
import java.util.UUID
import java.util.concurrent.Executors

@UnstableApi
class ContentMediaModule(private val context: ReactApplicationContext): ReactContextBaseJavaModule(context) {
  private val main = Handler(Looper.getMainLooper())
  private val io = Executors.newSingleThreadExecutor()
  private val cancelGeneration = AtomicInteger(0)
  private var transformer: Transformer? = null
  private var pending: Promise? = null
  private var output: File? = null
  override fun getName() = "ContentMedia"
  private fun owned(uri: String): File {
    val root = File(context.filesDir, "media").canonicalFile
    val file = File(Uri.parse(uri).path ?: "").canonicalFile
    require(Uri.parse(uri).scheme == "file" && file.parentFile == root && file.extension.lowercase() == "mp4" && file.isFile) { "Select an imported MP4 from the managed library." }
    require(file.length() <= 250L * 1024 * 1024) { "Native processing supports files up to 250 MB." }
    return file
  }
  @ReactMethod fun inspect(uri: String, promise: Promise) {
    io.execute {
      val retriever = MediaMetadataRetriever()
      val extractor = MediaExtractor()
      try {
        val file = owned(uri); retriever.setDataSource(file.path); extractor.setDataSource(file.path)
        val result = Arguments.createMap()
        fun number(key: Int) = retriever.extractMetadata(key)?.toDoubleOrNull() ?: 0.0
        result.putDouble("duration", number(MediaMetadataRetriever.METADATA_KEY_DURATION) / 1000)
        result.putDouble("width", number(MediaMetadataRetriever.METADATA_KEY_VIDEO_WIDTH))
        result.putDouble("height", number(MediaMetadataRetriever.METADATA_KEY_VIDEO_HEIGHT))
        result.putDouble("bitrate", number(MediaMetadataRetriever.METADATA_KEY_BITRATE))
        result.putDouble("size", file.length().toDouble()); result.putString("format", "MP4")
        result.putString("frameRate", retriever.extractMetadata(MediaMetadataRetriever.METADATA_KEY_CAPTURE_FRAMERATE) ?: "Unknown")
        result.putString("videoCodec", "Unknown"); result.putString("audioCodec", "None")
        result.putInt("audioChannels", 0); result.putInt("sampleRate", 0)
        for (i in 0 until extractor.trackCount) {
          val f = extractor.getTrackFormat(i); val mime = f.getString(MediaFormat.KEY_MIME) ?: ""
          if (mime.startsWith("video/")) { result.putString("videoCodec", mime); if(f.containsKey(MediaFormat.KEY_FRAME_RATE)) result.putString("frameRate", f.getInteger(MediaFormat.KEY_FRAME_RATE).toString()) }
          if (mime.startsWith("audio/")) { result.putString("audioCodec", mime); if(f.containsKey(MediaFormat.KEY_CHANNEL_COUNT)) result.putInt("audioChannels", f.getInteger(MediaFormat.KEY_CHANNEL_COUNT)); if(f.containsKey(MediaFormat.KEY_SAMPLE_RATE)) result.putInt("sampleRate", f.getInteger(MediaFormat.KEY_SAMPLE_RATE)) }
        }
        result.putMap("tags", Arguments.createMap()); promise.resolve(result)
      } catch (e: Exception) { promise.reject("INSPECT_FAILED", e.message, e) }
      finally { retriever.release(); extractor.release() }
    }
  }
  @ReactMethod fun process(uri: String, preset: String, height: Int, start: Double, end: Double, mute: Boolean, promise: Promise) {
    val generation = cancelGeneration.get()
    io.execute {
      try {
        val input = owned(uri)
        val tracks = MediaExtractor()
        try { tracks.setDataSource(input.path); for(i in 0 until tracks.trackCount) { val mime = tracks.getTrackFormat(i).getString(MediaFormat.KEY_MIME) ?: ""; require(mime.startsWith("video/") || mime.startsWith("audio/")) { "This video contains extra subtitle/data tracks. Keep the original or use the web processor." } } } finally { tracks.release() }
        val tags = MediaMetadataRetriever()
        try { tags.setDataSource(input.path); require(listOf(MediaMetadataRetriever.METADATA_KEY_AUTHOR, MediaMetadataRetriever.METADATA_KEY_WRITER, MediaMetadataRetriever.METADATA_KEY_ARTIST).all { tags.extractMetadata(it).isNullOrBlank() }) { "Embedded author metadata requires the web processor or original file." } } finally { tags.release() }
        input.inputStream().use { stream ->
          val buffer = ByteArray(65536); var carry = ""; var count = stream.read(buffer)
          while(count > 0) { require(generation == cancelGeneration.get()) { "Cancelled. Original preserved." }; val text = carry + String(buffer, 0, count, Charsets.ISO_8859_1); require(!Regex("c2pa|jumb|contentauth|cprt|©cpy|©ART", RegexOption.IGNORE_CASE).containsMatchIn(text)) { "Embedded rights or provenance metadata requires the original file or a compatible preservation tool." }; carry = text.takeLast(16); count = stream.read(buffer) }
        }
        main.post {
          if(generation != cancelGeneration.get()) { promise.reject("CANCELLED", "Cancelled. Original preserved."); return@post }
          if(transformer != null) { promise.reject("BUSY", "Another video is processing."); return@post }
      try {
        check(transformer == null) { "Another video is processing." }
        val input = owned(uri)
        require(preset in listOf("remux", "compatible", "compact"))
        require(height in listOf(0, 480, 720, 1080) && start.isFinite() && end.isFinite() && start >= 0 && (end == 0.0 || end > start))
        val destination = File(input.parentFile, "${UUID.randomUUID()}.mp4")
        output = destination; pending = promise
        val clipping = MediaItem.ClippingConfiguration.Builder().setStartPositionMs((start * 1000).toLong())
        if (end > 0) clipping.setEndPositionMs((end * 1000).toLong())
        val item = MediaItem.Builder().setUri(Uri.fromFile(input)).setClippingConfiguration(clipping.build()).build()
        val edited = EditedMediaItem.Builder(item).setRemoveAudio(mute)
        if (height > 0) edited.setEffects(Effects(emptyList(), listOf(Presentation.createForHeight(height))))
        val builder = Transformer.Builder(context).addListener(object: Transformer.Listener {
          override fun onCompleted(composition: Composition, result: ExportResult) { val p = pending; pending = null; transformer = null; output = null; p?.resolve(Uri.fromFile(destination).toString()) }
          override fun onError(composition: Composition, result: ExportResult, exception: ExportException) { destination.delete(); val p = pending; pending = null; transformer = null; output = null; p?.reject("EXPORT_FAILED", "Video processing failed. Your original is preserved.", exception) }
        })
        if (preset != "remux") {
          builder.setVideoMimeType(MimeTypes.VIDEO_H264).setAudioMimeType(MimeTypes.AUDIO_AAC)
          builder.setEncoderFactory(DefaultEncoderFactory.Builder(context).setRequestedVideoEncoderSettings(VideoEncoderSettings.Builder().setBitrate(if(preset == "compact") 2_000_000 else 6_000_000).build()).build())
          // Non-default encoder settings force encoding without changing dimensions.
        }
        transformer = builder.build(); transformer!!.start(edited.build(), destination.path)
      } catch (e: Exception) { transformer?.cancel(); transformer = null; pending = null; output?.delete(); output = null; promise.reject("EXPORT_FAILED", e.message, e) }
        }
      } catch(e: Exception) { promise.reject("EXPORT_FAILED", e.message, e) }
    }
  }
  @ReactMethod fun progress(promise: Promise) { main.post { val holder = ProgressHolder(); val state = transformer?.getProgress(holder); promise.resolve(if(state == Transformer.PROGRESS_STATE_AVAILABLE) holder.progress / 100.0 else -1.0) } }
  @ReactMethod fun cancel() { cancelGeneration.incrementAndGet(); main.post { transformer?.cancel(); transformer = null; output?.delete(); output = null; pending?.reject("CANCELLED", "Cancelled. Original preserved."); pending = null } }
  override fun invalidate() { cancelGeneration.incrementAndGet(); main.post { transformer?.cancel(); output?.delete(); transformer = null; pending = null }; io.shutdown(); super.invalidate() }
}
class ContentMediaPackage: ReactPackage {
  override fun createNativeModules(context: ReactApplicationContext): List<NativeModule> = listOf(ContentMediaModule(context))
  override fun createViewManagers(context: ReactApplicationContext): List<ViewManager<*, *>> = emptyList()
}
