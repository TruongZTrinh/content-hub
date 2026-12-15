// Translated from Stitch: publishing_detail_confirmation/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function PublishingDetail(){return (
<Frame header={<V id={"PublishingDetail/header"} s={0}>
<V id={"PublishingDetail/header.1"} s={180}>
<Action id={"PublishingDetail/header.1.1"} s={109} label={"Back to Publishing"} target="MultiAccountPublishing">
<Glyph id={"PublishingDetail/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"PublishingDetail/header.1.2"} s={24}>
<T id={"PublishingDetail/header.1.2.1"} s={176} value={"Publish & Confirm"} />
<T id={"PublishingDetail/header.1.2.2"} s={488} value={"AWAITING CONFIRMATION"} />
</V>
</V>
<Action id={"PublishingDetail/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"PublishingDetail/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"PublishingDetail/main"} s={178}>
<V id={"PublishingDetail/main.1"} s={49}>
<V id={"PublishingDetail/main.1.1"} s={299}>
<Picture id={"PublishingDetail/main.1.1.1"} s={51} alt={"Góc làm việc TPT 2026"} fit="cover" />
<V id={"PublishingDetail/main.1.1.2"} s={400}>
<T id={"PublishingDetail/main.1.1.2.1"} s={176} value={"Góc làm việc TPT 2026"} />
<T id={"PublishingDetail/main.1.1.2.2"} s={48} value={"4 slides · 1080×1350 · Ready"} />
</V>
</V>
<V id={"PublishingDetail/main.1.2"} s={489}>
<V id={"PublishingDetail/main.1.2.1"} s={180}>
<Picture id={"PublishingDetail/main.1.2.1.1"} s={490} alt={"TPT Tech"} fit="cover" />
<V id={"PublishingDetail/main.1.2.1.2"} s={24}>
<T id={"PublishingDetail/main.1.2.1.2.1"} s={142} value={"@tpt.tech"} />
<T id={"PublishingDetail/main.1.2.1.2.2"} s={159} value={"Selected target account"} />
</V>
</V>
<Action id={"PublishingDetail/main.1.2.2"} s={491} label={"Switch"} target="TikTokAccountSwitcher">
<T id={"PublishingDetail/main.1.2.2.1"} s={87} value={"Switch"} />
</Action>
</V>
</V>
<V id={"PublishingDetail/main.2"} s={183}>
<V id={"PublishingDetail/main.2.1"} s={98}>
<T id={"PublishingDetail/main.2.1.1"} s={227} value={"1. Caption & Hashtags"} />
<Action id={"PublishingDetail/copy-caption-btn"} s={230} label={"Copy"}>
<Glyph id={"PublishingDetail/main.2.1.2.1"} s={492} name={"content_copy"} />
<T id={"PublishingDetail/copy-label"} s={232} value={"Copy"} />
</Action>
</V>
<T id={"PublishingDetail/main.2.2"} s={493} value={"Nâng cấp góc setup tối giản 2026: màn hình OLED, đèn monitor bar và phím custom gõ cực êm. #goclamviec #desksetup #tpttech"} />
</V>
<V id={"PublishingDetail/main.3"} s={183}>
<T id={"PublishingDetail/main.3.1"} s={227} value={"2. Launch & Share Media"} />
<Action id={"PublishingDetail/main.3.2"} s={313} label={"Open TikTok & Share Carousel"} target="TikTokAccountSwitcher">
<Glyph id={"PublishingDetail/main.3.2.1"} s={244} name={"ios_share"} />
<T id={"PublishingDetail/main.3.2.2"} s={106} value={"Open TikTok & Share Carousel"} />
</Action>
</V>
<V id={"PublishingDetail/main.4"} s={49}>
<V id={"PublishingDetail/main.4.1"} s={289}>
<T id={"PublishingDetail/main.4.1.1"} s={227} value={"3. Confirm Publication Status"} />
<T id={"PublishingDetail/main.4.1.2"} s={69} value={"Content Hub never marks a post as published automatically. Confirm after posting in TikTok."} />
</V>
<V id={"PublishingDetail/main.4.2"} s={368}>
<Action id={"PublishingDetail/confirm-pub-btn"} s={414} label={"Confirm Posted"}>
<Glyph id={"PublishingDetail/main.4.2.1.1"} s={241} name={"check_circle"} />
<T id={"PublishingDetail/main.4.2.1.2"} s={242} value={"Confirm Posted"} />
</Action>
<Action id={"PublishingDetail/main.4.2.2"} s={494} label={"Mark Failed"}>
<Glyph id={"PublishingDetail/main.4.2.2.1"} s={495} name={"error_outline"} />
<T id={"PublishingDetail/main.4.2.2.2"} s={496} value={"Mark Failed"} />
</Action>
</V>
<V id={"PublishingDetail/confirmed-banner"} s={497} hidden>
<Glyph id={"PublishingDetail/main.4.3.1"} s={37} name={"verified"} />
<T id={"PublishingDetail/main.4.3.2"} s={146} value={"Marked Published · Archived to History"} />
</V>
</V>
<V id={"PublishingDetail/main.5"} s={76}>
<T id={"PublishingDetail/main.5.1"} s={121} value={"Activity Log"} />
<V id={"PublishingDetail/main.5.2"} s={498}>
<T id={"PublishingDetail/main.5.2.1"} s={48} value={"19:22 · Package verified"} />
<T id={"PublishingDetail/main.5.2.2"} s={48} value={"OK"} />
</V>
<V id={"PublishingDetail/main.5.3"} s={498}>
<T id={"PublishingDetail/main.5.3.1"} s={48} value={"19:28 · Caption copied"} />
<T id={"PublishingDetail/main.5.3.2"} s={48} value={"OK"} />
</V>
</V>
</V>
</Frame>
);}
