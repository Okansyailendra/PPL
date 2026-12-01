# Lembar Skenario Uji Coba UAT & Laporan Simulasi Lapangan (`TASK-81` & `TASK-119`)

- **Tiket Utama:** `TASK-81` — `[Tia] [DEL-8] Simulasi Lapangan Skenario Transaksi Nyata & Evaluasi Usability`
- **Subtask Skenario UAT:** `TASK-119` — `[Tia] Penyusunan lembar skenario uji coba UAT`
- **Epic / Deliverable:** `TASK-128` (*Deployment, UAT & Penyerahan*) / `DEL-8 UAT Mitra & Pelatihan`
- **Assignee Terdaftar:** Nur Atiya Sukmawati (`24-138` — QA / Tester & Dokumentasi - Branding)
- **Pelaksana Pengganti / Pengambil Alihan Tugas:** Muhammad Zaidan Nabil Rafi (`24-068` — Product Owner & System Analyst) *(mengambil alih penyusunan & penyelesaian laporan karena `24-138` berhalangan hadir)*
- **Reporter Jira:** Okansyailendrawahyudi (`24-179`)
- **Mitra UMKM & Lokasi:** Warung Kelontong Ibu/Tante Helwiyah (`Toko Wadira`)
- **Tanggal Pengujian Lapangan:** 30 November 2026
- **Aplikasi yang Diuji:**
  - Aplikasi Web / PWA Produksi: `https://wadira-warung.vercel.app`
  - Aplikasi Android APK (TWA): `wadira-warung.apk` (Package ID: `app.vercel.wadira_warung.twa`, `minSdkVersion 24`)
- **Buku Panduan Terkait (`TASK-120`):** [`BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`](./BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md)

---

## Bagian 1 — Lembar Skenario Uji Coba Lapangan UAT (`TASK-119`)

Lembar skenario berikut disusun untuk memverifikasi alur end-to-end **Wadira** dalam kondisi operasional nyata warung kelontong: pembeli datang langsung ke warung, pembeli memesan lewat etalase & WhatsApp, pencatatan kasir & stok barang nyata, pengelolaan kasbon, AI Copilot, serta kemudahan pemakaian melalui **APK Android (`wadira-warung.apk`)**.

