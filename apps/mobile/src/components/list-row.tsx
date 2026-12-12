import type { ReactNode } from 'react';
import { I18nManager, Pressable, View } from 'react-native';

import type { TypographyVariant } from '@/constants/theme';

import { Icon } from './icons';
import { Switch } from './switch';
import { ThemedText } from './themed-text';

/**
 * Sizes as drawn in Figma:
 * - `sm` 32 tall: review options (Again, Hard…)
 * - `md` 40 tall with a shadow: settings
 * - `lg` 46 tall with 16 corners: Notebook (Saved words…)
 */
export type ListRowSize = 'sm' | 'md' | 'lg';

const SIZES: Record<
  ListRowSize,
  { row: string; label: TypographyVariant; value: TypographyVariant }
> = {
  sm: { row: 'h-8 gap-2 rounded-md ps-[13px] pe-3', label: 'bodyStrong', value: 'captionDefault' },
  md: {
    row: 'h-10 gap-1.5 rounded-md shadow-card ps-3.5 pe-3',
    label: 'bodyDefault',
    value: 'captionDefault',
  },
  lg: { row: 'h-[46px] gap-2.5 rounded-lg px-3', label: 'bodyMedium', value: 'bodyDefault' },
};

type ListRowBase = {
  /** Already-translated label: pass `t('…')`. */
  label: string;
  size?: ListRowSize;
  /** Shown before the label: an `<Icon />`, a coloured dot… */
  leading?: ReactNode;
};

type PressableRow = ListRowBase & {
  /** Shown at the end: "German", "24", "3 days"… */
  value?: string;
  onPress: () => void;
  /** Chevron at the end, default true. Off for rows that act in place (review options). */
  chevron?: boolean;
};

type ToggleRow = ListRowBase & {
  switchValue: boolean;
  onSwitchChange: (value: boolean) => void;
};

export type ListRowProps = PressableRow | ToggleRow;

/** One row on a white surface: optional leading icon, label, then a value and chevron or a switch. */
export function ListRow(props: ListRowProps) {
  const { label, size = 'md', leading } = props;
  const sizing = SIZES[size];
  const row = `flex-row items-center border border-border bg-surface ${sizing.row}`;

  const start = (
    <>
      {leading}
      <ThemedText type={sizing.label} className="flex-1" numberOfLines={1}>
        {label}
      </ThemedText>
    </>
  );

  if ('switchValue' in props) {
    return (
      <View className={row}>
        {start}
        <Switch
          value={props.switchValue}
          onValueChange={props.onSwitchChange}
          accessibilityLabel={label}
        />
      </View>
    );
  }

  const { value, onPress, chevron = true } = props;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      // `sm` rows are 32 tall with 12 between them: widen the touch area into the gaps.
      hitSlop={size === 'sm' ? { top: 6, bottom: 6 } : undefined}
      className={`${row} active:opacity-70`}
    >
      {start}
      {value !== undefined && (
        <ThemedText type={sizing.value} themeColor="textTertiary" numberOfLines={1}>
          {value}
        </ThemedText>
      )}
      {chevron && (
        // Points to the end of the row: flipped in right-to-left languages.
        <View style={I18nManager.isRTL && { transform: [{ scaleX: -1 }] }}>
          <Icon name="chevronRight" size={14} />
        </View>
      )}
    </Pressable>
  );
}
