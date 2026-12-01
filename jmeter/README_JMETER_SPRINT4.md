# Apache JMeter 5.6.3 — Full Sprint 4 Test Plan (WADIRA)

## Isi Folder `jmeter/`
- `Wadira_Sprint4_Full_TestPlan.jmx` — Skenario uji lengkap Sprint 4 (42 HTTP Sampler + Assertions + CSV + Dynamic ID + Load Test).
- `data/search_keywords.csv` — Data kata kunci pencarian barang warung (`beras`, `indomie`, `minyak`, `gula`, `kopi`, `rokok`, `telur`, `galon`).
- `Buka_JMeter_GUI.bat` — Membuka JMeter GUI langsung memuat `Wadira_Sprint4_Full_TestPlan.jmx`.
- `Jalankan_LoadTest_Sprint4.bat` — Menjalankan uji beban CLI & membuat HTML Dashboard Report otomatis ke `hasil/html-report/index.html`.
- `hasil/sprint4-result.jtl` & `hasil/html-report/` — Hasil pengujian resmi Sprint 4 terhadap `https://wadira-warung.vercel.app` (**340 sampel**, **0,00% error**, throughput **8,53 req/s**, rata-rata latensi **586,7 ms**).

*(Catatan: Installer biner `apache-jmeter-5.6.3` / `OpenJDK` tidak ikut di-commit ke Git agar repositori tetap ringan. Skrip `.bat` otomatis mendeteksi instalasi JMeter pada `JMETER_HOME`, `PATH`, atau folder kerja lokal.)*

## Cakupan 5 Thread Group (Sprint 4)
1. **TG-01 Publik UI, Login, PWA & TWA APK (8 Sampler):** `/`, `/login`, `/dashboard/pelanggan`, `/offline`, `/manifest.webmanifest`, `/sw.js`, `/.well-known/assetlinks.json`, dan `/api/health`.
2. **TG-02 Katalog & Detail Produk + Anti-Leak Modal (4 Sampler):** `/api/catalog` (ekstrak `prodId` dinamis + verifikasi tidak ada `cost_price`), pencarian CSV `?search=${keyword}&stock_filter=in_stock`, `/api/catalog/${prodId}`, dan `/dashboard/pelanggan/produk/${prodId}`.
3. **TG-03 Keamanan RBAC, Penutupan `/register`, & Anti-Tampering (20 Sampler):** Verifikasi redirect `/register` & `/dashboard/penjual`, pemeriksaan respons anonim `/api/auth/session` & `/api/customer/receipts`, penolakan `401` seluruh API penjual/pelanggan tanpa sesi, penolakan `401` webhook Midtrans ber-signature palsu, dan `404` produk fiktif.
4. **TG-04 API Penjual Terotentikasi (7 Sampler — Opsional Aman):** Aktif otomatis apabila properti `SELLER_AUTH_BASIC` diisi `Base64(email:password)` akun penjual/admin untuk menguji `/api/products`, `/api/categories`, `/api/transactions`, `/api/debts`, `/api/inventory/forecast` (SMA 3 Periode), `/api/reports/financial-summary`, dan `/api/ai/parse-transaction`.
5. **TG-05 Load & Concurrency Test (3 Sampler × 20 Users × 3 Loops):** Simulasi 20 pengguna bersamaan pada `/api/health`, `/api/catalog`, dan `/dashboard/pelanggan`.

## Cara Menjalankan
1. **Pastikan Apache JMeter 5.6.3 & Java (JDK 17/21) tersedia** (ekstrak `apache-jmeter-5.6.3` di folder ini / `../../jmeter/apache-jmeter-5.6.3`, atau set `JMETER_HOME` & `JAVA_HOME`).
2. **Membuka di GUI:** Klik ganda `Buka_JMeter_GUI.bat`, lalu tekan tombol **Start (Ctrl+R)**.
3. **Menghasilkan Dashboard HTML Report (Produksi Vercel):** Klik ganda `Jalankan_LoadTest_Sprint4.bat`.
4. **Menguji Server Lokal (`http://localhost:3000`):** `Jalankan_LoadTest_Sprint4.bat local`
5. **Mengaktifkan TG-04 (Authenticated Seller APIs):**
   Isi nilai `SELLER_AUTH_BASIC` di **Test Plan → User Defined Variables**, atau jalankan CLI:
   `jmeter -n -t Wadira_Sprint4_Full_TestPlan.jmx -JSELLER_AUTH_BASIC=<base64_email_password> -l hasil\sprint4-auth.jtl`
