import { useState } from "react";
import { Image, Modal, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ContentItem } from "@content/core";
import { Btn, Card, Heading, type Palette } from "./ui";

export function NativeCarousel({
  content,
  p,
  change,
  replace,
  busy,
}: {
  content: ContentItem;
  p: Palette;
  change: (c: ContentItem) => void;
  replace: (id: string) => void;
  busy: boolean;
}) {
  const [preview, setPreview] = useState("");
  const assets = content.assets;
  if (!assets.length || assets.some((a) => !a.mimeType.startsWith("image/")))
    return null;
  function move(index: number, offset: number) {
    const next = [...assets];
    [next[index], next[index + offset]] = [next[index + offset], next[index]];
    change({ ...content, assets: next });
  }
  return (
    <>
      <Heading p={p}>Photo order</Heading>
      <Text style={{ color: p.muted }}>
        {p.t("Photos share in this order. Originals are preserved.")}
      </Text>
      {assets.map((asset, index) => (
        <Card p={p} key={asset.id}>
          <Text style={{ color: p.text }}>
            {index + 1}. {asset.filename}
          </Text>
          <Image
            source={{ uri: asset.id }}
            accessibilityLabel={asset.filename}
            resizeMode="contain"
            style={{ height: 220, width: "100%" }}
          />
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8 }}>
            <Btn p={p} onPress={() => setPreview(asset.id)}>
              Full size preview
            </Btn>
            <Btn p={p} disabled={busy} onPress={() => replace(asset.id)}>
              Replace photo
            </Btn>
            {assets.length > 1 && (
              <>
                <Btn
                  p={p}
                  disabled={index === 0}
                  onPress={() => move(index, -1)}
                >
                  Move earlier
                </Btn>
                <Btn
                  p={p}
                  disabled={index === assets.length - 1}
                  onPress={() => move(index, 1)}
                >
                  Move later
                </Btn>
                <Btn
                  p={p}
                  danger
                  onPress={() =>
                    change({
                      ...content,
                      assets: assets.filter((a) => a.id !== asset.id),
                    })
                  }
                >
                  Remove photo
                </Btn>
              </>
            )}
          </View>
        </Card>
      ))}
      <Modal
        visible={!!preview}
        onRequestClose={() => setPreview("")}
        animationType="none"
      >
        <SafeAreaView
          style={{ flex: 1, backgroundColor: p.bg, padding: 16, gap: 16 }}
        >
          <Btn p={p} onPress={() => setPreview("")}>
            Close preview
          </Btn>
          <Image
            source={{ uri: preview || undefined }}
            resizeMode="contain"
            style={{ flex: 1, width: "100%" }}
            accessibilityLabel={
              assets.find((a) => a.id === preview)?.filename ??
              p.t("Photo preview")
            }
          />
        </SafeAreaView>
      </Modal>
    </>
  );
}
