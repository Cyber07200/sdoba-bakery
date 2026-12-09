import { Text, View } from 'react-native';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Section from '../components/Section';
import Photo from '../components/Photo';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import { Body, Eyebrow, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { bakery } from '../data/bakery';
import { colors, fonts, radius } from '../theme';

const photos = {
  main: require('../assets/images/products/cheesecake.webp'),
  a: require('../assets/images/products/donuts.webp'),
  b: require('../assets/images/products/kartoshka.webp'),
  c: require('../assets/images/products/anthill.webp'),
  team: require('../assets/images/team/team.webp'),
  baker: require('../assets/images/team/baker.webp'),
};

const values = [
  { n: '01', title: 'Время вместо химии', text: 'Тесто созревает до 18 часов. Так хлеб получается ароматным и дольше остаётся свежим, без улучшителей.' },
  { n: '02', title: 'Простые продукты', text: 'Мука от небольших мельниц, фермерские сливки и масло, сезонные ягоды. Состав каждой позиции расскажем.' },
  { n: '03', title: 'Свежесть каждый день', text: 'Печём малыми партиями несколько раз в день. Вечером остатки отдаём со скидкой, а не на завтрашнюю витрину.' },
];

export const generateMetadata = () => seo(pages.about);

export default function About() {
  const { isMobile, isDesktop, pick } = useBreakpoint();

  return (
    <Page meta={pages.about} footerBackground={colors.sand}>
      <Section style={{ paddingTop: pick({ mobile: 24, tablet: 40, desktop: 56 }) }}>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 56 : 28, alignItems: isDesktop ? 'center' : 'stretch' }}>
          <View style={{ flex: isDesktop ? 1 : undefined, gap: 18 }}>
            <Eyebrow>О пекарне</Eyebrow>
            <Heading level={1}>Печём так, как пекли бы для своих</Heading>
            <Body muted>
              {bakery.fullName} появилась из домашней привычки печь хлеб по выходным. Друзья просили «ещё буханку», соседи заглядывали на
              запах, и однажды мы сняли маленькое помещение с настоящей печью.
            </Body>
            <Body muted>
              Сегодня у нас небольшая команда пекарей и кондитеров. Утром — хлеб и сдоба, днём — пироги, к вечеру — десерты к чаю. Рецепты
              мы не меняем ради скорости.
            </Body>
          </View>
          <View style={{ flex: isDesktop ? 1 : undefined }}>
            <Photo source={photos.main} alt="Чизкейк на подставке и кусочек с клубникой" aspectRatio={isMobile ? 4 / 3 : 5 / 4} radius={radius.lg} eager />
          </View>
        </View>
      </Section>

      <Section bg={colors.sand} prev={colors.cream} next={colors.cream}>
        <Reveal>
          <View style={{ gap: 12, marginBottom: isMobile ? 28 : 44 }}>
            <Eyebrow>Ценности</Eyebrow>
            <Heading level={2}>Во что мы верим</Heading>
          </View>
        </Reveal>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 20 }}>
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 100} style={{ flex: isDesktop ? 1 : undefined }}>
              <View style={{ flexGrow: 1, backgroundColor: colors.cream, borderRadius: radius.lg, padding: 28, gap: 12 }}>
                <Text style={{ fontFamily: fonts.display, fontSize: 40, color: colors.sageDark }}>{v.n}</Text>
                <Heading level={3}>{v.title}</Heading>
                <Body muted>{v.text}</Body>
              </View>
            </Reveal>
          ))}
        </View>
      </Section>

      <Section>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 56 : 28, alignItems: isDesktop ? 'center' : 'stretch' }}>
          <Reveal style={{ flex: isDesktop ? 1 : undefined }}>
            <View style={{ gap: 18 }}>
              <Eyebrow>Команда</Eyebrow>
              <Heading level={2}>Люди, которые встают раньше всех</Heading>
              <Body muted>
                Наши пекари приходят до рассвета, чтобы к открытию на полках был горячий хлеб. Кондитеры отвечают за сдобу и десерты, а
                за прилавком вас встретят те же люди, что пекли вашу булочку.
              </Body>
              <Body muted>Мы любим своё дело и всегда рады рассказать, как и из чего печём.</Body>
            </View>
          </Reveal>
          <Reveal delay={100} style={{ flex: isDesktop ? 1.2 : undefined }}>
            <Photo source={photos.team} alt="Команда пекарни в фартуках с корзиной хлеба, скалкой и лопатой" aspectRatio={4 / 3} radius={radius.lg} />
          </Reveal>
        </View>
        <Reveal style={{ marginTop: isMobile ? 20 : 32 }}>
          <Photo
            source={photos.baker}
            alt="Пекарь формирует круассаны на мраморном столе, на заднем плане печи и свежий хлеб"
            aspectRatio={isMobile ? 4 / 3 : 21 / 9}
            radius={radius.lg}
            position={{ left: '50%', top: '35%' }}
          />
        </Reveal>
      </Section>

      <Section bg={colors.sand} prev={colors.cream}>
        <Reveal>
          <View style={{ gap: 12, marginBottom: isMobile ? 24 : 40 }}>
            <Eyebrow>Витрина</Eyebrow>
            <Heading level={2}>Немного из того, что мы печём</Heading>
          </View>
        </Reveal>
        <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 20 }}>
          <Reveal style={{ flex: isMobile ? undefined : 1.3 }}>
            <Photo source={photos.a} alt="Пончики с разной глазурью на тарелке" aspectRatio={isMobile ? 4 / 3 : 1} radius={radius.lg} />
          </Reveal>
          <View style={{ flex: isMobile ? undefined : 1, gap: 20 }}>
            <Reveal delay={100}>
              <Photo source={photos.b} alt="Пирожные «Картошка» с кремом" aspectRatio={isMobile ? 4 / 3 : 16 / 10} radius={radius.lg} />
            </Reveal>
            <Reveal delay={200}>
              <Photo source={photos.c} alt="Торт «Муравейник» и кусочек на тарелке" aspectRatio={isMobile ? 4 / 3 : 16 / 10} radius={radius.lg} />
            </Reveal>
          </View>
        </View>
        <View style={{ marginTop: 40, alignItems: isMobile ? 'stretch' : 'flex-start' }}>
          <Button title="Перейти в каталог" href="/catalog" size="lg" fullWidth={isMobile} />
        </View>
      </Section>
    </Page>
  );
}
