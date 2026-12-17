import { LinearGradient } from 'expo-linear-gradient';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

const ShimmerContext = createContext<SharedValue<number> | null>(null);

function ShimmerProvider({ children }: { children: ReactNode }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration: 1200, easing: Easing.linear }),
      -1,
      false,
    );
  }, [progress]);

  return <ShimmerContext.Provider value={progress}>{children}</ShimmerContext.Provider>;
}

function Bone({ className }: { className: string }) {
  const fallback = useSharedValue(0);
  const progress = useContext(ShimmerContext) ?? fallback;
  const [width, setWidth] = useState(0);
  const shimmer = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: interpolate(progress.value, [0, 1], [-width, width]),
      },
    ],
  }));

  return (
    <View
      className={`overflow-hidden bg-drops-line ${className}`}
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
      {width > 0 ? (
        <Animated.View
          style={[{ position: 'absolute', top: 0, bottom: 0, width: width * 0.55 }, shimmer]}>
          <LinearGradient
            colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.85)', 'rgba(255,255,255,0)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      ) : null}
    </View>
  );
}

export function HomeSkeleton() {
  return (
    <ShimmerProvider>
      <View className="gap-6">
      <Bone className="h-12 rounded-xl" />
      <View className="flex-row gap-3 overflow-hidden">
        {Array.from({ length: 6 }, (_, index) => (
          <View key={index} className="w-[60px] items-center gap-2">
            <Bone className="h-[60px] w-[60px] rounded-lg" />
            <Bone className="h-3 w-10 rounded" />
          </View>
        ))}
      </View>
      <Bone className="h-[117px] rounded-2xl" />
      <View className="gap-3">
        <View className="flex-row items-center justify-between">
          <Bone className="h-4 w-28 rounded" />
          <Bone className="h-3 w-12 rounded" />
        </View>
        <View className="flex-row flex-wrap justify-between">
          {Array.from({ length: 4 }, (_, index) => (
            <View key={index} className="mb-3 w-[48%] gap-2">
              <Bone className="h-[164px] rounded-xl" />
              <Bone className="h-3 w-12 rounded" />
              <Bone className="h-4 w-4/5 rounded" />
              <Bone className="h-3 w-14 rounded" />
            </View>
          ))}
        </View>
      </View>
      </View>
    </ShimmerProvider>
  );
}

export function ProductSkeleton() {
  return (
    <ShimmerProvider>
      <View className="gap-6">
        <Bone className="h-[340px] rounded-xl" />
        <View className="gap-2">
          <Bone className="h-4 w-16 rounded" />
          <Bone className="h-7 w-4/5 rounded" />
          <Bone className="h-7 w-2/3 rounded" />
          <Bone className="h-5 w-20 rounded" />
        </View>
        <Bone className="h-16 rounded-xl" />
        <View className="gap-2">
          <Bone className="h-4 w-28 rounded" />
          <Bone className="h-3 w-full rounded" />
          <Bone className="h-3 w-full rounded" />
          <Bone className="h-3 w-3/4 rounded" />
        </View>
        <View className="flex-row justify-between">
          <View className="w-[48%] gap-2">
            <Bone className="h-[164px] rounded-xl" />
            <Bone className="h-3 w-12 rounded" />
            <Bone className="h-4 w-4/5 rounded" />
          </View>
          <View className="w-[48%] gap-2">
            <Bone className="h-[164px] rounded-xl" />
            <Bone className="h-3 w-12 rounded" />
            <Bone className="h-4 w-4/5 rounded" />
          </View>
        </View>
      </View>
    </ShimmerProvider>
  );
}
