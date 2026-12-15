import { StitchText as Text, stitch } from "./stitch";
import {
  Pressable,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ContentItem } from "@content/core";
import type { Palette } from "./ui";
import { LibraryPreview } from "./library-preview";
import { processedVideo } from "./processed-video";

export function LibraryContentCard({
  c,
  p,
  selecting,
  selected,
  channels,
  onSelect,
  onDetails,
  onShare,
  onDelete,
  disabled = false,
  onStartSelection,
  grid = false,
  gridWidth,
  previewSource,
}: {
  c: ContentItem;
  p: Palette;
  selecting: boolean;
  selected: boolean;
  channels: string[];
  onSelect: () => void;
  onDetails: () => void;
  onShare: () => void;
  onDelete: () => void;
  disabled?: boolean;
  onStartSelection?: () => void;
  grid?: boolean;
  gridWidth?: number;
  previewSource?: ImageSourcePropType;
}) {
  const processed = processedVideo(c);
  const title = processed ? p.t(processed.title) : c.title;
  const activate = selecting ? onSelect : onDetails;
  const credit = c.attribution.trim() || channels[0];
  const prepared = c.status === "ready";
  const status = prepared
    ? c.assets.length > 1
      ? "Ready"
      : "Prepared"
    : c.status === "draft"
      ? "Draft"
      : "Archived";
  const video = /\.(mp4|mov)$/i.test(c.sourceFileName);
  const shareLabel = c.caption.trim()
    ? "Copy & share"
    : video
      ? "Share video"
      : "Share media";
  return (
    <View
      style={[
        s.row,
        grid && {
          flexDirection: "column",
          alignItems: "stretch",
          flex: 1,
          ...(gridWidth ? { flex: 0, width: gridWidth } : {}),
          padding: 0,
          paddingVertical: 0,
          paddingLeft: 0,
          paddingRight: 0,
          gap: 0,
          overflow: "hidden",
          boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
        },
        {
          backgroundColor:
            selected && selecting
              ? p.tint
              : grid && p.dark
                ? stitch.colors.dark.card
                : p.surface,
          borderColor: selected && selecting ? p.accent : p.border,
        },
      ]}
    >
      <LibraryPreview
        compact={!grid}
        hero={grid}
        tile={grid}
        source={previewSource}
        content={c}
        title={title}
        p={p}
        onPress={activate}
        onLongPress={onStartSelection}
      />
      <Pressable
        onPress={activate}
        onLongPress={onStartSelection}
        accessibilityRole="button"
        accessibilityLabel={
          grid && !processed
            ? [`${p.t("Details")}: ${title}`, credit, p.t(status)]
                .filter(Boolean)
                .join(", ")
            : `${p.t("Details")}: ${title}`
        }
        style={({ pressed }) => [
          s.content,
          grid && s.tileContent,
          pressed && s.pressed,
        ]}
      >
        <Text
          style={[
            s.title,
            grid && { fontSize: 13, lineHeight: 18 },
            { color: p.text },
          ]}
          numberOfLines={grid ? 1 : 2}
        >
          {title}
        </Text>
        {grid && !processed ? (
          <View style={s.tileMetadata}>
            <Text
              style={[s.credit, { color: prepared ? p.accent : p.muted }]}
              numberOfLines={1}
            >
              {credit}
            </Text>
            <Text
              style={[
                s.status,
                {
                  backgroundColor: prepared
                    ? p.secondaryContainer
                    : p.dark
                      ? "#303635"
                      : "#dee4e1",
                  color: prepared ? p.onSecondaryContainer : p.muted,
                },
              ]}
            >
              {p.t(status)}
            </Text>
          </View>
        ) : (
          <Text
            style={[s.metadata, { color: processed ? p.accent : p.muted }]}
            numberOfLines={1}
          >
            {processed
              ? p.t("Processed video")
              : [p.t(c.status), ...channels].join(" · ")}
          </Text>
        )}
        {processed && (
          <Text style={[s.metadata, { color: p.muted }]} numberOfLines={1}>
            {p.t(processed.quality)}
            {c.fileSize > 0 ? ` · ${(c.fileSize / 1048576).toFixed(1)} MB` : ""}
          </Text>
        )}
      </Pressable>
      {(!grid || selecting) && (
        <View
          style={[
            s.actions,
            grid && {
              flexDirection: "row",
              width: "100%",
              minHeight: 48,
              justifyContent: "space-between",
              paddingHorizontal: 6,
            },
          ]}
        >
          <Pressable
            accessibilityRole={selecting ? "checkbox" : "button"}
            disabled={disabled}
            accessibilityState={selecting ? { checked: selected } : undefined}
            accessibilityLabel={
              selecting
                ? `${p.t(selected ? "Selected" : "Select")}: ${title}`
                : `${p.t(shareLabel)}: ${title}`
            }
            onPress={selecting ? onSelect : onShare}
            style={({ pressed }) => [s.action, pressed && s.pressed]}
          >
            <Ionicons
              name={
                selecting
                  ? selected
                    ? "checkbox"
                    : "square-outline"
                  : "share-outline"
              }
              size={23}
              color={p.accent}
            />
          </Pressable>
          {!selecting && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${p.t("Delete from library")}: ${title}`}
              disabled={disabled}
              onPress={onDelete}
              style={({ pressed }) => [
                s.action,
                (pressed || disabled) && s.pressed,
              ]}
            >
              <Ionicons name="trash-outline" size={21} color={p.danger} />
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}
const s = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 8,
    paddingLeft: 12,
    paddingRight: 4,
    borderWidth: 0,
    borderRadius: 16,
  },
  content: {
    flex: 1,
    minWidth: 0,
    minHeight: 72,
    justifyContent: "center",
    gap: 4,
  },
  title: { fontSize: 14, lineHeight: 20, fontWeight: "600", letterSpacing: 0 },
  tileContent: {
    flex: 0,
    minHeight: 60,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  tileMetadata: { flexDirection: "row", alignItems: "center", gap: 4 },
  credit: {
    flex: 1,
    minWidth: 0,
    fontFamily: "monospace",
    fontSize: 11,
    lineHeight: 14,
  },
  status: {
    flexShrink: 1,
    overflow: "hidden",
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 2,
    fontSize: 11,
    lineHeight: 14,
    fontWeight: "500",
  },
  metadata: { fontSize: 12, lineHeight: 17 },
  action: {
    width: 48,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  actions: {
    width: 48,
    minHeight: 96,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.6 },
});
