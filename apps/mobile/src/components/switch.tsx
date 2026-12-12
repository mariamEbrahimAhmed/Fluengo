import { useEffect } from 'react';
import { I18nManager, Pressable } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export type SwitchProps = {
  value: boolean;
  onValueChange: (value: boolean) => void;
  /** Already-translated name of the setting, e.g. `t('settings.notifications')`. */
  accessibilityLabel: string;
  disabled?: boolean;
};

// Figma: 30 × 18 track, 14 knob inset 2, so the knob travels 12.
const KNOB_TRAVEL = 12;

/** On/off toggle. On is from Figma; the off look (grey track, knob at the start) is assumed. */
export function Switch({ value, onValueChange, accessibilityLabel, disabled }: SwitchProps) {
  const position = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    position.value = withTiming(value ? 1 : 0, { duration: 150 });
  }, [value, position]);

  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: position.value * KNOB_TRAVEL * (I18nManager.isRTL ? -1 : 1) }],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      hitSlop={13}
      onPress={() => onValueChange(!value)}
      className={`h-[18px] w-[30px] justify-center rounded-pill px-0.5 disabled:opacity-50 ${value ? 'bg-action-primary' : 'bg-track'}`}
    >
      <Animated.View className="size-3.5 rounded-pill bg-white" style={knobStyle} />
    </Pressable>
  );
}
