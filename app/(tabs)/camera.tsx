import React, { useState } from 'react';
import { StyleSheet, Text, View, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  if (!permission?.granted) {
    return <View style={styles.container}><Text onPress={requestPermission}>Liberar Câmera</Text></View>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        onBarcodeScanned={({ data }) => {
          if (!scanned) {
            setScanned(true);
            Alert.alert("Sucesso", `Pacote ${data} lido!`, [{ text: "OK", onPress: () => setScanned(false) }]);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1 } });