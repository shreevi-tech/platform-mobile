import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { StatBox } from '../../components/ui/StatBox';
import { FleetMap } from '../../components/maps/FleetMap';
import { TripCard } from '../../components/ui/TripCard';
import { AlertCard } from '../../components/ui/AlertCard';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useAuthStore } from '../../stores/auth.store';
import { useVehicleLocations, useDocumentAlerts } from '../../hooks/useApi';
import { useAllTrips } from '../../hooks/useTrip';
import { getGreeting } from '../../utils/formatters';

export default function ManagerHomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { data: vehicleLocations, isLoading: locsLoading, refetch } = useVehicleLocations();
  const { data: activeTripsData } = useAllTrips({ status: 'IN_PROGRESS' });
  const { data: alerts } = useDocumentAlerts();
  const [refreshing, setRefreshing] = React.useState(false);

  const locations = vehicleLocations ?? [];
  const activeTrips = activeTripsData?.data ?? [];
  const onRoad = locations.filter((v) => v.speed > 0).length;
  const idle = locations.length - onRoad;

  const onRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const firstName = user?.name?.split(' ')[0] ?? 'Manager';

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
            onPress={() => router.push('/(manager)/alerts')}
          >
            <MaterialCommunityIcons name="bell-outline" size={24} color={colors.textPrimary} />
            {(alerts?.length ?? 0) > 0 && <View style={styles.notifDot} />}
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <StatBox
            label="On Road"
            value={onRoad}
            icon="truck-fast"
            iconColor={colors.success}
          />
          <StatBox
            label="Idle"
            value={idle}
            icon="truck"
            iconColor={colors.textMuted}
          />
          <StatBox
            label="Alerts"
            value={alerts?.length ?? 0}
            icon="alert-circle"
            iconColor={colors.danger}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fleet Map</Text>
          {locsLoading ? (
            <LoadingSpinner />
          ) : (
            <FleetMap
              vehicles={locations}
              onVehiclePress={(id) => router.push(`/(manager)/fleet/${id}` as never)}
              height={280}
            />
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Active Trips</Text>
            <TouchableOpacity onPress={() => router.push('/(manager)/trips')}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          {activeTrips.length > 0 ? (
            activeTrips.slice(0, 5).map((trip) => (
              <TripCard key={trip.id} trip={trip} showDriver />
            ))
          ) : (
            <Text style={styles.emptyText}>No active trips</Text>
          )}
        </View>

        {(alerts?.length ?? 0) > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Document Alerts</Text>
              <TouchableOpacity onPress={() => router.push('/(manager)/alerts')}>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
            {alerts?.slice(0, 3).map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </View>
        )}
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
  notifDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  section: {
    marginBottom: spacing.xl,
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
    marginBottom: spacing.md,
  },
  seeAll: {
    fontSize: sizes.sm,
    color: colors.royalBlue,
    fontWeight: '600',
    marginBottom: spacing.md,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: sizes.md,
    paddingVertical: spacing.lg,
  },
});
