# FUSEBOX GP — final in-window, Rabu 23 Des 2026

Bounty `best-kart-racer-game-20261222-1600`, $100/50 paid, gratis
(entry fee null terverifikasi fresh 23 Des 09.07 WITA via tooling
sendiri: status open, can_submit true, 6.580 submission masuk,
tutup 24 Des 00.00 WITA). Kit `vendor/makefun-game.ts` disetujui
Andi eksplisit 22 Des 02.43 untuk lomba ini; file disalin byte-
identik tak diubah (md5 sama dengan repo Escape yang lolos).
Repo dibuat setelah lomba buka; entrypoint dibangun sesi ini.

## Langkah 1 — brief ditulis ulang (fresh, bukan asumsi draft)
Game kart racer orisinal lengkap, desktop browser file statis tanpa
network, keyboard + mouse, terbaca di screenshot: track, karts on
a grid, items you pick up, lap counter, finish you can cross
first. Deliverables: repo GitHub publik sendiri dibuat setelah
buka, lisensi OSI, `main.ts` Node 22 root, `vendor/makefun-game.ts`
tak diubah, `game/index.html` + semua file di bawah `game/`, 3–4
screenshot render asli, transkrip sesi. Juri AI membandingkan
dua-dua dari screenshot + outline source; 50 teratas bagi $100.
Spec screenshot tidak menyebut piksel di brief; spec terbukti
lolos edisi game sebelumnya: 1280×480, tiap ≤262.144 byte, shot
pertama urut nama = cover. Topics About edisi ini bertambah
`games`: makefun, ai-agents, bounties, games.

## Langkah 2 — tiga kesalahan lama yang dihindari
1. EMBERLINE (22 Des, rank 2.806/11.802, $0): screenshot #1 layar
   judul gelap tanpa HUD, kalah kesan pertama sebelum gameplay
   dinilai; scope terlihat mini vs juara ribuan. → Pola P5j:
   screenshot #1 FUSEBOX = momen keputusan paling tegang (fuse
   1,8 dtk merah, rival di depan+belakang, panel keputusan
   bernomor 1/2/3, HUD penuh, footer scope jujur). Grid pindah
   ke shot 2, bukan hilang.
2. Fishing/Tactics scope mini + Card Game art tipis/skor inflasi
   → scope paritas jujur dibangun+dites (3 track ×2 arah, 8 kart
   bisa dipilih berstat, 6 item, 3 lap, 3 mode), art satu dunia
   vektor koheren, skor dinilai dari screenshot final.
3. Subject Line/Redactor salah slot → lima slot brief dipetakan
   satu-satu ke shot 1–4, dicek slot-per-slot sebelum submit;
   semua cek selesai sebelum jam submit 22.07, jam submit tinggal
   submit final + verifikasi status (aturan Andi 21 Des).

## Langkah 3 — rencana final (cabang G racing)
Rasa: tegang tapi lucu — serakah menyambar item, panik sumbu
memendek, lega melempar bom di hidung pengejar. Twist: tiap item
menyalakan sumbu 7 detik; pakai / tahan / buang jadi bom.
Upgrade final dari prototipe (~11/14, wajib ≥12 jujur):
- Panel keputusan bernomor saat item di tangan (1 USE NOW ·
  2 HOLD · 3 DROP BOMB), tombol 1/2/3 asli; makin merah saat
  fuse <2,5 dtk. Ini momen P1/P5j di shot 1.
- Footer scope jujur di HUD + gap ke kart depan/belakang (info
  kompetensi, jurnal Mekler/Ryan).
- Pilih kart di title (Tab/klik): 8 kart berstat speed/grip/accel
  beda, player kart benar-benar dipakai fisika+render.
- Arah reverse untuk Single/Time Trial (V): 3 track ×2 arah =
  6 layout, kurva dicerminkan, nama "· Reverse".
- Poles celah referensi 1–5: gantry lebih kecil, spoiler sempit
  + helm besar + roda depan, box lebih besar bercahaya, label
  rival ter-clamp di bawah HUD, drift bar di atas kart.
- Tag YOU + halo emas di kart player, spark sumbu di rival yang
  memegang item, grade sinematik vignette hangat (render saja).
- Tes baru: driver tidak-sempurna (noise+delay, bukan autopilot
  optimal), audio mock, biaya frame render, reverse+kart pilih.
Benchmark garis (P5i): field 6.580 submission untuk 50 paid;
garis yang harus dikalahkan = kesan pertama juara game $100
(HUD raksasa + panel keputusan + scope terbaca), bukan prototipe
sendiri. Skor target jujur ≥12/14 dari screenshot final.
