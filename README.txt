Tap Adventure: Game Mini Interaktif Berbasis Web
Tugas UAS Mata Kuliah Pemrograman Web 1
Repository: https://github.com/Arsadulah/uas-pemrograman-web-clicker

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
2. Pemilihan & Pembuatan Karakter:
   Memilih gender pahlawan (Laki-laki atau Perempuan) dengan SVG woodcut unik
   tanpa membedakan kekuatan stat, lalu mengisi nama pahlawan (3-16 karakter,
   validasi real-time) dan meninjaunya di layar Konfirmasi.
3. Gameplay Utama & Mekanik Pertarungan Lanjutan:
   - Serangan Ketuk & Otomatis: Ketuk monster (atau tekan Enter/Spasi saat fokus)
     untuk menyerang, bangun kombo cepat hingga 2,2x, raih peluang kritikal
     12%, dan rekrut sekutu/senjata di Arsenal.
   - Monster Ber-Shield & Titik Kelemahan: Monster pelindung tertentu (Prajurit
     Tulang Nisan, Laba-laba Duri, dan Kalajengking Racun Hitam) memiliki
     Shield. Selama Shield aktif, serangan ketuk maupun DPS tidak mengurangi HP.
     Ketuk 5 titik kelemahan yang muncul berpindah-pindah di panggung monster
     untuk memecahkan Shield sebelum menyerang HP secara normal.
   - Dialog Interaktif Bos (Menang & Kalah): Setiap Bos (kelipatan tahap 5)
     memiliki dialog kemenangan saat dikalahkan (tombol Lanjutkan) dan dialog
     ejekan saat waktu habis (tombol Coba Lagi atau Kembali ke Petualangan
     tanpa menghapus Gold/upgrade).
   - Skill Chrono Freeze: Dapat dibeli seharga 2.000 Gold. Ketika diaktifkan
     saat melawan Bos, timer bos berhenti selama 4 detik sementara serangan
     pemain dan DPS tetap berjalan. Setelah durasi selesai, skill masuk
     cooldown 30 detik.

============================================================
3. STRUKTUR BERKAS
============================================================
- index.html    : Kerangka semantik HTML5 (Menu, Karakter, Pengaturan, Arena,
                  Panel Shield, Skill Chrono Freeze, dan Dialog Bos).
- style.css     : Tema woodcut perkamen (mode terang/gelap), tata letak CSS
                  Grid & Flexbox responsif, animasi Shield/Freeze, dan
                  aksesibilitas (:focus-visible & prefers-reduced-motion).
- audio.js      : Sintesis suara Web Audio API (pukulan, kritikal, koin, beli,
                  bos muncul/menang/kalah, Shield pecah, dan Chrono Freeze).
- monsters.js   : Data 4 bioma, 8 monster reguler (sebagian ber-Shield), 3 bos
                  beserta winDialog & loseDialog, dan ilustrasi SVG inline.
- characters.js : Data 2 sosok pahlawan dan ilustrasi dunia fantasi Main Menu
                  dalam format SVG inline.
- script.js     : State tunggal, navigasi antarlayar, validasi form, state
                  pertarungan (idle/fighting/victory/defeat), mekanik Shield &
                  Chrono Freeze berbasis delta time, migrasi & auto-save.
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
5. MEKANISME PENYIMPANAN & MIGRASI DATA
============================================================
Seluruh data disimpan di peramban melalui localStorage dengan try...catch dan
validasi tipe data:
- tap_adventure_save_v2 : Menyimpan versi skema (v2), gold, stage, hp, kills,
  levels upgrade, character { name, gender }, skills { chronoFreezeOwned,
  chronoFreezeCooldown }, dan tema.
- tap_adventure_theme   : Menyimpan preferensi mode terang atau gelap.
- tap_adventure_mute    : Menyimpan status bisu/aktif efek suara.

Kompatibilitas Save Lama:
Save lama yang belum memiliki objek character atau skills tetap dapat dimuat
tanpa error dan tanpa kehilangan progres (gold, stage, kills, dan upgrade).
Cooldown skill dijaga agar tidak bernilai negatif saat dimuat ulang.
