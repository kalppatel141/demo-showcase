import { Image } from 'expo-image';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
  { label: 'Home', icon: require('@/assets/images/home/tab-home.svg'), active: true },
  { label: 'Explore', icon: require('@/assets/images/home/tab-search.svg'), active: false },
  { label: 'Wishlist', icon: require('@/assets/images/home/tab-heart.svg'), active: false },
  { label: 'Message', icon: require('@/assets/images/home/tab-message.svg'), active: false },
  { label: 'Profile', icon: require('@/assets/images/home/tab-profile.svg'), active: false },
] as const;

export function ShopTabBar() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-row items-center gap-0.5 border-t border-drops-line bg-white px-4 pt-4"
      style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
      {tabs.map((tab) => (
        <View key={tab.label} className="flex-1 items-center gap-0.5">
          <Image source={tab.icon} className="h-6 w-6" contentFit="contain" />
          <Text
            className={`text-center font-geist-medium text-xs leading-[18px] ${tab.active ? 'text-drops-ink' : 'text-drops-disabled'}`}>
            {tab.label}
          </Text>
        </View>
      ))}
    </View>
  );
}
