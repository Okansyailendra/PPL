# Software Requirements Specification (SRS) — Standar IEEE 830
## Sistem Informasi Manajemen Operasional, Kasir POS, E-Commerce, & AI Copilot UMKM "Wadira — Warung Digital Madura"

- **Kode Tugas Jira:** `TASK-95` — `[Zaidan] [PO-1] Finalisasi Laporan Requirement Standar IEEE (Bab 1–6) & Validasi Final DoD`
- **Epic Induk:** `TASK-128` (*Deployment, UAT & Penyerahan*)
- **Mata Kuliah:** Proyek Perangkat Lunak (PPL) — Semester Ganjil 2026/2027
- **Dosen Pengampu:** Dra. Fifin Ayu Mufarroha, S.Kom., M.Kom.
- **Mitra UMKM:** Warung Kelontong Ibu/Tante Helwiyah (`Toko Wadira`)
- **Repositori GitHub:** `https://github.com/Okansyailendra/PPL`
- **URL Aplikasi Web / PWA Produksi:** `https://wadira-warung.vercel.app`
- **Paket Aplikasi Android TWA:** `wadira-warung.apk` (`Package ID: app.vercel.wadira_warung.twa`, `minSdkVersion 24`, `targetSdkVersion 36`)

---

### Identitas Tim Pengembang (Kelompok `KELOMPOK_IDAN`)

| No | Anggota Tim | NIM / Referensi | Peran Utama | Peran Sekunder | Kontribusi Terverifikasi |
|---|---|---|---|---|---|
| 1 | **Muhammad Zaidan Nabil Rafi** | `24-068` (`zaidan`) | **Product Owner (PO)** | **System Analyst** | `7+` commit Git (`PWA`, `Vercel`, `Google Auth`, `Asset Links APK`, perbaikan pra-UAT `TASK-80`, IEEE SRS `TASK-95`, DoD, & penyelesaian `TASK-81/119/120/97` menggantikan `24-138`) |
| 2 | **Okan Wahyudi** | `24-179` (`Okansyailendra`) | **Scrum Master (SM)** | **DevOps & Integrator** | `32` commit Git (Jira setup/reporter, integrasi Midtrans modal, alur pesanan, OAuth, keamanan RBAC/RLS/rate-limit, UI polish, & merge) |
| 3 | **Ainur Raftuzzaki** | `AinurRaftuzzaki` | **Backend Developer** | **API & Algorithm Specialist** | `10` commit Git (koneksi DB & migrasi, restock rule-based/SMA, `financial-analytics.ts`, AI Transaction Text Parser, & barcode system) |
| 4 | **Izzul** | *(Tim Pengembang)* | **Frontend Developer** | **Client-Side Integrator** | Antarmuka etalase pelanggan, keranjang interaktif, alur checkout, & integrasi konsumsi API |
| 5 | **Alin** | *(Tim Pengembang)* | **UI/UX Designer** | **Frontend Support** | Arsitektur informasi, Design System, tata letak katalog, & antarmuka dashboard pengelola toko |
| 6 | **Nur Atiya Sukmawati (Tia)** | `24-138` | **QA / Tester** | **Dokumentasi & Branding** | Perancangan QA, skenario uji, dokumentasi, & video branding *(tugas akhir `TASK-81/119/120/97` di-handle oleh `24-068` karena berhalangan hadir)* |

---

### Riwayat Revisi Dokumen (Revision History)

| Versi | Tanggal | Deskripsi Perubahan | Penanggung Jawab |
|---|---|---|---|
| **1.0** | 25 Oktober 2026 (Pekan 9) | Draf inisialisasi pada `markdown/SRS_IEEE_REQUIREMENTS.md` dengan cakupan umum e-commerce + RajaOngkir (`REQ-01` s.d. `REQ-14`). | Muhammad Zaidan Nabil Rafi (`24-068`) |
| **2.0** | 29 November 2026 (Sprint 4) | Penyelarasan total dengan implementasi Next.js `16.4.6`, Supabase PostgreSQL, Google OAuth, Midtrans Core API Sandbox, Google Gemini AI, ZXing Barcode Scanner, Buku Kasbon WA, Analitik Laba Bersih, SMA 3 Periode, & PWA Vercel (`TASK-95`). | Muhammad Zaidan Nabil Rafi (`24-068`) |
| **2.1** | 30 November 2026 (Sprint 4) | Penambahan dukungan APK Android TWA (`app.vercel.wadira_warung.twa` + `public/.well-known/assetlinks.json`), hasil uji coba lapangan bersama Ibu Helwiyah (`TASK-80`, `TASK-81`, `TASK-119`), Buku Panduan (`TASK-120`), serta Lampiran D–E (`TASK-97`). | Muhammad Zaidan Nabil Rafi (`24-068`) |
| **2.2 (Final)** | 30 November 2026 (Sprint 4) | Audit kelengkapan total seluruh 21 rute halaman, 28 API route handler, seluruh Server Actions, 7 konfigurasi rate limiter, rumus algoritmik presisi, skema 6 tabel & 3 view PostgreSQL/MySQL, ERD Mermaid, & matriks traceability `FR-01` s.d. `FR-34`. | Muhammad Zaidan Nabil Rafi (`24-068`) |

---

## Bab 1. Pendahuluan (Introduction)

### 1.1 Tujuan (Purpose)
Dokumen *Software Requirements Specification* (SRS) versi **2.2 Final** ini mendefinisikan secara lengkap, formal, dan terverifikasi seluruh kebutuhan fungsional, antarmuka eksternal, kebutuhan non-fungsional, komponen komputasional, dan skema basis data aplikasi **Wadira — Warung Digital Madura**. Seluruh spesifikasi pada dokumen ini disusun sesuai standar **IEEE Std 830-1998** dan diverifikasi silang langsung terhadap kode sumber aktif repositori `Okansyailendra/PPL`, basis data produksi **Supabase Cloud**, serta lingkungan produksi **Vercel** dan **APK Android TWA**.

### 1.2 Konvensi Dokumen (Document Conventions)
- **Kebutuhan Fungsional (`FR-01` s.d. `FR-34`):** Identifikasi kebutuhan perilaku sistem beserta stimulus/respons dan rujukan modul implementasi aktual (menggantikan sekaligus memperluas `REQ-01` s.d. `REQ-14` pada draf v1.0).
- **Kebutuhan Non-Fungsional (`NFR-01` s.d. `NFR-12`):** Identifikasi kendala kualitas performa, keamanan, ketahanan, kebergunaan, keterpeliharaan, dan portabilitas.
- **Klasifikasi Prioritas (MoSCoW):**
  - **Must Have (High):** Fitur inti wajib yang menjadi syarat kelulusan proyek PPL dan operasional harian warung.
  - **Should Have (Medium):** Fitur operasional penting yang meningkatkan ketepatan pembukuan dan kenyamanan penggunaan.
  - **Could Have (Low):** Fitur penunjang opsional dan otomasi tambahan.

### 1.3 Pembaca yang Dituju (Intended Audience)
1. **Dosen Pengampu & Penguji PPL:** Dasar penilaian kepatuhan dokumen SRS IEEE 830, validasi komponen komputasional, audit keamanan, ketertelusuran backlog, serta hasil serah terima ke mitra UMKM.
2. **Mitra UMKM (Ibu/Tante Helwiyah):** Acuan resmi cakupan fitur operasional yang telah disepakati, diuji coba pada UAT (`TASK-80`, `TASK-81`), dan diserahkan melalui aplikasi web PWA maupun APK Android.
3. **Tim Pengembang & QA (`KELOMPOK_IDAN`):** Referensi tunggal kontrak API, validasi *Definition of Done* (`DoD`), pemeliharaan basis data, serta kelanjutan pengembangan.

### 1.4 Ruang Lingkup Produk (Product Scope)
**Wadira** adalah platform manajemen ritel warung kelontong terpadu ("Warung Madura Digital") yang dibangun di atas **Next.js 16 App Router**, **Supabase PostgreSQL**, dan dibungkus sebagai **PWA** serta **Android APK (Trusted Web Activity)**, mencakup tiga pilar utama:
1. **Portal Pengelola / Penjual (`/dashboard/penjual/*`):**
   - Ringkasan operasional warung (aset stok, piutang aktif, peringatan stok menipis `WidgetStokMenipis`).
   - Kasir POS multi-metode (`CASH`, `QRIS`, `CREDIT`), input kulakan (`KULAKAN`), pemindai barcode (`@zxing/library`), parsing teks transaksi berbasis AI (`/api/ai/parse-transaction`), konfirmasi pesanan pelanggan, dan pencetakan struk termal (`PrintableReceiptPortal`).
   - Pengelolaan katalog produk & kategori lengkap dengan algoritma **Simple Moving Average 3 Periode (`SMA_3`)** dan **Rule-Based Restock Alert** (`/api/inventory/forecast`) serta draf pemesanan agen via WhatsApp.
   - Buku Piutang & Kasbon lengkap dengan persetujuan kasbon online (`PENDING_APPROVAL`), pencatatan cicilan/pelunasan (`payment_logs`), serta penagihan sopan via WhatsApp (`Tagih WA`).
   - Buku Besar & Laporan Keuangan dengan kalkulasi **Omset Kotor**, **HPP/COGS**, **Laba Kotor**, **Beban Operasional**, **Laba Bersih**, serta pemisahan **Arus Kas Riil** dari piutang menggantung (`/api/reports/financial-summary`).
   - **Copilot AI Chat (`/dashboard/penjual/chat`):** Asisten percakapan Google Gemini dengan *Function Calling* untuk eksekusi langsung pengurangan stok/penjualan (`kurangi_stok`) maupun pencatatan kasbon (`catat_kasbon`).
2. **Etalase Publik & Portal Pelanggan (`/` & `/dashboard/pelanggan/*`):**
   - Landing page identitas toko (`/`), katalog interaktif pencarian & filter stok (`/dashboard/pelanggan`, `/katalog`), serta halaman rincian variasi barang (`/dashboard/pelanggan/produk/[id]`).
   - Keranjang belanja (`CartDrawer` & `/dashboard/pelanggan/keranjang`) dengan pilihan **Ambil di Warung** atau **Antar ke Rumah**, pembayaran **Tunai**, **QRIS / Virtual Account (`BCA`, `BNI`, `BRI`) Midtrans Sandbox**, maupun pengajuan **Kasbon**, serta pengiriman rincian pesanan langsung ke WhatsApp toko (`6289516201846`).
   - Portal pemantauan **Kasbon Pribadi** (`/dashboard/pelanggan/kasbon`), **Struk Digital**, dan **AI OCR Scan Struk Belanja Fisik** (`/dashboard/pelanggan/struk`).
