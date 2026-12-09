import { Platform } from 'react-native';

export const colors = {
  cream: '#FAF5EC',
  ink: '#3B2A20',
  inkSoft: '#6B5444',
  caramel: '#C47A3D',
  caramelDark: '#9E5B26',
  sage: '#7A8B6F',
  sageDark: '#56664C',
  sand: '#F1E6D3',
  sandDeep: '#E6D5B8',
  white: '#FFFFFF',
  line: 'rgba(59, 42, 32, 0.12)',
  error: '#A33A2A',
  overlay: 'rgba(59, 42, 32, 0.45)',
};

// На вебе — стек с запасными шрифтами, пока Google Fonts грузятся.
const stack = (name, fallback) => Platform.select({ web: `${name}, ${fallback}`, default: name });

export const fonts = {
  display: stack('PlayfairDisplay_700Bold', 'Georgia, "Times New Roman", serif'),
  displayItalic: stack('PlayfairDisplay_400Regular_Italic', 'Georgia, serif'),
  body: stack('Inter_400Regular', 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'),
  medium: stack('Inter_500Medium', 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'),
  semibold: stack('Inter_600SemiBold', 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'),
};

// Ширина окна: mobile ≤ 640, tablet 641–1024, desktop 1025–1440, wide > 1440.
export const breakpoints = {
  mobile: 640,
  tablet: 1024,
  desktop: 1440,
};

export const space = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48, xxxl: 80 };

export const radius = { sm: 12, md: 20, lg: 28, pill: 999 };

export const layout = {
  maxWidth: 1200,
  gutter: { mobile: 16, tablet: 32, desktop: 48, wide: 48 },
  catalogColumns: { mobile: 1, tablet: 2, desktop: 3, wide: 4 },
  // На телефоне шире 420px каталог переходит на 2 колонки.
  mobileTwoColumnsFrom: 420,
  headerHeight: 72,
};

export const type = {
  hero: { mobile: 36, tablet: 48, desktop: 64, wide: 64 },
  h2: { mobile: 28, tablet: 36, desktop: 44, wide: 44 },
  h3: { mobile: 20, tablet: 22, desktop: 24, wide: 24 },
  body: { mobile: 16, tablet: 17, desktop: 18, wide: 18 },
  small: 14,
};

export const shadow = {
  soft: {
    shadowColor: '#3B2A20',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 10 },
    elevation: 3,
  },
  lift: {
    shadowColor: '#3B2A20',
    shadowOpacity: 0.14,
    shadowRadius: 32,
    shadowOffset: { width: 0, height: 16 },
    elevation: 6,
  },
};

export const motion = { fast: 180, base: 320, slow: 600 };
