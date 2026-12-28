// Study Timer - a small Pomodoro timer with Arabic and English labels.
const modes = {
  focus: { minutes: 25 },
  short: { minutes: 5 },
  long: { minutes: 15 }
};

const text = {
  en: {
    title: 'Study Timer',
    focus: 'Focus',
    short: 'Short break',
    long: 'Long break',
    start: 'Start',
    pause: 'Pause',
    reset: 'Reset',
    hint: 'Press space to start',
    doneLabel: 'sessions done today',
    other: 'العربية',
    dir: 'ltr'
  },
  ar: {
    title: 'مؤقت الدراسة',
    focus: 'تركيز',
    short: 'راحة قصيرة',
    long: 'راحة طويلة',
    start: 'ابدأ',
    pause: 'إيقاف مؤقت',
    reset: 'تصفير',
    hint: 'اضغط مسافة للبدء',
    doneLabel: 'جلسات اليوم',
    other: 'English',
    dir: 'rtl'
  }
};

const els = {
  title: document.getElementById('title'),
  time: document.getElementById('time'),
  hint: document.getElementById('hint'),
  start: document.getElementById('start'),
  reset: document.getElementById('reset'),
  lang: document.getElementById('lang'),
  done: document.getElementById('done'),
  doneLabel: document.getElementById('doneLabel'),
  modes: [...document.querySelectorAll('.mode')]
};

let lang = localStorage.getItem('lang') || 'en';
let mode = 'focus';
let left = modes.focus.minutes * 60;
let running = false;
let timer = null;
let doneToday = readDone();

function readDone() {
  const saved = JSON.parse(localStorage.getItem('done') || '{}');
  return saved.date === today() ? saved.count : 0;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function saveDone() {
  localStorage.setItem('done', JSON.stringify({ date: today(), count: doneToday }));
}

function draw() {
  const t = text[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  els.title.textContent = t.title;
  els.start.textContent = running ? t.pause : t.start;
  els.reset.textContent = t.reset;
  els.hint.textContent = running ? '' : t.hint;
  els.lang.textContent = t.other;
  els.done.textContent = doneToday;
  els.doneLabel.textContent = t.doneLabel;
  els.modes.forEach((b) => {
    b.textContent = t[b.dataset.mode];
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  els.time.textContent = clock(left);
}

function clock(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return m + ':' + s;
}

function tick() {
  left -= 1;
  if (left <= 0) {
    finish();
    return;
  }
  els.time.textContent = clock(left);
}

function finish() {
  stop();
  beep();
  if (mode === 'focus') {
    doneToday += 1;
    saveDone();
  }
  left = 0;
  draw();
}

function start() {
  running = true;
  timer = setInterval(tick, 1000);
  draw();
}

function stop() {
  running = false;
  clearInterval(timer);
  timer = null;
}

function toggle() {
  if (running) { stop(); draw(); } else { start(); }
}

function reset() {
  stop();
  left = modes[mode].minutes * 60;
  draw();
}

function switchMode(next) {
  stop();
  mode = next;
  left = modes[mode].minutes * 60;
  draw();
}

function beep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = 880;
  gain.gain.value = 0.08;
  osc.start();
  osc.stop(ctx.currentTime + 0.4);
}

els.start.addEventListener('click', toggle);
els.reset.addEventListener('click', reset);
els.lang.addEventListener('click', () => {
  lang = lang === 'en' ? 'ar' : 'en';
  localStorage.setItem('lang', lang);
  draw();
});
els.modes.forEach((b) => b.addEventListener('click', () => switchMode(b.dataset.mode)));

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') { e.preventDefault(); toggle(); }
  if (e.key === 'r' || e.key === 'R') reset();
});

draw();
