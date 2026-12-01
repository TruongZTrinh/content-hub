import { beforeEach, expect, it, vi } from "vitest";
import { createHash, randomUUID } from "node:crypto";
import { emptyLibrary, type Library } from "./index";

const state = vi.hoisted(() => ({
  files: new Map<string, Uint8Array>(),
  stage: vi.fn(),
}));
class Directory {
  uri: string;
  constructor(...parts: unknown[]) {
    this.uri = parts
      .map((p) => (typeof p === "string" ? p : (p as Directory).uri))
      .join("/");
  }
  create() {}
}
class File {
  uri: string;
  constructor(...parts: unknown[]) {
    this.uri = parts
      .map((p) => (typeof p === "string" ? p : (p as Directory).uri))
      .join("/");
  }
  get exists() {
    return state.files.has(this.uri);
  }
  async bytes() {
    return state.files.get(this.uri)!;
  }
  copy(dest: string) {
    state.files.set(dest, state.files.get(this.uri)!);
  }
  delete() {
    state.files.delete(this.uri);
  }
}
import {
  scanInbox as prepare,
  type InboxSource,
  type InboxRuntime,
} from "./discovery-engine";
const runtime: InboxRuntime = {
  file: (...parts) => new File(...parts),
  mediaDirectory: () => "file:///private/media",
  uuid: randomUUID,
  hash: async (bytes) => createHash("sha256").update(bytes).digest("hex"),
  stage: state.stage,
};
const scanInbox = (
  library: Library,
  source: InboxSource,
  files: Parameters<typeof prepare>[2],
  save: (value: Library) => Promise<void>,
) => prepare(library, source, files, save, runtime);

const source: InboxSource = {
  id: "test",
  uri: "content://folder",
  name: "Test",
  channelId: "",
  files: [],
  lastScan: "",
  error: "",
};
const image = {
  uri: "content://image",
  name: "post_01.png",
  size: 9,
  modified: 100,
};
const second = {
  uri: "content://second",
  name: "post_02.png",
  size: 9,
  modified: 100,
};
const document = {
  uri: "content://text",
  name: "post.txt",
  size: 10,
  modified: 100,
};
beforeEach(() => {
  state.files.clear();
  state.stage.mockReset();
  state.files.set(
    image.uri,
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 1]),
  );
  state.files.set(
    second.uri,
    new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10, 2]),
  );
  state.files.set(
    document.uri,
    new TextEncoder().encode("A synthetic caption\n#test\nCredit: example"),
  );
  state.stage.mockImplementation(async (uri: string) => {
    const staged = "file:///staged/" + randomUUID();
    state.files.set(staged, state.files.get(uri)!);
    return staged;
  });
});
it("discovers a carousel before its caption, then completes the same package without re-reading videos/images", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, second], save);
  expect(data.contents).toHaveLength(1);
  expect(data.contents[0].assets).toHaveLength(2);
  expect(data.contents[0].status).toBe("draft");
  const id = data.contents[0].id;
  state.stage.mockClear();
  await scanInbox(data, data.sources[0], [image, second, document], save);
  expect(data.contents).toHaveLength(1);
  expect(data.contents[0].id).toBe(id);
  expect(data.contents[0].status).toBe("ready");
  expect(state.stage).toHaveBeenCalledTimes(1);
  state.stage.mockClear();
  await scanInbox(data, data.sources[0], [image, second, document], save);
  expect(state.stage).not.toHaveBeenCalled();
});
it("preserves manual corrections and published tasks when source text changes", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, document], save);
  data.contents[0].caption = "Manually corrected caption";
  data.contents[0].version = 2;
  await scanInbox(
    data,
    data.sources[0],
    [image, { ...document, modified: 200 }],
    save,
  );
  expect(data.contents[0].caption).toBe("Manually corrected caption");
  expect(
    data.sources[0].files.some((f) => f.error?.includes("preserved")),
  ).toBe(true);
});
it("rolls back managed copies if saving fails and never deletes originals", async () => {
  await expect(
    scanInbox(emptyLibrary(), source, [image, document], async () => {
      throw Error("Disk full");
    }),
  ).rejects.toThrow("Disk full");
  expect(
    [...state.files.keys()].some((k) => k.startsWith("file:///private")),
  ).toBe(false);
  expect(state.files.has(image.uri)).toBe(true);
  expect(state.files.has(document.uri)).toBe(true);
  expect(
    [...state.files.keys()].some((k) => k.startsWith("file:///staged")),
  ).toBe(false);
});
it("deduplicates renamed media across sources and retains only referenced managed files", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, document], save);
  await scanInbox(
    data,
    { ...source, id: "second-source" },
    [{ ...image, name: "renamed.png" }],
    save,
  );
  expect(data.contents).toHaveLength(1);
  expect(
    [...state.files.keys()].filter((k) =>
      k.startsWith("file:///private/media"),
    ),
  ).toHaveLength(1);
});

it("keeps a managed carousel when a source photo moves or disappears", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, second, document], save);
  const ids = data.contents[0].assets.map((a) => a.id);
  await scanInbox(data, data.sources[0], [image, document], save);
  expect(data.contents[0].assets.map((a) => a.id)).toEqual(ids);
});
it("treats one incoming multi-image share as an explicit carousel selection", async () => {
  let data = emptyLibrary();
  await scanInbox(
    data,
    { ...source, id: "incoming", uri: "incoming:" },
    [
      { ...image, name: "camera.png" },
      { ...second, name: "different-photo.png" },
    ],
    async (d) => {
      data = d;
    },
  );
  expect(data.contents).toHaveLength(1);
  expect(data.contents[0].assets).toHaveLength(2);
  expect(data.contents[0].status).toBe("draft");
});
it("keeps published content immutable even when its version is still one", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, document], save);
  data.channels.push({
    id: "channel",
    name: "Channel",
    username: "",
    platform: "TikTok",
    profileUrl: "",
    color: "#784a92",
    category: "",
    language: "en",
    notes: "",
    folderMappings: [],
    keywords: [],
  });
  data.tasks.push({
    id: "published",
    contentId: data.contents[0].id,
    channelId: "channel",
    status: "published",
    publishedAt: new Date().toISOString(),
    publishingText: "Published snapshot",
  });
  const old = data.contents[0].caption;
  await scanInbox(
    data,
    data.sources[0],
    [image, { ...document, modified: 200 }],
    save,
  );
  expect(data.contents[0].caption).toBe(old);
  expect(data.tasks[0].publishingText).toBe("Published snapshot");
});

it("does not recreate manually deleted content on an unchanged scan", async () => {
  let data = emptyLibrary();
  const save = async (d: Library) => {
    data = d;
  };
  await scanInbox(data, source, [image, document], save);
  data.contents = [];
  state.stage.mockClear();
  await scanInbox(data, data.sources[0], [image, document], save);
  expect(data.contents).toHaveLength(0);
  expect(state.stage).not.toHaveBeenCalled();
});
