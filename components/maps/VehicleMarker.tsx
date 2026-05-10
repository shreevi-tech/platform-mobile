import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { formatTemperature } from '../../utils/formatters';

interface VehicleMarkerProps {
  latitude: number;
  longitude: number;
  registrationNumber: string;
  temperature?: number;
  isActive?: boolean;
  onPress?: () => void;
}

function getTempColor(temp: number): string {
  if (temp <= -15) return colors.tempCold;
  if (temp <= 0) return colors.tempOk;
  if (temp <= 5) return colors.tempWarm;
  return colors.tempDanger;
}

export function VehicleMarker({
  latitude,
  longitude,
  registrationNumber,
  temperature,
  isActive = false,
  onPress,
}: VehicleMarkerProps) {
  return (
    <Marker
      coordinate={{ latitude, longitude }}
      onPress={onPress}
    >
      <View style={styles.container}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: isActive ? colors.success : colors.deepNavy },
          ]}
        >
          <MaterialCommunityIcons name="truck" size={18} color="#FFFFFF" />
        </View>
        <View style={styles.label}>
          <Text style={styles.regText}>
            {registrationNumber.slice(-4)}
          </Text>
          {temperature != null && (
            <Text
              style={[styles.tempText, { color: getTempColor(temperature) }]}
            >
              {formatTemperature(temperature)}
            </Text>
          )}
        </View>
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  label: {
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 1,
    marginTop: 2,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 2,
  },
  regText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  tempText: {
    fontSize: 8,
    fontWeight: '600',
  },
});
