import { Text, View } from 'react-native';
import { Image } from 'expo-image';
import Button from './Button';
import { StepButton } from './AddToCart';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/order';
import { colors, fonts, radius } from '../theme';

// Состав заказа: на десктопе — боковая панель каталога, на странице заказа — сводка.
export default function CartPanel({ title = 'Ваш заказ', checkout = true }) {
  const { lines, total, count, setQty } = useCart();

  return (
    <View style={styles.panel} role="region" aria-label={title}>
      <View style={styles.head}>
        <Text style={styles.title} role="heading" aria-level={2}>
          {title}
        </Text>
        {count ? <Text style={styles.count}>{count} шт.</Text> : null}
      </View>

      {lines.length === 0 ? (
        <Text style={styles.empty}>Пока пусто. Нажмите «В заказ» на понравившейся выпечке.</Text>
      ) : (
        <View style={{ gap: 14 }}>
          {lines.map(({ product, qty }) => (
            <View key={product.id} style={styles.line}>
              <Image source={product.image} alt="" accessibilityLabel="" style={styles.thumb} contentFit="cover" />
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={styles.name} numberOfLines={2}>
                  {product.name}
                </Text>
                <View style={styles.lineFooter}>
                  <View style={styles.stepper}>
                    <StepButton icon="minus" light label={`Убрать одну «${product.name}»`} onPress={() => setQty(product.id, qty - 1)} />
                    <Text style={styles.qty}>{qty}</Text>
                    <StepButton icon="plus" light label={`Добавить ещё «${product.name}»`} onPress={() => setQty(product.id, qty + 1)} />
                  </View>
                  <Text style={styles.sum}>{formatPrice(product.price * qty)}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Итого</Text>
        <Text style={styles.total}>{formatPrice(total)}</Text>
      </View>
      {checkout ? <Button title="Оформить заказ" href="/order" fullWidth size="lg" disabled={!count} /> : null}
    </View>
  );
}

const styles = {
  panel: { backgroundColor: colors.sand, borderRadius: radius.lg, padding: 24, gap: 18 },
  head: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.ink },
  count: { fontFamily: fonts.medium, fontSize: 14, color: colors.inkSoft },
  empty: { fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.inkSoft },
  line: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  thumb: { width: 56, height: 56, borderRadius: 14, backgroundColor: colors.sandDeep },
  name: { fontFamily: fonts.medium, fontSize: 15, lineHeight: 20, color: colors.ink },
  lineFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 2 },
  qty: { minWidth: 24, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  sum: { fontFamily: fonts.semibold, fontSize: 15, color: colors.ink },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 16,
  },
  totalLabel: { fontFamily: fonts.medium, fontSize: 16, color: colors.inkSoft },
  total: { fontFamily: fonts.display, fontSize: 28, color: colors.ink },
};
