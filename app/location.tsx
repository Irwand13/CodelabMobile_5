// 1.1 IMPORT SECTION
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";
import * as Location from "expo-location";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  // 2.2 GET LOCATION
  async function getLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Izin ditolak", "Aplikasi butuh izin lokasi untuk lanjut.");
      return;
    }
    const current = await Location.getCurrentPositionAsync({});
    setLocation(current);
  }

  // 2.3 MAIN RENDER
  return (
    // 3.1 MAIN VIEW
    <View style={styles.container}>
      {/* 4.1 TITLE */}
      <Text style={styles.title}>Location / GPS</Text>
      {/* 4.2 BUTTON */}
      <Button title="Ambil Lokasi" onPress={getLocation} />
      {/* 4.3 LOCATION INFO */}
      {location && (
        <View style={styles.info}>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
          <Text>Accuracy: {location.coords.accuracy} m</Text>
        </View>
      )}
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 16,
    padding: 24,
  },
  info: {
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
