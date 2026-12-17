import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Modal, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import Animated, { Easing, FadeInDown, interpolate, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductSkeleton } from '@/components/skeleton';

const arrowLeft = require('@/assets/images/address/arrow-left.svg');
const shareIcon = require('@/assets/images/address/share.svg');
const dotsInk = require('@/assets/images/product/dots-ink.svg');
const dotsAccent = require('@/assets/images/product/dots.svg');
const hero = require('@/assets/images/home/banner-shoe-c.png');
const stage = require('@/assets/images/product/stage.svg');
const orbit = require('@/assets/images/product/orbit.svg');
const heartIcon = require('@/assets/images/product/heart.svg');
const heartSmall = require('@/assets/images/home/heart.svg');
const heartFilled = require('@/assets/images/home/heart-filled.svg');
const star = require('@/assets/images/product/star.svg');
const starSmall = require('@/assets/images/product/star-sm.svg');
const nike = require('@/assets/images/home/brand-nike.png');
const chat = require('@/assets/images/product/chat.svg');
const report = require('@/assets/images/product/report.svg');
const help = require('@/assets/images/product/help.svg');
const minus = require('@/assets/images/product/minus.svg');
const plus = require('@/assets/images/product/plus.svg');

const UNIT_PRICE = 149;
const STOCK = 5;
const LOAD_MS = 1000;
const COLORS = ['Black', 'White', 'Green'] as const;
const SIZES = [
  { label: '39', available: false },
  { label: '40', available: false },
  { label: '41', available: true },
  { label: '42', available: true },
  { label: '43', available: true },
  { label: '44', available: true },
  { label: '45', available: false },
] as const;

const related = [
  {
    id: 'nike-men',
    brand: 'Nike',
    name: "NIKE Men's Sneakers",
    price: '$89,00',
    image: require('@/assets/images/product/nike-men.png'),
  },
  {
    id: 'piero',
    brand: 'Piero',
    name: 'Piero Sneakers Shoes',
    price: '$99,00',
    image: require('@/assets/images/home/product-piero.png'),
  },
  {
    id: 'vans',
    brand: 'Vans',
    name: 'Vans Knu Skool',
    price: '$129,00',
    image: require('@/assets/images/home/product-vans.png'),
  },
  {
    id: 'nb237',
    brand: 'New balance',
    name: 'New Balance 237 Men’s',
    price: '$126,00',
    image: require('@/assets/images/product/nb-237.png'),
  },
] as const;

const menuItems = [
  { label: 'Share', icon: shareIcon },
  { label: 'Report', icon: report },
  { label: 'Help', icon: help },
] as const;

function rise(delay: number) {
  return FadeInDown.delay(delay).duration(460).easing(Easing.out(Easing.cubic));
}

function FloatingShoe() {
  const shift = useSharedValue(0);

  useEffect(() => {
    shift.value = withRepeat(
      withTiming(1, { duration: 2600, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [shift]);

  const float = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(shift.value, [0, 1], [8, -10]) }],
  }));

  return (
    <Animated.View style={[{ flex: 1, marginBottom: 36 }, float]}>
      <Image source={hero} className="h-full w-full" contentFit="contain" />
    </Animated.View>
  );
}

