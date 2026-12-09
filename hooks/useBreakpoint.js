import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';
import { breakpoints, layout } from '../theme';

// true после гидрации. До неё (и при статическом рендере) считаем экран мобильным,
// чтобы HTML сервера и первый рендер клиента совпадали.
export const HydratedContext = createContext(false);

export function getBreakpoint(width) {
  if (width <= breakpoints.mobile) return 'mobile';
  if (width <= breakpoints.tablet) return 'tablet';
  if (width <= breakpoints.desktop) return 'desktop';
  return 'wide';
}

export function useBreakpoint() {
  const hydrated = useContext(HydratedContext);
  const dims = useWindowDimensions();
  const width = hydrated ? dims.width : 0;
  const height = hydrated ? dims.height : 0;
  const bp = getBreakpoint(width);
  return {
    bp,
    width,
    height,
    isMobile: bp === 'mobile',
    isTablet: bp === 'tablet',
    isDesktop: bp === 'desktop' || bp === 'wide',
    isLandscape: width > height,
    gutter: layout.gutter[bp],
    // pick({ mobile: 1, tablet: 2, desktop: 3, wide: 4 }) — значение для текущего брейкпоинта
    pick: (values) => values[bp] ?? values.desktop ?? values.mobile,
  };
}
