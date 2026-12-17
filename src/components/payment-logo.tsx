import { Image } from 'expo-image';
import { Text, View } from 'react-native';

import type { PaymentMethodId } from '@/data/checkout';

const qris = require('@/assets/images/checkout/qris.png');
const gopay = require('@/assets/images/checkout/gopay.svg');
const dana = require('@/assets/images/checkout/dana.svg');
const danaAlt = require('@/assets/images/checkout/dana-alt.svg');
const jago = require('@/assets/images/checkout/jago.svg');
const ovo = require('@/assets/images/checkout/ovo.svg');
const linkajaMask = require('@/assets/images/checkout/linkaja-mask.svg');

export function PaymentLogo({
  id,
  size = 24,
  variant = 'default',
}: {
  id: PaymentMethodId | 'shopeepay';
  size?: number;
  variant?: 'default' | 'alt';
}) {
  if (id === 'qris') {
    return (
      <View
        className="items-center justify-center overflow-hidden rounded-full bg-drops-soft"
        style={{ width: size, height: size }}>
        <Image source={qris} style={{ width: size * 0.66, height: size * 0.25 }} contentFit="contain" />
      </View>
    );
  }

  if (id === 'gopay') {
    return <Image source={gopay} style={{ width: size, height: size }} contentFit="contain" />;
  }

  if (id === 'dana') {
    return (
      <Image
        source={variant === 'alt' ? danaAlt : dana}
        style={{ width: size, height: size }}
        contentFit="contain"
      />
    );
  }

  if (id === 'jago') {
    return (
      <View
        className="items-center justify-center overflow-hidden rounded-full"
        style={{ width: size, height: size, backgroundColor: '#FDAF27' }}>
        <Image source={jago} style={{ width: size * 0.4, height: size * 0.54 }} contentFit="contain" />
      </View>
    );
  }

  if (id === 'ovo') {
    return <Image source={ovo} style={{ width: size, height: size }} contentFit="contain" />;
  }

  if (id === 'linkaja') {
    return (
      <View
        className="items-center justify-center overflow-hidden rounded-full"
        style={{ width: size, height: size, backgroundColor: '#E82529' }}>
        <Image
          source={linkajaMask}
          style={{ width: size * 0.72, height: size * 0.72 }}
          contentFit="contain"
        />
      </View>
    );
  }

  return (
    <View
      className="items-center justify-center overflow-hidden rounded-full"
      style={{ width: size, height: size, backgroundColor: '#EE4D2D' }}>
      <Text style={{ color: 'white', fontSize: size * 0.28, fontWeight: '700' }}>S</Text>
    </View>
  );
}
