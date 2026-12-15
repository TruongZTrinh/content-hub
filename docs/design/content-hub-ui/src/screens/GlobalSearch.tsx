// Translated from Stitch: global_search/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function GlobalSearch(){return (
<Frame header={<V id={"GlobalSearch/header"} s={107}>
<V id={"GlobalSearch/header.1"} s={108}>
<Action id={"GlobalSearch/header.1.1"} s={109} label={"Back to Home"} target="HomeWorkspace">
<Glyph id={"GlobalSearch/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"GlobalSearch/header.1.2"} s={111}>
<Glyph id={"GlobalSearch/header.1.2.1"} s={112} name={"search"} />
<Field id={"GlobalSearch/search-input"} s={113} placeholder={"Search media, captions, tools..."} initial={"Valorant"} multiline={false} keyboard={"default"} />
<Action id={"GlobalSearch/clear-search"} s={114} label={"Clear search"}>
<Glyph id={"GlobalSearch/header.1.2.3.1"} s={115} name={"close"} />
</Action>
</V>
<Action id={"GlobalSearch/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"GlobalSearch/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
<V id={"GlobalSearch/header.2"} s={117}>
<Action id={"GlobalSearch/header.2.1"} s={118} label={"All (6)"} selected>
<T id={"GlobalSearch/header.2.1.1"} s={63} value={"All (6)"} />
</Action>
<Action id={"GlobalSearch/header.2.2"} s={119} label={"Media"}>
<T id={"GlobalSearch/header.2.2.1"} s={120} value={"Media"} />
</Action>
<Action id={"GlobalSearch/header.2.3"} s={119} label={"Packages"}>
<T id={"GlobalSearch/header.2.3.1"} s={120} value={"Packages"} />
</Action>
<Action id={"GlobalSearch/header.2.4"} s={119} label={"Captions"}>
<T id={"GlobalSearch/header.2.4.1"} s={120} value={"Captions"} />
</Action>
<Action id={"GlobalSearch/header.2.5"} s={119} label={"Tools"}>
<T id={"GlobalSearch/header.2.5.1"} s={120} value={"Tools"} />
</Action>
</V>
</V>} footer={null} dock={false}>
<V id={"GlobalSearch/main"} s={12}>
<V id={"GlobalSearch/main.1"} s={13}>
<V id={"GlobalSearch/main.1.1"} s={14}>
<T id={"GlobalSearch/recent-heading"} s={121} value={"Recent Queries"} />
<Action id={"GlobalSearch/main.1.1.2"} s={122} label={"Clear history"}>
<T id={"GlobalSearch/main.1.1.2.1"} s={87} value={"Clear history"} />
</Action>
</V>
<V id={"GlobalSearch/main.1.2"} s={123}>
<Action id={"GlobalSearch/main.1.2.1"} s={124} label={"Góc làm việc"}>
<Glyph id={"GlobalSearch/main.1.2.1.1"} s={125} name={"history"} />
<T id={"GlobalSearch/main.1.2.1.2"} s={126} value={"Góc làm việc"} />
</Action>
<Action id={"GlobalSearch/main.1.2.2"} s={124} label={"H.265 preset"}>
<Glyph id={"GlobalSearch/main.1.2.2.1"} s={125} name={"history"} />
<T id={"GlobalSearch/main.1.2.2.2"} s={126} value={"H.265 preset"} />
</Action>
<Action id={"GlobalSearch/main.1.2.3"} s={124} label={"@tpt.gaming"}>
<Glyph id={"GlobalSearch/main.1.2.3.1"} s={125} name={"history"} />
<T id={"GlobalSearch/main.1.2.3.2"} s={126} value={"@tpt.gaming"} />
</Action>
</V>
</V>
<V id={"GlobalSearch/main.2"} s={13}>
<V id={"GlobalSearch/main.2.1"} s={14}>
<T id={"GlobalSearch/pkg-results-heading"} s={15} value={"Media & Packages"} />
<T id={"GlobalSearch/main.2.1.2"} s={16} value={"3 matches"} />
</V>
<V id={"GlobalSearch/main.2.2"} s={30}>
<Action id={"GlobalSearch/main.2.2.1"} s={127} label={"Valorant_Clutch_Lotus.mp4 CUT 04:18 · 1080p60 · /Movies/Valorant"} target="LosslessVideoEditor">
<Picture id={"GlobalSearch/main.2.2.1.1"} s={128} alt={"Valorant Lotus gameplay"} fit="cover" />
<V id={"GlobalSearch/main.2.2.1.2"} s={129}>
<V id={"GlobalSearch/main.2.2.1.2.1"} s={53}>
<T id={"GlobalSearch/main.2.2.1.2.1.1"} s={54} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"GlobalSearch/main.2.2.1.2.1.2"} s={130} value={"CUT"} />
</V>
<T id={"GlobalSearch/main.2.2.1.2.2"} s={131} value={"04:18 · 1080p60 · /Movies/Valorant"} />
</V>
<Glyph id={"GlobalSearch/main.2.2.1.3"} s={132} name={"chevron_right"} />
</Action>
<Action id={"GlobalSearch/main.2.2.2"} s={127} label={"Lotus 1v4 Clutch Highlights READY Package · @tpt.gaming · Caption matched"} target="ContentPackageEditor">
<Picture id={"GlobalSearch/main.2.2.2.1"} s={128} alt={"Valorant Clutch Package"} fit="cover" />
<V id={"GlobalSearch/main.2.2.2.2"} s={129}>
<V id={"GlobalSearch/main.2.2.2.2.1"} s={53}>
<T id={"GlobalSearch/main.2.2.2.2.1.1"} s={54} value={"Lotus 1v4 Clutch Highlights"} />
<T id={"GlobalSearch/main.2.2.2.2.1.2"} s={133} value={"READY"} />
</V>
<T id={"GlobalSearch/main.2.2.2.2.2"} s={134} value={"Package · @tpt.gaming · Caption matched"} />
</V>
<Glyph id={"GlobalSearch/main.2.2.2.3"} s={132} name={"chevron_right"} />
</Action>
</V>
</V>
<V id={"GlobalSearch/main.3"} s={13}>
<V id={"GlobalSearch/main.3.1"} s={14}>
<T id={"GlobalSearch/cap-results-heading"} s={15} value={"Captions & Documents"} />
<T id={"GlobalSearch/main.3.1.2"} s={135} value={"2 matches"} />
</V>
<Action id={"GlobalSearch/main.3.2"} s={136} label={"valorant_lotus_captions.docx DOCX “Pha clutch 1v4 Lotus cực gắt cùng Phantom #valorant #tptgaming…”"} target="CaptionStudio">
<V id={"GlobalSearch/main.3.2.1"} s={137}>
<Glyph id={"GlobalSearch/main.3.2.1.1"} s={138} name={"description"} />
</V>
<V id={"GlobalSearch/main.3.2.2"} s={52}>
<V id={"GlobalSearch/main.3.2.2.1"} s={53}>
<T id={"GlobalSearch/main.3.2.2.1.1"} s={54} value={"valorant_lotus_captions.docx"} />
<T id={"GlobalSearch/main.3.2.2.1.2"} s={139} value={"DOCX"} />
</V>
<T id={"GlobalSearch/main.3.2.2.2"} s={69} value={"“Pha clutch 1v4 Lotus cực gắt cùng Phantom #valorant #tptgaming…”"} />
</V>
</Action>
</V>
<V id={"GlobalSearch/main.4"} s={13}>
<T id={"GlobalSearch/tools-results-heading"} s={140} value={"Channels & Tools"} />
<V id={"GlobalSearch/main.4.2"} s={101}>
<Action id={"GlobalSearch/main.4.2.1"} s={141} label={"@tpt.gaming Channel rules"} target="ChannelManagement">
<Picture id={"GlobalSearch/main.4.2.1.1"} s={68} alt={"TPT Gaming avatar"} fit="cover" />
<V id={"GlobalSearch/main.4.2.1.2"} s={24}>
<T id={"GlobalSearch/main.4.2.1.2.1"} s={142} value={"@tpt.gaming"} />
<T id={"GlobalSearch/main.4.2.1.2.2"} s={134} value={"Channel rules"} />
</V>
</Action>
<Action id={"GlobalSearch/main.4.2.2"} s={141} label={"Lossless Cut Keyframe trim"} target="MediaTools">
<V id={"GlobalSearch/main.4.2.2.1"} s={143}>
<Glyph id={"GlobalSearch/main.4.2.2.1.1"} s={78} name={"content_cut"} />
</V>
<V id={"GlobalSearch/main.4.2.2.2"} s={24}>
<T id={"GlobalSearch/main.4.2.2.2.1"} s={142} value={"Lossless Cut"} />
<T id={"GlobalSearch/main.4.2.2.2.2"} s={134} value={"Keyframe trim"} />
</V>
</Action>
</V>
</V>
</V>
</Frame>
);}
