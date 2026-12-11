# Panduan Rilis Asli Madura: GitHub + Supabase + Cloudflare Pages

Ikuti 4 langkah singkat di bawah ini untuk merilis aplikasi **Asli Madura** ke internet secara gratis, cepat, dan aman.

---

## Langkah 1 — Upload Proyek ke GitHub

1. Buat akun/masuk ke [github.com](https://github.com) lalu klik **New Repository** (misal nama: `asli-madura-store`).
2. Di komputer/terminal proyek Anda, jalankan perintah berikut:
   ```bash
   git init
   git add .
   git commit -m "Rilis perdana Asli Madura"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/asli-madura-store.git
   git push -u origin main
   ```
   *(File rahasia `.env*` otomatis diabaikan oleh `.gitignore` sehingga aman.)*

---

## Langkah 2 — Siapkan Database Supabase (Gratis)

1. Buka [supabase.com](https://supabase.com), masuk, lalu klik **New Project** (pilih region terdekat: **Singapore**).
2. Setelah proyek siap, buka menu **SQL Editor** di sidebar kiri → klik **New Query**.
3. Buka file **`supabase/schema.sql`** dari proyek ini, salin seluruh isinya, tempel ke SQL Editor Supabase, lalu klik **Run**.
   - Ini otomatis membuat tabel `products`, `orders`, `coupons`, `store_settings`, `affiliates`, `user_shipping_profiles`, `admin_users` lengkap dengan keamanan **Row Level Security (RLS)**.
4. Buka **Project Settings → API**, lalu catat dua nilai berikut:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon public key** (`eyJ...`)
5. *(Opsional untuk Login Google di Supabase)*: Buka **Authentication → Providers → Google**, aktifkan dan masukkan Google Client ID & Secret Anda.

---

## Langkah 3 — Deploy ke Cloudflare Pages

1. Buka [dash.cloudflare.com](https://dash.cloudflare.com) → menu **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
2. Pilih repository GitHub `asli-madura-store` yang baru Anda buat.
3. Isi **Build Settings** persis seperti berikut:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Buka bagian **Environment variables (Production)** lalu tambahkan variabel berikut:
   | Nama Variabel | Nilai |
   | --- | --- |
   | `NODE_VERSION` | `20` |
   | `VITE_SUPABASE_URL` | Project URL dari Langkah 2 |
   | `VITE_SUPABASE_ANON_KEY` | Anon Public Key dari Langkah 2 |
   | `GEMINI_API_KEY` | *(Opsional, untuk AI Konsultasi)* API Key Gemini Anda — pilih **Encrypt / Secret** |
   | `APP_URL` | URL Cloudflare Pages Anda (misal `https://asli-madura.pages.dev`) |
5. Klik **Save and Deploy**. Tunggu ±1–2 menit hingga status **Success**.

---

## Langkah 4 — Pasang Domain Kustom & Uji Aplikasi

1. Di Cloudflare Pages → tab **Custom domains** → klik **Set up a custom domain** (misal `aslimadura.com`).
2. Jika memakai Google Sign-In Firebase/Supabase, tambahkan domain produksi Anda ke daftar **Authorized Domains** / **Redirect URLs**.
3. Setiap kali Anda `git push` ke GitHub, Cloudflare Pages akan otomatis membangun dan memperbarui website dalam hitungan menit!

---

## Ringkasan File Siap Rilis yang Sudah Tersedia
- `public/_redirects` — Routing SPA agar halaman tidak pernah 404 saat di-refresh.
- `public/_headers` — Header keamanan, izin layar penuh (`fullscreen=(self)`), dan cache PWA optimal.
- `wrangler.toml` — Konfigurasi Cloudflare Pages resmi.
- `functions/api/gemini/*` — Serverless API di Cloudflare Pages untuk konsultasi & auto-copy tanpa perlu server VPS.
- `supabase/schema.sql` — Skema database PostgreSQL + keamanan RLS siap tempel.
