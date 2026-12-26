import colors from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

/** Covers its parent, then slides up like a door once `open` is true. Never blocks touches. */
export default function DoorCover({ open }: { open: boolean }) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!open) return;
    progress.set(
      withTiming(1, {
        duration: reduceMotion ? 200 : 620,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        reduceMotion: ReduceMotion.Never, // reduced motion gets a plain fade instead
      })
    );
  }, [open, progress, reduceMotion]);

  const style = useAnimatedStyle(() =>
    reduceMotion
      ? { opacity: 1 - progress.get() }
      : { transform: [{ translateY: `${-101 * progress.get()}%` }] }
  );

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.cover, style]}>
      <Ionicons name="home-outline" size={40} color={colors.palm} style={styles.icon} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cover: {
    backgroundColor: colors.mist,
    alignItems: "center",
    justifyContent: "center",
    pointerEvents: "none",
  },
  icon: { opacity: 0.25 },
});
