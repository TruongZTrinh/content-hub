// Translated from Stitch: image_audio_tools/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ImageAudioTools(){return (
<Frame header={<V id={"ImageAudioTools/header"} s={0}>
<V id={"ImageAudioTools/header.1"} s={180}>
<Action id={"ImageAudioTools/header.1.1"} s={109} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"ImageAudioTools/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"ImageAudioTools/header.1.2"} s={24}>
<T id={"ImageAudioTools/header.1.2.1"} s={176} value={"Image & Audio Tools"} />
<T id={"ImageAudioTools/header.1.2.2"} s={186} value={"LOCAL PROCESSING"} />
</V>
</V>
<Action id={"ImageAudioTools/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"ImageAudioTools/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"ImageAudioTools/main"} s={12}>
<V id={"ImageAudioTools/main.1"} s={301}>
<Action id={"ImageAudioTools/tab-image"} s={302} label={"Image Tools"} selected>
<T id={"ImageAudioTools/main.1.1.1"} s={303} value={"Image Tools"} />
</Action>
<Action id={"ImageAudioTools/tab-audio"} s={304} label={"Audio Tools"}>
<T id={"ImageAudioTools/main.1.2.1"} s={305} value={"Audio Tools"} />
</Action>
</V>
<V id={"ImageAudioTools/panel-image"} s={306}>
<V id={"ImageAudioTools/main.2.1"} s={202}>
<V id={"ImageAudioTools/main.2.1.1"} s={307}>
<Picture id={"ImageAudioTools/main.2.1.1.1"} s={19} alt={"Camera gear carousel frame"} fit="cover" />
<T id={"ImageAudioTools/main.2.1.1.2"} s={308} value={"4000×5000 · 6.2 MB"} />
</V>
<V id={"ImageAudioTools/main.2.1.2"} s={309}>
<V id={"ImageAudioTools/main.2.1.2.1"} s={98}>
<T id={"ImageAudioTools/main.2.1.2.1.1"} s={60} value={"Aspect Ratio"} />
<V id={"ImageAudioTools/main.2.1.2.1.2"} s={7}>
<Action id={"ImageAudioTools/main.2.1.2.1.2.1"} s={310} label={"4:5"}>
<T id={"ImageAudioTools/main.2.1.2.1.2.1.1"} s={283} value={"4:5"} />
</Action>
<Action id={"ImageAudioTools/main.2.1.2.1.2.2"} s={311} label={"9:16"}>
<T id={"ImageAudioTools/main.2.1.2.1.2.2.1"} s={9} value={"9:16"} />
</Action>
<Action id={"ImageAudioTools/main.2.1.2.1.2.3"} s={311} label={"1:1"}>
<T id={"ImageAudioTools/main.2.1.2.1.2.3.1"} s={9} value={"1:1"} />
</Action>
</V>
</V>
<V id={"ImageAudioTools/main.2.1.2.2"} s={98}>
<V id={"ImageAudioTools/main.2.1.2.2.1"} s={289}>
<T id={"ImageAudioTools/main.2.1.2.2.1.1"} s={227} value={"Strip EXIF & GPS Metadata"} />
<T id={"ImageAudioTools/main.2.1.2.2.1.2"} s={69} value={"Remove camera & location tags"} />
</V>
<Choice id={"ImageAudioTools/main.2.1.2.2.2"} s={312} radio={false} initial={true} group={"ImageAudioTools/main.2.1.2.2.2"} />
</V>
</V>
</V>
<Action id={"ImageAudioTools/main.2.2"} s={313} label={"Export 4 Optimized Photos"} target="ExportResult">
<Glyph id={"ImageAudioTools/main.2.2.1"} s={244} name={"photo_size_select_large"} />
<T id={"ImageAudioTools/main.2.2.2"} s={106} value={"Export 4 Optimized Photos"} />
</Action>
</V>
<V id={"ImageAudioTools/panel-audio"} s={306} hidden>
<V id={"ImageAudioTools/main.3.1"} s={314}>
<V id={"ImageAudioTools/main.3.1.1"} s={299}>
<V id={"ImageAudioTools/main.3.1.1.1"} s={315}>
<Glyph id={"ImageAudioTools/main.3.1.1.1.1"} s={316} name={"graphic_eq"} />
</V>
<V id={"ImageAudioTools/main.3.1.1.2"} s={24}>
<T id={"ImageAudioTools/main.3.1.1.2.1"} s={54} value={"Saigon_Vlog_02.mp4"} />
<T id={"ImageAudioTools/main.3.1.1.2.2"} s={135} value={"AAC 48kHz · Stereo · 01:12"} />
</V>
</V>
<V id={"ImageAudioTools/main.3.1.2"} s={217}>
<Action id={"ImageAudioTools/main.3.1.2.1"} s={317} label={"MP3 320k"}>
<T id={"ImageAudioTools/main.3.1.2.1.1"} s={283} value={"MP3 320k"} />
</Action>
<Action id={"ImageAudioTools/main.3.1.2.2"} s={318} label={"M4A / AAC"}>
<T id={"ImageAudioTools/main.3.1.2.2.1"} s={9} value={"M4A / AAC"} />
</Action>
<Action id={"ImageAudioTools/main.3.1.2.3"} s={318} label={"WAV"}>
<T id={"ImageAudioTools/main.3.1.2.3.1"} s={9} value={"WAV"} />
</Action>
</V>
<V id={"ImageAudioTools/main.3.1.3"} s={319}>
<V id={"ImageAudioTools/main.3.1.3.1"} s={289}>
<T id={"ImageAudioTools/main.3.1.3.1.1"} s={227} value={"Normalize Loudness (-14 LUFS)"} />
<T id={"ImageAudioTools/main.3.1.3.1.2"} s={69} value={"Balance voiceover & background"} />
</V>
<Choice id={"ImageAudioTools/main.3.1.3.2"} s={312} radio={false} initial={true} group={"ImageAudioTools/main.3.1.3.2"} />
</V>
</V>
<Action id={"ImageAudioTools/main.3.2"} s={313} label={"Extract Audio Track"} target="ExportResult">
<Glyph id={"ImageAudioTools/main.3.2.1"} s={244} name={"audiotrack"} />
<T id={"ImageAudioTools/main.3.2.2"} s={106} value={"Extract Audio Track"} />
</Action>
</V>
</V>
</Frame>
);}
