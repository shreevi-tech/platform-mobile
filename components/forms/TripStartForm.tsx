import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { spacing, borderRadius } from '../../theme/spacing';
import { sizes } from '../../theme/typography';
import { Button } from '../ui/Button';

interface TripStartFormProps {
  vehicleRegNumber: string;
  onSubmit: (data: {
    clientName: string;
    pickupLocation: string;
    dropoffLocation: string;
  }) => void;
  loading?: boolean;
  clients?: string[];
  locations?: string[];
}

const DEFAULT_CLIENTS = [
  'Zepto',
  'Pluckk',
  'Sintree',
  'BigBasket',
  'Swiggy',
  'Blinkit',
  'Amazon',
  'Palak',
];

export function TripStartForm({
  vehicleRegNumber,
  onSubmit,
  loading = false,
  clients = DEFAULT_CLIENTS,
  locations = [],
}: TripStartFormProps) {
  const [clientName, setClientName] = useState('');
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropoffLocation, setDropoffLocation] = useState('');
  const [showClientPicker, setShowClientPicker] = useState(false);

  const canSubmit = clientName && pickupLocation && dropoffLocation;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.vehicleInfo}>
        <MaterialCommunityIcons name="truck" size={20} color={colors.royalBlue} />
        <Text style={styles.vehicleText}>{vehicleRegNumber}</Text>
      </View>

      <Text style={styles.label}>Client</Text>
      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowClientPicker(!showClientPicker)}
      >
        <Text
          style={[
            styles.inputText,
            !clientName && { color: colors.textMuted },
          ]}
        >
          {clientName || 'Select client'}
        </Text>
        <MaterialCommunityIcons
          name="chevron-down"
          size={20}
          color={colors.textMuted}
        />
      </TouchableOpacity>

      {showClientPicker && (
        <View style={styles.pickerList}>
          {clients.map((client) => (
            <TouchableOpacity
              key={client}
              style={[
                styles.pickerItem,
                clientName === client && styles.pickerItemActive,
              ]}
              onPress={() => {
                setClientName(client);
                setShowClientPicker(false);
              }}
            >
              <Text
                style={[
                  styles.pickerItemText,
                  clientName === client && styles.pickerItemTextActive,
                ]}
              >
                {client}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <Text style={styles.label}>Pickup Location</Text>
      <TextInput
        style={styles.input}
        value={pickupLocation}
        onChangeText={setPickupLocation}
        placeholder="Enter pickup location"
        placeholderTextColor={colors.textMuted}
      />

      {locations.length > 0 && !pickupLocation && (
        <View style={styles.suggestions}>
          {locations.slice(0, 5).map((loc) => (
            <TouchableOpacity
              key={loc}
              style={styles.suggestionChip}
              onPress={() => setPickupLocation(loc)}
            >
              <Text style={styles.suggestionText}>{loc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <Text style={styles.label}>Drop Location</Text>
      <TextInput
        style={styles.input}
        value={dropoffLocation}
        onChangeText={setDropoffLocation}
        placeholder="Enter drop location"
        placeholderTextColor={colors.textMuted}
      />

      {locations.length > 0 && !dropoffLocation && (
        <View style={styles.suggestions}>
          {locations.slice(0, 5).map((loc) => (
            <TouchableOpacity
              key={loc}
              style={styles.suggestionChip}
              onPress={() => setDropoffLocation(loc)}
            >
              <Text style={styles.suggestionText}>{loc}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <Button
        title="Start Trip"
        onPress={() =>
          onSubmit({ clientName, pickupLocation, dropoffLocation })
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
  vehicleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: `${colors.royalBlue}10`,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.xl,
  },
  vehicleText: {
    fontSize: sizes.md,
    fontWeight: '600',
    color: colors.royalBlue,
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: {
    fontSize: sizes.md,
    color: colors.textPrimary,
  },
  pickerList: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    marginTop: spacing.xs,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  pickerItem: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  pickerItemActive: {
    backgroundColor: `${colors.royalBlue}10`,
  },
  pickerItemText: {
    fontSize: sizes.md,
    color: colors.textPrimary,
  },
  pickerItemTextActive: {
    color: colors.royalBlue,
    fontWeight: '600',
  },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  suggestionChip: {
    backgroundColor: `${colors.iceBlue}20`,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  suggestionText: {
    fontSize: sizes.sm,
    color: colors.royalBlue,
  },
  submitBtn: {
    marginTop: spacing.xxl,
  },
});
