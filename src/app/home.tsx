import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import Animated, {
  Easing,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AddressSheet } from '@/components/address-sheet';
import { HomeSkeleton } from '@/components/skeleton';
import { ShopTabBar } from '@/components/shop-tab-bar';
import { brands, products } from '@/data/shop';

const pinIcon = require('@/assets/images/home/pin.svg');
const chevronDown = require('@/assets/images/home/chevron-down.svg');
const bellIcon = require('@/assets/images/home/bell.svg');
const bagIcon = require('@/assets/images/home/bag.svg');
const searchIcon = require('@/assets/images/home/search.svg');
const ringOuter = require('@/assets/images/home/ring-outer.svg');
const ringMid = require('@/assets/images/home/ring-mid.svg');
const ringInner = require('@/assets/images/home/ring-inner.svg');
const bannerShoeA = require('@/assets/images/home/banner-shoe-a.png');
const bannerShoeB = require('@/assets/images/home/banner-shoe-b.png');
const bannerShoeC = require('@/assets/images/home/banner-shoe-c.png');
const chevronRight = require('@/assets/images/home/chevron-right.svg');
const heartIcon = require('@/assets/images/home/heart.svg');
const heartFilled = require('@/assets/images/home/heart-filled.svg');
const LOAD_MS = 1100;

function rise(delay: number) {
  return FadeInDown.delay(delay).duration(480).easing(Easing.out(Easing.cubic));
}

