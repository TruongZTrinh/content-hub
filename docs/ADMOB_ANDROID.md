# Android AdMob integration

Content Hub uses the owner's Android AdMob app and banner identifiers. These are public identifiers, not credentials. The app ID is in apps/mobile/app.json; the banner ID is in apps/mobile/src/ads-config.ts.

## Placement and behavior

- One inline adaptive banner at the end of Library or Queue, separated from interactive content by 32-point margins. The slot is capped at 100 points; creative load does not resize it. No ads in editors, Media Studio, filters, selection mode or while notification overlays are present.
- Google UMP consent is gathered before SDK initialization and requests. When consent retrieval fails, only UMP's own cached canRequestAds decision can permit initialization; otherwise the app works without ads.
- Requests use non-personalized ads only. This does not eliminate the SDK's use of device/network information. No video, caption, file path, keyword, location or library record is provided to ad requests. Ad audio is muted. There is no separate ad analytics backend or custom refresh timer.
- Settings shows Ads & privacy and the UMP privacy-options entry point when required. Opening privacy options removes active banners before choices change. Revocation prevents further banner mounting. An unavailable SDK or no-fill error leaves normal app features usable.

## Test and live builds

Development always uses Google's adaptive-banner test unit. Production builds also default to test inventory. Live inventory requires both a production JavaScript build and EXPO_PUBLIC_ADMOB_LIVE_ADS=true at bundle time. apps/mobile/.env.example documents the default; do not enable live traffic while testing your own ads.

The feature adds native code. Reloading JavaScript cannot add it to an already installed client: rebuild and install a native development client when ready to verify ads. The compatibility guard leaves ads hidden on older clients rather than crashing them. No release or device installation is part of this source integration.

Android uses a pinned react-native-google-mobile-ads version compatible with this app's React Native/Kotlin toolchain. Preserve dependency and lockfile pins; verify native compilation before upgrading. Do not bypass Kotlin metadata checks. The official config plugin sets the Android app ID and delays app measurement initialization. withAdsSafety preserves UMP classes for shrinking and enables MainActivity hardware acceleration. iOS autolinking for this SDK is disabled until the product has a separate iOS AdMob configuration; the plugin's missing-iOS-ID warning is expected for this Android-only setup.

## AdMob and store setup before live traffic

1. Configure the applicable consent messages under AdMob Privacy & messaging. Verify required-region consent, denial, returning users and privacy-options behavior with a test device. The integration intentionally does not override geography or reset consent in production.
2. Publish a privacy policy describing Google Mobile Ads data use and complete Google Play's ads/Data safety declarations to match the shipping SDK and configuration. The in-app disclosure is not a substitute for a public policy.
3. After publishing, link the existing AdMob app to its supported store listing. Complete app readiness/ownership verification, including app-ads.txt on the developer website using AdMob's supplied seller line. Do not create a duplicate AdMob app merely to link the store.
4. Verify test-banner layout, rotations, offline/no-fill behavior, safe areas, navigation spacing, privacy choices and native consent UI on device. Never click your own live ads. Enable the live-build flag only when the owner intends to ship production traffic.

Sources: [Expo installation](https://docs.page/invertase/react-native-google-mobile-ads/installation/expo), [consent](https://developers.google.com/admob/android/privacy), [banner placement](https://support.google.com/admob/answer/6275345), [SDK disclosure](https://developers.google.com/admob/android/privacy/play-data-disclosure), [app verification](https://support.google.com/admob/answer/14538460), [store linking](https://support.google.com/admob/answer/10037806).
