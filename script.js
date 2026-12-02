/**
 * script.js - Logika Inti Permainan, Navigasi Layar, Karakter, & Game Feel "Tap Adventure"
 * Mengelola state tunggal, validasi & migrasi localStorage, alur RPG awal
 * (Main Menu -> Selection -> Creation -> Confirmation -> Gameplay), serta loop pertarungan.
 */

// Kunci penyimpanan localStorage (tetap menggunakan key resmi proyek)
const SAVE_KEY = "tap_adventure_save_v2";
const THEME_KEY = "tap_adventure_theme";
const SAVE_VERSION = 2;

// Ikon SVG inline ringkas agar seluruh UI konsisten bergaya woodcut tanpa emoji
const COIN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><line x1="12" y1="8.5" x2="12" y2="15.5"/></svg>`;
const SOUND_ON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`;
const SOUND_OFF_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`;
const THEME_MOON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>`;
const THEME_SUN_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`;

// Definisi Perlengkapan & Sekutu dengan Ikon SVG Woodcut Unik
const UPGRADES = [
  {
    id: "pedang",
    name: "Pedang Baja Tempa",
    desc: "+1 serangan tiap ketukan",
    baseCost: 15,
    tapPower: 1,
    dpsPower: 0,
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l2 2 4-4-2-2"/><path d="M19 13l2 2"/></svg>`
  },
  {
    id: "palu",
    name: "Palu Perang Obsidian",
    desc: "+6 serangan tiap ketukan",
    baseCost: 220,
    tapPower: 6,
    dpsPower: 0,
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3l6 6-4 4-6-6z"/><path d="M9 9l-7 7 2 2 7-7"/><path d="M14 16l-3-3"/></svg>`
  },
  {
    id: "pemburu",
    name: "Pemanah Penjaga Rimba",
    desc: "+2 serangan tiap detik",
    baseCost: 60,
    tapPower: 0,
    dpsPower: 2,
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="3"/></svg>`
  },
  {
    id: "penyihir",
    name: "Penyihir Naskah Kuno",
    desc: "+14 serangan tiap detik",
    baseCost: 520,
    tapPower: 0,
    dpsPower: 14,
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.5 6.5L21 11l-5 4.5L17.5 22 12 18.5 6.5 22 8 15.5 3 11l6.5-2.5z"/></svg>`
  },
  {
    id: "naga",
    name: "Naga Wyvern Jinak",
    desc: "+90 serangan tiap detik",
    baseCost: 4200,
    tapPower: 0,
    dpsPower: 90,
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14c2-5 7-8 12-8 3 0 5 2 5 5 0 6-5 10-10 10-3 0-5-2-7-4"/><path d="M12 6V3M8 8L5 5"/></svg>`
  }
];

// Rumus Skalasi Matematika Permainan
const isBossStage = s => s % 5 === 0;
const calculateMaxHp = s => Math.ceil(12 * Math.pow(1.52, s - 1) * (isBossStage(s) ? 3.8 : 1));
const calculateReward = s => Math.ceil(calculateMaxHp(s) / (isBossStage(s) ? 2.2 : 3.2));

// Helper membuat objek state standar yang aman
function createDefaultState(theme = "light") {
  return {
    version: SAVE_VERSION,
    gold: 0,
    stage: 1,
    hp: calculateMaxHp(1),
    kills: 0,
    levels: {},
    character: null,
    theme: theme === "dark" ? "dark" : "light"
  };
}

// Validasi struktur karakter agar nama & gender selalu aman
function isValidCharacter(charObj) {
  if (!charObj || typeof charObj !== "object") return false;
  if (charObj.gender !== "laki-laki" && charObj.gender !== "perempuan") return false;
  if (typeof charObj.name !== "string") return false;
  const trimmed = charObj.name.trim();
  return trimmed.length >= 3 && trimmed.length <= 16;
}

// Cek apakah pemain punya progres nyata (berguna untuk mendeteksi save lama tanpa karakter)
function hasSavedProgress(stateObj) {
  if (!stateObj) return false;
  const hasUpgrades = Object.values(stateObj.levels || {}).some(lvl => lvl > 0);
  return (
    stateObj.stage > 1 ||
    stateObj.gold > 0 ||
    stateObj.kills > 0 ||
    hasUpgrades ||
    stateObj.hp < calculateMaxHp(stateObj.stage)
  );
}

