import { Text, View } from 'react-native';
import Button from './Button';
import Icon from './Icon';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { bakery } from '../data/bakery';
import { messengerLink } from '../lib/order';
import { colors, fonts } from '../theme';

function Row({ icon, title, children }) {
  return (
    <View style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start' }}>
      <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.sand, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={icon} size={20} color={colors.caramelDark} />
      </View>
      <View style={{ flex: 1, gap: 2, paddingTop: 2 }}>
        <Text style={{ fontFamily: fonts.semibold, fontSize: 13, letterSpacing: 1.2, textTransform: 'uppercase', color: colors.sageDark }}>{title}</Text>
        {children}
      </View>
    </View>
  );
}

const value = { fontFamily: fonts.body, fontSize: 17, lineHeight: 26, color: colors.ink };

export function CallButtons({ size = 'lg' }) {
  const { isMobile } = useBreakpoint();
  const channel = bakery.orderChannel;
  return (
    <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 12, flexWrap: isMobile ? 'nowrap' : 'wrap' }}>
      <Button title="Позвонить" icon="phone" size={size} fullWidth={isMobile} external={`tel:${bakery.phoneRaw}`} />
      <Button
        title={`Написать в ${channel === 'whatsapp' ? 'WhatsApp' : 'Telegram'}`}
        icon="chat"
        variant="secondary"
        size={size}
        fullWidth={isMobile}
        external={messengerLink(channel)}
      />
    </View>
  );
}

export default function ContactInfo() {
  return (
    <View style={{ gap: 20 }}>
      <Row icon="pin" title="Адрес">
        <Text style={value}>
          {bakery.city}, {bakery.address}
        </Text>
      </Row>
      <Row icon="clock" title="Часы работы">
        {bakery.schedule.map((s) => (
          <Text key={s.days} style={value}>
            {s.days} <Text style={{ color: colors.inkSoft }}>·</Text> {s.hours}
          </Text>
        ))}
      </Row>
      <Row icon="phone" title="Телефон">
        <Text style={[value, { paddingVertical: 9, marginVertical: -9, alignSelf: 'flex-start' }]} role="link" href={`tel:${bakery.phoneRaw}`}>
          {bakery.phone}
        </Text>
      </Row>
    </View>
  );
}
