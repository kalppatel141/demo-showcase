import { Geist_400Regular, Geist_500Medium, useFonts } from '@expo-google-fonts/geist';
import { Image } from 'expo-image';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { cssInterop } from 'nativewind';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import '@/global.css';

cssInterop(Image, { className: 'style' });

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  useFonts({
    Geist_400Regular,
    Geist_500Medium,
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#1B1B1B' },
          }}>
          <Stack.Screen name="index" options={{ animation: 'none' }} />
          <Stack.Screen
            name="welcome"
            options={{
              animation: 'fade',
              animationDuration: 350,
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="login"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="sign-up"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="verify"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="password"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="account-created"
            options={{
              animation: 'slide_from_right',
              gestureEnabled: false,
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="home"
            options={{
              animation: 'fade',
              animationDuration: 350,
              gestureEnabled: false,
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="addresses"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="product"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="cart"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="checkout"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="voucher"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="voucher-terms"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="shipping"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="payment-method"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="payment"
            options={{
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
          <Stack.Screen
            name="payment-success"
            options={{
              animation: 'slide_from_right',
              gestureEnabled: false,
              contentStyle: { backgroundColor: '#FFFFFF' },
            }}
          />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
