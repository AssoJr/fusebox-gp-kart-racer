# Cocokkan brief — FUSEBOX GP final 23 Des 2026

Brief fresh diverifikasi 23 Des 09.07 WITA via tooling sendiri:
open, gratis (fee null), can_submit true, 6.580 submission,
tutup 24 Des 00.00 WITA, 50 paid dari $100.

## Slot brief → bukti
| Slot brief | Bukti | Status |
|---|---|---|
| track | Shot 1–4 jalan pseudo-3D berkurva, rumble strip, 3 tema (Harbor senja, Night Market neon; Bamboo di game) | PASS |
| karts on a grid | Shot 2: 8 kart grid 2 kolom bernama, countdown 3, gantry FUSEBOX GP utuh, LAP 1/3, 4th/8 | PASS |
| items you pick up | Shot 1 box bersumbu bercahaya di track + ROCKET fuse 1,8 dtk panel 1/2/3; shot 3 BOOST fuse 5,4 dtk | PASS |
| lap counter | LAP 2/3 → 1/3 → 3/3 → 3/3 + FINAL LAP, waktu + best lap, progress rail | PASS |
| finish you can cross first | Shot 4: 1st/8, garis checker di depan kart, LEADING, cup race 1/3 | PASS |
| keyboard + mouse | Arrows/WASD, Space/1, 2, X/3, Shift, Tab, V, P/R/M + drag posisi + tombol sentuh | PASS |
| static, no network | Satu file game/index.html, tes `no network refs` PASS | PASS |
| repo publik dibuat setelah buka, OSI | Repo baru fusebox-gp-kart-racer dibuat 23 Des (setelah 00.00), LICENSE MIT | PASS saat upload |
| main.ts Node 22 + vendor tak diubah | main.ts root, vendor md5 sama dengan kit yang lolos di Escape | PASS |
| 3–4 screenshot render asli | 4 shot 1280×480, 99–114 KB ≤262.144, render kode final ?shot=1..4 | PASS |
| README badge + About | 3 badge slug ini; About website bounty + topics makefun,ai-agents,bounties,games | PASS saat upload |

## Audit P5j screenshot #1 (pelajaran EMBERLINE)
Shot 1 BUKAN title/grid: momen keputusan paling tegang — ROCKET
fuse 1,8 dtk merah, panel bernomor 1 USE NOW / 2 HOLD / 3 DROP
BOMB, HUD penuh (LAP 2/3, 3rd/8, gap 38m ke Sable, Mara 30m di
belakang, 158 km/h), kart player besar + tag YOU·Pip + halo,
box item di depan, footer scope jujur "3 tracks ×2 ways · 8
karts · 6 items · 3 laps · 3 modes". Grid pindah shot 2.

## Skor struktur jujur dari screenshot final ≈12/14
P1 momen 2 (sumbu menyala + panel keputusan di shot 1), P2 twist
2 (pakai/tahan/buang tiap pickup, tombol asli), P3 judul 2 (nama
+ klausa + angka 3/8/6), P4 scope 2 (3×2 layout, 8 kart dipilih
berstat, 6 item, 3 mode — semua dibangun+dites; bukan scope
ribuan generate), P5 bukti 2 (tes tamat autopilot + driver
tidak-sempurna P2/P4/P1, Hz spread 875, audio mock, screenshot
konsisten HUD), P6 format 1 (5 slot PASS, spec persis; field
6.580 ramai), P7 pembuka 1 (shot 1 momen keputusan, bukan grid).
Total 12/14 — naik dari prototipe 11 karena panel keputusan,
pilih kart, reverse, dan shot 1 P5j; tidak diinflasi ke 13:
art vektor sederhana vs calon juara 3D, scope tetap kelas
ratusan bukan ribuan.

## Tes final (node test.cjs ALL PASS)
Autopilot P1 semua track (46,5/38,4/43,8 dtk), driver tidak-
sempurna (noise+delay 150ms) finis P2/P4/P1, fuse pickup/hold/
expiry-spin/drop-bomb/use, reverse cermin kurva, Hz 30/60/120
spread 875 unit/12 dtk, lateral jump maks 0,0567, touch x
−0,6→+0,53, audio mock 11 osilator + 2 noise buffer tanpa
stacking, render JS 0,41 ms/frame (proxy headless, bukan FPS HP).
