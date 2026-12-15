import { useEffect, useRef, useState } from "react";
import {
  AccessibilityInfo,
  findNodeHandle,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Btn, type Palette } from "./ui";
import { scheduleFromParts } from "./schedule-time";

function DateColumn({
  label,
  values,
  value,
  onChange,
  p,
}: {
  label: string;
  values: { value: number; label: string }[];
  value: number;
  onChange: (value: number) => void;
  p: Palette;
}) {
  const scroll = useRef<ScrollView>(null);
  const selectedIndex = values.findIndex((item) => item.value === value);
  useEffect(() => {
    const frame = requestAnimationFrame(() =>
      scroll.current?.scrollTo({
        y: Math.max(0, selectedIndex - 1) * 48,
        animated: false,
      }),
    );
    return () => cancelAnimationFrame(frame);
  }, [selectedIndex]);
  return (
    <View style={{ flex: 1, minWidth: 0, gap: 8 }}>
      <Text style={{ color: p.muted, fontSize: 12, textAlign: "center" }}>
        {p.t(label)}
      </Text>
      <ScrollView
        ref={scroll}
        onLayout={() =>
          scroll.current?.scrollTo({
            y:
              Math.max(
                0,
                values.findIndex((item) => item.value === value) - 1,
              ) * 48,
            animated: false,
          })
        }
        style={{
          height: 168,
          flexGrow: 0,
          backgroundColor: p.bg,
          borderRadius: 14,
        }}
        nestedScrollEnabled
      >
        {values.map((item) => (
          <Pressable
            key={item.value}
            accessibilityRole="radio"
            accessibilityLabel={`${p.t(label)}: ${item.label}`}
            accessibilityState={{ checked: item.value === value }}
            onPress={() => onChange(item.value)}
            style={({ pressed }) => ({
              minHeight: 48,
              paddingVertical: 12,
              paddingHorizontal: 4,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: item.value === value ? p.tint : undefined,
              opacity: pressed ? 0.65 : 1,
            })}
          >
            <Text
              style={{
                color: item.value === value ? p.accent : p.text,
                fontWeight: item.value === value ? "700" : "400",
                fontSize: 15,
              }}
            >
              {item.label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
export function SchedulePicker({
  value,
  onChange,
  onClose,
  p,
}: {
  value: string;
  onChange: (value: string) => void;
  onClose: () => void;
  p: Palette;
}) {
  const insets = useSafeAreaInsets();
  const heading = useRef<Text>(null);
  const initial =
    value && Number.isFinite(Date.parse(value))
      ? new Date(value)
      : new Date(Date.now() + 86400000);
  if (!value) initial.setHours(9, 0, 0, 0);
  const [year, setYear] = useState(initial.getFullYear());
  const [month, setMonth] = useState(initial.getMonth() + 1);
  const [day, setDay] = useState(initial.getDate());
  const [hour, setHour] = useState(String(initial.getHours()).padStart(2, "0"));
  const [minute, setMinute] = useState(
    String(initial.getMinutes()).padStart(2, "0"),
  );
  const [error, setError] = useState("");
  const days = new Date(year, month, 0).getDate();
  const locale = p.language === "vi" ? "vi-VN" : "en-GB";
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    {
      length:
        Math.max(currentYear + 5, year) - Math.min(currentYear - 1, year) + 1,
    },
    (_, i) => {
      const n = Math.min(currentYear - 1, year) + i;
      return { value: n, label: String(n) };
    },
  );
  const chooseDate = (offset: number) => {
    const next = new Date();
    next.setDate(next.getDate() + offset);
    setYear(next.getFullYear());
    setMonth(next.getMonth() + 1);
    setDay(next.getDate());
    setError("");
  };
  return (
    <Modal
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
      onShow={() => {
        const node = findNodeHandle(heading.current);
        if (node) AccessibilityInfo.setAccessibilityFocus(node);
      }}
    >
      <View
        style={{ flex: 1, minHeight: 0, justifyContent: "flex-end" }}
        accessibilityViewIsModal
      >
        <Pressable
          accessible={false}
          importantForAccessibility="no"
          onPress={onClose}
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "rgba(10,15,25,0.42)",
          }}
        />
        <View
          style={{
            position: "relative",
            maxHeight: "85%",
            backgroundColor: p.surface,
            borderTopLeftRadius: 28,
            borderTopRightRadius: 28,
            paddingBottom: Math.max(16, insets.bottom),
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              paddingLeft: 20,
              paddingRight: 8,
              paddingTop: 8,
            }}
          >
            <Text
              ref={heading}
              accessible
              accessibilityRole="header"
              style={{
                flex: 1,
                fontSize: 20,
                fontWeight: "700",
                color: p.text,
              }}
            >
              {p.t("Date & time")}
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel={p.t("Close date picker")}
              style={{
                width: 48,
                height: 48,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="close" size={22} color={p.muted} />
            </Pressable>
          </View>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            style={{ flexGrow: 0, flexShrink: 1 }}
            contentContainerStyle={{
              paddingHorizontal: 20,
              gap: 16,
              paddingBottom: 16,
            }}
          >
            <View style={{ flexDirection: "row", gap: 8 }}>
              {["Today", "Tomorrow"].map((label, index) => (
                <Pressable
                  key={label}
                  accessibilityRole="button"
                  onPress={() => chooseDate(index)}
                  style={({ pressed }) => ({
                    paddingHorizontal: 16,
                    minHeight: 48,
                    justifyContent: "center",
                    borderRadius: 12,
                    backgroundColor: p.bg,
                    opacity: pressed ? 0.65 : 1,
                  })}
                >
                  <Text style={{ color: p.accent, fontWeight: "600" }}>
                    {p.t(label)}
                  </Text>
                </Pressable>
              ))}
            </View>
            <View style={{ flexDirection: "row", gap: 10 }}>
              <DateColumn
                label="Day"
                p={p}
                value={Math.min(day, days)}
                values={Array.from({ length: days }, (_, i) => ({
                  value: i + 1,
                  label: String(i + 1).padStart(2, "0"),
                }))}
                onChange={setDay}
              />
              <DateColumn
                label="Month"
                p={p}
                value={month}
                values={Array.from({ length: 12 }, (_, i) => ({
                  value: i + 1,
                  label: new Date(2026, i, 1).toLocaleString(locale, {
                    month: "short",
                  }),
                }))}
                onChange={(next) => {
                  setMonth(next);
                  setDay(Math.min(day, new Date(year, next, 0).getDate()));
                }}
              />
              <DateColumn
                label="Year"
                p={p}
                value={year}
                values={years}
                onChange={(next) => {
                  setYear(next);
                  setDay(Math.min(day, new Date(next, month, 0).getDate()));
                }}
              />
            </View>
            <View style={{ flexDirection: "row", gap: 12 }}>
              {[
                { label: "Hour (24h)", text: hour, change: setHour },
                { label: "Minute", text: minute, change: setMinute },
              ].map((item) => (
                <View key={item.label} style={{ flex: 1, gap: 6 }}>
                  <Text style={{ color: p.muted, fontSize: 12 }}>
                    {p.t(item.label)}
                  </Text>
                  <TextInput
                    accessibilityLabel={p.t(item.label)}
                    value={item.text}
                    onChangeText={(text) => {
                      item.change(text.replace(/\D/g, "").slice(0, 2));
                      setError("");
                    }}
                    keyboardType="number-pad"
                    maxLength={2}
                    style={{
                      minHeight: 52,
                      borderRadius: 12,
                      backgroundColor: p.bg,
                      color: p.text,
                      fontSize: 24,
                      textAlign: "center",
                      padding: 10,
                    }}
                  />
                </View>
              ))}
            </View>
          </ScrollView>
          <View style={{ paddingHorizontal: 20, gap: 8 }}>
            {error !== "" && (
              <Text accessibilityRole="alert" style={{ color: p.danger }}>
                {p.t(error)}
              </Text>
            )}
            <Btn
              p={p}
              primary
              onPress={() => {
                const next =
                  hour !== "" && minute !== ""
                    ? scheduleFromParts({
                        year,
                        month,
                        day: Math.min(day, days),
                        hour: Number(hour),
                        minute: Number(minute),
                      })
                    : undefined;
                if (!next) {
                  setError("Choose a valid date and time.");
                  return;
                }
                if (Date.parse(next) <= Date.now()) {
                  setError("Choose a future time.");
                  return;
                }
                onChange(next);
                onClose();
              }}
            >
              Set schedule
            </Btn>
          </View>
        </View>
      </View>
    </Modal>
  );
}
