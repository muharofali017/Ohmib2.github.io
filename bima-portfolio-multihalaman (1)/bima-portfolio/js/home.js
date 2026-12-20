/* js/home.js — halaman Home: gambar di mockup HP & link Instagram yang bisa diedit */
(function(){
'use strict';
var B=window.BIMA,$=B.$,$$=B.$$;

$$('[data-work]').forEach(function(img){var w=WORKS[+img.getAttribute('data-work')];if(w)img.src=w.image});

var input=$('#ig-url');
input.value=B.getIg();
input.addEventListener('input',function(e){B.setIg(e.target.value);B.applyIg(e.target.value)});
$('#ig-form').addEventListener('submit',function(e){e.preventDefault()});
})();
