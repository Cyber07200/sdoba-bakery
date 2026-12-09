import { useEffect } from 'react';
import { Pressable, Text } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import Icon from './Icon';
import { useCart } from '../context/CartContext';
import { colors, fonts, radius } from '../theme';

// «В заказ» → после нажатия превращается в счётчик с мягким «пружинящим» откликом.
export default function AddToCart({ product, fullWidth }) {
  const { qtyOf, add, setQty } = useCart();
  const qty = qtyOf(product.id);
  const reduced = useReducedMotion();
  const pop = useSharedValue(1);

  useEffect(() => {
    if (qty > 0 && !reduced) {
      pop.value = withSequence(withTiming(1.08, { duration: 120 }), withSpring(1, { damping: 9, stiffness: 220 }));
    }
  }, [qty, reduced, pop]);

  const animated = useAnimatedStyle(() => ({ transform: [{ scale: pop.value }] }));

  if (qty === 0) {
    return (
      <Pressable
        role="button"
        accessibilityLabel={`Добавить «${product.name}» в заказ`}
        onPress={() => add(product.id)}
        style={({ hovered, pressed, focused }) => [
          styles.add,
          fullWidth && { alignSelf: 'stretch' },
          hovered && { backgroundColor: colors.ink, borderColor: colors.ink },
          pressed && { transform: [{ scale: 0.96 }] },
          focused && styles.focus,
        ]}
      >
        <Icon name="plus" size={18} color={colors.white} strokeWidth={2.2} />
        <Text style={styles.addText}>В заказ</Text>
      </Pressable>
    );
  }

  return (
    <Animated.View style={[styles.stepper, fullWidth && { alignSelf: 'stretch' }, animated]}>
      <StepButton icon="minus" label={`Убрать одну «${product.name}»`} onPress={() => setQty(product.id, qty - 1)} />
      <Text style={styles.qty} aria-live="polite" accessibilityLabel={`${qty} в заказе`}>
        {qty}
      </Text>
      <StepButton icon="plus" label={`Добавить ещё «${product.name}»`} onPress={() => setQty(product.id, qty + 1)} />
    </Animated.View>
  );
}

export function StepButton({ icon, label, onPress, light }) {
  return (
    <Pressable
      role="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={({ hovered, focused }) => [
        styles.step,
        light && { backgroundColor: colors.cream },
        hovered && { backgroundColor: colors.white },
        focused && styles.focus,
      ]}
    >
      <Icon name={icon} size={18} strokeWidth={2.2} />
    </Pressable>
  );
}

const styles = {
  add: {
    minHeight: 46,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
    backgroundColor: colors.caramelDark,
    borderWidth: 1.5,
    borderColor: colors.caramelDark,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    transitionProperty: 'background-color, transform',
    transitionDuration: '180ms',
    outlineStyle: 'none',
  },
  addText: { fontFamily: fonts.semibold, fontSize: 15, color: colors.white },
  stepper: {
    minHeight: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.sand,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 1,
    alignSelf: 'flex-start',
    gap: 6,
  },
  step: {
    width: 46,
    height: 46,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
    outlineStyle: 'none',
  },
  qty: { minWidth: 28, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 16, color: colors.ink },
  focus: { boxShadow: `0 0 0 2px ${colors.cream}, 0 0 0 4px ${colors.caramel}` },
};
