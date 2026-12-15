import { expect, it, vi } from "vitest";
import { createAdsSession, type AdsDriver } from "./ads-session";
import { bannerUnitId, ANDROID_BANNER_UNIT_ID } from "./ads-config";
const allowed = {
  canRequestAds: true,
  privacyOptionsRequirementStatus: "REQUIRED",
};
const denied = {
  canRequestAds: false,
  privacyOptionsRequirementStatus: "REQUIRED",
};
function driver() {
  return {
    gatherConsent: vi.fn().mockResolvedValue(allowed),
    getConsentInfo: vi.fn().mockResolvedValue(allowed),
    showPrivacyOptionsForm: vi.fn().mockResolvedValue(allowed),
    initialize: vi.fn().mockResolvedValue([]),
    mute: vi.fn(),
  } satisfies AdsDriver;
}
it("initializes only after UMP allows requests and coalesces concurrent startup", async () => {
  const sdk = driver();
  let complete!: (value: typeof allowed) => void;
  sdk.gatherConsent.mockReturnValueOnce(
    new Promise((resolve) => {
      complete = resolve;
    }),
  );
  const session = createAdsSession(sdk);
  const first = session.start();
  const second = session.start();
  expect(sdk.initialize).not.toHaveBeenCalled();
  expect(session.getSnapshot().status).toBe("loading");
  complete(allowed);
  await Promise.all([first, second]);
  await session.start();
  expect(sdk.initialize).toHaveBeenCalledTimes(1);
  expect(sdk.gatherConsent).toHaveBeenCalledTimes(1);
  expect(sdk.mute).toHaveBeenCalledTimes(1);
  expect(session.getSnapshot().status).toBe("ready");
});
it("never initializes when ad requests are not permitted", async () => {
  const sdk = driver();
  sdk.gatherConsent.mockResolvedValue(denied);
  const session = createAdsSession(sdk);
  await session.start();
  expect(sdk.initialize).not.toHaveBeenCalled();
  expect(session.getSnapshot().status).toBe("blocked");
});
it("uses cached UMP consent after network errors and fails closed when unavailable", async () => {
  const sdk = driver();
  sdk.gatherConsent.mockRejectedValue(Error("offline"));
  const session = createAdsSession(sdk);
  await session.start();
  expect(sdk.getConsentInfo).toHaveBeenCalled();
  expect(session.getSnapshot().status).toBe("ready");
  const other = driver();
  other.gatherConsent.mockRejectedValue(Error("offline"));
  other.getConsentInfo.mockRejectedValue(Error("unknown"));
  const blocked = createAdsSession(other);
  await blocked.start();
  expect(other.initialize).not.toHaveBeenCalled();
  expect(blocked.getSnapshot().status).toBe("error");
});
it("unmounts ads before privacy changes and blocks banners after revocation", async () => {
  const sdk = driver();
  const session = createAdsSession(sdk);
  await session.start();
  const states: string[] = [];
  const unsubscribe = session.subscribe(() =>
    states.push(session.getSnapshot().status),
  );
  sdk.showPrivacyOptionsForm.mockResolvedValue(denied);
  await session.privacy();
  expect(states).toEqual(["loading", "blocked"]);
  expect(session.getSnapshot().privacyRequired).toBe(true);
  sdk.showPrivacyOptionsForm.mockResolvedValue(allowed);
  await session.privacy();
  expect(session.getSnapshot().status).toBe("ready");
  expect(sdk.initialize).toHaveBeenCalledTimes(1);
  unsubscribe();
});
it("supports retry after initialization failure without crashing the app", async () => {
  const sdk = driver();
  sdk.initialize.mockRejectedValueOnce(Error("unavailable"));
  const session = createAdsSession(sdk);
  await session.start();
  expect(session.getSnapshot().status).toBe("error");
  await session.start();
  expect(session.getSnapshot().status).toBe("ready");
});
it("stays unavailable without a native SDK", async () => {
  const session = createAdsSession(null);
  await session.start();
  await session.privacy();
  expect(session.getSnapshot().status).toBe("unavailable");
});
it("uses test ads unless a production build explicitly enables live ads", () => {
  expect(bannerUnitId(true, true, "test")).toBe("test");
  expect(bannerUnitId(true, false, "test")).toBe("test");
  expect(bannerUnitId(false, false, "test")).toBe("test");
  expect(bannerUnitId(false, true, "test")).toBe(ANDROID_BANNER_UNIT_ID);
});
