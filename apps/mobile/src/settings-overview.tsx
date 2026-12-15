import { useRef, type RefObject } from "react";
import { Pressable, View } from "react-native";
import type { Library } from "@content/core";
import type { Palette } from "./ui";
import { StitchIcon, StitchText, stitch } from "./stitch";

export type SettingsSection =
  | "sources"
  | "rules"
  | "templates"
  | "storage"
  | "processing"
  | "backup"
  | "appearance"
  | "privacy";
type Row = {
  id: SettingsSection;
  title: string;
  detail?: string;
  mono?: boolean;
  icon: string;
  secondary?: boolean;
};

function SettingsRow({
  p,
  row,
  index,
  onOpen,
}: {
  p: Palette;
  row: Row;
  index: number;
  onOpen: (section: SettingsSection, origin: RefObject<View | null>) => void;
}) {
  const origin = useRef<View>(null);
  return (
    <Pressable
      ref={origin}
      accessibilityRole="button"
      onPress={() => onOpen(row.id, origin)}
      style={({ pressed }) => ({
        padding: 14,
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        borderTopWidth: index ? 1 : 0,
        borderTopColor: p.dark ? "#3d494766" : "#bcc9c666",
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <StitchIcon
        name={row.icon}
        size={20}
        color={
          row.secondary
            ? p.secondary
            : row.id === "privacy"
              ? p.muted
              : p.accent
        }
      />
      <View style={{ flex: 1, minWidth: 0 }}>
        <StitchText style={[stitch.type.cardTitle, { color: p.text }]}>
          {p.t(row.title)}
        </StitchText>
        {row.detail && (
          <StitchText
            style={[
              row.mono ? stitch.type.mono : stitch.type.small,
              { color: p.muted },
            ]}
          >
            {row.detail}
          </StitchText>
        )}
      </View>
      {row.id === "appearance" ? (
        <StitchText
          style={[
            stitch.type.mono,
            {
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 999,
              overflow: "hidden",
              backgroundColor: p.secondaryContainer,
              color: p.onSecondaryContainer,
            },
          ]}
        >
          EN / Tiếng Việt
        </StitchText>
      ) : (
        <StitchIcon name="chevron_right" size={18} color={p.muted} />
      )}
    </Pressable>
  );
}

export function SettingsOverview({
  p,
  data,
  onOpen,
}: {
  p: Palette;
  data: Library;
  onOpen: (section: SettingsSection, origin: RefObject<View | null>) => void;
}) {
  const rules = data.channels.reduce(
    (count, channel) =>
      count + channel.keywords.length + channel.folderMappings.length,
    0,
  );
  const groups: { title: string; rows: Row[] }[] = [
    {
      title: "Automation & Sources",
      rows: [
        {
          id: "sources",
          title: "Watched Folders",
          detail: `${data.sources.length} ${p.t("folders connected")}`,
          mono: true,
          icon: "folder_managed",
        },
        {
          id: "rules",
          title: "Channel Classification Rules",
          detail: `${data.channels.length} ${p.t("Channels")} · ${rules} ${p.t("rules")}`,
          icon: "rule",
          secondary: true,
        },
        {
          id: "templates",
          title: "Publishing Templates",
          detail: `${data.templates.length} ${p.t("templates")}`,
          icon: "article",
        },
      ],
    },
    {
      title: "Media Storage & Processing",
      rows: [
        {
          id: "storage",
          title: "Storage & Export Destinations",
          detail: `${data.contents.length} ${p.t("items in your library")}`,
          mono: true,
          icon: "hard_drive",
        },
        {
          id: "processing",
          title: "Processing Preferences",
          detail: p.t("Choose settings for your next export"),
          icon: "tune",
          secondary: true,
        },
        {
          id: "backup",
          title: "Backup & Restoration",
          detail: p.t("Export rules, templates & queues"),
          icon: "backup",
        },
      ],
    },
    {
      title: "Appearance & Privacy",
      rows: [
        { id: "appearance", title: "Language", icon: "translate" },
        {
          id: "privacy",
          title: "Privacy & Android Permissions",
          detail: p.t("Documents are parsed on this device."),
          icon: "shield",
        },
      ],
    },
  ];
  return (
    <View style={{ gap: 20 }}>
      {groups.map((group) => (
        <View key={group.title} style={{ gap: 8 }}>
          <StitchText
            accessibilityRole="header"
            style={[
              stitch.type.cardTitle,
              { color: p.muted, paddingHorizontal: 4 },
            ]}
          >
            {p.t(group.title)}
          </StitchText>
          <View
            style={{
              borderRadius: 16,
              overflow: "hidden",
              backgroundColor: p.dark
                ? stitch.colors.dark.card
                : stitch.colors.light.card,
              boxShadow: "0px 1px 2px rgba(0,0,0,0.05)",
            }}
          >
            {group.rows.map((row, index) => (
              <SettingsRow
                key={row.id}
                p={p}
                row={row}
                index={index}
                onOpen={onOpen}
              />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}
