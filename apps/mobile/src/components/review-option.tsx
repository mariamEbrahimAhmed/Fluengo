import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { ListRow } from './list-row';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

const DOT: Record<ReviewRating, string> = {
  again: 'bg-rating-again',
  hard: 'bg-rating-hard',
  good: 'bg-rating-good',
  easy: 'bg-rating-easy',
};

type ReviewOptionProps = {
  rating: ReviewRating;
  /** Already-translated time until the word comes back, e.g. "1 min", "3 days". */
  interval: string;
  onPress: () => void;
};

/** One answer on the review card: a small ListRow with the rating's coloured dot and name. */
export function ReviewOption({ rating, interval, onPress }: ReviewOptionProps) {
  const { t } = useTranslation();

  return (
    <ListRow
      size="sm"
      leading={<View className={`size-[9px] rounded-pill ${DOT[rating]}`} />}
      label={t(`review.rating.${rating}`)}
      value={interval}
      chevron={false}
      onPress={onPress}
    />
  );
}
