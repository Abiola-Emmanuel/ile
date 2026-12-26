import { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

/** Card-shaped placeholders that breathe together. Reanimated holds them still under reduced motion. */
export default function ListingSkeleton({ count = 3 }: { count?: number }) {
  const breath = useSharedValue(1);

  useEffect(() => {
    breath.set(
      withRepeat(withTiming(0.5, { duration: 950, easing: Easing.inOut(Easing.sin) }), -1, true)
    );
  }, [breath]);

  const style = useAnimatedStyle(() => ({ opacity: breath.get() }));

  return (
    <Animated.View style={style} accessible accessibilityLabel="Loading homes">
      {Array.from({ length: count }, (_, i) => (
        <View key={i} className="mx-5 mb-7">
          <View className="aspect-square w-full rounded-photo bg-mist" />
          <View className="mt-4 h-5 w-36 rounded-full bg-mist" />
          <View className="mt-2.5 h-4 w-60 rounded-full bg-mist" />
          <View className="mt-2.5 h-3 w-28 rounded-full bg-mist" />
        </View>
      ))}
    </Animated.View>
  );
}
