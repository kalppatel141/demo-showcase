import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { checkoutDraft, vouchers, type VoucherId } from '@/data/checkout';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');
const helpIcon = require('@/assets/images/checkout/help.svg');
const checkSm = require('@/assets/images/checkout/check-sm.svg');
const clockDanger = require('@/assets/images/checkout/clock-danger.svg');
const clockMute = require('@/assets/images/checkout/clock-mute.svg');
const emptyIcon = require('@/assets/images/checkout/voucher-empty.png');

const VALID_CODES = new Set(['DROPS15', 'FREESHIP', 'SAVE20']);

export default function VoucherScreen() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<VoucherId>(checkoutDraft.voucherId);
  const [code, setCode] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [faqOpen, setFaqOpen] = useState(false);

  const codeError = appliedCode !== null && !VALID_CODES.has(appliedCode);
  const showList = !codeError;

  const sections = useMemo(() => {
    const map = new Map<string, typeof vouchers>();
    for (const voucher of vouchers) {
      const list = map.get(voucher.section) ?? [];
      list.push(voucher);
      map.set(voucher.section, list);
    }
    return [...map.entries()];
  }, []);

  function applyCode() {
    const next = code.trim().toUpperCase();
    setAppliedCode(next || null);
    if (VALID_CODES.has(next)) {
      setSelected('ship-1');
    } else {
      setSelected(null);
    }
  }

  function confirm() {
    if (codeError || (!selected && !appliedCode)) return;
    checkoutDraft.voucherId = selected ?? (VALID_CODES.has(appliedCode ?? '') ? 'ship-1' : null);
    router.back();
  }

  const canConfirm = !codeError && (!!selected || VALID_CODES.has(appliedCode ?? ''));

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Choose voucher
        </Text>
        <Pressable accessibilityLabel="Help" onPress={() => setFaqOpen(true)} className="active:opacity-75">
          <Image source={helpIcon} className="h-6 w-6" contentFit="contain" />
        </Pressable>
      </View>

      <View className="flex-row items-center gap-2 px-4 pb-4">
        <TextInput
          value={code}
          onChangeText={(value) => {
            setCode(value);
            if (appliedCode) setAppliedCode(null);
          }}
          placeholder="Discount code"
          placeholderTextColor="#9A9A9A"
          autoCapitalize="characters"
          className="h-12 min-w-0 flex-1 rounded-xl border border-drops-line px-3 font-geist text-sm leading-[21px] text-drops-ink"
        />
        <Pressable
          onPress={applyCode}
          className={`h-12 items-center justify-center rounded-xl px-4 ${
            code.trim() ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'
          }`}>
          <Text
            className={`font-geist-medium text-sm leading-[21px] ${
              code.trim() ? 'text-white' : 'text-drops-disabled'
            }`}>
            Apply
          </Text>
        </Pressable>
      </View>

      {showList ? (
        <ScrollView
          className="flex-1"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 16, paddingHorizontal: 16, paddingBottom: 24 }}>
          {sections.map(([section, items]) => (
            <View key={section} className="gap-3">
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">{section}</Text>
              {items.map((voucher) => {
                const active = selected === voucher.id;
                return (
                  <Pressable
                    key={voucher.id}
                    onPress={() => setSelected(voucher.id)}
                    className={`overflow-hidden rounded-xl border bg-white active:opacity-75 ${
                      active ? 'border-drops-accent' : 'border-drops-line'
                    }`}>
                    <View className="gap-2 p-3">
                      <View className="flex-row items-start gap-2">
                        <View className="min-w-0 flex-1 gap-1">
                          <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                            {voucher.title}
                          </Text>
                          <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                            {voucher.detail}
                          </Text>
                          <View className="flex-row items-center gap-1">
                            <Image
                              source={voucher.urgent ? clockDanger : clockMute}
                              className="h-3.5 w-3.5"
                              contentFit="contain"
                            />
                            <Text
                              className={`font-geist text-xs leading-[18px] ${
                                voucher.urgent ? 'text-drops-danger' : 'text-drops-disabled'
                              }`}>
                              {voucher.expires}
                            </Text>
                          </View>
                        </View>
                        <View
                          className={`h-4 w-4 items-center justify-center rounded ${
                            active ? 'bg-drops-accent' : 'border border-drops-line bg-white'
                          }`}>
                          {active ? (
                            <Image source={checkSm} className="h-2.5 w-2.5" contentFit="contain" />
                          ) : null}
                        </View>
                      </View>
                    </View>
                    <View className="border-t border-dashed border-drops-line px-3 py-2">
                      <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                        <Text
                          onPress={() => router.push('/voucher-terms')}
                          className="font-geist-medium text-drops-success">
                          Terms and conditions
                        </Text>{' '}
                        apply for eligible products.
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View className="flex-1 items-center justify-center gap-3 px-8">
          <Image source={emptyIcon} className="h-28 w-28" contentFit="contain" />
          <Text className="text-center font-geist-medium text-xl leading-6 text-drops-ink">
            Voucher code not found.
          </Text>
          <Text className="text-center font-geist text-sm leading-[21px] text-drops-mute">
            The code doesn’t match. Make sure you entered it correctly.
          </Text>
        </View>
      )}

      <View
        className="border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <Pressable
          disabled={!canConfirm}
          onPress={confirm}
          className={`h-12 items-center justify-center rounded-xl ${
            canConfirm ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'
          }`}>
          <Text
            className={`font-geist-medium text-base leading-6 ${
              canConfirm ? 'text-white' : 'text-drops-disabled'
            }`}>
            Confirmation
          </Text>
        </Pressable>
      </View>

      <Modal visible={faqOpen} transparent animationType="slide" onRequestClose={() => setFaqOpen(false)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/20" onPress={() => setFaqOpen(false)} />
          <View
            className="gap-8 rounded-t-2xl bg-white px-4 pt-4"
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
            <View className="h-1 w-8 self-center rounded-full bg-drops-line" />
            <View className="gap-6">
              <Text className="font-geist-medium text-xl leading-6 text-drops-ink">Voucher FAQ</Text>
              <View className="gap-2">
                <Text className="font-geist-medium text-base leading-6 text-drops-ink">
                  How to use Vouchers
                </Text>
                <Text className="font-geist text-sm leading-[21px] text-drops-mute">
                  Claim your voucher before checkout to automatically receive a discount on your
                  transaction.
                </Text>
              </View>
              <View className="gap-2">
                <Text className="font-geist-medium text-base leading-6 text-drops-ink">
                  How to find Vouchers
                </Text>
                <Text className="font-geist text-sm leading-[21px] text-drops-mute">
                  You can find various vouchers across the Drops platform — from the promotions page and
                  featured stores to the checkout page. Don’t miss out on these special offers!
                </Text>
              </View>
            </View>
            <Pressable
              onPress={() => setFaqOpen(false)}
              className="h-12 items-center justify-center rounded-xl bg-drops-ink active:opacity-75">
              <Text className="font-geist-medium text-base leading-6 text-white">I understand</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
