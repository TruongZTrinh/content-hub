// Translated from Stitch: video_compression_conversion/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function CompressConvert(){return (
<Frame header={<V id={"CompressConvert/header"} s={0}>
<V id={"CompressConvert/header.1"} s={77}>
<Action id={"CompressConvert/header.1.1"} s={174} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"CompressConvert/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"CompressConvert/header.1.2"} s={24}>
<T id={"CompressConvert/header.1.2.1"} s={176} value={"Compress & Convert"} />
<T id={"CompressConvert/header.1.2.2"} s={177} value={"BITRATE & CONTAINER"} />
</V>
</V>
<Action id={"CompressConvert/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"CompressConvert/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"CompressConvert/footer"} s={196}>
<Action id={"CompressConvert/footer.1"} s={197} label={"Start Compression"} target="ProcessingQueue">
<Glyph id={"CompressConvert/footer.1.1"} s={198} name={"compress"} />
<T id={"CompressConvert/footer.1.2"} s={106} value={"Start Compression"} />
</Action>
</V>} dock={false}>
<V id={"CompressConvert/main"} s={178}>
<V id={"CompressConvert/main.1"} s={416}>
<V id={"CompressConvert/main.1.1"} s={417}>
<T id={"CompressConvert/main.1.1.1"} s={90} value={"Original (MKV)"} />
<T id={"CompressConvert/main.1.1.2"} s={418} value={"680 MB"} />
<T id={"CompressConvert/main.1.1.3"} s={48} value={"18.4 Mbps · H.264"} />
</V>
<V id={"CompressConvert/main.1.2"} s={419}>
<T id={"CompressConvert/main.1.2.1"} s={232} value={"Target (MP4)"} />
<T id={"CompressConvert/main.1.2.2"} s={38} value={"~195 MB"} />
<T id={"CompressConvert/main.1.2.3"} s={420} value={"5.2 Mbps · H.265"} />
</V>
</V>
<V id={"CompressConvert/main.2"} s={13}>
<T id={"CompressConvert/target-heading"} s={227} value={"Target File Size"} />
<V id={"CompressConvert/main.2.2"} s={217}>
<Action id={"CompressConvert/main.2.2.1"} s={421} label={"< 50 MB"}>
<T id={"CompressConvert/main.2.2.1.1"} s={9} value={"< 50 MB"} />
</Action>
<Action id={"CompressConvert/main.2.2.2"} s={422} label={"~200 MB"}>
<T id={"CompressConvert/main.2.2.2.1"} s={269} value={"~200 MB"} />
</Action>
<Action id={"CompressConvert/main.2.2.3"} s={421} label={"Custom"}>
<T id={"CompressConvert/main.2.2.3.1"} s={9} value={"Custom"} />
</Action>
</V>
</V>
<V id={"CompressConvert/main.3"} s={49}>
<V id={"CompressConvert/main.3.1"} s={98}>
<T id={"CompressConvert/main.3.1.1"} s={409} value={"Output Format"} />
<T id={"CompressConvert/main.3.1.2"} s={410} value={"MP4 (H.265)"} />
</V>
<V id={"CompressConvert/main.3.2"} s={98}>
<T id={"CompressConvert/main.3.2.1"} s={409} value={"Resolution"} />
<T id={"CompressConvert/main.3.2.2"} s={410} value={"1920 × 1080"} />
</V>
<V id={"CompressConvert/main.3.3"} s={98}>
<T id={"CompressConvert/main.3.3.1"} s={409} value={"Audio Stream"} />
<T id={"CompressConvert/main.3.3.2"} s={410} value={"AAC 192 kbps"} />
</V>
</V>
</V>
</Frame>
);}
