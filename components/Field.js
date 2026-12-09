import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import CategoryChips from './CategoryChips';
import { colors, fonts, radius } from '../theme';

export default function Field({ label, error, hint, multiline, nativeID, ...inputProps }) {
  const [focused, setFocused] = useState(false);
  const errorId = `${nativeID}-error`;
  return (
    <View style={{ gap: 8 }}>
      <Text nativeID={`${nativeID}-label`} style={{ fontFamily: fonts.medium, fontSize: 15, color: colors.ink }}>
        {label}
      </Text>
      <TextInput
        nativeID={nativeID}
        aria-labelledby={`${nativeID}-label`}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        multiline={multiline}
        placeholderTextColor="#8C7766"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          minHeight: multiline ? 112 : 52,
          paddingHorizontal: 18,
          paddingVertical: multiline ? 14 : 0,
          borderRadius: radius.sm + 4,
          borderWidth: 1.5,
          borderColor: error ? colors.error : focused ? colors.caramel : colors.sandDeep,
          backgroundColor: colors.white,
          fontFamily: fonts.body,
          fontSize: 16,
          color: colors.ink,
          textAlignVertical: multiline ? 'top' : 'center',
          outlineStyle: 'none',
          boxShadow: focused ? `0 0 0 3px rgba(196,122,61,0.18)` : undefined,
        }}
        {...inputProps}
      />
      {error ? (
        <Text nativeID={errorId} role="alert" style={{ fontFamily: fonts.medium, fontSize: 14, color: colors.error }}>
          {error}
        </Text>
      ) : hint ? (
        <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.inkSoft }}>{hint}</Text>
      ) : null}
    </View>
  );
}

// Набор взаимоисключающих вариантов (самовывоз/доставка, время).
export function Choice({ label, options, value, onChange, error }) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ fontFamily: fonts.medium, fontSize: 15, color: colors.ink }}>{label}</Text>
      <CategoryChips options={options} value={value} onChange={onChange} label={label} scrollOnMobile={false} />
      {error ? <Text role="alert" style={{ fontFamily: fonts.medium, fontSize: 14, color: colors.error }}>{error}</Text> : null}
    </View>
  );
}
