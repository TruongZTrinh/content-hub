// Translated from Stitch: home_creator_workspace/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function HomeWorkspace(){return (
<Frame header={<V id={"HomeWorkspace/header"} s={0}>
<V id={"HomeWorkspace/header.1"} s={1}>
<V id={"HomeWorkspace/header.1.1"} s={2}>
<Glyph id={"HomeWorkspace/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"HomeWorkspace/header.1.2"} s={4}>
<T id={"HomeWorkspace/header.1.2.1"} s={5} value={"Content Hub"} />
<T id={"HomeWorkspace/header.1.2.2"} s={6} value={"TPT WORKSPACE"} />
</V>
</V>
<V id={"HomeWorkspace/header.2"} s={7}>
<Action id={"HomeWorkspace/lang-toggle"} s={8} label={"Switch language"}>
<T id={"HomeWorkspace/header.2.1.1"} s={9} value={"EN/VI"} />
</Action>
<Action id={"HomeWorkspace/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"HomeWorkspace/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"HomeWorkspace/nav"} s={84}>
<Action id={"HomeWorkspace/nav.1"} s={85} label={"Home"} target="HomeWorkspace" selected>
<V id={"HomeWorkspace/nav.1.1"} s={86}>
<Glyph id={"HomeWorkspace/nav.1.1.1"} s={74} name={"home"} />
</V>
<T id={"HomeWorkspace/nav.1.2"} s={87} value={"Home"} />
</Action>
<Action id={"HomeWorkspace/nav.2"} s={88} label={"Library"} target="ContentLibrary">
<Glyph id={"HomeWorkspace/nav.2.1"} s={89} name={"video_library"} />
<T id={"HomeWorkspace/nav.2.2"} s={90} value={"Library"} />
</Action>
<V id={"HomeWorkspace/nav.3"} s={91}>
<Action id={"HomeWorkspace/quick-actions-btn"} s={92} label={"Open Quick Actions"}>
<Glyph id={"HomeWorkspace/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"HomeWorkspace/nav.4"} s={88} label={"Publishing"} target="MultiAccountPublishing">
<Glyph id={"HomeWorkspace/nav.4.1"} s={89} name={"send"} />
<T id={"HomeWorkspace/nav.4.2"} s={90} value={"Publishing"} />
</Action>
<Action id={"HomeWorkspace/nav.5"} s={88} label={"Accounts"} target="AccountsManager">
<Glyph id={"HomeWorkspace/nav.5.1"} s={89} name={"manage_accounts"} />
<T id={"HomeWorkspace/nav.5.2"} s={90} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"HomeWorkspace/main"} s={12}>
<V id={"HomeWorkspace/main.1"} s={13}>
<V id={"HomeWorkspace/main.1.1"} s={14}>
<T id={"HomeWorkspace/continue-heading"} s={15} value={"Continue where you left off"} />
<T id={"HomeWorkspace/main.1.1.2"} s={16} value={"2m ago"} />
</V>
<V id={"HomeWorkspace/main.1.2"} s={17}>
<V id={"HomeWorkspace/main.1.2.1"} s={18}>
<Picture id={"HomeWorkspace/main.1.2.1.1"} s={19} alt={"Valorant Lotus gameplay frame"} fit="cover" />
<V id={"HomeWorkspace/main.1.2.1.2"} s={20} />
<T id={"HomeWorkspace/main.1.2.1.3"} s={21} value={"LOSSLESS CUT"} />
<T id={"HomeWorkspace/main.1.2.1.4"} s={22} value={"04:18"} />
<V id={"HomeWorkspace/main.1.2.1.5"} s={23}>
<V id={"HomeWorkspace/main.1.2.1.5.1"} s={24}>
<T id={"HomeWorkspace/main.1.2.1.5.1.1"} s={25} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"HomeWorkspace/main.1.2.1.5.1.2"} s={26} value={"Playhead 01:42.08 · 2 segments"} />
</V>
<Action id={"HomeWorkspace/main.1.2.1.5.2"} s={27} label={"Resume"} target="LosslessVideoEditor">
<Glyph id={"HomeWorkspace/main.1.2.1.5.2.1"} s={28} name={"play_arrow"} />
<T id={"HomeWorkspace/main.1.2.1.5.2.2"} s={29} value={"Resume"} />
</Action>
</V>
</V>
</V>
</V>
<V id={"HomeWorkspace/main.2"} s={30}>
<V id={"HomeWorkspace/main.2.1"} s={14}>
<T id={"HomeWorkspace/inbox-summary-heading"} s={15} value={"Inbox & Content Status"} />
<Action id={"HomeWorkspace/main.2.1.2"} s={31} label={"Smart Inbox"} target="SmartInbox">
<T id={"HomeWorkspace/main.2.1.2.1"} s={32} value={"Smart Inbox"} />
<Glyph id={"HomeWorkspace/main.2.1.2.2"} s={33} name={"arrow_forward"} />
</Action>
</V>
<V id={"HomeWorkspace/main.2.2"} s={34}>
<Action id={"HomeWorkspace/main.2.2.1"} s={35} label={"6 Ready"} target="SmartInbox">
<V id={"HomeWorkspace/main.2.2.1.1"} s={36}>
<Glyph id={"HomeWorkspace/main.2.2.1.1.1"} s={37} name={"check_circle"} />
<T id={"HomeWorkspace/main.2.2.1.1.2"} s={38} value={"6"} />
</V>
<T id={"HomeWorkspace/main.2.2.1.2"} s={39} value={"Ready"} />
</Action>
<Action id={"HomeWorkspace/main.2.2.2"} s={40} label={"3 No Caption"} target="SmartInbox">
<V id={"HomeWorkspace/main.2.2.2.1"} s={41}>
<Glyph id={"HomeWorkspace/main.2.2.2.1.1"} s={42} name={"edit_note"} />
<T id={"HomeWorkspace/main.2.2.2.1.2"} s={43} value={"3"} />
</V>
<T id={"HomeWorkspace/main.2.2.2.2"} s={44} value={"No Caption"} />
</Action>
<Action id={"HomeWorkspace/main.2.2.3"} s={40} label={"4 Unclassified"} target="SmartInbox">
<V id={"HomeWorkspace/main.2.2.3.1"} s={45}>
<Glyph id={"HomeWorkspace/main.2.2.3.1.1"} s={46} name={"folder_open"} />
<T id={"HomeWorkspace/main.2.2.3.1.2"} s={47} value={"4"} />
</V>
<T id={"HomeWorkspace/main.2.2.3.2"} s={44} value={"Unclassified"} />
</Action>
</V>
</V>
<V id={"HomeWorkspace/main.3"} s={13}>
<V id={"HomeWorkspace/main.3.1"} s={14}>
<T id={"HomeWorkspace/ready-pkg-heading"} s={15} value={"Next Up to Publish"} />
<T id={"HomeWorkspace/main.3.1.2"} s={48} value={"Today · 19:30"} />
</V>
<V id={"HomeWorkspace/main.3.2"} s={49}>
<V id={"HomeWorkspace/main.3.2.1"} s={50}>
<Picture id={"HomeWorkspace/main.3.2.1.1"} s={51} alt={"Minimalist desk setup"} fit="cover" />
<V id={"HomeWorkspace/main.3.2.1.2"} s={52}>
<V id={"HomeWorkspace/main.3.2.1.2.1"} s={53}>
<T id={"HomeWorkspace/main.3.2.1.2.1.1"} s={54} value={"Góc làm việc TPT 2026"} />
<T id={"HomeWorkspace/main.3.2.1.2.1.2"} s={55} value={"4 slides"} />
</V>
<T id={"HomeWorkspace/main.3.2.1.2.2"} s={56} value={"Tối giản nhưng đủ lực: màn hình ultrawide + phím custom cho workflow dựng clip."} />
<T id={"HomeWorkspace/main.3.2.1.2.3"} s={57} value={"@tpt.tech · Caption matched"} />
</V>
</V>
<V id={"HomeWorkspace/main.3.2.2"} s={58}>
<Action id={"HomeWorkspace/main.3.2.2.1"} s={59} label={"Edit Package"} target="ContentPackageEditor">
<T id={"HomeWorkspace/main.3.2.2.1.1"} s={60} value={"Edit Package"} />
</Action>
<Action id={"HomeWorkspace/main.3.2.2.2"} s={61} label={"Publish"} target="MultiAccountPublishing">
<Glyph id={"HomeWorkspace/main.3.2.2.2.1"} s={62} name={"send"} />
<T id={"HomeWorkspace/main.3.2.2.2.2"} s={63} value={"Publish"} />
</Action>
</V>
</V>
</V>
<V id={"HomeWorkspace/main.4"} s={13}>
<V id={"HomeWorkspace/main.4.1"} s={14}>
<T id={"HomeWorkspace/queues-heading"} s={15} value={"Queues by Account"} />
<Action id={"HomeWorkspace/main.4.1.2"} s={64} label={"View all"} target="MultiAccountPublishing">
<T id={"HomeWorkspace/main.4.1.2.1"} s={32} value={"View all"} />
</Action>
</V>
<V id={"HomeWorkspace/main.4.2"} s={65}>
<Action id={"HomeWorkspace/main.4.2.1"} s={66} label={"@tpt.gaming · TikTok 2 clips ready · Next 20:00 2 QUEUED"} target="MultiAccountPublishing">
<V id={"HomeWorkspace/main.4.2.1.1"} s={67}>
<Picture id={"HomeWorkspace/main.4.2.1.1.1"} s={68} alt={"TPT Gaming avatar"} fit="cover" />
<V id={"HomeWorkspace/main.4.2.1.1.2"} s={24}>
<T id={"HomeWorkspace/main.4.2.1.1.2.1"} s={54} value={"@tpt.gaming · TikTok"} />
<T id={"HomeWorkspace/main.4.2.1.1.2.2"} s={69} value={"2 clips ready · Next 20:00"} />
</V>
</V>
<T id={"HomeWorkspace/main.4.2.1.2"} s={70} value={"2 QUEUED"} />
</Action>
<Action id={"HomeWorkspace/main.4.2.2"} s={71} label={"@tpt.tech · IG & Shorts 1 awaiting confirmation CONFIRM"} target="MultiAccountPublishing">
<V id={"HomeWorkspace/main.4.2.2.1"} s={67}>
<Picture id={"HomeWorkspace/main.4.2.2.1.1"} s={68} alt={"TPT Tech avatar"} fit="cover" />
<V id={"HomeWorkspace/main.4.2.2.1.2"} s={24}>
<T id={"HomeWorkspace/main.4.2.2.1.2.1"} s={54} value={"@tpt.tech · IG & Shorts"} />
<T id={"HomeWorkspace/main.4.2.2.1.2.2"} s={69} value={"1 awaiting confirmation"} />
</V>
</V>
<T id={"HomeWorkspace/main.4.2.2.2"} s={72} value={"CONFIRM"} />
</Action>
</V>
</V>
<V id={"HomeWorkspace/main.5"} s={30}>
<V id={"HomeWorkspace/main.5.1"} s={14}>
<T id={"HomeWorkspace/tools-heading"} s={15} value={"Quick MediaTools"} />
<Action id={"HomeWorkspace/main.5.1.2"} s={64} label={"All 9 tools"} target="MediaTools">
<T id={"HomeWorkspace/main.5.1.2.1"} s={32} value={"All 9 tools"} />
</Action>
</V>
<V id={"HomeWorkspace/main.5.2"} s={34}>
<Action id={"HomeWorkspace/main.5.2.1"} s={73} label={"Lossless Cut"} target="LosslessVideoEditor">
<Glyph id={"HomeWorkspace/main.5.2.1.1"} s={74} name={"content_cut"} />
<T id={"HomeWorkspace/main.5.2.1.2"} s={60} value={"Lossless Cut"} />
</Action>
<Action id={"HomeWorkspace/main.5.2.2"} s={73} label={"Re-export"} target="VideoReexport">
<Glyph id={"HomeWorkspace/main.5.2.2.1"} s={75} name={"tune"} />
<T id={"HomeWorkspace/main.5.2.2.2"} s={60} value={"Re-export"} />
</Action>
<Action id={"HomeWorkspace/main.5.2.3"} s={73} label={"Downloader"} target="MediaDownloader">
<Glyph id={"HomeWorkspace/main.5.2.3.1"} s={74} name={"download"} />
<T id={"HomeWorkspace/main.5.2.3.2"} s={60} value={"Downloader"} />
</Action>
</V>
<V id={"HomeWorkspace/main.5.3"} s={76}>
<V id={"HomeWorkspace/main.5.3.1"} s={53}>
<V id={"HomeWorkspace/main.5.3.1.1"} s={77}>
<Glyph id={"HomeWorkspace/main.5.3.1.1.1"} s={78} name={"compress"} />
<T id={"HomeWorkspace/main.5.3.1.1.2"} s={79} value={"Re-export: Saigon_Vlog_02.mp4"} />
</V>
<T id={"HomeWorkspace/main.5.3.1.2"} s={16} value={"78%"} />
</V>
<V id={"HomeWorkspace/main.5.3.2"} s={80}>
<V id={"HomeWorkspace/main.5.3.2.1"} s={81} />
</V>
<V id={"HomeWorkspace/main.5.3.3"} s={45}>
<T id={"HomeWorkspace/main.5.3.3.1"} s={48} value={"H.265 · 1080p60 · Preserving original"} />
<Action id={"HomeWorkspace/main.5.3.3.2"} s={82} label={"Cancel"}>
<T id={"HomeWorkspace/main.5.3.3.2.1"} s={83} value={"Cancel"} />
</Action>
</V>
</V>
</V>
</V>
</Frame>
);}
