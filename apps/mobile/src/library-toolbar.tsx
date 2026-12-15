import { Pressable, ScrollView, TextInput, View } from "react-native";
import { useContext, type RefObject } from "react";
import type { Palette } from "./ui";
import { StitchIcon, StitchText, stitch, StitchFontScaling } from "./stitch";

export function LibraryToolbar({
  p,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  inboxCount,
  onInbox,
  inboxOpen,
  inboxRef,
  onFilters,
  filterRef,
}: {
  p: Palette;
  query: string;
  onQueryChange: (query: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  inboxCount: number;
  onInbox: () => void;
  inboxOpen: boolean;
  inboxRef?: RefObject<View | null>;
  onFilters?: () => void;
  filterRef?: RefObject<View | null>;
}) {
  const surface = p.dark ? stitch.colors.dark.card : stitch.colors.light.card;
  const allowFontScaling = useContext(StitchFontScaling);
  return (
    <View style={{ gap: 16 }}>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
        <View
          style={{
            flex: 1,
            minWidth: 0,
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            minHeight: 44,
            paddingHorizontal: 16,
            borderRadius: 999,
            backgroundColor: surface,
          }}
        >
          <StitchIcon name="search" size={18} color={p.muted} />
          <TextInput
            allowFontScaling={allowFontScaling}
            multiline={false}
            numberOfLines={1}
            accessibilityLabel={p.t("Search library")}
            placeholder={p.t("Search clips, carousels, @channel...")}
            value={query}
            onChangeText={onQueryChange}
            placeholderTextColor={p.muted}
            underlineColorAndroid="transparent"
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: 44,
              padding: 0,
              color: p.text,
              fontFamily: "BeVietnamPro-400",
              fontSize: 13,
              lineHeight: 18,
              includeFontPadding: false,
            }}
          />
        </View>
        <Pressable
          ref={inboxRef}
          accessibilityRole="button"
          accessibilityLabel={p.t("Smart Inbox")}
          accessibilityState={{ expanded: inboxOpen }}
          onPress={onInbox}
          hitSlop={2}
          style={({ pressed }) => ({
            minHeight: 44,
            paddingHorizontal: 14,
            borderRadius: 999,
            backgroundColor: p.secondaryContainer,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 6,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <StitchIcon name="inbox" size={16} color={p.onSecondaryContainer} />
          <StitchText
            style={[stitch.type.label, { color: p.onSecondaryContainer }]}
          >
            {p.t("Inbox")} ({inboxCount})
          </StitchText>
        </Pressable>
        {onFilters && (
          <Pressable
            ref={filterRef}
            accessibilityRole="button"
            accessibilityLabel={p.t("Filters")}
            onPress={onFilters}
            hitSlop={2}
            style={({ pressed }) => ({
              width: 44,
              minHeight: 44,
              borderRadius: 14,
              backgroundColor: surface,
              alignItems: "center",
              justifyContent: "center",
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <StitchIcon name="tune" size={19} color={p.text} />
          </Pressable>
        )}
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ gap: 8, paddingBottom: 4 }}
      >
        {[
          { id: "all", label: "All Media" },
          { id: "videos", label: "Videos" },
          { id: "carousels", label: "Carousels" },
          { id: "prepared", label: "Prepared" },
        ].map((item) => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            accessibilityState={{ selected: category === item.id }}
            onPress={() => onCategoryChange(item.id)}
            hitSlop={8}
            style={({ pressed }) => ({
              minHeight: 32,
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
              backgroundColor: category === item.id ? p.accent : surface,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <StitchText
              style={[
                stitch.type.label,
                { color: category === item.id ? p.onAccent : p.muted },
              ]}
            >
              {p.t(item.label)}
            </StitchText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
