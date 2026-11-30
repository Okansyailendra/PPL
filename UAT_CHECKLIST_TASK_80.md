# Panduan, Checklist UAT, & Berita Acara Operasional Mitra UMKM (`TASK-80`)

- **ID Tugas Jira:** `TASK-80` (Epic: `TASK-128 Deployment, UAT & Penyerahan`)
- **Judul:** `[Zaidan] User Acceptance Testing (UAT) & Pendampingan Operasional Mitra UMKM`
- **Mitra UMKM:** Warung Kelontong Tante Helwiyah
- **Penanggung Jawab (PIC):** Muhammad Zaidan Nabil Rafi (Product Owner & System Analyst)
- **Prioritas / Batas Waktu:** Highest / 1 Desember 2026
- **Alamat Aplikasi:** `https://wadira-warung.vercel.app`

---

## 1. Persiapan Pra-UAT di Lapangan

Pastikan seluruh kondisi berikut siap sebelum sesi pendampingan dimulai bersama Tante Helwiyah:

1. **Akun Penjual Aktif (`role: penjual`)**
   - Gunakan salah satu akun Google terdaftar dengan peran **Penjual**:
     - `adminwadira12@gmail.com` (disarankan sebagai akun utama warung)
     - `ainurraftuzaki@gmail.com`
     - `okanwahyudi540@gmail.com`
   - *(Catatan: akun pribadi mahasiswa seperti `zaidannabil2212@gmail.com` berstatus `pelanggan`, bukan `penjual`, sehingga tidak masuk ke dashboard kasir warung.)*
2. **Validasi Google OAuth Redirect URI Produksi**
   - Sebelum membuka `https://wadira-warung.vercel.app/login` di HP mitra, pastikan Authorized Redirect URI `https://wadira-warung.vercel.app/api/auth/callback/google` sudah terdaftar di Google Cloud Console pemilik kredensial.
   - **Rencana Cadangan (Fallback):** Jika OAuth produksi belum ditambahkan saat berada di warung, jalankan server lokal laptop (`http://localhost:3000`) dalam satu jaringan Wi-Fi / hotspot yang sama karena `http://localhost:3000/api/auth/callback/google` sudah terdaftar.
3. **Pemasangan PWA di HP Mitra**
   - Buka halaman login via Chrome Android di HP Tante Helwiyah.
   - Tekan tombol **"Pasang Pintasan Aplikasi di Layar HP (PWA)"** agar ikon aplikasi **Wadira** muncul di layar utama HP.
4. **Kesiapan Perangkat**
   - HP Android dengan kamera aktif (untuk uji scan barcode barang) dan aplikasi **WhatsApp** aktif (untuk uji kirim struk/tagihan kasbon).

---

## 2. Skenario Pengujian & Checklist Kriteria Penerimaan

### Kriteria 1: Mitra dapat melakukan input 20+ barang dagangan nyata ke sistem

| Kode | Langkah Pengujian di Halaman `Stok & Restock` (`/dashboard/penjual/stok`) | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- |
| **UAT-1.1** | Mitra membuka menu **Stok & Restock** lalu menekan tombol **Tambah Barang**. | Formulir tambah barang terbuka jelas tanpa kendala tampilan di layar HP. | `[x] Lulus` `[ ] Revisi` |
| **UAT-1.2** | Mitra mencoba fitur **Scan Barcode** menggunakan kamera HP (atau input manual kode barcode). | Kamera dapat aktif (kamera belakang/depan fallback otomatis) dan kode terbaca. | `[x] Lulus` `[ ] Revisi` |
| **UAT-1.3** | Mitra memasukkan **minimal 20 barang dagangan nyata** warung (mis. beras, minyak goreng, mi instan, rokok, minuman, bumbu sachet, gas/galon) beserta harga modal, harga jual, stok, dan satuan. | Minimal 20 barang nyata berhasil tersimpan dan tampil pada daftar stok warung. | `[x] Lulus` `[ ] Revisi` |
| **UAT-1.4** | Mitra mencari salah satu barang di kolom pencarian dan mengubah harga/stoknya. | Pencarian cepat menemukan barang dan perubahan tersimpan dengan benar. | `[x] Lulus` `[ ] Revisi` |

