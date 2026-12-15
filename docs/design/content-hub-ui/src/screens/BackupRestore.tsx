// Translated from Stitch: backup_restoration/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function BackupRestore(){return (
<Frame header={<V id={"BackupRestore/header"} s={0}>
<V id={"BackupRestore/header.1"} s={180}>
<Action id={"BackupRestore/header.1.1"} s={109} label={"Back to Settings"} target="SettingsManagement">
<Glyph id={"BackupRestore/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"BackupRestore/header.1.2"} s={24}>
<T id={"BackupRestore/header.1.2.1"} s={176} value={"Backup & Restore"} />
<T id={"BackupRestore/header.1.2.2"} s={186} value={"LOCAL .CHBACKUP"} />
</V>
</V>
<Action id={"BackupRestore/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"BackupRestore/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"BackupRestore/main"} s={12}>
<V id={"BackupRestore/main.1"} s={536}>
<V id={"BackupRestore/main.1.1"} s={281}>
<T id={"BackupRestore/main.1.1.1"} s={283} value={"LAST LOCAL SNAPSHOT"} />
<T id={"BackupRestore/main.1.1.2"} s={537} value={"2.4 MB"} />
</V>
<V id={"BackupRestore/main.1.2"} s={284}>
<T id={"BackupRestore/main.1.2.1"} s={538} value={"Today · 09:15 AM"} />
<T id={"BackupRestore/main.1.2.2"} s={539} value={"14 packages · 28 captions · 3 channels · 2 rules"} />
</V>
<Action id={"BackupRestore/main.1.3"} s={540} label={"Create Backup Bundle"}>
<Glyph id={"BackupRestore/main.1.3.1"} s={541} name={"backup"} />
<T id={"BackupRestore/main.1.3.2"} s={542} value={"Create Backup Bundle"} />
</Action>
</V>
<V id={"BackupRestore/main.2"} s={13}>
<T id={"BackupRestore/scope-heading"} s={182} value={"Included in Backup"} />
<V id={"BackupRestore/main.2.2"} s={65}>
<V id={"BackupRestore/main.2.2.1"} s={543}>
<V id={"BackupRestore/main.2.2.1.1"} s={24}>
<T id={"BackupRestore/main.2.2.1.1.1"} s={227} value={"Packages, Captions & Templates"} />
<T id={"BackupRestore/main.2.2.1.1.2"} s={69} value={"Metadata, bilingual copy & hashtag pools"} />
</V>
<Choice id={"BackupRestore/main.2.2.1.2"} s={312} radio={false} initial={true} group={"BackupRestore/main.2.2.1.2"} />
</V>
<V id={"BackupRestore/main.2.2.2"} s={544}>
<V id={"BackupRestore/main.2.2.2.1"} s={24}>
<T id={"BackupRestore/main.2.2.2.1.1"} s={227} value={"Channels & Automation Rules"} />
<T id={"BackupRestore/main.2.2.2.1.2"} s={69} value={"Folder mappings & export presets"} />
</V>
<Choice id={"BackupRestore/main.2.2.2.2"} s={312} radio={false} initial={true} group={"BackupRestore/main.2.2.2.2"} />
</V>
<V id={"BackupRestore/main.2.2.3"} s={544}>
<V id={"BackupRestore/main.2.2.3.1"} s={24}>
<T id={"BackupRestore/main.2.2.3.1.1"} s={227} value={"App Preferences & Theme"} />
<T id={"BackupRestore/main.2.2.3.1.2"} s={69} value={"Language, storage paths & lossless defaults"} />
</V>
<Choice id={"BackupRestore/main.2.2.3.2"} s={312} radio={false} initial={true} group={"BackupRestore/main.2.2.3.2"} />
</V>
</V>
</V>
<V id={"BackupRestore/main.3"} s={545}>
<Glyph id={"BackupRestore/main.3.1"} s={546} name={"shield"} />
<T id={"BackupRestore/main.3.2"} s={69} value={"Video/photo files stay in device storage and are not duplicated into backups. No TikTok passwords, cookies, or OTPs are ever stored or exported."} />
</V>
<Action id={"BackupRestore/main.4"} s={547} label={"Restore from .chbackup File"}>
<Glyph id={"BackupRestore/main.4.1"} s={535} name={"restore_page"} />
<T id={"BackupRestore/main.4.2"} s={103} value={"Restore from .chbackup File"} />
</Action>
</V>
</Frame>
);}
