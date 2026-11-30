# Buku Panduan Penggunaan Aplikasi — Wadira (Warung Digital Madura)

- **Kode Subtask Jira:** `TASK-120` — `[Tia] Pembuatan Buku Panduan Penggunaan...`
- **Tiket Induk:** `TASK-81` (`[Tia] [DEL-8] Simulasi Lapangan Skenario Transaksi Nyata & Evaluasi Usability`) / Epic `TASK-128`
- **Assignee Terdaftar:** Nur Atiya Sukmawati (`24-138`)
- **Penyusun Pengganti / Pelaksana:** Muhammad Zaidan Nabil Rafi (`24-068`)
- **Aplikasi Produksi:** `https://wadira-warung.vercel.app` & APK Android `wadira-warung.apk`

---

## Bab 1. Tentang Aplikasi Wadira

**Wadira (Warung Digital Madura)** adalah aplikasi kasir, pengelolaan stok, buku piutang/kasbon WhatsApp, pembukuan laba bersih, asisten pencatat berbasis AI, dan etalase belanja pelanggan untuk operasional harian warung kelontong **Ibu Helwiyah (`Toko Wadira`)**.

Aplikasi ini memiliki dua tampilan sesuai akun yang login:
1. **Portal Penjual / Kasir (`/dashboard/penjual/*`):** Khusus pengelola warung untuk kasir, stok, piutang/WA, laporan keuangan, dan Chat AI.
2. **Etalase & Portal Pelanggan (`/dashboard/pelanggan/*`):** Untuk pembeli melihat barang, memesan ke warung, membayar, mengirim pesanan ke WhatsApp toko, serta memantau kasbon/struk belanja.

---

## Bab 2. Cara Memasang Aplikasi (HP Android & Laptop Windows)

### 2.1 Memasang APK Android (`wadira-warung.apk`) — Direkomendasikan untuk HP Mitra
1. Kirim file `wadira-warung.apk` ke HP Android (melalui WhatsApp, Google Drive, atau kabel USB).
2. Ketuk file `wadira-warung.apk` di pengelola file HP.
3. Jika muncul izin keamanan, aktifkan **Izinkan dari sumber ini** (*Install unknown apps*), lalu ketuk **Pasang / Instal**.
4. Pastikan aplikasi **Google Chrome** di HP Android dalam keadaan aktif/terbaru karena APK menggunakan Chrome untuk tampilan layar penuh (*fullscreen*), login Google, pemindai kamera, dan pembukaan WhatsApp.
5. Buka ikon **Wadira** yang sudah muncul di layar utama HP.

### 2.2 Memasang Pintasan PWA di HP Android / iPhone (Alternatif Tanpa APK)
1. **Android (Google Chrome):** Buka `https://wadira-warung.vercel.app/login` → tekan tombol **"Pasang Pintasan Aplikasi di Layar HP (PWA)"** (atau tombol **"Pasang App"** di bar atas setelah masuk) → konfirmasi **Instal**.
2. **iPhone / iPad (Safari):** Buka `https://wadira-warung.vercel.app/login` di Safari → ketuk tombol **Share** (ikon kotak panah ke atas) → pilih **"Tambahkan ke Layar Utama"** (*Add to Home Screen*) → **Tambah**.

### 2.3 Memasang di Laptop Windows sebagai Aplikasi Desktop
1. Buka `https://wadira-warung.vercel.app` di **Google Chrome** atau **Microsoft Edge**.
2. Klik ikon **Install App** di ujung kanan bilah alamat browser (ikon layar kecil + panah/tambah), atau tekan tombol **"Pasang Pintasan Aplikasi di Layar HP (PWA)"** di halaman `/login`.
3. Pilih **Install**. Ikon **Wadira** akan muncul di Desktop / Start Menu Windows dan bisa disematkan ke Taskbar.

---

## Bab 3. Cara Masuk (Login) ke Aplikasi

1. Buka aplikasi **Wadira** → otomatis menuju halaman `/login` jika belum masuk.
2. Tekan tombol **"Lanjutkan dengan Google"**.
3. Pilih akun Google yang sesuai:
   - **Untuk Pengelola / Kasir Warung:** Gunakan akun dengan peran `penjual` (seperti `adminwadira12@gmail.com`). Setelah masuk, layar otomatis membuka **Beranda & Arus Kas** (`/dashboard/penjual`).
   - **Untuk Pelanggan / Pembeli:** Gunakan akun Google pelanggan biasa. Sistem otomatis membuka **Etalase Belanja** (`/dashboard/pelanggan`).
4. Setelah login pertama kali lewat APK/PWA, sesi akun tetap tersimpan secara otomatis setiap kali ikon **Wadira** dibuka kembali.

---

## Bab 4. Panduan Penggunaan untuk Penjual / Kasir Warung

Navigasi utama penjual berada di menu samping (atau ikon menu `☰` di pojok kiri atas layar HP):

