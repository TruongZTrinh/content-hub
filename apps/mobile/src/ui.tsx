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
export function usePalette(accent = "#784a92") {
  const prefs = useDevicePreferences("content-hub");
  const dark = useColorScheme() === "dark";
  return {
    ...prefs,
    bg: dark ? "#111923" : "#f6f5f8",
    surface: dark ? "#1b2634" : "#ffffff",
    text: dark ? "#edf3fb" : "#152238",
    muted: dark ? "#b0bfd0" : "#526378",
    border: dark ? "#354356" : "#dde4ee",
    accent: dark ? "#d9b1f1" : accent,
    tint: dark ? "#493052" : "#f0e7f6",
    onAccent: dark ? "#15233c" : "#ffffff",
    danger: dark ? "#ffabb4" : "#b42332",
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
        borderRadius: 10,
        borderWidth: primary ? 0 : 1,
        borderColor: p.border,
        backgroundColor: primary ? p.accent : p.surface,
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
            borderRadius: 12,
            backgroundColor: i.id === value ? p.tint : p.surface,
            borderWidth: 1,
            borderColor: i.id === value ? p.accent : p.border,
            minHeight: 48,
          }}
        >
          <Text
            style={{
              color: i.id === value ? p.accent : p.text,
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
}: {
  title: string;
  children: ReactNode;
  onClose: () => void;
  p: Palette;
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
      <SafeAreaView style={{ flex: 1, backgroundColor: p.bg }}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 22, gap: 20, paddingBottom: 50 }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 15,
              }}
            >
              <Text
                accessibilityRole="header"
                style={{
                  fontSize: 24,
                  fontWeight: "800",
                  color: p.text,
                  flex: 1,
                }}
              >
                {p.t(title)}
              </Text>
              <Btn p={p} onPress={onClose}>
                Close
              </Btn>
            </View>
            {children}
          </ScrollView>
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
        borderWidth: 1,
        borderColor: p.border,
        padding: 16,
        gap: 14,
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
      style={{ fontSize: 18, fontWeight: "700", color: p.text }}
    >
      {children}
    </Text>
  );
}
