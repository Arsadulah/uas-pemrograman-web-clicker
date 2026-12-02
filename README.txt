Tap Adventure: Game Mini Interaktif Berbasis Web
Tugas UAS Mata Kuliah Pemrograman Web 1
Repository: https://github.com/Crousie871/uas-pemrograman-web-clicker

============================================================
1. CARA MENJALANKAN GAME
============================================================
- Lokal tanpa server: Buka file index.html langsung di peramban modern
  (Google Chrome, Microsoft Edge, Firefox, atau Safari) dengan klik dua kali.
- Hosting statis: Kompatibel langsung dengan GitHub Pages karena seluruh
  pemanggilan skrip dan gaya memakai path relatif.

============================================================
2. ALUR PERMAINAN TERBARU
============================================================
1. Main Menu:
   Halaman pembuka dengan ilustrasi dunia fantasi woodcut, panduan singkat
   kontrol, tombol Lanjutkan Permainan (bila ada progres/karakter tersimpan),
   tombol Mulai Petualangan, serta menu Pengaturan.
2. Pemilihan Karakter (Character Selection):
   Memilih gender pahlawan (Laki-laki atau Perempuan) dengan ilustrasi SVG
   woodcut berbeda. Gender hanya bersifat visual dan tidak memengaruhi stat.
3. Pembuatan Identitas Pahlawan (Character Creation):
   Formulir input nama pahlawan (wajib 3-16 karakter, spasi awal/akhir
   dirapikan otomatis, validasi real-time berbahasa Indonesia).
4. Konfirmasi Karakter (Character Confirmation):
   Meninjau ringkasan nama, gender, dan ilustrasi sebelum masuk ke arena.
5. Gameplay Utama:
   Ketuk monster (atau tekan Enter/Spasi saat fokus) untuk menyerang, bangun
   kombo cepat, kalahkan Bos tiap kelipatan tahap 5 sebelum waktu habis, dan
   beli perlengkapan/sekutu untuk serangan otomatis.

============================================================
3. STRUKTUR BERKAS
============================================================
- index.html    : Kerangka semantik HTML5 untuk seluruh layar (Menu, Karakter,
                  Konfirmasi, Pengaturan, dan Gameplay).
- style.css     : Tema naskah kuno woodcut (mode terang/gelap), tata letak
                  CSS Grid & Flexbox responsif, animasi, dan aksesibilitas.
- audio.js      : Sintesis efek suara (pukulan, kritikal, koin, beli, bos,
                  kemenangan) memakai Web Audio API tanpa berkas audio luar.
- monsters.js   : Data 4 wilayah/bioma, 8 monster reguler, 3 bos, dan SVG-nya.
- characters.js : Data 2 sosok pahlawan (Laki-laki & Perempuan) dan ilustrasi
                  dunia fantasi Main Menu dalam format SVG inline.
- script.js     : State tunggal, navigasi antarlayar tanpa reload, validasi
                  form, migrasi/simpan localStorage, dan loop pertarungan.
- assets/       : Folder cadangan (bersih karena grafis & audio memakai kode).

============================================================
4. TEKNOLOGI YANG DIGUNAKAN
============================================================
- HTML5, CSS3 (Custom Properties, Grid, Flexbox, Keyframes, Media Queries),
  dan Vanilla JavaScript ES6+ (tanpa framework, build tool, atau backend).
- Grafis: SVG inline bertema cetakan kayu (woodcut).
- Audio : Web Audio API (OscillatorNode & GainNode).
- Font  : Google Fonts (Cinzel Decorative & Crimson Pro) dengan cadangan
          otomatis font serif sistem (Georgia, Times New Roman, serif).

============================================================
5. MEKANISME PENYIMPANAN & MIGRASI KARAKTER
============================================================
Seluruh data disimpan di peramban melalui localStorage dengan try...catch dan
validasi tipe data:
- tap_adventure_save_v2 : Menyimpan versi skema (v2), gold, stage, hp, kills,
  levels upgrade, identitas karakter { name, gender }, dan tema.
- tap_adventure_theme   : Menyimpan preferensi mode terang ("light") atau
  gelap ("dark").
- tap_adventure_mute    : Menyimpan status bisu/aktif efek suara.

Kompatibilitas Save Lama:
Jika ditemukan data save versi lama yang sudah memiliki progres tetapi belum
memiliki objek character, Main Menu menampilkan opsi "Lanjutkan & Buat Karakter"
agar pemain dapat melengkapi identitas pahlawan tanpa kehilangan tahap, emas,
maupun level perlengkapan sebelumnya. Jika data JSON rusak/tidak valid, game
otomatis memulihkan nilai awal yang aman.
