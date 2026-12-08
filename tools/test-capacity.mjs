// Тест 79-capacity.js: години, ємність, перевантаження, правила «розписати з цілей». Без браузера.
import fs from 'node:fs'; import vm from 'node:vm';
const src=fs.readFileSync(new URL('../src/scripts/core/79-capacity.js',import.meta.url),'utf8');
let fail=0; const ok=(c,m)=>{ console.log((c?'  ✓ ':'  ✗ ')+m); if(!c) fail++; };
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function make(planner,goals,today){
  const goalsData={goals,planner}; const ctx={goalsData,window:{},plData:()=>planner,saveGoals:()=>{},ymdLocal:d=>d?ymd(d):today,Date,Math,Array,Object,String,Number,isFinite};
  vm.createContext(ctx); vm.runInContext(src,ctx); return ctx.window.Capacity;
}
const blk=(h,e,g,done)=>({h,endH:e,link:{type:'goal',goalId:g},done:!!done});
// 2026-12-07 = понеділок
const D='2026-12-07', T='2026-12-10', F='2026-12-11';
let p={blocksByDay:{[D]:[blk(8,9,'e',1),blk(10,12,'b',1)],[T]:[blk(14,17,'b'),blk(17,19,'b'),{h:9,endH:10,link:{type:'habit',goalId:'e'}}]},dayStart:0,dayEnd:24};
const goals=[{id:'e',name:'Англійська',weekH:5},{id:'b',name:'Бренд',weekH:10},{id:'r',name:'Біг',weekH:0}];
let C=make(p,goals,D);
console.log('Норма не задана');
ok(C.norm()===null,'norm() = null без поля'); ok(C.free(D)===null,'free() = null');
ok(C.planned(D)===3,'planned: 1+2 год = 3'); ok(C.planned(D,'b')===2,'planned за ціллю b = 2');
ok(C.planned(T)===5,'звичка (link.type=habit) не рахується: 3+2 = 5');
console.log('Норма задана');
C.setNorm([5,5,5,4,5,3,2]); p=p; ok(JSON.stringify(C.norm())===JSON.stringify([5,5,5,4,5,3,2]),'setNorm зберігається');
ok(C.free(D)===2,'вільно в пн: 5−3 = 2'); ok(C.free(T)===-1,'четвер: 4−5 = −1 (перевантаження)');
p.goalHours=[1,2,3]; ok(C.norm()===null,'зіпсована норма (не 7 чисел) → null');
p.goalHours=[5,5,5,25,5,3,2]; ok(C.norm()===null,'25 год на день → null'); C.setNorm([5,5,5,4,5,3,2]);
const st=C.weekStats(F);
ok(st.mon===D,'початок тижня = пн 7.12'); ok(st.days.length===7,'7 днів');
ok(st.days[3].over===1,'четвер: перевантаження 1 год'); ok(st.days[0].done===3,'пн зроблено 3 год');
ok(st.cap===29,'ємність тижня 29'); ok(st.planned===8,'розписано 8'); 
ok(st.goals.length===2,'цілі з weekH>0: e, b (r без бюджету)'); ok(st.goals.find(g=>g.id==='b').planned===7,'бренд 7 год (пн 2 + чт 5)');
console.log('Пропозиція');
const s=C.suggest(F);
ok(!s.some(x=>x.ds<D),'нічого раніше за сьогодні/початок'); 
ok(s.every(x=>x.endH===x.h+1&&x.h>=9&&x.h<21),'блоки по 1 год між 9 і 21');
ok(!s.some(x=>x.ds===D&&x.goalId==='e'),'англійська вже є в пн → друга в той день не ставиться');
ok(!s.some(x=>x.ds===T),'четвер уже перевантажений → туди нічого');
ok(new Set(s.map(x=>x.ds+x.goalId)).size===s.length,'не більше 1 год цілі на день');
ok(s.filter(x=>x.goalId==='e').length<=4,'англійська: бракує 4 год, не більше 4');
const busy={[ '2026-12-08' ]:[{h:9,endH:21,t:'зайнято'}]}; p.blocksByDay=Object.assign({},p.blocksByDay,busy);
ok(!make(p,goals,D).suggest(F).some(x=>x.ds==='2026-12-08'),'день зайнятий 9–21 → туди нічого');
ok(Object.keys(p).includes('goalHours'),'setNorm пише лише planner.goalHours'); C.setNorm(null); ok(!('goalHours' in p),'setNorm(null) прибирає поле');
console.log('Перенесення з перевантаженого дня');
let p2={blocksByDay:{[T]:[blk(14,17,'b'),blk(17,19,'b',0)],[F]:[]},dayStart:0,dayEnd:24}; p2.blocksByDay[T][1].id='mv1'; p2.blocksByDay[T][0].id='mv0'; p2.blocksByDay[T][1].t='Бренд 2';
const C2=make(p2,goals,'2026-12-09'); C2.setNorm([5,5,5,4,5,3,2]);
const mv=C2.moveSuggest('2026-12-09'); ok(mv.length===1,'одна пропозиція для перевантаженого четверга');
ok(mv[0]&&mv[0].blockId==='mv1'&&mv[0].hours===2,'береться останній блок (17–19, 2 год)');
ok(mv[0]&&mv[0].toDs>='2026-12-09'&&mv[0].toDs!==T,'на інший день не раніше сьогодні');
ok(mv[0]&&mv[0].endH-mv[0].h===2&&mv[0].h>=9,'нове вікно тієї ж довжини');
const C3=make({blocksByDay:{[T]:[blk(14,17,'b'),blk(17,19,'b')]},dayStart:0,dayEnd:24},goals,'2026-12-09'); ok(C3.moveSuggest('2026-12-09').length===0,'без норми — порожньо');
console.log(fail?`\n❌ ${fail} не пройшло`:'\n✅ усе пройшло'); process.exit(fail?1:0);
