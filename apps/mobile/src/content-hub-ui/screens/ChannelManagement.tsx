// Translated from Stitch: channel_management/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ChannelManagement(){return (
<Frame header={<V id={"ChannelManagement/header"} s={0}>
<V id={"ChannelManagement/header.1"} s={180}>
<Action id={"ChannelManagement/header.1.1"} s={109} label={"Back to Settings"} target="SettingsManagement">
<Glyph id={"ChannelManagement/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"ChannelManagement/header.1.2"} s={24}>
<T id={"ChannelManagement/header.1.2.1"} s={176} value={"Channel Management"} />
<T id={"ChannelManagement/header.1.2.2"} s={186} value={"3 ACTIVE CHANNELS"} />
</V>
</V>
<V id={"ChannelManagement/header.2"} s={7}>
<Action id={"ChannelManagement/open-new-channel"} s={511} label={"New"}>
<Glyph id={"ChannelManagement/header.2.1.1"} s={62} name={"add"} />
<T id={"ChannelManagement/header.2.1.2"} s={63} value={"New"} />
</Action>
<Action id={"ChannelManagement/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ChannelManagement/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={null} dock={false}>
<V id={"ChannelManagement/main"} s={178}>
<V id={"ChannelManagement/main.1"} s={314}>
<V id={"ChannelManagement/main.1.1"} s={512}>
<V id={"ChannelManagement/main.1.1.1"} s={67}>
<Picture id={"ChannelManagement/main.1.1.1.1"} s={513} alt={"TPT Gaming avatar"} fit="cover" />
<V id={"ChannelManagement/main.1.1.1.2"} s={24}>
<V id={"ChannelManagement/main.1.1.1.2.1"} s={108}>
<T id={"ChannelManagement/main.1.1.1.2.1.1"} s={176} value={"TPT Gaming"} />
<T id={"ChannelManagement/main.1.1.1.2.1.2"} s={254} value={"VI"} />
</V>
<T id={"ChannelManagement/main.1.1.1.2.2"} s={186} value={"@tpt.gaming · TikTok & Shorts"} />
</V>
</V>
<Action id={"ChannelManagement/main.1.1.2"} s={514} label={"Edit TPT Gaming channel"}>
<Glyph id={"ChannelManagement/main.1.1.2.1"} s={46} name={"tune"} />
</Action>
</V>
<V id={"ChannelManagement/main.1.2"} s={368}>
<V id={"ChannelManagement/main.1.2.1"} s={515}>
<T id={"ChannelManagement/main.1.2.1.1"} s={90} value={"Default Export"} />
<T id={"ChannelManagement/main.1.2.1.2"} s={9} value={"1080p60 · H.265"} />
</V>
<V id={"ChannelManagement/main.1.2.2"} s={515}>
<T id={"ChannelManagement/main.1.2.2.1"} s={90} value={"Auto-Match Rule"} />
<T id={"ChannelManagement/main.1.2.2.2"} s={488} value={"/Movies/Valorant"} />
</V>
</V>
<V id={"ChannelManagement/main.1.3"} s={123}>
<T id={"ChannelManagement/main.1.3.1"} s={516} value={"#valorant"} />
<T id={"ChannelManagement/main.1.3.2"} s={516} value={"#tptgaming"} />
<T id={"ChannelManagement/main.1.3.3"} s={516} value={"#clutch"} />
</V>
</V>
<V id={"ChannelManagement/main.2"} s={314}>
<V id={"ChannelManagement/main.2.1"} s={512}>
<V id={"ChannelManagement/main.2.1.1"} s={67}>
<Picture id={"ChannelManagement/main.2.1.1.1"} s={513} alt={"TPT Tech avatar"} fit="cover" />
<V id={"ChannelManagement/main.2.1.1.2"} s={24}>
<V id={"ChannelManagement/main.2.1.1.2.1"} s={108}>
<T id={"ChannelManagement/main.2.1.1.2.1.1"} s={176} value={"TPT Tech"} />
<T id={"ChannelManagement/main.2.1.1.2.1.2"} s={254} value={"EN/VI"} />
</V>
<T id={"ChannelManagement/main.2.1.1.2.2"} s={186} value={"@tpt.tech · TikTok & Reels"} />
</V>
</V>
<Action id={"ChannelManagement/main.2.1.2"} s={514} label={"Edit TPT Tech channel"}>
<Glyph id={"ChannelManagement/main.2.1.2.1"} s={46} name={"tune"} />
</Action>
</V>
<V id={"ChannelManagement/main.2.2"} s={368}>
<V id={"ChannelManagement/main.2.2.1"} s={515}>
<T id={"ChannelManagement/main.2.2.1.1"} s={90} value={"Default Export"} />
<T id={"ChannelManagement/main.2.2.1.2"} s={9} value={"4:5 Carousel + 1080p"} />
</V>
<V id={"ChannelManagement/main.2.2.2"} s={515}>
<T id={"ChannelManagement/main.2.2.2.1"} s={90} value={"Auto-Match Rule"} />
<T id={"ChannelManagement/main.2.2.2.2"} s={488} value={"/DCIM/DeskSetup"} />
</V>
</V>
<V id={"ChannelManagement/main.2.3"} s={123}>
<T id={"ChannelManagement/main.2.3.1"} s={516} value={"#desksetup"} />
<T id={"ChannelManagement/main.2.3.2"} s={516} value={"#goclamviec"} />
<T id={"ChannelManagement/main.2.3.3"} s={516} value={"#tpttech"} />
</V>
</V>
<Action id={"ChannelManagement/main.3"} s={517} label={"Channel Routing & Automation Configure on-demand classification rules"} target="AutomationBuilder">
<V id={"ChannelManagement/main.3.1"} s={518}>
<Glyph id={"ChannelManagement/main.3.1.1"} s={316} name={"bolt"} />
<V id={"ChannelManagement/main.3.1.2"} s={519}>
<T id={"ChannelManagement/main.3.1.2.1"} s={520} value={"Channel Routing & Automation"} />
<T id={"ChannelManagement/main.3.1.2.2"} s={340} value={"Configure on-demand classification rules"} />
</V>
</V>
<Glyph id={"ChannelManagement/main.3.2"} s={521} name={"arrow_forward"} />
</Action>
</V>
<Overlay id="ChannelManagement/channel-sheet"><V id={"ChannelManagement/channel-sheet"} s={94}>
<Action id={"ChannelManagement/channel-scrim"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"ChannelManagement/channel-sheet.2"} s={377}>
<V id={"ChannelManagement/channel-sheet.2.1"} s={97} />
<V id={"ChannelManagement/channel-sheet.2.2"} s={98}>
<T id={"ChannelManagement/ch-sheet-title"} s={99} value={"Channel Preset"} />
<Action id={"ChannelManagement/close-channel-sheet"} s={100} label={"Close channel sheet"}>
<Glyph id={"ChannelManagement/channel-sheet.2.2.2.1"} s={11} name={"close"} />
</Action>
</V>
<V id={"ChannelManagement/channel-sheet.2.3"} s={397}>
<T id={"ChannelManagement/channel-sheet.2.3.1"} s={120} value={"Channel Name"} />
<Field id={"ChannelManagement/channel-sheet.2.3.2"} s={522} placeholder={""} initial={"TPT Gaming"} multiline={false} keyboard={"default"} />
</V>
<V id={"ChannelManagement/channel-sheet.2.4"} s={397}>
<T id={"ChannelManagement/channel-sheet.2.4.1"} s={120} value={"Default Hashtag Pool"} />
<Field id={"ChannelManagement/channel-sheet.2.4.2"} s={523} placeholder={""} initial={"#valorant #tptgaming #clutch"} multiline={false} keyboard={"default"} />
</V>
<V id={"ChannelManagement/channel-sheet.2.5"} s={524}>
<Action id={"ChannelManagement/cancel-channel-sheet"} s={525} label={"Cancel"}>
<T id={"ChannelManagement/channel-sheet.2.5.1.1"} s={103} value={"Cancel"} />
</Action>
<Action id={"ChannelManagement/save-channel-sheet"} s={526} label={"Save Channel"}>
<T id={"ChannelManagement/channel-sheet.2.5.2.1"} s={106} value={"Save Channel"} />
</Action>
</V>
</V>
</V></Overlay>
</Frame>
);}
