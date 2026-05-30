import type { MD3Theme } from 'react-native-paper';
import { configureFonts, MD3LightTheme } from 'react-native-paper';

import { BrandColors } from '@/theme/tokens';

const fontConfig: any = {
  fontFamily: 'SplineSans_400Regular',
};

export const appTheme: MD3Theme = {
  ...MD3LightTheme,
  roundness: 12,
  fonts: configureFonts({ config: { default: fontConfig } }),
  colors: {
    ...MD3LightTheme.colors,
    primary: BrandColors.primary,
    onPrimary: '#FFFFFF',
    primaryContainer: BrandColors.primaryContainer,
    onPrimaryContainer: '#0E2D2A',
    secondary: BrandColors.secondary,
    onSecondary: '#FFFFFF',
    secondaryContainer: BrandColors.secondaryContainer,
    onSecondaryContainer: '#0E1D2F',
    tertiary: '#6F5A00',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#FFE08A',
    onTertiaryContainer: '#2A2000',
    background: BrandColors.background,
    onBackground: '#101414',
    surface: BrandColors.surface,
    onSurface: '#101414',
    surfaceVariant: BrandColors.surfaceVariant,
    onSurfaceVariant: '#3C4443',
    outline: BrandColors.outline,
    outlineVariant: BrandColors.outlineVariant,
    error: '#B3261E',
    onError: '#FFFFFF',
    errorContainer: '#F9DEDC',
    onErrorContainer: '#410E0B',
  },
};
