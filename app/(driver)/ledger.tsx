import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useMyLedger } from '../../hooks/useApi';
import { formatCurrency, formatDate } from '../../utils/formatters';
import type { LedgerEntry } from '../../types/driver';

const categoryIcons: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
  SALARY: 'cash',
  ADVANCE: 'cash-fast',
  FUEL: 'gas-station',
  TOLL: 'boom-gate',
  PENALTY: 'alert-circle',
  BONUS: 'star',
  DEDUCTION: 'minus-circle',
  OTHER: 'dots-horizontal-circle',
};

function LedgerItem({ item }: { item: LedgerEntry }) {
  const isCredit = item.credit > 0;

  return (
    <View style={styles.ledgerItem}>
      <View
        style={[
          styles.catIcon,
          { backgroundColor: isCredit ? `${colors.success}15` : `${colors.danger}15` },
        ]}
      >
        <MaterialCommunityIcons
          name={categoryIcons[item.category] ?? 'dots-horizontal-circle'}
          size={18}
          color={isCredit ? colors.success : colors.danger}
        />
      </View>
      <View style={styles.ledgerInfo}>
        <Text style={styles.ledgerDesc}>{item.description}</Text>
        <Text style={styles.ledgerDate}>{formatDate(item.date)}</Text>
      </View>
      <View style={styles.ledgerAmounts}>
        <Text
          style={[
            styles.ledgerAmount,
            { color: isCredit ? colors.success : colors.danger },
          ]}
        >
          {isCredit ? '+' : '-'}{formatCurrency(isCredit ? item.credit : item.debit)}
        </Text>
        <Text style={styles.ledgerBalance}>Bal: {formatCurrency(item.balance)}</Text>
      </View>
    </View>
  );
}

export default function LedgerScreen() {
  const router = useRouter();
  const { data, isLoading, refetch } = useMyLedger();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>My Ledger</Text>
        <View style={{ width: 24 }} />
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={data?.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <LedgerItem item={item} />}
          contentContainerStyle={styles.list}
          refreshing={false}
          onRefresh={refetch}
          ListEmptyComponent={
            <Text style={styles.empty}>No ledger entries</Text>
          }
        />
      )}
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
  list: {
    padding: spacing.lg,
  },
  ledgerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  catIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ledgerInfo: {
    flex: 1,
  },
  ledgerDesc: {
    fontSize: sizes.md,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  ledgerDate: {
    fontSize: sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  ledgerAmounts: {
    alignItems: 'flex-end',
  },
  ledgerAmount: {
    fontSize: sizes.md,
    fontWeight: '600',
  },
  ledgerBalance: {
    fontSize: sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  empty: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: sizes.md,
    marginTop: spacing.xxxl,
  },
});
