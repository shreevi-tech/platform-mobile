import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../../../theme/colors';
import { spacing } from '../../../theme/spacing';
import { sizes } from '../../../theme/typography';
import { VehicleCard } from '../../../components/ui/VehicleCard';
import { LoadingSpinner } from '../../../components/ui/LoadingSpinner';
import { useVehicles } from '../../../hooks/useApi';

export default function FleetListScreen() {
  const router = useRouter();
  const { data: vehicles, isLoading, refetch } = useVehicles();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Fleet</Text>
        <Text style={styles.count}>{vehicles?.length ?? 0} vehicles</Text>
      </View>

      {isLoading ? (
        <LoadingSpinner fullScreen />
      ) : (
        <FlatList
          data={vehicles ?? []}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VehicleCard
              vehicle={item}
              onPress={() => router.push(`/(manager)/fleet/${item.id}` as never)}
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
