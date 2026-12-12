import { Pressable, type PressableProps } from 'react-native';

import { Icon, type IconName } from './icons';

export type IconButtonProps = Omit<PressableProps, 'children'> & {
  icon: IconName;
  /** Required: there is no visible text. Pass `t('…')`. */
  accessibilityLabel: string;
  /** Glyph size for `plain`: 24 (default) or 20 for header actions. `filled` is always a 16 glyph in a 32 circle. */
  size?: 24 | 20;
  /** `plain` is the glyph alone (back, bookmark); `filled` sits in a 32px `bg-subtle` circle (play). */
  variant?: 'plain' | 'filled';
};

/** An icon you tap. */
export function IconButton({
  icon,
  size = 24,
  variant = 'plain',
  className,
  ...rest
}: IconButtonProps) {
  const filled = variant === 'filled';
  const box = filled ? 32 : size;

  return (
    <Pressable
      accessibilityRole="button"
      // Pad the touch area to 44 × 44.
      hitSlop={(44 - box) / 2}
      className={`items-center justify-center active:opacity-60 disabled:opacity-50 ${
        filled ? 'size-8 rounded-pill bg-subtle' : ''
      } ${className ?? ''}`}
      {...rest}
    >
      <Icon name={icon} size={filled ? 16 : size} color="iconActive" />
    </Pressable>
  );
}
