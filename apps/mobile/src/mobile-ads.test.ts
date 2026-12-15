import { expect, it, vi } from "vitest";
vi.mock("react-native", () => ({
  Platform: { OS: "android" },
  TurboModuleRegistry: { get: () => null },
}));
import { adsSdk, adsSession } from "./mobile-ads";
it("keeps older Android clients usable without importing the enforcing SDK", async () => {
  expect(adsSdk).toBeNull();
  await adsSession.start();
  expect(adsSession.getSnapshot().status).toBe("unavailable");
});
