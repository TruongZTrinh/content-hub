// Translated from Stitch: mediatools/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function MediaTools(){return (
<Frame header={<V id={"MediaTools/header"} s={0}>
<V id={"MediaTools/header.1"} s={77}>
<Action id={"MediaTools/header.1.1"} s={174} label={"Back to Home"} target="HomeWorkspace">
<Glyph id={"MediaTools/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"MediaTools/header.1.2"} s={24}>
<T id={"MediaTools/header.1.2.1"} s={176} value={"MediaTools"} />
<T id={"MediaTools/header.1.2.2"} s={177} value={"LOCAL ENGINE · ORIGINAL PRESERVED"} />
</V>
</V>
<Action id={"MediaTools/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"MediaTools/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"MediaTools/main"} s={12}>
<V id={"MediaTools/main.1"} s={30}>
<T id={"MediaTools/tasks-heading"} s={15} value={"Active Tasks (2)"} />
<V id={"MediaTools/main.1.2"} s={183}>
<V id={"MediaTools/main.1.2.1"} s={53}>
<V id={"MediaTools/main.1.2.1.1"} s={77}>
<Glyph id={"MediaTools/main.1.2.1.1.1"} s={78} name={"tune"} />
<T id={"MediaTools/main.1.2.1.1.2"} s={54} value={"Re-export: Saigon_Night_Vlog_02.mp4"} />
</V>
<T id={"MediaTools/main.1.2.1.2"} s={16} value={"78%"} />
</V>
<V id={"MediaTools/main.1.2.2"} s={80}>
<V id={"MediaTools/main.1.2.2.1"} s={81} />
</V>
<V id={"MediaTools/main.1.2.3"} s={53}>
<T id={"MediaTools/main.1.2.3.1"} s={48} value={"1080p60 · H.265 · Dest: Library"} />
<Action id={"MediaTools/main.1.2.3.2"} s={277} label={"Cancel"}>
<T id={"MediaTools/main.1.2.3.2.1"} s={278} value={"Cancel"} />
</Action>
</V>
</V>
<V id={"MediaTools/main.1.3"} s={179}>
<V id={"MediaTools/main.1.3.1"} s={180}>
<Glyph id={"MediaTools/main.1.3.1.1"} s={75} name={"check_circle"} />
<V id={"MediaTools/main.1.3.1.2"} s={24}>
<T id={"MediaTools/main.1.3.1.2.1"} s={54} value={"Lossless Cut: Valorant_Clutch.mp4"} />
<T id={"MediaTools/main.1.3.1.2.2"} s={135} value={"Saved to Library · 142 MB (No re-encode)"} />
</V>
</V>
<Action id={"MediaTools/main.1.3.2"} s={279} label={"Publish"} target="ContentPackageEditor">
<T id={"MediaTools/main.1.3.2.1"} s={232} value={"Publish"} />
</Action>
</V>
</V>
<V id={"MediaTools/main.2"} s={30}>
<T id={"MediaTools/toolkit-heading"} s={15} value={"Video & Media Toolkit"} />
<V id={"MediaTools/main.2.2"} s={201}>
<Action id={"MediaTools/main.2.2.1"} s={280} label={"KEYFRAME Lossless Cut Trim without re-encoding"} target="LosslessVideoEditor">
<V id={"MediaTools/main.2.2.1.1"} s={281}>
<Glyph id={"MediaTools/main.2.2.1.1.1"} s={282} name={"content_cut"} />
<T id={"MediaTools/main.2.2.1.1.2"} s={283} value={"KEYFRAME"} />
</V>
<V id={"MediaTools/main.2.2.1.2"} s={284}>
<T id={"MediaTools/main.2.2.1.2.1"} s={285} value={"Lossless Cut"} />
<T id={"MediaTools/main.2.2.1.2.2"} s={286} value={"Trim without re-encoding"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.2"} s={287} label={"H.264/265 Video Re-export Resolution, FPS & bitrate"} target="VideoReexport">
<V id={"MediaTools/main.2.2.2.1"} s={98}>
<Glyph id={"MediaTools/main.2.2.2.1.1"} s={288} name={"tune"} />
<T id={"MediaTools/main.2.2.2.1.2"} s={48} value={"H.264/265"} />
</V>
<V id={"MediaTools/main.2.2.2.2"} s={289}>
<T id={"MediaTools/main.2.2.2.2.1"} s={227} value={"Video Re-export"} />
<T id={"MediaTools/main.2.2.2.2.2"} s={69} value={"Resolution, FPS & bitrate"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.3"} s={290} label={"CONCAT Merge Videos Join matching clips"}>
<V id={"MediaTools/main.2.2.3.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.3.1.1"} s={292} name={"call_merge"} />
<T id={"MediaTools/main.2.2.3.1.2"} s={293} value={"CONCAT"} />
</V>
<V id={"MediaTools/main.2.2.3.2"} s={294}>
<T id={"MediaTools/main.2.2.3.2.1"} s={295} value={"Merge Videos"} />
<T id={"MediaTools/main.2.2.3.2.2"} s={296} value={"Join matching clips"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.4"} s={290} label={"TARGET MB Compress Video Shrink file size fast"}>
<V id={"MediaTools/main.2.2.4.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.4.1.1"} s={292} name={"compress"} />
<T id={"MediaTools/main.2.2.4.1.2"} s={293} value={"TARGET MB"} />
</V>
<V id={"MediaTools/main.2.2.4.2"} s={294}>
<T id={"MediaTools/main.2.2.4.2.1"} s={295} value={"Compress Video"} />
<T id={"MediaTools/main.2.2.4.2.2"} s={296} value={"Shrink file size fast"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.5"} s={290} label={"MP4/MKV Format Convert Remux MKV/MOV to MP4"}>
<V id={"MediaTools/main.2.2.5.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.5.1.1"} s={297} name={"swap_horiz"} />
<T id={"MediaTools/main.2.2.5.1.2"} s={293} value={"MP4/MKV"} />
</V>
<V id={"MediaTools/main.2.2.5.2"} s={294}>
<T id={"MediaTools/main.2.2.5.2.1"} s={295} value={"Format Convert"} />
<T id={"MediaTools/main.2.2.5.2.2"} s={296} value={"Remux MKV/MOV to MP4"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.6"} s={290} label={"AAC/WAV Extract Audio Pull clean audio track"}>
<V id={"MediaTools/main.2.2.6.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.6.1.1"} s={292} name={"audio_file"} />
<T id={"MediaTools/main.2.2.6.1.2"} s={293} value={"AAC/WAV"} />
</V>
<V id={"MediaTools/main.2.2.6.2"} s={294}>
<T id={"MediaTools/main.2.2.6.2.1"} s={295} value={"Extract Audio"} />
<T id={"MediaTools/main.2.2.6.2.2"} s={296} value={"Pull clean audio track"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.7"} s={290} label={"WEBP/JPG Image Optimizer Batch resize & convert"}>
<V id={"MediaTools/main.2.2.7.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.7.1.1"} s={297} name={"photo_size_select_large"} />
<T id={"MediaTools/main.2.2.7.1.2"} s={293} value={"WEBP/JPG"} />
</V>
<V id={"MediaTools/main.2.2.7.2"} s={294}>
<T id={"MediaTools/main.2.2.7.2.1"} s={295} value={"Image Optimizer"} />
<T id={"MediaTools/main.2.2.7.2.2"} s={296} value={"Batch resize & convert"} />
</V>
</Action>
<Action id={"MediaTools/main.2.2.8"} s={290} label={"METADATA Media Inspector Bitrate, GOP & streams"}>
<V id={"MediaTools/main.2.2.8.1"} s={291}>
<Glyph id={"MediaTools/main.2.2.8.1.1"} s={292} name={"info"} />
<T id={"MediaTools/main.2.2.8.1.2"} s={293} value={"METADATA"} />
</V>
<V id={"MediaTools/main.2.2.8.2"} s={294}>
<T id={"MediaTools/main.2.2.8.2.1"} s={295} value={"Media Inspector"} />
<T id={"MediaTools/main.2.2.8.2.2"} s={296} value={"Bitrate, GOP & streams"} />
</V>
</Action>
</V>
<Action id={"MediaTools/main.2.3"} s={298} label={"Batch Processing Queue Apply preset to multiple clips or carousels"}>
<V id={"MediaTools/main.2.3.1"} s={299}>
<Glyph id={"MediaTools/main.2.3.1.1"} s={300} name={"layers"} />
<V id={"MediaTools/main.2.3.1.2"} s={294}>
<T id={"MediaTools/main.2.3.1.2.1"} s={295} value={"Batch Processing Queue"} />
<T id={"MediaTools/main.2.3.1.2.2"} s={296} value={"Apply preset to multiple clips or carousels"} />
</V>
</V>
<Glyph id={"MediaTools/main.2.3.2"} s={11} name={"chevron_right"} />
</Action>
</V>
</V>
</Frame>
);}
