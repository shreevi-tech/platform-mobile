import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { spacing, borderRadius } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { Card } from '../../../components/ui/Card';
import { Button } from '../../../components/ui/Button';
import { TripMap } from '../../../components/maps/TripMap';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';
import { useActiveTrip, useEndTrip } from '../../../hooks/useTrip';
import { useTripTracking } from '../../../hooks/useLocation';
import { formatDuration, formatDistance, getRelativeTime } from '../../../utils/formatters';

export default function ActiveTripScreen() {
  const router = useRouter();
  const { data: trip, isLoading } = useActiveTrip();
  const endTrip = useEndTrip();
  const { stopTripTracking } = useTripTracking();

  const handleEndTrip = () => {
    Alert.alert('End Trip', 'Are you sure you want to end this trip?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'End Trip',
        style: 'destructive',
        onPress: async () => {
          if (!trip) return;
          try {
            await stopTripTracking();
            await endTrip.mutateAsync(trip.id);
            router.back();
          } catch {
            Alert.alert('Error', 'Failed to end trip');
          }
        },
      },
    ]);
  };

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Loading trip..." />;
  }

  if (!trip) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="road-variant" size={64} color={colors.textMuted} />
          <Text style={styles.emptyText}>No active trip</Text>
          <Button
            title="Start a Trip"
            onPress={() => router.push('/(driver)/trips/start')}
            variant="secondary"
          />
        </View>
      </SafeAreaView>
    );
  }

  const elapsed = trip.startTime
    ? Math.floor((Date.now() - new Date(trip.startTime).getTime()) / 60000)
    : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Active Trip</Text>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <TripMap gpsPoints={trip.gpsPoints ?? []} height={250} />

        <Card style={styles.infoCard}>
          <View style={styles.clientRow}>
            <MaterialCommunityIcons name="package-variant" size={18} color={colors.royalBlue} />
            <Text style={styles.clientName}>{trip.clientName}</Text>
          </View>

          <View style={styles.route}>
            <View style={styles.routePoint}>
              <View style={[styles.dot, { backgroundColor: colors.success }]} />
              <Text style={styles.locText}>{trip.pickupLocation}</Text>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.dot, { backgroundColor: colors.danger }]} />
              <Text style={styles.locText}>{trip.dropoffLocation}</Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{formatDuration(elapsed)}</Text>
              <Text style={styles.statLabel}>Duration</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>
                {formatDistance(trip.distanceKm ?? 0)}
              </Text>
              <Text style={styles.statLabel}>Distance</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>
                {trip.startTime ? getRelativeTime(trip.startTime) : '--'}
              </Text>
              <Text style={styles.statLabel}>Started</Text>
            </View>
          </View>
        </Card>

        <View style={styles.quickActions}>
          {([
            { icon: 'boom-gate-up' as const, label: 'Add Toll', route: '/(driver)/fuel' },
            { icon: 'gas-station' as const, label: 'Add Fuel', route: '/(driver)/fuel' },
            { icon: 'phone-outline' as const, label: 'Call Manager', route: '' },
          ] as const).map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.quickAction}
              onPress={() => {
                if (action.route) router.push(action.route as never);
              }}
            >
              <MaterialCommunityIcons name={action.icon} size={20} color={colors.royalBlue} />
              <Text style={styles.quickActionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Button
          title="END TRIP"
          onPress={handleEndTrip}
          variant="danger"
          fullWidth
          size="lg"
          loading={endTrip.isPending}
          icon={<MaterialCommunityIcons name="stop-circle" size={22} color="#FFFFFF" />}
          style={styles.endBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: `${colors.success}15`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  liveText: {
    fontSize: sizes.xs,
    fontWeight: '700',
    color: colors.success,
  },
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  infoCard: {
    marginTop: spacing.lg,
  },
  clientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  clientName: {
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  route: {
    marginBottom: spacing.lg,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  routeLine: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
    marginLeft: 4.5,
  },
  locText: {
    fontSize: sizes.md,
    color: colors.textSecondary,
  },
  statsRow: {
    flexDirection: 'row',
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.divider,
  },
  quickActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  quickAction: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickActionLabel: {
    fontSize: sizes.sm,
    color: colors.royalBlue,
    fontWeight: '500',
  },
  endBtn: {
    marginTop: spacing.xl,
    marginBottom: spacing.xxxl,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.lg,
  },
  emptyText: {
    fontSize: sizes.lg,
    color: colors.textMuted,
  },
});
