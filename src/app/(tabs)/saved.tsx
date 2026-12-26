import ListingCard from "@/components/ListingCard";
import { useListings } from "@/context/ListingContext";
import { useSaved } from "@/context/SavedContext";
import { ActivityIndicator, FlatList, Platform, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Saved() {
  const { listings, loading } = useListings();
  const { savedIds } = useSaved();
  const insets = useSafeAreaInsets();
  const saved = listings.filter((l) => savedIds.includes(l.id));

  if (loading) return <ActivityIndicator className="mt-20" />;

  return (
    <FlatList
      data={saved}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ListingCard listing={item} />}
      contentInsetAdjustmentBehavior="automatic"
      contentContainerStyle={{
        // The root header used to cover this; iOS insets the list itself
        paddingTop: Platform.OS === "ios" ? 0 : insets.top,
        flex: saved.length === 0 ? 1 : undefined,
      }}
      ListEmptyComponent={
        <View className="flex-1 items-center justify-center p-8">
          <Text className="text-lg font-bold">No saved homes yet</Text>
          <Text className="text-gray-500 text-center mt-1">Tap the heart on a listing to keep it here.</Text>
        </View>
      }
    />
  );
}