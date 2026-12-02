const {
  withMainApplication,
  withDangerousMod,
} = require("expo/config-plugins");
const fs = require("node:fs/promises"),
  path = require("node:path");
module.exports = function withBackup(config) {
  config = withMainApplication(config, (c) => {
    const line = "add(com.personal.contenthub.backup.ContentBackupPackage())";
    if (!c.modResults.contents.includes(line)) {
      const anchor = "PackageList(this).packages.apply {";
      if (!c.modResults.contents.includes(anchor))
        throw Error("Cannot register Content backup native module.");
      c.modResults.contents = c.modResults.contents.replace(
        anchor,
        anchor + "\n          " + line,
      );
    }
    return c;
  });
  return withDangerousMod(config, [
    "android",
    async (c) => {
      const dest = path.join(
        c.modRequest.platformProjectRoot,
        "app/src/main/java/com/personal/contenthub/backup",
      );
      await fs.mkdir(dest, { recursive: true });
      await fs.copyFile(
        path.join(c.modRequest.projectRoot, "native/ContentBackupModule.kt"),
        path.join(dest, "ContentBackupModule.kt"),
      );
      return c;
    },
  ]);
};