export default function ProductScreen() {
  const insets = useSafeAreaInsets();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [feedKey, setFeedKey] = useState(0);
  const [saved, setSaved] = useState(false);
  const [savedRelated, setSavedRelated] = useState<Record<string, boolean>>({ nb237: true });
  const [menuOpen, setMenuOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [color, setColor] = useState<string | null>('Black');
  const [size, setSize] = useState<string | null>('42');
  const [quantity, setQuantity] = useState(1);
  const ready = Boolean(color && size);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      setRefreshing(false);
    }, LOAD_MS);
    return () => clearTimeout(timer);
  }, [feedKey]);

  function refresh() {
    setRefreshing(true);
    setLoading(true);
    setMenuOpen(false);
    setFeedKey((value) => value + 1);
  }

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Product Detail
        </Text>
        <Pressable
          accessibilityLabel="More"
          onPress={() => setMenuOpen((open) => !open)}
          className="active:opacity-75">
          <Image source={menuOpen ? dotsAccent : dotsInk} className="h-6 w-6" contentFit="contain" />
        </Pressable>
      </View>

      {menuOpen ? (
        <View
          className="absolute right-4 z-20 w-[143px] overflow-hidden rounded-lg border border-drops-line bg-white"
          style={{
            top: insets.top + 52,
            shadowColor: '#000000',
            shadowOpacity: 0.1,
            shadowRadius: 12,
            shadowOffset: { width: 0, height: 14 },
            elevation: 8,
          }}>
          {menuItems.map((item, index) => (
            <View key={item.label}>
              <Pressable
                onPress={() => setMenuOpen(false)}
                className="flex-row items-center gap-1.5 px-3 py-2 active:opacity-75">
                <Text className="flex-1 font-geist-medium text-xs leading-[18px] text-drops-ink">
                  {item.label}
                </Text>
                <Image source={item.icon} className="h-4 w-4" contentFit="contain" />
              </Pressable>
              {index < menuItems.length - 1 ? <View className="h-px bg-drops-line" /> : null}
            </View>
          ))}
        </View>
      ) : null}

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 24 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor="#1B1B1B" colors={['#1B1B1B']} />
        }>
        {loading ? (
          <ProductSkeleton />
        ) : (
          <View key={feedKey} className="gap-6">
            <Animated.View entering={rise(0)} className="gap-3">
              <View className="h-[340px] items-center justify-center">
                <View className="absolute left-[-28px] h-[340px] w-10 rounded-xl bg-drops-line" />
                <View className="absolute right-[-28px] h-[340px] w-10 rounded-xl bg-drops-line" />
                <View className="h-[340px] w-[86%] overflow-hidden rounded-xl bg-drops-line">
                  <FloatingShoe />
                  <Image
                    source={stage}
                    contentFit="contain"
                    className="absolute bottom-8 left-4 right-4 h-8"
                  />
                  <View className="absolute bottom-6 self-center h-[22px] w-[38px] items-center justify-center rounded-full bg-black">
                    <Image source={orbit} className="h-2 w-2.5" contentFit="contain" />
                  </View>
                </View>
              </View>
              <View className="flex-row items-center justify-center gap-1.5">
                <View className="h-1.5 w-1.5 rounded-full bg-drops-line" />
                <View className="h-1.5 w-1.5 rounded-full bg-drops-accent" />
                <View className="h-1.5 w-1.5 rounded-full bg-drops-line" />
              </View>
            </Animated.View>

            <Animated.View entering={rise(80)} className="gap-2">
              <View className="flex-row items-start gap-1">
                <View className="flex-1 gap-1">
                  <Text className="font-geist-medium text-sm leading-[21px] text-drops-disabled">Adidas</Text>
                  <Text className="font-geist-medium text-2xl leading-[29px] text-drops-ink">
                    Adidas Lifestyle Courtblock Shoes Men
                  </Text>
                  <Text className="font-geist-medium text-base leading-6 text-drops-accent">$149,00</Text>
                </View>
                <Pressable
                  accessibilityLabel={saved ? 'Remove from wishlist' : 'Save'}
                  onPress={() => setSaved((value) => !value)}
                  className="h-10 w-10 items-center justify-center rounded-full border border-drops-line bg-white active:opacity-75">
                  <Image source={saved ? heartFilled : heartIcon} className="h-5 w-5" contentFit="contain" />
                </Pressable>
              </View>
              <View className="flex-row items-center gap-3">
                <Text className="font-geist text-sm leading-[21px] text-drops-disabled">5 Pair Left</Text>
                <View className="h-3 w-px bg-drops-line" />
                <Text className="font-geist text-sm leading-[21px] text-drops-disabled">Sold 50</Text>
                <View className="h-3 w-px bg-drops-line" />
                <View className="flex-row items-center gap-1">
                  <Image source={star} className="h-4 w-4" contentFit="contain" />
                  <Text className="font-geist text-sm leading-[21px] text-drops-ink underline">
                    4.7 (69 Reviews)
                  </Text>
                </View>
              </View>
            </Animated.View>

            <Animated.View
              entering={rise(140)}
              className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-2">
              <View className="h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-drops-line">
                <Image source={nike} className="h-3 w-7" contentFit="contain" />
              </View>
              <View className="flex-1">
                <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                  Nike Official Store
                </Text>
                <View className="flex-row items-center gap-2">
                  <View className="flex-row items-center gap-1">
                    <Image source={starSmall} className="h-3.5 w-3.5" contentFit="contain" />
                    <Text className="font-geist text-xs leading-[18px] text-drops-disabled">4.9</Text>
                  </View>
                  <View className="h-3 w-px bg-drops-line" />
                  <Text className="font-geist text-xs leading-[18px] text-drops-disabled">7932 sold</Text>
                </View>
              </View>
              <View className="h-8 shrink-0 items-center justify-center rounded-lg bg-drops-soft px-2.5">
                <Text
                  numberOfLines={1}
                  className="font-geist-medium text-xs leading-[18px] text-drops-ink">
                  Visit store
                </Text>
              </View>
            </Animated.View>

            <Animated.View entering={rise(200)} className="gap-0.5">
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Description</Text>
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                Lorem ipsum dolor sit amet consectetur. Cursus odio et sed tellus mattis cras vel.
                Elit est ullamcorper ultricies amet blandit. Facilisi tortor sapien tortor nulla sit
                dolor risus. Varius scelerisque dolor egestas eget enim blandit ipsum ut. At vitae
                tincidunt laoreet magna vestibulum praesent. In eget morbi commodo sed nulla sed
                etiam maecenas sagittis. Id donec vitae euismod eget nunc praesent fermentum enim.
                Ornare consequat proin sollicitudin molestie a adipiscing nulla.
              </Text>
            </Animated.View>

            <View className="gap-3">
              <Animated.View entering={rise(260)}>
                <Text className="font-geist-medium text-base leading-6 text-drops-ink">
                  You might like this
                </Text>
              </Animated.View>
              <View className="flex-row flex-wrap justify-between">
                {related.map((item, index) => (
                  <Animated.View
                    key={item.id}
                    entering={rise(300 + index * 60)}
                    style={{ width: '48%', marginBottom: 12 }}>
                    <View className="gap-2">
                      <View className="h-[164px] overflow-hidden rounded-xl bg-drops-line">
                        <Image source={item.image} className="h-full w-full" contentFit="contain" />
                        <Pressable
                          accessibilityLabel={savedRelated[item.id] ? 'Remove from wishlist' : 'Save'}
                          onPress={() =>
                            setSavedRelated((current) => ({ ...current, [item.id]: !current[item.id] }))
                          }
                          className="absolute right-2 top-2 rounded-full bg-white p-2 active:opacity-75">
                          <Image
                            source={savedRelated[item.id] ? heartFilled : heartSmall}
                            className="h-4 w-4"
                            contentFit="contain"
                          />
                        </Pressable>
                      </View>
                      <View>
                        <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                          {item.brand}
                        </Text>
                        <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                          {item.name}
                        </Text>
                        <Text className="font-geist-medium text-xs leading-[18px] text-drops-accent">
                          {item.price}
                        </Text>
                      </View>
                    </View>
                  </Animated.View>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      <View
        className="flex-row items-center gap-2 border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        <View className="h-[52px] w-[52px] items-center justify-center rounded-full border border-drops-line bg-white">
          <Image source={chat} className="h-5 w-5" contentFit="contain" />
        </View>
        <Pressable
          onPress={() => setOptionsOpen(true)}
          className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl border border-drops-line bg-white px-3 active:opacity-75">
          <Text
            numberOfLines={1}
            className="text-center font-geist-medium text-base leading-6 text-drops-ink">
            Add to cart
          </Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/cart')}
          className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl bg-drops-ink px-3 active:opacity-75">
          <Text
            numberOfLines={1}
            className="text-center font-geist-medium text-base leading-6 text-white">
            Checkout
          </Text>
        </Pressable>
      </View>

      <Modal visible={optionsOpen} transparent animationType="slide" onRequestClose={() => setOptionsOpen(false)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/20" onPress={() => setOptionsOpen(false)} />
          <View className="max-h-[86%] rounded-t-2xl bg-white pt-4" style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
            <View className="mb-8 h-1 w-8 self-center rounded-full bg-drops-line" />
            <ScrollView contentContainerStyle={{ gap: 12, paddingHorizontal: 16, paddingBottom: 16 }}>
              <View className="h-[200px] items-center justify-center overflow-hidden rounded-xl bg-drops-line">
                <Image source={hero} className="h-32 w-full" contentFit="contain" />
              </View>
              <View className="flex-row items-center">
                <Text className="flex-1 font-geist-medium text-base leading-6 text-drops-accent">$149,00</Text>
                <Text className="font-geist text-base leading-6 text-drops-disabled">Stock: {STOCK}</Text>
              </View>
              <View className="h-px bg-drops-line" />
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Color</Text>
              <View className="flex-row gap-2">
                {COLORS.map((item) => {
                  const selected = color === item;
                  return (
                    <Pressable
                      key={item}
                      onPress={() => setColor(item)}
                      className={`rounded-full border px-3 py-2 ${selected ? 'border-[#FBD3BF] bg-[#FFEFE7]' : 'border-drops-line bg-white'}`}>
                      <Text
                        className={`font-geist-medium text-xs leading-[18px] ${selected ? 'text-drops-accent' : 'text-drops-ink'}`}>
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Size</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                {SIZES.map((item) => {
                  const selected = size === item.label;
                  return (
                    <Pressable
                      key={item.label}
                      disabled={!item.available}
                      onPress={() => setSize(item.label)}
                      className={`h-8 w-11 items-center justify-center rounded-full border ${selected ? 'border-[#FBD3BF] bg-[#FFEFE7]' : 'border-drops-line bg-white'}`}>
                      <Text
                        className={`font-geist-medium text-xs leading-[18px] ${selected ? 'text-drops-accent' : item.available ? 'text-drops-ink' : 'text-drops-disabled'}`}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">Quantity</Text>
              <View className="flex-row items-center gap-2">
                <Pressable
                  accessibilityLabel="Decrease quantity"
                  disabled={quantity === 1}
                  onPress={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="h-8 w-11 items-center justify-center rounded-full border border-drops-line bg-white active:opacity-75">
                  <Image source={minus} className="h-[18px] w-[18px]" contentFit="contain" />
                </Pressable>
                <Text className="w-12 text-center font-geist-medium text-base leading-6 text-drops-ink">
                  {quantity}
                </Text>
                <Pressable
                  accessibilityLabel="Increase quantity"
                  disabled={quantity === STOCK}
                  onPress={() => setQuantity((value) => Math.min(STOCK, value + 1))}
                  className="h-8 w-11 items-center justify-center rounded-full border border-drops-line bg-white active:opacity-75">
                  <Image source={plus} className="h-[18px] w-[18px]" contentFit="contain" />
                </Pressable>
              </View>
            </ScrollView>
            <View className="border-t border-drops-line px-4 pt-4">
              <Pressable
                disabled={!ready}
                onPress={() => {
                  setOptionsOpen(false);
                  router.push('/cart');
                }}
                className={`items-center justify-center rounded-xl px-4 py-3 ${ready ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'}`}>
                <Text
                  numberOfLines={1}
                  className={`font-geist-medium text-base leading-6 ${ready ? 'text-white' : 'text-drops-disabled'}`}>
                  Add to cart (${UNIT_PRICE * quantity})
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
