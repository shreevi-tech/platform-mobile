import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { useMyDocumentAlerts } from '../../hooks/useApi';
import { LoadingSpinner } from '../../components/ui/LoadingSpinner';
import { formatDate, getDaysRemaining } from '../../utils/formatters';

const documentTypes = [
  { type: 'LICENSE', label: 'Driving License', icon: 'card-account-details' as const },
  { type: 'AADHAR', label: 'Aadhar Card', icon: 'card-account-details-outline' as const },
  { type: 'PAN', label: 'PAN Card', icon: 'credit-card' as const },
];

export default function DocumentsScreen() {
  const router = useRouter();
  const { data: alerts, isLoading } = useMyDocumentAlerts();

  const handleUpload = () => {
    Alert.alert('Coming Soon', 'Document upload will be available in the next update.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>My Documents</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {documentTypes.map((doc) => (
          <Card key={doc.type} style={styles.docCard}>
            <View style={styles.docRow}>
              <View style={styles.docIcon}>
                <MaterialCommunityIcons name={doc.icon} size={22} color={colors.royalBlue} />
              </View>
              <View style={styles.docInfo}>
                <Text style={styles.docLabel}>{doc.label}</Text>
                <Text style={styles.docStatus}>Uploaded</Text>
              </View>
              <TouchableOpacity style={styles.uploadBtn} onPress={handleUpload}>
                <MaterialCommunityIcons name="upload" size={18} color={colors.royalBlue} />
              </TouchableOpacity>
            </View>
          </Card>
        ))}

        <Text style={styles.sectionTitle}>Expiry Alerts</Text>

        {isLoading ? (
          <LoadingSpinner />
        ) : alerts?.length ? (
          alerts.map((alert) => {
            const days = getDaysRemaining(alert.expiryDate);
            const isExpired = days <= 0;
            return (
              <Card key={alert.id} style={styles.alertCard}>
                <View style={styles.alertRow}>
                  <View>
                    <Text style={styles.alertType}>{alert.type}</Text>
                    <Text style={styles.alertDate}>
                      Expires: {formatDate(alert.expiryDate)}
                    </Text>
                  </View>
                  <Badge
                    label={isExpired ? 'Expired' : `${days} days`}
                    variant={isExpired ? 'danger' : days <= 30 ? 'warning' : 'success'}
                  />
                </View>
              </Card>
            );
          })
        ) : (
          <Card>
            <Text style={styles.emptyText}>No document alerts</Text>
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
  scroll: {
    flex: 1,
    padding: spacing.lg,
  },
  docCard: {
    marginBottom: spacing.sm,
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  docIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: `${colors.royalBlue}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docInfo: {
    flex: 1,
  },
  docLabel: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  docStatus: {
    fontSize: sizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  uploadBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: `${colors.royalBlue}10`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: sizes.lg,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  alertCard: {
    marginBottom: spacing.sm,
  },
  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  alertType: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  alertDate: {
    fontSize: sizes.sm,
    color: colors.textMuted,
    marginTop: 2,
  },
  emptyText: {
    textAlign: 'center',
    color: colors.textMuted,
    paddingVertical: spacing.lg,
  },
});
