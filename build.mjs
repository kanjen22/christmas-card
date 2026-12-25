// Joins src/ into the single index.html that GitHub Pages serves. Run: node build.mjs
import fs from 'fs';
const read = f => fs.readFileSync(new URL('src/' + f, import.meta.url));
const js = fs.readdirSync(new URL('src/js/', import.meta.url)).sort().map(f => read('js/' + f)).join('');
const assets = {"W": "world.png", "U": "us.png", "L": "puget-sound.png", "C": "dove-pixel-tc.woff2", "F": "jersey-10.woff2"};
let html = read('page.html').toString().replace('@@JS@@', () => js);
for (const [key, file] of Object.entries(assets)) html = html.replace('@@' + key + '@@', () => read('assets/' + file).toString('base64'));
fs.writeFileSync(new URL('index.html', import.meta.url), html);

// A second copy at /holiday/ whose link preview says "Holiday" instead of "Christmas". The page itself is the same.
fs.mkdirSync(new URL('holiday/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('holiday/index.html', import.meta.url), html
  .replace('<title>Christmas dove mail', '<title>Holiday dove mail')
  .replace('christmas-card/preview.png', 'christmas-card/preview-holiday.png')
  .replace('Tap to open your Christmas card.', 'Tap to open your holiday card.'));
