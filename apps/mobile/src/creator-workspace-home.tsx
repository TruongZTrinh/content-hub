import type {
  Channel,
  ContentItem,
  Library,
  PublishingTask,
} from "@content/core";
import {
  StitchIcon as Ionicons,
  StitchText as Text,
  stitch,
  primaryGradient,
  StitchButton as Btn,
} from "./stitch";
import { Pressable, View, Image, type ImageSourcePropType } from "react-native";
import type { Palette } from "./ui";
import { Card, Heading } from "./ui";
import { LibraryPreview } from "./library-preview";
import { homeUpdatedLabel, homeScheduleLabel } from "./home-time";

type Props = {
  p: Palette;
  data: Library;
  recentItems: ContentItem[];
  openTasks: PublishingTask[];
  onOpenLibrary: (status?: string) => void;
  onOpenQueue: (channelId?: string) => void;
  onInbox: () => void;
  onEdit: (content: ContentItem) => void;
  onImport: () => void;
  onStudio: () => void;
  onQuickActions: () => void;
  previewSources?: Record<string, ImageSourcePropType>;
  avatarSources?: Record<string, ImageSourcePropType>;
};

export function CreatorWorkspaceHome({
  p: appPalette,
  data,
  recentItems,
  openTasks,
  onOpenLibrary,
  onOpenQueue,
  onInbox,
  onEdit,
  onImport,
  onStudio,
  onQuickActions,
  previewSources,
  avatarSources,
}: Props) {
  const tones = appPalette.dark ? stitch.colors.dark : stitch.colors.light;
  const p = { ...appPalette, surface: tones.card, surfaceLow: tones.tonal };
  const readyCount = data.contents.filter(
    (item) => item.status === "ready",
  ).length;
  const noCaptionCount = data.contents.filter(
    (item) => !item.caption.trim(),
  ).length;
  const unclassifiedCount = data.contents.filter(
    (item) =>
      !data.tasks.some(
        (task) => task.contentId === item.id && task.status !== "cancelled",
      ),
  ).length;
  const updated = homeUpdatedLabel(recentItems[0]?.updatedAt ?? "", p.language);
  const queues = data.channels
    .map((channel: Channel) => ({
      channel,
      tasks: openTasks.filter((task) => task.channelId === channel.id),
    }))
    .filter((item) => item.tasks.length > 0)
    .sort((a, b) => b.tasks.length - a.tasks.length)
    .slice(0, 3);
  const upcoming = openTasks
    .map((task) => ({
      task,
      content: data.contents.find((item) => item.id === task.contentId),
      channel: data.channels.find((item) => item.id === task.channelId),
    }))
    .filter(
      (
        item,
      ): item is {
        task: PublishingTask;
        content: ContentItem;
        channel: Channel;
      } => !!item.content && !!item.channel,
    )
    .slice(0, 1);
  const sectionHeader = (
    title: string,
    action?: string,
    onPress?: () => void,
    detail?: string,
  ) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
      }}
    >
      <Text
        accessibilityRole="header"
        style={{
          color: p.text,
          ...stitch.type.title,
          fontWeight: "600",
          flexShrink: 1,
        }}
      >
        {p.t(title)}
      </Text>
      {action && onPress ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => onPress()}
          hitSlop={14}
          style={{
            minHeight: 20,
            justifyContent: "center",
            paddingLeft: 8,
            flexDirection: "row",
            alignItems: "center",
            gap: 4,
          }}
        >
          <Text style={{ color: p.accent, fontSize: 12, fontWeight: "600" }}>
            {p.t(action)}
          </Text>
          {action === "Smart Inbox" && (
            <Ionicons name="arrow_forward" size={16} color={p.accent} />
          )}
        </Pressable>
      ) : detail ? (
        <Text
          numberOfLines={1}
          style={{
            color: p.muted,
            fontSize: 11,
            fontFamily: "monospace",
            flexShrink: 1,
          }}
        >
          {detail}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View style={{ gap: 20 }}>
      {recentItems[0] ? (
        <View style={{ gap: 8 }}>
          {sectionHeader(
            "Continue where you left off",
            undefined,
            undefined,
            updated,
          )}
          <View
            style={{
              overflow: "hidden",
              boxShadow:
                "0px 4px 6px -1px rgba(0,0,0,0.1), 0px 2px 4px -2px rgba(0,0,0,0.1)",
              borderRadius: 16,
              backgroundColor: p.surface,
              position: "relative",
            }}
          >
            <LibraryPreview
              hero
              source={previewSources?.[recentItems[0].id]}
              content={recentItems[0]}
              title={recentItems[0].title}
              p={p}
              onPress={() => onEdit(recentItems[0])}
            />
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                inset: 0,
                experimental_backgroundImage:
                  "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.2), transparent)",
              }}
            />
            <View
              pointerEvents="box-none"
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                paddingHorizontal: 12,
                paddingBottom: 10,
                paddingTop: 4,
                backgroundColor: "transparent",
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 12 }}
              >
                <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      color: "#ffffff",
                      fontSize: 13,
                      fontWeight: "600",
                    }}
                  >
                    {recentItems[0].title}
                  </Text>
                  <Text
                    style={{
                      color: "#6bd8cb",
                      fontSize: 11,
                      fontFamily: "monospace",
                    }}
                  >
                    {p.t(recentItems[0].status)}
                  </Text>
                </View>
                <Btn
                  primary
                  icon="play_arrow"
                  p={{
                    ...p,
                    accent: "#00685f",
                    secondary: "#1b6b51",
                    onAccent: "#ffffff",
                  }}
                  onPress={() => onEdit(recentItems[0])}
                >
                  Resume
                </Btn>
              </View>
            </View>
            {recentItems[0].duration > 0 ? (
              <View
                pointerEvents="none"
                style={{
                  position: "absolute",
                  top: 9,
                  right: 10,
                  backgroundColor: "rgba(0,0,0,0.7)",
                  borderRadius: 9,
                  paddingHorizontal: 7,
                  paddingVertical: 3,
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontSize: 11,
                    fontVariant: ["tabular-nums"],
                    fontFamily: "monospace",
                  }}
                >
                  {String(Math.floor(recentItems[0].duration / 60)).padStart(
                    2,
                    "0",
                  )}
                  :
                  {String(Math.floor(recentItems[0].duration % 60)).padStart(
                    2,
                    "0",
                  )}
                </Text>
              </View>
            ) : null}
          </View>
        </View>
      ) : (
        <Card p={p}>
          <Heading p={p}>Your next idea starts here</Heading>
          <Text style={{ color: p.muted }}>
            {p.t("Import a video, photo or caption to start your workspace.")}
          </Text>
          <Btn primary p={p} onPress={onImport}>
            Import content
          </Btn>
        </Card>
      )}

      <View style={{ gap: 8 }}>
        {sectionHeader("Inbox & Content Status", "Smart Inbox", () =>
          onInbox(),
        )}
        <View style={{ flexDirection: "row", gap: 10 }}>
          {[
            {
              id: "ready",
              label: "Ready",
              count: readyCount,
              icon: "check_circle" as const,
              color: p.onSecondaryContainer,
              fill: p.secondaryContainer,
            },
            {
              id: "missing-caption",
              label: "No Caption",
              count: noCaptionCount,
              icon: "edit_note" as const,
              color: p.tertiary,
              fill: p.dark ? p.surfaceLow : p.surface,
            },
            {
              id: "unclassified",
              label: "Unclassified",
              count: unclassifiedCount,
              icon: "folder_open" as const,
              color: p.accent,
              fill: p.surface,
            },
          ].map((item) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${p.t(item.label)}: ${item.count}`}
              onPress={() => onOpenLibrary(item.id)}
              style={({ pressed }) => ({
                flex: 1,
                minWidth: 0,
                minHeight: 64,
                padding: 12,
                borderRadius: 16,
                backgroundColor: item.fill,
                borderWidth: 0,
                borderColor: item.id === "ready" ? item.fill : p.border,
                justifyContent: "space-between",
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 3,
                }}
              >
                <Ionicons name={item.icon} size={17} color={item.color} />
                <Text
                  style={{
                    color: item.color,
                    fontSize: 17,
                    fontWeight: "600",
                    fontFamily: "monospace",
                    fontVariant: ["tabular-nums"],
                  }}
                >
                  {item.count}
                </Text>
              </View>
              <Text
                numberOfLines={1}
                style={{
                  color: item.id === "ready" ? p.onSecondaryContainer : p.text,
                  fontSize: 12,
                  fontWeight: "600",
                }}
              >
                {p.t(item.label)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      {upcoming.length > 0 ? (
        <View style={{ gap: 8 }}>
          {sectionHeader(
            "Next Up to Publish",
            undefined,
            undefined,
            upcoming[0].task.scheduledAt
              ? homeScheduleLabel(upcoming[0].task.scheduledAt, p.language)
              : p.t("Ready to share"),
          )}
          {upcoming.map(({ task, content, channel }) => (
            <View
              key={task.id}
              style={{
                padding: 14,
                borderRadius: 16,
                backgroundColor: p.surface,
                borderWidth: 0,
                borderColor: p.border,
                gap: 12,
              }}
            >
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 10 }}
              >
                <LibraryPreview
                  compact
                  size={64}
                  source={previewSources?.[content.id]}
                  content={content}
                  title={content.title}
                  p={p}
                  onPress={() => onEdit(content)}
                />
                <View style={{ flex: 1, gap: 3 }}>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Text
                      numberOfLines={1}
                      style={{
                        flex: 1,
                        minWidth: 0,
                        color: p.text,
                        fontSize: 13,
                        lineHeight: 18,
                        fontWeight: "600",
                      }}
                    >
                      {content.title}
                    </Text>
                    {content.assets.length > 1 && (
                      <Text
                        style={{
                          fontSize: 11,
                          lineHeight: 14,
                          borderRadius: 999,
                          paddingHorizontal: 8,
                          paddingVertical: 2,
                          overflow: "hidden",
                          backgroundColor: p.secondaryContainer,
                          color: p.onSecondaryContainer,
                        }}
                      >
                        {content.assets.length} {p.t("slides")}
                      </Text>
                    )}
                  </View>
                  <Text
                    numberOfLines={2}
                    style={{ color: p.muted, fontSize: 12, lineHeight: 16 }}
                  >
                    {content.caption.trim() || p.t("No Caption")}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={{
                      color: p.accent,
                      fontSize: 11,
                      fontFamily: "monospace",
                    }}
                  >
                    {[
                      channel.username || channel.name,
                      p.t(
                        content.caption.trim()
                          ? "Caption matched"
                          : "No Caption",
                      ),
                    ].join(" · ")}
                  </Text>
                </View>
              </View>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "flex-end",
                  gap: 8,
                }}
              >
                <Btn p={p} onPress={() => onEdit(content)}>
                  Edit Package
                </Btn>
                <Btn
                  primary
                  icon="send"
                  p={p}
                  onPress={() => onOpenQueue(channel.id)}
                >
                  Publish
                </Btn>
              </View>
            </View>
          ))}
        </View>
      ) : null}

      {queues.length > 0 ? (
        <View style={{ gap: 8 }}>
          {sectionHeader("Queues by Account", "View all", onOpenQueue)}
          <View
            style={{
              borderRadius: 16,
              overflow: "hidden",
              backgroundColor: p.surface,
              borderWidth: 0,
              borderColor: p.border,
            }}
          >
            {queues.map(({ channel, tasks }, index) => {
              const awaiting = tasks.filter((task) => task.preparedAt).length;
              return (
                <Pressable
                  key={channel.id}
                  accessibilityRole="button"
                  onPress={() => onOpenQueue(channel.id)}
                  style={({ pressed }) => ({
                    minHeight: 62,
                    paddingHorizontal: 14,
                    paddingVertical: 14,
                    borderTopWidth: index ? 1 : 0,
                    borderColor: p.dark ? "#3d494766" : "#bcc9c666",
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 12,
                    opacity: pressed ? 0.72 : 1,
                  })}
                >
                  <View
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 18,
                      backgroundColor: p.tint,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {avatarSources?.[channel.id] ? (
                      <Image
                        source={avatarSources[channel.id]}
                        style={{ width: 36, height: 36, borderRadius: 18 }}
                      />
                    ) : (
                      <Text style={{ color: p.accent, fontSize: 13 }}>
                        {channel.name.slice(0, 1).toUpperCase()}
                      </Text>
                    )}
                  </View>
                  <View style={{ flex: 1, gap: 3 }}>
                    <Text
                      numberOfLines={1}
                      style={{
                        color: p.text,
                        fontSize: 13,
                        lineHeight: 18,
                        fontWeight: "600",
                      }}
                    >
                      {channel.username || channel.name} · {channel.platform}
                    </Text>
                    <Text style={{ color: p.muted, fontSize: 12 }}>
                      {awaiting > 0 ? (
                        `${awaiting} ${p.t("awaiting confirmation")}`
                      ) : (
                        <>
                          {tasks.filter((task) => !task.preparedAt).length}{" "}
                          {p.t("Ready")}
                          {tasks[0].scheduledAt
                            ? ` · ${new Intl.DateTimeFormat(p.language === "vi" ? "vi-VN" : "en-US", { hour: "2-digit", minute: "2-digit" }).format(new Date(tasks[0].scheduledAt))}`
                            : ""}
                        </>
                      )}
                    </Text>
                  </View>
                  <View
                    style={{
                      paddingHorizontal: 9,
                      paddingVertical: 4,
                      borderRadius: 12,
                      backgroundColor:
                        awaiting > 0
                          ? p.dark
                            ? "#d27956"
                            : "#b05e3d"
                          : p.secondaryContainer,
                    }}
                  >
                    <Text
                      style={{
                        color:
                          awaiting > 0
                            ? p.dark
                              ? "#390e00"
                              : "#fffbff"
                            : p.onSecondaryContainer,
                        fontSize: 11,
                        fontVariant: ["tabular-nums"],
                      }}
                    >
                      {awaiting > 0
                        ? p.t("CONFIRM")
                        : `${tasks.length} ${p.t("queued")}`}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      <View style={{ gap: 8 }}>
        {sectionHeader("Quick MediaTools", "More", onQuickActions)}
        <View style={{ flexDirection: "row", gap: 8 }}>
          {[
            {
              label: "Cut video",
              icon: "content_cut" as const,
              action: onStudio,
            },
            {
              label: "Re-export",
              icon: "tune" as const,
              action: onStudio,
            },
            {
              label: "Import media",
              icon: "add_photo_alternate" as const,
              action: onImport,
            },
          ].map((item) => (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              onPress={item.action}
              style={({ pressed }) => ({
                flex: 1,
                minWidth: 0,
                minHeight: 66,
                padding: 12,
                gap: 8,
                justifyContent: "center",
                borderRadius: 16,
                backgroundColor: p.surface,
                borderWidth: 0,
                borderColor: p.border,
                opacity: pressed ? 0.72 : 1,
              })}
            >
              <Ionicons name={item.icon} size={20} color={p.accent} />
              <Text
                numberOfLines={2}
                style={{ color: p.text, fontSize: 12, fontWeight: "600" }}
              >
                {p.t(item.label)}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}