### 4.1 Beranda & Arus Kas (`/dashboard/penjual`)
- Menampilkan ringkasan **Total Nilai Stok**, **Piutang Aktif**, **Widget Peringatan Stok Menipis**, serta tombol pintasan cepat menuju kasir dan Asisten AI.

### 4.2 Mengelola Stok Barang & Scan Barcode (`/dashboard/penjual/stok`)
1. **Menambah Barang Baru:**
   - Buka menu **Stok & Restock** → tekan tombol **Tambah Barang**.
   - Isi **Nama produk**, pilih **Kategori produk** dan **Satuan barang** (`pcs`, `bungkus`, `renceng`, `sachet`, `botol`, `pouch`, `kg`, `tabung`, `galon`, dll.), isi **Harga modal (Rp)**, **Harga jual (Rp)**, **Stok awal**, dan **Batas minimum**.
   - Tekan simpan untuk memasukkan barang ke etalase dan kasir.
2. **Memindai Barcode Produk:**
   - Tekan tombol **Scan Barcode** → arahkan kamera HP/laptop ke garis barcode pada kemasan (atau ketik kode secara manual). Sistem akan mencocokkan atau menghubungkan kode barcode ke formulir produk.
3. **Membuat Pesanan Kulakan ke Agen via WhatsApp:**
   - Periksa daftar produk berstatus menipis/kritis (perhitungan **Simple Moving Average 3 Periode** & **Rule-Based Alert**), lalu tekan **Buat Pesanan Kulakan ke Agen** → pilih barang & kirim draf pesanan lewat **Kirim Pesanan ke Agen via WA**.

### 4.3 Melayani Pembeli di Kasir POS (`/dashboard/penjual/transaksi`)
1. **Mode Penjualan (`Kasir & penjualan`):**
   - Cari produk di bilah pencarian, pilih dari daftar, tekan **Scan Barcode**, atau gunakan kolom **Parser Teks AI** (ketik kalimat singkat, mis. *"indomie 2, le mineral 1"*) agar barang langsung masuk ke keranjang kasir.
   - Atur jumlah (`+` / `-`).
   - Pilih metode pembayaran:
     - **Tunai (`CASH`)**
     - **`QRIS`**
     - **Kasbon (`CREDIT`)** — isi nama pelanggan dan nomor WhatsApp (mis. `0812xxxxxxxx`).
   - Tekan **Selesaikan & Potong Stok Otomatis** (atau **Selesaikan & potong stok**). Stok langsung berkurang otomatis dan transaksi masuk ke **Buku Besar & Laporan**.
   - Setelah berhasil, tekan **Cetak Struk** untuk mencetak/menyimpan struk termal.
2. **Mode Kulakan (`Kulakan / Tambah stok`):**
   - Pindah ke tab **Kulakan / Tambah stok**, pilih barang & jumlah kulakan baru, lalu tekan **Simpan Kulakan & Tambah Stok** untuk menambah stok sekaligus mencatat pengeluaran kas.
3. **Konfirmasi Pesanan Online Pelanggan:**
   - Pada daftar transaksi berstatus `PENDING` (misalnya pesanan pelanggan dari etalase), klik ikon konfirmasi dan pilih ya pada dialog **"Konfirmasi Pembayaran Lunas?"** ketika pembeli sudah membayar.

### 4.4 Mengelola Buku Piutang & Penagihan WhatsApp (`/dashboard/penjual/piutang`)
1. **Menyetujui / Menolak Pengajuan Kasbon Online:**
   - Cek tab pengajuan kasbon masuk (`PENDING_APPROVAL`) dari pembeli etalase → tekan **Setujui** bila diizinkan (stok baru akan dipotong) atau **Tolak**.
2. **Mengirim Pengingat Tagihan via WhatsApp (`Tagih WA`):**
   - Cari nama pelanggan pada daftar piutang aktif → tekan tombol **Tagih WA**.
   - Di jendela preview, periksa **Nomor WhatsApp Pelanggan** (contoh format: `08123456789`, minimal 10 digit) dan teks pesan pengingat sopan yang sudah disiapkan sistem.
   - Tekan **Buka WhatsApp & Kirim** — aplikasi WhatsApp akan langsung terbuka ke chat pelanggan dengan pesan tagihan siap kirim.
3. **Mencatat Cicilan / Pelunasan:**
   - Klik tombol bayar pada baris kasbon → masukkan nominal yang dibayar dan metode (`CASH` / `QRIS` / `TRANSFER`) → simpan. Sisa utang berkurang otomatis dan masuk ke pemasukan laporan.

### 4.5 Memantau Buku Besar & Laba Bersih (`/dashboard/penjual/laporan`)
- Buka menu **Buku Besar & Laporan** untuk melihat **Omset Penjualan**, **HPP (Modal Barang Terjual)**, **Laba Kotor**, **Pengeluaran Kulakan/Operasional**, **Laba Bersih Riil**, produk terlaris, serta daftar seluruh mutasi transaksi (seluruh catatan pribadi pembeli `SCAN_STRUK_PELANGGAN` sudah disaring agar tidak mencemari pembukuan toko).

