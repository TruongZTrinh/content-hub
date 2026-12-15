import type React from "react";
import type {
  ImageSourcePropType,
  StyleProp,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import type { ScreenId } from "./catalog.generated";
export type Theme = "light" | "dark";
export type Intent = {
  screen: ScreenId;
  id: string;
  kind: "press" | "input" | "choice";
  label?: string;
  target?: ScreenId;
  value?: string | boolean;
};
export type NodeBinding = {
  text?: string;
  image?: ImageSourcePropType;
  value?: string;
  checked?: boolean;
  selected?: boolean;
  hidden?: boolean;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
  viewStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  ref?: React.RefObject<View | null>;
  /** Replace whole sample rows, lists, players or timeline with real data-driven native content. */
  render?: () => React.ReactNode;
};
export type Adapters = {
  icon?: (name: string, size: number, color: string) => React.ReactNode;
  gradient?: (colors: readonly string[], direction: string) => React.ReactNode;
  fontFamily?: (family: string, weight: string) => string | undefined;
};
export type ScreenProps = {
  screen: ScreenId;
  theme: Theme;
  /** Reference mode is a design preview only, never real content or real operation results. */
  mode: "reference" | "connected";
  /** Translate user-facing prepared UI labels through the host app locale. */
  translate?: (text: string) => string;
  bindings?: Readonly<Record<string, NodeBinding>>;
  /** In connected mode only audited static UI labels may fall back to source text. */
  staticTextIds?: ReadonlySet<string>;
  /** Host owns actions and business state; undefined actions are disabled in connected mode. */
  enabledActions?: ReadonlySet<string>;
  onIntent?: (intent: Intent) => void;
  overlayId?: string | null;
  onOverlayChange?: (id: string | null) => void;
  onNavigate?: (target: ScreenId) => void;
  onThemeChange?: (theme: Theme) => void;
  insets?: { top: number; bottom: number; left?: number; right?: number };
  adapters?: Adapters;
  /** Optional host-controlled native ad slot placed immediately above the prepared dock. */
  footerAddon?: React.ReactNode;
  /** Host-selected column count for the prepared library grid. */
  gridCols?: number;
};
