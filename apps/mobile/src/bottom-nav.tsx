import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { Palette } from "./ui";
import type { ComponentProps } from "react";
type Icon = ComponentProps<typeof Ionicons>["name"];
export function BottomNav({
  items,
  value,
  onChange,
  p,
}: {
  items: { id: string; label: string; icon: Icon }[];
  value: string;
  onChange: (v: string) => void;
  p: Palette;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: p.surface,
        borderTopWidth: 1,
        borderColor: p.border,
        paddingTop: 8,
        paddingBottom: Math.max(insets.bottom, 10),
        paddingHorizontal: 6,
        flexDirection: "row",
      }}
      accessibilityRole="tablist"
    >
      {items.map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="tab"
          accessibilityLabel={p.t(item.label)}
          accessibilityState={{ selected: value === item.id }}
          onPress={() => onChange(item.id)}
          style={({ pressed }) => ({
            flex: 1,
            minHeight: 56,
            padding: 5,
            gap: 4,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            opacity: pressed ? 0.65 : 1,
          })}
        >
          <View
            style={{
              width: 44,
              height: 28,
              borderRadius: 14,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: value === item.id ? p.tint : "transparent",
            }}
          >
            <Ionicons
              name={item.icon}
              size={21}
              color={value === item.id ? p.accent : p.muted}
            />
          </View>
          <Text
            style={{
              fontSize: 11,
              color: value === item.id ? p.accent : p.muted,
              fontWeight: value === item.id ? "700" : "500",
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
