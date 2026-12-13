import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { processingSchema } from "@content/core/media-engine";

const engine = vi.hoisted(() => ({
  process: vi.fn(),
  inspect: vi.fn(),
  progress: vi.fn(async () => 0.5),
  cancel: vi.fn(),
}));
vi.mock("react-native", () => ({
  NativeModules: { ContentMedia: engine },
  Platform: { OS: "android" },
}));
vi.mock("./managed-media", () => ({
  managedMediaUri: (uri: string) =>
    uri.startsWith("file:///media/") ? uri : undefined,
  isManagedMedia: (uri: string) => uri.startsWith("file:///media/"),
}));
import { processNative } from "./media-engine";

const input = "file:///media/original.mp4";
const output = "file:///media/processed.mp4";
const options = processingSchema.parse({ preset: "remux" });

function nativeController() {
  const controller = new AbortController();
  // React Native's signal supports abort events but lacks this newer DOM method.
  Object.defineProperty(controller.signal, "throwIfAborted", {
    value: undefined,
  });
  return controller;
}

describe("native video cancellation compatibility", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
    engine.process.mockResolvedValue(output);
  });
  afterEach(() => {
    vi.clearAllTimers();
    vi.useRealTimers();
  });

  it("processes with a React Native signal lacking throwIfAborted", async () => {
    const controller = nativeController();
    const remove = vi.spyOn(controller.signal, "removeEventListener");
    await expect(
      processNative(input, options, controller.signal, vi.fn()),
    ).resolves.toBe(output);
    expect(engine.process).toHaveBeenCalledWith(input, "remux", 0, 0, 0, false);
    expect(remove).toHaveBeenCalledWith("abort", expect.any(Function));
    expect(vi.getTimerCount()).toBe(0);
  });

  it("rejects a previously cancelled job before calling the native engine", async () => {
    const controller = nativeController();
    controller.abort();
    await expect(
      processNative(input, options, controller.signal, vi.fn()),
    ).rejects.toThrow("Processing cancelled.");
    expect(engine.process).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("forwards cancellation and rejects a late completed result", async () => {
    const controller = nativeController();
    let complete!: (uri: string) => void;
    engine.process.mockImplementationOnce(
      () =>
        new Promise<string>((resolve) => {
          complete = resolve;
        }),
    );
    const result = processNative(input, options, controller.signal, vi.fn());
    const rejected = expect(result).rejects.toThrow("Processing cancelled.");
    controller.abort();
    expect(engine.cancel).toHaveBeenCalledOnce();
    complete(output);
    await rejected;
    expect(vi.getTimerCount()).toBe(0);
  });

  it("cleans up polling and abort listeners on native processing failure", async () => {
    const controller = nativeController();
    engine.process.mockRejectedValueOnce(Error("Codec unavailable"));
    await expect(
      processNative(input, options, controller.signal, vi.fn()),
    ).rejects.toThrow("Codec unavailable");
    controller.abort();
    expect(engine.cancel).not.toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0);
  });
});
