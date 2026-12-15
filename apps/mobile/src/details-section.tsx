import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { Palette } from "./ui";

export function DetailsSection({
  title,
  children,
  p,
}: {
  title: string;
  children: ReactNode;
  p: Palette;
}) {
  const [open, setOpen] = useState(false);
  const icon =
    title === "Organization & credits"
      ? "pricetag-outline"
      : title === "Publishing & schedule"
        ? "calendar-outline"
        : title === "File actions"
          ? "folder-open-outline"
          : title === "Photos & order"
            ? "images-outline"
            : "document-text-outline";
  return (
    <View
      style={{
        backgroundColor: p.surface,
        borderRadius: 18,
        borderWidth: 0,
        borderColor: p.border,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={p.t(title)}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          minHeight: 60,
          paddingHorizontal: 14,
          paddingVertical: 12,
          opacity: pressed ? 0.65 : 1,
        })}
      >
        <View
          style={{
            width: 34,
            height: 34,
            borderRadius: 11,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: p.tint,
          }}
        >
          <Ionicons name={icon} color={p.accent} size={18} />
        </View>
        <Text
          style={{
            flex: 1,
            color: p.text,
            fontSize: 15,
            lineHeight: 20,
            fontWeight: "600",
          }}
        >
          {p.t(title)}
        </Text>
        <Ionicons
          name={open ? "chevron-up" : "chevron-down"}
          size={18}
          color={p.muted}
        />
      </Pressable>
      {open && (
        <View style={{ padding: 14, paddingTop: 0, gap: 14 }}>{children}</View>
      )}
    </View>
  );
}
