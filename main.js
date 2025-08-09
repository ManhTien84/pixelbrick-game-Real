const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
ctx.imageSmoothingEnabled = false;

const sfxPop = new Audio('assets/pop.mp3');
const sfxWin = new Audio('assets/win.mp3');

let levelIndex = parseInt(localStorage.getItem('pixelbrick_level') || 0);
let score = parseInt(localStorage.getItem('pixelbrick_score') || 0);
let pieces = [], placedCount = 0, combo = 0;

function loadLevel() {
  const L = LEVELS[levelIndex];
  pieces = L.pieces.map(p=>({...p,w:60,h:60,grabbed:false,justSnapped:null}));
  placedCount = 0;
  combo = 0;
  document.getElementById('score').textContent = score;
  document.getElementById('level').textContent = levelIndex + 1;
  document.getElementById('mult').textContent = '1x';
}
loadLevel();

function trySnap(p) {
  const t = LEVELS[levelIndex].targets[0];
  const dist = Math.hypot((p.x+p.w/2)-t.x, (p.y+p.h/2)-t.y);
  if (dist < 40) {
    p.x = t.x - p.w/2;
    p.y = t.y - p.h/2;
    placedCount++;
    combo++;
    let mult = combo >= 4 ? 3 : combo >= 2 ? 2 : 1;
    score += 100 * mult;
    document.getElementById('score').textContent = score;
    document.getElementById('mult').textContent = mult + 'x';
    p.justSnapped = {t: performance.now()};
    sfxPop.currentTime = 0;
    sfxPop.play();
    if (placedCount >= LEVELS[levelIndex].targets.length) {
      sfxWin.play();
      levelIndex = (levelIndex + 1) % LEVELS.length;
      localStorage.setItem('pixelbrick_level', levelIndex);
      localStorage.setItem('pixelbrick_score', score);
      setTimeout(loadLevel, 500);
    }
  }
}

let active = null;
canvas.addEventListener('mousedown', e=>{
  const x = e.offsetX, y = e.offsetY;
  for (let i = pieces.length - 1; i >= 0; i--) {
    let p = pieces[i];
    if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) {
      active = p;
      p.offsetX = x - p.x; p.offsetY = y - p.y;
      break;
    }
  }
});
canvas.addEventListener('mouseup', ()=>{
  if (active) { trySnap(active); active = null; }
});
canvas.addEventListener('mousemove', e=>{
  if (active) { active.x = e.offsetX - active.offsetX; active.y = e.offsetY - active.offsetY; }
});
window.addEventListener('keydown', e=>{
  if (e.key.toLowerCase() === 'r' && active) { active.rot = (active.rot + 90) % 360; }
});

function drawShape(x, y, w, h, shape, color, rot = 0, scale = 1) {
  ctx.save();
  ctx.translate(x + w/2, y + h/2);
  ctx.rotate(rot * Math.PI / 180);
  ctx.scale(scale, scale);
  ctx.translate(-w/2, -h/2);
  ctx.fillStyle = color;
  switch (shape) {
    case 'square':
      ctx.fillRect(0, 0, w, h); break;
    case 'circle':
      ctx.beginPath();
      ctx.arc(w/2, h/2, w/2, 0, Math.PI * 2); ctx.fill(); break;
    case 'triangle':
      ctx.beginPath();
      ctx.moveTo(w/2, 0); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill(); break;
    case 'hexagon':
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = Math.PI/3 * i;
        ctx.lineTo(w/2 + (w/2) * Math.cos(angle), h/2 + (h/2) * Math.sin(angle));
      }
      ctx.closePath(); ctx.fill(); break;
  }
  ctx.restore();
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of pieces) {
    let sc = 1;
    if (p.justSnapped) {
      let age = (performance.now() - p.justSnapped.t) / 200;
      if (age < 1) sc = 1 + 0.2 * Math.sin(age * Math.PI);
      else p.justSnapped = null;
    }
    drawShape(p.x, p.y, p.w, p.h, p.shape, p.color, p.rot, sc);
  }
  requestAnimationFrame(render);
}
render();

document.getElementById('nextBtn').onclick = ()=>{
  levelIndex = (levelIndex + 1) % LEVELS.length;
  localStorage.setItem('pixelbrick_level', levelIndex);
  loadLevel();
};
document.getElementById('resetBtn').onclick = ()=>{
  localStorage.removeItem('pixelbrick_level');
  localStorage.removeItem('pixelbrick_score');
  levelIndex = 0; score = 0;
  loadLevel();
};