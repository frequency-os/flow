  /* ═══ PREMIUM PACK V1 · збереження текстів, pgAsk, тікер фокуса ═══ */
  editor.addEventListener('focusout',function(e){
    var pr=e.target.closest&&e.target.closest('[data-pgprtxt]');
    if(pr){var lp=locate(pr.dataset.pgprtxt);
      if(lp){lp.block.ptext=pr.textContent;save();
        var w=pr.closest('.pgpr'),ln=w&&w.querySelector('.pgpr-len');
        if(ln)ln.textContent=pr.textContent.length? pr.textContent.length+' зн.':'';}return;}
    var lnt=e.target.closest&&e.target.closest('[data-pglknote]');
    if(lnt){var lnl=locate(lnt.dataset.pglknote);
      if(lnl){var nv=lnt.textContent.replace(/\s+$/,'');
        if(nv) lnl.block.note=nv; else delete lnl.block.note;   /* порожню нотатку прибираємо — знову «＋ Нотатка» */
        save(); if(!nv) render();}return;}
    var tt=e.target.closest&&e.target.closest('[data-pgtabtxt]');
    if(tt){var t0=tt.dataset.pgtabtxt.split('|');var l=locate(t0[0]);
      if(l&&l.block.tabs&&l.block.tabs[t0[1]]){l.block.tabs[t0[1]].text=tt.textContent;save();}return;}
    var at=e.target.closest&&e.target.closest('[data-pgacctxt]');
    if(at){var a0=at.dataset.pgacctxt.split('|');var l2=locate(a0[0]);
      if(l2&&l2.block.secs&&l2.block.secs[a0[1]]){l2.block.secs[a0[1]].text=at.textContent;save();}return;}
  });
  function pgAsk(title, ph, val, cb){
    var ov=document.createElement('div'); ov.className='pgask-ov';
    ov.innerHTML='<div class="pgask"><div class="pgask-t">'+esc(title)+'</div>'
      +'<input class="pgask-in" placeholder="'+esc(ph||'')+'" value="'+esc(val||'')+'">'
      +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Готово</button></div></div>';
    document.body.appendChild(ov);
    var inp=ov.querySelector('.pgask-in'); setTimeout(function(){inp.focus();},60);
    var close=function(){ov.remove();};
    ov.querySelector('.c').onclick=close;
    ov.addEventListener('click',function(ev){if(ev.target===ov)close();});
    var ok=function(){var v=inp.value.trim();close();if(v)cb(v);};
    ov.querySelector('.ok').onclick=ok;
    inp.onkeydown=function(ev){if(ev.key==='Enter')ok();};
  }
  /* ── редактор умови показу блока (SPECblocksv2 §5.3) ── */
  function openCondSheet(blockId){
    var loc=locate(blockId); if(!loc)return;
    var b=loc.block, c=b.cond||{on:false,days:[],deadline:'',deadlineN:7,metric:null};
    var WD=['Пн','Вт','Ср','Чт','Пт','Сб','Нд'];
    var selDays=(c.days||[]).slice();
    var ov=document.createElement('div'); ov.className='pgask-ov';
    var daysHtml=WD.map(function(w,i){return '<button class="cond-day'+(selDays.indexOf(i)>-1?' on':'')+'" data-cd="'+i+'">'+w+'</button>';}).join('');
    ov.innerHTML='<div class="pgask cond-card">'
      +'<div class="pgask-t">Умова показу</div>'
      +'<label class="cond-onrow"><input type="checkbox" id="condOnChk"'+(c.on?' checked':'')+'> Умова активна</label>'
      +'<div class="cond-lbl">День тижня (нічого — будь-який)</div>'
      +'<div class="cond-days">'+daysHtml+'</div>'
      +'<div class="cond-lbl">Дедлайн — показати коли лишилось ≤ N днів</div>'
      +'<div class="cond-row"><input type="date" class="cond-inp" id="condDate" value="'+esc(c.deadline||'')+'">'
      +'<input type="number" class="cond-inp cond-n" id="condN" min="1" placeholder="днів" value="'+(c.deadlineN||7)+'"></div>'
      +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div>'
      +'</div>';
    document.body.appendChild(ov);
    ov.querySelectorAll('.cond-day').forEach(function(btn){
      btn.onclick=function(){
        var d=+btn.dataset.cd, i=selDays.indexOf(d);
        if(i>-1) selDays.splice(i,1); else selDays.push(d);
        btn.classList.toggle('on');
      };
    });
    var close=function(){ov.remove();};
    ov.querySelector('.c').onclick=close;
    ov.addEventListener('click',function(ev){if(ev.target===ov)close();});
    ov.querySelector('.ok').onclick=function(){
      var l=locate(blockId); if(!l){close();return;}
      var onChk=ov.querySelector('#condOnChk').checked;
      var dateV=ov.querySelector('#condDate').value;
      var nV=+ov.querySelector('#condN').value||7;
      var newCond={on:onChk,days:selDays,deadline:dateV||'',deadlineN:nV,metric:null};
      var before=l.block.cond?JSON.parse(JSON.stringify(l.block.cond)):null;
      l.block.cond=newCond;
      pushOp(
        function(){var l2=locate(blockId);if(l2)l2.block.cond=before;},
        function(){var l3=locate(blockId);if(l3)l3.block.cond=JSON.parse(JSON.stringify(newCond));}
      );
      save();close();render();
    };
  }
  /* ── редактор стилю заголовка: шрифт / колір / контур / виділення ── */
  /* ── «Розташування й колонки» (10.10.2026, макет «Шторка блоку»): ліворуч / по центру / праворуч / вся ширина,
     ширина 1/3 · 1/2 · 2/3 · вся, колонки 1 · 2 · 3 («поставити поруч» — той самий ряд колонок, що й перетягування вбік).
     Блок зберігає лише b.al ('c'|'r') і b.bw (33|50|67) — за замовчуванням полів нема. Усе відкочується «Скасувати». ── */
  var PG_BW={33:'1/3',50:'1/2',67:'2/3',100:'Вся'};
  function pgEmptyBlock(x){ return x&&x.type==='note'&&!String(txtOf(x)||'').trim()&&!(x.children&&x.children.length); }
  function pgRowOf(id){
    var loc=locate(id); if(!loc||!loc.parent||loc.parent.type!=='col') return null;
    var colLoc=locate(loc.parent.id); if(!colLoc||!colLoc.parent||colLoc.parent.type!=='row') return null;
    return {loc:loc, col:loc.parent, row:colLoc.parent};
  }
  function pgSetCols(id,n){
    var loc=locate(id); if(!loc) return; var b=loc.block, r=pgRowOf(id);
    var emptyCol=function(){ return {id:uid(),type:'col',width:1,children:[{id:uid(),type:'note',text:''}]}; };
    if(!r){
      if(n<=1) return;
      var cols=[{id:uid(),type:'col',width:1,children:[b]}]; for(var i=1;i<n;i++) cols.push(emptyCol());
      equalizeWidths(cols); loc.arr.splice(loc.idx,1,{id:uid(),type:'row',children:cols}); return;
    }
    var row=r.row, cur=row.children.length, isEmptyCol=function(c){ return !(c.children||[]).some(function(x){ return !pgEmptyBlock(x); }); };
    if(n>cur){ for(var j=cur;j<n;j++) row.children.push(emptyCol()); equalizeWidths(row.children); return; }
    if(n===cur) return;
    if(n<=1){
      /* винести блок з ряду перед ним; порожні колонки прибрати; лишилась одна — ряд розгорнути */
      r.col.children.splice(r.loc.idx,1);
      var rowLoc=locate(row.id); if(!rowLoc) return;
      rowLoc.arr.splice(rowLoc.idx,0,b);
      for(var q=row.children.length-1;q>=0;q--){ if(isEmptyCol(row.children[q])) row.children.splice(q,1); }   /* на місці — масив той самий (відкат тримає посилання) */
      var rl=locate(row.id); if(!rl) return;
      if(!row.children.length) rl.arr.splice(rl.idx,1);
      else if(row.children.length===1){ var kids=row.children[0].children||[]; rl.arr.splice.apply(rl.arr,[rl.idx,1].concat(kids)); }
      else equalizeWidths(row.children);
      return;
    }
    /* менше колонок: прибираємо з кінця лише порожні (з текстом не чіпаємо) */
    for(var k=row.children.length-1;k>=0&&row.children.length>n;k--){ if(row.children[k]!==r.col&&isEmptyCol(row.children[k])) row.children.splice(k,1); }
    equalizeWidths(row.children);
    if(row.children.length>n) plToastSafe('Колонки з текстом лишились — прибери їх вручну');
  }
  function plToastSafe(m){ try{ if(typeof window.__flowToast==='function') window.__flowToast(m); }catch(_){} }
  function openLayoutSheet(blockId){
    var loc=locate(blockId); if(!loc) return; var b=loc.block, r=pgRowOf(blockId);
    var al=b.al==='c'||b.al==='r'?b.al:'l', bw=PG_BW[b.bw]?+b.bw:100, cols=r?r.row.children.length:1;
    var pos=[['l','Ліворуч','▮▯▯'],['c','По центру','▯▮▯'],['r','Праворуч','▯▯▮'],['full','Вся ширина','▮▮▮']];
    var ov=document.createElement('div'); ov.className='pgask-ov';
    var draw=function(){
      var fullOn=bw===100;
      ov.innerHTML='<div class="pgask cond-card pglay">'
        +'<div class="pgask-t">Розташування й колонки</div>'
        +'<div class="cond-lbl">Розташування</div><div class="pglay-g4">'+pos.map(function(p){ var on=p[0]==='full'?fullOn:(!fullOn&&al===p[0]); return '<button data-lay="'+p[0]+'" class="'+(on?'on':'')+'"><i>'+p[2]+'</i><span>'+p[1]+'</span></button>'; }).join('')+'</div>'
        +'<div class="cond-lbl">Ширина</div><div class="pglay-g4">'+[33,50,67,100].map(function(w){ return '<button data-bw="'+w+'" class="'+(bw===w?'on':'')+'"><b>'+PG_BW[w]+'</b></button>'; }).join('')+'</div>'
        +'<div class="cond-lbl">Колонки — поставити поруч</div><div class="pglay-g3">'+[1,2,3].map(function(n){ return '<button data-cols="'+n+'" class="'+(cols===n?'on':'')+'"><i>'+new Array(n+1).join('▮')+'</i><span>'+n+'</span></button>'; }).join('')+'</div>'
        +'<small class="pglay-hint">'+(cols>1?'Блок стоїть у ряді з '+cols+' колонок. Порожні колонки — для нових блоків.':'Більше колонок — поруч зʼявляться порожні місця для блоків.')+'</small>'
        +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div></div>';
      ov.querySelectorAll('[data-lay]').forEach(function(x){ x.onclick=function(){ var v=x.dataset.lay; if(v==='full'){ bw=100; al='l'; } else { al=v; if(bw===100) bw=50; } draw(); }; });
      ov.querySelectorAll('[data-bw]').forEach(function(x){ x.onclick=function(){ bw=+x.dataset.bw; draw(); }; });
      ov.querySelectorAll('[data-cols]').forEach(function(x){ x.onclick=function(){ cols=+x.dataset.cols; draw(); }; });
      ov.querySelector('.c').onclick=function(){ ov.remove(); };
      ov.querySelector('.ok').onclick=function(){
        var q=locate(blockId); if(!q){ ov.remove(); return; }
        /* відкат тримає ПОСИЛАННЯ на ті самі масиви й блоки (не JSON-копії): текст, набраний після, не зникає,
           а старші записи «Скасувати» бачать ті самі обʼєкти */
        var blk=q.block, r2=pgRowOf(blockId), arrs=[q.arr];
        if(r2){ arrs.push(r2.row.children, r2.col.children); var rl0=locate(r2.row.id); if(rl0) arrs.push(rl0.arr); }
        var shot=function(){ return {lists:arrs.map(function(a){ return a.slice(); }), widths:r2?r2.row.children.map(function(c){ return [c,c.width]; }):[], al:blk.al, bw:blk.bw}; };
        var apply=function(st){ arrs.forEach(function(a,i){ a.length=0; Array.prototype.push.apply(a,st.lists[i]); }); st.widths.forEach(function(w){ w[0].width=w[1]; });
          if(st.bw===undefined) delete blk.bw; else blk.bw=st.bw; if(st.al===undefined) delete blk.al; else blk.al=st.al; };
        var before=shot();
        if(bw<100){ blk.bw=bw; if(al==='l') delete blk.al; else blk.al=al; } else { delete blk.bw; delete blk.al; }
        var curCols=r2?r2.row.children.length:1;
        if(cols!==curCols) pgSetCols(blockId,cols);
        var after=shot();
        /* якщо в колонках, які створила ця дія, людина вже щось написала — відкат їх не прибирає (текст не губимо) */
        var reach=function(st){ var out=[]; var walk=function(x){ if(!x||out.indexOf(x)>=0) return; out.push(x); (x.children||[]).forEach(walk); }; st.lists.forEach(function(l){ l.forEach(walk); }); return out; };
        var had=reach(before);
        pushOp(function(){
          var lost=reach(shot()).filter(function(x){ return had.indexOf(x)<0&&x.type!=='row'&&x.type!=='col'&&!pgEmptyBlock(x); });
          if(lost.length){ plToastSafe('Після цієї зміни тут уже є новий текст — лишаю як є, прибери вручну'); return false; }
          apply(before); },function(){
          /* повтор так само: не прибираємо блоки з текстом, яких не було в стані «після» */
          var had2=reach(after), lost2=reach(shot()).filter(function(x){ return had2.indexOf(x)<0&&x.type!=='row'&&x.type!=='col'&&!pgEmptyBlock(x); });
          if(lost2.length){ plToastSafe('Тут уже є новий текст — повтор пропускаю'); return false; }
          apply(after); });
        ov.remove(); save(); render();
      };
    };
    ov.onclick=function(e){ if(e.target===ov) ov.remove(); };
    draw(); document.body.appendChild(ov);
  }
  function openHeadingStyleSheet(blockId){
    var loc=locate(blockId); if(!loc)return;
    var b=loc.block;
    if(b.type!=='h1'&&b.type!=='h2'&&b.type!=='h3')return;
    var fonts=[['def','Звичайний',''],['serif','Класика',PGH_FONTS.serif],['script','Підпис',PGH_FONTS.script],['mono','Код',PGH_FONTS.mono]];
    var colors=['','#f3f5f8','#ff6b9d','#34c77b','#f0b429','#6a7dff','#c77dff','#4ecdc4'];
    var selFont=b.hfont||'def', selClr=b.hclr||'';
    var ov=document.createElement('div'); ov.className='pgask-ov';
    var fontHtml=fonts.map(function(f){return '<button class="hstyle-font'+(selFont===f[0]?' on':'')+'" data-hf="'+f[0]+'" style="'+(f[2]?'font-family:'+f[2]+';':'')+'">'+f[1]+'</button>';}).join('');
    var colorHtml=colors.map(function(c){return '<button class="hstyle-clr'+(selClr===c?' on':'')+'" data-hc="'+c+'" style="background:'+(c||'var(--pg-field)')+'">'+(c?'':'✕')+'</button>';}).join('');
    ov.innerHTML='<div class="pgask cond-card">'
      +'<div class="pgask-t">Стиль заголовка</div>'
      +'<div class="cond-lbl">Шрифт</div>'
      +'<div class="hstyle-fonts">'+fontHtml+'</div>'
      +'<div class="cond-lbl">Колір</div>'
      +'<div class="hstyle-clrs">'+colorHtml+'</div>'
      +'<label class="cond-onrow"><input type="checkbox" id="hOutChk"'+(b.hout?' checked':'')+'> Контур (порожні літери)</label>'
      +'<label class="cond-onrow"><input type="checkbox" id="hHlChk"'+(b.hhl?' checked':'')+'> Виділення тлом</label>'
      +'<div class="pgask-b"><button class="c">Скасувати</button><button class="ok">Зберегти</button></div>'
      +'</div>';
    document.body.appendChild(ov);
    ov.querySelectorAll('.hstyle-font').forEach(function(btn){
      btn.onclick=function(){ selFont=btn.dataset.hf; ov.querySelectorAll('.hstyle-font').forEach(function(x){x.classList.toggle('on',x===btn);}); };
    });
    ov.querySelectorAll('.hstyle-clr').forEach(function(btn){
      btn.onclick=function(){ selClr=btn.dataset.hc; ov.querySelectorAll('.hstyle-clr').forEach(function(x){x.classList.toggle('on',x===btn);}); };
    });
    var close=function(){ov.remove();};
    ov.querySelector('.c').onclick=close;
    ov.addEventListener('click',function(ev){if(ev.target===ov)close();});
    ov.querySelector('.ok').onclick=function(){
      var l=locate(blockId); if(!l){close();return;}
      var before={hfont:l.block.hfont,hclr:l.block.hclr,hout:l.block.hout,hhl:l.block.hhl};
      l.block.hfont=selFont; l.block.hclr=selClr;
      l.block.hout=ov.querySelector('#hOutChk').checked;
      l.block.hhl=ov.querySelector('#hHlChk').checked;
      var after={hfont:l.block.hfont,hclr:l.block.hclr,hout:l.block.hout,hhl:l.block.hhl};
      pushOp(
        function(){var l2=locate(blockId);if(l2)Object.assign(l2.block,before);},
        function(){var l3=locate(blockId);if(l3)Object.assign(l3.block,after);}
      );
      save();close();render();
    };
  }
  if(!window.__pgFcTick){
    // від fb.end (годинник) — у фоні спимо, при поверненні одразу тік
    window.__pgFcTick=(window.visInterval||setInterval)(function(){
      var scrEl=document.getElementById('scr-page');
      if(!scrEl||!scrEl.classList.contains('active'))return;
      editor.querySelectorAll('.pgfc.run').forEach(function(w){
        var l=locate(w.dataset.pgfcid); if(!l)return;
        var fb=l.block, fnow=Date.now();
        if(!fb.end||fb.end<=fnow){
          if(fb.end){
            var fy=(function(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');})();
            if(fb.mode!=='rest'){fb.done=(fb.done||0)+1;fb.doneD=fy;fb.mode='rest';}
            else fb.mode='work';
            fb.end=0; try{window.platform.haptic('heavy');}catch(_){ }
            save();render();
          }
          return;
        }
        var tot=(fb.mode==='rest'?5:25)*60000, left=fb.end-fnow;
        var mm=Math.floor(left/60000), ss=Math.floor(left%60000/1000);
        var tEl=w.querySelector('.pgfc-t'); if(tEl)tEl.textContent=mm+':'+String(ss).padStart(2,'0');
        var fg=w.querySelector('.fgc');
        if(fg){var C=2*Math.PI*26; fg.style.strokeDashoffset=C*(1-left/tot);}
      });
    },1000,{now:true});
  }

  /* зняти якір. Кличемо і при закритті: інакше inline top/left лишались, схована
     панель (z-index 230) лягала поверх нижньої панелі (200) і глушила її тапи */
  function unanchorSlash(){
    slash.classList.remove('anch');
    slash.style.left='';slash.style.top='';slash.style.width='';slash.style.maxHeight='';
    scr.classList.remove('pg-slash-room');
  }
  /* якір: ставимо меню одразу ПІД блоком, який додаємо (всі екрани) */
  function positionSlash(){
    unanchorSlash();
    if(!slashCtx)return;
    var row=null;
    try{row=editor.querySelector('.pgb[data-id="'+String(slashCtx).replace(/"/g,'\\"')+'"]');}catch(_){}
    if(!row)return;
    var vw=window.innerWidth,
        vh=(window.visualViewport?window.visualViewport.height:window.innerHeight);
    var topBar=document.querySelector('#scr-page .pg-top');
    var safeTop=topBar?Math.max(0,topBar.getBoundingClientRect().bottom):0; /* липка шапка — інакше меню лізе під неї */
    /* знизу — нижнє поле документа (якщо видно): меню на нього не лягає (16.10.2026) */
    var comp=document.getElementById('pgComposer'), cr=(comp&&!comp.hidden)?comp.getBoundingClientRect():null;
    var floor=(cr&&cr.height)?Math.min(vh,cr.top)-8:vh-12;
    var W=Math.min(560,vw-24),
        H=Math.min(vw<760?340:400,Math.round(vh*.52));
    var r=row.getBoundingClientRect();
    /* новий рядок не видно або під ним мало місця — прокручуємо: рядок угорі, меню під ним.
       Тимчасовий запас унизу (pg-slash-room), щоб і останній рядок документа піднявся (16.10.2026) */
    if(r.top<safeTop+8||r.bottom>floor-Math.min(H,220)){
      scr.classList.add('pg-slash-room');
      // гортається не вікно, а найближчий контейнер (у застосунку це body: html — overflow:hidden)
      var sp=row.parentElement; while(sp&&sp!==document.documentElement){ var ov=getComputedStyle(sp).overflowY; if((ov==='auto'||ov==='scroll')&&sp.scrollHeight>sp.clientHeight) break; sp=sp.parentElement; }
      try{ if(sp&&sp!==document.documentElement) sp.scrollTop+=r.top-(safeTop+12); else window.scrollBy(0, r.top-(safeTop+12)); }catch(_){}
      r=row.getBoundingClientRect();
    }
    var below=floor-r.bottom-8, above=r.top-safeTop-16, top;
    if(below>=Math.min(H,220)){ H=Math.min(H,below); top=r.bottom+8; }      /* під блоком */
    else if(above>=220){ H=Math.min(H,above); top=Math.max(safeTop+8,r.top-H-8); }  /* над блоком, але не під шапкою */
    else { H=Math.min(H,floor-safeTop-16); top=Math.max(safeTop+8,floor-H); }      /* fallback — між шапкою і полем */
    var left=Math.max(12,Math.min(r.left,vw-W-12));
    slash.classList.add('anch');
    slash.style.left=left+'px';slash.style.top=top+'px';
    slash.style.width=W+'px';slash.style.maxHeight=Math.round(H)+'px';
  }
  /* меню й календар живуть поза #scr-page, тож тему документа їм передаємо класом:
     інакше на світлому аркуші вони лишались темним склом без контрасту (10.10.2026) */
  function pgMenuTheme(el){ if(el) el.classList.toggle('pg-paper', scr.classList.contains('pg-paper')); }
  function openSlash(){
    pgMenuTheme(slash);
    pgsCat='base';buildSlash('');ssearch.value='';positionSlash();
    slash.classList.add('show');backdrop.classList.add('show');
    /* автофокус лише на десктопі: на iOS клавіатура зсуває viewport і тапи по fixed-меню промахуються */
    if(window.innerWidth>=760) setTimeout(function(){ssearch.focus();},60);
  }
  /* «＋ Додати блок» спершу створює порожній рядок, а вже тоді відкриває меню. Закрили меню
     без вибору — рядок лишався «Пишіть…» у кінці документа. Тепер прибираємо, якщо він порожній. */
  var pgAddPending=null;
  function dropPendingAdd(){
    var id=pgAddPending; pgAddPending=null; if(!id) return;
    var loc=locate(id); if(!loc) return;
    var b=loc.block;
    if(b.type!=='note' || String(b.text||'').trim() || (b.children&&b.children.length)) return;
    loc.arr.splice(loc.idx,1); save(); render();
  }
  function closeSlash(){slash.classList.remove('show');unanchorSlash();backdrop.classList.remove('show');slashCtx=null;dropPendingAdd();}
  ssearch.addEventListener('input',function(){buildSlash(ssearch.value);});
  function applySlash(k){
    pgAddPending=null;   /* вибір зроблено — рядок лишається, навіть якщо це «Текст» */
    try{ if(k&&k!=='note'){ pgLastSet(k); pgRecentAdd(k); } }catch(_){}
    if(!slashCtx){closeSlash();return;}
    var loc=locate(slashCtx);if(!loc){closeSlash();return;}
    var b=loc.block;
    if(typeof wdIs==='function'&&wdIs(k)){ pgDataInsert(k,loc); return; }   /* «Дані» — у дошку віджетів */
    var BT=(bridge()&&bridge().blockTypes())||{};
    function bTitle(t,fb){ return (BT[t]&&BT[t].title)||fb; }
    if(k==='subs'){   /* «Підпапки»: одна стрічка на документ; у рядку текст — лягає під ним */
      var sbBk=(bridge()&&bridge().curKey&&bridge().curKey())||'';
      if(typeof pgHasSubsBlock==='function'&&pgHasSubsBlock(sbBk)){
        closeSlash(); plToastSafe('Стрічка підпапок уже є в цій папці');
        if(!String(txtOf(b)||'').trim()&&(!b.type||b.type==='note')){   /* порожній рядок від «＋ Додати блок» не лишаємо */
          var sbE=loc.arr.indexOf(b); if(sbE>=0){ loc.arr.splice(sbE,1); save(); render(); } }
        var sbOld=editor.querySelector('.sbs'); if(sbOld){ try{ sbOld.scrollIntoView({block:'center',behavior:'smooth'}); }catch(_){} }
        return;
      }
      if(String(txtOf(b)||'').trim()){
        var sbN={id:uid(),type:'subs'}, sbA=loc.arr, sbI=loc.idx+1; sbA.splice(sbI,0,sbN);
        pushOp(function(){ var i=sbA.indexOf(sbN); if(i>=0) sbA.splice(i,1); },function(){ if(sbA.indexOf(sbN)<0) sbA.splice(Math.min(sbI,sbA.length),0,sbN); });
        closeSlash(); save(); render(); try{ renderPgLinks(); }catch(_){} return;
      }
    }
    if(k==='fold'&&String(txtOf(b)||'').trim()){   /* у рядку вже текст — папка лягає під ним, текст не стирається */
      var fdN={id:uid(),type:'fold'}, fdA=loc.arr, fdI=loc.idx+1; fdA.splice(fdI,0,fdN);
      pushOp(function(){ var i=fdA.indexOf(fdN); if(i>=0) fdA.splice(i,1); },function(){ if(fdA.indexOf(fdN)<0) fdA.splice(Math.min(fdI,fdA.length),0,fdN); });
      closeSlash(); save(); render(); setTimeout(function(){ fdPick(fdN.id); },150); return;
    }
    if(k==='fold'){b.type='fold';delete b.text;}
    else if(k==='subs'){b.type='subs';delete b.text;}
    else if(k==='tbl'){tbInit(b);}
    else if(k==='divider'){b.type='divider';}
    else if(k==='db'){b.type='db';b.dbName=b.title||'Нова база';b.view='table';b.cols=[{k:'name',t:'Назва'},{k:'status',t:'Статус'},{k:'note',t:'Нотатка'}];b.rows=[{name:'Запис 1',status:'Нова',note:''}];}
    else if(k==='callout'){b.type='callout';b.emo='💡';}
    else if(k==='toggle'){b.type='toggle';b.open=true;b.children=b.children||[{id:uid(),type:'note',text:''}];}
    else if(k==='win'){b.type='win';b.open=true;b.h=b.h||140;b.title=b.title||'';delete b.text;b.children=b.children||[{id:uid(),type:'note',text:''}];}
    else if(k==='task'){b.type='task';if(b.done==null)b.done=false;}
    else if(k==='page'){b.type='page';b.title=b.title||'';b.children=b.children||[];}
    else if(k==='group'){b.type='group';b.title=b.title||'';b.children=b.children||[];}
    else if(k==='photo'){b.type='photo';b.title=b.title||'Фото';}
    else if(k==='link'){b.type='link';b.url=b.url||'';}
    /* ── віджети: ті ж дефолти, що й на дошці ── */
    else if(k==='countdown'){b.type='countdown';b.title=b.title||'Відлік';b.target=b.target||'';b.label=b.label||'';}
    else if(k==='calendar'){b.type='calendar';b.title=b.title||'Календар';b.marks=b.marks||{};
      if(!b.ym){var _d=new Date();b.ym=_d.getFullYear()+'-'+String(_d.getMonth()+1).padStart(2,'0');}}
    else if(k==='code'){b.type='code';b.text=b.text||'';b.lang=b.lang||'';}
    else if(k==='section'){b.type='section';b.text=b.text||'';}
    else if(k==='weekreview'){b.type='weekreview';b.title=b.title||'Огляд тижня';b.summary=b.summary||'';b.updatedAt=b.updatedAt||null;b.loading=false;}
    else if(k==='file'){b.type='file';b.data='';b.fname='';b.fsize='';}
    else if(k==='wplanday'||k==='wplanmonth'){
      b.type=k;b.title=bTitle(k,'План');
      try{var _bk=(bridge()&&bridge().curKey&&bridge().curKey())||'';var _bf=String(_bk).split('__sp_')[0];
        if(_bf&&_bf!=='all')b.pfolder=_bf;}catch(_){}
    }
    /* ═══ PREMIUM PACK V1 ═══ */
    else if(k==='prompt'){b.type='prompt';b.title=b.title||'';b.ptext=b.ptext||'';}
    else if(k==='heatmap'){b.type='heatmap';b.title=b.title||'Звичка';b.marks=b.marks||{};}
    else if(k==='tabs'){b.type='tabs';b.title=b.title||'';if(!Array.isArray(b.tabs)||!b.tabs.length)b.tabs=[{name:'Нотатки',text:''}];if(b.ti==null)b.ti=0;}
    else if(k==='accord'){b.type='accord';b.title=b.title||'';if(!Array.isArray(b.secs)||!b.secs.length)b.secs=[{name:'Секція',text:'',open:1}];}
    else if(k==='embed'){b.type='embed';b.title=b.title||'Відео';b.url=b.url||'';b.play=0;}
    else if(k==='audio'){b.type='audio';b.title=b.title||'';b.url=b.url||'';b.name=b.name||'';}
    else if(k==='wfocus'){b.type='wfocus';b.title=b.title||'Фокус';b.mode=b.mode||'work';if(b.end==null)b.end=0;if(b.done==null)b.done=0;b.doneD=b.doneD||'';}
    else if(k==='ai'){
      var bid=slashCtx; closeSlash();
      pgAsk('Спитати Флоу','напр. Перетвори нотатки на план з кроками','',function(q){
        q=String(q||'').trim(); if(!q) return;
        var l0=locate(bid); if(!l0) return;
        l0.block.type='note'; l0.block.text='✦ Флоу думає…'; save(); render();
        var pageTxt=''; try{ pageTxt=String((editor&&editor.innerText)||'').slice(0,4000); }catch(_){}
        Promise.resolve(aiPageAsk(q,pageTxt)).then(function(ans){
          var l2=locate(bid); if(!l2) return;
          l2.block.type='note'; l2.block.text=String(ans||'').trim().slice(0,4000)||'…';
          save(); render();
        }).catch(function(e){
          var l2=locate(bid); if(!l2) return;
          l2.block.text='⚠️ '+String(e&&e.message||e); save(); render();
        });
      });
      return;
    }
    else if(k==='card'){
      if(b.type!=='card'){
        var srcT=b.type, bg0='plain';
        if(srcT==='glass') bg0='glass';
        else if(srcT==='quote'||srcT==='callout') bg0='color';
        var kids0=(srcT==='win'&&Array.isArray(b.children))?b.children:[{id:uid(),type:'note',text:''}];
        var h0=b.h||140, text0=(b.text!=null?b.text:''), title0=(b.title!=null?b.title:'');
        var accent0=(srcT==='quote'), icon0=(srcT==='callout')?(b.emo||'💡'):'';
        b.type='card'; b.bg=bg0; b.accent=accent0; b.icon=icon0; b.text=text0; b.title=title0; b.h=h0;
        if(bg0==='plain'||bg0==='photo') b.children=kids0; else delete b.children;
        delete b.emo;
      } else {
        /* вже Картка — повторний вибір «Картки» циклічно перемикає пресет (SPECblocksv2 §3.1 «Перетворити на…») */
        var order=['plain','color','glass','photo']; var ci=order.indexOf(b.bg);
        b.bg=order[(ci+1+order.length)%order.length];
        if((b.bg==='plain'||b.bg==='photo')&&!Array.isArray(b.children)) b.children=[{id:uid(),type:'note',text:''}];
      }
    }
    else if(k==='attach'){
      if(b.type!=='attach'){
        var srcT2=b.type, sub0='link';
        if(srcT2==='file') sub0='file'; else if(srcT2==='embed') sub0='video'; else if(srcT2==='audio') sub0='audio';
        b.type='attach'; b.sub=sub0; b.url=b.url||''; b.title=b.title||'';
      } else {
        var aorder=['link','video','audio','file']; var aci=aorder.indexOf(b.sub);
        b.sub=aorder[(aci+1+aorder.length)%aorder.length];
      }
    }
    else if(/^wg/.test(k)&&typeof wgApply==='function'&&wgApply(k,b)){}   /* віджети «Гроші» (core/48-widgets.js) */
    else if(k==='board'){ b.type='board'; b.children=Array.isArray(b.children)?b.children:[]; }
    else{b.type=k;}
    var was=slashCtx;
    if(turnSnap&&turnSnap.id===was){
      var tsBefore=turnSnap.before,tsAfter=JSON.parse(JSON.stringify(b)),tsId=was;
      pushOp(
        function(){var l=locate(tsId);if(l){var blk=l.block;Object.keys(blk).forEach(function(kk){delete blk[kk];});Object.assign(blk,tsBefore);}},
        function(){var l=locate(tsId);if(l){var blk=l.block;Object.keys(blk).forEach(function(kk){delete blk[kk];});Object.assign(blk,tsAfter);}}
      );
      turnSnap=null;
    }
    closeSlash();save();render();
    var el=editor.querySelector('[data-edit="'+was+'"]');if(el)caretEnd(el);
    /* показати результат: доскролити до нового блоку + спалах */
    var rb=editor.querySelector('.pgb[data-id="'+was+'"]');
    if(rb){
      try{rb.scrollIntoView({block:'center',behavior:'smooth'});}catch(_){try{rb.scrollIntoView();}catch(__){}}
      rb.classList.add('pg-born');
      setTimeout(function(){try{rb.classList.remove('pg-born');}catch(_){}},900);
    }
    if(k==='fold'&&!b.folder) setTimeout(function(){ fdPick(was); },150);   /* одразу вибрати папку */
    if(k==='subs'){ try{ renderPgLinks(); }catch(_){} }   /* блок став — запобіжна стрічка під назвою ховається */
  }
  /* «Дані» (core/48-widgets.js → wdInit): віджет лягає в дошку віджетів — ту, в якій стоїть рядок;
     інакше в уже наявну дошку віджетів сторінки (wboard:true); інакше рядок стає новою дошкою.
     Блок несе лише налаштування (sz/goalId/period/show) — дані модулів не копіюються. */
  function pgFindWboard(arr){
    for(var i=0;i<(arr||[]).length;i++){ var x=arr[i]; if(x&&x.type==='board'&&x.wboard&&Array.isArray(x.children)) return x; }
    return null;
  }
  function pgDataInsert(k,loc){
    var b=loc.block, par=loc.parent, w, board=null;
    var blank=b.type==='note'&&!String(b.text||'').trim()&&!(b.children&&b.children.length);
    if(turnSnap&&turnSnap.id===b.id) turnSnap=null;
    if(par&&par.type==='board'){                                                  /* рядок у дошці: порожній стає віджетом, з текстом — віджет лягає поруч */
      if(blank) w=wdInit(b,k);
      else{ w=wdInit({id:uid()},k); par.children.splice(loc.idx+1,0,w); }
      board=par;
    }
    else{
      w=wdInit({id:uid()},k);
      board=pgFindWboard(pgResolve().arr);
      if(board){ board.children.push(w); if(blank) loc.arr.splice(loc.idx,1); }  /* порожній рядок вставки більше не потрібен */
      else if(blank){ var keep=b.id; Object.keys(b).forEach(function(kk){delete b[kk];}); b.id=keep; b.type='board'; b.wboard=true; b.children=[w]; board=b; }
      else{ board={id:uid(),type:'board',wboard:true,children:[w]}; loc.arr.splice(loc.idx+1,0,board); }
    }
    closeSlash(); save(); render();
    var el=null; editor.querySelectorAll('[data-wghost]').forEach(function(x){ if(x.dataset.wghost===String(w.id)) el=x; }); var cell=el&&el.closest('.pg-bitem');
    if(cell){
      try{cell.scrollIntoView({block:'center',behavior:'smooth'});}catch(_){}
      cell.classList.add('pg-born'); setTimeout(function(){try{cell.classList.remove('pg-born');}catch(_){}},900);
    }
  }
  backdrop.onclick=function(){closeSlash();closeBmenu();lmenuClose();};

  // ── drag & drop ──
  /* Папка-нотатка, етап 4 (21.10.2026): затиснув блок чи ⠿ на 0,4 с — блок «піднявся», під ним
     коротке меню. Повів пальцем — меню ховається, блок їде; відпустив на місці — меню лишається.
     Потягнути ⠿ одразу — переносить без очікування, як і раніше. */
  var drag=null;
  editor.addEventListener('touchstart',dstart,{passive:false});
  editor.addEventListener('mousedown',dstart);
  /* піднятий блок веде палець — сторінка не гортається. Слухач не пасивний від початку:
     доданий посеред дотику, він міг би запізнитись — iOS уже вирішив би, що це прокрутка */
  editor.addEventListener('touchmove',function(e){ if(drag&&drag.lifted&&drag.row.isConnected&&e.cancelable)e.preventDefault(); },{passive:false});
  /* render() міг перемалювати сторінку, поки палець тримав блок: рядок зник, і touchend до нас
     уже не дійде — такий «завислий» перенос скидаємо на наступному дотику */
  function dragStale(){ if(drag&&!drag.row.isConnected)cancelDrag(); }
  function dstart(e){
    dragStale();
    var g=e.target.closest('[data-pggrip]');if(!g)return;
    if(e.button===2||e.ctrlKey)return;   /* правий клік і Ctrl+клік на Mac — повне меню (contextmenu нижче) */
    e.preventDefault();
    var p=e.touches?e.touches[0]:e;
    dragBegin(g.dataset.pggrip,g.closest('.pgb'),p.clientX,p.clientY);
    drag.hold=setTimeout(function(){if(drag&&!drag.moved)liftOn();},400);
  }
  function dragBegin(id,row,x,y){
    drag={id:id,row:row,startX:x,startY:y,moved:false,lifted:false,target:null,mode:null};
    /* ручки «Чисті поля» (19.11.2026): піднятий блок їде під пальцем — памʼятаємо, за яке місце його взяли */
    try{ var r0=row.getBoundingClientRect(); drag.offX=Math.max(0,Math.min(x-r0.left,r0.width)); drag.offY=Math.max(0,Math.min(y-r0.top,r0.height)); }catch(_){ drag.offX=16; drag.offY=16; }
    document.addEventListener('touchmove',dmove,{passive:false});document.addEventListener('mousemove',dmove);
    document.addEventListener('touchend',dend,{passive:false});document.addEventListener('mouseup',dend);
    document.addEventListener('touchcancel',cancelDrag);
  }
  function dragOff(){
    document.removeEventListener('touchmove',dmove);document.removeEventListener('mousemove',dmove);
    document.removeEventListener('touchend',dend);document.removeEventListener('mouseup',dend);
    document.removeEventListener('touchcancel',cancelDrag);
  }
  /* блок «піднявся»: вібрація, тінь, коротке меню; поки піднятий — текст не виділяється */
  function liftOn(){
    if(!drag||drag.lifted)return;
    drag.lifted=true;
    try{window.platform&&window.platform.haptic&&window.platform.haptic('medium');}catch(_){}
    scr.classList.add('pg-liftmode');
    try{var s=window.getSelection(); if(s&&!s.isCollapsed&&drag.row.contains(s.anchorNode))s.removeAllRanges();}catch(_){}
    drag.row.classList.add('pg-lifted');
    lmenuOpen(drag.id,drag.row);
  }
  function liftOff(){
    editor.querySelectorAll('.pg-lifted').forEach(function(r){r.classList.remove('pg-lifted');});
    scr.classList.remove('pg-liftmode');
  }
  /* «привид» блока під курсором під час перетягування (SPECblocksv2 §4.2) */
  function ghostMake(row){
    try{
      var rc=row.getBoundingClientRect();
      var g=document.createElement('div'); g.className='pg-ghost'; g.style.width=rc.width+'px';
      g.innerHTML=row.innerHTML;
      pgMenuTheme(g);
      document.body.appendChild(g);
      return g;
    }catch(_){ return null; }
  }
  function ghostMove(g,x,y){ if(g){ g.style.left=x+'px'; g.style.top=y+'px'; } }
  /* автопрокрутка: палець біля верху чи низу екрана — сторінка їде сама, і блок можна донести куди завгодно */
  var asRaf=0;
  function pgScroller(){
    for(var el=editor.parentElement;el&&el!==document.documentElement;el=el.parentElement){   /* body теж: у застосунку прокручується саме він */
      var oy=getComputedStyle(el).overflowY; if((oy==='auto'||oy==='scroll')&&el.scrollHeight>el.clientHeight+2) return el; }
    return document.scrollingElement||document.documentElement;
  }
  function asTick(){
    asRaf=0; if(!drag||!drag.moved) return;
    var y=drag.ly, h=window.innerHeight, top=96, bot=h-150, v=0;
    if(y<top) v=-Math.min(18,Math.ceil((top-y)/5)); else if(y>bot) v=Math.min(18,Math.ceil((y-bot)/5));
    if(v){ var sc=pgScroller(), b0=sc.scrollTop; sc.scrollTop=b0+v; if(sc.scrollTop!==b0) dtrack(drag.lx,drag.ly); }
    asRaf=requestAnimationFrame(asTick);
  }
  function ghostKill(g){ try{ if(g&&g.parentNode) g.parentNode.removeChild(g); }catch(_){} }
  function clearMarks(){editor.querySelectorAll('.drop-before,.drop-after,.drop-into,.drop-left,.drop-right').forEach(function(el){el.classList.remove('drop-before','drop-after','drop-into','drop-left','drop-right');});}
  function dmove(e){
    if(!drag)return;
    var y=e.touches?e.touches[0].clientY:e.clientY,x=e.touches?e.touches[0].clientX:e.clientX;
    if(drag.lifted&&e.cancelable)e.preventDefault();
    /* піднятий блок рушає і вбік; ⠿ без підняття — лише вгору-вниз, як було */
    if(!drag.moved&&(Math.abs(y-drag.startY)>6||(drag.lifted&&Math.abs(x-drag.startX)>6))){
      drag.moved=true;clearTimeout(drag.hold);lmenuHide();
      drag.row.classList.remove('pg-lifted');drag.row.classList.add('dragging');drag.ghost=ghostMake(drag.row);
    }
    if(!drag.moved)return;e.preventDefault();
    if(drag.ghost)ghostMove(drag.ghost,x-drag.offX,y-drag.offY);
    drag.lx=x; drag.ly=y; if(!asRaf) asRaf=requestAnimationFrame(asTick);
    dtrack(x,y);
  }
  /* куди ляже блок під точкою x,y — лінія до/після, «всередину» чи колонка */
  function dtrack(x,y){
    if(!drag)return; clearMarks();
    /* дошка віджетів — окремий світ: текст у неї не падає, а віджет не випадає з неї (19.11.2026) */
    var wbOwn=drag.row.closest('.pg-board.wboard');
    var rows=[].slice.call(editor.querySelectorAll('.pgb')).filter(function(r){return r!==drag.row&&r.closest('.pg-board.wboard')===wbOwn;});
    var tgt=null,best=1e9;
    rows.forEach(function(r){var rc=r.getBoundingClientRect();var mid=rc.top+rc.height/2;var d=Math.abs(y-mid);if(d<best){best=d;tgt=r;}});
    if(!tgt)return;
    var rc=tgt.getBoundingClientRect(),rel=(y-rc.top)/rc.height;drag.target=tgt.dataset.id;
    var tb=locate(tgt.dataset.id);
    var canNest=tb&&(tb.block.type==='toggle'||tb.block.type==='task'||tb.block.type==='note'||tb.block.type==='bullet'||tb.block.type==='card');
    var xrel=(x-rc.left)/rc.width;
    /* «поруч у колонки» — лише на широкому рядку (ноутбук). На телефоні ⠿ стоїть біля правого
       краю, а піднятий блок тримають за текст ліворуч — палець завжди був у боковій зоні, і перенос
       ставив блоки в колонки замість «нижче» (21.10.2026). Колонки на телефоні — з меню блока */
    if(rc.width>=520&&rel>0.18&&rel<0.82&&(xrel<0.22||xrel>0.78)){
      drag.mode=xrel<0.22?'left':'right';
      tgt.classList.add(drag.mode==='left'?'drop-left':'drop-right');
    }
    else if(x>rc.left+60&&canNest&&rel>0.25&&rel<0.75){drag.mode='into';tgt.classList.add('drop-into');}
    else if(rel<0.5){drag.mode='before';tgt.classList.add('drop-before');}
    else{drag.mode='after';tgt.classList.add('drop-after');}
  }
  function dend(e){
    if(!drag)return;clearTimeout(drag.hold);
    var d=drag; drag=null; dragOff();
    /* відпускання піднятого блока не ставить курсор і не відкриває клавіатуру */
    if(d.lifted&&e&&e.type==='touchend'&&e.cancelable)e.preventDefault();
    ghostKill(d.ghost);clearMarks();if(d.row)d.row.classList.remove('dragging');
    if(!d.moved){
      /* не повели: піднятий лишається з меню до вибору чи тапу повз; тап по ⠿ — те саме меню */
      if(!d.lifted){ drag=d; liftOn(); drag=null; }
      return;
    }
    if(d.target&&d.id!==d.target){
      var pos=d.mode==='into'?'inside':d.mode;
      var rD=moveBlock(d.id,d.target,pos);
      if(rD){pushOp(function(){undoMove(rD);},function(){redoMove(rD);});save();}
    }
    liftOff();render();
  }
  /* система забрала дотик (дзвінок, жест iOS) — нічого не переносимо */
  function cancelDrag(){
    if(!drag)return;
    var d=drag; drag=null; dragOff(); clearTimeout(d.hold);
    ghostKill(d.ghost);
    clearMarks();if(d.row)d.row.classList.remove('dragging');
    lmenuClose();
  }
  /* ── розтягування колонок за роздільник (SPECblocksv2 §4.1) ── */
  (function(){
    var rd=null;
    function rdStart(e){
      var d=e.target.closest&&e.target.closest('[data-pgcoldiv]'); if(!d)return; e.preventDefault();
      var parts=d.dataset.pgcoldiv.split('|'), rowId=parts[0], ci=+parts[1];
      var rowLoc=locate(rowId); if(!rowLoc||rowLoc.block.type!=='row')return;
      var cols=rowLoc.block.children; if(!cols[ci]||!cols[ci+1])return;
      var wrapEl=d.closest('.pg-row'); if(!wrapEl)return;
      rd={rowId:rowId,ci:ci,cols:cols,totalW:wrapEl.getBoundingClientRect().width,
          startX:(e.touches?e.touches[0].clientX:e.clientX),w1:cols[ci].width,w2:cols[ci+1].width};
      document.addEventListener('touchmove',rdMove,{passive:false});document.addEventListener('mousemove',rdMove);
      document.addEventListener('touchend',rdEnd);document.addEventListener('mouseup',rdEnd);
    }
    function rdMove(e){
      if(!rd)return; e.preventDefault();
      var x=e.touches?e.touches[0].clientX:e.clientX;
      var dx=(x-rd.startX)/Math.max(1,rd.totalW);
      var minW=0.15; /* мінімальна ширина колонки — не звужується далі (SPECblocksv2 §4.2) */
      var total=rd.w1+rd.w2;
      var nw1=Math.max(minW,Math.min(total-minW,rd.w1+dx)), nw2=total-nw1;
      rd.cols[rd.ci].width=nw1; rd.cols[rd.ci+1].width=nw2;
      var wrapEl=editor.querySelector('.pg-row[data-id="'+rd.rowId+'"]');
      if(wrapEl){
        var colEls=wrapEl.querySelectorAll(':scope > .pg-col');
        if(colEls[rd.ci])colEls[rd.ci].style.setProperty('--cw',nw1);
        if(colEls[rd.ci+1])colEls[rd.ci+1].style.setProperty('--cw',nw2);
      }
    }
    function rdEnd(){
      if(!rd)return;
      document.removeEventListener('touchmove',rdMove);document.removeEventListener('mousemove',rdMove);
      document.removeEventListener('touchend',rdEnd);document.removeEventListener('mouseup',rdEnd);
      save(); rd=null;
    }
    editor.addEventListener('touchstart',rdStart,{passive:false});
    editor.addEventListener('mousedown',rdStart);
  })();
  /* ── ресайз віджета в дошці за кут, прилипання до сітки (SPECblocksv2 §4.3) ── */
  (function(){
    var bz=null, ROWH=64; /* фіксований крок висоти — має збігатися з --pgboardrow у CSS */
    function bzStart(e){
      var h=e.target.closest&&e.target.closest('[data-pgboardrz]'); if(!h)return; e.preventDefault();
      var itemId=h.dataset.pgboardrz;
      var cell=h.closest('.pg-bitem'), boardEl=h.closest('.pg-board'); if(!cell||!boardEl)return;
      var loc=locate(itemId); if(!loc)return;
      bz={id:itemId,block:loc.block,cell:cell,
          colW:boardEl.getBoundingClientRect().width/12,
          startX:(e.touches?e.touches[0].clientX:e.clientX),startY:(e.touches?e.touches[0].clientY:e.clientY),
          w0:loc.block.gw||4,h0:loc.block.gh||2};
      /* дошка віджетів (19.11.2026): тягнемо по клітинках пристрою — 4 колонки на телефоні, 8 на компʼютері */
      if(boardEl.classList.contains('wboard')&&typeof wdCell==='function'&&(wdIs(loc.block.type)||wgHasSettings(loc.block.type)&&loc.block.ws)){
        var cs=getComputedStyle(boardEl), g=parseFloat(cs.columnGap)||12;
        bz.cellMode=true; bz.dev=wdDev(); bz.cols=wdCols(bz.dev);
        bz.colW=(boardEl.getBoundingClientRect().width-g*(bz.cols-1))/bz.cols+g;
        bz.rowH=(parseFloat(cs.gridAutoRows)||76)+(parseFloat(cs.rowGap)||g);
        bz.c0=wdCell(loc.block,bz.dev); bz.cur=bz.c0.slice();
        cell.classList.add('wb-drag'); cell.dataset.dim=bz.cur[0]+' × '+bz.cur[1];
        try{ window.platform.haptic('light'); }catch(_){}
      }
      else if(typeof wdIs==='function'&&wdIs(loc.block.type)){
        var sz0=wdSz(loc.block); bz.wd=true; bz.h0=WD_SZ[sz0].gh;
        bz.w0eff=window.innerWidth>=760?WD_SZ[sz0].gw/2:WD_SZ[sz0].gw;
      }
      document.addEventListener('touchmove',bzMove,{passive:false});document.addEventListener('mousemove',bzMove);
      document.addEventListener('touchend',bzEnd);document.addEventListener('mouseup',bzEnd);
    }
    function bzMove(e){
      if(!bz)return; e.preventDefault();
      var x=e.touches?e.touches[0].clientX:e.clientX,y=e.touches?e.touches[0].clientY:e.clientY;
      var dW=Math.round((x-bz.startX)/Math.max(1,bz.colW)), dH=Math.round((y-bz.startY)/ROWH);
      if(bz.cellMode){
        var w=Math.max(1,Math.min(bz.cols,bz.c0[0]+dW)), h=Math.max(1,Math.min(5,bz.c0[1]+Math.round((y-bz.startY)/bz.rowH)));
        if(w!==bz.cur[0]||h!==bz.cur[1]){
          bz.cur=[w,h]; wdSetCell(bz.block,bz.dev,w,h); bz.changed=true;
          var k=bz.dev==='d'?'d':'m';
          bz.cell.style.setProperty('--wc'+k,w); bz.cell.style.setProperty('--wh'+k,h); bz.cell.dataset.dim=w+' × '+h; bz.cell.dataset.sz=bz.block.sz;
          var hst=bz.cell.querySelector('[data-wghost]'); if(hst){ try{ wgFill(hst,bz.block,hst.dataset.wgfk||''); }catch(_){} }   /* вміст перебудовується під площу одразу */
          try{ window.platform.haptic('light'); }catch(_){}
        }
        return;
      }
      if(bz.wd){
        /* віджет «Дані»: лише S / M / L. На ширині ≥760 S=3, M=L=6 колонок (CSS), тож рахуємо в частках ширини M */
        var full=window.innerWidth>=760?6:12, ew=(bz.w0eff+dW)/full, eh=bz.h0+dH;
        var sz=eh>=3?'l':(ew>=.75?'m':'s');
        if(sz!==bz.block.sz){
          bz.block.sz=sz; bz.block.gw=WD_SZ[sz].gw; bz.block.gh=WD_SZ[sz].gh; bz.cell.dataset.sz=sz;
          bz.cell.style.setProperty('--gw',bz.block.gw); bz.cell.style.setProperty('--gh',bz.block.gh); bz.changed=true;
        }
        return;
      }
      bz.block.gw=Math.max(2,Math.min(12,bz.w0+dW));
      bz.block.gh=Math.max(1,Math.min(8,bz.h0+dH));
      bz.cell.style.setProperty('--gw',bz.block.gw); bz.cell.style.setProperty('--gh',bz.block.gh);
    }
    function bzEnd(){
      if(!bz)return;
      document.removeEventListener('touchmove',bzMove);document.removeEventListener('mousemove',bzMove);
      document.removeEventListener('touchend',bzEnd);document.removeEventListener('mouseup',bzEnd);
      var redraw=(bz.wd||bz.cellMode)&&bz.changed;
      if(bz.cellMode){ bz.cell.classList.remove('wb-drag'); delete bz.cell.dataset.dim; }
      if(!bz.cellMode||bz.changed) save();
      bz=null;
      if(redraw) render();   /* S/M/L показують різний вміст — перемалювати віджет */
    }
    editor.addEventListener('touchstart',bzStart,{passive:false});
    editor.addEventListener('mousedown',bzStart);
    /* «Змінити» на дошці віджетів: хитання, ✕ і ручка ↘; тап по віджету — його налаштування (63-widget-sheet.js) */
    editor.addEventListener('click',function(e){
      var t=e.target; if(!t.closest) return;
      var eb=t.closest('[data-wbed]');
      if(eb){ e.preventDefault(); e.stopPropagation(); window.__wbEdit=window.__wbEdit===eb.dataset.wbed?'':eb.dataset.wbed; render(); return; }
      var x=t.closest('[data-wbx]');
      if(x){ e.preventDefault(); e.stopPropagation(); if(typeof wdRemove==='function') wdRemove(x.dataset.wbx); return; }
      var cl=t.closest('.wb-edit .wb-cell');
      if(cl&&!t.closest('[data-pgboardrz]')&&!t.closest('[data-pggrip]')){
        var hs=cl.querySelector('[data-wghost]'); e.preventDefault(); e.stopPropagation();
        if(hs&&typeof wdSheet==='function') wdSheet(hs.dataset.wghost);
      }
    },true);
  })();

  // ── block menu ──
  var bmenu=document.getElementById('pgBmenu'),bmId=null;
  function openBmenu(id){bmId=id;pgMenuTheme(bmenu);bmenu.classList.add('show');backdrop.classList.add('show');}
  /* «⋮» на живих тайлах у документі (bindTiles, 26-blocks-render.js) відкриває це ж меню.
     false — такого блока на сторінці нема, тайл лишається зі своєю старою поведінкою */
  try{ window.__pgBlockMenu=function(id){ if(!locate(id))return false; openBmenu(id); return true; }; }catch(_){}
  /* ── довге натискання на блок → блок «піднявся» (етап 4): меню або перенос одним жестом ── */
  (function(){
    var lp=null;
    function clearLP(){ if(lp){clearTimeout(lp.t);lp=null;} }
    function start(e){
      var tgt=e.target; if(!tgt||!tgt.closest)return;
      dragStale();
      if(e.button===2||e.ctrlKey)return;
      if(tgt.closest('input,textarea,select,button,a,[data-pgaddafter],[data-pggrip],.pg-addrow'))return;
      var row=tgt.closest('.pgb'); if(!row||!row.dataset.id)return;
      var ce=tgt.closest('[contenteditable="true"]');
      /* текст: поки в ньому курсор (клавіатура відкрита) чи це мишка — довгий тап лишаємо
         системі (виділення). Без курсора на телефоні — піднімаємо блок. Віджети — завжди наші */
      if(ce && !tgt.closest('.pgwidget')){
        var act=document.activeElement;
        if(!e.touches || act===ce || ce.contains(act))return;
      }
      var p=e.touches?e.touches[0]:e, x=p.clientX, y=p.clientY;
      lp={x:x,y:y,t:setTimeout(function(){
        lp=null;
        if(drag)return;
        dragBegin(row.dataset.id,row,x,y);
        liftOn();
      },400)};
    }
    function move(e){
      if(!lp)return;
      var p=e.touches?e.touches[0]:e;
      if(Math.abs(p.clientX-lp.x)>8||Math.abs(p.clientY-lp.y)>8)clearLP();
    }
    editor.addEventListener('touchstart',start,{passive:true});
    editor.addEventListener('mousedown',start);
    editor.addEventListener('touchmove',move,{passive:true});
    editor.addEventListener('mousemove',move);
    ['touchend','touchcancel','mouseup','mouseleave'].forEach(function(ev){editor.addEventListener(ev,clearLP,{passive:true});});
    /* на віджетах і піднятому блоці контекстне меню/callout iOS не потрібне;
       правий клік по ⠿ (ноутбук) — повне меню блока */
    editor.addEventListener('contextmenu',function(e){
      var t=e.target; if(!t||!t.closest)return;
      var g=t.closest('[data-pggrip]');
      if(g){ e.preventDefault(); cancelDrag(); lmenuClose(); openBmenu(g.dataset.pggrip); return; }
      if(t.closest('.pgwidget')||scr.classList.contains('pg-liftmode'))e.preventDefault();
    });
  })();
  /* ── коротке меню під піднятим блоком: 4 часті дії, «Ще…» — повне меню ── */
  var lmenu=document.createElement('div'),lmId=null;
  lmenu.className='pg-lmenu'; lmenu.id='pgLmenu'; lmenu.setAttribute('role','menu');
  lmenu.innerHTML=[['up','Вгору ↑'],['down','Вниз ↓'],['dup','Дублювати'],['turn','Перетворити на…'],['more','Ще…'],['del','Видалити']].map(function(a){
    return '<button type="button" role="menuitem" class="pg-lmi'+(a[0]==='del'?' danger':'')+'" data-pglm="'+a[0]+'">'+a[1]+'</button>';
  }).join('');
  document.body.appendChild(lmenu);
  function lmenuOpen(id,row){
    lmId=id; pgMenuTheme(lmenu);
    lmenu.classList.add('show'); backdrop.classList.add('show');
    /* під блоком; не влазить над нижнім полем — над блоком */
    var rc=row.getBoundingClientRect(), mh=lmenu.offsetHeight, mw=lmenu.offsetWidth;
    var vh=window.innerHeight, vw=window.innerWidth, low=vh-96, top=rc.bottom+8;
    if(top+mh>low) top=rc.top-mh-8;
    top=Math.max(64,Math.min(top,low-mh));
    lmenu.style.top=top+'px';
    lmenu.style.left=Math.max(12,Math.min(rc.left+16,vw-mw-12))+'px';
  }
  /* сховати меню, а блок лишити піднятим — його вже несуть */
  function lmenuHide(){ lmenu.classList.remove('show'); backdrop.classList.remove('show'); lmId=null; }
  function lmenuClose(){ lmenuHide(); liftOff(); }
  lmenu.addEventListener('click',function(e){
    var b=e.target.closest('[data-pglm]'); if(!b||!lmId)return;
    var act=b.dataset.pglm, id=lmId; lmenuClose();
    if(act==='more'){ openBmenu(id); return; }
    bmId=id; bmRun(act);
    /* «Вгору / Вниз»: блок лишається піднятим з меню — можна натиснути ще раз */
    if(act==='up'||act==='down'){ var nr=editor.querySelector('.pgb[data-id="'+id+'"]');
      if(nr){ try{ nr.scrollIntoView({block:'nearest'}); }catch(_){} nr.classList.add('pg-lifted'); scr.classList.add('pg-liftmode'); lmenuOpen(id,nr); } }   /* спершу прокрутка, потім меню — інакше меню рахує старе місце блока */
  });
  function closeBmenu(){bmenu.classList.remove('show');backdrop.classList.remove('show');bmId=null;}
  bmenu.addEventListener('click',function(e){
    var it=e.target.closest('[data-pgact]');if(!it||!bmId)return;
    bmRun(it.dataset.pgact);
  });
  function bmRun(act){
    var loc=locate(bmId);if(!loc){closeBmenu();return;}
    if(act==='del'){
      var dArr=loc.arr,dIdx=loc.idx,dBlk=loc.block;
      dArr.splice(dIdx,1);
      pushOp(function(){dArr.splice(Math.min(dIdx,dArr.length),0,dBlk);},
             function(){var i=dArr.indexOf(dBlk);if(i>-1)dArr.splice(i,1);});
    }
    else if(act==='dup'){
      var cp=JSON.parse(JSON.stringify(loc.block));(function reid(x){x.id=uid();delete x.cv;/* місце на полотні (61-folder-canvas.js) — дубль ляже сам, а не під оригінал */(x.children||[]).forEach(function(c){if(c&&typeof c==='object')reid(c);});})(cp);   /* нові id і вкладеним — інакше ⚙ копії міг змінити оригінал */
      var uArr=loc.arr,origBlk=loc.block;
      uArr.splice(loc.idx+1,0,cp);
      pushOp(function(){var i=uArr.indexOf(cp);if(i>-1)uArr.splice(i,1);},
             function(){var i2=uArr.indexOf(origBlk);uArr.splice(i2>-1?i2+1:uArr.length,0,cp);});
    }
    else if(act==='pin'){
      var pBlk=loc.block,pWas=!!pBlk.pinned;
      pBlk.pinned=!pWas;
      pushOp(function(){pBlk.pinned=pWas;},function(){pBlk.pinned=!pWas;});
    }
    else if(act==='indent'){
      if(loc.idx>0){
        var pvId=loc.arr[loc.idx-1].id;
        var rI=moveBlock(bmId,pvId,'inside');
        if(rI)pushOp(function(){undoMove(rI);},function(){redoMove(rI);});
      }
    }
    else if(act==='outdent'){
      if(loc.parent){
        var rO=moveBlock(bmId,loc.parent.id,'after');
        if(rO)pushOp(function(){undoMove(rO);},function(){redoMove(rO);});
      }
    }
    /* «Вгору / Вниз» (19.11.2026): на одне місце серед сусідів, з «Скасувати».
       «На початок / В кінець» (01.12.2026): одразу першим чи останнім серед тих самих сусідів —
       підблок у перемикачі йде на початок перемикача, а не всієї сторінки */
    else if(act==='up'||act==='down'||act==='top'||act==='bottom'){
      var mA=loc.arr,mB=loc.block,i0=loc.idx;
      var j0=act==='up'?i0-1:act==='down'?i0+1:act==='top'?0:mA.length-1;
      var toUp=act==='up'||act==='top';
      if(j0<0||j0>=mA.length||j0===i0){ closeBmenu(); try{ plToast(toUp?'Блок уже нагорі':'Блок уже внизу'); }catch(_){} return; }
      mA.splice(i0,1); mA.splice(j0,0,mB);
      pushOp(function(){var k=mA.indexOf(mB); if(k>-1){mA.splice(k,1); mA.splice(Math.min(i0,mA.length),0,mB);}},
             function(){var k=mA.indexOf(mB); if(k>-1){mA.splice(k,1); mA.splice(Math.min(j0,mA.length),0,mB);}});
    }
    else if(act==='turn'){var tid=bmId;turnSnap={id:tid,before:JSON.parse(JSON.stringify(loc.block))};closeBmenu();slashCtx=tid;openSlash();return;}
    else if(act==='cond'){var cid=bmId;closeBmenu();openCondSheet(cid);return;}   /* id беремо ДО closeBmenu — той обнуляє bmId */
    else if(act==='hstyle'){var hid=bmId;closeBmenu();openHeadingStyleSheet(hid);return;}
    else if(act==='layout'){var lid=bmId;closeBmenu();openLayoutSheet(lid);return;}
    /* «Копія в іншу папку…» (01.12.2026): шторка вибору з 36-chats.js; поточну папку (і її підсторінки __sp_) не пропонуємо */
    else if(act==='tofolder'){
      var cBlk=loc.block, ck=''; try{ ck=String(bridge().curKey()||'').split('__sp_')[0]; }catch(_){}
      closeBmenu();
      if(typeof window.__fhCopyToFolder==='function') setTimeout(function(){ window.__fhCopyToFolder(ck,cBlk); },200);
      return;
    }
    save();closeBmenu();render();
  }

  /* ── клавіші компʼютера для блока з курсором (01.12.2026, редактор блоків, крок 2) ──
     Alt+↑/↓ — блок на одне місце серед сусідів; ⌘/Ctrl+D — дубль нижче, курсор переходить у дубль.
     Ті самі дії, що в меню (bmRun) — з «Скасувати». Після render() курсор стає на те саме місце в тексті */
  function pgCaretOff(el){
    try{ var s=window.getSelection(); if(!s||!s.rangeCount)return -1; var r=s.getRangeAt(0);
      if(!el.contains(r.startContainer))return -1;
      var pre=document.createRange(); pre.selectNodeContents(el); pre.setEnd(r.startContainer,r.startOffset);
      return pre.toString().length; }catch(_){ return -1; }
  }
  function pgCaretAt(el,off){
    if(off<0){ caretEnd(el); return; }
    el.focus();
    try{ var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), n;
      while((n=w.nextNode())){
        if(off<=n.length){ var r=document.createRange(); r.setStart(n,off); r.collapse(true);
          var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); return; }
        off-=n.length;
      } }catch(_){}
    caretEnd(el);
  }
  /* ⌘Z у тексті — це скасування набору літер (02-block-styles.js), тож перенос клавішами ним не скасувався б.
     Поки після Alt+↑↓ / ⌘D нічого не набрано, ⌘Z скасовує саме перенос; перша ж літера повертає звичайне ⌘Z */
  var pgKeyOp=null;
  editor.addEventListener('input',function(){ pgKeyOp=null; });
  editor.addEventListener('keydown',function(e){
    var mv=e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&(e.key==='ArrowUp'||e.key==='ArrowDown');
    var dp=(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&(e.key||'').toLowerCase()==='d';
    var un=pgKeyOp&&undoStack.length&&(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.code==='KeyZ';
    if(!mv&&!dp&&!un)return;
    var el=e.target&&e.target.closest&&e.target.closest('[data-edit]'); if(!el)return;
    var id=el.dataset.edit; if(!locate(id))return;
    e.preventDefault();
    var off=pgCaretOff(el);
    if(un){
      e.stopPropagation();   /* не дати document-обробнику ⌘Z спрацювати вдруге */
      var back=pgKeyOp; pgKeyOp=back.prev; doUndo();
      var be=editor.querySelector('[data-edit="'+back.from+'"]')||editor.querySelector('[data-edit="'+id+'"]');
      if(be)pgCaretAt(be,off);
      return;
    }
    var n0=undoStack.length;
    bmId=id; bmRun(mv?(e.key==='ArrowUp'?'up':'down'):'dup');
    if(undoStack.length>n0) pgKeyOp={from:id,prev:pgKeyOp};   /* дія справді записалась (а не «уже нагорі») */
    var to=id;
    if(dp){ var lc=locate(id); if(lc&&lc.arr[lc.idx+1]) to=lc.arr[lc.idx+1].id; }
    var ne=editor.querySelector('[data-edit="'+to+'"]'); if(!ne)return;
    pgCaretAt(ne,off);
    try{ (ne.closest('.pgb')||ne).scrollIntoView({block:'nearest'}); }catch(_){}
  });

  // ── тема ──
  /* Тема документа йде за темою застосунку (світла → «paper», темна → «ink»), поки людина
     сама не тапне перемикач у капсулі — тоді вибір запамʼятовується. Старий ключ
     flowPageTheme навмисно не читається: він записувався при КОЖНОМУ відкритті, тож не
     відрізняв «обрав сам» від «так вийшло», і документ лишався темним у світлій темі. */
  var THKEY='flowPageThemeChoice';
  function applyTheme(t,persist){scr.classList.toggle('pg-paper',t==='paper');
    document.querySelectorAll('#pgTheme [data-pgtheme]').forEach(function(b){b.classList.toggle('on',b.dataset.pgtheme===t);});
    if(persist){ try{localStorage.setItem(THKEY,t);}catch(_){} }}
  /* 15.11.2026 (налаштування, варіант A): тема одна на весь застосунок — документ ЗАВЖДИ
     йде за нею. Старий ручний вибір (THKEY) більше не читається: дві теми сперечались. */
  function pageThemeDefault(){
    var dark=true;
    try{ var r=document.documentElement, t=r.getAttribute('data-theme')||'dark';
      dark = !(r.classList.contains('t-light')||t==='light'||t==='desk-light'||t==='studio-light'); }catch(_){}
    return dark?'ink':'paper';
  }
  /* «Як застосунок»: забуваємо ручний вибір — документ знову йде за темою застосунку.
     Раніше перший тап «Темна/Світла» закріплював тему назавжди і лише на цьому пристрої,
     звідси різний вигляд на телефоні й ноуті (10.10.2026). */
  window.__pgThemeAuto=function(){ try{ localStorage.removeItem(THKEY); }catch(_){} applyTheme(pageThemeDefault(),false); };
  window.__pgThemeIsAuto=function(){ return true; };   // окремої теми документа нема (15.11.2026)
  /* змінили тему застосунку, поки відкритий документ без ручного вибору, — документ слідом */
  try{ new MutationObserver(function(){ if(window.__pgThemeIsAuto()) applyTheme(pageThemeDefault(),false); })
    .observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','class']}); }catch(_){}
  document.getElementById('pgTheme').addEventListener('click',function(e){var b=e.target.closest('[data-pgtheme]');if(b)applyTheme(pageThemeDefault(),false);});   /* старі кнопки капсули: тема одна — лише за застосунком */
  document.getElementById('pgUndoBtn').onclick=function(){doUndo();};
  document.getElementById('pgShowHiddenBtn').onclick=function(){
    pgShowHidden=!pgShowHidden;
    this.classList.toggle('on',pgShowHidden);
    this.title=pgShowHidden?'Ховати блоки з умовою знову':'Показати сховані умовою блоки';
    render();
  };

  // ── назва сторінки → назва папки ──
  var pgTitle=document.getElementById('pgTitle');
  /* назва в документі = назва папки: зберігаємо, коли людина закінчила (Enter або вийшла з поля).
     Раніше поле редагувалось, але нічого не писалось — назва поверталась (10.10.2026). */
  function pgTitleCommit(){
    var b=bridge(); if(!b||!b.renameFolder) return;
    var v=pgTitle.value.trim();
    if(!v){ pgTitle.value=b.folderName()||''; return; }
    b.renameFolder(v);
  }
  pgTitle.addEventListener('change',pgTitleCommit);
  pgTitle.addEventListener('keydown',function(e){
    if(e.key==='Enter'){ e.preventDefault(); pgTitle.blur(); }
    else if(e.key==='Escape'){ var b=bridge(); pgTitle.value=(b&&b.folderName())||pgTitle.value; pgTitle.blur(); }
  });

  // ── back ──
  document.getElementById('pgBack').onclick=function(){
    var g=window.__flowExitPage; if(g){g();return;}
    if(window.__show)window.__show('scr-home');
  };

  // ── кнопка «+ Додати блок»: створює порожній рядок і одразу відкриває меню ──
  var addBtn=document.getElementById('pgAddBlock');
  /* останній блок, де стояв курсор: «＋» нижнього поля вставляє під ним (19.11.2026), а не в кінець */
  var pgLastEdit='';
  /* фокус, тап або набір — будь-що з цього каже, де людина пише (фокус не завжди приходить, напр. у неактивному вікні) */
  ['focusin','click','input'].forEach(function(t){ editor.addEventListener(t,pgTrackEdit); });
  function pgTrackEdit(e){
    var el=e.target&&e.target.closest&&e.target.closest('[data-edit]'); if(!el)return;
    if(pgLastEdit===el.dataset.edit&&e.type!=='focusin')return;
    pgLastEdit=el.dataset.edit;
    /* порада один раз на пристрої (лише памʼять браузера): на телефоні ручок нема — пересувають утриманням */
    try{ if(window.matchMedia('(hover:none)').matches&&!localStorage.getItem('pg_tip_lift')){ localStorage.setItem('pg_tip_lift','1'); plToast('Порада: утримай блок, щоб пересунути'); } }catch(_){}
  }
  function pgAddViaMenu(underCursor){
    if(!bridge())return;
    var nb={id:uid(),type:'note',text:''};
    var lc=underCursor&&pgLastEdit?locate(pgLastEdit):null;
    if(lc) lc.arr.splice(lc.idx+1,0,nb); else pgResolve().arr.push(nb);
    save(); render();
    slashCtx=nb.id; openSlash(); pgAddPending=nb.id;
  }
  if(addBtn) addBtn.onclick=function(){ pgAddViaMenu(false); };

  /* ── Нижнє поле документа (16.10.2026 етап 3; 17.10.2026 — чернетка з кількох рядків) ──
     «＋» — усі блоки (те саме меню, що й «＋ Додати блок»). Поле — чернетка: Enter — новий рядок того ж типу,
     Т · Завдання · Список міняють тип рядка з курсором; порожнє завдання/пункт + Enter — назад у текст;
     ↑ (або ⌘/Ctrl+Enter) — усі рядки разом у кінець документа, кожен окремим блоком, одним «Скасувати». */
  /* картка B3 (21.11.2026): поле — «живий» текст з оформленням; панель оформлення (08b-rich-text.js) говорить із ним через pgcApi */
  var pgcApi=null;
  (function(){
    var box=document.getElementById('pgComposer'); if(!box) return;
    var wrap=document.getElementById('pgcLines'), send=document.getElementById('pgcSend'),
        modes=document.getElementById('pgcModes'), count=document.getElementById('pgcCount'),
        scr=document.getElementById('scr-page');
    var PH={note:'Написати…', task:'Завдання…', bullet:'Пункт списку…', num:'Пункт…', h1:'Заголовок…', h2:'Підзаголовок…'},
        NAME={note:'текст', task:'завдання', bullet:'пункт списку', num:'нумерований пункт', h1:'заголовок', h2:'підзаголовок'};
    var lines=[{t:'note',text:''}], cur=0;
    function plR(n){ var m10=n%10, m100=n%100; return (m10===1&&m100!==11)?'рядок':(m10>=2&&m10<=4&&(m100<12||m100>14))?'рядки':'рядків'; }
    function filled(){ return lines.filter(function(l){ return l.text.trim(); }); }
    /* поле як у чаті (15.11.2026): «Т · Завдання · Список» — одна кнопка зі значком поточного типу,
       тап — коротке меню. Старі кнопки #pgcModes лишаються схованими: тип міняє їхній же обробник. */
    var field=box.querySelector('.pgc-field'), modeBtn=document.createElement('button'), modeMenu=document.createElement('div');
    modeBtn.type='button'; modeBtn.className='pgc-mode'; modeBtn.setAttribute('aria-haspopup','true'); modeBtn.setAttribute('aria-expanded','false');
    modeMenu.className='pgc-mmenu'; modeMenu.hidden=true; modeMenu.setAttribute('role','menu');
    var MIC={}; modes.querySelectorAll('[data-pgcmode]').forEach(function(b){ MIC[b.dataset.pgcmode]=b.innerHTML; });
    modeMenu.innerHTML=['note','task','bullet'].map(function(k){ return '<button type="button" role="menuitemradio" data-pgcm="'+k+'">'+(MIC[k]||'')+'<span>'+({note:'Текст',task:'Завдання',bullet:'Список'})[k]+'</span></button>'; }).join('');
    if(field){ field.insertBefore(modeBtn, field.firstChild); field.appendChild(send); box.appendChild(modeMenu); }
    function menuOpen(on){ modeMenu.hidden=!on; modeBtn.setAttribute('aria-expanded',String(on)); }
    // не забираємо фокус у рядка — інакше на iPhone ховається клавіатура
    [modeBtn,modeMenu].forEach(function(el){ el.addEventListener('pointerdown',function(e){ e.preventDefault(); }); el.addEventListener('mousedown',function(e){ e.preventDefault(); }); });
    modeBtn.onclick=function(){ menuOpen(modeMenu.hidden); };
    modeMenu.addEventListener('click',function(e){ var b=e.target.closest('[data-pgcm]'); if(!b) return;
      var o=modes.querySelector('[data-pgcmode="'+b.dataset.pgcm+'"]'); if(o) o.click(); menuOpen(false); });
    document.addEventListener('pointerdown',function(e){ if(!modeMenu.hidden&&!modeMenu.contains(e.target)&&e.target!==modeBtn&&!modeBtn.contains(e.target)) menuOpen(false); },true);
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!modeMenu.hidden) menuOpen(false); });
    function syncBar(){
      var t=(lines[cur]||lines[0]).t, n=filled().length;
      modeBtn.innerHTML=MIC[t]||''; modeBtn.setAttribute('aria-label','Тип рядка: '+(NAME[t]||'текст')+' — змінити');
      modeMenu.querySelectorAll('[data-pgcm]').forEach(function(b){ var on=b.dataset.pgcm===t; b.classList.toggle('on',on); b.setAttribute('aria-checked',String(on)); });
      modes.querySelectorAll('[data-pgcmode]').forEach(function(b){ var on=b.dataset.pgcmode===t; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); });
      count.textContent=n>1?(n+' '+plR(n)+' разом'):'';
      send.disabled=!n;
      wrap.querySelectorAll('.pgc-ln').forEach(function(r,i){ r.classList.toggle('cur',lines.length>1&&i===cur); });
    }
    function draw(focusIdx){
      wrap.textContent='';
      lines.forEach(function(l,i){
        var row=document.createElement('div'); row.className='pgc-ln'; row.dataset.t=l.t;
        var mk=document.createElement('span'); mk.className='pgc-mk'; mk.setAttribute('aria-hidden','true');
        // «живий» рядок: оформлення як у документі; показ — txHTML (спершу esc), запис — txFromDom (позначки **…**)
        var inp=document.createElement('div'); inp.className='pgc-in'; inp.contentEditable='true'; inp.setAttribute('role','textbox');
        inp.innerHTML=typeof txHTML==='function'?txHTML(l.text):esc(l.text); inp.dataset.i=i;
        inp.setAttribute('enterkeyhint','enter'); inp.setAttribute('autocapitalize','sentences');
        inp.dataset.ph=PH[l.t]||PH.note;
        inp.setAttribute('aria-label','Рядок '+(i+1)+': '+NAME[l.t]);
        row.appendChild(mk); row.appendChild(inp); wrap.appendChild(row);
      });
      syncBar();
      if(focusIdx!=null){ var x=wrap.querySelector('[data-i="'+focusIdx+'"]');
        // прокручуємо лише список рядків у полі: scrollIntoView на iPhone смикав усю сторінку (23.11.2026)
        if(x){ caretEnd(x); var rw=x.parentNode, top=rw.offsetTop, bot=top+rw.offsetHeight;
          if(top<wrap.scrollTop) wrap.scrollTop=top; else if(bot>wrap.scrollTop+wrap.clientHeight) wrap.scrollTop=bot-wrap.clientHeight; } }
    }
    // курсор має бути саме в цьому рядку (Firefox без caretRangeFromPoint лишає його деінде) — інакше ставимо в кінець
    function pgcCaretIn(el){ var s=window.getSelection(); if(!s||!s.rangeCount||!el.contains(s.getRangeAt(0).startContainer)) caretEnd(el); }
    function lnText(el){ return typeof txFromDom==='function'?txFromDom(el):(el.textContent||''); }
    // курсор на самому початку рядка (для Backspace) і поставити курсор після n-го символу тексту
    function caretAtStart(el){ var s=window.getSelection(); if(!s||!s.rangeCount||!s.isCollapsed) return false;
      var r=document.createRange(); r.selectNodeContents(el); r.setEnd(s.anchorNode,s.anchorOffset); return r.toString()===''; }
    function caretAt(el,n){ var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null), t, left=n;
      while((t=w.nextNode())){ if(left<=t.nodeValue.length){ var r=document.createRange(); r.setStart(t,left); r.collapse(true); var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); return; } left-=t.nodeValue.length; }
      caretEnd(el); }
    function idx(e){ var t=e.target; return t&&t.classList&&t.classList.contains('pgc-in')?+t.dataset.i:-1; }
    wrap.addEventListener('input',function(e){ var i=idx(e); if(i<0) return;
      var el=e.target, t=lnText(el);
      if(!t.replace(/\n/g,'')&&el.innerHTML){ el.innerHTML=''; t=''; }   // порожній рядок — без <br>, щоб видно підказку
      // «/» на порожньому рядку — меню блоків прямо в картці (як у документі)
      if(t==='/'&&typeof pgcBlocks==='function'){ el.innerHTML=''; lines[i].text=''; syncBar(); pgcBlocks(true); return; }
      lines[i].text=t; syncBar(); });
    wrap.addEventListener('focusin',function(e){ var i=idx(e); if(i<0) return; cur=i; syncBar(); });
    wrap.addEventListener('keydown',function(e){
      var i=idx(e); if(i<0||e.isComposing) return; var l=lines[i];
      if(e.key==='Enter'){
        e.preventDefault();
        if(e.metaKey||e.ctrlKey){ sendAll(); return; }
        if(!l.text.trim()&&l.t!=='note'){ l.t='note'; draw(i); return; }   // вихід зі списку, як у Нотатках
        // Enter посеред рядка — ділить його: усе після курсора (з оформленням) іде в новий рядок
        var tail='', sel=window.getSelection();
        if(sel&&sel.rangeCount){ var rg=sel.getRangeAt(0).cloneRange(); rg.deleteContents(); var rt=document.createRange(); rt.setStart(rg.startContainer,rg.startOffset); rt.setEnd(e.target,e.target.childNodes.length);
          var tmp=document.createElement('div'); tmp.appendChild(rt.extractContents()); tail=lnText(tmp); }
        l.text=lnText(e.target);
        lines.splice(i+1,0,{t:l.t,text:tail}); cur=i+1; draw(i+1);
        var nx=wrap.querySelector('[data-i="'+(i+1)+'"]'); if(nx) caretAt(nx,0);
        return;
      }
      if(e.key==='Backspace'&&caretAtStart(e.target)){
        if(l.t!=='note'){ e.preventDefault(); l.t='note'; draw(i); return; }   // спершу знімаємо галочку / крапку
        if(i>0){ e.preventDefault(); var pv=lines[i-1], at=(typeof txPlain==='function'?txPlain(pv.text):pv.text).replace(/\n/g,'').length;
          pv.text+=l.text; lines.splice(i,1); cur=i-1; draw(i-1);
          var pi=wrap.querySelector('[data-i="'+(i-1)+'"]'); if(pi) caretAt(pi,at); }
        return;
      }
      if(e.key==='ArrowUp'&&i>0){ e.preventDefault(); var u=wrap.querySelector('[data-i="'+(i-1)+'"]'); if(u) u.focus(); return; }
      if(e.key==='ArrowDown'&&i<lines.length-1){ e.preventDefault(); var d=wrap.querySelector('[data-i="'+(i+1)+'"]'); if(d) d.focus(); return; }
    });
    // вставили кілька рядків — кожен стає рядком чернетки того ж типу
    // перетягнутий шматок сторінки — так само через позначки, а не сирим HTML (чужі картинки з мережі тощо)
    wrap.addEventListener('drop',function(e){
      var i=idx(e); if(i<0) return; e.preventDefault();   // завжди: інакше Safari сам вставив би перетягнуту картинку-файл
      var dt=e.dataTransfer; if(!dt) return;
      var html='', txt=''; try{ html=dt.getData('text/html')||''; txt=dt.getData('text/plain')||''; }catch(_){}
      if(!html&&!txt) return;
      try{ if(document.caretRangeFromPoint){ var cr=document.caretRangeFromPoint(e.clientX,e.clientY); if(cr){ e.target.focus(); var sl=window.getSelection(); sl.removeAllRanges(); sl.addRange(cr); } } }catch(_){}
      pgcCaretIn(e.target);
      var marks=((html&&typeof txFromHTML==='function'?txFromHTML(html):'')||txt).replace(/\r?\n+/g,' ');
      document.execCommand('insertHTML',false,typeof txHTML==='function'?txHTML(marks):esc(marks)); lines[i].text=lnText(e.target); syncBar();
    });
    // вставка: чужий HTML спершу стає позначками (у поле не потрапляє жоден сторонній тег); кілька рядків — кілька рядків чернетки
    wrap.addEventListener('paste',function(e){
      var i=idx(e); if(i<0) return; var cd=e.clipboardData||window.clipboardData; if(!cd) return;
      var html='', txt=''; try{ html=cd.getData('text/html')||''; txt=cd.getData('text')||''; }catch(_){}
      e.preventDefault();
      var marks=(html&&typeof txFromHTML==='function'?txFromHTML(html):'')||txt; if(!marks) return;
      pgcCaretIn(e.target);
      if(marks.indexOf('\n')<0){ document.execCommand('insertHTML',false,typeof txHTML==='function'?txHTML(marks):esc(marks)); lines[i].text=lnText(e.target); syncBar(); return; }
      var parts=marks.replace(/\r/g,'').split('\n').map(function(x){ return x.trim(); }).filter(Boolean); if(!parts.length) return;
      // кілька рядків — з місця курсора: що було після нього, іде в кінець останнього вставленого
      var tail='', sl2=window.getSelection();
      if(sl2&&sl2.rangeCount){ var rg=sl2.getRangeAt(0).cloneRange(); rg.deleteContents(); var rt=document.createRange(); rt.setStart(rg.startContainer,rg.startOffset); rt.setEnd(e.target,e.target.childNodes.length);
        var tmp=document.createElement('div'); tmp.appendChild(rt.extractContents()); tail=lnText(tmp); }
      var l=lines[i]; l.text=lnText(e.target)+parts[0];
      var add=parts.slice(1).map(function(x){ return {t:l.t,text:x}; });
      if(add.length) add[add.length-1].text+=tail; else l.text+=tail;
      Array.prototype.splice.apply(lines,[i+1,0].concat(add)); cur=i+add.length; draw(cur);
    });
    // кнопки типу не забирають фокус у рядка (інакше на iPhone ховається клавіатура)
    modes.addEventListener('pointerdown',function(e){ if(e.target.closest('[data-pgcmode]')) e.preventDefault(); });
    modes.addEventListener('mousedown',function(e){ if(e.target.closest('[data-pgcmode]')) e.preventDefault(); });
    modes.querySelectorAll('[data-pgcmode]').forEach(function(b){ b.onclick=function(){ var l=lines[cur]||lines[0]; l.t=b.dataset.pgcmode; draw(cur); }; });
    send.addEventListener('pointerdown',function(e){ e.preventDefault(); });
    send.addEventListener('mousedown',function(e){ e.preventDefault(); });
    function sendAll(){
      var add=filled(); if(!add.length||!bridge()) return;
      var arr=pgResolve().arr, made=[], last=arr[arr.length-1], reuse=null, was=null;
      // заголовок — без позначок оформлення (і для «заповнити порожній рядок», і для повтору ↷)
      add=add.map(function(l){ var t=l.text.trim(); if(typeof TX_RICH!=='undefined'&&!TX_RICH[l.t]&&typeof txPlainKeep==='function') t=txPlainKeep(t); return {t:l.t,text:t}; });
      add.forEach(function(l,k){
        var t=l.text;
        if(!k&&!(l.t==='note'&&pgUrlOnly(t))&&last&&last.type==='note'&&!String(last.text||'').trim()&&!(last.children&&last.children.length)){
          // порожній рядок у кінці («Пишіть…») — заповнюємо його, а не ставимо запис після нього
          reuse=last; was={type:last.type,text:last.text,done:last.done};
          last.type=l.t; last.text=t; if(l.t==='task') last.done=false; made.push(last); return;
        }
        /* рядок-адреса (пост із соцмережі, відео, сайт) — одразу картка «Вкладення», а не текст (27.11.2026) */
        var lu=(l.t==='note')?pgUrlOnly(t):'';
        var nb=lu?{id:uid(),type:'attach',sub:pgAttSub(lu),url:lu,title:''}:{id:uid(),type:l.t,text:t};
        if(l.t==='task') nb.done=false; arr.push(nb); made.push(nb);
      });
      var fresh=made.filter(function(b){ return b!==reuse; }), redo=add.map(function(l){ return {t:l.t,text:l.text.trim()}; });
      pushOp(function(){   // одне «Скасувати» — прибирає весь пакет
        fresh.forEach(function(b){ var j=arr.indexOf(b); if(j>=0) arr.splice(j,1); });
        if(reuse){ reuse.type=was.type; reuse.text=was.text; if(was.done==null) delete reuse.done; else reuse.done=was.done; }
      },function(){
        if(reuse){ reuse.type=redo[0].t; reuse.text=redo[0].text; if(redo[0].t==='task') reuse.done=false; }
        fresh.forEach(function(b){ if(arr.indexOf(b)<0) arr.push(b); });
      });
      save(); render();
      /* одноразові посилання (підтвердження, вхід, відписка) самі не відкриваємо — лише кнопкою */
      fresh.forEach(function(b){ if(b.type==='attach'&&b.sub!=='audio'&&!PG_ONCE_URL.test(b.url||'')) pgPreview(b.id,false); });   /* картка поста — тягнемо прев'ю (08-w-projects-hub.js) */
      var lastT=lines[lines.length-1].t; lines=[{t:lastT,text:''}]; cur=0; draw(0);
      var rb=editor.querySelector('.pgb[data-id="'+made[made.length-1].id+'"]');
      if(rb){ try{ rb.scrollIntoView({block:'nearest',behavior:'smooth'}); }catch(_){} }
      made.forEach(function(b){ var el=editor.querySelector('.pgb[data-id="'+b.id+'"]'); if(el){ el.classList.add('pg-born'); setTimeout(function(){ try{ el.classList.remove('pg-born'); }catch(_){} },900); } });
    }
    pgcApi={
      box:box,
      isLine:function(el){ return !!(el&&el.classList&&el.classList.contains('pgc-in')&&wrap.contains(el)); },
      save:function(el){ var i=+el.dataset.i; if(lines[i]){ lines[i].text=lnText(el); syncBar(); } },
      // рядок беремо з поля, де курсор (el), а не з «поточного»: подія фокусу приходить не завжди
      type:function(el){ var i=el&&el.dataset?+el.dataset.i:cur; return (lines[i]||lines[cur]||lines[0]).t; },
      // nofocus — з панелі «⋯»: не повертати фокус, інакше на iPhone вискочить клавіатура
      setType:function(t,el,nofocus){ var i=el&&el.dataset&&lines[+el.dataset.i]?+el.dataset.i:cur; cur=i; var l=lines[i]||lines[0]; var le=wrap.querySelector('[data-i="'+i+'"]'); if(le) l.text=lnText(le); l.t=t; draw(nofocus?null:i); },
      line:function(i){ return wrap.querySelector('[data-i="'+i+'"]'); },
      empty:function(){ return !filled().length; }
    };
    document.getElementById('pgcPlus').onclick=function(){ if(typeof pgcBlocks==='function') pgcBlocks(); else pgAddViaMenu(true); };
    send.onclick=sendAll;
    draw(null);
    // клавіатура iPhone: поле тримається над нею (iOS не зсуває fixed-елементи сам), як у Каналі.
    // 23.11.2026: ЄДИНИЙ власник позиції поля — раз на кадр, без порогу і без ховання на час руху
    // (раніше поле стрибало на порозі 120 px і блимало, бо 08b-rich-text.js гасило його на кожен рух екрана).
    // Поки клавіатура відкрита, поле росте не вище половини видимої частини — інакше залазило під верх.
    var vv=window.visualViewport;
    // 29.11.2026 (iPhone з іконки: поле ховалось під клавіатурою від першого дотику, хоча в браузері все сходилось):
    // більше НЕ рахуємо bottom формулою «висота клавіатури», а МІРЯЄМО, де поле справді стоїть, і доводимо
    // його низ до низу видимої частини. Так байдуже, як саме iOS зсуває екран чи до чого чіпляє fixed.
    // І ще ~1,2 с після дотику перевіряємо кожен кадр: iPhone повідомляє про клавіатуру із запізненням або ніяк.
    if(vv){ var kbQ=false, kbH=-1, kbUntil=0;
      var kbApply=function(){ kbQ=false;
        if(!scr.classList.contains('active')){ if(kbH!==0){ box.style.bottom=''; wrap.style.maxHeight=''; document.body.style.removeProperty('--pgc-kb'); kbH=0; } return; }
        // відкрита панель «⋯» (08b-rich-text.js) сама тримає картку над собою; після неї — рахуємо наново
        if(box.classList.contains('pgc-panemode')){ kbH=-1; return; }
        // висота клавіатури — без offsetTop (як kbHeight у 27-canvas.js): коли iPhone сам зсуває екран до поля,
        // offsetTop росте, а клавіатура та сама
        var h=Math.max(0, Math.round(window.innerHeight - vv.height));
        if(h<40) h=0;   // смуга браузера / заокруглення — не клавіатура
        // + острівці Safari над клавіатурою (iOS 26 їх не рахує — window.kbAcc, 03-platform.js)
        var acc=h?window.kbAcc(h):0;
        if(h!==kbH){ kbH=h;
          wrap.style.maxHeight = h ? Math.max(76, Math.round(vv.height*0.5)-60-acc)+'px' : '';
          document.body.style.setProperty('--pgc-kb', (h+acc)+'px'); }
        var target=null;
        if(!h){ if(box.style.bottom) box.style.bottom=''; }
        else if(!box.hidden){
          target=Math.round(vv.offsetTop + vv.height - acc - 8);   // де має бути низ поля
          var r=box.getBoundingClientRect(), cur=parseFloat(box.style.bottom);
          if(isNaN(cur)) cur=parseFloat(getComputedStyle(box).bottom)||0;
          var nb=Math.round(Math.max(0, Math.min(window.innerHeight-60, cur + (r.bottom - target))));
          if(Math.abs(nb-cur)>=1) box.style.bottom=nb+'px';
        }
        if(performance.now()<kbUntil) kb();   // клавіатура ще їде — дивимось і наступний кадр
      };
      var kb=function(){ if(kbQ) return; kbQ=true; requestAnimationFrame(kbApply); };
      var kbWatch=function(){ kbUntil=performance.now()+1200; kb(); };
      vv.addEventListener('resize',kb); vv.addEventListener('scroll',kb);
      window.addEventListener('resize',kb);   // якщо iOS таки стискає саме вікно
      document.addEventListener('focusin',function(e){ if(scr.contains(e.target)||box.contains(e.target)) kbWatch(); });
      document.addEventListener('focusout',function(e){ if(scr.contains(e.target)||box.contains(e.target)) kbWatch(); }); }
    // видно лише в документі (і не в «Стрічці» папки); на ноутбуці — по ширині колонки документа
    function sync(){
      var on=scr.classList.contains('active')&&!scr.classList.contains('lk-feedmode')&&!!bridge();
      box.hidden=!on; scr.classList.toggle('pgc-on',on); document.body.classList.toggle('pgc-live',on);
      if(!on) return;
      var doc=scr.querySelector('.pg-doc'); if(!doc) return;
      // по центру колонки, не ширше 760px — широке поле лізло під котика праворуч (16.10.2026)
      if(window.innerWidth>=1024){ var r=doc.getBoundingClientRect(), w=Math.max(240,Math.min(760,r.width-24)); box.style.left=Math.round(r.left+(r.width-w)/2)+'px'; box.style.width=w+'px'; }
      else { box.style.left=''; box.style.width=''; }
    }
    try{ new MutationObserver(sync).observe(scr,{attributes:true,attributeFilter:['class']}); }catch(_){}
    // зміни — у наступному кадрі: інакше два спостерігачі смикають один одного в тому самому кадрі,
    // і браузер кидає «ResizeObserver loop…», а програма показує її як помилку (17.10.2026)
    function later(fn){ var q=false; return function(){ if(q) return; q=true; requestAnimationFrame(function(){ q=false; fn(); }); }; }
    try{ var docEl=scr.querySelector('.pg-doc'); if(docEl&&window.ResizeObserver) new ResizeObserver(later(sync)).observe(docEl); }catch(_){}   // ноутбук: панель «Звʼязки» звужує колонку
    // висота поля (росте з рядками) — котик-напарник тримається над ним (--pgc-h у 02-page-editor.css)
    try{ if(window.ResizeObserver) new ResizeObserver(later(function(){ document.body.style.setProperty('--pgc-h',(box.hidden?0:box.offsetHeight)+'px'); })).observe(box); }catch(_){}
    window.addEventListener('resize',sync);
    sync();
  })();

  // ── віджет «Відлік»: живий циферблат ──
  var CD_MONTHS=['січ','лют','бер','кві','тра','чер','лип','сер','вер','жов','лис','гру'];
  function cdFmt(t){
    if(!t)return '';
    var d=new Date(t+'T00:00:00'); if(isNaN(+d))return t;
    return d.getDate()+' '+CD_MONTHS[d.getMonth()]+' '+d.getFullYear();
  }
  function cdHTML(b){
    var id=b.id, tgt=b.target||'';
    var head='<div class="pgcd-hd"><span class="pgcd-ic">'+pgsIc('countdown')+'</span>'
      +'<div class="pgcd-tt pg-empty" contenteditable="true" data-ph="Назва відліку…" data-edit="'+id+'">'+esc(b.title||'')+'</div>'
      +'<button class="pgcd-dt" data-pgcdcal="'+id+'">'+(tgt?cdFmt(tgt):'обрати дату')+'</button>'
      +'<button class="pgcd-more" data-pgcdmore="'+id+'">⋯</button></div>';
    var body=tgt
      ? '<div class="pgcd-big"><span class="pgcd-days" data-cdd>—</span><span class="pgcd-dl">днів</span></div>'
        +'<div class="pgcd-segs">'
        +'<div class="pgcd-seg"><b data-cdh>—</b><span>год</span></div>'
        +'<div class="pgcd-seg"><b data-cdm>—</b><span>хв</span></div>'
        +'<div class="pgcd-seg"><b data-cds>—</b><span>сек</span></div></div>'
      : '<div class="pgcd-empty">Тапни «обрати дату» — і відлік оживе.</div>';
    return '<div class="pg-content"><div class="pgcd" data-pgcdwrap data-target="'+esc(tgt)+'">'+head+body+'</div></div>';
  }

