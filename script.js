/* ==================== i18n ==================== */
const TRANSLATIONS = {
  pt: {
    introTitle: "Frogger HD",
    introText: "Um remake moderno do clássico arcade de 1981. Atravessa a estrada, cruza o rio e enche as casas de nenúfares antes que o relógio chegue a zero.",
    introSkipBtn: "Saltar",
    eyebrow: "TRAVESSIA CLÁSSICA",
    title1: "Salta. Foge.",
    title2: "Chega a casa.",
    tagline: "Atravessa a estrada, apanha boleia em troncos e tartarugas para cruzar o rio, e enche as cinco casas de nenúfares antes que o tempo se esgote. Cada nível é mais rápido que o anterior.",
    wideField: "Campo alargado",
    music: "Música",
    noMusic: "Música indisponível",
    players: "Jogadores",
    raceGoal: "Conquista mais nenúfares! O jogo acaba quando os cinco estiverem ocupados.",
    raceWin: id => `P${id} venceu!`,
    raceTie: "Empate!",
    diffTadpole: "Girino",
    diffTadpoleMeta: "Rio manso",
    diffFroglet: "Rãzinha",
    diffFrogletMeta: "Rio lento",
    diffEasy: "Fácil",
    diffEasyMeta: "5 vidas",
    diffNormal: "Normal",
    diffNormalMeta: "4 vidas",
    diffHard: "Difícil",
    diffHardMeta: "3 vidas",
    scoreLabel: "Pontos",
    levelLabel: "Nível",
    livesLabel: "Vidas",
    bestLabel: "Melhor",
    timeLabel: "TEMPO",
    pressStartKicker: "TOCA OU PRIME",
    pressStart: "ESPAÇO PARA COMEÇAR",
    pausedTitle: "PAUSA",
    pausedSub: "Espaço ou toque: retomar · Esc: menu principal",
    controlsHint: "⌨️ Setas ou WASD para saltar · Espaço: pausa · Esc: menu",
    pauseHint: "Espaço: pausa · Esc: menu principal",
    fullscreen: "Ecrã inteiro",
    consoleHint: "💡 Dica: abre a consola do navegador para veres pistas de desenvolvimento.",
    footerBy: "Desenvolvido por",
    playAgainBtn: "Jogar Novamente",
    closeBtn: "Fechar",
    levelClear: (n) => `NÍVEL ${n} CONCLUÍDO`,
    levelIncoming: (n) => `NÍVEL ${n}`,
    homeToast: "CASA!",
    squashToast: "ESMAGADO!",
    drownToast: "AFOGADO!",
    timeoutToast: "TEMPO ESGOTADO!",
    extraLifeToast: "🎉 VIDA EXTRA!",
    loseTitle: "Fim de Jogo",
    textGameOver: (lvl) => `O sapo não conseguiu chegar a casa no nível ${lvl}.`,
    statScore: "Pontos",
    statLevel: "Nível",
    statBest: "Recorde",
    newBest: "🏆 Novo recorde!",
    homeScoreToast: (n) => `+${n}`,
  },
  en: {
    introTitle: "Frogger HD",
    introText: "A modern remake of the 1981 arcade classic. Cross the road, ride the river and fill every lily-pad home before the clock hits zero.",
    introSkipBtn: "Skip",
    eyebrow: "CLASSIC CROSSING",
    title1: "Hop. Dodge.",
    title2: "Make it home.",
    tagline: "Cross the road, hitch a ride on logs and turtles across the river, and fill all five lily-pad homes before time runs out. Every level moves a little faster than the last.",
    wideField: "Wide playfield",
    music: "Music",
    noMusic: "Music unavailable",
    players: "Players",
    raceGoal: "Claim the most lily pads! The game ends when all five are taken.",
    raceWin: id => `P${id} wins!`,
    raceTie: "Tie!",
    diffTadpole: "Tadpole",
    diffTadpoleMeta: "Gentle river",
    diffFroglet: "Froglet",
    diffFrogletMeta: "Slow river",
    diffEasy: "Easy",
    diffEasyMeta: "5 lives",
    diffNormal: "Normal",
    diffNormalMeta: "4 lives",
    diffHard: "Hard",
    diffHardMeta: "3 lives",
    scoreLabel: "Score",
    levelLabel: "Level",
    livesLabel: "Lives",
    bestLabel: "Best",
    timeLabel: "TIME",
    pressStartKicker: "TAP OR PRESS",
    pressStart: "SPACE TO START",
    pausedTitle: "PAUSED",
    pausedSub: "Space or tap: resume · Esc: main screen",
    controlsHint: "⌨️ Arrows or WASD to hop · Space: pause · Esc: main screen",
    pauseHint: "Space: pause · Esc: main screen",
    fullscreen: "Fullscreen",
    consoleHint: "💡 Tip: open the browser console for developer hints.",
    footerBy: "Developed by",
    playAgainBtn: "Play Again",
    closeBtn: "Close",
    levelClear: (n) => `LEVEL ${n} CLEARED`,
    levelIncoming: (n) => `LEVEL ${n}`,
    homeToast: "HOME!",
    squashToast: "SQUASHED!",
    drownToast: "DROWNED!",
    timeoutToast: "TIME'S UP!",
    extraLifeToast: "🎉 EXTRA LIFE!",
    loseTitle: "Game Over",
    textGameOver: (lvl) => `The frog didn't make it home on level ${lvl}.`,
    statScore: "Score",
    statLevel: "Level",
    statBest: "Best",
    newBest: "🏆 New record!",
    homeScoreToast: (n) => `+${n}`,
  },
  de: {
    introTitle: "Frogger HD",
    introText: "Eine moderne Neuauflage des Arcade-Klassikers von 1981. Quere die Straße, überwinde den Fluss und besetze alle Seerosenblätter, bevor die Zeit abläuft.",
    introSkipBtn: "Überspringen",
    eyebrow: "KLASSISCHE ÜBERQUERUNG",
    title1: "Hüpf. Weich aus.",
    title2: "Komm heim.",
    tagline: "Quere die Straße, reite auf Baumstämmen und Schildkröten über den Fluss und besetze alle fünf Seerosenblätter, bevor die Zeit abläuft. Jedes Level ist schneller als das vorige.",
    wideField: "Breites Spielfeld",
    music: "Musik",
    noMusic: "Musik nicht verfügbar",
    players: "Spieler",
    raceGoal: "Erobere die meisten Seerosen! Das Spiel endet, wenn alle fünf besetzt sind.",
    raceWin: id => `P${id} gewinnt!`,
    raceTie: "Unentschieden!",
    diffTadpole: "Kaulquappe",
    diffTadpoleMeta: "Sanfter Fluss",
    diffFroglet: "Fröschlein",
    diffFrogletMeta: "Langsamer Fluss",
    diffEasy: "Leicht",
    diffEasyMeta: "5 Leben",
    diffNormal: "Normal",
    diffNormalMeta: "4 Leben",
    diffHard: "Schwer",
    diffHardMeta: "3 Leben",
    scoreLabel: "Punkte",
    levelLabel: "Level",
    livesLabel: "Leben",
    bestLabel: "Rekord",
    timeLabel: "ZEIT",
    pressStartKicker: "TIPPEN ODER DRÜCKEN",
    pressStart: "LEERTASTE ZUM START",
    pausedTitle: "PAUSE",
    pausedSub: "Leertaste oder Tippen: weiter · Esc: Hauptmenü",
    controlsHint: "⌨️ Pfeile oder WASD: hüpfen · Leertaste: Pause · Esc: Hauptmenü",
    pauseHint: "Leertaste: Pause · Esc: Hauptmenü",
    fullscreen: "Vollbild",
    consoleHint: "💡 Tipp: Öffne die Browserkonsole für Entwicklerhinweise.",
    footerBy: "Entwickelt von",
    playAgainBtn: "Nochmal spielen",
    closeBtn: "Schließen",
    levelClear: (n) => `LEVEL ${n} GESCHAFFT`,
    levelIncoming: (n) => `LEVEL ${n}`,
    homeToast: "DAHEIM!",
    squashToast: "PLATTGEFAHREN!",
    drownToast: "ERTRUNKEN!",
    timeoutToast: "ZEIT ABGELAUFEN!",
    extraLifeToast: "🎉 EXTRALEBEN!",
    loseTitle: "Spiel vorbei",
    textGameOver: (lvl) => `Der Frosch hat es in Level ${lvl} nicht nach Hause geschafft.`,
    statScore: "Punkte",
    statLevel: "Level",
    statBest: "Rekord",
    newBest: "🏆 Neuer Rekord!",
    homeScoreToast: (n) => `+${n}`,
  },
  uk: {
    introTitle: "Frogger HD",
    introText: "Сучасний римейк аркадної класики 1981 року. Перейди дорогу, переправся через річку й займи всі латаття, поки не сплив час.",
    introSkipBtn: "Пропустити",
    eyebrow: "КЛАСИЧНА ПЕРЕПРАВА",
    title1: "Стрибай. Ухиляйся.",
    title2: "Дістанься дому.",
    tagline: "Перейди дорогу, переправся через річку на колодах і черепахах та займи всі п’ять латать, поки не сплив час. Кожен рівень швидший за попередній.",
    wideField: "Широке поле",
    music: "Музика",
    noMusic: "Музика недоступна",
    players: "Гравці",
    raceGoal: "Займи найбільше латать! Гра закінчується, коли зайняті всі п’ять.",
    raceWin: id => `Переміг гравець P${id}!`,
    raceTie: "Нічия!",
    diffTadpole: "Пуголовок",
    diffTadpoleMeta: "Тиха річка",
    diffFroglet: "Жабеня",
    diffFrogletMeta: "Повільна річка",
    diffEasy: "Легко",
    diffEasyMeta: "5 життів",
    diffNormal: "Нормально",
    diffNormalMeta: "4 життя",
    diffHard: "Складно",
    diffHardMeta: "3 життя",
    scoreLabel: "Очки",
    levelLabel: "Рівень",
    livesLabel: "Життя",
    bestLabel: "Рекорд",
    timeLabel: "ЧАС",
    pressStartKicker: "ТОРКНИСЬ АБО НАТИСНИ",
    pressStart: "ПРОБІЛ — СТАРТ",
    pausedTitle: "ПАУЗА",
    pausedSub: "Пробіл або дотик — продовжити · Esc — головне меню",
    controlsHint: "⌨️ Стрілки або WASD — стрибок · Пробіл — пауза · Esc — меню",
    pauseHint: "Пробіл — пауза · Esc — головне меню",
    fullscreen: "На весь екран",
    consoleHint: "💡 Порада: відкрий консоль браузера, щоб побачити підказки розробника.",
    footerBy: "Розробник",
    playAgainBtn: "Грати ще раз",
    closeBtn: "Закрити",
    levelClear: (n) => `РІВЕНЬ ${n} ПРОЙДЕНО`,
    levelIncoming: (n) => `РІВЕНЬ ${n}`,
    homeToast: "ВДОМА!",
    squashToast: "РОЗЧАВЛЕНО!",
    drownToast: "ПОТОНУВ!",
    timeoutToast: "ЧАС ВИЙШОВ!",
    extraLifeToast: "🎉 ДОДАТКОВЕ ЖИТТЯ!",
    loseTitle: "Гру закінчено",
    textGameOver: (lvl) => `Жабка не дісталася дому на рівні ${lvl}.`,
    statScore: "Очки",
    statLevel: "Рівень",
    statBest: "Рекорд",
    newBest: "🏆 Новий рекорд!",
    homeScoreToast: (n) => `+${n}`,
  },
};

