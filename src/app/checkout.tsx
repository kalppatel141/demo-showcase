import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PaymentLogo } from '@/components/payment-logo';
import {
  ORDER_QTY,
  SERVICE_FEE,
  SHIPPING_BASE,
  TAX,
  UNIT_PRICE,
  checkoutDraft,
  formatMoney,
  getCheckoutTotals,
  type PaymentMethodId,
} from '@/data/checkout';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');
const pinIcon = require('@/assets/images/cart/pin.svg');
const chevronRight = require('@/assets/images/cart/chevron-right.svg');
const checkIcon = require('@/assets/images/cart/check.svg');
const truckIcon = require('@/assets/images/checkout/truck.svg');
const productImage = require('@/assets/images/cart/item-piero.png');

const previewPayments: PaymentMethodId[] = ['qris', 'gopay', 'dana'];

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

function RowLink({
  label,
  value,
  muted,
  accent,
  onPress,
}: {
  label: string;
  value: string;
  muted?: boolean;
  accent?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-2 py-3 active:opacity-75">
      <Text className="flex-1 font-geist text-sm leading-[21px] text-drops-ink">{label}</Text>
      <Text
        numberOfLines={1}
        className={`max-w-[55%] font-geist text-sm leading-[21px] ${
          accent ? 'font-geist-medium text-drops-accent' : muted ? 'text-drops-disabled' : 'text-drops-ink'
        }`}>
        {value}
      </Text>
      <Image source={chevronRight} className="h-4 w-4" contentFit="contain" />
    </Pressable>
  );
}

