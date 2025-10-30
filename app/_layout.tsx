// app/layout.tsx (recommended)
import { CartProvider } from '@/context/CartContext';
import { COLORS } from '@/utils/constants';
import { Stack } from 'expo-router';
import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <CartProvider>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        {/* Let file-system routing handle screens */}
        <Stack screenOptions={{ headerShown: false }} />
      </CartProvider>
    </SafeAreaProvider>
  );
}
