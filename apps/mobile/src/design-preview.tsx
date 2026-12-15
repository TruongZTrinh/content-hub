import { PublishingScreen } from "./publishing-screen";
import { StitchActionSheet } from "./stitch-action-sheet";
import { useMemo, useState } from "react";
import {
  ScrollView,
  View,
  StatusBar,
  FlatList,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  channelSchema,
  contentSchema,
  emptyLibrary,
  type PublishingTask,
} from "@content/core";
import { CreatorWorkspaceHome } from "./creator-workspace-home";
import { BottomNav } from "./bottom-nav";
import { StitchTopBar, StitchText, StitchFontScaling } from "./stitch";
import { usePalette } from "./ui";
import { LibraryToolbar } from "./library-toolbar";
import { LibraryContentCard } from "./library-content-card";

// Development-only, in-memory fixtures for matching native and HTML captures.
// This screen never opens or writes the application's library or preferences.
export function HomeDesignPreview({
  screen = "home",
}: {
  screen?: "home" | "library" | "publishing";
}) {
  const base = usePalette();
  const [dark, setDark] = useState(false);
  const [action, setAction] = useState("");
  const [grid, setGrid] = useState(true);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [selecting, setSelecting] = useState(false);
  const [queueChannel, setQueueChannel] = useState("all");
  const [queuePanel, setQueuePanel] = useState("queue");
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const { width } = useWindowDimensions();
  const p = {
    ...base,
    dark,
    language: "en",
    t: (value: string) => value,
    bg: dark ? "#0f1413" : "#f5faf8",
    surface: dark ? "#171d1c" : "#ffffff",
    surfaceLow: dark ? "#1b2120" : "#f0f5f2",
    text: dark ? "#dee4e1" : "#171d1c",
    muted: dark ? "#bcc9c6" : "#3d4947",
    accent: dark ? "#6bd8cb" : "#00685f",
    secondary: dark ? "#8bd6b6" : "#1b6b51",
    onAccent: dark ? "#003732" : "#ffffff",
    secondaryContainer: dark ? "#005c43" : "#a6f2d1",
    onSecondaryContainer: dark ? "#87d2b2" : "#237157",
    tertiary: dark ? "#ffb59a" : "#924628",
    border: dark ? "#3d4947" : "#bcc9c6",
    setTheme: () => setDark(!dark),
    setLanguage: () => setAction("Language control"),
  };
  const data = useMemo(() => {
    const now = new Date();
    const stamp = now.toISOString();
    const schedule = (hour: number, minute: number) => {
      const value = new Date(now);
      value.setHours(hour, minute, 0, 0);
      return value.toISOString();
    };
    const contents = Array.from({ length: 9 }, (_, index) =>
      contentSchema.parse({
        id: `preview-${index}`,
        title:
          index === 0
            ? "Valorant_Clutch_Lotus.mp4"
            : index === 1
              ? "Góc làm việc TPT 2026"
              : `Preview ${index}`,
        sourceFileName: index === 1 ? "workspace.jpg" : "highlight.mp4",
        mediaAssetId: "",
        thumbnailId: "",
        caption:
          index < 6
            ? "Tối giản nhưng đủ lực: màn hình ultrawide + phím custom cho workflow dựng clip."
            : "",
        hashtags: [],
        status: index < 6 ? "ready" : "draft",
        duration: index === 0 ? 258 : 0,
        assets:
          index === 1
            ? [0, 1, 2, 3].map((slide) => ({
                id: `fixture-${slide}`,
                filename: `${slide}.jpg`,
                mimeType: "image/jpeg",
              }))
            : [],
        attribution: index === 1 ? "@tpt.tech" : "@tpt.gaming",
        hash: "synthetic",
        createdAt: stamp,
        updatedAt: new Date(now.getTime() - 120000).toISOString(),
        version: 1,
      }),
    );
    const channels = [
      channelSchema.parse({
        id: "gaming",
        name: "TPT Gaming",
        username: "@tpt.gaming",
        platform: "TikTok",
      }),
      channelSchema.parse({
        id: "tech",
        name: "TPT Tech",
        username: "@tpt.tech",
        platform: "Instagram",
      }),
    ];
    const tasks: PublishingTask[] = [
      {
        id: "tech-next",
        preparedAt: stamp,
        contentId: "preview-1",
        channelId: "tech",
        status: "scheduled",
        scheduledAt: schedule(19, 30),
      },
      {
        id: "gaming-next",
        contentId: "preview-0",
        channelId: "gaming",
        status: "scheduled",
        scheduledAt: schedule(20, 0),
      },
      {
        id: "gaming-later",
        contentId: "preview-2",
        channelId: "gaming",
        status: "scheduled",
        scheduledAt: schedule(21, 0),
      },
      {
        id: "history-3",
        contentId: "preview-3",
        channelId: "gaming",
        status: "published",
        publishedAt: stamp,
      },
      {
        id: "history-4",
        contentId: "preview-4",
        channelId: "tech",
        status: "published",
        publishedAt: stamp,
      },
    ];
    return { ...emptyLibrary(), contents, channels, tasks };
  }, []);
  const libraryItems = [
    {
      ...data.contents[0],
      title: "Valorant_Clutch_Cut.mp4",
      duration: 164,
      height: 1080,
    },
    data.contents[1],
    {
      ...data.contents[2],
      title: "Saigon_Night_Vlog.mp4",
      duration: 58,
      attribution: "@tpt.vlog",
      status: "draft" as const,
    },
    {
      ...data.contents[3],
      title: "Sony_ZV_Mic_Test.jpg",
      sourceFileName: "camera.jpg",
      duration: 0,
      attribution: "@tpt.tech",
      status: "draft" as const,
    },
  ].filter(
    (item) =>
      [item.title, item.sourceFileName, item.caption, item.attribution]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (category === "all" ||
        (category === "prepared" && item.status === "ready") ||
        (category === "carousels" && item.assets.length > 1) ||
        (category === "videos" && /mp4$/i.test(item.sourceFileName))),
  );
  const publishingData = {
    ...data,
    tasks: [
      { ...data.tasks[1], preparedAt: new Date().toISOString() },
      { ...data.tasks[0], preparedAt: undefined },
      ...Array.from({ length: 14 }, (_, index) => ({
        ...data.tasks[3],
        id: `published-${index}`,
      })),
    ],
  };
  return (
    <StitchFontScaling.Provider value={false}>
      <SafeAreaView
        edges={["top", "left", "right"]}
        style={{ flex: 1, backgroundColor: p.bg }}
      >
        <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
        <StitchTopBar
          p={p}
          title={
            screen === "library"
              ? "Content Library"
              : screen === "publishing"
                ? "Publishing"
                : "Content Hub"
          }
          subtitle={
            screen === "library"
              ? "7 ASSETS · 4 PACKAGES"
              : screen === "publishing"
                ? "MULTI-ACCOUNT QUEUE"
                : "TPT WORKSPACE"
          }
          onViewChange={screen === "library" ? () => setGrid(!grid) : undefined}
          grid={grid}
          action={
            screen === "publishing"
              ? {
                  label: "Switcher",
                  icon: "swap_horiz",
                  onPress: () => setSwitcherOpen(true),
                }
              : undefined
          }
          onSettings={() => setAction("Settings")}
        />
        {screen === "library" ? (
          <FlatList
            key={grid ? "grid" : "list"}
            numColumns={grid ? 2 : 1}
            columnWrapperStyle={grid ? { gap: 12 } : undefined}
            data={libraryItems}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 8,
              paddingBottom: 112,
              gap: 12,
            }}
            ListHeaderComponent={
              <View style={{ marginBottom: 4 }}>
                <LibraryToolbar
                  p={p}
                  query={query}
                  onQueryChange={setQuery}
                  category={category}
                  onCategoryChange={setCategory}
                  inboxCount={13}
                  inboxOpen={false}
                  onInbox={() => setAction("Inbox")}
                />
              </View>
            }
            renderItem={({ item, index }) => (
              <LibraryContentCard
                c={item}
                p={p}
                grid={grid}
                gridWidth={(width - 44) / 2}
                selecting={selecting}
                selected={selected.includes(item.id)}
                channels={[]}
                onSelect={() =>
                  setSelected((ids) =>
                    ids.includes(item.id)
                      ? ids.filter((id) => id !== item.id)
                      : [...ids, item.id],
                  )
                }
                onStartSelection={() => {
                  setSelecting(true);
                  setSelected([item.id]);
                }}
                onDetails={() => setAction("Details")}
                onShare={() => setAction("Share")}
                onDelete={() => setAction("Delete confirmation")}
                previewSource={
                  [
                    require("../assets/design-preview/home-0.png"),
                    require("../assets/design-preview/home-1.png"),
                    require("../assets/design-preview/home-2.png"),
                    require("../assets/design-preview/home-3.png"),
                  ][index]
                }
              />
            )}
          />
        ) : screen === "publishing" ? (
          <PublishingScreen
            p={p}
            data={publishingData}
            avatarSources={{
              gaming: require("../assets/design-preview/home-2.png"),
              tech: require("../assets/design-preview/home-3.png"),
            }}
            channel={queueChannel}
            onChannel={setQueueChannel}
            panel={queuePanel}
            onPanel={setQueuePanel}
            busy={false}
            previewSources={{
              "preview-0": require("../assets/design-preview/home-0.png"),
              "preview-1": require("../assets/design-preview/home-1.png"),
            }}
            onCopy={() => setAction("Copy caption")}
            onShare={() => setAction("Share media")}
            onConfirm={() => setAction("Confirm publication")}
            onDetails={() => setAction("Details")}
            onOpenAccount={() => setAction("Open account")}
          />
        ) : (
          <ScrollView
            contentContainerStyle={{
              paddingHorizontal: 16,
              paddingTop: 8,
              paddingBottom: 112,
            }}
          >
            <CreatorWorkspaceHome
              p={p}
              data={data}
              recentItems={[data.contents[0]]}
              openTasks={data.tasks.filter(
                (task) => task.status === "scheduled",
              )}
              avatarSources={{
                gaming: require("../assets/design-preview/home-2.png"),
                tech: require("../assets/design-preview/home-3.png"),
              }}
              previewSources={{
                "preview-0": require("../assets/design-preview/home-0.png"),
                "preview-1": require("../assets/design-preview/home-1.png"),
              }}
              onOpenLibrary={(status) => setAction(status ?? "Library")}
              onOpenQueue={(channel) => setAction(channel ?? "Publishing")}
              onInbox={() => setAction("Inbox")}
              onEdit={() => setAction("Details")}
              onImport={() => setAction("Import")}
              onStudio={() => setAction("Media Studio")}
              onQuickActions={() => setAction("Quick Actions")}
            />
            {action !== "" && (
              <StitchText
                accessibilityLiveRegion="polite"
                style={{ color: p.text }}
              >
                {action}
              </StitchText>
            )}
          </ScrollView>
        )}
        <BottomNav
          p={p}
          value={screen === "publishing" ? "queue" : screen}
          items={[
            { id: "home", label: "Home", icon: "home-outline" },
            { id: "library", label: "Library", icon: "albums-outline" },
            { id: "queue", label: "Publishing", icon: "send-outline" },
            { id: "channels", label: "Accounts", icon: "people-outline" },
          ]}
          onChange={setAction}
          onQuickAction={() => setAction("Quick Actions")}
        />
        {switcherOpen && (
          <StitchActionSheet
            p={p}
            title="Quick Account Switcher"
            description="Switch accounts in the destination app and verify the active account before posting."
            onClose={() => setSwitcherOpen(false)}
            actions={data.channels.map((channel) => ({
              label: channel.username,
              icon: "manage_accounts",
              onPress: () => setAction("Open account"),
            }))}
          />
        )}
      </SafeAreaView>
    </StitchFontScaling.Provider>
  );
}
