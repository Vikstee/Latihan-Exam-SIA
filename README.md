# SAP AC010 Exam Studio

Aplikasi latihan ujian interaktif **SAP AC010 (Batch 1 & Batch 2)** berbasis **Next.js (App Router) + React + Tailwind CSS** dengan desain modern terinspirasi dari UI **PelajarIn**.

## Fitur Utama

- **64 Soal Terverifikasi (100% Sesuai Referensi)** lengkap dengan pilihan jawaban, kunci jawaban, highlight kuning PDF, dan penjelasan konsep (*Concept Explanation*).
- **6 Modul Topik SAP AC010**: Org & G/L, Accounts Payable, Accounts Receivable, Asset Accounting, Bank & Cash Journal, serta Financial Closing & Valuation.
- **2 Mode Pengerjaan**:
  - **Practice Mode**: Feedback instan, kunci jawaban ber-highlight kuning, dan pembahasan langsung setelah memilih.
  - **Exam Mode**: Simulasi ujian dengan timer (`45 detik × jumlah soal`, 48 menit untuk 64 soal), navigasi nomor soal, dan auto-submit saat waktu habis.
- **Pengaturan Cerdas**: Acak urutan soal, acak pilihan jawaban A/B/C/D (aman untuk opsi *"all of the above"* dan True/False), serta latihan khusus **Bank Soal Salah**.
- **Study Guide & Pencarian**: Cari seluruh 64 soal berdasarkan kata kunci, modul, atau status pernah salah.
- **Responsif Lintas Perangkat & OS**: Mobile (Android/iOS dengan *safe-area* dan *bottom tab navigation*), Tablet, hingga Desktop (Windows/macOS dengan *sidebar navigation* dan *keyboard shortcuts*).
- **Light & Dark Mode** (default Light Mode ungu PelajarIn).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Deploy ke Vercel

1. Push repository ini ke GitHub / GitLab / Bitbucket, lalu import di [vercel.com/new](https://vercel.com/new) (Framework Preset: **Next.js** terdeteksi otomatis).
2. Atau deploy langsung lewat CLI:

```bash
npx vercel --prod
```
