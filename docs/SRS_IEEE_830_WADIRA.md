# Software Requirements Specification (SRS) — Standar IEEE 830
## Sistem Informasi Manajemen Operasional, Kasir POS, E-Commerce, & AI Copilot UMKM "Wadira — Warung Digital Madura"

**Kode Tugas Jira:** `TASK-95` (`[Zaidan] [PO-1] Finalisasi Laporan Requirement Standar IEEE (Bab 1–6) & Validasi Final DoD`)  
**Epic Induk:** `TASK-128` (*Deployment, UAT & Penyerahan*)  
**Mata Kuliah:** Proyek Perangkat Lunak (PPL) — Semester Ganjil 2026/2027  
**Dosen Pengampu:** Dra. Fifin Ayu Mufarroha, S.Kom., M.Kom.  
**Mitra UMKM:** Warung Kelontong Tante Helwiyah (`Toko Wadira`)  
**Repositori GitHub:** `https://github.com/Okansyailendra/PPL`  
**URL Aplikasi Produksi:** `https://wadira-warung.vercel.app`  

### Identitas Tim Pengembang (Kelompok `KELOMPOK_IDAN`)

| No | Anggota Tim | Peran Utama | Peran Sekunder | Akun / Referensi Kontribusi |
|---|---|---|---|---|
| 1 | **Muhammad Zaidan Nabil Rafi** (`24-068`) | **Product Owner (PO)** | **System Analyst** | `zaidan` (Jira PO, IEEE SRS, UAT, DoD & Sprint Review) |
| 2 | **Okan Wahyudi (`24-179`)** | **Scrum Master (SM)** | **DevOps & Integrator** | `Okansyailendra` (Repositori, Integrasi, Auth, Midtrans, Sync) |
| 3 | **Ainur Raftuzzaki** | **Backend Developer** | **API & Algorithm Specialist** | `AinurRaftuzzaki` (AI Parser, Analitik Finansial, Forecasting) |
| 4 | **Izzul** | **Frontend Developer** | **Client-Side Integrator** | Implementasi antarmuka etalase, keranjang, & alur checkout |
| 5 | **Alin** | **UI/UX Designer** | **Frontend Support** | Design System, antarmuka dashboard penjual, & struktur katalog |
| 6 | **Nur Atiya Sukmawati / Tia** (`24-138`) | **QA / Tester** | **Dokumentasi & Branding** | Pengujian fungsionalitas DoD, lampiran laporan, & video branding *(pelaksanaan lapangan `TASK-81`/`119`/`120` dibantu penuh oleh Zaidan karena berhalangan hadir)* |

---

### Riwayat Revisi Dokumen (Revision History)

| Versi | Tanggal | Deskripsi Perubahan | Penanggung Jawab |
|---|---|---|---|
| **1.0** | 25 Oktober 2026 (Pekan 9) | Draf awal SRS IEEE pada folder riset `markdown/SRS_IEEE_REQUIREMENTS.md` dengan cakupan umum e-commerce + RajaOngkir (`REQ-01` s.d. `REQ-14`). | Muhammad Zaidan Nabil Rafi (PO) |
| **2.0 (Final)** | 29 November 2026 (Sprint 4) | Finalisasi menyeluruh Bab 1–6 & Lampiran agar selaras 100% dengan arsitektur dan implementasi produksi **Wadira** (`Next.js 16.4.6`, `Supabase Cloud`, `Google OAuth 2.0`, `Midtrans Core API Sandbox`, `Gemini AI Copilot & OCR`, `ZXing Barcode`, `Kasbon Approval + WhatsApp`, `SMA 3 Periode + Analitik Laba Bersih`, `PWA`, & `Vercel`), serta penyesuaian pengantaran lokal warung (menggantikan API ekspedisi antarkota RajaOngkir). | Muhammad Zaidan Nabil Rafi (PO) |
| **2.1 (Pasca-UAT & APK)** | 30 November 2026 (Sprint 4) | Penambahan dukungan APK Android TWA (`app.vercel.wadira_warung.twa` + `public/.well-known/assetlinks.json`), pencatatan hasil uji coba lapangan bersama Ibu Helwiyah (`TASK-80`, `TASK-81`, `TASK-119`), dan integrasi tautan Buku Panduan Penggunaan (`TASK-120`). | Muhammad Zaidan Nabil Rafi (PO) |

---

## Bab 1. Pendahuluan (Introduction)

### 1.1 Tujuan (Purpose)
Dokumen *Software Requirements Specification* (SRS) ini mendefinisikan secara lengkap dan terverifikasi seluruh kebutuhan fungsional, antarmuka eksternal, kebutuhan non-fungsional, algoritma komputasional, dan aturan bisnis aplikasi **Wadira — Warung Digital Madura**. Dokumen versi 2.0 ini berfungsi sebagai acuan final validasi *Definition of Done* (DoD), pelaksanaan *User Acceptance Testing* (UAT) bersama mitra UMKM **Tante Helwiyah**, serta evaluasi akademik UAS mata kuliah Proyek Perangkat Lunak (PPL).

### 1.2 Konvensi Dokumen (Document Conventions)
- Kebutuhan fungsional diidentifikasi dengan kode unik `FR-xx` (menggantikan sekaligus memperluas kode awal `REQ-01` s.d. `REQ-14` pada draf v1.0).
- Kebutuhan non-fungsional diidentifikasi dengan kode `NFR-xx`.
- Tingkat prioritas menggunakan klasifikasi **MoSCoW**:
  - **Must Have (High):** Fitur wajib sesuai standar proyek PPL dan kebutuhan operasional kritis warung.
  - **Should Have (Medium):** Fitur operasional penting yang meningkatkan efisiensi kasir dan pelanggan.
  - **Could Have (Low):** Fitur tambahan penunjang kenyamanan pengguna.

### 1.3 Pembaca yang Dituju (Intended Audience)
1. **Dosen Pengampu & Evaluator PPL:** Sebagai dokumen rujukan resmi evaluasi kesesuaian standar IEEE 830, komponen komputasional, integrasi API, keamanan, dan jejak kolaborasi Agile.
2. **Mitra UMKM (Tante Helwiyah / Pengelola Toko Wadira):** Sebagai kontrak kesepahaman fungsional dalam sesi UAT (`TASK-80`) dan serah terima aplikasi (*Sprint Review*).
3. **Tim Pengembang & QA:** Sebagai acuan arsitektur, kontrak API, skema basis data, serta matriks verifikasi *Acceptance Criteria* & *DoD*.

