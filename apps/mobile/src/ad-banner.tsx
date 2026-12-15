import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { adsSdk, adsSession, useAdsState } from "./mobile-ads";
import { bannerUnitId } from "./ads-config";
import { Btn, type Palette } from "./ui";

const requestOptions = { requestNonPersonalizedAdsOnly: true };
export function AdBanner({ p, active }: { p: Palette; active: boolean }) {
  const state = useAdsState();
  const [width, setWidth] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [state.revision]);
  useEffect(() => {
    if (active) void adsSession.start();
  }, [active]);
  if (!active || !adsSdk || state.status !== "ready" || failed) return null;
  const Banner = adsSdk.BannerAd;
  return (
    <View
      onLayout={(event) => setWidth(Math.floor(event.nativeEvent.layout.width))}
      style={{ marginVertical: 32, gap: 8 }}
    >
      <Text style={{ color: p.muted, fontSize: 11, textAlign: "center" }}>
        {p.t("Advertisement")}
      </Text>
      <View
        style={{ height: 100, alignItems: "center", justifyContent: "center" }}
      >
        {width > 0 && (
          <Banner
            key={`${width}-${state.revision}`}
            unitId={bannerUnitId(
              __DEV__,
              process.env.EXPO_PUBLIC_ADMOB_LIVE_ADS === "true",
              adsSdk.TestIds.ADAPTIVE_BANNER,
            )}
            size={adsSdk.BannerAdSize.INLINE_ADAPTIVE_BANNER}
            width={width}
            maxHeight={100}
            requestOptions={requestOptions}
            onAdFailedToLoad={() => setFailed(true)}
          />
        )}
      </View>
    </View>
  );
}
export function AdPrivacy({
  p,
  onError,
}: {
  p: Palette;
  onError: (message: string) => void;
}) {
  const state = useAdsState();
  if (!adsSdk) return null;
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ color: p.text, fontSize: 17, fontWeight: "700" }}>
        {p.t("Ads & privacy")}
      </Text>
      <Text style={{ color: p.muted, fontSize: 14, lineHeight: 21 }}>
        {p.t(
          "Ads connect to Google and may use device and network information. Your videos and captions are not sent to the ad service.",
        )}
      </Text>
      {state.privacyRequired && (
        <Btn
          p={p}
          disabled={state.status === "loading"}
          onPress={() => {
            void adsSession
              .privacy()
              .catch(() =>
                onError(p.t("Unable to open ad privacy choices. Try again.")),
              );
          }}
        >
          Ad privacy choices
        </Btn>
      )}
      {state.status === "error" && (
        <Btn p={p} onPress={() => void adsSession.start()}>
          Retry ad setup
        </Btn>
      )}
    </View>
  );
}