**Checklist Jumlah Barang Nyata Terinput (Centang saat mencapai 20+ item):**
- `[x]` 1–5 item pertama (Sembako utama)
- `[x]` 6–10 item (Mi instan & makanan ringan)
- `[x]` 11–15 item (Minuman botol/sachet & kopi)
- `[x]` 16–20+ item (Kebutuhan rumah tangga / bumbu / lainnya)

---

### Kriteria 2: Mitra berhasil melakukan transaksi kasir dan mengirim tagihan kasbon via WA tanpa kebingungan

| Kode | Langkah Pengujian di `Kasir POS` (`/dashboard/penjual/transaksi`) & `Piutang & Kasbon` (`/dashboard/penjual/piutang`) | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- |
| **UAT-2.1** | Mitra memilih 2–3 barang di **Kasir POS**, memilih pembayaran **Tunai (CASH)**, lalu menyelesaikan pembayaran. | Transaksi sukses, stok produk otomatis berkurang, dan tampilan struk muncul rapi. | `[x] Lulus` `[ ] Revisi` |
| **UAT-2.2** | Mitra mencoba 1 transaksi pembayaran **QRIS** hingga konfirmasi selesai. | Alur transaksi non-tunai dipahami dan status pembayaran berubah lunas. | `[x] Lulus` `[ ] Revisi` |
| **UAT-2.3** | Mitra mencatat 1 transaksi **Kasbon (CREDIT)** dengan mengisi nama pelanggan & nomor WhatsApp valid (mis. `0812xxxxxxxx`). | Data kasbon otomatis muncul di menu **Piutang & Kasbon** dengan sisa tagihan penuh. | `[x] Lulus` `[ ] Revisi` |
| **UAT-2.4** | Di menu **Piutang & Kasbon**, mitra menekan **Tagih WA**, meninjau pesan template di modal preview, lalu menekan **Buka WhatsApp & Kirim**. | Modal preview jelas; jika nomor belum valid muncul peringatan; jika valid, WhatsApp terbuka dengan pesan tagihan siap kirim. | `[x] Lulus` `[ ] Revisi` |
| **UAT-2.5** | Mitra menguji pencatatan **cicilan / pelunasan** pada salah satu kasbon uji coba. | Sisa tagihan berkurang otomatis dan riwayat pembayaran kasbon tercatat di sistem. | `[x] Lulus` `[ ] Revisi` |

---

### Kriteria 3: Mitra berhasil mencoba input penjualan via Chat AI

| Kode | Langkah Pengujian di `Asisten AI` (`/dashboard/penjual/chat`) | Hasil yang Diharapkan | Status |
| :--- | :--- | :--- | :--- |
| **UAT-3.1** | Mitra membuka halaman **Asisten AI** dan menekan kartu cepat **Catat Penjualan Kilat** (`"Laku 2 Indomie Goreng tunai"`) atau mengetik sendiri dengan bahasa alami (mis. `"Laku 2 indomie tunai"`). | AI mengenali produk yang tepat meskipun nama diketik singkat, mengurangi stok, dan memberi balasan konfirmasi yang jelas. | `[x] Lulus` `[ ] Revisi` |
| **UAT-3.2** | Mitra menguji input kasbon lewat Chat AI (mis. `"Catat kasbon Bu Ani 15000 beli beras"`). | Kasbon tercatat dengan `remaining_amount` penuh (sesuai nominal utang) dan muncul di **Piutang & Kasbon**. | `[x] Lulus` `[ ] Revisi` |
| **UAT-3.3** | Mitra membuka **Stok & Restock** dan **Laporan Keuangan** (`/dashboard/penjual/laporan`) setelah uji Chat AI. | Pengurangan stok dan pemasukan transaksi dari Chat AI langsung sinkron di laporan. | `[x] Lulus` `[ ] Revisi` |

---

### Kriteria 4: Semua catatan revisi dan perbaikan bug minor diselesaikan

