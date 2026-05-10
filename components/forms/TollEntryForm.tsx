import React, { useState } from 'react';
import { Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Button } from '../ui/Button';

interface TollEntryFormProps {
  onSubmit: (data: { amount: number; tollName: string }) => void;
  loading?: boolean;
}

export function TollEntryForm({ onSubmit, loading = false }: TollEntryFormProps) {
  const [tollName, setTollName] = useState('');
  const [amount, setAmount] = useState('');

  const amountNum = parseFloat(amount) || 0;
  const canSubmit = tollName.trim().length > 0 && amountNum > 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Toll Name</Text>
      <TextInput
        style={styles.input}
        value={tollName}
        onChangeText={setTollName}
        placeholder="e.g. Dahisar Toll Naka"
        placeholderTextColor={colors.textMuted}
      />

      <Text style={styles.label}>Amount (₹)</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        placeholder="e.g. 75"
        placeholderTextColor={colors.textMuted}
        keyboardType="decimal-pad"
      />

      <Button
        title="Save Toll Entry"
        onPress={() =>
          onSubmit({
            amount: amountNum,
            tollName: tollName.trim(),
          })
        }
        disabled={!canSubmit}
        loading={loading}
        fullWidth
        size="lg"
        style={styles.submitBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  label: {
    fontSize: sizes.sm,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    fontSize: sizes.md,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
  },
  submitBtn: {
    marginTop: spacing.xxl,
  },
});
