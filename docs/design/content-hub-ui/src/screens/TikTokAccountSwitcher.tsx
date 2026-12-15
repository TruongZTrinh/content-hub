// Translated from Stitch: tiktok_quick_account_switcher/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function TikTokAccountSwitcher(){return (
<Frame header={<V id={"TikTokAccountSwitcher/header"} s={0}>
<V id={"TikTokAccountSwitcher/header.1"} s={180}>
<Action id={"TikTokAccountSwitcher/header.1.1"} s={109} label={"Back to Accounts"} target="AccountsManager">
<Glyph id={"TikTokAccountSwitcher/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"TikTokAccountSwitcher/header.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/header.1.2.1"} s={176} value={"TikTok Switcher"} />
<T id={"TikTokAccountSwitcher/header.1.2.2"} s={186} value={"AUTHORIZED HANDOFF"} />
</V>
</V>
<Action id={"TikTokAccountSwitcher/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"TikTokAccountSwitcher/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"TikTokAccountSwitcher/main"} s={178}>
<V id={"TikTokAccountSwitcher/main.1"} s={251}>
<Action id={"TikTokAccountSwitcher/main.1.1"} s={118} label={"1. Select"}>
<T id={"TikTokAccountSwitcher/main.1.1.1"} s={63} value={"1. Select"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.1.2"} s={119} label={"2. Verify"}>
<T id={"TikTokAccountSwitcher/main.1.2.1"} s={120} value={"2. Verify"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.1.3"} s={119} label={"3. Permission"}>
<T id={"TikTokAccountSwitcher/main.1.3.1"} s={120} value={"3. Permission"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.1.4"} s={119} label={"4. Fallback"}>
<T id={"TikTokAccountSwitcher/main.1.4.1"} s={120} value={"4. Fallback"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.1.5"} s={119} label={"5. Cancelled"}>
<T id={"TikTokAccountSwitcher/main.1.5.1"} s={120} value={"5. Cancelled"} />
</Action>
</V>
<V id={"TikTokAccountSwitcher/panel-select"} s={452}>
<V id={"TikTokAccountSwitcher/main.2.1"} s={98}>
<T id={"TikTokAccountSwitcher/main.2.1.1"} s={99} value={"Select TikTok Account"} />
<T id={"TikTokAccountSwitcher/main.2.1.2"} s={254} value={"NO PASSWORDS"} />
</V>
<V id={"TikTokAccountSwitcher/main.2.2"} s={453}>
<V id={"TikTokAccountSwitcher/main.2.2.1"} s={67}>
<Picture id={"TikTokAccountSwitcher/main.2.2.1.1"} s={443} alt={"TPT Gaming"} fit="cover" />
<V id={"TikTokAccountSwitcher/main.2.2.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.2.2.1.2.1"} s={54} value={"@tpt.gaming"} />
<T id={"TikTokAccountSwitcher/main.2.2.1.2.2"} s={134} value={"Valorant & FPS Clips"} />
</V>
</V>
<Choice id={"TikTokAccountSwitcher/main.2.2.2"} s={454} radio={true} initial={true} group={"tt-acc"} />
</V>
<V id={"TikTokAccountSwitcher/main.2.3"} s={455}>
<V id={"TikTokAccountSwitcher/main.2.3.1"} s={67}>
<Picture id={"TikTokAccountSwitcher/main.2.3.1.1"} s={443} alt={"TPT Tech"} fit="cover" />
<V id={"TikTokAccountSwitcher/main.2.3.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.2.3.1.2.1"} s={54} value={"@tpt.tech"} />
<T id={"TikTokAccountSwitcher/main.2.3.1.2.2"} s={134} value={"Desk Setup & Gear"} />
</V>
</V>
<Choice id={"TikTokAccountSwitcher/main.2.3.2"} s={454} radio={true} initial={false} group={"tt-acc"} />
</V>
<Action id={"TikTokAccountSwitcher/main.2.4"} s={456} label={"Switch & Open TikTok"}>
<Glyph id={"TikTokAccountSwitcher/main.2.4.1"} s={244} name={"open_in_new"} />
<T id={"TikTokAccountSwitcher/main.2.4.2"} s={106} value={"Switch & Open TikTok"} />
</Action>
</V>
<V id={"TikTokAccountSwitcher/panel-verify"} s={452} hidden>
<V id={"TikTokAccountSwitcher/main.3.1"} s={299}>
<V id={"TikTokAccountSwitcher/main.3.1.1"} s={457}>
<Glyph id={"TikTokAccountSwitcher/main.3.1.1.1"} s={316} name={"verified_user"} />
</V>
<V id={"TikTokAccountSwitcher/main.3.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.3.1.2.1"} s={15} value={"Verify Active Account"} />
<T id={"TikTokAccountSwitcher/main.3.1.2.2"} s={69} value={"Confirm TikTok is on @tpt.gaming before sharing"} />
</V>
</V>
<V id={"TikTokAccountSwitcher/main.3.2"} s={368}>
<Action id={"TikTokAccountSwitcher/main.3.2.1"} s={458} label={"Wrong Account"}>
<T id={"TikTokAccountSwitcher/main.3.2.1.1"} s={60} value={"Wrong Account"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.3.2.2"} s={459} label={"Confirmed, Share"} target="PublishingDetail">
<T id={"TikTokAccountSwitcher/main.3.2.2.1"} s={63} value={"Confirmed, Share"} />
</Action>
</V>
</V>
<V id={"TikTokAccountSwitcher/panel-permission"} s={452} hidden>
<V id={"TikTokAccountSwitcher/main.4.1"} s={50}>
<V id={"TikTokAccountSwitcher/main.4.1.1"} s={460}>
<Glyph id={"TikTokAccountSwitcher/main.4.1.1.1"} s={461} name={"accessibility_new"} />
</V>
<V id={"TikTokAccountSwitcher/main.4.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.4.1.2.1"} s={15} value={"Optional Switcher Permission"} />
<T id={"TikTokAccountSwitcher/main.4.1.2.2"} s={69} value={"User-authorized Android App Switcher helper is disabled. Enable it in Settings or use Manual Fallback anytime."} />
</V>
</V>
<V id={"TikTokAccountSwitcher/main.4.2"} s={368}>
<Action id={"TikTokAccountSwitcher/main.4.2.1"} s={458} label={"Use Manual"}>
<T id={"TikTokAccountSwitcher/main.4.2.1.1"} s={60} value={"Use Manual"} />
</Action>
<Action id={"TikTokAccountSwitcher/main.4.2.2"} s={459} label={"Open Settings"} target="SettingsManagement">
<T id={"TikTokAccountSwitcher/main.4.2.2.1"} s={63} value={"Open Settings"} />
</Action>
</V>
</V>
<V id={"TikTokAccountSwitcher/panel-fallback"} s={452} hidden>
<V id={"TikTokAccountSwitcher/main.5.1"} s={50}>
<V id={"TikTokAccountSwitcher/main.5.1.1"} s={462}>
<Glyph id={"TikTokAccountSwitcher/main.5.1.1.1"} s={300} name={"touch_app"} />
</V>
<V id={"TikTokAccountSwitcher/main.5.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.5.1.2.1"} s={15} value={"Manual Switch Fallback"} />
<T id={"TikTokAccountSwitcher/main.5.1.2.2"} s={69} value={"TikTok layout changed or auto-switch skipped. Copy caption, open TikTok, and switch to @tpt.gaming manually."} />
</V>
</V>
<Action id={"TikTokAccountSwitcher/main.5.2"} s={463} label={"Open TikTok Manually"}>
<Glyph id={"TikTokAccountSwitcher/main.5.2.1"} s={244} name={"open_in_new"} />
<T id={"TikTokAccountSwitcher/main.5.2.2"} s={106} value={"Open TikTok Manually"} />
</Action>
</V>
<V id={"TikTokAccountSwitcher/panel-unavailable"} s={452} hidden>
<V id={"TikTokAccountSwitcher/main.6.1"} s={50}>
<V id={"TikTokAccountSwitcher/main.6.1.1"} s={464}>
<Glyph id={"TikTokAccountSwitcher/main.6.1.1.1"} s={465} name={"cancel"} />
</V>
<V id={"TikTokAccountSwitcher/main.6.1.2"} s={24}>
<T id={"TikTokAccountSwitcher/main.6.1.2.1"} s={15} value={"Switch Cancelled or Unavailable"} />
<T id={"TikTokAccountSwitcher/main.6.1.2.2"} s={69} value={"TikTok app not detected or switch cancelled by user. Your package remains safely queued."} />
</V>
</V>
<Action id={"TikTokAccountSwitcher/main.6.2"} s={466} label={"Return to Queue"} target="MultiAccountPublishing">
<T id={"TikTokAccountSwitcher/main.6.2.1"} s={60} value={"Return to Queue"} />
</Action>
</V>
</V>
</Frame>
);}
