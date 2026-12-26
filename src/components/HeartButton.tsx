import { useSaved } from "@/context/SavedContext";
import { Ionicons } from "@expo/vector-icons";
import { Pressable } from "react-native";

export default function HeartButton({ id }: { id: string }) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(id);

  return (
    <Pressable
      onPress={() => toggle(id)}
      hitSlop={10}
      className="bg-white rounded-full p-2"
    >
      <Ionicons name={saved ? "heart" : "heart-outline"} size={22} color={saved ? "#e11d48" : "black"} />
    </Pressable>
  );
}