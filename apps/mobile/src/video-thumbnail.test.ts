import { expect, it, vi, beforeEach } from "vitest";
const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  copy: vi.fn(),
  remove: vi.fn(),
}));
vi.mock("expo-video-thumbnails", () => ({ getThumbnailAsync: mocks.get }));
vi.mock("./managed-media", () => ({
  managedMediaUri: (uri: string) =>
    uri.startsWith("file:///media/") ? uri : undefined,
}));
vi.mock("expo-crypto", () => ({ randomUUID: () => "synthetic-thumbnail" }));
vi.mock("expo-file-system", () => ({
  Paths: { document: "file:///" },
  Directory: class {
    uri = "file:///media";
    create() {}
  },
  File: class {
    uri: string;
    exists = true;
    constructor(base: string | { uri: string }, name?: string) {
      this.uri = typeof base === "string" ? base : base.uri + "/" + name;
    }
    copy(destination: unknown) {
      mocks.copy(destination);
    }
    delete() {
      mocks.remove(this.uri);
    }
  },
}));
import { saveVideoThumbnail, videoThumbnail } from "./video-thumbnail";
beforeEach(() => vi.resetAllMocks());
it("shares one extraction between visible previews of the same video", async () => {
  mocks.get.mockResolvedValueOnce({ uri: "file:///cache/frame.jpg" });
  await expect(
    Promise.all([
      videoThumbnail("file:///media/one.mp4"),
      videoThumbnail("file:///media/one.mp4"),
    ]),
  ).resolves.toEqual(["file:///cache/frame.jpg", "file:///cache/frame.jpg"]);
  expect(mocks.get).toHaveBeenCalledTimes(1);
});
it("rejects outside paths and retries after a thumbnail extraction failure", async () => {
  await expect(videoThumbnail("file:///sdcard/private.mp4")).rejects.toThrow();
  expect(mocks.get).not.toHaveBeenCalled();
  mocks.get.mockRejectedValueOnce(Error("decoder unavailable"));
  await expect(videoThumbnail("file:///media/retry.mp4")).rejects.toThrow();
  mocks.get.mockResolvedValueOnce({ uri: "file:///cache/retry.jpg" });
  await expect(videoThumbnail("file:///media/retry.mp4")).resolves.toBe(
    "file:///cache/retry.jpg",
  );
});
it("copies the generated frame into managed storage for saved exports", async () => {
  mocks.get.mockResolvedValueOnce({ uri: "file:///cache/saved.jpg" });
  await expect(saveVideoThumbnail("file:///media/saved.mp4")).resolves.toBe(
    "file:///media/synthetic-thumbnail.jpg",
  );
  expect(mocks.copy).toHaveBeenCalledTimes(1);
});
it("cleans up a partially copied thumbnail without changing the video", async () => {
  mocks.get.mockResolvedValueOnce({ uri: "file:///cache/failure.jpg" });
  mocks.copy.mockImplementationOnce(() => {
    throw Error("Disk full");
  });
  await expect(saveVideoThumbnail("file:///media/failure.mp4")).rejects.toThrow(
    "Disk full",
  );
  expect(mocks.remove).toHaveBeenCalledWith(
    "file:///media/synthetic-thumbnail.jpg",
  );
});