const LANGUAGES = {
  pt: { flag: "🇵🇹", label: "PT", tag: "pt-PT" },
  en: { flag: "🇬🇧", label: "EN", tag: "en" },
  de: { flag: "🇩🇪", label: "DE", tag: "de" },
  uk: { flag: "🇺🇦", label: "UA", tag: "uk" },
};

const DIFFICULTIES = {
  tadpole: { lives: 8, timeLimit: 90000, speedMul: 0.35, extraLifeScore: 4000, traffic: 0.35, riverSpeed: 0.3, gap: 1.2 },
  froglet: { lives: 6, timeLimit: 55000, speedMul: 0.55, extraLifeScore: 4000, traffic: 0.6, riverSpeed: 0.5, gap: 1.4 },
  easy: { lives: 5, timeLimit: 28000, speedMul: 0.8, extraLifeScore: 4000 },
  normal: { lives: 4, timeLimit: 22000, speedMul: 1.0, extraLifeScore: 6000 },
  hard: { lives: 3, timeLimit: 16000, speedMul: 1.25, extraLifeScore: 8000 },
};

const STORAGE_LANG = "froggerhd:lang";
const STORAGE_SOUND = "froggerhd:sound";
const bestKey = (diff) => `froggerhd:best:${diff}` + (COLS === BASE_COLS ? '' : `:wide:${COLS}`);

/* ==================== Board layout ====================
   Row 0  = home / goal (5 lily-pad slots over water)
   Row 1-5 = river lanes (logs & turtles)
   Row 6  = median (safe)
   Row 7-11 = road lanes (cars, trucks, bikes)
   Row 12 = start (safe) */
const BASE_COLS = 13;
let COLS = BASE_COLS;
const ROWS = 13;
const CELL = 40;
let CW = COLS * CELL;
const CH = ROWS * CELL;

const GOAL_ROW = 0;
const RIVER_ROWS = [1, 2, 3, 4, 5];
const MEDIAN_ROW = 6;
const ROAD_ROWS = [7, 8, 9, 10, 11];
const START_ROW = 12;
const BASE_HOMES = [1, 3, 6, 9, 11];
let HOME_SLOTS = BASE_HOMES;
let START_COL = 6;

const HOP_DURATION = 120;
const DEATH_ANIM_MS = 750;
const HOME_PAUSE_MS = 550;
const LEVEL_PAUSE_MS = 1600;
const INVULNERABLE_MS = 1400;

const DIVE_CYCLE = { up: 4000, warn: 1300, down: 1800 };
const DIVE_TOTAL = DIVE_CYCLE.up + DIVE_CYCLE.warn + DIVE_CYCLE.down;

/* Lane definitions: base speed in px/ms, dir +1 (rightward) / -1 (leftward) */
const LANE_DEFS = {
  1: { kind: "log", dir: 1, baseSpeed: 0.026, width: 3 * CELL, count: 3 },
  2: { kind: "turtle", dir: -1, baseSpeed: 0.034, width: 3 * CELL, count: 3, dive: true, diveOffset: 0 },
  3: { kind: "log", dir: 1, baseSpeed: 0.020, width: 4 * CELL, count: 2 },
  4: { kind: "turtle", dir: -1, baseSpeed: 0.040, width: 2 * CELL, count: 4, dive: true, diveOffset: DIVE_TOTAL / 2 },
  5: { kind: "log", dir: 1, baseSpeed: 0.052, width: 2 * CELL, count: 4 },
  7: { kind: "car", dir: 1, baseSpeed: 0.050, width: 1 * CELL, count: 3 },
  8: { kind: "truck", dir: -1, baseSpeed: 0.038, width: 2 * CELL, count: 2 },
  9: { kind: "car", dir: 1, baseSpeed: 0.065, width: 1 * CELL, count: 4 },
  10: { kind: "bike", dir: -1, baseSpeed: 0.046, width: 0.6 * CELL, count: 5 },
  11: { kind: "car", dir: 1, baseSpeed: 0.080, width: 1 * CELL, count: 3 },
};