// Muat dan validasi save game (mendukung migrasi save lama sebelum fitur karakter)
function loadAndValidateState() {
  let savedTheme = "light";
  let hasExplicitThemeKey = false;
  try {
    const rawTheme = localStorage.getItem(THEME_KEY);
    if (rawTheme === "dark" || rawTheme === "light") {
      savedTheme = rawTheme;
      hasExplicitThemeKey = true;
    }
  } catch (e) {}

  const fallback = createDefaultState(savedTheme);

  try {
    const rawSave = localStorage.getItem(SAVE_KEY);
    if (!rawSave) return fallback;

    const parsed = JSON.parse(rawSave);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return fallback;
    }

    const safeStage = Number.isFinite(parsed.stage) && parsed.stage >= 1
      ? Math.floor(parsed.stage)
      : 1;
    const maxHp = calculateMaxHp(safeStage);
    const safeHp = Number.isFinite(parsed.hp) && parsed.hp > 0 && parsed.hp <= maxHp
      ? parsed.hp
      : maxHp;
    const safeGold = Number.isFinite(parsed.gold) && parsed.gold >= 0
      ? parsed.gold
      : 0;
    const safeKills = Number.isFinite(parsed.kills) && parsed.kills >= 0
      ? Math.floor(parsed.kills)
      : 0;

    const safeLevels = {};
    if (parsed.levels && typeof parsed.levels === "object" && !Array.isArray(parsed.levels)) {
      for (const [id, val] of Object.entries(parsed.levels)) {
        if (Number.isFinite(val) && val > 0) {
          safeLevels[id] = Math.floor(val);
        }
      }
    }

    const safeCharacter = isValidCharacter(parsed.character)
      ? { name: parsed.character.name.trim(), gender: parsed.character.gender }
      : null;

    // Prioritaskan THEME_KEY karena pengaturan tema dapat diubah kapan saja dari menu utama
    const safeTheme = hasExplicitThemeKey
      ? savedTheme
      : (parsed.theme === "dark" || parsed.theme === "light" ? parsed.theme : savedTheme);

    return {
      version: SAVE_VERSION,
      gold: safeGold,
      stage: safeStage,
      hp: safeHp,
      kills: safeKills,
      levels: safeLevels,
      character: safeCharacter,
      theme: safeTheme
    };
  } catch (e) {
    console.warn("Gagal memuat save, menggunakan nilai awal aman:", e);
    return fallback;
  }
}

// State Utama Permainan & Variabel Runtime
let state = loadAndValidateState();
let activeScreen = "menu";
let settingsReturnScreen = "menu";
let creationMode = "new"; // "new" = mulai baru, "legacy" = melengkapi save lama tanpa hapus progres
let draftCharacter = { gender: "", name: "" };

let comboCount = 0;
let lastTapTime = 0;
let bossTimeRemaining = 30;
let bossMaxTime = 30;

// Helper DOM
const $ = id => document.getElementById(id);

const SCREENS = {
  menu: $("screen-menu"),
  select: $("screen-select"),
  create: $("screen-create"),
  confirm: $("screen-confirm"),
  settings: $("screen-settings"),
  game: $("screen-game")
};

const arenaEl = $("arena");
const monsterFrameEl = $("monster-art-wrapper");
const shopListEl = $("shop-list");
const upgradeButtons = {};
const heroCardButtons = {};

// ========================================================
// PENGATURAN TEMA, AUDIO, & SINKRONISASI UI
// ========================================================
function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  try {
    localStorage.setItem(THEME_KEY, state.theme);
    if (localStorage.getItem(SAVE_KEY) !== null) {
      saveGame();
    }
  } catch (e) {}
  syncUtilityUI();
}

function syncUtilityUI() {
  const isMuted = audio.isMuted;
  const isDark = state.theme === "dark";

  // Sinkronisasi tombol header di gameplay
  const btnSound = $("btn-sound");
  btnSound.setAttribute("aria-pressed", String(!isMuted));
  btnSound.querySelector(".util-icon").innerHTML = isMuted ? SOUND_OFF_SVG : SOUND_ON_SVG;
  btnSound.querySelector(".util-text").textContent = isMuted ? "Bisu" : "Suara";

  const btnTheme = $("btn-theme");
  btnTheme.setAttribute("aria-pressed", String(isDark));
  btnTheme.querySelector(".util-icon").innerHTML = isDark ? THEME_SUN_SVG : THEME_MOON_SVG;
  btnTheme.querySelector(".util-text").textContent = isDark ? "Siang" : "Malam";

  // Sinkronisasi tombol di layar Pengaturan
  const btnSettingsSound = $("btn-settings-sound");
  btnSettingsSound.setAttribute("aria-pressed", String(!isMuted));
  btnSettingsSound.textContent = isMuted ? "Dibisukan" : "Aktif";

  const btnSettingsTheme = $("btn-settings-theme");
  btnSettingsTheme.setAttribute("aria-pressed", String(isDark));
  btnSettingsTheme.textContent = isDark ? "Perkamen Malam (Gelap)" : "Perkamen Siang (Terang)";
}

