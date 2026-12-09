import { createElement } from 'react';
import { Platform, View } from 'react-native';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Section from '../components/Section';
import Button from '../components/Button';
import ContactInfo, { CallButtons } from '../components/ContactInfo';
import { Body, Eyebrow, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { bakery } from '../data/bakery';
import { colors, radius } from '../theme';

function MapEmbed() {
  const { isMobile } = useBreakpoint();
  return (
    <View style={{ width: '100%', aspectRatio: isMobile ? 4 / 5 : 16 / 7, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.sand }}>
      {Platform.OS === 'web'
        ? createElement('iframe', {
            src: bakery.mapEmbedUrl,
            title: `Карта: ${bakery.fullName}, ${bakery.address}`,
            loading: 'lazy',
            style: { border: 0, width: '100%', height: '100%' },
            allowFullScreen: true,
          })
        : null}
    </View>
  );
}

export const generateMetadata = () => seo(pages.contacts);

export default function Contacts() {
  const { isDesktop, pick } = useBreakpoint();
  return (
    <Page meta={pages.contacts}>
      <Section style={{ paddingTop: pick({ mobile: 24, tablet: 40, desktop: 56 }) }}>
        <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: isDesktop ? 56 : 32, marginBottom: 40 }}>
          <View style={{ flex: isDesktop ? 1 : undefined, gap: 16 }}>
            <Eyebrow>Контакты</Eyebrow>
            <Heading level={1}>Приходите, звоните, пишите</Heading>
            <Body muted>Заказ можно забрать самостоятельно или оформить доставку. {bakery.deliveryNote}</Body>
            <View style={{ marginTop: 12 }}>
              <CallButtons />
            </View>
          </View>
          <View style={{ flex: isDesktop ? 1 : undefined, backgroundColor: colors.sand, borderRadius: radius.lg, padding: 28 }}>
            <ContactInfo />
          </View>
        </View>
        <MapEmbed />
        <View style={{ marginTop: 16 }}>
          <Button title="Открыть в Яндекс Картах" variant="secondary" icon="pin" external={bakery.mapUrl} />
        </View>
      </Section>
    </Page>
  );
}
