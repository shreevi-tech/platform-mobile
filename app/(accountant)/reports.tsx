import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';

const reportTypes = [
  {
    icon: 'gas-station' as const,
    title: 'Fuel Report',
    description: 'Total fuel consumption and costs by vehicle/driver',
    color: colors.warning,
  },
  {
    icon: 'boom-gate' as const,
    title: 'Toll Report',
    description: 'All toll expenses grouped by trip and vehicle',
    color: colors.royalBlue,
  },
  {
    icon: 'road-variant' as const,
    title: 'Trip Cost Report',
    description: 'Complete trip cost breakdown with all expenses',
    color: colors.success,
  },
  {
    icon: 'cash-multiple' as const,
    title: 'Salary Report',
    description: 'Monthly salary disbursement summary',
    color: colors.midNavy,
  },
  {
    icon: 'chart-timeline-variant' as const,
    title: 'Driver Performance',
    description: 'Trips completed, distance covered, hours worked',
    color: colors.iceBlue,
  },
];

export default function ReportsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Reports</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {reportTypes.map((report) => (
          <TouchableOpacity
            key={report.title}
            onPress={() =>
              Alert.alert('Coming Soon', 'Report generation is under development.')
            }
          >
            <Card style={styles.reportCard}>
              <View style={styles.reportRow}>
                <View
                  style={[styles.reportIcon, { backgroundColor: `${report.color}15` }]}
                >
                  <MaterialCommunityIcons
                    name={report.icon}
                    size={24}
                    color={report.color}
                  />
                </View>
                <View style={styles.reportInfo}>
                  <Text style={styles.reportTitle}>{report.title}</Text>
                  <Text style={styles.reportDesc}>{report.description}</Text>
                </View>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={20}
                  color={colors.textMuted}
                />
              </View>
            </Card>
          </TouchableOpacity>
        ))}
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  reportCard: {
    marginBottom: spacing.sm,
  },
  reportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  reportIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  reportDesc: {
    fontSize: sizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
});
