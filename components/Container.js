import { View } from 'react-native';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { layout } from '../theme';

// Центрирует контент: maxWidth 1200 и боковые отступы по брейкпоинту.
export default function Container({ children, style, maxWidth = layout.maxWidth }) {
  const { gutter } = useBreakpoint();
  return (
    <View style={[{ width: '100%', maxWidth: maxWidth + gutter * 2, alignSelf: 'center', paddingHorizontal: gutter }, style]}>
      {children}
    </View>
  );
}
