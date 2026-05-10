import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';

interface BadgeProps {
  label: string;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

const variantColors = {
  success: { bg: '#E8F5E9', text: colors.success },
  warning: { bg: '#FFF3E0', text: colors.warning },
  danger: { bg: '#FFEBEE', text: colors.danger },
  info: { bg: '#E3F2FD', text: colors.info },
  neutral: { bg: '#F5F5F5', text: colors.textSecondary },
};

export function Badge({ label, variant = 'neutral', size = 'sm' }: BadgeProps) {
  const colorSet = variantColors[variant];

  return (
    <View
      style={[
        styles.base,
        { backgroundColor: colorSet.bg },
        size === 'sm' ? styles.sm : styles.md,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: colorSet.text },
          size === 'sm' ? styles.textSm : styles.textMd,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: borderRadius.full,
  },
  sm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  text: {
    fontWeight: '600',
  },
  textSm: {
    fontSize: sizes.xs,
  },
  textMd: {
    fontSize: sizes.sm,
  },
});
