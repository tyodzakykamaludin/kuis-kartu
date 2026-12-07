// Script Utama / Orchestrator
let currentCardIndex = 0;
let stats = { fokus: 100, kreatif: 50, energi: 100 };

document.addEventListener('DOMContentLoaded', () => {
  renderCard(storyCards[currentCardIndex]);
  updateStats();

  // Tombol Pilihan A
  document.getElementById('btn-left').addEventListener('click', () => {
    audio.playTone(350, 'sine');
    handleChoice('optionA');
  });

  // Tombol Pilihan B
  document.getElementById('btn-right').addEventListener('click', () => {
    audio.playTone(550, 'sine');
    handleChoice('optionB');
  });

  // Event Minigame
  document.getElementById('btn-start-game').addEventListener('click', () => {
    minigame.start();
  });

  document.getElementById('btn-close-game').addEventListener('click', () => {
    minigame.stop();
    showSection('card-section');
  });

  document.getElementById('btn-game-left').addEventListener('click', () => minigame.movePlayer('left'));
  document.getElementById('btn-game-right').addEventListener('click', () => minigame.movePlayer('right'));

  // Keyboard Game Controls
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') minigame.movePlayer('left');
    if (e.key === 'ArrowRight') minigame.movePlayer('right');
  });

  // Restart Button
  document.getElementById('btn-restart').addEventListener('click', () => {
    currentCardIndex = 0;
    stats = { fokus: 100, kreatif: 50, energi: 100 };
    updateStats();
    showSection('card-section');
    renderCard(storyCards[currentCardIndex]);
  });
});

function handleChoice(optionKey) {
  const card = storyCards[currentCardIndex];
  const selectedOption = card[optionKey];

  if (selectedOption?.effect) {
    if (selectedOption.effect.fokus) stats.fokus = Math.min(100, Math.max(0, stats.fokus + selectedOption.effect.fokus));
    if (selectedOption.effect.kreatif) stats.kreatif = Math.min(100, Math.max(0, stats.kreatif + selectedOption.effect.kreatif));
    if (selectedOption.effect.energi) stats.energi = Math.min(100, Math.max(0, stats.energi + selectedOption.effect.energi));
    updateStats();
  }

  if (selectedOption?.action === "OPEN_GAME") {
    showSection('game-section');
    return;
  }

  nextCard();
}

function nextCard() {
  currentCardIndex++;
  if (currentCardIndex < storyCards.length) {
    renderCard(storyCards[currentCardIndex]);
  } else {
    audio.playSuccess();
    showSection('cert-section');
  }
}

function updateStats() {
  document.getElementById('stat-fokus').innerText = stats.fokus;
  document.getElementById('stat-kreatif').innerText = stats.kreatif;
  document.getElementById('stat-energi').innerText = stats.energi;
}

function showSection(sectionId) {
  ['card-section', 'game-section', 'cert-section'].forEach(id => {
    document.getElementById(id).classList.add('hidden');
  });
  document.getElementById(sectionId).classList.remove('hidden');
}