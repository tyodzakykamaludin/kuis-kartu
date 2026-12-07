// Minigame 2D Bug Dodger Canvas
class MiniGame {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.player = { x: 135, y: 220, w: 30, h: 30, speed: 5 };
    this.bugs = [];
    this.score = 0;
    this.isRunning = false;
    this.animId = null;
  }

  start() {
    this.player.x = 135;
    this.bugs = [];
    this.score = 0;
    this.isRunning = true;
    document.getElementById('game-score').innerText = '0';
    this.loop();
  }

  stop() {
    this.isRunning = false;
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  movePlayer(dir) {
    if (!this.isRunning) return;
    if (dir === 'left') this.player.x = Math.max(0, this.player.x - 20);
    if (dir === 'right') this.player.x = Math.min(this.canvas.width - this.player.w, this.player.x + 20);
  }

  loop() {
    if (!this.isRunning) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Spawn Bug
    if (Math.random() < 0.05) {
      this.bugs.push({ x: Math.random() * (this.canvas.width - 20), y: 0, speed: 2 + Math.random() * 2 });
    }

    // Render & Update Player
    this.ctx.fillStyle = '#6366f1';
    this.ctx.fillRect(this.player.x, this.player.y, this.player.w, this.player.h);

    // Render & Update Bugs
    this.ctx.fillStyle = '#ef4444';
    for (let i = 0; i < this.bugs.length; i++) {
      let b = this.bugs[i];
      b.y += b.speed;
      this.ctx.fillRect(b.x, b.y, 18, 18);

      // Collision Check
      if (
        b.x < this.player.x + this.player.w &&
        b.x + 18 > this.player.x &&
        b.y < this.player.y + this.player.h &&
        b.y + 18 > this.player.y
      ) {
        audio.playTone(180, 'sawtooth', 0.3);
        this.stop();
        alert(`Game Over! Skor kamu: ${this.score}`);
        return;
      }
    }

    // Filter Bug Luar Layar
    this.bugs = this.bugs.filter(b => {
      if (b.y > this.canvas.height) {
        this.score += 10;
        document.getElementById('game-score').innerText = this.score;
        return false;
      }
      return true;
    });

    this.animId = requestAnimationFrame(() => this.loop());
  }
}

const minigame = new MiniGame('gameCanvas');