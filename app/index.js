import { useState } from 'react';
import { Text, View } from 'react-native';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Container from '../components/Container';
import Section, { SectionTitle } from '../components/Section';
import Photo from '../components/Photo';
import Button from '../components/Button';
import Reveal from '../components/Reveal';
import ProductGrid from '../components/ProductGrid';
import ContactInfo, { CallButtons } from '../components/ContactInfo';
import { Body, Eyebrow, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { bakery, reviews } from '../data/bakery';
import { products } from '../data/products';
import { colors, fonts, radius, shadow } from '../theme';

const heroImage = require('../assets/images/products/semla.webp');
const aboutImage = require('../assets/images/products/cream-buns.webp');

const values = ['Живая закваска и долгая ферментация', 'Сливочное масло, без маргарина и улучшителей', 'Печём малыми партиями несколько раз в день'];

function Hero() {
  const { isMobile, isDesktop, width, pick } = useBreakpoint();
  const giant = Math.min(Math.max(width, 320) * (isMobile ? 0.3 : 0.24), 300);
  const opensAt = bakery.schedule[0].hours.split('–')[0].trim();
  // Гигантское слово заходит под фото, но не дальше нижнего края текстовой колонки.
  const [heights, setHeights] = useState({ text: 0, photo: 0 });
  const measure = (key) => (e) => {
    const h = e.nativeEvent.layout.height;
    setHeights((prev) => (prev[key] === h ? prev : { ...prev, [key]: h }));
  };
  const overlap = Math.max(0, Math.min(giant * 0.42, heights.photo - heights.text - 16));

  const photo = (
    <View onLayout={measure('photo')} style={{ width: isMobile ? '100%' : '48%', zIndex: 2 }}>
      <Photo source={heroImage} alt="Булочки-семлы со взбитыми сливками на тарелке" aspectRatio={isMobile ? 5 / 4 : 4 / 5} radius={radius.lg} eager zoom={false} />
      <View style={[styles.sticker, isMobile ? { right: 12, bottom: -22 } : { left: -32, top: 48 }]}>
        <Text style={styles.stickerSmall}>открыто</Text>
        <Text style={styles.stickerBig}>с {opensAt}</Text>
      </View>
    </View>
  );

  const text = (
    <View onLayout={measure('text')} style={{ width: isMobile ? '100%' : '48%', gap: pick({ mobile: 16, tablet: 20, desktop: 24 }), paddingTop: isDesktop ? 24 : 0 }}>
      <Eyebrow>{bakery.tagline}</Eyebrow>
      <Heading level={1}>Хлеб и сдоба из печи каждое утро</Heading>
      <Body muted style={{ maxWidth: 520 }}>
        {bakery.description}
      </Body>
      <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 12, marginTop: 8, flexWrap: isMobile ? 'nowrap' : 'wrap' }}>
        <Button title="Заказать" icon="bag" size="lg" href="/catalog" fullWidth={isMobile} />
        <Button title="Как нас найти" variant="secondary" size="lg" href="/contacts" fullWidth={isMobile} />
      </View>
    </View>
  );

  return (
    <Container style={{ paddingTop: pick({ mobile: 16, tablet: 40, desktop: 56 }) }}>
      <View style={{ flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: isMobile ? 0 : 24, zIndex: 2 }}>
        {isMobile ? photo : text}
        {isMobile ? (
          <Text aria-hidden style={[styles.giant, { fontSize: giant, lineHeight: giant * 1.05, marginTop: 20, marginBottom: giant * 0.18 }]}>
            {bakery.name}
          </Text>
        ) : null}
        {isMobile ? text : photo}
      </View>
      {!isMobile ? (
        <Text aria-hidden numberOfLines={1} style={[styles.giant, { fontSize: giant, lineHeight: giant * 1.05, marginTop: -overlap }]}>
          {bakery.name}
        </Text>
      ) : null}
    </Container>
  );
}

function Reviews() {
  const { isDesktop } = useBreakpoint();
  return (
    <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 20 }}>
      {reviews.map((r, i) => (
        <Reveal key={r.id} delay={i * 100} style={{ flex: isDesktop ? 1 : undefined }}>
          <View style={styles.review}>
            <Text aria-hidden style={styles.quote}>
              “
            </Text>
            <Body style={{ flexGrow: 1 }}>{r.text}</Body>
            <Text style={styles.author}>— {r.author}</Text>
          </View>
        </Reveal>
      ))}
    </View>
  );
}

