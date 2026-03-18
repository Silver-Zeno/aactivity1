import { Stack } from "expo-router";
import "../global.css";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="Home" options={{ headerShown: false }} />
      <Stack.Screen name="ViewMyProjects" options={{ headerShown: false }} />
      <Stack.Screen name="MySkills" options={{ headerShown: false }} />
    </Stack>
  );
}
