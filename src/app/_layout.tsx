import { AuthProvider } from "@/context/AuthContext";
import { ListingsProvider } from "@/context/ListingContext";
import { SavedProvider } from "@/context/SavedContext";
import { BricolageGrotesque_600SemiBold } from "@expo-google-fonts/bricolage-grotesque/600SemiBold";
import { BricolageGrotesque_700Bold } from "@expo-google-fonts/bricolage-grotesque/700Bold";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import "../../global.css";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_700Bold,
  });
  const ready = fontsLoaded || !!fontError; // if the font fails, carry on with the system one

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <AuthProvider>
      <ListingsProvider>
        <SavedProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="listing/[id]" options={{ headerShown: false }} />
            <Stack.Screen
              name="contact/[id]"
              options={{
                presentation: "formSheet",
                sheetAllowedDetents: [0.35],
                sheetGrabberVisible: true,
                headerShown: false,
              }}
            />
          </Stack>
        </SavedProvider>
      </ListingsProvider>
    </AuthProvider>
  );
}