| Kode | Skenario Uji Lapangan | Aktor | Langkah Pengujian di Aplikasi | Hasil yang Diharapkan | Status Hasil Uji (30 Nov 2026) |
|---|---|---|---|---|---|
| **SKN-01** | **Akses via APK Android & Autentikasi Mitra** | Pemilik Warung (Ibu Helwiyah) | 1. Pasang file `wadira-warung.apk` di HP Android.<br>2. Buka ikon aplikasi **Wadira** dari layar utama.<br>3. Tekan tombol **Lanjutkan dengan Google** dan masuk dengan akun penjual. | Aplikasi terbuka penuh tanpa bilah alamat browser (*fullscreen TWA* terverifikasi `assetlinks.json`), sesi login tersimpan, dan langsung masuk ke halaman **Beranda & Arus Kas** (`/dashboard/penjual`). | **Lulus — Berfungsi & lebih praktis dipakai mitra via APK** |
| **SKN-02** | **Simulasi Pembeli Nyata Datang Langsung ke Warung (Tunai & QRIS)** | Pembeli Lokal & Kasir Warung | 1. Pembeli mengambil beberapa barang belanjaan di warung.<br>2. Kasir membuka **Kasir & Transaksi** (`/dashboard/penjual/transaksi`), memilih atau memindai barcode barang.<br>3. Pilih pembayaran **Tunai** atau **QRIS**, lalu klik **Selesaikan & potong stok**.<br>4. Klik **Cetak Struk** atau kirim struk. | Total belanja terhitung otomatis, transaksi tersimpan di Buku Besar, stok barang langsung berkurang, dan preview struk dapat ditampilkan/dicetak. | **Lulus — Berfungsi** |
| **SKN-03** | **Simulasi Pembeli Pesan dari Rumah via Etalase & WhatsApp (`DEL-8`)** | Pembeli & Kasir Warung | 1. Pembeli membuka etalase (`/dashboard/pelanggan`), menambahkan barang ke keranjang.<br>2. Pilih pengantaran **Ambil di Warung** atau **Antar ke Rumah**, isi nama, nomor HP, dan alamat.<br>3. Pilih metode bayar (**Tunai** / **QRIS / VA Midtrans**).<br>4. Tekan tombol **Kirim Pesanan ke WhatsApp Toko Wadira** (pada bayar non-tunai tombol muncul setelah transaksi dikonfirmasi).<br>5. Kasir membuka WhatsApp warung dan menu **Kasir & Transaksi** untuk konfirmasi pesanan. | Pesanan tercatat ke database, WhatsApp langsung terbuka mengarah ke nomor warung (`6289516201846`) dengan daftar pesanan lengkap beserta ID order, dan penjual dapat mengonfirmasi status pembayaran pesanan online menjadi lunas. | **Lulus — Pemesanan & pesan WA berjalan lancar** |
| **SKN-04** | **Simulasi Kasbon Pembeli, Persetujuan Kasir, & Penagihan via WA** | Pembeli Tetap & Kasir Warung | 1. Pembeli mengajukan pesanan dengan metode **Kasbon** (atau kasir memilih `CREDIT` di Kasir POS).<br>2. Kasir membuka **Buku Piutang & Kasbon** (`/dashboard/penjual/piutang`), menyetujui pengajuan kasbon.<br>3. Kasir menguji tombol **Tagih WA**, meninjau pesan sopan di modal, dan menekan **Buka WhatsApp & Kirim**.<br>4. Uji catat cicilan/pelunasan. | Kasbon tercatat dengan sisa tagihan penuh, modal preview memvalidasi nomor HP pelanggan (menampilkan peringatan jika kosong/tidak valid), WhatsApp terbuka dengan pesan tagihan sopan siap kirim, dan cicilan langsung memperbarui sisa tagihan serta arus kas. | **Lulus — Berfungsi** |
| **SKN-05** | **Pengelolaan Stok Nyata 20+ Barang & Pemindai Barcode** | Pemilik Warung (Ibu Helwiyah) | 1. Buka menu **Stok & Restock** (`/dashboard/penjual/stok`).<br>2. Uji fitur **Scan Barcode** lewat kamera HP maupun input manual.<br>3. Gunakan tombol **Tambah Barang** untuk menginput & memverifikasi 20+ barang dagangan nyata (harga modal, harga jual, stok, batas minimum, satuan).<br>4. Cek widget peringatan stok & **Buat Pesanan Kulakan ke Agen** via WA. | Kamera pemindai barcode aktif dengan fallback kompatibilitas perangkat, 20+ barang nyata warung tersimpan di inventaris, pencarian/ubah stok lancar, dan draf pesan kulakan WA ke agen terbentuk. | **Lulus — Berfungsi** |
| **SKN-06** | **Input Penjualan & Kasbon Cepat via Copilot AI Chat** | Pemilik Warung (Ibu Helwiyah) | 1. Buka menu **Copilot AI Chat** (`/dashboard/penjual/chat`).<br>2. Tekan kartu cepat **Catat Penjualan Kilat** (`"Laku 2 Indomie Goreng tunai"`) atau ketik ucapan bebas bahasa sehari-hari (mis. `"Laku 2 indomie tunai"` / `"Catat kasbon Bu Ani 15000 beli beras"`). | AI mengenali produk meski disebut secara parsial, mengurangi stok produk di database, mencatat transaksi/kasbon secara akurat (dengan `remaining_amount` penuh), dan mengonfirmasi di balasan chat. | **Lulus — Berfungsi** |
| **SKN-07** | **Monitoring Arus Kas, HPP, & Laba Bersih Warung** | Pemilik Warung (Ibu Helwiyah) | 1. Buka menu **Buku Besar & Laporan** (`/dashboard/penjual/laporan`) setelah beberapa transaksi masuk & kulakan.<br>2. Amati metrik omset kotor, HPP/COGS, laba kotor, beban pengeluaran, laba bersih, dan piutang. | Seluruh transaksi tunai, QRIS, kasbon, dan kulakan tersinkronisasi otomatis dalam laporan laba rugi bersih tanpa mencampur catatan pribadi pembeli (`SCAN_STRUK_PELANGGAN`). | **Lulus — Berfungsi** |
| **SKN-08** | **Riwayat Struk & AI Scan Struk Pelanggan** | Pembeli | 1. Pembeli membuka menu **Kasbon** (`/dashboard/pelanggan/kasbon`) dan **Struk** (`/dashboard/pelanggan/struk`).<br>2. Menguji tampilan struk digital serta fitur unggah/foto struk fisik pada tab scan AI OCR. | Pembeli dapat melihat status kasbon & cicilan pribadi, melihat struk digital pesanan, dan mengekstrak foto struk belanja ke dalam catatan pribadi. | **Lulus — Berfungsi** |

