import { useRef, useState } from "react";
import {
  AccessibilityInfo,
  findNodeHandle,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ContentItem } from "@content/core";
import type { Palette } from "./ui";
import { SchedulePicker } from "./schedule-picker";

export function PublishingOptions({
  status,
  targets,
  channels,
  schedule,
  onStatus,
  onTargets,
  onSchedule,
  p,
}: {
  status: ContentItem["status"];
  targets: string[];
  channels: { id: string; name: string; color?: string; platform?: string }[];
  schedule: string;
  onStatus: (value: ContentItem["status"]) => void;
  onTargets: (ids: string[]) => void;
  onSchedule: (value: string) => void;
  p: Palette;
}) {
  const [picker, setPicker] = useState(false);
  const trigger = useRef<View>(null);
  const s = styles(p);
  const close = () => {
    setPicker(false);
    requestAnimationFrame(() => {
      const node = findNodeHandle(trigger.current);
      if (node) AccessibilityInfo.setAccessibilityFocus(node);
    });
  };
  const scheduled =
    schedule && Number.isFinite(Date.parse(schedule))
      ? new Date(schedule)
      : null;
  const locale = p.language === "vi" ? "vi-VN" : "en-GB";
  return (
    <View style={s.container}>
      <View
        style={s.track}
        accessibilityRole="radiogroup"
        accessibilityLabel={p.t("Status")}
      >
        {(
          [
            { id: "draft", label: "Draft", icon: "create-outline" },
            { id: "ready", label: "Ready", icon: "checkmark-circle-outline" },
            { id: "archived", label: "Archived", icon: "archive-outline" },
          ] as const
        ).map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="radio"
            accessibilityLabel={p.t(item.label)}
            accessibilityState={{ checked: status === item.id }}
            onPress={() => onStatus(item.id)}
            style={({ pressed }) => [
              s.segment,
              status === item.id && { backgroundColor: p.surface },
              pressed && s.pressed,
            ]}
          >
            <Ionicons
              name={item.icon}
              size={19}
              color={status === item.id ? p.accent : p.muted}
            />
            <Text
              style={[
                s.segmentText,
                { color: status === item.id ? p.accent : p.muted },
              ]}
            >
              {p.t(item.label)}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={s.group}>
        <View style={s.between}>
          <Text style={s.label}>{p.t("Target channels")}</Text>
          {channels.length > 0 && (
            <Text style={s.count}>
              {targets.length}/{channels.length}
            </Text>
          )}
        </View>
        {channels.length ? (
          channels.map((channel) => (
            <Pressable
              key={channel.id}
              accessibilityRole="checkbox"
              accessibilityLabel={channel.name}
              accessibilityState={{ checked: targets.includes(channel.id) }}
              onPress={() =>
                onTargets(
                  targets.includes(channel.id)
                    ? targets.filter((id) => id !== channel.id)
                    : [...targets, channel.id],
                )
              }
              style={({ pressed }) => [s.channel, pressed && s.pressed]}
            >
              <View style={s.avatar}>
                <Text
                  style={{ color: p.accent, fontWeight: "700", fontSize: 16 }}
                >
                  {channel.name.charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={s.fill}>
                <Text style={s.channelName} numberOfLines={2}>
                  {channel.name}
                </Text>
                {channel.platform && (
                  <Text style={s.hint}>{channel.platform}</Text>
                )}
              </View>
              <Ionicons
                name={
                  targets.includes(channel.id)
                    ? "checkmark-circle"
                    : "ellipse-outline"
                }
                size={24}
                color={targets.includes(channel.id) ? p.accent : p.border}
              />
            </Pressable>
          ))
        ) : (
          <View style={s.empty}>
            <Ionicons name="people-outline" size={22} color={p.muted} />
            <View style={s.fill}>
              <Text style={s.channelName}>{p.t("No channels added")}</Text>
              <Text style={s.hint}>
                {p.t("Add a channel from Channels to prepare publishing.")}
              </Text>
            </View>
          </View>
        )}
      </View>
      <View style={s.group}>
        <Text style={s.label}>{p.t("Schedule")}</Text>
        <View style={s.between}>
          <Pressable
            ref={trigger}
            accessibilityRole="button"
            accessibilityLabel={p.t("Choose date and time")}
            accessibilityState={{ disabled: !targets.length }}
            disabled={!targets.length}
            onPress={() => {
              Keyboard.dismiss();
              setPicker(true);
            }}
            style={({ pressed }) => [
              s.schedule,
              !targets.length && { opacity: 0.55 },
              pressed && s.pressed,
            ]}
          >
            <View style={s.avatar}>
              <Ionicons name="calendar-outline" size={21} color={p.accent} />
            </View>
            <View style={s.fill}>
              <Text style={s.channelName}>
                {scheduled
                  ? scheduled.toLocaleDateString(locale, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : p.t("Not scheduled")}
              </Text>
              <Text style={s.hint}>
                {scheduled
                  ? scheduled.toLocaleTimeString(locale, {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })
                  : p.t(
                      targets.length
                        ? "Choose date and time"
                        : "Select a channel first",
                    )}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={17} color={p.muted} />
          </Pressable>
          {scheduled && (
            <Pressable
              onPress={() => onSchedule("")}
              accessibilityRole="button"
              accessibilityLabel={p.t("Remove schedule")}
              style={s.remove}
            >
              <Ionicons name="close-circle-outline" size={22} color={p.muted} />
            </Pressable>
          )}
        </View>
        <Text style={s.note}>
          <Ionicons
            name="information-circle-outline"
            size={14}
            color={p.muted}
          />{" "}
          {p.t("Queue reminder only. You publish manually.")}
        </Text>
      </View>
      {picker && (
        <SchedulePicker
          value={schedule}
          p={p}
          onChange={onSchedule}
          onClose={close}
        />
      )}
    </View>
  );
}
const styles = (p: Palette) =>
  StyleSheet.create({
    container: { gap: 20 },
    track: {
      flexDirection: "row",
      backgroundColor: p.bg,
      padding: 4,
      borderRadius: 14,
      gap: 4,
    },
    segment: {
      flex: 1,
      minWidth: 0,
      minHeight: 64,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 8,
      paddingHorizontal: 4,
      borderRadius: 11,
      gap: 5,
    },
    segmentText: { fontSize: 12, fontWeight: "600", textAlign: "center" },
    group: { gap: 10 },
    between: { flexDirection: "row", alignItems: "center", gap: 4 },
    label: { flex: 1, color: p.muted, fontSize: 12, fontWeight: "600" },
    count: { color: p.muted, fontSize: 12 },
    channel: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      minHeight: 60,
    },
    avatar: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: p.tint,
      alignItems: "center",
      justifyContent: "center",
    },
    fill: { flex: 1, minWidth: 0 },
    channelName: {
      color: p.text,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "600",
    },
    hint: { color: p.muted, fontSize: 12, lineHeight: 18 },
    empty: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      paddingVertical: 8,
    },
    schedule: {
      flex: 1,
      minHeight: 72,
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      backgroundColor: p.bg,
      padding: 12,
      borderRadius: 14,
    },
    remove: {
      width: 48,
      minHeight: 48,
      alignItems: "center",
      justifyContent: "center",
    },
    note: { color: p.muted, fontSize: 12, lineHeight: 18 },
    pressed: { opacity: 0.65 },
  });
