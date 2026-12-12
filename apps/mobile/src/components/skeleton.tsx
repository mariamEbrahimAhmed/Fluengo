import { View, type DimensionValue, type ViewProps } from 'react-native';
import { useTranslation } from 'react-i18next';

/**
 * Wraps a loading layout so screen readers hear one "Loading" instead of each grey block.
 * Lay the blocks out with className, e.g. `className="gap-2"`.
 */
export function SkeletonGroup({ children, ...rest }: ViewProps) {
  const { t } = useTranslation();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={t('common.loading')}
      {...rest}
    >
      {children}
    </View>
  );
}

type SkeletonProps = {
  width: DimensionValue;
  height: DimensionValue;
  /** Corner radius class, default `rounded-md` (12). */
  rounded?: 'rounded-sm' | 'rounded-md' | 'rounded-lg' | 'rounded-pill';
};

/** A grey loading block that pulses (Figma: 100% → 45% → 100% over 1.4 s), still when the OS asks for reduced motion. */
export function Skeleton({ width, height, rounded = 'rounded-md' }: SkeletonProps) {
  return (
    <View
      className={`bg-track animate-skeleton motion-reduce:animate-none ${rounded}`}
      style={{ width, height }}
    />
  );
}
