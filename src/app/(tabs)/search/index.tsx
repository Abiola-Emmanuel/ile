import ListingCard from "@/components/ListingCard";
import { useListings } from "@/context/ListingContext";
import { Stack } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";

const BEDS = [0, 1, 2, 3, 4];

export default function Search() {
  const { listings, loading } = useListings();
  const [query, setQuery] = useState("");
  const [minBeds, setMinBeds] = useState(0);

  const q = query.trim().toLowerCase();
  const results = listings.filter(
    (l) =>
      (l.title.toLowerCase().includes(q) || l.area.toLowerCase().includes(q)) &&
      l.bedrooms >= minBeds
  );

  if (loading) return <ActivityIndicator className="mt-20" />;
  return (
    <>
      <Stack.Screen
        options={{
          title: "Search",
          headerLargeTitle: true,
          headerSearchBarOptions: {
            placeholder: "Area or title, e.g. GRA",
            onChangeText: (e) => setQuery(e.nativeEvent.text),
          },
        }}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ListingCard listing={item} />}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="on-drag"
        ListHeaderComponent={
          <View className="flex-row gap-2 px-3 py-2">
            {BEDS.map((n) => (
              <Pressable
                key={n}
                onPress={() => setMinBeds(n)}
                className={`px-4 py-2 rounded-full ${minBeds === n ? "bg-black" : "bg-gray-200"}`}
              >
                <Text className={minBeds === n ? "text-white" : "text-black"}>
                  {n === 0 ? "Any" : `${n}+ bed`}
                </Text>
              </Pressable>
            ))}
          </View>
        }
        ListEmptyComponent={
          <Text className="text-center text-gray-500 mt-10">No homes match that search.</Text>
        }
      />
    </>
  );
}