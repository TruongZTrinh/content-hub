# Local media engine

Shared ProcessingOptions/MediaInspection/MediaProcessor contracts and bounded FFmpeg arguments live in packages/core/src/media-engine.ts. Web and Android adapters have explicit capability differences; see IMPLEMENTATION_REPORT_V2.md. There is no arbitrary command textbox, shell execution, remote URL input or server processing.

Browser jobs use disposable workers and an in-memory virtual filesystem. Each input is capped at 128 MB; the queue has at most 20 session jobs and replacement audio is capped at 20 MB. Temporary worker files disappear on completion/cancellation/timeout. Object URLs are revoked when clearing jobs or unmounting. Explicit Save copy creates separate managed assets atomically with metadata, never replacing originals. Keep the tab open until outputs are saved/downloaded. Refresh/unload warns about unfinished/unsaved work.

Android validates owned MP4 paths in both TypeScript and Kotlin. Preparation runs on a serial executor; export uses Media3's application looper, with polled actual progress and cancel generation protection. Cancel/error deletes unfinished outputs; unsaved studio outputs are cleaned on close. Interrupted-app orphan files can be removed through existing storage cleanup. Queue state does not resume across process death. Native codecs can differ by phone; compilation does not verify their output.

Fast remux avoids re-encoding; cuts may follow keyframes. Encoding enables exact cuts, padding/resize, audio/visual effects. Compression does not guarantee a smaller result for every already compressed source. Known provenance markers cause conservative refusal; detection is heuristic. Rights/credit and required disclosure data must be checked in every output; original files remain available.
