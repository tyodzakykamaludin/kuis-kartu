// Data Alur Cerita Kuis Kartu
const storyCards = [
  {
    id: 1,
    title: "ProyekDimulai.js",
    category: "Fase 1: Konsep",
    description: "Klien meminta dibuatkan website interaktif untuk tamu & pengunjung. Pendekatan mana yang kamu pilih?",
    optionA: { label: "Form Standar", effect: { fokus: 10, energi: -5 } },
    optionB: { label: "Kuis Kartu Interaktif", effect: { kreatif: 25, energi: -10 } }
  },
  {
    id: 2,
    title: "TantanganBug.exe",
    category: "Fase 2: Debugging",
    description: "Terjadi banyak bug saat animasi kartu dijalankan! Kamu harus membereskannya lewat minigame.",
    optionA: { label: "Basi / Lewati", effect: { fokus: -15 } },
    optionB: { label: "Bereskan Bug 👾", action: "OPEN_GAME" }
  },
  {
    id: 3,
    title: "TransformasiUI.css",
    category: "Fase 3: Refactoring",
    description: "Bagaimana cara membuktikan ke klien bahwa tampilan web yang baru jauh lebih interaktif dibanding versi lama?",
    optionA: { label: "Kirim Screenshot", effect: { kreatif: 5 } },
    optionB: { label: "Buat Slider Before-After", action: "SHOW_SLIDER", effect: { kreatif: 20, fokus: 10 } }
  }
];