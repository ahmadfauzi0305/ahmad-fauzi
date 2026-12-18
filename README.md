# Portofolio 3D — Ahmad Fauzi

Website portofolio 3D bertema **Dark Futuristik (Emerald / Obsidian)** yang dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Three Fiber (Three.js)**, dan **Framer Motion**.

Dirancang **tanpa database** sehingga ringan, minim perawatan, dan **100% gratis untuk di-hosting di Vercel (Hobby Plan)**.

## Fitur Utama
- **Kartu ID Cyber 3D Interaktif (Dua Sisi):** Menampilkan foto profilmu (`public/images/profile.jpg`) di sisi depan dengan bingkai HUD emerald dan kredensial teknis + data-matrix di sisi belakang. Dapat dimiringkan mengikuti kursor, diputar 360° dengan geseran, serta dibalik 180° lewat tombol.
- **Latar Spasial 3D Ringan:** Grid dan partikel WebGL berperforma ringan tanpa membebani browser.
- **Satu File Pusat Konten:** Semua teks *Tentang Saya*, *Keahlian*, *Proyek*, *Pendidikan*, dan *Kontak* ada di `src/data/portfolio.ts`.
- **Kontak Langsung Tanpa Formulir:** Tombol langsung ke Email (dengan fitur salin cepat), WhatsApp, GitHub, LinkedIn, dan Instagram.

---

## Cara Menjalankan di Komputer Lokal

Pastikan **Node.js (v18 atau lebih baru)** sudah terpasang.

```bash
# 1. Masuk ke folder proyek
cd ahmad-fauzi-portfolio-3d

# 2. Install seluruh dependensi
npm install

# 3. Jalankan server development
npm run dev
```

Buka browser di `http://localhost:3000`.

---

## Cara Mengedit Isi Portofolio Secara Manual

1. Buka file **`src/data/portfolio.ts`**.
2. Ubah teks sesuai datamu pada bagian:
   - `profile`: nama, peran, deskripsi singkat, dan `cvUrl` (jika ingin menampilkan tombol Unduh CV, taruh file PDF di `public/cv-ahmad-fauzi.pdf` lalu isi `cvUrl: '/cv-ahmad-fauzi.pdf'`).
   - `about`: paragraf *Tentang Saya* dan spesifikasi profil.
   - `skills`: daftar keahlian dan teknologi yang dikuasai.
   - `projects`: daftar proyek aslimu lengkap dengan tautan Demo & GitHub.
   - `education`: riwayat pendidikan, organisasi, dan pengalaman.
   - `contact`: ganti `email`, `whatsappNumber` (format `628xxxx` tanpa `+`), dan tautan `socials` (GitHub, LinkedIn, Instagram).
3. Jika suatu saat ingin mengganti foto profil, cukup timpa file **`public/images/profile.jpg`** dengan foto barumu.

---

## Cara Deploy Gratis ke Vercel

1. Buat repositori baru di **GitHub** (misalnya `portofolio-3d`), lalu push proyek ini:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Portofolio 3D Ahmad Fauzi"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/portofolio-3d.git
   git push -u origin main
   ```
2. Buka [vercel.com](https://vercel.com) dan login menggunakan akun GitHub.
3. Klik **Add New → Project**, lalu pilih repositori `portofolio-3d`.
4. Biarkan pengaturan build default (**Framework Preset: Next.js**, tanpa environment variable karena tidak memakai database).
5. Klik **Deploy** — dalam ~1–2 menit website portofolio 3D-mu sudah online gratis di domain `.vercel.app`!
