import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modul 5 — Device Access</Text>
      <Text style={styles.subtitle}>Pilih salah satu fitur perangkat:</Text>
      <View style={styles.buttons}>
        <Button title="Location / GPS" onPress={() => router.push("/location")} />
        <Button title="Document Picker" onPress={() => router.push("/document")} />
        <Button title="Camera" onPress={() => router.push("/camera")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: {
    gap: 12,
  },
  container: {
    flex: 1,
    gap: 8,
    justifyContent: "center",
    padding: 24,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
