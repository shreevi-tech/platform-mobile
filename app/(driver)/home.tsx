import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';
import { StatBox } from '../../components/ui/StatBox';
import { TripCard } from '../../components/ui/TripCard';
import { Button } from '../../components/ui/Button';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useAuthStore } from '../../stores/auth.store';
import { useMyVehicle } from '../../hooks/useApi';
import { useActiveTrip, useMyTrips, useTodayStats } from '../../hooks/useTrip';
import { getGreeting, formatTemperature } from '../../utils/formatters';

export default function DriverHomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { data: vehicle, isLoading: vehicleLoading } = useMyVehicle();
  const { data: activeTrip } = useActiveTrip();
  const { data: todayStats } = useTodayStats();
  const { data: recentTrips, isLoading: tripsLoading, refetch } = useMyTrips({ limit: 5 });
  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const firstName = user?.name?.split(' ')[0] ?? 'Driver';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.name}>{firstName}</Text>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => router.push('/(driver)/alerts')}
          >
            <MaterialCommunityIcons name="bell-outline" size={24} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {vehicleLoading ? (
          <LoadingSpinner message="Loading vehicle info..." />
        ) : vehicle ? (
          <Card style={styles.vehicleCard} variant="elevated">
            <View style={styles.vehicleHeader}>
              <View style={styles.vehicleIcon}>
                <MaterialCommunityIcons name="truck" size={24} color={colors.royalBlue} />
              </View>
              <View style={styles.vehicleInfo}>
                <Text style={styles.vehicleReg}>{vehicle.registrationNumber}</Text>
                <Text style={styles.vehicleModel}>
                  {vehicle.make} {vehicle.model}
                </Text>
              </View>
              {vehicle.currentTemperature != null && (
                <View style={styles.tempBadge}>
                  <MaterialCommunityIcons
                    name="thermometer"
                    size={16}
                    color={colors.tempCold}
                  />
                  <Text style={styles.tempText}>
                    {formatTemperature(vehicle.currentTemperature)}
                  </Text>
                </View>
              )}
            </View>
          </Card>
        ) : null}

        {activeTrip ? (
          <Button
            title="View Active Trip"
            onPress={() => router.push('/(driver)/trips/active')}
            variant="secondary"
            fullWidth
            size="lg"
            icon={
              <MaterialCommunityIcons name="navigation" size={20} color="#FFFFFF" />
            }
            style={styles.activeTripBtn}
          />
        ) : (
          <Button
            title="START TRIP"
            onPress={() => router.push('/(driver)/trips/start')}
            fullWidth
            size="lg"
            icon={
              <MaterialCommunityIcons name="play-circle" size={22} color="#FFFFFF" />
            }
            style={styles.startTripBtn}
          />
        )}

        <View style={styles.statsRow}>
          <StatBox
            label="Trips"
            value={todayStats?.totalTrips ?? 0}
            icon="road-variant"
            iconColor={colors.royalBlue}
          />
          <StatBox
            label="Distance"
            value={`${todayStats?.totalDistanceKm?.toFixed(0) ?? 0} km`}
            icon="map-marker-distance"
            iconColor={colors.success}
          />
          <StatBox
            label="Hours"
            value={`${todayStats?.onDutyHours?.toFixed(1) ?? 0}h`}
            icon="clock-outline"
            iconColor={colors.warning}
          />
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {[
              { icon: 'cash-multiple' as const, label: 'My Salary', route: '/(driver)/salary' },
              { icon: 'book-open-variant' as const, label: 'My Ledger', route: '/(driver)/ledger' },
              { icon: 'gas-station' as const, label: 'Add Fuel', route: '/(driver)/fuel' },
              { icon: 'file-document-outline' as const, label: 'Documents', route: '/(driver)/documents' },
            ].map((action) => (
              <TouchableOpacity
                key={action.label}
                style={styles.actionItem}
                onPress={() => router.push(action.route as never)}
              >
                <View style={styles.actionIcon}>
                  <MaterialCommunityIcons
                    name={action.icon}
                    size={22}
                    color={colors.royalBlue}
                  />
                </View>
                <Text style={styles.actionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{"Today's Trips"}</Text>
            <TouchableOpacity onPress={() => router.push('/(driver)/trips')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {tripsLoading ? (
            <LoadingSpinner />
          ) : recentTrips?.data?.length ? (
            recentTrips.data.map((trip) => (
              <TripCard
                key={trip.id}
                trip={trip}
                onPress={() => router.push(`/(driver)/trips/${trip.id}` as never)}
              />
            ))
          ) : (
            <Card>
              <Text style={styles.emptyText}>No trips today yet</Text>
            </Card>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  greeting: {
    fontSize: sizes.md,
    color: colors.textSecondary,
  },
  name: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  vehicleCard: {
    marginBottom: spacing.lg,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  vehicleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${colors.royalBlue}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleReg: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  vehicleModel: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  tempBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.tempCold}15`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  tempText: {
    fontSize: sizes.sm,
    fontWeight: '600',
    color: colors.tempCold,
  },
  startTripBtn: {
    marginBottom: spacing.xl,
    paddingVertical: spacing.lg,
  },
  activeTripBtn: {
    marginBottom: spacing.xl,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  quickActions: {
    marginBottom: spacing.xl,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  actionItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${colors.royalBlue}10`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionLabel: {
    fontSize: sizes.xs,
    color: colors.textPrimary,
    fontWeight: '500',
    textAlign: 'center',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  seeAll: {
    fontSize: sizes.sm,
    color: colors.royalBlue,
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: sizes.md,
    paddingVertical: spacing.lg,
  },
});
