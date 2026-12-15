// Translated from Stitch: source_folder_management/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function SourceFolders(){return (
<Frame header={<V id={"SourceFolders/header"} s={0}>
<V id={"SourceFolders/header.1"} s={77}>
<Action id={"SourceFolders/header.1.1"} s={174} label={"Back to Smart Inbox"} target="SmartInbox">
<Glyph id={"SourceFolders/header.1.1.1"} s={175} name={"arrow_back"} />
</Action>
<V id={"SourceFolders/header.1.2"} s={24}>
<T id={"SourceFolders/header.1.2.1"} s={176} value={"Source Folders"} />
<T id={"SourceFolders/header.1.2.2"} s={177} value={"ANDROID SAF · ON-DEMAND SCAN"} />
</V>
</V>
<V id={"SourceFolders/header.2"} s={7}>
<Action id={"SourceFolders/rescan-all-btn"} s={144} label={"Rescan"}>
<Glyph id={"SourceFolders/header.2.1.1"} s={145} name={"refresh"} />
<T id={"SourceFolders/header.2.1.2"} s={146} value={"Rescan"} />
</Action>
<Action id={"SourceFolders/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"SourceFolders/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>
</V>} footer={<V id={"SourceFolders/footer"} s={196}>
<Action id={"SourceFolders/footer.1"} s={197} label={"Add Authorized Folder"}>
<Glyph id={"SourceFolders/footer.1.1"} s={198} name={"create_new_folder"} />
<T id={"SourceFolders/footer.1.2"} s={106} value={"Add Authorized Folder"} />
</Action>
</V>} dock={false}>
<V id={"SourceFolders/main"} s={178}>
<V id={"SourceFolders/main.1"} s={179}>
<V id={"SourceFolders/main.1.1"} s={180}>
<Glyph id={"SourceFolders/main.1.1.1"} s={74} name={"folder_open"} />
<V id={"SourceFolders/main.1.1.2"} s={24}>
<T id={"SourceFolders/main.1.1.2.1"} s={54} value={"3 Active · 1 Needs Permission"} />
<T id={"SourceFolders/main.1.1.2.2"} s={48} value={"Last manual scan: Today 19:14"} />
</V>
</V>
<T id={"SourceFolders/main.1.2"} s={181} value={"13 FILES"} />
</V>
<V id={"SourceFolders/main.2"} s={154}>
<T id={"SourceFolders/folders-heading"} s={182} value={"Configured Watched Folders"} />
<V id={"SourceFolders/main.2.2"} s={183}>
<V id={"SourceFolders/main.2.2.1"} s={184}>
<V id={"SourceFolders/main.2.2.1.1"} s={24}>
<V id={"SourceFolders/main.2.2.1.1.1"} s={108}>
<T id={"SourceFolders/main.2.2.1.1.1.1"} s={54} value={"Gaming Raw & Captions"} />
<T id={"SourceFolders/main.2.2.1.1.1.2"} s={185} value={"Gaming"} />
</V>
<T id={"SourceFolders/main.2.2.1.1.2"} s={186} value={"/Movies/ContentHub/Gaming"} />
</V>
<Action id={"SourceFolders/main.2.2.1.2"} s={100} label={"Folder options"}>
<Glyph id={"SourceFolders/main.2.2.1.2.1"} s={46} name={"more_vert"} />
</Action>
</V>
<V id={"SourceFolders/main.2.2.2"} s={187}>
<T id={"SourceFolders/main.2.2.2.1"} s={69} value={"Rule: Filename + .md/.docx · Recursive ON"} />
<T id={"SourceFolders/main.2.2.2.2"} s={16} value={"6 items"} />
</V>
</V>
<V id={"SourceFolders/main.2.3"} s={183}>
<V id={"SourceFolders/main.2.3.1"} s={184}>
<V id={"SourceFolders/main.2.3.1.1"} s={24}>
<V id={"SourceFolders/main.2.3.1.1.1"} s={108}>
<T id={"SourceFolders/main.2.3.1.1.1.1"} s={54} value={"Tech Studio Imports"} />
<T id={"SourceFolders/main.2.3.1.1.1.2"} s={188} value={"Technology"} />
</V>
<T id={"SourceFolders/main.2.3.1.1.2"} s={186} value={"/Documents/ContentHub/Tech"} />
</V>
<Action id={"SourceFolders/main.2.3.1.2"} s={100} label={"Folder options"}>
<Glyph id={"SourceFolders/main.2.3.1.2.1"} s={46} name={"more_vert"} />
</Action>
</V>
<V id={"SourceFolders/main.2.3.2"} s={187}>
<T id={"SourceFolders/main.2.3.2.1"} s={69} value={"Rule: Folder grouping · Recursive ON"} />
<T id={"SourceFolders/main.2.3.2.2"} s={16} value={"5 items"} />
</V>
</V>
<V id={"SourceFolders/main.2.4"} s={189}>
<V id={"SourceFolders/main.2.4.1"} s={184}>
<V id={"SourceFolders/main.2.4.1.1"} s={24}>
<V id={"SourceFolders/main.2.4.1.1.1"} s={108}>
<T id={"SourceFolders/main.2.4.1.1.1.1"} s={54} value={"SD Card Raw Exports"} />
<T id={"SourceFolders/main.2.4.1.1.1.2"} s={190} value={"Revoked"} />
</V>
<T id={"SourceFolders/main.2.4.1.1.2"} s={186} value={"/SDCard/Exports"} />
</V>
</V>
<T id={"SourceFolders/main.2.4.2"} s={191} value={"Android folder access was revoked or drive is unavailable. Original files are untouched."} />
<V id={"SourceFolders/main.2.4.3"} s={58}>
<Action id={"SourceFolders/main.2.4.3.1"} s={192} label={"Remove Access"}>
<T id={"SourceFolders/main.2.4.3.1.1"} s={126} value={"Remove Access"} />
</Action>
<Action id={"SourceFolders/main.2.4.3.2"} s={193} label={"Re-authorize"}>
<T id={"SourceFolders/main.2.4.3.2.1"} s={194} value={"Re-authorize"} />
</Action>
</V>
</V>
</V>
<T id={"SourceFolders/main.3"} s={195} value={"Removing a watched folder only stops Content Hub from scanning it. Original media and caption files on your device are never deleted."} />
</V>
</Frame>
);}
