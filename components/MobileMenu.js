import { useEffect, useState } from 'react';
import { Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { Link, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import Icon from './Icon';
import Button from './Button';
import { Logo, navItems } from './Header';
import { bakery } from '../data/bakery';
import { colors, fonts, motion } from '../theme';

// Полноэкранное меню телефона: плавно выезжает сверху.
export default function MobileMenu({ open, onClose }) {
  const reduced = useReducedMotion();
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const progress = useSharedValue(0);
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    const duration = reduced ? 0 : motion.base;
    progress.value = withTiming(open ? 1 : 0, { duration, easing: Easing.out(Easing.cubic) });
    if (open) return;
    const t = setTimeout(() => setMounted(false), duration);
    return () => clearTimeout(t);
  }, [open, reduced, progress]);

  useEffect(() => {
    if (!open || Platform.OS !== 'web') return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * -40 }],
  }));

  if (!mounted) return null;

  return (
    <Animated.View
      role="dialog"
      aria-modal
      aria-label="Меню"
      style={[
        {
          position: Platform.OS === 'web' ? 'fixed' : 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 50,
          backgroundColor: colors.cream,
          paddingTop: insets.top,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 16,
        },
        animated,
      ]}
    >
      <View style={{ height: 72, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Logo />
        <Pressable role="button" accessibilityLabel="Закрыть меню" onPress={onClose} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="close" size={26} />
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: 8 }}>
      <View role="navigation" style={{ marginTop: 16, gap: 4 }}>
        {[...navItems, { href: '/order', label: 'Заказ' }].map((item) => {
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} asChild>
              <Pressable role="link" onPress={onClose} aria-current={active ? 'page' : undefined} style={{ minHeight: 56, justifyContent: 'center' }}>
                <Text style={{ fontFamily: fonts.display, fontSize: 36, color: active ? colors.caramelDark : colors.ink }}>{item.label}</Text>
              </Pressable>
            </Link>
          );
        })}
      </View>

      <View style={{ marginTop: 'auto', paddingTop: 24, gap: 12 }}>
        <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.inkSoft }}>
          {bakery.address} · {bakery.schedule.map((s) => `${s.days} ${s.hours}`).join(', ')}
        </Text>
        <Button title="Позвонить" icon="phone" variant="dark" fullWidth external={`tel:${bakery.phoneRaw}`} />
      </View>
      </ScrollView>
    </Animated.View>
  );
}
