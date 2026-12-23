// FUSEBOX GP proof: the same physics the player drives, played to
// the finish by an autopilot AND by an imperfect driver (steering
// noise + reaction delay + fuse dithering). Run: node test.cjs
const fs = require('fs'), path = require('path'), vm = require('vm');
const html = fs.readFileSync(path.join(__dirname, 'game/index.html'), 'utf8');
fs.writeFileSync('/tmp/fusebox-final-test.js', html.split('<script>')[1].split('</script>')[0]);
const g = require('/tmp/fusebox-final-test.js');
let fail = 0;
const check = (name, cond, extra) => {
  console.log((cond ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : ''));
  if (!cond) fail++;
};
check('3 tracks', g.TRACKS.length === 3, g.TRACKS.map(t => t.name).join(' / '));
check('8 selectable karts with distinct stats', g.KARTS.length === 8 &&
  new Set(g.KARTS.map(k => k.speed + '/' + k.grip + '/' + k.accel)).size === 8);
check('6 fuse items', g.ITEMS.length === 6, g.ITEMS.map(i => i.name).join(', '));
check('3 laps, 7s fuse', g.LAPS === 3 && g.FUSE === 7);
check('no network refs in game file', !/https?:\/\//.test(html));
check('cup points 10..1', JSON.stringify(g.CUP_POINTS) === '[10,8,6,5,4,3,2,1]');

/* grid + countdown + lap counter exist in state */
{
  const s = g.newRace(0, 'single', 7);
  check('grid: 8 racers, player P4, staggered behind line',
    s.racers.length === 8 && g.rankOf(s, s.player) === 4 &&
    s.racers.every(r => r.dist < 0));
  check('countdown phase before GO', s.phase === 'count');
  const s2 = g.newRace(1, 'single', 7, { playerKart: 5, reverse: true });
  check('kart select + reverse layout', s2.player.kart === 5 &&
    s2.track.reverse && /Reverse/.test(s2.track.name) &&
    g.rankOf(s2, s2.player) === 4);
  const fwd = g.buildTrack(1, 7, false), rev = g.buildTrack(1, 7, true);
  check('reverse mirrors every curve', fwd.segs.every((seg, i) =>
    Math.abs(seg.curve + rev.segs[i].curve) < 1e-9));
}

/* fuse twist: pickup lights fuse, expiry spins, drop makes a bomb */
{
  const s = g.newRace(0, 'single', 7);
  s.phase = 'race'; s.player.dist = 5000; s.player.speed = 9000;
  g.giveItem(s);
  check('pickup lights a 7s fuse', !!s.player.item && s.player.fuse === 7,
    s.player.item && s.player.item.name);
  g.holdItem(s);
  check('hold (choice 2) keeps item, fuse still burning',
    !!s.player.item && s.player.holdT > 0);
  s.player.fuse = 0.01;
  g.stepRace(s, { steer: 0, gas: true, brake: false }, 1 / 60);
  check('fuse expiry spins the player out', s.player.spinT > 0 && !s.player.item &&
    s.player.fuseBlown === 1);
  s.player.spinT = 0; g.giveItem(s); g.dropBomb(s);
  check('drop (choice 3) turns item into a ticking bomb behind',
    !s.player.item && s.hazards.some(h => h.type === 'bomb') && s.player.itemsDropped === 1);
  g.giveItem(s); const before = s.player.itemsUsed; g.useItem(s);
  check('use (choice 1) consumes the item before the fuse',
    s.player.itemsUsed === before + 1 && !s.player.item);
  s.racers[0].dist = s.player.dist + 2500; /* one rival ahead */
  const gp = g.gaps(s);
  check('gap readout names rivals ahead/behind', !!gp.ahead && !!gp.behind,
    gp.ahead.m + 'm to ' + gp.ahead.name + ', ' + gp.behind.name + ' ' + gp.behind.m + 'm behind');
}

/* Hz-independence + measured smoothness */
{
  const run = hz => {
    const s = g.newRace(1, 'trial', 20); s.phase = 'race';
    for (const seg of s.track.segs) { seg.boxes = null; seg.coin = null; }
    s.player.dist = 3000; s.player.speed = 8000;
    let maxJump = 0, prevX = s.player.x, prevSpeed = s.player.speed, maxSpeedJump = 0;
    for (let i = 0; i < hz * 12; i++) {
      g.stepRace(s, g.autopilot(s), 1 / hz);
      maxJump = Math.max(maxJump, Math.abs(s.player.x - prevX));
      maxSpeedJump = Math.max(maxSpeedJump, Math.abs(s.player.speed - prevSpeed));
      prevX = s.player.x; prevSpeed = s.player.speed;
    }
    return { dist: s.player.dist, maxJump, maxSpeedJump };
  };
  const a = run(30), b = run(60), c = run(120);
  const spread = Math.max(a.dist, b.dist, c.dist) - Math.min(a.dist, b.dist, c.dist);
  check('same race distance at 30/60/120 Hz (12s)', spread < 2600,
    '30Hz ' + Math.round(a.dist) + ' 60Hz ' + Math.round(b.dist) +
    ' 120Hz ' + Math.round(c.dist) + ' spread ' + Math.round(spread));
  check('smooth: max lateral jump/frame @60Hz < 0.06', b.maxJump < 0.06,
    b.maxJump.toFixed(4) + ' road-widths/frame');
  check('smooth: max speed jump/frame @60Hz < 260', b.maxSpeedJump < 260,
    Math.round(b.maxSpeedJump) + ' units/frame');
}

/* touch position control == keyboard path */
{
  const s = g.newRace(0, 'single', 7); s.phase = 'race';
  s.player.dist = 3000; s.player.speed = 9000; s.player.x = -0.6;
  for (let i = 0; i < 60; i++)
    g.stepRace(s, { steer: 0, gas: true, brake: false, touchTarget: 0.6 }, 1 / 60);
  check('touch position target moves kart to finger side', s.player.x > 0.25,
    'x=' + s.player.x.toFixed(2) + ' after 1s toward +0.6');
}

/* full races: autopilot to the finish on all 3 tracks + trial */
let wins = 0, podiums = 0;
for (let ti = 0; ti < 3; ti++) {
  const r = g.simulate(ti, 7 + ti * 13, 'single');
  if (r.pos === 1) wins++;
  if (r.pos <= 3) podiums++;
  console.log(r.track + ': P' + r.pos + '/8 in ' + r.time.toFixed(1) + 's, laps ' +
    r.lapTimes.map(t => t.toFixed(1)).join('/') + ', coins ' + r.coins +
    ', items got/used/dropped ' + r.itemsGot + '/' + r.itemsUsed + '/' + r.itemsDropped +
    ', fuses blown ' + r.fuseBlown);
  check(r.track + ' finished 3 laps', r.finished && r.lapTimes.length === 3);
  check(r.track + ' items picked up and used', r.itemsGot >= 2 && r.itemsUsed >= 1);
}
check('winnable: autopilot podiums on all 3 tracks', podiums === 3, podiums + '/3 podiums');
check('finish can be crossed first (at least one P1)', wins >= 1, wins + ' win(s)');
{
  const r = g.simulate(0, 7, 'trial');
  check('time trial finishes with a best lap', r.finished && r.bestLap > 0,
    'best ' + r.bestLap.toFixed(1) + 's');
  const r2 = g.simulate(2, 33, 'single', { playerKart: 7, reverse: true });
  check('reverse + glass-cannon kart finishes', r2.finished,
    r2.track + ' P' + r2.pos + ' in ' + r2.time.toFixed(1) + 's');
}

/* imperfect driver: noise + 150ms reaction delay + fuse dithering.
   The race must stay alive and finishable for a human, not only
   for the near-optimal autopilot. */
{
  let seed = 424242;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let finished = 0; const places = [];
  for (let ti = 0; ti < 3; ti++) {
    const s = g.newRace(ti, 'single', 7 + ti * 13);
    const queue = [];
    let steps = 0;
    while (s.phase !== 'finish' && steps < 60 * 300) {
      let ctl;
      if (s.phase === 'count') ctl = { steer: 0, gas: s.countT < 0.4, brake: false };
      else {
        const base = g.autopilot(s);
        ctl = { ...base,
          steer: Math.max(-1, Math.min(1, base.steer + (rnd() - 0.5) * 0.55)),
          gas: rnd() > 0.06, brake: base.brake || rnd() < 0.02,
          item: base.item && rnd() > 0.35, drop: base.drop && rnd() > 0.3,
          drift: base.drift && rnd() > 0.4 };
        queue.push(ctl);
        ctl = queue.length > 9 ? queue.shift() : { steer: 0, gas: true, brake: false };
      }
      g.stepRace(s, ctl, 1 / 60);
      steps++;
    }
    const pos = g.rankOf(s, s.player);
    places.push('P' + pos);
    if (s.phase === 'finish') finished++;
    console.log('imperfect driver ' + s.track.name + ': P' + pos + '/8 in ' +
      s.t.toFixed(1) + 's, fuses blown ' + s.player.fuseBlown +
      ', items used ' + s.player.itemsUsed);
  }
  check('imperfect driver finishes all 3 tracks', finished === 3, places.join(' '));
  check('imperfect driver does not always win (race is alive)',
    places.some(p => p !== 'P1'), places.join(' '));
}

/* audio mock: engine + beeps + noise start once, no crash without
   AudioContext, shot mode stays silent */
{
  const src = html.split('<script>')[1].split('</script>')[0];
  let oscs = 0, buffers = 0;
  class MockAC {
    constructor() { this.currentTime = 0; this.sampleRate = 44100; this.state = 'running'; this.destination = {}; }
    createOscillator() { oscs++; return { type: '', frequency: { value: 0 }, connect() {}, start() {}, stop() {} }; }
    createGain() { return { gain: { value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; }
    createBiquadFilter() { return { type: '', frequency: { value: 0 }, connect() {} }; }
    createBuffer(ch, len) { buffers++; return { getChannelData: () => new Float32Array(len) }; }
    createBufferSource() { return { buffer: null, connect() {}, start() {} }; }
    resume() {}
  }
  const stubEl = () => ({ onclick: null, textContent: '', addEventListener() {} });
  const canvasStub = { getContext: () => new Proxy({}, { get: (t, k) =>
      k === 'measureText' ? () => ({ width: 60 }) :
      k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) :
      typeof k === 'string' ? (() => {}) : undefined,
    set: () => true }),
    addEventListener() {}, setPointerCapture() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 480 }) };
  const sandbox = { console, URLSearchParams, Math, Date, JSON, Set, Map,
    location: { search: '' },
    document: { getElementById: id => id === 'cv' ? canvasStub : stubEl() },
    addEventListener: () => {}, requestAnimationFrame: () => {} };
  sandbox.window = sandbox; sandbox.AudioContext = MockAC;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  const F = sandbox.window.__FUSEBOX__;
  F.playEvents(['pickup', 'coin', 'go', 'use:boost', 'bombboom', 'lap2', 'finish:P1']);
  check('audio mock: engine + event sounds created', oscs >= 8 && buffers >= 2,
    oscs + ' oscillators, ' + buffers + ' noise buffers');
  const oscsBefore = oscs;
  F.playEvents(['pickup']);
  check('audio mock: context reused, not stacked', oscs > oscsBefore && oscs < oscsBefore + 4,
    oscsBefore + ' -> ' + oscs);
}

/* render frame cost with a no-op canvas proxy (JS cost only) */
{
  const s = g.newRace(0, 'single', 7); s.phase = 'race'; s.t = 30;
  s.player.dist = s.track.length * 1.3; s.player.speed = 11000;
  s.player.item = g.ITEMS[3]; s.player.fuse = 1.8;
  let ri = 0;
  for (const r of s.racers) { if (r === s.player) continue;
    r.dist = s.player.dist + [1900, 4600, -1500, -4200, 8200, -7800, 12400][ri++]; }
  const ctx = new Proxy({}, { get: (t, k) =>
      k === 'measureText' ? () => ({ width: 60 }) :
      k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop() {} }) :
      (() => {}),
    set: () => true });
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < 240; i++) { g.drawScene(ctx, s); g.drawHUD(ctx, s, null); }
  const ms = Number(process.hrtime.bigint() - t0) / 1e6 / 240;
  check('render JS cost < 4ms/frame (headless proxy)', ms < 4, ms.toFixed(2) + ' ms/frame');
}
console.log(fail ? fail + ' FAIL' : 'ALL PASS');
process.exit(fail ? 1 : 0);
