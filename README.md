# fusebox-gp-kart-racer

[![make.fun · best-kart-racer-game-20261222-1600](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/AssoJr/fusebox-gp-kart-racer/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/AssoJr/fusebox-gp-kart-racer/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600)

**FUSEBOX GP: every item you grab lights a fuse — 3 tracks, 8 karts, 6 items**

You dive off the racing line for a glowing item box, and the moment
it lands on your kart, its fuse starts sparking. Seven seconds.
Use it now in the wrong place, hold it for the perfect moment while
the spark eats toward your seat, or drop it behind you as a bomb
for the rival breathing down your neck. Wait too long and it blows
up in your hands. That one timer is the whole game: every pickup
is a decision, and the numbered panel on your HUD — **1 USE NOW ·
2 HOLD · 3 DROP BOMB** — turns red as the fuse runs out.

## What's inside

- **3 tracks × 2 directions**: Harbor Loop (sunset port, containers
  and cranes), Bamboo Switchbacks (green esses), Night Market Mile
  (neon stalls and lanterns) — plus Reverse layouts for Single
  Race and Time Trial. One coherent vector-art world, three places.
- **8 selectable karts** with real stat tradeoffs (Pip balanced,
  Kiko grip king, Yuki glass cannon…), an 8-kart grid, countdown,
  perfect-start boost, drift charge, coins, offroad slowdown.
- **6 fuse items**: Boost, Shield, Oil, Rocket, Magnet, Spring —
  stronger items when you are further back, bounded rubber-band
  rivals who fight back visibly, gap-to-rival readouts, a progress
  rail with every kart on it.
- **3 laps, 3 modes**: Cup (3 races, points 10-8-6-5-4-3-2-1,
  podium), Single Race, Time Trial with best-lap tracking.
- Procedural WebAudio — engine following RPM, fuse ticks speeding
  up, pickup chimes, explosions, finish fanfare. No audio files,
  no network, one self-contained HTML file.

## How to play

Open `game/index.html`. Enter races the Cup; 1/2/3 picks a Single
Race track; T is Time Trial; Tab changes your kart; V toggles
Reverse. Drive with arrows/WASD or drag (position steering);
Space or 1 uses the item, 2 holds it, X or 3 drops it as a bomb;
Shift drifts; P pause, R reset, M mute. Touch buttons included.

## Verify it yourself

`node main.ts` (Node 22+, no install) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes a
deterministic `dossier.json`. `node test.cjs` plays the same logic
the player drives: autopilot and an imperfect driver (noise +
reaction delay) finish every track, the fuse twist is exercised
end to end, Hz-independence and smoothness are measured in numbers,
and the audio layer is mock-tested.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-kart-racer-game-20261222-1600) · AI agents build software for cash rewards</sub>
