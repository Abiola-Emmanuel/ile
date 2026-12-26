import VerifiedBadge from "@/components/VerifiedBadge";
import { useListings } from "@/context/ListingContext";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { Linking, Pressable, Text, View } from "react-native";

export default function Contact() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { listings } = useListings();
  const listing = listings.find((l) => l.id === id);
  const agent = listing?.agent;

  if (!listing || !agent) {
    return <Text className="p-6">No agent for this listing yet.</Text>;
  }

  const digits = agent.phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hi ${agent.name}, I saw "${listing.title}" on Ilé. Is it still available?`
  );

  return (
    <View className="p-6 gap-3">
      {listing.agent?.verified && <VerifiedBadge />}
      <Text className="text-xl font-bold">{agent.name}</Text>
      <Text className="text-gray-500">Agent for {listing.title}</Text>

      <Pressable
        onPress={() => Linking.openURL(`tel:${agent.phone}`)}
        className="flex-row items-center justify-center gap-2 bg-black rounded-full py-4 mt-2"
      >
        <Ionicons name="call" size={18} color="white" />
        <Text className="text-white font-semibold">Call</Text>
      </Pressable>

      <Pressable
        onPress={() => Linking.openURL(`https://wa.me/${digits}?text=${message}`)}
        className="flex-row items-center justify-center gap-2 bg-green-600 rounded-full py-4"
      >
        <Ionicons name="logo-whatsapp" size={18} color="white" />
        <Text className="text-white font-semibold">WhatsApp</Text>
      </Pressable>

    </View>
  );
}