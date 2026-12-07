/* ════════ Години й ємність (07.12.2026, крок 1 «одного планера») ════════
   Скільки годин на цілі людина може віддати за день (planner.goalHours — 7 чисел Пн…Нд)
   і скільки вже розписано блоками Плану, привʼязаними до цілі. Лише обчислення:
   НІЧОГО не пишемо при старті — поле зʼявляється лише коли людина сама його задала.
   Немає норми (goalHours порожнє) → null: планер мовчить про перевантаження, а не вгадує. */
(function(){
  const dowI=ds=>{ const d=new Date(ds+'T12:00:00').getDay(); return (d+6)%7; };      // Пн=0 … Нд=6
  const num=x=>typeof x==='number'&&isFinite(x);
  function norm(){
    try{ const a=plData().goalHours;
      if(!Array.isArray(a)||a.length!==7||!a.every(x=>num(x)&&x>=0&&x<=24)) return null;
      return a.slice();
    }catch(_){ return null; }
  }
  function setNorm(a){
    const p=plData();
    if(a===null){ delete p.goalHours; }
    else p.goalHours=[0,1,2,3,4,5,6].map(i=>Math.max(0,Math.min(24,Math.round((+a[i]||0)*2)/2)));
    saveGoals();
  }
  /* години блоку, привʼязаного до цілі; блок без часу чи без цілі — 0 */
  function bh(b){
    if(!b||!b.link||b.link.goalId==null||b.link.goalId==='') return 0;
    if(b.link.type==='habit') return 0;                       // звичка — не години на ціль
    const d=num(b.h)&&num(b.endH)?b.endH-b.h:0; return d>0&&d<=24?d:0;
  }
  function planned(ds,goalId){
    let L=[]; try{ L=(plData().blocksByDay||{})[ds]; }catch(_){}
    if(!Array.isArray(L)) return 0;
    return L.reduce((s,b)=>{ if(goalId!=null&&String((b&&b.link&&b.link.goalId))!==String(goalId)) return s; return s+bh(b); },0);
  }
  const addDays=(ds,n)=>{ const d=new Date(ds+'T12:00:00'); d.setDate(d.getDate()+n); return ymdLocal(d); };
  function weekPlanned(ds,goalId){ const mon=addDays(ds,-dowI(ds)); let s=0; for(let i=0;i<7;i++) s+=planned(addDays(mon,i),goalId); return s; }
  /* вільно на цілі в цей день: норма − розписано; null — норму не задано */
  function free(ds){ const n=norm(); return n?Math.round((n[dowI(ds)]-planned(ds))*2)/2:null; }
  window.Capacity={norm,setNorm,planned,weekPlanned,free,dowI};
})();
