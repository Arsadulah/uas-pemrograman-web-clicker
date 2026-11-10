/**
 * script.js - Logika Inti Permainan & Game Feel "Tap Adventure"
 * Mengelola state, kalkulasi matematika, kombo, kritikal, loop auto-dps,
 * efek game-feel (shake, partikel, koin terbang, hit-stop), dan audio.
 */

// Kunci penyimpanan localStorage
const SAVE_KEY = "tap_adventure_save_v2";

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

// Objek State Utama Permainan
let state = {
  gold: 0,
  stage: 1,
  hp: 12,
  kills: 0,
  levels: {},
  theme: "light"
};

// Variabel Sementara Runtime (Tidak disimpan permanen)
let comboCount = 0;
let lastTapTime = 0;
let bossTimeRemaining = 30;
let bossMaxTime = 30;
let isHitStopping = false;

// Muat State dari LocalStorage
try {
  const savedData = localStorage.getItem(SAVE_KEY);
  if (savedData) {
    const parsed = JSON.parse(savedData);
    if (parsed && typeof parsed.stage === "number") {
      state = Object.assign(state, parsed);
    }
  }
  // Migrasi tema
  const savedTheme = localStorage.getItem("tap_adventure_theme");
  if (savedTheme) state.theme = savedTheme;
  document.documentElement.setAttribute("data-theme", state.theme);
} catch (e) {
  console.warn("Gagal memuat save:", e);
}

// Pastikan HP dalam rentang valid saat dimuat
const currentMaxHp = calculateMaxHp(state.stage);
if (!(state.hp > 0 && state.hp <= currentMaxHp)) {
  state.hp = currentMaxHp;
}

// Helper Format Angka Ringkas Bahasa Indonesia
function formatNumber(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(2) + " M";
  if (n >= 1e6) return (n / 1e6).toFixed(2) + " jt";
  if (n >= 1e3) return (n / 1e3).toFixed(1) + " rb";
  return Math.floor(n).toLocaleString("id-ID");
}

// Helper Nilai Stat Player
const getUpgradeLvl = u => state.levels[u.id] || 0;
const getUpgradeCost = u => Math.ceil(u.baseCost * Math.pow(1.16, getUpgradeLvl(u)));
const getBaseTapDamage = () => 1 + UPGRADES.reduce((acc, u) => acc + u.tapPower * getUpgradeLvl(u), 0);
const getBaseDps = () => UPGRADES.reduce((acc, u) => acc + u.dpsPower * getUpgradeLvl(u), 0);

// Multiplier Kombo Ketukan Cepat
function getComboMultiplier() {
  if (comboCount >= 30) return 2.2;
  if (comboCount >= 20) return 1.8;
  if (comboCount >= 10) return 1.4;
  if (comboCount >= 5) return 1.2;
  return 1.0;
}

// Elemen DOM Cache
const $ = id => document.getElementById(id);
const arenaEl = $("arena");
const monsterFrameEl = $("monster-art-wrapper");
const shopListEl = $("shop-list");
const upgradeButtons = {};