// ========================================================
// NAVIGASI LAYAR TANPA RELOAD BROWSER
// ========================================================
function syncBossTimerForCurrentStage() {
  if (isBossStage(state.stage)) {
    const boss = getMonsterForStage(state.stage);
    bossMaxTime = boss.timerSeconds || 30;
    bossTimeRemaining = bossMaxTime;
  } else {
    bossMaxTime = 30;
    bossTimeRemaining = 30;
  }
}

function showScreen(targetName) {
  // Jika meninggalkan arena gameplay, simpan progres & hentikan bias delta waktu
  if (activeScreen === "game" && targetName !== "game") {
    saveGame();
  }

  Object.entries(SCREENS).forEach(([name, el]) => {
    el.hidden = name !== targetName;
  });

  activeScreen = targetName;

  if (targetName === "game") {
    lastTimestamp = performance.now();
    syncBossTimerForCurrentStage();
    render();
  } else {
    // Pastikan latar wilayah arena tidak menempel saat di menu/pembuatan karakter
    document.body.className = "";
  }

  if (targetName === "menu") {
    renderMainMenu();
  } else if (targetName === "select") {
    renderHeroSelection();
  } else if (targetName === "create") {
    renderCharacterCreation();
  } else if (targetName === "confirm") {
    renderCharacterConfirmation();
  } else if (targetName === "settings") {
    renderSettingsScreen();
  }

  // Kembalikan scroll ke atas halaman agar pergantian layar terasa rapi di HP/laptop
  window.scrollTo({ top: 0, behavior: "auto" });
}

// ========================================================
// LAYAR 1: MAIN MENU
// ========================================================
$("menu-world-art").innerHTML = MENU_WORLD_SVG;

function renderMainMenu() {
  const hasChar = isValidCharacter(state.character);
  const hasProg = hasSavedProgress(state);
  const btnContinue = $("btn-continue");
  const btnContinueLabel = btnContinue.querySelector(".btn-main-label");
  const btnContinueMeta = $("btn-continue-meta");
  const btnNewGame = $("btn-new-game");
  const saveSummary = $("menu-save-summary");
  const overwriteConfirm = $("menu-overwrite-confirm");

  overwriteConfirm.hidden = true;

  if (hasChar) {
    btnContinue.hidden = false;
    btnContinueLabel.textContent = "Lanjutkan Permainan";
    btnContinueMeta.textContent = `${state.character.name} • Tahap ${state.stage} • ${formatNumber(state.gold)} Emas`;
    btnNewGame.textContent = "Mulai Petualangan Baru";
    saveSummary.hidden = true;
  } else if (hasProg) {
    // Save lama sebelum sistem karakter: tetap bisa dilanjutkan setelah melengkapi karakter
    btnContinue.hidden = false;
    btnContinueLabel.textContent = "Lanjutkan & Buat Karakter";
    btnContinueMeta.textContent = `Tahap ${state.stage} • ${formatNumber(state.gold)} Emas (tanpa hapus progres)`;
    btnNewGame.textContent = "Mulai Petualangan Baru";
    saveSummary.hidden = false;
    saveSummary.textContent = `Progres lama ditemukan (Tahap ${state.stage}, ${formatNumber(state.gold)} Emas). Pilih "Lanjutkan & Buat Karakter" untuk melengkapi identitas pahlawanmu.`;
  } else {
    btnContinue.hidden = true;
    btnContinueMeta.textContent = "";
    btnNewGame.textContent = "Mulai Petualangan";
    saveSummary.hidden = true;
  }
}

function startCharacterFlow(mode) {
  creationMode = mode;
  draftCharacter = {
    gender: "",
    name: ""
  };
  showScreen("select");
}

$("btn-continue").addEventListener("click", () => {
  if (isValidCharacter(state.character)) {
    showScreen("game");
  } else if (hasSavedProgress(state)) {
    startCharacterFlow("legacy");
  }
});

$("btn-new-game").addEventListener("click", () => {
  const hasAnySave = isValidCharacter(state.character) || hasSavedProgress(state);
  if (hasAnySave) {
    const labelName = isValidCharacter(state.character) ? `${state.character.name} — ` : "";
    $("menu-overwrite-text").textContent =
      `Progres tersimpan (${labelName}Tahap ${state.stage}, ${formatNumber(state.gold)} Emas) akan dimulai ulang dari Tahap 1 jika kamu membuat petualangan baru. Lanjutkan?`;
    $("menu-overwrite-confirm").hidden = false;
    $("btn-confirm-overwrite").focus();
  } else {
    startCharacterFlow("new");
  }
});

