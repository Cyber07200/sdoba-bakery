import { Platform, Text, View } from 'react-native';
import { usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Button from './Button';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/order';
import { colors, fonts } from '../theme';

export const CART_BAR_HEIGHT = 76;

// Видна на телефоне и планшете: в каталоге всегда, на других страницах — когда в корзине что-то есть.
export function useCartBarVisible() {
  const { isDesktop } = useBreakpoint();
  const { count } = useCart();
  const pathname = usePathname();
  if (isDesktop || pathname === '/order' || pathname === '/thanks') return false;
  return pathname === '/catalog' || count > 0;
}

export default function CartBar() {
  const visible = useCartBarVisible();
  const { count, total } = useCart();
  const insets = useSafeAreaInsets();
  if (!visible) return null;

  return (
    <View
      role="region"
      aria-label="Итог заказа"
      style={{
        position: Platform.OS === 'web' ? 'fixed' : 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 30,
        backgroundColor: colors.ink,
        paddingBottom: insets.bottom,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: '0 -8px 30px rgba(59,42,32,0.18)',
      }}
    >
      <View style={{ height: CART_BAR_HEIGHT, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, maxWidth: 760, width: '100%', alignSelf: 'center' }}>
        <View style={{ flexShrink: 1 }}>
          <Text style={{ fontFamily: fonts.medium, fontSize: 13, color: colors.sand }}>
            {count ? `В заказе ${count} шт.` : 'Корзина пуста'}
          </Text>
          <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.cream }}>{formatPrice(total)}</Text>
        </View>
        <Button title="Оформить" href="/order" variant="light" disabled={!count} />
      </View>
    </View>
  );
}