### 1.4 Ruang Lingkup Produk (Product Scope)
**Wadira** adalah aplikasi web progresif (*Progressive Web App*) berbasis **Next.js App Router** yang menjembatani dua kebutuhan utama warung kelontong modern ("Warung Madura"):
1. **Portal Operasional Penjual (`/dashboard/penjual/*`):**
   - **Beranda & Arus Kas:** Ringkasan aset stok, piutang aktif, serta widget peringatan stok menipis (`WidgetStokMenipis`).
   - **Kasir POS & Transaksi (`/dashboard/penjual/transaksi`):** Pencatatan penjualan tunai (`CASH`), `QRIS`, dan kasbon (`CREDIT`), input kulakan (`RESTOCK`), pemindai barcode kamera/manual (`@zxing/library`), input kilat berbasis teks natural via AI Parser (`/api/ai/parse-transaction`), konfirmasi pesanan online, dan pencetakan struk termal (`PrintableReceiptPortal`).
   - **Buku Besar & Laporan Keuangan (`/dashboard/penjual/laporan`):** Kalkulasi otomatis Omset Kotor, Harga Pokok Penjualan (HPP/COGS), Laba Kotor, Beban Operasional, Laba Bersih, Margin Keuntungan, dan Arus Kas Riil (mengeliminasi "ilusi laba").
   - **Copilot AI Chat (`/dashboard/penjual/chat`):** Asisten percakapan berbasis Google Gemini dengan *Function Calling* untuk mencatat penjualan (`kurangi_stok`), mencatat bon (`catat_kasbon`), serta tanya jawab kondisi stok & strategi toko.
   - **Buku Piutang & Kasbon (`/dashboard/penjual/piutang`):** Pengelolaan status persetujuan kasbon pelanggan online (`PENDING_APPROVAL` → `UNPAID` / `REJECTED`), pencatatan cicilan/pelunasan (`payment_logs`), riwayat bayar, serta pengiriman tagihan sopan via WhatsApp (`wa.me` & integrasi opsional bot `wa-server`).
   - **Stok & Restock (`/dashboard/penjual/stok`):** CRUD barang & kategori, barcode scanner, dan rekomendasi kulakan cerdas berbasis **Simple Moving Average (SMA 3 Periode)** + **Rule-Based Alert**.
2. **Etalase & Portal Pelanggan (`/` & `/dashboard/pelanggan/*`):**
   - **Landing Page Profil Warung (`/`):** Informasi produk sembako, layanan PPOB/pulsa/listrik/PDAM, lokasi, jam operasional, dan tombol aksi cepat.
   - **Etalase Belanja (`/dashboard/pelanggan`, `/katalog`, `/kasir`):** Pencarian produk, filter kategori/ketersediaan stok, halaman detail variasi produk (`/dashboard/pelanggan/produk/[id]`), serta keranjang interaktif (`CartDrawer`).
   - **Checkout Pelanggan:** Pilihan ambil di warung (*pickup*) atau antar ke rumah (*delivery*) dengan metode **Tunai** (khusus ambil di warung), **QRIS / Virtual Account BCA-BNI-BRI via Midtrans Core API Sandbox**, maupun pengajuan **Kasbon** berbasis persetujuan kasir.
   - **Kasbon Pelanggan (`/dashboard/pelanggan/kasbon`) & Struk Digital + AI Scan Struk (`/dashboard/pelanggan/struk`):** Pelacakan status utang/cicilan pelanggan dan pemindaian foto struk belanja fisik dengan Gemini Vision OCR (disimpan terpisah sebagai kategori `SCAN_STRUK_PELANGGAN`).

### 1.5 Perubahan Ruang Lingkup dari Draf v1.0 ke v2.0
Pada draf v1.0 (`Pekan 9`), direncanakan penggunaan API RajaOngkir untuk ongkos kirim ekspedisi antarkota. Selama diskusi kebutuhan bersama mitra warung kelontong lokal dan sprint pengembangan, arsitektur berkembang sebagai berikut:
- Pengiriman logistik antarkota (RajaOngkir) digantikan dengan layanan **Ambil di Warung** atau **Antar Lokal Sekitar Warung** (`shipping_cost: 0`), yang jauh lebih relevan dengan pola belanja pelanggan warung kelontong.
- Cakupan sistem diperluas dengan fitur **Kasir POS Offline-ready (PWA)**, **Pembukuan HPP & Laba Bersih**, **Google Gemini AI Copilot & OCR Struk**, **Kasbon + WhatsApp Reminder**, serta **Pemindai Barcode Kamera**.
- Sesuai keputusan konsolidasi Sprint 4, foto produk pada kartu etalase disederhanakan demi kecepatan muat (`commit 3942155`), dan registrasi mandiri (`/register`) dialihkan ke login terkelola (`/login`) berbasis Google OAuth (`commit 2bb8df0` & `0cbdc68`).

### 1.6 Referensi (References)
1. IEEE Std 830-1998, *IEEE Recommended Practice for Software Requirements Specifications*.
2. Dokumentasi Resmi Next.js 16 App Router & Web App Manifest (`https://nextjs.org/docs`).
3. Dokumentasi Resmi Supabase PostgreSQL & Row Level Security (`https://supabase.com/docs`).
4. Dokumentasi Resmi Midtrans Core API Sandbox (`https://docs.midtrans.com`).
5. Dokumentasi Resmi Google Gemini API (`https://ai.google.dev/gemini-api/docs`).
6. Draf Awal Proyek & Backlog: `markdown/SRS_IEEE_REQUIREMENTS.md`, `markdown/PRODUCT_BACKLOG.md`, `markdown/STAKEHOLDER_DAN_ROLE.md`.

---

## Bab 2. Deskripsi Umum (Overall Description)

### 2.1 Perspektif Produk (Product Perspective)
**Wadira** merupakan sistem aplikasi web *full-stack* terpadu (monolit modular pada Next.js 16) yang memisahkan rendering antarmuka klien (*App Router Client/Server Components*), logika bisnis server (*Server Actions* & *Route Handlers*), penyimpanan basis data cloud (**Supabase PostgreSQL**), dan layanan eksternal (**Google OAuth 2.0**, **Midtrans Core API Sandbox**, **Google Gemini API**, serta opsional **Baileys WhatsApp Server**).

```mermaid
flowchart LR
    U1["Pelanggan (HP / Desktop)"] -->|HTTPS + Cookie HMAC| NEXT["Next.js 16 App & API Server (Vercel)"]
    U2["Penjual / Kasir (PWA / Web)"] -->|HTTPS + Cookie HMAC| NEXT
    NEXT -->|Service Role Key| DB["Supabase Cloud PostgreSQL + RLS"]
    NEXT -->|OAuth 2.0 Code Flow| GOOG["Google Identity OAuth"]
    NEXT -->|Core API Charge & Webhook SHA-512| MID["Midtrans Sandbox"]
    NEXT -->|Chat Function Call, Parser, OCR| GEM["Google Gemini API"]
    U2 -->|Deep Link wa.me| WA["WhatsApp Pelanggan"]
    NEXT -.->|Opsional Local x-api-key| WABOT["wa-server (Baileys)"]
```

