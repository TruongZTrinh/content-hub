// Translated from Stitch: multi_account_publishing/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function MultiAccountPublishing(){return (
<Frame header={<V id={"MultiAccountPublishing/header"} s={0}>
<V id={"MultiAccountPublishing/header.1"} s={1}>
<V id={"MultiAccountPublishing/header.1.1"} s={2}>
<Glyph id={"MultiAccountPublishing/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"MultiAccountPublishing/header.1.2"} s={4}>
<T id={"MultiAccountPublishing/header.1.2.1"} s={5} value={"Publishing"} />
<T id={"MultiAccountPublishing/header.1.2.2"} s={6} value={"MULTI-ACCOUNT QUEUE"} />
</V>
</V>
<V id={"MultiAccountPublishing/header.2"} s={7}>
<Action id={"MultiAccountPublishing/open-switcher"} s={144} label={"Switcher"}>
<Glyph id={"MultiAccountPublishing/header.2.1.1"} s={145} name={"swap_horiz"} />
<T id={"MultiAccountPublishing/header.2.1.2"} s={146} value={"Switcher"} />
</Action>
<Action id={"MultiAccountPublishing/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"MultiAccountPublishing/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"MultiAccountPublishing/nav"} s={84}>
<Action id={"MultiAccountPublishing/nav.1"} s={88} label={"Home"} target="HomeWorkspace">
<Glyph id={"MultiAccountPublishing/nav.1.1"} s={89} name={"home"} />
<T id={"MultiAccountPublishing/nav.1.2"} s={90} value={"Home"} />
</Action>
<Action id={"MultiAccountPublishing/nav.2"} s={88} label={"Library"} target="ContentLibrary">
<Glyph id={"MultiAccountPublishing/nav.2.1"} s={89} name={"video_library"} />
<T id={"MultiAccountPublishing/nav.2.2"} s={90} value={"Library"} />
</Action>
<V id={"MultiAccountPublishing/nav.3"} s={91}>
<Action id={"MultiAccountPublishing/nav.3.1"} s={92} label={"Create Content Package"} target="ContentPackageEditor">
<Glyph id={"MultiAccountPublishing/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"MultiAccountPublishing/nav.4"} s={85} label={"Publishing"} target="MultiAccountPublishing" selected>
<V id={"MultiAccountPublishing/nav.4.1"} s={86}>
<Glyph id={"MultiAccountPublishing/nav.4.1.1"} s={74} name={"send"} />
</V>
<T id={"MultiAccountPublishing/nav.4.2"} s={87} value={"Publishing"} />
</Action>
<Action id={"MultiAccountPublishing/nav.5"} s={88} label={"Accounts"} target="AccountsManager">
<Glyph id={"MultiAccountPublishing/nav.5.1"} s={89} name={"manage_accounts"} />
<T id={"MultiAccountPublishing/nav.5.2"} s={90} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"MultiAccountPublishing/main"} s={178}>
<V id={"MultiAccountPublishing/main.1"} s={467}>
<Action id={"MultiAccountPublishing/main.1.1"} s={468} label={"@tpt.gaming TikTok · Verified"}>
<Picture id={"MultiAccountPublishing/main.1.1.1"} s={469} alt={"TPT Gaming"} fit="cover" />
<V id={"MultiAccountPublishing/main.1.1.2"} s={470}>
<T id={"MultiAccountPublishing/main.1.1.2.1"} s={471} value={"@tpt.gaming"} />
<T id={"MultiAccountPublishing/main.1.1.2.2"} s={472} value={"TikTok · Verified"} />
</V>
</Action>
<Action id={"MultiAccountPublishing/main.1.2"} s={473} label={"@tpt.tech Instagram · 1"}>
<Picture id={"MultiAccountPublishing/main.1.2.1"} s={474} alt={"TPT Tech"} fit="cover" />
<V id={"MultiAccountPublishing/main.1.2.2"} s={294}>
<T id={"MultiAccountPublishing/main.1.2.2.1"} s={475} value={"@tpt.tech"} />
<T id={"MultiAccountPublishing/main.1.2.2.2"} s={476} value={"Instagram · 1"} />
</V>
</Action>
</V>
<V id={"MultiAccountPublishing/main.2"} s={289}>
<V id={"MultiAccountPublishing/main.2.1"} s={247}>
<Action id={"MultiAccountPublishing/tab-queue"} s={477} label={"Queue (2)"} selected>
<Glyph id={"MultiAccountPublishing/main.2.1.1.1"} s={478} name={"schedule_send"} />
<T id={"MultiAccountPublishing/main.2.1.1.2"} s={303} value={"Queue (2)"} />
</Action>
<Action id={"MultiAccountPublishing/tab-history"} s={479} label={"History (14)"}>
<Glyph id={"MultiAccountPublishing/main.2.1.2.1"} s={480} name={"history"} />
<T id={"MultiAccountPublishing/main.2.1.2.2"} s={305} value={"History (14)"} />
</Action>
</V>
<V id={"MultiAccountPublishing/panel-queue"} s={481}>
<V id={"MultiAccountPublishing/main.2.2.1"} s={482}>
<V id={"MultiAccountPublishing/main.2.2.1.1"} s={50}>
<Picture id={"MultiAccountPublishing/main.2.2.1.1.1"} s={51} alt={"Valorant clutch clip"} fit="cover" />
<V id={"MultiAccountPublishing/main.2.2.1.1.2"} s={52}>
<V id={"MultiAccountPublishing/main.2.2.1.1.2.1"} s={53}>
<T id={"MultiAccountPublishing/main.2.2.1.1.2.1.1"} s={54} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"MultiAccountPublishing/main.2.2.1.1.2.1.2"} s={165} value={"Confirm"} />
</V>
<T id={"MultiAccountPublishing/main.2.2.1.1.2.2"} s={69} value={"Shared to TikTok. Confirm once posted on @tpt.gaming."} />
</V>
</V>
<V id={"MultiAccountPublishing/main.2.2.1.2"} s={368}>
<Action id={"MultiAccountPublishing/main.2.2.1.2.1"} s={483} label={"Copy Caption"}>
<Glyph id={"MultiAccountPublishing/main.2.2.1.2.1.1"} s={219} name={"content_copy"} />
<T id={"MultiAccountPublishing/main.2.2.1.2.1.2"} s={60} value={"Copy Caption"} />
</Action>
<Action id={"MultiAccountPublishing/main.2.2.1.2.2"} s={484} label={"Confirm Published"}>
<Glyph id={"MultiAccountPublishing/main.2.2.1.2.2.1"} s={62} name={"task_alt"} />
<T id={"MultiAccountPublishing/main.2.2.1.2.2.2"} s={63} value={"Confirm Published"} />
</Action>
</V>
</V>
<V id={"MultiAccountPublishing/main.2.2.2"} s={49}>
<V id={"MultiAccountPublishing/main.2.2.2.1"} s={50}>
<Picture id={"MultiAccountPublishing/main.2.2.2.1.1"} s={51} alt={"Desk setup carousel"} fit="cover" />
<V id={"MultiAccountPublishing/main.2.2.2.1.2"} s={52}>
<V id={"MultiAccountPublishing/main.2.2.2.1.2.1"} s={53}>
<T id={"MultiAccountPublishing/main.2.2.2.1.2.1.1"} s={54} value={"Góc làm việc TPT 2026"} />
<T id={"MultiAccountPublishing/main.2.2.2.1.2.1.2"} s={55} value={"Ready"} />
</V>
<T id={"MultiAccountPublishing/main.2.2.2.1.2.2"} s={69} value={"@tpt.tech · Scheduled 19:30 · 4 slides"} />
</V>
</V>
<V id={"MultiAccountPublishing/main.2.2.2.2"} s={368}>
<Action id={"MultiAccountPublishing/main.2.2.2.2.1"} s={483} label={"Copy Caption"}>
<Glyph id={"MultiAccountPublishing/main.2.2.2.2.1.1"} s={219} name={"content_copy"} />
<T id={"MultiAccountPublishing/main.2.2.2.2.1.2"} s={60} value={"Copy Caption"} />
</Action>
<Action id={"MultiAccountPublishing/main.2.2.2.2.2"} s={485} label={"Share Media"}>
<Glyph id={"MultiAccountPublishing/main.2.2.2.2.2.1"} s={145} name={"ios_share"} />
<T id={"MultiAccountPublishing/main.2.2.2.2.2.2"} s={146} value={"Share Media"} />
</Action>
</V>
</V>
</V>
<V id={"MultiAccountPublishing/panel-history"} s={486} hidden>
<V id={"MultiAccountPublishing/main.2.3.1"} s={487}>
<V id={"MultiAccountPublishing/main.2.3.1.1"} s={289}>
<T id={"MultiAccountPublishing/main.2.3.1.1.1"} s={227} value={"Setup_Keycaps_Macro.mp4"} />
<T id={"MultiAccountPublishing/main.2.3.1.1.2"} s={135} value={"@tpt.tech · Confirmed Yesterday 20:15"} />
</V>
<Glyph id={"MultiAccountPublishing/main.2.3.1.2"} s={75} name={"verified"} />
</V>
</V>
</V>
</V>
<Overlay id="MultiAccountPublishing/switcher-sheet"><V id={"MultiAccountPublishing/switcher-sheet"} s={94}>
<Action id={"MultiAccountPublishing/switcher-scrim"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"MultiAccountPublishing/switcher-sheet.2"} s={96}>
<V id={"MultiAccountPublishing/switcher-sheet.2.1"} s={97} />
<V id={"MultiAccountPublishing/switcher-sheet.2.2"} s={98}>
<T id={"MultiAccountPublishing/switcher-title"} s={99} value={"Quick Account Switcher"} />
<Action id={"MultiAccountPublishing/close-switcher"} s={100} label={"Close switcher"}>
<Glyph id={"MultiAccountPublishing/switcher-sheet.2.2.2.1"} s={11} name={"close"} />
</Action>
</V>
<V id={"MultiAccountPublishing/switcher-sheet.2.3"} s={395}>
<Glyph id={"MultiAccountPublishing/switcher-sheet.2.3.1"} s={396} name={"info"} />
<V id={"MultiAccountPublishing/switcher-sheet.2.3.2"} s={397}>
<T id={"MultiAccountPublishing/switcher-sheet.2.3.2.1"} s={227} value={"Manual Fallback Required (TikTok)"} />
<T id={"MultiAccountPublishing/switcher-sheet.2.3.2.2"} s={69} value={"TikTok does not allow external apps to switch accounts automatically. Verify @tpt.gaming is active in TikTok before tapping Post."} />
</V>
</V>
<Action id={"MultiAccountPublishing/dismiss-switcher-btn"} s={451} label={"Copy Caption & Open TikTok"}>
<T id={"MultiAccountPublishing/switcher-sheet.2.4.1"} s={106} value={"Copy Caption & Open TikTok"} />
</Action>
</V>
</V></Overlay>
</Frame>
);}
