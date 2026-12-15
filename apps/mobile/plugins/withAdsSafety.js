const {
  withAndroidManifest,
  withDangerousMod,
} = require("@expo/config-plugins");
const fs = require("node:fs/promises");
const path = require("node:path");

module.exports = function withAdsSafety(config) {
  config = withAndroidManifest(config, (value) => {
    const activity = value.modResults.manifest.application[0].activity.find(
      (item) => item.$["android:name"] === ".MainActivity",
    );
    if (activity) activity.$["android:hardwareAccelerated"] = "true";
    return value;
  });
  return withDangerousMod(config, [
    "android",
    async (value) => {
      const file = path.join(
        value.modRequest.platformProjectRoot,
        "app/proguard-rules.pro",
      );
      const rule =
        "-keep class com.google.android.gms.internal.consent_sdk.** { *; }";
      const content = await fs.readFile(file, "utf8");
      if (!content.includes(rule))
        await fs.appendFile(
          file,
          `\n# Keep UMP consent UI when shrinking a release.\n${rule}\n`,
        );
      return value;
    },
  ]);
};
