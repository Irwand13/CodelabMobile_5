// 1.1 IMPORT SECTION
import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import * as DocumentPicker from "expo-document-picker";

// 1.2 EXPORT DEFAULT FUNCTION
export default function DocumentScreen() {
  // 2.1 STATE
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 GET DOCUMENT
  async function getDocument() {
    const result = await DocumentPicker.getDocumentAsync();
    if (!result.canceled) {
      setDocument(result.assets[0]);
    }
  }

  // 2.3 MAIN RENDER
  return (
    // 3.1 MAIN VIEW
    <View style={styles.container}>
      {/* 4.1 TITLE */}
      <Text style={styles.title}>Document Picker</Text>
      {/* 4.2 BUTTON */}
      <Button title="Pilih Dokumen" onPress={getDocument} />
      {/* 4.3 DOCUMENT INFO */}
      {document && (
        <View style={styles.info}>
          <Text>Nama: {document.name}</Text>
          <Text>Ukuran: {document.size} byte</Text>
          <Text>Tipe: {document.mimeType}</Text>
          <Text>URI: {document.uri}</Text>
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