const VEHICLE_COLORS = {
  car: ["#ff5f6d", "#4fc3ff", "#ffce54", "#b78bff"],
  truck: ["#ffb347"],
  bike: ["#ff8fd0", "#7ad9ff"],
};

/* ==================== DOM refs ==================== */
const el = (id) => document.getElementById(id);
const canvas = el("game-canvas");
const ctx = canvas.getContext("2d");

const scoreValueEl = el("score-value");
const levelValueEl = el("level-value");
const bestValueEl = el("best-value");
const livesTrack = el("lives-track");
const timerFillEl = el("timer-fill");
const startOverlay = el("start-overlay");
const pauseOverlay = el("pause-overlay");
const waveToast = el("wave-toast");
const gameCard = el("game-card");
const modalOverlay = el("modal-overlay");
const modalIcon = el("modal-icon");
const modalTitle = el("modal-title");
const modalText = el("modal-text");
const modalStats = el("modal-stats");

/* ==================== State ==================== */
const state = {
  lang: [localStorage.getItem(STORAGE_LANG), navigator.language?.slice(0, 2)].find(l => Object.hasOwn(LANGUAGES, l)) || "en",
  soundOn: localStorage.getItem(STORAGE_SOUND) !== "off",
  difficulty: "normal",
  score: 0,
  level: 1,
  lives: 3,
  timeLeft: 0,
  bestRow: START_ROW,
  running: false,
  paused: false,
  over: false,
  transitioning: false,
  invulnerableTimer: 0,
  extraLifeThreshold: 0,
  hop: null,
  queuedMove: null,
  lastWarnTick: -1,
  game: 0,
};

// Delayed game events are dropped if the player has left that game.
function later(fn, ms) {
  const game = state.game;
  setTimeout(() => { if (game === state.game) fn(); }, ms);
}

function t(key, ...args) {
  const value = TRANSLATIONS[state.lang][key];
  return typeof value === "function" ? value(...args) : value;
}

function applyTranslations() {
  syncFullscreen();
  document.documentElement.lang = LANGUAGES[state.lang].tag;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const value = TRANSLATIONS[state.lang][key];
    if (typeof value === "string") node.textContent = value;
  });
  el("lang-label").textContent = LANGUAGES[state.lang].label;
  el("lang-flag").textContent = LANGUAGES[state.lang].flag;
  updateBestDisplay();
}

function setLang(lang) {
  state.lang = lang;
  localStorage.setItem(STORAGE_LANG, lang);
  applyTranslations();
}

el("lang-toggle").addEventListener("click", () => {
  const codes = Object.keys(LANGUAGES);
  setLang(codes[(codes.indexOf(state.lang) + 1) % codes.length]);
  playTone(520, 0.05);
});

/* ==================== Sound ==================== */
const music = new Audio();
const musicEnabled = el('music-enabled');
music.loop = true;
music.volume = 0.20;
music.onloadedmetadata = () => {
  musicEnabled.disabled = false;
  musicEnabled.checked = localStorage.getItem('froggerhd:music') !== 'off';
};
music.onerror = () => {
  musicEnabled.disabled = true;
  musicEnabled.checked = false;
  el('music-label').dataset.i18n = 'noMusic';
  el('music-label').textContent = t('noMusic');
};
music.src = 'original/audio/music.mp3';

function syncMusic() {
  if (!state.running || state.paused || !state.soundOn || music.error || localStorage.getItem('froggerhd:music') === 'off') {
    music.pause();
    if (!state.running && music.readyState) music.currentTime = 0;
  } else {
    music.play().catch(error => {
      if (error.name !== 'AbortError' && !music.error) console.warn('Music playback blocked:', error);
    });
  }
}

musicEnabled.addEventListener('change', () => {
  localStorage.setItem('froggerhd:music', musicEnabled.checked ? 'on' : 'off');
  syncMusic();
});

let audioCtx = null;
let effectsGain;
function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    effectsGain = audioCtx.createGain();
    effectsGain.gain.value = 2.5;
    effectsGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, type = "square", gainValue = 0.05, delay = 0) {
  if (!state.soundOn) return;
  try {
    const ac = ensureAudio();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.value = gainValue;
    osc.connect(gain).connect(effectsGain);
    const startAt = ac.currentTime + delay;
    osc.start(startAt);
    gain.gain.setValueAtTime(gainValue, startAt);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    osc.stop(startAt + duration + 0.02);
  } catch (e) {
    /* audio unsupported */
  }
}

function playSequence(notes) {
  notes.forEach(([freq, delay, duration, type, gain]) => {
    playTone(freq, duration || 0.15, type || "square", gain || 0.05, delay / 1000);
  });
}

el("sound-toggle").addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  if (effectsGain) effectsGain.gain.value = state.soundOn ? 2.5 : 0;
  localStorage.setItem(STORAGE_SOUND, state.soundOn ? "on" : "off");
  syncMusic();
  el("sound-icon").textContent = state.soundOn ? "🔊" : "🔇";
  if (state.soundOn) playTone(440, 0.08);
});

function playHop() { playTone(480, 0.04, "square", 0.045); }
function playBump() { playTone(180, 0.05, "square", 0.04); }
function playSplash() { playSequence([[420, 0, 0.08, "sine"], [280, 60, 0.1, "sine"], [160, 140, 0.18, "sine"]]); }
function playSquash() { playSequence([[220, 0, 0.12, "sawtooth"], [140, 90, 0.16, "sawtooth"], [80, 180, 0.22, "sawtooth"]]); }
function playHomeChime() { playSequence([[523, 0, 0.09], [659, 70, 0.09], [784, 140, 0.16]]); }
function playLevelFanfare() { playSequence([[523, 0], [659, 110], [784, 220], [1047, 360, 0.3]]); }
function playExtraLifeChime() { playSequence([[660, 0, 0.1], [880, 90, 0.1], [1100, 180, 0.18]]); }
function playTimeWarning() { playTone(880, 0.05, "square", 0.045); }
function playGameOverSequence() { playSequence([[300, 0, 0.14, "sawtooth"], [230, 140, 0.16, "sawtooth"], [170, 300, 0.2, "sawtooth"], [110, 480, 0.4, "sawtooth"]]); }

/* ==================== Difficulty picker ==================== */
document.querySelectorAll(".diff-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".diff-btn").forEach((b) => {
      b.classList.remove("is-active");
      b.setAttribute("aria-checked", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-checked", "true");
    newGame(btn.dataset.diff);
    playTone(360, 0.08);
  });
});

/* ==================== Entities ==================== */
let cfg = DIFFICULTIES.normal;
let frog;
let lanes = {};
let particles = [];

function makeFrog(col = START_COL) {
  return {
    col, row: START_ROW,
    x: col * CELL, y: START_ROW * CELL,
    dir: { x: 0, y: -1 },
    squash: 0,
  };
}

function levelSpeedMul() {
  return Math.min(1.7, 1 + (state.level - 1) * 0.08);
}

function laneSpeed(row) {
  const assisted = RIVER_ROWS.includes(row) && cfg.riverSpeed !== undefined;
  return LANE_DEFS[row].baseSpeed * (assisted ? cfg.riverSpeed : cfg.speedMul) * levelSpeedMul();
}

