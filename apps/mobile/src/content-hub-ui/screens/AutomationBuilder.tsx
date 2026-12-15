// Translated from Stitch: automation_rule_builder/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function AutomationBuilder(){return (
<Frame header={<V id={"AutomationBuilder/header"} s={0}>
<V id={"AutomationBuilder/header.1"} s={180}>
<Action id={"AutomationBuilder/header.1.1"} s={109} label={"Back to Settings"} target="SettingsManagement">
<Glyph id={"AutomationBuilder/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"AutomationBuilder/header.1.2"} s={24}>
<T id={"AutomationBuilder/header.1.2.1"} s={176} value={"Automation Rules"} />
<T id={"AutomationBuilder/header.1.2.2"} s={186} value={"WHEN → IF → THEN"} />
</V>
</V>
<V id={"AutomationBuilder/header.2"} s={7}>
<Action id={"AutomationBuilder/run-rules-btn"} s={511} label={"Run Now"}>
<Glyph id={"AutomationBuilder/header.2.1.1"} s={62} name={"play_arrow"} />
<T id={"AutomationBuilder/header.2.1.2"} s={63} value={"Run Now"} />
</Action>
<Action id={"AutomationBuilder/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"AutomationBuilder/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={null} dock={false}>
<V id={"AutomationBuilder/main"} s={178}>
<V id={"AutomationBuilder/main.1"} s={527}>
<Glyph id={"AutomationBuilder/main.1.1"} s={383} name={"info"} />
<T id={"AutomationBuilder/main.1.2"} s={69} value={"Rules execute on-demand during folder scans, imports, or downloads while Content Hub is open. No closed-app background polling."} />
</V>
<V id={"AutomationBuilder/main.2"} s={314}>
<V id={"AutomationBuilder/main.2.1"} s={53}>
<V id={"AutomationBuilder/main.2.1.1"} s={77}>
<V id={"AutomationBuilder/main.2.1.1.1"} s={528} />
<T id={"AutomationBuilder/main.2.1.1.2"} s={176} value={"Auto-Route Valorant Clips"} />
</V>
<Action id={"AutomationBuilder/main.2.1.2"} s={529} label={"Toggle Auto-Route Valorant Clips"}>
<V id={"AutomationBuilder/main.2.1.2.1"} s={530} />
</Action>
</V>
<V id={"AutomationBuilder/main.2.2"} s={13}>
<V id={"AutomationBuilder/main.2.2.1"} s={531}>
<T id={"AutomationBuilder/main.2.2.1.1"} s={133} value={"WHEN"} />
<T id={"AutomationBuilder/main.2.2.1.2"} s={79} value={"Folder scan finds new MP4/MOV"} />
</V>
<V id={"AutomationBuilder/main.2.2.2"} s={531}>
<T id={"AutomationBuilder/main.2.2.2.1"} s={130} value={"IF"} />
<T id={"AutomationBuilder/main.2.2.2.2"} s={79} value={"Path includes /Valorant or 9:16 60fps"} />
</V>
<V id={"AutomationBuilder/main.2.2.3"} s={531}>
<T id={"AutomationBuilder/main.2.2.3.1"} s={532} value={"THEN"} />
<T id={"AutomationBuilder/main.2.2.3.2"} s={79} value={"Assign @tpt.gaming + match DOCX"} />
</V>
</V>
</V>
<V id={"AutomationBuilder/main.3"} s={314}>
<V id={"AutomationBuilder/main.3.1"} s={53}>
<V id={"AutomationBuilder/main.3.1.1"} s={77}>
<V id={"AutomationBuilder/main.3.1.1.1"} s={533} />
<T id={"AutomationBuilder/main.3.1.1.2"} s={176} value={"Strip EXIF on Photo Carousel"} />
</V>
<Action id={"AutomationBuilder/main.3.1.2"} s={529} label={"Toggle Strip EXIF rule"}>
<V id={"AutomationBuilder/main.3.1.2.1"} s={530} />
</Action>
</V>
<V id={"AutomationBuilder/main.3.2"} s={13}>
<V id={"AutomationBuilder/main.3.2.1"} s={531}>
<T id={"AutomationBuilder/main.3.2.1.1"} s={133} value={"WHEN"} />
<T id={"AutomationBuilder/main.3.2.1.2"} s={79} value={"3+ photos grouped into Package"} />
</V>
<V id={"AutomationBuilder/main.3.2.2"} s={531}>
<T id={"AutomationBuilder/main.3.2.2.1"} s={532} value={"THEN"} />
<T id={"AutomationBuilder/main.3.2.2.2"} s={79} value={"Strip GPS/EXIF + resize 1080×1350"} />
</V>
</V>
</V>
<Action id={"AutomationBuilder/main.4"} s={534} label={"Create Automation Rule"}>
<Glyph id={"AutomationBuilder/main.4.1"} s={535} name={"add_circle"} />
<T id={"AutomationBuilder/main.4.2"} s={303} value={"Create Automation Rule"} />
</Action>
</V>
</Frame>
);}
