import { Image } from 'expo-image';
import { Modal, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { recentAddresses, savedAddresses } from '@/data/shop';

const searchIcon = require('@/assets/images/home/search.svg');
const chevronRight = require('@/assets/images/home/chevron-right.svg');
const houseIcon = require('@/assets/images/address/house.svg');
const checkIcon = require('@/assets/images/address/check.svg');
const chevronDown = require('@/assets/images/address/chevron-down.svg');
const clockIcon = require('@/assets/images/address/clock.svg');

type AddressSheetProps = {
  visible: boolean;
  onClose: () => void;
  onSeeAll: () => void;
};

export function AddressSheet({ visible, onClose, onSeeAll }: AddressSheetProps) {
  const insets = useSafeAreaInsets();
  const preview = savedAddresses.slice(0, 2);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 justify-end">
        <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} />
        <View
          className="max-h-[86%] gap-8 rounded-t-2xl bg-white px-4 pt-4"
          style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
          <View className="h-1 w-8 self-center rounded-full bg-drops-line" />
          <View className="flex-row items-center gap-2 rounded-xl border border-drops-line bg-white p-3">
            <Image source={searchIcon} className="h-5 w-5" contentFit="contain" />
            <TextInput
              placeholder="Search your address"
              placeholderTextColor="#9A9A9A"
              className="flex-1 p-0 font-geist text-base leading-6 text-drops-ink"
            />
          </View>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 32, paddingBottom: 8 }}>
            <View className="gap-3">
              <View className="flex-row items-center">
                <Text className="flex-1 font-geist-medium text-base leading-6 text-drops-ink">
                  Your address
                </Text>
                <Pressable onPress={onSeeAll} className="flex-row items-center active:opacity-75">
                  <Text className="font-geist-medium text-xs leading-[18px] text-drops-success">
                    See All
                  </Text>
                  <Image source={chevronRight} className="h-3 w-3" contentFit="contain" />
                </Pressable>
              </View>
              {preview.map((address) => (
                <View
                  key={address.id}
                  className="overflow-hidden rounded-xl border border-drops-line">
                  <View className="flex-row items-center gap-1.5 border-b border-drops-line bg-drops-soft p-3">
                    <Image source={houseIcon} className="h-4 w-4" contentFit="contain" />
                    <Text className="flex-1 font-geist-medium text-xs leading-[18px] text-drops-ink">
                      {address.label}
                    </Text>
                  </View>
                  <View className="flex-row items-start gap-3 bg-white p-3">
                    <View className="flex-1 gap-1">
                      <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
                        {address.name}
                      </Text>
                      <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                        {address.phone}
                      </Text>
                      <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                        {address.detail}
                      </Text>
                    </View>
                    {address.id === 'house' ? (
                      <View className="h-4 w-4 items-center justify-center rounded bg-drops-accent">
                        <Image source={checkIcon} className="h-2.5 w-2.5" contentFit="contain" />
                      </View>
                    ) : null}
                  </View>
                </View>
              ))}
              <Pressable
                onPress={onSeeAll}
                className="h-8 flex-row items-center justify-center gap-2 self-center rounded-lg border border-drops-line bg-drops-soft px-2.5 active:opacity-75">
                <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
                  View more
                </Text>
                <Image source={chevronDown} className="h-4 w-4" contentFit="contain" />
              </Pressable>
            </View>

            <View className="gap-3">
              <Text className="font-geist-medium text-base leading-6 text-drops-ink">
                Recent address
              </Text>
              {recentAddresses.map((address, index) => (
                <View key={address.id}>
                  <View className="flex-row items-center gap-3">
                    <Image source={clockIcon} className="h-4 w-4" contentFit="contain" />
                    <View className="flex-1">
                      <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
                        {address.title}
                      </Text>
                      <Text className="font-geist text-xs leading-[18px] text-drops-disabled">
                        {address.detail}
                      </Text>
                    </View>
                    <Pressable className="h-8 items-center justify-center rounded-lg border border-drops-line bg-white px-2.5 active:opacity-75">
                      <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
                        Add
                      </Text>
                    </Pressable>
                  </View>
                  {index === 0 ? <View className="mt-3 h-px bg-drops-line" /> : null}
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}