### 2.2 Fungsi Produk (Product Functions)
1. **Autentikasi & Kontrol Akses Berbasis Peran:** Masuk menggunakan Google OAuth 2.0 (`penjual`/`admin` diarahkan ke `/dashboard/penjual`, sedangkan `pelanggan` diarahkan ke `/dashboard/pelanggan`), dilengkapi verifikasi cookie HMAC-SHA256 pada Edge/Node proxy.
2. **Manajemen Katalog, Kategori, & Barcode Inventaris:** Pengelolaan 10 kategori dan stok barang warung beserta harga jual (`price`), harga modal (`cost_price`), stok minimal (`min_stock`), serta pemindaian barcode kamera/manual.
3. **Kasir POS & Pemrosesan Transaksi:** Pencatatan transaksi masuk (`PENJUALAN`) dan pengeluaran kulakan (`KULAKAN`), dukungan AI Text Parser, pembayaran tunai/QRIS/kasbon, dan cetak struk termal.
4. **Etalase Belanja & Pembayaran Digital Midtrans:** Keranjang belanja pelanggan dengan validasi harga resmi server-side (*anti price tampering*), charge QRIS & Virtual Account (BCA, BNI, BRI), serta sinkronisasi status via polling `/api/payment/status` maupun webhook `/api/payment/notification`.
5. **Manajemen Kasbon, Persetujuan, & Penagihan WhatsApp:** Pengajuan kasbon online berstatus `PENDING_APPROVAL`, persetujuan/penolakan oleh kasir, pencatatan cicilan (`payment_logs`), penghitungan hari telat, dan generator pesan penagihan sopan via `wa.me`.
6. **Komponen Komputasional & Analitik Laba:** Peramalan stok *Simple Moving Average* 3 periode, klasifikasi alert (`CRITICAL`, `LOW`, `SAFE`, `OVERSTOCKED`), saran kuantitas kulakan, serta laporan laba rugi bersih & arus kas riil.
7. **Asisten AI Copilot & Pemindai Struk OCR:** Pencatatan penjualan & kasbon lewat obrolan bahasa alami, serta OCR foto struk belanja fisik pelanggan.
8. **Instalasi PWA & Ketahanan Offline Dasar:** Manifest web, ikon adaptif/maskable, *Service Worker* untuk aset statis, serta halaman `/offline`.

### 2.3 Golongan Pengguna dan Karakteristiknya (User Classes)

| Golongan Pengguna | Peran di Sistem (`users.role`) | Karakteristik & Kebutuhan Utama |
|---|---|---|
| **Pemilik / Kasir Warung** | `penjual` / `admin` | Mengoperasikan warung harian via HP Android atau laptop; membutuhkan antarmuka cepat, bebas istilah akuntansi rumit, bisa scan barcode, memantau stok menipis, dan menagih kasbon dengan sopan. |
| **Pelanggan Tetap / Pembeli** | `pelanggan` | Warga sekitar warung yang memesan sembako/PPOB dari rumah; membutuhkan daftar harga jelas, bayar mudah via QRIS/VA/Tunai, serta transparansi riwayat struk dan kasbon pribadi. |
| **Pengunjung Publik** | *(Anonim)* | Dapat melihat halaman informasi toko (`/`), katalog publik (`/katalog`), dan halaman login (`/login`), namun wajib login untuk bertransaksi atau mengakses dashboard. |

### 2.4 Lingkungan Operasi (Operating Environment)
- **Klien / Browser:** Google Chrome (Android & Desktop), Safari iOS, Microsoft Edge, dan Firefox modern dengan dukungan Service Worker dan `MediaDevices.getUserMedia` (untuk kamera barcode scanner).
- **Runtime Server:** Node.js & Next.js `16.4.6` (`React 19.2.8`) yang di-host di platform serverless **Vercel** (`https://wadira-warung.vercel.app`).
- **Basis Data:** PostgreSQL pada **Supabase Cloud** (`warungppl_supabase.sql` + `secure_rls_policies.sql`), dengan opsi skema lokal MariaDB/MySQL (`warungppl_db.sql`).
- **Variabel Lingkungan Rahasia:** Dikelola melalui `.env.local` (lokal) dan *Vercel Environment Variables* (produksi).

### 2.5 Batasan Desain dan Implementasi (Constraints)
1. **Mode Sandbox Payment Gateway:** `MIDTRANS_IS_PRODUCTION=false` menggunakan kredensial Sandbox Midtrans sehingga tidak melibatkan uang riil selama evaluasi.
2. **Keamanan Kredensial & Kebijakan RLS:** Tabel sensitif (`users`, `debts`, `payment_logs`, `transactions`) dilindungi RLS tanpa kebijakan tulis/baca untuk `anon`; operasi server backend mengakses database lewat `SUPABASE_SERVICE_ROLE_KEY`.
3. **Ketersediaan AI & Kuota API:** Fitur Copilot Chat, Parser Transaksi AI, dan Scan Struk bergantung pada kuota kunci `GEMINI_API_KEY` (dengan fallback daftar model Gemini dan *heuristic rule fallback* khusus parser transaksi).
4. **Ketergantungan Redirect URI OAuth:** Domain produksi `https://wadira-warung.vercel.app/api/auth/callback/google` wajib terdaftar di Google Cloud Console agar login Google di domain publik tidak mengalami `redirect_uri_mismatch`.
5. **Single-Store Consolidated Seller Context:** Pada `src/lib/auth.ts` (`mapAuthorizedUser`), seluruh akun ber-role `penjual`/`admin` dipetakan ke ID toko utama `WADIRA_STORE_ID` (`a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11`) agar staf/pemilik mengelola satu inventaris warung yang sama secara sinkron.

### 2.6 Asumsi dan Ketergantungan (Assumptions & Dependencies)
1. Layanan pihak ketiga (Supabase Cloud, Google OAuth, Midtrans Sandbox, dan Google Gemini API) dalam kondisi tersedia.
2. Perangkat HP kasir memiliki akses internet (minimal jaringan seluler/Wi-Fi warung) untuk sinkronisasi stok dan transaksi real-time.
3. Layanan bot otomatis lokal `wa-server` bersifat opsional (dijalankan lokal dengan WhatsApp Baileys dan `WA_API_KEY`); penagihan WA utama pada cloud bekerja universal melalui deep link resmi `https://wa.me/...`.

