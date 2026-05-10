import React, { useState } from 'react';
import { Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Button } from '../ui/Button';

interface FuelEntryFormProps {
  onSubmit: (data: {
    litres: number;
    amount: number;
    pricePerLitre: number;
    odometerReading?: number;
    stationName?: string;
  }) => void;
  loading?: boolean;
}

export function FuelEntryForm({ onSubmit, loading = false }: FuelEntryFormProps) {
  const [litres, setLitres] = useState('');
  const [amount, setAmount] = useState('');
  const [stationName, setStationName] = useState('');
  const [odometer, setOdometer] = useState('');

  const litresNum = parseFloat(litres) || 0;
  const amountNum = parseFloat(amount) || 0;
  const pricePerLitre = litresNum > 0 ? amountNum / litresNum : 0;

  const canSubmit = litresNum > 0 && amountNum > 0;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Fuel Amount (Litres)</Text>
      <TextInput
        style={styles.input}
        value={litres}
        onChangeText={setLitres}
        placeholder="e.g. 45"
        placeholderTextColor={colors.textMuted}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Total Cost (₹)</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        placeholder="e.g. 4500"
        placeholderTextColor={colors.textMuted}
        keyboardType="decimal-pad"
      />

      {pricePerLitre > 0 && (
        <Text style={styles.calculated}>
          Rate: ₹{pricePerLitre.toFixed(2)}/litre
        </Text>
      )}

      <Text style={styles.label}>Station Name (Optional)</Text>
      <TextInput
        style={styles.input}
        value={stationName}
        onChangeText={setStationName}
        placeholder="e.g. HP Petrol Pump, Vasai"
        placeholderTextColor={colors.textMuted}
      />

      <Text style={styles.label}>Odometer Reading (Optional)</Text>
      <TextInput
        style={styles.input}
        value={odometer}
        onChangeText={setOdometer}
        placeholder="e.g. 45230"
        placeholderTextColor={colors.textMuted}
        keyboardType="number-pad"
      />

      <Button
        title="Save Fuel Entry"
        onPress={() =>
          onSubmit({
            litres: litresNum,
            amount: amountNum,
            pricePerLitre,
            odometerReading: odometer ? parseInt(odometer, 10) : undefined,
            stationName: stationName || undefined,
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
  calculated: {
    fontSize: sizes.sm,
    color: colors.success,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  submitBtn: {
    marginTop: spacing.xxl,
  },
});