---

## Bagian 2 — Laporan Hasil Kunjungan Lapangan & Evaluasi Usability (`TASK-81`)

### 2.1 Ringkasan Pelaksanaan Lapangan
Berdasarkan hasil kunjungan langsung dan pendampingan operasional ke warung kelontong **Ibu/Tante Helwiyah** pada **30 November 2026**:
1. **Kelancaran Seluruh Fitur Sistem:** Seluruh alur skenario inti (`SKN-01` s.d. `SKN-08`) yang diujikan bersama Ibu Helwiyah berjalan normal dan berfungsi sesuai harapan.
2. **Dampak Penggunaan APK Android (`wadira-warung.apk`):** Setelah sebelumnya mengandalkan akses browser web, penggunaan file APK TWA **Wadira** secara signifikan mempermudah pengoperasian di ponsel mitra karena mitra cukup membuka ikon **Wadira** langsung dari layar utama HP dalam tampilan layar penuh (*fullscreen*).
3. **Berfungsinya Alur Pembeli Datang & Pemesanan WhatsApp:** Simulasi pembeli datang langsung (dilayani lewat Kasir POS) maupun pembeli yang memesan melalui etalase dan mengirim detail pesanan ke WhatsApp toko (`Kirim Pesanan ke WhatsApp Toko Wadira`) berjalan mulus dan langsung diterima pada WhatsApp warung.

### 2.2 Evaluasi Aspek Usability (Ketergunaan Aplikasi)

Evaluasi ketergunaan merujuk pada 5 dimensi usability Nielsen berdasarkan hasil pengamatan dan tanggapan mitra selama simulasi lapangan:

| Aspek Usability | Indikator yang Diamati di Lapangan | Hasil Evaluasi Lapangan |
|---|---|---|
| **1. Learnability (Kemudahan Dipelajari)** | Kecepatan mitra memahami menu utama (*Beranda*, *Kasir & Transaksi*, *Stok & Restock*, *Buku Piutang & Kasbon*, *Copilot AI Chat*) serta alur pasang & buka APK. | **Baik / Tercapai.** Label berbahasa Indonesia sehari-hari tanpa istilah akuntansi rumit serta pintasan APK langsung di layar HP membuat mitra cepat paham tanpa perlu pelatihan teknis panjang. |
| **2. Efficiency (Kecepatan Menyelesaikan Tugas)** | Kecepatan melayani pembeli di kasir, scan barcode / input barang, pengiriman pesanan via WA, serta pencatatan penjualan kilat lewat Chat AI. | **Baik / Tercapai.** Pembukaan lewat APK menghilangkan langkah mengetik URL browser, dan tombol pesan WA otomatis menyusun rincian barang sehingga menghemat waktu kasir maupun pembeli. |
| **3. Memorability (Kemudahan Diingat Kembali)** | Kemampuan mitra mengingat kembali urutan langkah catat kasbon, **Tagih WA**, serta cek stok menipis. | **Baik / Tercapai.** Pengelompokan ikon navigasi dan kartu prompt cepat (**Catat Penjualan Kilat**) membantu mitra langsung mengingat alur ketika kembali membuka aplikasi, didukung [`BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`](./BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md). |
| **4. Errors (Pencegahan & Toleransi Kesalahan)** | Respons sistem ketika stok kosong, input nomor WA kasbon tidak valid, atau penyebutan nama barang singkat pada Chat AI. | **Baik / Terkendali.** Perbaikan pra-UAT memastikan validasi stok mencukupi, peringatan nomor WA invalid pada modal **Tagih WA**, fallback kamera barcode scanner, dan toleransi nama barang parsial di Chat AI berjalan aman tanpa crash. |
| **5. Satisfaction (Kepuasan Mitra UMKM)** | Penerimaan keseluruhan Ibu Helwiyah terhadap kemudahan APK dan kesesuaian fitur dengan kebutuhan nyata warung kelontong. | **Memuaskan / Diterima.** Mitra merasakan manfaat langsung dari pencatatan stok, kasbon WA yang sopan, pemesanan via WhatsApp, serta kemudahan akses APK Android. |

