# Lampiran Akhir Proyek (`TASK-97`): Appendix D (Catatan Sprint, Retrospektif, & Rekap Backlog) & Appendix E (UAT Mitra, Dokumentasi Warung, & Video Branding)

- **Kode Tugas Jira:** `TASK-97` — `[Tia] [DOC-1] Penyusunan Lampiran Laporan (Appendix D: Catatan Sprint & Appendix E: UAT & Video)`
- **Epic Induk:** `TASK-128` (*Deployment, UAT & Penyerahan*)
- **Assignee Terdaftar:** Nur Atiya Sukmawati (`24-138` — QA / Tester & Dokumentasi - Branding)
- **Pelaksana Pengganti / Pengambil Alihan Tugas:** Muhammad Zaidan Nabil Rafi (`24-068` — Product Owner & System Analyst) *(di-handle penuh karena `24-138` berhalangan hadir)*
- **Reporter Jira:** Okansyailendrawahyudi (`24-179`)
- **Prioritas / Tenggat:** Medium / 4 Desember 2026
- **Dokumen Induk SRS IEEE:** [`SRS_IEEE_830_WADIRA.md`](./SRS_IEEE_830_WADIRA.md)

---

## Appendix D — Catatan Sprint (*Sprint Notes*), Log Retrospektif, & Rekap Backlog

Seluruh catatan berikut direkonstruksi dan diverifikasi langsung berdasarkan jejak riwayat commit repositori GitHub `Okansyailendra/PPL` (`2 November – 30 November 2026`), artefak perencanaan `markdown/`, serta hasil pendampingan Sprint 4 bersama mitra UMKM **Ibu Helwiyah**.

### D.1 Catatan Pelaksanaan Sprint (*Sprint Notes*: Sprint 1 s.d. Sprint 4)

#### 1. Sprint 1 — Fondasi Proyek, Skema Database, & Etalase Dasar (`2 – 11 November 2026`)
- **Tujuan Sprint:** Menyiapkan struktur proyek web Next.js, skema basis data warung (`users`, `categories`, `products`, `debts`, `payment_logs`, `transactions`), API dasar, integrasi awal Midtrans, serta antarmuka etalase & penjual awal.
- **Ringkasan Realisasi & Jejak Commit:**
  - Inisialisasi repositori & `.gitignore` (`ffb58cf`, `edecbe6` — Okan).
  - Penyesuaian kerangka folder, dashboard pelanggan, & desain landing page (`e690470`, `867d782`, `c3c1b04`, `4f3dab9` — Okan).
  - Koneksi database, autentikasi, integrasi awal Midtrans, & REST API kasir (`704517e`, `1ac36c5`, `df8705c` — Zaki).
- **Keputusan Penting:** Proyek beralih dari purwarupa HTML/Vanilla lokal menuju arsitektur full-stack Next.js + Supabase Cloud PostgreSQL.

#### 2. Sprint 2 — Pengamanan Sistem, Kasbon, Stok Alert, & Checkout Lokal (`12 – 19 November 2026`)
- **Tujuan Sprint:** Menerapkan manajemen stok & restock alert berbasis aturan, piutang/kasbon, penutupan celah keamanan, pemulihan kata sandi SMTP, alur pengantaran lokal, dan modul parser transaksi AI.
- **Ringkasan Realisasi & Jejak Commit:**
  - Fitur reset/forgot password SMTP (`6be13c0` — Okan).
  - Sinkronisasi stok, notifikasi stok menipis, Rule-Based Restock Alert, & perbaikan daftar field piutang (`79955a3`, `300efc2` — Zaki).
  - Penguatan keamanan: pencegahan *price tampering*, penyembunyian `cost_price` di API publik, hashing `bcrypt`, validasi webhook Midtrans `SHA-512`, API key `wa-server`, rate limiting, upgrade `Next.js 16.4.6`, penyesuaian ID teks Supabase + views analitik, kebijakan Row Level Security (`RLS`), middleware proteksi sesi, dan proteksi brute force (`a684a1c`, `1ee011a`, `ecd1b33`, `8942205`, `8c1198d`, `5ad8060`, `a56f6c1` — Okan).
  - Fitur pemesanan *delivery* / *pickup*, redesign dashboard pelanggan/kasbon/struk, dan AI Transaction Text Parser + desain prompt engineering (`4f0d4a1`, `8502489`, `18dc70e` — Okan; `e2a13ee` — Zaki).

