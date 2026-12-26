import { Listing } from "@/data/listings";
import { Image as Photo } from "expo-image";
import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import HeartButton from "./HeartButton";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Pressable onPress={() => router.push({ pathname: "/listing/[id]", params: { id: listing.id } })}>
      <View className="bg-white p-4 m-2 rounded-xl overflow-hidden">
        <View>
          <Photo source={{ uri: listing.photos[0] }} style={{ width: "100%", height: 200 }} />
          <View style={{ position: "absolute", top: 10, right: 10 }}>
            <HeartButton id={listing.id} />
          </View>
        </View>
        <Text>{listing.title}</Text>
        <Text>₦{listing.price_ngn.toLocaleString()}</Text>
        <Text>{listing.area} · {listing.bedrooms} bed</Text>
      </View>
    </Pressable>
  );
}