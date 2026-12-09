import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import Page from '../components/Page';
import { pages, seo } from '../lib/seo';
import Container from '../components/Container';
import CartPanel from '../components/CartPanel';
import Button from '../components/Button';
import Field, { Choice } from '../components/Field';
import { Body, Eyebrow, Heading } from '../components/Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { useCart } from '../context/CartContext';
import { bakery } from '../data/bakery';
import { buildOrderText, messengerLink, validateOrder } from '../lib/order';
import { colors, fonts, radius } from '../theme';

const METHODS = { pickup: 'Самовывоз', delivery: 'Доставка' };
const channelName = bakery.orderChannel === 'whatsapp' ? 'WhatsApp' : 'Telegram';

export const generateMetadata = () => seo(pages.order);

export default function Order() {
  const { isDesktop, pick } = useBreakpoint();
  const router = useRouter();
  const { lines, loaded, clear, setLastOrder } = useCart();
  const [form, setForm] = useState({ name: '', phone: '', comment: '', method: 'pickup', address: '', time: bakery.pickupSlots[0] });
  const [tried, setTried] = useState(false);
  const [copied, setCopied] = useState(false);

  const errors = tried ? validateOrder(form) : {};
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const copyText = async (text) => {
    try {
      await Clipboard.setStringAsync(text);
      return true;
    } catch (e) {
      console.warn('Не удалось скопировать текст заказа', e);
      return false;
    }
  };

  const submit = () => {
    setTried(true);
    if (Object.keys(validateOrder(form)).length) return;
    const text = buildOrderText(lines, form);
    const url = messengerLink(bakery.orderChannel, text);
    // Копируем и открываем мессенджер в одном обработчике клика, иначе браузер может заблокировать окно.
    copyText(text);
    Linking.openURL(url).catch((e) => console.warn('Не удалось открыть мессенджер', e));
    setLastOrder({ text, url });
    clear();
    router.push('/thanks');
  };

  const copyOnly = async () => {
    setTried(true);
    if (Object.keys(validateOrder(form)).length) return;
    setCopied(await copyText(buildOrderText(lines, form)));
  };

  const top = pick({ mobile: 24, tablet: 40, desktop: 56 });

  if (!loaded) return <Page meta={pages.order}><View style={{ minHeight: 400 }} /></Page>;

  if (lines.length === 0) {
    return (
      <Page meta={pages.order}>
        <Container style={{ paddingTop: top, paddingBottom: 64, alignItems: 'flex-start', gap: 16, maxWidth: 640 }}>
          <Eyebrow>Заказ</Eyebrow>
          <Heading level={1}>Корзина пока пуста</Heading>
          <Body muted>Загляните в каталог: хлеб, булочки, пироги и десерты печём каждый день.</Body>
          <Button title="Перейти в каталог" href="/catalog" size="lg" style={{ marginTop: 8 }} />
        </Container>
      </Page>
    );
  }

  const formBlock = (
    <View style={styles.card}>
      <Heading level={2} style={{ fontSize: pick({ mobile: 26, tablet: 28, desktop: 30 }) }}>
        Ваши данные
      </Heading>
      <View style={{ flexDirection: isDesktop ? 'row' : 'column', gap: 16 }}>
        <View style={{ flex: isDesktop ? 1 : undefined }}>
          <Field nativeID="name" label="Имя" value={form.name} onChangeText={set('name')} error={errors.name} autoComplete="name" placeholder="Как к вам обращаться" />
        </View>
        <View style={{ flex: isDesktop ? 1 : undefined }}>
          <Field
            nativeID="phone"
            label="Телефон"
            value={form.phone}
            onChangeText={set('phone')}
            error={errors.phone}
            keyboardType="phone-pad"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 900 123-45-67"
          />
        </View>
      </View>
      <Choice label="Как получить" options={Object.values(METHODS)} value={METHODS[form.method]} onChange={(l) => set('method')(l === METHODS.delivery ? 'delivery' : 'pickup')} />
      {form.method === 'delivery' ? (
        <Field nativeID="address" label="Адрес доставки" value={form.address} onChangeText={set('address')} error={errors.address} autoComplete="street-address" placeholder="Улица, дом, квартира" hint={bakery.deliveryNote} />
      ) : (
        <Text style={styles.note}>
          Заберите заказ по адресу: {bakery.city}, {bakery.address}
        </Text>
      )}
      <Choice label="Удобное время" options={bakery.pickupSlots} value={form.time} onChange={set('time')} error={errors.time} />
      <Field nativeID="comment" label="Комментарий" value={form.comment} onChangeText={set('comment')} multiline placeholder="Например: нарезать хлеб, подписать открытку" />

      {Object.keys(errors).length ? (
        <Text role="alert" style={[styles.note, { color: colors.error }]}>
          Проверьте поля, отмеченные красным.
        </Text>
      ) : null}

      <View style={{ gap: 12 }}>
        <Button title={`Отправить в ${channelName}`} icon="chat" size="lg" fullWidth onPress={submit} />
        <Button title={copied ? 'Скопировано' : 'Скопировать текст заказа'} icon={copied ? 'check' : 'copy'} variant="secondary" fullWidth onPress={copyOnly} />
        <Text style={styles.note}>
          Откроется чат с пекарней, текст заказа уже будет в сообщении — останется нажать «Отправить». Оплата при получении.
        </Text>
      </View>
    </View>
  );

  return (
    <Page meta={pages.order}>
      <Container style={{ paddingTop: top, paddingBottom: 64 }}>
        <View style={{ gap: 12, marginBottom: 28 }}>
          <Eyebrow>Заказ</Eyebrow>
          <Heading level={1}>Оформление заказа</Heading>
        </View>
        {isDesktop ? (
          <View style={{ flexDirection: 'row', gap: 32, alignItems: 'flex-start' }}>
            <View style={{ flex: 1.4 }}>{formBlock}</View>
            <View style={{ flex: 1, position: 'sticky', top: 24 }}>
              <CartPanel title="Состав заказа" checkout={false} />
            </View>
          </View>
        ) : (
          <View style={{ gap: 20 }}>
            <CartPanel title="Состав заказа" checkout={false} />
            {formBlock}
          </View>
        )}
      </Container>
    </Page>
  );
}

const styles = {
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: 24, gap: 22, borderWidth: 1, borderColor: colors.line },
  note: { fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.inkSoft },
};
