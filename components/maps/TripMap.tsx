import React, { useRef, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Polyline, Marker } from 'react-native-maps';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import type { GpsPointRecord } from '../../types/trip';

interface TripMapProps {
  gpsPoints: GpsPointRecord[];
  height?: number;
}

export function TripMap({ gpsPoints, height = 250 }: TripMapProps) {
  const mapRef = useRef<MapView>(null);

  const coordinates = gpsPoints.map((p) => ({
    latitude: p.lat,
    longitude: p.lng,
  }));

  useEffect(() => {
    if (coordinates.length > 1 && mapRef.current) {
      mapRef.current.fitToCoordinates(coordinates, {
        edgePadding: { top: 40, right: 40, bottom: 40, left: 40 },
        animated: true,
      });
    }
  }, [gpsPoints, coordinates]);

  const start = coordinates[0];
  const end = coordinates[coordinates.length - 1];

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        showsUserLocation
        showsMyLocationButton={false}
      >
        {coordinates.length > 1 && (
          <Polyline
            coordinates={coordinates}
            strokeColor={colors.royalBlue}
            strokeWidth={3}
          />
        )}
        {start && (
          <Marker coordinate={start}>
            <View style={[styles.markerDot, { backgroundColor: colors.success }]}>
              <MaterialCommunityIcons name="arrow-up-bold" size={14} color="#FFF" />
            </View>
          </Marker>
        )}
        {end && coordinates.length > 1 && (
          <Marker coordinate={end}>
            <View style={[styles.markerDot, { backgroundColor: colors.danger }]}>
              <MaterialCommunityIcons name="flag" size={14} color="#FFF" />
            </View>
          </Marker>
        )}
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
  markerDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
