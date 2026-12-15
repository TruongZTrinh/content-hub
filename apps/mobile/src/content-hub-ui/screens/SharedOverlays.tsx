// Translated from Stitch: shared_overlays_sheets/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function SharedOverlays(){return (
<Frame header={<V id={"SharedOverlays/header"} s={0}>
<V id={"SharedOverlays/header.1"} s={180}>
<Action id={"SharedOverlays/header.1.1"} s={109} label={"Back to Home"} target="HomeWorkspace">
<Glyph id={"SharedOverlays/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"SharedOverlays/header.1.2"} s={24}>
<T id={"SharedOverlays/header.1.2.1"} s={176} value={"Shared Overlays"} />
<T id={"SharedOverlays/header.1.2.2"} s={186} value={"REUSABLE SHEETS & DIALOGS"} />
</V>
</V>
<Action id={"SharedOverlays/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"SharedOverlays/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"SharedOverlays/main"} s={12}>
<V id={"SharedOverlays/main.1"} s={452}>
<V id={"SharedOverlays/main.1.1"} s={97} />
<V id={"SharedOverlays/main.1.2"} s={98}>
<T id={"SharedOverlays/main.1.2.1"} s={15} value={"Export Preset & Destination"} />
<T id={"SharedOverlays/main.1.2.2"} s={57} value={"SHEET-EXPORT"} />
</V>
<V id={"SharedOverlays/main.1.3"} s={217}>
<Action id={"SharedOverlays/main.1.3.1"} s={317} label={"TikTok 1080p"}>
<T id={"SharedOverlays/main.1.3.1.1"} s={283} value={"TikTok 1080p"} />
</Action>
<Action id={"SharedOverlays/main.1.3.2"} s={318} label={"Lossless"}>
<T id={"SharedOverlays/main.1.3.2.1"} s={9} value={"Lossless"} />
</Action>
<Action id={"SharedOverlays/main.1.3.3"} s={318} label={"Compact"}>
<T id={"SharedOverlays/main.1.3.3.1"} s={9} value={"Compact"} />
</Action>
</V>
<V id={"SharedOverlays/main.1.4"} s={579}>
<T id={"SharedOverlays/main.1.4.1"} s={186} value={"/Movies/ContentHub/Exports"} />
<T id={"SharedOverlays/main.1.4.2"} s={580} value={"Change"} />
</V>
</V>
<V id={"SharedOverlays/main.2"} s={452}>
<V id={"SharedOverlays/main.2.1"} s={97} />
<V id={"SharedOverlays/main.2.2"} s={98}>
<T id={"SharedOverlays/main.2.2.1"} s={15} value={"Select Media or Folder"} />
<T id={"SharedOverlays/main.2.2.2"} s={57} value={"SHEET-PICKER"} />
</V>
<V id={"SharedOverlays/main.2.3"} s={13}>
<V id={"SharedOverlays/main.2.3.1"} s={581}>
<Picture id={"SharedOverlays/main.2.3.1.1"} s={582} alt={"Street vlog"} fit="cover" />
<V id={"SharedOverlays/main.2.3.1.2"} s={400}>
<T id={"SharedOverlays/main.2.3.1.2.1"} s={54} value={"Saigon_Vlog_02.mp4"} />
<T id={"SharedOverlays/main.2.3.1.2.2"} s={48} value={"01:12 · 1080p60"} />
</V>
<Glyph id={"SharedOverlays/main.2.3.1.3"} s={74} name={"check_circle"} />
</V>
</V>
</V>
<V id={"SharedOverlays/main.3"} s={583}>
<V id={"SharedOverlays/main.3.1"} s={584}>
<T id={"SharedOverlays/main.3.1.1"} s={48} value={"CONTEXTUAL MENU"} />
</V>
<Action id={"SharedOverlays/main.3.2"} s={585} label={"Open in Lossless Cut"}>
<Glyph id={"SharedOverlays/main.3.2.1"} s={586} name={"content_cut"} />
<T id={"SharedOverlays/main.3.2.2"} s={587} value={"Open in Lossless Cut"} />
</Action>
<Action id={"SharedOverlays/main.3.3"} s={585} label={"Add to Content Package"}>
<Glyph id={"SharedOverlays/main.3.3.1"} s={588} name={"inventory_2"} />
<T id={"SharedOverlays/main.3.3.2"} s={587} value={"Add to Content Package"} />
</Action>
<Action id={"SharedOverlays/main.3.4"} s={589} label={"Remove from Workspace"}>
<Glyph id={"SharedOverlays/main.3.4.1"} s={590} name={"delete_outline"} />
<T id={"SharedOverlays/main.3.4.2"} s={591} value={"Remove from Workspace"} />
</Action>
</V>
<V id={"SharedOverlays/main.4"} s={592}>
<V id={"SharedOverlays/main.4.1"} s={50}>
<Glyph id={"SharedOverlays/main.4.1.1"} s={593} name={"warning"} />
<V id={"SharedOverlays/main.4.1.2"} s={24}>
<T id={"SharedOverlays/main.4.1.2.1"} s={15} value={"Discard Unsaved Cut?"} />
<T id={"SharedOverlays/main.4.1.2.2"} s={69} value={"Your original video file remains untouched in device storage."} />
</V>
</V>
<V id={"SharedOverlays/main.4.2"} s={58}>
<Action id={"SharedOverlays/main.4.2.1"} s={576} label={"Keep Editing"}>
<T id={"SharedOverlays/main.4.2.1.1"} s={60} value={"Keep Editing"} />
</Action>
<Action id={"SharedOverlays/main.4.2.2"} s={577} label={"Discard"}>
<T id={"SharedOverlays/main.4.2.2.1"} s={578} value={"Discard"} />
</Action>
</V>
</V>
</V>
</Frame>
);}
