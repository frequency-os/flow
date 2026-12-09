/* ═══ Плашки під час старту (аудит «місяць» 09.12.2026, п.2 «Порожній стан при завантаженні») ═══
   Першу секунду людина з входом бачила «Гість» і нулі на Огляді — схоже на втрату даних:
   імʼя чекає відповіді Supabase, а цифри на браузері без локальної копії — хмари.
   Тут, у <head>, ще до першого малювання: якщо сесія збережена (ключ sb-…-auth-token) —
   на <html> позначка fq-boot, і CSS (01-tokens-base.css) показує імʼя й головні цифри
   сірими плашками. Знімаємо, щойно хмара відповіла (sbDataTrusted), або зʼясувалось, що
   сесії вже нема (гість), або за 6 с — запобіжник, щоб плашки не висіли офлайн.
   Гість без входу плашок не бачить ніколи: його локальні дані і є правда.
   Нічого не пише й не читає, крім наявності ключа сесії. */
(function(){
  var html=document.documentElement, MAX=6000, t0=Date.now();
  var hasSession=false;
  try{ for(var i=0;i<localStorage.length;i++){ var k=localStorage.key(i)||''; if(/^sb-.+-auth-token$/.test(k)){ hasSession=true; break; } } }catch(_){}
  if(!hasSession) return;
  html.classList.add('fq-boot');
  html.setAttribute('aria-busy','true');
  function done(){ html.classList.remove('fq-boot'); html.removeAttribute('aria-busy'); clearInterval(timer); }
  var timer=setInterval(function(){
    try{
      if(Date.now()-t0>MAX) return done();
      if(typeof window.sbDataTrusted==='function' && window.sbDataTrusted()===true) return done();
      if(window.__sbReady===true && !(typeof window.sbUser==='function' && window.sbUser())) return done();   // сесія недійсна — це гість
    }catch(_){ done(); }
  },120);
})();
