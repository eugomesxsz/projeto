import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import * as Location from 'expo-location';

export default function GPSScreen() {
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        Location.watchPositionAsync({
          accuracy: Location.Accuracy.High,
          timeInterval: 1000,
          distanceInterval: 1,
        }, (pos) => setLocation(pos.coords));
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Rastreamento Real-Time</Text>
      {location ? (
        <Text>Lat: {location.latitude} | Long: {location.longitude}</Text>
      ) : (
        <Text>Buscando sinal GPS...</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: 'bold' }
});