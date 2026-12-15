import { Platform, TurboModuleRegistry } from "react-native";
import { useSyncExternalStore } from "react";
import { createAdsSession } from "./ads-session";
type AdsSdk = typeof import("react-native-google-mobile-ads");

function loadAdsSdk(): AdsSdk | null {
  if (Platform.OS !== "android") return null;
  try {
    if (
      !TurboModuleRegistry.get("RNGoogleMobileAdsModule") ||
      !TurboModuleRegistry.get("RNGoogleMobileAdsConsentModule")
    )
      return null;
    // Older installed development clients must not evaluate getEnforcing imports.
    return require("react-native-google-mobile-ads") as AdsSdk;
  } catch {
    return null;
  }
}
export const adsSdk = loadAdsSdk();
export const adsSession = createAdsSession(
  adsSdk
    ? {
        gatherConsent: () => adsSdk!.AdsConsent.gatherConsent(),
        getConsentInfo: () => adsSdk!.AdsConsent.getConsentInfo(),
        showPrivacyOptionsForm: () =>
          adsSdk!.AdsConsent.showPrivacyOptionsForm(),
        initialize: () => adsSdk!.default().initialize(),
        mute: () => adsSdk!.default().setAppMuted(true),
      }
    : null,
);
export const useAdsState = () =>
  useSyncExternalStore(
    adsSession.subscribe,
    adsSession.getSnapshot,
    adsSession.getSnapshot,
  );
