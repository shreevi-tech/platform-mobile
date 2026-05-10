import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useMySalary } from '../../hooks/useApi';
import { formatCurrency } from '../../utils/formatters';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export default function SalaryScreen() {
  const router = useRouter();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth() + 1);
  const [year, setYear] = useState(now.getFullYear());

  const { data: salary, isLoading } = useMySalary(month, year);

  const goToPrev = () => {
    if (month === 1) {
      setMonth(12);
      setYear(year - 1);
    } else {
      setMonth(month - 1);
    }
  };

  const goToNext = () => {
    if (month === 12) {
      setMonth(1);
      setYear(year + 1);
    } else {
      setMonth(month + 1);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>My Salary</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.monthNav}>
        <TouchableOpacity onPress={goToPrev}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.monthText}>
          {MONTHS[month - 1]} {year}
        </Text>
        <TouchableOpacity onPress={goToNext}>
          <MaterialCommunityIcons name="chevron-right" size={28} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {isLoading ? (
          <LoadingSpinner />
        ) : salary ? (
          <>
            <Card style={styles.netCard} variant="elevated">
              <Text style={styles.netLabel}>Net Salary</Text>
              <Text style={styles.netAmount}>{formatCurrency(salary.netSalary)}</Text>
              <Badge
                label={salary.isPaid ? 'Paid' : 'Pending'}
                variant={salary.isPaid ? 'success' : 'warning'}
                size="md"
              />
            </Card>

            <Card style={styles.breakdownCard}>
              <Text style={styles.breakdownTitle}>Breakdown</Text>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>Base Salary</Text>
                <Text style={styles.rowValue}>{formatCurrency(salary.baseSalary)}</Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>Bonuses</Text>
                <Text style={[styles.rowValue, { color: colors.success }]}>
                  +{formatCurrency(salary.bonuses)}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>Deductions</Text>
                <Text style={[styles.rowValue, { color: colors.danger }]}>
                  -{formatCurrency(salary.deductions)}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.rowLabel}>Advances</Text>
                <Text style={[styles.rowValue, { color: colors.warning }]}>
                  -{formatCurrency(salary.advances)}
                </Text>
              </View>

              <View style={[styles.row, styles.totalRow]}>
                <Text style={styles.totalLabel}>Net Payable</Text>
                <Text style={styles.totalValue}>{formatCurrency(salary.netSalary)}</Text>
              </View>
            </Card>
          </>
        ) : (
          <Card>
            <Text style={styles.emptyText}>No salary data for this month</Text>
          </Card>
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
  monthNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xl,
    paddingVertical: spacing.md,
  },
  monthText: {
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
    minWidth: 150,
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  netCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    marginBottom: spacing.lg,
  },
  netLabel: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  netAmount: {
    fontSize: sizes.hero,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  breakdownCard: {
    marginBottom: spacing.lg,
  },
  breakdownTitle: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  rowLabel: {
    fontSize: sizes.md,
    color: colors.textSecondary,
  },
  rowValue: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  totalRow: {
    borderBottomWidth: 0,
    marginTop: spacing.sm,
  },
  totalLabel: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.royalBlue,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: sizes.md,
    paddingVertical: spacing.xl,
  },
});
