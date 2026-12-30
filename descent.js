/* AOW // THE DESCENT — small enhancements. */
(()=>{
"use strict";
/* Living Archive film slot: stays a placeholder until data-film-src is set. */
const slot=document.getElementById('living-archive-film');
if(slot){
  const src=(slot.dataset.filmSrc||'').trim();
  if(/^video\/[a-z0-9._-]+\.mp4$/i.test(src)){
    const v=document.createElement('video');
    v.controls=true;v.playsInline=true;v.preload='none';
    v.setAttribute('aria-label','Transmission 021, The Living Archive.');
    if(slot.dataset.filmPoster)v.poster=slot.dataset.filmPoster;
    const s=document.createElement('source');s.src=src;s.type='video/mp4';v.append(s);
    slot.querySelector('.slot-frame')?.replaceWith(v);
  }
}
/* Opening a film record from the film index. */
const openFromHash=()=>{
  const id=location.hash.slice(1);
  if(!id)return;
  const el=document.getElementById(id);
  if(!el)return;
  if(el.tagName==='DETAILS')el.open=true;
  const parent=el.closest('details');
  if(parent)parent.open=true;
};
addEventListener('hashchange',openFromHash);
openFromHash();
document.querySelectorAll('.film-index a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{
  const el=document.getElementById(a.getAttribute('href').slice(1));
  if(el&&el.tagName==='DETAILS')el.open=true;
}));
})();
