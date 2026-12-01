# Wadira — Warung Digital Madura

Platform kasir POS, manajemen inventaris, pembukuan laba bersih, buku piutang/kasbon WhatsApp, asisten AI Copilot, serta etalase belanja online berbasis Progressive Web App (PWA) untuk UMKM **Warung Kelontong Tante Helwiyah**.

- **URL Aplikasi Produksi:** `https://wadira-warung.vercel.app`
- **Mata Kuliah:** Proyek Perangkat Lunak (PPL) — Semester Ganjil 2026/2027
- **Dosen Pengampu:** Dra. Fifin Ayu Mufarroha, S.Kom., M.Kom.

---

## Dokumentasi Proyek & Akademik

| Dokumen | Deskripsi | Lokasi |
|---|---|---|
| **SRS Standar IEEE 830 (Bab 1–6 & Lampiran)** | Spesifikasi kebutuhan fungsional, antarmuka, non-fungsional, skema database, & rekap Scrum (`TASK-95`) | [`docs/SRS_IEEE_830_WADIRA.md`](./docs/SRS_IEEE_830_WADIRA.md) |
| **Lampiran Akhir D & E (Catatan Sprint, Retrospektif, UAT, & Video)** | Sprint Notes 1–4 berbasis riwayat Git, log retrospektif, rekap backlog, & lampiran UAT/foto/video (`TASK-97`) | [`docs/LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md`](./docs/LAMPIRAN_D_E_CATATAN_SPRINT_UAT_TASK_97.md) |
| **Validasi Final DoD & Panduan Sprint Review** | Matriks ketercapaian Acceptance Criteria (`PPL-01` s.d. `PPL-16`, `TASK-82/80/81/95/97/119/120`) & berita acara | [`docs/VALIDASI_DOD_SPRINT_REVIEW.md`](./docs/VALIDASI_DOD_SPRINT_REVIEW.md) |
| **Laporan Simulasi Lapangan & Skenario UAT (`DEL-8`)** | Lembar skenario uji coba pembeli datang & pesan WA + evaluasi usability mitra (`TASK-81` & `TASK-119`) | [`docs/LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`](./docs/LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md) |
| **Buku Panduan Penggunaan Aplikasi** | Panduan langkah demi langkah pasang APK/PWA, penggunaan portal Penjual & Pelanggan (`TASK-120`) | [`docs/BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md`](./docs/BUKU_PANDUAN_PENGGUNAAN_WADIRA_TASK_120.md) |
| **Checklist & Berita Acara UAT Mitra** | Skenario pengujian lapangan 20+ produk, kasir/WA kasbon, Chat AI, dan pengesahan mitra (`TASK-80`) | [`UAT_CHECKLIST_TASK_80.md`](./UAT_CHECKLIST_TASK_80.md) |
| **Panduan Deployment & Pemasangan PWA** | Konfigurasi environment Vercel, Google OAuth, Midtrans Sandbox, dan instalasi PWA (`TASK-82`) | [`DEPLOYMENT_PWA_GUIDE.md`](./DEPLOYMENT_PWA_GUIDE.md) |
| **Pengujian Beban & Keamanan Apache JMeter (`1.000` Sampel)** | *Test plan* Sprint 4 (`42` sampler), dashboard hasil uji `1.000` sampel (`0,00%` error, puncak `28,2 req/s`), & analisis teknis | [`jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md`](./jmeter/REVIEW_HASIL_JMETER_1000_SAMPEL.md) |

---

## Fitur Utama

### Portal Penjual & Kasir (`/dashboard/penjual`)
- **Kasir POS & Transaksi:** Pencatatan penjualan Tunai (`CASH`), `QRIS`, Kasbon (`CREDIT`), kulakan (`RESTOCK`), pemindai barcode (`@zxing/library`), AI Text Parser (`/api/ai/parse-transaction`), dan cetak struk termal.
- **Stok & Restock Komputasional:** Manajemen kategori/produk plus analisis **Simple Moving Average (SMA 3 Periode)** dan **Rule-Based Alert** (`CRITICAL`, `LOW`, `SAFE`, `OVERSTOCKED`) untuk estimasi hari stok habis.
- **Buku Besar & Laporan Keuangan:** Kalkulasi otomatis Omset Kotor, HPP/COGS, Laba Kotor, Beban Operasional, Laba Bersih, dan Arus Kas Nyata.
- **Buku Piutang & Kasbon:** Persetujuan pengajuan kasbon online (`PENDING_APPROVAL`), pencatatan cicilan/pelunasan (`payment_logs`), dan generator pesan tagihan sopan via WhatsApp (`wa.me`).
- **Copilot AI Chat:** Pencatatan penjualan dan kasbon melalui percakapan bahasa alami berbasis Google Gemini (`kurangi_stok` & `catat_kasbon`).

### Etalase & Portal Pelanggan (`/dashboard/pelanggan`)
- **Katalog & Keranjang Interaktif:** Filter kategori/stok, pilih ambil di warung atau antar lokal ke rumah, serta proteksi harga server-side.
- **Pembayaran Digital Midtrans Sandbox:** Charge `QRIS` dan Virtual Account (`BCA`, `BNI`, `BRI`) lengkap dengan webhook verifikasi tanda tangan `SHA-512`.
- **Riwayat Kasbon & AI Scan Struk:** Pantau cicilan pribadi dan ekstrak struk belanja fisik dengan Gemini Vision OCR.

---

## Tumpukan Teknologi (Tech Stack)

- **Frontend & Backend:** Next.js `16.4.6` (App Router), React `19.2.8`, TypeScript, Tailwind CSS, Lucide Icons
- **Database & Keamanan:** Supabase PostgreSQL + Row Level Security (`database/warungppl_supabase.sql` & `database/secure_rls_policies.sql`)
- **Autentikasi:** Google OAuth 2.0 + Signed Cookie (`HMAC-SHA256`) & RBAC (`penjual` / `pelanggan`)
- **AI, Payment, & Scanner:** `@google/generative-ai`, `midtrans-client` Core API Sandbox, `@zxing/library`
- **PWA, Android APK, & Hosting:** Web App Manifest (`/manifest.webmanifest`), Service Worker (`/sw.js`), Digital Asset Links (`/.well-known/assetlinks.json`), Android TWA APK (`app.vercel.wadira_warung.twa`), Vercel

---

## Menjalankan Secara Lokal

1. Masuk ke folder proyek dan pasang dependensi:
   ```bash
   npm install
   ```
2. Salin templat variabel lingkungan:
   ```bash
   cp .env.example .env.local
   ```
   Lengkapi kunci Supabase, Google OAuth, `SESSION_SECRET`, `GEMINI_API_KEY`, dan Midtrans Sandbox di `.env.local` (jangan pernah men-commit `.env.local`).
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000`.

---

## Tim Pengembang (`KELOMPOK_IDAN`)

1. **Muhammad Zaidan Nabil Rafi (`24-068`)** — Product Owner & System Analyst
2. **Okan Wahyudi (`24-179`)** — Scrum Master & DevOps Integrator
3. **Ainur Raftuzzaki** — Backend Developer & Algorithm Specialist
4. **Izzul** — Frontend Developer
5. **Alin** — UI/UX Designer & Frontend Support
6. **Nur Atiya Sukmawati / Tia (`24-138`)** — QA / Tester & Dokumentasi / Branding *(tugas `TASK-81`/`119`/`120` di-handle oleh Muhammad Zaidan Nabil Rafi saat berhalangan hadir)*
