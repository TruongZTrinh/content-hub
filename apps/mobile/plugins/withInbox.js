const { withAndroidManifest, withMainApplication, withDangerousMod } = require('@expo/config-plugins');
const fs = require('node:fs/promises');
const path = require('node:path');
module.exports = function withInbox(config) {
  config = withMainApplication(config, c => {
    const line = 'add(com.personal.contenthub.inbox.ContentInboxPackage())';
    if (!c.modResults.contents.includes(line)) c.modResults.contents = c.modResults.contents.replace('PackageList(this).packages.apply {', `PackageList(this).packages.apply {\n          ${line}`);
    return c;
  });
  config = withAndroidManifest(config, c => {
    const application = c.modResults.manifest.application[0];
    const activity = application.activity.find(a => a.$['android:name'] === '.MainActivity');
    activity['intent-filter'] = (activity['intent-filter'] || []).filter(f => !f.action?.some(a => ['android.intent.action.SEND','android.intent.action.SEND_MULTIPLE'].includes(a.$['android:name'])));
    for (const action of ['SEND','SEND_MULTIPLE']) activity['intent-filter'].push({ action:[{$:{'android:name':`android.intent.action.${action}`}}], category:[{$:{'android:name':'android.intent.category.DEFAULT'}}], data:['image/*','video/*','text/plain','text/markdown','application/vnd.openxmlformats-officedocument.wordprocessingml.document'].map(type=>({$:{'android:mimeType':type}})) });
    application.provider = (application.provider || []).filter(p=>p.$['android:authorities'] !== '${applicationId}.inbox.files');
    application.provider.push({ $:{'android:name':'androidx.core.content.FileProvider','android:authorities':'${applicationId}.inbox.files','android:exported':'false','android:grantUriPermissions':'true'}, 'meta-data':[{$:{'android:name':'android.support.FILE_PROVIDER_PATHS','android:resource':'@xml/inbox_paths'}}] });
    return c;
  });
  return withDangerousMod(config,['android',async c => {
    const base = path.join(c.modRequest.platformProjectRoot,'app/src/main');
    const dest = path.join(base,'java/com/personal/contenthub/inbox');
    await fs.mkdir(dest,{recursive:true});
    await fs.copyFile(path.join(c.modRequest.projectRoot,'native/ContentInboxModule.kt'),path.join(dest,'ContentInboxModule.kt'));
    await fs.mkdir(path.join(base,'res/xml'),{recursive:true});
    await fs.writeFile(path.join(base,'res/xml/inbox_paths.xml'),'<?xml version="1.0" encoding="utf-8"?><paths><files-path name="media" path="media/" /></paths>');
    return c;
  }]);
};
