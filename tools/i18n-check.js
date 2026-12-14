#!/usr/bin/env node
/* Перевірка перекладів (i18n) — частина npm run check.
   1) Рушій: множина uk (1/2/5/21/1,5) і en (1/2), підстановка {n}, запасний ланцюжок.
   2) Ключі: кожен ключ є в обох мовах; кожен i18n.t('…') / i18n.tp('…') у коді має запис.
   Код виходу 1 — є проблеми. Звіт «скільки ще не переведено» не валить перевірку. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const CORE = path.join(__dirname, '..', 'src', 'scripts', 'core');
const bad = [];

// Завантажуємо файли рушія й мов у «пісочницю» без браузера.
const sb = { navigator:{ language:'uk-UA' }, document:{ addEventListener(){} }, Intl, console };
sb.window = sb;
vm.createContext(sb);
['00-i18n.js','00a-i18n-uk.js','00b-i18n-en.js'].forEach(f=>{
  try{ vm.runInContext(fs.readFileSync(path.join(CORE,f),'utf8'), sb, { filename:f }); }
  catch(e){ bad.push(f+': '+e.message); }
});
const i18n = sb.i18n;
if(!i18n){ console.log('   ❌ рушій не завантажився: '+bad.join('; ')); process.exit(1); }

// 1) Рушій
const eq = (got, want, what)=>{ if(got!==want) bad.push(what+': очікували «'+want+'», вийшло «'+got+'»'); };
const U = (n)=>i18n.tp('steps.count', n, null, 'uk'), E = (n)=>i18n.tp('steps.count', n, null, 'en');
eq(U(1),'1 крок','uk 1'); eq(U(2),'2 кроки','uk 2'); eq(U(5),'5 кроків','uk 5');
eq(U(21),'21 крок','uk 21'); eq(U(22),'22 кроки','uk 22'); eq(U(11),'11 кроків','uk 11'); eq(U(1.5),'1.5 кроку','uk 1.5');
eq(E(1),'1 step','en 1'); eq(E(2),'2 steps','en 2'); eq(E(0),'0 steps','en 0');
eq(i18n.t('common.save',null,'en'),'Save','t en'); eq(i18n.t('common.save',null,'uk'),'Зберегти','t uk');
eq(i18n.t('нема.такого'),'нема.такого','ключ замість порожнечі');
i18n.add('uk',{ '_p.hi':'Привіт, {name}!' });
eq(i18n.t('_p.hi',{name:'Ярослав'},'uk'),'Привіт, Ярослав!','підстановка');
eq(i18n.t('_p.hi',null,'en'),'Привіт, {name}!','запас: en не має — береться uk, {name} лишається');
eq(i18n.systemLang(),'uk','systemLang uk');
eq(i18n.weekdays('short','uk').join(','),'Пн,Вт,Ср,Чт,Пт,Сб,Нд','дні тижня uk'); eq(i18n.weekdays('short','en').join(','),'Mon,Tue,Wed,Thu,Fri,Sat,Sun','дні тижня en');
eq(i18n.fmtDate(new Date(2026,11,14),null,'en'),'December 14','дата en');
delete i18n.dump().uk['_p.hi'];
// місяці й дні: українські — наші, англійські — з Intl; live() переписує масив на місці
eq(i18n.months('gen')[11],'грудня','місяць gen uk'); eq(i18n.months('nom',{lower:true})[0],'січень','місяць nom lower uk'); eq(i18n.dows('short',{sunFirst:true})[0],'Нд','дні sunFirst uk');
sb.flowLang=()=>'en';
eq(i18n.months('nom')[11],'December','місяць en'); eq(i18n.months('short')[0],'Jan','місяць short en'); eq(i18n.dows('short',{sunFirst:true})[0],'Sun','дні sunFirst en'); eq(i18n.dows('short')[0],'Mon','дні en');
sb.flowLang=()=>'uk';

// 2) Ключі
const L = i18n.dump(), uk = Object.keys(L.uk), en = Object.keys(L.en);
uk.filter(k=>!(k in L.en)).forEach(k=>bad.push('ключа «'+k+'» нема в англійській'));
en.filter(k=>!(k in L.uk)).forEach(k=>bad.push('ключа «'+k+'» нема в українській'));
const used = {};
const SCR = path.join(CORE,'..');
[CORE, SCR].forEach(dir=>fs.readdirSync(dir).filter(f=>f.endsWith('.js') && !/^00[ab]?-i18n/.test(f)).forEach(f=>{
  const src = fs.readFileSync(path.join(dir,f),'utf8');
  const re = /\bi18n\.(?:t|tp|has|list)\(\s*(['"`])([^'"`$]+)\1/g; let m;
  while((m=re.exec(src))) (used[m[2]] = used[m[2]]||[]).push(f);
}));
// динамічні ключі ('prio.'+p): достатньо, що є хоч один із таким початком
Object.keys(used).filter(k=>k.endsWith('.') ? !uk.some(x=>x.startsWith(k)) : !(k in L.uk)).forEach(k=>bad.push('у коді «'+k+'» ('+used[k][0]+'), а запису нема'));

// ключі з розмітки: data-i18n="…" і data-i18n-attr="атрибут:ключ;…" у index.html
const html = fs.readFileSync(path.join(CORE,'..','..','index.html'),'utf8'); let hk = 0, mh;
const reT = /data-i18n="([^"]+)"/g, reA = /data-i18n-attr="([^"]+)"/g;
while((mh=reT.exec(html))){ hk++; if(!(mh[1] in L.uk)) bad.push('в index.html data-i18n «'+mh[1]+'», а запису нема'); }
while((mh=reA.exec(html))) mh[1].split(';').forEach(pr=>{ const k=pr.split(':').slice(1).join(':').trim(); hk++; if(!(k in L.uk)) bad.push('в index.html data-i18n-attr «'+k+'», а запису нема'); });
if(bad.length){ console.log('   ❌ '+bad.length+' проблем:'); bad.forEach(b=>console.log('      '+b)); process.exit(1); }
console.log('   ✅ рушій: множина uk/en, підстановка, запас — гаразд');
console.log('   ✅ ключів: '+uk.length+' (uk) = '+en.length+' (en); використано в коді: '+Object.keys(used).length+'; у розмітці: '+hk);
