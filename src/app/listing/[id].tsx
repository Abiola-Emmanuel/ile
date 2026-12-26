import { useListings } from "@/context/ListingContext";
import { Image as Photo } from "expo-image";
import { Stack, router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View, useWindowDimensions } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ListingPage() {
  const { listings, loading } = useListings();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const bigTitleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [250, 330], [1, 0], Extrapolation.CLAMP),
  }));
  const barStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [290, 340], [0, 1], Extrapolation.CLAMP),
  }));

  const listing = listings.find((l) => l.id === id);
  if (!listing) return <Text>Listing not found</Text>;

  if (loading) return <ActivityIndicator className="mt-20" />;

  return (
    <View className="flex-1 bg-white">
      <Stack.Screen options={{ headerShown: false }} />

      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16}>
        <FlatList
          data={listing.photos}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(uri) => uri}
          onMomentumScrollEnd={(e) =>
            setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
          }
          renderItem={({ item }) => (
            <Photo source={{ uri: item }} style={{ width, height: 300 }} />
          )}
        />
        <View className="flex-row justify-center gap-2 mt-3">
          {listing.photos.map((uri, i) => (
            <View
              key={uri}
              className={`h-2 w-2 rounded-full ${i === index ? "bg-black" : "bg-gray-300"}`}
            />
          ))}
        </View>
        <View className="p-4">
          <Animated.Text style={[{ fontSize: 26, fontWeight: "bold" }, bigTitleStyle]}>
            {listing.title}
          </Animated.Text>
          <Text className="text-lg mt-1">₦{listing.price_ngn.toLocaleString()}</Text>
          <Text className="text-gray-500">
            {listing.area} · {listing.bedrooms} bed · {listing.bathrooms} bath
          </Text>
          <Text className="mt-3">{listing.description}</Text>
          <View style={{ height: 600 }} />
        </View>
      </Animated.ScrollView>

      <Animated.View
        style={[
          {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            paddingTop: insets.top,
            backgroundColor: "white",
            borderBottomWidth: 1,
            borderColor: "#e5e7eb",
          },
          barStyle,
        ]}
      >
        <Text className="text-center font-semibold py-3 px-16" numberOfLines={1}>
          {listing.title}
        </Text>
      </Animated.View>

      <Pressable
        onPress={() => router.back()}
        style={{ position: "absolute", top: insets.top + 6, left: 12 }}
        className="bg-white/90 rounded-full px-3 py-2"
      >
        <Text>‹ Back</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push({ pathname: "/contact/[id]", params: { id: listing.id } })}
        style={{ position: "absolute", left: 16, right: 16, bottom: insets.bottom + 8 }}
        className="bg-black rounded-full py-4 items-center"
      >
        <Text className="text-white font-semibold">Contact agent</Text>
      </Pressable>
    </View>
  );
}