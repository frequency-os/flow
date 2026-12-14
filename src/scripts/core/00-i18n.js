  /* ═══════════════════════════════════════════════════════════════════
     00-i18n.js — рушій перекладів (i18n, «інтернаціоналізація»)
     ═══════════════════════════════════════════════════════════════════
     Як це роблять інші застосунки: у коді не текст, а КЛЮЧ — i18n.t('common.save'),
     а самі тексти лежать у файлах мов (00a-i18n-uk.js, 00b-i18n-en.js).
     Множину рахує браузер (Intl.PluralRules), дати й гроші — теж Intl.

     Чому не просто t(): у коді вже 221 локальна змінна `t`, глобальна функція
     з таким іменем тихо ламалась би всередині них. Тому все під одним іменем
     window.i18n.

     Зі старою системою (підміна словника I18N_DICT у 01-base.js) не конфліктує:
     мову беремо з flowLang(), перемикає її як і раніше flowSetLang().
     Файл має виконуватись РАНІШЕ за 01-… — тому номер 00. */

  window.i18n = (function(){
    const LOC = { uk:{}, en:{} };                       // мова -> { ключ: рядок | {one,few,many,other} }
    const INTL = { uk:'uk-UA', en:'en-US' };            // мова застосунку -> мова для Intl
    const missing = new Set();                          // ключі, яких не знайшли ніде (для налагодження)

    function lang(){
      try{ return (window.flowLang && window.flowLang())==='en' ? 'en' : 'uk'; }catch(_){ return 'uk'; }
    }
    function intl(l){ return INTL[l||lang()] || INTL.uk; }

    // дописати тексти мови; повторний виклик додає, а не стирає
    function add(l, dict){
      if(!LOC[l]) LOC[l] = {};
      Object.keys(dict||{}).forEach(k=>{ LOC[l][k] = dict[k]; });
    }

    // знайти запис: потрібна мова -> українська (основа) -> англійська
    function find(key, l){
      const chain = [l, 'uk', 'en'];
      for(let i=0;i<chain.length;i++){
        const v = LOC[chain[i]] && LOC[chain[i]][key];
        if(v!==undefined) return { v, l:chain[i] };
      }
      return null;
    }
    // «Привіт, {name}» + {name:'Ярослав'} -> «Привіт, Ярослав». Невідомий {x} лишається як є.
    function fill(str, p){
      if(!p) return str;
      return str.replace(/\{(\w+)\}/g, (m,k)=> p[k]!=null ? String(p[k]) : m);
    }

    // i18n.t('ключ', {параметри}) — звичайний рядок
    function t(key, p, l){
      const hit = find(key, l||lang());
      if(!hit){ missing.add(key); return key; }          // ключ замість порожнечі: помилку видно
      if(typeof hit.v!=='string') return key;            // об'єкт множини тут не підходить — див. tp()
      return fill(hit.v, p);
    }
    // i18n.tp('steps.count', 5) — форма за кількістю: 1 крок / 2 кроки / 5 кроків
    function tp(key, n, p, l){
      const lg = l||lang();
      const hit = find(key, lg);
      if(!hit){ missing.add(key); return key; }
      let s = hit.v;
      if(typeof s!=='string'){
        let form = 'other';
        try{ form = new Intl.PluralRules(intl(hit.l)).select(Number(n)); }catch(_){}
        s = s[form]!==undefined ? s[form] : (s.other!==undefined ? s.other : key);
      }
      return fill(s, Object.assign({ n:n }, p||{}));
    }

    // i18n.list('pet.say.spark') — масив фраз потрібною мовою (порожній, якщо ключа нема)
    function list(key, l){
      const hit = find(key, l||lang());
      return hit && Array.isArray(hit.v) ? hit.v.slice() : [];
    }

    // дати, числа, гроші — через Intl, у мові застосунку
    function fmtDate(d, opts, l){
      const dt = d instanceof Date ? d : new Date(d);
      if(isNaN(dt)) return '';
      try{ return new Intl.DateTimeFormat(intl(l), opts||{ day:'numeric', month:'long' }).format(dt); }
      catch(_){ return String(dt); }
    }
    function fmtNum(n, opts, l){
      try{ return new Intl.NumberFormat(intl(l), opts||{}).format(n); }catch(_){ return String(n); }
    }
    function fmtMoney(n, cur, opts, l){
      try{ return new Intl.NumberFormat(intl(l), Object.assign({ style:'currency', currency:cur||'UAH' }, opts||{})).format(n); }
      catch(_){ return fmtNum(n, null, l)+' '+(cur||''); }
    }

    // Дні тижня, починаючи з понеділка: weekdays('short') -> Пн…Нд / Mon…Sun; 'long' -> Понеділок… / Monday…
    function weekdays(width, l){
      const out = [];
      try{
        const f = new Intl.DateTimeFormat(intl(l), { weekday: width||'short' });
        for(let i=0;i<7;i++){                                // 1 січня 2024 — понеділок
          const w = f.format(new Date(2024, 0, 1+i)).replace(/\.$/, '');
          out.push(w.charAt(0).toUpperCase()+w.slice(1));
        }
      }catch(_){}
      return out;
    }

    // Назви місяців і днів. Українські — наші (іменник/родовий/скорочені — як в інтерфейсі),
    // англійські дає Intl. months('nom'|'gen'|'short', {lower}), dows('short'|'long', {sunFirst, lower}).
    const UKM = {
      nom:['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'],
      gen:['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],
      short:['Січ','Лют','Бер','Кві','Тра','Чер','Лип','Сер','Вер','Жов','Лис','Гру']
    };
    const UKD = { short:['Пн','Вт','Ср','Чт','Пт','Сб','Нд'], long:['понеділок','вівторок','середа','четвер','пʼятниця','субота','неділя'] };
    function months(kind, o){
      o = o||{};
      if(lang()==='uk'){
        let a = UKM[kind==='gen'?'gen':kind==='short'?'short':'nom'].slice();
        if(kind==='nom' && o.lower) a = a.map(x=>x.toLowerCase());
        return a;
      }
      try{
        const f = new Intl.DateTimeFormat('en-US',{ month: kind==='short'?'short':'long' });
        return Array.from({length:12}, (_,i)=>f.format(new Date(2024,i,1)));
      }catch(_){ return UKM.nom.slice(); }
    }
    function dows(kind, o){
      o = o||{};
      let a;
      if(lang()==='uk'){
        a = (UKD[kind==='long'?'long':'short']).slice();
        if(o.lower) a = a.map(x=>x.toLowerCase());
      } else {
        try{
          const f = new Intl.DateTimeFormat('en-US',{ weekday: kind==='long'?'long':'short' });
          a = Array.from({length:7}, (_,i)=>f.format(new Date(2024,0,1+i)));   // 1 січня 2024 — понеділок
        }catch(_){ a = UKD.short.slice(); }
      }
      if(o.sunFirst) a = [a[6]].concat(a.slice(0,6));
      return a;
    }
    // live(arr, build) — масив, який сам переписується при зміні мови (на місці, тож const-посилання лишаються чинними)
    function live(arr, build){
      const fill = ()=>{ const v = build(); arr.length = 0; Array.prototype.push.apply(arr, v); };
      fill();
      document.addEventListener('flowlangchange', fill);
      return arr;
    }

    // Мова телефона/браузера: 'uk' або 'en'. Поки лише відповідь на питання —
    // сам вибір мови за нею вмикаємо, коли переклад буде повним (інакше нові
    // користувачі з англійським телефоном побачили б напівпереклад).
    function systemLang(){
      try{
        const n = String((navigator.languages&&navigator.languages[0]) || navigator.language || 'uk').toLowerCase();
        return n.indexOf('uk')===0 ? 'uk' : 'en';
      }catch(_){ return 'uk'; }
    }

    // i18n.onChange(fn) — виконати fn, коли мову перемкнули (flowSetLang кличе подію flowlangchange)
    function onChange(fn){
      document.addEventListener('flowlangchange', e=>{ try{ fn((e&&e.detail&&e.detail.lang)||lang()); }catch(_){} });
    }

    // Статичний HTML (нижня панель, бічна панель): <span data-i18n="nav.home">Огляд</span>
    // і атрибути: data-i18n-attr="title:nav.home;aria-label:nav.homeAria".
    // Текст усередині — запасний, поки скрипти не запустились (і для тих, хто бачить сторінку без JS).
    function apply(root){
      const r = root || document;
      try{
        r.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent = t(el.getAttribute('data-i18n')); });
        r.querySelectorAll('[data-i18n-attr]').forEach(el=>{
          el.getAttribute('data-i18n-attr').split(';').forEach(pair=>{
            const i = pair.indexOf(':'); if(i<1) return;
            el.setAttribute(pair.slice(0,i).trim(), t(pair.slice(i+1).trim()));
          });
        });
      }catch(_){}
    }
    document.addEventListener('DOMContentLoaded', ()=>apply());
    document.addEventListener('flowlangchange', ()=>apply());

    return {
      add, t, tp, list, months, dows, live, lang, systemLang, onChange, apply, weekdays, fmtDate, fmtNum, fmtMoney,
      has: (key, l)=> !!(LOC[l||lang()] && LOC[l||lang()][key]!==undefined),
      dump: ()=> LOC,
      missing: ()=> Array.from(missing)
    };
  })();
