import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  View,
  type ImageSourcePropType,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import type { ContentItem } from "@content/core";
import type { Palette } from "./ui";
import { managedMediaUri } from "./managed-media";
import { videoThumbnail } from "./video-thumbnail";
import { StitchText as Text } from "./stitch";

export function LibraryPreview({
  content,
  title,
  onPress,
  onLongPress,
  p,
  compact = false,
  hero = false,
  tile = false,
  size = 76,
  source,
}: {
  content: ContentItem;
  title: string;
  onPress: () => void;
  onLongPress?: () => void;
  p: Palette;
  compact?: boolean;
  hero?: boolean;
  tile?: boolean;
  size?: number;
  source?: ImageSourcePropType;
}) {
  const video = /\.(mp4|mov)$/i.test(content.sourceFileName);
  const provided =
    managedMediaUri(content.thumbnailId) ??
    (!video ? managedMediaUri(content.mediaAssetId) : undefined) ??
    "";
  const seconds = Math.floor(content.duration);
  const duration = [Math.floor(seconds / 60), seconds % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
  const [image, setImage] = useState(provided);
  const [broken, setBroken] = useState(false);
  const [loading, setLoading] = useState(false);
  const imageSource =
    source && !broken ? source : image ? { uri: image } : undefined;
  useEffect(() => {
    setImage(provided);
    setBroken(false);
  }, [provided, content.mediaAssetId, source]);
  useEffect(() => {
    if ((source && !broken) || !video || (provided && !broken)) return;
    let active = true;
    setLoading(true);
    void videoThumbnail(content.mediaAssetId)
      .then((uri) => {
        if (active) setImage(uri);
      })
      .catch(() => {
        if (active) setImage("");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [video, provided, broken, content.mediaAssetId, source]);
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={`${p.t(video ? "Preview video" : "View photo")}: ${title}`}
      style={({ pressed }) => ({
        position: "relative",
        width: compact ? size : "100%",
        height: tile ? 112 : hero ? 128 : compact ? size : undefined,
        flexShrink: 0,
        aspectRatio: hero ? undefined : compact ? 1 : 16 / 9,
        backgroundColor: p.tint,
        borderRadius: tile ? 0 : 12,
        overflow: "hidden",
        alignItems: "center",
        justifyContent: "center",
        opacity: pressed ? 0.8 : 1,
      })}
    >
      {imageSource ? (
        <Image
          source={imageSource}
          resizeMode="cover"
          style={{ width: "100%", height: "100%" }}
          accessible={false}
          onError={() => {
            setImage("");
            setBroken(true);
          }}
        />
      ) : loading ? (
        <ActivityIndicator color={p.accent} />
      ) : (
        <View style={{ alignItems: "center", gap: 8 }}>
          <Ionicons
            name={video ? "videocam-outline" : "image-outline"}
            size={28}
            color={p.accent}
          />
          {!compact && (
            <Text style={{ color: p.accent, fontSize: 13 }}>
              {p.t(video ? "Tap to preview" : "View photo")}
            </Text>
          )}
        </View>
      )}
      {tile && imageSource && (
        <>
          <View
            pointerEvents="none"
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 48,
              experimental_backgroundImage:
                "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
            }}
          />
          {video && content.height > 0 && (
            <Text
              style={[badge, { top: 8, right: 8, backgroundColor: "#000b" }]}
            >
              {`${content.height}p`}
            </Text>
          )}
          {video && content.duration > 0 && (
            <Text
              style={[
                badge,
                {
                  bottom: 8,
                  left: 8,
                  backgroundColor:
                    content.status === "ready" ? "#00685fe6" : "#000c",
                },
              ]}
            >
              {duration}
            </Text>
          )}
          {!video && content.assets.length > 1 && (
            <Text
              style={[badge, { bottom: 8, left: 8, backgroundColor: "#000c" }]}
            >
              {content.assets.length} {p.t("slides")}
            </Text>
          )}
        </>
      )}
      {video && image !== "" && !hero && (
        <View
          style={{
            position: "absolute",
            bottom: compact ? 4 : 12,
            right: compact ? 4 : 12,
            width: compact ? 22 : 40,
            height: compact ? 22 : 40,
            borderRadius: compact ? 11 : 20,
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "rgba(0,0,0,0.65)",
          }}
        >
          <Ionicons name="play" size={compact ? 11 : 18} color="#fff" />
        </View>
      )}
    </Pressable>
  );
}

const badge = {
  position: "absolute",
  color: "#fff",
  fontFamily: "monospace",
  fontSize: 11,
  lineHeight: 14,
  fontWeight: "600",
  paddingHorizontal: 6,
  paddingVertical: 2,
  borderRadius: 999,
  overflow: "hidden",
} as const;
