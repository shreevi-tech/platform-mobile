import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuthStore } from '../../stores/auth.store';

export default function MoreScreen() {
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

  const menuSections = [
    {
      title: 'Operations',
      items: [
        { icon: 'road-variant' as const, label: 'All Trips', route: '/(manager)/trips' },
        { icon: 'alert-circle' as const, label: 'Document Alerts', route: '/(manager)/alerts' },
        { icon: 'cctv' as const, label: 'Camera Views', route: '/(manager)/fleet/camera' },
      ],
    },
    {
      title: 'Reports',
      items: [
        { icon: 'gas-station' as const, label: 'Fuel Summary', route: '' },
        { icon: 'boom-gate' as const, label: 'Toll Summary', route: '' },
        { icon: 'chart-bar' as const, label: 'Trip Reports', route: '' },
      ],
    },
    {
      title: 'Account',
      items: [
        { icon: 'cog' as const, label: 'Settings', route: '' },
        { icon: 'information' as const, label: 'About', route: '' },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>More</Text>
        <Text style={styles.userName}>{user?.name}</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {menuSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card style={styles.menuCard}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.label}
                  style={[
                    styles.menuItem,
                    index < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={() => {
                    if (item.route) {
                      router.push(item.route as never);
                    } else {
                      Alert.alert('Coming Soon', 'This feature is under development.');
                    }
                  }}
                >
                  <MaterialCommunityIcons name={item.icon} size={22} color={colors.textSecondary} />
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <MaterialCommunityIcons name="chevron-right" size={20} color={colors.textMuted} />
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}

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
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  userName: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
    marginTop: 2,
  },
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: sizes.sm,
    fontWeight: '600',
    color: colors.textMuted,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    letterSpacing: 0.5,
  },
  menuCard: {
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