function buildLanes() {
  lanes = {};
  Object.keys(LANE_DEFS).forEach((rowKey) => {
    const row = Number(rowKey);
    const def = LANE_DEFS[row];
    const river = RIVER_ROWS.includes(row);
    const assisted = river && cfg.riverSpeed !== undefined;
    const speed = laneSpeed(row);
    const density = river ? 1 : (cfg.traffic ?? 1);
    const count = Math.max(1, Math.round(def.count * COLS / BASE_COLS * density));
    const spacing = CW / count;
    const width = assisted ? spacing - cfg.gap * CELL : def.width;
    // Keep one spare platform beyond the edge so wrapping never opens a large gap.
    const spare = assisted ? 1 : 0;
    const obstacles = [];
    for (let i = -spare; i < count; i++) {
      const startX = i * spacing + (assisted ? (spacing - width) / 2 : Math.random() * spacing * 0.3);
      obstacles.push({
        x: startX,
        width,
        color: randomColorFor(def.kind),
      });
    }
    lanes[row] = {
      def,
      speed,
      vx: def.dir * speed,
      period: CW + spare * spacing,
      obstacles,
    };
  });
}

function randomColorFor(kind) {
  const palette = VEHICLE_COLORS[kind];
  if (!palette) return null;
  return palette[Math.floor(Math.random() * palette.length)];
}

function updateObstacles(dt) {
  Object.values(lanes).forEach((lane) => {
    lane.obstacles.forEach((o) => {
      o.x += lane.vx * dt;
      if (lane.vx > 0 && o.x > CW) o.x -= lane.period;
      if (lane.vx < 0 && o.x + o.width < 0) o.x += lane.period;
    });
  });
}

function turtleDiveState(row) {
  const def = LANE_DEFS[row];
  if (!def.dive || cfg.riverSpeed !== undefined) return { submerged: false, warn: false };
  const now = performance.now();
  const phase = (now + def.diveOffset) % DIVE_TOTAL;
  if (phase < DIVE_CYCLE.up) return { submerged: false, warn: false };
  if (phase < DIVE_CYCLE.up + DIVE_CYCLE.warn) return { submerged: false, warn: true };
  return { submerged: true, warn: false };
}

/* ==================== Movement ==================== */
function requestHop(dx, dy, player = racers[0] || state) {
  if (introOpen) return;
  if (!state.running || state.over) { tryStart(); return; }
  if (state.paused) return;
  if (state.transitioning || player.respawn) return;
  if (player.hop) { player.queuedMove = { dx, dy }; return; }
  doHop(dx, dy, player);
}

function doHop(dx, dy, player) {
  const body = player.body || frog;
  const fromCol = Math.round(body.x / CELL);
  const fromRow = body.row;
  const toCol = fromCol + dx;
  const toRow = fromRow + dy;
  if (toCol < 0 || toCol >= COLS || toRow < 0 || toRow >= ROWS) { playBump(); return; }
  if (toRow === GOAL_ROW) {
    const slotIdx = HOME_SLOTS.indexOf(toCol);
    if (slotIdx !== -1 && state.slots[slotIdx]) { playBump(); return; }
  }
  player.hop = { fromCol, fromRow, toCol, toRow, t: 0, dur: HOP_DURATION };
  if (dx || dy) body.dir = { x: dx, y: dy };
  // Respawn protection ends with the first hop, so it can't be used to cross water or traffic.
  if (player === state) state.invulnerableTimer = 0;
  else player.hop.started = performance.now();
  playHop();
}

function finishHop(player = state) {
  const body = player.body || frog;
  const {toCol, toRow} = player.hop;
  body.col = toCol;
  body.row = toRow;
  body.x = toCol * CELL;
  body.y = toRow * CELL;
  player.hop = null;
  const move = player.queuedMove;
  player.queuedMove = null;
  if (player === state) {
    resolveLanding(toCol, toRow);
    // Check the landing before a buffered hop can carry the frog away from it.
    if (!state.transitioning) handleGroundedRow(body, die);
  } else if (toRow === GOAL_ROW) {
    if (!HOME_SLOTS.includes(toCol)) crashRacer(player, 'drown');
    return;
  } else {
    handleGroundedRow(body, player.onDeath);
    if (player.respawn) return;
  }
  if (move && !state.transitioning) doHop(move.dx, move.dy, player);
}

function resolveLanding(col, row) {
  if (row < state.bestRow) {
    state.bestRow = row;
    state.score += 10;
    updateScoreUI();
    checkExtraLife();
  }
  if (row === GOAL_ROW) {
    const slotIdx = HOME_SLOTS.indexOf(col);
    if (slotIdx === -1 || state.slots[slotIdx]) {
      die("drown");
      return;
    }
    state.slots[slotIdx] = true;
    renderSlotsUI();
    const timeBonus = Math.round(state.timeLeft / 100);
    state.score += 50 + timeBonus;
    updateScoreUI();
    flashToast(`${t("homeToast")} ${t("homeScoreToast", 50 + timeBonus)}`);
    playHomeChime();
    checkExtraLife();
    spawnExplosion(col * CELL + CELL / 2, row * CELL + CELL / 2, "#b9ff8a", 16);
    state.transitioning = true;
    const allFilled = state.slots.every(Boolean);
    later(() => {
      if (allFilled) {
        levelComplete();
      } else {
        respawnFrog();
        state.transitioning = false;
      }
    }, HOME_PAUSE_MS);
  }
}

/* ==================== Life / death ==================== */
function die(reason) {
  if (state.transitioning) return;
  state.transitioning = true;
  state.queuedMove = null;
  const color = reason === "squash" ? "#ff5f6d" : "#8fd7ff";
  spawnExplosion(frog.x + CELL / 2, frog.y + CELL / 2, color, 20);
  gameCard.classList.add("shake");
  setTimeout(() => gameCard.classList.remove("shake"), 400);
  if (reason === "squash" || reason === "timeout") playSquash();
  else playSplash();
  const toastKey = reason === "squash" ? "squashToast" : reason === "timeout" ? "timeoutToast" : "drownToast";
  flashToast(t(toastKey));
  later(() => {
    state.lives--;
    renderLives();
    if (state.lives <= 0) {
      state.transitioning = false;
      endGame();
      return;
    }
    respawnFrog();
    state.invulnerableTimer = INVULNERABLE_MS;
    state.transitioning = false;
  }, DEATH_ANIM_MS);
}

function respawnFrog() {
  frog.col = START_COL; frog.row = START_ROW;
  frog.x = START_COL * CELL; frog.y = START_ROW * CELL;
  frog.dir = { x: 0, y: -1 };
  state.bestRow = START_ROW;
  state.hop = null;
  state.queuedMove = null;
  state.timeLeft = cfg.timeLimit;
  state.lastWarnTick = -1;
  updateTimerUI();
}

function checkExtraLife() {
  if (state.score >= state.extraLifeThreshold) {
    state.lives++;
    renderLives();
    flashToast(t("extraLifeToast"));
    playExtraLifeChime();
    state.extraLifeThreshold += cfg.extraLifeScore;
  }
}

function levelComplete() {
  flashToast(t("levelClear", state.level));
  playLevelFanfare();
  later(() => {
    state.level++;
    updateLevelUI();
    state.slots = HOME_SLOTS.map(() => false);
    renderSlotsUI();
    buildLanes();
    respawnFrog();
    state.transitioning = false;
    flashToast(t("levelIncoming", state.level));
  }, LEVEL_PAUSE_MS);
}

function endGame() {
  document.body.classList.remove("playing");
  state.over = true;
  state.running = false;
  syncMusic();
  playGameOverSequence();
  const best = parseInt(localStorage.getItem(bestKey(state.difficulty)) || "0", 10);
  let isNewBest = false;
  if (state.score > best) {
    localStorage.setItem(bestKey(state.difficulty), String(state.score));
    isNewBest = true;
  }
  modalIcon.textContent = "🐸";
  modalTitle.textContent = t("loseTitle");
  modalText.textContent = t("textGameOver", state.level);
  if (isNewBest) spawnConfetti();
  modalStats.innerHTML = `
    <div class="m-stat">
      <span class="m-stat-value">${state.score}</span>
      <span class="m-stat-label">${t("statScore")}</span>
    </div>
    <div class="m-stat">
      <span class="m-stat-value">${state.level}</span>
      <span class="m-stat-label">${t("statLevel")}</span>
    </div>
    <div class="m-stat">
      <span class="m-stat-value">${isNewBest ? t("newBest") : best}</span>
      <span class="m-stat-label">${t("statBest")}</span>
    </div>
  `;
  updateBestDisplay();
  openModal();
}