---

## Bab 3. Kebutuhan Antarmuka Eksternal (External Interface Requirements)

### 3.1 Antarmuka Pengguna (User Interfaces)

| Rute Halaman | Pengakses | Komponen & Fungsi Antarmuka Utama |
|---|---|---|
| `/` | Publik | Halaman profil resmi **Wadira**: status buka toko, ringkasan sembako & PPOB, keunggulan, 3 langkah pesan, peta lokasi, dan CTA menuju `/katalog` atau `/login`. |
| `/login` | Publik | Login bersih berbasis tombol **Lanjutkan dengan Google**, pesan error/session expired informatif, dan tombol **Pasang Pintasan Aplikasi di Layar HP (PWA)** (`InstallPwaButton`). |
| `/forgot-password`, `/reset-password` | Publik | Alur pemulihan kata sandi melalui email SMTP (`RESET_TOKEN_SECRET`). |
| `/dashboard/penjual` | Penjual/Admin | **Beranda & Arus Kas**: total nilai stok, jumlah piutang belum lunas, daftar peringatan stok kritis (`WidgetStokMenipis`), dan tautan aksi cepat ke Kasir/Chat AI. |
| `/dashboard/penjual/transaksi` | Penjual/Admin | **Kasir & Transaksi (`TransaksiClient`)**: keranjang kasir POS, pencarian/scan barcode, input AI teks kilat, pemilihan Tunai/QRIS/Kasbon, mode Kulakan, konfirmasi pesanan online pending, serta cetak struk & kirim struk WA. |
| `/dashboard/penjual/stok` | Penjual/Admin | **Stok & Restock (`StokClient`)**: daftar inventaris, modal tambah/edit barang, kelola kategori, pemindai barcode kamera/manual, dan indikator rekomendasi restock (`SMA 3 Periode`). |
| `/dashboard/penjual/piutang` | Penjual/Admin | **Buku Piutang & Kasbon (`PiutangClient`)**: filter tab status (`PENDING_APPROVAL`, `UNPAID`, `PARTIAL`, `PAID`, `REJECTED`), tombol Setujui/Tolak kasbon checkout, modal catat cicilan (`PayDebtModal`), riwayat log pembayaran (`PaymentLogsModal`), dan modal preview **Tagih WA** dengan validasi nomor HP. |
| `/dashboard/penjual/laporan` | Penjual/Admin | **Buku Besar & Laporan (`LaporanClient`)**: ringkasan Omset, HPP, Laba Kotor, Laba Bersih, Arus Kas, tren harian, produk terlaris, dan daftar mutasi transaksi (mengecualikan `SCAN_STRUK_PELANGGAN`). |
| `/dashboard/penjual/chat` | Penjual/Admin | **Copilot AI Chat**: jendela obrolan AI bergaya chat, riwayat lokal, dan 4 kartu prompt cepat (**Catat Penjualan Kilat**, **Analisis Produk**, **Template Tagih Kasbon**, **Promo & Diskon**). |
| `/dashboard/pelanggan` (`/katalog`, `/kasir`) | Pelanggan / Publik | **Etalase Belanja**: HeroBanner, SearchBar, CategorySidebar, filter stok, ProductGrid, tombol keranjang (`CartDrawer`) dan modal bayar `MidtransPaymentModal`. |
| `/dashboard/pelanggan/produk/[id]` | Pelanggan / Publik | Halaman rincian produk & varian unit pembelian (`ProductVariant`). |
| `/dashboard/pelanggan/kasbon` | Pelanggan | Daftar tagihan kasbon pribadi (menunggu persetujuan, aktif, lunas, ditolak) dan histori cicilan (`payment_logs`). |
| `/dashboard/pelanggan/struk` | Pelanggan | Dua tab struk: **Struk Scan Foto (AI OCR)** dengan upload/kamera + edit manual, dan **Struk Belanja Digital** lengkap dengan tampilan cetak (`CustomerReceiptView`) dan kirim ke WA. |
| `/offline` | Publik (PWA) | Halaman fallback saat Service Worker mendeteksi koneksi internet terputus. |

### 3.2 Antarmuka Perangkat Lunak / REST API (Software Interfaces)

| Kelompok Endpoint | Rute & Metode HTTP | Akses / Keamanan | Fungsi Utama |
|---|---|---|---|
| **Healthcheck** | `GET /api/health` | Publik | Memeriksa konektivitas aplikasi & latensi kueri tabel `products` di Supabase. |
| **Autentikasi** | `GET /api/auth/google`, `GET /api/auth/callback/google`, `GET /api/auth/session`, `POST /api/auth/logout` | Publik / Cookie | Alur Google OAuth 2.0, pembacaan sesi aktif, dan penghapusan cookie sesi. |
| **Katalog Publik** | `GET /api/catalog`, `GET /api/catalog/[id]` | Publik (tanpa `cost_price`) | Mengambil daftar produk & kategori etalase aman tanpa mengekspos harga modal toko. |
| **Inventaris & Kategori** | `GET/POST/PUT/DELETE /api/products`, `GET/PUT/DELETE /api/products/[id]`, `GET/POST/PUT/DELETE /api/categories`, `GET/PUT/DELETE /api/categories/[id]` | Penjual/Admin (`requireSellerApi`) | Manajemen master barang dan kategori toko. |
| **Transaksi & Pesanan** | `GET/POST /api/transactions`, `POST /api/orders` | Terautentikasi (`orders`: user, `transactions`: penjual) | Pembuatan pesanan pelanggan (Tunai, QRIS, Kasbon `PENDING_APPROVAL`) serta mutasi kasir. |
| **Piutang & Cicilan** | `GET/POST /api/debts`, `GET/POST /api/debts/[id]/pay` | Penjual/Admin | Pencatatan piutang, riwayat log, dan pembayaran cicilan otomatis ke `payment_logs` + `transactions`. |
| **Midtrans Payment** | `POST /api/payment/checkout`, `GET /api/payment/status`, `POST /api/payment/notification` | `checkout/status`: Login; `notification`: Verifikasi SHA-512 | Charge QRIS/VA ke Midtrans Core API dengan validasi harga server-side dan sinkronisasi status + pemotongan stok idempoten saat `SETTLEMENT`. |
| **AI & Forecasting** | `POST /api/chat`, `GET/POST /api/ai/parse-transaction`, `GET /api/inventory/forecast`, `GET /api/reports/financial-summary` | Penjual/Admin (`requireSellerApi` + Rate Limit) | Copilot AI function calling, parser transaksi teks AI, peramalan stok SMA 3 periode, dan ringkasan finansial laba bersih. |
| **Portal Pelanggan** | `GET /api/customer/debts`, `GET /api/customer/transactions`, `POST /api/customer/update-phone`, `POST /api/customer/receipts/scan`, `GET/POST /api/customer/receipts`, `DELETE /api/customer/receipts/[id]` | Pelanggan Login (`getCurrentUser` + Rate Limit) | Akses riwayat kasbon/transaksi pribadi serta pemindaian OCR, penyimpanan, dan penghapusan struk belanja pelanggan. |