### 2.3 Catatan Pengujian Kebutuhan Data Bersih & Penutupan Tugas
- Fitur pemesanan WhatsApp, pembayaran sandbox, kasir POS, stok/barcode, piutang/WA, laporan keuangan, dan Chat AI dinyatakan **terpenuhi seluruhnya** berdasarkan laporan pengujian tim bersama Ibu Helwiyah (`30 November 2026`).
- Pastikan seluruh data transaksi simulasi/uji coba (jika ada) dirapikan kembali agar saldo laporan warung tetap mencerminkan pembukuan riil milik Ibu Helwiyah.

---

## Bagian 3 — Pengujian Beban, Ketahanan, & Keamanan API via Apache JMeter (`1.000` Sampel)

Selain uji lapangan langsung bersama mitra, dilakukan pengujian teknis otomatis skala **1.000 sampel HTTP** menggunakan **Apache JMeter `5.6.3`** (`Wadira_Sprint4_Full_TestPlan.jmx`) terhadap deployment produksi `https://wadira-warung.vercel.app` pada **1 Desember 2026** (`13:34:45 – 13:35:54` WIB, durasi `69` detik, komposisi: `TG-01` `160` + `TG-02` `80` + `TG-03` `40` + `TG-05` `720` pada beban puncak `40` *concurrent virtual users*; sementara `TG-04` ber-auth dilewati demi keamanan kredensial).

### 3.1 Ringkasan Hasil Uji Beban & Reliabilitas Global

| Metrik Pengujian | Hasil Aktual (`1.000` Sampel) | Status & Interpretasi |
|---|---|---|
| **Total Sampel & Error Rate** | `1.000` permintaan (`1.000` lulus, **`0` gagal / `0,00%` error**) | **Lulus Penuh** (tanpa HTTP 5xx, timeout, maupun kegagalan asersi) |
| **Throughput** | Rata-rata **`14,46 req/detik`** (puncak **`28,2 req/detik`** di `TG-05`) | Stabil pada serverless Vercel + Supabase |
| **Waktu Respon (*Mean / Median*)** | Rata-rata **`670,6 ms`** \| Median (`P50`) **`555,5 ms`** | Baik (dipengaruhi latensi kueri DB cloud) |
| **Persentil (`P90 / P95 / P99`) & Rentang** | `P90`: **`1.327,9 ms`** \| `P95`: **`1.445,9 ms`** \| `P99`: **`1.946,7 ms`** (`36 – 2.363 ms`) | `95,7%` sampel selesai `<= 1.500 ms` |
| **Distribusi Kecepatan & Jaringan** | `<= 500 ms`: `39,4%` (`394`), `501–1.500 ms`: `56,3%` (`563`), `> 1.500 ms`: `4,3%` (`43`) \| TCP/TLS avg `11,4 ms` \| Total data `18,01 MB` | Koneksi edge sangat cepat & efisien |

### 3.2 Rekap Performa per Thread Group (`APDEX T = 500 ms`, `T_tol = 1.500 ms`)

