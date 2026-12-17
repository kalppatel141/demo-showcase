import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import Swipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  formatMoney,
  initialCartItems,
  savedAddresses,
  type CartItem,
  type SavedAddress,
} from '@/data/shop';

const arrowLeft = require('@/assets/images/cart/arrow-left.svg');
const pinIcon = require('@/assets/images/cart/pin.svg');
const chevronRight = require('@/assets/images/cart/chevron-right.svg');
const chevronDown = require('@/assets/images/cart/chevron-down.svg');
const checkIcon = require('@/assets/images/cart/check.svg');
const checkSm = require('@/assets/images/cart/check-sm.svg');
const minusIcon = require('@/assets/images/cart/minus.svg');
const minusActive = require('@/assets/images/cart/minus-active.svg');
const plusIcon = require('@/assets/images/cart/plus.svg');
const trashIcon = require('@/assets/images/cart/trash.svg');
const houseIcon = require('@/assets/images/cart/house.svg');
const dotsIcon = require('@/assets/images/cart/dots.svg');

function Checkbox({ checked, onPress }: { checked: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={onPress}
      className={`h-5 w-5 items-center justify-center overflow-hidden rounded-md border active:opacity-75 ${
        checked ? 'border-drops-ink bg-drops-ink' : 'border-[#767676] bg-white'
      }`}>
      {checked ? <Image source={checkIcon} className="h-3.5 w-3.5" contentFit="contain" /> : null}
    </Pressable>
  );
}

function QtyStepper({
  qty,
  onMinus,
  onPlus,
}: {
  qty: number;
  onMinus: () => void;
  onPlus: () => void;
}) {
  const canMinus = qty > 1;
  return (
    <View className="flex-row items-center gap-1 rounded-md bg-drops-soft p-1">
      <Pressable
        accessibilityLabel="Decrease quantity"
        onPress={onMinus}
        disabled={!canMinus}
        className="active:opacity-75">
        <Image
          source={canMinus ? minusActive : minusIcon}
          className="h-3.5 w-3.5"
          contentFit="contain"
        />
      </Pressable>
      <View className="h-3 w-px bg-drops-line" />
      <Text className="w-6 text-center font-geist-medium text-xs leading-[18px] text-drops-ink">
        {qty}
      </Text>
      <View className="h-3 w-px bg-drops-line" />
      <Pressable accessibilityLabel="Increase quantity" onPress={onPlus} className="active:opacity-75">
        <Image source={plusIcon} className="h-3.5 w-3.5" contentFit="contain" />
      </Pressable>
    </View>
  );
}

