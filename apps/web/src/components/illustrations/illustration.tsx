import Image, { type ImageProps } from 'next/image';

/** Illustrations exported from the "Illustrations" section of the Fluengo App UI Figma file. */
const Illustrations = {
  mascot: { src: '/illustrations/mascot.svg', width: 200, height: 186 },
  wordCards: { src: '/illustrations/word-cards.svg', width: 82, height: 68 },
} as const;

export type IllustrationName = keyof typeof Illustrations;

export type IllustrationProps = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  name: IllustrationName;
  /** Rendered width; height follows the artwork's aspect ratio. Defaults to the Figma size. */
  width?: number;
  /** Leave empty for decorative illustrations. */
  alt?: string;
};

export function Illustration({ name, width, alt = '', ...rest }: IllustrationProps) {
  const art = Illustrations[name];
  const w = width ?? art.width;

  return (
    <Image
      src={art.src}
      width={w}
      height={Math.round((w * art.height) / art.width)}
      alt={alt}
      {...rest}
    />
  );
}
