import { Text, View } from 'react-native';
import Photo from './Photo';
import AddToCart from './AddToCart';
import { formatPrice } from '../lib/order';
import { colors, fonts, radius, shadow } from '../theme';

export default function ProductCard({ product }) {
  return (
    <View style={styles.card} role="article">
      <Photo source={product.image} alt={product.name} aspectRatio={4 / 3} radius={radius.md} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.name} role="heading" aria-level={3}>
            {product.name}
          </Text>
        </View>
        <Text style={styles.desc}>{product.description}</Text>
        <View style={styles.footer}>
          <View style={{ flexShrink: 1 }}>
            <Text style={styles.price}>{formatPrice(product.price)}</Text>
            {product.weight ? <Text style={styles.weight}>{product.weight}</Text> : null}
          </View>
          <AddToCart product={product} />
        </View>
      </View>
    </View>
  );
}

const styles = {
  card: {
    flexGrow: 1,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: 10,
    ...shadow.soft,
  },
  body: { flexGrow: 1, paddingHorizontal: 10, paddingTop: 16, paddingBottom: 8, gap: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 },
  name: { fontFamily: fonts.display, fontSize: 21, lineHeight: 26, color: colors.ink, flexShrink: 1 },
  desc: { fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.inkSoft, flexGrow: 1 },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 8, flexWrap: 'wrap' },
  price: { fontFamily: fonts.semibold, fontSize: 19, color: colors.ink },
  weight: { fontFamily: fonts.body, fontSize: 13, color: colors.inkSoft, marginTop: 2 },
};