3. **Lapisan Mobilitas & Keamanan Produksi:**
   - Hosting serverless cloud di Vercel (`https://wadira-warung.vercel.app`), Web App Manifest (`/manifest.webmanifest`), Service Worker (`/sw.js`), halaman fallback `/offline`, verifikasi Digital Asset Links (`/.well-known/assetlinks.json`), dan paket rilis Android `wadira-warung.apk`.

### 1.5 Evolusi Ruang Lingkup dari Draf v1.0 ke Versi Final
Dibandingkan draf v1.0 pada Pekan 9 (`markdown/SRS_IEEE_REQUIREMENTS.md`), sistem mengalami penyesuaian strategis berdasarkan kebutuhan nyata Warung Kelontong Ibu Helwiyah:
- **Pergeseran Model Logistik:** Rencana awal integrasi API ekspedisi antarkota (RajaOngkir) digantikan model **Ambil di Warung (`pickup`)** dan **Antar Lokal Sekitar Warung (`delivery`, `shipping_cost = 0`)** karena pelanggan warung berada di lingkungan sekitar toko.
- **Perluasan Modul Operasional Warung:** Ditambahkan modul Kasir POS, Buku Piutang & Penagihan WA, Persetujuan Kasbon, Analitik HPP & Laba Bersih, Gemini AI Copilot + OCR Struk Pelanggan, Pemindai Barcode Kamera, PWA, dan Android TWA APK.
- **Konsolidasi Antarmuka & Akses (Sprint 4):** Foto produk pada kartu etalase dihapus untuk performa dan konsistensi stok (`commit 3942155`), sementara halaman pendaftaran publik (`/register`) ditutup dan diarahkan ke login terkelola Google OAuth (`commit 2bb8df0` & `0cbdc68`).

### 1.6 Referensi (References)
1. IEEE Std 830-1998, *IEEE Recommended Practice for Software Requirements Specifications*.
2. Panduan Tugas Mata Kuliah Proyek Perangkat Lunak (PPL) Semester Ganjil 2026/2027 (Dra. Fifin Ayu Mufarroha, S.Kom., M.Kom.).
3. Dokumentasi Resmi Next.js 16 App Router (`https://nextjs.org/docs`).
4. Dokumentasi Resmi Supabase PostgreSQL & Row Level Security (`https://supabase.com/docs`).
5. Dokumentasi Resmi Midtrans Core API Sandbox (`https://docs.midtrans.com`).
6. Dokumentasi Resmi Google Gemini Generative AI API (`https://ai.google.dev/gemini-api/docs`).
7. Dokumentasi Resmi Google Chrome Labs Bubblewrap & Trusted Web Activity (`https://github.com/GoogleChromeLabs/bubblewrap`).

---

## Bab 2. Deskripsi Umum (Overall Description)

### 2.1 Perspektif Produk (Product Perspective)
**Wadira** merupakan sistem web *full-stack* terintegrasi di atas **Next.js 16 App Router** yang menggabungkan antarmuka klien (*React Client/Server Components*), *Server Actions*, *RESTful API Route Handlers*, *Edge/Node Proxy Middleware*, serta basis data **Supabase Cloud PostgreSQL**. Sistem terhubung ke empat layanan eksternal utama (**Google OAuth 2.0**, **Midtrans Core API Sandbox**, **Google Gemini API**, dan **WhatsApp**).

```mermaid
flowchart LR
    U1["Pelanggan (Web / PWA / APK)"] -->|HTTPS + Cookie HMAC| NEXT["Next.js 16 App Router & API (Vercel)"]
    U2["Penjual / Kasir (APK TWA / PWA / Desktop)"] -->|HTTPS + Cookie HMAC| NEXT
    NEXT -->|Supabase Service Role Key| DB["Supabase Cloud PostgreSQL + RLS"]
    NEXT -->|OAuth 2.0 Code Flow| GOOG["Google Identity OAuth 2.0"]
    NEXT -->|Core API Charge & Webhook SHA-512| MID["Midtrans Sandbox API"]
    NEXT -->|Chat Function Calling, Text Parser, OCR| GEM["Google Gemini AI"]
    U2 -->|Deep Link wa.me| WA["Aplikasi WhatsApp Mitra / Pembeli"]
    U1 -->|Deep Link wa.me| WA
    NEXT -.->|Opsional Local x-api-key| WABOT["wa-server Baileys (Port 3001)"]
```

### 2.2 Fungsi Utama Produk (Product Functions)
1. **Autentikasi Google OAuth 2.0 & Kontrol Akses Berbasis Peran (`RBAC`):** Penandatanganan token HMAC-SHA256 pada HTTP-only cookie (`userSession`), validasi kriptografis Web Crypto di `src/proxy.ts`, serta dukungan header `Authorization: Basic` untuk pengujian endpoint kasir.
2. **Manajemen Inventaris, Kategori, & Pemindai Barcode:** Pengelolaan stok 10 kategori dan 17 satuan baku (`ALLOWED_UNITS`), pemindai barcode kamera/manual (`@zxing/library`), dan pemisahan atribut modal (`cost_price`) dari etalase publik (`formatPublicCatalogProduct`).
3. **Kasir POS & Pencatatan Kulakan:** Pencatatan penjualan (`PENJUALAN`), kulakan (`KULAKAN`), konfirmasi pesanan pelanggan, input kilat kalimat natural berbasis AI, dan pencetakan struk termal.
4. **Etalase Pelanggan, Keranjang, & Pembayaran Midtrans Sandbox:** Katalog real-time dengan fallback mock data saat offline (`mockProducts.ts`), verifikasi harga resmi dari database (`resolveOfficialOrderPrice`), charge QRIS & Bank Transfer Virtual Account (`BCA`, `BNI`, `BRI`), sinkronisasi status via webhook SHA-512 maupun polling `/api/payment/status`, serta kirim detail pesanan ke WhatsApp toko.
5. **Manajemen Piutang, Persetujuan Kasbon, & Penagihan WhatsApp:** Pengajuan kasbon online berstatus `PENDING_APPROVAL`, alur setujui/tolak oleh kasir, pencatatan cicilan (`payment_logs`), penghitungan hari telat, dan generator pesan WhatsApp sopan dengan validasi nomor HP min. 10 digit.
6. **Komponen Komputasional & Analitik Finansial:** Peramalan penjualan *Simple Moving Average* 3 periode (`21` hari), estimasi `runoutDays`, klasifikasi alert 4 tingkat (`CRITICAL`, `LOW`, `OVERSTOCKED`, `SAFE`), rekomendasi kuantitas kulakan, serta laporan laba rugi bersih & arus kas basis kas (*cash basis*).
7. **Ekosistem AI Copilot & Pemindai Struk OCR:** Pencatatan penjualan & kasbon langsung lewat percakapan AI (`/api/chat`) serta ekstraksi struk belanja fisik pelanggan via Gemini Vision JSON (`/api/customer/receipts/scan`).
8. **Mobilitas PWA & Android TWA APK:** Service Worker dengan caching aset statis + halaman `/offline`, tombol install lintas perangkat (`InstallPwaButton`), endpoint pemantauan `/api/health`, dan APK rilis Android `wadira-warung.apk` terverifikasi `assetlinks.json`.

### 2.3 Golongan Pengguna, Karakteristik, & Matriks Hak Akses (User Classes & RBAC)

| Golongan Pengguna | Role DB (`users.role`) | Pemetaan Sesi (`src/lib/auth.ts`) | Hak Akses Utama |
|---|---|---|---|
| **Pemilik / Kasir Warung** | `penjual` / `admin` | Dipetakan ke toko utama `WADIRA_STORE_ID` (`a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11`) melalui `mapAuthorizedUser` | Akses penuh `/dashboard/penjual/*`, seluruh Server Actions kasir/stok/piutang, endpoint AI penjual, forecast, analitik finansial, & konfirmasi pesanan |
| **Pelanggan / Pembeli** | `pelanggan` | Menggunakan `id` akun pengguna individual di tabel `users` | Akses `/dashboard/pelanggan/*`, checkout pesanan/Midtrans/kasbon, kirim pesanan ke WA toko, riwayat kasbon pribadi, & scan/simpan struk pribadi; **ditolak (`403` / redirect `/dashboard/pelanggan`)** bila mengakses rute penjual |
| **Pengunjung Publik** | *(Anonim)* | Tidak memiliki cookie `userSession` | Dapat mengakses `/`, `/katalog`, `/dashboard/pelanggan` (lihat etalase), `/login`, `/forgot-password`, `/reset-password`, `/offline`, `GET /api/catalog*`, `GET /api/health`; diarahkan ke `/login` atau ditolak `401` saat memanggil fitur transaksi/penjual |

### 2.4 Lingkungan Operasi (Operating Environment)
- **Klien Web & Mobile:** Google Chrome (Android/Desktop), Microsoft Edge, Safari iOS, dan Firefox modern yang mendukung Service Worker serta `MediaDevices.getUserMedia` (kamera barcode & scan struk).
- **Aplikasi Android APK:** Perangkat Android **minimal Android 7.0 (`minSdkVersion 24`)** s.d. **`targetSdkVersion 36`** dengan **Google Chrome** aktif sebagai penyedia *Trusted Web Activity* (`com.google.androidbrowserhelper:androidbrowserhelper:2.8.0`).
- **Runtime & Framework Aplikasi (`package.json`):**
  - `next`: `^16.4.6` | `react` & `react-dom`: `19.2.8` | `typescript`: `^7.0.2` | `tailwindcss`: `^3.4.19` | `lucide-react`: `^1.51.0`
  - `@supabase/supabase-js`: `^2.117.2` | `mysql2`: `^3.24.6`
  - `@google/generative-ai`: `^0.24.1` | `midtrans-client`: `^1.4.3` | `@zxing/library`: `^0.23.0`
  - `bcryptjs`: `^3.0.3` | `nodemailer`: `^10.5.0` | `cookie`: `^2.0.1` | `js-cookie`: `^3.0.8`
