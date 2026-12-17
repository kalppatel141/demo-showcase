import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ShoeMosaic } from '@/components/shoe-mosaic';

const CARD = 128;
const GAP = 8;

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const mosaicTop = insets.top + 32;
  const fadeTop = mosaicTop + (CARD + GAP) * 2;

  return (
    <View className="flex-1 overflow-hidden bg-white">
      <StatusBar style="dark" />
      <View className="animate-pop-in" style={{ marginTop: mosaicTop }}>
        <ShoeMosaic />
      </View>

      <View
        className="absolute inset-x-0 bottom-0 justify-end gap-10 px-4 pt-4"
        style={{ top: fadeTop, paddingBottom: Math.max(insets.bottom, 20) + 12 }}>
        <LinearGradient
          colors={['rgba(255,255,255,0)', '#FFFFFF', '#FFFFFF']}
          locations={[0, 0.21069, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View className="animate-pop-in-delayed gap-3">
          <Text className="text-center font-geist-medium text-2xl leading-[29px] text-drops-ink">
            A cool shoe collection,{'\n'}just a tap away.
          </Text>
          <Text className="text-center font-geist text-[12px] leading-[21px] text-drops-mute">
            Start your new journey with the best shoes from{'\n'}Drops to feel more confident every
            day.
          </Text>
        </View>

        <View className="animate-pop-in-later gap-4">
          <View className="gap-3">
            <Pressable onPress={() => router.push('/login')} className="items-center justify-center rounded-xl border border-drops-ink bg-drops-ink px-6 py-[13px] active:opacity-75">
              <Text className="text-center font-geist-medium text-base leading-6 text-white">
                I already have an account
              </Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/sign-up')}
              className="items-center justify-center rounded-xl border border-drops-line bg-white px-6 py-[13px] active:opacity-75">
              <Text className="text-center font-geist-medium text-base leading-6 text-drops-ink">
                I don’t already have an account
              </Text>
            </Pressable>
          </View>
          <Pressable
            onPress={() => router.replace('/home')}
            className="self-center active:opacity-75">
            <Text className="text-center font-geist-medium text-sm leading-[21px] text-drops-mute">
              Continue as guest
            </Text>
          </Pressable>
          <Text className="text-center font-geist text-[13px] leading-[21px] text-drops-mute">
            By proceeding to use Drops, you agree to our{'\n'}
            <Text className="text-drops-accent underline">terms of service</Text>
            {' and '}
            <Text className="text-drops-accent underline">service policy</Text>.
          </Text>
        </View>
      </View>
    </View>
  );
}