#### 3. Sprint 3 — Analitik Laba Bersih, Barcode Scanner, Struk Termal, & Kasbon Approval (`20 – 26 November 2026`)
- **Tujuan Sprint:** Memastikan pembukuan menghitung laba bersih secara akurat (mengikis ilusi laba), menambahkan pemindai barcode kamera, mendukung produk PPOB, mencetak struk termal, serta mengamankan alur kasbon pembeli.
- **Ringkasan Realisasi & Jejak Commit:**
  - Perpanjangan *sliding session*, pembenahan kategori produk, dukungan kategori PPOB (`Tagihan & Pulsa`), perluasan tata letak dashboard `1600px` (`13a33b8`, `2e84b1d`, `72375b5`, `5631fc6`, `fb916d1` — Okan).
  - Implementasi Financial Summary Engine & kalkulasi Laba Bersih/HPP (`/api/reports/financial-summary`), sistem kamera & barcode (`@zxing/library`), serta redesign halaman detail produk (`49d7c2f`, `0a3e59c`, `1e175e0` — Zaki).
  - Penghapusan halaman `/dashboard/penjual/scan` yang usang, filter transaksi `SCAN_STRUK_PELANGGAN` agar tidak mencemari pembukuan toko, komponen cetak struk termal `PrintableReceiptPortal`, serta persetujuan kasbon checkout `PENDING_APPROVAL` (`ee75632`, `717c241`, `1efdaad`, `65aeeac` — Okan).

#### 4. Sprint 4 — Deployment Cloud, APK Android, UAT Mitra, Panduan, & Finalisasi Laporan (`27 – 30 November 2026`)
- **Tujuan Sprint:** Menuntaskan Epic `TASK-128`: memfokuskan login Google OAuth, memoles pembayaran Midtrans QRIS/VA, memasang PWA & Cloud Vercel, melaksanakan uji lapangan UAT bersama Ibu Helwiyah, merilis APK Android TWA, dan menuntaskan laporan akademik IEEE + DoD.
- **Ringkasan Realisasi & Jejak Commit:**
  - Penutupan registrasi publik `/register` ke `/login`, pembaruan metode pembayaran Midtrans + `MidtransPaymentModal`, pembersihan foto katalog produk & penggantian emoji dengan ikon vektor (`2bb8df0`, `54fcf7e`, `3942155` — Okan; `21c7b60` — Zaki).
  - Konfigurasi PWA (`manifest.ts`, `sw.js`, `/offline`, `InstallPwaButton`, `/api/health`) & deployment Vercel (`TASK-82`, `dac97f6`), perbaikan callback OAuth HTTPS & tampilan login Google-only (`dd40490`, `0cbdc68` — Zaidan).
  - Hardening temuan pra-UAT (pencocokan produk parsial di Copilot AI, perbaikan `remaining_amount` kasbon AI, kartu cepat penjualan AI, validasi nomor WA di modal **Tagih WA**, fallback kamera barcode scanner) & checklist UAT (`TASK-80`, `ff07a7b` — Zaidan).
  - Finalisasi SRS IEEE 830 Bab 1–6 & Validasi DoD (`TASK-95`, `3212363`, `5ade021`), konfigurasi Digital Asset Links `/.well-known/assetlinks.json` (`982c521`) untuk APK Android `wadira-warung.apk`, laporan lapangan `TASK-81`/`119` & buku panduan `TASK-120` (`c3ac262`), Lampiran D–E (`TASK-97`, `74276fc`), serta pengujian beban & keamanan Apache JMeter `1.000` sampel (`3783d0b`, `0,00%` error pada 40 concurrent users).

---

### D.2 Log Retrospektif Tim (`Sprint 1 s.d. Sprint 4`)