- **Infrastruktur Cloud:** Hosting aplikasi di **Vercel** (`vercel.json` menetapkan `framework: "nextjs"` dan `maxDuration: 30` detik untuk fungsi `src/app/api/**/*.ts`) dan basis data di **Supabase Cloud PostgreSQL**.

### 2.5 Batasan Desain dan Implementasi (Constraints)
1. **Mode Pengujian Pembayaran:** `MIDTRANS_IS_PRODUCTION=false` wajib digunakan agar transaksi QRIS dan Virtual Account berjalan di lingkungan Sandbox Midtrans.
2. **Konteks Toko Tunggal Konsolidasi (`WADIRA_STORE_ID`):** Semua akun ber-role `penjual`/`admin` dipetakan ke `a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11` agar pengelola warung dan perangkat cadangan berbagi katalog, stok, kasbon, dan pembukuan yang sama.
3. **Ketergantungan Layanan Eksternal & Redirect URI:** Login Google OAuth di domain publik menuntut pendaftaran `https://wadira-warung.vercel.app/api/auth/callback/google` pada Google Cloud Console.
4. **Masa Berlaku Token & Cookie Sesi:** Payload token `signSessionToken` berlaku **30 hari** (`30 * 24 * 60 * 60` detik), sedangkan cookie HTTP-only `userSession` memakai batas **5 hari** (`5 * 24 * 60 * 60` detik) yang diperpanjang otomatis (*sliding session*) oleh `src/proxy.ts`.
5. **Batasan Ukuran Payload Gambar & Bot WA:** API Scan Struk membatasi panjang string base64 maksimal `7 * 1024 * 1024` karakter (~5 MB gambar); layanan `wa-server` bersifat opsional lokal di `127.0.0.1:3001` dengan limit JSON `100kb` dan autentikasi header `x-api-key`.

### 2.6 Asumsi dan Ketergantungan (Assumptions & Dependencies)
1. Koneksi internet warung (Wi-Fi atau seluler 4G) tersedia untuk sinkronisasi basis data Supabase Cloud, Midtrans Sandbox, dan Google Gemini API; saat koneksi putus sesaat, halaman `/offline` memberi umpan balik jelas.
2. Google Chrome Android terpasang di ponsel mitra agar **APK TWA `wadira-warung.apk`** dan pemindai kamera berjalan mulus.
3. Variabel lingkungan sensitif (`.env.local` & Vercel Env Vars sesuai `.env.example`) terisi lengkap tanpa pernah di-commit ke repositori publik.

---

## Bab 3. Kebutuhan Antarmuka Eksternal (External Interface Requirements)

### 3.1 Antarmuka Pengguna (User Interfaces — Seluruh 21 Rute Halaman)

| No | Rute Halaman | Sumber File | Akses | Fungsi & Komponen Utama |
|---|---|---|---|---|
| 1 | `/` | `src/app/page.tsx` | Publik | Landing page profil **Toko Wadira**: info sembako, PPOB, keunggulan, 3 langkah pesan, jam/lokasi, & CTA |
| 2 | `/login` | `src/app/login/page.tsx` | Publik | Halaman login berbasis tombol **Lanjutkan dengan Google** & **Pasang Pintasan Aplikasi di Layar HP (PWA)** |
| 3 | `/register` | `src/app/register/page.tsx` | Publik | Redirect otomatis ke `/login` (pendaftaran mandiri ditutup sesuai `2bb8df0`) |
| 4 | `/forgot-password` | `src/app/forgot-password/page.tsx` | Publik | Form permintaan tautan pemulihan kata sandi melalui email SMTP |
| 5 | `/reset-password` | `src/app/reset-password/page.tsx` | Publik | Form pembaruan kata sandi menggunakan token HMAC-SHA256 berbatas waktu 1 jam |
| 6 | `/admin` | `src/app/admin/page.tsx` | Publik | Entry alias yang mengarahkan pengguna ke `/login` |
| 7 | `/kasir` | `src/app/kasir/page.tsx` | Publik | Entry alias yang mengarahkan pengguna ke `/login` |
| 8 | `/katalog` | `src/app/katalog/page.tsx` | Publik | Redirect ke etalase pelanggan `/dashboard/pelanggan` |
| 9 | `/dashboard` | `src/app/dashboard/page.tsx` | Redirect | Mengarahkan `penjual`/`admin` ke `/dashboard/penjual`, selain itu ke `/dashboard/pelanggan` |
| 10 | `/offline` | `src/app/offline/page.tsx` | Publik (PWA) | Tampilan ramah saat perangkat kehilangan konektivitas internet |
| 11 | `/dashboard/penjual` | `src/app/dashboard/penjual/page.tsx` (`RingkasanClient.tsx`) | Penjual/Admin | **Beranda & Arus Kas**: total nilai stok, piutang belum lunas, `WidgetStokMenipis`, & pintasan aksi |
| 12 | `/dashboard/penjual/transaksi` | `src/app/dashboard/penjual/transaksi/page.tsx` (`TransaksiClient.tsx`) | Penjual/Admin | **Kasir & Transaksi**: mode `Kasir & penjualan` vs `Kulakan / Tambah stok`, barcode scanner, parser teks AI, tunai/QRIS/kasbon, konfirmasi pesanan online, & `PrintableReceiptPortal` |
| 13 | `/dashboard/penjual/stok` | `src/app/dashboard/penjual/stok/page.tsx` (`StokClient.tsx`) | Penjual/Admin | **Stok & Restock**: CRUD produk & kategori, modal barcode scanner kamera/manual, indikator SMA/Alert, & buat pesanan kulakan ke agen via WA |
| 14 | `/dashboard/penjual/piutang` | `src/app/dashboard/penjual/piutang/page.tsx` (`PiutangClient.tsx`) | Penjual/Admin | **Buku Piutang & Kasbon**: filter `PENDING_APPROVAL`/`UNPAID`/`PARTIAL`/`PAID`/`REJECTED`, Setujui/Tolak kasbon, `PayDebtModal`, `PaymentLogsModal`, & preview **Tagih WA** |
| 15 | `/dashboard/penjual/laporan` | `src/app/dashboard/penjual/laporan/page.tsx` (`LaporanClient.tsx`) | Penjual/Admin | **Buku Besar & Laporan**: filter periode, Omset, HPP, Laba Kotor, Beban, Laba Bersih, Arus Kas Riil, top produk, & riwayat mutasi (tanpa `SCAN_STRUK_PELANGGAN`) |
| 16 | `/dashboard/penjual/chat` | `src/app/dashboard/penjual/chat/page.tsx` | Penjual/Admin | **Copilot AI Chat**: obrolan AI pencatatan stok/kasbon + 4 prompt cepat (**Catat Penjualan Kilat**, **Analisis Produk**, **Template Tagih Kasbon**, **Promo & Diskon**) |
| 17 | `/dashboard/pelanggan` | `src/app/dashboard/pelanggan/page.tsx` | Pelanggan / Publik | **Etalase Belanja**: `HeroBanner`, `SearchBar`, `CategorySidebar`, filter stok, `ProductGrid`, & `CartDrawer` |
| 18 | `/dashboard/pelanggan/produk/[id]` | `src/app/dashboard/pelanggan/produk/[id]/page.tsx` | Pelanggan / Publik | Detail informasi produk, stok tersedia, & pemilihan varian unit (`ProductVariant`) |
| 19 | `/dashboard/pelanggan/keranjang` | `src/app/dashboard/pelanggan/keranjang/page.tsx` | Pelanggan / Publik | Halaman keranjang belanja lengkap dengan checkout Tunai, Midtrans QRIS/VA, Kasbon, & kirim pesanan ke WhatsApp |
| 20 | `/dashboard/pelanggan/kasbon` | `src/app/dashboard/pelanggan/kasbon/page.tsx` | Pelanggan | Pemantauan status pengajuan/tagihan kasbon pribadi dan log pembayaran cicilan |
| 21 | `/dashboard/pelanggan/struk` | `src/app/dashboard/pelanggan/struk/page.tsx` | Pelanggan | Dua tab struk: **Struk Digital** (cetak & bagikan WA via `CustomerReceiptView`) dan **Scan Foto Struk** (Gemini AI OCR) |

### 3.2 Antarmuka Perangkat Lunak (Software Interfaces — 28 REST API & Server Actions)

#### A. Endpoint REST API (`src/app/api/**`)

