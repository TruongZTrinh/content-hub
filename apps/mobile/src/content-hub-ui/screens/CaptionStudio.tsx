// Translated from Stitch: caption_studio/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function CaptionStudio(){return (
<Frame header={<V id={"CaptionStudio/header"} s={0}>
<V id={"CaptionStudio/header.1"} s={77}>
<Action id={"CaptionStudio/header.1.1"} s={174} label={"Back to Package Editor"} target="ContentPackageEditor">
<Glyph id={"CaptionStudio/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"CaptionStudio/header.1.2"} s={24}>
<T id={"CaptionStudio/header.1.2.1"} s={176} value={"Caption Studio"} />
<T id={"CaptionStudio/header.1.2.2"} s={177} value={"LOCAL TEXT TOOLS · EN & VI"} />
</V>
</V>
<V id={"CaptionStudio/header.2"} s={245}>
<Action id={"CaptionStudio/header.2.1"} s={246} label={"Undo"}>
<Glyph id={"CaptionStudio/header.2.1.1"} s={46} name={"undo"} />
</Action>
<Action id={"CaptionStudio/header.2.2"} s={246} label={"Redo"}>
<Glyph id={"CaptionStudio/header.2.2.1"} s={46} name={"redo"} />
</Action>
<Action id={"CaptionStudio/theme-toggle"} s={246} label={"Toggle color theme"}>
<Glyph id={"CaptionStudio/theme-icon"} s={46} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"CaptionStudio/footer"} s={239}>
<Action id={"CaptionStudio/footer.1"} s={240} label={"Copy Text"}>
<Glyph id={"CaptionStudio/footer.1.1"} s={241} name={"content_copy"} />
<T id={"CaptionStudio/footer.1.2"} s={242} value={"Copy Text"} />
</Action>
<Action id={"CaptionStudio/footer.2"} s={260} label={"Apply to Package"} target="ContentPackageEditor">
<Glyph id={"CaptionStudio/footer.2.1"} s={244} name={"check"} />
<T id={"CaptionStudio/footer.2.2"} s={106} value={"Apply to Package"} />
</Action>
</V>} dock={false}>
<V id={"CaptionStudio/main"} s={147}>
<V id={"CaptionStudio/main.1"} s={53}>
<V id={"CaptionStudio/main.1.1"} s={247}>
<Action id={"CaptionStudio/main.1.1.1"} s={248} label={"Tiếng Việt"} selected>
<T id={"CaptionStudio/main.1.1.1.1"} s={32} value={"Tiếng Việt"} />
</Action>
<Action id={"CaptionStudio/main.1.1.2"} s={249} label={"English"}>
<T id={"CaptionStudio/main.1.1.2.1"} s={120} value={"English"} />
</Action>
</V>
<Action id={"CaptionStudio/main.1.2"} s={250} label={"Import DOCX/MD"}>
<Glyph id={"CaptionStudio/main.1.2.1"} s={145} name={"upload_file"} />
<T id={"CaptionStudio/main.1.2.2"} s={146} value={"Import DOCX/MD"} />
</Action>
</V>
<V id={"CaptionStudio/main.2"} s={183}>
<V id={"CaptionStudio/main.2.1"} s={251}>
<Action id={"CaptionStudio/main.2.1.1"} s={252} label={"Find & Replace"}>
<Glyph id={"CaptionStudio/main.2.1.1.1"} s={229} name={"find_replace"} />
<T id={"CaptionStudio/main.2.1.1.2"} s={126} value={"Find & Replace"} />
</Action>
<Action id={"CaptionStudio/main.2.1.2"} s={252} label={"Clean Spaces"}>
<Glyph id={"CaptionStudio/main.2.1.2.1"} s={229} name={"cleaning_services"} />
<T id={"CaptionStudio/main.2.1.2.2"} s={126} value={"Clean Spaces"} />
</Action>
<Action id={"CaptionStudio/main.2.1.3"} s={252} label={"Line Breaks"}>
<Glyph id={"CaptionStudio/main.2.1.3.1"} s={229} name={"format_line_spacing"} />
<T id={"CaptionStudio/main.2.1.3.2"} s={126} value={"Line Breaks"} />
</Action>
</V>
<Field id={"CaptionStudio/main.2.2"} s={233} placeholder={""} initial={"Pha xử lý 1v4 nghẹt thở tại Lotus — giữ nguyên 60fps không re-encode bằng Content Hub.\n\nXem full cấu hình phím & màn hình ở bio nhé anh em!"} multiline={true} keyboard={"default"} />
<V id={"CaptionStudio/main.2.3"} s={253}>
<T id={"CaptionStudio/main.2.3.1"} s={135} value={"138 chars"} />
<V id={"CaptionStudio/main.2.3.2"} s={7}>
<T id={"CaptionStudio/main.2.3.2.1"} s={254} value={"TikTok OK (2200)"} />
<T id={"CaptionStudio/main.2.3.2.2"} s={255} value={"YT Title >100"} />
</V>
</V>
</V>
<V id={"CaptionStudio/main.3"} s={183}>
<V id={"CaptionStudio/main.3.1"} s={98}>
<T id={"CaptionStudio/extract-heading"} s={227} value={"Extracted & Saved Collections"} />
<T id={"CaptionStudio/main.3.1.2"} s={57} value={"clutch_lotus_vn.md"} />
</V>
<V id={"CaptionStudio/main.3.2"} s={123}>
<Action id={"CaptionStudio/main.3.2.1"} s={256} label={"+ Gaming VN Set (8)"}>
<T id={"CaptionStudio/main.3.2.1.1"} s={32} value={"+ Gaming VN Set (8)"} />
</Action>
<Action id={"CaptionStudio/main.3.2.2"} s={257} label={"+ Attribution Footer"}>
<T id={"CaptionStudio/main.3.2.2.1"} s={60} value={"+ Attribution Footer"} />
</Action>
</V>
</V>
<V id={"CaptionStudio/main.4"} s={258}>
<V id={"CaptionStudio/main.4.1"} s={24}>
<T id={"CaptionStudio/main.4.1.1"} s={227} value={"Optional AI Text Assist"} />
<T id={"CaptionStudio/main.4.1.2"} s={69} value={"External AI rewrite & translation not configured. Local tools remain 100% active."} />
</V>
<T id={"CaptionStudio/main.4.2"} s={259} value={"OFF"} />
</V>
</V>
</Frame>
);}
