const { withAppBuildGradle, withMainApplication, withDangerousMod } = require('@expo/config-plugins');
const fs = require('node:fs/promises');
const path = require('node:path');
module.exports = function withMediaEngine(config) {
  config = withAppBuildGradle(config, c => {
    const line = 'implementation "androidx.media3:media3-transformer:1.8.0"';
    if(!c.modResults.contents.includes(line)) c.modResults.contents = c.modResults.contents.replace('dependencies {', `dependencies {\n    ${line}\n    implementation "androidx.media3:media3-effect:1.8.0"`);
    return c;
  });
  config = withMainApplication(config, c => {
    if(!c.modResults.contents.includes('add(com.personal.contenthub.media.ContentMediaPackage())')) c.modResults.contents = c.modResults.contents.replace('PackageList(this).packages.apply {', 'PackageList(this).packages.apply {\n          add(com.personal.contenthub.media.ContentMediaPackage())');
    return c;
  });
  return withDangerousMod(config, ['android', async c => {
    const dest = path.join(c.modRequest.platformProjectRoot, 'app/src/main/java/com/personal/contenthub/media');
    await fs.mkdir(dest, {recursive:true});
    await fs.copyFile(path.join(c.modRequest.projectRoot, 'native/ContentMediaModule.kt'), path.join(dest,'ContentMediaModule.kt'));
    return c;
  }]);
};
