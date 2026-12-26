import ListingCard from "@/components/ListingCard";
import { useListings } from "@/context/ListingContext";
import { useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function Index() {
  const { listings, loading, error, refresh } = useListings();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) return <Text className="p-6 text-red-600">{error}</Text>;

  return (
    <FlatList
      data={listings}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ListingCard listing={item} />}
      contentInsetAdjustmentBehavior="automatic"
      refreshing={refreshing}
      onRefresh={onRefresh}
    />
  );
}