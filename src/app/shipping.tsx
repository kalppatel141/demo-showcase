import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  checkoutDraft,
  formatMoney,
  shippingOptions,
  type ShippingMethodId,
} from '@/data/checkout';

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

export default function ShippingScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<ShippingMethodId>(checkoutDraft.shippingId);

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Shipping method
        </Text>
        <View className="w-6" />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, padding: 16 }}>
        {shippingOptions.map((option) => {
          const active = selected === option.id;
          return (
            <Pressable
              key={option.id}
              onPress={() => setSelected(option.id)}
              className={`flex-row items-start gap-3 rounded-xl border p-3 active:opacity-75 ${
                active ? 'border-drops-accent' : 'border-drops-line'
              }`}>
              <View className="min-w-0 flex-1 gap-1">
                <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                  {option.title}
                </Text>
                <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                  {option.eta}
                </Text>
                <View className="flex-row items-center gap-2">
                  {'was' in option && option.was != null ? (
                    <Text className="font-geist text-sm leading-[21px] text-drops-disabled line-through">
                      {formatMoney(option.was)}
                    </Text>
                  ) : null}
                  <Text className="font-geist-medium text-sm leading-[21px] text-drops-success">
                    {formatMoney(option.price)}
                  </Text>
                </View>
              </View>
              <Radio active={active} />
            </Pressable>
          );
        })}
      </ScrollView>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          onPress={() => {
            checkoutDraft.shippingId = selected;
            router.back();
          }}
          className="h-12 items-center justify-center rounded-xl bg-drops-ink active:opacity-75">
          <Text className="font-geist-medium text-base leading-6 text-white">Confirmation</Text>
        </Pressable>
      </View>
    </View>
  );
}
