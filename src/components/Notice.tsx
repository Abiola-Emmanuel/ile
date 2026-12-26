import { Ionicons } from "@expo/vector-icons";
import colors from "@/theme/colors";
import { ComponentProps } from "react";
import { Pressable, Text, View } from "react-native";
import RiseIn from "./RiseIn";

type Props = {
  icon: ComponentProps<typeof Ionicons>["name"];
  title: string;
  message: string;
  action?: { label: string; onPress: () => void; disabled?: boolean };
};

/** Shared empty and error state. */
export default function Notice({ icon, title, message, action }: Props) {
  return (
    <RiseIn index={0}>
      <View className="items-center px-8 py-16">
        <View className="h-16 w-16 items-center justify-center rounded-full bg-mist">
          <Ionicons name={icon} size={28} color={colors.palm} />
        </View>
        <Text className="mt-5 text-center font-display text-price text-ink">{title}</Text>
        <Text className="mt-1 text-center text-body text-muted">{message}</Text>
        {action && (
          <Pressable
            onPress={action.onPress}
            disabled={action.disabled}
            accessibilityRole="button"
            className="mt-6 rounded-full bg-palm px-7 py-3.5 active:opacity-80 disabled:opacity-50"
          >
            <Text className="text-body font-semibold text-white">{action.label}</Text>
          </Pressable>
        )}
      </View>
    </RiseIn>
  );
}
