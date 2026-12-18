  /* ════════ Блок «Таблиця» (тип tbl, 10.10.2026 — обʼєднання макетів A·B·C, етап 1) ════════
     b.cols  = [{id, t, ty}]  ty: text · num · check · date · status · time («20:00–21:00») · plan («🔗 з Планера» — нічого не зберігає)
     row.plan = {ds, bid}  — рядок поставлено в Планер кнопкою «🔗 У Планер» (09.12.2026, варіант Б):
       джерело правди — блок planner.blocksByDay[ds] з link {type:'tbl', folderKey, tblId, rowId}; дата, час і «Готово»
       такого рядка показуються з блоку, а правка йде через Core.run (plan.edit / plan.done). Блок видалено — рядок
       «від'єднано» і показує свої останні значення (row.c).
     b.rows  = [{id, c:{colId:значення}}]            — режим «вільні рядки»
     b.mode  = 'days' → рядки = дні місяця b.ym ('YYYY-MM'), значення в b.days = {'YYYY-MM-DD': {colId:значення}}
     b.chart = colId числової колонки для графіка в режимі днів.
     Таблиця — звичайний блок документа (ключ board), нового ключа нема. Структурні зміни — з «Скасувати» редактора. */
  var TB_TY={text:['Текст','Тт'],num:['Число','#'],check:['Галочка','☑'],date:['Дата','📅'],status:['Статус','◔'],time:['Час','🕘'],plan:['🔗 з Планера','🔗']};
  var TB_ST=['Заплановано','У роботі','Готово'], TB_STC={'Заплановано':'#f0a020','У роботі':'#5b8def','Готово':'#34c77b'};
  var TB_MAXC=20, TB_MAXR=500;
  function tbId(p){ return p+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
  /* новий блок «Таблиця» (колишній tbInit) складає майстерня — Blocks.make('tbl', …), core/22a-blocks.js */
  function tbHasTy(t){ return Object.prototype.hasOwnProperty.call(TB_TY,String(t||'')); }
  function tbOkId(x){ return x&&x.id&&String(x.id).indexOf('|')<0; }   /* '|' — роздільник у data-атрибутах */
  function tbCols(b){ return Array.isArray(b.cols)?b.cols.filter(function(c){ return tbOkId(c)&&tbHasTy(c.ty); }).slice(0,TB_MAXC):[]; }
  function tbRows(b){ return Array.isArray(b.rows)?b.rows.filter(function(r){ return tbOkId(r)&&r.c&&typeof r.c==='object'&&!Array.isArray(r.c); }).slice(0,TB_MAXR):[]; }
  function tbYm(b){ var m=/^(\d{4})-(\d{2})$/.exec(b.ym||''); return m&&+m[2]>=1&&+m[2]<=12?b.ym:ymdLocal().slice(0,7); }
  function tbDays(b){ var ym=tbYm(b), n=new Date(+ym.slice(0,4),+ym.slice(5,7),0).getDate(), out=[]; for(var d=1;d<=n;d++) out.push(ym+'-'+(d<10?'0':'')+d); return out; }
  function tbFolder(){ try{ return typeof pgFolderKey==='function'?(pgFolderKey()||''):''; }catch(_){ return ''; } }
  // «🔗 з Планера»: хвилини виконаних блоків цієї папки за дату рядка (лише читання)
  function tbPlanMin(ds,fk){
    if(!fk||!/^\d{4}-\d{2}-\d{2}$/.test(ds||'')) return 0;
    var bl=[]; try{ bl=plBlocksDisplay(ds); }catch(_){}
    return Math.round(bl.filter(function(x){ return x&&x.done&&x.folder===fk; }).reduce(function(s,x){ return s+Math.max(0,Math.min(plBlockEnd(x),24)-(+x.h||0)); },0)*60);
  }
  function tbRowDate(b,row,cols){ if(row.ds) return row.ds; var dc=cols.find(function(c){ return c.ty==='date'; }); return dc?String(row.c[dc.id]||''):''; }
  /* ── колонка «Час» і звʼязок рядка з Планером ── */
  function tbHM(h){ var m=Math.round(h*60); return (m<600?'0':'')+Math.floor(m/60)+':'+(m%60<10?'0':'')+(m%60); }
  // «20:00–21:00» → {h:20, endH:21}; крок 15 хв, як у Планері (19.5 = 19:30)
  function tbTime(v){ var m=/^(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})$/.exec(String(v||'').trim()); if(!m) return null;
    var h=+m[1]+(+m[2])/60, e=+m[3]+(+m[4])/60;
    if(!(h>=0&&h<24&&e>h&&e<=24)||Math.round(h*4)!==h*4||Math.round(e*4)!==e*4) return null; return {h:h,endH:e}; }
  function tbTimeTxt(h,e){ return tbHM(h)+'–'+tbHM(e); }
  /* записи Планера, привʼязані до рядків таблиць — один прохід на малювання. {id: {ds, b, link, bid, free}}
       блок з link tbl                          → {ds, b:блок, bid:блок}
       справа з link tbl («У Вхідні», етап 2б)  → без часу: {ds:її дата або '', b:справа, bid:справа, free:true};
                                                  поставлена на годину (блок fromTask) — показуємо блок: {ds, b:блок, bid:блок} */
  function tbPlanIdx(){ var out=Object.create(null); try{ var P=plData(), bd=P.blocksByDay||{}, byTask=Object.create(null);
    /* key — id запису, що НЕСЕ звʼязок (блок чи справа); bid — id, з яким працює ядро (для справи на годину — її блок).
       Ще й за адресою 'row:таблиця|рядок' (рецензент даних 09.12): блок міг отримати новий id (перенос на інший день),
       піти у Вхідні з Планера чи справу поставили на годину — рядок усе одно знаходить свій запис, а не «від'єднано» з дублем */
    var put=function(e){ out[e.key]=e; var rk='row:'+e.link.tblId+'|'+e.link.rowId, o=out[rk]; if(!o||(o.free&&!e.free)) out[rk]=e; };
    Object.keys(bd).forEach(function(ds){ (Array.isArray(bd[ds])?bd[ds]:[]).forEach(function(x){ if(!x||typeof x.id!=='string') return;
      if(x.link&&x.link.type==='tbl') put({ds:ds, b:x, link:x.link, bid:x.id, key:x.id});
      if(x.fromTask&&!byTask[x.fromTask]) byTask[x.fromTask]={ds:ds, b:x}; }); });
    (P.tasks||[]).forEach(function(t){ if(!t||typeof t.id!=='string'||!t.link||t.link.type!=='tbl') return;
      var sl=byTask[t.id]; put(sl?{ds:sl.ds, b:sl.b, link:t.link, bid:sl.b.id, key:t.id}:{ds:/^\d{4}-\d{2}-\d{2}$/.test(t.date||'')?t.date:'', b:t, link:t.link, bid:t.id, key:t.id, free:true}); }); }catch(_){}
    return out; }
  function tbLink(b,r,idx){ if(!r||!r.plan||typeof r.plan.bid!=='string') return null;
    var ok=function(L){ return L&&L.b&&L.link&&String(L.link.tblId)===String(b.id)&&String(L.link.rowId)===String(r.id)?L:null; };
    return ok(idx[r.plan.bid])||ok(idx['row:'+b.id+'|'+r.id]); }
  /* рядок для показу: у привʼязаного дата, час і «Готово» — з блоку Планера (копія, row.c не змінюється) */
  function tbEff(b,r,cols,idx){
    if(!r.plan) return r;
    var L=tbLink(b,r,idx), o={id:r.id, c:Object.assign({},r.c), lk:L?'on':'off'};
    if(!L) return o;
    var dc=cols.find(function(c){ return c.ty==='date'; }), tc=cols.find(function(c){ return c.ty==='time'; }), sc=cols.find(function(c){ return c.ty==='status'; });
    var e=L.free?0:(typeof plBlockEnd==='function'?plBlockEnd(L.b):(+L.b.endH||(+L.b.h+1)));
    if(dc&&L.ds) o.c[dc.id]=L.ds; if(tc) o.c[tc.id]=L.free?'':tbTimeTxt(+L.b.h,e);
    if(sc) o.c[sc.id]=L.b.done?'Готово':(o.c[sc.id]==='Готово'?'Заплановано':o.c[sc.id]);
    /* запасна копія рядка — свіжа в памʼяті (без окремого запису: поїде з наступною правкою людини), щоб після
       «від'єднано» повторне «↻ У Планер» ставило на той час, де блок був востаннє, а не на старий з таблиці */
    /* лише коли Планер уже звірено з хмарою — інакше в копію ляже стара дата з незвіреного goals_data (рецензент даних 09.12) */
    var ok=false; try{ ok=typeof window.storeKeyReady!=='function'||window.storeKeyReady('goals_data')===true; }catch(_){}
    if(ok){ r.plan.bid=L.key; if(!L.free) r.plan.ds=L.ds; }   // тримаємось за запис, що несе звʼязок (не за блок задачі)
    if(ok){ if(dc&&L.ds) r.c[dc.id]=L.ds; if(tc&&!L.free) r.c[tc.id]=o.c[tc.id]; if(sc){ if(o.c[sc.id]) r.c[sc.id]=o.c[sc.id]; else delete r.c[sc.id]; } }
    o.lkDs=L.ds; o.lkDone=!!L.b.done; o.lkFree=!!L.free; return o;
  }
  function tbNum(v){ var n=parseFloat(String(v==null?'':v).replace(',','.').replace(/\s/g,'')); return isFinite(n)?n:0; }
  function tbFmt(n){ return String(Math.round(n*100)/100).replace('.',','); }
  /* Посилання в текстовій клітинці (18.12.2026). Клітинка лишається звичайним текстом, дані не змінюються:
     якщо в тексті є адреса — гола «https://…» чи markdown «[назва](адреса)», як пишуть AI Core і конектор, —
     поруч з'являється «↗», що її відкриває. Адреса — лише http(s) крізь safeHref, в атрибут іде через esc.
     Кнопка малюється при перемальовуванні таблиці (вихід із клітинки), не під час набору. */
  function tbCellUrl(v){
    var m=/https?:\/\/[^\s<>"'`)\]]{3,800}/i.exec(String(v==null?'':v)); if(!m) return '';
    var u=m[0].replace(/[.,;:!?]+$/,'');
    try{ return (typeof safeHref==='function'&&safeHref(u))||''; }catch(_){ return ''; }
  }
  /* Куди насправді веде адреса: сайт (host), а не початок рядка — у «https://google.com…@evil.example» справжній сайт стоїть після «@» */
  function tbUrlHost(u){ try{ return new URL(u).host; }catch(_){ return ''; } }
  function tbCellHTML(b,row,col,fk,cols){
    var key=esc(b.id)+'|'+esc(row.id)+'|'+esc(col.id), v=row.c[col.id];
    if(col.ty==='check') return '<button class="tb-ck'+(v?' on':'')+'" data-tcheck="'+key+'" role="checkbox" aria-checked="'+(!!v)+'" aria-label="Галочка">'+(v?'✓':'')+'</button>';
    if(col.ty==='status'){ var s=TB_ST.indexOf(v)>=0?v:''; return '<button class="tb-st'+(s?'':' none')+'" data-tstat="'+key+'" style="--sc:'+(TB_STC[s]||'#8b93a3')+'">'+(s?esc(s):'—')+'</button>'; }
    if(col.ty==='date') return '<input class="tb-dt" type="date" data-tdate="'+key+'" value="'+esc(/^\d{4}-\d{2}-\d{2}$/.test(v||'')?v:'')+'" aria-label="Дата">';
    if(col.ty==='time'){ var tm=tbTime(v), out='<button class="tb-tm'+(tm?'':' none')+'" data-ttime="'+key+'" aria-label="Час">'+(tm?esc(tbTimeTxt(tm.h,tm.endH)):'—')+'</button>';
      if(cols.find(function(c){ return c.ty==='time'; })!==col||b.mode==='days') return out;   // кнопка — лише в першій колонці «Час»
      if(row.lk==='on'&&row.lkFree) return '<button class="tb-tm none" data-ttime="'+key+'" aria-label="Час">—</button><button class="tb-lk inb" data-tlkgo="'+esc(row.lkDs||ymdLocal())+'" title="Справа у Вхідних Планера — без часу">📥 Вхідні</button>';
      if(row.lk==='on') return out+'<button class="tb-lk on" data-tlkgo="'+esc(row.lkDs)+'" aria-label="Відкрити в Планері" title="Стоїть у Планері">'+(row.lkDone?'✓':'🔗')+'</button>';
      var dc=cols.find(function(c){ return c.ty==='date'; }), d=dc?String(row.c[dc.id]||''):'';
      if(!tm||!/^\d{4}-\d{2}-\d{2}$/.test(d)) return out;
      return out+'<button class="tb-lk" data-tlink="'+key+'"'+(row.lk==='off'?' title="Блок у Планері видалено — поставити знову"':'')+'>'+(row.lk==='off'?'↻ У Планер':'🔗 У Планер')+'</button>'; }
    if(col.ty==='plan'){ var ds=tbRowDate(b,row,cols), m=tbPlanMin(ds,fk); return '<span class="tb-plan" title="Хвилини виконаних блоків папки в Планері">'+(ds?(m?m+' хв':'0'):'—')+' <i>🔗</i></span>'; }
    var go=col.ty==='text'?tbCellUrl(v):'';
    /* «↗» стоїть ПЕРЕД текстом: довга адреса розтягує колонку за край екрана телефона, а кнопку має бути видно одразу */
    var gh=go?tbUrlHost(go):'';
    return (go?'<a class="tb-go" href="'+esc(go)+'" target="_blank" rel="noopener noreferrer" aria-label="Відкрити '+esc(gh)+'" title="'+esc(gh)+'">↗</a>':'')
      +'<div class="tb-tx'+(col.ty==='num'?' num':'')+'" contenteditable="true"'+(col.ty==='num'?' inputmode="decimal"':'')+' data-tc="'+key+'">'+esc(v==null?'':String(v))+'</div>';
  }
  function tbHTML(b){
    var cols=tbCols(b), fk=tbFolder(), days=b.mode==='days';
    var idx=days?{}:tbPlanIdx();
    var rows=days?tbDays(b).map(function(ds){ var c=(b.days&&typeof b.days==='object'&&b.days[ds]&&typeof b.days[ds]==='object'&&!Array.isArray(b.days[ds]))?b.days[ds]:{}; return {id:ds,ds:ds,c:c}; }):tbRows(b).map(function(r){ return tbEff(b,r,cols,idx); });
    var td=ymdLocal();
    var head='<div class="tb-tr tb-hd">'+(days?'<div class="tb-th tb-day">День</div>':'')+cols.map(function(c){
        return '<button class="tb-th" data-tbcol="'+esc(b.id)+'|'+esc(c.id)+'"><i>'+TB_TY[c.ty][1]+'</i><span data-i18n-skip="1">'+esc(String(c.t||'').slice(0,40))+'</span></button>'; }).join('')
      +(cols.length<TB_MAXC?'<button class="tb-th tb-addc" data-taddcol="'+esc(b.id)+'" aria-label="Додати колонку">＋</button>':'<div class="tb-th"></div>')+'</div>';
    var body=rows.map(function(r){
      var dlab=days?('<div class="tb-td tb-day">'+esc(['Нд','Пн','Вт','Ср','Чт','Пт','Сб'][new Date(r.ds+'T12:00:00').getDay()])+' <b>'+(+r.ds.slice(8))+'</b></div>'):'';
      return '<div class="tb-tr'+(r.ds===td?' today':'')+(r.lk?' lk-'+r.lk:'')+'">'+dlab+cols.map(function(c){ return '<div class="tb-td">'+tbCellHTML(b,r,c,fk,cols)+'</div>'; }).join('')
        +(days?'<div class="tb-td"></div>':'<button class="tb-rx" data-trowdel="'+esc(b.id)+'|'+esc(r.id)+'" aria-label="Видалити рядок">✕</button>')+'</div>'; }).join('');
    // «Разом»: числа — сума, галочки — «n з m», Планер — сума хвилин
    var sum='<div class="tb-tr tb-sum">'+(days?'<div class="tb-td tb-day">Разом</div>':'')+cols.map(function(c,ci){
      var t='';
      if(c.ty==='num') t=tbFmt(rows.reduce(function(s,r){ return s+tbNum(r.c[c.id]); },0));
      else if(c.ty==='check') t=rows.filter(function(r){ return r.c[c.id]; }).length+' з '+rows.length;
      else if(c.ty==='plan') t=rows.reduce(function(s,r){ return s+tbPlanMin(tbRowDate(b,r,cols),fk); },0)+' хв';
      else if(c.ty==='status') t=rows.filter(function(r){ return r.c[c.id]==='Готово'; }).length+' готово';
      else if(ci===0&&!days) t='Разом';
      return '<div class="tb-td">'+esc(t)+'</div>'; }).join('')+'<div class="tb-td"></div></div>';
    // графік (режим днів): стовпчики вибраної числової колонки
    var chart='';
    if(days){ var cc=cols.find(function(c){ return c.id===b.chart&&(c.ty==='num'||c.ty==='plan'); })||cols.find(function(c){ return c.ty==='plan'||c.ty==='num'; });
      if(cc){ var vals=rows.map(function(r){ return cc.ty==='plan'?tbPlanMin(r.ds,fk):tbNum(r.c[cc.id]); }), mx=Math.max.apply(null,vals.concat([1]));
        chart='<div class="tb-chart" aria-label="Графік «'+esc(cc.t)+'»"><small>'+esc(cc.t)+' по днях</small><div class="tb-bars">'+vals.map(function(v,i){ return '<i class="'+(rows[i].ds===td?'td':'')+'" style="height:'+(v?Math.max(6,Math.round(v/mx*100)):2)+'%" title="'+(+rows[i].ds.slice(8))+': '+tbFmt(v)+'"></i>'; }).join('')+'</div></div>'; } }
    var ym=tbYm(b), view=days?'table':(b.view==='board'||b.view==='cal'?b.view:'table');
    var mon='<span class="tb-mon"><button data-tmon="'+esc(b.id)+'|-1" aria-label="Попередній місяць">‹</button><b>'+esc((typeof MO_NAMES!=='undefined'?MO_NAMES[+ym.slice(5,7)-1]:ym.slice(5,7))+' '+ym.slice(0,4))+'</b><button data-tmon="'+esc(b.id)+'|1" aria-label="Наступний місяць">›</button></span>';
    var seg=days?'':'<div class="tb-views" role="tablist">'+[['table','Таблиця'],['board','Дошка'],['cal','Календар']].map(function(v){ return '<button role="tab" data-tview="'+esc(b.id)+'|'+v[0]+'" aria-selected="'+(view===v[0])+'" class="'+(view===v[0]?'on':'')+'">'+v[1]+'</button>'; }).join('')+'</div>';
    var main;
    if(view==='board') main=tbBoardHTML(b,cols,rows,fk);
    else if(view==='cal') main=tbCalHTML(b,cols,rows);   // календар сам читає Планер (етап 3б)
    else main=chart+'<div class="tb-scroll"><div class="tb-grid'+(days?' days':'')+'" style="--n:'+(cols.length+(days?1:0))+';--m:'+cols.length+'">'+head+body+sum+'</div></div>'
      +(days||rows.length>=TB_MAXR?'':'<button class="tb-addr" data-taddrow="'+esc(b.id)+'">＋ рядок</button>');
    return '<div class="pg-content tb" data-tbl="'+esc(b.id)+'">'
      +'<div class="tb-top"><div class="tb-name" contenteditable="true" data-tname="'+esc(b.id)+'" data-i18n-skip="1">'+esc(String(b.title||'Таблиця'))+'</div>'
      +(days||view==='cal'?mon:'')
      +'<button class="tb-cfg" data-tcfg="'+esc(b.id)+'" aria-label="Налаштування таблиці">⚙</button></div>'
      +seg+main+'</div>';
  }
  /* ── вигляд «Дошка» (етап 2): картки за першою колонкою «Статус»; назва — перша текстова, дата — перша «Дата» ── */
  function tbTitleCol(cols){ return cols.find(function(c){ return c.ty==='text'; })||null; }
  function tbBoardHTML(b,cols,rows,fk){
    var sc=cols.find(function(c){ return c.ty==='status'; });
    if(!sc) return '<div class="tb-need">Для дошки потрібна колонка «Статус».<button data-taddtype="'+esc(b.id)+'|status">＋ Колонка «Статус»</button></div>';
    var tc=tbTitleCol(cols), dc=cols.find(function(c){ return c.ty==='date'; }), pc=cols.find(function(c){ return c.ty==='plan'; });
    var groups=[['','Без статусу']].concat(TB_ST.map(function(x){ return [x,x]; }));
    return '<div class="tb-board">'+groups.map(function(g){
      var rs=rows.filter(function(r){ var v=r.c[sc.id]; return g[0]?v===g[0]:TB_ST.indexOf(v)<0; });
      if(!g[0]&&!rs.length) return '';
      return '<div class="tb-bcol" style="--sc:'+(TB_STC[g[0]]||'#8b93a3')+'"><div class="tb-bh"><i></i><b>'+esc(g[1])+'</b><small>'+rs.length+'</small></div>'
        +rs.map(function(r){ var t=tc?String(r.c[tc.id]||''):'', d=dc?String(r.c[dc.id]||''):'';
          return '<div class="tb-card"><b data-i18n-skip="1">'+(t?esc(t.slice(0,80)):'<i>без назви</i>')+'</b>'
            +'<span class="tb-chips">'+(/^\d{4}-\d{2}-\d{2}$/.test(d)?'<span class="tb-chip">📅 '+esc(typeof jnDateTxt==='function'?jnDateTxt(d):d)+'</span>':'')
            +(pc&&/^\d{4}-\d{2}-\d{2}$/.test(d)?'<span class="tb-chip">🔗 '+tbPlanMin(d,fk)+' хв</span>':'')+'</span>'
            +'<button class="tb-next" data-tstat="'+esc(b.id)+'|'+esc(r.id)+'|'+esc(sc.id)+'">'+(g[0]==='Готово'?'↺ Без статусу':'→ '+(TB_ST[TB_ST.indexOf(g[0])+1]||TB_ST[0]))+'</button></div>'; }).join('')
        +(g[0]&&rows.length<TB_MAXR?'<button class="tb-badd" data-taddst="'+esc(b.id)+'|'+esc(sc.id)+'|'+esc(g[0])+'">＋ картка</button>':'')+'</div>'; }).join('')+'</div>';
  }
  /* ── вигляд «Календар» (етап 2): рядки на днях місяця за першою колонкою «Дата»; порожній день — новий рядок з цією датою ── */
  /* ── вигляд «Календар» = вікно в шкалу часу (етап 3б, 14.12.2026): місяць + розкритий день, ЛИШЕ ДИВИТИСЯ ──
     Перемикач «Ця папка · Усе» (b.calScope, пишеться лише тапом людини). На дні:
       блоки Планера цієї папки (з часом) · рядки таблиці з датою, яких нема в Планері (без часу) ·
       у режимі «Усе» — інші блоки Планера приглушено. Серія, поставлена з таблиці, — один раз (це вже блок папки).
     Крапка під числом — у дні є перетин мого часу (не «поруч», не пара, не Claude/команда, не виконане).
     Тап на число — розкрити день по годинах (tlUnits, 81-timeline.js — та сама розкладка, що в Планері);
     новий рядок — лише кнопкою «＋ рядок на цей день» у розкритому дні. */
  var tbCalOpen=Object.create(null);   // {tblId: 'YYYY-MM-DD'} — розкритий день; лише в памʼяті, не зберігається (без прототипу: id «constructor» не зламає)
  function tbT(k,p){ try{ return i18n.t(k,p); }catch(_){ return k; } }
  function tbCalDayData(b,ds,rows,dc,tc,fk,all){
    var bl=[]; try{ bl=plBlocksDisplay(ds); }catch(_){}
    var end=function(x){ return typeof plBlockEnd==='function'?plBlockEnd(x):(+x.endH||(+x.h+1)); };
    var items=bl.filter(function(x){ return x&&(all||x.folder===fk); }).map(function(x){
      return {id:String(x.id), ref:x, h:+x.h||0, end:end(x), t:String(x.t||''), mine:!!fk&&x.folder===fk, done:!!x.done}; });
    // рядки без блоку в Планері: не привʼязані, від'єднані або справа у Вхідних (lkFree) — без часу
    var loose=dc?rows.filter(function(r){ return String(r.c[dc.id]||'')===ds&&(r.lk!=='on'||r.lkFree); }):[];
    // перетин мого часу: два невиконані блоки без who, не з однієї пари, жоден не «поруч»
    var busy=bl.filter(function(x){ return x&&!x.done&&!(typeof plWho==='function'&&plWho(x))&&!x.side; }), clash=false;
    for(var i=0;i<busy.length&&!clash;i++) for(var j=i+1;j<busy.length;j++){ var a=busy[i], c=busy[j];
      if(a.pair&&a.pair===c.pair) continue; if(+a.h<end(c)&&+c.h<end(a)){ clash=true; break; } }
    return {items:items, loose:loose, clash:clash};
  }
  function tbCalHTML(b,cols,rows){
    var dc=cols.find(function(c){ return c.ty==='date'; }), tc=tbTitleCol(cols), sc=cols.find(function(c){ return c.ty==='status'; });
    var fk=tbFolder(), all=b.calScope==='all'||!fk, ym=tbYm(b), td=ymdLocal(), days=tbDays(b), bid=esc(b.id);
    var seg=fk?'<div class="tb-csc" role="radiogroup" aria-label="'+esc(tbT('tl.calScope'))+'">'
      +[['folder',tbT('tl.thisFolder')],['all',tbT('tl.everything')]].map(function(v){ var on=(v[0]==='all')===all;
        return '<button role="radio" data-tcalsc="'+bid+'|'+v[0]+'" aria-checked="'+on+'" class="'+(on?'on':'')+'">'+esc(v[1])+'</button>'; }).join('')+'</div>':'';
    var need=dc?'':'<div class="tb-need sm">'+esc(tbT('tl.calNeedDate'))+'<button data-taddtype="'+bid+'|date">'+esc(tbT('tl.addDateCol'))+'</button></div>';
    var lead=(new Date(ym+'-01T12:00:00').getDay()+6)%7, oo=tbCalOpen[b.id], open=typeof oo==='string'&&oo.slice(0,7)===ym?oo:'';
    var h=tbT('tl.dow').split(',').map(function(d){ return '<b>'+esc(d)+'</b>'; }).join('')+new Array(lead+1).join('<span></span>');
    days.forEach(function(ds){ var D=tbCalDayData(b,ds,rows,dc,null,fk,all);
      var chips=D.items.slice().sort(function(x,y){ return (y.mine-x.mine)||(x.h-y.h); }).map(function(x){
          return '<span class="tb-cchip tl-cb'+(x.mine?'':' oth')+(x.done?' done':'')+'" data-i18n-skip="1" title="'+esc(tbHM(x.h)+' '+x.t)+'">'+esc(x.t.slice(0,24))+'</span>'; })   // клітинка вузька — назва; час у розкритому дні
        .concat(D.loose.map(function(r){ var st=sc&&TB_ST.indexOf(r.c[sc.id])>=0?r.c[sc.id]:'';
          return '<span class="tb-cchip" style="--sc:'+(TB_STC[st]||'#8b93a3')+'" data-i18n-skip="1">'+esc(String(tc?(r.c[tc.id]||'·'):'·').slice(0,24))+'</span>'; }));
      var n=+ds.slice(8);
      h+='<div class="tb-cd'+(ds===td?' td':'')+(ds===open?' sel':'')+'"><button class="tb-cdn" data-tcalopen="'+bid+'|'+ds+'" aria-expanded="'+(ds===open)+'" aria-label="'+esc(tbT('tl.openDay',{n:n}))+'">'+n+(D.clash?'<i class="tb-cclash" aria-label="'+esc(tbT('tl.clash'))+'"></i>':'')+'</button>'
        +chips.slice(0,3).join('')+(chips.length>3?'<small>+'+(chips.length-3)+'</small>':'')+'</div>'; });
    return seg+need+'<div class="tb-cal">'+h+'</div>'+(open?tbCalDayHTML(b,open,rows,dc,tc,fk,all):'');
  }
  // розкритий день: години (tlUnits — як у Планері), без галочок; тап на блок — Планер на цьому дні
  function tbCalDayHTML(b,ds,rows,dc,tc,fk,all){
    var D=tbCalDayData(b,ds,rows,dc,tc,fk,all), us=typeof tlUnits==='function'?tlUnits(D.items):D.items.map(function(x){ return {one:x,h:x.h,end:x.end,ln:0,nl:1}; });
    // години навколо справ (година до першої й після останньої, щонайменше 4 години); день без справ — 08–22
    var S=8, E=22; if(D.items.length){ S=24; E=0; D.items.forEach(function(x){ S=Math.min(S,Math.floor(x.h)); E=Math.max(E,Math.ceil(Math.min(24,x.end))); });
      S=Math.max(0,S-1); E=Math.min(24,E+1); if(E-S<4){ E=Math.min(24,S+4); S=Math.max(0,E-4); } }
    var H=40, d=new Date(ds+'T12:00:00'), bid=esc(b.id);
    var title=(typeof i18n!=='undefined'&&i18n.fmtDate?i18n.fmtDate(d,{weekday:'short',day:'numeric',month:'long'}):ds);
    var hrs=''; for(var hh=S;hh<E;hh++) hrs+='<div class="tl-dhr"><span>'+String(hh).padStart(2,'0')+'</span></div>';
    var who=function(x){ var w=typeof plWho==='function'?plWho(x.ref):''; return w?' <em>'+esc(w==='ai'?'✦ Claude':tbT('tl.team'))+'</em>':''; };
    var blk=function(x,extra,st){ return '<button class="tl-db'+(x.mine?'':' oth')+(x.done?' done':'')+((typeof plWho==='function'&&plWho(x.ref))?' who':'')+extra+'" style="'+st+'" data-tlkgo="'+esc(ds)+'" aria-label="'+esc(x.t+' '+tbHM(x.h)+'–'+tbHM(x.end))+'">'
      +'<b data-i18n-skip="1">'+esc(x.t)+'</b><small>'+esc(tbHM(x.h))+'–'+esc(tbHM(Math.min(x.end,24)))+who(x)+'</small></button>'; };
    var body=us.map(function(u){ var top=(u.h-S)*H+2, ht=Math.max(u.two?64:24,(Math.min(u.end,E)-u.h)*H-4), pos='top:'+top+'px;height:'+ht+'px;--ln:'+u.ln+';--nl:'+u.nl+';';
      if(u.one) return blk(u.one,u.nl>1?' lane':'',pos);
      return '<div class="tl-dpair'+(u.nl>1?' lane':'')+'" style="'+pos+'" role="group" aria-label="'+esc(tbT('tl.together'))+'">'+u.two.map(function(x){ return blk(x,'',''); }).join('')+'</div>'; }).join('');
    var loose=D.loose.length?'<div class="tl-dloose"><small>'+esc(tbT('tl.noTime'))+'</small>'+D.loose.map(function(r){ return '<span data-i18n-skip="1">'+esc(String(tc?(r.c[tc.id]||'·'):'·').slice(0,40))+'</span>'; }).join('')+'</div>':'';
    return '<div class="tl-day" role="region" aria-label="'+esc(title)+'"><div class="tl-dh"><b>'+esc(title)+'</b>'
      +(dc&&b.mode!=='days'?'<button class="tl-dadd" data-tcalday="'+bid+'|'+esc(dc.id)+'|'+ds+'">'+esc(tbT('tl.addRowDay'))+'</button>':'')
      +'<button class="tl-dx" data-tcalopen="'+bid+'|'+ds+'" aria-label="'+esc(tbT('tl.closeDay'))+'">✕</button></div>'
      +loose+(D.items.length?'':'<div class="tl-dempty">'+esc(tbT('tl.dayEmpty'))+'</div>')
      +'<div class="tl-dgrid" style="height:'+((E-S)*H)+'px">'+hrs+body+'</div></div>';
  }
  /* ── дії: усе лише з тапу; структурні — з «Скасувати» (pushOp на тих самих обʼєктах) ── */
  function tbLoc(id){ var l=locate(id); return l&&l.block&&l.block.type==='tbl'?l.block:null; }
  function tbCellObj(b,rid){ if(b.mode==='days'){ if(!/^\d{4}-\d{2}-\d{2}$/.test(rid)) return null; if(!b.days||typeof b.days!=='object'||Array.isArray(b.days)) b.days={}; if(!b.days[rid]||typeof b.days[rid]!=='object'||Array.isArray(b.days[rid])) b.days[rid]={}; return b.days[rid]; }
    var r=tbRows(b).find(function(x){ return String(x.id)===String(rid); }); return r?r.c:null; }
  function tbSetUndo(obj,k,nv){ var had=Object.prototype.hasOwnProperty.call(obj,k), ov=obj[k];
    var put=function(v,h){ if(h) obj[k]=v; else delete obj[k]; };
    put(nv,nv!==''&&nv!=null&&nv!==false);
    pushOp(function(){ put(ov,had); },function(){ put(nv,nv!==''&&nv!=null&&nv!==false); }); }
  /* привʼязаний рядок (етап 1 шкали часу): справжній рядок і його блок у Планері — або null */
  function tbRowReal(b,rid){ return b.mode==='days'?null:tbRows(b).find(function(x){ return String(x.id)===String(rid); })||null; }
  function tbLinked(b,rid){ var r=tbRowReal(b,rid); if(!r||!r.plan) return null; var L=tbLink(b,r,tbPlanIdx()); return L?{r:r,ds:L.ds,bid:L.bid,b:L.b,free:!!L.free}:null; }
  /* після дії ядра: справа могла піти у Вхідні (kind 't', нова справа) — рядок тепер тримається за неї */
  function tbFollow(lk,r,dsNow){ if(!r||!r.ok) return; if(r.kind==='t'&&typeof r.key==='string'&&r.key) lk.r.plan={ds:'', bid:r.key}; else if(dsNow) lk.r.plan.ds=dsNow; }
  function tbToast(t){ try{ if(typeof window.__flowToast==='function') window.__flowToast(t); }catch(_){} }
  function tbCore(id,inp){ if(!window.Core||typeof window.Core.run!=='function') return Promise.resolve({ok:false}); return window.Core.run(id,inp).catch(function(){ return {ok:false}; }); }
  /* дія ядра деінде («Повернути» в тості, галочка в Планері поруч на ноутбуці) — перемалювати таблиці зі звʼязками,
     але не посеред введення в клітинку */
  document.addEventListener('flowcorechange',function(){
    if(!editor.querySelector('.tb-tr.lk-on,.tb-tr.lk-off')) return;
    var a=document.activeElement; if(a&&a.closest&&a.closest('.tb')&&a.matches('[contenteditable],input')) return;
    setTimeout(function(){ try{ render(); }catch(_){} },0);
  });
  editor.addEventListener('input',function(e){
    var c=e.target.closest&&e.target.closest('[data-tc]');
    if(c){ var p=c.dataset.tc.split('|'), b=tbLoc(p[0]); if(!b) return; var o=tbCellObj(b,p[1]); if(!o) return;
      var v=c.textContent.slice(0,500); if(v.trim()) o[p[2]]=v; else delete o[p[2]]; save();
      /* «↗» уже стоїть поруч — тримаємо її адресу свіжою, інакше одразу після правки вона відкрила б стару; зникла адреса — зникає й кнопка */
      var ga=c.parentElement&&c.parentElement.querySelector('.tb-go');
      if(ga){ var gu=tbCellUrl(v), gh=gu?tbUrlHost(gu):''; if(gu){ ga.setAttribute('href',gu); ga.setAttribute('title',gh); ga.setAttribute('aria-label','Відкрити '+gh); } else ga.remove(); }
      return; }
    var n=e.target.closest&&e.target.closest('[data-tname]');
    if(n){ var bn=tbLoc(n.dataset.tname); if(bn){ bn.title=n.textContent.slice(0,80); save(); } }
  });
  /* вийшов з клітинки (і не перейшов в іншу клітинку таблиці) — перемалювати, щоб оновився рядок «Разом» */
  editor.addEventListener('focusout',function(e){
    /* «.tb-go»: у Chrome фокус після тапу лишається на «↗» — коли він піде з таблиці, теж перемалювати, інакше «Разом» лишився б старим */
    if(!(e.target.closest&&e.target.closest('[data-tc],.tb-go'))) return;
    /* фокус лишився в таблиці (інша клітинка, дата, назва) — не перемальовуємо, щоб не зірвати введення */
    setTimeout(function(){ var a=document.activeElement; if(a&&a.closest&&a.closest('.tb')) return;
      /* щойно натиснули «↗» (Safari не дає посиланню фокус) — не міняємо кнопку під пальцем, перемалюємо трохи згодом */
      if(Date.now()-tbGoAt<800){ setTimeout(function(){ var a2=document.activeElement; if(a2&&a2.closest&&a2.closest('.tb')) return; render(); },900); return; }
      render(); },60);
  });
  var tbGoAt=0;
  editor.addEventListener('pointerdown',function(e){ if(e.target.closest&&e.target.closest('.tb-go')) tbGoAt=Date.now(); },true);
  editor.addEventListener('keydown',function(e){
    var c=e.target.closest&&e.target.closest('[data-tc],[data-tname]'); if(!c) return;
    if(e.key==='Enter'){ e.preventDefault(); c.blur(); }   /* Enter у клітинці — не новий блок, а кінець правки */
  });
  editor.addEventListener('change',function(e){
    var d=e.target.closest&&e.target.closest('[data-tdate]'); if(!d) return;
    var p=d.dataset.tdate.split('|'), b=tbLoc(p[0]); if(!b) return; var o=tbCellObj(b,p[1]); if(!o) return;
    var v=/^\d{4}-\d{2}-\d{2}$/.test(d.value)?d.value:'';
    var lk=tbLinked(b,p[1]);
    if(lk){   // дата привʼязаного рядка — це день блоку в Планері: переносимо блок через ядро
      if(lk.free&&!lk.ds){ tbSetUndo(o,p[2],v); save(); render(); return; }   // справа у Вхідних без дати — дата лише в таблиці
      if(!v||v===lk.ds){ if(!v) tbToast('Рядок стоїть у Планері — дату не прибрати, лише змінити'); render(); return; }
      tbCore('plan.edit',{ds:lk.ds, blockId:lk.bid, toDs:v}).then(function(r){ if(r&&r.ok){ tbFollow(lk,r,v); o[p[2]]=v; save(); } render(); }); return; }
    tbSetUndo(o,p[2],v); save(); render();
  });
  editor.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-tcheck],[data-tstat],[data-taddrow],[data-taddcol],[data-trowdel],[data-tbcol],[data-tcfg],[data-tmon],[data-tview],[data-taddst],[data-tcalday],[data-taddtype],[data-ttime],[data-tlink],[data-tlkgo],[data-tcalopen],[data-tcalsc]'); if(!t) return;
    e.preventDefault(); e.stopPropagation();
    var ds=t.dataset;
    if(ds.tcheck||ds.tstat){ var p=(ds.tcheck||ds.tstat).split('|'), b=tbLoc(p[0]); if(!b) return; var o=tbCellObj(b,p[1]); if(!o) return;
      if(ds.tcheck) tbSetUndo(o,p[2],!o[p[2]]);
      else {
        var lk=tbLinked(b,p[1]), cur=lk?(lk.b.done?'Готово':(o[p[2]]==='Готово'?'Заплановано':o[p[2]])):o[p[2]];
        var i=TB_ST.indexOf(cur), nx=i>=TB_ST.length-1?'':TB_ST[i+1];
        if(lk&&(nx==='Готово')!==!!lk.b.done){   // «Готово» привʼязаного рядка = галочка блоку в Планері
          var col=p[2]; tbCore('plan.done',{ds:lk.ds||ymdLocal(), blockId:lk.bid, done:nx==='Готово'}).then(function(r){ if(r&&r.ok){ if(nx) o[col]=nx; else delete o[col]; save(); } render(); }); return; }
        tbSetUndo(o,p[2],nx); }
      save(); render(); return; }
    if(ds.tcalopen){ var po=ds.tcalopen.split('|'); if(!/^\d{4}-\d{2}-\d{2}$/.test(po[1]||'')) return;   // лише показ: нічого не пише
      tbCalOpen[po[0]]=tbCalOpen[po[0]]===po[1]?'':po[1]; render();
      setTimeout(function(){ var el=editor.querySelector('[data-tbl="'+(window.CSS&&CSS.escape?CSS.escape(po[0]):po[0].replace(/[^\w-]/g,''))+'"] .tl-day'); if(el&&el.scrollIntoView) el.scrollIntoView({block:'nearest'}); },30); return; }
    if(ds.tcalsc){ var pc=ds.tcalsc.split('|'), bc=tbLoc(pc[0]); if(!bc||['folder','all'].indexOf(pc[1])<0) return;
      var oc=bc.calScope, nc=pc[1]==='all'?'all':undefined; if((oc||undefined)===nc) return;
      if(nc) bc.calScope=nc; else delete bc.calScope;
      pushOp(function(){ if(oc) bc.calScope=oc; else delete bc.calScope; },function(){ if(nc) bc.calScope=nc; else delete bc.calScope; });
      save(); render(); return; }
    if(ds.ttime){ var pq=ds.ttime.split('|'); tbTimeSheet(pq[0],pq[1],pq[2]); return; }
    if(ds.tlkgo){ if(!/^\d{4}-\d{2}-\d{2}$/.test(ds.tlkgo)) return; try{ plData().selDate=ds.tlkgo; if(typeof goPlanner==='function') goPlanner(true); }catch(_){} return; }
    if(ds.tlink){ var pl=ds.tlink.split('|'), bl=tbLoc(pl[0]); if(!bl) return; var rr=tbRowReal(bl,pl[1]); if(!rr) return;
      var cl=tbCols(bl), tcl=tbTitleCol(cl), dcl=cl.find(function(c){ return c.ty==='date'; }), mcl=cl.find(function(c){ return c.ty==='time'; });
      var nm=tcl?String(rr.c[tcl.id]||'').trim():'', dd=dcl?String(rr.c[dcl.id]||''):'', tm=mcl?tbTime(rr.c[mcl.id]):null, fk=tbFolder();
      if(!nm){ tbToast('Спершу впиши назву в першу текстову колонку'); return; }
      if(!tm||!/^\d{4}-\d{2}-\d{2}$/.test(dd)) return;
      if(!fk){ tbToast('Таблиця не в папці — Планер не знає, куди її привʼязати'); return; }
      t.disabled=true;
      tbCore('plan.add',{t:nm.slice(0,80), ds:dd, h:tm.h, endH:tm.endH, row:{fk:fk, tid:String(bl.id), rid:String(rr.id)}}).then(function(r){
        if(r&&r.ok&&typeof r.key==='string'){ rr.plan=r.kind==='t'?{ds:'', bid:r.key}:{ds:dd, bid:r.key}; save(); }
        render(); });
      return; }
    if(ds.taddrow){ var b2=tbLoc(ds.taddrow); if(!b2) return; if(!Array.isArray(b2.rows)) b2.rows=[]; if(b2.rows.length>=TB_MAXR) return;
      var row={id:tbId('r'),c:{}}, arr=b2.rows; arr.push(row);
      pushOp(function(){ var i=arr.indexOf(row); if(i>=0) arr.splice(i,1); },function(){ if(arr.indexOf(row)<0) arr.push(row); });
      save(); render(); return; }
    if(ds.trowdel){ var p2=ds.trowdel.split('|'), b3=tbLoc(p2[0]); if(!b3||!Array.isArray(b3.rows)) return;
      var arr3=b3.rows, idx=arr3.findIndex(function(x){ return x&&String(x.id)===p2[1]; }); if(idx<0) return;
      var gone=arr3.splice(idx,1)[0];
      pushOp(function(){ if(arr3.indexOf(gone)<0) arr3.splice(Math.min(idx,arr3.length),0,gone); },function(){ var j=arr3.indexOf(gone); if(j>=0) arr3.splice(j,1); });
      save(); render(); tbToast(gone&&gone.plan?'Рядок видалено — блок у Планері лишився':'Рядок видалено — «Скасувати» вгорі поверне'); return; }
    if(ds.tview){ var pv=ds.tview.split('|'), bv=tbLoc(pv[0]); if(!bv) return; if(['table','board','cal'].indexOf(pv[1])<0) return; var ov=bv.view, nv=pv[1]==='table'?undefined:pv[1];
      if(nv) bv.view=nv; else delete bv.view;
      pushOp(function(){ if(ov) bv.view=ov; else delete bv.view; },function(){ if(nv) bv.view=nv; else delete bv.view; });
      save(); render(); return; }
    if(ds.taddst||ds.tcalday){ var pa=(ds.taddst||ds.tcalday).split('|'), ba=tbLoc(pa[0]); if(!ba||ba.mode==='days') return; if(!Array.isArray(ba.rows)) ba.rows=[];
      if(ba.rows.length>=TB_MAXR) return;
      var colOk=tbCols(ba).some(function(c){ return c.id===pa[1]&&c.ty===(ds.tcalday?'date':'status'); }); if(!colOk) return;
      var val=ds.tcalday?(/^\d{4}-\d{2}-\d{2}$/.test(pa[2])?pa[2]:''):(TB_ST.indexOf(pa[2])>=0?pa[2]:''); if(!val) return;
      var nr={id:tbId('r'),c:{}}; nr.c[pa[1]]=val; var arr4=ba.rows; arr4.push(nr);
      pushOp(function(){ var i=arr4.indexOf(nr); if(i>=0) arr4.splice(i,1); },function(){ if(arr4.indexOf(nr)<0) arr4.push(nr); });
      save(); render(); try{ if(typeof window.__flowToast==='function') window.__flowToast(ds.tcalday?'Рядок на '+(+val.slice(8))+' число додано — назву впиши в «Таблиці»':'Картку додано — назву впиши в «Таблиці»'); }catch(_){} return; }
    if(ds.taddtype){ var pt=ds.taddtype.split('|'), bt=tbLoc(pt[0]); if(!bt||!tbHasTy(pt[1])) return; if(!Array.isArray(bt.cols)) bt.cols=[]; if(tbCols(bt).length>=TB_MAXC) return;
      var ncol={id:tbId('c'),t:TB_TY[pt[1]][0],ty:pt[1]}, arr5=bt.cols; arr5.push(ncol);
      pushOp(function(){ var i=arr5.indexOf(ncol); if(i>=0) arr5.splice(i,1); },function(){ if(arr5.indexOf(ncol)<0) arr5.push(ncol); });
      save(); render(); return; }
    if(ds.taddcol){ tbColSheet(ds.taddcol,''); return; }
    if(ds.tbcol){ var p3=ds.tbcol.split('|'); tbColSheet(p3[0],p3[1]); return; }
    if(ds.tcfg){ tbCfgSheet(ds.tcfg); return; }
    if(ds.tmon){ var p4=ds.tmon.split('|'), b4=tbLoc(p4[0]); if(!b4) return; var ym=tbYm(b4), y=+ym.slice(0,4), m=+ym.slice(5,7)+(+p4[1]||0);
      if(m<1){ m=12; y--; } if(m>12){ m=1; y++; } b4.ym=y+'-'+(m<10?'0':'')+m; save(); render(); return; }
  });
  // клітинка «Час»: початок і кінець кроком 15 хв; у привʼязаного рядка — переносить блок у Планері (plan.edit)
  function tbTimeSheet(bid,rid,cid){
    var b=tbLoc(bid); if(!b) return; var o=tbCellObj(b,rid); if(!o) return;
    var lk=tbLinked(b,rid); if(lk&&lk.free){ tbToast('Справа у Вхідних — постав її на час у Планері'); return; }
    var cur=lk?{h:+lk.b.h, endH:(typeof plBlockEnd==='function'?plBlockEnd(lk.b):+lk.b.endH)}:tbTime(o[cid]);
    var ov=document.createElement('div'); ov.className='pgask-ov';
    ov.innerHTML='<div class="pgask cond-card tbsheet"><div class="pgask-t">Час</div>'
      +'<div class="tbs-tm"><label>Початок<input type="time" step="900" id="tbTmA" value="'+(cur?tbHM(cur.h):'')+'"></label>'
      +'<label>Кінець<input type="time" step="900" id="tbTmB" value="'+(cur?tbHM(cur.endH===24?23.75:cur.endH):'')+'"></label></div>'
      +(lk?'<small class="pglay-hint">Рядок стоїть у Планері — новий час переставить і блок там.</small>':'<small class="pglay-hint">Крок — 15 хвилин, як у Планері.</small>')
      +(cur&&!lk?'<button class="tbs-del" data-tmclr>Прибрати час</button>':'')
      +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div></div>';
    var close=function(){ ov.remove(); };
    ov.onclick=function(e){ if(e.target===ov) close(); };
    ov.querySelector('.c').onclick=close;
    var clr=ov.querySelector('[data-tmclr]'); if(clr) clr.onclick=function(){ close(); tbSetUndo(o,cid,''); save(); render(); };
    ov.querySelector('.ok').onclick=function(){
      var a=plHMtoDec(ov.querySelector('#tbTmA').value), e=plHMtoDec(ov.querySelector('#tbTmB').value);
      if(a!=null&&e===0&&a>0) e=24;   // кінець «00:00» — до півночі
      if(a!=null&&(e==null||e<=a)) e=Math.min(24,a+1);   // без кінця чи кінець раніше — година, як у Планері
      var tm=a==null?null:tbTime(tbTimeTxt(a,e));
      if(!tm){ tbToast('Час — від 00:00 до 24:00 кроком 15 хвилин'); return; }
      close(); var txt=tbTimeTxt(tm.h,tm.endH);
      if(lk){ tbCore('plan.edit',{ds:lk.ds, blockId:lk.bid, h:tm.h, endH:tm.endH}).then(function(r){ if(r&&r.ok){ tbFollow(lk,r,''); o[cid]=txt; save(); } render(); }); return; }
      tbSetUndo(o,cid,txt); save(); render(); };
    document.body.appendChild(ov);
  }
  // колонка: назва + тип; нова — додається в кінець; видалити — зі «Скасувати»
  function tbColSheet(bid,cid){
    var b=tbLoc(bid); if(!b) return; var col=cid?tbCols(b).find(function(c){ return c.id===cid; }):null;
    var ty=col&&tbHasTy(col.ty)?col.ty:'text';
    var ov=document.createElement('div'); ov.className='pgask-ov';
    var draw=function(){
      ov.innerHTML='<div class="pgask cond-card tbsheet"><div class="pgask-t">'+(col?'Колонка':'Нова колонка')+'</div>'
        +'<input class="tbs-in" id="tbColT" maxlength="40" placeholder="Назва колонки" value="'+esc(col?col.t:'')+'">'
        +'<div class="cond-lbl">Тип</div><div class="tbs-ty">'+Object.keys(TB_TY).map(function(k){ return '<button data-tty="'+k+'" class="'+(k===ty?'on':'')+'"><i>'+TB_TY[k][1]+'</i>'+TB_TY[k][0]+'</button>'; }).join('')+'</div>'
        +(ty==='time'?'<small class="pglay-hint">Час події, напр. 20:00–21:00. Коли в рядку є дата й час, зʼявиться кнопка «🔗 У Планер».</small>':'')
        +(ty==='plan'?'<small class="pglay-hint">Хвилини виконаних блоків цієї папки за дату рядка — рахуються з Планера самі.'+(b.mode==='days'?'':' Потрібна колонка «Дата».')+'</small>':'')
        +(col?'<button class="tbs-del" data-tcoldel>Видалити колонку</button>':'')
        +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div></div>';
      ov.querySelectorAll('[data-tty]').forEach(function(x){ x.onclick=function(){ var tv=ov.querySelector('#tbColT').value; ty=x.dataset.tty; draw(); ov.querySelector('#tbColT').value=tv; }; });
      ov.querySelector('.c').onclick=function(){ ov.remove(); };
      var dl=ov.querySelector('[data-tcoldel]'); if(dl) dl.onclick=function(){
        var arr=b.cols, i=arr.indexOf(col); if(i<0){ ov.remove(); return; } arr.splice(i,1);
        pushOp(function(){ if(arr.indexOf(col)<0) arr.splice(Math.min(i,arr.length),0,col); },function(){ var j=arr.indexOf(col); if(j>=0) arr.splice(j,1); });
        ov.remove(); save(); render(); };
      ov.querySelector('.ok').onclick=function(){
        var t=String(ov.querySelector('#tbColT').value||'').trim().slice(0,40)||TB_TY[ty][0];
        if(col){ var ot=col.t, oty=col.ty; col.t=t; col.ty=ty; pushOp(function(){ col.t=ot; col.ty=oty; },function(){ col.t=t; col.ty=ty; }); }
        else { if(!Array.isArray(b.cols)) b.cols=[]; if(tbCols(b).length>=TB_MAXC){ ov.remove(); return; } var nc={id:tbId('c'),t:t,ty:ty}, arr2=b.cols; arr2.push(nc);
          pushOp(function(){ var j=arr2.indexOf(nc); if(j>=0) arr2.splice(j,1); },function(){ if(arr2.indexOf(nc)<0) arr2.push(nc); }); }
        ov.remove(); save(); render(); };
    };
    ov.onclick=function(e){ if(e.target===ov) ov.remove(); };
    draw(); document.body.appendChild(ov);
  }
  // ⚙ таблиці: режим рядків (вільні / дні місяця) і колонка графіка
  function tbCfgSheet(bid){
    var b=tbLoc(bid); if(!b) return; var mode=b.mode==='days'?'days':'free', ch=b.chart||'';
    var nums=tbCols(b).filter(function(c){ return c.ty==='num'||c.ty==='plan'; });
    var ov=document.createElement('div'); ov.className='pgask-ov';
    var draw=function(){
      ov.innerHTML='<div class="pgask cond-card tbsheet"><div class="pgask-t">Таблиця</div>'
        +'<div class="cond-lbl">Рядки</div><div class="tbs-ty two"><button data-tmode="free" class="'+(mode==='free'?'on':'')+'"><i>☰</i>Вільні рядки</button><button data-tmode="days" class="'+(mode==='days'?'on':'')+'"><i>📅</i>Дні місяця</button></div>'
        +'<small class="pglay-hint">«Дні місяця» — рядок на кожен день, зверху графік. Вільні рядки при цьому не губляться — повернешся, вони на місці.</small>'
        +(mode==='days'&&nums.length?'<div class="cond-lbl">Графік</div><div class="tbs-ty">'+nums.map(function(c){ return '<button data-tch="'+esc(c.id)+'" class="'+((ch||nums[0].id)===c.id?'on':'')+'"><i>'+TB_TY[c.ty][1]+'</i><span data-i18n-skip="1">'+esc(c.t)+'</span></button>'; }).join('')+'</div>':'')
        +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div></div>';
      ov.querySelectorAll('[data-tmode]').forEach(function(x){ x.onclick=function(){ mode=x.dataset.tmode; draw(); }; });
      ov.querySelectorAll('[data-tch]').forEach(function(x){ x.onclick=function(){ ch=x.dataset.tch; draw(); }; });
      ov.querySelector('.c').onclick=function(){ ov.remove(); };
      ov.querySelector('.ok').onclick=function(){
        var om=b.mode, oc=b.chart;
        if(mode==='days') b.mode='days'; else delete b.mode; if(ch) b.chart=ch;
        var nm=b.mode, nc=b.chart;
        pushOp(function(){ if(om) b.mode=om; else delete b.mode; if(oc) b.chart=oc; else delete b.chart; },function(){ if(nm) b.mode=nm; else delete b.mode; if(nc) b.chart=nc; else delete b.chart; });
        ov.remove(); save(); render(); };
    };
    ov.onclick=function(e){ if(e.target===ov) ov.remove(); };
    draw(); document.body.appendChild(ov);
  }
