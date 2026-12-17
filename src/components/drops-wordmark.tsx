import { Image } from 'expo-image';
import Animated, { ZoomIn } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

export function DropsWordmark({ onFinish }: { onFinish: () => void }) {
  return (
    <Animated.View
      accessibilityRole="image"
      accessibilityLabel="DROPS"
      entering={ZoomIn.springify()
        .damping(11)
        .stiffness(170)
        .withCallback((finished) => {
          'worklet';
          if (finished) {
            scheduleOnRN(onFinish);
          }
        })}>
      <Image
        source={require('@/assets/images/drops-logo.svg')}
        className="h-10 w-[184px]"
        contentFit="fill"
        accessible={false}
      />
    </Animated.View>
  );
}