export const generateMetadata = () => seo(pages.home);

export default function Home() {
  const { isMobile, isDesktop } = useBreakpoint();
  const hits = products.filter((p) => p.featured);

  return (
    <Page meta={pages.home} footerBackground={colors.cream}>
      <Hero />

      <Section bg={colors.sand} prev={colors.cream} next={colors.cream}>
        <Reveal>
          <SectionTitle eyebrow="Хиты" title="То, за чем возвращаются" link="/catalog" linkLabel="Весь каталог" />
        </Reveal>
        <ProductGrid products={hits} columns={isMobile ? undefined : isDesktop ? 3 : 2} />
      </Section>

      <Section>
        <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 28 : 56, alignItems: 'center' }}>
          <Reveal style={{ width: isMobile ? '100%' : '45%' }}>
            <Photo source={aboutImage} alt="Сдобные булочки с кремом и сахарной пудрой" aspectRatio={isMobile ? 4 / 3 : 4 / 5} radius={radius.lg} />
          </Reveal>
          <Reveal delay={120} style={{ flex: isMobile ? undefined : 1 }}>
            <View style={{ gap: 18 }}>
              <Eyebrow>О нас</Eyebrow>
              <Heading level={2}>Маленькая пекарня с большой печью</Heading>
              <Body muted>
                Мы начинали с одной закваски и пары рецептов от бабушки. Сейчас печём хлеб, сдобу и десерты для всего района, но
                подход не поменяли: никакой спешки и только понятный состав.
              </Body>
              <View style={{ gap: 12, marginTop: 4 }}>
                {values.map((v) => (
                  <View key={v} style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                    <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.sage, marginTop: 9 }} />
                    <Body style={{ flex: 1 }}>{v}</Body>
                  </View>
                ))}
              </View>
              <Button title="Подробнее о пекарне" variant="secondary" href="/about" style={{ marginTop: 8 }} />
            </View>
          </Reveal>
        </View>
      </Section>

      <Section bg={colors.sand} prev={colors.cream} next={colors.cream}>
        <Reveal>
          <SectionTitle eyebrow="Отзывы" title="Что говорят гости" />
        </Reveal>
        <Reviews />
      </Section>

      <Section>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 56 : 32 }}>
          <Reveal style={{ flex: isDesktop ? 1 : undefined }}>
            <View style={{ gap: 16 }}>
              <Eyebrow>Контакты</Eyebrow>
              <Heading level={2}>Заходите на чай или заберите заказ</Heading>
              <Body muted>Самовывоз в любое время работы. {bakery.deliveryNote}</Body>
              <View style={{ marginTop: 12 }}>
                <CallButtons />
              </View>
            </View>
          </Reveal>
          <Reveal delay={120} style={{ flex: isDesktop ? 1 : undefined }}>
            <View style={styles.contactCard}>
              <ContactInfo />
              <Button title="Карта и как добраться" variant="secondary" href="/contacts" fullWidth={isMobile} />
            </View>
          </Reveal>
        </View>
      </Section>
    </Page>
  );
}

const styles = {
  giant: {
    fontFamily: fonts.display,
    color: colors.caramel,
    letterSpacing: -2,
    zIndex: 1,
  },
  sticker: {
    position: 'absolute',
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: colors.sageDark,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
    ...shadow.lift,
  },
  stickerSmall: { fontFamily: fonts.medium, fontSize: 13, color: colors.white, letterSpacing: 1, textTransform: 'uppercase' },
  stickerBig: { fontFamily: fonts.display, fontSize: 24, color: colors.white },
  review: { flexGrow: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 28, gap: 12, ...shadow.soft },
  quote: { fontFamily: fonts.display, fontSize: 64, lineHeight: 56, color: colors.caramel, height: 40 },
  author: { fontFamily: fonts.semibold, fontSize: 15, color: colors.inkSoft },
  contactCard: { backgroundColor: colors.white, borderRadius: radius.lg, padding: 28, gap: 28, ...shadow.soft },
};