| Endpoint | Metode HTTP | Otorisasi | Rate Limit | Fungsi Teknis |
|---|---|---|---|---|
| `/api/health` | `GET` | Publik | - | Mengecek konektivitas aplikasi & latensi kueri ke `products` di Supabase (`200 ok` / `503 degraded`) |
| `/api/auth/google` | `GET` | Publik | - | Menginisiasi Google OAuth 2.0 Authorization Code URL dengan parameter `state` base64url |
| `/api/auth/callback/google` | `GET` | Publik *(OAuth Callback)* | - | Menukar auth code ke token Google, mencocokkan/menentukan role di `users`, menulis HTTP-only cookie `userSession` (rewrite dukungan `/api/auth/callback/google.` di `src/proxy.ts`) |
| `/api/auth/session` | `GET` | Publik / Cookie | - | Mengembalikan sesi user terotentikasi (`getCurrentUser`) |
| `/api/auth/logout` | `POST` | Publik / Cookie | - | Menghapus cookie `userSession` |
| `/api/catalog` | `GET` | Publik | - | Daftar produk & kategori publik disaring `formatPublicCatalogProduct` (tanpa `cost_price`) |
| `/api/catalog/[id]` | `GET` | Publik | - | Rincian satu produk publik tanpa atribut modal |
| `/api/products` | `GET`, `POST`, `PUT`, `DELETE` | `getAuthenticatedCashier` | - | CRUD produk warung lengkap (mendukung filter `category_id`, `category`, `search`, `low_stock=true`) |
| `/api/products/[id]` | `GET`, `PUT`, `DELETE` | `getAuthenticatedCashier` | - | Baca/ubah/hapus satu item inventaris |
| `/api/categories` | `GET`, `POST`, `PUT`, `DELETE` | `getAuthenticatedCashier` | - | CRUD master kategori toko |
| `/api/categories/[id]` | `GET`, `PUT`, `DELETE` | `getAuthenticatedCashier` | - | Operasi kategori tunggal berdasarkan ID |
| `/api/transactions` | `GET`, `POST` | `getAuthenticatedCashier` | - | Mengambil hingga 200 transaksi toko (mengecualikan `SCAN_STRUK_PELANGGAN`) & menyimpan mutasi kasir |
| `/api/orders` | `POST` | `getCurrentUser` (`401`) | `20` req / `60` dtk | Membuat pesanan pelanggan (Tunai/QRIS langsung potong stok; Kasbon membuat `debts` `PENDING_APPROVAL` tanpa potong stok lebih dulu) |
| `/api/debts` | `GET`, `POST` | `requireSellerApi` | - | Mengambil dan mencatat data piutang pelanggan |
| `/api/debts/[id]/pay` | `GET`, `POST` | `requireSellerApi` | - | Riwayat log pembayaran & pencatatan cicilan/pelunasan kasbon |
| `/api/payment/checkout` | `POST` | `getCurrentUser` (`401`) | `25` req / `60` dtk | Charge tagihan Midtrans Core API Sandbox (`qris`, `bca_va`, `bni_va`, `bri_va`) dengan validasi stok & harga resmi DB |
| `/api/payment/status` | `GET` | `getCurrentUser` (`401`/`403`) | - | Mengecek & menyinkronkan status transaksi Midtrans (milik pelanggan atau toko penjual) |
| `/api/payment/notification` | `POST` | Verifikasi Signature `SHA-512` | - | Webhook handler resmi Midtrans; memverifikasi signature + `gross_amount`, menyinkronkan `SETTLEMENT`, dan memotong stok secara idempoten |
| `/api/chat` | `POST` | `requireSellerApi` | `25` req / `60` dtk | Chat Copilot AI berbasis Gemini dengan *Function Calling* `kurangi_stok` dan `catat_kasbon` |
| `/api/ai/parse-transaction` | `GET`, `POST` | `requireSellerApi` | `60` req / `60` dtk | Dokumentasi skema (`GET`) & parser teks transaksi kasir AI + *heuristic fallback* (`POST`) |
| `/api/inventory/forecast` | `GET` | `getAuthenticatedCashier` | - | Peramalan kecepatan jual *SMA 3 Periode* & klasifikasi restock alert seluruh produk warung |
| `/api/reports/financial-summary` | `GET` | `getAuthenticatedCashier` | - | Laporan lengkap omset, HPP, laba kotor, beban, laba bersih, arus kas riil, top produk, & tren harian (rentang `today`, `this_week`, `this_month`, `last_month`, `last_3_months`, `year_to_date`, `custom`, `all`) |
| `/api/customer/debts` | `GET` | `getCurrentUser` | - | Mengambil daftar kasbon & log cicilan milik pelanggan yang sedang login |
| `/api/customer/transactions` | `GET` | `getCurrentUser` | - | Mengambil riwayat belanja digital milik pelanggan |
| `/api/customer/update-phone` | `POST` | `getCurrentUser` | - | Memperbarui nomor telepon/WhatsApp profil pelanggan |
| `/api/customer/receipts` | `GET`, `POST` | `getCurrentUser` | - | Mengambil dan menyimpan struk belanja pribadi (`category = 'SCAN_STRUK_PELANGGAN'`) |
| `/api/customer/receipts/[id]` | `DELETE` | `getCurrentUser` | - | Menghapus satu riwayat scan struk milik pelanggan |
| `/api/customer/receipts/scan` | `POST` | `getCurrentUser` | `15` req / `60` dtk | Ekstraksi OCR foto struk fisik menjadi JSON terstruktur via Gemini Vision API |

#### B. Server Actions (`src/app/actions/*.ts`)
- **`auth.ts`:** `login`, `register` *(ditutup)*, `logout`, `requestPasswordReset`, `verifyResetToken`, `resetPasswordWithToken`.
- **`stok.ts`:** `addProduct`, `updateProduct`, `adjustProductStock`, `deleteProduct`.
- **`transaksi.ts`:** `createSaleTransaction`, `createRestockTransaction`, `deleteTransaction`, `confirmTransactionPayment`.
- **`piutang.ts`:** `addDebt`, `recordDebtPayment`, `getPaymentLogs`, `toggleDebtStatus`, `deleteDebt`, `updateLastBilled`, `updateDebtPhone`, `updateDebt`, `approveDebt`, `rejectDebt`.

### 3.3 Antarmuka Perangkat Keras & Layanan Eksternal
- **Kamera Perangkat (`@zxing/library` & Upload OCR):** Diakses menggunakan `navigator.mediaDevices` dengan kebijakan `Permissions-Policy: camera=(self), microphone=(self), geolocation=()`. Pemindai barcode (`StokClient.tsx` & `TransaksiClient.tsx`) menerapkan fallback otomatis `{ video: { facingMode: { ideal: 'environment' } } }` ke `{ video: true }`.
- **Printer Struk / Cetak Browser:** Ditangani komponen `PrintableReceiptPortal.tsx` dan `CustomerReceiptView` menggunakan `window.print()` CSS print stylesheet pada `globals.css`.
- **Midtrans Core API Sandbox (`src/lib/midtrans.ts`):** `midtransClient.CoreApi` dengan konfigurasi 4 saluran pembayaran (`qris` GoPay acquirer, `bca_va`, `bni_va`, `bri_va`) dan webhook URL `https://wadira-warung.vercel.app/api/payment/notification`.
- **Google Gemini AI (`src/lib/gemini.ts`):** Urutan fallback model `CANDIDATE_MODELS`: `gemini-flash-lite-latest`, `gemini-flash-latest`, `gemini-2.5-flash-lite`, `gemini-2.5-flash`, `gemini-pro-latest`.
- **SMTP Email (`src/lib/mail.ts`):** `nodemailer` untuk pengiriman tautan reset kata sandi.
- **WhatsApp (`src/lib/penagih.ts` & `wa-server/index.js`):** Tautan universal `https://wa.me/...` untuk tagihan kasbon, pesanan online, & kulakan agen; serta layanan lokal opsional Express + `@whiskeysockets/baileys` pada `127.0.0.1:3001` berproteksi CORS & header `x-api-key`.

### 3.4 Antarmuka Komunikasi, Keamanan HTTP, PWA, & TWA
Berdasarkan `next.config.mjs`, `src/app/manifest.ts`, `public/sw.js`, dan `public/.well-known/assetlinks.json`:
- **Security Headers Global (`/(.*)`):** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(self), microphone=(self), geolocation=()`.
- **Manifest PWA (`/manifest.webmanifest`):** `Content-Type: application/manifest+json; charset=utf-8`, `Cache-Control: public, max-age=0, must-revalidate`; `start_url: "/?source=pwa"`, tema `#465427`, latar `#f8faf6`, ikon `192x192` & `512x512` (`any` & `maskable`), serta **4 Shortcuts** (`/dashboard/penjual/transaksi`, `/dashboard/penjual/stok`, `/dashboard/penjual/piutang`, `/dashboard/pelanggan`).
- **Service Worker (`/sw.js`):** Cache versi `wadira-pwa-v1`; mengecualikan `/api/*`, menerapkan strategi **Network-First** untuk navigasi halaman (fallback `/offline` saat terputus) dan **Cache-First** untuk `/_next/static/`, `/icons/`, `/images/`, serta `/assets/`.
- **Digital Asset Links (`/.well-known/assetlinks.json`):** `Content-Type: application/json; charset=utf-8`, berisi relasi `delegate_permission/common.handle_all_urls`, `package_name: "app.vercel.wadira_warung.twa"`, dan SHA-256 certificate fingerprint APK rilis agar TWA berjalan fullscreen tanpa URL bar Chrome.

---

## Bab 4. Fitur Sistem & Kebutuhan Fungsional (System Features)

### 4.1 Autentikasi Terpusat, Keamanan Sesi, & Otorisasi Peran
- **Prioritas:** Must Have | **Modul:** `src/lib/auth.ts`, `src/proxy.ts`, `src/app/actions/auth.ts`, `src/app/api/auth/*`
- **Alur Stimulus/Respons:** Pengguna menekan **Lanjutkan dengan Google** pada `/login` → redirect ke Google OAuth → callback memverifikasi email pada tabel `users` → jika role `penjual`/`admin` masuk ke `/dashboard/penjual`, selain itu ke `/dashboard/pelanggan` → setiap navigasi selanjutnya diperiksa oleh `src/proxy.ts` dan diperpanjang masa berlakunya.
- **Kebutuhan Fungsional:**
  - `FR-01`: Login utama wajib menggunakan Google OAuth 2.0 (`/api/auth/google` & `/api/auth/callback/google`) termasuk penanganan URL trailing dot (`/api/auth/callback/google.`) melalui `NextResponse.rewrite`.
  - `FR-02`: Sesi ditandatangani HMAC-SHA256 (`base64url(payload).hex(hmac)`) dan diverifikasi menggunakan `crypto.timingSafeEqual` (Node) serta Web Crypto API `crypto.subtle.verify` (`src/proxy.ts`), dengan *sliding session* 5 hari.
  - `FR-03`: Pendaftaran publik (`/register` & `register` action) ditutup ke `/login`; rute `/dashboard/penjual/*` wajib memblokir anonim (redirect ke `/login?callbackUrl=...`) maupun `pelanggan` (redirect ke `/dashboard/pelanggan`), dan API penjual mengembalikan `401`/`403` melalui `requireSellerApi`.
  - `FR-04`: Pemulihan kata sandi melalui `/forgot-password` dan `/reset-password` wajib menggunakan token HMAC-SHA256 yang terikat pada 16 karakter terakhir hash password saat ini dengan masa berlaku 1 jam serta respons seragam pencegah *user enumeration*.

