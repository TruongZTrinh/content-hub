// Translated from Stitch: video_re_export/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function VideoReexport(){return (
<Frame header={<V id={"VideoReexport/header"} s={0}>
<V id={"VideoReexport/header.1"} s={77}>
<Action id={"VideoReexport/header.1.1"} s={174} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"VideoReexport/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"VideoReexport/header.1.2"} s={24}>
<T id={"VideoReexport/header.1.2.1"} s={176} value={"Video Re-export"} />
<T id={"VideoReexport/header.1.2.2"} s={177} value={"ORIGINAL PRESERVED"} />
</V>
</V>
<Action id={"VideoReexport/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"VideoReexport/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"VideoReexport/footer"} s={239}>
<Action id={"VideoReexport/footer.1"} s={414} label={"Save to Library"} target="ContentLibrary">
<Glyph id={"VideoReexport/footer.1.1"} s={241} name={"video_library"} />
<T id={"VideoReexport/footer.1.2"} s={242} value={"Save to Library"} />
</Action>
<Action id={"VideoReexport/footer.2"} s={415} label={"Prepare Package"} target="ContentPackageEditor">
<Glyph id={"VideoReexport/footer.2.1"} s={244} name={"inventory_2"} />
<T id={"VideoReexport/footer.2.2"} s={106} value={"Prepare Package"} />
</Action>
</V>} dock={false}>
<V id={"VideoReexport/main"} s={178}>
<V id={"VideoReexport/main.1"} s={398}>
<Picture id={"VideoReexport/main.1.1"} s={51} alt={"Saigon vlog frame"} fit="cover" />
<V id={"VideoReexport/main.1.2"} s={129}>
<T id={"VideoReexport/main.1.2.1"} s={54} value={"Saigon_Night_Vlog_02.mp4"} />
<T id={"VideoReexport/main.1.2.2"} s={135} value={"Original: 4K30 · H.264 · 210 MB"} />
<T id={"VideoReexport/main.1.2.3"} s={234} value={"Source file remains untouched"} />
</V>
</V>
<V id={"VideoReexport/main.2"} s={13}>
<T id={"VideoReexport/preset-heading"} s={227} value={"Quality Presets"} />
<V id={"VideoReexport/main.2.2"} s={217}>
<Action id={"VideoReexport/main.2.2.1"} s={404} label={"Social 1080p 60fps · H.265"}>
<T id={"VideoReexport/main.2.2.1.1"} s={405} value={"Social 1080p"} />
<T id={"VideoReexport/main.2.2.1.2"} s={406} value={"60fps · H.265"} />
</Action>
<Action id={"VideoReexport/main.2.2.2"} s={407} label={"Compact 720p 30fps · H.264"}>
<T id={"VideoReexport/main.2.2.2.1"} s={408} value={"Compact 720p"} />
<T id={"VideoReexport/main.2.2.2.2"} s={293} value={"30fps · H.264"} />
</Action>
<Action id={"VideoReexport/main.2.2.3"} s={407} label={"Master High 4K · H.265"}>
<T id={"VideoReexport/main.2.2.3.1"} s={408} value={"Master High"} />
<T id={"VideoReexport/main.2.2.3.2"} s={293} value={"4K · H.265"} />
</Action>
</V>
</V>
<V id={"VideoReexport/main.3"} s={49}>
<V id={"VideoReexport/main.3.1"} s={98}>
<T id={"VideoReexport/main.3.1.1"} s={409} value={"Resolution"} />
<T id={"VideoReexport/main.3.1.2"} s={410} value={"1080 × 1920"} />
</V>
<V id={"VideoReexport/main.3.2"} s={98}>
<T id={"VideoReexport/main.3.2.1"} s={409} value={"Frame Rate"} />
<T id={"VideoReexport/main.3.2.2"} s={410} value={"60 FPS"} />
</V>
<V id={"VideoReexport/main.3.3"} s={98}>
<T id={"VideoReexport/main.3.3.1"} s={409} value={"Video Codec"} />
<T id={"VideoReexport/main.3.3.2"} s={410} value={"H.265 (HEVC)"} />
</V>
<V id={"VideoReexport/main.3.4"} s={411}>
<T id={"VideoReexport/main.3.4.1"} s={69} value={"Estimated Output Size"} />
<T id={"VideoReexport/main.3.4.2"} s={412} value={"~68 MB (-67%)"} />
</V>
</V>
<V id={"VideoReexport/main.4"} s={76}>
<V id={"VideoReexport/main.4.1"} s={98}>
<T id={"VideoReexport/main.4.1.1"} s={227} value={"Encoding Progress"} />
<T id={"VideoReexport/main.4.1.2"} s={16} value={"78%"} />
</V>
<V id={"VideoReexport/main.4.2"} s={413}>
<V id={"VideoReexport/main.4.2.1"} s={81} />
</V>
<T id={"VideoReexport/main.4.3"} s={48} value={"Destination: Content Library & Device Gallery"} />
</V>
</V>
</Frame>
);}
