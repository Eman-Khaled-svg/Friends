// ===== PASSWORD =====
function checkPass() {
  const input = document.getElementById('passInput');
  const error = document.getElementById('passError');
  if (input.value === SITE_PASSWORD) {
    const screen = document.getElementById('passwordScreen');
    document.getElementById('existingContent').hidden = true;
    document.getElementById('loveGame').hidden = false;
    document.body.classList.add('love-game-active');
    screen.style.transition = 'opacity 0.5s ease';
    screen.style.opacity = '0';
    setTimeout(() => screen.style.display = 'none', 500);
    strike();
  } else {
    error.classList.remove('hidden');
    input.value = '';
    input.focus();
    setTimeout(() => error.classList.add('hidden'), 3000);
  }
}

// ===== TABS =====
function switchTab(name, btn) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== NAME =====
document.querySelectorAll('.nm').forEach(e => e.textContent = BOY_NAME);

// ===== COUNTER =====
const fmtDate = d => d.toLocaleDateString('ar-EG', { year:'numeric', month:'long', day:'numeric' });
const num = n => n.toLocaleString('ar-EG');
document.getElementById('sinceLabel').textContent = 'من يوم ما بقينا أصحاب — ' + fmtDate(MEET_DATE);
function tick() {
  let diff = Math.max(0, Math.floor((Date.now() - MEET_DATE.getTime()) / 1000));
  const d = Math.floor(diff / 86400); diff %= 86400;
  const h = Math.floor(diff / 3600); diff %= 3600;
  const m = Math.floor(diff / 60), s = diff % 60;
  cD.textContent = num(d); cH.textContent = num(h); cM.textContent = num(m); cS.textContent = num(s);
}
tick(); setInterval(tick, 1000);

function annivTick() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const next = new Date(now.getFullYear(), MEET_DATE.getMonth(), MEET_DATE.getDate());
  if (next < today) next.setFullYear(next.getFullYear() + 1);
  const years = next.getFullYear() - MEET_DATE.getFullYear();
  const days = Math.round((next - today) / 86400000);
  document.getElementById('annivLine').innerHTML = days === 0
    ? '<i class="fa-solid fa-champagne-glasses ms-1"></i> النهاردة ذكرى صداقتنا الـ' + num(years)
    : '<i class="fa-solid fa-bolt ms-1"></i> فاضل ' + num(days) + ' يوم على ذكرى صداقتنا الـ' + num(years);
}
annivTick(); setInterval(annivTick, 3600000);

// ===== OUR STORY =====
(function () {
  const addDays = n => new Date(MEET_DATE.getTime() + n * 86400000);
  const addYears = n => { const d = new Date(MEET_DATE); d.setFullYear(d.getFullYear() + n); return d; };
  const items = [
    { t: 'اليوم اللي اتعرفنا فيه', d: MEET_DATE, note: 'اليوم اللي بدأت فيه صداقتنا', start: true },
    { t: 'أول 100 يوم', d: addDays(100) },
    { t: 'سنة كاملة مع بعض', d: addYears(1) },
    { t: 'سنتين صحوبية وسند', d: addYears(2) },
    { t: 'تلات سنين', d: addYears(3) },
    { t: 'أربع سنين', d: addYears(4) }
  ];
  const now = Date.now();
  const box = document.getElementById('story');
  let nextShown = false;
  items.forEach(it => {
    const past = it.d.getTime() <= now;
    if (!past && nextShown) return;
    let note = it.note || '';
    if (!past) {
      nextShown = true;
      note = 'فاضل ' + num(Math.ceil((it.d.getTime() - now) / 86400000)) + ' يوم';
    }
    const el = document.createElement('div');
    el.className = 'relative rounded-2xl border bg-navy/80 px-4 py-4 leading-loose ' +
      (it.start ? 'border-gold shadow-[0_0_30px_rgba(212,175,55,.18)] ' : 'border-gold/30 ') + (past ? '' : 'border-dashed');
    el.innerHTML =
      '<span class="absolute top-4 -start-[34px] grid h-6 w-6 place-items-center rounded-full border-[1.5px] border-gold text-xs ' +
      (past ? 'bg-gold text-ink' : 'bg-navy text-gold') + '"><i class="fa-solid fa-bolt"></i></span>' +
      '<h3 class="font-display text-lg text-gold2">' + it.t + (past ? '' : ' <span class="text-sm text-mute">— الجاي</span>') + '</h3>' +
      '<small class="text-mute">' + fmtDate(it.d) + '</small>' +
      (note ? '<div>' + note + '</div>' : '');
    box.appendChild(el);
  });
})();

// ===== TRAITS + WORDS =====
TRAITS.forEach(x => {
  const el = document.createElement('div');
  el.className = 'rounded-2xl border border-gold/35 bg-gradient-to-br from-navy2/70 to-ink/70 p-5 text-center leading-loose transition hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(212,175,55,.3)]';
  el.innerHTML = '<i class="fa-solid ' + x.ic + ' text-3xl text-gold2 drop-shadow-[0_0_8px_rgba(244,220,140,.8)]"></i>' +
    '<h3 class="font-display mt-1 text-lg text-gold2">' + x.t + '</h3><p class="text-mute">' + x.d + '</p>';
  document.getElementById('traits').appendChild(el);
});
WORDS.forEach(x => {
  const el = document.createElement('div');
  el.className = 'rounded-2xl border border-gold/35 border-s-4 border-s-gold bg-gradient-to-br from-navy2/70 to-ink/70 px-5 py-4 text-lg leading-loose';
  el.innerHTML = '<h3 class="font-display text-lg text-gold2">' + x.t + '</h3>' + x.d;
  document.getElementById('words').appendChild(el);
});

