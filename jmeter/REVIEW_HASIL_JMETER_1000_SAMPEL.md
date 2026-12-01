# Laporan & Review Pengujian Beban Apache JMeter — 1.000 Sampel (Sprint 4)

- **Tanggal Uji:** 1 Desember 2026 (`13:34:45` – `13:35:54` WIB, durasi `69` detik)
- **Target Produksi:** `https://wadira-warung.vercel.app` (Vercel Serverless + Supabase Cloud PostgreSQL)
- **Test Plan:** `Wadira_Sprint4_Full_TestPlan.jmx` (`Jalankan_1000_Sampel.bat`)
- **Parameter Eksekusi:** `-JUSERS=10 -JLOOPS=2 -JSTRESS_USERS=40 -JSTRESS_LOOPS=6 -JRAMP_TIME=10`
- **Komposisi 1.000 Sampel:**
  - `TG-01` Publik UI, PWA & TWA APK (`10 × 2 × 8`) = `160` sampel
  - `TG-02` Katalog Dinamis, Pencarian CSV & Anti-Leak (`10 × 2 × 4`) = `80` sampel
  - `TG-03` Keamanan RBAC, Auth Guard & Webhook (`2 × 1 × 20`) = `40` sampel
  - `TG-05` Load & Concurrency 40 Users (`40 × 6 × 3`) = `720` sampel
  - *(Catatan: `TG-04` API Penjual terotentikasi sengaja dilewati karena `SELLER_AUTH_BASIC` dikosongkan demi keamanan kredensial)*

---

## 1. Ringkasan Eksekutif (Global KPI)

| Metrik | Hasil Pengujian (1.000 Sampel) | Penilaian |
| :--- | :--- | :--- |
| **Total Sampel HTTP** | **`1.000` permintaan** (`1.000` lulus, `0` gagal) | Penuh sesuai target |
| **Tingkat Error (*Error Rate*)** | **`0,00%`** (`0` error di bawah beban puncak 40 user paralel) | **Sangat Baik** |
| **Throughput Keseluruhan** | **`14,46 req/detik`** (puncak `28,2 req/detik` di `TG-05`) | Stabil di Serverless |
| **Rata-rata Waktu Respon (*Mean*)** | **`670,6 ms`** (`Median / P50: 555,5 ms`) | Baik (dipengaruhi query DB) |
| **Rentang Latensi (*Min – Max*)** | **`36 ms` – `2.363 ms`** | Tidak ada timeout |
| **Persentil (`P90 / P95 / P99`)** | **`1.327,9 ms` / `1.445,9 ms` / `1.946,7 ms`** | 95,7% selesai `<= 1.500 ms` |
| **Koneksi TCP/TLS Rata-rata** | **`11,4 ms`** (Edge CDN Vercel sangat dekat) | **Sangat Baik** |
| **Total Data Ditransfer** | **`18,01 MB`** (`266,79 KB/detik` rata-rata) | Efisien |

Distribusi kecepatan seluruh `1.000` sampel:
- **Cepat (`<= 500 ms`):** `394` sampel (`39,4%`)
- **Wajar (`501 – 1.500 ms`):** `563` sampel (`56,3%`)
- **Lambat (`> 1.500 ms`):** `43` sampel (`4,3%`), seluruhnya berasal dari kueri database katalog/health/cold-start awal.

---

## 2. Rekap Performa per Thread Group (APDEX `T = 500 ms`, `T_tol = 1.500 ms`)

| Thread Group | Sampel | Error | Mean | Min | Median (`P50`) | `P90` | `P95` | Max | APDEX |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`TG-01` Publik UI, PWA & TWA** | `160` | `0%` | `269,8 ms` | `36 ms` | `88 ms` | `821 ms` | `1.061 ms` | `1.871 ms` | **`0,912`** |
| **`TG-02` Katalog & Detail Produk** | `80` | `0%` | `1.073,4 ms` | `304 ms` | `1.052 ms` | `1.859 ms` | `1.990 ms` | `2.363 ms` | **`0,500`** |
| **`TG-03` Keamanan RBAC & Auth** | `40` | `0%` | `331,8 ms` | `60 ms` | `306 ms` | `448 ms` | `594 ms` | `729 ms` | **`0,950`** |
| **`TG-05` Load 40 Concurrent Users** | `720` | `0%` | `733,7 ms` | `287 ms` | `602 ms` | `1.326 ms` | `1.387 ms` | `2.018 ms` | **`0,627`** |

---

## 3. Rincian Performa Endpoint Kritis

### A. Aset PWA, APK TWA, & Halaman Web (Sangat Cepat)
- `GET /.well-known/assetlinks.json` (`n=20`): rata-rata **`73,9 ms`** (`min 37 ms`, `P50 50 ms`, `max 327 ms`)
- `GET /offline` (`n=20`): rata-rata **`87,1 ms`** (`min 42 ms`, `P50 69 ms`, `max 323 ms`)
- `GET /sw.js` (`n=20`): rata-rata **`92,5 ms`** (`min 37 ms`, `P50 50,5 ms`, `max 705 ms`)
- `GET /manifest.webmanifest` (`n=20`): rata-rata **`102,2 ms`** (`min 36 ms`, `P50 58 ms`, `max 489 ms`)
- `GET /login` (`n=20`): rata-rata **`135,4 ms`** (`min 58 ms`, `P50 78,5 ms`, `max 821 ms`)
- `GET /` Landing Page (`n=20`): rata-rata **`313,6 ms`** (`min 81 ms`, `P50 196 ms`, `max 1.871 ms`)
- `GET /dashboard/pelanggan` (`n=240` under 40 concurrent users): rata-rata **`386,8 ms`** (`min 287 ms`, `P50 344,5 ms`, `P95 653,9 ms`, `max 1.091 ms`, throughput `9,19 req/s`)

