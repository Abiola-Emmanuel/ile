import { ReactNode, useEffect } from "react";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

type Props = {
  /** Position in the sequence; each step starts 60ms after the last. */
  index: number;
  /** Read on mount only. When false, children appear in place. */
  enabled?: boolean;
  children: ReactNode;
};

/** Staggered entrance: rise 16pt and fade in. With reduced motion, a short fade only. */
export default function RiseIn({ index, enabled = true, children }: Props) {
  const reduceMotion = useReducedMotion();
  const progress = useSharedValue(enabled ? 0 : 1);

  useEffect(() => {
    if (progress.get() === 1) return;
    progress.set(
      withDelay(
        reduceMotion ? 0 : index * 60,
        withTiming(1, {
          duration: reduceMotion ? 180 : 480,
          easing: Easing.out(Easing.cubic),
          reduceMotion: ReduceMotion.Never,
        }),
        ReduceMotion.Never
      )
    );
  }, [index, progress, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.get(),
    transform: [{ translateY: reduceMotion ? 0 : 16 * (1 - progress.get()) }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
}