### 4.6 Mencatat Cepat via Copilot AI Chat (`/dashboard/penjual/chat`)
1. Buka menu **Copilot AI Chat**.
2. Ketuk kartu cepat **Catat Penjualan Kilat** (`"Laku 2 Indomie Goreng tunai"`), atau ketik pesan bahasa sehari-hari di kolom chat, misalnya:
   - `"Laku 3 Indomie Goreng tunai"` → AI otomatis memotong stok dan mencatat transaksi penjualan.
   - `"Catat kasbon Bu Siti 15000 beli beras"` → AI otomatis mencatat kasbon baru di **Buku Piutang & Kasbon**.
   - `"Apa saja produk yang stoknya menipis?"` → AI merangkum kondisi persediaan terkini.

---

## Bab 5. Panduan Penggunaan untuk Pembeli / Pelanggan

### 5.1 Belanja dari Etalase & Pilih Pengantaran (`/dashboard/pelanggan`)
1. Masuk menggunakan Google (`Lanjutkan dengan Google`), atau jelajahi katalog barang di **Etalase Belanja**.
2. Gunakan kolom pencarian dan filter kategori di samping untuk menemukan barang sembako, minuman, bumbu dapur, hingga layanan PPOB.
3. Klik barang untuk melihat detail varian atau tekan tombol tambah ke keranjang.
4. Buka ikon **Keranjang** di kanan atas:
   - Pilih layanan pengantaran: **Ambil di Warung** atau **Antar ke Rumah**.
   - Lengkapi **Nama**, **Nomor WhatsApp/HP**, dan **Alamat** (wajib jika memilih antar ke rumah).

### 5.2 Memilih Metode Bayar & Kirim Pesanan ke WhatsApp Toko Wadira
1. Pada bagian pembayaran di Keranjang:
   - **Tunai (`CASH`)** (tersedia untuk *Ambil di Warung*): Tekan **"Kirim Pesanan ke WhatsApp Toko Wadira"**. Pesanan tercatat di sistem dan WhatsApp langsung terbuka mengirim detail belanja ke kasir warung.
   - **QRIS / Virtual Account (`BCA`, `BNI`, `BRI`) via Midtrans Sandbox:** Tekan **"Bayar Sekarang via QRIS"** (atau tombol VA sesuai bank pilihan) → ikuti kode QR/nomor VA pada popup pembayaran hingga status terkonfirmasi → klik **"Kirim Pesanan ke WhatsApp Toko Wadira"** untuk memberi tahu kasir.
   - **Kasbon:** Isi nomor WhatsApp yang aktif dan tanggal rencana pelunasan → ajukan pesanan. Pesanan menunggu persetujuan kasir warung.

### 5.3 Melihat Kasbon & Scan Struk Belanja (`/dashboard/pelanggan/kasbon` & `/struk`)
- **Menu Kasbon (`/dashboard/pelanggan/kasbon`):** Pantau daftar tagihan kasbon, status persetujuan (`Menunggu Persetujuan`, `Aktif`, `Cicilan`, `Lunas`), dan riwayat pembayaran Anda.
- **Menu Struk (`/dashboard/pelanggan/struk`):**
  - Tab **Struk Digital:** Lihat nota transaksi belanja di Wadira, cetak, atau bagikan ke WhatsApp.
  - Tab **Scan Foto Struk:** Foto atau unggah gambar struk belanja fisik; AI akan membaca daftar belanja dan nominalnya secara otomatis untuk catatan pribadi Anda.

---

## Bab 6. Tanya Jawab & Penanganan Kendala Ringan

| Kendala yang Terjadi | Solusi Cepat |
|---|---|
| **Tidak bisa menginstal file `wadira-warung.apk` di HP Android** | Masuk ke **Pengaturan HP → Keamanan / Privasi → Instal aplikasi tidak dikenal**, lalu izinkan aplikasi WhatsApp atau File Manager untuk memasang APK. |
| **Kamera Scan Barcode tidak terbuka** | Pastikan izin kamera untuk **Google Chrome / Wadira** berstatus **Izinkan**. Jika kamera perangkat bermasalah, gunakan kolom input kode barcode manual tepat di bawah bingkai kamera. |
| **Muncul peringatan saat klik `Tagih WA`** | Periksa kolom **Nomor WhatsApp Pelanggan** pada modal preview; pastikan minimal berisi 10 digit angka (contoh: `08123456789`). |
| **Halaman tampil `/offline` saat internet warung terputus** | Sambungkan kembali Wi-Fi atau paket data seluler HP, lalu tekan tombol muat ulang pada layar. |
| **Bingung mengetik di Copilot AI Chat** | Ketuk salah satu kartu prompt cepat (**Catat Penjualan Kilat**, **Analisis Produk**, **Template Tagih Kasbon**, **Promo & Diskon**) untuk melihat contoh kalimat yang langsung bekerja. |
