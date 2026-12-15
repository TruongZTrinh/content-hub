// Translated from Stitch: lossless_video_editor/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function LosslessVideoEditor(){return (
<Frame header={<V id={"LosslessVideoEditor/header"} s={0}>
<V id={"LosslessVideoEditor/header.1"} s={77}>
<Action id={"LosslessVideoEditor/header.1.1"} s={320} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"LosslessVideoEditor/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"LosslessVideoEditor/header.1.2"} s={24}>
<T id={"LosslessVideoEditor/header.1.2.1"} s={54} value={"Valorant_Clutch_Lotus.mp4"} />
<T id={"LosslessVideoEditor/header.1.2.2"} s={321} value={"1080p60 · H.265 · 680 MB"} />
</V>
</V>
<V id={"LosslessVideoEditor/header.2"} s={322}>
<Action id={"LosslessVideoEditor/header.2.1"} s={323} label={"Re-export"} target="VideoReexport">
<Glyph id={"LosslessVideoEditor/header.2.1.1"} s={219} name={"tune"} />
<T id={"LosslessVideoEditor/header.2.1.2"} s={60} value={"Re-export"} />
</Action>
<Action id={"LosslessVideoEditor/theme-toggle"} s={324} label={"Toggle color theme"}>
<Glyph id={"LosslessVideoEditor/theme-icon"} s={46} name={"light_mode"} />
</Action>
</V>
</V>} footer={<V id={"LosslessVideoEditor/footer"} s={239}>
<Action id={"LosslessVideoEditor/footer.1"} s={240} label={"Save Draft"} target="ContentLibrary">
<Glyph id={"LosslessVideoEditor/footer.1.1"} s={241} name={"video_library"} />
<T id={"LosslessVideoEditor/footer.1.2"} s={242} value={"Save Draft"} />
</Action>
<Action id={"LosslessVideoEditor/open-export-sheet"} s={260} label={"Export Cut"}>
<Glyph id={"LosslessVideoEditor/footer.2.1"} s={244} name={"ios_share"} />
<T id={"LosslessVideoEditor/footer.2.2"} s={106} value={"Export Cut"} />
</Action>
</V>} dock={false}>
<V id={"LosslessVideoEditor/main"} s={325}>
<V id={"LosslessVideoEditor/main.1"} s={326}>
<V id={"LosslessVideoEditor/main.1.1"} s={327}>
<Picture id={"LosslessVideoEditor/main.1.1.1"} s={19} alt={"Gameplay recording preview"} fit="cover" />
<V id={"LosslessVideoEditor/main.1.1.2"} s={328} />
<Action id={"LosslessVideoEditor/play-toggle"} s={329} label={"Play or pause preview"}>
<V id={"LosslessVideoEditor/main.1.1.3.1"} s={330}>
<Glyph id={"LosslessVideoEditor/play-icon"} s={93} name={"play_arrow"} />
</V>
</Action>
<T id={"LosslessVideoEditor/playhead-readout"} s={331} value={"01:42.08 / 04:18.00"} />
<Action id={"LosslessVideoEditor/open-fullscreen"} s={332} label={"Full-screen preview"}>
<Glyph id={"LosslessVideoEditor/main.1.1.5.1"} s={333} name={"fullscreen"} />
</Action>
</V>
</V>
<V id={"LosslessVideoEditor/main.2"} s={13}>
<V id={"LosslessVideoEditor/main.2.1"} s={334}>
<Action id={"LosslessVideoEditor/main.2.1.1"} s={335} label={"Lossless"} selected>
<T id={"LosslessVideoEditor/main.2.1.1.1"} s={32} value={"Lossless"} />
</Action>
<Action id={"LosslessVideoEditor/main.2.1.2"} s={336} label={"Smart Cut"}>
<T id={"LosslessVideoEditor/main.2.1.2.1"} s={120} value={"Smart Cut"} />
</Action>
<Action id={"LosslessVideoEditor/main.2.1.3"} s={336} label={"Precise"}>
<T id={"LosslessVideoEditor/main.2.1.3.1"} s={120} value={"Precise"} />
</Action>
</V>
<V id={"LosslessVideoEditor/encode-banner"} s={337}>
<V id={"LosslessVideoEditor/main.2.2.1"} s={338}>
<Glyph id={"LosslessVideoEditor/main.2.2.1.1"} s={339} name={"verified"} />
<T id={"LosslessVideoEditor/encode-text"} s={340} value={"Stream copy when keyframes align"} />
</V>
<T id={"LosslessVideoEditor/encode-badge"} s={341} value={"KEYFRAME"} />
</V>
</V>
<V id={"LosslessVideoEditor/main.3"} s={342}>
<V id={"LosslessVideoEditor/main.3.1"} s={343}>
<V id={"LosslessVideoEditor/main.3.1.1"} s={245}>
<Action id={"LosslessVideoEditor/main.3.1.1.1"} s={344} label={"Undo"}>
<Glyph id={"LosslessVideoEditor/main.3.1.1.1.1"} s={345} name={"undo"} />
</Action>
<Action id={"LosslessVideoEditor/main.3.1.1.2"} s={346} label={"Redo"}>
<Glyph id={"LosslessVideoEditor/main.3.1.1.2.1"} s={347} name={"redo"} />
</Action>
<Action id={"LosslessVideoEditor/zoom-btn"} s={348} label={"Cycle timeline zoom"}>
<Glyph id={"LosslessVideoEditor/main.3.1.1.3.1"} s={349} name={"zoom_in"} />
<T id={"LosslessVideoEditor/zoom-label"} s={9} value={"2x"} />
</Action>
</V>
<V id={"LosslessVideoEditor/main.3.1.2"} s={245}>
<Action id={"LosslessVideoEditor/snap-toggle"} s={350} label={"Snap"} selected>
<Glyph id={"LosslessVideoEditor/main.3.1.2.1.1"} s={351} name={"circle"} />
<T id={"LosslessVideoEditor/main.3.1.2.1.2"} s={352} value={"Snap"} />
</Action>
<Action id={"LosslessVideoEditor/main.3.1.2.2"} s={344} label={"Previous keyframe"}>
<Glyph id={"LosslessVideoEditor/main.3.1.2.2.1"} s={345} name={"skip_previous"} />
</Action>
<Action id={"LosslessVideoEditor/main.3.1.2.3"} s={344} label={"Next keyframe"}>
<Glyph id={"LosslessVideoEditor/main.3.1.2.3.1"} s={345} name={"skip_next"} />
</Action>
</V>
</V>
<V id={"LosslessVideoEditor/main.3.2"} s={353}>
<T id={"LosslessVideoEditor/main.3.2.1"} s={135} value={"00:00"} />
<T id={"LosslessVideoEditor/main.3.2.2"} s={16} value={"◆ 01:00"} />
<T id={"LosslessVideoEditor/main.3.2.3"} s={16} value={"◆ 02:00"} />
<T id={"LosslessVideoEditor/main.3.2.4"} s={16} value={"◆ 03:00"} />
<T id={"LosslessVideoEditor/main.3.2.5"} s={135} value={"04:18"} />
</V>
<V id={"LosslessVideoEditor/main.3.3"} s={354}>
<V id={"LosslessVideoEditor/main.3.3.1"} s={355}>
<Picture id={"LosslessVideoEditor/main.3.3.1.1"} s={356} alt={"Frame 1"} fit="cover" />
<Picture id={"LosslessVideoEditor/main.3.3.1.2"} s={356} alt={"Frame 2"} fit="cover" />
<Picture id={"LosslessVideoEditor/main.3.3.1.3"} s={356} alt={"Frame 3"} fit="cover" />
<V id={"LosslessVideoEditor/main.3.3.1.4"} s={357}>
<V id={"LosslessVideoEditor/main.3.3.1.4.1"} s={358} />
</V>
<V id={"LosslessVideoEditor/main.3.3.1.5"} s={359}>
<V id={"LosslessVideoEditor/main.3.3.1.5.1"} s={358} />
</V>
<T id={"LosslessVideoEditor/main.3.3.1.6"} s={360} value={"S1 · KEEP"} />
</V>
<V id={"LosslessVideoEditor/main.3.3.2"} s={361}>
<T id={"LosslessVideoEditor/main.3.3.2.1"} s={362} value={"CUT"} />
</V>
<V id={"LosslessVideoEditor/main.3.3.3"} s={363}>
<Picture id={"LosslessVideoEditor/main.3.3.3.1"} s={364} alt={"Frame 4"} fit="cover" />
<Picture id={"LosslessVideoEditor/main.3.3.3.2"} s={364} alt={"Frame 5"} fit="cover" />
<T id={"LosslessVideoEditor/main.3.3.3.3"} s={365} value={"S2 · KEEP"} />
</V>
<V id={"LosslessVideoEditor/playhead-line"} s={366}>
<V id={"LosslessVideoEditor/main.3.3.4.1"} s={367} />
</V>
</V>
<V id={"LosslessVideoEditor/main.3.4"} s={368}>
<Action id={"LosslessVideoEditor/edit-in-btn"} s={369} label={"In (Edit) 00:18.00"}>
<T id={"LosslessVideoEditor/main.3.4.1.1"} s={90} value={"In (Edit)"} />
<T id={"LosslessVideoEditor/main.3.4.1.2"} s={370} value={"00:18.00"} />
</Action>
<Action id={"LosslessVideoEditor/edit-out-btn"} s={369} label={"Out (Edit) 02:04.12"}>
<T id={"LosslessVideoEditor/main.3.4.2.1"} s={90} value={"Out (Edit)"} />
<T id={"LosslessVideoEditor/main.3.4.2.2"} s={370} value={"02:04.12"} />
</Action>
</V>
<V id={"LosslessVideoEditor/main.3.5"} s={371}>
<Action id={"LosslessVideoEditor/main.3.5.1"} s={372} label={"Split"}>
<Glyph id={"LosslessVideoEditor/main.3.5.1.1"} s={373} name={"content_cut"} />
<T id={"LosslessVideoEditor/main.3.5.1.2"} s={126} value={"Split"} />
</Action>
<Action id={"LosslessVideoEditor/main.3.5.2"} s={372} label={"Keep/Cut"}>
<Glyph id={"LosslessVideoEditor/main.3.5.2.1"} s={373} name={"swap_horiz"} />
<T id={"LosslessVideoEditor/main.3.5.2.2"} s={126} value={"Keep/Cut"} />
</Action>
<Action id={"LosslessVideoEditor/main.3.5.3"} s={374} label={"Delete"}>
<Glyph id={"LosslessVideoEditor/main.3.5.3.1"} s={375} name={"delete_outline"} />
<T id={"LosslessVideoEditor/main.3.5.3.2"} s={173} value={"Delete"} />
</Action>
</V>
</V>
<V id={"LosslessVideoEditor/main.4"} s={179}>
<V id={"LosslessVideoEditor/main.4.1"} s={24}>
<T id={"LosslessVideoEditor/main.4.1.1"} s={54} value={"2 Kept Segments · 02:44 selected"} />
<T id={"LosslessVideoEditor/main.4.1.2"} s={186} value={"Original file preserved · Non-destructive"} />
</V>
<T id={"LosslessVideoEditor/main.4.2"} s={376} value={"MP4"} />
</V>
</V>
<Overlay id="LosslessVideoEditor/timestamp-sheet"><V id={"LosslessVideoEditor/timestamp-sheet"} s={94}>
<Action id={"LosslessVideoEditor/timestamp-sheet.1"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"LosslessVideoEditor/timestamp-sheet.2"} s={377}>
<V id={"LosslessVideoEditor/timestamp-sheet.2.1"} s={97} />
<V id={"LosslessVideoEditor/timestamp-sheet.2.2"} s={98}>
<T id={"LosslessVideoEditor/ts-title"} s={99} value={"Edit Segment Timestamp"} />
<Action id={"LosslessVideoEditor/timestamp-sheet.2.2.2"} s={213} label={"close"}>
<Glyph id={"LosslessVideoEditor/timestamp-sheet.2.2.2.1"} s={110} name={"close"} />
</Action>
</V>
<V id={"LosslessVideoEditor/timestamp-sheet.2.3"} s={378}>
<Action id={"LosslessVideoEditor/timestamp-sheet.2.3.1"} s={379} label={"-100ms"}>
<T id={"LosslessVideoEditor/timestamp-sheet.2.3.1.1"} s={9} value={"-100ms"} />
</Action>
<T id={"LosslessVideoEditor/timestamp-sheet.2.3.2"} s={380} value={"00:18.00"} />
<Action id={"LosslessVideoEditor/timestamp-sheet.2.3.3"} s={379} label={"+100ms"}>
<T id={"LosslessVideoEditor/timestamp-sheet.2.3.3.1"} s={9} value={"+100ms"} />
</Action>
</V>
<Action id={"LosslessVideoEditor/timestamp-sheet.2.4"} s={381} label={"Apply Timestamp"}>
<T id={"LosslessVideoEditor/timestamp-sheet.2.4.1"} s={106} value={"Apply Timestamp"} />
</Action>
</V>
</V></Overlay>
<Overlay id="LosslessVideoEditor/export-sheet"><V id={"LosslessVideoEditor/export-sheet"} s={94}>
<Action id={"LosslessVideoEditor/export-sheet.1"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"LosslessVideoEditor/export-sheet.2"} s={377}>
<V id={"LosslessVideoEditor/export-sheet.2.1"} s={97} />
<V id={"LosslessVideoEditor/export-sheet.2.2"} s={98}>
<T id={"LosslessVideoEditor/exp-title"} s={99} value={"Export Configuration"} />
<Action id={"LosslessVideoEditor/export-sheet.2.2.2"} s={213} label={"close"}>
<Glyph id={"LosslessVideoEditor/export-sheet.2.2.2.1"} s={110} name={"close"} />
</Action>
</V>
<V id={"LosslessVideoEditor/export-sheet.2.3"} s={382}>
<Glyph id={"LosslessVideoEditor/export-sheet.2.3.1"} s={383} name={"info"} />
<T id={"LosslessVideoEditor/export-sheet.2.3.2"} s={69} value={"Stream copy avoids re-encoding only when segments align with keyframes and streams match. Speed and final file size depend on device hardware and source bitrate."} />
</V>
<V id={"LosslessVideoEditor/export-sheet.2.4"} s={384}>
<T id={"LosslessVideoEditor/export-sheet.2.4.1"} s={60} value={"Destination"} />
<T id={"LosslessVideoEditor/export-sheet.2.4.2"} s={57} value={"/Movies/ContentHub/Cuts"} />
</V>
<V id={"LosslessVideoEditor/export-sheet.2.5"} s={368}>
<Action id={"LosslessVideoEditor/export-sheet.2.5.1"} s={385} label={"Export File"} target="ExportResult">
<T id={"LosslessVideoEditor/export-sheet.2.5.1.1"} s={242} value={"Export File"} />
</Action>
<Action id={"LosslessVideoEditor/export-sheet.2.5.2"} s={386} label={"Export & Package"} target="ContentPackageEditor">
<T id={"LosslessVideoEditor/export-sheet.2.5.2.1"} s={106} value={"Export & Package"} />
</Action>
</V>
</V>
</V></Overlay>
<Overlay id="LosslessVideoEditor/fullscreen-modal"><V id={"LosslessVideoEditor/fullscreen-modal"} s={387}>
<V id={"LosslessVideoEditor/fullscreen-modal.1"} s={98}>
<T id={"LosslessVideoEditor/fullscreen-modal.1.1"} s={388} value={"Valorant_Clutch_Lotus.mp4 · 01:42.08"} />
<Action id={"LosslessVideoEditor/fullscreen-modal.1.2"} s={389} label={"Exit full-screen"}>
<Glyph id={"LosslessVideoEditor/fullscreen-modal.1.2.1"} s={390} name={"fullscreen_exit"} />
</Action>
</V>
<Picture id={"LosslessVideoEditor/fullscreen-modal.2"} s={391} alt={"Full-screen gameplay preview"} fit="contain" />
<V id={"LosslessVideoEditor/fullscreen-modal.3"} s={392}>
<Action id={"LosslessVideoEditor/fullscreen-modal.3.1"} s={393} label={"play_arrow"}>
<Glyph id={"LosslessVideoEditor/fullscreen-modal.3.1.1"} s={394} name={"play_arrow"} />
</Action>
</V>
</V></Overlay>
</Frame>
);}
