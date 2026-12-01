"use client";
import { useEffect, useState } from "react";
import { contentAssets, type ContentItem } from "@content/core";
import { assetUrl } from "./storage";

export function Carousel({
  content,
  change,
  t,
}: {
  content: ContentItem;
  change: (c: ContentItem) => void;
  t: (s: string) => string;
}) {
  const assets = contentAssets(content),
    [urls, setUrls] = useState<Record<string, string>>({});
  useEffect(() => {
    let cancelled = false;
    const made: string[] = [];
    Promise.all(
      assets.map(async (a) => {
        const url = await assetUrl(a.id);
        if (url) made.push(url);
        return [a.id, url];
      }),
    ).then((rows) => {
      if (!cancelled) setUrls(Object.fromEntries(rows));
      else made.forEach(URL.revokeObjectURL);
    });
    return () => {
      cancelled = true;
      made.forEach(URL.revokeObjectURL);
    };
  }, [content.assets, content.mediaAssetId]);
  if (assets.length < 2) return null;
  function update(next: typeof assets) {
    change({
      ...content,
      assets: next,
      mediaAssetId: next[0].id,
      sourceFileName: next[0].filename,
      thumbnailId: next[0].id,
      hash: next
        .map((a) => a.hash)
        .sort()
        .join(":"),
    });
  }
  function move(index: number, offset: number) {
    const next = [...assets];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    update(next);
  }
  return (
    <section className="carousel-editor" aria-label={t("Carousel order")}>
      <h3>{t("Carousel order")}</h3>
      <p>{t("Photos share in this order. Originals are preserved.")}</p>
      <ol>
        {assets.map((a, index) => (
          <li key={a.id}>
            {urls[a.id] ? (
              <a
                href={urls[a.id]}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t("Full size preview")}: ${a.filename}`}
              >
                <img
                  src={urls[a.id]}
                  width={240}
                  height={260}
                  alt={a.filename}
                />
              </a>
            ) : (
              <p>{t("Media unavailable")}</p>
            )}
            <span>
              {index + 1}. {a.filename}
            </span>
            <div className="row wrap">
              <button
                type="button"
                disabled={index === 0}
                onClick={() => move(index, -1)}
                aria-label={`${t("Move earlier")}: ${a.filename}`}
              >
                {t("Move earlier")}
              </button>
              <button
                type="button"
                disabled={index === assets.length - 1}
                onClick={() => move(index, 1)}
                aria-label={`${t("Move later")}: ${a.filename}`}
              >
                {t("Move later")}
              </button>
              <button
                type="button"
                onClick={() => update(assets.filter((v) => v.id !== a.id))}
                aria-label={`${t("Remove photo")}: ${a.filename}`}
              >
                {t("Remove photo")}
              </button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
