import { Pressable, ScrollView, Text, View } from 'react-native';
import { useBreakpoint } from '../hooks/useBreakpoint';
import { colors, fonts, radius } from '../theme';

// Фильтр категорий: на телефоне — горизонтальная прокрутка, шире — перенос строк.
export default function CategoryChips({ options, value, onChange, label = 'Категории', scrollOnMobile = true }) {
  const { isMobile, gutter } = useBreakpoint();

  const chips = options.map((opt) => {
    const active = opt === value;
    return (
      <Pressable
        key={opt}
        role="radio"
        aria-checked={active}
        onPress={() => onChange(opt)}
        style={({ hovered, focused }) => [
          styles.chip,
          active ? styles.active : hovered && { backgroundColor: colors.sand },
          focused && { boxShadow: `0 0 0 2px ${colors.cream}, 0 0 0 4px ${colors.caramel}` },
        ]}
      >
        <Text style={[styles.text, active && { color: colors.cream }]}>{opt}</Text>
      </Pressable>
    );
  });

  if (isMobile && scrollOnMobile) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        role="radiogroup"
        aria-label={label}
        style={{ marginHorizontal: -gutter }}
        contentContainerStyle={{ paddingHorizontal: gutter, gap: 8 }}
      >
        {chips}
      </ScrollView>
    );
  }
  return (
    <View role="radiogroup" aria-label={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {chips}
    </View>
  );
}

const styles = {
  chip: {
    minHeight: 44,
    paddingHorizontal: 20,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.sandDeep,
    justifyContent: 'center',
    outlineStyle: 'none',
    transitionProperty: 'background-color, border-color',
    transitionDuration: '160ms',
  },
  active: { backgroundColor: colors.ink, borderColor: colors.ink },
  text: { fontFamily: fonts.medium, fontSize: 15, color: colors.ink },
};
