import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import Container from './Container';
import Wave from './Wave';
import { Logo, navItems } from './Header';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { bakery } from '../data/bakery';
import { colors, fonts } from '../theme';

const label = { fontFamily: fonts.semibold, fontSize: 13, letterSpacing: 1.4, textTransform: 'uppercase', color: colors.sand, marginBottom: 10 };
const text = { fontFamily: fonts.body, fontSize: 15, lineHeight: 24, color: colors.cream };

function FooterLink({ href, external, children }) {
  const style = { ...text, minHeight: 44, paddingVertical: 10, textDecorationLine: 'underline', textDecorationColor: 'rgba(250,245,236,0.35)' };
  if (external) {
    return (
      <Text role="link" href={external} hrefAttrs={external.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : undefined} style={style}>
        {children}
      </Text>
    );
  }
  return (
    <Link href={href} style={style}>
      {children}
    </Link>
  );
}

export default function Footer({ background = colors.cream }) {
  const { isMobile, isDesktop } = useBreakpoint();
  return (
    <View role="contentinfo">
      <Wave color={colors.ink} background={background} />
      <View style={{ backgroundColor: colors.ink, paddingTop: 24, paddingBottom: 40 }}>
        <Container>
          <View style={{ flexDirection: isMobile ? 'column' : 'row', flexWrap: isMobile ? 'nowrap' : 'wrap', gap: isMobile ? 32 : 24, justifyContent: 'space-between' }}>
            <View style={{ width: isDesktop ? '32%' : '100%', gap: 12 }}>
              <Logo light />
              <Text style={[text, { color: colors.sand }]}>{bakery.tagline}. Печём каждое утро из простых продуктов.</Text>
            </View>
            <View style={{ minWidth: 160, flexGrow: 1, flexBasis: isMobile ? 'auto' : 0 }}>
              <Text style={label}>Разделы</Text>
              {[...navItems, { href: '/order', label: 'Заказ' }].map((n) => (
                <FooterLink key={n.href} href={n.href}>
                  {n.label}
                </FooterLink>
              ))}
            </View>
            <View style={{ minWidth: 180, flexGrow: 1, flexBasis: isMobile ? 'auto' : 0 }}>
              <Text style={label}>Адрес и часы</Text>
              <Text style={text}>
                {bakery.city}, {bakery.address}
              </Text>
              {bakery.schedule.map((s) => (
                <Text key={s.days} style={text}>
                  {s.days}: {s.hours}
                </Text>
              ))}
            </View>
            <View style={{ minWidth: 180, flexGrow: 1, flexBasis: isMobile ? 'auto' : 0 }}>
              <Text style={label}>Связаться</Text>
              <FooterLink external={`tel:${bakery.phoneRaw}`}>{bakery.phone}</FooterLink>
              <FooterLink external={`https://t.me/${bakery.messengers.telegram}`}>Telegram</FooterLink>
              <FooterLink external={`https://wa.me/${bakery.messengers.whatsapp}`}>WhatsApp</FooterLink>
            </View>
          </View>
          <Text style={[text, { color: colors.sand, fontSize: 13, marginTop: 40 }]}>
            © {new Date().getFullYear()} {bakery.fullName}
          </Text>
        </Container>
      </View>
    </View>
  );
}
