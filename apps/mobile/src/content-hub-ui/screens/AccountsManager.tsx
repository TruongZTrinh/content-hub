// Translated from Stitch: multi_account_manager/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function AccountsManager(){return (
<Frame header={<V id={"AccountsManager/header"} s={0}>
<V id={"AccountsManager/header.1"} s={1}>
<V id={"AccountsManager/header.1.1"} s={2}>
<Glyph id={"AccountsManager/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"AccountsManager/header.1.2"} s={4}>
<T id={"AccountsManager/header.1.2.1"} s={5} value={"Accounts"} />
<T id={"AccountsManager/header.1.2.2"} s={6} value={"7 CONFIGURED · NO PASSWORDS"} />
</V>
</V>
<V id={"AccountsManager/header.2"} s={7}>
<Action id={"AccountsManager/header.2.1"} s={10} label={"Settings"} target="SettingsManagement">
<Glyph id={"AccountsManager/header.2.1.1"} s={11} name={"settings"} />
</Action>
<Action id={"AccountsManager/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"AccountsManager/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"AccountsManager/nav"} s={84}>
<Action id={"AccountsManager/nav.1"} s={88} label={"Home"} target="HomeWorkspace">
<Glyph id={"AccountsManager/nav.1.1"} s={89} name={"home"} />
<T id={"AccountsManager/nav.1.2"} s={90} value={"Home"} />
</Action>
<Action id={"AccountsManager/nav.2"} s={88} label={"Library"} target="ContentLibrary">
<Glyph id={"AccountsManager/nav.2.1"} s={89} name={"video_library"} />
<T id={"AccountsManager/nav.2.2"} s={90} value={"Library"} />
</Action>
<V id={"AccountsManager/nav.3"} s={91}>
<Action id={"AccountsManager/nav.3.1"} s={92} label={"Create Content Package"} target="ContentPackageEditor">
<Glyph id={"AccountsManager/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"AccountsManager/nav.4"} s={88} label={"Publishing"} target="MultiAccountPublishing">
<Glyph id={"AccountsManager/nav.4.1"} s={89} name={"send"} />
<T id={"AccountsManager/nav.4.2"} s={90} value={"Publishing"} />
</Action>
<Action id={"AccountsManager/nav.5"} s={85} label={"Accounts"} target="AccountsManager" selected>
<V id={"AccountsManager/nav.5.1"} s={86}>
<Glyph id={"AccountsManager/nav.5.1.1"} s={74} name={"manage_accounts"} />
</V>
<T id={"AccountsManager/nav.5.2"} s={87} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"AccountsManager/main"} s={178}>
<V id={"AccountsManager/main.1"} s={437}>
<V id={"AccountsManager/main.1.1"} s={438}>
<T id={"AccountsManager/main.1.1.1"} s={439} value={"LAST CONFIRMED: @tpt.tech"} />
<T id={"AccountsManager/main.1.1.2"} s={440} value={"Quick TikTok Switcher"} />
<T id={"AccountsManager/main.1.1.3"} s={286} value={"Optional handoff · Manual fallback ready"} />
</V>
<Action id={"AccountsManager/open-switcher"} s={441} label={"Switch"}>
<T id={"AccountsManager/main.1.2.1"} s={442} value={"Switch"} />
</Action>
</V>
<V id={"AccountsManager/main.2"} s={30}>
<V id={"AccountsManager/main.2.1"} s={14}>
<T id={"AccountsManager/accounts-heading"} s={121} value={"Managed Creator Accounts"} />
<Action id={"AccountsManager/main.2.1.2"} s={64} label={"+ Add Account"}>
<T id={"AccountsManager/main.2.1.2.1"} s={32} value={"+ Add Account"} />
</Action>
</V>
<V id={"AccountsManager/main.2.2"} s={171}>
<V id={"AccountsManager/main.2.2.1"} s={67}>
<Picture id={"AccountsManager/main.2.2.1.1"} s={443} alt={"tpt.tech avatar"} fit="cover" />
<V id={"AccountsManager/main.2.2.1.2"} s={24}>
<V id={"AccountsManager/main.2.2.1.2.1"} s={7}>
<T id={"AccountsManager/main.2.2.1.2.1.1"} s={54} value={"@tpt.tech"} />
<Glyph id={"AccountsManager/main.2.2.1.2.1.2"} s={444} name={"star"} />
</V>
<T id={"AccountsManager/main.2.2.1.2.2"} s={134} value={"TikTok · Technology · VI/EN"} />
</V>
</V>
<Action id={"AccountsManager/main.2.2.2"} s={445} label={"1 QUEUED"} target="MultiAccountPublishing">
<T id={"AccountsManager/main.2.2.2.1"} s={420} value={"1 QUEUED"} />
</Action>
</V>
<V id={"AccountsManager/main.2.3"} s={171}>
<V id={"AccountsManager/main.2.3.1"} s={67}>
<Picture id={"AccountsManager/main.2.3.1.1"} s={443} alt={"ptplay.vn avatar"} fit="cover" />
<V id={"AccountsManager/main.2.3.1.2"} s={24}>
<T id={"AccountsManager/main.2.3.1.2.1"} s={54} value={"@ptplay.vn"} />
<T id={"AccountsManager/main.2.3.1.2.2"} s={134} value={"TikTok & Shorts · Gaming · VI"} />
</V>
</V>
<Action id={"AccountsManager/main.2.3.2"} s={445} label={"2 QUEUED"} target="MultiAccountPublishing">
<T id={"AccountsManager/main.2.3.2.1"} s={420} value={"2 QUEUED"} />
</Action>
</V>
<V id={"AccountsManager/main.2.4"} s={171}>
<V id={"AccountsManager/main.2.4.1"} s={67}>
<T id={"AccountsManager/main.2.4.1.1"} s={446} value={"TC"} />
<V id={"AccountsManager/main.2.4.1.2"} s={24}>
<T id={"AccountsManager/main.2.4.1.2.1"} s={54} value={"@tpt.cats"} />
<T id={"AccountsManager/main.2.4.1.2.2"} s={134} value={"TikTok & Reels · Cats EN/VN"} />
</V>
</V>
<T id={"AccountsManager/main.2.4.2"} s={447} value={"IDLE"} />
</V>
<V id={"AccountsManager/main.2.5"} s={171}>
<V id={"AccountsManager/main.2.5.1"} s={67}>
<T id={"AccountsManager/main.2.5.1.1"} s={448} value={"EP"} />
<V id={"AccountsManager/main.2.5.1.2"} s={24}>
<T id={"AccountsManager/main.2.5.1.2.1"} s={54} value={"@english.pt4"} />
<T id={"AccountsManager/main.2.5.1.2.2"} s={134} value={"IG & TikTok · English Learning"} />
</V>
</V>
<T id={"AccountsManager/main.2.5.2"} s={447} value={"IDLE"} />
</V>
</V>
<V id={"AccountsManager/main.3"} s={258}>
<V id={"AccountsManager/main.3.1"} s={24}>
<T id={"AccountsManager/main.3.1.1"} s={227} value={"Account Hub Metadata Link"} />
<T id={"AccountsManager/main.3.1.2"} s={69} value={"Optional profile sync · Zero credentials stored"} />
</V>
<Action id={"AccountsManager/main.3.2"} s={449} label={"Refresh"}>
<T id={"AccountsManager/main.3.2.1"} s={87} value={"Refresh"} />
</Action>
</V>
</V>
<Overlay id="AccountsManager/switcher-sheet"><V id={"AccountsManager/switcher-sheet"} s={94}>
<Action id={"AccountsManager/switcher-scrim"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"AccountsManager/switcher-sheet.2"} s={96}>
<V id={"AccountsManager/switcher-sheet.2.1"} s={97} />
<V id={"AccountsManager/switcher-sheet.2.2"} s={98}>
<T id={"AccountsManager/switcher-title"} s={99} value={"Switch TikTok Account"} />
<Action id={"AccountsManager/close-switcher"} s={213} label={"Close switcher"}>
<Glyph id={"AccountsManager/switcher-sheet.2.2.2.1"} s={110} name={"close"} />
</Action>
</V>
<V id={"AccountsManager/switcher-sheet.2.3"} s={450}>
<Glyph id={"AccountsManager/switcher-sheet.2.3.1"} s={396} name={"info"} />
<T id={"AccountsManager/switcher-sheet.2.3.2"} s={69} value={"Current confirmed: @tpt.tech. Target: @tpt.cats. If Android Accessibility automation is disabled or TikTok UI differs, manual switching fallback opens TikTok directly."} />
</V>
<Action id={"AccountsManager/dismiss-switcher"} s={451} label={"Launch TikTok (@tpt.cats)"}>
<T id={"AccountsManager/switcher-sheet.2.4.1"} s={106} value={"Launch TikTok (@tpt.cats)"} />
</Action>
</V>
</V></Overlay>
</Frame>
);}
