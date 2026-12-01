"use client";
import { useEffect, useRef, useState } from "react";
import { ScanSearch } from "lucide-react";
import type { MediaInspection } from "@content/core/media-engine";
import { db } from "./storage";
import { Inspection } from "./media-studio";
export function MediaInspector({
  assetId,
  t,
}: {
  assetId: string;
  t: (s: string) => string;
}) {
  const [value, setValue] = useState<MediaInspection | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const controller = useRef<AbortController | null>(null);
  useEffect(() => () => controller.current?.abort(), []);
  return (
    <section className="stack">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          setError("");
          const c = new AbortController();
          controller.current = c;
          try {
            const asset = await db.assets.get(assetId);
            if (!asset) throw Error(t("Relink missing media first."));
            const { browserMediaProcessor } = await import("./media-processor");
            setValue(
              await browserMediaProcessor.inspect(
                new Uint8Array(await asset.blob.arrayBuffer()),
                c.signal,
              ),
            );
          } catch (e) {
            if (!c.signal.aborted)
              setError(e instanceof Error ? e.message : String(e));
          } finally {
            setBusy(false);
          }
        }}
      >
        <ScanSearch size={17} aria-hidden="true" />
        {t(busy ? "Inspecting video…" : "Inspect media")}
      </button>
      {busy && (
        <button type="button" onClick={() => controller.current?.abort()}>
          {t("Cancel inspection")}
        </button>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {value && <Inspection value={value} t={t} />}
    </section>
  );
}