### 4.2 Manajemen Katalog Produk, Kategori, & Pemindai Barcode
- **Prioritas:** Must Have | **Modul:** `src/app/actions/stok.ts`, `src/app/api/products/*`, `src/app/api/categories/*`, `src/lib/product-utils.ts`, `StokClient.tsx`
- **Kebutuhan Fungsional:**
  - `FR-05`: Penjual dapat menambah, mengubah, menyesuaikan stok (`adjustProductStock`), dan menghapus produk beserta kategori melalui antarmuka `Stok & Restock`.
  - `FR-06`: Sistem mendukung 17 satuan dagangan baku (`pcs`, `renceng`, `pack`, `bungkus`, `botol`, `dus`, `sak`, `karung`, `kg`, `liter`, `kaleng`, `galon`, `kotak`, `pouch`, `sachet`, `tabung`, `butir`).
  - `FR-07`: Pemindai barcode (`@zxing/library`) mendukung kamera belakang (`{ facingMode: { ideal: 'environment' } }`) dengan fallback otomatis ke `{ video: true }` serta input kode manual.
  - `FR-08`: Endpoint katalog publik (`/api/catalog`, `/api/catalog/[id]`) wajib menghapus kolom `cost_price` dan `modal` lewat `formatPublicCatalogProduct`.
  - `FR-09`: Sistem mencegah stok menjadi bilangan negatif (`Math.max(0, ...)`) baik saat checkout maupun penyesuaian stok.

### 4.3 Etalase Pelanggan, Keranjang Belanja, & Checkout Pengantaran Lokal
- **Prioritas:** Must Have | **Modul:** `src/app/dashboard/pelanggan/*`, `src/components/pembeli/*`, `src/context/CartContext.tsx`, `src/app/api/orders/route.ts`
- **Kebutuhan Fungsional:**
  - `FR-10`: Etalase pelanggan menyediakan pencarian kata kunci, filter kategori, filter status stok (`all`, `in_stock`, `low_stock`), serta pemilihan variasi produk (`/dashboard/pelanggan/produk/[id]`).
  - `FR-11`: `CartDrawer` & `/dashboard/pelanggan/keranjang` mendukung tambah/kurang kuantitas sesuai stok tersedia, pemilihan layanan **Ambil di Warung (`pickup`)** atau **Antar ke Rumah (`delivery`, `shipping_cost = 0`)**, dan mewajibkan login sebelum pembuatan pesanan.
  - `FR-12`: Server checkout (`/api/orders` & `/api/payment/checkout`) wajib mengambil harga jual resmi dari database melalui `resolveOfficialOrderPrice` guna mencegah manipulasi harga dari sisi klien (*anti price tampering*).
  - `FR-13`: Untuk pesanan Tunai & QRIS reguler pada `/api/orders`, stok dipotong dan tombol **"Kirim Pesanan ke WhatsApp Toko Wadira"** dibuka menuju nomor warung (`6289516201846`) dengan ringkasan item dan ID pesanan.

### 4.4 Pembayaran Digital Midtrans Sandbox & Webhook SHA-512
- **Prioritas:** Must Have | **Modul:** `src/lib/midtrans.ts`, `src/app/api/payment/*`, `src/components/pembeli/MidtransPaymentModal.tsx`
- **Kebutuhan Fungsional:**
  - `FR-14`: `POST /api/payment/checkout` menghasilkan tagihan Midtrans Core API untuk pilihan kanal `qris`, `bca_va`, `bni_va`, atau `bri_va`, menyimpan order berstatus `PENDING` tanpa memotong stok sebelum dibayar, dan menampilkan instruksi bayar di `MidtransPaymentModal`.
  - `FR-15`: `POST /api/payment/notification` wajib memverifikasi tanda tangan SHA-512 Midtrans sesuai formula resmi:
    $$\text{expectedHash} = \text{SHA512}\bigl(\text{order\_id} + \text{status\_code} + \text{gross\_amount} + \text{MIDTRANS\_SERVER\_KEY}\bigr)$$
    dan mencocokkan nilai bulat `total_amount` pesanan sebelum meneruskan pemrosesan.
  - `FR-16`: Melalui `syncMidtransTransactionStatus` (dipicu webhook maupun polling `GET /api/payment/status`), sistem memperbarui `payment_status` ke `SETTLEMENT` dan memotong stok setiap item secara **idempoten** (mengabaikan pemrosesan ulang jika status sudah `SETTLEMENT`).

### 4.5 Kasir POS, Kulakan, Input AI Teks, & Cetak Struk
- **Prioritas:** Must Have | **Modul:** `TransaksiClient.tsx`, `src/app/actions/transaksi.ts`, `src/lib/ai-transaction-parser.ts`, `src/app/api/ai/parse-transaction/route.ts`, `PrintableReceiptPortal.tsx`
- **Kebutuhan Fungsional:**
  - `FR-17`: Penjual dapat memproses transaksi kasir POS (`createSaleTransaction`) untuk metode `CASH`, `QRIS`, dan `CREDIT` (otomatis membuat baris `debts` bertipe `BARANG` dengan `remaining_amount = totalAmount` dan menautkan `related_trx_id`), serta menyimpan transaksi kulakan (`createRestockTransaction`) sebagai kas keluar (`OUT`, `KULAKAN`).
  - `FR-18`: Penjual dapat mengonfirmasi status pembayaran pesanan pelanggan berstatus `PENDING` menjadi lunas (`confirmTransactionPayment`) maupun menghapus transaksi keliru dengan opsi pengembalian stok (`deleteTransaction`).
  - `FR-19`: Endpoint `/api/ai/parse-transaction` mengekstrak teks bebas kasir menjadi item keranjang menggunakan Google Gemini LLM dengan fallback aturan heuristik + pencocokan katalog *Substring / Token Jaccard / Levenshtein Distance* (`matchProductWithCatalog`, ambang batas default `0.55`).
  - `FR-20`: Sistem menyediakan pencetakan struk termal kasir (`PrintableReceiptPortal`) dan pengiriman salinan ringkasan struk ke WhatsApp pelanggan.

### 4.6 Buku Piutang, Persetujuan Kasbon, & Penagihan WhatsApp
- **Prioritas:** Must Have | **Modul:** `PiutangClient.tsx`, `src/app/actions/piutang.ts`, `src/lib/penagih.ts`, `PayDebtModal.tsx`, `PaymentLogsModal.tsx`
- **Kebutuhan Fungsional:**
  - `FR-21`: Pengajuan kasbon online dari pelanggan tercatat di `debts` berstatus `PENDING_APPROVAL` tanpa memotong stok; ketika kasir menjalankan `approveDebt`, sistem mengecek kecukupan stok, memotong stok item terkait, memutakhirkan status hutang ke `UNPAID` dan status transaksi ke `UNPAID` (`rejectDebt` membatalkan transaksi ke `CANCEL` & `REJECTED`).
  - `FR-22`: Penjual dapat mencatat kasbon manual (`BARANG` atau `PINJAMAN_TUNAI`), mengedit nominal/jatuh tempo, serta mencatat cicilan sebagian (`PARTIAL`) maupun lunas (`PAID`) melalui `recordDebtPayment`, yang otomatis menulis riwayat ke `payment_logs` dan pemasukan ke `transactions` (`CICILAN_KASBON` / `PELUNASAN_KASBON`).
  - `FR-23`: Pembantu `buatPesanTagih` (`src/lib/penagih.ts`) menyusun pesan WhatsApp sopan berbahasa Indonesia dengan sapaan terformat (`formatSapaanPelanggan`) serta variasi pesan berdasar keterlambatan (`hitungHariTelat <= 3` vs `> 3` hari).
  - `FR-24`: Modal preview **Tagih WA** pada `PiutangClient.tsx` memvalidasi `normalisasiNomor(previewPhone)` (wajib minimal 10 digit nomor valid) sebelum membuka `wa.me`, menampilkan pesan peringatan kesalahan di dalam modal jika nomor tidak valid, dan menyimpan pembaruan nomor HP / tanggal tagih terakhir.

### 4.7 Komponen Komputasional (Peramalan Stok SMA 3 Periode & Analitik Laba Bersih)
- **Prioritas:** Must Have | **Modul:** `src/lib/stock-algorithm.ts`, `src/lib/financial-analytics.ts`, `src/lib/ledger.ts`, `/api/inventory/forecast`, `/api/reports/financial-summary`
- **Kebutuhan Fungsional:**
  - `FR-25 (Simple Moving Average 3 Periode & Runout Prediction)`: Pada `src/lib/stock-algorithm.ts`, sistem mengekstrak jumlah item terjual selama `3` blok periode @ `7` hari (`21` hari terakhir) dari transaksi terkonfirmasi (`extractProductSalesPeriods`, atau fallback berbasis `min_stock` jika produk belum memiliki riwayat penjualan), kemudian menghitung:
    $$\text{SMA}_3 = \frac{X_{t-1} + X_{t-2} + X_{t-3}}{3}$$
    $$\text{dailyVelocity} = \max\left(0.1,\ \text{round}_2\left(\frac{\text{SMA}_3}{7}\right)\right), \quad \text{runoutDays} = \max\left(0,\ \text{round}\left(\frac{\text{stock}}{\text{dailyVelocity}}\right)\right)$$
    Saran kuantitas kulakan (*Order Quantity*) dihitung menggunakan `leadTimeDays = 3`:
    $$\text{leadTimeDemand} = \lceil \text{dailyVelocity} \times 3 \rceil, \quad \text{safetyStock} = \max\bigl(\text{min\_stock},\ \lceil 0.5 \times \text{SMA}_3 \rceil\bigr)$$
    $$\text{recommendedRestockQty} = \max\bigl(2 \cdot \text{min\_stock},\ (\text{leadTimeDemand} + \text{safetyStock} + \text{min\_stock}) - \text{stock}\bigr)$$
  - `FR-26 (Rule-Based Restock Alert 4 Tingkat)`: Pada `evaluateRestockRule`, setiap SKU diklasifikasikan berurutan:
    - **`CRITICAL` (Urgency `HIGH`):** jika `stock === 0`, atau `stock <= 2`, atau `runoutDays <= 2`.
    - **`LOW` (Urgency `MEDIUM`):** jika `stock <= min_stock` atau `runoutDays <= leadTimeDays + 2` (`5` hari).
    - **`OVERSTOCKED` (Urgency `LOW`):** jika `stock > min_stock * 6`.
    - **`SAFE` (Urgency `LOW`):** selain kondisi di atas.
  - `FR-27 (Analitik HPP, Laba Bersih, & Arus Kas Riil)`: Pada `generateFinancialSummary` (`src/lib/financial-analytics.ts`), sistem menghitung:
    $$\text{COGS} = \sum (\text{costPrice}_{\text{item}} \times \text{qty}_{\text{item}}), \quad \text{Gross Profit} = \text{Gross Revenue} - \text{COGS}$$
    $$\text{Net Profit} = \text{Gross Profit} - \text{Operational Expenses}, \quad \text{Net Cash Flow} = (\text{Cash Sales} + \text{QRIS Paid Sales} + \text{Collected Receivables}) - \text{Operational Expenses}$$
    Jika `cost_price` snapshot/katalog kosong atau `<= 0`, digunakan estimasi konservatif margin warung 18% ($\text{costPrice} = \text{round}(0.82 \times \text{price})$).
  - `FR-28 (Isolasi Pembukuan Penjual)`: Fungsi `isConfirmedTransaction` di `src/lib/ledger.ts` wajib mengecualikan transaksi dengan `category === 'SCAN_STRUK_PELANGGAN'`, status `CANCEL`/`EXPIRE`/`FAILED`, serta kasbon `CREDIT` yang masih `PENDING`.