// Inisialisasi Daftar Toko Upgrade
UPGRADES.forEach(u => {
  const btn = document.createElement("button");
  btn.className = "upgrade-card";
  btn.setAttribute("aria-label", `Beli upgrade ${u.name}`);
  btn.innerHTML = `
    <div class="upgrade-icon-slot">${u.svg}</div>
    <div class="upgrade-details">
      <span class="upgrade-name">${u.name}</span>
      <span class="upgrade-desc">${u.desc}</span>
    </div>
    <div class="upgrade-pricing">
      <span class="upgrade-cost">0 🪙</span>
      <span class="upgrade-level">Lv 0</span>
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

// Render UI Utama
function render() {
  const currentMonster = getMonsterForStage(state.stage);
  const maxHp = calculateMaxHp(state.stage);
  const currentBiome = getBiome(state.stage);

  // Update Bioma di Body
  document.body.className = currentBiome.class;
  $("biome-indicator").textContent = currentBiome.name;

  // Update Emas, Stage & Statistik
  $("gold-text").textContent = formatNumber(state.gold);
  $("stage-text").textContent = "Tahap " + state.stage + (currentMonster.isBoss ? " · BOS" : "");
  $("monster-name").textContent = currentMonster.name;
  $("monster-title").textContent = currentMonster.title;

  $("stat-tap").textContent = formatNumber(Math.floor(getBaseTapDamage() * getComboMultiplier()));
  $("stat-dps").textContent = formatNumber(getBaseDps());
  $("stat-kills").textContent = formatNumber(state.kills);

  // Update Bar HP
  const hpPercent = Math.max(0, (state.hp / maxHp) * 100);
  $("hp-bar-fill").style.width = hpPercent + "%";
  $("hp-num-text").textContent = `${formatNumber(Math.max(0, state.hp))} / ${formatNumber(maxHp)}`;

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
    const timerPercent = (bossTimeRemaining / bossMaxTime) * 100;
    $("boss-timer-fill").style.width = timerPercent + "%";
  } else {
    bossWrap.style.display = "none";
  }

  // Update Status Tombol Upgrade
  UPGRADES.forEach(u => {
    const btn = upgradeButtons[u.id];
    const cost = getUpgradeCost(u);
    btn.querySelector(".upgrade-cost").textContent = formatNumber(cost) + " 🪙";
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

// Simpan Data Permainan ke LocalStorage
function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    $("save-msg").textContent = "Tersimpan otomatis.";
  } catch (e) {
    console.warn("Gagal menyimpan ke localStorage:", e);
  }
}

// Berikan Kerusakan (Damage) pada Monster
function applyDamage(amount, isCrit = false, clickEvent = null) {
  state.hp -= amount;

  // Efek Suara
  if (isCrit) {
    audio.playCrit();
    if (navigator.vibrate) {
      try { navigator.vibrate(35); } catch (e) {}
    }
  } else {
    audio.playHit();
  }

  // Visual Feedback: Hit-Flash & Guncangan
  triggerHitFeedback(isCrit);

  // Munculkan Angka Damage Melayang
  spawnDamagePop(amount, isCrit, clickEvent);

  // Jika Monster Tumbang
  if (state.hp <= 0) {
    handleMonsterDefeat();
  }

  render();
}

// Feedback Visual Saat Dipukul
function triggerHitFeedback(isCrit) {
  // Screen shake arena
  arenaEl.classList.remove("shake");
  void arenaEl.offsetWidth; // Force reflow
  arenaEl.classList.add("shake");

  // Monster deformation / flash
  const hitClass = isCrit ? "crit-hit" : "hit";
  monsterFrameEl.classList.add(hitClass);
  setTimeout(() => {
    monsterFrameEl.classList.remove(hitClass);
  }, isCrit ? 120 : 80);
}

// Angka Damage Melayang (Floating Pop Text)
function spawnDamagePop(amount, isCrit, e) {
  const pop = document.createElement("span");
  pop.className = "pop-damage" + (isCrit ? " crit" : "");
  pop.textContent = (isCrit ? "KRITIKAL! -" : "-") + formatNumber(amount);

  const rect = arenaEl.getBoundingClientRect();
  let x = rect.width / 2;
  let y = rect.height / 2;

  if (e && e.clientX) {
    x = e.clientX - rect.left;
    y = e.clientY - rect.top;
  }

  // Variasi posisi sedikit agar tidak bertumpuk kaku
  const offsetX = (Math.random() - 0.5) * 36;
  const offsetY = (Math.random() - 0.5) * 20;

  pop.style.left = `${x + offsetX}px`;
  pop.style.top = `${y + offsetY}px`;

  arenaEl.appendChild(pop);
  setTimeout(() => pop.remove(), 750);

  // Munculkan percikan partikel
  spawnSparks(x, y);
}

// Partikel Pukulan (Sparks)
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

// Monster Dikalahkan
function handleMonsterDefeat() {
  const currentMonster = getMonsterForStage(state.stage);
  const rewardGold = calculateReward(state.stage);

  state.gold += rewardGold;
  state.kills++;

  audio.playMonsterDead();
  audio.playCoin();

  // Efek Koin Terbang
  spawnFlyingCoins();

  // Maju ke tahap berikutnya
  state.stage++;
  state.hp = calculateMaxHp(state.stage);

  // Jika tahap berikutnya adalah Bos, reset timer bos & mainkan suara peringatan
  if (isBossStage(state.stage)) {
    const nextBoss = getMonsterForStage(state.stage);
    bossMaxTime = nextBoss.timerSeconds || 30;
    bossTimeRemaining = bossMaxTime;
    audio.playBossSpawn();
  }

  saveGame();
}

// Efek Koin Terbang Menuju Display Emas
function spawnFlyingCoins() {
  const coinCount = isBossStage(state.stage) ? 7 : 3;
  const arenaRect = arenaEl.getBoundingClientRect();
  const goldDisplayRect = $("gold-display").getBoundingClientRect();

  const startX = arenaRect.width / 2;
  const startY = arenaRect.height / 2;

  const targetX = goldDisplayRect.left - arenaRect.left + 20;
  const targetY = goldDisplayRect.top - arenaRect.top + 10;

  for (let i = 0; i < coinCount; i++) {
    setTimeout(() => {
      const coin = document.createElement("span");
      coin.className = "flying-coin";
      coin.textContent = "🪙";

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

// Handler Ketukan Menyerang Monster
$("monster-btn").addEventListener("click", e => {
  // Hit-Stop singkat jika sedang ada freeze frame
  if (isHitStopping) return;

  const now = performance.now();
  // Deteksi Kombo: jika ketukan berjarak < 700ms
  if (now - lastTapTime < 700) {
    comboCount = Math.min(50, comboCount + 1);
  } else {
    comboCount = 1;
  }
  lastTapTime = now;

  // Hitung Kerusakan & Cek Peluang Kritikal (12% base chance)
  const isCrit = Math.random() < 0.12;
  const baseTap = getBaseTapDamage() * getComboMultiplier();
  const finalDamage = Math.ceil(baseTap * (isCrit ? 2.5 : 1));

  // Hit-Stop Micro-Pause pada Serangan Kritikal (Game Feel)
  if (isCrit) {
    isHitStopping = true;
    setTimeout(() => { isHitStopping = false; }, 40);
  }

  applyDamage(finalDamage, isCrit, e);
});

// Loop Waktu Utama (DPS Otomatis & Boss Timer)
let lastTimestamp = performance.now();
let autoSaveTimer = 0;

setInterval(() => {
  const currentNow = performance.now();
  const deltaSeconds = (currentNow - lastTimestamp) / 1000;
  lastTimestamp = currentNow;

  // Evaluasi Decay Kombo jika pemain berhenti mengetuk > 1.2 detik
  if (currentNow - lastTapTime > 1200 && comboCount > 0) {
    comboCount = Math.max(0, comboCount - 2);
    render();
  }

  // Hitung Serangan Pasukan Otomatis (DPS)
  const dps = getBaseDps();
  if (dps > 0) {
    const dpsDamage = dps * deltaSeconds;
    state.hp -= dpsDamage;
    if (state.hp <= 0) {
      handleMonsterDefeat();
    }
    render();
  }

  // Evaluasi Timer Pertarungan Bos
  if (isBossStage(state.stage)) {
    bossTimeRemaining -= deltaSeconds;
    if (bossTimeRemaining <= 0) {
      // Waktu Bos habis! Mundur 1 tahap untuk grinding kembali
      state.stage = Math.max(1, state.stage - 1);
      state.hp = calculateMaxHp(state.stage);
      bossTimeRemaining = 30;
      saveGame();
      render();
    } else {
      const timerPercent = (bossTimeRemaining / bossMaxTime) * 100;
      $("boss-timer-fill").style.width = timerPercent + "%";
      $("boss-timer-num").textContent = Math.ceil(bossTimeRemaining) + "s";
    }
  }

  // Auto-save tiap 6 detik
  autoSaveTimer += deltaSeconds;
  if (autoSaveTimer >= 6) {
    autoSaveTimer = 0;
    saveGame();
  }
}, 100);

// Kontrol Toggle Audio Suara
$("btn-sound").addEventListener("click", () => {
  const isMuted = audio.toggleMute();
  $("btn-sound").querySelector(".icon-sound").textContent = isMuted ? "🔇" : "🔊";
  $("btn-sound").querySelector(".util-text").textContent = isMuted ? "Bisu" : "Suara";
});

// Kontrol Toggle Tema (Terang / Gelap)
$("btn-theme").addEventListener("click", () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  try {
    localStorage.setItem("tap_adventure_theme", state.theme);
  } catch (e) {}
  $("btn-theme").querySelector(".icon-theme").textContent = state.theme === "dark" ? "☀️" : "🕯️";
  $("btn-theme").querySelector(".util-text").textContent = state.theme === "dark" ? "Siang" : "Malam";
});

// Tombol Mulai Ulang / Reset Data (Konfirmasi 2 Langkah)
const resetBtn = $("btn-reset");
resetBtn.addEventListener("click", () => {
  if (resetBtn.dataset.confirming) {
    state = {
      gold: 0,
      stage: 1,
      hp: 12,
      kills: 0,
      levels: {},
      theme: state.theme
    };
    delete resetBtn.dataset.confirming;
    resetBtn.textContent = "Mulai Ulang Data";
    $("save-msg").textContent = "Data petualangan dihapus.";
    render();
    saveGame();
  } else {
    resetBtn.dataset.confirming = "true";
    resetBtn.textContent = "Yakin? Klik Sekali Lagi";
    $("save-msg").textContent = "Semua emas & pasukan akan hilang!";
    setTimeout(() => {
      delete resetBtn.dataset.confirming;
      resetBtn.textContent = "Mulai Ulang Data";
    }, 3500);
  }
});

// Inisialisasi awal saat halaman selesai dimuat
render();
