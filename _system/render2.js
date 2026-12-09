// usage: node render2.js <slides.json> <assetsDir> <outDir>
// slide.bg: 'cream' | 'black' | 'photo'. photo slides take slide.img and slide.fade ('up'|'down').
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const [,, dataFile, A, out] = process.argv;
const data = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
const fontCss = fs.readFileSync(path.join(A, 'fonts/amiri.css'), 'utf8').replace(/url\(/g, 'url(file://' + path.join(A, 'fonts') + '/');
const ICONS = path.join(A, '../icons/package/icons');
const icon = (name, color = '#161413', size = 84) =>
  fs.readFileSync(path.join(ICONS, name + '.svg'), 'utf8')
    .replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="2"/, 'stroke-width="1.7"');
const RED = '#B62929';
const expand = h => h
  .replace(/\{card:([\w-]+)(?::([^}]*))?\}/g, (_, n, l) => `<div class="card"><div class="ic">${icon(n, n.match(/heart|shield|lock|target/) ? RED : '#161413')}</div>${l ? `<div class="cl">${l}</div>` : ''}</div>`)
  .replace(/\{chip:([\w-]+)\}/g, (_, n) => `<span class="chip">${icon(n, RED, 40)}</span>`);
const theme = {
  cream: { ink: '#161413', soft: 'rgba(22,20,19,.72)', bg: '#FDF3E3', num: 'rgba(22,20,19,.45)' },
  black: { ink: '#F6EBDD', soft: 'rgba(246,235,221,.78)', bg: '#0E0D0C', num: 'rgba(246,235,221,.45)' },
  photo: { ink: '#F8EFE3', soft: 'rgba(248,239,227,.88)', bg: '#0E0D0C', num: 'rgba(248,239,227,.6)' },
};
function page(s, i, n) {
  const t = theme[s.bg];
  const photo = s.bg === 'photo';
  const fade = s.fade === 'down'
    ? 'linear-gradient(to bottom, rgba(10,8,7,.93) 0%, rgba(10,8,7,.72) 50%, rgba(10,8,7,.4) 100%)'
    : 'linear-gradient(to top, rgba(10,8,7,.93) 0%, rgba(10,8,7,.72) 50%, rgba(10,8,7,.4) 100%)';
  const bgCss = photo ? `background:${fade}, url('file://${path.join(A, s.img)}') center/cover no-repeat;` : `background:${t.bg};`;
  return `<!doctype html><html dir="rtl" lang="ar"><head><meta charset="utf-8"><style>
${fontCss}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px}
body{font-family:'Amiri',serif;color:${t.ink};${bgCss}position:relative;overflow:hidden}
/* fixed branding: identical on every slide of every carousel */
.brand{position:absolute;top:73px;right:87px;display:flex;align-items:center;gap:22px;z-index:5}
.brand .lg{width:80px;height:80px;border-radius:50%;background:url('file://${path.join(A, 'logo-crop.png')}') center/cover;border:4px solid #FFFFFF;box-shadow:0 6px 18px rgba(0,0,0,${photo || s.bg === 'black' ? '.45' : '.14'})}
.brand .tx{display:inline-flex;flex-direction:column;align-items:flex-end;line-height:1.25}
.brand .nm{font-size:32px;font-weight:700;color:${t.ink}}
.brand .hd{font-size:27px;color:${t.soft};direction:ltr;text-align:right;white-space:nowrap}
.brand .nm{text-align:right;white-space:nowrap}
.sn{position:absolute;top:92px;left:100px;font-size:46px;font-weight:700;color:${t.num};font-family:'Amiri'}
.wrap{position:absolute;top:250px;bottom:${photo ? 150 : 90}px;left:90px;right:90px;display:flex;flex-direction:column;justify-content:center;align-items:${photo ? 'stretch' : 'center'};text-align:${photo ? 'right' : 'center'};gap:30px}
.k{font-size:${photo ? 46 : 40}px;color:${photo ? '#F07070' : RED};font-weight:700;${photo ? 'text-shadow:0 2px 12px rgba(0,0,0,.6);' : ''}}
h1{font-size:96px;line-height:1.45;font-weight:700}
h2{font-size:74px;line-height:1.5;font-weight:700}
p{font-size:44px;line-height:1.8;color:${t.soft}}
p.b{font-size:50px;color:${t.ink};font-weight:700}
.ul{background:linear-gradient(transparent 86%, ${RED} 86%);padding-bottom:4px}
.mk{background:linear-gradient(transparent 62%, rgba(182,41,41,${s.bg === 'cream' ? '.28' : '.55'}) 62%);color:${t.ink};font-weight:700}
.st{text-decoration:line-through;text-decoration-color:${RED};text-decoration-thickness:4px;color:${t.num}}
.bx{background:${RED};color:#FBF4EA;padding:0 14px;border-radius:6px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.hl{color:${photo ? '#E05A5A' : RED}}
.rule{display:none}
.cards{display:flex;gap:44px;justify-content:center;margin-top:20px}
.card{display:flex;flex-direction:column;align-items:center;gap:18px}
.card .ic{width:200px;height:200px;background:#fff;border-radius:34px;display:flex;align-items:center;justify-content:center;box-shadow:0 18px 40px rgba(0,0,0,${s.bg === 'black' ? '.5' : '.12'})}
.card:nth-child(1) .ic{transform:rotate(-6deg)} .card:nth-child(3) .ic{transform:rotate(5deg)}
.card .cl{font-size:38px;font-weight:700;color:${t.ink}}
.rows{display:flex;flex-direction:column;gap:26px;align-self:stretch;padding:0 30px}
.row{display:flex;align-items:center;gap:26px;font-size:46px;text-align:right}
.chip{width:82px;height:82px;flex:none;border-radius:50%;background:#fff;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 8px 20px rgba(0,0,0,${s.bg === 'black' ? '.45' : '.1'})}
.row b{color:${photo ? '#E05A5A' : RED}}
.quote{font-size:52px;line-height:1.65;font-weight:700;border-right:6px solid ${RED};padding-right:30px;text-align:right;align-self:stretch}
.cta{background:${RED};color:#FBF4EA;border-radius:28px;padding:26px 60px;font-size:58px;font-weight:700;box-shadow:0 18px 40px rgba(182,41,41,.35)}
.dots{position:absolute;bottom:62px;left:72px;display:flex;gap:10px;align-items:center}
.dots i{width:12px;height:12px;border-radius:6px;background:rgba(248,239,227,.55)}
.dots i.on{width:40px;background:${RED}}
.swipe{position:absolute;bottom:48px;right:72px;font-size:38px;font-weight:700;color:${t.ink}}
${s.css || ''}
</style></head><body>
<div class="brand"><div class="lg"></div><div class="tx"><div class="nm">كوتش عفاف</div><div class="hd">Afafcoach20</div></div></div>
<div class="sn">${i + 1}</div>
<div class="wrap">${expand(s.html)}</div>
${photo ? `<div class="dots">${Array.from({ length: n }, (_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).reverse().join('')}</div><div class="swipe">${i < n - 1 ? 'اسحبي 👈' : 'قرورتش GrowRich'}</div>` : ''}
</body></html>`;
}
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  const n = data.slides.length;
  for (let i = 0; i < n; i++) {
    const f = path.join(A, `.s${i}.html`);
    fs.writeFileSync(f, page(data.slides[i], i, n));
    await pg.goto('file://' + f); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, `${data.prefix}-${String(i + 1).padStart(2, '0')}.png`) });
    fs.unlinkSync(f);
  }
  await b.close();
})();
