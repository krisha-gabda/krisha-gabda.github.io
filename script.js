// ── Isometric cube grid ────────────────────────────────────────────
const scene = document.getElementById('iso-scene');
const GRID = [
  [1,0,1,0,1,0,1],
  [0,1,0,1,0,1,0],
  [1,0,1,1,1,0,1],
  [0,1,1,1,1,1,0],
  [1,0,1,1,1,0,1],
  [0,1,0,1,0,1,0],
  [1,0,1,0,1,0,1],
];
const STEP = 62;

GRID.forEach((row, r) => {
  row.forEach((val, c) => {
    if (!val) return;
    const cube = document.createElement('div');
    cube.className = 'iso-cube' + (Math.random() > 0.6 ? ' cube-b' : '');
    cube.innerHTML = `<div class="cube-face cube-top"></div><div class="cube-face cube-front"></div><div class="cube-face cube-right"></div>`;
    const x = (c - r) * (STEP * 0.5);
    const y = (c + r) * (STEP * 0.25);
    const z = (Math.random() * 40);
    cube.style.left = (220 + x) + 'px';
    cube.style.top  = (80 + y) + 'px';
    cube.style.transform = `translateZ(${z}px)`;
    cube.style.opacity = 0.4 + Math.random() * 0.6;
    scene.appendChild(cube);

    // Floating animation
    const delay = Math.random() * 4;
    const dur   = 3 + Math.random() * 3;
    cube.style.animation = `floatCube ${dur}s ${delay}s ease-in-out infinite`;
  });
});

const style = document.createElement('style');
style.textContent = `
@keyframes floatCube {
  0%,100%{transform:translateZ(var(--fz,0px));}
  50%{transform:translateZ(calc(var(--fz,0px) + 16px));}
}`;
document.head.appendChild(style);

// Set custom z for each cube
document.querySelectorAll('.iso-cube').forEach(c => {
  const z = Math.random() * 30;
  c.style.setProperty('--fz', z + 'px');
  c.style.transform = `translateZ(${z}px)`;
});

// ── Skill towers ───────────────────────────────────────────────────
const skills = [
  { label:'Python',         pct:92, type:'gold' },
  { label:'React',          pct:87, type:'cyan' },
  { label:'SQL',            pct:85, type:'gold' },
  { label:'AI and ML',      pct:82, type:'gold' },
  { label:'PHP',            pct:74, type:'cyan' },
  { label:'RESTful API',    pct:83, type:'cyan' },
  { label:'Security',       pct:77, type:'gold' },
  { label:'JavaScript',     pct:74, type:'cyan' },
  { label:'RAG Pipeline',   pct:82, type:'gold' }
];

const MAX_H = 200;
const towersEl = document.getElementById('towers');

skills.forEach(s => {
  const wrap = document.createElement('div');
  wrap.className = 'tower-wrap' + (s.type==='cyan' ? ' cyan-t' : '');
  wrap.innerHTML = `
    <div class="tower-pct">${s.pct}%</div>
    <div class="tower" style="height:0" data-target="${s.pct / 100 * MAX_H}"></div>
    <div class="tower-label">${s.label}</div>`;
  towersEl.appendChild(wrap);
});

// Animate towers on scroll into view
const towerObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.tower').forEach((t, i) => {
        setTimeout(() => {
          t.style.height = t.dataset.target + 'px';
        }, i * 80);
      });
      towerObs.disconnect();
    }
  });
}, { threshold: 0.3 });
towerObs.observe(document.getElementById('skills'));

// Click to shake tower
document.querySelectorAll('.tower-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    wrap.style.transform = 'scale(1.1) translateY(-8px)';
    setTimeout(() => wrap.style.transform = '', 300);
  });
});

// ── Scroll reveal for projects ─────────────────────────────────────
const revObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, 80 * [...document.querySelectorAll('.proj-iso,.ss')].indexOf(e.target));
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.proj-iso').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity .6s, transform .6s';
  revObs.observe(el);
});
