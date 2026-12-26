import colors from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Image as Photo } from "expo-image";
import { useState } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  Easing,
  interpolate,
  ReduceMotion,
  type SharedValue,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

/** Width / height, shared with the listing hero so the zoom lands on an identical crop. */
export const PHOTO_RATIO = 1;

// Photos that have already opened once, so scrolling back doesn't replay the reveal.
const opened = new Set<string>();

type Props = {
  uri?: string;
  /** 0 at rest, 1 while the card is held. */
  press: SharedValue<number>;
};

/** A photo that opens like a door: its cover slides up while the image settles into the frame. */
export default function ListingPhoto({ uri, press }: Props) {
  const reduceMotion = useReducedMotion();
  const [startOpen] = useState(() => !!uri && opened.has(uri));
  const open = useSharedValue(startOpen ? 1 : 0);

  const reveal = () => {
    if (!uri || opened.has(uri)) return;
    opened.add(uri);
    open.set(
      withTiming(1, {
        duration: reduceMotion ? 200 : 620,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        reduceMotion: ReduceMotion.Never, // reduced motion gets a plain fade instead
      })
    );
  };

  const frameStyle = useAnimatedStyle(() => ({
    transform: [{ scale: reduceMotion ? 1 : 1 - 0.02 * press.get() }],
  }));
  const imageStyle = useAnimatedStyle(() => ({
    // Hidden until the reveal starts, or its edge shows around the cover at the rounded corners
    opacity: open.get() > 0 ? 1 : 0,
    transform: [
      { scale: reduceMotion ? 1 : interpolate(open.get(), [0, 1], [1.06, 1]) + 0.04 * press.get() },
    ],
  }));
  const coverStyle = useAnimatedStyle(() =>
    reduceMotion
      ? { opacity: 1 - open.get() }
      : { transform: [{ translateY: `${-101 * open.get()}%` }] }
  );

  return (
    <Animated.View style={[styles.frame, frameStyle]}>
      <Animated.View style={[StyleSheet.absoluteFill, imageStyle]}>
        <Photo source={uri ? { uri } : null} style={styles.image} contentFit="cover" onLoad={reveal} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, styles.cover, coverStyle]}>
        <Ionicons name="home-outline" size={32} color={colors.palm} style={styles.coverIcon} />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: "100%",
    aspectRatio: PHOTO_RATIO,
    borderRadius: 20,
    borderCurve: "continuous",
    overflow: "hidden",
    backgroundColor: colors.mist,
  },
  image: { width: "100%", height: "100%" },
  cover: { backgroundColor: colors.mist, alignItems: "center", justifyContent: "center" },
  coverIcon: { opacity: 0.25 },
});
