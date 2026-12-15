import { fullCaption } from "@content/core";
import { useState, type ReactNode } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  View,
  Image,
  type ImageSourcePropType,
} from "react-native";
import type {
  Channel,
  ContentItem,
  Library,
  PublishingTask,
} from "@content/core";
import type { Palette } from "./ui";
import { LibraryPreview } from "./library-preview";
import {
  StitchButton,
  StitchIcon,
  StitchText,
  stitch,
  primaryGradient,
} from "./stitch";
import { StitchActionSheet } from "./stitch-action-sheet";
import { homeScheduleLabel } from "./home-time";

type Props = {
  p: Palette;
  data: Library;
  channel: string;
  onChannel: (channel: string) => void;
  panel: string;
  onPanel: (panel: string) => void;
  busy: boolean;
  footer?: ReactNode;
  onCopy: (content: ContentItem) => void;
  onShare: (content: ContentItem, task: PublishingTask) => void;
  onConfirm: (
    content: ContentItem,
    task: PublishingTask,
    channel: Channel,
  ) => void;
  onDetails: (content: ContentItem) => void;
  onOpenAccount: (channel: Channel) => void;
  previewSources?: Record<string, ImageSourcePropType>;
  avatarSources?: Record<string, ImageSourcePropType>;
};

export function PublishingScreen({
  p,
  data,
  channel,
  onChannel,
  panel,
  onPanel,
  busy,
  footer,
  onCopy,
  onShare,
  onConfirm,
  onDetails,
  onOpenAccount,
  previewSources,
  avatarSources,
}: Props) {
  const [actionsFor, setActionsFor] = useState<PublishingTask | null>(null);
  const tones = p.dark ? stitch.colors.dark : stitch.colors.light;
  const available = data.tasks.filter(
    (task) =>
      task.status !== "cancelled" &&
      (channel === "all" || task.channelId === channel),
  );
  const visible = available
    .filter((task) =>
      panel === "history"
        ? task.status === "published"
        : task.status !== "published",
    )
    .sort((a, b) => {
      if (panel === "history")
        return (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "");
      const attention = Number(!!b.preparedAt) - Number(!!a.preparedAt);
      return (
        attention || (a.scheduledAt ?? "").localeCompare(b.scheduledAt ?? "")
      );
    });
  const contextContent = data.contents.find(
    (item) => item.id === actionsFor?.contentId,
  );
  const contextChannel = data.channels.find(
    (item) => item.id === actionsFor?.channelId,
  );
  return (
    <>
      <FlatList
        data={visible}
        keyExtractor={(task) => task.id}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingTop: 8,
          paddingBottom: 112,
          gap: 12,
        }}
        ListHeaderComponent={
          <View style={{ gap: 16, marginBottom: 2 }}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 10, paddingBottom: 4 }}
            >
              {data.channels.length === 0 && (
                <StitchText style={{ color: p.muted }}>
                  {p.t("No channels added")}
                </StitchText>
              )}
              {data.channels.map((account) => {
                const active = channel === account.id;
                const count = data.tasks.filter(
                  (task) =>
                    task.channelId === account.id &&
                    task.status !== "published" &&
                    task.status !== "cancelled",
                ).length;
                return (
                  <Pressable
                    key={account.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    accessibilityLabel={`${account.username || account.name}, ${count} ${p.t("queued")}`}
                    onPress={() => onChannel(active ? "all" : account.id)}
                    style={({ pressed }) => [
                      {
                        minHeight: 48,
                        padding: 8,
                        paddingRight: 14,
                        borderRadius: 999,
                        backgroundColor: tones.card,
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                        opacity: pressed ? 0.7 : 1,
                      },
                      active && primaryGradient(p),
                    ]}
                  >
                    <View
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 16,
                        backgroundColor: active ? p.secondaryContainer : p.tint,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {avatarSources?.[account.id] ? (
                        <Image
                          source={avatarSources[account.id]}
                          style={{ width: 32, height: 32, borderRadius: 16 }}
                        />
                      ) : (
                        <StitchText style={{ fontSize: 13, color: p.accent }}>
                          {account.name.slice(0, 1).toUpperCase()}
                        </StitchText>
                      )}
                    </View>
                    <View>
                      <StitchText
                        style={[
                          stitch.type.label,
                          { color: active ? p.onAccent : p.text },
                        ]}
                      >
                        {account.username || account.name}
                      </StitchText>
                      <StitchText
                        style={[
                          stitch.type.mono,
                          { color: active ? p.onAccent : p.muted },
                        ]}
                      >
                        {account.platform} · {count}
                      </StitchText>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
            <View
              accessibilityRole="tablist"
              style={{
                padding: 4,
                borderRadius: 999,
                backgroundColor: tones.tonal,
                flexDirection: "row",
                gap: 4,
              }}
            >
              {[
                {
                  id: "queue",
                  label: "Queue",
                  icon: "schedule_send",
                  count: available.filter((task) => task.status !== "published")
                    .length,
                },
                {
                  id: "history",
                  label: "History",
                  icon: "history",
                  count: available.filter((task) => task.status === "published")
                    .length,
                },
              ].map((tab) => (
                <Pressable
                  key={tab.id}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: panel === tab.id }}
                  onPress={() => onPanel(tab.id)}
                  hitSlop={6}
                  style={{
                    flex: 1,
                    minHeight: 36,
                    backgroundColor:
                      panel === tab.id
                        ? p.dark
                          ? tones.raised
                          : tones.card
                        : "transparent",
                    borderRadius: 999,
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row",
                    gap: 8,
                  }}
                >
                  <StitchIcon
                    name={tab.icon}
                    size={18}
                    color={panel === tab.id ? p.accent : p.muted}
                  />
                  <StitchText
                    style={{
                      fontSize: 13,
                      lineHeight: 18,
                      fontWeight: "600",
                      color: panel === tab.id ? p.accent : p.muted,
                    }}
                  >
                    {p.t(tab.label)} ({tab.count})
                  </StitchText>
                </Pressable>
              ))}
            </View>
          </View>
        }
        renderItem={({ item: task }) => {
          const content = data.contents.find(
              (item) => item.id === task.contentId,
            ),
            account = data.channels.find((item) => item.id === task.channelId);
          if (!content || !account) return null;
          const published = task.status === "published",
            awaiting = !published && !!task.preparedAt;
          const label = published
            ? "Published"
            : awaiting
              ? "Confirm"
              : "Ready";
          const schedule = task.scheduledAt
            ? homeScheduleLabel(task.scheduledAt, p.language)
            : p.t("Ready to share");
          return (
            <View
              style={{
                padding: 14,
                borderRadius: 16,
                backgroundColor: tones.card,
                gap: 12,
                boxShadow: awaiting
                  ? `0px 0px 0px 2px ${p.dark ? "#6bd8cb66" : "#00685f66"}`
                  : "0px 1px 2px rgba(0,0,0,0.05)",
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "flex-start",
                  gap: 12,
                }}
              >
                <LibraryPreview
                  compact
                  size={64}
                  content={content}
                  title={content.title}
                  p={p}
                  source={previewSources?.[content.id]}
                  onPress={() => onDetails(content)}
                />
                <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${p.t("Details")}: ${content.title}`}
                      onPress={() => onDetails(content)}
                      style={{ flex: 1, minWidth: 0, minHeight: 18 }}
                      hitSlop={15}
                    >
                      <StitchText
                        numberOfLines={1}
                        style={[stitch.type.cardTitle, { color: p.text }]}
                      >
                        {content.title}
                      </StitchText>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel={`${p.t("Publishing actions")}: ${content.title}`}
                      onPress={() => setActionsFor(task)}
                      hitSlop={15}
                    >
                      <StitchText
                        style={{
                          fontSize: 11,
                          lineHeight: 14,
                          fontWeight: "500",
                          paddingHorizontal: 8,
                          paddingVertical: 2,
                          borderRadius: 999,
                          overflow: "hidden",
                          backgroundColor: awaiting
                            ? p.dark
                              ? "#d27956"
                              : "#b05e3d"
                            : p.secondaryContainer,
                          color: awaiting
                            ? p.dark
                              ? "#390e00"
                              : "#fffbff"
                            : p.onSecondaryContainer,
                        }}
                      >
                        {p.t(label)}
                      </StitchText>
                    </Pressable>
                  </View>
                  <StitchText style={[stitch.type.small, { color: p.muted }]}>
                    {awaiting
                      ? `${p.t("Confirm after posting to")} ${account.username || account.name}.`
                      : published
                        ? `${account.username || account.name} · ${p.t("Published")}`
                        : `${account.username || account.name} · ${schedule}${content.assets.length > 1 ? ` · ${content.assets.length} ${p.t("slides")}` : ""}`}
                  </StitchText>
                </View>
              </View>
              <View style={{ flexDirection: "row", gap: 8 }}>
                <View style={{ flex: 1 }}>
                  <StitchButton
                    p={p}
                    height={40}
                    icon="content_copy"
                    disabled={busy || !fullCaption(content).trim()}
                    onPress={() => onCopy(content)}
                  >
                    Copy Caption
                  </StitchButton>
                </View>
                <View style={{ flex: 1 }}>
                  <StitchButton
                    p={p}
                    height={40}
                    primary={awaiting}
                    secondary={!awaiting}
                    icon={awaiting ? "task_alt" : "ios_share"}
                    disabled={busy}
                    onPress={() =>
                      awaiting
                        ? onConfirm(content, task, account)
                        : onShare(content, task)
                    }
                  >
                    {awaiting ? "Confirm Published" : "Share Media"}
                  </StitchButton>
                </View>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <StitchText style={{ color: p.muted }}>
            {p.t(
              panel === "history"
                ? "No confirmed publications yet."
                : "Assign channels in content details to start your queue.",
            )}
          </StitchText>
        }
        ListFooterComponent={<>{!actionsFor && footer}</>}
      />
      {actionsFor && contextContent && contextChannel && (
        <StitchActionSheet
          p={p}
          title={contextContent.title}
          onClose={() => setActionsFor(null)}
          actions={[
            {
              label: "Edit / schedule",
              icon: "edit_note",
              disabled: busy,
              onPress: () => onDetails(contextContent),
            },
            {
              label: `${p.t("Open")} ${contextChannel.platform}`,
              icon: "manage_accounts",
              disabled: busy,
              onPress: () => onOpenAccount(contextChannel),
            },
            ...(actionsFor.status !== "published"
              ? [
                  {
                    label: "Mark as published",
                    icon: "task_alt",
                    disabled: busy,
                    onPress: () =>
                      onConfirm(contextContent, actionsFor, contextChannel),
                  },
                ]
              : []),
          ]}
        />
      )}
    </>
  );
}
