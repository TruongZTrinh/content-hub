import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  StitchText as Text,
  StitchIcon,
  primaryGradient,
  stitch,
} from "./stitch";
import type { Palette } from "./ui";
import type { ComponentProps, RefObject } from "react";
type Icon = ComponentProps<typeof Ionicons>["name"];
export function BottomNav({
  items,
  value,
  onChange,
  onQuickAction,
  quickActionRef,
  p,
  onHeightChange,
}: {
  items: { id: string; label: string; icon: Icon }[];
  value: string;
  onChange: (v: string) => void;
  onQuickAction: () => void;
  quickActionRef?: RefObject<View | null>;
  p: Palette;
  onHeightChange?: (height: number) => void;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      onLayout={(event) => onHeightChange?.(event.nativeEvent.layout.height)}
      style={{
        position: "absolute",
        bottom: insets.bottom + 12,
        left: 12,
        right: 12,
        backgroundColor: p.dark
          ? stitch.colors.dark.raised
          : stitch.colors.light.card,
        borderWidth: 0,
        borderColor: p.border,
        height: 64,
        paddingHorizontal: 8,
        borderRadius: 28,
        flexDirection: "row",
        alignItems: "center",
        elevation: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: p.dark ? 0.28 : 0.12,
        shadowRadius: 12,
        overflow: "visible",
      }}
      accessibilityRole="tablist"
    >
      {items.slice(0, 2).map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="tab"
          accessibilityLabel={p.t(item.label)}
          accessibilityState={{ selected: value === item.id }}
          onPress={() => onChange(item.id)}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 48,
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            opacity: pressed ? 0.65 : 1,
          })}
        >
          <View
            style={{
              minWidth: 44,
              height: 24,
              borderRadius: 14,
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:
                value === item.id ? p.secondaryContainer : "transparent",
            }}
          >
            <StitchIcon
              name={
                item.id === "home"
                  ? "home"
                  : item.id === "library"
                    ? "video_library"
                    : item.id === "queue"
                      ? "send"
                      : "manage_accounts"
              }
              size={22}
              color={value === item.id ? p.accent : p.muted}
            />
          </View>
          <Text
            style={{
              fontSize: 11,
              lineHeight: 14,
              color: value === item.id ? p.accent : p.muted,
              fontWeight: "500",
              textAlign: "center",
            }}
          >
            {p.t(item.label)}
          </Text>
        </Pressable>
      ))}
      <Pressable
        ref={quickActionRef}
        accessibilityRole="button"
        accessibilityLabel={p.t("Open Quick Actions")}
        onPress={onQuickAction}
        style={({ pressed }) => ({
          width: 64,
          height: 64,
          marginTop: -24,
          marginHorizontal: 0,
          borderRadius: 32,
          borderWidth: 4,
          borderColor: p.bg,
          backgroundColor: p.accent,
          ...primaryGradient(p, "to bottom right"),
          alignItems: "center",
          justifyContent: "center",
          elevation: 7,
          shadowColor: p.accent,
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.28,
          shadowRadius: 8,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        })}
      >
        <StitchIcon name="bolt" size={26} color={p.onAccent} />
      </Pressable>
      {items.slice(2).map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="tab"
          accessibilityLabel={p.t(item.label)}
          accessibilityState={{ selected: value === item.id }}
          onPress={() => onChange(item.id)}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 48,
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            opacity: pressed ? 0.65 : 1,
          })}
        >
          <View
            style={{
              minWidth: 44,
              height: 24,
              borderRadius: 14,
              overflow: "hidden",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor:
                value === item.id ? p.secondaryContainer : "transparent",
            }}
          >
            <StitchIcon
              name={
                item.id === "home"
                  ? "home"
                  : item.id === "library"
                    ? "video_library"
                    : item.id === "queue"
                      ? "send"
                      : "manage_accounts"
              }
              size={22}
              color={value === item.id ? p.accent : p.muted}
            />
          </View>
          <Text
            style={{
              fontSize: 11,
              lineHeight: 14,
              color: value === item.id ? p.accent : p.muted,
              fontWeight: "500",
              textAlign: "center",
            }}
          >
            {p.t(item.label)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
