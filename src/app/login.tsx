import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const arrowLeft = require('@/assets/images/auth/arrow-left.svg');
const flagUs = require('@/assets/images/auth/flag-us.svg');
const chevronDown = require('@/assets/images/auth/chevron-down.svg');
const lockIcon = require('@/assets/images/auth/lock.svg');
const eyeIcon = require('@/assets/images/auth/eye.svg');
const eyeOffIcon = require('@/assets/images/auth/eye-off.svg');
const logoGoogle = require('@/assets/images/auth/logo-google.svg');
const logoFacebook = require('@/assets/images/auth/logo-facebook.svg');
const logoApple = require('@/assets/images/auth/logo-apple.svg');

const socials = [
  { label: 'Log in with Google', icon: logoGoogle },
  { label: 'Log in with Facebook', icon: logoFacebook },
  { label: 'Log in with Apple', icon: logoApple },
] as const;

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const phoneDigits = phone.replace(/\D/g, '');
  const canSubmit = phoneDigits.length > 0 && phoneDigits.length <= 10 && password.length > 0;

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <View className="gap-8 p-4">
          <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="h-10 w-10 items-center justify-center self-start rounded-full border border-drops-line bg-white active:opacity-75">
            <Image source={arrowLeft} className="h-5 w-5" contentFit="contain" />
          </Pressable>

          <View className="gap-1">
            <Text className="font-geist-medium text-2xl leading-[29px] text-drops-ink">Welcome back</Text>
            <Text className="font-geist text-sm leading-[21px] text-drops-mute">Log in to your account and continue your shopping adventure with Drops.</Text>
          </View>

          <View className="gap-5">
            <View className="gap-1.5">
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Phone number</Text>
              <View className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-3">
                <View className="flex-row items-center gap-1">
                  <Image source={flagUs} className="h-5 w-5" contentFit="contain" />
                  <Text className="font-geist text-base leading-6 text-drops-ink">+1</Text>
                  <Image source={chevronDown} className="h-4 w-4" contentFit="contain" />
                </View>
                <TextInput accessibilityLabel="Phone number" value={phone} onChangeText={setPhone} placeholder="Phone number" placeholderTextColor="#9A9A9A" keyboardType="phone-pad" autoComplete="tel" className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink" />
              </View>
              {phoneDigits.length > 10 ? <Text className="font-geist text-sm text-drops-danger">The number you entered is too long</Text> : null}
            </View>

            <View className="gap-1.5">
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Password</Text>
              <View className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-3">
                <Image source={lockIcon} className="h-5 w-5" contentFit="contain" />
                <TextInput accessibilityLabel="Password" value={password} onChangeText={setPassword} placeholder="Enter your password" placeholderTextColor="#9A9A9A" secureTextEntry={!visible} autoCapitalize="none" autoCorrect={false} autoComplete="password" className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink" />
                <Pressable accessibilityLabel={visible ? 'Hide password' : 'Show password'} onPress={() => setVisible((value) => !value)} className="active:opacity-75">
                  <Image source={visible ? eyeIcon : eyeOffIcon} className="h-5 w-5" contentFit="contain" />
                </Pressable>
              </View>
            </View>

            <Pressable disabled={!canSubmit} onPress={() => router.replace('/home')} className={`items-center justify-center rounded-xl px-4 py-3 ${canSubmit ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'}`}>
              <Text className={`text-center font-geist-medium text-base leading-6 ${canSubmit ? 'text-white' : 'text-drops-disabled'}`}>Log in</Text>
            </Pressable>

            <View className="flex-row items-center gap-2">
              <View className="h-px flex-1 bg-drops-line" />
              <Text className="font-geist text-xs leading-[18px] text-drops-faint">OR</Text>
              <View className="h-px flex-1 bg-drops-line" />
            </View>
            <View className="gap-2">
              {socials.map((item) => (
                <Pressable key={item.label} onPress={() => router.replace('/home')} className="flex-row items-center justify-center gap-2 rounded-xl bg-drops-soft px-4 py-3 active:opacity-75">
                  <Image source={item.icon} className="h-5 w-5" contentFit="contain" />
                  <Text className="font-geist-medium text-base leading-6 text-drops-ink">{item.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
