// 1.1 IMPORT SECTION
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE
  const [facing, setFacing] = useState<CameraType>("back");
  const [permission, requestPermission] = useCameraPermissions();

  // 2.2 TOGGLE FACING
  function toggleFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  // 2.3 CONDITIONAL RENDERING
  if (!permission) {
    return <View style={styles.container} />;
  }
  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Aplikasi butuh izin kamera.</Text>
        <Button title="Izinkan Kamera" onPress={requestPermission} />
      </View>
    );
  }

  // 2.4 MAIN RENDER
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} />
      <Button title="Ganti Kamera" onPress={toggleFacing} />
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
  container: {
    flex: 1,
    gap: 16,
    padding: 24,
  },
  message: {
    fontSize: 16,
    textAlign: "center",
  },
});
