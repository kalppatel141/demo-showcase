import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { savedAddresses } from '@/data/shop';

const arrowLeft = require('@/assets/images/address/arrow-left.svg');
const houseIcon = require('@/assets/images/address/house.svg');
const checkIcon = require('@/assets/images/address/check.svg');
const dotsIcon = require('@/assets/images/address/dots.svg');
const shareIcon = require('@/assets/images/address/share.svg');
const editIcon = require('@/assets/images/address/edit.svg');
const trashIcon = require('@/assets/images/address/trash.svg');

const menuItems = [
  { label: 'Share', icon: shareIcon, danger: false },
  { label: 'Edit', icon: editIcon, danger: false },
  { label: 'Remove', icon: trashIcon, danger: true },
] as const;

export default function AddressesScreen() {
  const insets = useSafeAreaInsets();
  const [selectedId, setSelectedId] = useState('house');
  const [menuId, setMenuId] = useState<string | null>(null);

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />
      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 font-geist-medium text-base leading-6 text-drops-ink">Your address</Text>
        <Text className="font-geist-medium text-sm leading-[21px] text-drops-success">
          Add new address
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, padding: 16 }}>
        {savedAddresses.map((address) => {
          const selected = address.id === selectedId;
          const menuOpen = menuId === address.id;
          return (
            <View key={address.id} className="relative">
              <View className="overflow-hidden rounded-xl border border-drops-line">
                <View className="flex-row items-center gap-1.5 border-b border-drops-line bg-drops-soft p-3">
                  <Image source={houseIcon} className="h-4 w-4" contentFit="contain" />
                  <Text className="flex-1 font-geist-medium text-xs leading-[18px] text-drops-ink">
                    {address.label}
                  </Text>
                </View>
                <View className="gap-3 bg-white p-3">
                  <View className="flex-row items-start gap-3">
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
                    {selected ? (
                      <View className="h-4 w-4 items-center justify-center rounded bg-drops-accent">
                        <Image source={checkIcon} className="h-2.5 w-2.5" contentFit="contain" />
                      </View>
                    ) : null}
                  </View>
                  <View className="flex-row items-center gap-1">
                    <Pressable
                      onPress={() => setSelectedId(address.id)}
                      className="h-8 flex-1 items-center justify-center rounded-lg border border-drops-line bg-white px-2.5 active:opacity-75">
                      <Text
                        className={`font-geist-medium text-xs leading-[18px] ${selected ? 'text-drops-disabled' : 'text-drops-ink'}`}>
                        Use this location
                      </Text>
                    </Pressable>
                    <Pressable
                      accessibilityLabel="Address actions"
                      onPress={() => setMenuId(menuOpen ? null : address.id)}
                      className={`h-8 w-8 items-center justify-center rounded-full border bg-white active:opacity-75 ${menuOpen ? 'border-drops-ink' : 'border-drops-line'}`}>
                      <Image source={dotsIcon} className="h-4 w-4" contentFit="contain" />
                    </Pressable>
                  </View>
                </View>
              </View>
              {menuOpen ? (
                <View
                  className="absolute right-0 top-24 z-10 w-[143px] overflow-hidden rounded-lg border border-drops-line bg-white"
                  style={{
                    shadowColor: '#000000',
                    shadowOpacity: 0.1,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 14 },
                    elevation: 8,
                  }}>
                  {menuItems.map((item, index) => (
                    <View key={item.label}>
                      <Pressable
                        onPress={() => setMenuId(null)}
                        className="flex-row items-center gap-1.5 px-3 py-2 active:opacity-75">
                        <Text
                          className={`flex-1 font-geist-medium text-xs leading-[18px] ${item.danger ? 'text-drops-danger' : 'text-drops-ink'}`}>
                          {item.label}
                        </Text>
                        <Image source={item.icon} className="h-4 w-4" contentFit="contain" />
                      </Pressable>
                      {index < menuItems.length - 1 ? <View className="h-px bg-drops-line" /> : null}
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}
