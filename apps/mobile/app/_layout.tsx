import { Stack } from "expo-router";
import { useFonts } from "expo-font";
export default function Layout() {
  const [loaded, error] = useFonts({
    "BeVietnamPro-400": require("../assets/fonts/BeVietnamPro-400.ttf"),
    "BeVietnamPro-500": require("../assets/fonts/BeVietnamPro-500.ttf"),
    "BeVietnamPro-600": require("../assets/fonts/BeVietnamPro-600.ttf"),
    "BeVietnamPro-700": require("../assets/fonts/BeVietnamPro-700.ttf"),
    "JetBrainsMono-400": require("../assets/fonts/JetBrainsMono-400.ttf"),
    "JetBrainsMono-500": require("../assets/fonts/JetBrainsMono-500.ttf"),
    "JetBrainsMono-600": require("../assets/fonts/JetBrainsMono-600.ttf"),
    StitchSymbols: require("../assets/fonts/StitchSymbols.ttf"),
  });
  if (!loaded && !error) return null;
  return <Stack screenOptions={{ headerShown: false }} />;
}
