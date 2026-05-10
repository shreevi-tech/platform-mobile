import React, { useRef, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { VehicleMarker } from './VehicleMarker';
import { colors } from '../../theme/colors';
import type { VehicleLocation } from '../../types/vehicle';

interface FleetMapProps {
  vehicles: VehicleLocation[];
  onVehiclePress?: (vehicleId: string) => void;
  height?: number;
}

const MUMBAI_REGION: Region = {
  latitude: 19.076,
  longitude: 72.8777,
  latitudeDelta: 0.5,
  longitudeDelta: 0.5,
};

export function FleetMap({
  vehicles,
  onVehiclePress,
  height = 300,
}: FleetMapProps) {
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (vehicles.length > 0 && mapRef.current) {
      const coords = vehicles.map((v) => ({
        latitude: v.lat,
        longitude: v.lng,
      }));
      mapRef.current.fitToCoordinates(coords, {
        edgePadding: { top: 50, right: 50, bottom: 50, left: 50 },
        animated: true,
      });
    }
  }, [vehicles]);

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={MUMBAI_REGION}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {vehicles.map((vehicle) => (
          <VehicleMarker
            key={vehicle.vehicleId}
            latitude={vehicle.lat}
            longitude={vehicle.lng}
            registrationNumber={vehicle.vehicleId}
            temperature={vehicle.temperature}
            isActive={vehicle.speed > 0}
            onPress={() => onVehiclePress?.(vehicle.vehicleId)}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.surface,
  },
  map: {
    flex: 1,
  },
});
