import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { DriverRow } from '../../../components/ui/DriverRow';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';
import { useDrivers } from '../../../hooks/useApi';

export default function DriversListScreen() {
  const router = useRouter();
  const { data: drivers, isLoading, refetch } = useDrivers();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Drivers</Text>
        <Text style={styles.count}>{drivers?.length ?? 0} drivers</Text>
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={drivers ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <DriverRow
              name={item.name}
              phone={item.phone}
              vehicleNumber={item.assignedVehicle?.registrationNumber}
              status={item.isActive ? 'idle' : 'offline'}
              imageUrl={item.profileImage}
              onPress={() => router.push(`/(manager)/drivers/${item.id}` as never)}
            />
          )}
          contentContainerStyle={styles.list}
          refreshing={false}
          onRefresh={refetch}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    fontSize: sizes.xxl,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  count: {
    fontSize: sizes.sm,
    color: colors.textSecondary,
  },
  list: {
    padding: spacing.lg,
  },
});
