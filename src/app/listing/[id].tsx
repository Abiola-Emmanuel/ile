import DoorCover from "@/components/DoorCover";
import { formatDetails, formatPrice } from "@/components/format";
import { PHOTO_RATIO } from "@/components/ListingPhoto";
import { useListings } from "@/context/ListingContext";
import colors from "@/theme/colors";
import { Image as Photo } from "expo-image";
import { Link, router, useLocalSearchParams, usePreventZoomTransitionDismissal } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Platform,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const SUPPORTS_ZOOM = Platform.OS === "ios" && parseInt(String(Platform.Version), 10) >= 18;

// Swipe-to-close may only start at the left edge, clear of the gallery and the page scroll
const CLOSE_FROM_LEFT_EDGE = { unstable_dismissalBoundsRect: { minX: 0, maxX: 32 } };

export default function ListingPage() {
  const { listings, loading } = useListings();
  const { id, from } = useLocalSearchParams<{ id: string; from?: string }>();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [index, setIndex] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const zoomed = SUPPORTS_ZOOM && from === "card";
  const heroHeight = width / PHOTO_RATIO;
  usePreventZoomTransitionDismissal(CLOSE_FROM_LEFT_EDGE);

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const bigTitleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [heroHeight - 50, heroHeight + 30], [1, 0], Extrapolation.CLAMP),
  }));
  const barStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [heroHeight - 10, heroHeight + 40], [0, 1], Extrapolation.CLAMP),
  }));

  const listing = listings.find((l) => l.id === id);
  if (loading) return <ActivityIndicator className="mt-20" />;
  if (!listing) return <Text>Listing not found</Text>;

  const photos = listing.photos ?? [];

  return (
    <View className="flex-1 bg-canvas">

      <Animated.ScrollView onScroll={onScroll} scrollEventThrottle={16}>
        <Link.AppleZoomTarget>
          <View
            collapsable={false}
            style={{ width, height: heroHeight, overflow: "hidden", backgroundColor: colors.mist }}
          >
            <FlatList
              data={photos}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              keyExtractor={(uri, i) => `${i}-${uri}`}
              onMomentumScrollEnd={(e) =>
                setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
              }
              renderItem={({ item, index: i }) => (
                <Photo
                  source={{ uri: item }}
                  style={{ width, height: heroHeight }}
                  contentFit="cover"
                  onLoad={i === 0 ? () => setHeroLoaded(true) : undefined}
                />
              )}
            />
            {/* The zoom already carried the photo here, so only other entrances get the door */}
            {!zoomed && <DoorCover open={heroLoaded} />}
          </View>
        </Link.AppleZoomTarget>
        <View className="flex-row justify-center gap-2 mt-3">
          {photos.map((uri, i) => (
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
          <Text className="text-lg mt-1">{formatPrice(listing.price_ngn)}</Text>
          <Text className="text-gray-500">
            {formatDetails(listing)}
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