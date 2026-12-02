/**
 * characters.js - Data Identitas Pahlawan & Ilustrasi Dunia Fantasi Woodcut
 * Dipisahkan dari script.js agar data visual SVG tetap modular dan mudah dipelihara.
 * Seluruh grafis menggunakan SVG inline bertema cetakan kayu (woodcut) tanpa aset luar.
 */

// Ilustrasi dunia fantasi abad pertengahan untuk halaman Main Menu
const MENU_WORLD_SVG = `<svg viewBox="0 0 260 150" class="menu-world-art" role="img" aria-label="Ilustrasi benteng dan lanskap fantasi abad pertengahan">
  <!-- Bingkai lengkung naskah kuno -->
  <path d="M 18,136 L 18,62 A 112,56 0 0,1 242,62 L 242,136 Z" fill="none" stroke="currentColor" stroke-width="2.5"/>
  <path d="M 24,132 L 24,64 A 106,50 0 0,1 236,64 L 236,132" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Bulan sabit dan bintang woodcut di langit -->
  <path d="M 62,36 A 14,14 0 1,0 76,50 A 11,11 0 1,1 62,36 Z" fill="currentColor"/>
  <path d="M 205,34 L 207,40 L 213,42 L 207,44 L 205,50 L 203,44 L 197,42 L 203,40 Z" fill="currentColor"/>
  <circle cx="176" cy="30" r="1.8" fill="currentColor"/>
  <circle cx="94" cy="28" r="1.5" fill="currentColor"/>

  <!-- Kastil & menara di kejauhan -->
  <path d="M 92,102 L 92,66 L 88,66 L 88,58 L 95,58 L 95,62 L 101,62 L 101,58 L 108,58 L 108,66 L 104,66 L 104,80 L 118,80 L 118,46 L 114,46 L 114,38 L 121,38 L 121,42 L 129,42 L 129,38 L 136,38 L 136,46 L 132,46 L 132,80 L 148,80 L 148,64 L 144,64 L 144,56 L 151,56 L 151,60 L 158,60 L 158,56 L 165,56 L 165,64 L 161,64 L 161,102 Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <!-- Garis arsiran dinding kastil -->
  <path d="M 96,72 L 100,72 M 96,78 L 100,78 M 96,84 L 100,84 M 122,52 L 128,52 M 122,58 L 128,58 M 122,64 L 128,64 M 122,70 L 128,70 M 152,70 L 157,70 M 152,76 L 157,76 M 152,82 L 157,82" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  <!-- Bendera & gerbang kastil -->
  <path d="M 125,38 L 125,22 L 140,27 L 125,32" fill="currentColor" stroke="currentColor" stroke-width="1.5"/>
  <path d="M 118,102 L 118,88 A 7,7 0 0,1 132,88 L 132,102 Z" fill="currentColor"/>

  <!-- Pepohonan hutan di kiri dan kanan -->
  <path d="M 30,126 L 42,92 L 54,126 M 48,128 L 62,84 L 76,128 M 184,128 L 198,86 L 212,128 M 204,126 L 218,94 L 230,126" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M 42,102 L 42,126 M 62,95 L 62,128 M 198,97 L 198,128 M 218,104 L 218,126" stroke="currentColor" stroke-width="1.3"/>

  <!-- Perbukitan & pedang legenda di depan -->
  <path d="M 18,122 Q 78,102 130,118 T 242,118" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <path d="M 18,136 L 242,136" stroke="currentColor" stroke-width="2.5"/>

  <!-- Pedang tertancap di batu tengah depan -->
  <path d="M 114,136 C 117,123 143,123 146,136 Z" fill="none" stroke="currentColor" stroke-width="2.2"/>
  <path d="M 120,133 L 124,128 M 136,133 L 140,128" stroke="currentColor" stroke-width="1.4"/>
  <line x1="130" y1="88" x2="130" y2="127" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <line x1="120" y1="98" x2="140" y2="98" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <circle cx="130" cy="86" r="2.8" fill="currentColor"/>
</svg>`;

