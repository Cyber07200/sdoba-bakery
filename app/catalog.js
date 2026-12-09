import { useState } from 'react';
import { View } from 'react-native';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Container from '../components/Container';
import CategoryChips from '../components/CategoryChips';
import ProductGrid from '../components/ProductGrid';
import CartPanel from '../components/CartPanel';
import { Body, Eyebrow, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { categories, products } from '../data/products';
import { layout } from '../theme';

const ALL = 'Всё';

export const generateMetadata = () => seo(pages.catalog);

export default function Catalog() {
  const { isDesktop, pick, width, gutter } = useBreakpoint();
  const [category, setCategory] = useState(ALL);
  const list = category === ALL ? products : products.filter((p) => p.category === category);
  const sidebar = 340;
  // Рядом с боковой корзиной карточки не должны становиться уже ~240px.
  const gridWidth = Math.min(width - gutter * 2, layout.maxWidth + sidebar) - 32 - Math.min(Math.max(width * 0.28, 280), sidebar);
  const columns = isDesktop ? Math.max(2, Math.min(pick(layout.catalogColumns), Math.floor(gridWidth / 240))) : undefined;

  return (
    <Page meta={pages.catalog}>
      <Container maxWidth={isDesktop ? layout.maxWidth + sidebar : layout.maxWidth} style={{ paddingTop: pick({ mobile: 24, tablet: 40, desktop: 56 }), paddingBottom: 64 }}>
        <View style={{ gap: 12, marginBottom: 24, maxWidth: 720 }}>
          <Eyebrow>Каталог</Eyebrow>
          <Heading level={1}>Свежая выпечка</Heading>
          <Body muted>Цены за штуку или целое изделие. Всё печём в день заказа.</Body>
        </View>

        <View style={{ marginBottom: pick({ mobile: 20, tablet: 28, desktop: 36 }) }}>
          <CategoryChips options={[ALL, ...categories]} value={category} onChange={setCategory} />
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 32 }}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <ProductGrid key={category} products={list} columns={columns} />
          </View>
          {isDesktop ? (
            <View style={{ width: '28%', maxWidth: sidebar, minWidth: 280, position: 'sticky', top: 24 }}>
              <CartPanel />
            </View>
          ) : null}
        </View>
      </Container>
    </Page>
  );
}
