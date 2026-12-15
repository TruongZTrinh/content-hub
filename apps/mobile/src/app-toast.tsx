import { useCallback, useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { Palette } from "./ui";

export function AppToast({
  message,
  kind,
  bottom,
  onDismiss,
  p,
}: {
  message: string;
  kind: ToastKind;
  bottom: number;
  onDismiss?: () => void;
  p: Palette;
}) {
  const color = kind === "error" ? p.danger : p.accent;
  return (
    <View pointerEvents="box-none" style={[s.position, { bottom }]}>
      <View
        style={[s.toast, { backgroundColor: p.surface, borderColor: p.border }]}
      >
        <View
          style={[
            s.mark,
            { backgroundColor: kind === "error" ? p.bg : p.tint },
          ]}
        >
          {kind === "progress" ? (
            <ActivityIndicator color={color} size="small" />
          ) : (
            <Ionicons
              name={
                kind === "error"
                  ? "alert-circle-outline"
                  : kind === "info"
                    ? "information-outline"
                    : "checkmark"
              }
              color={color}
              size={20}
            />
          )}
        </View>
        <Text
          numberOfLines={kind === "error" ? undefined : 3}
          accessibilityLabel={p.t(message)}
          accessibilityRole={kind === "error" ? "alert" : undefined}
          accessibilityLiveRegion={kind === "error" ? "assertive" : "polite"}
          style={[s.text, { color: p.text }]}
        >
          {p.t(message)}
        </Text>
        {onDismiss && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={p.t("Dismiss notification")}
            onPress={onDismiss}
            style={({ pressed }) => [s.close, pressed && { opacity: 0.6 }]}
          >
            <Ionicons name="close" color={p.muted} size={19} />
          </Pressable>
        )}
      </View>
    </View>
  );
}
const s = StyleSheet.create({
  position: { position: "absolute", left: 16, right: 16, zIndex: 100 },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingLeft: 12,
    paddingRight: 4,
    paddingVertical: 4,
    minHeight: 56,
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 18,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  mark: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    flex: 1,
    minWidth: 0,
    fontSize: 14,
    lineHeight: 20,
    paddingVertical: 8,
  },
  close: {
    width: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
});

export type ToastKind = "success" | "info" | "error" | "progress";
export function useAppToast() {
  const [toast, setToast] = useState<{
    message: string;
    kind: ToastKind;
    id: number;
  } | null>(null);
  const sequence = useRef(0);
  const showToast = useCallback(
    (message: string, kind: ToastKind = "success") =>
      setToast({ message, kind, id: ++sequence.current }),
    [],
  );
  const dismissToast = useCallback(() => setToast(null), []);
  useEffect(() => {
    if (!toast || toast.kind === "error" || toast.kind === "progress") return;
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const recommended =
      typeof AccessibilityInfo.getRecommendedTimeoutMillis === "function"
        ? AccessibilityInfo.getRecommendedTimeoutMillis(4000).catch(() => 4000)
        : Promise.resolve(4000);
    void recommended.then((duration) => {
      if (active)
        timer = setTimeout(
          dismissToast,
          Number.isFinite(duration) ? Math.max(4000, duration) : 4000,
        );
    });
    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [toast, dismissToast]);
  return { toast, showToast, dismissToast };
}
