import { router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef } from 'react';
import { View } from 'react-native';

import { DropsWordmark } from '@/components/drops-wordmark';

export default function HomeScreen() {
  const opened = useRef(false);

  const openWelcome = useCallback(() => {
    if (opened.current) {
      return;
    }
    opened.current = true;
    setTimeout(() => {
      router.replace('/welcome');
    }, 400);
  }, []);

  useEffect(() => {
    const fallback = setTimeout(openWelcome, 1600);
    return () => clearTimeout(fallback);
  }, [openWelcome]);

  return (
    <View
      className="flex-1 items-center justify-center bg-drops-ink"
      onLayout={() => {
        SplashScreen.hideAsync();
      }}>
      <StatusBar style="light" />
      <DropsWordmark onFinish={openWelcome} />
    </View>
  );
}
