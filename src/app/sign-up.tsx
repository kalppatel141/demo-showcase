import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const arrowLeft = require('@/assets/images/auth/arrow-left.svg');
const userIcon = require('@/assets/images/auth/user.svg');
const flagUs = require('@/assets/images/auth/flag-us.svg');
const chevronDown = require('@/assets/images/auth/chevron-down.svg');
const logoGoogle = require('@/assets/images/auth/logo-google.svg');
const logoFacebook = require('@/assets/images/auth/logo-facebook.svg');
const logoApple = require('@/assets/images/auth/logo-apple.svg');
const infoIcon = require('@/assets/images/auth/info.svg');

const socials = [
  { label: 'Sign up with Google', icon: logoGoogle },
  { label: 'Sign up with Facebook', icon: logoFacebook },
  { label: 'Sign up with Apple', icon: logoApple },
] as const;

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneTooLong = phoneDigits.length > 10;
  const canSubmit = name.trim().length > 0 && phoneDigits.length > 0;

  return (
    <View
      className="flex-1 bg-white"
      style={{ paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 16) }}>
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
            Create your account
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            Start your shopping adventure with Drops now and discover your own shoe style.
          </Text>
        </View>

        <View className="gap-5">
          <View className="gap-1.5">
            <Text className="font-geist-medium text-base leading-6 text-drops-ink">Full name</Text>
            <View className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-3">
              <Image source={userIcon} className="h-5 w-5" contentFit="contain" />
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Enter your full name"
                placeholderTextColor="#9A9A9A"
                autoCapitalize="words"
                autoCorrect={false}
                className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink"
              />
            </View>
          </View>

          <View className="gap-1.5">
            <Text className="font-geist-medium text-base leading-6 text-drops-ink">Phone number</Text>
            <View className={phoneTooLong ? 'rounded-[15px] bg-drops-danger/15 p-[3px]' : undefined}>
              <View
                className={`flex-row items-center gap-2 rounded-xl border bg-white p-3 ${phoneTooLong ? 'border-drops-danger' : 'border-drops-line'}`}>
                <View className="flex-row items-center gap-1">
                  <Image source={flagUs} className="h-5 w-5" contentFit="contain" />
                  <Text className="font-geist text-base leading-6 text-drops-ink">+1</Text>
                  <Image source={chevronDown} className="h-4 w-4" contentFit="contain" />
                </View>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="Phone number"
                  placeholderTextColor="#9A9A9A"
                  keyboardType="phone-pad"
                  className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink"
                />
              </View>
            </View>
            {phoneTooLong ? (
              <View className="flex-row items-center gap-1">
                <Image source={infoIcon} className="h-4 w-4" contentFit="contain" />
                <Text className="flex-1 font-geist text-base leading-6 text-drops-danger">
                  The number you entered is too long
                </Text>
              </View>
            ) : null}
          </View>

          <Pressable
            disabled={!canSubmit}
            onPress={() => {
              if (!canSubmit || phoneTooLong) {
                return;
              }
              router.push({ pathname: '/verify', params: { phone: phone.trim() } });
            }}
            className={`items-center justify-center rounded-xl px-4 py-3 ${canSubmit ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'}`}>
            <Text
              className={`text-center font-geist-medium text-base leading-6 ${canSubmit ? 'text-white' : 'text-drops-disabled'}`}>
              Sign up
            </Text>
          </Pressable>

          <View className="flex-row items-center gap-2">
            <View className="h-px flex-1 bg-drops-line" />
            <Text className="font-geist text-xs leading-[18px] text-drops-faint">OR</Text>
            <View className="h-px flex-1 bg-drops-line" />
          </View>

          <View className="gap-2">
            {socials.map((item) => (
              <Pressable
                key={item.label}
                className="flex-row items-center justify-center gap-2 rounded-xl bg-drops-soft px-4 py-3 active:opacity-75">
                <Image source={item.icon} className="h-5 w-5" contentFit="contain" />
                <Text className="font-geist-medium text-base leading-6 text-drops-ink">{item.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
