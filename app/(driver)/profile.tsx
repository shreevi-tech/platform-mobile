import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/auth.store';
import { formatPhone } from '../../utils/formatters';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, clearAuth } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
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

  const menuItems = [
    { icon: 'file-document-outline' as const, label: 'My Documents', route: '/(driver)/documents' },
    { icon: 'cash-multiple' as const, label: 'Salary', route: '/(driver)/salary' },
    { icon: 'book-open-variant' as const, label: 'Ledger', route: '/(driver)/ledger' },
    { icon: 'bell-outline' as const, label: 'Alerts', route: '/(driver)/alerts' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <Avatar name={user?.name ?? 'Driver'} size={72} />
          <Text style={styles.name}>{user?.name}</Text>
          <Text style={styles.phone}>
            +91 {formatPhone(user?.phone ?? '')}
          </Text>
          <Text style={styles.role}>Driver</Text>
        </View>

        <Card style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
              ]}
              onPress={() => router.push(item.route as never)}
            >
              <MaterialCommunityIcons name={item.icon} size={22} color={colors.textSecondary} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          ))}
        </Card>

        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          fullWidth
          style={styles.logoutBtn}
          textStyle={{ color: colors.danger }}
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
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  name: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.md,
  },
  phone: {
    fontSize: sizes.md,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  role: {
    fontSize: sizes.sm,
    color: colors.royalBlue,
    fontWeight: '600',
    marginTop: spacing.xs,
    textTransform: 'uppercase',
  },
  menuCard: {
    marginBottom: spacing.xl,
    padding: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  menuLabel: {
    flex: 1,
    fontSize: sizes.md,
    color: colors.textPrimary,
  },
  logoutBtn: {
    borderColor: colors.danger,
    marginBottom: spacing.xxxl,
  },
});
