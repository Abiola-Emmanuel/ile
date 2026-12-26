import { ListingsProvider } from "@/context/ListingContext";
import { SavedProvider } from "@/context/SavedContext";
import { Stack } from "expo-router";
import "../../global.css";

export default function RootLayout() {
  return (
    <ListingsProvider>
      <SavedProvider>
        <Stack>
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
  );
}