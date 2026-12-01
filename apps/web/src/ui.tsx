"use client";
import { translate } from "@content/core/localization";
import * as D from "@radix-ui/react-dialog";
import { X, Search, ShieldCheck, FolderHeart, Copy } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
export function Modal({
  title,
  description,
  children,
  onClose,
  wide = false,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  wide?: boolean;
}) {
  const t = (s: string) =>
    translate(
      typeof document === "undefined" ? "en" : document.documentElement.lang,
      s,
    );
  const dirty = useRef(false);
  const [discard, setDiscard] = useState(false);
  useEffect(() => {
    const guard = (e: BeforeUnloadEvent) => {
      if (dirty.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    addEventListener("beforeunload", guard);
    return () => removeEventListener("beforeunload", guard);
  }, []);
  const close = () => {
    if (dirty.current) setDiscard(true);
    else onClose();
  };
  return (
    <D.Root open onOpenChange={(v) => !v && close()}>
      <D.Portal>
        <D.Overlay className="overlay" />
        <D.Content
          onChangeCapture={() => {
            dirty.current = true;
          }}
          className={"dialog" + (wide ? " wide" : "")}
        >
          <D.Title className="dialog-title">{title}</D.Title>
          <D.Description className="dialog-description">
            {description ?? t("Review your changes before saving.")}
          </D.Description>
          <D.Close asChild>
            <button className="icon ghost close" aria-label={t("Close")}>
              <X size={19} aria-hidden="true" />
            </button>
          </D.Close>
          {discard ? (
            <section className="stack" role="alert">
              <h2>{t("Discard unsaved changes?")}</h2>
              <p>{t("Your edits have not been saved.")}</p>
              <div className="row wrap">
                <button autoFocus onClick={() => setDiscard(false)}>
                  {t("Keep editing")}
                </button>
                <button className="danger" onClick={onClose}>
                  {t("Discard changes")}
                </button>
              </div>
            </section>
          ) : (
            children
          )}
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
export function Empty({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty">
      <FolderHeart size={34} aria-hidden="true" />
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
  );
}
export function SearchBox({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder: string;
}) {
  useEffect(() => {
    const focus = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.querySelector<HTMLInputElement>("[data-search]")?.focus();
      }
    };
    addEventListener("keydown", focus);
    return () => removeEventListener("keydown", focus);
  }, []);
  return (
    <div className="search">
      <Search size={18} aria-hidden="true" />
      <input
        name="search"
        type="search"
        autoComplete="off"
        data-search
        aria-keyshortcuts="Control+k Meta+k"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
export function CopyButton({
  value,
  label,
  onCopy,
}: {
  value: string;
  label: string;
  onCopy: (v: string) => void;
}) {
  return (
    <button
      className="icon ghost"
      title={label}
      aria-label={label}
      onClick={() => onCopy(value)}
    >
      <Copy size={15} aria-hidden="true" />
    </button>
  );
}
export function download(name: string, value: string | Blob) {
  const url = URL.createObjectURL(
    typeof value === "string"
      ? new Blob([value], { type: "application/json" })
      : value,
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function usePreferences() {
  const [theme, setTheme] = useState("system"),
    [language, setLanguage] = useState("en");
  useEffect(() => {
    setTheme(localStorage.getItem("theme") ?? "system");
    setLanguage(localStorage.getItem("language") ?? "en");
  }, []);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme =
        theme === "system" ? (media.matches ? "dark" : "light") : theme;
    };
    apply();
    media.addEventListener("change", apply);
    localStorage.setItem("theme", theme);
    return () => media.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.lang = language;
  }, [language]);
  return { theme, setTheme, language, setLanguage };
}
export function useToast() {
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 4000);
    return () => clearTimeout(t);
  }, [toast]);
  return {
    notify: setToast,
    toastView: (
      <div role="status" aria-live="polite" aria-atomic="true">
        {toast && <div className="toast">{toast}</div>}
      </div>
    ),
  };
}
export function useOffline() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    addEventListener("online", update);
    addEventListener("offline", update);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production")
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    return () => {
      removeEventListener("online", update);
      removeEventListener("offline", update);
    };
  }, []);
  return offline;
}