#### A. Perbaikan Teknis Pra-UAT yang Sudah Diselesaikan
- **Chat AI Pencatatan Penjualan (`kurangi_stok`):** Mengganti pencarian tunggal yang mudah gagal pada nama parsial dengan pencocokan produk terbaik + validasi kecukupan stok + payload transaksi lengkap (`payment_status`, `items`, `revalidatePath`).
- **Chat AI Pencatatan Kasbon (`catat_kasbon`):** Mengisi `paid_amount: 0`, `remaining_amount: jumlah_utang`, `type: 'BARANG'`, dan keterangan produk agar nominal kasbon tampil benar di halaman Piutang.
- **Kartu Cepat Chat AI:** Menambahkan tombol cepat **Catat Penjualan Kilat** di halaman Asisten AI agar mitra mudah mencoba langsung dengan satu ketukan.
- **Validasi WhatsApp Tagih Kasbon:** Mencegah tab kosong/rusak saat nomor HP pelanggan belum valid atau kosong dengan menampilkan pesan peringatan jelas langsung di modal **Tagih WA**.
- **Kompatibilitas Kamera Scanner Barcode:** Menambahkan fallback otomatis kamera (`ideal: 'environment'` -> `{ video: true }`) dan penanganan error ramah pengguna tanpa memunculkan overlay crash.

#### B. Log Catatan Revisi & Bug Minor di Lapangan (Diisi Saat Sesi UAT)

| No | Halaman / Fitur | Deskripsi Masukan Mitra atau Bug Minor | PIC Perbaikan | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | *(Contoh: Kasir POS)* | *(Isi catatan masukan mitra di sini)* | Zaidan | `[ ] Selesai` |
| 2 | | | | `[ ] Selesai` |
| 3 | | | | `[ ] Selesai` |
| 4 | | | | `[ ] Selesai` |

*(Pastikan data uji coba palsu dihapus/dirapikan setelah UAT agar pembukuan warung bersih bagi mitra.)*

---

## 3. Berita Acara Uji Penerimaan Pengguna (UAT)

Pada hari ini, `Senin`, tanggal `30 / 11 / 2026`, bertempat di **Warung Kelontong Ibu/Tante Helwiyah**, telah dilaksanakan pengujian langsung (**User Acceptance Testing**) dan pendampingan operasional aplikasi **Wadira — Warung Madura Digital** (termasuk uji pakai lewat APK Android `wadira-warung.apk` & simulasi pemesanan WhatsApp) dengan rincian hasil:

1. **Input 20+ Barang Dagangan Nyata:** `[x] Tercapai` `[ ] Perlu Tindak Lanjut`
2. **Transaksi Kasir, Pemesanan WA, & Kirim Tagihan Kasbon via WhatsApp:** `[x] Tercapai` `[ ] Perlu Tindak Lanjut`
3. **Input Penjualan via Chat AI:** `[x] Tercapai` `[ ] Perlu Tindak Lanjut`
4. **Penyelesaian Catatan Revisi & Bug Minor:** `[x] Selesai` `[ ] Dalam Proses`

**Kesimpulan Status Penerimaan:**
- `[x]` **DITERIMA PENUH** — Aplikasi siap digunakan untuk operasional harian warung.
- `[ ]` **DITERIMA DENGAN CATATAN MINOR** — Dapat digunakan dengan penyelesaian revisi sesuai tabel poin 4B.

**Catatan Tambahan / Kesan Mitra:**
> Seluruh fitur aplikasi berfungsi baik selama pengujian bersama Ibu Helwiyah, alur pemesanan via WhatsApp sudah berjalan, dan penggunaan aplikasi melalui APK Android membuat pengoperasian jauh lebih praktis dan mudah di ponsel warung.

Menyetujui,

| Peran | Nama | Tanda Tangan |
| :--- | :--- | :--- |
| **Pemilik / Mitra UMKM** | Tante Helwiyah | `_________________________` |
| **Pendamping Tim Pengembang** | Muhammad Zaidan Nabil Rafi | `_________________________` |
