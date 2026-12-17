import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { type ComponentRef, useEffect, useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const arrowLeft = require('@/assets/images/auth/arrow-left.svg');
const CODE_LENGTH = 6;
const RESEND_SECONDS = 52;

function formatClock(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

export default function VerifyScreen() {
  const insets = useSafeAreaInsets();
  const { phone } = useLocalSearchParams<{ phone?: string }>();
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [code, setCode] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const destination = phone?.trim() ? `+1 ${phone.trim()}` : '+1';
  const started = code.length > 0;

  useEffect(() => {
    if (secondsLeft === 0) {
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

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
            Verify your email
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            Please enter the OTP code that we have sent to{' '}
            <Text className="text-drops-ink">{destination}</Text> to proceed to the next stage.
          </Text>
        </View>

        <View className="gap-4">
          <Pressable onPress={() => inputRef.current?.focus()} className="flex-row gap-3">
            {Array.from({ length: CODE_LENGTH }, (_, index) => {
              const digit = code[index];
              const active = code.length === index;
              return (
                <View
                  key={index}
                  className={`h-[50px] flex-1 items-center justify-center rounded-xl border bg-white ${active ? 'border-drops-ink' : 'border-drops-line'}`}>
                  {digit ? (
                    <Text className="text-center font-geist-medium text-lg leading-[22px] text-drops-ink">
                      {digit}
                    </Text>
                  ) : active ? (
                    <View className="h-6 w-px animate-pulse bg-drops-ink" />
                  ) : null}
                </View>
              );
            })}
          </Pressable>
          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={(value) => setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH))}
            keyboardType="number-pad"
            maxLength={CODE_LENGTH}
            autoFocus
            caretHidden
            className="absolute h-px w-px opacity-0"
          />
          <View className="flex-row items-center justify-between">
            <Text className="font-geist text-sm leading-[21px] text-drops-disabled">
              Still not received the code?
            </Text>
            <Text className="font-geist text-sm leading-[21px] text-drops-ink">
              {formatClock(secondsLeft)}
            </Text>
          </View>
        </View>
      </View>

      <View
        className="mt-auto border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={!started}
          onPress={() => {
            if (!started) {
              return;
            }
            router.push('/password');
          }}
          className={`items-center justify-center rounded-xl px-4 py-3 ${started ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'}`}>
          <Text
            className={`text-center font-geist-medium text-base leading-6 ${started ? 'text-white' : 'text-drops-disabled'}`}>
            Verification
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
