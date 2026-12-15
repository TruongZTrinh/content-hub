import type { Channel, Library } from "@content/core";
import { Pressable, View } from "react-native";
import { StitchText, stitch } from "./stitch";
import type { Palette } from "./ui";

export function PreparedHomeQueues({
  p,
  data,
  onOpen,
}: {
  p: Palette;
  data: Library;
  onOpen: (channel: Channel) => void;
}) {
  const tones = p.dark ? stitch.colors.dark : stitch.colors.light;
  const groups = data.channels
    .map((channel) => ({
      channel,
      tasks: data.tasks.filter(
        (task) =>
          task.channelId === channel.id &&
          task.status !== "published" &&
          task.status !== "cancelled",
      ),
    }))
    .filter((group) => group.tasks.length > 0)
    .sort((a, b) => b.tasks.length - a.tasks.length);

  if (!groups.length) {
    return (
      <View
        style={{
          borderRadius: stitch.radius.normal,
          backgroundColor: tones.tonal,
          padding: 14,
        }}
      >
        <StitchText style={{ color: p.muted }}>
          {p.t("No publishing tasks in the queue yet.")}
        </StitchText>
      </View>
    );
  }

  return (
    <View style={{ gap: 8 }}>
      {groups.map(({ channel, tasks }) => {
        const confirmationCount = tasks.filter(
          (task) => task.preparedAt,
        ).length;
        const next = tasks
          .filter((task) => task.scheduledAt)
          .sort((a, b) => a.scheduledAt!.localeCompare(b.scheduledAt!))[0];
        const nextTime = next?.scheduledAt
          ? new Intl.DateTimeFormat(p.language === "vi" ? "vi-VN" : "en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }).format(new Date(next.scheduledAt))
          : undefined;
        return (
          <Pressable
            key={channel.id}
            accessibilityRole="button"
            accessibilityLabel={`${channel.username || channel.name}, ${tasks.length} ${p.t("queued")}`}
            onPress={() => onOpen(channel)}
            style={({ pressed }) => ({
              minHeight: 66,
              borderRadius: stitch.radius.normal,
              backgroundColor: tones.card,
              paddingHorizontal: 12,
              paddingVertical: 10,
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: p.secondaryContainer,
              }}
            >
              <StitchText
                style={{
                  color: p.onSecondaryContainer,
                  fontWeight: "600",
                  fontSize: 12,
                }}
              >
                {(channel.username || channel.name)
                  .replace(/^@/, "")
                  .slice(0, 1)
                  .toUpperCase()}
              </StitchText>
            </View>
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <StitchText
                numberOfLines={1}
                style={{ color: p.text, fontWeight: "600" }}
              >
                {channel.username || channel.name} · {channel.platform}
              </StitchText>
              <StitchText
                numberOfLines={1}
                style={{ color: p.muted, fontSize: 12 }}
              >
                {tasks.length} {p.t("queued")}
                {nextTime ? ` · ${p.t("Next")} ${nextTime}` : ""}
              </StitchText>
            </View>
            <StitchText
              numberOfLines={1}
              style={{
                color: confirmationCount ? p.tertiary : p.accent,
                fontFamily: "JetBrainsMono-500",
                fontSize: 10,
                flexShrink: 0,
              }}
            >
              {confirmationCount
                ? `${confirmationCount} ${p.t("CONFIRM")}`
                : `${tasks.length} ${p.t("QUEUED")}`}
            </StitchText>
          </Pressable>
        );
      })}
    </View>
  );
}
