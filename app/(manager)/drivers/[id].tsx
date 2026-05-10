import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../../theme/colors';
import { spacing, borderRadius } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { Card } from '../../../components/ui/Card';
import { Avatar } from '../../../components/ui/Avatar';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';
import { useDriver } from '../../../hooks/useApi';
import { formatPhone, formatDate } from '../../../utils/formatters';

export default function DriverDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { data: driver, isLoading } = useDriver(id ?? '');

  if (isLoading) return <LoadingSpinner fullScreen />;
  if (!driver) return null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>Driver Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard} variant="elevated">
          <View style={styles.profileSection}>
            <Avatar name={driver.name} size={64} imageUrl={driver.profileImage} />
            <Text style={styles.driverName}>{driver.name}</Text>
            <Text style={styles.driverPhone}>
              +91 {formatPhone(driver.phone)}
            </Text>
          </View>
        </Card>

        <Card style={styles.infoCard}>
          <Text style={styles.sectionLabel}>Information</Text>
          {[
            { label: 'License No.', value: driver.licenseNumber ?? 'N/A' },
            {
              label: 'License Expiry',
              value: driver.licenseExpiry ? formatDate(driver.licenseExpiry) : 'N/A',
            },
            {
              label: 'Vehicle',
              value: driver.assignedVehicle?.registrationNumber ?? 'Not assigned',
            },
            {
              label: 'Joined',
              value: driver.joiningDate ? formatDate(driver.joiningDate) : 'N/A',
            },
          ].map((item) => (
            <View key={item.label} style={styles.infoRow}>
              <Text style={styles.infoLabel}>{item.label}</Text>
              <Text style={styles.infoValue}>{item.value}</Text>
            </View>
          ))}
        </Card>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() =>
              router.push(`/(manager)/drivers/assign-trip?driverId=${id}` as never)
            }
          >
            <MaterialCommunityIcons name="road-variant" size={22} color={colors.royalBlue} />
            <Text style={styles.actionBtnText}>Assign Trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="cash-multiple" size={22} color={colors.royalBlue} />
            <Text style={styles.actionBtnText}>View Salary</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialCommunityIcons name="book-open-variant" size={22} color={colors.royalBlue} />
            <Text style={styles.actionBtnText}>View Ledger</Text>
          </TouchableOpacity>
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
  profileCard: {
    marginBottom: spacing.lg,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  driverName: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  driverPhone: {
    fontSize: sizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  infoCard: {
    marginBottom: spacing.lg,
  },
  sectionLabel: {
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoLabel: {
    fontSize: sizes.md,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: sizes.md,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xxxl,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionBtnText: {
    fontSize: sizes.xs,
    fontWeight: '600',
    color: colors.royalBlue,
    textAlign: 'center',
  },
});
