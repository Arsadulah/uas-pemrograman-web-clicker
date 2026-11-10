/**
 * monsters.js - Data Monster, Bos, dan Wilayah (Bioma)
 * Desain visual dibuat menggunakan SVG woodcut bertema naskah kuno.
 * Garis tegas, kontur kuat, cross-hatching, dan kepribadian siluet unik.
 */

// Definisi Wilayah Petualangan (Bioma) berdasarkan rentang stage
const BIOMES = [
  { id: 'forest', name: 'Hutan Belantara Kuno', class: 'biome-forest', minStage: 1, maxStage: 5 },
  { id: 'cave', name: 'Gua Batu Obsidian', class: 'biome-cave', minStage: 6, maxStage: 10 },
  { id: 'swamp', name: 'Rawa Asap Berkabut', class: 'biome-swamp', minStage: 11, maxStage: 15 },
  { id: 'citadel', name: 'Kastil Runtuh Terkutuk', class: 'biome-citadel', minStage: 16, maxStage: Infinity }
];

function getBiome(stage) {
  for (const b of BIOMES) {
    if (stage >= b.minStage && stage <= b.maxStage) return b;
  }
  return BIOMES[BIOMES.length - 1];
}

// 8 Monster Reguler dengan siluet SVG Woodcut Unik
const MONSTERS = [
  {
    id: 'wood-slime',
    name: 'Gumpalan Rawa (Bog Slime)',
    title: 'Monster Berlendir Penghuni Lumpur',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hatch" width="4" height="4" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" stroke-width="0.8" />
        </pattern>
      </defs>
      <!-- Badan Slime -->
      <path d="M 18,75 C 10,60 15,35 32,28 C 45,22 55,20 68,28 C 85,38 90,62 82,75 C 75,85 25,85 18,75 Z" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M 22,72 C 16,60 20,40 34,32 C 45,26 55,24 66,32 C 80,42 85,62 78,72 C 70,80 30,80 22,72 Z" fill="url(#hatch)" opacity="0.35"/>
      <!-- Mata -->
      <circle cx="38" cy="46" r="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="40" cy="45" r="2.2" fill="currentColor"/>
      <circle cx="62" cy="46" r="6" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="60" cy="45" r="2.8" fill="currentColor"/>
      <!-- Mulut & Tekstur Tetesan -->
      <path d="M 38,62 Q 50,70 62,60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <path d="M 25,78 C 30,88 40,88 45,78" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <path d="M 55,79 C 62,90 70,89 75,79" fill="none" stroke="currentColor" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'cave-bat',
    name: 'Kelelawar Gua Berduri',
    title: 'Peneror Malam Bertaring Tajam',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Sayap Kiri -->
      <path d="M 50,45 Q 35,20 10,25 Q 22,48 12,65 Q 28,55 35,68 Q 42,52 50,58" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <!-- Sayap Kanan -->
      <path d="M 50,45 Q 65,20 90,25 Q 78,48 88,65 Q 72,55 65,68 Q 58,52 50,58" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <!-- Tulang Sayap Hatching -->
      <path d="M 20,32 L 28,52 M 35,28 L 38,55 M 80,32 L 72,52 M 65,28 L 62,55" stroke="currentColor" stroke-width="1.8"/>
      <!-- Kepala & Telinga -->
      <path d="M 44,48 L 40,30 L 46,38 L 54,38 L 60,30 L 56,48 Z" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Mata & Taring -->
      <circle cx="46" cy="44" r="1.8" fill="currentColor"/>
      <circle cx="54" cy="44" r="1.8" fill="currentColor"/>
      <path d="M 47,52 L 48,56 L 50,52 L 52,56 L 53,52" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'timber-wolf',
    name: 'Serigala Rimba Kelabu',
    title: 'Pemburu Senyap Penuh Cakar',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Kepala & Telinga Serigala Moncong Kanan -->
      <path d="M 30,70 L 25,50 L 32,25 L 42,42 L 55,28 L 60,45 L 85,55 L 75,68 L 62,65 L 48,78 Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>
      <!-- Surai Kasar Woodcut -->
      <path d="M 25,50 L 15,58 L 26,62 L 18,72 L 32,70" stroke="currentColor" stroke-width="2.5" fill="none"/>
      <!-- Garis Rahang & Taring -->
      <path d="M 62,65 L 78,60 L 68,57" stroke="currentColor" stroke-width="2.5" fill="none"/>
      <path d="M 72,58 L 70,64 M 66,57 L 65,62" stroke="currentColor" stroke-width="2"/>
      <!-- Mata Tajam -->
      <polygon points="50,46 58,45 52,50" fill="currentColor"/>
      <!-- Garis Tekstur Hidung -->
      <line x1="82" y1="54" x2="84" y2="58" stroke="currentColor" stroke-width="3"/>
    </svg>`
  },
  {
    id: 'forest-goblin',
    name: 'Goblin Belantara',
    title: 'Pencuri Berhidung Runcing',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Telinga Panjang Kiri & Kanan -->
      <path d="M 35,45 L 10,38 L 30,58" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="M 65,45 L 90,38 L 70,58" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Kepala Bulat Berdagu Lebar -->
      <path d="M 32,45 C 32,25 68,25 68,45 C 72,62 60,78 50,78 C 40,78 28,62 32,45 Z" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Hidung Bengkok Besar -->
      <path d="M 50,42 C 55,50 62,56 52,60 C 46,60 48,54 50,48" fill="none" stroke="currentColor" stroke-width="2.8"/>
      <!-- Mata Licik -->
      <ellipse cx="42" cy="42" rx="3.5" ry="2" transform="rotate(-10 42 42)" fill="currentColor"/>
      <ellipse cx="58" cy="42" rx="3.5" ry="2" transform="rotate(10 58 42)" fill="currentColor"/>
      <!-- Seringai Penuh Gigi Kotor -->
      <path d="M 38,68 Q 50,74 62,68" stroke="currentColor" stroke-width="2.5" fill="none"/>
      <path d="M 43,67 L 44,71 M 50,69 L 50,73 M 57,67 L 56,71" stroke="currentColor" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'skeleton-soldier',
    name: 'Prajurit Tulang Nisan',
    title: 'Bangkit dari Kubur Tanpa Jiwa',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Tengkorak -->
      <path d="M 30,45 C 30,22 70,22 70,45 C 70,52 65,58 64,68 L 36,68 C 35,58 30,52 30,45 Z" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Rongga Mata Kosong -->
      <path d="M 36,44 C 36,38 46,38 46,44 C 46,50 36,50 36,44 Z" fill="currentColor"/>
      <path d="M 54,44 C 54,38 64,38 64,44 C 64,50 54,50 54,44 Z" fill="currentColor"/>
      <!-- Rongga Hidung Segitiga Terbalik -->
      <polygon points="50,52 47,58 53,58" fill="currentColor"/>
      <!-- Deretan Gigi Bergaris Vertikal -->
      <rect x="40" y="66" width="20" height="12" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <line x1="45" y1="66" x2="45" y2="78" stroke="currentColor" stroke-width="2"/>
      <line x1="50" y1="66" x2="50" y2="78" stroke="currentColor" stroke-width="2"/>
      <line x1="55" y1="66" x2="55" y2="78" stroke="currentColor" stroke-width="2"/>
      <!-- Keretakan Tulang -->
      <path d="M 52,24 L 48,32 L 53,36" stroke="currentColor" stroke-width="1.8" fill="none"/>
    </svg>`
  },
  {
    id: 'swamp-zombie',
    name: 'Mayat Hidup Berlumut',
    title: 'Jasad Terkutuk Tak Pernah Tenang',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Kepala Miring & Rahang Menganga -->
      <path d="M 28,48 C 28,26 66,24 72,44 C 74,54 70,64 68,76 L 35,74 C 30,64 28,58 28,48 Z" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Mata Hilang Sebelah -->
      <circle cx="42" cy="44" r="5" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <circle cx="42" cy="44" r="1.5" fill="currentColor"/>
      <line x1="56" y1="40" x2="66" y2="48" stroke="currentColor" stroke-width="3"/>
      <line x1="56" y1="48" x2="66" y2="40" stroke="currentColor" stroke-width="3"/>
      <!-- Jahitan Kulit & Mulut Menggantung -->
      <path d="M 38,62 Q 52,66 64,58" stroke="currentColor" stroke-width="3" fill="none"/>
      <line x1="44" y1="59" x2="44" y2="65" stroke="currentColor" stroke-width="2"/>
      <line x1="52" y1="61" x2="52" y2="67" stroke="currentColor" stroke-width="2"/>
      <line x1="60" y1="58" x2="60" y2="64" stroke="currentColor" stroke-width="2"/>
      <!-- Daging Terkoyak -->
      <path d="M 32,32 L 40,36 M 60,28 L 56,36" stroke="currentColor" stroke-width="2"/>
    </svg>`
  },
  {
    id: 'brood-spider',
    name: 'Laba-laba Duri Berkaki Delapan',
    title: 'Pemintal Jaring Kematian',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Kaki Kiri (4 Kaki Bersudut Tajam) -->
      <path d="M 40,48 L 15,30 L 8,45 M 38,52 L 10,48 L 5,65 M 38,58 L 12,65 L 8,82 M 40,64 L 18,80 L 15,92" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="bevel"/>
      <!-- Kaki Kanan (4 Kaki Bersudut Tajam) -->
      <path d="M 60,48 L 85,30 L 92,45 M 62,52 L 90,48 L 95,65 M 62,58 L 88,65 L 92,82 M 60,64 L 82,80 L 85,92" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="bevel"/>
      <!-- Badan Bulat Depan & Belakang -->
      <ellipse cx="50" cy="46" rx="9" ry="8" fill="none" stroke="currentColor" stroke-width="3"/>
      <ellipse cx="50" cy="66" rx="14" ry="16" fill="none" stroke="currentColor" stroke-width="3"/>
      <!-- Corak Punggung Woodcut -->
      <path d="M 50,56 L 50,78 M 44,64 L 56,64 M 45,72 L 55,72" stroke="currentColor" stroke-width="2"/>
      <!-- Mata Berganda Titik-Titik -->
      <circle cx="47" cy="43" r="1.5" fill="currentColor"/>
      <circle cx="53" cy="43" r="1.5" fill="currentColor"/>
      <circle cx="45" cy="47" r="1.2" fill="currentColor"/>
      <circle cx="55" cy="47" r="1.2" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'dune-scorpion',
    name: 'Kalajengking Racun Hitam',
    title: 'Ekor Berbisa Pemusnah Tulang',
    svg: `<svg viewBox="0 0 100 100" class="monster-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Capit Kiri & Kanan -->
      <path d="M 38,58 C 22,50 14,35 22,25 C 28,32 32,38 34,48" fill="none" stroke="currentColor" stroke-width="2.8"/>
      <path d="M 18,28 C 12,38 18,48 24,45" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <path d="M 62,58 C 78,50 86,35 78,25 C 72,32 68,38 66,48" fill="none" stroke="currentColor" stroke-width="2.8"/>
      <path d="M 82,28 C 88,38 82,48 76,45" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <!-- Badan Beruas -->
      <path d="M 42,50 C 42,45 58,45 58,50 L 60,70 C 60,76 40,76 40,70 Z" fill="none" stroke="currentColor" stroke-width="3"/>
      <line x1="41" y1="56" x2="59" y2="56" stroke="currentColor" stroke-width="2"/>
      <line x1="41" y1="62" x2="59" y2="62" stroke="currentColor" stroke-width="2"/>
      <!-- Ekor Menggulung Ke Atas & Sengat -->
      <path d="M 50,74 C 50,86 64,88 68,78 C 72,66 65,58 55,56" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 55,56 L 46,58 L 52,50 Z" fill="currentColor"/>
    </svg>`
  }
];

// 3 Bos Besar Legendaris (Muncul tiap kelipatan Stage 5)
const BOSSES = [
  {
    id: 'pyro-dragon',
    name: 'Naga Purba Nafas Api (Vermithrax)',
    title: 'Penguasa Gunung Magma Terbakar',
    timerSeconds: 30, // Batas waktu bertarung bos
    svg: `<svg viewBox="0 0 120 120" class="monster-art boss-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Tanduk & Mahkota Naga -->
      <path d="M 35,42 L 15,15 L 38,30 M 75,42 L 95,15 L 72,30" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <!-- Kepala Naga Bergigi Raksasa -->
      <path d="M 32,44 C 25,60 30,78 45,88 L 65,88 C 80,78 85,60 78,44 C 70,30 40,30 32,44 Z" fill="none" stroke="currentColor" stroke-width="4"/>
      <!-- Mata Berpendar Api -->
      <polygon points="38,48 48,46 42,54" fill="currentColor"/>
      <polygon points="72,48 62,46 68,54" fill="currentColor"/>
      <!-- Taring Rahang Bawah & Atas -->
      <path d="M 38,72 L 42,65 L 46,73 L 50,65 L 55,73 L 60,65 L 65,73 L 72,66" stroke="currentColor" stroke-width="3" fill="none"/>
      <!-- Sisik Dada Kuat -->
      <path d="M 45,88 L 38,105 L 55,115 L 72,105 L 65,88" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <line x1="42" y1="96" x2="68" y2="96" stroke="currentColor" stroke-width="2.5"/>
      <line x1="46" y1="105" x2="64" y2="105" stroke="currentColor" stroke-width="2.5"/>
    </svg>`
  },
  {
    id: 'abyss-kraken',
    name: 'Kraken Palung Hitam (Aegagropila)',
    title: 'Penenggelam Kapal Tanpa Jejak',
    timerSeconds: 35,
    svg: `<svg viewBox="0 0 120 120" class="monster-art boss-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Tentakel Bergulung -->
      <path d="M 20,95 C 10,70 15,40 30,55 C 38,62 30,78 22,85" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M 90,95 C 100,70 95,40 80,55 C 72,62 80,78 88,85" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M 35,95 C 30,75 42,65 48,80" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <path d="M 75,95 C 80,75 68,65 62,80" stroke="currentColor" stroke-width="3.5" fill="none"/>
      <!-- Kepala Cumi-Cumi Raksasa Kerucut -->
      <path d="M 35,60 C 30,35 45,15 55,15 C 65,15 80,35 75,60 C 72,72 38,72 35,60 Z" stroke="currentColor" stroke-width="4" fill="none"/>
      <!-- Mata Kuno Tunggal / Ganda Dingin -->
      <ellipse cx="44" cy="52" rx="4" ry="6" fill="currentColor"/>
      <ellipse cx="66" cy="52" rx="4" ry="6" fill="currentColor"/>
      <!-- Cincin Hisap Woodcut -->
      <circle cx="20" cy="50" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="26" cy="65" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="90" cy="50" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/>
      <circle cx="84" cy="65" r="2.5" stroke="currentColor" stroke-width="2" fill="none"/>
    </svg>`
  },
  {
    id: 'demon-monarch',
    name: 'Sang Raja Iblis Bertakhta (Malakor)',
    title: 'Penguasa Kegelapan Abadi',
    timerSeconds: 40,
    svg: `<svg viewBox="0 0 120 120" class="monster-art boss-art" xmlns="http://www.w3.org/2000/svg">
      <!-- Tanduk Melengkung Raksasa -->
      <path d="M 40,40 C 25,25 15,8 35,5 C 42,15 42,28 48,36" stroke="currentColor" stroke-width="4" fill="none"/>
      <path d="M 70,40 C 85,25 95,8 75,5 C 68,15 68,28 62,36" stroke="currentColor" stroke-width="4" fill="none"/>
      <!-- Topeng Besi Tengkorak Kerajaan -->
      <path d="M 38,40 L 72,40 L 68,75 L 55,88 L 42,75 Z" stroke="currentColor" stroke-width="4" fill="none"/>
      <!-- Mata Berpijar Mematikan -->
      <polygon points="44,52 50,55 45,58" fill="currentColor"/>
      <polygon points="66,52 60,55 65,58" fill="currentColor"/>
      <!-- Mahkota Berduri -->
      <path d="M 42,38 L 48,26 L 55,34 L 62,26 L 68,38" stroke="currentColor" stroke-width="3" fill="none"/>
      <!-- Armor Bahu Berduri -->
      <path d="M 25,78 L 10,72 L 30,95 M 85,78 L 100,72 L 80,95" stroke="currentColor" stroke-width="3.5" fill="none"/>
    </svg>`
  }
];

// Helper pengambilan data monster & bos berdasarkan stage
function getMonsterForStage(stage) {
  const isBossStage = stage % 5 === 0;
  if (isBossStage) {
    const bossIdx = Math.floor(stage / 5 - 1) % BOSSES.length;
    return { ...BOSSES[bossIdx], isBoss: true };
  } else {
    // Normal monster rotasi rapi
    const nonBossStageCount = stage - Math.floor(stage / 5);
    const monsterIdx = (nonBossStageCount - 1) % MONSTERS.length;
    return { ...MONSTERS[monsterIdx], isBoss: false };
  }
}
