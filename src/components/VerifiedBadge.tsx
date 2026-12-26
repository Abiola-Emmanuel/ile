import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

export default function VerifiedBadge() {
  return (
    <View className="flex-row items-center gap-1">
      <Ionicons name="checkmark-circle" size={16} color="#2563eb" />
      <Text className="text-blue-600 text-xs font-semibold">Verified agent</Text>
    </View>
  );
}