/* ==================== HUD ==================== */
function updateScoreUI() { scoreValueEl.textContent = String(state.score); }
function updateLevelUI() { levelValueEl.textContent = String(state.level); }

function renderLives() {
  livesTrack.innerHTML = "";
  for (let i = 0; i < state.lives; i++) {
    const span = document.createElement("span");
    span.className = "life-icon";
    span.textContent = "🐸";
    livesTrack.appendChild(span);
  }
}

function renderSlotsUI() { /* slots are drawn directly on canvas */ }

function updateBestDisplay() {
  const best = localStorage.getItem(bestKey(state.difficulty));
  bestValueEl.textContent = best ? best : "—";
}

function updateTimerUI() {
  const pct = Math.max(0, Math.min(100, (state.timeLeft / cfg.timeLimit) * 100));
  timerFillEl.style.width = `${pct}%`;
  timerFillEl.classList.toggle("is-low", pct <= 25);
}

function flashToast(text) {
  waveToast.textContent = text;
  waveToast.classList.add("is-visible");
  clearTimeout(flashToast._t);
  flashToast._t = setTimeout(() => waveToast.classList.remove("is-visible"), 1300);
}

/* ==================== Particles ==================== */
function spawnExplosion(x, y, color, count = 14) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 40 + Math.random() * 160;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 350 + Math.random() * 250,
      color,
      size: 2 + Math.random() * 2.5,
    });
  }
}
function updateParticles(dt) {
  particles = particles.filter((p) => {
    p.life += dt;
    p.x += p.vx * (dt / 1000);
    p.y += p.vy * (dt / 1000);
    p.vy += 60 * (dt / 1000);
    return p.life < p.maxLife;
  });
}

/* ==================== Collisions ==================== */
function overlaps(ax, aw, bx, bw) {
  return ax < bx + bw && ax + aw > bx;
}

function handleGroundedRow(frog, onDeath) {
  const row = frog.row;
  if (RIVER_ROWS.includes(row)) {
    const lane = lanes[row];
    const dive = turtleDiveState(row);
    const frogMargin = cfg.riverSpeed === undefined ? 6 : CELL / 2 - 4;
    const fx = frog.x + frogMargin;
    const fw = CELL - frogMargin * 2;
    let riding = null;
    for (const o of lane.obstacles) {
      if (overlaps(fx, fw, o.x, o.width)) { riding = o; break; }
    }
    if (!riding || (lane.def.dive && dive.submerged)) {
      onDeath("drown");
      return;
    }
    frog.x += lane.vx * lastDt;
    if (frog.x < -CELL * 0.5 || frog.x > CW - CELL * 0.5) {
      onDeath("drown");
    }
  } else if (ROAD_ROWS.includes(row)) {
    const lane = lanes[row];
    const frogMargin = 8;
    const fx = frog.x + frogMargin;
    const fw = CELL - frogMargin * 2;
    for (const o of lane.obstacles) {
      const carMargin = 3;
      if (overlaps(fx, fw, o.x + carMargin, o.width - carMargin * 2)) {
        onDeath("squash");
        return;
      }
    }
  }
}

/* ==================== Local race ==================== */
const raceControls = [
  { color: '#72ef72', label: '↑ ← ↓ →', keys: ['ArrowUp','ArrowLeft','ArrowDown','ArrowRight'] },
  { color: '#63dcff', label: 'Num 8 4 2 6', keys: ['Numpad8','Numpad4','Numpad2','Numpad6'] },
  { color: '#ffd458', label: 'W A S D', keys: ['KeyW','KeyA','KeyS','KeyD'] },
  { color: '#ff8ad9', label: 'I J K L', keys: ['KeyI','KeyJ','KeyK','KeyL'] }
];
const raceDirections = [[0,-1], [-1,0], [0,1], [1,0]];
let racers = [];
const playerButtons = document.querySelectorAll('[data-players]');
playerButtons.forEach(button => button.addEventListener('click', () => {
  if (state.running) return;
  const count = Number(button.dataset.players);
  playerButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  document.body.classList.toggle('racing', count > 1);
  racers = count === 1 ? [] : raceControls.slice(0, count).map((control, i) => ({
    ...control, id: i + 1
  }));
  newGame();
}));

function placeRacers() {
  // Give each player a straight route to a different home.
  racers.forEach((r, i) => {
    const slot = Math.round(i * (HOME_SLOTS.length - 1) / (racers.length - 1));
    r.spawn = HOME_SLOTS[slot];
    r.onDeath = reason => crashRacer(r, reason);
    r.body = makeFrog(r.spawn);
    r.hop = r.queuedMove = null;
    r.respawn = 0;
  });
}

function crashRacer(r, reason) {
  r.respawn = DEATH_ANIM_MS;
  r.queuedMove = null;
  spawnExplosion(r.body.x + CELL / 2, r.body.y + CELL / 2, r.color);
  if (reason === 'squash') playSquash();
  else playSplash();
}

function updateRace(dt) {
  const arrivals = [];
  for (const r of racers) {
    if (r.respawn) {
      r.respawn = Math.max(0, r.respawn - dt);
      if (!r.respawn) r.body = makeFrog(r.spawn);
    } else if (r.hop) {
      r.hop.t += dt;
      if (r.hop.t >= r.hop.dur) {
        const { started } = r.hop;
        finishHop(r);
        if (!r.respawn && r.body.row === GOAL_ROW) arrivals.push({ r, started });
      }
    } else {
      handleGroundedRow(r.body, r.onDeath);
    }
  }
  // Resolve after all players move; the earlier hop gets a contested pad, not the lower index.
  arrivals.sort((a, b) => a.started - b.started).forEach(({ r }) => claimHome(r));
}

const flowerCount = r => state.slots.filter(owner => owner === r.id).length;

function renderRaceHud() {
  el('race-keys').replaceChildren(...racers.map(r => {
    const label = document.createElement('span');
    label.textContent = `P${r.id} · ${r.label} · 🌺 ${flowerCount(r)}`;
    label.style.color = r.color;
    return label;
  }));
}

function claimHome(r) {
  const slot = HOME_SLOTS.indexOf(r.body.col);
  if (state.slots[slot]) { crashRacer(r, 'drown'); return; }
  state.slots[slot] = r.id;
  r.respawn = HOME_PAUSE_MS;
  r.queuedMove = null;
  spawnExplosion(r.body.x + CELL / 2, r.body.y + CELL / 2, r.color, 16);
  playHomeChime();
  renderRaceHud();
  if (state.slots.every(Boolean)) { endRace(); return; }
  // Speed up in place: rebuilding the lanes would pull logs out from under other players.
  state.level++;
  updateLevelUI();
  Object.entries(lanes).forEach(([row, lane]) => {
    lane.speed = laneSpeed(Number(row));
    lane.vx = lane.def.dir * lane.speed;
  });
  flashToast(`P${r.id} 🌺 · ${t('levelIncoming', state.level)}`);
}

function endRace() {
  state.running = false;
  state.over = true;
  syncMusic();
  const most = Math.max(...racers.map(flowerCount));
  const winners = racers.filter(r => flowerCount(r) === most);
  modalIcon.textContent = '🏆';
  modalTitle.textContent = winners.length === 1 ? t('raceWin', winners[0].id) : t('raceTie');
  modalText.textContent = racers.map(r => `P${r.id}: ${flowerCount(r)} 🌺`).join(' · ');
  modalStats.replaceChildren();
  openModal();
  spawnConfetti();
}

