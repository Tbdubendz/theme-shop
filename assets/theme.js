document.documentElement.classList.add('js');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries)=>entries.forEach(e=>e.isIntersecting&&e.target.classList.add('is-visible')),{threshold:.14});
  document.querySelectorAll('.motion-reveal').forEach(el=>io.observe(el));
}
const cd = document.querySelector('[data-countdown]');
if(cd){
  const out=cd.querySelector('[data-countdown-output]');
  const t=cd.dataset.countdown;
  if(out&&t){
    const tick=()=>{const d=new Date(t)-new Date(); if(d<=0){out.textContent='Drop now live';return;} const days=Math.floor(d/86400000); const hrs=Math.floor((d%86400000)/3600000); out.textContent=`${days}d ${hrs}h until drop`;};
    tick(); setInterval(tick,3600000);
  }
}
