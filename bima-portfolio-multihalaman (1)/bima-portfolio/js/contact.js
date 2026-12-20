/* js/contact.js — halaman Contact: link kontak, salin email, form + validasi.
   Email dan Behance diatur di js/data.js (objek SITE). */
(function(){
'use strict';
var B=window.BIMA,$=B.$;

$('#c-email').href='mailto:'+SITE.email;$('#c-email').textContent=SITE.email;$('#sent-email').textContent=SITE.email;
$('#c-be').href=B.safeUrl(SITE.behance);$('#c-be').textContent=B.shortUrl(SITE.behance);
$('#copy-email').addEventListener('click',function(){B.copy(SITE.email,this,'Copy')});

var form=$('#contact-form'),fields={name:$('#f-name'),email:$('#f-email'),message:$('#f-message')},touched={},submitted=false;
function validate(){
  var e={};
  if(fields.name.value.trim().length<2)e.name='Enter your name (at least 2 characters).';
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.value.trim()))e.email='Enter a valid email, like name@example.com.';
  if(fields.message.value.trim().length<15)e.message='Tell me a bit more (at least 15 characters).';
  return e;
}
function paint(){
  var errs=validate();
  Object.keys(fields).forEach(function(k){
    var show=(submitted||touched[k])&&errs[k],err=$('#f-'+k+'-err');
    fields[k].setAttribute('aria-invalid',show?'true':'false');
    if(show){fields[k].setAttribute('aria-describedby','f-'+k+'-err');err.textContent=errs[k];err.hidden=false}
    else{fields[k].removeAttribute('aria-describedby');err.hidden=true}
  });
  $('#counter').textContent=fields.message.value.length+'/1000';
  return errs;
}
Object.keys(fields).forEach(function(k){
  fields[k].addEventListener('input',paint);
  fields[k].addEventListener('blur',function(){touched[k]=true;paint()});
});
form.addEventListener('submit',function(ev){
  ev.preventDefault();submitted=true;var errs=paint(),keys=Object.keys(errs);
  if(keys.length){fields[keys[0]].focus();return}
  var body=fields.message.value.trim()+'\n\n— '+fields.name.value.trim()+' ('+fields.email.value.trim()+')';
  $('#draft').value='To: '+SITE.email+'\n\n'+body;
  $('#mailto').href='mailto:'+SITE.email+'?subject='+encodeURIComponent('Portfolio inquiry from '+fields.name.value.trim())+'&body='+encodeURIComponent(body);
  form.hidden=true;$('#sent').hidden=false;
});
$('#copy-draft').addEventListener('click',function(){B.copy($('#draft').value,this,'Copy message')});
$('#edit-draft').addEventListener('click',function(){$('#sent').hidden=true;form.hidden=false;fields.name.focus()});
paint();
})();
