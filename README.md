<div align="center">

# 🎴 Kuis Kartu — Cyber Quest

### Petualangan keputusan berbasis kartu, mini-game arcade, dan sertifikat digital — semuanya di browser!

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas_2D-8B5CF6?style=for-the-badge)
![Web Audio](https://img.shields.io/badge/Web_Audio_API-EC4899?style=for-the-badge)

*Geser kartu. Ambil keputusan. Hadapi konsekuensinya.*

</div>

---

## ✨ Tentang Game

**Kuis Kartu (Cyber Quest)** adalah game web interaktif di mana kamu berperan sebagai developer yang harus menyelamatkan sebuah website yang kaku dan membosankan. Di setiap kartu kamu dihadapkan pada dua pilihan, dan **setiap pilihan mengubah status karaktermu**. Bijaklah memilih, karena Fokus, Energi, dan Reputasi bisa habis!

Selesaikan semua kartu, taklukkan mini-game, lalu cetak **Sertifikat Digital** sebagai bukti kamu adalah *Architect Card Master*. 🎖️

## 🎮 Fitur Utama

| | Fitur | Penjelasan |
|---|---|---|
| 🎴 | **Kuis Kartu Keputusan** | 5 kartu cerita dengan dua pilihan. Bisa **swipe** (geser) atau klik tombol. |
| 📊 | **Status RPG** | Pantau 4 status: 🧠 **Fokus**, 💡 **Kreativitas**, ⚡ **Energi**, dan 🏆 **Reputasi**. |
| 🕹️ | **Arcade Bug Dodger 2D** | Tangkap *Kapsul Kode* (cyan), hindari *Bug Kritis* (pink). Capai skor **150** dengan 3 nyawa! |
| 🗺️ | **Journey Cards** | Galeri kartu perjalanan yang mengeluarkan nada synth saat diklik. |
| 🔄 | **Before vs After Slider** | Bandingkan website statis lama dengan versi gamifikasi lewat slider interaktif. |
| 📜 | **Sertifikat Digital** | Menang di mini-game, tulis namamu, cetak sertifikat, dan salin teksnya. |
| 🔊 | **Efek Suara Sintetis** | Semua suara dibuat langsung dengan Web Audio API, tanpa file audio. Bisa di-mute kapan saja. |
| 📱 | **Responsif** | Nyaman dimainkan di laptop maupun HP (ada kontrol sentuh). |

## 🕹️ Cara Bermain

1. **Tab Kuis Kartu** — baca kartu, lalu pilih kiri atau kanan (geser kartu atau klik tombol).
2. Perhatikan bar status di atas. Pilihan yang tepat menaikkan statusmu, yang keliru bisa menurunkannya.
3. **Tab Arcade Mini** — gerakkan karakter untuk menangkap kapsul dan menghindari bug.
4. Capai **skor 150** untuk membuka **Sertifikat Digital**.
5. **Tab Journey Cards** — geser slider *Before/After* dan klik kartu fase untuk mendengar nada synth.

### ⌨️ Kontrol

| Aksi | Desktop | Mobile |
|---|---|---|
| Pilih kartu | Klik tombol / geser kartu | Geser kartu / tap tombol |
| Gerak kiri | `←` atau `A` | Tombol **👈 Kiri** |
| Gerak kanan | `→` atau `D` | Tombol **Kanan 👉** |

## 🚀 Menjalankan di Komputer

Game ini murni front-end, jadi tidak butuh server khusus.

**Cara cepat** — langsung buka file `index.html` di browser. (Butuh internet agar Tailwind CDN dan Google Fonts termuat.)

**Atau lewat Vite:**

```bash
# 1. Clone repository
git clone https://github.com/USERNAME_GITHUB_KAMU/kuis-kartu.git
cd kuis-kartu

# 2. Install dependensi
npm install

# 3. Jalankan dev server
npm run dev
```

Lalu buka alamat yang muncul di terminal (biasanya `http://localhost:5173`).

## 🛠️ Teknologi

- **HTML5** & **JavaScript (Vanilla)** — logika kartu, status, dan navigasi tab
- **Tailwind CSS** (via CDN) + `style.css` — tampilan dan tema gelap
- **HTML5 Canvas 2D** — mini-game Bug Dodger
- **Web Audio API** — efek suara dan nada synth tanpa file audio
- **Vite** — tooling untuk dev server dan build
- **Google Fonts** — Inter, Fira Code, dan Press Start 2P

## 📁 Struktur Proyek

```
kuis-kartu/
├── index.html        # Game utama (UI + logika kartu, arcade, sertifikat)
├── style.css         # Tema visual tambahan
├── src/              # Sumber tambahan (modul JS dan komponen)
├── public/           # Aset statis (ikon, favicon)
├── package.json      # Skrip dan dependensi
└── vite.config.js    # Konfigurasi Vite
```

## 🌐 Deploy Gratis ke GitHub Pages

1. Buka **Settings → Pages** di repository ini.
2. Pada **Source**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu sebentar, game bisa dimainkan lewat `https://USERNAME_GITHUB_KAMU.github.io/kuis-kartu/`.

## 🗺️ Rencana Pengembangan

- [ ] Tambah lebih banyak kartu dan cabang cerita
- [ ] Beberapa ending berbeda sesuai status akhir
- [ ] Leaderboard skor mini-game
- [ ] Level kesulitan untuk Bug Dodger

## 🤝 Kontribusi

Ide dan saran sangat disambut. Silakan buka *issue* atau kirim *pull request*.

---

<div align="center">

Dibuat dengan ☕ dan banyak 🐛 yang berhasil dihindari.

**⭐ Kalau kamu suka game ini, jangan lupa kasih bintang di repo ini!**

</div>