function CartRow({
  item,
  selected,
  editing,
  onToggle,
  onMinus,
  onPlus,
  onRequestDelete,
}: {
  item: CartItem;
  selected: boolean;
  editing: boolean;
  onToggle: () => void;
  onMinus: () => void;
  onPlus: () => void;
  onRequestDelete: () => void;
}) {
  const swipeRef = useRef<SwipeableMethods>(null);
  const lineTotal = item.unitPrice * item.qty;

  const body = (
    <View className="flex-row items-center gap-3 bg-white">
      <View className="flex-row items-center gap-2">
        <Checkbox checked={selected} onPress={onToggle} />
        <View className="h-[100px] w-[100px] overflow-hidden rounded-xl bg-drops-line">
          <Image source={item.image} className="h-full w-full" contentFit="contain" />
        </View>
      </View>
      <View className="min-h-[100px] min-w-0 flex-1 justify-between">
        <View>
          <Text className="font-geist text-xs leading-[18px] text-drops-disabled">{item.brand}</Text>
          <Text className="font-geist-medium text-sm leading-[21px] text-drops-ink">{item.name}</Text>
          <View className="mt-0 self-start flex-row items-center gap-1 rounded-md border border-drops-line bg-white p-1">
            <Text numberOfLines={1} className="font-geist-medium text-xs leading-[18px] text-drops-ink">
              {item.color}, {item.size}
            </Text>
            <Image source={chevronDown} className="h-3.5 w-3.5" contentFit="contain" />
          </View>
        </View>
        <View className="mt-2 flex-row items-end gap-2">
          <Text className="min-w-0 flex-1 font-geist-medium text-sm leading-[21px] text-drops-accent">
            {formatMoney(lineTotal)}
          </Text>
          <QtyStepper qty={item.qty} onMinus={onMinus} onPlus={onPlus} />
        </View>
      </View>
    </View>
  );

  if (editing) {
    return body;
  }

  return (
    <Swipeable
      ref={swipeRef}
      overshootRight={false}
      renderRightActions={() => (
        <Pressable
          onPress={() => {
            swipeRef.current?.close();
            onRequestDelete();
          }}
          className="w-[60px] items-center justify-center">
          <LinearGradient
            colors={['rgba(255,67,69,0)', 'rgba(255,67,69,0.2)']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={{
              height: 100,
              width: 60,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <Image source={trashIcon} className="h-5 w-5" contentFit="contain" />
          </LinearGradient>
        </Pressable>
      )}>
      {body}
    </Swipeable>
  );
}

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState(initialCartItems);
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(initialCartItems.slice(0, 2).map((item) => [item.id, true])),
  );
  const [editing, setEditing] = useState(false);
  const [addressOpen, setAddressOpen] = useState(false);
  const [activeAddressId, setActiveAddressId] = useState('house');
  const [pendingDelete, setPendingDelete] = useState<CartItem | null>(null);

  const activeAddress =
    savedAddresses.find((address) => address.id === activeAddressId) ?? savedAddresses[0];
  const addressTitle =
    activeAddress.id === 'house' ? 'Jl. Soekarno Hatta' : activeAddress.label;

  const selectedItems = items.filter((item) => selected[item.id]);
  const total = selectedItems.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const hasSelection = selectedItems.length > 0;

  function toggleItem(id: string) {
    setSelected((current) => ({ ...current, [id]: !current[id] }));
  }

  function updateQty(id: string, next: number) {
    if (next < 1) return;
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, qty: next } : item)),
    );
  }

  function confirmDelete() {
    if (!pendingDelete) return;
    const id = pendingDelete.id;
    setItems((current) => current.filter((item) => item.id !== id));
    setSelected((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
    setPendingDelete(null);
  }

  function deleteSelected() {
    const ids = new Set(Object.keys(selected).filter((id) => selected[id]));
    if (ids.size === 0) return;
    setItems((current) => current.filter((item) => !ids.has(item.id)));
    setSelected({});
  }

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      <StatusBar style="dark" />

      <View className="flex-row items-center gap-3 px-4 py-3">
        <Pressable accessibilityLabel="Go back" onPress={() => router.back()} className="active:opacity-75">
          <Image source={arrowLeft} className="h-6 w-6" contentFit="contain" />
        </Pressable>
        <Text className="flex-1 text-center font-geist-medium text-base leading-6 text-drops-ink">
          Cart
        </Text>
        <Pressable
          onPress={() => setEditing((value) => !value)}
          className="min-w-6 items-end active:opacity-75">
          <Text className="font-geist-medium text-sm leading-[21px] text-drops-success">
            {editing ? 'Done' : 'Edit'}
          </Text>
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 16, padding: 16, paddingBottom: 24 }}>
        <Pressable
          onPress={() => setAddressOpen(true)}
          className="flex-row items-center gap-3 rounded-xl border border-drops-line bg-white p-3 active:opacity-75">
          <Image source={pinIcon} className="h-4 w-4" contentFit="contain" />
          <View className="min-w-0 flex-1">
            <Text className="font-geist-medium text-xs leading-[18px] text-drops-ink">
              {addressTitle}
            </Text>
            <Text
              numberOfLines={1}
              className="font-geist text-xs leading-[18px] text-drops-disabled">
              {activeAddress.detail}
            </Text>
          </View>
          <Image source={chevronRight} className="h-4 w-4" contentFit="contain" />
        </Pressable>

        {items.map((item) => (
          <CartRow
            key={item.id}
            item={item}
            selected={!!selected[item.id]}
            editing={editing}
            onToggle={() => toggleItem(item.id)}
            onMinus={() => updateQty(item.id, item.qty - 1)}
            onPlus={() => updateQty(item.id, item.qty + 1)}
            onRequestDelete={() => setPendingDelete(item)}
          />
        ))}
      </ScrollView>

      <View
        className="gap-3 border-t border-drops-line bg-white px-4 pt-4"
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
        {editing ? (
          <View className="flex-row items-center gap-2">
            <Pressable
              onPress={deleteSelected}
              className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl border border-drops-line bg-white px-3 active:opacity-75">
              <Text
                numberOfLines={1}
                className="text-center font-geist-medium text-base leading-6 text-drops-danger">
                Delete
              </Text>
            </Pressable>
            <Pressable className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl border border-drops-line bg-white px-3 active:opacity-75">
              <Text
                numberOfLines={1}
                className="text-center font-geist-medium text-base leading-6 text-drops-ink">
                Add to favorites
              </Text>
            </Pressable>
          </View>
        ) : (
          <>
            {hasSelection ? (
              <View className="flex-row items-center gap-2">
                <Text className="min-w-0 flex-1 font-geist text-sm leading-[21px] text-drops-disabled">
                  Total price
                </Text>
                <Text className="min-w-0 flex-1 text-right font-geist-medium text-sm leading-[21px] text-drops-ink">
                  {formatMoney(total)}
                </Text>
              </View>
            ) : null}
            <Pressable
              disabled={!hasSelection}
              onPress={() => router.push('/checkout')}
              className={`h-12 items-center justify-center rounded-xl px-4 ${
                hasSelection ? 'bg-drops-ink active:opacity-75' : 'bg-drops-soft'
              }`}>
              <Text
                numberOfLines={1}
                className={`font-geist-medium text-base leading-6 ${
                  hasSelection ? 'text-white' : 'text-drops-disabled'
                }`}>
                Checkout
              </Text>
            </Pressable>
          </>
        )}
      </View>

      <Modal
        visible={!!pendingDelete}
        transparent
        animationType="slide"
        onRequestClose={() => setPendingDelete(null)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/20" onPress={() => setPendingDelete(null)} />
          <View
            className="gap-8 rounded-t-2xl bg-white px-4 pt-4"
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
            <View className="h-1 w-8 self-center rounded-full bg-drops-line" />
            <View className="gap-3">
              <View className="h-[200px] items-center justify-center overflow-hidden rounded-xl bg-drops-line">
                {pendingDelete ? (
                  <Image
                    source={pendingDelete.image}
                    style={{ width: 270, height: 140 }}
                    contentFit="contain"
                  />
                ) : null}
              </View>
              <View className="items-center gap-1">
                <Text className="text-center font-geist-medium text-xl leading-6 text-drops-ink">
                  Want to remove this product{'\n'}from your cart?
                </Text>
                <Text className="text-center font-geist text-sm leading-[21px] text-drops-mute">
                  Confirm before removing this item from{'\n'}your cart permanently.
                </Text>
              </View>
            </View>
            <View className="flex-row gap-2 border-t border-drops-line pt-4">
              <Pressable
                onPress={() => setPendingDelete(null)}
                className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl border border-drops-line bg-white active:opacity-75">
                <Text className="font-geist-medium text-base leading-6 text-drops-ink">No</Text>
              </Pressable>
              <Pressable
                onPress={confirmDelete}
                className="h-12 min-w-0 flex-1 items-center justify-center rounded-xl bg-drops-danger active:opacity-75">
                <Text className="font-geist-medium text-base leading-6 text-white">Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        visible={addressOpen}
        transparent
        animationType="slide"
        onRequestClose={() => setAddressOpen(false)}>
        <View className="flex-1 justify-end">
          <Pressable className="absolute inset-0 bg-black/20" onPress={() => setAddressOpen(false)} />
          <View
            className="max-h-[88%] gap-8 rounded-t-2xl bg-white px-4 pt-4"
            style={{ paddingBottom: Math.max(insets.bottom, 16) }}>
            <View className="h-1 w-8 self-center rounded-full bg-drops-line" />
            <View className="gap-3">
              <Text className="font-geist-medium text-xl leading-6 text-drops-ink">
                Choose your address
              </Text>
              <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
                {savedAddresses.map((address) => (
                  <AddressPickCard
                    key={address.id}
                    address={address}
                    selected={address.id === activeAddressId}
                    onSelect={() => setActiveAddressId(address.id)}
                    onUse={() => {
                      setActiveAddressId(address.id);
                      setAddressOpen(false);
                    }}
                  />
                ))}
              </ScrollView>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function AddressPickCard({
  address,
  selected,
  onSelect,
  onUse,
}: {
  address: SavedAddress;
  selected: boolean;
  onSelect: () => void;
  onUse: () => void;
}) {
  return (
    <View className="overflow-hidden rounded-xl border border-drops-line">
      <View className="flex-row items-center gap-1.5 border-b border-drops-line bg-drops-soft p-3">
        <Image source={houseIcon} className="h-4 w-4" contentFit="contain" />
        <Text className="flex-1 font-geist-medium text-xs leading-[18px] text-drops-ink">
          {address.label}
        </Text>
      </View>
      <View className="gap-3 bg-white p-3">
        <Pressable onPress={onSelect} className="flex-row items-start gap-3 active:opacity-75">
          <View className="min-w-0 flex-1 gap-1">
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
              <Image source={checkSm} className="h-2.5 w-2.5" contentFit="contain" />
            </View>
          ) : null}
        </Pressable>
        <View className="flex-row items-center gap-1">
          <Pressable
            onPress={onUse}
            className="h-8 min-w-0 flex-1 items-center justify-center rounded-lg border border-drops-line bg-white px-2.5 active:opacity-75">
            <Text
              numberOfLines={1}
              className={`font-geist-medium text-xs leading-[18px] ${
                selected ? 'text-drops-disabled' : 'text-drops-ink'
              }`}>
              Use this location
            </Text>
          </Pressable>
          <Pressable className="h-8 w-8 items-center justify-center rounded-full border border-drops-line bg-white active:opacity-75">
            <Image source={dotsIcon} className="h-4 w-4" contentFit="contain" />
          </Pressable>
        </View>
      </View>
    </View>
  );
}
