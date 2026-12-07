// Render & Interaksi Kartu
function renderCard(cardData) {
  const container = document.getElementById('card-container');
  if (!cardData) return;

  // Jika kartu tipe Before-After Slider
  if (cardData.action === "SHOW_SLIDER") {
    container.innerHTML = `
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-5 w-full h-full flex flex-col justify-between shadow-2xl quiz-card">
        <div>
          <span class="text-xs font-semibold px-2.5 py-1 bg-indigo-900/50 text-indigo-400 rounded-full border border-indigo-700/50">
            ${cardData.category}
          </span>
          <h3 class="text-xl font-bold mt-3 text-slate-100">${cardData.title}</h3>
          
          <!-- Before After Interactive Slider -->
          <div class="before-after-container my-3 h-36 bg-slate-950 border border-slate-800 relative rounded-lg select-none">
            <div class="absolute inset-0 flex items-center justify-center text-xs text-red-400 font-mono bg-slate-950">
              [Lama: Web Statis & Membosankan]
            </div>
            <div id="slider-after" class="after-image bg-indigo-950 border-r-2 border-indigo-500 flex items-center justify-center text-xs text-emerald-400 font-mono" style="width: 50%;">
              [Baru: Kuis Kartu Interaktif ✨]
            </div>
          </div>
          <input type="range" id="beforeAfterRange" min="0" max="100" value="50" class="w-full accent-indigo-500 cursor-pointer">
        </div>
        <p class="text-xs text-slate-400 text-center">Geser slider di atas untuk membandingkan</p>
      </div>
    `;

    setTimeout(() => {
      const range = document.getElementById('beforeAfterRange');
      const afterBox = document.getElementById('slider-after');
      if (range && afterBox) {
        range.addEventListener('input', (e) => {
          afterBox.style.width = `${e.target.value}%`;
        });
      }
    }, 50);
  } else {
    // Tampilan Kartu Standard
    container.innerHTML = `
      <div class="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full h-full flex flex-col justify-between shadow-2xl quiz-card">
        <div>
          <span class="text-xs font-semibold px-2.5 py-1 bg-indigo-900/50 text-indigo-400 rounded-full border border-indigo-700/50">
            ${cardData.category}
          </span>
          <h3 class="text-xl font-bold mt-4 text-slate-100">${cardData.title}</h3>
          <p class="text-slate-400 text-sm mt-3 leading-relaxed">${cardData.description}</p>
        </div>
        <div class="text-xs text-slate-500 text-center font-medium">Klik Tombol Pilihan Di Bawah</div>
      </div>
    `;
  }

  // Update Label Tombol
  document.getElementById('lbl-left').innerText = cardData.optionA?.label || "Pilihan A";
  document.getElementById('lbl-right').innerText = cardData.optionB?.label || "Pilihan B";
}