function HomeFeed({
  saved,
  onToggleSaved,
}: {
  saved: Record<string, boolean>;
  onToggleSaved: (id: string) => void;
}) {
  return (
    <View className="gap-6">
      <Animated.View entering={rise(0)}>
        <View className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-3">
          <Image source={searchIcon} className="h-5 w-5" contentFit="contain" />
          <TextInput
            placeholder="What are you looking for?"
            placeholderTextColor="#9A9A9A"
            className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink"
          />
        </View>
      </Animated.View>

      <Animated.View entering={rise(70)}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
          {brands.map((brand) => (
            <View key={brand.name} className="w-[60px] items-center gap-2">
              <View className="h-[60px] w-[60px] overflow-hidden rounded-lg bg-drops-line">
                <Image
                  source={brand.image}
                  contentFit={brand.name === 'Piero' ? 'cover' : 'contain'}
                  style={{ position: 'absolute', ...brand.frame }}
                />
              </View>
              <Text className="w-full text-center font-geist-medium text-xs leading-[18px] text-drops-ink">
                {brand.name}
              </Text>
            </View>
          ))}
        </ScrollView>
      </Animated.View>

      <Animated.View entering={rise(140)}>
        <View className="h-[117px] overflow-hidden rounded-2xl bg-black">
          <Image
            source={ringOuter}
            className="absolute left-[34px] -top-3 h-[142px] w-[142px]"
            contentFit="contain"
          />
          <Image
            source={ringMid}
            className="absolute left-12 top-0 h-[113px] w-[113px]"
            contentFit="contain"
          />
          <Image
            source={ringInner}
            className="absolute left-[63px] top-[15px] h-[85px] w-[85px]"
            contentFit="contain"
          />
          <BannerShoes />
          <View className="absolute bottom-0 right-6 top-0 justify-center gap-3">
            <View>
              <Text className="font-geist-medium text-base leading-6 text-white">Year-End Sale</Text>
              <Text className="font-geist text-xs leading-[18px] text-drops-disabled">Up To 90%</Text>
            </View>
            <View className="self-start rounded-full bg-drops-success px-3.5 py-[7px]">
              <Text className="font-geist-medium text-xs leading-[18px] text-white">Shop Now</Text>
            </View>
          </View>
        </View>
      </Animated.View>

      <View className="gap-3">
        <Animated.View entering={rise(200)}>
          <View className="flex-row items-center">
            <Text className="flex-1 font-geist-medium text-base leading-6 text-drops-ink">
              New Arrival
            </Text>
            <Text className="font-geist-medium text-xs leading-[18px] text-drops-success">See All</Text>
            <Image source={chevronRight} className="h-3 w-3" contentFit="contain" />
          </View>
        </Animated.View>
        <View className="flex-row flex-wrap justify-between">
          {products.map((product, index) => (
            <Animated.View
              key={product.id}
              entering={rise(260 + index * 70)}
              style={{ width: '48%', marginBottom: 12 }}>
              <Pressable onPress={() => router.push('/product')} className="gap-2">
                <View className="h-[164px] overflow-hidden rounded-xl bg-drops-line">
                  <Image source={product.image} className="h-full w-full" contentFit="contain" />
                  <Pressable
                    accessibilityLabel={saved[product.id] ? 'Remove from wishlist' : 'Save'}
                    onPress={() => onToggleSaved(product.id)}
                    className="absolute right-2 top-2 rounded-full bg-white p-2 active:opacity-75">
                    <Image
                      source={saved[product.id] ? heartFilled : heartIcon}
                      className="h-4 w-4"
                      contentFit="contain"
                    />
                  </Pressable>
                </View>
                <View>
                  <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                    {product.brand}
                  </Text>
                  <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">
                    {product.name}
                  </Text>
                  <Text className="font-geist-medium text-xs leading-[18px] text-drops-accent">
                    {product.price}
                  </Text>
                </View>
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </View>
    </View>
  );
}

function BannerShoes() {
  const shift = useSharedValue(0);

  useEffect(() => {
    shift.value = withRepeat(
      withTiming(1, { duration: 2800, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [shift]);

  const float = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(shift.value, [0, 1], [4, -6]) }],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }, float]}>
      <Image
        source={bannerShoeC}
        contentFit="contain"
        className="absolute left-[-8px] top-7 h-14 w-28"
        style={{ transform: [{ rotate: '-32deg' }] }}
      />
      <Image
        source={bannerShoeB}
        contentFit="contain"
        className="absolute left-4 top-5 h-14 w-28"
        style={{ transform: [{ rotate: '-24deg' }] }}
      />
      <Image
        source={bannerShoeA}
        contentFit="contain"
        className="absolute left-10 top-6 h-12 w-24"
        style={{ transform: [{ rotate: '-18deg' }] }}
      />
    </Animated.View>
  );
}

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [feedKey, setFeedKey] = useState(0);
  const [saved, setSaved] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(products.map((product) => [product.id, product.saved])),
  );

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
    setFeedKey((value) => value + 1);
  }

  function toggleSaved(id: string) {
    setSaved((current) => ({ ...current, [id]: !current[id] }));
  }

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-2 px-4 py-3">
        <Pressable onPress={() => setSheetOpen(true)} className="flex-1 active:opacity-75">
          <Text className="font-geist text-xs leading-[18px] text-drops-disabled">Your location</Text>
          <View className="flex-row items-center gap-0.5">
            <Image source={pinIcon} className="h-3.5 w-3.5" contentFit="contain" />
            <Text className="font-geist text-xs leading-[18px] text-drops-ink">
              Jl. Malioboro, Blok Z, no. 18
            </Text>
            <Image source={chevronDown} className="h-3 w-3" contentFit="contain" />
          </View>
        </Pressable>
        <View className="h-10 w-10 items-center justify-center rounded-full bg-drops-soft">
          <Image source={bellIcon} className="h-5 w-5" contentFit="contain" />
        </View>
        <Pressable
          accessibilityLabel="Open cart"
          onPress={() => router.push('/cart')}
          className="h-10 w-10 items-center justify-center rounded-full bg-drops-soft active:opacity-75">
          <Image source={bagIcon} className="h-5 w-5" contentFit="contain" />
          <View className="absolute -right-0.5 -top-0.5 h-3 w-3 items-center justify-center rounded-full bg-drops-danger">
            <Text className="font-geist text-[8px] leading-3 text-white">9</Text>
          </View>
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 24, padding: 16 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor="#1B1B1B"
            colors={['#1B1B1B']}
          />
        }>
        {loading ? (
          <HomeSkeleton />
        ) : (
          <HomeFeed key={feedKey} saved={saved} onToggleSaved={toggleSaved} />
        )}
      </ScrollView>

      <ShopTabBar />
      <AddressSheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onSeeAll={() => {
          setSheetOpen(false);
          router.push('/addresses');
        }}
      />
    </View>
  );
}
