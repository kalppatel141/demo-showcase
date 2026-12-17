import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PaymentLogo } from '@/components/payment-logo';
import { checkoutDraft, formatMoney, getCheckoutTotals } from '@/data/checkout';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');
const gaugeBg = require('@/assets/images/checkout/gauge-bg.png');
const gaugeFill = require('@/assets/images/checkout/gauge-fill.png');
const copyIcon = require('@/assets/images/checkout/copy.svg');
const warningIcon = require('@/assets/images/checkout/warning.svg');
const infoIcon = require('@/assets/images/checkout/info.svg');

const PHONE = '+62 891 8247 0124';
const PAYMENT_WINDOW_SECONDS = 24 * 3600;

function formatTimer(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`;
}

export default function PaymentScreen() {
  const insets = useSafeAreaInsets();
  const [deadline] = useState(() => Date.now() + PAYMENT_WINDOW_SECONDS * 1000);
  const [secondsLeft, setSecondsLeft] = useState(PAYMENT_WINDOW_SECONDS);
  const dueDate = new Date(deadline).toLocaleString(undefined, {
    year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit',
  });
  const totals = getCheckoutTotals(checkoutDraft);
  const method = checkoutDraft.paymentId ?? 'dana';
  const methodLabel =
    method === 'qris'
      ? 'QRIS'
      : method === 'gopay'
        ? 'Gopay'
        : method === 'jago'
          ? 'Bank Jago'
          : method === 'ovo'
            ? 'OVO'
            : method === 'linkaja'
              ? 'Link Aja'
              : 'Dana';

  useEffect(() => {
    const update = () => setSecondsLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Checkout
        </Text>
        <View className="w-6" />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 16, padding: 16, paddingBottom: 24 }}>
        <View className="flex-row items-center">
          <Text className="flex-1 font-geist text-sm leading-[21px] text-drops-disabled">
            Total payment
          </Text>
          <Text className="font-geist-medium text-base leading-6 text-drops-accent">
            {formatMoney(totals.total)}
          </Text>
        </View>

        <View className="items-center gap-3 rounded-xl border border-drops-line p-4">
          <View className="w-full flex-row items-center">
            <Text className="font-geist text-sm leading-[21px] text-drops-disabled">Deadline:</Text>
            <Text className="ml-1 font-geist-medium text-sm leading-[21px] text-drops-success">
              {formatTimer(secondsLeft)}
            </Text>
          </View>
          <View className="h-[120px] w-[220px] items-center justify-center">
            <Image source={gaugeBg} className="absolute h-full w-full" contentFit="contain" />
            <Image source={gaugeFill} className="absolute h-full w-full" contentFit="contain" />
          </View>
          <View className="flex-row items-center gap-1.5">
            <Image source={infoIcon} className="h-3.5 w-3.5" contentFit="contain" />
            <Text className="font-geist text-xs leading-[18px] text-drops-accent">
              Due date: {dueDate}
            </Text>
          </View>
        </View>

        <View className="gap-3 rounded-xl border border-drops-line p-3">
          <View className="flex-row items-center gap-2">
            <PaymentLogo id={method} variant="alt" />
            <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">{methodLabel}</Text>
          </View>
          <View className="flex-row items-end gap-2">
            <View className="min-w-0 flex-1">
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">Number phone</Text>
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">{PHONE}</Text>
            </View>
            <Pressable className="h-8 flex-row items-center gap-1 rounded-full border border-drops-success px-2.5 active:opacity-75">
              <Image source={copyIcon} className="h-3.5 w-3.5" contentFit="contain" />
              <Text className="font-geist-medium text-xs leading-[18px] text-drops-success">Copy</Text>
            </Pressable>
          </View>
          <View className="gap-2 rounded-xl bg-drops-soft p-3">
            <View className="flex-row items-start gap-2">
              <Image source={warningIcon} className="mt-0.5 h-4 w-4" contentFit="contain" />
              <Text className="min-w-0 flex-1 font-geist text-xs leading-[18px] text-drops-mute">
                The verification process takes less than 10 minutes after successful payment. Continue
                payment to the Virtual Account below before making an order to the seller.
              </Text>
            </View>
            <Text className="font-geist text-xs leading-[18px] text-drops-mute">
              Only accepts payments from{' '}
              <Text className="font-geist-medium text-drops-ink">{methodLabel}</Text>.
            </Text>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-geist-medium text-base leading-6 text-drops-ink">
            Transfer Instructions
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            1. Log in to the <Text className="font-geist-medium text-drops-ink">{methodLabel}</Text> app.
            Then, select <Text className="font-geist-medium text-drops-ink">Payment</Text>.
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            2. Enter the {methodLabel} number{' '}
            <Text className="font-geist-medium text-drops-ink">{PHONE}</Text>.
          </Text>
          <Text className="font-geist text-sm leading-[21px] text-drops-mute">
            3. Enter your <Text className="font-geist-medium text-drops-ink">PIN</Text> and select{' '}
            <Text className="font-geist-medium text-drops-ink">Send</Text>. If a confirmation message for
            the transaction appears via SMS, select <Text className="font-geist-medium text-drops-ink">OK</Text>.
            The transaction status will be sent via SMS and can be used as proof of payment.
          </Text>
        </View>
      </ScrollView>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={secondsLeft === 0}
          onPress={() => router.replace('/payment-success')}
          className={`h-12 items-center justify-center rounded-xl ${secondsLeft === 0 ? 'bg-drops-disabled' : 'bg-drops-ink active:opacity-75'}`}>
          <Text className="font-geist-medium text-base leading-6 text-white">Place an order</Text>
        </Pressable>
      </View>
    </View>
  );
}
