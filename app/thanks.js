import { useState } from 'react';
import { View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Container from '../components/Container';
import Button from '../components/Button';
import Icon from '../components/Icon';
import { Body, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { useCart } from '../context/CartContext';
import { bakery } from '../data/bakery';
import { colors } from '../theme';

export const generateMetadata = () => seo(pages.thanks);

export default function Thanks() {
  const { isMobile, pick } = useBreakpoint();
  const { lastOrder } = useCart();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await Clipboard.setStringAsync(lastOrder.text);
      setCopied(true);
    } catch (e) {
      console.warn('Не удалось скопировать текст заказа', e);
    }
  };

  return (
    <Page meta={pages.thanks}>
      <Container style={{ paddingTop: pick({ mobile: 40, tablet: 64, desktop: 88 }), paddingBottom: 80, alignItems: 'center' }}>
        <View style={{ maxWidth: 620, width: '100%', alignItems: 'center', gap: 18 }}>
          <View style={{ width: 88, height: 88, borderRadius: 44, backgroundColor: colors.sageDark, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="check" size={44} color={colors.white} strokeWidth={2.4} />
          </View>
          <Heading level={1} style={{ textAlign: 'center' }}>
            Спасибо, заказ отправлен!
          </Heading>
          <Body muted style={{ textAlign: 'center' }}>
            Мы ответим в мессенджере и подтвердим время. Если чат не открылся, текст заказа уже в буфере обмена — вставьте его в сообщение
            или позвоните нам: {bakery.phone}.
          </Body>
          <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 12, marginTop: 8, alignSelf: isMobile ? 'stretch' : 'center', flexWrap: isMobile ? 'nowrap' : 'wrap', justifyContent: 'center' }}>
            {lastOrder ? (
              <>
                <Button title="Открыть чат ещё раз" icon="chat" external={lastOrder.url} fullWidth={isMobile} />
                <Button title={copied ? 'Скопировано' : 'Скопировать заказ'} icon={copied ? 'check' : 'copy'} variant="secondary" onPress={copy} fullWidth={isMobile} />
              </>
            ) : null}
            <Button title="На главную" variant="secondary" href="/" fullWidth={isMobile} />
          </View>
        </View>
      </Container>
    </Page>
  );
}
