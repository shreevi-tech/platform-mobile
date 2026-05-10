import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Avatar } from './Avatar';
import { Badge } from './Badge';

interface DriverRowProps {
  name: string;
  phone: string;
  vehicleNumber?: string;
  status?: 'on_trip' | 'idle' | 'offline';
  imageUrl?: string;
  onPress?: () => void;
}

const statusConfig = {
  on_trip: { label: 'On Trip', variant: 'success' as const },
  idle: { label: 'Idle', variant: 'neutral' as const },
  offline: { label: 'Offline', variant: 'danger' as const },
};

export function DriverRow({
  name,
  phone,
  vehicleNumber,
  status = 'idle',
  imageUrl,
  onPress,
}: DriverRowProps) {
  const statusInfo = statusConfig[status];

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <Avatar name={name} imageUrl={imageUrl} size={44} />
      <View style={styles.info}>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.detailRow}>
          {vehicleNumber && (
            <View style={styles.detail}>
              <MaterialCommunityIcons
                name="truck"
                size={12}
                color={colors.textMuted}
              />
              <Text style={styles.detailText}>{vehicleNumber}</Text>
            </View>
          )}
          <View style={styles.detail}>
            <MaterialCommunityIcons
              name="phone"
              size={12}
              color={colors.textMuted}
            />
            <Text style={styles.detailText}>{phone}</Text>
          </View>
        </View>
      </View>
      <Badge label={statusInfo.label} variant={statusInfo.variant} />
      <MaterialCommunityIcons
        name="chevron-right"
        size={20}
        color={colors.textMuted}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  detailRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: 4,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  detailText: {
    fontSize: sizes.xs,
    color: colors.textMuted,
  },
});