| Kelompok Uji (Thread Group) | Sampel | Error | Mean | `P50` | `P90` | `P95` | Max | APDEX |
|---|---|---|---|---|---|---|---|---|
| **`TG-01` Publik UI, Login, PWA & APK TWA** | `160` | `0%` | `269,8 ms` | `88 ms` | `821 ms` | `1.061 ms` | `1.871 ms` | **`0,912`** *(Excellent)* |
| **`TG-02` Katalog Dinamis, CSV Search, & Anti-Leak** | `80` | `0%` | `1.073,4 ms` | `1.052 ms` | `1.859 ms` | `1.990 ms` | `2.363 ms` | **`0,500`** *(Bottleneck DB)* |
| **`TG-03` Keamanan RBAC, Redirect, & Webhook** | `40` | `0%` | `331,8 ms` | `306 ms` | `448 ms` | `594 ms` | `729 ms` | **`0,950`** *(Excellent)* |
| **`TG-05` Load Concurrency 40 Users (6 Loops)** | `720` | `0%` | `733,7 ms` | `602 ms` | `1.326 ms` | `1.387 ms` | `2.018 ms` | **`0,627`** *(Stabil 0% Error)* |

### 3.3 Temuan Teknis, Akar Masalah Latensi, & Rekomendasi
1. **Aset PWA, APK TWA, & Etalase SSR Sangat Cepat:** Endpoint edge/statis merespon sangat responsif (`/.well-known/assetlinks.json` rata-rata `73,9 ms`, `/offline` `87,1 ms`, `/sw.js` `92,5 ms`, `/manifest.webmanifest` `102,2 ms`, `/login` `135,4 ms`), dan halaman etalase `/dashboard/pelanggan` mampu melayani `240` permintaan paralel 40 user dengan rata-rata **`386,8 ms`** (`P95 653,9 ms`, max `1.091 ms`).
2. **Keamanan RBAC & Anti-Tampering Terbukti Solid (`40/40`):** Rute `/register` dan `/dashboard/penjual` mengembalikan `HTTP 307` redirect ke `/login`, seluruh 15 endpoint sensitif tanpa sesi + simulasi signature Midtrans palsu (`POST /api/payment/notification`) menolak konsisten dengan `HTTP 401`, serta `60` sampel pengecekan katalog tervalidasi **tidak pernah membocorkan kolom `cost_price`**.
3. **Akar Masalah Latensi DB & Rekomendasi Optimasi:** Sepuluh sampel terlambat (`1.947 – 2.363 ms`) berada pada `GET /api/catalog`, sedangkan `GET /api/health` yang hanya menarik 1 baris `select('id').limit(1)` berlatensi min `507 ms` (rata-rata `721,5 ms`). Ini menunjukkan biaya *round-trip* Serverless Vercel ↔ Supabase Cloud berkisar ~`300–550 ms` per kueri, dan `src/app/api/catalog/route.ts` menjalankan 2 kueri (`products` & `categories`) secara berurutan memakai `select('*')`. Untuk skala warung kelontong saat ini kapasitas sudah teruji stabil (`0%` error), namun bila trafik tumbuh disarankan: (a) memparalelkan kueri via `Promise.all` dengan kolom publik spesifik, dan (b) menambahkan caching HTTP pendek (`s-maxage=15`) serta filter di tingkat SQL.
4. **Berkas Detail & Dashboard Interaktif:** Seluruh laporan review dan hasil JMeter tersimpan pada `jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md` dan `jmeter/hasil-1000/html-report/index.html`.

---

## Bagian 4 — Lembar Pengesahan Pelaporan (`TASK-81` / `DEL-8`)

| Peran | Nama | NIM / Identitas | Keterangan | Tanda Tangan |
|---|---|---|---|---|
| **Mitra UMKM** | Ibu / Tante Helwiyah | Pemilik Warung Kelontong Wadira | Telah melaksanakan uji coba lapangan & verifikasi fitur | `______________________` |
| **Pengambil Alih / Product Owner** | Muhammad Zaidan Nabil Rafi | `24-068` | Melaksanakan pelaporan & dokumentasi menggantikan `24-138` | `______________________` |
| **Assignee Terdaftar (QA & Dokumentasi)** | Nur Atiya Sukmawati (Tia) | `24-138` | Berhalangan hadir (*di-handle* oleh `24-068`) | *(Berhalangan)* |
