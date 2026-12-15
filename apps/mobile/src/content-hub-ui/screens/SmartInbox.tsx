// Translated from Stitch: smart_inbox/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function SmartInbox(){return (
<Frame header={<V id={"SmartInbox/header"} s={0}>
<V id={"SmartInbox/header.1"} s={1}>
<V id={"SmartInbox/header.1.1"} s={2}>
<Glyph id={"SmartInbox/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"SmartInbox/header.1.2"} s={4}>
<T id={"SmartInbox/header.1.2.1"} s={5} value={"Smart Inbox"} />
<T id={"SmartInbox/header.1.2.2"} s={6} value={"AUTO-MATCH · 13 DETECTED"} />
</V>
</V>
<V id={"SmartInbox/header.2"} s={7}>
<Action id={"SmartInbox/scan-btn"} s={144} label={"Scan"}>
<Glyph id={"SmartInbox/header.2.1.1"} s={145} name={"radar"} />
<T id={"SmartInbox/header.2.1.2"} s={146} value={"Scan"} />
</Action>
<Action id={"SmartInbox/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"SmartInbox/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"SmartInbox/nav"} s={84}>
<Action id={"SmartInbox/nav.1"} s={88} label={"Home"} target="HomeWorkspace">
<Glyph id={"SmartInbox/nav.1.1"} s={89} name={"home"} />
<T id={"SmartInbox/nav.1.2"} s={90} value={"Home"} />
</Action>
<Action id={"SmartInbox/nav.2"} s={85} label={"Library"} target="ContentLibrary" selected>
<V id={"SmartInbox/nav.2.1"} s={86}>
<Glyph id={"SmartInbox/nav.2.1.1"} s={74} name={"video_library"} />
</V>
<T id={"SmartInbox/nav.2.2"} s={87} value={"Library"} />
</Action>
<V id={"SmartInbox/nav.3"} s={91}>
<Action id={"SmartInbox/nav.3.1"} s={92} label={"Create Content Package"} target="ContentPackageEditor">
<Glyph id={"SmartInbox/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"SmartInbox/nav.4"} s={88} label={"Publishing"} target="MultiAccountPublishing">
<Glyph id={"SmartInbox/nav.4.1"} s={89} name={"send"} />
<T id={"SmartInbox/nav.4.2"} s={90} value={"Publishing"} />
</Action>
<Action id={"SmartInbox/nav.5"} s={88} label={"Accounts"} target="AccountsManager">
<Glyph id={"SmartInbox/nav.5.1"} s={89} name={"manage_accounts"} />
<T id={"SmartInbox/nav.5.2"} s={90} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"SmartInbox/main"} s={147}>
<V id={"SmartInbox/main.1"} s={108}>
<V id={"SmartInbox/main.1.1"} s={148}>
<Glyph id={"SmartInbox/main.1.1.1"} s={46} name={"search"} />
<Field id={"SmartInbox/main.1.1.2"} s={149} placeholder={"Filter media, .docx, @channel..."} initial={""} multiline={false} keyboard={"default"} />
</V>
<Action id={"SmartInbox/main.1.2"} s={150} label={"Watched folders"} target="SettingsManagement">
<Glyph id={"SmartInbox/main.1.2.1"} s={11} name={"folder_managed"} />
</Action>
</V>
<V id={"SmartInbox/main.2"} s={151}>
<Action id={"SmartInbox/main.2.1"} s={152} label={"All (13)"} selected>
<T id={"SmartInbox/main.2.1.1"} s={63} value={"All (13)"} />
</Action>
<Action id={"SmartInbox/main.2.2"} s={153} label={"Ready (6)"}>
<T id={"SmartInbox/main.2.2.1"} s={120} value={"Ready (6)"} />
</Action>
<Action id={"SmartInbox/main.2.3"} s={153} label={"No Caption (3)"}>
<T id={"SmartInbox/main.2.3.1"} s={120} value={"No Caption (3)"} />
</Action>
<Action id={"SmartInbox/main.2.4"} s={153} label={"Duplicates (2)"}>
<T id={"SmartInbox/main.2.4.1"} s={120} value={"Duplicates (2)"} />
</Action>
</V>
<V id={"SmartInbox/main.3"} s={154}>
<V id={"SmartInbox/main.3.1"} s={49}>
<V id={"SmartInbox/main.3.1.1"} s={50}>
<V id={"SmartInbox/main.3.1.1.1"} s={155}>
<Picture id={"SmartInbox/main.3.1.1.1.1"} s={19} alt={"Valorant clutch thumbnail"} fit="cover" />
<T id={"SmartInbox/main.3.1.1.1.2"} s={156} value={"04:18"} />
</V>
<V id={"SmartInbox/main.3.1.1.2"} s={52}>
<V id={"SmartInbox/main.3.1.1.2.1"} s={53}>
<T id={"SmartInbox/main.3.1.1.2.1.1"} s={54} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"SmartInbox/main.3.1.1.2.1.2"} s={55} value={"Ready"} />
</V>
<V id={"SmartInbox/main.3.1.1.2.2"} s={157}>
<Glyph id={"SmartInbox/main.3.1.1.2.2.1"} s={158} name={"description"} />
<T id={"SmartInbox/main.3.1.1.2.2.2"} s={159} value={"Matched: clutch_lotus_vn.md"} />
</V>
<T id={"SmartInbox/main.3.1.1.2.3"} s={134} value={"Suggested: @tpt.gaming · H.265"} />
</V>
</V>
<V id={"SmartInbox/main.3.1.2"} s={98}>
<V id={"SmartInbox/main.3.1.2.1"} s={160}>
<Choice id={"SmartInbox/main.3.1.2.1.1"} s={161} radio={false} initial={false} group={"SmartInbox/main.3.1.2.1.1"} />
<T id={"SmartInbox/main.3.1.2.1.2"} s={69} value={"Select"} />
</V>
<V id={"SmartInbox/main.3.1.2.2"} s={108}>
<Action id={"SmartInbox/main.3.1.2.2.1"} s={162} label={"Cut"} target="LosslessVideoEditor">
<T id={"SmartInbox/main.3.1.2.2.1.1"} s={60} value={"Cut"} />
</Action>
<Action id={"SmartInbox/main.3.1.2.2.2"} s={163} label={"Prepare"} target="ContentPackageEditor">
<T id={"SmartInbox/main.3.1.2.2.2.1"} s={63} value={"Prepare"} />
</Action>
</V>
</V>
</V>
<V id={"SmartInbox/main.3.2"} s={49}>
<V id={"SmartInbox/main.3.2.1"} s={50}>
<V id={"SmartInbox/main.3.2.1.1"} s={155}>
<Picture id={"SmartInbox/main.3.2.1.1.1"} s={19} alt={"Desk setup carousel"} fit="cover" />
<T id={"SmartInbox/main.3.2.1.1.2"} s={164} value={"1/4"} />
</V>
<V id={"SmartInbox/main.3.2.1.2"} s={52}>
<V id={"SmartInbox/main.3.2.1.2.1"} s={53}>
<T id={"SmartInbox/main.3.2.1.2.1.1"} s={54} value={"Desk_Setup_Carousel (4)"} />
<T id={"SmartInbox/main.3.2.1.2.1.2"} s={55} value={"Ready"} />
</V>
<V id={"SmartInbox/main.3.2.1.2.2"} s={157}>
<Glyph id={"SmartInbox/main.3.2.1.2.2.1"} s={158} name={"article"} />
<T id={"SmartInbox/main.3.2.1.2.2.2"} s={159} value={"Extracted: setup_notes.docx"} />
</V>
<T id={"SmartInbox/main.3.2.1.2.3"} s={134} value={"Suggested: @tpt.tech (IG Carousel)"} />
</V>
</V>
<V id={"SmartInbox/main.3.2.2"} s={98}>
<V id={"SmartInbox/main.3.2.2.1"} s={160}>
<Choice id={"SmartInbox/main.3.2.2.1.1"} s={161} radio={false} initial={false} group={"SmartInbox/main.3.2.2.1.1"} />
<T id={"SmartInbox/main.3.2.2.1.2"} s={69} value={"Select"} />
</V>
<Action id={"SmartInbox/main.3.2.2.2"} s={163} label={"Prepare"} target="ContentPackageEditor">
<T id={"SmartInbox/main.3.2.2.2.1"} s={63} value={"Prepare"} />
</Action>
</V>
</V>
<V id={"SmartInbox/main.3.3"} s={49}>
<V id={"SmartInbox/main.3.3.1"} s={50}>
<V id={"SmartInbox/main.3.3.1.1"} s={155}>
<Picture id={"SmartInbox/main.3.3.1.1.1"} s={19} alt={"Saigon night streetfood vlog"} fit="cover" />
<T id={"SmartInbox/main.3.3.1.1.2"} s={156} value={"00:58"} />
</V>
<V id={"SmartInbox/main.3.3.1.2"} s={52}>
<V id={"SmartInbox/main.3.3.1.2.1"} s={53}>
<T id={"SmartInbox/main.3.3.1.2.1.1"} s={54} value={"Saigon_Night_Vlog_02.mp4"} />
<T id={"SmartInbox/main.3.3.1.2.1.2"} s={165} value={"No Caption"} />
</V>
<V id={"SmartInbox/main.3.3.1.2.2"} s={166}>
<Glyph id={"SmartInbox/main.3.3.1.2.2.1"} s={167} name={"warning"} />
<T id={"SmartInbox/main.3.3.1.2.2.2"} s={168} value={"No matching .txt / .docx found"} />
</V>
</V>
</V>
<V id={"SmartInbox/main.3.3.2"} s={169}>
<Action id={"SmartInbox/main.3.3.2.1"} s={170} label={"Add Caption"} target="ContentPackageEditor">
<T id={"SmartInbox/main.3.3.2.1.1"} s={146} value={"Add Caption"} />
</Action>
</V>
</V>
<V id={"SmartInbox/main.3.4"} s={171}>
<V id={"SmartInbox/main.3.4.1"} s={67}>
<Picture id={"SmartInbox/main.3.4.1.1"} s={128} alt={"Camera gear shot"} fit="cover" />
<V id={"SmartInbox/main.3.4.1.2"} s={24}>
<T id={"SmartInbox/main.3.4.1.2.1"} s={54} value={"Camera_Gear_Review (2)"} />
<T id={"SmartInbox/main.3.4.1.2.2"} s={134} value={"Duplicate in /Download & /DCIM"} />
</V>
</V>
<Action id={"SmartInbox/main.3.4.2"} s={172} label={"Resolve"}>
<T id={"SmartInbox/main.3.4.2.1"} s={173} value={"Resolve"} />
</Action>
</V>
</V>
</V>
</Frame>
);}