$("btn-confirm-overwrite").addEventListener("click", () => {
  startCharacterFlow("new");
});

$("btn-cancel-overwrite").addEventListener("click", () => {
  $("menu-overwrite-confirm").hidden = true;
  $("btn-new-game").focus();
});

$("btn-open-settings").addEventListener("click", () => {
  settingsReturnScreen = "menu";
  showScreen("settings");
});

// ========================================================
// LAYAR 2: CHARACTER SELECTION
// ========================================================
function initHeroSelectionCards() {
  const grid = $("hero-options");
  HEROES.forEach(hero => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hero-option-card";
    btn.dataset.gender = hero.gender;
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML = `
      <div class="hero-art-frame">${hero.svg}</div>
      <span class="hero-option-title">${hero.label}</span>
      <span class="hero-option-archetype">${hero.archetype}</span>
      <span class="hero-option-desc">${hero.summary}</span>
      <span class="hero-selected-badge">Pilih Pahlawan</span>
    `;

    btn.addEventListener("click", () => {
      draftCharacter.gender = hero.gender;
      audio.playBuy();
      renderHeroSelection();
    });

    grid.appendChild(btn);
    heroCardButtons[hero.gender] = btn;
  });
}

function renderHeroSelection() {
  HEROES.forEach(hero => {
    const card = heroCardButtons[hero.gender];
    const isSelected = draftCharacter.gender === hero.gender;
    card.classList.toggle("selected", isSelected);
    card.setAttribute("aria-pressed", String(isSelected));
    card.querySelector(".hero-selected-badge").textContent = isSelected ? "Terpilih" : "Pilih Pahlawan";
  });

  const hasChoice = draftCharacter.gender === "laki-laki" || draftCharacter.gender === "perempuan";
  $("btn-select-next").disabled = !hasChoice;
  $("select-status").textContent = hasChoice
    ? `Pahlawan ${getHeroByGender(draftCharacter.gender).label} dipilih.`
    : "Pilih salah satu sosok pahlawan untuk melanjutkan.";
}

$("btn-select-back").addEventListener("click", () => {
  showScreen("menu");
});

$("btn-select-next").addEventListener("click", () => {
  if (draftCharacter.gender) {
    showScreen("create");
  }
});

// ========================================================
// LAYAR 3: CHARACTER CREATION & VALIDASI NAMA
// ========================================================
const heroNameInput = $("hero-name-input");
const heroNameError = $("hero-name-error");

function validateHeroName(rawValue) {
  const trimmed = rawValue.trim();
  if (trimmed.length === 0) {
    return { valid: false, trimmed, message: "Nama pahlawan wajib diisi." };
  }
  if (trimmed.length < 3) {
    return { valid: false, trimmed, message: "Nama pahlawan minimal 3 karakter." };
  }
  if (trimmed.length > 16) {
    return { valid: false, trimmed, message: "Nama pahlawan maksimal 16 karakter." };
  }
  return { valid: true, trimmed, message: "" };
}

function updateNameValidationUI() {
  const result = validateHeroName(heroNameInput.value);
  heroNameError.textContent = result.message;
  heroNameInput.classList.toggle("is-invalid", !result.valid);
  heroNameInput.classList.toggle("is-valid", result.valid);
  return result;
}

function renderCharacterCreation() {
  const hero = getHeroByGender(draftCharacter.gender);
  $("create-hero-preview").innerHTML = hero.svg;
  $("create-hero-meta").textContent = `${hero.label} • ${hero.archetype}`;
  heroNameInput.value = draftCharacter.name;
  heroNameError.textContent = "";
  heroNameInput.classList.remove("is-invalid", "is-valid");
  heroNameInput.focus();
}

heroNameInput.addEventListener("input", () => {
  draftCharacter.name = heroNameInput.value;
  updateNameValidationUI();
});

$("btn-create-back").addEventListener("click", () => {
  draftCharacter.name = heroNameInput.value;
  showScreen("select");
});

$("character-form").addEventListener("submit", e => {
  e.preventDefault();
  const result = updateNameValidationUI();
  if (!result.valid) {
    heroNameInput.focus();
    return;
  }
  draftCharacter.name = result.trimmed;
  showScreen("confirm");
});