### 3.3 Antarmuka Perangkat Keras & Komunikasi (Hardware & Communications)
- **Kamera Perangkat (Mobile/Laptop):** Diakses via browser *MediaDevices API* dengan header izin `Permissions-Policy: camera=(self), microphone=(self), geolocation=()` pada `next.config.mjs`, digunakan oleh pustaka `@zxing/library` untuk membaca barcode produk dan oleh input kamera foto struk pelanggan.
- **Protokol Komunikasi:** Seluruh pertukaran data web dan API pihak ketiga berlangsung melalui HTTPS dengan header keamanan (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`).
- **Antarmuka WhatsApp:** Komunikasi penagihan kasbon, struk, dan pesanan menggunakan tautan universal `https://wa.me/<62xxx>?text=<encoded>` dan opsional endpoint Express lokal `POST http://127.0.0.1:3001/send-message` berproteksi header `x-api-key`.

---

## Bab 4. Fitur Sistem & Kebutuhan Fungsional (System Features)

### 4.1 Autentikasi Terpusat & Otorisasi Peran
- **Prioritas:** Must Have (`FR-01` s.d. `FR-03`)
- **Stimulus/Respons:** Pengguna menekan **Lanjutkan dengan Google** → browser diarahkan ke OAuth Google → callback memverifikasi user di tabel `users`, menyinkronkan profil/role, menandatangani token sesi HMAC-SHA256 ke cookie `userSession`, lalu mengarahkan penjual ke `/dashboard/penjual` atau pelanggan ke `/dashboard/pelanggan`.
- **Kebutuhan Fungsional:**
  - `FR-01`: Sistem harus menyediakan login Google OAuth 2.0 dengan penandatanganan sesi cookie HTTP-only berbasis HMAC-SHA256 (`signSessionToken` & `verifySessionToken`).
  - `FR-02`: `src/proxy.ts` wajib memproteksi seluruh rute `/dashboard/penjual/*` dari pengguna anonim maupun ber-role `pelanggan`, serta memperpanjang masa aktif sesi (*sliding session* 5 hari).
  - `FR-03`: Halaman `/register` mengarahkan pengunjung ke `/login` untuk mencegah pembuatan akun penjual ilegal secara publik.

### 4.2 Manajemen Produk, Kategori, & Pemindai Barcode
- **Prioritas:** Must Have (`FR-04` s.d. `FR-07`)
- **Kebutuhan Fungsional:**
  - `FR-04`: Penjual dapat melakukan tambah, ubah, dan hapus produk beserta `name`, `category_id`, `price`, `cost_price`, `stock`, `min_stock`, dan `unit` melalui server actions (`src/app/actions/stok.ts`).
  - `FR-05`: Penjual dapat mengelola daftar kategori produk (`categories`) secara dinamis.
  - `FR-06`: Sistem menyediakan pemindai barcode via kamera (`@zxing/library`) dengan mekanisme fallback constraints (`facingMode: { ideal: 'environment' }` → `{ video: true }`) dan opsi input kode manual pada halaman Stok maupun Kasir POS.
  - `FR-07`: Sistem mencegah nilai stok negatif (`Math.max(0, ...)`) dan menyembunyikan atribut `cost_price` dari endpoint katalog publik (`/api/catalog`).

### 4.3 Etalase Pelanggan, Keranjang, & Checkout Lokal
- **Prioritas:** Must Have (`FR-08` s.d. `FR-11`)
- **Kebutuhan Fungsional:**
  - `FR-08`: Pelanggan dapat mencari produk berdasarkan nama/kategori dan memfilter ketersediaan stok (`all`, `in_stock`, `low_stock`) pada `/dashboard/pelanggan` atau `/katalog`.
  - `FR-09`: Keranjang (`CartDrawer`) mendukung penambahan/pengurangan item sesuai batas stok tersedia, pemilihan varian produk, serta pemilihan pengantaran (**Ambil di Warung** atau **Antar ke Rumah** dengan ongkos kirim lokal `Rp 0`).
  - `FR-10`: Pelanggan wajib login terlebih dahulu sebelum melakukan submit pesanan (`/api/orders` atau `/api/payment/checkout`).
  - `FR-11`: Server wajib melakukan verifikasi harga resmi produk langsung dari database (`resolveOfficialOrderPrice`) untuk mencegah manipulasi harga sisi klien (*anti price tampering*).

### 4.4 Pembayaran Digital Midtrans & Sinkronisasi Webhook
- **Prioritas:** Must Have (`FR-12` s.d. `FR-14`)
- **Kebutuhan Fungsional:**
  - `FR-12`: Endpoint `POST /api/payment/checkout` menghasilkan tagihan melalui Midtrans Core API Sandbox untuk kanal `qris`, `bca_va`, `bni_va`, dan `bri_va`, lalu menampilkan instruksi QR/VA pada `MidtransPaymentModal`.
  - `FR-13`: Endpoint `POST /api/payment/notification` wajib memverifikasi tanda tangan SHA-512 Midtrans (`verifyMidtransSignature`) dan kesesuaian `gross_amount` dengan `total_amount` pesanan sebelum mengubah status.
  - `FR-14`: Saat status pembayaran menjadi `SETTLEMENT` (baik via webhook maupun sinkronisasi `GET /api/payment/status`), sistem memperbarui `payment_status` dan memotong stok produk secara idempoten (tidak memotong stok dua kali).

### 4.5 Kasir POS, Pencatatan Kulakan, & Cetak Struk
- **Prioritas:** Must Have (`FR-15` s.d. `FR-18`)
- **Kebutuhan Fungsional:**
  - `FR-15`: Penjual dapat memproses transaksi kasir POS (`createSaleTransaction`) untuk metode `CASH`, `QRIS`, dan `CREDIT` (langsung mencatat entri ke `debts` beserta `related_trx_id`), serta mencatat pengeluaran kulakan stok (`createRestockTransaction`).
  - `FR-16`: Penjual dapat meninjau dan mengonfirmasi status pembayaran pesanan online pelanggan yang berstatus `PENDING` (`confirmTransactionPayment`).
  - `FR-17`: Kasir dapat mengetik kalimat transaksi singkat di antarmuka POS yang diparsing otomatis melalui `/api/ai/parse-transaction` menjadi item keranjang.
  - `FR-18`: Sistem menyediakan tampilan cetak struk termal (`PrintableReceiptPortal`) dan tombol kirim ringkasan struk ke WhatsApp pelanggan.

### 4.6 Buku Piutang, Persetujuan Kasbon, & Penagihan WhatsApp
- **Prioritas:** Must Have (`FR-19` s.d. `FR-22`)
- **Kebutuhan Fungsional:**
  - `FR-19`: Pengajuan kasbon pelanggan dari checkout disimpan dengan status `PENDING_APPROVAL` tanpa memotong stok terlebih dahulu; stok hanya berkurang ketika kasir menekan **Setujui**.
  - `FR-20`: Penjual dapat mencatat kasbon manual (`BARANG` atau `PINJAMAN_TUNAI`), mengedit nominal/jatuh tempo, mencatat cicilan sebagian (`PARTIAL`) maupun lunas (`PAID`) yang terekam otomatis di `payment_logs` serta pemasukan `transactions`.
  - `FR-21`: Sistem menyediakan pembuat pesan penagihan WhatsApp sopan (`buatPesanTagih`) yang menyesuaikan sapaan (`formatSapaanPelanggan`) dan lama keterlambatan (`hitungHariTelat`).
  - `FR-22`: Modal preview **Tagih WA** wajib memvalidasi kelayakan nomor telepon (`normalisasiNomor`, min. 10 digit) sebelum membuka tautan `wa.me` dan mencatat tanggal penagihan terakhir.

### 4.7 Komponen Komputasional & Analitik Finansial
- **Prioritas:** Must Have (`FR-23` s.d. `FR-26`)
- **Kebutuhan Fungsional:**
  - `FR-23 (Rule-Based Restock Alert)`: Pada `evaluateRestockRule` (`src/lib/stock-algorithm.ts`), sistem mengklasifikasikan setiap produk menjadi:
    - `CRITICAL`: jika `stock === 0`, `stock <= 2`, atau `runoutDays <= 2`.
    - `LOW`: jika `stock <= min_stock` atau `runoutDays <= leadTimeDays + 2` (default `leadTimeDays = 3`).
    - `OVERSTOCKED`: jika `stock > min_stock * 6`.
    - `SAFE`: kondisi lainnya.
  - `FR-24 (Simple Moving Average 3 Periode)`: Sistem mengekstrak jumlah terjual pada 3 blok 7 hari terakhir (21 hari) dari transaksi penjualan terkonfirmasi (`extractProductSalesPeriods`) dan menghitung rata-rata per periode:
    $$\text{SMA}_3 = \frac{X_{t-1} + X_{t-2} + X_{t-3}}{3}, \quad \text{dailyVelocity} = \max\left(0.1,\ \frac{\text{SMA}_3}{7}\right), \quad \text{runoutDays} = \text{round}\left(\frac{\text{stock}}{\text{dailyVelocity}}\right)$$
    Serta menghitung saran kuantitas kulakan berdasarkan kebutuhan selama masa tunggu (*lead time demand*) + *safety stock*.
  - `FR-25 (Analitik Laba Bersih & Arus Kas Riil)`: `generateFinancialSummary` mengagregasi omset (`gross_revenue`), HPP item (`cogs`, memakai `cost_price` snapshot atau katalog produk), Laba Kotor, Beban Operasional (`type = 'OUT'`), Laba Bersih (`net_profit`), serta membedakan **Arus Kas Masuk Nyata** (`CASH` + `QRIS` + pelunasan piutang) dari piutang `CREDIT` yang belum tertagih.
  - `FR-26`: Transaksi ber-kategori `SCAN_STRUK_PELANGGAN` wajib dikecualikan dari laporan penjualan, analitik finansial, dan peramalan stok penjual agar pembukuan warung tetap akurat.

### 4.8 Asisten Copilot AI, Scan Struk Pelanggan, & PWA
- **Prioritas:** Must Have (`FR-27` s.d. `FR-30`)
- **Kebutuhan Fungsional:**
  - `FR-27`: Penjual dapat berinteraksi dengan **Copilot AI Chat** (`/api/chat`) untuk menanyakan stok/produk dan mengeksekusi alat fungsi `kurangi_stok` (dengan pencocokan nama parsial `findBestMatchingProduct`) serta `catat_kasbon` (mengisi `remaining_amount` penuh).
  - `FR-28`: Pelanggan dapat memantau tagihan kasbon pribadi (`/dashboard/pelanggan/kasbon`), melihat struk belanja digital, dan memindai foto struk belanja fisik melalui `/api/customer/receipts/scan` berbasis Gemini Vision JSON OCR.
  - `FR-29`: Aplikasi menyediakan Web App Manifest (`/manifest.webmanifest`), Service Worker (`/sw.js`), halaman `/offline`, ikon `192x192` & `512x512` (*any* & *maskable*), serta tombol instalasi PWA pada halaman login dan header dashboard.
  - `FR-30`: Aplikasi menyediakan endpoint `/api/health` untuk memverifikasi status runtime dan koneksi database pasca-deploy di Vercel.

---

## Bab 5. Kebutuhan Non-Fungsional & Skema Data (Other Nonfunctional Requirements)

### 5.1 Kebutuhan Performa (Performance Requirements)
- `NFR-01`: Pemanggilan endpoint internal & rendering etalase publik harus efisien dengan pembatasan kueri terindeks dan *cache-control* terarah (`public/sw.js` hanya men-cache aset statis sementara API selalu *network-first*).
- `NFR-02`: Pemanggilan model Gemini AI memiliki mekanisme fallback otomatis berurutan (`CANDIDATE_MODELS` di `src/lib/gemini.ts`), dan parser transaksi POS dilengkapi fallback aturan heuristik lokal apabila layanan LLM tidak tersedia.

### 5.2 Kebutuhan Keamanan (Security Requirements)
- `NFR-03 (Perlindungan Kredensial & RLS)`: File `.env` / `.env.local` wajib terdaftar di `.gitignore`. Tabel privat (`users`, `debts`, `payment_logs`, `transactions`) terlindung RLS tanpa izin akses publik `anon` (`database/secure_rls_policies.sql`) dan diakses server menggunakan `SUPABASE_SERVICE_ROLE_KEY`.
- `NFR-04 (Keamanan Sesi & Otorisasi API)`: Token sesi ditandatangani dengan `HMAC-SHA256` + `SESSION_SECRET` dan diverifikasi dengan pembandingan konstan `crypto.timingSafeEqual`. Seluruh API penjual wajib memanggil `requireSellerApi` (`401` untuk anonim, `403` untuk role `pelanggan`).
- `NFR-05 (Rate Limiting & Anti-Tampering)`: Endpoint sensitif (`checkout`, `orders`, `chat`, `parse-transaction`, `customer-receipt-scan`, `login`, `forgot-password`) dilindungi pembatasan laju permintaan (`applyRateLimit` di `src/lib/rate-limit.ts`). Checkout memvalidasi harga resmi produk dari database dan webhook Midtrans memverifikasi hash SHA-512 serta `gross_amount`.
- `NFR-06 (HTTP Security Headers)`: `next.config.mjs` menerapkan header `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Permissions-Policy: camera=(self), microphone=(self), geolocation=()`.

### 5.3 Atribut Kualitas Perangkat Lunak (Software Quality Attributes)
- **Usability:** Antarmuka responsif untuk layar ponsel kasir (PWA) maupun desktop kasir/admin, menggunakan ikon vektor bersih (`lucide-react`), Bahasa Indonesia sehari-hari, serta tombol sentuh besar.
- **Maintainability:** Pemisahan jelas antara UI (`src/components`, `src/app/dashboard`), Server Actions (`src/app/actions`), API Route Handlers (`src/app/api`), dan domain helpers (`src/lib`).
- **Reliability & Consistency:** Pembayaran Midtrans berjalan idempoten saat menerima notifikasi ulang, pemotongan stok kasbon menunggu persetujuan kasir, dan pembaruan stok melakukan validasi kecukupan jumlah terlebih dahulu.

### 5.4 Aturan Bisnis & Skema Basis Data (Business Rules & Database Model)
Berdasarkan `database/warungppl_supabase.sql`, skema PostgreSQL terdiri atas **6 tabel inti** dan **3 view analitik**:
1. **`users`**: Menyimpan akun `penjual`, `pelanggan`, dan `admin` (`id`, `email`, `password`, `store_name`, `owner_name`, `phone_number`, `role`, `avatar_url`, `google_id`, `address`, `created_at`).
2. **`categories`**: Kategori etalase per `umkm_id` (10 kategori baku warung).
3. **`products`**: Master inventaris (`umkm_id`, `category_id`, `category`, `name`, `price`, `cost_price`, `stock`, `min_stock`, `unit`).
4. **`debts`**: Buku piutang/kasbon (`umkm_id`, `customer_name`, `customer_phone`, `amount`, `paid_amount`, `remaining_amount`, `type` [`BARANG`/`PINJAMAN_TUNAI`], `due_date`, `status` [`PENDING_APPROVAL`/`UNPAID`/`PARTIAL`/`PAID`/`REJECTED`], `notes`, `related_trx_id`).
5. **`payment_logs`**: Riwayat cicilan/pelunasan per `debt_id` (`amount_paid`, `payment_method`, `notes`, `payment_date`).
6. **`transactions`**: Buku besar mutasi (`umkm_id`, `customer_id`, `type` [`IN`/`OUT`], `category` [`PENJUALAN`/`KULAKAN`/`PESANAN_ONLINE`/`CICILAN_KASBON`/`PELUNASAN_KASBON`/`SCAN_STRUK_PELANGGAN`], `payment_method` [`CASH`/`QRIS`/`CREDIT`/`ONLINE`/`TRANSFER`], `payment_status`, `total_amount`, `items` [JSONB], `debt_id`, `transaction_date`).
7. **Analytical Views:** `view_piutang_jatuh_tempo`, `view_produk_kritis`, dan `view_ringkasan_umkm`.

---

## Bab 6. Lampiran (Appendices)

### Appendix A: Glosarium Istilah
- **Wadira:** Nama resmi aplikasi hasil pengembangan (*Warung Digital Madura*) bagi mitra Warung Kelontong Tante Helwiyah.
- **Ilusi Laba:** Kondisi saat arus kas warung terasa kosong meskipun penjualan ramai akibat perputaran modal tertahan pada stok berlebih (*overstock*) atau kasbon menunggak.
- **Kasbon (`CREDIT`):** Penjualan barang atau pinjaman yang pembayarannya ditangguhkan hingga tanggal jatuh tempo (`due_date`).
- **HPP / COGS (*Cost of Goods Sold*):** Total nilai harga modal (`cost_price`) dari barang-barang yang terjual untuk menghitung laba bersih sesungguhnya.
- **SMA 3 Periode:** Metode peramalan kecepatan jual rata-rata bergerak dari 3 blok periode 7 hari terakhir (total 21 hari).
- **PWA (*Progressive Web App*):** Teknologi web yang memungkinkan aplikasi dipasang di layar utama ponsel dan memiliki fallback offline melalui Service Worker.
- **DoD (*Definition of Done*):** Standar penyelesaian fitur meliputi kesesuaian kode, lolos kompilasi/build, keamanan kredensial, review/merge ke branch `main`, dan lolos uji fungsional.

### Appendix B: Ringkasan Modul Implementasi Kode Sumber
- **Autentikasi & Middleware:** `src/lib/auth.ts`, `src/proxy.ts`, `src/app/actions/auth.ts`, `src/app/api/auth/*`
- **POS, Stok, & Piutang Server Actions:** `src/app/actions/transaksi.ts`, `src/app/actions/stok.ts`, `src/app/actions/piutang.ts`
- **Algoritma Komputasional & Analitik:** `src/lib/stock-algorithm.ts`, `src/lib/financial-analytics.ts`, `src/lib/penagih.ts`, `src/lib/chat-product-match.ts`
- **Kecerdasan Buatan (Gemini):** `src/lib/gemini.ts`, `src/lib/ai-transaction-parser.ts`, `src/app/api/chat/route.ts`, `src/app/api/ai/parse-transaction/route.ts`, `src/app/api/customer/receipts/scan/route.ts`
- **Midtrans & Pesanan:** `src/lib/midtrans.ts`, `src/app/api/payment/*`, `src/app/api/orders/route.ts`
- **PWA & Deployment:** `src/app/manifest.ts`, `public/sw.js`, `src/app/offline/page.tsx`, `src/components/pwa/*`, `vercel.json`, `next.config.mjs`

### Appendix C: Dokumen Terkait di Repositori
- Panduan & Checklist UAT Mitra (`TASK-80`): [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md)
- Skenario Uji & Laporan Simulasi Lapangan (`TASK-81` & `TASK-119`): [`LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`](./LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md)
- Buku Panduan Penggunaan Aplikasi (`TASK-120`): [`BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`](./BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md)
- Lampiran Lengkap Appendix D & E (`TASK-97`): [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md)
- Panduan Cloud Hosting Vercel & PWA (`TASK-82`): [`DEPLOYMENT_PWA_GUIDE.md`](../DEPLOYMENT_PWA_GUIDE.md)
- Matriks Validasi DoD & Panduan Sprint Review (`TASK-95`): [`VALIDASI_DOD_SPRINT_REVIEW.md`](./VALIDASI_DOD_SPRINT_REVIEW.md)

### Appendix D: Rekap Manajemen Proyek Agile (Sprint 1 s.d. Sprint 4)
*(Catatan sprint detail per commit, log retrospektif lengkap, dan rekap backlog terdokumentasi di [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md).)*

1. **Distribusi Kontribusi Repositori Git (`Okansyailendra/PPL`, 49+ Commit per 30 Nov 2026):**
   - `Okansyailendra` (Okan Wahyudi): 32 commit (integrasi Midtrans, alur pembayaran, OAuth callback, pembersihan UI, autentikasi, manajemen PR/merge).
   - `AinurRaftuzzaki` (Ainur Raftuzzaki): 10 commit (keamanan RLS, `bcrypt`, webhook SHA-512, rate limiter, parser transaksi AI, engine analitik finansial, algoritma stok SMA, scan struk).
   - `zaidan` (Muhammad Zaidan Nabil Rafi): 7+ commit (PWA manifest & service worker, konfigurasi deployment Vercel `TASK-82`, perbaikan login Google-only, hardening UAT & checklist `TASK-80`, finalisasi SRS IEEE & DoD `TASK-95`, Digital Asset Links APK TWA, serta penyelesaian `TASK-81`/`119`/`120` dan perapian Lampiran `TASK-97` menggantikan `24-138`).
   - Kontribusi UI/UX (`Izzul`, `Alin`) serta perencanaan QA & dokumentasi (`Nur Atiya Sukmawati / Tia`) tercatat terstruktur pada papan Jira (`KELOMPOK_IDAN`) dan komponen desain antarmuka terkait.

2. **Rekap Rencana vs Realisasi & Retrospektif per Sprint:**

| Sprint | Fokus & Tujuan Sprint | Artefak / Fitur Utama Terealisasi | Inti Retrospektif & Perbaikan | Status |
|---|---|---|---|---|
| **Sprint 1** (`2–11 Nov 2026`) | Fondasi Sistem, Database Cloud, Auth, Katalog, & Dashboard | Setup repo Next.js, koneksi Supabase & MySQL, etalase pelanggan, portal penjual, integrasi awal Midtrans, & REST API | Menyelaraskan arsitektur dari purwarupa awal ke alur POS + warung lokal & menyeragamkan skema tabel | Selesai |
| **Sprint 2** (`12–19 Nov 2026`) | Keamanan, Kasbon, Stok Alert, Checkout Lokal, & Parser AI | Forgot/reset password SMTP, RLS Supabase (`secure_rls_policies.sql`), `bcrypt`, SHA-512 webhook, rate limit, anti price tampering, checkout *pickup/delivery*, & AI Parser | Penutupan akses `anon` RLS & penyederhanaan pengiriman ke layanan lokal warung | Selesai |
| **Sprint 3** (`20–26 Nov 2026`) | Laba Bersih, Barcode Scanner, Struk Termal, & Kasbon Approval | PPOB, layout `1600px`, Financial Summary Engine (`/api/reports/financial-summary`), ZXing Barcode Scanner, pemisah `SCAN_STRUK_PELANGGAN`, `PrintableReceiptPortal`, & persetujuan kasbon | Memisahkan catatan scan struk pribadi pelanggan dari laporan pembukuan penjual | Selesai |
| **Sprint 4** (`27–30 Nov 2026`) | Deployment Cloud, APK Android, UAT Mitra, Panduan, & Lampiran Akhir (`TASK-128`) | Penutupan `/register`, PWA & Vercel (`TASK-82`), perbaikan pra-UAT (`TASK-80`), APK Android TWA (`wadira-warung.apk` + `assetlinks.json`), uji lapangan bersama Ibu Helwiyah (`TASK-81`/`119`), Buku Panduan (`TASK-120`), SRS & DoD (`TASK-95`), & Lampiran (`TASK-97`) | Melengkapi fallback kamera & validasi WA sebelum UAT; `24-068` menghandle tugas akhir `24-138` yang berhalangan | Selesai & Teruji |

### Appendix E: Daftar Tautan Artefak Proyek, UAT Mitra, Dokumentasi Warung, & Video Branding

| No | Artefak Proyek | Keterangan | Tautan / Lokasi |
|---|---|---|---|
| 1 | **Repositori Kode** | GitHub Repository resmi tim (`Okansyailendra/PPL`) | `https://github.com/Okansyailendra/PPL` |
| 2 | **Board Agile (Jira)** | Project `KELOMPOK_IDAN` (`TASK-128`, `TASK-80`, `TASK-81`, `TASK-82`, `TASK-95`, `TASK-97`, `TASK-119`, `TASK-120`) | `[Isi URL Jira KELOMPOK_IDAN sebelum pengumpulan]` |
| 3 | **Workspace Komunikasi** | Server Discord/Slack tim (kanal `#diskusi`, `#github-notif`, `#board-notif`) | `[Isi tautan undangan Discord/Slack tim]` |
| 4 | **Dokumentasi Teknis, Panduan, & Lampiran** | SRS IEEE, Matriks DoD, Lampiran D–E (`TASK-97`), Laporan Lapangan `DEL-8`, Buku Panduan, & Panduan PWA | `docs/SRS_IEEE_830_WADIRA.md`, `docs/VALIDASI_DOD_SPRINT_REVIEW.md`, `docs/LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`, `docs/LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`, `docs/BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`, `DEPLOYMENT_PWA_GUIDE.md` |
| 5 | **Lembar UAT Mitra & Dokumentasi Warung** | Checklist & Berita Acara UAT terisi (`30 Nov 2026`), foto warung (`public/images/foto_warung.jpeg`, `foto_warung1.jpeg`), & slot lampiran scan TTD / foto sesi lapangan | [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md), [`LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md) |
| 6 | **Aplikasi Web Live (PWA) & APK** | Deployment produksi di cloud Vercel & paket Android TWA (`wadira-warung.apk`) | `https://wadira-warung.vercel.app` |
| 7 | **Video Iklan / Branding** | Video pengenalan & branding produk 1–2 menit `16:9` (YouTube Public/Unlisted) | `[Isi URL YouTube Video Branding tim]` |
