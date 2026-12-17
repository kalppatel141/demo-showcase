import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const successIcon = require('@/assets/images/checkout/success.svg');

export default function PaymentSuccessScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-1 items-center justify-center gap-3 px-8">
        <Image source={successIcon} className="h-24 w-24" contentFit="contain" />
        <Text className="text-center font-geist-medium text-2xl leading-[29px] text-drops-ink">
          Payment success!
        </Text>
        <Text className="text-center font-geist text-sm leading-[21px] text-drops-mute">
          Thank you! We have successfully received your payment.
        </Text>
      </View>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          onPress={() => router.replace('/home')}
          className="h-12 items-center justify-center rounded-xl bg-drops-ink active:opacity-75">
          <Text className="font-geist-medium text-base leading-6 text-white">Back to home</Text>
        </Pressable>
      </View>
    </View>
  );
}
