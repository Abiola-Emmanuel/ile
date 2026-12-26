import ListingCard from "@/components/ListingCard";
import ListingSkeleton from "@/components/ListingSkeleton";
import Notice from "@/components/Notice";
import RiseIn from "@/components/RiseIn";
import { useListings } from "@/context/ListingContext";
import colors from "@/theme/colors";
import { useState } from "react";
import { FlatList, Platform, StyleSheet, Text, View } from "react-native";
import Animated, { FadeOut, ReduceMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const STAGGERED_CARDS = 4;

function HomeHeader() {
  return (
    <View className="px-5 pb-5 pt-3">
      <Text className="font-display text-screen text-palm" accessibilityRole="header">
        Ilé
      </Text>
      <Text className="text-body text-muted">Homes in Port Harcourt</Text>
    </View>
  );
}

export default function Index() {
  const { listings, loading, error, refresh } = useListings();
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  // Cards only make an entrance until the first scroll, never when they remount later
  const [hasScrolled, setHasScrolled] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refresh();
    setRefreshing(false);
  };

  return (
    <View collapsable={false} style={{ flex: 1, backgroundColor: colors.canvas }}>
      <FlatList
        data={listings}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <RiseIn index={index} enabled={!hasScrolled && index < STAGGERED_CARDS}>
            <ListingCard listing={item} />
          </RiseIn>
        )}
        contentInsetAdjustmentBehavior="automatic"
        // iOS insets the list itself; Android native tabs leave the top to us
        contentContainerStyle={{ paddingTop: Platform.OS === "ios" ? 0 : insets.top }}
        progressViewOffset={insets.top}
        onScrollBeginDrag={() => setHasScrolled(true)}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListHeaderComponent={
          <>
            <HomeHeader />
            {error && listings.length > 0 && (
              <Text className="px-5 pb-4 text-meta text-danger">
                Couldn't refresh. Showing the homes from earlier.
              </Text>
            )}
          </>
        }
        ListEmptyComponent={
          loading ? undefined : error ? (
            <Notice
              icon="cloud-offline-outline"
              title="Couldn't load homes"
              message={error}
              action={{
                label: refreshing ? "Trying again…" : "Try again",
                onPress: onRefresh,
                disabled: refreshing,
              }}
            />
          ) : (
            <Notice
              icon="home-outline"
              title="No homes listed yet"
              message="Pull down to check for new listings."
            />
          )
        }
      />

      {/* Same header and spacing as the list, so fading it out reads as a crossfade */}
      {loading && (
        <Animated.View
          exiting={FadeOut.duration(260).reduceMotion(ReduceMotion.Never)}
          style={[
            StyleSheet.absoluteFill,
            { paddingTop: insets.top, backgroundColor: colors.canvas, overflow: "hidden" },
          ]}
        >
          <HomeHeader />
          <ListingSkeleton />
        </Animated.View>
      )}

      {/* Keeps cards from running under the clock */}
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: insets.top,
          backgroundColor: colors.canvas,
        }}
      />
    </View>
  );
}
