import { useState } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import * as Crypto from "expo-crypto";
import type { Library } from "@content/core";
import { inboxBridge } from "./inbox";
import { Btn, Card, Chips, Heading, type Palette } from "./ui";

export function InboxSources({
  library,
  p,
  busy,
  save,
  scan,
  execute,
  pickMedia,
  initialExpanded = false,
}: {
  library: Library;
  p: Palette;
  busy: boolean;
  save: (d: Library) => Promise<void>;
  scan: () => Promise<void>;
  execute: (fn: () => Promise<void>) => Promise<void>;
  pickMedia: () => Promise<void>;
  initialExpanded?: boolean;
}) {
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  const [expanded, setExpanded] = useState(initialExpanded);
  const [showSetup, setShowSetup] = useState(initialExpanded);
  async function action(fn: () => Promise<void>) {
    setWorking(true);
    setError("");
    try {
      await execute(fn);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Try again.");
    } finally {
      setWorking(false);
    }
  }
  return (
    <Card p={p}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={p.t("Inbox sources")}
        accessibilityHint={p.t("Connect folders or choose media")}
        accessibilityState={{ expanded: showSetup }}
        onPress={() => setShowSetup(!showSetup)}
        style={({ pressed }) => ({
          flexDirection: "row",
          alignItems: "center",
          gap: 12,
          minHeight: 48,
          opacity: pressed ? 0.7 : 1,
        })}
      >
        <View
          style={{ backgroundColor: p.tint, borderRadius: 12, padding: 10 }}
        >
          <Ionicons name="folder-open-outline" size={21} color={p.accent} />
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Text style={{ color: p.text, fontSize: 15, fontWeight: "700" }}>
            {p.t("Inbox sources")}
          </Text>
          <Text style={{ color: p.muted, fontSize: 13 }}>
            {library.sources.length
              ? `${library.sources.length} ${p.t("connected folders")}`
              : p.t("Connect folders or choose media")}
          </Text>
        </View>
        <Ionicons
          name={showSetup ? "chevron-up" : "chevron-down"}
          size={18}
          color={p.muted}
        />
      </Pressable>
      {showSetup && (
        <>
          <Text style={{ color: p.muted }}>
            {p.t(
              "Selected folders scan when you open or return to Content Hub. Originals stay in place.",
            )}
          </Text>
          {!inboxBridge ? (
            <Text style={{ color: p.muted }}>
              {p.t(
                "Rebuild the Android app to enable persistent folder access. File import remains available.",
              )}
            </Text>
          ) : (
            <>
              <Btn
                p={p}
                disabled={busy || working}
                onPress={() =>
                  void action(async () => {
                    const picked = await inboxBridge!.pickFolder();
                    if (!picked) return;
                    if (library.sources.some((s) => s.uri === picked.uri))
                      throw Error("This folder is already connected.");
                    await save({
                      ...library,
                      sources: [
                        ...library.sources,
                        {
                          ...picked,
                          id: Crypto.randomUUID(),
                          channelId: "",
                          files: [],
                          lastScan: "",
                          error: "",
                        },
                      ],
                    });
                  })
                }
              >
                Connect folder
              </Btn>
              <Btn p={p} disabled={busy || working} onPress={() => void scan()}>
                Scan now
              </Btn>
            </>
          )}
          <Btn
            p={p}
            disabled={busy || working}
            onPress={() => void pickMedia()}
          >
            Choose photos & videos
          </Btn>
          {!!library.sources.length && (
            <Btn p={p} onPress={() => setExpanded(!expanded)}>
              {expanded
                ? "Hide sources"
                : `Manage sources (${library.sources.length})`}
            </Btn>
          )}
          {expanded &&
            library.sources.map((source) => (
              <Card p={p} key={source.id}>
                <Heading p={p}>{source.name}</Heading>
                <Text style={{ color: p.muted }}>
                  {source.lastScan
                    ? new Intl.DateTimeFormat(undefined, {
                        dateStyle: "short",
                        timeStyle: "short",
                      }).format(new Date(source.lastScan))
                    : p.t("Not scanned yet")}
                </Text>
                {!!source.error && (
                  <Text accessibilityRole="alert" style={{ color: p.danger }}>
                    {p.t(source.error)}
                  </Text>
                )}
                {inboxBridge && (!source.uri || !!source.error) && (
                  <Btn
                    p={p}
                    disabled={busy || working}
                    onPress={() =>
                      void action(async () => {
                        const picked = await inboxBridge!.pickFolder();
                        if (!picked) return;
                        if (
                          library.sources.some(
                            (s) => s.id !== source.id && s.uri === picked.uri,
                          )
                        )
                          throw Error("This folder is already connected.");
                        try {
                          await save({
                            ...library,
                            sources: library.sources.map((s) =>
                              s.id === source.id
                                ? {
                                    ...s,
                                    ...picked,
                                    files: [],
                                    lastScan: "",
                                    error: "",
                                  }
                                : s,
                            ),
                          });
                        } catch (error) {
                          if (picked.uri !== source.uri)
                            await inboxBridge!.releaseFolder(picked.uri);
                          throw error;
                        }
                        if (
                          source.uri.startsWith("content:") &&
                          source.uri !== picked.uri
                        )
                          await inboxBridge!.releaseFolder(source.uri);
                      })
                    }
                  >
                    {p.t("Reconnect folder")}
                  </Btn>
                )}
                <Chips
                  p={p}
                  value={source.channelId}
                  items={[
                    { id: "", label: "Suggest from rules" },
                    ...library.channels.map((c) => ({
                      id: c.id,
                      label: c.name,
                    })),
                  ]}
                  onChange={(id) =>
                    void action(() =>
                      save({
                        ...library,
                        sources: library.sources.map((s) =>
                          s.id === source.id ? { ...s, channelId: id } : s,
                        ),
                      }),
                    )
                  }
                />
                {source.files
                  .filter((f) => f.error)
                  .slice(0, 10)
                  .map((f) => (
                    <Text key={f.uri} style={{ color: p.danger }}>
                      {f.name}: {f.error}
                    </Text>
                  ))}
                <Btn
                  p={p}
                  disabled={busy || working}
                  danger
                  onPress={() =>
                    Alert.alert(
                      p.t("Disconnect folder?"),
                      p.t(
                        "Imported content and publishing history will be kept.",
                      ),
                      [
                        { text: p.t("Cancel"), style: "cancel" },
                        {
                          text: p.t("Disconnect"),
                          onPress: () =>
                            void action(async () => {
                              await save({
                                ...library,
                                sources: library.sources.filter(
                                  (s) => s.id !== source.id,
                                ),
                              });
                              if (source.uri.startsWith("content:"))
                                await inboxBridge?.releaseFolder(source.uri);
                            }),
                        },
                      ],
                    )
                  }
                >
                  Disconnect
                </Btn>
              </Card>
            ))}
          {!!error && (
            <Text accessibilityRole="alert" style={{ color: p.danger }}>
              {error}
            </Text>
          )}
        </>
      )}
    </Card>
  );
}
