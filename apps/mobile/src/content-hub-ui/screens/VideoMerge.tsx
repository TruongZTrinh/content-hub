// Translated from Stitch: video_merge/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function VideoMerge(){return (
<Frame header={<V id={"VideoMerge/header"} s={0}>
<V id={"VideoMerge/header.1"} s={77}>
<Action id={"VideoMerge/header.1.1"} s={174} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"VideoMerge/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"VideoMerge/header.1.2"} s={24}>
<T id={"VideoMerge/header.1.2.1"} s={176} value={"Video Merge"} />
<T id={"VideoMerge/header.1.2.2"} s={267} value={"3 CLIPS · 03:42 TOTAL"} />
</V>
</V>
<Action id={"VideoMerge/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"VideoMerge/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"VideoMerge/footer"} s={196}>
<Action id={"VideoMerge/footer.1"} s={197} label={"Merge 3 Clips (Re-encode)"} target="ExportResult">
<Glyph id={"VideoMerge/footer.1.1"} s={198} name={"call_merge"} />
<T id={"VideoMerge/footer.1.2"} s={106} value={"Merge 3 Clips (Re-encode)"} />
</Action>
</V>} dock={false}>
<V id={"VideoMerge/main"} s={178}>
<V id={"VideoMerge/main.1"} s={395}>
<Glyph id={"VideoMerge/main.1.1"} s={396} name={"info"} />
<V id={"VideoMerge/main.1.2"} s={397}>
<T id={"VideoMerge/main.1.2.1"} s={227} value={"Re-encoding Required for Clip #3"} />
<T id={"VideoMerge/main.1.2.2"} s={69} value={"Clips 1 & 2 are 1080p60 H.265. Clip 3 is 30fps H.264, so lossless stream concat is unavailable unless Clip 3 is removed."} />
</V>
</V>
<V id={"VideoMerge/main.2"} s={30}>
<V id={"VideoMerge/main.2.1"} s={14}>
<T id={"VideoMerge/clips-heading"} s={227} value={"Clip Order (Drag to reorder)"} />
<Action id={"VideoMerge/main.2.1.2"} s={64} label={"+ Add Clip"}>
<T id={"VideoMerge/main.2.1.2.1"} s={32} value={"+ Add Clip"} />
</Action>
</V>
<V id={"VideoMerge/main.2.2"} s={398}>
<Glyph id={"VideoMerge/main.2.2.1"} s={11} name={"drag_indicator"} />
<Picture id={"VideoMerge/main.2.2.2"} s={399} alt={"Clip 1"} fit="cover" />
<V id={"VideoMerge/main.2.2.3"} s={400}>
<T id={"VideoMerge/main.2.2.3.1"} s={54} value={"1. Lotus_Round1.mp4"} />
<T id={"VideoMerge/main.2.2.3.2"} s={267} value={"01:12 · 1080p60 · H.265"} />
</V>
<Glyph id={"VideoMerge/main.2.2.4"} s={264} name={"check_circle"} />
</V>
<V id={"VideoMerge/main.2.3"} s={398}>
<Glyph id={"VideoMerge/main.2.3.1"} s={11} name={"drag_indicator"} />
<Picture id={"VideoMerge/main.2.3.2"} s={399} alt={"Clip 2"} fit="cover" />
<V id={"VideoMerge/main.2.3.3"} s={400}>
<T id={"VideoMerge/main.2.3.3.1"} s={54} value={"2. Lotus_Clutch_End.mp4"} />
<T id={"VideoMerge/main.2.3.3.2"} s={267} value={"01:32 · 1080p60 · H.265"} />
</V>
<Glyph id={"VideoMerge/main.2.3.4"} s={264} name={"check_circle"} />
</V>
<V id={"VideoMerge/main.2.4"} s={398}>
<Glyph id={"VideoMerge/main.2.4.1"} s={11} name={"drag_indicator"} />
<Picture id={"VideoMerge/main.2.4.2"} s={399} alt={"Clip 3"} fit="cover" />
<V id={"VideoMerge/main.2.4.3"} s={400}>
<T id={"VideoMerge/main.2.4.3.1"} s={54} value={"3. Outro_Reaction.mp4"} />
<T id={"VideoMerge/main.2.4.3.2"} s={401} value={"00:58 · 1080p30 · H.264"} />
</V>
<Glyph id={"VideoMerge/main.2.4.4"} s={42} name={"warning"} />
</V>
</V>
<V id={"VideoMerge/main.3"} s={402}>
<V id={"VideoMerge/main.3.1"} s={289}>
<T id={"VideoMerge/main.3.1.1"} s={227} value={"Output Container & Mode"} />
<T id={"VideoMerge/main.3.1.2"} s={48} value={"MP4 · Re-encode 1080p60"} />
</V>
<T id={"VideoMerge/main.3.2"} s={403} value={"MP4"} />
</V>
</V>
</Frame>
);}
