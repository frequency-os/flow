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
  /* Статистика тижня для екрана «Тиждень»: по днях (розписано, зроблено, норма, перевантаження, години за цілями)
     і по цілях із бюджетом goal.weekH. Лише читання. */
  function weekStats(ds){
    const mon=addDays(ds,-dowI(ds)), td=ymdLocal(), n=norm(), p=plData();
    const days=[], by={}, doneBy={}; let cap=n?0:null, tot=0, dn=0;
    for(let i=0;i<7;i++){
      const d=addDays(mon,i), L=Array.isArray((p.blocksByDay||{})[d])?p.blocksByDay[d]:[], g={}; let pl=0, dd=0;
      L.forEach(b=>{ const h=bh(b); if(!h) return; const id=String(b.link.goalId);
        g[id]=(g[id]||0)+h; pl+=h; by[id]=(by[id]||0)+h; if(b.done){ dd+=h; doneBy[id]=(doneBy[id]||0)+h; } });
      const nm=n?n[i]:null; if(n) cap+=nm; tot+=pl; dn+=dd;
      days.push({ds:d,i,planned:pl,done:dd,norm:nm,over:nm!=null&&pl>nm?pl-nm:0,free:nm!=null?Math.max(0,nm-pl):null,byGoal:g,past:d<td,today:d===td});
    }
    const goals=(goalsData.goals||[]).filter(g=>g&&+g.weekH>0).map(g=>{ const id=String(g.id||g.name);
      return {id,name:String(g.name||''),target:+g.weekH,planned:by[id]||0,done:doneBy[id]||0}; });
    return {mon,days,cap,planned:tot,done:dn,goals};
  }
  /* Пропозиція «розписати з цілей»: НІЧОГО не пише, лише повертає [{ds,h,endH,goalId,name}].
     Правила: від сьогодні до неділі; не більше однієї години цілі на день; не перевищуючи норму дня
     (якщо норму задано); лише вільні години між 9:00 і 21:00 у межах «дня з … до …». */
  function firstFree(ds,lo,hi,extra,len){
    len=len||1;
    const L=(plData().blocksByDay||{})[ds], bl=(Array.isArray(L)?L:[]).filter(b=>b&&num(b.h)&&num(b.endH)&&b.endH>b.h).concat(extra||[]);
    for(let h=lo;h+len<=hi;h++){ if(!bl.some(b=>h<b.endH&&h+len>b.h)) return h; }
    return -1;
  }
  function win(){ const p=plData(); return {lo:Math.max(9,num(p.dayStart)?p.dayStart:0), hi:Math.min(21,num(p.dayEnd)?p.dayEnd:24)}; }
  function suggest(ds){
    const st=weekStats(ds), n=norm(), td=ymdLocal(), p=plData(), out=[];
    const {lo,hi}=win();
    const used={};
    st.goals.forEach(g=>{
      let need=Math.round((g.target-g.planned)*2)/2;
      st.days.forEach(d=>{
        if(need<=0||d.ds<td) return;
        if(n&&d.planned+(used[d.ds]||0)+1>n[d.i]) return;
        if((d.byGoal[g.id]||0)>0||out.some(o=>o.ds===d.ds&&o.goalId===g.id)) return;
        const h=firstFree(d.ds,lo,hi,out.filter(o=>o.ds===d.ds));
        if(h<0) return;
        out.push({ds:d.ds,h,endH:h+1,goalId:g.id,name:g.name}); used[d.ds]=(used[d.ds]||0)+1; need-=1;
      });
    });
    return out;
  }
  /* Що перенести з перевантаженого дня: останній невиконаний блок цілі (не повтор із шаблону) на день, де вистачає
     вільних годин за нормою і є вільне вікно. НІЧОГО не пише. Без норми — порожньо. */
  function moveSuggest(ds){
    const n=norm(); if(!n) return [];
    const st=weekStats(ds), td=ymdLocal(), p=plData(), {lo,hi}=win(), out=[], plus={};
    const room=t=>n[t.i]-t.planned-(plus[t.ds]||0);
    st.days.forEach(d=>{
      if(!d.over||d.ds<td) return;
      const L=(Array.isArray((p.blocksByDay||{})[d.ds])?p.blocksByDay[d.ds]:[]).filter(b=>bh(b)>0&&!b.done&&!b.fromRecur&&b.id!=null).sort((a,b)=>b.h-a.h);
      for(const b of L){
        const len=bh(b), tgt=st.days.filter(t=>t.ds>=td&&t.ds!==d.ds&&room(t)>=len).sort((a,c)=>room(c)-room(a))[0];
        if(!tgt) continue;
        const h=firstFree(tgt.ds,lo,hi,[],len); if(h<0) continue;
        plus[tgt.ds]=(plus[tgt.ds]||0)+len;
        out.push({ds:d.ds,blockId:String(b.id),toDs:tgt.ds,h,endH:h+len,name:String(b.t||''),hours:len}); break;
      }
    });
    return out;
  }
  /* Місяць і рік (крок 3): ті самі години, лише ширший масштаб. Лише читання.
     monthStats: по днях (розписано, норма, перевантаження), підсумки й години за цілями проти бюджету weekH×(днів/7). */
  const pad=n=>String(n).padStart(2,'0');
  function monthStats(ym){
    const y=+ym.slice(0,4), m=+ym.slice(5,7), nd=new Date(y,m,0).getDate(), n=norm(), p=plData(), td=ymdLocal();
    const days=[], by={}; let cap=n?0:null, tot=0, dn=0, over=0, load=0;
    for(let d=1;d<=nd;d++){
      const ds=ym+'-'+pad(d), L=Array.isArray((p.blocksByDay||{})[ds])?p.blocksByDay[ds]:[]; let pl=0, dd=0;
      L.forEach(b=>{ const h=bh(b); if(!h) return; const id=String(b.link.goalId); pl+=h; by[id]=(by[id]||0)+h; if(b.done) dd+=h; });
      const i=dowI(ds), nm=n?n[i]:null; if(n) cap+=nm;
      const ov=nm!=null&&pl>nm?pl-nm:0; if(ov) over++; tot+=pl; dn+=dd;
      /* load: 0 порожньо · 1 є запас · 2 майже повно (≥80 %) · 3 перевантаження; без норми — лише 0 чи 1 */
      const lv=pl<=0?0:(nm==null||nm<=0?(nm===0?3:1):(pl>nm?3:(pl/nm>=0.8?2:1)));
      days.push({ds,d,i,planned:pl,done:dd,norm:nm,over:ov,load:lv,today:ds===td}); if(lv>load) load=lv;
    }
    const goals=(goalsData.goals||[]).filter(g=>g&&+g.weekH>0).map(g=>{ const id=String(g.id||g.name);
      return {id,name:String(g.name||''),target:Math.round(+g.weekH*nd/7*2)/2,planned:by[id]||0}; });
    return {ym,days,cap,planned:tot,done:dn,overDays:over,goals};
  }
  /* yearStats: 12 місяців — години, ємність, дні перевантаження; і по кожній цілі години за місяцями. */
  function yearStats(y){
    const months=[], by={}; 
    for(let m=1;m<=12;m++){ const st=monthStats(y+'-'+pad(m)); months.push({ym:st.ym,planned:st.planned,cap:st.cap,overDays:st.overDays,done:st.done});
    }
    const ids=new Set(); const p=plData();
    Object.keys(p.blocksByDay||{}).forEach(ds=>{ if(ds.slice(0,4)!==String(y)) return; const L=p.blocksByDay[ds]; if(!Array.isArray(L)) return;
      L.forEach(b=>{ const h=bh(b); if(!h) return; const id=String(b.link.goalId), k=+ds.slice(5,7)-1;
        (by[id]=by[id]||new Array(12).fill(0))[k]+=h; ids.add(id); }); });
    (goalsData.goals||[]).forEach(g=>{ if(g&&+g.weekH>0) ids.add(String(g.id||g.name)); });
    const goals=[...ids].map(id=>{ const g=(goalsData.goals||[]).find(x=>x&&String(x.id||x.name)===id);
      return {id,name:g?String(g.name||''):'',weekH:g?+g.weekH||0:0,byMonth:by[id]||new Array(12).fill(0)}; }).filter(g=>g.name);
    return {y,months,goals};
  }
  window.Capacity={norm,setNorm,planned,weekPlanned,free,dowI,weekStats,suggest,moveSuggest,monthStats,yearStats};
})();
