import {
  Text,
  Pressable,
  View,
  StyleSheet,
  type TextProps,
  type ViewStyle,
} from "react-native";
import { isLoaded } from "expo-font";
import {
  createContext,
  useContext,
  type ReactNode,
  type RefObject,
} from "react";
import type { Palette } from "./ui";

// Resolved from the inline Tailwind configuration in stitch-export/*.html.
export const stitch = {
  spacing: { page: 16, section: 20, small: 8, medium: 10, card: 14 },
  radius: { small: 8, normal: 12, card: 16, sheet: 20, dock: 28 },
  type: {
    title: {
      fontSize: 15,
      lineHeight: 20,
      letterSpacing: 0,
      fontWeight: "600",
    },
    cardTitle: {
      fontSize: 13,
      lineHeight: 18,
      letterSpacing: 0,
      fontWeight: "600",
    },
    body: { fontSize: 13, lineHeight: 18, letterSpacing: 0.1 },
    small: { fontSize: 12, lineHeight: 16, letterSpacing: 0.1 },
    label: {
      fontSize: 12,
      lineHeight: 16,
      letterSpacing: 0.2,
      fontWeight: "600",
    },
    mono: {
      fontSize: 11,
      lineHeight: 14,
      letterSpacing: 0.1,
      fontFamily: "monospace",
      fontWeight: "500",
    },
  },
  colors: {
    light: { card: "#ffffff", tonal: "#f0f5f2", raised: "#e4e9e7" },
    dark: { card: "#171d1c", tonal: "#1b2120", raised: "#262b2a" },
  },
} as const;

export const StitchFontScaling = createContext(true);

export function StitchText({ style, ...props }: TextProps) {
  const allowFontScaling = useContext(StitchFontScaling);
  const resolved = StyleSheet.flatten(style) ?? {};
  const mono = resolved.fontFamily === "monospace";
  const weight = Number(resolved.fontWeight ?? (mono ? 500 : 400));
  const family = `${mono ? "JetBrainsMono" : "BeVietnamPro"}-${Math.min(mono ? 600 : 700, Math.max(400, weight))}`;
  return (
    <Text
      allowFontScaling={allowFontScaling}
      {...props}
      style={[
        stitch.type.body,
        {
          includeFontPadding: false,
          lineHeight:
            (
              { 11: 14, 12: 16, 13: 18, 15: 20, 17: 22 } as Record<
                number,
                number
              >
            )[resolved.fontSize ?? 13] ?? 18,
        },
        style,
        isLoaded(family) && { fontFamily: family, fontWeight: "normal" },
      ]}
    />
  );
}

export function StitchIcon({
  name,
  size = 20,
  color,
}: {
  name: string;
  size?: number;
  color: string;
}) {
  return (
    <Text
      allowFontScaling={false}
      accessible={false}
      style={{
        fontFamily: "StitchSymbols",
        fontSize: size,
        lineHeight: size,
        color,
        includeFontPadding: false,
      }}
    >
      {name}
    </Text>
  );
}

export function primaryGradient(p: Palette, direction = "to right"): ViewStyle {
  return {
    experimental_backgroundImage: `linear-gradient(${direction}, ${p.accent}, ${p.secondary})`,
  };
}

export function StitchButton({
  p,
  children,
  primary = false,
  icon,
  onPress,
  disabled = false,
  height = 36,
  secondary = false,
}: {
  p: Palette;
  children: ReactNode;
  primary?: boolean;
  icon?: string;
  onPress: () => void;
  disabled?: boolean;
  height?: number;
  secondary?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      hitSlop={Math.max(0, (48 - height) / 2)}
      style={({ pressed }) => [
        {
          minHeight: height,
          paddingHorizontal: primary ? 16 : 14,
          paddingVertical: 10,
          borderRadius: 999,
          backgroundColor: primary
            ? p.accent
            : secondary
              ? p.secondaryContainer
              : p.surfaceLow,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
        },
        primary && primaryGradient(p),
      ]}
    >
      {icon && (
        <StitchIcon
          name={icon}
          size={16}
          color={
            primary ? p.onAccent : secondary ? p.onSecondaryContainer : p.text
          }
        />
      )}
      <StitchText
        style={[
          stitch.type.label,
          {
            color: primary
              ? p.onAccent
              : secondary
                ? p.onSecondaryContainer
                : p.text,
            flexShrink: 1,
            textAlign: "center",
          },
        ]}
      >
        {typeof children === "string" ? p.t(children) : children}
      </StitchText>
    </Pressable>
  );
}

