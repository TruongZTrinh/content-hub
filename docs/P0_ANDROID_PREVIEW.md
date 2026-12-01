# Android P0 preview installation

Artifact: `artifacts/android/content-hub-p0-0.3.0-preview-arm64.apk`.

This arm64 release-variant APK includes its JavaScript bundle and runs without Metro or a desktop server. It uses the repository's existing development signing key; owner production signing and device acceptance remain separate. See `android-p0-artifact.json` for the exact hash and package.

## Install

Keep a metadata backup and retain original media before upgrading. V3 data is rejected by older clients. Do not uninstall an existing app to resolve a signing conflict: uninstalling removes its local database and managed media.

Transfer the APK to an Android arm64 phone and open it using the device's normal APK installation flow, or connect an authorized development device and run:

```powershell
adb install -r artifacts/android/content-hub-p0-0.3.0-preview-arm64.apk
```

The `-r` option requests an update while retaining data; matching signing certificates are still required. No phone was available during this implementation, so this installation command has not been run on the target Redmi.

## First workflow

1. Create your channels. Configure language, folder mappings and classification keywords as needed.
2. In Smart Inbox, select **Connect folder**. Choose a normal ContentHub subfolder through Android's document picker. Modern Android may prevent choosing the Downloads root.
3. Open **Manage sources** and map the selected folder to a channel, or leave it to configurable rules.
4. Put matching media and DOCX/TXT/Markdown files in that folder. Numbered photos such as `post_01.jpg`, `post_02.jpg`, `post.txt` form an ordered carousel.
5. Use **Scan now**, or leave and return to the app. Inspect source errors under **Manage sources**. Very recent or empty downloads wait for a later scan.
6. Review captions, credits, order and the target channel. Unclassified content stays available for manual assignment in details.
7. Use the publishing queue to copy text and share media, verify your active social account and post manually. Return and explicitly confirm that channel's task.

The system photo/video picker and **Share to Content Hub** are additional intake paths. One incoming multi-photo selection becomes a draft carousel when no competing captions are present. Caption-free drafts need review before publishing.

If a target app rejects sharing, copy the publishing text and select the original files manually from their accessible source folder. The queue also opens the channel's platform/profile. Sharing or opening a platform never proves publication.

## Device acceptance checklist

- Photo, video and ordered carousel import; incoming shares while closed and already running.
- Persistent folder access across restart, foreground resume and revoked permissions.
- New files, delayed caption, changed source, duplicates and source images moved/deleted.
- Image ordering, replacement, removal, full-size preview and caption/credit retention.
- Copy/share to the installed TikTok version, cancellation, unsupported multiple images and active-account verification.
- Independent confirmation/history per channel; originals and previous publications retained.
- Native light/dark appearance, 48dp controls, TalkBack, large text, safe areas and keyboard avoidance.

## Synthetic demonstration plan

Use a new test library and generated media with a caption credited to a synthetic creator. Record: source setup → files detected → caption arrives later → rule suggestion/review → reorder photos → copy/share → cancel once → share again → return and manually confirm. Do not record real account credentials, private media or personal notifications. A video has not been recorded during this run.
