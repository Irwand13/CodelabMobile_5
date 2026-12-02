// 1.1 IMPORT SECTION
import { useState } from "react";
import { Alert, Button, Linking, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import * as Location from "expo-location";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [loadingAddress, setLoadingAddress] = useState(false);

  // 2.2 GET LOCATION
  async function getLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Izin ditolak", "Aplikasi butuh izin lokasi untuk lanjut.");
      return;
    }
    const current = await Location.getCurrentPositionAsync({});
    setLocation(current);
    setAddress(null);
    setLoadingAddress(true);
    try {
      const [place] = await Location.reverseGeocodeAsync({
        latitude: current.coords.latitude,
        longitude: current.coords.longitude,
      });
      setAddress(formatAddress(place));
    } catch {
      setAddress(null);
    } finally {
      setLoadingAddress(false);
    }
  }

  // 2.3 OPEN IN GOOGLE MAPS
  function openInGoogleMaps() {
    if (!location) {
      return;
    }
    const { latitude, longitude } = location.coords;
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`);
  }

  // 2.4 MAIN RENDER
  return (
    // 3.1 MAIN VIEW
    <View style={styles.container}>
      {/* 4.1 TITLE */}
      <Text style={styles.title}>Location / GPS</Text>
      {/* 4.2 BUTTON */}
      <Button title="Ambil Lokasi" onPress={getLocation} />
      {/* 4.3 MAP + ADDRESS */}
      {location && (
        <>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: location.coords.latitude,
              longitude: location.coords.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker
              coordinate={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
              }}
            />
          </MapView>
          <View style={styles.info}>
            <Text style={styles.addressLabel}>Alamat:</Text>
            {loadingAddress ? (
              <Text>Mencari alamat...</Text>
            ) : (
              <Text>{address ?? "Alamat tidak ditemukan (cek internet)."}</Text>
            )}
            <Text>Latitude: {location.coords.latitude}</Text>
            <Text>Longitude: {location.coords.longitude}</Text>
            <Text>Accuracy: {location.coords.accuracy} m</Text>
          </View>
          <Button title="Buka di Google Maps" onPress={openInGoogleMaps} />
        </>
      )}
    </View>
  );
}

// 2.5 FORMAT ADDRESS
function formatAddress(place: Location.LocationGeocodedAddress | undefined): string | null {
  if (!place) {
    return null;
  }
  if (place.formattedAddress) {
    return place.formattedAddress;
  }
  const parts = [
    place.street,
    place.streetNumber,
    place.city,
    place.subregion,
    place.region,
    place.postalCode,
    place.country,
  ].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : null;
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  addressLabel: {
    fontWeight: "bold",
  },
  container: {
    flex: 1,
    gap: 16,
    padding: 24,
  },
  info: {
    gap: 4,
  },
  map: {
    flex: 1,
    width: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
