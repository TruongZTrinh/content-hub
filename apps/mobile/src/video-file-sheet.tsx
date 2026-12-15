import { useEffect, useRef } from "react";
import {
  AccessibilityInfo,
  findNodeHandle,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { Palette } from "./ui";
import { exportedVideoName } from "./media-actions";

export function VideoFileSheet({
  title,
  canSave,
  canOpen,
  onAction,
  onClose,
  p,
}: {
  title: string;
  canSave: boolean;
  canOpen: boolean;
  onAction: (action: "open" | "save") => void;
  onClose: () => void;
  p: Palette;
}) {
  const insets = useSafeAreaInsets();
  const heading = useRef<Text>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const node = findNodeHandle(heading.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const s = styles(p);
  const rows = [
    ...(canSave
      ? [
          {
            action: "save" as const,
            icon: "download-outline" as const,
            label: "Save to device",
            hint: "Choose a folder",
          },
        ]
      : []),
    {
      action: "open" as const,
      icon: canOpen ? ("open-outline" as const) : ("share-outline" as const),
      label: canOpen ? "Open with" : "Share video",
      hint: canOpen ? "Choose another app" : "Send to another app",
    },
  ];
  return (
    <View style={s.overlay} accessibilityViewIsModal>
      <Pressable
        style={s.backdrop}
        onPress={onClose}
        accessible={false}
        importantForAccessibility="no"
      />
      <View
        style={[
          s.sheet,
          { paddingBottom: Math.max(16, insets.bottom), maxHeight: "85%" },
        ]}
      >
        <View style={s.handle} accessible={false} />
        <View style={s.header}>
          <Text
            ref={heading}
            accessible
            accessibilityRole="header"
            style={s.heading}
          >
            {p.t("Video file")}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={p.t("Close file actions")}
            onPress={onClose}
            style={({ pressed }) => [s.close, pressed && s.pressed]}
          >
            <Ionicons name="close" size={22} color={p.muted} />
          </Pressable>
        </View>
        <ScrollView
          bounces={false}
          style={{ flexGrow: 0, flexShrink: 1 }}
          contentContainerStyle={s.content}
        >
          <View style={s.file}>
            <View style={s.fileIcon}>
              <Ionicons name="videocam-outline" size={22} color={p.accent} />
            </View>
            <View style={s.fill}>
              <Text style={s.filename} numberOfLines={2} ellipsizeMode="middle">
                {exportedVideoName(title)}
              </Text>
              <Text style={s.metadata}>MP4</Text>
            </View>
          </View>
          <View style={s.actions}>
            {rows.map((row) => (
              <Pressable
                key={row.action}
                accessibilityRole="button"
                accessibilityLabel={p.t(row.label)}
                accessibilityHint={p.t(row.hint)}
                onPress={() => onAction(row.action)}
                style={({ pressed }) => [s.row, pressed && s.pressed]}
              >
                <View style={s.actionIcon}>
                  <Ionicons name={row.icon} size={22} color={p.accent} />
                </View>
                <View style={s.fill}>
                  <Text style={s.label}>{p.t(row.label)}</Text>
                  <Text style={s.hint}>{p.t(row.hint)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={p.muted} />
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = (p: Palette) =>
  StyleSheet.create({
    overlay: {
      ...StyleSheet.absoluteFillObject,
      justifyContent: "flex-end",
      zIndex: 10,
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(10, 15, 25, 0.42)",
    },
    sheet: {
      position: "relative",
      backgroundColor: p.surface,
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      paddingTop: 10,
    },
    handle: {
      alignSelf: "center",
      width: 36,
      height: 4,
      borderRadius: 2,
      backgroundColor: p.border,
      marginBottom: 4,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingLeft: 24,
      paddingRight: 12,
      gap: 8,
    },
    heading: {
      flex: 1,
      color: p.text,
      fontSize: 20,
      fontWeight: "700",
      letterSpacing: -0.4,
    },
    close: {
      width: 48,
      height: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    content: { paddingHorizontal: 20, paddingBottom: 8, gap: 20 },
    file: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: p.bg,
      padding: 14,
      borderRadius: 16,
    },
    fileIcon: {
      width: 44,
      height: 44,
      borderRadius: 12,
      backgroundColor: p.tint,
      alignItems: "center",
      justifyContent: "center",
    },
    fill: { flex: 1, minWidth: 0 },
    filename: {
      color: p.text,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "600",
    },
    metadata: { color: p.muted, fontSize: 12, marginTop: 4 },
    actions: { gap: 4 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: 14,
      paddingVertical: 12,
      paddingHorizontal: 4,
      minHeight: 76,
      borderRadius: 14,
    },
    actionIcon: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: p.tint,
      alignItems: "center",
      justifyContent: "center",
    },
    label: { color: p.text, fontWeight: "600", fontSize: 16, lineHeight: 23 },
    hint: { color: p.muted, fontSize: 13, lineHeight: 19, marginTop: 2 },
    pressed: { backgroundColor: p.bg, opacity: 0.7 },
  });