| Sprint | Hal yang Berjalan Baik (*What Went Well*) | Hambatan / Kendala yang Ditemukan (*Challenges*) | Tindakan Perbaikan yang Diterapkan (*Action Items*) |
|---|---|---|---|
| **Sprint 1** | Koneksi database Supabase, integrasi awal Midtrans, dan rancangan modul dasar penjual/pelanggan cepat terbentuk. | Kebutuhan warung kelontong nyata berbeda dengan draf awal (pengiriman ekspedisi antarkota tidak cocok; perlu kasir POS & buku kasbon). | Menyelaraskan arsitektur menjadi POS + E-Commerce warung lokal tanpa ongkir ekspedisi antarkota, serta membakukan skema `warungppl_supabase.sql`. |
| **Sprint 2** | Seluruh lapisan keamanan backend & database (`RLS`, `bcrypt`, `SHA-512` webhook, rate limit, proteksi harga server-side) berhasil diterapkan dalam satu sprint. | Kebijakan RLS `Allow all` bawaan skrip awal berisiko dieksploitasi dari key publik `anon`; integrasi beberapa field piutang belum seragam. | Menambahkan `database/secure_rls_policies.sql` untuk mencabut akses `anon` pada tabel sensitif dan menyatukan operasi privat lewat `SUPABASE_SERVICE_ROLE_KEY`. |
| **Sprint 3** | Kalkulasi HPP & Laba Bersih, pemindai barcode ZXing, cetak struk termal, dan persetujuan kasbon selesai dibangun. | Fitur OCR scan struk pelanggan sempat bercampur dengan mutasi transaksi toko di dashboard penjual; ada halaman `/scan` duplikat yang membingungkan. | Menambahkan filter pemisah `SCAN_STRUK_PELANGGAN` (`717c241`), menghapus halaman `/scan` usang (`ee75632`), dan merapikan komponen `PrintableReceiptPortal`. |
| **Sprint 4** | Aplikasi berhasil di-deploy live di Vercel (`https://wadira-warung.vercel.app`), dibungkus menjadi APK Android (`wadira-warung.apk`), dan lolos uji lapangan bersama Ibu Helwiyah (`30 Nov 2026`) termasuk pemesanan via WhatsApp. | 1) Login OAuth Google di domain produksi memerlukan pendaftaran URI callback di Google Console.<br>2) Ditemukan beberapa bug minor pra-UAT pada Chat AI (`kurangi_stok`/`catat_kasbon`), klik `#` di WA modal kosong, dan kamera laptop.<br>3) Anggota `24-138` (Tia) berhalangan hadir di penghujung sprint. | 1) Perbaikan callback & catatan URI produksi.<br>2) Perbaikan menyeluruh 5 bug minor di commit `ff07a7b` + penambahan `assetlinks.json` di `982c521` untuk APK.<br>3) `24-068` (Zaidan) mengambil alih penyelesaian dokumen `TASK-81`, `TASK-119`, `TASK-120`, & `TASK-97`. |

---

### D.3 Rekap Backlog Terkonsolidasi (`PPL-01` s.d. `PPL-16` & `TASK-128`)

| Kode Backlog / Jira | Nama Fitur / Deliverable | PIC / Kontributor | Sprint | Status Akhir |
|---|---|---|---|---|
| `PPL-01` & `PPL-02` | Manajemen Produk/Kategori Penjual & Katalog Publik | Zaki, Alin, Izzul | Sprint 1–3 | **Done** (`StokClient`, `/dashboard/pelanggan`) |
| `PPL-03` & `PPL-05` | Keranjang Interaktif & Checkout Ambil/Antar Lokal | Izzul, Okan, Alin | Sprint 1–2 | **Done** (`CartDrawer`, `/api/orders`) |
| `PPL-04` & `PPL-16` | Integrasi Board–GitHub–Discord & Demo Integrasi | Okan, Zaidan | Sprint 1–4 | **Done (Git & Jira)** *(siap presentasi 3 jendela)* |
| `PPL-06` *(Pivot)* | Layanan Pengantaran Lokal Warung (`shipping_cost: 0`) | Zaidan, Zaki, Okan | Sprint 2 | **Done (Disesuaikan dengan kebutuhan mitra)** |
| `PPL-07`, `PPL-08`, `PPL-09` | Validasi Harga Server, Midtrans QRIS/VA, Webhook SHA-512 | Zaki, Okan, Izzul | Sprint 2–4 | **Done** (`/api/payment/*`, `MidtransPaymentModal`) |
| `PPL-10` & `PPL-11` | Portal Kasbon/Struk Pembeli, Kasir POS, Approval Kasbon, & WA Order | Okan, Zaki, Izzul | Sprint 2–4 | **Done** (`TransaksiClient`, `PiutangClient`, `struk`, `kasbon`) |
| `PPL-12` | Komponen Komputasional (SMA 3 Periode, Restock Alert, Laba Bersih) & AI Copilot/OCR | Zaki, Zaidan | Sprint 2–4 | **Done** (`stock-algorithm.ts`, `financial-analytics.ts`, `/api/chat`) |
| `PPL-13`, `TASK-80`, `TASK-81`, `TASK-119`, `TASK-120` | QA Audit, UAT Mitra, Simulasi Lapangan, Evaluasi Usability, JMeter `1.000` Sampel, & Buku Panduan | Tia (`24-138`), Zaidan (`24-068`) | Sprint 4 | **Done (Teruji lapangan `30 Nov` & JMeter `0%` error)** |
| `TASK-82` | Deployment Vercel, PWA, & APK Android TWA (`wadira-warung.apk`) | Zaidan (`24-068`) | Sprint 4 | **Done (Live & APK Terverifikasi)** |
| `PPL-14`, `TASK-95`, `TASK-97` | SRS IEEE Bab 1–6, Validasi Final DoD, & Lampiran D–E | Zaidan (`24-068`), Tia (`24-138`) | Sprint 4 | **Done** (`docs/SRS_IEEE_830_WADIRA.md` & dokumen lampiran) |
| `PPL-15` | Video Iklan & Branding Aplikasi (YouTube 16:9, 1–2 Menit) | Tim Dokumentasi/Branding | Sprint 4 | **Menunggu Tautan Upload Final** |