### B. Endpoint dengan Kueri Basis Data Supabase Cloud (Titik Latensi Utama)
- `GET /api/catalog` (`n=20` pada pemanasan awal `TG-02`): rata-rata **`1.665,5 ms`** (`min 960 ms`, `max 2.363 ms`)
- `GET /api/catalog?stock_filter=all` (`n=240` pada `TG-05`): rata-rata **`1.092,7 ms`** (`min 774 ms`, `P50 901,5 ms`, `P95 1.827 ms`, `max 2.018 ms`)
- `GET /api/catalog?search=...` (`n=20`, 8 kata kunci CSV): berkisar **`1.056 – 1.689 ms`** rata-rata
- `GET /api/catalog/[id]` (`n=20`, ID dinamis `22222222-0030-4444-8888-000000000030`): rata-rata **`834,4 ms`** (`min 513 ms`, `max 1.108 ms`)
- `GET /api/health` (`n=240` pada `TG-05`): rata-rata **`721,5 ms`** (`min 507 ms`, `P50 577 ms`, `P95 1.229,9 ms`, `max 1.749 ms`)

### C. Verifikasi Keamanan & Kontrol Akses (`TG-03` — `40 / 40` Lulus)
- Penutupan `/register` (`307` ke `/login`): rata-rata `392,5 ms`
- Redirect proteksi `/dashboard/penjual` (`307` ke `/login`): rata-rata `64,5 ms`
- Seluruh 15 endpoint terproteksi (`/api/products`, `/api/categories`, `/api/transactions`, `/api/debts`, `/api/inventory/forecast`, `/api/reports/financial-summary`, `/api/customer/debts`, `/api/customer/transactions`, `POST /api/customer/receipts`, `POST /api/orders`, `POST /api/payment/checkout`, `POST /api/chat`, `POST /api/ai/parse-transaction`, `POST /api/customer/receipts/scan`, & webhook signature palsu `POST /api/payment/notification`) menolak dengan HTTP **`401 Unauthorized`** dalam rata-rata **`281 – 493 ms`**.
- Pengujian anti-leak memastikan field **`cost_price` tidak pernah muncul** pada seluruh respons `/api/catalog` maupun `/api/catalog/[id]`.

---

## 4. Analisis Akar Masalah & Rekomendasi Optimasi

1. **Penyebab Latensi ~700–1.600 ms pada API Dinamis (Bukan Error Server):**
   - Latensi minimum `GET /api/health` yang hanya mengambil `select('id').limit(1)` sudah berada di `507 ms`. Hal ini menunjukkan biaya *round-trip* jaringan antara Vercel Serverless Function dan instance Supabase Cloud PostgreSQL berada di kisaran ~`300–550 ms` per kueri.
   - Di `src/app/api/catalog/route.ts`, kueri `products` dan `categories` dieksekusi **secara berurutan (`await` satu per satu)** dengan `select('*')` serta ditandai `force-dynamic`, sehingga total waktunya ~2× *round-trip* (`900–1.665 ms`, mencapai `2.363 ms` saat *cold-start* koneksi).

2. **Kelayakan Operasional UMKM Saat Ini:**
   - Dengan **0% error rate** di bawah gempuran **40 pengguna bersamaan (`28,2 req/s` puncak)** dan halaman etalase SSR merespon rata-rata **`386,8 ms`**, kapasitas sistem **sudah jauh melampaui** beban harian riil Warung Kelontong Ibu Helwiyah.

3. **Rekomendasi Peningkatan Performa (Jika Dikembangkan Lebih Lanjut):**
   1. **Paralelkan Kueri di `/api/catalog` (`Promise.all`):** Menjalankan kueri `products` dan `categories` secara paralel dan hanya memilih kolom publik (tanpa `select('*')`) berpotensi memangkas waktu respons katalog ~35–45%.
   2. **Cache HTTP Pendek (`CDN Stale-While-Revalidate`) pada Etalase Publik:** Mengizinkan caching pendek (mis. `10–15` detik) pada `GET /api/catalog` bila stok sedang tidak kritis untuk menurunkan beban koneksi database saat ramai pengunjung.
   3. **Server-Side Filtering:** Melakukan filter `search` / `category` / `stock_filter` langsung di klausa SQL Supabase apabila jumlah SKU kelak tumbuh ratusan/ribuan item.

---

## 5. Artefak Hasil Uji 1.000 Sampel
- Log mentah JMeter: `hasil-1000/sprint4-1000.jtl`
- Statistik JSON: `hasil-1000/html-report/statistics.json`
- Dashboard Grafik Interaktif: `hasil-1000/html-report/index.html`
