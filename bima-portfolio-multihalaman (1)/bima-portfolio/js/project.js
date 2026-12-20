/* js/project.js — halaman Project: grid karya, Creative Process, carousel, modal.
   Data karya ada di js/data.js. */
(function(){
'use strict';
var B=window.BIMA,$=B.$,$$=B.$$,esc=B.esc,reduced=B.reduced;

/* ---------- grid karya ---------- */
var ratios=['r-45','r-34','r-11','r-11','r-45','r-34'];
$('#work-grid').innerHTML=WORKS.map(function(p,i){
  return '<li><button type="button" class="work-card" data-open="works" data-i="'+i+'" aria-label="Open project: '+esc(p.title)+'">'+
    '<span class="work-img '+ratios[i%6]+'"><img src="'+p.image+'" alt="'+esc(p.alt)+'" loading="lazy"><span class="work-go" aria-hidden="true">↗</span></span>'+
    '<span class="work-meta"><span class="display">'+esc(p.title)+'</span><span class="mono">'+p.year+'</span></span>'+
    '<span class="chip">'+esc(p.category)+'</span></button></li>';
}).join('');
$('#work-count').textContent=String(WORKS.length).padStart(2,'0')+' projects';

/* ---------- carousel ---------- */
$('#gal-list').innerHTML=GALLERY.map(function(p,i){
  return '<li><button type="button" class="slide" data-open="gallery" data-i="'+i+'" aria-label="Open project: '+esc(p.title)+'">'+
    '<img src="'+p.image+'" alt="'+esc(p.alt)+'" loading="lazy"><span class="cap"><span class="display">'+esc(p.title)+'</span><span class="mono gold">'+esc(p.category)+'</span></span></button></li>';
}).join('');
var sc=$('#scroller'),btns=$$('[data-step]');
function stepCar(d){var li=sc.querySelector('li');var w=li?li.getBoundingClientRect().width+16:sc.clientWidth*.8;sc.scrollBy({left:d*w,behavior:reduced()?'auto':'smooth'})}
function updCar(){var s=sc.scrollLeft<4,e=sc.scrollLeft+sc.clientWidth>=sc.scrollWidth-4;
  btns.forEach(function(b){b.disabled=b.getAttribute('data-step')==='-1'?s:e})}
btns.forEach(function(b){b.addEventListener('click',function(){stepCar(+b.getAttribute('data-step'))})});
sc.addEventListener('scroll',updCar);window.addEventListener('resize',updCar);
sc.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();stepCar(1)}else if(e.key==='ArrowLeft'){e.preventDefault();stepCar(-1)}});
updCar();

/* ---------- Creative Process ---------- */
var sel=0;
function renderPills(){
  $('#pills').innerHTML=PROCESS.map(function(x,i){return '<li><button type="button" class="pillbtn'+(i===sel?' on':'')+'" aria-pressed="'+(i===sel)+'" data-p="'+i+'">'+esc(x.label)+'</button></li>'}).join('');
  $('#pill-note').innerHTML='<p class="rise"><span class="mono gold">'+esc(PROCESS[sel].label)+'</span>'+esc(PROCESS[sel].note)+'</p>';
}
$('#pills').addEventListener('click',function(e){var b=e.target.closest('[data-p]');if(!b)return;sel=+b.getAttribute('data-p');renderPills();var n=$('[data-p="'+sel+'"]');if(n)n.focus()});
renderPills();

/* ---------- modal detail proyek ---------- */
var lists={works:WORKS,gallery:GALLERY},cur={k:null,i:0,back:null};
var mb=$('#modal-back'),md=$('#modal');
function fillModal(){
  var p=lists[cur.k][cur.i];
  $('#modal-img').src=p.image;$('#modal-img').alt=p.alt;
  $('#modal-cat').textContent=p.category;$('#modal-title').textContent=p.title;
  $('#modal-year').textContent=p.year;$('#modal-medium').textContent=p.medium;
  $('#modal-desc').textContent=p.description;
  $('#modal-count').textContent=(cur.i+1)+' / '+lists[cur.k].length;
}
function openModal(k,i){cur.k=k;cur.i=i;cur.back=document.activeElement;fillModal();mb.hidden=false;document.documentElement.classList.add('lock');$('#modal-close').focus()}
function closeModal(){mb.hidden=true;document.documentElement.classList.remove('lock');if(cur.back&&cur.back.focus)cur.back.focus()}
function stepModal(d){var n=lists[cur.k].length;cur.i=(cur.i+d+n)%n;fillModal()}
document.addEventListener('click',function(e){var b=e.target.closest('[data-open]');if(b)openModal(b.getAttribute('data-open'),+b.getAttribute('data-i'))});
$('#modal-close').addEventListener('click',closeModal);
$('#modal-prev').addEventListener('click',function(){stepModal(-1)});
$('#modal-next').addEventListener('click',function(){stepModal(1)});
mb.addEventListener('mousedown',function(e){if(e.target===mb)closeModal()});
document.addEventListener('keydown',function(e){
  if(mb.hidden)return;
  if(e.key==='Escape')closeModal();
  else if(e.key==='ArrowRight')stepModal(1);
  else if(e.key==='ArrowLeft')stepModal(-1);
  else if(e.key==='Tab'){
    var f=$$('button',md);if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
    else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
  }
});
})();
