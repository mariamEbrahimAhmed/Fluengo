import type { SVGProps } from 'react';

import { IconGlyphs, type GlyphPath, type IconName } from './icon-glyphs';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  name: IconName;
  size?: number;
  /** Accessible name. Leave it out for decorative icons. */
  label?: string;
};

/**
 * Colour comes from `currentColor`: set it with a text class, e.g. `text-icon-active`.
 * Default is `text-icon-default` (`text-icon-system` for Apple); passing `className` replaces it,
 * so include a colour class. Google keeps its brand colours.
 */
export function Icon({ name, size = 24, label, className, ...rest }: IconProps) {
  const paths: GlyphPath[] = IconGlyphs[name];
  const defaultColor = name === 'apple' ? 'text-icon-system' : 'text-icon-default';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className ?? defaultColor}
      {...rest}
    >
      {paths.map(({ d, stroke, fill }) => (
        <path
          key={d}
          d={d}
          fill={fill === 'icon' ? 'currentColor' : fill}
          stroke={stroke ? 'currentColor' : undefined}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
