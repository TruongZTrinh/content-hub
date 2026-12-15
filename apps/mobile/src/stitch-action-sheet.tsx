import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  findNodeHandle,
  Modal,
  Pressable,
  ScrollView,
  View,
  type View as NativeView,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StitchIcon, StitchText, stitch } from "./stitch";
import type { Palette } from "./ui";

export type StitchAction = {
  label: string;
  icon: string;
  onPress: () => void;
  disabled?: boolean;
};

export function StitchActionSheet({
  p,
  title,
  description,
  actions,
  onClose,
  returnFocus,
}: {
  p: Palette;
  title: string;
  description?: string;
  actions: StitchAction[];
  onClose: () => void;
  returnFocus?: React.RefObject<NativeView | null>;
}) {
  const insets = useSafeAreaInsets();
  const heading = useRef<NativeView>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReducedMotion);
    return () => {
      requestAnimationFrame(() => {
        const node = findNodeHandle(returnFocus?.current ?? null);
        if (node) AccessibilityInfo.setAccessibilityFocus(node);
      });
    };
  }, [returnFocus]);
  return (
    <Modal
      transparent
      statusBarTranslucent
      animationType={reducedMotion ? "none" : "slide"}
      onRequestClose={onClose}
      onShow={() => {
        const node = findNodeHandle(heading.current);
        if (node) AccessibilityInfo.setAccessibilityFocus(node);
      }}
    >
      <View
        style={{ flex: 1, justifyContent: "flex-end" }}
        accessibilityViewIsModal
      >
        <Pressable
          accessible={false}
          importantForAccessibility="no"
          onPress={onClose}
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: p.dark ? "#0009" : "#0008",
          }}
        />
        <View
          style={{
            maxHeight: "75%",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            backgroundColor: p.dark
              ? stitch.colors.dark.raised
              : stitch.colors.light.card,
            paddingHorizontal: 16,
            paddingTop: 12,
            paddingBottom: Math.max(insets.bottom, 16),
            gap: 12,
          }}
        >
          <View
            style={{
              width: 40,
              height: 4,
              borderRadius: 999,
              backgroundColor: p.border,
              alignSelf: "center",
            }}
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 8,
            }}
          >
            <View
              ref={heading}
              accessible
              accessibilityRole="header"
              style={{ flex: 1, minWidth: 0 }}
            >
              <StitchText
                numberOfLines={2}
                style={{
                  fontSize: 17,
                  lineHeight: 22,
                  fontWeight: "600",
                  color: p.text,
                }}
              >
                {p.t(title)}
              </StitchText>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={p.t("Close")}
              onPress={onClose}
              style={{
                width: 48,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <StitchIcon name="close" size={20} color={p.muted} />
            </Pressable>
          </View>
          <ScrollView
            style={{ flexGrow: 0 }}
            contentContainerStyle={{ gap: 8 }}
          >
            {description && (
              <StitchText style={[stitch.type.small, { color: p.muted }]}>
                {p.t(description)}
              </StitchText>
            )}
            {actions.map((action) => (
              <Pressable
                key={action.label}
                accessibilityRole="button"
                accessibilityState={{ disabled: !!action.disabled }}
                disabled={action.disabled}
                onPress={() => {
                  onClose();
                  action.onPress();
                }}
                style={({ pressed }) => ({
                  minHeight: 48,
                  paddingHorizontal: 12,
                  paddingVertical: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 10,
                  borderRadius: 12,
                  backgroundColor: p.surfaceLow,
                  opacity: action.disabled ? 0.45 : pressed ? 0.7 : 1,
                })}
              >
                <StitchIcon name={action.icon} size={20} color={p.accent} />
                <StitchText style={{ color: p.text, flex: 1 }}>
                  {p.t(action.label)}
                </StitchText>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
