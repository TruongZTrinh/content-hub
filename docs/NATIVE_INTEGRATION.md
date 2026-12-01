# Android integration

Expo development client with DocumentPicker, FileSystem, Video, VideoThumbnails, Sharing, Clipboard, Linking and Notifications. Standard native sharing delegates temporary file grants and receiving-app selection to the OS. No custom Kotlin module is necessary until a verified platform limitation requires it.

Workflow: open publishing task → copy caption/share video → check the current TikTok account → paste caption and post manually → return → confirm that one task was published. Cancelling a share never marks it published.

Directory picking uses authorized native directory access and reads direct selected-directory files. Browser folder selection may include nested files. Keep files in managed app storage after import to avoid expired temporary picker grants.

Actual receiving-app behavior, biometric/device security and reminders require a physical phone. No connected Android device was available during initial implementation. If standard share fails with the installed TikTok version, evaluate the official Share Kit separately; do not implement simulated taps or automatic login. iOS is configured but cannot be built on Windows.


## V2
See MEDIA_ENGINE.md and IMPLEMENTATION_REPORT_V2.md for cancellation, managed-output preservation, native adapter capability limits and actual verification boundaries.