// ========================================================
// LAYAR 4: CHARACTER CONFIRMATION
// ========================================================
function renderCharacterConfirmation() {
  const hero = getHeroByGender(draftCharacter.gender);
  $("confirm-hero-art").innerHTML = hero.svg;
  $("confirm-hero-name").textContent = draftCharacter.name;
  $("confirm-hero-gender").textContent = hero.label;
  $("confirm-hero-archetype").textContent = hero.archetype;

  const noteEl = $("confirm-adventure-note");
  if (creationMode === "legacy") {
    noteEl.textContent = `Progres tersimpan (Tahap ${state.stage} • ${formatNumber(state.gold)} Emas) akan dilanjutkan bersama ${draftCharacter.name}.`;
  } else {
    noteEl.textContent = "Petualangan baru dimulai dari Tahap 1 di Hutan Belantara Kuno.";
  }
}

$("btn-confirm-edit").addEventListener("click", () => {
  showScreen("create");
});

$("btn-confirm-start").addEventListener("click", () => {
  audio.playBuy();

  if (creationMode === "new") {
    // Timpa progres lama hanya saat pemain benar-benar mengonfirmasi mulai baru
    state = Object.assign(createDefaultState(state.theme), {
      character: {
        name: draftCharacter.name,
        gender: draftCharacter.gender
      }
    });
    comboCount = 0;
  } else {
    // Mode legacy: pertahankan progres stage, gold, hp, kills, levels
    state.version = SAVE_VERSION;
    state.character = {
      name: draftCharacter.name,
      gender: draftCharacter.gender
    };
  }

  saveGame();
  showScreen("game");
});

// ========================================================
// LAYAR 5: PENGATURAN
// ========================================================
const settingsWipeBtn = $("btn-settings-wipe");

function renderSettingsScreen() {
  syncUtilityUI();
  $("settings-status").textContent = "";
  $("btn-settings-back-game").hidden = settingsReturnScreen !== "game";
  delete settingsWipeBtn.dataset.confirming;
  settingsWipeBtn.textContent = "Hapus Data";
}

$("btn-settings-sound").addEventListener("click", () => {
  const isMuted = audio.toggleMute();
  syncUtilityUI();
  $("settings-status").textContent = isMuted
    ? "Efek suara dimatikan."
    : "Efek suara diaktifkan.";
});

$("btn-settings-theme").addEventListener("click", () => {
  const nextTheme = state.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  $("settings-status").textContent = nextTheme === "dark"
    ? "Mode tampilan diubah ke Perkamen Malam (Gelap)."
    : "Mode tampilan diubah ke Perkamen Siang (Terang).";
});

settingsWipeBtn.addEventListener("click", () => {
  if (settingsWipeBtn.dataset.confirming) {
    state = createDefaultState(state.theme);
    comboCount = 0;
    syncBossTimerForCurrentStage();
    saveGame();
    delete settingsWipeBtn.dataset.confirming;
    settingsWipeBtn.textContent = "Hapus Data";
    $("btn-settings-back-game").hidden = true;
    settingsReturnScreen = "menu";
    $("settings-status").textContent = "Seluruh progres dan identitas karakter berhasil dihapus.";
  } else {
    settingsWipeBtn.dataset.confirming = "true";
    settingsWipeBtn.textContent = "Yakin? Klik Sekali Lagi";
    $("settings-status").textContent = "Peringatan: Semua emas, tahap, dan karakter akan terhapus.";
    setTimeout(() => {
      if (settingsWipeBtn.dataset.confirming) {
        delete settingsWipeBtn.dataset.confirming;
        settingsWipeBtn.textContent = "Hapus Data";
      }
    }, 3500);
  }
});

$("btn-settings-back-game").addEventListener("click", () => {
  if (isValidCharacter(state.character)) {
    showScreen("game");
  } else {
    showScreen("menu");
  }
});

$("btn-settings-back-menu").addEventListener("click", () => {
  showScreen("menu");
});

// ========================================================
// GAMEPLAY UTAMA: HELPER, TOKO, RENDER, & PERTARUNGAN
// ========================================================
function formatNumber(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + " M";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + " jt";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + " rb";
  return Math.floor(n).toLocaleString("id-ID");
}

const getUpgradeLvl = u => state.levels[u.id] || 0;
const getUpgradeCost = u => Math.ceil(u.baseCost * Math.pow(1.16, getUpgradeLvl(u)));
const getBaseTapDamage = () => 1 + UPGRADES.reduce((acc, u) => acc + u.tapPower * getUpgradeLvl(u), 0);
const getBaseDps = () => UPGRADES.reduce((acc, u) => acc + u.dpsPower * getUpgradeLvl(u), 0);

function getComboMultiplier() {
  if (comboCount >= 30) return 2.2;
  if (comboCount >= 20) return 1.8;
  if (comboCount >= 10) return 1.4;
  if (comboCount >= 5) return 1.2;
  return 1.0;
}

