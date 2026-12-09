import { Pressable, Text, View } from 'react-native';
import { Link, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Container from './Container';
import Icon from './Icon';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { useCart } from '../context/CartContext';
import { bakery } from '../data/bakery';
import { colors, fonts, layout, radius } from '../theme';

export const navItems = [
  { href: '/', label: 'Главная' },
  { href: '/catalog', label: 'Каталог' },
  { href: '/about', label: 'О пекарне' },
  { href: '/contacts', label: 'Контакты' },
];

export function Logo({ light }) {
  return (
    <Link href="/" accessibilityLabel={`${bakery.fullName} — на главную`} style={{ outlineStyle: 'none' }}>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8, minHeight: 44, paddingTop: 6 }}>
        <Text style={{ fontFamily: fonts.display, fontSize: 28, color: light ? colors.cream : colors.ink, letterSpacing: -0.5 }}>
          {bakery.name}
        </Text>
        <Text style={{ fontFamily: fonts.medium, fontSize: 12, letterSpacing: 1.4, textTransform: 'uppercase', color: light ? colors.sand : colors.sageDark }}>
          пекарня
        </Text>
      </View>
    </Link>
  );
}

function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/order" asChild>
      <Pressable role="link" accessibilityLabel={count ? `Заказ, товаров: ${count}` : 'Заказ, корзина пуста'} style={styles.cartWrap}>
        {({ hovered, focused }) => (
          <View
            style={[
              styles.cart,
              hovered && { backgroundColor: colors.ink },
              focused && { boxShadow: `0 0 0 3px ${colors.cream}, 0 0 0 5px ${colors.caramel}` },
            ]}
          >
            <Icon name="bag" size={20} color={hovered ? colors.cream : colors.ink} />
            <Text style={[styles.cartText, hovered && { color: colors.cream }]}>Заказ</Text>
            {count > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{count}</Text>
              </View>
            ) : null}
          </View>
        )}
      </Pressable>
    </Link>
  );
}

export default function Header({ onOpenMenu }) {
  const { isMobile } = useBreakpoint();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { count } = useCart();

  return (
    <View role="banner" style={[styles.bar, { paddingTop: insets.top }]}>
      <Container style={styles.row}>
        <Logo />
        {isMobile ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Link href="/order" asChild>
              <Pressable role="link" accessibilityLabel={`Заказ, товаров: ${count}`} style={styles.iconBtn}>
                <Icon name="bag" />
                {count > 0 ? (
                  <View style={[styles.badge, styles.badgeFloat]}>
                    <Text style={styles.badgeText}>{count}</Text>
                  </View>
                ) : null}
              </Pressable>
            </Link>
            <Pressable role="button" accessibilityLabel="Открыть меню" onPress={onOpenMenu} style={styles.iconBtn}>
              <Icon name="menu" size={26} />
            </Pressable>
          </View>
        ) : (
          <View role="navigation" style={styles.nav}>
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} asChild>
                  <Pressable role="link" aria-current={active ? 'page' : undefined} style={styles.navLink}>
                    {({ hovered, focused }) => (
                      <View style={styles.navInner}>
                        <Text style={[styles.navText, (active || hovered) && { color: colors.ink }]}>{item.label}</Text>
                        <View style={[styles.underline, { transform: [{ scaleX: active ? 1 : hovered || focused ? 0.5 : 0 }] }]} />
                      </View>
                    )}
                  </Pressable>
                </Link>
              );
            })}
            <CartLink />
          </View>
        )}
      </Container>
    </View>
  );
}

const styles = {
  bar: {
    backgroundColor: 'rgba(250, 245, 236, 0.94)',
    backdropFilter: 'blur(10px)',
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
    zIndex: 20,
  },
  row: { height: layout.headerHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nav: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  navLink: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, outlineStyle: 'none' },
  navInner: { paddingVertical: 4 },
  navText: { fontFamily: fonts.medium, fontSize: 16, color: colors.inkSoft, transitionProperty: 'color', transitionDuration: '150ms' },
  underline: {
    height: 2,
    marginTop: 4,
    borderRadius: 2,
    backgroundColor: colors.caramel,
    transitionProperty: 'transform',
    transitionDuration: '250ms',
  },
  cartWrap: { marginLeft: 12, outlineStyle: 'none' },
  cart: {
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    outlineStyle: 'none',
    transitionProperty: 'background-color',
    transitionDuration: '180ms',
  },
  cartText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  badge: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    backgroundColor: colors.caramelDark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeFloat: { position: 'absolute', top: 4, right: 2 },
  badgeText: { fontFamily: fonts.semibold, fontSize: 12, color: colors.white },
  iconBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill },
};
