import { Text } from 'react-native';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { colors, fonts, type } from '../theme';

const sizes = { 1: type.hero, 2: type.h2, 3: type.h3 };

export function Heading({ level = 2, children, style, color = colors.ink, ...rest }) {
  const { pick } = useBreakpoint();
  const size = pick(sizes[level]);
  return (
    <Text
      role="heading"
      aria-level={level}
      style={[{ fontFamily: fonts.display, fontSize: size, lineHeight: Math.round(size * 1.12), color, letterSpacing: level === 1 ? -0.5 : 0 }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export function Body({ children, style, muted, size, ...rest }) {
  const { pick } = useBreakpoint();
  const fontSize = size ?? pick(type.body);
  return (
    <Text
      style={[{ fontFamily: fonts.body, fontSize, lineHeight: Math.round(fontSize * 1.6), color: muted ? colors.inkSoft : colors.ink }, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

export function Eyebrow({ children, style, color = colors.sageDark }) {
  return (
    <Text style={[{ fontFamily: fonts.semibold, fontSize: 13, letterSpacing: 1.6, textTransform: 'uppercase', color }, style]}>
      {children}
    </Text>
  );
}
