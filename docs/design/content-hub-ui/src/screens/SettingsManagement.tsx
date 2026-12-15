// Translated from Stitch: settings_management/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function SettingsManagement(){return (
<Frame header={<V id={"SettingsManagement/header"} s={0}>
<V id={"SettingsManagement/header.1"} s={1}>
<V id={"SettingsManagement/header.1.1"} s={2}>
<Glyph id={"SettingsManagement/header.1.1.1"} s={3} name={"hub"} />
</V>
<V id={"SettingsManagement/header.1.2"} s={4}>
<T id={"SettingsManagement/header.1.2.1"} s={5} value={"Settings & Accounts"} />
<T id={"SettingsManagement/header.1.2.2"} s={6} value={"TPT WORKSPACE"} />
</V>
</V>
<Action id={"SettingsManagement/theme-toggle"} s={10} label={"Toggle color theme"}>
<Glyph id={"SettingsManagement/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={<V id={"SettingsManagement/nav"} s={84}>
<Action id={"SettingsManagement/nav.1"} s={88} label={"Home"} target="HomeWorkspace">
<Glyph id={"SettingsManagement/nav.1.1"} s={89} name={"home"} />
<T id={"SettingsManagement/nav.1.2"} s={90} value={"Home"} />
</Action>
<Action id={"SettingsManagement/nav.2"} s={88} label={"Library"} target="ContentLibrary">
<Glyph id={"SettingsManagement/nav.2.1"} s={89} name={"video_library"} />
<T id={"SettingsManagement/nav.2.2"} s={90} value={"Library"} />
</Action>
<V id={"SettingsManagement/nav.3"} s={91}>
<Action id={"SettingsManagement/nav.3.1"} s={92} label={"Open Quick Actions"}>
<Glyph id={"SettingsManagement/nav.3.1.1"} s={93} name={"bolt"} />
</Action>
</V>
<Action id={"SettingsManagement/nav.4"} s={88} label={"Publishing"} target="MultiAccountPublishing">
<Glyph id={"SettingsManagement/nav.4.1"} s={89} name={"send"} />
<T id={"SettingsManagement/nav.4.2"} s={90} value={"Publishing"} />
</Action>
<Action id={"SettingsManagement/nav.5"} s={85} label={"Accounts"} target="AccountsManager" selected>
<V id={"SettingsManagement/nav.5.1"} s={86}>
<Glyph id={"SettingsManagement/nav.5.1.1"} s={74} name={"manage_accounts"} />
</V>
<T id={"SettingsManagement/nav.5.2"} s={87} value={"Accounts"} />
</Action>
</V>} dock={true}>
<V id={"SettingsManagement/main"} s={12}>
<V id={"SettingsManagement/main.1"} s={13}>
<T id={"SettingsManagement/auto-heading"} s={548} value={"Automation & Sources"} />
<V id={"SettingsManagement/main.1.2"} s={65}>
<Action id={"SettingsManagement/main.1.2.1"} s={549} label={"Watched Folders 3 folders active"} target="SourceFolders">
<V id={"SettingsManagement/main.1.2.1.1"} s={550}>
<Glyph id={"SettingsManagement/main.1.2.1.1.1"} s={551} name={"folder_managed"} />
<V id={"SettingsManagement/main.1.2.1.1.2"} s={294}>
<T id={"SettingsManagement/main.1.2.1.1.2.1"} s={295} value={"Watched Folders"} />
<T id={"SettingsManagement/main.1.2.1.1.2.2"} s={293} value={"3 folders active"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.1.2.1.2"} s={552} name={"chevron_right"} />
</Action>
<Action id={"SettingsManagement/main.1.2.2"} s={553} label={"Channel Classification Rules Auto-route gameplay & tech clips"} target="ChannelManagement">
<V id={"SettingsManagement/main.1.2.2.1"} s={550}>
<Glyph id={"SettingsManagement/main.1.2.2.1.1"} s={554} name={"rule"} />
<V id={"SettingsManagement/main.1.2.2.1.2"} s={294}>
<T id={"SettingsManagement/main.1.2.2.1.2.1"} s={295} value={"Channel Classification Rules"} />
<T id={"SettingsManagement/main.1.2.2.1.2.2"} s={296} value={"Auto-route gameplay & tech clips"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.1.2.2.2"} s={552} name={"chevron_right"} />
</Action>
<Action id={"SettingsManagement/main.1.2.3"} s={553} label={"Automation Rules When → If → Then on-demand flows"} target="AutomationBuilder">
<V id={"SettingsManagement/main.1.2.3.1"} s={550}>
<Glyph id={"SettingsManagement/main.1.2.3.1.1"} s={551} name={"bolt"} />
<V id={"SettingsManagement/main.1.2.3.1.2"} s={294}>
<T id={"SettingsManagement/main.1.2.3.1.2.1"} s={295} value={"Automation Rules"} />
<T id={"SettingsManagement/main.1.2.3.1.2.2"} s={296} value={"When → If → Then on-demand flows"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.1.2.3.2"} s={552} name={"chevron_right"} />
</Action>
<Action id={"SettingsManagement/main.1.2.4"} s={553} label={"Publishing Templates 4 bilingual presets"} target="CaptionStudio">
<V id={"SettingsManagement/main.1.2.4.1"} s={550}>
<Glyph id={"SettingsManagement/main.1.2.4.1.1"} s={551} name={"article"} />
<V id={"SettingsManagement/main.1.2.4.1.2"} s={294}>
<T id={"SettingsManagement/main.1.2.4.1.2.1"} s={295} value={"Publishing Templates"} />
<T id={"SettingsManagement/main.1.2.4.1.2.2"} s={296} value={"4 bilingual presets"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.1.2.4.2"} s={552} name={"chevron_right"} />
</Action>
</V>
</V>
<V id={"SettingsManagement/main.2"} s={13}>
<T id={"SettingsManagement/proc-heading"} s={548} value={"Media Storage & Processing"} />
<V id={"SettingsManagement/main.2.2"} s={65}>
<Action id={"SettingsManagement/open-storage-sheet"} s={549} label={"Storage & Export Destinations 4.8 GB cached · /Movies/ContentHub"}>
<V id={"SettingsManagement/main.2.2.1.1"} s={550}>
<Glyph id={"SettingsManagement/main.2.2.1.1.1"} s={551} name={"hard_drive"} />
<V id={"SettingsManagement/main.2.2.1.1.2"} s={294}>
<T id={"SettingsManagement/main.2.2.1.1.2.1"} s={295} value={"Storage & Export Destinations"} />
<T id={"SettingsManagement/main.2.2.1.1.2.2"} s={555} value={"4.8 GB cached · /Movies/ContentHub"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.2.2.1.2"} s={552} name={"chevron_right"} />
</Action>
<Action id={"SettingsManagement/open-prefs-sheet"} s={553} label={"Processing Preferences Prefer lossless · Preserve originals"}>
<V id={"SettingsManagement/main.2.2.2.1"} s={550}>
<Glyph id={"SettingsManagement/main.2.2.2.1.1"} s={554} name={"tune"} />
<V id={"SettingsManagement/main.2.2.2.1.2"} s={294}>
<T id={"SettingsManagement/main.2.2.2.1.2.1"} s={295} value={"Processing Preferences"} />
<T id={"SettingsManagement/main.2.2.2.1.2.2"} s={296} value={"Prefer lossless · Preserve originals"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.2.2.2.2"} s={552} name={"chevron_right"} />
</Action>
<Action id={"SettingsManagement/main.2.2.3"} s={553} label={"Backup & Restoration Export rules, templates & queues"} target="BackupRestore">
<V id={"SettingsManagement/main.2.2.3.1"} s={550}>
<Glyph id={"SettingsManagement/main.2.2.3.1.1"} s={551} name={"backup"} />
<V id={"SettingsManagement/main.2.2.3.1.2"} s={294}>
<T id={"SettingsManagement/main.2.2.3.1.2.1"} s={295} value={"Backup & Restoration"} />
<T id={"SettingsManagement/main.2.2.3.1.2.2"} s={296} value={"Export rules, templates & queues"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.2.2.3.2"} s={552} name={"chevron_right"} />
</Action>
</V>
</V>
<V id={"SettingsManagement/main.3"} s={13}>
<T id={"SettingsManagement/app-heading"} s={548} value={"Appearance & Privacy"} />
<V id={"SettingsManagement/main.3.2"} s={65}>
<Action id={"SettingsManagement/open-appearance-sheet"} s={549} label={"Appearance System / Light / Dark"}>
<V id={"SettingsManagement/main.3.2.1.1"} s={550}>
<Glyph id={"SettingsManagement/main.3.2.1.1.1"} s={551} name={"palette"} />
<T id={"SettingsManagement/main.3.2.1.1.2"} s={295} value={"Appearance"} />
</V>
<T id={"SettingsManagement/main.3.2.1.2"} s={556} value={"System / Light / Dark"} />
</Action>
<Action id={"SettingsManagement/open-lang-sheet"} s={553} label={"Language EN / Tiếng Việt"}>
<V id={"SettingsManagement/main.3.2.2.1"} s={550}>
<Glyph id={"SettingsManagement/main.3.2.2.1.1"} s={551} name={"translate"} />
<T id={"SettingsManagement/main.3.2.2.1.2"} s={295} value={"Language"} />
</V>
<T id={"SettingsManagement/main.3.2.2.2"} s={557} value={"EN / Tiếng Việt"} />
</Action>
<Action id={"SettingsManagement/main.3.2.3"} s={553} label={"Privacy & Android Permissions Storage access granted · Local-first"} target="PrivacyPermissions">
<V id={"SettingsManagement/main.3.2.3.1"} s={550}>
<Glyph id={"SettingsManagement/main.3.2.3.1.1"} s={558} name={"shield"} />
<V id={"SettingsManagement/main.3.2.3.1.2"} s={294}>
<T id={"SettingsManagement/main.3.2.3.1.2.1"} s={295} value={"Privacy & Android Permissions"} />
<T id={"SettingsManagement/main.3.2.3.1.2.2"} s={296} value={"Storage access granted · Local-first"} />
</V>
</V>
<Glyph id={"SettingsManagement/main.3.2.3.2"} s={552} name={"chevron_right"} />
</Action>
</V>
</V>
</V>
<Overlay id="SettingsManagement/storage-sheet"><V id={"SettingsManagement/storage-sheet"} s={94}>
<Action id={"SettingsManagement/storage-sheet.1"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"SettingsManagement/storage-sheet.2"} s={377}>
<V id={"SettingsManagement/storage-sheet.2.1"} s={97} />
<T id={"SettingsManagement/st-title"} s={99} value={"Storage & Export Destinations"} />
<V id={"SettingsManagement/storage-sheet.2.3"} s={384}>
<V id={"SettingsManagement/storage-sheet.2.3.1"} s={289}>
<T id={"SettingsManagement/storage-sheet.2.3.1.1"} s={227} value={"Export Folder"} />
<T id={"SettingsManagement/storage-sheet.2.3.1.2"} s={57} value={"/Movies/ContentHub"} />
</V>
<Action id={"SettingsManagement/storage-sheet.2.3.2"} s={559} label={"Change"}>
<T id={"SettingsManagement/storage-sheet.2.3.2.1"} s={126} value={"Change"} />
</Action>
</V>
<Action id={"SettingsManagement/storage-sheet.2.4"} s={560} label={"Clear Temp Cache (4.8 GB)"}>
<T id={"SettingsManagement/storage-sheet.2.4.1"} s={496} value={"Clear Temp Cache (4.8 GB)"} />
</Action>
</V>
</V></Overlay>
<Overlay id="SettingsManagement/prefs-sheet"><V id={"SettingsManagement/prefs-sheet"} s={94}>
<Action id={"SettingsManagement/prefs-sheet.1"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"SettingsManagement/prefs-sheet.2"} s={377}>
<V id={"SettingsManagement/prefs-sheet.2.1"} s={97} />
<T id={"SettingsManagement/pr-title"} s={99} value={"Processing Preferences"} />
<V id={"SettingsManagement/prefs-sheet.2.3"} s={561}>
<T id={"SettingsManagement/prefs-sheet.2.3.1"} s={227} value={"Prefer Lossless when compatible"} />
<Choice id={"SettingsManagement/prefs-sheet.2.3.2"} s={312} radio={false} initial={true} group={"SettingsManagement/prefs-sheet.2.3.2"} />
</V>
<V id={"SettingsManagement/prefs-sheet.2.4"} s={561}>
<T id={"SettingsManagement/prefs-sheet.2.4.1"} s={227} value={"Preserve original source files"} />
<Choice id={"SettingsManagement/prefs-sheet.2.4.2"} s={312} radio={false} initial={true} group={"SettingsManagement/prefs-sheet.2.4.2"} />
</V>
<Action id={"SettingsManagement/prefs-sheet.2.5"} s={381} label={"Save Preferences"}>
<T id={"SettingsManagement/prefs-sheet.2.5.1"} s={106} value={"Save Preferences"} />
</Action>
</V>
</V></Overlay>
<Overlay id="SettingsManagement/appearance-sheet"><V id={"SettingsManagement/appearance-sheet"} s={94}>
<Action id={"SettingsManagement/appearance-sheet.1"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"SettingsManagement/appearance-sheet.2"} s={96}>
<V id={"SettingsManagement/appearance-sheet.2.1"} s={97} />
<T id={"SettingsManagement/ap-title"} s={99} value={"Appearance & Language"} />
<V id={"SettingsManagement/appearance-sheet.2.3"} s={217}>
<Action id={"SettingsManagement/appearance-sheet.2.3.1"} s={562} label={"System"}>
<T id={"SettingsManagement/appearance-sheet.2.3.1.1"} s={63} value={"System"} />
</Action>
<Action id={"SettingsManagement/appearance-sheet.2.3.2"} s={458} label={"Light"}>
<T id={"SettingsManagement/appearance-sheet.2.3.2.1"} s={60} value={"Light"} />
</Action>
<Action id={"SettingsManagement/appearance-sheet.2.3.3"} s={458} label={"Dark"}>
<T id={"SettingsManagement/appearance-sheet.2.3.3.1"} s={60} value={"Dark"} />
</Action>
</V>
<V id={"SettingsManagement/appearance-sheet.2.4"} s={368}>
<Action id={"SettingsManagement/appearance-sheet.2.4.1"} s={563} label={"English"}>
<T id={"SettingsManagement/appearance-sheet.2.4.1.1"} s={146} value={"English"} />
</Action>
<Action id={"SettingsManagement/appearance-sheet.2.4.2"} s={458} label={"Tiếng Việt"}>
<T id={"SettingsManagement/appearance-sheet.2.4.2.1"} s={60} value={"Tiếng Việt"} />
</Action>
</V>
</V>
</V></Overlay>
</Frame>
);}
