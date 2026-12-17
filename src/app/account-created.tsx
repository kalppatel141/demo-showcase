import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const checkDone = require('@/assets/images/auth/check-done.svg');

export default function AccountCreatedScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-1 items-center justify-center gap-8 p-4">
        <Image source={checkDone} className="h-24 w-24" contentFit="contain" />
        <View className="gap-1">
          <Text className="text-center font-geist-medium text-2xl leading-[29px] text-drops-ink">
            Your account has been successfully created.
          </Text>
          <Text className="text-center font-geist text-sm leading-[21px] text-drops-mute">
            Your account is ready! Come on, find{'\n'}cool shoes that suit your style.
          </Text>
        </View>
      </View>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          onPress={() => router.replace('/home')}
          className="items-center justify-center rounded-xl bg-drops-ink px-4 py-3 active:opacity-75">
          <Text className="text-center font-geist-medium text-base leading-6 text-white">
            Start shopping
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
