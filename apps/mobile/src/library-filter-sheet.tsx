import { useRef } from "react";
import {
  AccessibilityInfo,
  findNodeHandle,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Btn, Chips, type Palette } from "./ui";

export function LibraryFilterSheet({
  channels,
  channel,
  onChange,
  onClear,
  onClose,
  p,
  status = "all",
  onStatusChange,
  onSelectItems,
  category = "all",
  onCategoryChange,
}: {
  channels: { id: string; name: string }[];
  channel: string;
  onChange: (id: string) => void;
  onClear: () => void;
  onClose: () => void;
  p: Palette;
  status?: string;
  onStatusChange?: (status: string) => void;
  onSelectItems?: () => void;
  category?: string;
  onCategoryChange?: (category: string) => void;
}) {
  const insets = useSafeAreaInsets();
  const heading = useRef<Text>(null);
  const s = styles(p);
  return (
    <Modal
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
      onShow={() => {
        const node = findNodeHandle(heading.current);
        if (node) AccessibilityInfo.setAccessibilityFocus(node);
      }}
    >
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
            { paddingBottom: Math.max(insets.bottom, 16), maxHeight: "75%" },
          ]}
        >
          <View style={s.handle} accessible={false} />
          <View style={s.header}>
            <Text
              ref={heading}
              accessible
              accessibilityRole="header"
              style={s.title}
            >
              {p.t("Filters")}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={p.t("Close filters")}
              onPress={onClose}
              style={({ pressed }) => [s.close, pressed && s.pressed]}
            >
              <Ionicons name="close" size={22} color={p.muted} />
            </Pressable>
          </View>
          <ScrollView
            style={s.scroll}
            contentContainerStyle={s.options}
            bounces={false}
          >
            {onCategoryChange && (
              <Chips
                p={p}
                value={category}
                onChange={onCategoryChange}
                items={[
                  { id: "all", label: "All media" },
                  { id: "videos", label: "Videos" },
                  { id: "photos", label: "Photos" },
                  { id: "carousels", label: "Carousels" },
                  { id: "prepared", label: "Prepared" },
                ]}
              />
            )}
            {onStatusChange && (
              <>
                <Text style={s.section}>{p.t("Status")}</Text>
                <Chips
                  p={p}
                  value={status}
                  onChange={onStatusChange}
                  items={[
                    { id: "all", label: "All" },
                    { id: "ready", label: "Ready" },
                    { id: "draft", label: "Draft" },
                    { id: "missing-caption", label: "Missing caption" },
                    { id: "unclassified", label: "Unclassified" },
                    { id: "published", label: "Published" },
                    { id: "archived", label: "Archived" },
                  ]}
                />
              </>
            )}
            {onSelectItems && (
              <Btn p={p} onPress={onSelectItems}>
                Select items
              </Btn>
            )}
            <Text style={s.section}>{p.t("Channels")}</Text>
            {channels.length ? (
              [{ id: "all", name: p.t("All channels") }, ...channels].map(
                (item) => (
                  <Pressable
                    key={item.id}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: channel === item.id }}
                    accessibilityLabel={item.name}
                    onPress={() => onChange(item.id)}
                    style={({ pressed }) => [
                      s.option,
                      channel === item.id && { backgroundColor: p.tint },
                      pressed && s.pressed,
                    ]}
                  >
                    <Text
                      numberOfLines={2}
                      style={[
                        s.name,
                        { color: channel === item.id ? p.accent : p.text },
                      ]}
                    >
                      {item.name}
                    </Text>
                    <Ionicons
                      name={
                        channel === item.id
                          ? "radio-button-on"
                          : "radio-button-off"
                      }
                      size={22}
                      color={channel === item.id ? p.accent : p.muted}
                    />
                  </Pressable>
                ),
              )
            ) : (
              <Text style={s.empty}>{p.t("No channels added")}</Text>
            )}
          </ScrollView>
          <View style={s.footer}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={p.t("Clear filters")}
              onPress={onClear}
              style={({ pressed }) => [s.reset, pressed && s.pressed]}
            >
              <Text style={s.resetText}>{p.t("Clear filters")}</Text>
            </Pressable>
            <View style={s.fill}>
              <Btn p={p} primary onPress={onClose}>
                Show results
              </Btn>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = (p: Palette) =>
  StyleSheet.create({
    overlay: { flex: 1, minHeight: 0, justifyContent: "flex-end" },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(10,15,25,0.42)",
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
    title: {
      flex: 1,
      fontSize: 20,
      fontWeight: "700",
      color: p.text,
      letterSpacing: -0.4,
    },
    close: {
      width: 48,
      height: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    scroll: { flexGrow: 0, flexShrink: 1 },
    options: { paddingHorizontal: 20, paddingBottom: 16, gap: 6 },
    section: {
      fontSize: 13,
      fontWeight: "600",
      color: p.muted,
      paddingVertical: 6,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      minHeight: 52,
      paddingVertical: 12,
      paddingHorizontal: 12,
      borderRadius: 12,
    },
    name: { flex: 1, minWidth: 0, fontSize: 15, lineHeight: 21 },
    empty: { color: p.muted, fontSize: 14, lineHeight: 21, paddingVertical: 8 },
    footer: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      gap: 12,
      paddingHorizontal: 20,
      paddingTop: 12,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: p.border,
    },
    reset: { minHeight: 48, justifyContent: "center", paddingHorizontal: 4 },
    resetText: { color: p.accent, fontSize: 14, fontWeight: "600" },
    fill: { flex: 1, minWidth: 120 },
    pressed: { opacity: 0.65 },
  });
