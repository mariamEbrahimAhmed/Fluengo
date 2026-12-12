import { Pressable, type PressableProps } from 'react-native';

import { ThemedText } from './themed-text';

export type TextLinkProps = Omit<PressableProps, 'children'> & {
  /** Already-translated label: pass `t('…')`. */
  label: string;
  /** `default` is 14 bold ("See all"); `small` is 12 semibold ("Hide translation"). */
  size?: 'default' | 'small';
  /** `accent` (violet) or `danger` (red, for "Delete account"). */
  tone?: 'accent' | 'danger';
  /** `link` when it opens another screen, `button` when it does something in place. */
  accessibilityRole?: 'link' | 'button';
};

/** A tappable word or phrase with no button chrome. */
export function TextLink({
  label,
  size = 'default',
  tone = 'accent',
  accessibilityRole = 'button',
  className,
  ...rest
}: TextLinkProps) {
  return (
    <Pressable
      accessibilityRole={accessibilityRole}
      // The text is 11–14pt: widen the touch area towards 44 × 44.
      hitSlop={12}
      className={`active:opacity-60 ${className ?? ''}`}
      {...rest}
    >
      <ThemedText
        type={size === 'default' ? 'bodyBold' : 'captionStrong'}
        themeColor={tone === 'accent' ? 'textAccent' : 'textDanger'}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}