### 4.8 Ekosistem AI Copilot, Portal Struk/OCR Pelanggan, PWA, & APK Android
- **Prioritas:** Must Have | **Modul:** `src/app/api/chat/route.ts`, `src/lib/chat-product-match.ts`, `src/app/api/customer/receipts/*`, `src/app/manifest.ts`, `public/sw.js`, `InstallPwaButton.tsx`, `PwaRegistrar.tsx`
- **Kebutuhan Fungsional:**
  - `FR-29`: **Copilot AI Chat** (`/api/chat`) menyuntikkan ringkasan produk & piutang toko ke system prompt dan menyediakan dua *Function Declaration*: `kurangi_stok` (memakai `findBestMatchingProduct` guna menangani penyebutan parsial multi-SKU, memvalidasi `stock >= qty`, menyimpan transaksi berstatus `PAID`/`UNPAID`, dan memanggil `revalidatePath`) dan `catat_kasbon` (menyimpan hutang dengan `paid_amount = 0` dan `remaining_amount = debtAmount`).
  - `FR-30`: Halaman Chat AI menyediakan kartu prompt cepat **Catat Penjualan Kilat** (`"Laku 2 Indomie Goreng tunai"`) untuk mempercepat adopsi pengguna warung.
  - `FR-31`: Pelanggan dapat melihat daftar kasbon pribadi (`/dashboard/pelanggan/kasbon`), mencetak/membagikan struk digital (`/dashboard/pelanggan/struk`), serta mengunggah foto struk fisik ke `/api/customer/receipts/scan` (maksimal `7 * 1024 * 1024` char base64; format `jpg/jpeg/png/webp/heic`) agar diekstrak menjadi JSON terstruktur via Gemini.
  - `FR-32`: Sistem mendukung pemasangan PWA di Android/iOS/Windows (`InstallPwaButton`) dan mengarahkan otomatis pengguna login ke dashboard sesuai role saat diluncurkan dengan `?source=pwa` (`PwaRegistrar`).
  - `FR-33`: Domain produksi menyediakan `/.well-known/assetlinks.json` yang terikat dengan sertifikat rilis APK `wadira-warung.apk` (`app.vercel.wadira_warung.twa`) agar aplikasi Android berjalan fullscreen tanpa address bar Chrome.
  - `FR-34`: Sistem menyediakan endpoint `GET /api/health` untuk memverifikasi status aplikasi dan latensi koneksi database.

### 4.9 Matriks Traceability Kebutuhan (`Requirements Traceability Matrix`)

| Kelompok FR | Kode Kebutuhan | Tiket Backlog / Jira | Bukti Implementasi Kode Utama | Status Verifikasi |
|---|---|---|---|---|
| **Autentikasi & RBAC** | `FR-01` s.d. `FR-04` | `TASK-82`, Auth Commits | `src/lib/auth.ts`, `src/proxy.ts`, `src/app/actions/auth.ts`, `/api/auth/*` | Terverifikasi (`npx tsc`, live HTTP `307`/`200`) |
| **Katalog, Stok, & Barcode** | `FR-05` s.d. `FR-09` | `PPL-01`, `PPL-02`, `TASK-80` | `stok.ts`, `StokClient.tsx`, `product-utils.ts`, `/api/catalog*`, `/api/products*` | Terverifikasi & teruji UAT mitra (`30 Nov`) |
| **Belanja & Checkout Lokal** | `FR-10` s.d. `FR-13` | `PPL-03`, `PPL-05`, `PPL-06`, `TASK-81` | `CartDrawer.tsx`, `keranjang/page.tsx`, `/api/orders` | Terverifikasi & uji pemesanan WA lulus |
| **Midtrans QRIS/VA & Webhook** | `FR-14` s.d. `FR-16` | `PPL-07`, `PPL-08`, `PPL-09` | `midtrans.ts`, `/api/payment/*`, `MidtransPaymentModal.tsx` | Terverifikasi (HMAC `SHA-512` & idempoten) |
| **Kasir POS, AI Parser, & Struk** | `FR-17` s.d. `FR-20` | `PPL-11`, `TASK-80`, `TASK-81` | `transaksi.ts`, `TransaksiClient.tsx`, `ai-transaction-parser.ts`, `PrintableReceiptPortal.tsx` | Terverifikasi & teruji di warung mitra |
| **Piutang, Kasbon, & Tagih WA** | `FR-21` s.d. `FR-24` | `PPL-11`, `TASK-80` | `piutang.ts`, `PiutangClient.tsx`, `penagih.ts` | Terverifikasi (validasi nomor & approval aktif) |
| **Komputasi SMA & Laba Bersih** | `FR-25` s.d. `FR-28` | `PPL-12` | `stock-algorithm.ts`, `financial-analytics.ts`, `ledger.ts`, `/api/inventory/forecast`, `/api/reports/financial-summary` | Terverifikasi (`exit code 0` build & analisis live) |
| **Copilot AI, OCR, PWA, & APK** | `FR-29` s.d. `FR-34` | `PPL-10`, `PPL-13`, `TASK-80`, `TASK-82` | `/api/chat`, `chat-product-match.ts`, `/api/customer/receipts*`, `manifest.ts`, `sw.js`, `assetlinks.json`, `wadira-warung.apk` | Terverifikasi (APK signed `v2/v3`, `200 OK` live) |

---

## Bab 5. Kebutuhan Non-Fungsional, Aturan Bisnis, & Model Basis Data

### 5.1 Kebutuhan Performa, Ketahanan, & Hasil Uji Beban JMeter (`NFR-01` s.d. `NFR-03`)
- **`NFR-01` (Batas Durasi & Caching Cerdas):** Fungsi API Vercel dikonfigurasi dengan batas `maxDuration: 30` detik (`vercel.json`). Service Worker (`sw.js`) melayani aset statis dari cache lokal sementara permintaan API dan navigasi tetap memprioritaskan data jaringan terbaru.
- **`NFR-02` (Resiliensi Layanan AI):** `src/lib/gemini.ts` menerapkan fallback berantai pada 5 model kandidat (`CANDIDATE_MODELS`), dan parser transaksi kasir (`ai-transaction-parser.ts`) memiliki mesin fallback aturan heuristik sehingga kasir tetap dapat mem-parsing kalimat walaupun API LLM mengalami gangguan kuota.
- **`NFR-03` (Fallback Katalog Luring):** Ketika panggilan `GET /api/catalog` gagal atau koneksi terputus, `src/app/dashboard/pelanggan/page.tsx` menampilkan pemberitahuan ramah serta memuat katalog fallback dari `src/data/mockProducts.ts`.

#### Hasil Uji Beban & Keamanan Terukur — Apache JMeter `5.6.3` (`1.000` Sampel, `1 Des 2026`)
Pengujian pada `https://wadira-warung.vercel.app` memakai `jmeter/Wadira_Sprint4_Full_TestPlan.jmx` (`1.000` permintaan selama `69` detik; beban puncak `40` user bersamaan di `TG-05`, TCP/TLS rata-rata `11,4 ms`, total transfer `18,01 MB`) menghasilkan **tingkat error `0,00%` (`1.000/1.000` lulus)** dengan throughput rata-rata **`14,46 req/detik`** (puncak **`28,2 req/detik`**):

| Kelompok Uji (Thread Group) | Sampel | Error | Mean | Median (`P50`) | `P90 / P95` | Max | APDEX (`500/1500ms`) |
|---|---|---|---|---|---|---|---|
| `TG-01` Publik UI, Login, PWA & TWA APK | `160` | `0%` | `269,8 ms` | `88 ms` | `821 / 1.061 ms` | `1.871 ms` | `0,912` |
| `TG-02` Katalog Dinamis & Anti-Leak Modal | `80` | `0%` | `1.073,4 ms` | `1.052 ms` | `1.859 / 1.990 ms` | `2.363 ms` | `0,500` |
| `TG-03` Keamanan RBAC, Redirect `307`, & `401` | `40` | `0%` | `331,8 ms` | `306 ms` | `448 / 594 ms` | `729 ms` | `0,950` |
| `TG-05` Load Concurrency 40 Users | `720` | `0%` | `733,7 ms` | `602 ms` | `1.326 / 1.387 ms` | `2.018 ms` | `0,627` |
| **Total Keseluruhan** | **`1.000`** | **`0,00%`** | **`670,6 ms`** | **`555,5 ms`** | **`1.327,9 / 1.445,9 ms`** | **`2.363 ms`** | *(P99 `1.946,7 ms`)* |

- **Analisis Teknis:** Aset statis PWA/TWA (`73,9–102,2 ms`) dan SSR `/dashboard/pelanggan` (`386,8 ms` di 40 user paralel) sangat cepat; titik latensi `~900–1.665 ms` berada di `GET /api/catalog` akibat *round-trip* Vercel ↔ Supabase (`min /api/health = 507 ms`) serta 2 kueri berurutan memakai `select('*')`. Seluruh `40/40` verifikasi keamanan dan anti-leak `cost_price` lulus tanpa cacat. Detail lengkap terdapat di `jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md`.

