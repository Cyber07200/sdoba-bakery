import { Pressable, Text, View } from 'react-native';
import { Link } from 'expo-router';
import Container from './Container';
import Wave from './Wave';
import Icon from './Icon';
import { Eyebrow, Heading } from './Typography';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { colors, fonts } from '../theme';

// Секция с фоном; prev/next — цвета соседних секций для волнистых переходов.
export default function Section({ bg = colors.cream, prev, next, children, style, maxWidth }) {
  const { pick } = useBreakpoint();
  const pad = pick({ mobile: 48, tablet: 64, desktop: 88, wide: 96 });
  return (
    <View style={{ backgroundColor: bg }}>
      {prev ? <Wave color={bg} background={prev} /> : null}
      <Container maxWidth={maxWidth} style={[{ paddingVertical: pad }, style]}>
        {children}
      </Container>
      {next ? <Wave color={bg} background={next} flip /> : null}
    </View>
  );
}

export function SectionTitle({ eyebrow, title, link, linkLabel, level = 2 }) {
  const { isMobile } = useBreakpoint();
  return (
    <View
      style={{
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'flex-start' : 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
        marginBottom: isMobile ? 24 : 40,
      }}
    >
      <View style={{ gap: 10, flexShrink: 1 }}>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Heading level={level}>{title}</Heading>
      </View>
      {link ? (
        <Link href={link} asChild>
          <Pressable role="link" style={{ flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 }}>
            <Text style={{ fontFamily: fonts.semibold, fontSize: 16, color: colors.caramelDark }}>{linkLabel}</Text>
            <Icon name="arrow" size={18} color={colors.caramelDark} />
          </Pressable>
        </Link>
      ) : null}
    </View>
  );
}
