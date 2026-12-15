import React, { createContext, useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  Image,
  ScrollView,
  Modal,
  StyleSheet,
  Keyboard,
} from "react-native";
import type { ViewStyle, TextStyle, ImageStyle } from "react-native";
import { styles, palette } from "./styles.generated";
import { actions, nodes } from "./catalog.generated";
import type { ScreenId } from "./catalog.generated";
import type { ScreenProps, NodeBinding, Intent } from "./types";
type Props = {
  id: string;
  s: number;
  hidden?: boolean;
  children?: React.ReactNode;
};
type StyleEntry = {
  view: ViewStyle;
  text: TextStyle;
  grid: number;
  gradient: Record<string, string | null>;
  divide: boolean | string | null;
  lines: number | null;
  horizontal: boolean;
};
type Context = Omit<ScreenProps, "gridCols"> & {
  overlay: string | null;
  setOverlay: (id: string | null) => void;
  send: (intent: Intent) => void;
  previewBindings: Record<string, NodeBinding>;
  setPreview: (id: string, b: NodeBinding) => void;
  gridCols: number | null;
  setGridCols: (n: number | null) => void;
};
const Ctx = createContext<Context | null>(null);
const useUI = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("Use ContentHubScreen");
  return v;
};
const catalog = nodes as unknown as Record<
  string,
  {
    attrs?: Record<string, string>;
    classes?: string;
    hidden?: boolean;
    sample?: string;
  }
>;
const actionCatalog = actions as unknown as Record<
  string,
  {
    kind: string;
    label: string;
    target?: ScreenId;
    attrs?: Record<string, string>;
    classes?: string;
  }
