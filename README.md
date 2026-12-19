# SIPBD Offline

Aplikasi web satu berkas untuk membantu satuan pendidikan menyusun **Perencanaan Berbasis Data (PBD)**: dari rapor pendidikan, kegiatan benahi, RKJM dan RKT (RKJP), sampai rancangan anggaran (RKAS dan ARKAS) beserta Lembar Kerja resmi.

Seluruh pengolahan berjalan **di browser Anda**. Tidak ada server, tidak ada akun, dan tidak ada data yang dikirim ke mana pun.

> Aplikasi ini alat bantu penyusunan. Hasilnya perlu diperiksa dan disesuaikan oleh pihak sekolah sebelum dipakai sebagai dokumen resmi.

## Cara membuka

- **Online:** buka alamat GitHub Pages repositori ini.
- **Offline:** unduh `index.html`, lalu buka dengan Chrome, Edge, atau Firefox. Tidak perlu internet.

## Cara pakai singkat

1. **Sekolah**: isi nama, NPSN, jenjang, dan jumlah murid. Jenjang dan jumlah murid menentukan pagu BOSP.
2. **Upload Rapor**: unggah file Excel unduhan Rapor Pendidikan dan PBD (`.xlsx`). Aplikasi membaca lembar *2. Laporan Rapor*, *2.1* dan *2.2*.
3. **Hasil Analisis, Benahi, RKJM, RKT (RKJP)**: periksa indikator prioritas, akar masalah, dan kegiatan benahi. Tombol otomatis di tiap menu (misalnya *Isi otomatis dari prioritas*, *Buat dari Benahi*) mengisi dari rekomendasi rapor.
4. **Analisis Kebutuhan, Impor Harga Buku, RKAS 8 Standar, ARKAS**: susun kebutuhan dan anggaran. Aplikasi menjaga total sama dengan pagu dan batas Juknis.
5. **RKT (RKJP) > Format Lembar Kerja Resmi** menghasilkan file Excel berisi *3. Lembar Kerja RKJP* dan *4. Lembar Kerja ARKAS* sesuai template resmi.
   **Isi File Rapor Saya (.xlsx)** mengisi lembar 3 dan 4 langsung di file rapor Anda. Lembar lain dan logo tetap utuh.
6. **Laporan** dan **Dokumen PBD** untuk unduhan lain.

Saat mengunduh lembar ARKAS, aplikasi menanyakan apakah belanja rutin sekolah di luar kegiatan benahi ikut dimasukkan.

## Penyimpanan dan cadangan data

Data disimpan di **penyimpanan lokal browser** (`localStorage`) pada perangkat Anda. Konsekuensinya:

- Data **tidak ikut pindah** antar browser, antar perangkat, atau antar alamat (misalnya dari berkas di komputer ke alamat GitHub Pages).
- Menghapus data situs atau memakai mode penyamaran dapat menghapus data.

Karena itu, **buat cadangan secara rutin**:

- **Mencadangkan:** menu *Cadangan Data* > *Unduh cadangan (.json)*.
- **Memulihkan atau memindahkan:** buka aplikasi di tempat tujuan, menu *Cadangan Data* > *Pulihkan*, lalu pilih berkas `.json` tadi.

Simpan berkas cadangan di tempat aman. Isinya data sekolah Anda.

## Catatan harga dan acuan

- Harga satuan bawaan mengacu pada **SBU Kabupaten Bekasi 2026**, ditambah estimasi harga pasar untuk barang yang tidak tercantum di SBU. Kolom keterangan harga di tabel menunjukkan mana yang SBU dan mana yang estimasi.
- Untuk sekolah **di luar Kabupaten Bekasi**, ubah harga satuan sesuai SBU atau harga pasar daerah Anda. Harga bawaan **bukan harga resmi nasional**.
- Padanan *Kegiatan ARKAS* di Lembar Kerja diambil dari kolom padanan pada rapor Anda dan dipilih otomatis berdasarkan kemiripan kata. Periksa sekali sebelum diserahkan.
- Kode rekening, ID barang, dan batas harga mengikuti katalog yang tertanam di aplikasi dan dapat berubah mengikuti aturan terbaru. Pastikan selalu sesuai ketentuan yang berlaku di daerah Anda.

## Privasi

- Tidak ada pelacak, analitik, font, atau skrip dari server luar. Semua pustaka sudah ada di dalam berkas.
- Data Anda tidak meninggalkan browser, kecuali berkas yang Anda unduh sendiri.

## Pustaka pihak ketiga

Berkas ini memuat pustaka sumber terbuka berikut, masing-masing dengan lisensinya sendiri:

| Pustaka | Fungsi | Lisensi |
|---|---|---|
| [SheetJS Community Edition](https://sheetjs.com) 0.18.5 | membaca berkas Excel | Apache-2.0 |
| [ExcelJS](https://github.com/exceljs/exceljs) | menulis dan mengisi berkas Excel | MIT |
| [JSZip](https://stuk.github.io/jszip/) 3.10.1 | mengolah berkas ZIP/XLSX | MIT atau GPL-3.0 (dwi-lisensi) |

Beberapa pustaka kecil pendukung (misalnya `buffer`, `base64-js`, `ieee754`) ikut tergabung di dalam paket ExcelJS dan berlisensi MIT atau BSD. Silakan periksa lisensi masing-masing sebelum menyebarkan ulang.

## Template dan logo

Lembar Kerja RKJP dan ARKAS mengikuti format unduhan resmi Rapor Pendidikan dan PBD dari Kemendikdasmen, termasuk logo "Identitas Refleksi Benahi" pada templatenya. Logo dan format tersebut milik penerbit aslinya. Proyek ini tidak berafiliasi dengan Kemendikdasmen.

## Keterbatasan

- Belum ada uji otomatis yang disertakan di repositori ini. Periksa hasil perhitungan RKAS dengan beberapa skenario nyata sebelum dipakai luas.
- Dirancang untuk layar komputer. Tampilan di ponsel tersedia tetapi belum menjadi fokus.
- Bila format berkas rapor atau template resmi berubah di tahun berikutnya, pembacaan dan pengisian perlu disesuaikan.