/* ==================== Game setup ==================== */
const wideField = el('wide-field');
wideField.checked = localStorage.getItem('froggerhd:wide') !== 'off';
wideField.addEventListener('change', () => {
  localStorage.setItem('froggerhd:wide', wideField.checked ? 'on' : 'off');
  resizeGame();
});

function fitBoard(width, height) {
  // Odd widths keep the spawn and middle home centered. Freeze the grid during play.
  const target = wideField.checked && height > 0 ? ROWS * width / height : BASE_COLS;
  const cols = Math.max(BASE_COLS, 2 * Math.floor(target / 2) + 1);
  if (cols === COLS) return;
  COLS = cols;
  CW = COLS * CELL;
  START_COL = (COLS - 1) / 2;
  HOME_SLOTS = BASE_HOMES.map(col => Math.round(col * (COLS - 1) / (BASE_COLS - 1)));
  buildLanes();
  frog = makeFrog();
  placeRacers();
  updateBestDisplay();
}

function newGame(difficulty = state.difficulty) {
  document.body.classList.remove("playing");
  cfg = DIFFICULTIES[difficulty];
  state.difficulty = difficulty;
  state.score = 0;
  state.level = 1;
  state.lives = cfg.lives;
  state.timeLeft = cfg.timeLimit;
  state.bestRow = START_ROW;
  state.running = false;
  state.paused = false;
  state.over = false;
  state.transitioning = false;
  state.invulnerableTimer = 0;
  state.extraLifeThreshold = cfg.extraLifeScore;
  state.hop = null;
  state.queuedMove = null;
  state.lastWarnTick = -1;
  state.game++;
  state.slots = HOME_SLOTS.map(() => false);
  particles = [];
  syncMusic();
  waveToast.classList.remove("is-visible");

  buildLanes();
  frog = makeFrog();
  placeRacers();
  renderRaceHud();

  updateScoreUI();
  updateLevelUI();
  renderLives();
  updateBestDisplay();
  updateTimerUI();
  closeModal();
  showStartOverlay();
  console.log(`%c🐸 [dev] novo jogo — dificuldade: ${difficulty}`, "color:#5be23c;font-weight:bold");
}

/* ==================== Intro splash ==================== */
const INTRO_DURATION = 3200;
let introOpen = true;
let introTimer = null;
const introOverlay = el("intro-overlay");
const introProgressFill = el("intro-progress-fill");

function startIntroTimer() {
  introProgressFill.classList.add("is-running");
  introTimer = setTimeout(closeIntro, INTRO_DURATION);
}
function closeIntro() {
  if (!introOpen) return;
  introOpen = false;
  clearTimeout(introTimer);
  introOverlay.classList.remove("is-open");
  ensureAudio();
  playTone(440, 0.07);
}
el("intro-play").addEventListener("click", closeIntro);
introOverlay.addEventListener("click", (e) => { if (e.target === introOverlay) closeIntro(); });
startIntroTimer();

/* ==================== Input ==================== */
function showStartOverlay() {
  startOverlay.classList.remove("is-hidden");
  pauseOverlay.classList.add("is-hidden");
}
function hideStartOverlay() { startOverlay.classList.add("is-hidden"); }

function tryStart() {
  if (state.over) return;
  if (!state.running) {
    document.body.classList.add("playing");
    resizeGame();
    state.running = true;
    syncMusic();
    hideStartOverlay();
    ensureAudio();
  } else if (state.paused) {
    resumeGame();
  }
}
function pauseGame() {
  if (!state.running || state.over) return;
  state.paused = true;
  syncMusic();
  pauseOverlay.classList.remove("is-hidden");
}
function resumeGame() {
  state.paused = false;
  syncMusic();
  pauseOverlay.classList.add("is-hidden");
}
function togglePause() {
  if (!state.running || state.over) return;
  if (state.paused) resumeGame(); else pauseGame();
}

const DIR_KEYS = {
  ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 }, A: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }, D: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 }, W: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 }, S: { x: 0, y: 1 },
};

const fullscreenBtn = el("fullscreen-btn");
function syncFullscreen() {
  const active = !!document.fullscreenElement;
  const label = t("fullscreen");
  fullscreenBtn.setAttribute("aria-pressed", String(active));
  fullscreenBtn.setAttribute("aria-label", label);
  fullscreenBtn.title = `${label} (F11 / Alt+Enter)`;
}
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (error) {
    console.warn("Fullscreen unavailable", error);
  }
}
fullscreenBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", syncFullscreen);

document.addEventListener("keydown", (e) => {
  if (e.key === "F11" || (e.altKey && e.key === "Enter")) {
    e.preventDefault();
    if (!e.repeat) toggleFullscreen();
    return;
  }
  if (e.key === "Escape") {
    e.preventDefault();
    if (e.repeat) return;
    if (introOpen) closeIntro();
    else if (state.running || state.over) newGame();
    else if (document.fullscreenElement) toggleFullscreen();
    return;
  }
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " ", "a", "d", "A", "D", "w", "W", "s", "S", "p", "P"].includes(e.key)) {
    e.preventDefault();
  }
  if (introOpen) {
    if (e.key === " " || e.key === "Enter") closeIntro();
    return;
  }
  if (racers.length) {
    for (const racer of racers) {
      const direction = racer.keys.indexOf(e.code);
      if (direction < 0) continue;
      e.preventDefault();
      if (!e.repeat) requestHop(...raceDirections[direction], racer);
      return;
    }
  }
  const dir = !racers.length && DIR_KEYS[e.key];
  if (dir && !e.repeat) requestHop(dir.x, dir.y);
  else if (e.key === " " && !e.repeat) {
    if (state.running) togglePause();
    else tryStart();
  }
  if (!e.repeat && (e.key === "p" || e.key === "P")) togglePause();
});

startOverlay.addEventListener("click", tryStart);
pauseOverlay.addEventListener("click", resumeGame);

function bindDpad(button, dx, dy) {
  let repeatTimer = null;
  const fire = () => { tryStart(); requestHop(dx, dy); };
  const down = (e) => {
    e.preventDefault();
    button.classList.add("is-pressed");
    fire();
    clearInterval(repeatTimer);
    repeatTimer = setInterval(fire, 190);
  };
  const up = (e) => {
    if (e) e.preventDefault();
    button.classList.remove("is-pressed");
    clearInterval(repeatTimer);
  };
  button.addEventListener("pointerdown", down);
  button.addEventListener("pointerup", up);
  button.addEventListener("pointerleave", up);
  button.addEventListener("pointercancel", up);
}
bindDpad(el("btn-up"), 0, -1);
bindDpad(el("btn-down"), 0, 1);
bindDpad(el("btn-left"), -1, 0);
bindDpad(el("btn-right"), 1, 0);
el("btn-pause").addEventListener("click", (e) => { e.preventDefault(); togglePause(); });

/* ==================== Update loop ==================== */
let lastDt = 16;

function update(dt) {
  lastDt = dt;
  if (state.paused || state.over) return;

  updateParticles(dt);

  if (!state.running) return;

  updateObstacles(dt);
  if (racers.length) return updateRace(dt);

  if (!state.transitioning) {
    state.timeLeft -= dt;
    updateTimerUI();
    const secLeft = Math.ceil(state.timeLeft / 1000);
    if (state.timeLeft <= 5000 && secLeft !== state.lastWarnTick && secLeft >= 0) {
      state.lastWarnTick = secLeft;
      playTimeWarning();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      die("timeout");
      return;
    }
  }

  if (state.invulnerableTimer > 0) state.invulnerableTimer -= dt;

  if (state.hop) {
    state.hop.t += dt;
    if (state.hop.t >= state.hop.dur) finishHop();
  } else if (!state.transitioning) {
    if (state.invulnerableTimer <= 0) handleGroundedRow(frog, die);
  }
}