### 5.2 Kebutuhan Keamanan, Privasi, & Pembatasan Laju (`NFR-04` s.d. `NFR-08`)
- **`NFR-04` (Kerahasiaan Kredensial & Kebijakan RLS Database):** Berkas `.env`, `.env.*`, `.env*.local`, sertifikat/kunci privat, dan session WhatsApp diabaikan penuh di `.gitignore`. Berdasarkan `database/secure_rls_policies.sql`, seluruh 6 tabel mengaktifkan RLS, akses baca `anon` hanya dibuka untuk `categories` & `products`, sedangkan `users`, `debts`, `payment_logs`, `transactions`, `view_piutang_jatuh_tempo`, dan `view_ringkasan_umkm` tertutup total dari `anon` dan diakses backend secara terotorisasi memakai `SUPABASE_SERVICE_ROLE_KEY`.
- **`NFR-05` (Pembatasan Laju Permintaan — *Rate Limiting* Terverifikasi di Kode):**

| Titik Penerapan | Prefix / Kunci Limiter | Batas Maksimal | Jendela Waktu | Sumber File |
|---|---|---|---|---|
| Login Email/Password Action | `login-attempt:<email>` | `6` permintaan | `5` menit (`300` dtk) | `src/app/actions/auth.ts` |
| Reset Kata Sandi Action | `reset-request:<email>` | `4` permintaan | `15` menit (`900` dtk) | `src/app/actions/auth.ts` |
| AI Scan Struk Pelanggan | `customer-receipt-scan` | `15` permintaan | `60` detik | `src/app/api/customer/receipts/scan/route.ts` |
| Pembuatan Pesanan Pelanggan | `orders` | `20` permintaan | `60` detik | `src/app/api/orders/route.ts` |
| Checkout Midtrans Core API | `checkout` | `25` permintaan | `60` detik | `src/app/api/payment/checkout/route.ts` |
| Copilot AI Chat Penjual | `chat` | `25` permintaan | `60` detik | `src/app/api/chat/route.ts` |
| AI Parser Teks Transaksi | `ai_parse_transaction` | `60` permintaan | `60` detik | `src/app/api/ai/parse-transaction/route.ts` |

*(Catatan: `applyRateLimit` di `src/lib/rate-limit.ts` menggunakan default `30` req/menit apabila `limit` tidak ditentukan dan mengembalikan `HTTP 429` dengan header `Retry-After`.)*

