# Reference research and adoption decisions

Reviewed 2026-12-01. These are product/architecture references, not copied implementations.

| Primary source | Finding and decision |
| --- | --- |
| [King Post](https://github.com/KingAlexGilbert/king-post) | Local Android sharing to individual destination apps supports the existing OS sharesheet approach. Keep manual target-account verification and separate completion confirmation. |
| [CrossPost](https://github.com/SidImpact/CrossPost) | The public repository describes a local-first assisted publishing suite. Use the separation of preparation and publishing as a reference; its implementation was not imported. |
| [Social Media Manager](https://github.com/RolePlayingTech/social-media-manager) | Its documented queue is server based and uses platform APIs/OAuth. Retain per-destination tasks, but do not adopt its backend, token management or automatic publishing. |
| [Postiz](https://github.com/gitroomhq/postiz-app) | Scheduling and channel separation are useful concepts. No server infrastructure or AGPL source was copied into these apps. |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | Established demux/encode/filter implementation, used through a bounded browser adapter rather than custom video algorithms. |
| [FFmpeg.wasm overview](https://ffmpegwasm.netlify.app/docs/overview/) and [usage](https://ffmpegwasm.netlify.app/docs/getting-started/usage/) | Worker-based processing, with a self-hosted single-thread core. Avoid threaded deployment requirements and keep media local. |
| [Media3 Transformer](https://developer.android.com/media/media3/transformer/transformations) | Use native Android codecs for supported processing. Align 1.8.0 with Expo 55's installed expo-video instead of upgrading the shared native media stack blindly. |
| [Media3 encoder source](https://github.com/androidx/media/blob/1.8.0/libraries/transformer/src/main/java/androidx/media3/transformer/DefaultEncoderFactory.java) | Requested bitrate settings trigger encoding. No automatic upscaling is needed merely to force conversion. |

The latest Media3 release was checked against official release documentation. Compatibility with the installed Expo media stack takes priority over a newer version number. FFmpegKit/other bindings are not dependencies; no claim is made that an untested binding works with this Expo build.