/* ==================== Draw ==================== */
function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

function drawBackground(side, margin) {
  const left = -side, right = CW + side;
  ctx.fillStyle = "#0d3a63";
  ctx.fillRect(left, -margin, right - left, margin + 1);
  ctx.fillStyle = "#123b1e";
  ctx.fillRect(left, CH - 1, right - left, margin + 1);
  for (let row = 0; row < ROWS; row++) {
    const y = row * CELL;
    if (row === GOAL_ROW) {
      const g = ctx.createLinearGradient(0, y, 0, y + CELL);
      g.addColorStop(0, "#0d3a63");
      g.addColorStop(1, "#124a7a");
      ctx.fillStyle = g;
    } else if (RIVER_ROWS.includes(row)) {
      const g = ctx.createLinearGradient(0, y, 0, y + CELL);
      g.addColorStop(0, "#0f4d82");
      g.addColorStop(1, "#136099");
      ctx.fillStyle = g;
    } else if (row === MEDIAN_ROW || row === START_ROW) {
      ctx.fillStyle = "#123b1e";
    } else {
      ctx.fillStyle = "#1c1f24";
    }
    ctx.fillRect(left, y, right - left, CELL + 1);
  }

  const time = performance.now();
  function drawRipples(row, dir) {
    const y = row * CELL;
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    const offset = ((time * 0.02 * dir) % 60 + 60) % 60;
    for (let i = Math.floor(left / 60) - 1; i * 60 < right; i++) {
      const x = i * 60 + offset;
      ctx.beginPath();
      ctx.moveTo(x, y + CELL * 0.3);
      ctx.quadraticCurveTo(x + 15, y + CELL * 0.3 + 4, x + 30, y + CELL * 0.3);
      ctx.moveTo(x, y + CELL * 0.7);
      ctx.quadraticCurveTo(x + 15, y + CELL * 0.7 + 4, x + 30, y + CELL * 0.7);
      ctx.stroke();
    }
    ctx.restore();
  }
  for (let row = -Math.ceil(margin / CELL); row < 0; row++) drawRipples(row, 1);
  RIVER_ROWS.forEach(row => drawRipples(row, LANE_DEFS[row].dir));

  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 14]);
  ctx.lineDashOffset = left;
  ROAD_ROWS.forEach((row) => {
    const y = row * CELL + CELL / 2;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  });
  ctx.setLineDash([]);
  ctx.restore();

  function drawGrass(row) {
    const y = row * CELL;
    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    for (let i = Math.floor(left / CELL); i * CELL < right; i++) {
      const cx = i * CELL + 10 + (Math.abs(i) % 3) * 8;
      const cy = y + 12 + (Math.abs(i) % 2) * 14;
      ctx.beginPath();
      ctx.arc(cx, cy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  drawGrass(MEDIAN_ROW);
  for (let row = START_ROW; row * CELL < CH + margin; row++) drawGrass(row);

  // Shade only the scenery outside the playable square.
  ctx.fillStyle = "rgba(1, 10, 16, .32)";
  ctx.beginPath();
  ctx.rect(left, -margin, right - left, CH + 2 * margin);
  ctx.rect(0, 0, CW, CH);
  ctx.fill("evenodd");
}

function drawHomeSlots() {
  const y = GOAL_ROW * CELL;
  HOME_SLOTS.forEach((col, i) => {
    const cx = col * CELL + CELL / 2;
    const cy = y + CELL / 2;
    const filled = state.slots && state.slots[i];
    ctx.save();
    ctx.beginPath();
    ctx.fillStyle = filled ? "rgba(20,60,20,0.35)" : "rgba(0,0,0,0.25)";
    ctx.arc(cx, cy, CELL * 0.46, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = filled ? "#2f8f3a" : "#3fae4a";
    ctx.shadowColor = "rgba(91,226,60,0.5)";
    ctx.shadowBlur = 6;
    for (let p = 0; p < 6; p++) {
      const a = (p / 6) * Math.PI * 2;
      ctx.ellipse(cx + Math.cos(a) * 3, cy + Math.sin(a) * 3, CELL * 0.34, CELL * 0.24, a, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.beginPath();
    ctx.fillStyle = filled ? "#ffd76b" : "#ffe08a";
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (typeof filled === "number") {
      drawFrog({ ...makeFrog(col), row: GOAL_ROW, y }, { ...raceControls[filled - 1], id: filled });
    } else if (filled) {
      ctx.save();
      ctx.font = `${CELL * 0.5}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🐸", cx, cy + 1);
      ctx.restore();
    }
  });
}

function drawLog(o, y) {
  ctx.save();
  ctx.fillStyle = "#8a5a30";
  roundRect(ctx, o.x + 2, y + 6, o.width - 4, CELL - 12, 8);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let gx = 8; gx < o.width - 8; gx += 14) {
    ctx.beginPath();
    ctx.arc(o.x + gx, y + CELL / 2, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 1;
  roundRect(ctx, o.x + 2, y + 6, o.width - 4, CELL - 12, 8);
  ctx.stroke();
  ctx.restore();
}

function drawTurtle(o, y, row) {
  const dive = turtleDiveState(row);
  const cx = o.x + o.width / 2;
  const cy = y + CELL / 2;
  if (dive.submerged) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.restore();
    return;
  }
  const flash = dive.warn && Math.floor(performance.now() / 120) % 2 === 0;
  ctx.save();
  ctx.fillStyle = flash ? "#eafff0" : "#3a9451";
  const segW = o.width / 2.2;
  for (let i = 0; i < 2; i++) {
    ctx.beginPath();
    ctx.ellipse(o.x + segW * (0.7 + i * 0.9), cy, segW * 0.6, CELL * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = flash ? "#d8ffe0" : "#2c7440";
  ctx.beginPath();
  ctx.ellipse(cx, cy, 5, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function vehicleGlyph(kind, o, y) {
  const h = CELL - 14;
  const yy = y + 7;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.4)";
  ctx.shadowBlur = 4;
  ctx.fillStyle = o.color;
  roundRect(ctx, o.x + 2, yy, o.width - 4, h, 7);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "rgba(180,230,255,0.55)";
  if (kind === "truck") {
    roundRect(ctx, o.x + o.width - 22, yy + 4, 16, h - 8, 3);
  } else {
    roundRect(ctx, o.x + o.width * 0.55, yy + 4, o.width * 0.35, h - 8, 3);
  }
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = "#141414";
  const wheelY = yy + h;
  ctx.beginPath();
  ctx.arc(o.x + o.width * 0.22, wheelY, 4, 0, Math.PI * 2);
  ctx.arc(o.x + o.width * 0.78, wheelY, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawLanes() {
  Object.entries(lanes).forEach(([rowStr, lane]) => {
    const row = Number(rowStr);
    const y = row * CELL;
    lane.obstacles.forEach((o) => {
      if (lane.def.kind === "log") drawLog(o, y);
      else if (lane.def.kind === "turtle") drawTurtle(o, y, row);
      else vehicleGlyph(lane.def.kind, o, y);
    });
  });
}

function frogHopOffset(hop) {
  const p = Math.min(1, hop.t / hop.dur);
  const fromX = hop.fromCol * CELL, fromY = hop.fromRow * CELL;
  const toX = hop.toCol * CELL, toY = hop.toRow * CELL;
  const x = fromX + (toX - fromX) * p;
  const y = fromY + (toY - fromY) * p;
  const arc = Math.sin(p * Math.PI) * 14;
  const squash = Math.sin(p * Math.PI);
  return { x, y, arc, scaleX: 1 + squash * 0.12, scaleY: 1 - squash * 0.12 };
}

function drawFrog(frog, player) {
  const blinking = player.invulnerableTimer > 0 && Math.floor(performance.now() / 100) % 2 === 0;
  if (blinking || player.respawn) return;
  let x = frog.x, y = frog.y, arc = 0, scaleX = 1, scaleY = 1;
  if (player.hop) {
    const off = frogHopOffset(player.hop);
    x = off.x; y = off.y; arc = off.arc; scaleX = off.scaleX; scaleY = off.scaleY;
  }
  const cx = x + CELL / 2, cy = y + CELL / 2 - arc;
  const r = CELL * 0.34;
  const angle = Math.atan2(frog.dir.y, frog.dir.x) + Math.PI / 2;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.scale(scaleX, scaleY);

  ctx.fillStyle = "rgba(0,0,0,0.25)";
  ctx.beginPath();
  ctx.ellipse(0, r * 0.9, r * 0.9, r * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.color || "#3fae4a";
  ctx.beginPath();
  ctx.ellipse(-r * 0.9, r * 0.55, r * 0.32, r * 0.2, -0.3, 0, Math.PI * 2);
  ctx.ellipse(r * 0.9, r * 0.55, r * 0.32, r * 0.2, 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = player.color || "#4dcf58";
  ctx.shadowColor = player.color || "rgba(91,226,60,0.7)";
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.ellipse(0, 0, r, r * 0.86, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#eef7ee";
  ctx.beginPath();
  ctx.arc(-r * 0.42, -r * 0.5, r * 0.32, 0, Math.PI * 2);
  ctx.arc(r * 0.42, -r * 0.5, r * 0.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#12210f";
  ctx.beginPath();
  ctx.arc(-r * 0.42, -r * 0.55, r * 0.15, 0, Math.PI * 2);
  ctx.arc(r * 0.42, -r * 0.55, r * 0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#1c3a17";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-r * 0.25, r * 0.35);
  ctx.quadraticCurveTo(0, r * 0.5, r * 0.25, r * 0.35);
  ctx.stroke();

  ctx.restore();
  if (player.id) {
    ctx.save();
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#061820';
    ctx.fillStyle = player.color;
    ctx.strokeText(player.id, cx, cy - 12);
    ctx.fillText(player.id, cx, cy - 12);
    ctx.restore();
  }
}

let view, displayRatio;
function resizeGame() {
  const {width, height} = canvas.getBoundingClientRect();
  if (!state.running && !state.over) fitBoard(width, height);
  displayRatio = window.devicePixelRatio || 1;
  view = viewport(width, height, displayRatio, CW, CH);
  if (canvas.width !== view.w) canvas.width = view.w;
  if (canvas.height !== view.h) canvas.height = view.h;
}
new ResizeObserver(() => {
  resizeGame();
  draw();
}).observe(canvas);

function draw() {
  if (!view || displayRatio !== window.devicePixelRatio) resizeGame();
  const {x, y, scale} = view;
  if (!scale) return;
  ctx.setTransform(scale, 0, 0, scale, x, y);
  drawBackground(x / scale, y / scale);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, CW, CH);
  ctx.clip();
  drawHomeSlots();
  drawLanes();
  if (racers.length) racers.forEach(r => drawFrog(r.body, r));
  else drawFrog(frog, state);
  particles.forEach((p) => {
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  });
  ctx.restore();
  const border = 2 * displayRatio / scale;
  ctx.strokeStyle = "#b9ff8a";
  ctx.lineWidth = border;
  ctx.strokeRect(border / 2, border / 2, CW - border, CH - border);
}

/* ==================== Main loop ==================== */
let lastTime = 0;
function loop(ts) {
  const dt = Math.min(40, ts - lastTime || 16);
  lastTime = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

/* ==================== Modal ==================== */
el("modal-replay").addEventListener("click", () => newGame());
function dismissResult() { if (racers.length) newGame(); else closeModal(); }
el("modal-close").addEventListener("click", dismissResult);
modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) dismissResult(); });
function openModal() { modalOverlay.classList.add("is-open"); }
function closeModal() { modalOverlay.classList.remove("is-open"); }

gameCard.addEventListener("pointermove", (e) => {
  const rect = gameCard.getBoundingClientRect();
  gameCard.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
  gameCard.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
});

/* ==================== Confetti ==================== */
const confettiCanvas = el("confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiParticles = [];
let confettiRAF = null;

function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfettiCanvas);
resizeConfettiCanvas();

function spawnConfetti() {
  const colors = ["#5be23c", "#b9ff8a", "#2596ff", "#8fd7ff", "#ffce54", "#ff8fd0"];
  confettiParticles = Array.from({ length: 130 }, () => ({
    x: Math.random() * confettiCanvas.width,
    y: -20 - Math.random() * confettiCanvas.height * 0.5,
    size: 5 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 2 + Math.random() * 3,
    speedX: (Math.random() - 0.5) * 2,
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 10,
    life: 0,
  }));
  if (!confettiRAF) confettiTick();
}

function confettiTick() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  let alive = false;
  confettiParticles.forEach((p) => {
    p.y += p.speedY;
    p.x += p.speedX;
    p.rotation += p.rotationSpeed;
    p.life++;
    if (p.y < confettiCanvas.height + 20 && p.life < 420) alive = true;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  });
  if (alive) {
    confettiRAF = requestAnimationFrame(confettiTick);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiRAF = null;
  }
}

/* ==================== Ambient background ==================== */
const bgCanvas = el("bg-canvas");
const bgCtx = bgCanvas.getContext("2d");
let motes = [];

function resizeBgCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeBgCanvas);
resizeBgCanvas();

function initMotes() {
  const count = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 16000));
  motes = Array.from({ length: count }, () => ({
    x: Math.random() * bgCanvas.width,
    y: Math.random() * bgCanvas.height,
    r: 0.6 + Math.random() * 1.8,
    speed: 0.05 + Math.random() * 0.18,
    twinkle: Math.random() * Math.PI * 2,
  }));
}
initMotes();
window.addEventListener("resize", initMotes);

function bgTick() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  const g1 = bgCtx.createRadialGradient(
    bgCanvas.width * 0.15, bgCanvas.height * 0.1, 0,
    bgCanvas.width * 0.15, bgCanvas.height * 0.1, bgCanvas.width * 0.5
  );
  g1.addColorStop(0, "rgba(91,226,60,0.07)");
  g1.addColorStop(1, "rgba(91,226,60,0)");
  bgCtx.fillStyle = g1;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  const g2 = bgCtx.createRadialGradient(
    bgCanvas.width * 0.85, bgCanvas.height * 0.85, 0,
    bgCanvas.width * 0.85, bgCanvas.height * 0.85, bgCanvas.width * 0.5
  );
  g2.addColorStop(0, "rgba(37,150,255,0.07)");
  g2.addColorStop(1, "rgba(37,150,255,0)");
  bgCtx.fillStyle = g2;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  motes.forEach((s) => {
    s.y += s.speed;
    s.twinkle += 0.02;
    if (s.y > bgCanvas.height + 5) { s.y = -5; s.x = Math.random() * bgCanvas.width; }
    const alpha = 0.22 + Math.sin(s.twinkle) * 0.18;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    bgCtx.fillStyle = `rgba(230,245,230,${Math.max(0.06, alpha)})`;
    bgCtx.fill();
  });

  requestAnimationFrame(bgTick);
}
bgTick();

/* ==================== Init ==================== */
el("sound-icon").textContent = state.soundOn ? "🔊" : "🔇";
applyTranslations();
newGame(state.difficulty);
requestAnimationFrame(loop);
