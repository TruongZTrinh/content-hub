// Translated from Stitch: content_library/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ContentLibrary(){return (
<Frame header={<V id={"ContentLibrary/header"} s={0}>
<V id={"ContentLibrary/header.1"} s={1}>
<V id={"ContentLibrary/header.1.1"} s={2}>
<Glyph id={"ContentLibrary/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"ContentLibrary/header.1.2"} s={4}>
<T id={"ContentLibrary/header.1.2.1"} s={5} value={"Content Library"} />
<T id={"ContentLibrary/header.1.2.2"} s={6} value={"48 ASSETS · 12 PACKAGES"} />
</V>
</V>
<V id={"ContentLibrary/header.2"} s={7}>
<Action id={"ContentLibrary/view-toggle"} s={199} label={"Switch grid or list view"}>
<Glyph id={"ContentLibrary/view-icon"} s={110} name={"view_list"} />
</Action>
<Action id={"ContentLibrary/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ContentLibrary/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"ContentLibrary/nav"} s={84}>
<Action id={"ContentLibrary/nav.1"} s={88} label={"Home"} target="HomeWorkspace">
<Glyph id={"ContentLibrary/nav.1.1"} s={89} name={"home"} />
<T id={"ContentLibrary/nav.1.2"} s={90} value={"Home"} />
</Action>
<Action id={"ContentLibrary/nav.2"} s={85} label={"Library"} target="ContentLibrary" selected>
<V id={"ContentLibrary/nav.2.1"} s={86}>
<Glyph id={"ContentLibrary/nav.2.1.1"} s={74} name={"video_library"} />
</V>
<T id={"ContentLibrary/nav.2.2"} s={87} value={"Library"} />
</Action>
<V id={"ContentLibrary/nav.3"} s={91}>
<Action id={"ContentLibrary/nav.3.1"} s={92} label={"Open Quick Actions"}>
<Glyph id={"ContentLibrary/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"ContentLibrary/nav.4"} s={88} label={"Publishing"} target="MultiAccountPublishing">
<Glyph id={"ContentLibrary/nav.4.1"} s={89} name={"send"} />
<T id={"ContentLibrary/nav.4.2"} s={90} value={"Publishing"} />
</Action>
<Action id={"ContentLibrary/nav.5"} s={88} label={"Accounts"} target="AccountsManager">
<Glyph id={"ContentLibrary/nav.5.1"} s={89} name={"manage_accounts"} />
<T id={"ContentLibrary/nav.5.2"} s={90} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"ContentLibrary/main"} s={178}>
<V id={"ContentLibrary/main.1"} s={108}>
<V id={"ContentLibrary/main.1.1"} s={148}>
<Glyph id={"ContentLibrary/main.1.1.1"} s={46} name={"search"} />
<Field id={"ContentLibrary/main.1.1.2"} s={149} placeholder={"Search clips, carousels, @channel..."} initial={""} multiline={false} keyboard={"default"} />
</V>
<Action id={"ContentLibrary/main.1.2"} s={200} label={"Inbox (13)"} target="SmartInbox">
<Glyph id={"ContentLibrary/main.1.2.1"} s={145} name={"inbox"} />
<T id={"ContentLibrary/main.1.2.2"} s={146} value={"Inbox (13)"} />
</Action>
</V>
<V id={"ContentLibrary/main.2"} s={151}>
<Action id={"ContentLibrary/main.2.1"} s={152} label={"All Media"} selected>
<T id={"ContentLibrary/main.2.1.1"} s={63} value={"All Media"} />
</Action>
<Action id={"ContentLibrary/main.2.2"} s={153} label={"Videos"}>
<T id={"ContentLibrary/main.2.2.1"} s={120} value={"Videos"} />
</Action>
<Action id={"ContentLibrary/main.2.3"} s={153} label={"Carousels"}>
<T id={"ContentLibrary/main.2.3.1"} s={120} value={"Carousels"} />
</Action>
<Action id={"ContentLibrary/main.2.4"} s={153} label={"Prepared"}>
<T id={"ContentLibrary/main.2.4.1"} s={120} value={"Prepared"} />
</Action>
</V>
<V id={"ContentLibrary/library-grid"} s={201}>
<V id={"ContentLibrary/main.3.1"} s={202}>
<Action id={"ContentLibrary/main.3.1.1"} s={203} label={"02:44 1080p60"}>
<Picture id={"ContentLibrary/main.3.1.1.1"} s={204} alt={"Valorant clutch highlight"} fit="cover" />
<V id={"ContentLibrary/main.3.1.1.2"} s={205} />
<T id={"ContentLibrary/main.3.1.1.3"} s={206} value={"02:44"} />
<T id={"ContentLibrary/main.3.1.1.4"} s={207} value={"1080p60"} />
</Action>
<V id={"ContentLibrary/main.3.1.2"} s={208}>
<T id={"ContentLibrary/main.3.1.2.1"} s={54} value={"Valorant_Clutch_Cut.mp4"} />
<V id={"ContentLibrary/main.3.1.2.2"} s={98}>
<T id={"ContentLibrary/main.3.1.2.2.1"} s={57} value={"@tpt.gaming"} />
<T id={"ContentLibrary/main.3.1.2.2.2"} s={209} value={"Prepared"} />
</V>
</V>
</V>
<V id={"ContentLibrary/main.3.2"} s={202}>
<Action id={"ContentLibrary/main.3.2.1"} s={203} label={"4 slides"}>
<Picture id={"ContentLibrary/main.3.2.1.1"} s={204} alt={"Desk setup carousel"} fit="cover" />
<V id={"ContentLibrary/main.3.2.1.2"} s={205} />
<T id={"ContentLibrary/main.3.2.1.3"} s={210} value={"4 slides"} />
</Action>
<V id={"ContentLibrary/main.3.2.2"} s={208}>
<T id={"ContentLibrary/main.3.2.2.1"} s={54} value={"Góc làm việc TPT 2026"} />
<V id={"ContentLibrary/main.3.2.2.2"} s={98}>
<T id={"ContentLibrary/main.3.2.2.2.1"} s={57} value={"@tpt.tech"} />
<T id={"ContentLibrary/main.3.2.2.2.2"} s={209} value={"Ready"} />
</V>
</V>
</V>
<V id={"ContentLibrary/main.3.3"} s={202}>
<Action id={"ContentLibrary/main.3.3.1"} s={203} label={"00:58"}>
<Picture id={"ContentLibrary/main.3.3.1.1"} s={204} alt={"Saigon night street food"} fit="cover" />
<V id={"ContentLibrary/main.3.3.1.2"} s={205} />
<T id={"ContentLibrary/main.3.3.1.3"} s={210} value={"00:58"} />
</Action>
<V id={"ContentLibrary/main.3.3.2"} s={208}>
<T id={"ContentLibrary/main.3.3.2.1"} s={54} value={"Saigon_Night_Vlog.mp4"} />
<V id={"ContentLibrary/main.3.3.2.2"} s={98}>
<T id={"ContentLibrary/main.3.3.2.2.1"} s={48} value={"@tpt.vlog"} />
<T id={"ContentLibrary/main.3.3.2.2.2"} s={211} value={"Draft"} />
</V>
</V>
</V>
<V id={"ContentLibrary/main.3.4"} s={202}>
<Action id={"ContentLibrary/main.3.4.1"} s={203} label={"RAW · 4K"}>
<Picture id={"ContentLibrary/main.3.4.1.1"} s={204} alt={"Camera gear review"} fit="cover" />
<V id={"ContentLibrary/main.3.4.1.2"} s={205} />
<T id={"ContentLibrary/main.3.4.1.3"} s={212} value={"RAW · 4K"} />
</Action>
<V id={"ContentLibrary/main.3.4.2"} s={208}>
<T id={"ContentLibrary/main.3.4.2.1"} s={54} value={"Sony_ZV_Mic_Test.jpg"} />
<V id={"ContentLibrary/main.3.4.2.2"} s={98}>
<T id={"ContentLibrary/main.3.4.2.2.1"} s={48} value={"@tpt.tech"} />
<T id={"ContentLibrary/main.3.4.2.2.2"} s={211} value={"Source"} />
</V>
</V>
</V>
</V>
</V>
<Overlay id="ContentLibrary/detail-sheet"><V id={"ContentLibrary/detail-sheet"} s={94}>
<Action id={"ContentLibrary/detail-scrim"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"ContentLibrary/detail-sheet.2"} s={96}>
<V id={"ContentLibrary/detail-sheet.2.1"} s={97} />
<V id={"ContentLibrary/detail-sheet.2.2"} s={98}>
<T id={"ContentLibrary/detail-title"} s={99} value={"Valorant_Clutch_Cut.mp4"} />
<Action id={"ContentLibrary/close-detail"} s={213} label={"Close details"}>
<Glyph id={"ContentLibrary/detail-sheet.2.2.2.1"} s={214} name={"close"} />
</Action>
</V>
<V id={"ContentLibrary/detail-sheet.2.3"} s={215}>
<V id={"ContentLibrary/detail-sheet.2.3.1"} s={216}>
<T id={"ContentLibrary/detail-sheet.2.3.1.1"} s={90} value={"Codec & Stream"} />
<T id={"ContentLibrary/detail-sheet.2.3.1.2"} s={9} value={"H.265 · 1080p60 · 142 MB"} />
</V>
<V id={"ContentLibrary/detail-sheet.2.3.2"} s={216}>
<T id={"ContentLibrary/detail-sheet.2.3.2.1"} s={90} value={"Attribution"} />
<T id={"ContentLibrary/detail-sheet.2.3.2.2"} s={216} value={"@tpt.gaming (Original)"} />
</V>
</V>
<V id={"ContentLibrary/detail-sheet.2.4"} s={217}>
<Action id={"ContentLibrary/detail-sheet.2.4.1"} s={218} label={"Cut"} target="LosslessVideoEditor">
<Glyph id={"ContentLibrary/detail-sheet.2.4.1.1"} s={219} name={"content_cut"} />
<T id={"ContentLibrary/detail-sheet.2.4.1.2"} s={60} value={"Cut"} />
</Action>
<Action id={"ContentLibrary/detail-sheet.2.4.2"} s={218} label={"Re-export"} target="VideoReexport">
<Glyph id={"ContentLibrary/detail-sheet.2.4.2.1"} s={219} name={"tune"} />
<T id={"ContentLibrary/detail-sheet.2.4.2.2"} s={60} value={"Re-export"} />
</Action>
<Action id={"ContentLibrary/detail-sheet.2.4.3"} s={220} label={"Package"} target="ContentPackageEditor">
<Glyph id={"ContentLibrary/detail-sheet.2.4.3.1"} s={62} name={"inventory_2"} />
<T id={"ContentLibrary/detail-sheet.2.4.3.2"} s={63} value={"Package"} />
</Action>
</V>
</V>
</V></Overlay>
</Frame>
);}
