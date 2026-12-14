// Знімки екранів Frequency: «було → стало» для будь-якої видимої зміни (з нічного аудиту 14.12.2026).
// Відкриває зібраний dist/index.html у невидимому вікні Electron з ОКРЕМИМ тимчасовим профілем
// (справжніх даних не бачить і не чіпає — як tools/smoke.js) і знімає 12 екранів:
//   телефон 375×812 і ноутбук 1280×800 · світла й темна тема · українська (і англійська у світлій).
// Запуск з кореня:  npm run shots                    — усі 72 знімки, ~6 хв
//                   npm run shots -- --quick          — лише телефон, світла, українська: 12 знімків, ~1 хв
//                   npm run shots -- --out тека       — куди класти (типово work/shots-РРРР-ММ-ДД-ГГХВ)
//                   npm run shots -- /шлях/index.html — інша збірка (напр., з робочої копії гілки)
// Поруч зі знімками лягає report.json: для кожного екрана — скільки кнопок із зоною дотику < 44 px,
// кнопок без назви, полів із шрифтом < 16 px (автозум на iPhone) і помилки консолі. Нічого не «валить»:
// це інструмент для очей, ворота — npm run check і npm run smoke.
const path = require('path'), fs = require('fs');
const { app, BrowserWindow } = require('electron');
const args = process.argv.slice(2);
const quick = args.includes('--quick');
const outI = args.indexOf('--out');
const target = args.find((a, i) => /\.html$/.test(a) && i !== outI + 1) || path.join(__dirname, '..', 'dist', 'index.html');
const stamp = (() => { const d = new Date(), p = n => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()); })();
const out = path.resolve(outI >= 0 && args[outI + 1] ? args[outI + 1] : path.join(__dirname, '..', 'work', 'shots-' + stamp));
fs.mkdirSync(out, { recursive: true });

const SCREENS = [['start', null], ['home', 'goHome'], ['planner', 'goPlanner'], ['wallet', 'goFinance'],
  ['more', 'goMore'], ['goals', 'goGoals'], ['wishes', 'goWishes'], ['diary', 'goDiary'],
  ['projects', 'goProjects'], ['work', 'goWork'], ['spend', 'goSpend'], ['debts', 'goDebts']];
// [мова, тема, мітка розміру, ширина, висота]
const RUNS = quick ? [['uk', 'fq-light', 'm', 375, 812]] : [
  ['uk', 'fq-light', 'm', 375, 812], ['uk', 'fq-light', 'd', 1280, 800],
  ['uk', 'fq-dark', 'm', 375, 812], ['uk', 'fq-dark', 'd', 1280, 800],
  ['en', 'fq-light', 'm', 375, 812], ['en', 'fq-light', 'd', 1280, 800]];
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Виміри екрана. Зона дотику рахується чесно — через elementFromPoint від центру кнопки в чотири боки
// (враховує невидимі шари, що її розширюють, і сусідів, які її перекривають), а не за розміром рамки.
const METRICS = `(()=>{
  const vis=el=>{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);
    return r.width>0&&r.height>0&&cs.visibility!=='hidden'&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;};
  const cls=el=>el.tagName.toLowerCase()+(el.id?'#'+el.id:'')+(typeof el.className==='string'&&el.className.trim()?'.'+el.className.trim().split(' ')[0]:'');
  const small=[]; let buttons=0, noname=0;
  [...document.querySelectorAll('button,a[href],[role=button],[onclick]')].filter(vis).forEach(b=>{
    const r=b.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
    const hit=(dx,dy)=>{const e=document.elementFromPoint(x+dx,y+dy);return !!e&&(e===b||b.contains(e));};
    if(!hit(0,0)) return; buttons++;
    if(!((b.getAttribute('aria-label')||b.title||b.innerText||'').trim())) noname++;
    let up=0,dn=0,lf=0,rt=0; while(up<30&&hit(0,-(up+1)))up++; while(dn<30&&hit(0,dn+1))dn++; while(lf<30&&hit(-(lf+1),0))lf++; while(rt<30&&hit(rt+1,0))rt++;
    if(up+dn+1<44||lf+rt+1<44) small.push(cls(b)+' '+Math.min(lf+rt+1,61)+'x'+Math.min(up+dn+1,61));
  });
  const zoom=[...document.querySelectorAll('input,textarea,select,[contenteditable=true]')].filter(vis).filter(i=>parseFloat(getComputedStyle(i).fontSize)<16).map(cls);
  return {screen:[...document.querySelectorAll('[id^="scr-"]')].filter(s=>s.offsetParent!==null).map(s=>s.id).join(','),
    buttons, small:small.length, smallList:[...new Set(small)].slice(0,12), noname, zoom:zoom.length, zoomList:zoom.slice(0,6),
    hOverflow:document.documentElement.scrollWidth>innerWidth+1};
})()`;

