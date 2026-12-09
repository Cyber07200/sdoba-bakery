import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// Волнистый разделитель секций. color — цвет следующей (или предыдущей при flip) секции.
export default function Wave({ color, background = 'transparent', flip = false, height = 48 }) {
  return (
    <View style={{ height, backgroundColor: background, transform: flip ? [{ scaleY: -1 }] : undefined, marginTop: flip ? -1 : 0, marginBottom: flip ? 0 : -1, zIndex: 1 }} aria-hidden>
      <Svg width="100%" height="100%" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <Path
          d="M0 34 C 160 6, 320 6, 480 28 S 800 58, 960 36 S 1280 4, 1440 26 L1440 60 L0 60 Z"
          fill={color}
        />
      </Svg>
    </View>
  );
}
