import { describe, expect, it, vi } from "vitest";

vi.mock("expo-file-system", () => ({
  Paths: { document: "file:///data/user/0/com.personal.contenthub/files/" },
  Directory: class {
    uri: string;
    constructor(root: string, child: string) {
      this.uri = root + child;
    }
  },
}));
import { isManagedMedia, managedMediaUri } from "./managed-media";

describe("managed Android media paths", () => {
  it.each([
    "file:///data/user/0/com.personal.contenthub/files/media/output.mp4",
    "file:///data/data/com.personal.contenthub/files/media/output.mp4",
    "file:/data/data/com.personal.contenthub/files/media/output.mp4",
    "/data/user/0/com.personal.contenthub/files/media/output.mp4",
  ])("accepts equivalent private app file paths", (uri) => {
    expect(isManagedMedia(uri)).toBe(true);
    expect(managedMediaUri(uri)).toBe(
      "file:///data/user/0/com.personal.contenthub/files/media/output.mp4",
    );
  });

  it.each([
    "file:///data/user/10/com.personal.contenthub/files/media/output.mp4",
    "file:///data/data/other.app/files/media/output.mp4",
    "file:///data/data/com.personal.contenthub/files/media/../output.mp4",
    "file:///data/data/com.personal.contenthub/files/media/%2E%2E%2Foutput.mp4",
    "file:///data/data/com.personal.contenthub/files/media/sub/output.mp4",
    "file:///data/data/com.personal.contenthub/files/media-other/output.mp4",
    "file:///sdcard/output.mp4",
    "content://provider/output.mp4",
  ])("rejects paths outside the managed directory", (uri) => {
    expect(isManagedMedia(uri)).toBe(false);
  });
});
