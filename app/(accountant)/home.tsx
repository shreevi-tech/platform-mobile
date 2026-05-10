import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { StatBox } from '../../components/ui/StatBox';
import { useAuthStore } from '../../stores/auth.store';
import { useDrivers } from '../../hooks/useApi';
import { getGreeting } from '../../utils/formatters';

export default function AccountantHomeScreen() {
  const router = useRouter();
  const { user, clearAuth } = useAuthStore();
  const { data: drivers } = useDrivers();

  const firstName = user?.name?.split(' ')[0] ?? 'Accountant';

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await clearAuth();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.name}>{firstName}</Text>
          </View>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={22} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <View style={styles.statsRow}>
          <StatBox
            label="Drivers"
            value={drivers?.length ?? 0}
            icon="account-group"
            iconColor={colors.royalBlue}
          />
          <StatBox
            label="Pending"
            value="--"
            icon="clock-outline"
            iconColor={colors.warning}
          />
          <StatBox
            label="This Month"
            value="--"
            icon="currency-inr"
            iconColor={colors.success}
          />
        </View>

        <View style={styles.quickActions}>
          {[
            { icon: 'book-open-variant' as const, label: 'Ledger', route: '/(accountant)/ledger' },
            { icon: 'cash-multiple' as const, label: 'Process Salary', route: '/(accountant)/salary' },
            { icon: 'chart-bar' as const, label: 'Reports', route: '/(accountant)/reports' },
          ].map((action) => (
            <TouchableOpacity
              key={action.label}
              style={styles.actionCard}
              onPress={() => router.push(action.route as never)}
            >
              <View style={styles.actionIcon}>
                <MaterialCommunityIcons name={action.icon} size={28} color={colors.royalBlue} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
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
  logoutBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  quickActions: {
    gap: spacing.sm,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${colors.royalBlue}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    flex: 1,
    fontSize: sizes.lg,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
