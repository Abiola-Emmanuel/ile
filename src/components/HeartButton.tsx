import { useSaved } from "@/context/SavedContext";
import colors from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

export default function HeartButton({ id }: { id: string }) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(id);
  const reduceMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const ring = useSharedValue(1); // 0 to 1; invisible at 1

  const onPress = () => {
    toggle(id);
    if (reduceMotion) return;
    if (saved) {
      scale.set(withSequence(withTiming(0.88, { duration: 110 }), withTiming(1, { duration: 180 })));
      return;
    }
    scale.set(
      withSequence(
        withTiming(0.8, { duration: 90 }),
        withTiming(1.15, { duration: 140, easing: Easing.out(Easing.quad) }),
        withSpring(1, { damping: 12, stiffness: 220 })
      )
    );
    ring.set(0);
    ring.set(withDelay(90, withTiming(1, { duration: 460, easing: Easing.out(Easing.cubic) })));
  };

  const heartStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));
  const ringStyle = useAnimatedStyle(() => ({
    opacity: interpolate(ring.get(), [0, 0.15, 1], [0, 0.8, 0]),
    transform: [{ scale: interpolate(ring.get(), [0, 1], [0.7, 1.55]) }],
  }));

  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={saved ? "Remove from saved homes" : "Save this home"}
      accessibilityState={{ selected: saved }}
      className="h-10 w-10 items-center justify-center rounded-full bg-surface"
    >
      <Animated.View style={[StyleSheet.absoluteFill, styles.ring, ringStyle]} />
      <Animated.View style={heartStyle}>
        <Ionicons
          name={saved ? "heart" : "heart-outline"}
          size={22}
          color={saved ? colors.ixora : colors.ink}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ring: { borderRadius: 20, borderWidth: 2, borderColor: colors.ixora, pointerEvents: "none" },
});