export function StitchTopBar({
  p,
  onSettings,
  title = "Content Hub",
  subtitle = "TPT WORKSPACE",
  onViewChange,
  grid = false,
  onTitlePress,
  titleRef,
  action,
}: {
  p: Palette;
  onSettings: () => void;
  title?: string;
  subtitle?: string;
  onViewChange?: () => void;
  grid?: boolean;
  onTitlePress?: () => void;
  titleRef?: RefObject<View | null>;
  action?: {
    label: string;
    icon: string;
    onPress: () => void;
    ref?: RefObject<View | null>;
  };
}) {
  const surface = p.dark ? stitch.colors.dark.card : stitch.colors.light.card;
  return (
    <View
      style={{
        height: 56,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: p.bg,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          flex: 1,
          minWidth: 0,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={p.t("Settings")}
          onPress={onSettings}
          hitSlop={6}
          style={[
            {
              width: 36,
              height: 36,
              borderRadius: 18,
              alignItems: "center",
              justifyContent: "center",
            },
            primaryGradient(p, "to bottom right"),
          ]}
        >
          <StitchIcon name="hub" size={18} color={p.onAccent} />
        </Pressable>
        <Pressable
          ref={titleRef}
          disabled={!onTitlePress}
          accessibilityRole={onTitlePress ? "button" : undefined}
          accessibilityLabel={onTitlePress ? p.t("Filters") : undefined}
          onPress={onTitlePress}
          hitSlop={6}
          style={{ flex: 1, minWidth: 0 }}
        >
          <StitchText
            numberOfLines={1}
            style={[stitch.type.title, { color: p.text }]}
          >
            {p.t(title)}
          </StitchText>
          <StitchText
            numberOfLines={1}
            style={[stitch.type.mono, { color: p.muted }]}
          >
            {subtitle}
          </StitchText>
        </Pressable>
      </View>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Pressable
          ref={action?.ref}
          accessibilityRole="button"
          accessibilityLabel={p.t(
            action
              ? action.label
              : onViewChange
                ? grid
                  ? "Show list"
                  : "Show grid"
                : "Switch language",
          )}
          hitSlop={6}
          onPress={
            action?.onPress ??
            onViewChange ??
            (() => p.setLanguage(p.language === "en" ? "vi" : "en"))
          }
          style={{
            height: onViewChange ? 40 : 36,
            minWidth: onViewChange ? 40 : undefined,
            paddingHorizontal: onViewChange ? 0 : 12,
            borderRadius: 999,
            backgroundColor: action ? p.secondaryContainer : surface,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {action ? (
            <View
              style={{ flexDirection: "row", alignItems: "center", gap: 4 }}
            >
              <StitchIcon name={action.icon} size={16} color={p.accent} />
              <StitchText style={[stitch.type.label, { color: p.accent }]}>
                {p.t(action.label)}
              </StitchText>
            </View>
          ) : onViewChange ? (
            <StitchIcon
              name={grid ? "view_list" : "grid_view"}
              size={20}
              color={p.text}
            />
          ) : (
            <StitchText style={[stitch.type.mono, { color: p.text }]}>
              EN/VI
            </StitchText>
          )}
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={p.t("Toggle color theme")}
          hitSlop={4}
          onPress={() => p.setTheme(p.dark ? "light" : "dark")}
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: surface,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <StitchIcon
            name={p.dark ? "light_mode" : "dark_mode"}
            color={p.muted}
          />
        </Pressable>
      </View>
    </View>
  );
}