- **`NFR-06` (Integritas Kriptografis & Anti-Tampering):** Token sesi ditandatangani HMAC-SHA256, password terenkripsi `bcryptjs` (cost factor `12` di `hashPassword` dengan auto-upgrade legacy plaintext), harga pesanan diverifikasi server via `resolveOfficialOrderPrice`, serta webhook Midtrans memvalidasi hash `SHA-512` dengan `crypto.timingSafeEqual`.
- **`NFR-07` (Perlindungan Redirect & Origin):** Callback OAuth Google mencegah *open redirect* dengan mensyaratkan path berawalan `/` dan bukan `//`; bot `wa-server/index.js` membatasi CORS serta mewajibkan header `x-api-key`.
- **`NFR-08` (HTTP Security Headers):** Diterapkan global pada `next.config.mjs` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy: camera=(self), microphone=(self), geolocation=()`).

### 5.3 Atribut Kualitas Perangkat Lunak (`NFR-09` s.d. `NFR-12`)
- **`NFR-09` (Usability):** Antarmuka berbahasa Indonesia sehari-hari tanpa jargon akuntansi rumit, tombol besar *finger-friendly*, ikon vektor `lucide-react` bebas emoji mentah, didukung Buku Panduan Pengguna (`TASK-120`), dan tervalidasi pada 5 dimensi *usability* di warung mitra (`TASK-81`).
- **`NFR-10` (Reliability):** Transaksi kasbon menunggu persetujuan kasir sebelum mengurangi stok, pelunasan Midtrans berjalan idempoten, dan `kurangi_stok` pada Chat AI menolak penjualan bila jumlah stok tersisa tidak mencukupi.
- **`NFR-11` (Maintainability):** Pemisahan terstruktur antara App Router UI, Server Actions (`src/app/actions`), Route Handlers (`src/app/api`), dan domain utilities (`src/lib`), lolos kompilasi ketat `npx tsc --noEmit`.
- **`NFR-12` (Portability):** Berjalan lintas browser modern sebagai Web/PWA Desktop-Mobile maupun diinstal native sebagai Android TWA APK (`minSdkVersion 24`).

### 5.4 Aturan Bisnis Utama
1. **Isolasi Data Pembeli vs Penjual:** Seluruh transaksi dengan `category = 'SCAN_STRUK_PELANGGAN'` hanya muncul di portal pelanggan (`/dashboard/pelanggan/struk`) dan tidak boleh masuk perhitungan omset, laba rugi, maupun peramalan stok penjual.
2. **Alur Persetujuan Kasbon Online:** Pelanggan hanya dapat mengajukan kasbon dengan menyertakan nomor WhatsApp valid; stok berkurang hanya setelah penjual menyetujui pengajuan tersebut.
3. **Pembayaran Tunai Khusus Ambil di Warung:** Pada etalase pelanggan (`CartDrawer` & `/api/orders`), pengantaran `delivery` diarahkan ke pembayaran digital `QRIS`/`VA` atau kasbon, sedangkan metode `cash` ditujukan untuk ambil langsung di warung.

### 5.5 Model Basis Data Lengkap & Diagram ERD

Berdasarkan `database/warungppl_supabase.sql` (PostgreSQL Cloud) dan dukungan fallback `database/warungppl_db.sql` (MySQL/MariaDB), basis data **Wadira** terdiri atas **6 tabel inti** dan **3 view analitik**:

```mermaid
erDiagram
    USERS ||--o{ CATEGORIES : "memiliki_kategori"
    USERS ||--o{ PRODUCTS : "mengelola_produk"
    USERS ||--o{ DEBTS : "mencatat_piutang"
    USERS ||--o{ PAYMENT_LOGS : "menerima_cicilan"
    USERS ||--o{ TRANSACTIONS : "memiliki_transaksi_toko"
    USERS ||--o{ TRANSACTIONS : "melakukan_transaksi_pelanggan"
    CATEGORIES ||--o{ PRODUCTS : "mengelompokkan"
    DEBTS ||--o{ PAYMENT_LOGS : "memiliki_riwayat_bayar"
    DEBTS ||--o| TRANSACTIONS : "terkait_transaksi"
```

#### Rincian Skema 6 Tabel PostgreSQL (`database/warungppl_supabase.sql`)

| Tabel | Kolom Kunci & Tipe Data Utama | Batasan / `CHECK` Constraint Penting | Jumlah Baris Produksi (`30 Nov 2026`) |
|---|---|---|---|
| **`users`** | `id` (TEXT PK), `email` (TEXT UNIQUE NOT NULL), `password` (TEXT NULL), `store_name`, `owner_name` (NOT NULL), `phone_number`, `role`, `avatar_url`, `google_id`, `address`, `created_at` | `role IN ('penjual', 'pelanggan', 'admin')` default `'pelanggan'` | `9` akun |
| **`categories`** | `id` (TEXT PK), `umkm_id` (FK `users.id` CASCADE), `name` (NOT NULL), `description`, `created_at` | Relasi 1 toko → banyak kategori | `10` kategori (sesuai 10 kategori seed warung) |
| **`products`** | `id` (TEXT PK), `umkm_id` (FK `users.id` CASCADE), `category_id` (FK `categories.id` SET NULL), `category`, `name` (NOT NULL), `price` (INT NOT NULL), `cost_price` (INT DEFAULT 0), `stock` (INT DEFAULT 0), `min_stock` (INT DEFAULT 5), `unit` (TEXT DEFAULT `'pcs'`), `created_at` | Menyimpan harga jual (`price`) & harga modal (`cost_price`) terpisah | `70` produk (`69` seed baku + penambahan data aktif) |
| **`debts`** | `id` (TEXT PK), `umkm_id` (FK `users.id` CASCADE), `customer_name` (NOT NULL), `customer_phone`, `amount` (INT), `paid_amount` (INT DEFAULT 0), `remaining_amount` (INT DEFAULT 0), `type`, `created_at`, `due_date` (TIMESTAMPTZ NOT NULL), `status`, `notes`, `related_trx_id` (FK `transactions.id` SET NULL) | `type IN ('BARANG', 'PINJAMAN_TUNAI')`; `status IN ('PENDING_APPROVAL', 'UNPAID', 'PARTIAL', 'PAID', 'REJECTED')` | `4` entri |
| **`payment_logs`** | `id` (TEXT PK), `debt_id` (FK `debts.id` CASCADE), `umkm_id` (FK `users.id` CASCADE), `amount_paid` (INT NOT NULL), `payment_method`, `notes`, `payment_date`, `created_at` | `payment_method IN ('CASH', 'QRIS', 'TRANSFER')` | `1` entri log |
| **`transactions`** | `id` (TEXT PK), `umkm_id` (FK `users.id` CASCADE), `customer_id` (FK `users.id` SET NULL), `customer_name`, `customer_phone`, `created_at`, `transaction_date`, `type`, `category`, `payment_method`, `payment_status`, `total_amount`, `shipping_cost` (INT DEFAULT 0), `courier`, `courier_service`, `shipping_address`, `snap_token`, `items` (JSONB NOT NULL), `debt_id` (FK `debts.id` SET NULL) | `type IN ('IN', 'OUT')`; `payment_method IN ('CASH', 'QRIS', 'CREDIT', 'ONLINE', 'TRANSFER')`; `payment_status IN ('PENDING', 'PAID', 'SETTLEMENT', 'UNPAID', 'EXPIRE', 'CANCEL', 'FAILED')` | `21` transaksi |

#### 3 Views Analitik (`database/warungppl_supabase.sql`)
1. **`view_piutang_jatuh_tempo`:** Menggabungkan `debts` dengan `users` untuk menghitung label `status_tempo` (`JATUH TEMPO`, `LUNAS`, `DICICIL`, `AKTIF`). *(Akses `anon` dicabut melalui `secure_rls_policies.sql`.)*
2. **`view_produk_kritis`:** Menampilkan daftar barang pada `products` dengan kondisi `p.stock <= p.min_stock` beserta `kekurangan_stok` dan label `status_stok` (`HABIS (Segera Kulakan)` / `MENIPIS (Perlu Restock)`).
3. **`view_ringkasan_umkm`:** Agregasi `total_produk`, `total_pemasukan`, `total_pengeluaran`, dan `total_piutang_aktif` per UMKM. *(Akses `anon` dicabut melalui `secure_rls_policies.sql`.)*

---

## Bab 6. Lampiran (Appendices)

### Appendix A: Glosarium Istilah
- **Wadira:** Akronim nama resmi aplikasi (*Warung Digital Madura*) untuk UMKM Warung Kelontong Ibu/Tante Helwiyah.
- **TWA (*Trusted Web Activity*):** Standar resmi Android untuk membungkus aplikasi web/PWA terverifikasi ke dalam file `.apk` menggunakan mesin Chrome Android dalam mode layar penuh.
- **Digital Asset Links (`assetlinks.json`):** Berkas JSON publik di `/.well-known/` yang mengikat domain HTTPS dengan `package_name` dan fingerprint SHA-256 sertifikat rilis APK.
- **Ilusi Laba:** Situasi ketika omset warung terlihat ramai tetapi kas di laci kosong akibat modal tertahan di stok berlebih (*overstock*) atau kasbon menunggak.
- **HPP / COGS:** Harga Pokok Penjualan (`cost_price` dikali kuantitas barang terjual) yang dikurangkan dari omset guna menghitung Laba Kotor dan Laba Bersih sesungguhnya.
- **SMA 3 Periode:** Peramalan kecepatan penjualan menggunakan rata-rata bergerak 3 blok minggu (21 hari terakhir).
- **Idempoten:** Sifat pemrosesan status pembayaran webhook sehingga notifikasi berulang dari Midtrans tidak pernah memotong stok barang lebih dari satu kali.
- **DoD (*Definition of Done*):** Kriteria penyelesaian standar tim yang harus dipenuhi agar setiap fitur dinyatakan selesai.

### Appendix B: Inventaris Lengkap Modul Kode Sumber
- **Autentikasi, Keamanan, & URL:** `src/lib/auth.ts`, `src/proxy.ts`, `src/lib/rate-limit.ts`, `src/lib/mail.ts`, `src/lib/url.ts`, `src/app/actions/auth.ts`, `src/app/api/auth/*`
- **Database Clients & Tipe:** `src/lib/supabase.ts`, `src/lib/mysql-client.ts`, `src/types/index.ts`, `src/types/bcryptjs.d.ts`, `database/warungppl_supabase.sql`, `database/secure_rls_policies.sql`, `database/warungppl_db.sql`
- **Operasional Penjual & Komputasi:** `src/app/actions/transaksi.ts`, `src/app/actions/stok.ts`, `src/app/actions/piutang.ts`, `src/lib/stock-algorithm.ts`, `src/lib/financial-analytics.ts`, `src/lib/ledger.ts`, `src/lib/product-utils.ts`, `src/lib/penagih.ts`
- **Kecerdasan Buatan (Gemini):** `src/lib/gemini.ts`, `src/lib/ai-transaction-parser.ts`, `src/lib/chat-product-match.ts`, `src/app/api/chat/route.ts`, `src/app/api/ai/parse-transaction/route.ts`, `src/app/api/customer/receipts/scan/route.ts`
- **Midtrans & Pesanan:** `src/lib/midtrans.ts`, `src/app/api/payment/checkout/route.ts`, `src/app/api/payment/status/route.ts`, `src/app/api/payment/notification/route.ts`, `src/app/api/orders/route.ts`
- **PWA, APK Verification, & Komponen UI:** `src/app/manifest.ts`, `public/sw.js`, `public/.well-known/assetlinks.json`, `src/components/pwa/*`, `src/components/admin/*`, `src/components/pembeli/*`, `src/components/penjual/*`, `src/components/ui/*`, `vercel.json`, `next.config.mjs`
- **Layanan Bot WhatsApp Lokal (Opsional):** `wa-server/index.js`, `wa-server/package.json`

### Appendix C: Dokumen Resmi di Repositori
1. Panduan & Checklist UAT Mitra (`TASK-80`): [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md)
2. Skenario Uji, Laporan Simulasi Lapangan, & Ringkasan JMeter (`TASK-81` & `TASK-119`): [`LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`](./LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md)
3. Buku Panduan Penggunaan Aplikasi (`TASK-120`): [`BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`](./BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md)
4. Matriks Validasi DoD & Panduan Sprint Review (`TASK-95`): [`VALIDASI_DOD_SPRINT_REVIEW.md`](./VALIDASI_DOD_SPRINT_REVIEW.md)
5. Lampiran D & E Terstruktur (`TASK-97`): [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md)
6. Panduan Cloud Hosting Vercel & PWA (`TASK-82`): [`DEPLOYMENT_PWA_GUIDE.md`](../DEPLOYMENT_PWA_GUIDE.md)
7. Laporan Pengujian Beban & Keamanan Apache JMeter `1.000` Sampel: [`jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md`](../jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md) (`jmeter/Wadira_Sprint4_Full_TestPlan.jmx`)

### Appendix D: Rekap Manajemen Proyek Agile (Sprint 1 s.d. Sprint 4)
*(Catatan detail per tanggal commit, log retrospektif lengkap, dan rekap seluruh backlog terdokumentasi di [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md).)*

1. **Statistik Kontribusi Git (`Okansyailendra/PPL`, 49+ Commit per 30 Nov 2026):**
   - `Okansyailendra` (Okan Wahyudi, `24-179`): `32` commit (`ffb58cf` s.d. `3942155`) — struktur inti, UI, keamanan SHA-512/RLS/rate-limit, Midtrans, kasbon approval, & manajemen integrasi.
   - `AinurRaftuzzaki` (Ainur Raftuzzaki): `10` commit (`704517e` s.d. `21c7b60`) — koneksi DB, algoritma stok SMA/Alert, `financial-analytics.ts`, AI text parser, & barcode system.
   - `zaidan` (Muhammad Zaidan Nabil Rafi, `24-068`): `7+` commit (`dac97f6` s.d. sekarang) — PWA & Vercel (`TASK-82`), OAuth HTTPS & Google login fix, hardening & UAT (`TASK-80`), Android TWA APK (`assetlinks.json`), laporan IEEE & DoD (`TASK-95`), laporan lapangan/usability & buku panduan (`TASK-81/119/120`), serta perapian Lampiran D–E (`TASK-97`).
   - Peran desain Figma/UI (`Izzul`, `Alin`) dan rencana QA/dokumentasi (`Nur Atiya Sukmawati / 24-138`) tercatat pada papan Jira `KELOMPOK_IDAN`.

2. **Ringkasan Rencana vs Realisasi per Sprint:**

| Sprint | Rentang Tanggal | Sasaran Utama | Hasil Nyata Terverifikasi | Status |
|---|---|---|---|---|
| **Sprint 1** | `2 – 11 Nov 2026` | Fondasi Next.js, DB Cloud, & Katalog/Penjual Dasar | Setup repo, integrasi awal Supabase/MySQL & Midtrans, halaman utama & API dasar | Selesai |
| **Sprint 2** | `12 – 19 Nov 2026` | Keamanan, Kasbon, Stok Alert, Checkout Lokal, & Parser AI | RLS Supabase, `bcrypt`, SHA-512, rate limiter, anti price tampering, delivery/pickup, reset password SMTP, & `/api/ai/parse-transaction` | Selesai |
| **Sprint 3** | `20 – 26 Nov 2026` | Analitik Laba Bersih, Barcode Scanner, Struk Termal, & Kasbon Approval | `financial-analytics.ts`, `@zxing/library`, pemisahan `SCAN_STRUK_PELANGGAN`, `PrintableReceiptPortal`, & persetujuan kasbon `PENDING_APPROVAL` | Selesai |
| **Sprint 4** | `27 – 30 Nov 2026` | Cloud Deployment, Android APK, UAT Mitra, Panduan, & Finalisasi IEEE/DoD (`TASK-128`) | PWA Vercel live (`TASK-82`), perbaikan pra-UAT (`TASK-80`), APK Android `wadira-warung.apk` + `assetlinks.json`, uji lapangan Ibu Helwiyah (`TASK-81/119`), Buku Panduan (`TASK-120`), SRS IEEE & DoD (`TASK-95`), & Lampiran D–E (`TASK-97`) | Selesai & Teruji |

### Appendix E: Tautan Artefak Proyek, Bukti UAT, Foto Warung, & Video Branding

| No | Artefak | Lokasi / Tautan / Keterangan |
|---|---|---|
| 1 | **Repositori Kode** | `https://github.com/Okansyailendra/PPL` |
| 2 | **Aplikasi Web / PWA Produksi** | `https://wadira-warung.vercel.app` (endpoint health `/api/health`, manifest `/manifest.webmanifest`, asset links `/.well-known/assetlinks.json`) |
| 3 | **APK Android TWA** | `wadira-warung.apk` (`app.vercel.wadira_warung.twa`, SHA-256 tervalidasi pada `public/.well-known/assetlinks.json`) |
| 4 | **Dokumentasi SRS, DoD, Panduan, UAT, & JMeter** | `docs/SRS_IEEE_830_WADIRA.md`, `docs/VALIDASI_DOD_SPRINT_REVIEW.md`, `docs/LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`, `docs/BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`, `docs/LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`, `UAT_CHECKLIST_TASK_80.md`, `DEPLOYMENT_PWA_GUIDE.md`, `jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md` |
| 5 | **Dokumentasi Foto Toko Warung** | [`public/images/foto_warung.jpeg`](../public/images/foto_warung.jpeg), [`public/images/foto_warung1.jpeg`](../public/images/foto_warung1.jpeg), plus slot lampiran foto lapangan/TTD basah pada [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md) |
| 6 | **Board Agile (Jira `KELOMPOK_IDAN`)** | `[Tempel URL Board Jira KELOMPOK_IDAN di sini sebelum unggah laporan akhir]` |
| 7 | **Workspace Discord/Slack Tim** | `[Tempel tautan Discord/Slack tim (#github-notif, #board-notif) di sini]` |
| 8 | **Video Iklan & Branding (YouTube 16:9)** | `[Tempel URL YouTube Video Branding tim di sini]` |