// ===== MESSAGES FORM =====
function sendMessage() {
  const name = document.getElementById('senderName').value.trim();
  const text = document.getElementById('msgText').value.trim();
  if (!name || !text) { alert('اكتب اسمك ورسالتك'); return; }
  const bubble = document.createElement('div');
  bubble.className = 'mb-3 rounded-2xl border border-gold/30 bg-navy/80 px-4 py-4';
  bubble.innerHTML =
    '<div class="mb-1 font-bold text-gold2">' + escHtml(name) + '</div>' +
    '<div class="whitespace-pre-wrap leading-loose">' + escHtml(text) + '</div>' +
    '<div class="mt-2 text-sm text-mute">' + fmtDate(new Date()) + '</div>';
  const list = document.getElementById('messagesList');
  list.insertBefore(bubble, list.firstChild);
  document.getElementById('senderName').value = '';
  document.getElementById('msgText').value = '';
  const toast = document.getElementById('successToast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3500);
}
function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ===== LIGHTNING + FALLING BOLTS CANVAS =====
const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');
const flash = document.getElementById('flash');
let sparks = [], bolts = [];

function resizeCanvas() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }

function spawnSpark() {
  return {
    x: Math.random() * canvas.width, y: -30,
    size: 10 + Math.random() * 14,
    speed: 0.7 + Math.random() * 1.4,
    drift: (Math.random() - 0.5) * 0.4,
    rot: (Math.random() - 0.5) * 0.6,
    rotSpeed: (Math.random() - 0.5) * 0.01,
    star: Math.random() < 0.3,
    opacity: 0.35 + Math.random() * 0.5
  };
}
function boltShape(s) {            // small lightning bolt, centered
  ctx.beginPath();
  ctx.moveTo(0.15*s, -0.9*s); ctx.lineTo(-0.55*s, 0.1*s); ctx.lineTo(-0.05*s, 0.1*s);
  ctx.lineTo(-0.2*s, 0.9*s); ctx.lineTo(0.55*s, -0.2*s); ctx.lineTo(0.05*s, -0.2*s);
  ctx.closePath();
}
function starShape(s) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? s * 0.18 : s * 0.7, a = i * Math.PI / 4;
    ctx.lineTo(Math.sin(a) * r, -Math.cos(a) * r);
  }
  ctx.closePath();
}

// jagged bolt via midpoint displacement
function jag(x1, y1, x2, y2, off, out) {
  if (off < 4) { out.push([x2, y2]); return; }
  const mx = (x1 + x2) / 2 + (Math.random() - 0.5) * off;
  const my = (y1 + y2) / 2 + (Math.random() - 0.5) * off * 0.3;
  jag(x1, y1, mx, my, off / 2, out);
  jag(mx, my, x2, y2, off / 2, out);
}
function makeBolt(x) {
  const pts = [[x, 0]];
  jag(x, 0, x + (Math.random() - 0.5) * 160, canvas.height * (0.45 + Math.random() * 0.3), 150, pts);
  const branches = [];
  for (let i = 8; i < pts.length - 4; i += 10 + Math.floor(Math.random() * 10)) {
    const b = [pts[i]];
    jag(pts[i][0], pts[i][1], pts[i][0] + (Math.random() - 0.5) * 220, pts[i][1] + 90 + Math.random() * 120, 60, b);
    branches.push(b);
  }
  return { pts, branches, life: 1 };
}
function strike() {
  if (!canvas.width) return;
  bolts.push(makeBolt(canvas.width * (0.15 + Math.random() * 0.7)));
  flash.style.opacity = '1';
  setTimeout(() => flash.style.opacity = '0', 120);
}
function drawPath(p) {
  ctx.beginPath();
  p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
  ctx.stroke();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (sparks.length < 18 && Math.random() < 0.06) sparks.push(spawnSpark());
  sparks = sparks.filter(p => p.y < canvas.height + 40);
  sparks.forEach(p => {
    p.y += p.speed; p.x += p.drift; p.rot += p.rotSpeed;
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    ctx.fillStyle = p.star ? '#fff6d6' : '#d4af37';
    ctx.shadowColor = '#f4dc8c'; ctx.shadowBlur = 10;
    p.star ? starShape(p.size) : boltShape(p.size);
    ctx.fill();
    ctx.restore();
  });
  bolts = bolts.filter(b => b.life > 0.02);
  bolts.forEach(b => {
    ctx.save();
    ctx.globalAlpha = b.life;
    ctx.shadowColor = '#f4dc8c'; ctx.shadowBlur = 24;
    ctx.strokeStyle = '#fff6d6'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
    drawPath(b.pts);
    ctx.lineWidth = 1.2;
    b.branches.forEach(drawPath);
    ctx.restore();
    b.life *= 0.93;
  });
  requestAnimationFrame(animate);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animate();
setInterval(() => { if (Math.random() < 0.8) strike(); }, 9000);