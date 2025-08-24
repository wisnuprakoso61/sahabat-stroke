# SahabatStroke

Platform edukasi dan dukungan kemandirian untuk pasien stroke dan keluarga.

## 📋 Deskripsi

SahabatStroke adalah aplikasi web yang dirancang khusus untuk membantu pasien stroke dan keluarga dalam proses rehabilitasi dan pemulihan. Aplikasi ini menyediakan panduan latihan, edukasi kesehatan, monitoring aktivitas, dan informasi darurat yang mudah diakses.

## ✨ Fitur Utama

- **Panduan Latihan**: Panduan latihan rehabilitasi dengan instruksi step-by-step
- **Edukasi Kesehatan**: Artikel dan informasi tentang stroke dan perawatannya
- **Jadwal Terapi**: Checklist harian untuk aktivitas terapi dan rehabilitasi
- **Tanda Darurat**: Informasi gejala darurat yang memerlukan pertolongan segera
- **Monitoring Aktivitas**: Pencatatan dan analisis perkembangan kemandirian harian
- **Progressive Web App (PWA)**: Dapat digunakan offline dan diinstall di perangkat

## 🎯 Target Pengguna

- Pasien stroke yang sedang dalam masa pemulihan
- Keluarga dan caregiver pasien stroke
- Lansia yang membutuhkan UI/UX yang mudah digunakan

## 🔧 Fitur Aksesibilitas

- **Mode Teks Besar**: Meningkatkan ukuran font untuk keterbacaan
- **Mode Kontras Tinggi**: Meningkatkan kontras warna untuk visibilitas
- **Text-to-Speech**: Fitur bacakan teks untuk kemudahan akses
- **Navigasi Keyboard**: Dukungan penuh navigasi menggunakan keyboard
- **WCAG 2.1 AA Compliant**: Memenuhi standar aksesibilitas web

## 🚀 Instalasi dan Penggunaan

### Menjalankan Aplikasi

1. **Buka file HTML**: 
   - Buka `index.html` di web browser modern
   - Atau host file-file ini di web server lokal

2. **Akses Online**:
   - Upload seluruh file ke web hosting
   - Akses melalui domain yang telah dikonfigurasi

3. **Install sebagai PWA**:
   - Buka aplikasi di browser mobile
   - Pilih "Add to Home Screen" atau "Install App"
   - Aplikasi akan terinstall seperti aplikasi native

### Struktur File

```
sahabatstroke/
├── index.html          # Halaman utama
├── exercises.html      # Halaman panduan latihan
├── education.html      # Halaman edukasi
├── schedule.html       # Halaman jadwal terapi
├── emergency.html      # Halaman tanda darurat
├── monitoring.html     # Halaman monitoring aktivitas
├── style.css          # Stylesheet utama
├── script.js          # JavaScript utama
├── manifest.json      # PWA manifest
├── service-worker.js  # Service worker untuk offline
└── README.md          # Dokumentasi ini
```

## 💾 Penyimpanan Data

- **LocalStorage**: Semua data pengguna disimpan secara lokal
- **No Login Required**: Tidak memerlukan akun atau login
- **Privacy First**: Data tidak dikirim ke server eksternal
- **Backup Manual**: User dapat export data dalam format PDF/TXT

## 📱 Kompatibilitas

### Browser yang Didukung
- Chrome/Chromium 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### Platform
- Desktop (Windows, macOS, Linux)
- Mobile (Android, iOS)
- Tablet (Android, iPadOS)

## 🔧 Teknologi yang Digunakan

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Chart.js untuk visualisasi data
- **PWA**: Manifest + Service Worker
- **Accessibility**: ARIA labels, semantic HTML
- **Responsive**: CSS Grid + Flexbox
- **Icons**: Unicode Emoji (universal support)

## 🚨 Informasi Penting

**DISCLAIMER**: Aplikasi ini adalah alat bantu edukasi dan tidak menggantikan konsultasi medis profesional. Selalu konsultasikan kondisi kesehatan dengan dokter atau tenaga medis yang kompeten.

### Nomor Darurat
- **Ambulans & Darurat Medis**: 119
- **Polisi**: 110
- **Pemadam Kebakaran**: 113

## 🛠️ Pengembangan

### Menambah Fitur Baru

1. **Artikel Edukasi**: Edit bagian `articles` di `script.js`
2. **Latihan Baru**: Tambah konten di `exercises.html`
3. **Aktivitas Monitoring**: Modifikasi form di `monitoring.html`

### Kustomisasi Tampilan

- **Warna**: Edit CSS custom properties di `:root`
- **Font**: Ubah font-family di `body` selector
- **Layout**: Modifikasi grid systems di CSS

### Testing

- **Accessibility**: Test dengan screen reader dan keyboard navigation
- **Mobile**: Test di berbagai ukuran layar dan orientasi
- **Offline**: Test fungsionalitas saat offline
- **PWA**: Test instalasi dan notifikasi

## 📞 Dukungan

Jika mengalami masalah atau membutuhkan bantuan:

1. Periksa kompatibilitas browser
2. Pastikan JavaScript diaktifkan
3. Coba refresh/reload halaman
4. Hapus cache browser jika diperlukan

## 📄 Lisensi

Aplikasi ini dibuat untuk tujuan edukasi dan kesehatan masyarakat. Silakan gunakan dan modifikasi sesuai kebutuhan dengan tetap mempertahankan tujuan mulia membantu pasien stroke.

---

**SahabatStroke** - Sahabat Anda dalam Edukasi & Kemandirian Pasien Stroke 🫂