// Inisialisasi daftar kartu toko
function initShopCards() {
  UPGRADES.forEach(u => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "upgrade-card";
    btn.setAttribute("aria-label", `Beli ${u.name}, ${u.desc}`);
    btn.innerHTML = `
      <div class="upgrade-icon-slot">${u.svg}</div>
      <div class="upgrade-details">
        <span class="upgrade-name">${u.name}</span>
        <span class="upgrade-desc">${u.desc}</span>
      </div>
      <div class="upgrade-pricing">
        <span class="upgrade-cost">
          <span class="upgrade-cost-num">0</span>
          <span class="upgrade-cost-coin" aria-hidden="true">${COIN_SVG}</span>
        </span>
        <span class="upgrade-level">Tingkat 0</span>
      </div>
    `;

    btn.addEventListener("click", () => {
      const cost = getUpgradeCost(u);
      if (state.gold >= cost) {
        state.gold -= cost;
        state.levels[u.id] = getUpgradeLvl(u) + 1;
        audio.playBuy();
        render();
        saveGame();
      }
    });

    shopListEl.appendChild(btn);
    upgradeButtons[u.id] = btn;
  });
}

// Render tampilan gameplay agar selalu sinkron dengan state
function render() {
  const currentMonster = getMonsterForStage(state.stage);
  const maxHp = calculateMaxHp(state.stage);
  const currentBiome = getBiome(state.stage);

  // Tampilkan identitas karakter di profil arena
  const heroData = getHeroByGender(state.character ? state.character.gender : "laki-laki");
  const avatarWrap = $("game-hero-avatar");
  if (avatarWrap.dataset.gender !== heroData.gender) {
    avatarWrap.innerHTML = heroData.svg;
    avatarWrap.dataset.gender = heroData.gender;
  }
  $("game-hero-name").textContent = state.character ? state.character.name : "Petualang";
  $("game-hero-gender").textContent = `${heroData.label} • ${heroData.archetype}`;

  // Update Bioma di Body hanya saat layar gameplay aktif
  if (activeScreen === "game") {
    document.body.className = currentBiome.class;
  }
  $("biome-indicator").textContent = currentBiome.name;

  // Update Emas, Stage & Statistik
  $("gold-text").textContent = formatNumber(state.gold);
  $("stage-text").textContent = "Tahap " + state.stage + (currentMonster.isBoss ? " · BOS" : "");
  $("monster-name").textContent = currentMonster.name;
  $("monster-title").textContent = currentMonster.title;

  $("stat-tap").textContent = formatNumber(Math.floor(getBaseTapDamage() * getComboMultiplier()));
  $("stat-dps").textContent = formatNumber(getBaseDps());
  $("stat-kills").textContent = formatNumber(state.kills);

  // Update Bar HP dan atribut ARIA progressbar
  const hpPercent = Math.max(0, Math.min(100, (state.hp / maxHp) * 100));
  $("hp-bar-fill").style.width = hpPercent + "%";
  $("hp-num-text").textContent = `${formatNumber(Math.max(0, state.hp))} / ${formatNumber(maxHp)}`;
  $("hp-gauge").setAttribute("aria-valuenow", String(Math.round(hpPercent)));

  // Update Grafis Monster SVG
  if (monsterFrameEl.dataset.currentId !== currentMonster.id) {
    monsterFrameEl.innerHTML = currentMonster.svg;
    monsterFrameEl.dataset.currentId = currentMonster.id;
  }

  // Update Boss Timer Bar
  const bossWrap = $("boss-timer-wrap");
  if (currentMonster.isBoss) {
    bossWrap.style.display = "flex";
    $("boss-timer-num").textContent = Math.ceil(bossTimeRemaining) + "s";
    const timerPercent = Math.max(0, (bossTimeRemaining / bossMaxTime) * 100);
    $("boss-timer-fill").style.width = timerPercent + "%";
  } else {
    bossWrap.style.display = "none";
  }

  // Update Status Tombol Upgrade
  UPGRADES.forEach(u => {
    const btn = upgradeButtons[u.id];
    const cost = getUpgradeCost(u);
    btn.querySelector(".upgrade-cost-num").textContent = formatNumber(cost);
    btn.querySelector(".upgrade-level").textContent = "Tingkat " + getUpgradeLvl(u);
    btn.disabled = state.gold < cost;
  });

  // Update Indikator Kombo
  const comboBox = $("combo-box");
  const comboVal = $("combo-val");
  if (comboCount > 1) {
    comboBox.classList.add("combo-active");
    comboVal.textContent = `${comboCount}x (${getComboMultiplier().toFixed(1)}x)`;
  } else {
    comboBox.classList.remove("combo-active");
    comboVal.textContent = "0x";
  }
}

