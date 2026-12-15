import { afterEach, expect, it, vi } from "vitest";
import { homeUpdatedLabel } from "./home-time";

afterEach(() => vi.unstubAllGlobals());

it("formats Home metadata on clients without Intl.RelativeTimeFormat", () => {
  vi.stubGlobal("Intl", { DateTimeFormat: Intl.DateTimeFormat });
  const now = Date.parse("2026-12-15T03:00:00Z");
  expect(homeUpdatedLabel("2026-12-15T02:58:00Z", "en", now)).toBe("2m ago");
  expect(homeUpdatedLabel("2026-12-15T01:00:00Z", "vi", now)).toBe(
    "2 giờ trước",
  );
  expect(homeUpdatedLabel("2026-12-13T03:00:00Z", "en", now)).toBe("2d ago");
  expect(homeUpdatedLabel("2026-12-16T03:00:00Z", "vi", now)).toBe("Vừa xong");
  expect(homeUpdatedLabel("invalid", "en", now)).toBe("");
});
