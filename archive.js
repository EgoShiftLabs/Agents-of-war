/* AOW // ARCHIVE INTERFACE — redesign behaviour. Progressive enhancement only; no audio plays automatically. */
(()=>{
"use strict";
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* boot sequence: once per browser session, always skippable, skipped for reduced motion or deep links */
const boot=$('#boot');
if(boot){
  let seen=false;try{seen=sessionStorage.getItem('aow-boot')==='1'}catch(e){}
  const deep=location.hash&&location.hash.length>1;
  if(seen||deep||reduce){boot.remove()}
  else{
    try{sessionStorage.setItem('aow-boot','1')}catch(e){}
    boot.hidden=false;document.body.classList.add('booting');
    const out=$('#boot-lines'),bar=$('#boot .boot-bar i');
    const lines=[
      ['> AOW ARCHIVE TERMINAL // SESSION INIT',''],
      ['> CARRIER DETECTED ............... <span class="w">OK</span>',''],
      ['> DECRYPTING TRANSMISSION LOG .... <span class="w">000–014</span>',''],
      ['> CONTAINMENT STATUS ............. <span class="r">BREACHED</span>',''],
      ['> SOURCE ......................... <span class="w">THE COLLECTIVE</span>',''],
      ['\n<span class="w">HUMANITY. WE HAVE ESTABLISHED CONTACT.</span>','']
    ];
    let i=0,done=false;
    const finish=()=>{if(done)return;done=true;boot.classList.add('leaving');document.body.classList.remove('booting');setTimeout(()=>boot.remove(),reduce?0:460)};
    const step=()=>{if(done)return;if(i>=lines.length){bar.style.width='100%';setTimeout(finish,700);return}out.innerHTML+=(i?'\n':'')+lines[i][0];i++;bar.style.width=Math.round(i/lines.length*100)+'%';setTimeout(step,i===lines.length?300:330)};
    step();
    $('#boot-skip').addEventListener('click',finish);
    boot.addEventListener('keydown',e=>{if(e.key==='Escape')finish()});
    $('#boot-skip').focus({preventScroll:true});
  }
}

/* mobile menu */
const menu=$('.menu-btn'),nav=$('.signal-nav');
if(menu&&nav){
  menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE ✕':'MENU ☰'});
  nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='MENU ☰'}});
}

/* scroll progress */
const prog=$('.progress');
const onScroll=()=>{if(!prog)return;const h=document.documentElement.scrollHeight-innerHeight;prog.style.width=(h>0?Math.min(100,scrollY/h*100):0)+'%'};
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* active nav item */
const navLinks=$$('.signal-nav a[href^="#"]');
const targets=navLinks.map(a=>document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
if('IntersectionObserver' in window&&targets.length){
  const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){navLinks.forEach(a=>a.setAttribute('aria-current',String(a.getAttribute('href')==='#'+en.target.id)))}})},{rootMargin:'-45% 0px -50% 0px'});
  targets.forEach(t=>io.observe(t));
}

/* hero glitch, occasional */
const g=$('.glitch');
if(g&&!reduce){setInterval(()=>{if(document.hidden||scrollY>innerHeight)return;g.classList.add('hit');setTimeout(()=>g.classList.remove('hit'),300)},5200)}

/* decode effect on section labels */
if(!reduce){
  const chars='▓▒░<>/\\|=+*#01';
  const decode=el=>{const txt=el.dataset.text||el.textContent;el.dataset.text=txt;let f=0;const total=14;const t=setInterval(()=>{f++;el.textContent=[...txt].map((c,k)=>c===' '?' ':k<(f/total)*txt.length?c:chars[(Math.random()*chars.length)|0]).join('');if(f>=total){clearInterval(t);el.textContent=txt}},38)};
  const dio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){decode(en.target);dio.unobserve(en.target)}}),{threshold:.6});
  $$('.decode').forEach(el=>dio.observe(el));
}

/* reveal on scroll */
if(!reduce&&'IntersectionObserver' in window){
  const rio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rio.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
  $$('.rv').forEach(el=>rio.observe(el));
  /* safety: anything already above the viewport becomes visible */
  addEventListener('load',()=>$$('.rv').forEach(el=>{if(el.getBoundingClientRect().bottom<0)el.classList.add('in')}));
}else{$$('.rv').forEach(el=>el.classList.add('in'))}

/* countdown: TRANSMISSION INCOMING (Dec 25, 00:00 US Eastern) */
const cd=$('#incoming');
if(cd&&!cd.classList.contains('received')){
  const target=Date.parse('2026-12-25T05:00:00Z');
  const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=String(v).padStart(2,'0')};
  const tick=()=>{const d=target-Date.now();if(d<=0){$('#incoming-title').textContent='TRANSMISSION RECEIVED';cd.querySelector('.count-grid').hidden=true;return}
    const s=Math.floor(d/1000);set('cd-d',Math.floor(s/86400));set('cd-h',Math.floor(s%86400/3600));set('cd-m',Math.floor(s%3600/60));set('cd-s',s%60)};
  tick();setInterval(tick,1000);
}

/* intercept log toggle: collapsed by default unless reached by link */
const lt=$('#log-toggle'),lb=$('#log-body');
if(lt&&lb){
  const setOpen=o=>{lt.setAttribute('aria-expanded',String(o));lb.hidden=!o};
  const wantsLog=()=>/^#(intercepts|collective-memory|cross-talk)$/.test(location.hash);
  setOpen(wantsLog());
  lt.addEventListener('click',()=>setOpen(lt.getAttribute('aria-expanded')!=='true'));
  addEventListener('hashchange',()=>{if(wantsLog()){setOpen(true);const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}});
  const n=$('#log-count');
  if(n){const upd=()=>{const c=$('#count');const m=c&&c.textContent.match(/SOURCE RECORDS: (\d+)/);n.textContent=m?m[1]+' SOURCE RECORDS ON FILE':'SOURCE RECORDS ON FILE'};upd();new MutationObserver(upd).observe($('#count'),{childList:true,characterData:true,subtree:true})}
}
})();

/* lore film: silent hero loop (skipped for reduced motion / Save-Data → poster only) + overlay player */
(()=>{
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const save=!!(navigator.connection&&navigator.connection.saveData);
const hv=$('video.hero-loop');
if(hv){
  if(reduce||save){hv.removeAttribute('autoplay');hv.preload='none'}
  else{
    for(const [k,t] of [['webm','video/webm'],['mp4','video/mp4']]){const so=document.createElement('source');so.src=hv.dataset[k];so.type=t;hv.append(so)}
    hv.muted=true;hv.load();const p=hv.play();if(p)p.catch(()=>{});
    if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&!document.body.classList.contains('film-open')){const q=hv.play();if(q)q.catch(()=>{})}else hv.pause()})).observe(hv)}
  }
}
const btn=$('#watch-film'),dlg=$('#film-dlg'),fv=$('#film-video'),cl=$('#film-close');
if(btn&&dlg&&fv&&typeof dlg.showModal==='function'){
  btn.addEventListener('click',e=>{e.preventDefault();document.body.classList.add('film-open');if(hv)hv.pause();dlg.showModal();fv.muted=false;try{fv.currentTime=0}catch(_){}const p=fv.play();if(p)p.catch(()=>{});cl.focus({preventScroll:true})});
  cl.addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{fv.pause();document.body.classList.remove('film-open');if(hv&&!reduce&&!save){const p=hv.play();if(p)p.catch(()=>{})}btn.focus({preventScroll:true})});
}
})();