// Simpan data permainan ke localStorage dengan penanganan galat
function saveGame() {
  try {
    state.version = SAVE_VERSION;
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    $("save-msg").textContent = "Tersimpan otomatis.";
  } catch (e) {
    console.warn("Gagal menyimpan ke localStorage:", e);
  }
}

// Berikan kerusakan (damage) pada monster
function applyDamage(amount, isCrit = false, clickEvent = null) {
  state.hp -= amount;

  if (isCrit) {
    audio.playCrit();
    if (navigator.vibrate) {
      try { navigator.vibrate(35); } catch (e) {}
    }
  } else {
    audio.playHit();
  }

  triggerHitFeedback(isCrit);
  spawnDamagePop(amount, isCrit, clickEvent);

  if (state.hp <= 0) {
    handleMonsterDefeat();
  }

  render();
}

// Feedback visual saat monster dipukul
function triggerHitFeedback(isCrit) {
  arenaEl.classList.remove("shake");
  void arenaEl.offsetWidth; // Memaksa reflow agar animasi shake dapat berulang
  arenaEl.classList.add("shake");

  const hitClass = isCrit ? "crit-hit" : "hit";
  monsterFrameEl.classList.add(hitClass);
  setTimeout(() => {
    monsterFrameEl.classList.remove(hitClass);
  }, isCrit ? 120 : 80);
}

// Angka damage melayang di arena (mendukung klik mouse maupun ketukan keyboard)
function spawnDamagePop(amount, isCrit, e) {
  const pop = document.createElement("span");
  pop.className = "pop-damage" + (isCrit ? " crit" : "");
  pop.textContent = (isCrit ? "KRITIKAL! -" : "-") + formatNumber(amount);

  const arenaRect = arenaEl.getBoundingClientRect();
  const monsterRect = monsterFrameEl.getBoundingClientRect();

  // Default muncul di tengah monster (penting saat pemain menyerang lewat keyboard)
  let x = monsterRect.left - arenaRect.left + monsterRect.width / 2;
  let y = monsterRect.top - arenaRect.top + monsterRect.height / 2;

  if (e && e.clientX > 0 && e.clientY > 0) {
    x = e.clientX - arenaRect.left;
    y = e.clientY - arenaRect.top;
  }

  const offsetX = (Math.random() - 0.5) * 36;
  const offsetY = (Math.random() - 0.5) * 20;

  pop.style.left = `${x + offsetX}px`;
  pop.style.top = `${y + offsetY}px`;

  arenaEl.appendChild(pop);
  setTimeout(() => pop.remove(), 750);

  spawnSparks(x, y);
}

function spawnSparks(x, y) {
  const sparkCount = 4;
  for (let i = 0; i < sparkCount; i++) {
    const spark = document.createElement("span");
    spark.className = "hit-spark";
    const angle = Math.random() * Math.PI * 2;
    const distance = 25 + Math.random() * 30;
    spark.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    spark.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    spark.style.left = `${x}px`;
    spark.style.top = `${y}px`;

    arenaEl.appendChild(spark);
    setTimeout(() => spark.remove(), 400);
  }
}

function handleMonsterDefeat() {
  const rewardGold = calculateReward(state.stage);

  state.gold += rewardGold;
  state.kills++;

  audio.playMonsterDead();
  audio.playCoin();

  spawnFlyingCoins();

  state.stage++;
  state.hp = calculateMaxHp(state.stage);

  if (isBossStage(state.stage)) {
    const nextBoss = getMonsterForStage(state.stage);
    bossMaxTime = nextBoss.timerSeconds || 30;
    bossTimeRemaining = bossMaxTime;
    audio.playBossSpawn();
  }

  saveGame();
}

function spawnFlyingCoins() {
  const coinCount = isBossStage(state.stage) ? 7 : 3;
  const arenaRect = arenaEl.getBoundingClientRect();
  const goldDisplayRect = $("gold-display").getBoundingClientRect();

  const startX = arenaRect.width / 2;
  const startY = arenaRect.height / 2;
  const targetX = goldDisplayRect.left - arenaRect.left + 12;
  const targetY = goldDisplayRect.top - arenaRect.top + 8;

  for (let i = 0; i < coinCount; i++) {
    setTimeout(() => {
      if (activeScreen !== "game") return;
      const coin = document.createElement("span");
      coin.className = "flying-coin";
      coin.innerHTML = COIN_SVG;

      const spreadX = (Math.random() - 0.5) * 50;
      const spreadY = (Math.random() - 0.5) * 30;

      coin.style.left = `${startX + spreadX}px`;
      coin.style.top = `${startY + spreadY}px`;
      coin.style.setProperty("--tx", `${targetX - (startX + spreadX)}px`);
      coin.style.setProperty("--ty", `${targetY - (startY + spreadY)}px`);

      arenaEl.appendChild(coin);
      setTimeout(() => coin.remove(), 650);
    }, i * 60);
  }
}

