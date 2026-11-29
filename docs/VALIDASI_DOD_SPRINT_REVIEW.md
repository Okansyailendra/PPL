# Validasi Final Definition of Done (DoD) & Panduan Sprint Review (`TASK-95`)

- **Kode Tugas Jira:** `TASK-95` (`[Zaidan] [PO-1] Finalisasi Laporan Requirement Standar IEEE (Bab 1–6) & Validasi Final DoD`)
- **Epic:** `TASK-128` (*Deployment, UAT & Penyerahan*)
- **Penanggung Jawab (PIC):** Muhammad Zaidan Nabil Rafi (`24-068` — Product Owner & System Analyst)
- **Aplikasi Produksi:** `https://wadira-warung.vercel.app`
- **Referensi SRS:** [`SRS_IEEE_830_WADIRA.md`](./SRS_IEEE_830_WADIRA.md)

---

## Bagian 1 — Verifikasi Kepatuhan Standar Definition of Done (DoD) Teknis

| No | Kriteria DoD Sistem | Mekanisme & Bukti Verifikasi Nyata di Kodebase | Status |
|---|---|---|---|
| **DoD-1** | **Kompilasi TypeScript Bebas Error** | `npx tsc --noEmit` berjalan pada seluruh proyek Next.js/TypeScript dengan `exit code 0`. | `TERPENUHI` |
| **DoD-2** | **Build Produksi & Routing Berhasil** | `npx next build --webpack` sukses mengompilasi 29 halaman statis & rute dinamis API/App Router (`exit code 0`), serta deployment Vercel `READY` di `https://wadira-warung.vercel.app`. | `TERPENUHI` |
| **DoD-3** | **Keamanan Kredensial & Basis Data (RLS)** | `.env`, `.env.local`, dan kunci rahasia diabaikan `.gitignore`. `database/secure_rls_policies.sql` mengaktifkan RLS dan mencabut akses `anon` pada `users`, `debts`, `payment_logs`, `transactions`, `view_piutang_jatuh_tempo`, & `view_ringkasan_umkm`. | `TERPENUHI` |
| **DoD-4** | **Proteksi Autentikasi, Otorisasi, & Anti-Tampering** | Cookie `userSession` ditandatangani HMAC-SHA256 (`src/lib/auth.ts`), seluruh rute penjual dijaga `src/proxy.ts` + `requireSellerApi`, API sensitif memakai `applyRateLimit`, harga checkout diverifikasi via `resolveOfficialOrderPrice`, dan webhook Midtrans memvalidasi hash `SHA-512`. | `TERPENUHI` |
| **DoD-5** | **Ketertelusuran Git & Kolaborasi** | Branch `main` pada `Okansyailendra/PPL` memuat 46+ commit terstruktur dari kontributor tim tanpa kredensial bocor dan tersinkron ke deployment produksi Vercel. | `TERPENUHI` |
| **DoD-6** | **Kesiapan Uji Operasional Lapangan & Artefak UAS** | Panduan UAT ([`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md)) dan panduan PWA ([`DEPLOYMENT_PWA_GUIDE.md`](../DEPLOYMENT_PWA_GUIDE.md)) tersedia di repositori. Eksekusi langsung bersama Tante Helwiyah & tautan eksternal UAS (Jira/Discord/YouTube) menunggu penyelesaian agenda lapangan. | `SIAP EKSEKUSI` |

---

## Bagian 2 — Matriks Validasi Acceptance Criteria & DoD Seluruh User Story

Berikut pemetaan validasi dari Product Backlog awal (`PPL-01` s.d. `PPL-16`) beserta tiket akhir Sprint 4 (`TASK-82`, `TASK-80`, `TASK-95`) terhadap sistem **Wadira** versi produksi saat ini:

| ID Tiket | Judul User Story / Tugas | Ringkasan Acceptance Criteria & Bukti Implementasi Kode | Status Validasi PO |
|---|---|---|---|
| **PPL-01** | Manajemen Produk oleh Admin Toko (CRUD) | Form tambah/edit/hapus produk & kategori tersedia pada `src/app/dashboard/penjual/stok/StokClient.tsx` + `src/app/actions/stok.ts`. Penyesuaian v2.0: atribut foto produk dihapus (`3942155`) dan atribut barcode/harga modal ditambahkan sesuai kebutuhan warung kelontong. | **DITERIMA** *(dengan penyesuaian ruang lingkup v2.0)* |
| **PPL-02** | Tampilan Katalog & Detail Produk Publik | Etalase pelanggan responsif (`/dashboard/pelanggan`, `/katalog`) dengan filter kategori, pencarian, indikator stok (`Tersedia`, `Stok Menipis`, `Habis`), serta halaman detail varian (`/dashboard/pelanggan/produk/[id]`). | **DITERIMA** |
| **PPL-03** | Keranjang Belanja Interaktif | `CartContext` & `CartDrawer` mendukung tambah/kurang kuantitas dengan batas stok aktual, kalkulasi subtotal reaktif, serta profil pemesan lokal. | **DITERIMA** |
| **PPL-04** | Setup Webhook & 3 Integrasi Wajib (I-1, I-2, I-3) | Repositori `Okansyailendra/PPL` & board Jira `KELOMPOK_IDAN` terstruktur dengan prefix tugas `[TASK-xx]`. Bukti tangkapan layar `#github-notif`, `#board-notif`, & tautan board perlu dilampirkan pada Appendix E saat presentasi. | **TERVERIFIKASI DI GIT** *(lampiran tautan board/Discord dilengkapi tim)* |
| **PPL-05** | Formulir Data Pengiriman / Pemenuhan Checkout | `CartDrawer.tsx` memvalidasi nama, nomor HP/WA (wajib untuk kasbon), serta alamat bila memilih opsi **Antar ke Rumah (`delivery`)** atau **Ambil di Warung (`pickup`)**. | **DITERIMA** |
| **PPL-06** | Perhitungan Pengiriman (Evolusi Ruang Lingkup Lokal) | **Catatan Evolusi PO:** Pada draf Pekan 9 direncanakan API RajaOngkir. Setelah analisis proses bisnis warung kelontong bersama mitra, pengiriman digantikan layanan antar lokal/ambil di warung (`shipping_cost = 0` di `/api/orders` & `/api/payment/checkout`) sehingga biaya pengiriman antar kota tidak relevan dan tidak membebani pembeli warung. | **DISESUAIKAN (Pivot Valid Mitra)** |
| **PPL-07** | Kalkulasi Grand Total Checkout & Anti Price Tampering | Server (`/api/orders` & `/api/payment/checkout`) menghitung ulang subtotal & grand total berdasarkan harga resmi di database (`resolveOfficialOrderPrice`) sebelum membuat tagihan. | **DITERIMA** |
| **PPL-08** | Integrasi Payment Gateway (Midtrans Core API Sandbox) | `src/lib/midtrans.ts`, `/api/payment/checkout`, dan `MidtransPaymentModal.tsx` menghasilkan QRIS & Virtual Account (`BCA`, `BNI`, `BRI`) sandbox secara aktif dengan `MIDTRANS_IS_PRODUCTION=false`. | **DITERIMA** |
| **PPL-09** | Webhook Notifikasi Pembayaran & Pemotongan Stok | `POST /api/payment/notification` memverifikasi signature SHA-512 Midtrans & nominal `gross_amount`, lalu `syncMidtransTransactionStatus` memperbarui `payment_status` menjadi `SETTLEMENT` dan memotong stok secara idempoten. | **DITERIMA** |
| **PPL-10** | Riwayat Pesanan, Struk Digital, & Kasbon Pembeli | Pelanggan dapat memantau transaksi & struk cetak (`/dashboard/pelanggan/struk`), memindai foto struk fisik dengan AI OCR (`/api/customer/receipts/scan`), dan memantau status kasbon (`/dashboard/pelanggan/kasbon`). | **DITERIMA** |
| **PPL-11** | Manajemen Pesanan & Kasir POS oleh Penjual | `TransaksiClient.tsx`, `/dashboard/penjual/piutang/PiutangClient.tsx`, dan `src/app/actions/transaksi.ts` menyediakan konfirmasi pembayaran pesanan online pending, kasir POS, serta persetujuan kasbon (`PENDING_APPROVAL` → `UNPAID` / `REJECTED`). | **DITERIMA** |
| **PPL-12** | Komponen Komputasional (SMA 3 Periode & Rule-Based Alert) | `src/lib/stock-algorithm.ts` + `/api/inventory/forecast` + `WidgetStokMenipis` menghitung `SMA 3 Periode` (3x7 hari = 21 hari), estimasi `runoutDays`, saran kulakan, serta alert `CRITICAL` / `LOW` / `OVERSTOCKED` / `SAFE`. Dilengkapi `generateFinancialSummary` untuk HPP & laba bersih. | **DITERIMA** |
| **PPL-13** | Pengujian Akhir Komprehensif & Audit Keamanan | Validasi build Next.js, TypeScript check, audit RLS & auth, perbaikan bug pra-UAT (Chat AI matcher, kasbon remaining_amount, validasi nomor WA, fallback kamera scanner), serta live probe `/api/health`. Uji lapangan final bersama mitra terjadwal via `TASK-80`. | **TERPENUHI SECARA TEKNIS** *(menunggu eksekusi lapangan UAT)* |
| **PPL-14** | Laporan Requirement Standar IEEE (Bab 1–6 & Lampiran) | Tersusun lengkap & dimutakhirkan sesuai implementasi aktual dalam dokumen [`SRS_IEEE_830_WADIRA.md`](./SRS_IEEE_830_WADIRA.md). | **SELESAI** *(tautan eksternal Appendix E diisi final sebelum kumpul)* |
| **PPL-15** | Produksi Video Iklan & Branding Aplikasi (16:9) | Dikerjakan oleh PIC Dokumentasi/Branding (**Tia**). Pastikan fitur yang direkam sesuai aplikasi versi terbaru **Wadira** (`https://wadira-warung.vercel.app`) dan tautannya dimasukkan ke Appendix E SRS. | **MENUNGGU OUTPUT PIC BRANDING** |
| **PPL-16** | Simulasi & Demonstrasi Siklus Integrasi UAS | Gladi bersih demo 3 jendela (Jira Board ↔ GitHub `Okansyailendra/PPL` ↔ Discord/Slack) + live aplikasi web dijadwalkan bersama Scrum Master (**Okan**). | **SIAP DIJADWALKAN** |
| **TASK-82** | Deployment Cloud Hosting (Vercel) & PWA | `manifest.ts`, `public/sw.js`, `InstallPwaButton.tsx`, `/offline`, `/api/health`, `vercel.json`, dan domain produksi `https://wadira-warung.vercel.app` aktif (`HTTP 200`). *(Catatan: pastikan Redirect URI OAuth produksi sudah didaftarkan di Google Cloud Console).* | **SELESAI (DEPLOYED)** |
| **TASK-80** | UAT & Pendampingan Operasional Mitra UMKM | Perbaikan teknis pra-UAT selesai & dokumen panduan + Berita Acara UAT siap pakai di [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md). Menunggu pelaksanaan langsung di warung Tante Helwiyah. | **SIAP EKSEKUSI LAPANGAN** |
| **TASK-95** | Finalisasi Laporan IEEE (Bab 1–6), Validasi DoD, & Sprint Review | Dokumen IEEE SRS final ([`SRS_IEEE_830_WADIRA.md`](./SRS_IEEE_830_WADIRA.md)), Matriks DoD, dan Panduan Sprint Review selesai disusun. Sesi Demo/Sprint Review dipimpin oleh Zaidan bersama tim & Tante Helwiyah. | **DOKUMEN SELESAI / SIAP DEMO** |

---

## Bagian 3 — Panduan Memimpin Sesi Sprint Review & Demo Penyerahan (Mitra UMKM Tante Helwiyah)

Sebagai **Product Owner (PIC: Zaidan)**, sesi **Sprint Review & Demo Penyerahan Aplikasi** bertujuan memvalidasi bahwa sistem **Wadira** telah memenuhi kebutuhan operasional harian warung Tante Helwiyah serta menutup Sprint 4 dengan serah terima yang rapi.

### 3.1 Persiapan Sebelum Memulai Sesi
1. **Pastikan Akses Login Siap:**
   - Siapkan akun penjual **`adminwadira12@gmail.com`** di HP Tante Helwiyah / laptop demo.
   - Verifikasi sebelum berangkat bahwa `https://wadira-warung.vercel.app/api/auth/callback/google` sudah terdaftar di Google Cloud Console; jika belum, siapkan server lokal `http://localhost:3000` di laptop sebagai cadangan jaringan hotspot lokal.
2. **Siapkan Akun & Perangkat Demo:**
   - **Perangkat 1 (HP Mitra — Tante Helwiyah):** Untuk demo PWA, Kasir POS, Scan Barcode, Chat AI, dan kirim **Tagih WA** langsung ke WhatsApp.
   - **Perangkat 2 (Laptop/HP Pelanggan):** Login akun `pelanggan` (mis. `zaidannabil2212@gmail.com`) untuk mendemokan pesanan etalase & pembayaran Midtrans Sandbox.
3. **Siapkan Berkas Pendukung:**
   - Cetak atau buka file [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md) untuk pengisian skor uji 20+ barang nyata, transaksi kasir, AI chat, dan tanda tangan Berita Acara.

---

### 3.2 Susunan Acara & Skrip Pemanduan Demo (Durasi ± 25–30 Menit)

| Tahap | Durasi | Pemandu & Skenario yang Dipraktikkan | Tujuan Validasi |
|---|---|---|---|
| **1. Pembukaan & Kilas Balik Masalah** | 3 menit | **Zaidan (PO)** membuka sesi dengan merangkum masalah awal warung (*ilusi laba*, kasbon sulit ditagih, dan rekap stok manual) serta menjelaskan cakupan **Wadira** yang sudah dihosting di cloud. | Menyamakan ekspektasi Tante Helwiyah dan tim. |
| **2. Pemasangan PWA di HP Mitra** | 3 menit | Buka `https://wadira-warung.vercel.app/login` di Chrome HP Tante Helwiyah → ketuk **Pasang Pintasan Aplikasi di Layar HP (PWA)** → buka ikon **Wadira** dari layar utama HP. | Membuktikan aplikasi langsung bisa diakses seperti aplikasi Android biasa. |
| **3. Demo Stok, 20+ Barang Nyata, & Barcode** | 7 menit | Ajak Tante Helwiyah membuka **Stok & Restock**, mencoba scan barcode kemasan (atau input manual), dan menginput/memverifikasi daftar barang dagangan nyata warung beserta harga jual & modal. | Validasi kemudahan input inventaris (`Kriteria 1 UAT`). |
| **4. Demo Kasir POS, Pembukuan Laba, & Kasbon + WA** | 8 menit | 1) Tante Helwiyah mencoba mencatat transaksi **Tunai** & **QRIS** di **Kasir POS** dan melihat struk.<br>2) Simulasi pembeli memesan via etalase (`QRIS Midtrans` / `Kasbon`).<br>3) Penjual membuka **Buku Piutang & Kasbon**, menyetujui kasbon, mengetuk **Tagih WA**, dan melihat pratinjau pesan sopan siap kirim ke WhatsApp.<br>4) Tunjukkan perubahan langsung pada **Buku Besar & Laporan** (Omset, HPP, Laba Bersih) serta widget **Stok Menipis**. | Validasi alur kasir, anti-ilusi laba, dan kenyamanan penagihan WA (`Kriteria 2 UAT`). |
| **5. Demo Asisten Copilot AI** | 4 menit | Buka **Copilot AI Chat**, ketuk kartu cepat **Catat Penjualan Kilat** (`"Laku 2 Indomie Goreng tunai"`) atau ketik ucapan bebas seperti `"Laku 2 indomie tunai"` / `"Catat kasbon Bu Ani 15000 beli beras"`, lalu cek pengurangan stok. | Validasi kemudahan pembukuan bahasa sehari-hari (`Kriteria 3 UAT`). |
| **6. Evaluasi Mitra & Penandatanganan** | 5 menit | Catat masukan/revisi minor mitra (jika ada), lakukan pembersihan data uji coba palsu agar data warung bersih, lalu tandatangani **Berita Acara UAT** (`TASK-80`) dan **Persetujuan Penyerahan Sprint Review** di bawah. | Penutupan resmi Sprint 4 & bukti dokumentasi UAS. |

