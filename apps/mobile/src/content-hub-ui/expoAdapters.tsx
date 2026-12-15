import React from "react";
import { View, type ViewStyle } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import type { ComponentProps } from "react";
import type { Adapters } from "./types";

export const expoAdapters: Adapters = {
  icon: (name, size, color) => {
    const icon = name.replace(/_/g, "-");
    const valid = Object.prototype.hasOwnProperty.call(
      MaterialIcons.glyphMap,
      icon,
    );
    return (
      <MaterialIcons
        name={
          (valid ? icon : "help-outline") as ComponentProps<
            typeof MaterialIcons
          >["name"]
        }
        size={size}
        color={color}
      />
    );
  },
  gradient: (colors, direction) => {
    const angle =
      direction === "r"
        ? "to right"
        : direction === "t"
          ? "to top"
          : "to bottom right";
    return (
      <View
        pointerEvents="none"
        style={
          {
            flex: 1,
            experimental_backgroundImage: `linear-gradient(${angle}, ${colors.join(", ")})`,
          } as ViewStyle
        }
      />
    );
  },
  fontFamily: (family, weight) =>
    family === "Be Vietnam Pro"
      ? `BeVietnamPro-${weight}`
      : family === "JetBrains Mono"
        ? `JetBrainsMono-${weight}`
        : undefined,
};