// Handler ketukan menyerang monster (mouse, sentuh, dan keyboard Enter/Spasi)
$("monster-btn").addEventListener("click", e => {
  if (activeScreen !== "game") return;

  const now = performance.now();
  if (now - lastTapTime < 700) {
    comboCount = Math.min(50, comboCount + 1);
  } else {
    comboCount = 1;
  }
  lastTapTime = now;

  const isCrit = Math.random() < 0.12;
  const baseTap = getBaseTapDamage() * getComboMultiplier();
  const finalDamage = Math.ceil(baseTap * (isCrit ? 2.5 : 1));

  applyDamage(finalDamage, isCrit, e);
});

// ========================================================
// LOOP WAKTU UTAMA (DIJEDA SAAT TIDAK DI LAYAR GAMEPLAY)
// ========================================================
let lastTimestamp = performance.now();
let autoSaveTimer = 0;

// Mencegah lonjakan delta waktu saat pengguna berpindah tab peramban
document.addEventListener("visibilitychange", () => {
  lastTimestamp = performance.now();
});

setInterval(() => {
  const currentNow = performance.now();
  const deltaSeconds = Math.min(1, Math.max(0, (currentNow - lastTimestamp) / 1000));
  lastTimestamp = currentNow;

  // Jangan jalankan serangan otomatis atau timer bos ketika pemain berada di menu/karakter/pengaturan
  if (activeScreen !== "game") return;

  if (currentNow - lastTapTime > 1200 && comboCount > 0) {
    comboCount = Math.max(0, comboCount - 2);
    render();
  }

  const dps = getBaseDps();
  if (dps > 0) {
    state.hp -= dps * deltaSeconds;
    if (state.hp <= 0) {
      handleMonsterDefeat();
    }
    render();
  }

  if (isBossStage(state.stage)) {
    bossTimeRemaining -= deltaSeconds;
    if (bossTimeRemaining <= 0) {
      state.stage = Math.max(1, state.stage - 1);
      state.hp = calculateMaxHp(state.stage);
      syncBossTimerForCurrentStage();
      saveGame();
      render();
    } else {
      const timerPercent = Math.max(0, (bossTimeRemaining / bossMaxTime) * 100);
      $("boss-timer-fill").style.width = timerPercent + "%";
      $("boss-timer-num").textContent = Math.ceil(bossTimeRemaining) + "s";
    }
  }

  autoSaveTimer += deltaSeconds;
  if (autoSaveTimer >= 6) {
    autoSaveTimer = 0;
    saveGame();
  }
}, 100);

// ========================================================
// KONTROL HEADER GAMEPLAY & TOMBOL RESET
// ========================================================
$("btn-sound").addEventListener("click", () => {
  audio.toggleMute();
  syncUtilityUI();
});

$("btn-theme").addEventListener("click", () => {
  const nextTheme = state.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

$("btn-game-settings").addEventListener("click", () => {
  settingsReturnScreen = "game";
  showScreen("settings");
});

$("btn-to-menu").addEventListener("click", () => {
  showScreen("menu");
});

// Tombol Mulai Ulang Progres di gameplay (konfirmasi 2 langkah, mempertahankan karakter aktif)
const resetBtn = $("btn-reset");
resetBtn.addEventListener("click", () => {
  if (resetBtn.dataset.confirming) {
    state = Object.assign(createDefaultState(state.theme), {
      character: state.character
    });
    comboCount = 0;
    syncBossTimerForCurrentStage();
    delete resetBtn.dataset.confirming;
    resetBtn.textContent = "Mulai Ulang Data";
    $("save-msg").textContent = "Progres petualangan dimulai ulang dari Tahap 1.";
    render();
    saveGame();
  } else {
    resetBtn.dataset.confirming = "true";
    resetBtn.textContent = "Yakin? Klik Sekali Lagi";
    $("save-msg").textContent = "Semua emas & pasukan akan hilang!";
    setTimeout(() => {
      if (resetBtn.dataset.confirming) {
        delete resetBtn.dataset.confirming;
        resetBtn.textContent = "Mulai Ulang Data";
      }
    }, 3500);
  }
});

// ========================================================
// INISIALISASI APLIKASI SAAT HALAMAN DIMUAT
// ========================================================
initHeroSelectionCards();
initShopCards();
applyTheme(state.theme);
syncBossTimerForCurrentStage();
showScreen("menu");
