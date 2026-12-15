// Translated from Stitch: media_export_result/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ExportResult(){return (
<Frame header={<V id={"ExportResult/header"} s={0}>
<V id={"ExportResult/header.1"} s={77}>
<Action id={"ExportResult/header.1.1"} s={174} label={"Back to MediaTools"} target="MediaTools">
<Glyph id={"ExportResult/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"ExportResult/header.1.2"} s={24}>
<T id={"ExportResult/header.1.2.1"} s={176} value={"Export Complete"} />
<T id={"ExportResult/header.1.2.2"} s={177} value={"ORIGINAL INPUT PRESERVED"} />
</V>
</V>
<Action id={"ExportResult/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ExportResult/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"ExportResult/footer"} s={239}>
<Action id={"ExportResult/footer.1"} s={240} label={"Back to Editor"} target="LosslessVideoEditor">
<Glyph id={"ExportResult/footer.1.1"} s={241} name={"content_cut"} />
<T id={"ExportResult/footer.1.2"} s={242} value={"Back to Editor"} />
</Action>
<Action id={"ExportResult/footer.2"} s={260} label={"Create Package"} target="ContentPackageEditor">
<Glyph id={"ExportResult/footer.2.1"} s={244} name={"inventory_2"} />
<T id={"ExportResult/footer.2.2"} s={106} value={"Create Package"} />
</Action>
</V>} dock={false}>
<V id={"ExportResult/main"} s={178}>
<V id={"ExportResult/main.1"} s={429}>
<V id={"ExportResult/main.1.1"} s={327}>
<Picture id={"ExportResult/main.1.1.1"} s={19} alt={"Exported video preview"} fit="cover" />
<V id={"ExportResult/main.1.1.2"} s={430} />
<T id={"ExportResult/main.1.1.3"} s={431} value={"NO RE-ENCODE"} />
<T id={"ExportResult/main.1.1.4"} s={432} value={"Valorant_Clutch_Cut.mp4"} />
</V>
</V>
<V id={"ExportResult/main.2"} s={433}>
<V id={"ExportResult/main.2.1"} s={216}>
<T id={"ExportResult/main.2.1.1"} s={90} value={"Original File"} />
<T id={"ExportResult/main.2.1.2"} s={434} value={"04:18 · 680 MB (Kept)"} />
</V>
<V id={"ExportResult/main.2.2"} s={216}>
<T id={"ExportResult/main.2.2.1"} s={90} value={"Processed Output"} />
<T id={"ExportResult/main.2.2.2"} s={267} value={"02:44 · 1080p60 · 142 MB"} />
</V>
</V>
<V id={"ExportResult/main.3"} s={101}>
<Action id={"ExportResult/main.3.1"} s={435} label={"Save to Library"} target="ContentLibrary">
<Glyph id={"ExportResult/main.3.1.1"} s={436} name={"video_library"} />
<T id={"ExportResult/main.3.1.2"} s={60} value={"Save to Library"} />
</Action>
<Action id={"ExportResult/main.3.2"} s={435} label={"Save to Device"}>
<Glyph id={"ExportResult/main.3.2.1"} s={436} name={"save_alt"} />
<T id={"ExportResult/main.3.2.2"} s={60} value={"Save to Device"} />
</Action>
<Action id={"ExportResult/main.3.3"} s={435} label={"Open With"}>
<Glyph id={"ExportResult/main.3.3.1"} s={436} name={"open_in_new"} />
<T id={"ExportResult/main.3.3.2"} s={60} value={"Open With"} />
</Action>
<Action id={"ExportResult/main.3.4"} s={435} label={"Share / File Hub"}>
<Glyph id={"ExportResult/main.3.4.1"} s={436} name={"ios_share"} />
<T id={"ExportResult/main.3.4.2"} s={60} value={"Share / File Hub"} />
</Action>
</V>
</V>
</Frame>
);}
