import Svg, { Path } from 'react-native-svg';

import type { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

import { IconGlyphs, type GlyphPath, type IconName } from './icon-glyphs';

export type IconProps = {
  name: IconName;
  size?: number;
  /** Theme colour for the glyph (default `iconDefault`, `iconSystem` for Apple). Google keeps its brand colours. */
  color?: ThemeColor;
  /** Accessible name. Leave it out for decorative icons. */
  accessibilityLabel?: string;
};

export function Icon({
  name,
  size = 24,
  color = name === 'apple' ? 'iconSystem' : 'iconDefault',
  accessibilityLabel,
}: IconProps) {
  const tint = useTheme()[color];
  const paths: GlyphPath[] = IconGlyphs[name];

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      accessible={accessibilityLabel !== undefined}
      accessibilityLabel={accessibilityLabel}
    >
      {paths.map(({ d, stroke, fill }) => (
        <Path
          key={d}
          d={d}
          fill={fill === 'icon' ? tint : fill}
          stroke={stroke ? tint : undefined}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </Svg>
  );
}
