// header, covers, end cards and word-by-word captions as PNG/JPG.  node overlay.js <workdir>
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), W = process.argv[2], P = JSON.parse(fs.readFileSync(__dirname + '/plan.json'));
const LN = eval(fs.readFileSync(__dirname + '/../engine3d/web/lines.js', 'utf8').match(/LN = (\[[\s\S]*?\]);?\s*(\n|$)/)[1]);
const font = fs.readFileSync(__dirname + '/../engine3d/web/fonts/poppins-devanagari-700-normal.woff2').toString('base64'), font2 = fs.readFileSync(__dirname + '/../engine3d/web/fonts/montserrat-latin-800-normal.woff2').toString('base64');
const css = `<style>@font-face{font-family:D;src:url(data:font/woff2;base64,${font})}@font-face{font-family:L;src:url(data:font/woff2;base64,${font2})}*{margin:0;box-sizing:border-box}body{width:1080px;height:1920px;position:relative;overflow:hidden;font-family:L,D;font-weight:700;text-align:center;color:#fff}
.o{paint-order:stroke fill;-webkit-text-stroke:14px #120c06}.y{color:#ffd23a}.a{position:absolute;left:0;right:0}.badge{display:inline-block;background:#120c06;color:#ffd23a;font:800 34px L;letter-spacing:9px;padding:14px 30px;border-radius:12px}</style>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const set = async h => { await p.setContent(css + h); await p.evaluate(() => document.fonts.ready); };
  for (const [k, q] of Object.entries(P)) {
    await set(`<div class="a" style="top:104px"><span class=badge style="font-size:26px;padding:9px 22px">TIJORI · 1853</span></div><div class="a o" style="top:176px;font-size:80px;line-height:1.22">${q.head[0]}<br><span class=y>${q.head[1]}</span></div>`);
    await p.screenshot({ path: `${W}/${k}_head.png`, omitBackground: true });
    const img = fs.readFileSync(`${__dirname}/stills/${k}.jpg`).toString('base64');
    for (const end of [0, 1]) {
      await set(`<img src="data:image/jpeg;base64,${img}" style="position:absolute;inset:0;width:100%;height:100%"><div class=a style="top:0;bottom:0;background:linear-gradient(#0003,#0000 12%,#0000 58%,#0009 72%,#000c)"></div><div class=a style="top:52px"><span class=badge>TIJORI · 1853</span></div>
      <div class="a o" style="top:1235px"><div id=a style="display:inline-block;white-space:nowrap;font-size:150px;line-height:1.25">${q.cover[0]}</div><br><div id=b class=y style="display:inline-block;white-space:nowrap;font-size:150px;line-height:1.25">${q.cover[1]}</div></div>${end ? '<div class=a style="top:1655px"><span style="background:#c8211b;padding:16px 40px;border-radius:16px;font-size:50px">▶ पूरी कहानी चैनल पर</span></div>' : ''}`);
      await p.evaluate(() => ['a', 'b'].forEach(i => { const e = document.getElementById(i); e.style.fontSize = Math.min(150, 150 * 960 / e.offsetWidth) + 'px'; }));
      await p.screenshot(end ? { path: `${W}/${k}_end.png` } : { path: `${__dirname}/covers/${k}_cover.jpg`, quality: 94, type: 'jpeg' });
    }
    // captions
    let T = 0, n = 0, list = [], cur = 0; const blank = `${W}/blank.png`; const add = (f, t) => { if (t - cur > .001) { list.push(`file '${f}'\nduration ${(t - cur).toFixed(4)}`); cur = t; } };
    await set(''); await p.screenshot({ path: blank, omitBackground: true, clip: { x: 0, y: 0, width: 1080, height: 150 } });
    for (const [a, z] of q.parts) {
      for (const l of LN.filter(l => l.s >= a - .05 && l.e <= z + .1)) {
        const w = l.t.split(/\s+/), gs = []; let g = [], c = 0; w.forEach((x, i) => { if (g.length && (c + x.length > 21 || g.length >= 5)) { gs.push(g); g = []; c = 0; } g.push(i); c += x.length + 1; }); gs.push(g);
        if (gs.length > 1 && gs.at(-1).length === 1 && gs.at(-2).length > 2) gs.at(-1).unshift(gs.at(-2).pop());
        for (const g of gs) for (const i of g) {
          const t0 = T + l.w[i] - a, t1 = T + (i + 1 < w.length ? l.w[i + 1] : l.e + .25) - a, f = `${W}/${k}_c${String(n++).padStart(3, 0)}.png`;
          await set(`<div class="a o" style="top:14px;font-size:70px;line-height:1.6;white-space:nowrap"><span id=a>${g.map(j => j === i ? `<span class=y>${w[j]}</span>` : w[j]).join(' ')}</span></div>`);
          await p.evaluate(() => { const e = document.getElementById('a'); if (e.offsetWidth > 1000) e.style.fontSize = 70 * 1000 / e.offsetWidth + 'px'; });
          await p.screenshot({ path: f, omitBackground: true, clip: { x: 0, y: 0, width: 1080, height: 150 } });
          add(blank, t0); add(f, Math.min(t1, T + z - a));
        }
      }
      T += z - a; 
    }
    add(blank, T + 3); list.push(`file '${blank}'`); fs.writeFileSync(`${W}/${k}_cap.txt`, list.join('\n')); console.log(k, 'len', T.toFixed(2), 'captions', n);
  }
  await b.close();
})();
