export const ANDROID_BANNER_UNIT_ID = "ca-app-pub-8676381818985524/7697944345";
export function bannerUnitId(
  development: boolean,
  liveAds: boolean,
  testId: string,
) {
  return development || !liveAds ? testId : ANDROID_BANNER_UNIT_ID;
}