---

## Appendix E — Lembar UAT Mitra, Dokumentasi Pengujian Lapangan, & Video Branding

### E.1 Rekap & Tautan Lembar UAT serta Pengesahan Mitra UMKM
- **Status Hasil UAT & Simulasi Lapangan (30 November 2026):** Seluruh kriteria penerimaan pada **`TASK-80`** dan skenario **`TASK-81` / `TASK-119`** dinyatakan **Lulus & Diterima** oleh mitra UMKM (**Ibu Helwiyah**), termasuk alur kasir POS, stok/barcode 20+ item, Chat AI, tagihan WhatsApp, **pemesanan via WhatsApp**, serta pengoperasian harian lewat **APK Android (`wadira-warung.apk`)**.
- **Berkas Lembar Checklist & Berita Acara di Repositori:**
  1. Lembar Checklist & Berita Acara UAT (`TASK-80`): [`UAT_CHECKLIST_TASK_80.md`](../UAT_CHECKLIST_TASK_80.md)
  2. Lembar Skenario Uji (`TASK-119`) & Laporan Simulasi Lapangan / Usability (`TASK-81`): [`LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md`](./LAPORAN_SIMULASI_LAPANGAN_UAT_TASK_81_119.md)
  3. Berita Acara Sprint Review & Validasi DoD (`TASK-95`): [`VALIDASI_DOD_SPRINT_REVIEW.md`](./VALIDASI_DOD_SPRINT_REVIEW.md)
- **Lampiran Pindaian / Foto Lembar UAT Bertanda Tangan Mitra:**
  > `[Tempelkan gambar scan/foto Berita Acara UAT yang sudah ditandatangani basah oleh Ibu Helwiyah & Muhammad Zaidan Nabil Rafi saat pengumpulan PDF/Jira]`

---

### E.2 Dokumentasi Foto Lokasi Warung & Pengujian Lapangan
- **Foto Toko / Mitra Warung Tersedia di Repositori:**
  - Foto Depan / Rak Toko Wadira 1: [`public/images/foto_warung.jpeg`](../public/images/foto_warung.jpeg)
  - Foto Depan / Rak Toko Wadira 2: [`public/images/foto_warung1.jpeg`](../public/images/foto_warung1.jpeg)
- **Slot Dokumentasi Foto Sesi Pengujian Lapangan di Warung Ibu Helwiyah (30 November 2026):**
  1. `[Lampirkan Foto 1: Pendampingan langsung & pemasangan APK Wadira di HP Ibu Helwiyah]`
  2. `[Lampirkan Foto 2: Uji coba transaksi Kasir POS, scan barcode / input barang dagangan nyata]`
  3. `[Lampirkan Foto 3: Bukti pengujian pemesanan & pesan masuk WhatsApp Toko Wadira]`

---

### E.3 Tautan Video Iklan & Branding Aplikasi + Tautan Artefak UAS

| Komponen Artefak | Keterangan & Ketentuan Evaluasi | Tautan / Lokasi |
|---|---|---|
| **Video Iklan & Branding Aplikasi** | Durasi 1–2 menit, rasio landscape `16:9`, resolusi minimal `720p/1080p`, audio bebas hak cipta, status `Public` atau `Unlisted` di YouTube. Menampilkan masalah warung kelontong, cuplikan fitur **Wadira** (APK/PWA, Kasir POS, Stok & Barcode, Kasbon WA, Pemesanan WA, Copilot AI), CTA penggunaan, dan outro tim + dosen pengampu. | `[Tempel URL YouTube Video Branding di sini]` |
| **Repositori GitHub Resmi** | Source code Next.js, riwayat 49+ commit, dokumentasi lengkap, & lampiran. | `https://github.com/Okansyailendra/PPL` |
| **Aplikasi Web & APK Produksi** | Deployment cloud Vercel + Android TWA APK (`wadira-warung.apk`, `app.vercel.wadira_warung.twa`). | `https://wadira-warung.vercel.app` |
| **Agile Board (Jira)** | Project `KELOMPOK_IDAN` (`TASK-128`, `TASK-80`, `TASK-81`, `TASK-82`, `TASK-95`, `TASK-97`, `TASK-119`, `TASK-120`). | `[Tempel URL Jira KELOMPOK_IDAN di sini]` |
| **Workspace Komunikasi Tim** | Server Discord/Slack tim (`#diskusi`, `#github-notif`, `#board-notif`). | `[Tempel Tautan Undangan Discord/Slack di sini]` |
