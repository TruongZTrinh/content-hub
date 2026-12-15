// Translated from Stitch: privacy_android_permissions/code.html
import React from 'react';
import { Frame, V, T, Action, Glyph, Picture, Field, Choice, Overlay } from '../primitives';
export function PrivacyPermissions(){return (
<Frame header={<V id={"PrivacyPermissions/header"} s={0}>
<V id={"PrivacyPermissions/header.1"} s={180}>
<Action id={"PrivacyPermissions/header.1.1"} s={109} label={"Back to Settings"} target="SettingsManagement">
<Glyph id={"PrivacyPermissions/header.1.1.1"} s={110} name={"arrow_back"} />
</Action>
<V id={"PrivacyPermissions/header.1.2"} s={24}>
<T id={"PrivacyPermissions/header.1.2.1"} s={176} value={"Privacy & Permissions"} />
<T id={"PrivacyPermissions/header.1.2.2"} s={186} value={"ANDROID 14+ · LOCAL-FIRST"} />
</V>
</V>
<Action id={"PrivacyPermissions/theme-toggle"} s={116} label={"Toggle color theme"}>
<Glyph id={"PrivacyPermissions/theme-icon"} s={11} name={"dark_mode"} />
</Action>
</V>} footer={null} dock={false}>
<V id={"PrivacyPermissions/main"} s={12}>
<V id={"PrivacyPermissions/main.1"} s={564}>
<Glyph id={"PrivacyPermissions/main.1.1"} s={565} name={"verified_user"} />
<V id={"PrivacyPermissions/main.1.2"} s={566}>
<T id={"PrivacyPermissions/main.1.2.1"} s={567} value={"Local-First & Zero Credentials"} />
<T id={"PrivacyPermissions/main.1.2.2"} s={568} value={"Media processing runs on-device. Content Hub never requests or stores TikTok passwords, session cookies, or OTP codes."} />
</V>
</V>
<V id={"PrivacyPermissions/main.2"} s={13}>
<T id={"PrivacyPermissions/perm-heading"} s={182} value={"Android Permissions"} />
<V id={"PrivacyPermissions/main.2.2"} s={65}>
<V id={"PrivacyPermissions/main.2.2.1"} s={543}>
<V id={"PrivacyPermissions/main.2.2.1.1"} s={24}>
<T id={"PrivacyPermissions/main.2.2.1.1.1"} s={227} value={"Storage Access Framework (SAF)"} />
<T id={"PrivacyPermissions/main.2.2.1.1.2"} s={69} value={"Scoped to 3 user-selected folders"} />
</V>
<Action id={"PrivacyPermissions/main.2.2.1.2"} s={569} label={"Granted"} target="SourceFolders">
<T id={"PrivacyPermissions/main.2.2.1.2.1"} s={420} value={"Granted"} />
</Action>
</V>
<V id={"PrivacyPermissions/main.2.2.2"} s={544}>
<V id={"PrivacyPermissions/main.2.2.2.1"} s={24}>
<T id={"PrivacyPermissions/main.2.2.2.1.1"} s={227} value={"Photos & Videos Picker"} />
<T id={"PrivacyPermissions/main.2.2.2.1.2"} s={69} value={"On-demand import & gallery export"} />
</V>
<T id={"PrivacyPermissions/main.2.2.2.2"} s={569} value={"Granted"} />
</V>
<V id={"PrivacyPermissions/main.2.2.3"} s={544}>
<V id={"PrivacyPermissions/main.2.2.3.1"} s={24}>
<T id={"PrivacyPermissions/main.2.2.3.1.1"} s={227} value={"Notifications"} />
<T id={"PrivacyPermissions/main.2.2.3.1.2"} s={69} value={"Export completion & planner reminders"} />
</V>
<Action id={"PrivacyPermissions/main.2.2.3.2"} s={570} label={"Enabled"}>
<T id={"PrivacyPermissions/main.2.2.3.2.1"} s={283} value={"Enabled"} />
</Action>
</V>
<V id={"PrivacyPermissions/main.2.2.4"} s={544}>
<V id={"PrivacyPermissions/main.2.2.4.1"} s={24}>
<T id={"PrivacyPermissions/main.2.2.4.1.1"} s={227} value={"App Switcher Helper (Optional)"} />
<T id={"PrivacyPermissions/main.2.2.4.1.2"} s={69} value={"Manual Fallback active when disabled"} />
</V>
<Action id={"PrivacyPermissions/main.2.2.4.2"} s={571} label={"Off"} target="TikTokAccountSwitcher">
<T id={"PrivacyPermissions/main.2.2.4.2.1"} s={48} value={"Off"} />
</Action>
</V>
</V>
</V>
<V id={"PrivacyPermissions/main.3"} s={13}>
<Action id={"PrivacyPermissions/open-revoke-dialog"} s={572} label={"Reset Folder Permissions"}>
<Glyph id={"PrivacyPermissions/main.3.1.1"} s={495} name={"restart_alt"} />
<T id={"PrivacyPermissions/main.3.1.2"} s={496} value={"Reset Folder Permissions"} />
</Action>
</V>
</V>
<Overlay id="PrivacyPermissions/revoke-dialog"><V id={"PrivacyPermissions/revoke-dialog"} s={573}>
<Action id={"PrivacyPermissions/revoke-scrim"} s={95} label={"Dismiss overlay"}>

</Action>
<V id={"PrivacyPermissions/revoke-dialog.2"} s={574}>
<T id={"PrivacyPermissions/revoke-title"} s={15} value={"Reset Scoped Folder Access?"} />
<T id={"PrivacyPermissions/revoke-dialog.2.2"} s={69} value={"Content Hub will stop scanning your 3 authorized folders until you grant access again. Your media files remain untouched."} />
<V id={"PrivacyPermissions/revoke-dialog.2.3"} s={575}>
<Action id={"PrivacyPermissions/cancel-revoke"} s={576} label={"Cancel"}>
<T id={"PrivacyPermissions/revoke-dialog.2.3.1.1"} s={60} value={"Cancel"} />
</Action>
<Action id={"PrivacyPermissions/confirm-revoke"} s={577} label={"Reset Access"}>
<T id={"PrivacyPermissions/revoke-dialog.2.3.2.1"} s={578} value={"Reset Access"} />
</Action>
</V>
</V>
</V></Overlay>
</Frame>
);}