// Dua pilihan pahlawan dengan gaya woodcut konsisten (hanya tampilan, tidak mengubah stat)
const HEROES = [
  {
    gender: "laki-laki",
    label: "Laki-laki",
    archetype: "Ksatria Penjaga Benteng",
    summary: "Bertempur di garis depan dengan pedang baja dan perisai berukir.",
    svg: `<svg viewBox="0 0 110 120" class="hero-art" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <!-- Jubah belakang dengan garis arsir -->
      <path d="M 28,64 L 18,110 L 92,110 L 82,64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M 25,94 L 22,107 M 85,94 L 88,107" stroke="currentColor" stroke-width="1.4"/>
      <!-- Helm terbuka & hiasan puncak -->
      <path d="M 38,34 C 38,16 72,16 72,34 L 74,46 L 68,46 L 66,34 L 44,34 L 42,46 L 36,46 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M 45,25 L 49,31 M 55,22 L 55,30 M 65,25 L 61,31" stroke="currentColor" stroke-width="1.4"/>
      <path d="M 55,14 L 55,22 M 46,20 L 55,14 L 64,20" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <!-- Wajah & rahang -->
      <path d="M 41,34 L 41,50 C 41,59 69,59 69,50 L 69,34" fill="none" stroke="currentColor" stroke-width="2.5"/>
      <path d="M 45,40 L 51,42 M 65,40 L 59,42" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <circle cx="48" cy="44" r="1.8" fill="currentColor"/>
      <circle cx="62" cy="44" r="1.8" fill="currentColor"/>
      <path d="M 50,52 L 60,52" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      <!-- Pelindung bahu & zirah dada -->
      <path d="M 24,70 C 24,58 38,56 44,62 L 66,62 C 72,56 86,58 86,70 L 80,104 L 30,104 Z" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M 44,62 L 55,76 L 66,62" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <line x1="55" y1="76" x2="55" y2="104" stroke="currentColor" stroke-width="2"/>
      <path d="M 38,84 L 49,84 M 61,84 L 72,84 M 39,92 L 49,92 M 61,92 L 71,92" stroke="currentColor" stroke-width="1.4"/>
      <!-- Pedang di tangan kiri layar -->
      <line x1="20" y1="26" x2="20" y2="86" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="13" y1="74" x2="27" y2="74" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <polygon points="20,18 16,28 24,28" fill="currentColor"/>
      <!-- Perisai di tangan kanan layar -->
      <path d="M 74,68 L 96,68 L 94,90 C 93,98 85,105 85,105 C 85,105 77,98 76,90 Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M 85,73 L 85,97 M 79,82 L 91,82" stroke="currentColor" stroke-width="2"/>
    </svg>`
  },
  {
    gender: "perempuan",
    label: "Perempuan",
    archetype: "Pendekar Pengelana Rimba",
    summary: "Mengembara menembus wilayah kuno berbekal ketajaman bidik dan tombak daun.",
    svg: `<svg viewBox="0 0 110 120" class="hero-art" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <!-- Rambut panjang & jubah berkerudung -->
      <path d="M 35,34 C 30,52 28,74 32,88 M 75,34 C 80,52 82,74 78,88" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M 32,42 C 30,18 55,14 55,14 C 55,14 80,18 78,42 L 88,108 L 22,108 Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M 29,94 L 25,105 M 81,94 L 85,105" stroke="currentColor" stroke-width="1.4"/>
      <!-- Mahkota sirklet bulan -->
      <path d="M 41,30 Q 55,24 69,30" fill="none" stroke="currentColor" stroke-width="2.2"/>
      <path d="M 55,22 L 57,26 L 55,30 L 53,26 Z" fill="currentColor"/>
      <!-- Wajah -->
      <path d="M 41,34 L 42,48 C 43,57 67,57 68,48 L 69,34" fill="none" stroke="currentColor" stroke-width="2.4"/>
      <path d="M 45,40 Q 48,38 51,40 M 59,40 Q 62,38 65,40" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="48" cy="43" r="1.8" fill="currentColor"/>
      <circle cx="62" cy="43" r="1.8" fill="currentColor"/>
      <path d="M 51,51 Q 55,53 59,51" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Mantel berkerah tinggi & sabuk -->
      <path d="M 35,58 L 26,106 L 84,106 L 75,58 L 64,66 L 55,61 L 46,66 Z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
      <line x1="33" y1="86" x2="77" y2="86" stroke="currentColor" stroke-width="2.4"/>
      <path d="M 40,94 L 44,102 M 55,90 L 55,103 M 70,94 L 66,102" stroke="currentColor" stroke-width="1.4"/>
      <circle cx="55" cy="73" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/>
      <!-- Busur panjang di sisi kiri layar -->
      <path d="M 20,26 C 8,48 8,76 20,98" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
      <line x1="20" y1="26" x2="20" y2="98" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2"/>
      <!-- Tombak berujung daun di sisi kanan layar -->
      <line x1="92" y1="24" x2="92" y2="108" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M 92,14 C 87,22 88,30 92,32 C 96,30 97,22 92,14 Z" fill="currentColor"/>
    </svg>`
  }
];

/**
 * Mengambil data objek karakter berdasarkan gender yang disimpan.
 * Mengembalikan karakter pertama jika data gender tidak dikenal agar UI tetap aman.
 */
function getHeroByGender(gender) {
  return HEROES.find(hero => hero.gender === gender) || HEROES[0];
}
