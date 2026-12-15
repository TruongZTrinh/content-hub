// Translated from Stitch: content_package_editor/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function ContentPackageEditor(){return (
<Frame header={<V id={"ContentPackageEditor/header"} s={0}>
<V id={"ContentPackageEditor/header.1"} s={77}>
<Action id={"ContentPackageEditor/header.1.1"} s={174} label={"Back to Smart Inbox"} target="SmartInbox">
<Glyph id={"ContentPackageEditor/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"ContentPackageEditor/header.1.2"} s={24}>
<T id={"ContentPackageEditor/header.1.2.1"} s={176} value={"Content Package"} />
<T id={"ContentPackageEditor/header.1.2.2"} s={177} value={"READY TO PUBLISH"} />
</V>
</V>
<Action id={"ContentPackageEditor/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"ContentPackageEditor/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"ContentPackageEditor/footer"} s={239}>
<Action id={"ContentPackageEditor/copy-all-btn"} s={240} label={"Copy All Text"}>
<Glyph id={"ContentPackageEditor/footer.1.1"} s={241} name={"content_paste"} />
<T id={"ContentPackageEditor/copy-all-label"} s={242} value={"Copy All Text"} />
</Action>
<Action id={"ContentPackageEditor/footer.2"} s={243} label={"Publish Now"} target="MultiAccountPublishing">
<Glyph id={"ContentPackageEditor/footer.2.1"} s={244} name={"send"} />
<T id={"ContentPackageEditor/footer.2.2"} s={106} value={"Publish Now"} />
</Action>
</V>} dock={false}>
<V id={"ContentPackageEditor/main"} s={178}>
<V id={"ContentPackageEditor/main.1"} s={13}>
<V id={"ContentPackageEditor/main.1.1"} s={14}>
<T id={"ContentPackageEditor/media-strip-heading"} s={103} value={"Carousel Media (4 slides)"} />
<T id={"ContentPackageEditor/main.1.1.2"} s={48} value={"4:5 · Drag to reorder"} />
</V>
<V id={"ContentPackageEditor/main.1.2"} s={221}>
<V id={"ContentPackageEditor/main.1.2.1"} s={222}>
<Picture id={"ContentPackageEditor/main.1.2.1.1"} s={19} alt={"Slide 1 desk setup"} fit="cover" />
<T id={"ContentPackageEditor/main.1.2.1.2"} s={223} value={"1"} />
</V>
<V id={"ContentPackageEditor/main.1.2.2"} s={224}>
<Picture id={"ContentPackageEditor/main.1.2.2.1"} s={19} alt={"Slide 2 camera gear"} fit="cover" />
<T id={"ContentPackageEditor/main.1.2.2.2"} s={225} value={"2"} />
</V>
<V id={"ContentPackageEditor/main.1.2.3"} s={224}>
<Picture id={"ContentPackageEditor/main.1.2.3.1"} s={19} alt={"Slide 3 monitor screen"} fit="cover" />
<T id={"ContentPackageEditor/main.1.2.3.2"} s={225} value={"3"} />
</V>
<Action id={"ContentPackageEditor/main.1.2.4"} s={226} label={"Add"}>
<Glyph id={"ContentPackageEditor/main.1.2.4.1"} s={11} name={"add"} />
<T id={"ContentPackageEditor/main.1.2.4.2"} s={90} value={"Add"} />
</Action>
</V>
</V>
<V id={"ContentPackageEditor/main.2"} s={183}>
<V id={"ContentPackageEditor/main.2.1"} s={53}>
<V id={"ContentPackageEditor/main.2.1.1"} s={7}>
<T id={"ContentPackageEditor/caption-heading"} s={227} value={"Caption"} />
<T id={"ContentPackageEditor/main.2.1.1.2"} s={177} value={"· setup_notes.docx"} />
</V>
<V id={"ContentPackageEditor/main.2.1.2"} s={7}>
<Action id={"ContentPackageEditor/main.2.1.2.1"} s={228} label={"Format"}>
<Glyph id={"ContentPackageEditor/main.2.1.2.1.1"} s={229} name={"autorenew"} />
<T id={"ContentPackageEditor/main.2.1.2.1.2"} s={126} value={"Format"} />
</Action>
<Action id={"ContentPackageEditor/main.2.1.2.2"} s={230} label={"Copy"}>
<Glyph id={"ContentPackageEditor/main.2.1.2.2.1"} s={231} name={"content_copy"} />
<T id={"ContentPackageEditor/main.2.1.2.2.2"} s={232} value={"Copy"} />
</Action>
</V>
</V>
<Field id={"ContentPackageEditor/caption-text"} s={233} placeholder={""} initial={"Góc làm việc tối giản 2026 của team TPT: gọn gàng dây cáp, màn hình 34\" chuẩn màu và preset xuất video 60fps không mất nét."} multiline={true} keyboard={"default"} />
<V id={"ContentPackageEditor/main.2.3"} s={45}>
<T id={"ContentPackageEditor/main.2.3.1"} s={135} value={"132 / 2,200 chars"} />
<T id={"ContentPackageEditor/main.2.3.2"} s={234} value={"Vietnamese + English"} />
</V>
</V>
<V id={"ContentPackageEditor/main.3"} s={183}>
<V id={"ContentPackageEditor/main.3.1"} s={98}>
<T id={"ContentPackageEditor/hashtags-heading"} s={227} value={"Hashtags (4)"} />
<Action id={"ContentPackageEditor/main.3.1.2"} s={230} label={"Copy Tags"}>
<Glyph id={"ContentPackageEditor/main.3.1.2.1"} s={231} name={"content_copy"} />
<T id={"ContentPackageEditor/main.3.1.2.2"} s={232} value={"Copy Tags"} />
</Action>
</V>
<V id={"ContentPackageEditor/main.3.2"} s={123}>
<T id={"ContentPackageEditor/main.3.2.1"} s={235} value={"#setupgoclamviec"} />
<T id={"ContentPackageEditor/main.3.2.2"} s={235} value={"#tptworkspace"} />
<T id={"ContentPackageEditor/main.3.2.3"} s={235} value={"#desksetup2026"} />
<T id={"ContentPackageEditor/main.3.2.4"} s={235} value={"#creatortools"} />
</V>
</V>
<V id={"ContentPackageEditor/main.4"} s={183}>
<V id={"ContentPackageEditor/main.4.1"} s={98}>
<T id={"ContentPackageEditor/attr-heading"} s={227} value={"Attribution & Targets"} />
<Action id={"ContentPackageEditor/main.4.1.2"} s={236} label={"Copy"}>
<Glyph id={"ContentPackageEditor/main.4.1.2.1"} s={229} name={"content_copy"} />
<T id={"ContentPackageEditor/main.4.1.2.2"} s={126} value={"Copy"} />
</Action>
</V>
<V id={"ContentPackageEditor/main.4.2"} s={237}>
<Action id={"ContentPackageEditor/main.4.2.1"} s={238} label={"@tpt.tech · IG"}>
<Glyph id={"ContentPackageEditor/main.4.2.1.1"} s={145} name={"check_circle"} />
<T id={"ContentPackageEditor/main.4.2.1.2"} s={146} value={"@tpt.tech · IG"} />
</Action>
<Action id={"ContentPackageEditor/main.4.2.2"} s={238} label={"@tpt.shorts · YT"}>
<Glyph id={"ContentPackageEditor/main.4.2.2.1"} s={145} name={"check_circle"} />
<T id={"ContentPackageEditor/main.4.2.2.2"} s={146} value={"@tpt.shorts · YT"} />
</Action>
</V>
</V>
</V>
</Frame>
);}
