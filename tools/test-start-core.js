#!/usr/bin/env node
/* Перевірка розбору фрази «4 євро за каву» (src/scripts/core/82-start-core.js, scsParse).
   Файл вантажимо у «пісочницю» з заглушками (без браузера): таймер вимкнено, тож запуск застосунку не стартує. Частина npm run check. */
const fs=require('fs'), vm=require('vm'), path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','src/scripts/core/82-start-core.js'),'utf8');
const win={}; const store={};
const ctx={window:win, document:{readyState:'complete',addEventListener(){},getElementById(){return null;}},
  localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v);},removeItem:k=>{delete store[k];}},
  location:{search:'',hash:''}, setTimeout:()=>0, console};
vm.createContext(ctx);
try{ vm.runInContext('(function(){'+src+'\n})()',ctx,{filename:'82-start-core.js'}); }
catch(e){ console.log('   ❌ 82-start-core.js не завантажився у пісочниці: '+e.message); process.exit(1); }
const parse=win.scsParse;
if(typeof parse!=='function'){ console.log('   ❌ window.scsParse не експортовано'); process.exit(1); }
let bad=0;
const yes=(q,exp)=>{ const r=parse(q); const ok=r&&r.amount===exp.amount&&r.label===exp.label&&(r.cur||'')===(exp.cur||'');
  if(!ok){ bad++; console.log('   ❌ «'+q+'» → '+JSON.stringify(r)+', очікувалось '+JSON.stringify(exp)); } };
const no=q=>{ const r=parse(q); if(r){ bad++; console.log('   ❌ «'+q+'» не мало б розбиратись як витрата, а дало '+JSON.stringify(r)); } };
// так
yes('4 євро за каву',{amount:4,label:'Кава',cur:'EUR'});
yes('4,50 євро за обід',{amount:4.5,label:'Обід',cur:'EUR'});
yes('5 грн за булочку',{amount:5,label:'Булочка',cur:'UAH'});
yes('7 за обід',{amount:7,label:'Обід',cur:''});
yes('витратив 12 євро на таксі',{amount:12,label:'Таксі',cur:'EUR'});
yes('кава 4 євро',{amount:4,label:'Кава',cur:'EUR'});
yes('€4 за каву',{amount:4,label:'Кава',cur:'EUR'});
yes('3 долари за чай',{amount:3,label:'Чай',cur:'USD'});
yes('20 злотих на бензин',{amount:20,label:'Бензин',cur:'PLN'});
yes('4 euro for coffee',{amount:4,label:'Coffee',cur:'EUR'});
yes('3 dollars for coffee',{amount:3,label:'Coffee',cur:'USD'});
// ні: не гроші або інші наміри
['4 години на проєкт','5 за 10 хвилин','Спланувати день','що в мене сьогодні?','покажи мій день','Додай задачу 5','Поставити ціль','/день',
 '0 євро за каву','','кава','4 за','Купи 3 євро?'].forEach(no);
if(bad){ console.log('   Проблем: '+bad); process.exit(1); }
console.log('   ✅ розбір фрази «сума + валюта + назва»: 11 «так» і 13 «ні» — як задумано');
