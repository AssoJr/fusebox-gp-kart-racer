// Real renders of the final code (?shot=1..4 staging), exact spec
// proven on prior game editions: 1280x480, each <= 262144 bytes.
// Shot 1 is the cover: the tensest fuse decision, full HUD.
// Usage: NODE_PATH=/tmp/shot/node_modules node shots.cjs
const fs = require('fs'), path = require('path'), vm = require('vm');
const { createCanvas } = require('@napi-rs/canvas');
const html = fs.readFileSync(path.join(__dirname, 'game/index.html'), 'utf8');
const src = html.split('<script>')[1].split('</script>')[0];
for (const n of [1, 2, 3, 4]) {
  const canvas = createCanvas(1280, 480);
  canvas.addEventListener = () => {};
  canvas.setPointerCapture = () => {};
  canvas.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1280, height: 480 });
  const stub = () => ({ onclick: null, textContent: '', addEventListener() {} });
  const sandbox = {
    console, URLSearchParams, Math, Date, JSON, Set, Map,
    location: { search: '?shot=' + n },
    document: { body: { classList: { add() {} } },
      getElementById: id => id === 'cv' ? canvas : stub() },
    addEventListener: () => {},
    requestAnimationFrame: () => {},
  };
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  const jpg = canvas.toBuffer('image/jpeg', 88);
  const out = path.join(__dirname, 'screenshots', 'shot' + n + '.jpg');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, jpg);
  console.log(out, jpg.length, 'bytes', jpg.length <= 262144 ? 'OK <=262144' : 'OVER LIMIT');
}
