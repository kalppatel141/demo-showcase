import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PaymentLogo } from '@/components/payment-logo';
import { checkoutDraft, paymentOptions, type PaymentMethodId } from '@/data/checkout';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');

function Radio({ active }: { active: boolean }) {
  return (
    <View
      className={`h-4 w-4 items-center justify-center rounded-full border ${
        active ? 'border-drops-accent' : 'border-drops-line bg-white'
      }`}>
      {active ? <View className="h-2 w-2 rounded-full bg-drops-accent" /> : null}
    </View>
  );
}

export default function PaymentMethodScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<PaymentMethodId | null>(checkoutDraft.paymentId);

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Payment method
        </Text>
        <View className="w-6" />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, padding: 16 }}>
        {paymentOptions.map((option) => {
          const active = selected === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => setSelected(option.id)}
              className={`flex-row items-center gap-2 rounded-xl border p-3 active:opacity-75 ${
                active ? 'border-drops-accent' : 'border-drops-line'
              }`}>
              <PaymentLogo id={option.id} />
              <Text className="flex-1 font-geist-medium text-sm leading-[21px] text-drops-ink">
                {option.label}
              </Text>
              <Radio active={active} />
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={!selected}
          onPress={() => {
            if (!selected) return;
            checkoutDraft.paymentId = selected;
            router.back();
          }}
          className={`h-12 items-center justify-center rounded-xl ${
            selected ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'
          }`}>
          <Text
            className={`font-geist-medium text-base leading-6 ${
              selected ? 'text-white' : 'text-drops-disabled'
            }`}>
            Confirmation
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
