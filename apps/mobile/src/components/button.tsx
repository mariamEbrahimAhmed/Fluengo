import { Pressable, type PressableProps } from 'react-native';

import type { ThemeColor } from '@/constants/theme';

import { Icon, type IconName } from './icons';
import { ThemedText } from './themed-text';

export type ButtonVariant = 'primary' | 'secondary' | 'inverse';
export type ButtonShape = 'pill' | 'rounded';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  /** Already-translated label: pass `t('…')`. */
  label: string;
  variant?: ButtonVariant;
  /** `pill` is 52 tall and fully round; `rounded` is 44 tall with 12 corners. */
  shape?: ButtonShape;
  /** Optional leading icon, 20pt. */
  icon?: IconName;
};

const VARIANTS = {
  primary: { className: 'bg-action-primary', text: 'textOnPrimary' },
  secondary: { className: 'bg-surface border-[1.5px] border-track', text: 'textPrimary' },
  inverse: { className: 'bg-action-inverse', text: 'textOnPrimary' },
} as const;

const SHAPES = {
  pill: 'h-13 rounded-pill',
  rounded: 'h-11 rounded-md',
};

/** The app's button. It fills its container's width; wrap it to make it narrower. */
export function Button({ label, variant = 'primary', shape = 'pill', icon, ...rest }: ButtonProps) {
  const { className, text } = VARIANTS[variant];
  const textColor: ThemeColor = text;

  return (
    <Pressable
      accessibilityRole="button"
      // Pressed and disabled looks are not in Figma: assumed.
      className={`flex-row items-center justify-center gap-2.5 px-6 active:opacity-85 disabled:opacity-50 ${SHAPES[shape]} ${className}`}
      {...rest}
    >
      {icon && <Icon name={icon} size={20} color={textColor} />}
      <ThemedText type="bodyBold" themeColor={textColor} numberOfLines={1}>
        {label}
      </ThemedText>
    </Pressable>
  );
}