if (app.dock) app.dock.hide();
app.on('window-all-closed', () => {});   // вікна закриваємо самі між проходами — застосунок не має виходити
process.on('unhandledRejection', e => console.log('   ✗ ' + (e && e.message)));
app.whenReady().then(async () => {
  const report = [];
  const save = () => fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
  const killer = setTimeout(() => { save(); console.log('❌ тайм-аут 15 хв — зняте лежить у ' + out); app.exit(2); }, 15 * 60000);
  console.log('Знімки: ' + target + '\n   → ' + out + (quick ? '  (швидкий режим)' : ''));
  for (const [lang, theme, sz, w, h] of RUNS) {
    const errors = [];
    const win = new BrowserWindow({ show: false, width: w, height: h, useContentSize: true,
      // окремий тимчасовий розділ — справжні дані застосунку знімки не бачать і не чіпають
      webPreferences: { partition: 'shots-' + process.pid + '-' + lang + theme + sz, contextIsolation: true } });
    win.webContents.on('console-message', e => { if (e.level === 'error') errors.push(String(e.message).slice(0, 240)); });
    await win.loadFile(target);
    await win.webContents.executeJavaScript(`try{localStorage.setItem('flowtheme','${theme}');localStorage.setItem('lang_pref','${lang}');}catch(_){}`);
    await win.loadFile(target);
    await sleep(4500);
    const tag = lang + '-' + theme.replace('fq-', '') + '-' + sz;
    for (const [name, fn] of SCREENS) {
      let err = null;
      // 'start' — те, що бачить нова людина (вікно AI Core); далі відкриваємось одразу в Огляді,
      // інакше стартове вікно лежить поверх усіх екранів
      if (name === 'home') { await win.webContents.executeJavaScript(`try{localStorage.setItem('sc_start','home');}catch(_){}`); await win.loadFile(target); await sleep(4500); }
      if (fn) {
        try { await win.webContents.executeJavaScript(`(async()=>{ if(typeof window.${fn}!=='function') throw new Error('нема ${fn}'); await window.${fn}(); })()`); }
        catch (e) { err = e.message; }
        await sleep(900);
      }
      let m = {}; try { m = await win.webContents.executeJavaScript(METRICS); } catch (e) { err = (err ? err + '; ' : '') + 'виміри: ' + e.message; }
      const file = tag + '-' + name + '.png';
      try { fs.writeFileSync(path.join(out, file), (await win.webContents.capturePage()).toPNG()); } catch (e) { err = (err ? err + '; ' : '') + 'знімок: ' + e.message; }
      report.push(Object.assign({ lang, theme, size: sz, name, file, err }, m));
      save();
    }
    const rows = report.filter(r => r.lang === lang && r.theme === theme && r.size === sz);
    console.log('   ' + tag.padEnd(12) + rows.length + ' знімків · зон дотику < 44: ' + rows.reduce((a, r) => a + (r.small || 0), 0)
      + ' · без назви: ' + rows.reduce((a, r) => a + (r.noname || 0), 0) + ' · поля < 16px: ' + rows.reduce((a, r) => a + (r.zoom || 0), 0)
      + ' · помилок консолі: ' + errors.length + (rows.some(r => r.err) ? ' · ✗ ' + rows.filter(r => r.err).map(r => r.name + ': ' + r.err).join(' | ') : ''));
    report.push({ lang, theme, size: sz, name: '_run', errors });
    save();
    win.destroy();
  }
  clearTimeout(killer);
  console.log('✅ Готово: ' + report.filter(r => r.file).length + ' знімків у ' + out);
  app.exit(0);
});
