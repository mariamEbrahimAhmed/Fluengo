import { Image, type ImageProps } from 'expo-image';

/** Illustrations exported from the "Illustrations" section of the Fluengo App UI Figma file. */
const Illustrations = {
  mascot: { source: require('@/assets/illustrations/mascot.svg'), width: 200, height: 186 },
  wordCards: { source: require('@/assets/illustrations/word-cards.svg'), width: 82, height: 68 },
} as const;

export type IllustrationName = keyof typeof Illustrations;

export type IllustrationProps = Omit<ImageProps, 'source'> & {
  name: IllustrationName;
  /** Rendered width; height follows the artwork's aspect ratio. Defaults to the Figma size. */
  width?: number;
};

/** Decorative by default: pass `accessibilityLabel` when the illustration carries meaning. */
export function Illustration({
  name,
  width,
  style,
  accessibilityLabel,
  ...rest
}: IllustrationProps) {
  const art = Illustrations[name];
  const w = width ?? art.width;

  return (
    <Image
      source={art.source}
      style={[{ width: w, height: (w * art.height) / art.width }, style]}
      contentFit="contain"
      accessible={accessibilityLabel !== undefined}
      accessibilityLabel={accessibilityLabel}
      {...rest}
    />
  );
}
