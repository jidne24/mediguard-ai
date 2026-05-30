import { StatusColors } from '@/theme/tokens';

export const STATUS_LABELS: Record<'GREEN' | 'YELLOW' | 'RED', string> = {
  GREEN: 'Green',
  YELLOW: 'Yellow',
  RED: 'Red',
};

export const STATUS_TITLES: Record<'GREEN' | 'YELLOW' | 'RED', string> = {
  GREEN: 'Low risk',
  YELLOW: 'Use caution',
  RED: 'High risk',
};

export const STATUS_COLORS: Record<'GREEN' | 'YELLOW' | 'RED', string> = {
  GREEN: StatusColors.GREEN,
  YELLOW: StatusColors.YELLOW,
  RED: StatusColors.RED,
};
