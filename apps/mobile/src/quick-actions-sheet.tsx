import Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";
import {
  AccessibilityInfo,
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { Palette } from "./ui";

type Icon = ComponentProps<typeof Ionicons>["name"];
export type QuickAction = "import" | "scan" | "studio" | "queue";

const actions: {
  id: QuickAction;
  title: string;
  detail: string;
  icon: Icon;
}[] = [
  {
    id: "import",
    title: "Import media",
    detail: "Add videos, photos or captions",
    icon: "add-circle-outline",
  },
  {
    id: "scan",
    title: "Scan folders",
    detail: "Check your selected Inbox sources",
    icon: "scan-outline",
  },
  {
    id: "studio",
    title: "Open Media Studio",
    detail: "Cut or re-export a video",
    icon: "film-outline",
  },
  {
    id: "queue",
    title: "View publishing queue",
    detail: "Review prepared posts",
    icon: "calendar-outline",
  },
];

export function QuickActionsSheet({
  visible,
  p,
  onClose,
  onSelect,
}: {
  visible: boolean;
  p: Palette;
  onClose: () => void;
  onSelect: (action: QuickAction) => void;
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onShow={() => AccessibilityInfo.announceForAccessibility("Quick Actions")}
    >
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close Quick Actions"
          onPress={onClose}
          style={{
            ...({
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            } as const),
            backgroundColor: "rgba(0,0,0,0.42)",
          }}
        />
        <SafeAreaView
          edges={["bottom"]}
          style={{
            maxHeight: "78%",
            backgroundColor: p.surface,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            borderColor: p.border,
            borderWidth: 1,
          }}
        >
          <View
            style={{
              paddingHorizontal: 22,
              paddingTop: 10,
              paddingBottom: 8,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View
              style={{
                width: 36,
                height: 4,
                borderRadius: 3,
                backgroundColor: p.border,
                position: "absolute",
                top: 8,
                alignSelf: "center",
                left: "50%",
                marginLeft: -18,
              }}
            />
            <View style={{ paddingTop: 12 }}>
              <Text
                accessibilityRole="header"
                style={{ color: p.text, fontSize: 22, fontWeight: "800" }}
              >
                {p.t("Quick Actions")}
              </Text>
              <Text style={{ color: p.muted, marginTop: 3 }}>
                {p.t("Pick up where your next post begins.")}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Close Quick Actions"
              onPress={onClose}
              hitSlop={8}
              style={{
                minWidth: 48,
                minHeight: 48,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="close" size={24} color={p.muted} />
            </Pressable>
          </View>
          <ScrollView
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 4,
              gap: 8,
            }}
          >
            {actions.map((action) => (
              <Pressable
                key={action.id}
                accessibilityRole="button"
                accessibilityLabel={`${p.t(action.title)}. ${p.t(action.detail)}`}
                onPress={() => onSelect(action.id)}
                style={({ pressed }) => ({
                  minHeight: 64,
                  borderRadius: 18,
                  backgroundColor: p.bg,
                  borderWidth: 1,
                  borderColor: p.border,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 14,
                  opacity: pressed ? 0.72 : 1,
                })}
              >
                <View
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 15,
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: p.tint,
                  }}
                >
                  <Ionicons name={action.icon} size={22} color={p.accent} />
                </View>
                <View style={{ flex: 1, gap: 3 }}>
                  <Text
                    style={{ color: p.text, fontSize: 15, fontWeight: "700" }}
                  >
                    {p.t(action.title)}
                  </Text>
                  <Text style={{ color: p.muted, fontSize: 13 }}>
                    {p.t(action.detail)}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={p.muted} />
              </Pressable>
            ))}
          </ScrollView>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
