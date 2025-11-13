# PikselAkun: Kuis Akuntansi Retro

Aplikasi kuis flashcard bergaya retro untuk membantu mahasiswa menguasai konsep dasar akuntansi dengan cara yang menyenangkan dan efektif.

PikselAkun adalah aplikasi kuis web bertema retro yang dirancang untuk membantu mahasiswa menguasai mata kuliah Pengantar Akuntansi (EKMA4115). Aplikasi ini mengusung estetika web awal 9-an dengan font pixelated, palet warna neon, dan efek glitch, menciptakan pengalaman belajar yang unik dan menarik. Fungsionalitas utamanya adalah kuis pilihan ganda yang terinspirasi dari logika flashcard Anki, di mana pengguna dapat menilai tingkat kesulitan setiap soal setelah menjawab. Penilaian ini akan digunakan dalam logika aplikasi untuk memprioritaskan soal-soal yang dianggap sulit, memastikan proses belajar yang lebih efisien dan terfokus. Aplikasi ini sepenuhnya berjalan di frontend, dengan semua 45 soal dan logika kuis terkandung dalam satu paket yang responsif dan cepat.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/trisetyop/pikselakun-kuis-akuntansi-retro)

## ✨ Key Features

- **Retro 90s UI/UX:** Antarmuka yang menarik dan nostalgia dengan font pixel, warna neon, dan efek glitch.
- **Pembelajaran Terinspirasi Anki:** Nilai kesulitan soal ('Sulit', 'Sedang', 'Mudah') untuk memprioritaskan soal yang Anda anggap sulit.
- **Konten Komprehensif:** Berisi 45 soal pilihan ganda yang mencakup 12 modul mata kuliah Pengantar Akuntansi EKMA4115.
- **Sepenuhnya Client-Side:** Berjalan sepenuhnya di browser, memastikan pengalaman yang cepat dan responsif tanpa memerlukan backend.
- **Manajemen State dengan Zustand:** Manajemen state yang efisien dan minimalis untuk pengalaman pengguna yang lancar.
- **Desain Responsif:** Tampilan dan fungsionalitas yang sempurna di semua ukuran perangkat, dari mobile hingga desktop.

## 🚀 Technology Stack

- **Framework:** React (with Vite)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **State Management:** Zustand
- **Icons:** Lucide React
- **Animation:** Framer Motion
- **Deployment:** Cloudflare Pages & Workers

## 🏁 Getting Started

Ikuti petunjuk ini untuk mendapatkan salinan lokal dan menjalankannya untuk tujuan pengembangan dan pengujian.

### Prerequisites

Pastikan Anda telah menginstal [Bun](https://bun.sh/) di mesin Anda.

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/pikselakun.git
    cd pikselakun
    ```

2.  **Install dependencies:**
    Gunakan Bun untuk menginstal semua paket yang diperlukan.
    ```sh
    bun install
    ```

## 🛠️ Usage & Development

Untuk memulai server pengembangan lokal, jalankan perintah berikut. Aplikasi akan tersedia di `http://localhost:3000`.

```sh
bun run dev
```

Server akan otomatis me-reload saat Anda membuat perubahan pada file.

### Project Structure

-   `src/pages/HomePage.tsx`: Komponen utama aplikasi yang berisi semua logika UI.
-   `src/lib/questions.ts`: Berisi data statis untuk semua 45 soal kuis.
-   `src/lib/store.ts`: Konfigurasi store Zustand untuk manajemen state global.
-   `src/components/ui/`: Komponen UI dari shadcn/ui.
-   `public/`: Aset statis seperti font dan gambar.

## 📦 Available Scripts

Dalam direktori proyek, Anda dapat menjalankan:

-   `bun run dev`: Menjalankan aplikasi dalam mode pengembangan.
-   `bun run build`: Mem-build aplikasi untuk produksi ke folder `dist`.
-   `bun run lint`: Menjalankan linter ESLint untuk memeriksa masalah kode.
-   `bun run deploy`: Mem-build dan men-deploy aplikasi ke Cloudflare Workers.

## ☁️ Deployment

Proyek ini dikonfigurasi untuk deployment yang mudah ke Cloudflare Pages.

Untuk men-deploy, jalankan perintah berikut:

```sh
bun run deploy
```

Ini akan mem-build aplikasi dan men-deploy-nya menggunakan Wrangler CLI. Pastikan Anda telah mengautentikasi Wrangler dengan akun Cloudflare Anda (`wrangler login`).

Atau, deploy langsung dari repositori GitHub Anda dengan satu klik:

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/trisetyop/pikselakun-kuis-akuntansi-retro)

## 🤝 Contributing

Kontribusi membuat komunitas open source menjadi tempat yang luar biasa untuk belajar, menginspirasi, dan berkreasi. Setiap kontribusi yang Anda buat sangat **dihargai**.

Jika Anda memiliki saran untuk meningkatkan proyek ini, silakan fork repo dan buat pull request. Anda juga dapat membuka issue dengan tag "enhancement".

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Didistribusikan di bawah Lisensi MIT. Lihat `LICENSE` untuk informasi lebih lanjut.