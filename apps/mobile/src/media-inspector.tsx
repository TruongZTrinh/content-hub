import { useState } from "react";
import { Text, View } from "react-native";
import type { MediaInspection } from "@content/core/media-engine";
import { inspectNative, nativeMediaAvailable } from "./media-engine";
import { Btn, type Palette } from "./ui";
export function NativeMediaInspector({ uri, p }: { uri: string; p: Palette }) {
  const [value, setValue] = useState<MediaInspection | null>(null),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <View style={{ gap: 12 }}>
      <Btn
        p={p}
        disabled={!nativeMediaAvailable || busy}
        onPress={async () => {
          setBusy(true);
          setError("");
          try {
            setValue(await inspectNative(uri));
          } catch (e) {
            setError(e instanceof Error ? e.message : String(e));
          } finally {
            setBusy(false);
          }
        }}
      >
        {busy ? "Inspecting video…" : "Inspect media"}
      </Btn>
      {error && (
        <Text accessibilityRole="alert" style={{ color: p.danger }}>
          {error}
        </Text>
      )}
      {value && (
        <View
          style={{
            gap: 6,
            padding: 16,
            backgroundColor: p.tint,
            borderRadius: 10,
          }}
        >
          {[
            ["Resolution", `${value.width} × ${value.height}`],
            ["Video codec", value.videoCodec],
            ["Audio", value.audioCodec],
            ["Duration", `${value.duration.toFixed(1)} s`],
            ["Frame rate", value.frameRate],
            ["File size", `${(value.size / 1048576).toFixed(1)} MB`],
            ["Bitrate", `${Math.round(value.bitrate / 1000)} kb/s`],
          ].map(([name, v]) => (
            <Text key={name} style={{ color: p.text }}>
              {p.t(name!)}: {v}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}
