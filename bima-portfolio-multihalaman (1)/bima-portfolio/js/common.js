/* =========================================================
   BIMA. Portfolio — js/common.js (dipakai semua halaman)
   Menu mobile, scroll, animasi masuk, link Instagram bersama.
   Dimuat setelah data.js dan sebelum js halaman.
   ========================================================= */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduced=function(){return window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches};
var safeUrl=function(u){return /^https?:\/\//i.test(u)?u:'#'};
var shortUrl=function(u){return u.replace(/^https?:\/\/(www\.)?/i,'')};
var userOf=function(u){try{var p=new URL(u).pathname.split('/').filter(Boolean)[0];return p||'yourhandle'}catch(e){return 'yourhandle'}};
var esc=function(t){return String(t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};

/* link Instagram: diedit di Home, disimpan di browser, dipakai semua halaman */
var KEY='bima-ig';
function getIg(){try{return localStorage.getItem(KEY)||SITE.instagram}catch(e){return SITE.instagram}}
function setIg(u){try{localStorage.setItem(KEY,u)}catch(e){}}
function applyIg(url){
  var u=userOf(url),ok=safeUrl(url),set=function(id,fn){var el=document.getElementById(id);if(el)fn(el)};
  set('ig-user',function(e){e.textContent=u});set('ig-threads',function(e){e.textContent=u});
  set('ig-go',function(e){e.href=ok});
  set('c-ig',function(e){e.href=ok;e.textContent='@'+u});
  set('f-ig',function(e){e.href=ok});
}
function copy(text,btn,label){
  var done=function(){var old=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=label||old},1800)};
  try{navigator.clipboard.writeText(text).then(done).catch(function(){})}catch(e){}
}

/* menu mobile */
var menu=$('#mobile-menu'),menuBtn=$('#menu-btn');
function setMenu(open){
  menu.hidden=!open;menuBtn.setAttribute('aria-expanded',String(open));
  $('#menu-label').textContent=open?'Close':'Menu';$('#menu-icon').textContent=open?'✕':'☰';
}
if(menu&&menuBtn)menuBtn.addEventListener('click',function(){setMenu(menu.hidden)});

/* scroll halus untuk link # di halaman yang sama */
function go(id){
  if(id==='top'){window.scrollTo({top:0,behavior:reduced()?'auto':'smooth'});return}
  var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:reduced()?'auto':'smooth',block:'start'});
}
document.addEventListener('click',function(e){
  var a=e.target.closest('a[href^="#"]');if(!a)return;
  var id=a.getAttribute('data-go')||a.getAttribute('href').slice(1);
  if(id!=='top'&&!document.getElementById(id))return;
  e.preventDefault();go(id);
});

/* parallax variable */
var ticking=false;
function onScroll(){ticking=false;document.documentElement.style.setProperty('--sy',String(Math.round(window.scrollY||0)))}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();

/* animasi masuk */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
  $$('.rv').forEach(function(el){io.observe(el)});
}else{$$('.rv').forEach(function(el){el.classList.add('in')})}

/* link sosial di footer & halaman */
var fb=$('#f-be');if(fb)fb.href=safeUrl(SITE.behance);
applyIg(getIg());

window.BIMA={$:$,$$:$$,esc:esc,reduced:reduced,safeUrl:safeUrl,shortUrl:shortUrl,userOf:userOf,copy:copy,getIg:getIg,setIg:setIg,applyIg:applyIg};
})();