---

### 3.3 Pertanyaan Evaluasi untuk Validasi Kebermanfaatan (Tanya Jawab Mitra)
Ajukan pertanyaan berikut kepada Tante Helwiyah di akhir demo:
1. *"Apakah tampilan tombol kasir, stok, dan piutang sudah cukup besar dan mudah dibaca di HP saat melayani pembeli?"*
2. *"Apakah kata-kata pada tombol **Tagih WA** sudah terasa sopan dan enak dikirim ke pelanggan tetap warung?"*
3. *"Dari fitur **Kasir POS**, **Stok/Barcode**, **Kasbon WA**, dan **Chat AI**, bagian mana yang paling membantu atau masih membingungkan untuk dipakai tiap hari?"*
4. *"Apakah ada jenis barang atau satuan dagangan khas warung Tante Helwiyah yang belum sesuai di aplikasi?"*

---

### 3.4 Berita Acara Singkat Sprint Review & Penyerahan Aplikasi

- **Tanggal Pelaksanaan:** `____ / ____ / 2026`
- **Lokasi:** Warung Kelontong Tante Helwiyah
- **Pemimpin Sesi (Product Owner):** Muhammad Zaidan Nabil Rafi
- **Hadirin Tim Pengembang:** Okan / Zaki / Izzul / Alin / Tia *(coret yang tidak hadir)*
- **Ringkasan Keputusan Mitra UMKM:**
  - `[ ]` Aplikasi **Wadira** disetujui untuk diserahkan dan digunakan pada operasional harian warung.
  - `[ ]` Terdapat catatan penyempurnaan minor yang dicatat pada `TASK-80` untuk dituntaskan sebelum evaluasi akhir UAS.

**Catatan Umpan Balik Mitra:**
> ____________________________________________________________________________________  
> ____________________________________________________________________________________

Disahkan bersama pada akhir sesi Sprint Review:

| Pihak | Nama | Tanda Tangan |
|---|---|---|
| **Mitra UMKM** | Tante Helwiyah | `__________________________` |
| **Product Owner (PIC)** | Muhammad Zaidan Nabil Rafi | `__________________________` |
| **Scrum Master** | Okan Wahyudi | `__________________________` |
