import { useState, useSyncExternalStore } from 'react';
import { View } from 'react-native';
import { Slot, usePathname } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { PlayfairDisplay_400Regular_Italic, PlayfairDisplay_700Bold } from '@expo-google-fonts/playfair-display';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import Header from '../components/Header';
import MobileMenu from '../components/MobileMenu';
import CartBar from '../components/CartBar';
import { CartProvider } from '../context/CartContext';
import { HydratedContext, useBreakpoint } from '../hooks/useBreakpoint';
import { colors } from '../theme';

const subscribeNoop = () => () => {};

function Shell() {
  const { isMobile } = useBreakpoint();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // Закрываем меню при переходе на другую страницу или смене брейкпоинта.
  const screenKey = `${pathname}|${isMobile}`;
  const [prevKey, setPrevKey] = useState(screenKey);
  if (prevKey !== screenKey) {
    setPrevKey(screenKey);
    setMenuOpen(false);
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <StatusBar style="dark" />
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <Slot />
      <CartBar />
      {isMobile ? <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} /> : null}
    </View>
  );
}

export default function RootLayout() {
  // Не ждём шрифты: пока они грузятся, работают системные запасные из theme.js.
  useFonts({ PlayfairDisplay_700Bold, PlayfairDisplay_400Regular_Italic, Inter_400Regular, Inter_500Medium, Inter_600SemiBold });
  // false на сервере и во время гидрации, true — сразу после неё.
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);

  return (
    <HydratedContext.Provider value={hydrated}>
      <SafeAreaProvider>
        <CartProvider>
          <Shell />
        </CartProvider>
      </SafeAreaProvider>
    </HydratedContext.Provider>
  );
}
