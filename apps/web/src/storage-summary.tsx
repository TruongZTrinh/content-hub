"use client";
import { useEffect, useState } from "react";
import { db } from "./storage";
export function StorageSummary({ t }: { t: (s: string) => string }) {
  const [value, setValue] = useState<{
    size: number;
    count: number;
    usage?: number;
    quota?: number;
  } | null>(null);
  useEffect(() => {
    let cancelled = false;
    Promise.all([
      db.assets.toArray(),
      navigator.storage?.estimate?.() ?? Promise.resolve({}),
    ])
      .then(([assets, estimate]) => {
        if (!cancelled)
          setValue({
            size: assets.reduce((sum, a) => sum + a.blob.size, 0),
            count: assets.length,
            ...estimate,
          });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return (
    <div className="storage-summary">
      {value ? (
        <>
          <strong>
            {new Intl.NumberFormat(undefined, {
              maximumFractionDigits: 1,
            }).format(value.size / 1048576)}{" "}
            MB
          </strong>
          <span>
            {t("Media & thumbnails")} · {value.count} {t("files")}
          </span>
          {value.quota && (
            <small>
              {t("Browser quota")}:{" "}
              {new Intl.NumberFormat(undefined, {
                maximumFractionDigits: 0,
              }).format(value.quota / 1048576)}{" "}
              MB
            </small>
          )}
        </>
      ) : (
        <p className="muted">{t("Checking local storage…")}</p>
      )}
    </div>
  );
}
