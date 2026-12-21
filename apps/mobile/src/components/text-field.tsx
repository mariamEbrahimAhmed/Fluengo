import { TextInput, View, type TextInputProps } from 'react-native';

import { Typography } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { ThemedText } from './themed-text';

export type TextFieldProps = TextInputProps & {
  /** Already-translated label, shown above the field: pass `t('…')`. */
  label: string;
  /** Already-translated error, shown below the field in red. */
  error?: string;
};

/** A labelled single-line text input. Not in Figma yet: styled from the Foundations tokens. */
export function TextField({ label, error, style, ...rest }: TextFieldProps) {
  const theme = useTheme();

  return (
    <View className="gap-2">
      <ThemedText type="bodyStrong">{label}</ThemedText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={theme.textTertiary}
        className={`h-13 rounded-md border-[1.5px] bg-surface px-4 ${error ? 'border-danger' : 'border-track'}`}
        style={[Typography.bodyLarge, { color: theme.textPrimary }, style]}
        {...rest}
      />
      {error && (
        <ThemedText type="captionStrong" themeColor="textDanger" accessibilityLiveRegion="polite">
          {error}
        </ThemedText>
      )}
    </View>
  );
}
