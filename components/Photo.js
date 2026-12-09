import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { useReducedMotion } from 'react-native-reanimated';
import { colors, radius as r } from '../theme';

// Фото с фиксированными пропорциями, обрезкой cover и лёгким zoom при наведении.
export default function Photo({ source, alt, aspectRatio = 4 / 3, radius = r.md, zoom = true, eager, style, position = 'center' }) {
  const reduced = useReducedMotion();
  const [hover, setHover] = useState(false);
  const scale = zoom && hover && !reduced ? 1.05 : 1;

  return (
    <Pressable
      accessible={false}
      focusable={false}
      onHoverIn={() => setHover(true)}
      onHoverOut={() => setHover(false)}
      style={[{ aspectRatio, width: '100%', borderRadius: radius, overflow: 'hidden', backgroundColor: colors.sand, cursor: 'auto' }, style]}
    >
      <View style={{ flex: 1, transform: [{ scale }], transitionProperty: 'transform', transitionDuration: '700ms', transitionTimingFunction: 'cubic-bezier(.2,.7,.2,1)' }}>
        <Image
          source={source}
          alt={alt}
          accessibilityLabel={alt}
          contentFit="cover"
          contentPosition={position}
          transition={300}
          loading={eager ? 'eager' : 'lazy'}
          priority={eager ? 'high' : 'normal'}
          style={{ width: '100%', height: '100%' }}
        />
      </View>
    </Pressable>
  );
}
