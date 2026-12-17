import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');

const sections = [
  {
    title: 'Applicable Delivery Services',
    body: 'This voucher is only valid for standard delivery services available in certain areas. Express or international delivery is not included in the promotion, unless specifically mentioned.',
  },
  {
    title: 'Validity Period',
    body: 'The voucher is valid until the date and time stated on the promotion page. After the validity period ends, the voucher cannot be reused. Be sure to use the voucher before the expiration date.',
  },
  {
    title: 'Products',
    body: 'The voucher can only be used for certain eligible products, excluding products in other promotions, bundled products, or products with additional discounts. Details of eligible products will be listed on the promotion page.',
  },
] as const;

const rules = [
  'Each user can only use one voucher per transaction.',
  'The voucher cannot be combined with other promotions, unless specified by Drops.',
  'The voucher cannot be redeemed for cash or transferred to another person.',
  'If an order is canceled, the used voucher will not be refunded.',
  'Drops reserves the right to modify, deactivate, or cancel the promotion without prior notice.',
] as const;

export default function VoucherTermsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Terms and conditions
        </Text>
        <View className="w-6" />
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 24, padding: 16, paddingBottom: Math.max(insets.bottom, 24) }}>
        {sections.map((section) => (
          <View key={section.title} className="gap-2">
            <Text className="font-geist-medium text-base leading-6 text-drops-ink">{section.title}</Text>
            <Text className="font-geist text-sm leading-[21px] text-drops-mute">{section.body}</Text>
          </View>
        ))}
        <View className="gap-2">
          <Text className="font-geist-medium text-base leading-6 text-drops-ink">Terms and Conditions</Text>
          {rules.map((rule, index) => (
            <Text key={rule} className="font-geist text-sm leading-[21px] text-drops-mute">
              {index + 1}. {rule}
            </Text>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
