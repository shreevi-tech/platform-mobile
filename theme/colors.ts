export const colors = {
  deepNavy: '#0D2847',
  royalBlue: '#1565C0',
  iceBlue: '#42A5F5',
  lightFrost: '#64B5F6',
  midNavy: '#1A4A7A',

  background: '#F5F7FA',
  surface: '#FFFFFF',
  textPrimary: '#0D2847',
  textSecondary: '#6B7A8D',
  textMuted: '#9CA8B7',

  success: '#1D9E75',
  warning: '#BA7517',
  danger: '#A32D2D',
  info: '#1565C0',

  tripActive: '#1D9E75',
  tripCompleted: '#1565C0',
  tripIdle: '#6B7A8D',

  tempCold: '#42A5F5',
  tempOk: '#1D9E75',
  tempWarm: '#BA7517',
  tempDanger: '#A32D2D',

  border: '#E2E8F0',
  divider: '#EDF2F7',
  overlay: 'rgba(13, 40, 71, 0.5)',
} as const;

export const darkColors = {
  ...colors,
  background: '#0A1929',
  surface: '#132F4C',
  textPrimary: '#FFFFFF',
  textSecondary: '#B2BAC2',
  textMuted: '#6B7A8D',
  border: '#1A4A7A',
  divider: '#1A3A5C',
  overlay: 'rgba(0, 0, 0, 0.6)',
} as const;

export type ColorScheme = typeof colors;
