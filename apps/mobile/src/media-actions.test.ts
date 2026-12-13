import { beforeEach, expect, it, vi } from "vitest";
const mocks = vi.hoisted(() => ({
  openVideo: vi.fn(),
  saveVideo: vi.fn(),
  available: vi.fn(),
  share: vi.fn(),
}));
vi.mock("./inbox", () => ({ inboxBridge: mocks }));
vi.mock("./managed-media", () => ({
  managedMediaUri: (uri: string) =>
    uri.startsWith("file:///media/") ? uri : undefined,
}));
vi.mock("expo-sharing", () => ({
  isAvailableAsync: mocks.available,
  shareAsync: mocks.share,
}));
import {
  exportedVideoName,
  openVideoFile,
  saveVideoFile,
} from "./media-actions";
beforeEach(() => vi.clearAllMocks());
it("opens a managed video through the native Android chooser", async () => {
  await openVideoFile("file:///media/video.mp4");
  expect(mocks.openVideo).toHaveBeenCalledWith("file:///media/video.mp4");
});
it("uses system sharing on clients without the native Open action", async () => {
  const original = mocks.openVideo;
  Object.defineProperty(mocks, "openVideo", {
    value: undefined,
    writable: true,
    configurable: true,
  });
  mocks.available.mockResolvedValueOnce(true);
  try {
    await openVideoFile("file:///media/video.mp4");
    expect(mocks.share).toHaveBeenCalledWith("file:///media/video.mp4", {
      mimeType: "video/mp4",
      dialogTitle: "Share video",
    });
  } finally {
    Object.defineProperty(mocks, "openVideo", {
      value: original,
      writable: true,
      configurable: true,
    });
  }
});
it("passes a safe filename to the system save dialog and returns its destination", async () => {
  mocks.saveVideo.mockResolvedValueOnce("content://documents/saved-video");
  await expect(
    saveVideoFile("file:///media/video.mp4", "demo/clip.mp4"),
  ).resolves.toBe("content://documents/saved-video");
  expect(mocks.saveVideo).toHaveBeenCalledWith(
    "file:///media/video.mp4",
    "ContentHub_demo-clip.mp4",
  );
});
it("prefixes exports once while preserving Unicode and limiting filenames", () => {
  expect(exportedVideoName("Tiếng Việt.mp4")).toBe("ContentHub_Tiếng Việt.mp4");
  expect(exportedVideoName("ContentHub_clip.mp4")).toBe("ContentHub_clip.mp4");
  expect(exportedVideoName(" ")).toBe("ContentHub_video.mp4");
  expect(exportedVideoName("a".repeat(200)).length).toBeLessThanOrEqual(120);
});
it("treats cancelling the save picker as cancellation", async () => {
  mocks.saveVideo.mockResolvedValueOnce(null);
  await expect(
    saveVideoFile("file:///media/video.mp4", "demo"),
  ).resolves.toBeNull();
});
it("rejects paths outside managed storage before invoking native actions", async () => {
  await expect(openVideoFile("file:///sdcard/video.mp4")).rejects.toThrow();
  await expect(
    saveVideoFile("file:///sdcard/video.mp4", "demo"),
  ).rejects.toThrow();
  expect(mocks.openVideo).not.toHaveBeenCalled();
  expect(mocks.saveVideo).not.toHaveBeenCalled();
});
