# MiniVecEdit

> Editor video dan vector mini yang berjalan penuh di browser, dalam satu file HTML.

*Nama kerja. Bisa diganti sewaktu-waktu (kandidat lain: VecCut, MotionVec, VidVec, MiniMotion).*

---

## Deskripsi

MiniVecEdit adalah aplikasi editor mini berbasis web yang menggabungkan **editor video** (gaya CapCut / Filmora) dengan **editor vector** (gaya Canva / Figma). Semua yang ada di proyek, baik video, foto, suara, teks, maupun bentuk vector, diperlakukan sebagai **layer** yang punya posisi, ukuran, rotasi, opasitas, serta waktu mulai dan selesai di timeline.

Aplikasi ini berawal dari proyek kecil "Ganti Suara Video" (mengganti suara video atau foto dengan file suara lain), lalu dikembangkan bertahap menjadi editor yang lebih lengkap.

Seluruh proses berjalan di browser pengguna. Tidak ada file yang diunggah ke server.

## Tujuan

- Membuat editor ringan yang bisa dipakai tanpa instalasi dan tanpa akun.
- Belajar membangun aplikasi editor secara bertahap: timeline, canvas, layer, dan ekspor video.
- Menyatukan pengeditan video dan desain vector dalam satu sistem layer, sehingga fitur seperti undo/redo, magnet, dan animasi cukup dibuat satu kali.
- Tetap berjalan lancar di laptop berspesifikasi ringan.

## Instalasi

Tidak ada proses instalasi.

1. Unduh atau salin file `index.html`.
2. Buka dengan **Google Chrome** atau **Microsoft Edge** (klik dua kali, atau seret file ke jendela browser).
3. Pastikan perangkat **terhubung ke internet**, karena library dimuat lewat CDN:
   - Tailwind CSS
   - jQuery 3.7.1
   - Font Awesome 6.5.1
   - fix-webm-duration 1.0.6 (untuk memperbaiki durasi file WebM)

**Persyaratan browser**
- Chrome atau Edge versi terbaru (disarankan).
- Dukungan `MediaRecorder` dan Web Audio API.
- Ekspor MP4 hanya tersedia jika browser mendukungnya. Jika tidak, gunakan WebM.

## Cara Pakai Singkat

1. Impor video atau foto di panel kiri (klik atau seret file).
2. Impor suara baru (MP3, MP4, atau file bersuara lain).
3. Atur posisi suara di timeline dengan menyeret blok ungu. Blok akan menempel (magnet) ke titik penting.
4. Atur volume, potong awal dan akhir, loop, atau hapus suara asli di panel kanan.
5. Klik **Ekspor**, pilih format, resolusi, FPS, dan kualitas, lalu **Mulai ekspor**.
6. Tunggu sampai selesai. File otomatis terunduh.

Tombol cepat: **Spasi** untuk play/pause.

## Fitur yang Tersedia

**Impor**
- Video (MP4, WebM) dan foto sebagai latar.
- Suara baru dari file MP3 atau MP4.
- Drag and drop file.

**Preview dan timeline**
- Preview pada canvas dengan play/pause dan playhead.
- Tiga track: Video, Suara asli, Suara baru.
- Waveform untuk suara asli dan suara baru.
- Zoom timeline dan klik ruler untuk berpindah posisi.

**Mengedit**
- Geser blok video/foto dan blok suara baru di timeline.
- Magnet ke posisi nol, playhead, serta awal dan akhir blok lain, dengan garis kuning sebagai penanda.
- Tarik ujung kanan foto untuk mengubah durasi.
- Volume suara asli dan suara baru, hapus suara asli.
- Potong awal dan akhir suara baru, atur posisi mulai lewat angka.
- Loop suara baru sampai akhir video.

**Ekspor (MediaRecorder)**
- Format: MP4 (jika didukung browser) atau WebM.
- Resolusi: Asli, 144p, 360p, 480p, 720p, 1080p.
- FPS: 15, 24, 30, 60.
- Kualitas: Hemat, Standar, Tinggi.
- Perkiraan ukuran file sebelum ekspor, dan ukuran berjalan saat merekam.
- Peringatan (tanpa menolak) bila resolusi lebih tinggi dari aslinya.

## Rencana Pengembangan

Dikerjakan bertahap, satu per satu:

1. Model layer: banyak klip per track, pilih klip, panel properti.
2. Split, hapus, duplikat, dan trim dengan menyeret ujung klip.
3. Undo / redo.
4. Transform di kanvas (geser, skala, rotasi dengan handle).
5. Teks dan bentuk vector ringan (persegi, lingkaran, garis, polygon) sebagai layer.
6. Fade, kecepatan klip, dan transisi sederhana.
7. Keyframe (animasi posisi, skala, opasitas).
8. Simpan dan buka project.

Ditunda untuk nanti: pen tool (kurva Bézier), operasi boolean, filter warna, chroma key.

## Teknologi

- HTML, JavaScript, dan canvas 2D
- Tailwind CSS (CDN), warna disimpan di `tailwind.config`
- jQuery (CDN)
- Font Awesome (CDN)
- Web Audio API (pencampur suara untuk preview dan ekspor)
- MediaRecorder API (perekaman hasil ekspor)

## Aturan Kode

- Semua kode digabung dalam satu file HTML.
- Tidak ada file CSS atau JS eksternal selain yang dimuat lewat CDN.
- Hindari kode yang ditulis berulang-ulang.
- Variabel warna disimpan di `tailwind.config`.

## Batasan yang Perlu Diketahui

- **Ekspor berjalan real-time.** Video berdurasi 2 menit membutuhkan sekitar 2 menit untuk diekspor.
- **Tab harus tetap terbuka dan terlihat** selama ekspor. Jika tab dipindah, browser memperlambat canvas dan hasil bisa patah-patah.
- Resolusi dan FPS tinggi memberatkan laptop berspesifikasi ringan.
- Jika suara asli video tidak bisa dibaca browser, hasil ekspor hanya berisi suara baru.
- Menaikkan resolusi di atas aslinya tidak membuat gambar lebih tajam, hanya memperbesar ukuran file.

## Catatan Pengembangan

- Versi awal memakai ffmpeg.wasm untuk ekspor, lalu diganti ke MediaRecorder karena tidak berjalan stabil.
- Fungsi pencampur suara dipakai bersama oleh preview dan ekspor, sehingga yang terdengar di preview sama dengan hasil akhir.

---

Copyright © Nexdy Experiment - MiniProject V1
