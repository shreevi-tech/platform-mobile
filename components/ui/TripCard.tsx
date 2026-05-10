import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Badge } from './Badge';
import { formatTime, formatDistance, formatDuration } from '../../utils/formatters';
import type { Trip } from '../../types/trip';

interface TripCardProps {
  trip: Trip;
  onPress?: () => void;
  showDriver?: boolean;
}

const statusBadgeVariant = {
  IN_PROGRESS: 'success' as const,
  COMPLETED: 'info' as const,
  SCHEDULED: 'warning' as const,
  CANCELLED: 'danger' as const,
};

export function TripCard({ trip, onPress, showDriver = false }: TripCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
      disabled={!onPress}
    >
      <View style={styles.header}>
        <View style={styles.clientRow}>
          <MaterialCommunityIcons
            name="package-variant"
            size={16}
            color={colors.royalBlue}
          />
          <Text style={styles.clientName}>{trip.clientName}</Text>
        </View>
        <Badge
          label={trip.status.replace('_', ' ')}
          variant={statusBadgeVariant[trip.status]}
        />
      </View>

      <View style={styles.route}>
        <View style={styles.routePoint}>
          <View style={[styles.dot, { backgroundColor: colors.success }]} />
          <Text style={styles.locationText} numberOfLines={1}>
            {trip.pickupLocation}
          </Text>
        </View>
        <View style={styles.routeLine} />
        <View style={styles.routePoint}>
          <View style={[styles.dot, { backgroundColor: colors.danger }]} />
          <Text style={styles.locationText} numberOfLines={1}>
            {trip.dropoffLocation}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        {trip.startTime && (
          <View style={styles.stat}>
            <MaterialCommunityIcons
              name="clock-outline"
              size={14}
              color={colors.textMuted}
            />
            <Text style={styles.statText}>{formatTime(trip.startTime)}</Text>
          </View>
        )}
        {trip.distanceKm != null && (
          <View style={styles.stat}>
            <MaterialCommunityIcons
              name="map-marker-distance"
              size={14}
              color={colors.textMuted}
            />
            <Text style={styles.statText}>{formatDistance(trip.distanceKm)}</Text>
          </View>
        )}
        {trip.durationMinutes != null && (
          <View style={styles.stat}>
            <MaterialCommunityIcons
              name="timer-outline"
              size={14}
              color={colors.textMuted}
            />
            <Text style={styles.statText}>
              {formatDuration(trip.durationMinutes)}
            </Text>
          </View>
        )}
        {showDriver && trip.driver && (
          <View style={styles.stat}>
            <MaterialCommunityIcons
              name="account"
              size={14}
              color={colors.textMuted}
            />
            <Text style={styles.statText}>{trip.driver.name}</Text>
          </View>
        )}
      </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  clientName: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  route: {
    marginBottom: spacing.md,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  routeLine: {
    width: 1,
    height: 16,
    backgroundColor: colors.border,
    marginLeft: 3.5,
  },
  locationText: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: sizes.xs,
    color: colors.textMuted,
  },
});
