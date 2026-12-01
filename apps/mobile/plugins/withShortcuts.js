const {
  withAndroidManifest,
  withDangerousMod,
} = require("@expo/config-plugins");
const fs = require("node:fs/promises");
const path = require("node:path");
module.exports = function withShortcuts(config) {
  const account = config.slug === "account-hub",
    scheme = account ? "accounthub" : "contenthub";
  const actions = account
    ? [
        ["new", "Add account"],
        ["favorites", "Favorites"],
      ]
    : [
        ["import", "Import content"],
        ["queue", "Publishing queue"],
      ];
  config = withAndroidManifest(config, (c) => {
    const main = c.modResults.manifest.application[0].activity.find(
      (a) => a.$["android:name"] === ".MainActivity",
    );
    if (!main) throw Error("MainActivity missing");
    main["meta-data"] = (main["meta-data"] ?? []).filter(
      (m) => m.$["android:name"] !== "android.app.shortcuts",
    );
    main["meta-data"].push({
      $: {
        "android:name": "android.app.shortcuts",
        "android:resource": "@xml/app_shortcuts",
      },
    });
    return c;
  });
  return withDangerousMod(config, [
    "android",
    async (c) => {
      const res = path.join(
        c.modRequest.platformProjectRoot,
        "app/src/main/res",
      );
      await fs.mkdir(path.join(res, "xml"), { recursive: true });
      await fs.mkdir(path.join(res, "values"), { recursive: true });
      await fs.writeFile(
        path.join(res, "xml/app_shortcuts.xml"),
        `<?xml version="1.0" encoding="utf-8"?><shortcuts xmlns:android="http://schemas.android.com/apk/res/android">${actions.map(([id]) => `<shortcut android:shortcutId="${id}" android:enabled="true" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/shortcut_${id}"><intent android:action="android.intent.action.VIEW" android:data="${scheme}:///?quick=${id}" android:targetPackage="${config.android.package}" android:targetClass="${config.android.package}.MainActivity"/></shortcut>`).join("")}</shortcuts>`,
      );
      await fs.writeFile(
        path.join(res, "values/app_shortcuts.xml"),
        `<?xml version="1.0" encoding="utf-8"?><resources>${actions.map(([id, label]) => `<string name="shortcut_${id}">${label}</string>`).join("")}</resources>`,
      );
      return c;
    },
  ]);
};
