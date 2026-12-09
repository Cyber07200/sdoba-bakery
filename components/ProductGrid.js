import { View } from 'react-native';
import ProductCard from './ProductCard';
import Reveal from './Reveal';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { layout } from '../theme';

export default function ProductGrid({ products, columns }) {
  const { bp, width, pick } = useBreakpoint();
  const cols =
    columns ?? (bp === 'mobile' ? (width >= layout.mobileTwoColumnsFrom ? 2 : 1) : pick(layout.catalogColumns));
  const gap = bp === 'mobile' ? 12 : 24;

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -gap / 2, rowGap: gap }}>
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % cols) * 80} style={{ width: `${100 / cols}%`, paddingHorizontal: gap / 2 }}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </View>
  );
}
