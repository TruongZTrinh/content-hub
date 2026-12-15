import {
  Modal,
  AccessibilityInfo,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useColorScheme,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDevicePreferences } from "./preferences";
import { useEffect, useState, type ReactNode } from "react";
export function usePalette(accent = "#00685f") {
  const prefs = useDevicePreferences("content-hub");
  const systemColorScheme = useColorScheme();
  const dark =
    prefs.theme === "dark" ||
    (prefs.theme === "system" && systemColorScheme === "dark");
  return {
    ...prefs,
    dark,
    bg: dark ? "#0f1413" : "#f5faf8",
    surface: dark ? "#1b2120" : "#ffffff",
    text: dark ? "#dee4e1" : "#171d1c",
    muted: dark ? "#bcc9c6" : "#3d4947",
    border: dark ? "#3d4947" : "#bcc9c6",
    accent: dark ? "#6bd8cb" : accent,
    secondary: dark ? "#8bd6b6" : "#1b6b51",
    surfaceLow: dark ? "#171d1c" : "#f0f5f2",
    secondaryContainer: dark ? "#005c43" : "#a6f2d1",
    onSecondaryContainer: dark ? "#87d2b2" : "#237157",
    tertiary: dark ? "#ffb59a" : "#924628",
    tint: dark ? "#3d4947" : "#d8e5e2",
    onAccent: dark ? "#003732" : "#ffffff",
    danger: dark ? "#ffb4ab" : "#ba1a1a",
  };
}
export type Palette = ReturnType<typeof usePalette>;
export function Btn({
  children,
  onPress,
  primary = false,
  danger = false,
  disabled = false,
  p,
}: {
  children: ReactNode;
  onPress: () => void;
  primary?: boolean;
  danger?: boolean;
  disabled?: boolean;
  p: Palette;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 48,
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 999,
        borderWidth: 0,
        borderColor: p.border,
        backgroundColor: primary ? p.accent : p.surfaceLow,
        opacity: disabled ? 0.45 : pressed ? 0.7 : 1,
        alignItems: "center",
        justifyContent: "center",
      })}
    >
      <Text
        style={{
          color: primary ? p.onAccent : danger ? p.danger : p.text,
          fontWeight: "700",
          fontSize: 14,
        }}
      >
        {typeof children === "string" ? p.t(children) : children}
      </Text>
    </Pressable>
  );
}
export function Field({
  label,
  p,
  ...props
}: TextInputProps & { label: string; p: Palette }) {
  return (
    <View style={{ gap: 7 }}>
      <Text style={{ color: p.text, fontWeight: "600" }}>{p.t(label)}</Text>
      <TextInput
        accessibilityLabel={p.t(label)}
        placeholderTextColor={p.muted}
        {...props}
        style={[
          {
            backgroundColor: p.surface,
            color: p.text,
            borderColor: p.border,
            borderWidth: 1,
            borderRadius: 11,
            padding: 13,
            fontSize: 16,
            minHeight: 48,
          },
          props.multiline ? { minHeight: 120, textAlignVertical: "top" } : {},
          props.style,
        ]}
      />
    </View>
  );
}
export function Chips({
  items,
  value,
  onChange,
  p,
  horizontal = false,
}: {
  items: { id: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  p: Palette;
  horizontal?: boolean;
}) {
  const choices = (
    <View
      style={{
        flexDirection: "row",
        flexWrap: horizontal ? "nowrap" : "wrap",
        gap: 8,
      }}
    >
      {items.map((i) => (
        <Pressable
          key={i.id}
          accessibilityRole="button"
          accessibilityState={{ selected: i.id === value }}
          onPress={() => onChange(i.id)}
          style={{
            padding: 12,
            borderRadius: 999,
            backgroundColor: i.id === value ? p.accent : p.surface,
            borderWidth: 0,
            borderColor: i.id === value ? p.accent : p.border,
            minHeight: 48,
          }}
        >
          <Text
            style={{
              color: i.id === value ? p.onAccent : p.text,
              fontWeight: "600",
            }}
          >
            {p.t(i.label)}
          </Text>
        </Pressable>
      ))}
    </View>
  );
  return horizontal ? (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {choices}
    </ScrollView>
  ) : (
    choices
  );
}
export function Sheet({
  title,
  children,
  onClose,
  p,
  footer,
  closeDisabled = false,
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  p: Palette;
  footer?: ReactNode;
  closeDisabled?: boolean;
}) {
  const [reduceMotion, setReduceMotion] = useState(true);
  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setReduceMotion);
    const listener = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduceMotion,
    );
    return () => listener.remove();
  }, []);
  return (
    <Modal
      animationType={reduceMotion ? "none" : "slide"}
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={{ flex: 1, minHeight: 0, backgroundColor: p.bg }}>
        <KeyboardAvoidingView
          style={{ flex: 1, minHeight: 0 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 15,
              paddingHorizontal: 20,
              paddingVertical: 8,
            }}
          >
            <Text
              accessibilityRole="header"
              style={{
                fontSize: 20,
                fontWeight: "800",
                color: p.text,
                flex: 1,
              }}
            >
              {p.t(title)}
            </Text>
            <Btn p={p} disabled={closeDisabled} onPress={onClose}>
              Close
            </Btn>
          </View>
          <ScrollView
            style={{ flex: 1, minHeight: 0 }}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 18, gap: 14, paddingBottom: 24 }}
          >
            {children}
          </ScrollView>
          {footer && (
            <View
              style={{
                paddingHorizontal: 18,
                paddingVertical: 10,
                gap: 8,
                backgroundColor: p.surface,
                borderTopWidth: StyleSheet.hairlineWidth,
                borderTopColor: p.border,
              }}
            >
              {footer}
            </View>
          )}
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}
export function Card({ children, p }: { children: ReactNode; p: Palette }) {
  return (
    <View
      style={{
        backgroundColor: p.surface,
        borderRadius: 16,
        borderWidth: 0,
        borderColor: p.border,
        padding: 16,
        gap: 12,
      }}
    >
      {children}
    </View>
  );
}
export function Heading({ children, p }: { children: ReactNode; p: Palette }) {
  return (
    <Text
      accessibilityRole="header"
      style={{ fontSize: 15, lineHeight: 20, fontWeight: "600", color: p.text }}
    >
      {children}
    </Text>
  );
}
