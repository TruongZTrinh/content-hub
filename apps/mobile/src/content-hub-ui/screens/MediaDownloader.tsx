// Translated from Stitch: media_downloader/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function MediaDownloader(){return (
<Frame header={<V id={"MediaDownloader/header"} s={0}>
<V id={"MediaDownloader/header.1"} s={77}>
<Action id={"MediaDownloader/header.1.1"} s={174} label={"Back to Home"} target="HomeWorkspace">
<Glyph id={"MediaDownloader/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"MediaDownloader/header.1.2"} s={24}>
<T id={"MediaDownloader/header.1.2.1"} s={176} value={"Media Downloader"} />
<T id={"MediaDownloader/header.1.2.2"} s={177} value={"AUTHORIZED SOURCES ONLY"} />
</V>
</V>
<Action id={"MediaDownloader/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"MediaDownloader/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"MediaDownloader/main"} s={178}>
<V id={"MediaDownloader/main.1"} s={49}>
<V id={"MediaDownloader/main.1.1"} s={261}>
<Glyph id={"MediaDownloader/main.1.1.1"} s={78} name={"link"} />
<Field id={"MediaDownloader/main.1.1.2"} s={149} placeholder={""} initial={"https://youtube.com/shorts/tpt-setup-2026"} multiline={false} keyboard={"url"} />
<Action id={"MediaDownloader/main.1.1.3"} s={262} label={"Paste"}>
<T id={"MediaDownloader/main.1.1.3.1"} s={232} value={"Paste"} />
</Action>
</V>
<V id={"MediaDownloader/main.1.2"} s={263}>
<V id={"MediaDownloader/main.1.2.1"} s={108}>
<Glyph id={"MediaDownloader/main.1.2.1.1"} s={264} name={"inbox"} />
<T id={"MediaDownloader/main.1.2.1.2"} s={216} value={"Auto-import to Smart Inbox"} />
</V>
<T id={"MediaDownloader/main.1.2.2"} s={265} value={"ON"} />
</V>
</V>
<V id={"MediaDownloader/main.2"} s={49}>
<V id={"MediaDownloader/main.2.1"} s={50}>
<Picture id={"MediaDownloader/main.2.1.1"} s={266} alt={"Detected video preview"} fit="cover" />
<V id={"MediaDownloader/main.2.1.2"} s={52}>
<T id={"MediaDownloader/preview-heading"} s={54} value={"TPT Desk Setup Tour (Raw)"} />
<T id={"MediaDownloader/main.2.1.2.2"} s={69} value={"Creator: @tpt.tech · Public / Authorized"} />
<T id={"MediaDownloader/main.2.1.2.3"} s={267} value={"00:48 · 60fps"} />
</V>
</V>
<V id={"MediaDownloader/main.2.2"} s={217}>
<Action id={"MediaDownloader/main.2.2.1"} s={268} label={"1080p60"}>
<T id={"MediaDownloader/main.2.2.1.1"} s={269} value={"1080p60"} />
</Action>
<Action id={"MediaDownloader/main.2.2.2"} s={270} label={"720p"}>
<T id={"MediaDownloader/main.2.2.2.1"} s={9} value={"720p"} />
</Action>
<Action id={"MediaDownloader/main.2.2.3"} s={270} label={"Audio M4A"}>
<T id={"MediaDownloader/main.2.2.3.1"} s={9} value={"Audio M4A"} />
</Action>
</V>
<Action id={"MediaDownloader/main.2.3"} s={271} label={"Download & Import (64 MB)"}>
<Glyph id={"MediaDownloader/main.2.3.1"} s={244} name={"download"} />
<T id={"MediaDownloader/main.2.3.2"} s={106} value={"Download & Import (64 MB)"} />
</Action>
</V>
<V id={"MediaDownloader/main.3"} s={30}>
<T id={"MediaDownloader/queue-heading"} s={15} value={"Download Queue (2)"} />
<V id={"MediaDownloader/main.3.2"} s={272}>
<V id={"MediaDownloader/main.3.2.1"} s={53}>
<T id={"MediaDownloader/main.3.2.1.1"} s={54} value={"Saigon_Street_Broll_04.mp4"} />
<T id={"MediaDownloader/main.3.2.1.2"} s={16} value={"64%"} />
</V>
<V id={"MediaDownloader/main.3.2.2"} s={80}>
<V id={"MediaDownloader/main.3.2.2.1"} s={273} />
</V>
<V id={"MediaDownloader/main.3.2.3"} s={98}>
<T id={"MediaDownloader/main.3.2.3.1"} s={48} value={"42 / 65 MB · Auto-import ON"} />
<Action id={"MediaDownloader/main.3.2.3.2"} s={82} label={"Cancel"}>
<T id={"MediaDownloader/main.3.2.3.2.1"} s={83} value={"Cancel"} />
</Action>
</V>
</V>
<V id={"MediaDownloader/main.3.3"} s={274}>
<V id={"MediaDownloader/main.3.3.1"} s={24}>
<T id={"MediaDownloader/main.3.3.1.1"} s={54} value={"Podcast_Clip_Ep12.mp4"} />
<T id={"MediaDownloader/main.3.3.1.2"} s={191} value={"Network interrupted"} />
</V>
<Action id={"MediaDownloader/main.3.3.2"} s={275} label={"Retry"}>
<T id={"MediaDownloader/main.3.3.2.1"} s={276} value={"Retry"} />
</Action>
</V>
</V>
</V>
</Frame>
);}
