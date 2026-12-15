import { useEffect, useState } from "react";
import { AppState, Text, View } from "react-native";
import { useVideoPlayer, VideoView, type VideoPlayerStatus } from "expo-video";
import type { Palette } from "./ui";

export function VideoPreview({
  uri,
  p,
  compact = false,
}: {
  uri: string;
  p: Palette;
  compact?: boolean;
}) {
  const player = useVideoPlayer(uri);
  const [status, setStatus] = useState<VideoPlayerStatus>(player.status);
  useEffect(() => {
    setStatus(player.status);
    const listener = player.addListener("statusChange", ({ status }) =>
      setStatus(status),
    );
    const background = AppState.addEventListener("change", (state) => {
      if (state !== "active") player.pause();
    });
    return () => {
      listener.remove();
      background.remove();
    };
  }, [player]);
  return (
    <View style={{ gap: 7 }}>
      <VideoView
        player={player}
        nativeControls
        contentFit="contain"
        fullscreenOptions={{ enable: true }}
        accessibilityLabel={p.t("Video preview")}
        style={{
          width: "100%",
          aspectRatio: 16 / 9,
          maxHeight: compact ? 180 : undefined,
          borderRadius: 14,
          backgroundColor: "#000000",
        }}
      />
      {(status === "loading" || status === "idle") && (
        <Text accessibilityLiveRegion="polite" style={{ color: p.muted }}>
          {p.t("Loading video preview…")}
        </Text>
      )}
      {status === "error" && (
        <Text accessibilityRole="alert" style={{ color: p.danger }}>
          {p.t(
            "Unable to play this video. Check that the file is available on this device.",
          )}
        </Text>
      )}
    </View>
  );
}
