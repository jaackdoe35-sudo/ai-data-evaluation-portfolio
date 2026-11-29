(()=>{'use strict';
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const menu=one('.menu'),links=one('.nav .links');
if(menu&&links){
  menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
  all('.nav .links a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){links.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
}
const progress=document.createElement('div');progress.className='scroll-progress';progress.setAttribute('aria-hidden','true');document.body.append(progress);
const back=one('.backtop');let ticking=false;
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+(max>0?scrollY/max:0)+')';if(back)back.classList.toggle('show',scrollY>500);ticking=false;};
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});addEventListener('resize',update,{passive:true});update();
if(back)back.addEventListener('click',()=>scrollTo({top:0,behavior:reduced?'auto':'smooth'}));
const revealSelector=[
'.hero-copy','.readout','.about-band','.section-heading','.section-head','.service-card','.project-card',
'.project-list > .card','.cards > .card','.feature-grid > *','.feature','.tools-panel','.process-grid > *',
'.evidence-grid > *','.timeline-item','.arena-research-group','.other-research','.arena-banner','.arena-number',
'.contact-inner','.contact-grid > *','.contact-panel','.case-panel','.case-card','.finding','.hub-stat',
'.discipline','.control-card','.panel','.flow-node','.flow-detail','.guide-steps > *','.related-grid > *',
'.case-jumps > *','.case-kpi','.phase-explorer','.phase-detail','.phase-item','.evidence-note',
'.page-hero .wrap','.risklab > .wrap > .eyebrow','.risklab > .wrap > h2','.deep-visual',
'.vuln-layout','.network-panel','.attack-frame','.eval-visual','.method-map','.visual-detail',
'.assessment-card','.assessment-note','.readout-major > div','.toolgroup'
].join(',');
const reveal=all(revealSelector);
if(!reduced&&'IntersectionObserver'in window&&reveal.length){
  document.documentElement.classList.add('site-motion-ready');
  reveal.forEach((n,i)=>{n.classList.add('site-reveal');n.style.setProperty('--site-motion-delay',(i%4)*55+'ms');});
  const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('site-revealed');ob.unobserve(e.target);}}),{threshold:.07,rootMargin:'0px 0px -24px 0px'});
  reveal.forEach(n=>ob.observe(n));
}else reveal.forEach(n=>n.classList.add('site-revealed'));
const interactive=all([
'.service-card','.project-card','.evidence-card','.card','.finding','.feature','.timeline-item',
'.arena-banner','.arena-number','.case-panel','.hub-stat','.discipline','.control-card','.panel',
'.flow-node','.flow-detail','.contact-panel','.stat','.guide-steps article','.related-grid a',
'.case-jumps a','.phase-item','.phase-detail','.case-kpi','.tab','.readout'
].join(','));
interactive.forEach(n=>n.classList.add('site-hover'));
const counters=all('[data-count]');
if(counters.length&&!reduced&&'IntersectionObserver'in window){
  const co=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(!e.isIntersecting)return;const n=e.target,target=Number(n.dataset.count);
    if(!Number.isFinite(target)){co.unobserve(n);return;}
    const start=performance.now(),duration=850;
    const tick=now=>{const p=Math.min(1,(now-start)/duration);n.textContent=Math.round(target*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(tick);else n.textContent=target.toLocaleString();};
    requestAnimationFrame(tick);co.unobserve(n);
  }),{threshold:.6});counters.forEach(n=>co.observe(n));
}
const legacy=all('.reveal');
if(!reduced&&'IntersectionObserver'in window){
  const lo=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');lo.unobserve(e.target);}}),{threshold:.08});
  legacy.forEach(n=>lo.observe(n));
}else legacy.forEach(n=>n.classList.add('in'));
})();