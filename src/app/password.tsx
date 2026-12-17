import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const arrowLeft = require('@/assets/images/auth/arrow-left.svg');
const lockIcon = require('@/assets/images/auth/lock.svg');
const eyeIcon = require('@/assets/images/auth/eye.svg');
const eyeOffIcon = require('@/assets/images/auth/eye-off.svg');
const infoIcon = require('@/assets/images/auth/info.svg');

const MIN_PASSWORD = 8;

export default function PasswordScreen() {
  const insets = useSafeAreaInsets();
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(true);
  const tooShort = password.length > 0 && password.length < MIN_PASSWORD;
  const canContinue = password.length > 0;

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="gap-8 p-4">
        <Pressable
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          className="h-10 w-10 items-center justify-center self-start rounded-full border border-drops-line bg-white active:opacity-75">
          <Image source={arrowLeft} className="h-5 w-5" contentFit="contain" />
        </Pressable>

        <View className="gap-1">
          <Text className="font-geist-medium text-2xl leading-[29px] text-drops-ink">
            Create your password
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            Ensure your password is strong and secure; do not use easily guessable combinations for
            maximum security.
          </Text>
        </View>

        <View className="gap-1.5">
          <Text className="font-geist-medium text-base leading-6 text-drops-ink">Password</Text>
          <View className={tooShort ? 'rounded-[15px] bg-drops-danger/15 p-[3px]' : undefined}>
            <View
              className={`flex-row items-center gap-2 rounded-xl border bg-white p-3 ${tooShort ? 'border-drops-danger' : 'border-drops-line'}`}>
              <Image source={lockIcon} className="h-5 w-5" contentFit="contain" />
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter your password"
                placeholderTextColor="#9A9A9A"
                secureTextEntry={!visible}
                autoCapitalize="none"
                autoCorrect={false}
                className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink"
              />
              <Pressable
                accessibilityLabel={visible ? 'Hide password' : 'Show password'}
                onPress={() => setVisible((value) => !value)}
                className="active:opacity-75">
                <Image
                  source={visible ? eyeIcon : eyeOffIcon}
                  className="h-5 w-5"
                  contentFit="contain"
                />
              </Pressable>
            </View>
          </View>
          {tooShort ? (
            <View className="flex-row items-center gap-1">
              <Image source={infoIcon} className="h-4 w-4" contentFit="contain" />
              <Text className="flex-1 font-geist text-base leading-6 text-drops-danger">
                Password must be at least 8 characters
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      <View
        className="mt-auto border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={!canContinue}
          onPress={() => {
            if (!canContinue || tooShort) {
              return;
            }
            router.replace('/account-created');
          }}
          className={`items-center justify-center rounded-xl px-4 py-3 ${canContinue ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'}`}>
          <Text
            className={`text-center font-geist-medium text-base leading-6 ${canContinue ? 'text-white' : 'text-drops-disabled'}`}>
            Continue
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
