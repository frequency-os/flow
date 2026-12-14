  /* ════════ Дрібний досвід чату AI Core (83-ai-chat-ux.js, 14.12.2026) ════════
     Чотири речі, які люди чекають від сучасного AI-чату (взято як ідеї з відкритих проєктів: assistant-ui, Vercel Chatbot, Open WebUI):
       A. «Копіювати» під відповіддю (лише текст відповіді, без карток);
       B. «Зупинити» — кнопка надсилання під час відповіді стає ■ (і Esc): обривається той самий запит (aiUserStop, 11-ai-flow.js),
          отриманий текст лишається, помилки нема;
       C. «Вниз» — коли розмову прокрутили вгору, а внизу є нове;
       E. доступність: окремий невидимий aria-live для нових відповідей, повага до prefers-reduced-motion (56-ai-chat-ux.css).
     Нічого не пише в дані: лише вигляд. Єдиний гачок у розмові — кінець aiRenderBody (15-flow-spot.js). */
  const aiuxT=(uk,en)=>{ try{ return (window.flowLang&&window.flowLang())==='en'?en:uk; }catch(_){ return uk; } };
  window.aiuxStopNote=()=>aiuxT('⏹ Зупинено. Те, що встигло зберегтись, лишилось.','⏹ Stopped. Anything already saved stays.');
  const AIUX_COPY='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
  const AIUX_STOP='<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
  const AIUX_DOWN='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
  let aiuxAnn=-1;   // скільки повідомлень уже озвучено екранному читачу; -1 — ще не знаємо (історію не озвучуємо)

  function aiuxMsgText(mi){
    const m=aiChatMsgs[mi]; if(!m) return '';
    const pr=m.folderPrivate?{text:aiStreamText(m.content)}:aiParseBlocks(m.content);
    return String(pr.text||'').trim();
  }
  function aiuxCopy(text){
    const ok=()=>{ try{ plToast(aiuxT('Скопійовано','Copied')); }catch(_){} };
    const fallback=()=>{
      try{ const ta=document.createElement('textarea'); ta.value=text; ta.setAttribute('readonly',''); ta.style.cssText='position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(ta); ta.select(); const done=document.execCommand('copy'); ta.remove(); if(done) ok(); else plToast(aiuxT('Не вдалося скопіювати','Could not copy')); }
      catch(_){ try{ plToast(aiuxT('Не вдалося скопіювати','Could not copy')); }catch(__){} }
    };
    try{ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(ok,fallback); return; } }catch(_){}
    fallback();
  }
  function aiuxScrollSync(){
    const b=document.getElementById('aiChatBody'), d=document.getElementById('aiuxDown'); if(!b||!d) return;
    d.hidden=!(b.scrollHeight-b.scrollTop-b.clientHeight>160);
  }
  /* F. «Що далі»: 1–3 чіпи під ОСТАННЬОЮ відповіддю — за тим, що в ній було (картка/слід дня, цілей, грошей, запис витрати).
     Правила на пристрої: без додаткового виклику моделі. Тап надсилає текст як звичайне повідомлення (видно в розмові) або починає діалог. */
  function aiuxNext(){
    const n=aiChatMsgs.length, m=aiChatMsgs[n-1];
    if(!m||m.role!=='assistant'||m.streaming||m.err||m.folderPrivate||aiBusy||aiMentorFk) return [];
    const kinds=new Set((m.widgets||[]).map(w=>w.kind));
    if(m.dcard) kinds.add('day'); if(m.wcard) kinds.add('wallet'); if(m.gcard) kinds.add('goals');
    const sh=(m.trace&&Array.isArray(m.trace.shelf))?m.trace.shelf:[];
    sh.forEach(x=>{ if(x.k==='day') kinds.add('day'); else if(x.k==='goals') kinds.add('goals'); else if(x.k==='fin') kinds.add('wallet'); });
    const money=!aiSectionOff('finance');
    const out=[], add=(uk,en,kind,send)=>{ if(!out.some(c=>c.uk===uk)) out.push({uk,en,kind,send}); };
    const shown=k=>(m.widgets||[]).some(w=>w.kind===k)||(k==='day'&&m.dcard)||(k==='wallet'&&m.wcard)||(k==='goals'&&m.gcard);
    if(m.scs&&m.scs.wallet){ add('Записати ще витрату','Log another expense','act','spend'); add('Що по грошах?','How is my money?','send','Що по грошах?'); }
    else {
      if(kinds.has('day')){ if(!shown('day')) add('Покажи мій день','Show my day','send','Покажи мій день'); add('Що зараз найважливіше?','What matters most right now?','send','Що зараз найважливіше?'); }
      if(kinds.has('wallet')&&money){ if(!shown('wallet')) add('Що по грошах?','How is my money?','send','Що по грошах?'); add('Записати витрату','Log an expense','act','spend'); }
      if(kinds.has('goals')){ if(!shown('goals')) add('Що по цілях?','How are my goals?','send','Що по цілях?'); add('Який наступний крок?','What is the next step?','send','Який наступний крок до головної цілі?'); }
    }
    return out.slice(0,3);
  }
  /* D. «Редагувати» останнє повідомлення — лише коли останній хід НІЧОГО не змінював (інакше повторне надсилання задвоїло б зміну):
     відповідь без кроків агента, без запису витрати, без застосованих змін і без вкладень. Обмін прибирається з історії, текст іде в поле. */
  function aiuxEditable(){
    const n=aiChatMsgs.length; if(aiBusy||n<2||aiMentorFk) return false;
    const a=aiChatMsgs[n-1], u=aiChatMsgs[n-2];
    if(!a||!u||a.role!=='assistant'||u.role!=='user'||a.streaming||a.folderPrivate) return false;
    if(a.applied||(a.trace&&a.trace.steps&&a.trace.steps.length)||(a.scs&&a.scs.wallet)) return false;
    if(/📎/.test(String(u.content||''))) return false;
    return !!String(u.content||'').trim();
  }
  function aiuxEdit(){
    if(!aiuxEditable()) return false;
    const n=aiChatMsgs.length, text=String(aiChatMsgs[n-2].content||'');
    aiChatMsgs.splice(n-2,2); aiChatSave(); aiRenderBody();
    const inp=document.getElementById('aiInput');
    if(inp){ inp.value=text; inp.focus(); try{ inp.setSelectionRange(text.length,text.length); }catch(_){} }
    try{ plToast(aiuxT('Повідомлення в полі — виправ і надішли','Message is in the box — edit and send')); }catch(_){}
    return true;
  }
  function aiuxEditRender(el){
    el.querySelectorAll('.aiux-edit').forEach(x=>x.remove());
    if(!aiuxEditable()) return;
    const us=el.querySelectorAll('.ai-clog .ai-msg.u'); const u=us[us.length-1]; if(!u) return;
    const b=document.createElement('button'); b.type='button'; b.className='aiux-edit';
    b.setAttribute('aria-label',aiuxT('Редагувати повідомлення','Edit message'));
    b.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/></svg><span>'+aiuxT('Редагувати','Edit')+'</span>';
    u.insertAdjacentElement('afterend',b);
  }
  function aiuxNextRender(el){
    el.querySelectorAll('.aiux-next').forEach(x=>x.remove());
    const clog=el.querySelector('.ai-clog'); if(!clog) return;
    const list=aiuxNext(); if(!list.length) return;
    const d=document.createElement('div'); d.className='aiux-next aiwd-chips'; d.setAttribute('role','group'); d.setAttribute('aria-label',aiuxT('Що далі','Next'));
    d.innerHTML=list.map(c=>`<button type="button" class="aiwd-chip" data-aiux-${c.kind}="${esc(aiuxT(c.send,c.en))}">${esc(aiuxT(c.uk,c.en))}</button>`).join('');
    clog.appendChild(d);
  }
  function aiuxAfterRender(el){
    const scr=document.getElementById('aiScr'); if(!scr) return;
    // A. «Копіювати» під кожною завершеною відповіддю
    el.querySelectorAll('.ai-msg.a[data-mi]').forEach(d=>{
      if(d.querySelector('.aiux-copy')) return;
      if(!aiuxMsgText(+d.dataset.mi)) return;
      const b=document.createElement('button'); b.type='button'; b.className='aiux-copy'; b.dataset.aiuxCopy=d.dataset.mi;
      b.setAttribute('aria-label',aiuxT('Копіювати відповідь','Copy reply')); b.innerHTML=AIUX_COPY+'<span>'+aiuxT('Копіювати','Copy')+'</span>';
      d.appendChild(b);
    });
    // B. кнопка надсилання ↔ «Зупинити» на час відповіді
    const send=document.getElementById('aiSend');
    if(send){
      if(!send.dataset.aiuxHtml){ send.dataset.aiuxHtml=send.innerHTML; send.dataset.aiuxLabel=send.getAttribute('aria-label')||send.title||''; }
      if(aiBusy){ send.classList.add('aiux-stop'); send.innerHTML=AIUX_STOP; send.setAttribute('aria-label',aiuxT('Зупинити','Stop')); send.title=aiuxT('Зупинити (Esc)','Stop (Esc)'); }
      else if(send.classList.contains('aiux-stop')){ send.classList.remove('aiux-stop'); send.innerHTML=send.dataset.aiuxHtml; send.setAttribute('aria-label',send.dataset.aiuxLabel); send.title=send.dataset.aiuxLabel; }
    }
    // C. «Вниз»
    const dock=scr.querySelector('.ai-dock');
    if(dock&&!document.getElementById('aiuxDown')){
      const d=document.createElement('button'); d.type='button'; d.id='aiuxDown'; d.className='aiux-down'; d.hidden=true;
      d.setAttribute('aria-label',aiuxT('Вниз','Scroll to latest')); d.innerHTML=AIUX_DOWN; dock.appendChild(d);
    }
    if(!el.dataset.aiuxScroll){ el.dataset.aiuxScroll='1'; el.addEventListener('scroll',aiuxScrollSync,{passive:true}); }
    aiuxScrollSync();
    // E. озвучення нової відповіді (історію й стрімінг не читаємо)
    let live=document.getElementById('aiuxLive');
    if(!live){ live=document.createElement('div'); live.id='aiuxLive'; live.className='aiux-sr'; live.setAttribute('role','status'); live.setAttribute('aria-live','polite'); scr.appendChild(live); }
    const n=aiChatMsgs.length;
    if(aiuxAnn<0) aiuxAnn=n;
    else if(!aiBusy&&n>aiuxAnn){
      const last=aiChatMsgs[n-1];
      if(last&&last.role==='assistant'&&!last.streaming) live.textContent=aiuxMsgText(n-1).slice(0,400);
      aiuxAnn=n;
    }
    aiuxNextRender(el);   // F
    aiuxEditRender(el);   // D
  }
  window.aiuxAfterRender=aiuxAfterRender;

  // кліки — один раз на документ, у фазі захоплення: «Зупинити» має випередити звичайний обробник надсилання
  document.addEventListener('click',e=>{
    if(e.target.closest&&e.target.closest('.aiux-edit')){ e.preventDefault(); aiuxEdit(); return; }
    const nx=e.target.closest&&e.target.closest('.aiux-next .aiwd-chip');
    if(nx){ e.preventDefault(); if(aiBusy) return;
      if(nx.dataset.aiuxAct==='spend'){ try{ if(typeof scsStartDialog==='function') scsStartDialog('spend'); }catch(err){ console.error('aiux act',err); } }
      else if(nx.dataset.aiuxSend){ try{ aiChatSend(nx.dataset.aiuxSend); }catch(err){ console.error('aiux send',err); } }
      return; }
    const t=e.target.closest&&e.target.closest('#aiSend,[data-aiux-copy],#aiuxDown'); if(!t) return;
    if(t.id==='aiSend'){
      if(t.classList.contains('aiux-stop')){ e.preventDefault(); e.stopImmediatePropagation(); try{ window.aiUserStop(); }catch(err){ console.error('aiUserStop',err); } }
      return;
    }
    if(t.id==='aiuxDown'){ const b=document.getElementById('aiChatBody'); if(b){ const rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches; b.scrollTo({top:b.scrollHeight,behavior:rm?'auto':'smooth'}); } return; }
    e.preventDefault(); aiuxCopy(aiuxMsgText(+t.dataset.aiuxCopy));
  },true);
  document.addEventListener('keydown',e=>{
  if(e.key==='ArrowUp'&&e.target&&e.target.id==='aiInput'&&!e.target.value&&!e.shiftKey&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&aiuxEditable()){ e.preventDefault(); aiuxEdit(); return; }
    if(e.key==='Escape'&&aiBusy&&document.getElementById('aiScr')&&!document.querySelector('.asheet')){ try{ window.aiUserStop(); }catch(_){} }
  });
  // нова розмова чи закрите вікно — озвучувати з нуля, а не «усе, що накопичилось»
  document.addEventListener('flowlangchange',()=>{ aiuxAnn=-1; });