export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const [tick, setTick] = useState(0);
  const [messageOpen, setMessageOpen] = useState(false);
  const [draftMessage, setDraftMessage] = useState(checkoutDraft.message);

  useFocusEffect(
    useCallback(() => {
      setTick((value) => value + 1);
    }, []),
  );

  const totals = getCheckoutTotals(checkoutDraft);
  void tick;

  function selectPayment(id: PaymentMethodId) {
    checkoutDraft.paymentId = id;
    setTick((value) => value + 1);
  }

  function toggleProtection() {
    checkoutDraft.protection = !checkoutDraft.protection;
    setTick((value) => value + 1);
  }

  const canPlace = !!checkoutDraft.paymentId;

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
        <Pressable
          onPress={() => router.push('/cart')}
          className="flex-row items-center gap-3 rounded-xl border border-drops-line bg-white p-3 active:opacity-75">
          <Image source={pinIcon} className="h-4 w-4" contentFit="contain" />
          <View className="min-w-0 flex-1">
            <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
              Jl. Soekarno Hatta
            </Text>
            <Text numberOfLines={1} className="font-geist text-xs leading-[18px] text-drops-disabled">
              Jl. Borobudur III, Griya Shanta Inside HH, No. 938109, Soekarno Hatta, Malang, Jawa Timur
            </Text>
          </View>
          <Image source={chevronRight} className="h-4 w-4" contentFit="contain" />
        </Pressable>

        <View className="flex-row gap-3">
          <View className="h-[100px] w-[100px] overflow-hidden rounded-xl bg-drops-line">
            <Image source={productImage} className="h-full w-full" contentFit="contain" />
          </View>
          <View className="min-h-[100px] min-w-0 flex-1 justify-between">
            <View>
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">Piero</Text>
              <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                Piero Sneakers Shoes
              </Text>
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">GREY, 42</Text>
            </View>
            <View className="flex-row items-end">
              <Text className="flex-1 font-geist-medium text-sm leading-[21px] text-drops-accent">
                {formatMoney(UNIT_PRICE)}
              </Text>
              <Text className="font-geist text-sm leading-[21px] text-drops-disabled">x{ORDER_QTY}</Text>
            </View>
          </View>
        </View>

        <Pressable
          onPress={toggleProtection}
          className="gap-1 rounded-xl bg-drops-soft p-3 active:opacity-75">
          <View className="flex-row items-start gap-2">
            <View
              className={`mt-0.5 h-5 w-5 items-center justify-center rounded-md border ${
                checkoutDraft.protection
                  ? 'border-drops-accent bg-drops-accent'
                  : 'border-drops-line bg-white'
              }`}>
              {checkoutDraft.protection ? (
                <Image source={checkIcon} className="h-3.5 w-3.5" contentFit="contain" />
              ) : null}
            </View>
            <View className="min-w-0 flex-1">
              <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                Damage protection
              </Text>
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                Protect your purchase from accidental scuffs or defects.
              </Text>
            </View>
          </View>
          <Text className="pl-7 font-geist-medium text-sm leading-[21px] text-drops-accent">
            {formatMoney(1)} x{ORDER_QTY}
          </Text>
        </Pressable>

        <View className="flex-row gap-2 rounded-xl p-3" style={{ backgroundColor: '#F2FBF6' }}>
          <Image source={truckIcon} className="mt-0.5 h-4 w-4" contentFit="contain" />
          <View className="min-w-0 flex-1">
            <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
              Arrives no later than Nov 1–3.
            </Text>
            <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
              If delayed, you’ll get a $3 voucher.
            </Text>
          </View>
        </View>

        <View className="overflow-hidden rounded-xl border border-drops-line px-3">
          <RowLink
            label="Voucher"
            value={checkoutDraft.voucherId ? formatMoney(15) : 'Not yet'}
            accent={!!checkoutDraft.voucherId}
            muted={!checkoutDraft.voucherId}
            onPress={() => router.push('/voucher')}
          />
          <View className="h-px bg-drops-line" />
          <RowLink
            label="Message for seller"
            value={checkoutDraft.message || 'Leave a message'}
            muted={!checkoutDraft.message}
            onPress={() => {
              setDraftMessage(checkoutDraft.message);
              setMessageOpen(true);
            }}
          />
          <View className="h-px bg-drops-line" />
          <RowLink label="Shipping method" value="See all" onPress={() => router.push('/shipping')} />
        </View>

        <View className="gap-2">
          <Text className="font-geist-medium text-base leading-6 text-drops-ink">Payment method</Text>
          {previewPayments.map((id) => {
            const active = checkoutDraft.paymentId === id;
            return (
              <Pressable
                key={id}
                onPress={() => selectPayment(id)}
                className={`flex-row items-center gap-2 rounded-xl border p-3 active:opacity-75 ${
                  active ? 'border-drops-accent' : 'border-drops-line'
                }`}>
                <PaymentLogo id={id} />
                <Text className="flex-1 font-geist-medium text-sm leading-[21px] text-drops-ink">
                  {id === 'qris' ? 'QRIS' : id === 'gopay' ? 'Gopay' : 'Dana'}
                </Text>
                <Radio active={active} />
              </Pressable>
            );
          })}
          <Pressable
            onPress={() => router.push('/payment-method')}
            className="flex-row items-center gap-1 rounded-xl border border-drops-line p-3 active:opacity-75">
            <PaymentLogo id="ovo" />
            <PaymentLogo id="linkaja" />
            <PaymentLogo id="shopeepay" />
            <Text className="ml-1 flex-1 font-geist text-sm leading-[21px] text-drops-ink">
              See all option
            </Text>
            <Image source={chevronRight} className="h-4 w-4" contentFit="contain" />
          </Pressable>
        </View>

        <View className="gap-2">
          <Text className="font-geist-medium text-base leading-6 text-drops-ink">Payment details</Text>
          <View className="gap-2 rounded-xl bg-drops-soft p-3">
            <DetailRow label="Subtotal order" value={formatMoney(totals.subtotal)} />
            <DetailRow label="Shipping" value={formatMoney(SHIPPING_BASE)} />
            <DetailRow label="Tax" value={formatMoney(TAX)} />
            <DetailRow label="Protection product" value={formatMoney(totals.protection)} />
            <DetailRow label="Service fee" value={formatMoney(SERVICE_FEE)} />
            <DetailRow
              label="Voucher discount"
              value={totals.voucher ? formatMoney(-totals.voucher) : formatMoney(0)}
              danger={totals.voucher > 0}
            />
            <View className="mt-1 flex-row items-center">
              <Text className="flex-1 font-geist-medium text-sm leading-[21px] text-drops-ink">
                Payment subtotal
              </Text>
              <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                {formatMoney(totals.total)}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={!canPlace}
          onPress={() => router.push('/payment')}
          className={`h-12 items-center justify-center rounded-xl px-4 ${
            canPlace ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'
          }`}>
          <Text
            numberOfLines={1}
            className={`font-geist-medium text-base leading-6 ${
              canPlace ? 'text-white' : 'text-drops-disabled'
            }`}>
            Place an order
          </Text>
        </Pressable>
      </View>

      <Modal
        visible={messageOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setMessageOpen(false)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/20" onPress={() => setMessageOpen(false)} />
          <View
            className="gap-6 rounded-t-2xl bg-white px-4 pt-4"
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
            <View className="h-1 w-8 self-center rounded-full bg-drops-line" />
            <Text className="font-geist-medium text-xl leading-6 text-drops-ink">Message for seller</Text>
            <TextInput
              value={draftMessage}
              onChangeText={setDraftMessage}
              placeholder="Leave a message"
              placeholderTextColor="#9A9A9A"
              multiline
              className="min-h-[96px] rounded-xl border border-drops-line bg-white p-3 font-geist text-sm leading-[21px] text-drops-ink"
              textAlignVertical="top"
            />
            <Pressable
              onPress={() => {
                checkoutDraft.message = draftMessage.trim();
                setMessageOpen(false);
                setTick((value) => value + 1);
              }}
              className="h-12 items-center justify-center rounded-xl bg-drops-ink active:opacity-75">
              <Text className="font-geist-medium text-base leading-6 text-white">Save</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function DetailRow({
  label,
  value,
  danger,
}: {
  label: string;
  value: string;
  danger?: boolean;
}) {
  return (
    <View className="flex-row items-center">
      <Text className="flex-1 font-geist text-sm leading-[21px] text-drops-disabled">{label}</Text>
      <Text
        className={`font-geist text-sm leading-[21px] ${
          danger ? 'text-drops-danger' : 'text-drops-ink'
        }`}>
        {value}
      </Text>
    </View>
  );
}
