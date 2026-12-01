# CodelabMobile_5 — Modul 5 Praktikum Mobile: Device Access

Proyek Expo (SDK 58, expo-router) untuk 3 codelab Modul 5:

- **Codelab 1 — Location/GPS** (`app/location.tsx`): minta izin lokasi,
  ambil posisi sekarang, tampilkan latitude, longitude, accuracy.
- **Codelab 2 — Document Picker** (`app/document.tsx`): pilih file dari
  perangkat, tampilkan nama, ukuran, MIME type, dan URI.
- **Codelab 3 — Camera** (`app/camera.tsx`): tampilkan live feed kamera,
  toggle kamera depan/belakang.

## Jalankan

```bash
npm install
npx expo start --tunnel
```

Buka di Expo Go (scan QR). Catatan: fitur lokasi, dokumen, dan kamera
hanya jalan di HP asli, bukan di emulator/simulator web.
