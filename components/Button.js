import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import Icon from './Icon';
import { colors, fonts, radius } from '../theme';

const variants = {
  primary: { bg: colors.caramelDark, bgHover: colors.ink, fg: colors.white, border: colors.caramelDark },
  dark: { bg: colors.ink, bgHover: colors.caramelDark, fg: colors.cream, border: colors.ink },
  secondary: { bg: 'transparent', bgHover: colors.sand, fg: colors.ink, border: colors.ink },
  light: { bg: colors.cream, bgHover: colors.white, fg: colors.ink, border: colors.cream },
};

// Кнопка или ссылка (href — внутренний маршрут, external — внешний URL).
export default function Button({ title, onPress, href, external, variant = 'primary', icon, size = 'md', fullWidth, disabled, accessibilityLabel, style }) {
  const v = variants[variant];
  const big = size === 'lg';

  const content = ({ hovered, pressed, focused }) => (
    <View
      style={[
        {
          minHeight: big ? 56 : 48,
          paddingHorizontal: big ? 28 : 22,
          paddingVertical: 8,
          borderRadius: radius.pill,
          borderWidth: 1.5,
          borderColor: hovered && !disabled && variant !== 'secondary' ? v.bgHover : v.border,
          backgroundColor: hovered && !disabled ? v.bgHover : v.bg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          opacity: disabled ? 0.45 : 1,
          transform: [{ scale: pressed && !disabled ? 0.97 : 1 }],
          transitionProperty: 'background-color, transform, box-shadow',
          transitionDuration: '200ms',
        },
        focused && { boxShadow: `0 0 0 3px ${colors.cream}, 0 0 0 5px ${colors.caramel}` },
      ]}
    >
      {icon ? <Icon name={icon} size={20} color={hovered && variant === 'primary' ? colors.cream : v.fg} /> : null}
      <Text
        style={{ flexShrink: 1, textAlign: 'center', fontFamily: fonts.semibold, fontSize: big ? 17 : 16, color: hovered && variant === 'primary' ? colors.cream : v.fg }}
      >
        {title}
      </Text>
    </View>
  );

  const pressableProps = {
    disabled,
    accessibilityLabel,
    role: href || external ? 'link' : 'button',
    // Link asChild принимает только плоский объект стилей.
    style: StyleSheet.flatten([{ alignSelf: fullWidth ? 'stretch' : 'flex-start', outlineStyle: 'none' }, style]),
  };

  if (href && !disabled) {
    return (
      <Link href={href} asChild>
        <Pressable {...pressableProps}>{content}</Pressable>
      </Link>
    );
  }
  if (external) {
    const isWeb = Platform.OS === 'web';
    const newTab = external.startsWith('http');
    return (
      <Pressable
        {...pressableProps}
        href={external}
        hrefAttrs={newTab ? { target: '_blank', rel: 'noopener noreferrer' } : undefined}
        onPress={onPress ?? (isWeb ? undefined : () => Linking.openURL(external))}
      >
        {content}
      </Pressable>
    );
  }
  return (
    <Pressable {...pressableProps} onPress={onPress}>
      {content}
    </Pressable>
  );
}
