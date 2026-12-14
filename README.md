# Tryout Ujian Komprehensif Teknik Kimia — DTK FT UGM

Aplikasi web simulasi CBT persiapan Ujian Komprehensif Teknik Kimia dengan **5 paket tryout unik (total 150 soal terverifikasi)** mencakup seluruh 15 kategori resmi.

## Fitur Utama
- **5 Paket Unik (Paket 1–5)** @ 30 soal berbeda + **Mode Acak 150 Soal** + **Drill Fokus Kategori Sulit (< 35%)** + **Ulangi Soal Salah**.
- **Pengacakan Otomatis:** Urutan soal maupun opsi jawaban `a–d` diacak setiap kali memulai sesi.
- **Timer 180 Menit & Auto-Submit:** Menyimpan waktu akhir (`endTime`) sehingga tetap akurat meski tab ditutup, dan otomatis mengumpulkan seluruh jawaban yang terisi saat waktu habis.
- **Navigasi & Flag:** Grid nomor soal interaktif dengan filter `Semua / Belum / Flag` dan catatan coretan per soal.
- **Tanpa Pengurangan Nilai:** Benar `+1`, salah/kosong `0`.
- **Mode Gelap Default:** Nyaman dipakai belajar malam hari (dapat diubah ke mode terang).
- **Review Percobaan & Buka Kunci Pembahasan:** Nilai akhir dan total Benar/Salah tampil langsung setelah submit; rincian nomor soal mana yang benar/salah, analisis kategori, pembahasan lengkap, serta unduh PDF terbuka setelah mengunggah bukti transaksi donasi seikhlasnya yang valid ke **ABEL JULIO** (Bank Mandiri `1800012505279` atau GoPay `085172333324`).

---

## Panduan Deploy ke GitHub & Vercel (3 Langkah)

### 1. Push ke GitHub
Buat repository baru (kosong, tanpa README) di [github.com/new](https://github.com/new), lalu jalankan di dalam folder `tryout-kompre-dtk`:

```bash
git remote add origin https://github.com/<USERNAME_GITHUB>/<NAMA_REPO>.git
git push -u origin main
```

### 2. Import & Deploy di Vercel
1. Buka [vercel.com/new](https://vercel.com/new) dan login menggunakan akun GitHub.
2. Pilih repository yang baru di-push, biarkan **Framework Preset: Other** (konfigurasi sudah tersedia di `vercel.json` dan `api/health.js`).
3. Klik **Deploy** — website otomatis online dengan URL `https://<nama-project>.vercel.app`.

### 3. Uji Lokal
Cukup buka `index.html` di browser atau jalankan:
```bash
python -m http.server 8080
```
