import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';
import { useVehicle } from '../../../hooks/useApi';
import { formatTemperature, formatDate } from '../../../utils/formatters';

export default function VehicleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: vehicle, isLoading } = useVehicle(id ?? '');

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (!vehicle) return null;

  const statusBadge = {
    ACTIVE: { label: 'Active', variant: 'success' as const },
    IDLE: { label: 'Idle', variant: 'neutral' as const },
    MAINTENANCE: { label: 'Maintenance', variant: 'warning' as const },
    INACTIVE: { label: 'Inactive', variant: 'danger' as const },
  };

  const badge = statusBadge[vehicle.status];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Vehicle Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.mainCard} variant="elevated">
          <View style={styles.vehicleHeader}>
            <View style={styles.vehicleIcon}>
              <MaterialCommunityIcons name="truck" size={32} color={colors.royalBlue} />
            </View>
            <View style={styles.vehicleInfo}>
              <Text style={styles.regNumber}>{vehicle.registrationNumber}</Text>
              <Text style={styles.model}>
                {vehicle.make} {vehicle.model} {vehicle.year ? `(${vehicle.year})` : ''}
              </Text>
            </View>
            <Badge label={badge.label} variant={badge.variant} size="md" />
          </View>
        </Card>

        <View style={styles.statsGrid}>
          {vehicle.currentTemperature != null && (
            <Card style={styles.statCard}>
              <MaterialCommunityIcons name="thermometer" size={24} color={colors.tempCold} />
              <Text style={styles.statValue}>
                {formatTemperature(vehicle.currentTemperature)}
              </Text>
              <Text style={styles.statLabel}>Temperature</Text>
            </Card>
          )}
          {vehicle.currentSpeed != null && (
            <Card style={styles.statCard}>
              <MaterialCommunityIcons name="speedometer" size={24} color={colors.royalBlue} />
              <Text style={styles.statValue}>{Math.round(vehicle.currentSpeed)} km/h</Text>
              <Text style={styles.statLabel}>Speed</Text>
            </Card>
          )}
          {vehicle.fuelLevel != null && (
            <Card style={styles.statCard}>
              <MaterialCommunityIcons name="gas-station" size={24} color={colors.warning} />
              <Text style={styles.statValue}>{vehicle.fuelLevel}%</Text>
              <Text style={styles.statLabel}>Fuel</Text>
            </Card>
          )}
        </View>

        {vehicle.assignedDriver && (
          <Card style={styles.driverCard}>
            <Text style={styles.sectionLabel}>Assigned Driver</Text>
            <View style={styles.driverRow}>
              <MaterialCommunityIcons name="account" size={20} color={colors.textSecondary} />
              <View style={styles.driverInfo}>
                <Text style={styles.driverName}>{vehicle.assignedDriver.name}</Text>
                <Text style={styles.driverPhone}>{vehicle.assignedDriver.phone}</Text>
              </View>
            </View>
          </Card>
        )}

        <Card style={styles.docsCard}>
          <Text style={styles.sectionLabel}>Documents</Text>
          {[
            { label: 'Insurance', expiry: vehicle.insuranceExpiry },
            { label: 'Fitness', expiry: vehicle.fitnessExpiry },
            { label: 'PUC', expiry: vehicle.pucExpiry },
            { label: 'Permit', expiry: vehicle.permitExpiry },
          ].map((doc) => (
            <View key={doc.label} style={styles.docRow}>
              <Text style={styles.docLabel}>{doc.label}</Text>
              <Text style={styles.docValue}>
                {doc.expiry ? formatDate(doc.expiry) : 'N/A'}
              </Text>
            </View>
          ))}
        </Card>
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
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  mainCard: {
    marginBottom: spacing.lg,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  vehicleIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: `${colors.royalBlue}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  vehicleInfo: {
    flex: 1,
  },
  regNumber: {
    fontSize: sizes.xl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  model: {
    fontSize: sizes.md,
    color: colors.textSecondary,
    marginTop: 2,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  statValue: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  statLabel: {
    fontSize: sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  driverCard: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: sizes.md,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  driverPhone: {
    fontSize: sizes.sm,
    color: colors.textMuted,
  },
  docsCard: {
    marginBottom: spacing.xxxl,
  },
  docRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  docLabel: {
    fontSize: sizes.md,
    color: colors.textSecondary,
  },
  docValue: {
    fontSize: sizes.md,
    fontWeight: '500',
    color: colors.textPrimary,
  },
});
