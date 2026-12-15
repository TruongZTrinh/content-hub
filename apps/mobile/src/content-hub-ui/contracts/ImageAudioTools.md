# ImageAudioTools
Original: `reference/stitch-export/image_audio_tools/code.html`
Native: `src/screens/ImageAudioTools.tsx`

## Actions and fields

| Node ID | Label | Suggested destination | Kind |
|---|---|---|---|
| ImageAudioTools/header.1.1 | Back to MediaTools | MediaTools | press |
| ImageAudioTools/theme-toggle | Toggle color theme | Host operation / UI state | press |
| ImageAudioTools/tab-image | Image Tools | Host operation / UI state | press |
| ImageAudioTools/tab-audio | Audio Tools | Host operation / UI state | press |
| ImageAudioTools/main.2.1.2.1.2.1 | 4:5 | Host operation / UI state | press |
| ImageAudioTools/main.2.1.2.1.2.2 | 9:16 | Host operation / UI state | press |
| ImageAudioTools/main.2.1.2.1.2.3 | 1:1 | Host operation / UI state | press |
| ImageAudioTools/main.2.1.2.2.2 | Strip EXIF & GPS Metadata Remove camera & location tags | Host operation / UI state | choice |
| ImageAudioTools/main.2.2 | Export 4 Optimized Photos | ExportResult | press |
| ImageAudioTools/main.3.1.2.1 | MP3 320k | Host operation / UI state | press |
| ImageAudioTools/main.3.1.2.2 | M4A / AAC | Host operation / UI state | press |
| ImageAudioTools/main.3.1.2.3 | WAV | Host operation / UI state | press |
| ImageAudioTools/main.3.1.3.2 | Normalize Loudness (-14 LUFS) Balance voiceover & background | Host operation / UI state | choice |
| ImageAudioTools/main.3.2 | Extract Audio Track | ExportResult | press |

## Text / data binding IDs

These values are reference fixtures only. Audit static UI labels; bind real records or replace whole groups via `NodeBinding.render`.

| Node ID | Reference text |
|---|---|
| `ImageAudioTools/header.1.2.1` | Image & Audio Tools |
| `ImageAudioTools/header.1.2.2` | LOCAL PROCESSING |
| `ImageAudioTools/main.1.1.1` | Image Tools |
| `ImageAudioTools/main.1.2.1` | Audio Tools |
| `ImageAudioTools/main.2.1.1.2` | 4000×5000 · 6.2 MB |
| `ImageAudioTools/main.2.1.2.1.1` | Aspect Ratio |
| `ImageAudioTools/main.2.1.2.1.2.1.1` | 4:5 |
| `ImageAudioTools/main.2.1.2.1.2.2.1` | 9:16 |
| `ImageAudioTools/main.2.1.2.1.2.3.1` | 1:1 |
| `ImageAudioTools/main.2.1.2.2.1.1` | Strip EXIF & GPS Metadata |
| `ImageAudioTools/main.2.1.2.2.1.2` | Remove camera & location tags |
| `ImageAudioTools/main.2.2.2` | Export 4 Optimized Photos |
| `ImageAudioTools/main.3.1.1.2.1` | Saigon_Vlog_02.mp4 |
| `ImageAudioTools/main.3.1.1.2.2` | AAC 48kHz · Stereo · 01:12 |
| `ImageAudioTools/main.3.1.2.1.1` | MP3 320k |
| `ImageAudioTools/main.3.1.2.2.1` | M4A / AAC |
| `ImageAudioTools/main.3.1.2.3.1` | WAV |
| `ImageAudioTools/main.3.1.3.1.1` | Normalize Loudness (-14 LUFS) |
| `ImageAudioTools/main.3.1.3.1.2` | Balance voiceover & background |
| `ImageAudioTools/main.3.2.2` | Extract Audio Track |

## Section replacement anchors

Use a parent binding to replace sample collections with actual data-driven rows (including empty/error states).

| Node ID | HTML element |
|---|---|
| `ImageAudioTools/main` | main |
| `ImageAudioTools/main.1` | div |
| `ImageAudioTools/panel-image` | section |
| `ImageAudioTools/main.2.1` | article |
| `ImageAudioTools/main.2.2` | a |
| `ImageAudioTools/panel-audio` | section |
| `ImageAudioTools/main.3.1` | article |
| `ImageAudioTools/main.3.2` | a |