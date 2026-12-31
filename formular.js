// Formularul de contact. CHEIE = cheia publică Web3Forms (nu e parolă). Cât e goală, NU se trimite nimic.
(function(){
var CHEIE='89b2b1e8-b898-4140-9d34-ae58f45e04cd';
var f=document.getElementById('fc');if(!f)return;
var en=document.documentElement.lang==='en';
var T=en?{nume:'Please enter your name.',email:'Please enter a valid email address.',mesaj:'Please write a message of at least 10 characters.',trimit:'Sending…',bine:'Your message has been sent. I will reply by email.',rau:'Your message could not be sent. Please try again or write to contact@mihaitech.ro.',previz:'Preview: the form is filled in correctly, but nothing was sent. The form is not active yet.'}
:{nume:'Scrie-ți numele.',email:'Scrie o adresă de e-mail validă.',mesaj:'Scrie un mesaj de cel puțin 10 caractere.',trimit:'Se trimite…',bine:'Mesajul a fost trimis. Îți răspund pe e-mail.',rau:'Mesajul nu a putut fi trimis. Încearcă din nou sau scrie-mi la contact@mihaitech.ro.',previz:'Previzualizare: formularul e completat corect, dar nu s-a trimis nimic. Încă nu e activat.'};
var b=f.querySelector('button'),st=f.querySelector('.stare'),text=b.textContent;
var campuri={nume:function(v){return v.length>0},email:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},mesaj:function(v){return v.length>=10}};
function verifica(n){var c=f.elements[n],ok=campuri[n](c.value.trim());c.setAttribute('aria-invalid',!ok);document.getElementById('er-'+n).textContent=ok?'':T[n];return ok}
function stare(fel,t){st.className='stare '+fel;st.textContent=t}
Object.keys(campuri).forEach(function(n){f.elements[n].addEventListener('input',function(){if(this.getAttribute('aria-invalid')==='true')verifica(n)})});
b.disabled=false;
f.addEventListener('submit',function(e){
  e.preventDefault();stare('','');
  var gresite=Object.keys(campuri).filter(function(n){return !verifica(n)});
  if(gresite.length){f.elements[gresite[0]].focus();return}
  if(!CHEIE){stare('info',T.previz);return}
  b.disabled=true;b.textContent=T.trimit;
  var ctl=new AbortController(),ceas=setTimeout(function(){ctl.abort()},20000);
  fetch('https://api.web3forms.com/submit',{method:'POST',signal:ctl.signal,headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({
    access_key:CHEIE,subject:'Mesaj de la '+f.elements.nume.value.replace(/\s+/g,' ').trim().slice(0,60)+', mihaitech.ro',from_name:'mihaitech.ro',
    name:f.elements.nume.value.trim(),email:f.elements.email.value.trim(),message:f.elements.mesaj.value.trim(),botcheck:f.elements.botcheck.checked})})
  .then(function(r){return r.json().then(function(j){if(!r.ok||!j.success)throw 0})})
  .then(function(){f.reset();stare('bine',T.bine)})
  .catch(function(){stare('rau',T.rau)})
  .finally(function(){clearTimeout(ceas);b.disabled=false;b.textContent=text});
});
})();