>;
export function Provider({
  children,
  ...props
}: ScreenProps & { children: React.ReactNode }) {
  const [localOverlay, setLocalOverlay] = useState<string | null>(null);
  const [previewBindings, setBindings] = useState<Record<string, NodeBinding>>(
    {},
  );
  const [gridCols, setGridCols] = useState<number | null>(
    props.gridCols ?? null,
  );
  const [notice, setNotice] = useState("");
  useEffect(() => setGridCols(props.gridCols ?? null), [props.gridCols]);
  const overlay =
    props.overlayId === undefined ? localOverlay : props.overlayId;
  const setOverlay = (id: string | null) => {
    if (props.overlayId === undefined) setLocalOverlay(id);
    props.onOverlayChange?.(id);
  };
  const setPreview = (id: string, b: NodeBinding) =>
    setBindings((old) => ({ ...old, [id]: { ...old[id], ...b } }));
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 2500);
    return () => clearTimeout(timer);
  }, [notice]);
  function send(intent: Intent) {
    if (props.mode === "connected") {
      props.onIntent?.(intent);
      return;
    }
    const id = intent.id.split("/").slice(1).join("/");
    const a = actionCatalog[intent.id];
    const cls = a?.classes ?? "";
    const label = intent.label ?? "";
    const s = props.screen;
    if (intent.kind === "input") {
      setPreview(intent.id, { value: String(intent.value ?? "") });
      return;
    }
    if (intent.kind === "choice") {
      const name = a?.attrs?.name;
      if (a?.attrs?.type === "radio" && name) {
        Object.entries(actionCatalog)
          .filter(([k, v]) => k.startsWith(s + "/") && v.attrs?.name === name)
          .forEach(([k]) => setPreview(k, { checked: k === intent.id }));
      } else setPreview(intent.id, { checked: Boolean(intent.value) });
      return;
    }
    if (id === "theme-toggle") {
      props.onThemeChange?.(props.theme === "dark" ? "light" : "dark");
      return;
    }
    if (/Open Quick Actions/i.test(label) || id === "quick-actions-btn") {
      setOverlay("QuickActions");
      return;
    }
    if (id === "view-toggle") {
      setGridCols(gridCols === 1 ? 2 : 1);
      return;
    }
    if (id === "clear-search") {
      setPreview(s + "/search-input", { value: "" });
      return;
    }
    const local: Record<string, string> = {
      "open-new-channel": "channel-sheet",
      "open-switcher": "switcher-sheet",
      "edit-in-btn": "timestamp-sheet",
      "edit-out-btn": "timestamp-sheet",
      "open-export-sheet": "export-sheet",
      "open-fullscreen": "fullscreen-modal",
      "open-revoke-dialog": "revoke-dialog",
      "open-storage-sheet": "storage-sheet",
      "open-prefs-sheet": "prefs-sheet",
      "open-appearance-sheet": "appearance-sheet",
      "open-lang-sheet": "appearance-sheet",
    };
    const modal =
      local[id] ??
      (cls.includes("open-detail")
        ? "detail-sheet"
        : cls.includes("open-edit-channel")
          ? "channel-sheet"
          : null);
    if (modal) {
      setOverlay(s + "/" + modal);
      return;
    }
    if (
      id.startsWith("close-") ||
      id.startsWith("cancel-") ||
      id.endsWith("scrim") ||
      label === "Dismiss overlay" ||
      cls.includes("sheet-scrim") ||
      cls.includes("close-sheets")
    ) {
      setOverlay(null);
      if (
        !/^(close|cancel|dismiss|keep editing|exit)/i.test(label) &&
        /apply|save/i.test(label)
      )
        setNotice("Reference only — changes are not saved");
      return;
    }
    const attrs = a?.attrs ?? {};
    if (attrs["data-state"]) {
      Object.keys(catalog)
        .filter((k) => k.startsWith(s + "/panel-"))
        .forEach((k) =>
          setPreview(k, { hidden: k !== s + "/panel-" + attrs["data-state"] }),
        );
      return;
    }
    if (
      id === "tab-image" ||
      id === "tab-audio" ||
      id === "tab-queue" ||
      id === "tab-history"
    ) {
      const tab = id.slice(4);
      const pair =
        tab === "image" || tab === "audio"
          ? ["image", "audio"]
          : ["queue", "history"];
      pair.forEach((k) => {
        setPreview(s + "/panel-" + k, { hidden: k !== tab });
        setPreview(s + "/tab-" + k, { selected: k === tab });
      });
      return;
    }
    if (attrs["data-filter"]) {
      const f = attrs["data-filter"];
      for (const [k, n] of Object.entries(catalog)) {
        if (k.startsWith(s + "/") && n.attrs?.["data-status"])
          setPreview(k, {
            hidden: f !== "all" && n.attrs["data-status"] !== f,
          });
      }
      return;
    }
    if (attrs["data-mode"]) {
      Object.entries(actionCatalog)
        .filter(([k, n]) => k.startsWith(s + "/") && n.attrs?.["data-mode"])
        .forEach(([k]) => setPreview(k, { selected: k === intent.id }));
      return;
    }
    if (id === "zoom-btn") {
      const key = s + "/zoom-label";
      const old = previewBindings[key]?.text ?? "2x";
      setPreview(key, {
        text: old === "1x" ? "2x" : old === "2x" ? "4x" : "1x",
      });
      return;
    }
    if (intent.target) {
      setOverlay(null);
      props.onNavigate?.(intent.target);
      return;
    }
    if (s === "MediaTools") {
      const routes: [RegExp, ScreenId][] = [
        [/Merge Videos/, "VideoMerge"],
        [/Compress Video|Format Convert/, "CompressConvert"],
        [/Extract Audio|Image Optimizer/, "ImageAudioTools"],
        [/Batch Processing Queue/, "ProcessingQueue"],
      ];
      const route = routes.find(([pattern]) => pattern.test(label));
      if (route) {
        props.onNavigate?.(route[1]);
        return;
      }
    }
    setNotice("Design preview — connect this action in Content Hub");
  }
  return (
    <Ctx.Provider
      value={{
        ...props,
        overlay,
        setOverlay,
        send,
        previewBindings,
        setPreview,
        gridCols,
        setGridCols,
      }}
    >
      {children}
      {notice ? (
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            bottom: (props.insets?.bottom ?? 0) + 84,
            left: 16,
            right: 16,
            backgroundColor: "#263b35",
            borderRadius: 16,
            padding: 12,
            zIndex: 100,
          }}
        >
          <Text style={{ color: "#fff", textAlign: "center" }}>{notice}</Text>
        </View>
      ) : null}
    </Ctx.Provider>
  );
}
function useNode(p: Props) {
  const ui = useUI();
  const binding = {
    ...ui.bindings?.[p.id],
    ...(ui.mode === "reference" ? ui.previewBindings[p.id] : {}),
  };
  const entry = (
    styles as unknown as Record<number, Record<string, StyleEntry>>
  )[p.s][ui.theme];
  const text = { ...entry.text };
  const family = text.fontFamily;
  delete text.fontFamily;
  if (family) {
    const native = ui.adapters?.fontFamily?.(
      family,
      String(text.fontWeight ?? "400"),
    );
    if (native) text.fontFamily = native;
    else if (family === "JetBrains Mono") text.fontFamily = "monospace";
  }
  return {
    ui,
    binding,
    entry,
    text,
    hidden: binding.hidden ?? p.hidden ?? false,
  };
}
function layout(children: React.ReactNode, cols: number, gap: number) {
  if (!cols) return children;
  const a = React.Children.toArray(children);
  const rows = [];
  for (let i = 0; i < a.length; i += cols) {
    rows.push(
      <View
        key={i}
        style={{ flexDirection: "row", gap, alignItems: "stretch" }}
      >
        {a.slice(i, i + cols).map((c, j) => (
          <View key={j} style={{ flex: 1, minWidth: 0 }}>
            {c}
          </View>
        ))}
        {Array.from(
          { length: Math.max(0, cols - a.slice(i, i + cols).length) },
          (_, j) => (
            <View key={"empty" + j} style={{ flex: 1 }} />
          ),
        )}
      </View>,
    );
  }
  return rows;
}
function Gradient({ entry }: { entry: StyleEntry }) {
  const ui = useUI();
  const g = entry.gradient;
  const c = [g.from, g.via, g.to].filter((x): x is string => !!x);
  return c.length > 1 && ui.adapters?.gradient ? (
    <View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFillObject,
        { borderRadius: entry.view.borderRadius, overflow: "hidden" },
      ]}
    >
      {ui.adapters.gradient(c, g.direction ?? "r")}
    </View>
  ) : null;
}
export function V(p: Props) {
  const { ui, binding, entry, hidden } = useNode(p);
  if (hidden) return null;
  if (binding.render) return <>{binding.render()}</>;
  const cols =
    p.id.endsWith("/library-grid") && ui.gridCols ? ui.gridCols : entry.grid;
  const child = layout(p.children, cols, Number(entry.view.gap ?? 0));
  const content = (
    <View testID={p.id} style={[entry.view, binding.viewStyle]}>
      <Gradient entry={entry} />
      {child}
    </View>
  );
  return entry.horizontal ? (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {content}
    </ScrollView>
  ) : (
    content
  );
}
export function T(p: Props & { value: string }) {
  const { ui, binding, entry, text, hidden } = useNode(p);
  if (hidden) return null;
  if (binding.render) return <>{binding.render()}</>;
  const fallback =
    ui.mode === "reference" || ui.staticTextIds?.has(p.id) ? p.value : "";
  const value =
    binding.text ?? (ui.translate ? ui.translate(fallback) : fallback);
  return (
    <Text
      testID={p.id}
      numberOfLines={entry.lines ?? undefined}
      style={[
        entry.view as TextStyle,
        text,
        binding.viewStyle as TextStyle,
        binding.textStyle,
      ]}
    >
      {value}
    </Text>
  );
}
const symbols: Record<string, string> = {
  arrow_back: "‹",
  arrow_forward: "→",
  chevron_right: "›",
  close: "×",
  check: "✓",
  check_circle: "✓",
  task_alt: "✓",
  home: "⌂",
  bolt: "ϟ",
  play_arrow: "▶",
  skip_next: "⏭",
  skip_previous: "⏮",
  dark_mode: "☾",
  light_mode: "☀",
  content_cut: "✂",
  search: "⌕",
  add: "+",
  add_circle: "⊕",
  more_vert: "⋮",
  settings: "⚙",
  download: "↓",
  upload_file: "↑",
  send: "➤",
  swap_horiz: "⇄",
  refresh: "↻",
  autorenew: "↻",
  undo: "↶",
  redo: "↷",
  warning: "⚠",
  error: "!",
  info: "ⓘ",
  circle: "○",
  fullscreen: "⛶",
  fullscreen_exit: "⛶",
  star: "★",
  content_copy: "▣",
  folder_open: "▱",
  video_library: "▤",
  inventory_2: "▣",
  manage_accounts: "♙",
  hub: "✣",
  tune: "≡",
  link: "∞",
  delete_outline: "×",
  image: "▧",
  history: "◷",
  shield: "◇",
  audiotrack: "♫",
  audio_file: "♫",
  drag_indicator: "⋮",
  view_list: "☰",
  grid_view: "▦",
  event_available: "▦",
};
export function Glyph(p: Props & { name: string }) {
  const { ui, binding, entry, text, hidden } = useNode(p);
  if (hidden) return null;
  const name = p.id.endsWith("/theme-icon")
    ? ui.theme === "dark"
      ? "light_mode"
      : "dark_mode"
    : p.id.endsWith("/view-icon")
      ? ui.gridCols === 1
        ? "grid_view"
        : "view_list"
      : p.name;
  return (
    <View accessible={false} style={[entry.view, binding.viewStyle]}>
      {ui.adapters?.icon ? (
        ui.adapters.icon(
          name,
          Number(text.fontSize ?? 20),
          String(text.color ?? "#666"),
        )
      ) : (
        <Text
          style={{
            color: text.color,
            fontSize: text.fontSize ?? 20,
            lineHeight: Number(text.fontSize ?? 20) + 2,
          }}
        >
          {symbols[name] ?? "◇"}
        </Text>
      )}
    </View>
  );
}
export function Picture(p: Props & { alt: string; fit: "cover" | "contain" }) {
  const { ui, binding, entry, hidden } = useNode(p);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [binding.image]);
  if (hidden) return null;
  if (binding.render) return <>{binding.render()}</>;
  return binding.image && !failed ? (
    <Image
      testID={p.id}
      source={binding.image}
      resizeMode={p.fit}
      accessibilityLabel={p.alt}
      style={[entry.view as ImageStyle, binding.viewStyle as ImageStyle]}
      onError={() => setFailed(true)}
    />
  ) : (
    <View
      style={[
        {
          backgroundColor: palette[`${ui.theme}-surface-container-high`],
          alignItems: "center",
          justifyContent: "center",
        },
        entry.view,
        binding.viewStyle,
      ]}
    >
      <Text
        style={{
          color: palette[`${ui.theme}-on-surface-variant`],
          fontSize: 18,
        }}
      >
        ▧
      </Text>
    </View>
  );
}
export function Action(
  p: Props & { label: string; target?: ScreenId; selected?: boolean },
) {
  const { ui, binding, entry, hidden } = useNode(p);
  if (hidden) return null;
  if (binding.render) return <>{binding.render()}</>;
  const enabled =
    !binding.disabled &&
    (ui.mode === "reference" ||
      (!!ui.enabledActions?.has(p.id) && !!ui.onIntent));
  const selected = binding.selected ?? p.selected;
  return (
    <Pressable
      ref={binding.ref}
      testID={p.id}
      accessibilityRole="button"
      accessibilityLabel={
        binding.label
          ? (ui.translate?.(binding.label) ?? binding.label)
          : ui.mode === "reference"
            ? (ui.translate?.(p.label) ?? p.label)
            : undefined
      }
      accessibilityState={{ disabled: !enabled, selected }}
      disabled={!enabled}
      hitSlop={6}
      onPress={() =>
        ui.send({
          screen: ui.screen,
          id: p.id,
          kind: "press",
          label:
            ui.translate?.(binding.label ?? p.label) ??
            binding.label ??
            p.label,
          target: p.target,
        })
      }
      style={({ pressed }) => [
        entry.view,
        binding.viewStyle,
        pressed && { opacity: 0.8 },
        binding.selected !== undefined && {
          borderWidth: 1,
          borderColor: selected
            ? palette[`${ui.theme}-primary`]
            : "transparent",
        },
      ]}
    >
      <Gradient entry={entry} />
      {layout(p.children, entry.grid, Number(entry.view.gap ?? 0))}
    </Pressable>
  );
}
export function Field(
  p: Props & {
    placeholder: string;
    initial: string;
    multiline: boolean;
    keyboard: "url" | "default";
  },
) {
  const { ui, binding, entry, text, hidden } = useNode(p);
  if (hidden) return null;
  if (binding.render) return <>{binding.render()}</>;
  return (
    <TextInput
      testID={p.id}
      accessibilityLabel={
        ui.translate?.(binding.label ?? p.placeholder) ??
        binding.label ??
        p.placeholder
      }
      style={[
        entry.view,
        text,
        binding.viewStyle,
        binding.textStyle,
        p.multiline && { minHeight: 100, textAlignVertical: "top" },
      ]}
      placeholder={
        ui.translate?.(binding.placeholder ?? p.placeholder) ??
        binding.placeholder ??
        p.placeholder
      }
      placeholderTextColor={palette[`${ui.theme}-on-surface-variant`]}
      value={binding.value ?? (ui.mode === "reference" ? p.initial : "")}
      multiline={p.multiline}
      keyboardType={p.keyboard}
      editable={
        !binding.disabled &&
        (ui.mode === "reference" ||
          (!!ui.enabledActions?.has(p.id) && !!ui.onIntent))
      }
      onChangeText={(value) =>
        ui.send({ screen: ui.screen, id: p.id, kind: "input", value })
      }
    />
  );
}
export function Choice(
  p: Props & { radio: boolean; initial: boolean; group: string },
) {
  const { ui, binding, entry, hidden } = useNode(p);
  if (hidden) return null;
  const checked = binding.checked ?? (ui.mode === "reference" && p.initial);
  const enabled =
    !binding.disabled &&
    (ui.mode === "reference" ||
      (!!ui.enabledActions?.has(p.id) && !!ui.onIntent));
  return (
    <Pressable
      testID={p.id}
      accessibilityRole={p.radio ? "radio" : "checkbox"}
      accessibilityState={{ checked, disabled: !enabled }}
      accessibilityLabel={
        ui.translate?.(binding.label ?? actionCatalog[p.id]?.label ?? "") ??
        binding.label ??
        actionCatalog[p.id]?.label
      }
      disabled={!enabled}
      hitSlop={12}
      onPress={() =>
        ui.send({
          screen: ui.screen,
          id: p.id,
          kind: "choice",
          value: !checked,
        })
      }
      style={[
        {
          width: 22,
          height: 22,
          borderWidth: 1,
          borderColor: palette[`${ui.theme}-outline`],
          borderRadius: p.radio ? 11 : 5,
          alignItems: "center",
          justifyContent: "center",
        },
        entry.view,
        binding.viewStyle,
        checked && { backgroundColor: palette[`${ui.theme}-primary`] },
      ]}
    >
      {checked ? (
        <Text style={{ color: palette[`${ui.theme}-on-primary`] }}>✓</Text>
      ) : null}
    </Pressable>
  );
}
export function Overlay({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const ui = useUI();
  return (
    <Modal
      visible={ui.overlay === id}
      transparent
      animationType="none"
      onRequestClose={() => ui.setOverlay(null)}
      statusBarTranslucent={false}
    >
      <View style={{ flex: 1, paddingBottom: ui.insets?.bottom ?? 0 }}>
        {children}
      </View>
    </Modal>
  );
}
export function Frame({
  header,
  footer,
  dock,
  children,
}: {
  header: React.ReactNode;
  footer: React.ReactNode;
  dock: boolean;
  children: React.ReactNode;
}) {
  const ui = useUI();
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const a = Keyboard.addListener("keyboardDidShow", () => setKeyboard(true));
    const b = Keyboard.addListener("keyboardDidHide", () => setKeyboard(false));
    return () => {
      a.remove();
      b.remove();
    };
  }, []);
  const insets = ui.insets ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const connectedList =
    ui.mode === "connected"
      ? ui.bindings?.[`${ui.screen}/main`]?.render
      : undefined;
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: palette[`${ui.theme}-surface`],
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left ?? 0,
        paddingRight: insets.right ?? 0,
      }}
    >
      {header}
      {connectedList ? (
        connectedList()
      ) : (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: dock ? 24 : 0 }}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      )}
      {!(dock && keyboard) && (
        <>
          {ui.footerAddon}
          {footer}
        </>
      )}
    </View>
  );
}
