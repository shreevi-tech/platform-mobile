import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Badge } from './Badge';
import { formatTemperature } from '../../utils/formatters';
import type { Vehicle } from '../../types/vehicle';

interface VehicleCardProps {
  vehicle: Vehicle;
  onPress?: () => void;
  compact?: boolean;
}

const statusBadge = {
  ACTIVE: { label: 'Active', variant: 'success' as const },
  IDLE: { label: 'Idle', variant: 'neutral' as const },
  MAINTENANCE: { label: 'Maintenance', variant: 'warning' as const },
  INACTIVE: { label: 'Inactive', variant: 'danger' as const },
};

function getTempColor(temp: number): string {
  if (temp <= -15) return colors.tempCold;
  if (temp <= 0) return colors.tempOk;
  if (temp <= 5) return colors.tempWarm;
  return colors.tempDanger;
}

export function VehicleCard({ vehicle, onPress, compact = false }: VehicleCardProps) {
  const badge = statusBadge[vehicle.status];

  return (
    <TouchableOpacity
      style={[styles.container, compact && styles.compact]}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <MaterialCommunityIcons name="truck" size={24} color={colors.royalBlue} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.regNumber}>{vehicle.registrationNumber}</Text>
          <Text style={styles.model}>
            {vehicle.make} {vehicle.model}
          </Text>
        </View>
        <Badge label={badge.label} variant={badge.variant} />
      </View>

      {!compact && (
        <View style={styles.stats}>
          {vehicle.currentTemperature != null && (
            <View style={styles.stat}>
              <MaterialCommunityIcons
                name="thermometer"
                size={16}
                color={getTempColor(vehicle.currentTemperature)}
              />
              <Text
                style={[
                  styles.statValue,
                  { color: getTempColor(vehicle.currentTemperature) },
                ]}
              >
                {formatTemperature(vehicle.currentTemperature)}
              </Text>
            </View>
          )}
          {vehicle.currentSpeed != null && (
            <View style={styles.stat}>
              <MaterialCommunityIcons
                name="speedometer"
                size={16}
                color={colors.textSecondary}
              />
              <Text style={styles.statValue}>
                {Math.round(vehicle.currentSpeed)} km/h
              </Text>
            </View>
          )}
          {vehicle.assignedDriver && (
            <View style={styles.stat}>
              <MaterialCommunityIcons
                name="account"
                size={16}
                color={colors.textSecondary}
              />
              <Text style={styles.statValue}>{vehicle.assignedDriver.name}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: spacing.sm,
  },
  compact: {
    padding: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${colors.royalBlue}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
  },
  regNumber: {
    fontSize: sizes.md,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  model: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  stats: {
    flexDirection: 'row',
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    gap: spacing.xl,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
});
