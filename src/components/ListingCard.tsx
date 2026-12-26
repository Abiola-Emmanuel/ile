import { Listing } from "@/data/listings";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSharedValue, withSpring } from "react-native-reanimated";
import { formatDetails, formatPrice } from "./format";
import HeartButton from "./HeartButton";
import ListingPhoto from "./ListingPhoto";

const PRESS_SPRING = { damping: 20, stiffness: 260 };

// Rent/sale: the database has no column for it yet. When it does, the tag belongs in the
// overlay layer beside the heart (bottom left). Baths appear through formatDetails.
export default function ListingCard({ listing }: { listing: Listing }) {
  const press = useSharedValue(0);
  const price = formatPrice(listing.price_ngn);
  const details = formatDetails(listing);

  return (
    <View className="mx-5 mb-7">
      {/* `from` tells the listing it was zoomed into, so it skips its own door reveal */}
      <Link
        href={{ pathname: "/listing/[id]", params: { id: listing.id, from: "card" } }}
        asChild
      >
        <Pressable
          onPressIn={() => press.set(withSpring(1, PRESS_SPRING))}
          onPressOut={() => press.set(withSpring(0, PRESS_SPRING))}
          accessibilityRole="button"
          accessibilityLabel={`${listing.title}, ${price}, ${details}`}
        >
          {/* iOS 18+: only the photo zooms. Elsewhere this renders its child as is. */}
          <Link.AppleZoom>
            <View collapsable={false} style={styles.zoomSource}>
              <ListingPhoto uri={listing.photos?.[0]} press={press} />
            </View>
          </Link.AppleZoom>
          <View className="mt-3 gap-0.5">
            <Text className="font-display text-price text-ink">{price}</Text>
            <Text className="text-body text-ink" numberOfLines={1}>
              {listing.title}
            </Text>
            <Text className="text-meta text-muted" numberOfLines={1}>
              {details}
            </Text>
          </View>
        </Pressable>
      </Link>

      {/* Overlay: a sibling of the card link, so tapping the heart never opens the listing */}
      <View className="absolute right-3 top-3">
        <HeartButton id={listing.id} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // iOS reads the corners from this view while zooming
  zoomSource: { borderRadius: 20, borderCurve: "continuous", overflow: "hidden" },
});
