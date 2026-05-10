import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import type { DocumentAlert } from '../../types/driver';

interface AlertCardProps {
  alert: DocumentAlert;
  onPress?: () => void;
}

const severityColors = {
  LOW: colors.info,
  MEDIUM: colors.warning,
  HIGH: colors.danger,
  EXPIRED: colors.danger,
};

const typeIcons: Record<DocumentAlert['type'], keyof typeof MaterialCommunityIcons.glyphMap> = {
  LICENSE: 'card-account-details',
  INSURANCE: 'shield-check',
  FITNESS: 'car-wrench',
  PUC: 'leaf',
  PERMIT: 'file-document',
};

export function AlertCard({ alert, onPress }: AlertCardProps) {
  const color = severityColors[alert.severity];
  const isExpired = alert.daysRemaining <= 0;

  return (
    <TouchableOpacity
      style={[styles.container, { borderLeftColor: color }]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${color}15` }]}>
        <MaterialCommunityIcons
          name={typeIcons[alert.type]}
          size={20}
          color={color}
        />
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{alert.type.replace('_', ' ')}</Text>
        <Text style={styles.entity}>{alert.entityName}</Text>
        <Text style={[styles.expiry, { color }]}>
          {isExpired
            ? `Expired ${Math.abs(alert.daysRemaining)} days ago`
            : `Expires in ${alert.daysRemaining} days`}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderLeftWidth: 3,
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: sizes.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  entity: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  expiry: {
    fontSize: sizes.xs,
    fontWeight: '500',
    marginTop: 4,
  },
});
