# Tugas: React Native + Firebase + MMKV

Dokumen ini menjelaskan singkat mengenai tugas, struktur proyek, dan langkah menjalankan aplikasi.

## Tentang tugas

Proyek ini adalah tugas React Native yang menggabungkan integrasi Firebase (mis. Auth, Firestore) dan penyimpanan lokal performa tinggi menggunakan `react-native-mmkv`.
Tujuan utama:

- Menyambungkan aplikasi ke Firebase (Autentikasi dan database).
- Mengimplementasikan layanan penyimpanan lokal berbasis MMKV (`MMKVStorage`).
- Menyediakan struktur aplikasi sederhana: layar login, register, home, mahasiswa, dan profil.

Dokumen ini menjelaskan tujuan tugas, struktur proyek, dan langkah menjalankan (run) aplikasi di lingkungan pengembangan.

## Struktur Proyek (ringkas)

Berikut adalah struktur file/folder penting di root proyek:

- `App.tsx` : Entry point aplikasi.
- `src/` : Semua kode TypeScript/React.
  - `assets/` : Aset statis (font, gambar).
  - `components/` : Komponen UI yang dapat digunakan ulang.
  - `context/` : Context API, mis. `AuthContext`.
  - `navigation/` : Navigasi aplikasi (`AppNavigator`, `TabNavigator`).
  - `screens/` : Layar aplikasi (auth dan main flows).
  - `services/` : Service untuk integrasi, termasuk `MMKVStorage.ts`.
  - `utils/` : Utilitas (validasi, helper).
- `android/`, `ios/` : Kode native untuk masing-masing platform.
- `rnconfig.json` : Konfigurasi CLI React Native (autolinking/path).
- `package.json`, `package-lock.json` : Daftar dependensi dan lockfile.

Contoh file penting: `src/screens/main/HomeScreen.tsx`, `src/services/MMKVStorage.ts`.

## Prasyarat

Sebelum menjalankan proyek, pastikan:

- Node.js (LTS) dan npm terinstal.
- Java JDK dan Android SDK tersedia (untuk Android).
- Android emulator atau perangkat dengan USB debugging aktif.
- (Untuk iOS) Xcode dan CocoaPods pada macOS.
- `adb` tersedia pada `PATH` untuk instalasi ke device/emulator.

Gunakan `npx react-native doctor` untuk memeriksa environment.

## Langkah menjalankan (Android)

1. Pastikan berada di direktori root proyek.

```powershell
npm install
```

2. Bersihkan dan jalankan Metro (opsional tapi direkomendasikan):

```powershell
npx react-native start --reset-cache
```

3. Di terminal lain, jalankan build dan pasang ke perangkat/emulator:

```powershell
npx react-native run-android
```

4. Jika muncul prompt instal di perangkat/emulator, terima instalasinya. Jika instal dibatalkan manual, Anda akan melihat error `INSTALL_FAILED_USER_RESTRICTED`; terima prompt lalu jalankan ulang perintah.

Catatan: jika proyek dipindahkan ke folder baru, periksa `rnconfig.json`pastikan tidak ada path absolut yang menunjuk ke lokasi lama. Jika ada, ubah menjadi path relatif atau perbarui ke lokasi baru.

## Langkah menjalankan (iOS)

> Hanya untuk macOS

```bash
npm install
cd ios
# jika menggunakan bundler:
bundle install
bundle exec pod install
cd ..

npx react-native run-ios
```

## Tips saat memindahkan folder proyek

Jika Anda memindahkan folder proyek (rename/move):

- Periksa `rnconfig.json` untuk path absolut dan perbarui jika perlu.
- Hapus `node_modules` dan `package-lock.json` lalu jalankan `npm install` ulang:

```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json -ErrorAction SilentlyContinue
npm install
```

- Jalankan ulang Metro dengan `--reset-cache`.

## Troubleshooting umum

- Port 8081 sudah dipakai: hentikan proses Node atau ubah port Metro.
- Path lama di `rnconfig.json`: edit file tersebut dan perbarui path.
- `INSTALL_FAILED_USER_RESTRICTED`: terima prompt instal di perangkat/emulator.
- Jika build native gagal, coba bersihkan `android/.gradle` dan rebuild.

Perintah bantuan untuk diagnosa cepat:

```powershell
npx react-native doctor
npx react-native start --reset-cache
npx react-native run-android --variant=debug
```

## Referensi

- React Native: https://reactnative.dev
- react-native-mmkv: lihat repositori resmi atau `node_modules/react-native-mmkv`

---
