import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { useDrivers, useDriverLedger } from '../../hooks/useApi';
import { formatCurrency, formatDate } from '../../utils/formatters';

export default function AccountantLedgerScreen() {
  const { data: drivers } = useDrivers();
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null);
  const { data, isLoading, refetch } = useDriverLedger(selectedDriverId ?? '', {});

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Ledger</Text>
      </View>

      <View style={styles.driverPicker}>
        <FlatList
          horizontal
          data={drivers ?? []}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.driverList}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.driverChip,
                selectedDriverId === item.id && styles.driverChipActive,
              ]}
              onPress={() => setSelectedDriverId(item.id)}
            >
              <Text
                style={[
                  styles.driverChipText,
                  selectedDriverId === item.id && styles.driverChipTextActive,
                ]}
              >
                {item.name.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {!selectedDriverId ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name="account-arrow-right" size={48} color={colors.textMuted} />
          <Text style={styles.emptyText}>Select a driver to view ledger</Text>
        </View>
      ) : isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={data?.data ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.ledgerItem}>
              <View style={styles.ledgerInfo}>
                <Text style={styles.ledgerDesc}>{item.description}</Text>
                <Text style={styles.ledgerDate}>{formatDate(item.date)}</Text>
              </View>
              <View style={styles.ledgerAmounts}>
                <Text
                  style={[
                    styles.amount,
                    { color: item.credit > 0 ? colors.success : colors.danger },
                  ]}
                >
                  {item.credit > 0 ? '+' : '-'}
                  {formatCurrency(item.credit > 0 ? item.credit : item.debit)}
                </Text>
                <Text style={styles.balance}>
                  {formatCurrency(item.balance)}
                </Text>
              </View>
            </View>
          )}
          contentContainerStyle={styles.list}
          refreshing={false}
          onRefresh={refetch}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No entries found</Text>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  driverPicker: {
    marginBottom: spacing.md,
  },
  driverList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  driverChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  driverChipActive: {
    backgroundColor: colors.royalBlue,
    borderColor: colors.royalBlue,
  },
  driverChipText: {
    fontSize: sizes.sm,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  driverChipTextActive: {
    color: '#FFFFFF',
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
  amount: {
    fontSize: sizes.md,
    fontWeight: '600',
  },
  balance: {
    fontSize: sizes.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: sizes.md,
    marginTop: spacing.xxxl,
  },
});
