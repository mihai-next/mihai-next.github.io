// Comentariile de sub articole si proiecte. API = adresa Worker-ului; CHEIE_T = cheia publica Turnstile (nu e parola).
(function(){
var API='https://comentarii.mihaitech.workers.dev',CHEIE_T='0x4AAAAAAHCOKFs9iP7IhDNw';
var local=/^127\./.test(location.hostname),baza=local?'':API;
var sec=document.getElementById('comentarii');if(!sec)return;
var f=sec.querySelector('form'),lista=sec.querySelector('.com'),gol=sec.querySelector('.gol'),b=f.querySelector('button'),st=f.querySelector('.stare'),er=document.getElementById('er-com'),t=f.elements.text;
var p=sec.dataset.p,url=baza+'/api/comentarii',token='',wid=null,cerut=false;
function el(n,x,c){var e=document.createElement(n);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function timp(ms){var e=el('time',new Date(ms).toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'}));e.dateTime=new Date(ms).toISOString();return e}
function unul(c){var li=el('li'),h=el('p',null,'cine');h.append(el('b',c.nume),timp(c.creat));li.append(h,el('p',c.text,'ce'));
  if(c.raspuns){var r=el('div',null,'rasp'),k=el('p',null,'cine'),i=el('img');i.src='portret-cip.webp';i.width=i.height=32;i.alt='';k.append(i,el('b','Mihai'),el('span','Autor','aut'),timp(c.raspuns_la));r.append(k,el('p',c.raspuns,'ce'));li.append(r)}
  if(jeton)li.append(butoane(c));return li}
/* butoanele autorului: apar doar in browserul in care Mihai le-a pornit din pagina lui; serverul verifica jetonul la fiecare apasare */
var CJ='com-autor',jeton='';try{jeton=localStorage.getItem(CJ)||''}catch(e){}
function uita(){jeton='';try{localStorage.removeItem(CJ)}catch(e){}incarca()}
function fa(btn,d,z){btn.disabled=true;return fetch(url+'/fa',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+jeton},body:JSON.stringify(d)}).then(function(r){
  if(r.status===401){uita();stare('rau','Conectarea a expirat. Pornește din nou butoanele din pagina ta.');return}
  if(!r.ok&&r.status!==404)throw 0;return incarca()}).catch(function(){btn.disabled=false;z.textContent='Nu a mers. Încearcă din nou.'})}
function buton(x,k){var e=el('button',x,k);e.type='button';return e}
function butoane(c){var d=el('div',null,'adm'),r=buton(c.raspuns?'Schimbă răspunsul':'Răspunde'),s=buton('Șterge','rosu'),z=el('span');z.setAttribute('role','status');
  s.onclick=function(){if(s.dataset.x)return fa(s,{id:c.id,fa:'sterge'},z);s.dataset.x=1;s.textContent='Sigur? Apasă încă o dată';setTimeout(function(){delete s.dataset.x;s.textContent='Șterge'},4000)};
  r.onclick=function(){var q=el('div',null,'adm-r'),l=el('label','Răspunsul tău'),a=el('textarea'),t=buton('Trimite răspunsul'),n=buton('Renunță');a.id='rasp-'+c.id;l.htmlFor=a.id;a.maxLength=3000;a.value=c.raspuns||'';
    n.onclick=function(){q.remove();d.hidden=false;r.focus()};t.onclick=function(){if(!a.value.trim()&&!c.raspuns)return a.focus();fa(t,{id:c.id,fa:'raspunde',text:a.value},y)};var y=el('span');y.setAttribute('role','status');
    q.append(l,a,t,n,y);d.hidden=true;d.after(q);a.focus()};
  d.append(r,s,z);return d}
var bara=null;
function autor(){if(!jeton){if(bara)bara.remove();bara=null;return}if(bara)return;bara=el('p','Ești conectat ca autor. Doar tu vezi butoanele. ','adm-b');var i=buton('Oprește butoanele');i.onclick=function(){if(i.dataset.x)return uita();i.dataset.x=1;i.textContent='Sigur? Nu vei mai putea șterge de aici';setTimeout(function(){delete i.dataset.x;i.textContent='Oprește butoanele'},5000)};bara.append(i);lista.before(bara)}
var sursa=local?location.origin:API;
addEventListener('message',function(e){if(e.origin!==sursa||e.source!==window.opener||!e.data||!/^\d{13}\.[0-9a-f]{64}$/.test(e.data.jeton))return;jeton=e.data.jeton;try{localStorage.setItem(CJ,jeton)}catch(x){}incarca()});
if(window.opener&&/[?&]autor=1/.test(location.search))window.opener.postMessage('comentarii-gata',sursa);
function stare(fel,x){st.className='stare '+fel;st.textContent=x}
function incarca(){autor();return fetch(url+'?p='+encodeURIComponent(p)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  lista.replaceChildren.apply(lista,d.comentarii.map(unul));gol.hidden=d.comentarii.length>0;gol.textContent='Fii primul care lasă un comentariu.'
}).catch(function(){gol.hidden=false;gol.textContent='Comentariile nu se pot încărca acum. Încearcă mai târziu.'})}
/* verificarea anti-robot se incarca doar cand cineva chiar vrea sa scrie */
function pregateste(){if(cerut||local||!CHEIE_T)return;cerut=true;window.comGata=function(){wid=turnstile.render(f.querySelector('.verif'),{sitekey:CHEIE_T,language:'ro',theme:document.documentElement.classList.contains('dark')?'dark':'light',callback:function(x){token=x},'expired-callback':function(){token=''},'error-callback':function(){token=''}})};
  var s=el('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=comGata';s.async=true;s.onerror=function(){cerut=false};document.head.append(s)}
f.addEventListener('focusin',pregateste);
function bun(){var ok=t.value.trim().length>=2;t.setAttribute('aria-invalid',!ok);er.textContent=ok?'':'Scrie un comentariu.';return ok}
t.addEventListener('input',function(){if(t.getAttribute('aria-invalid')==='true')bun()});
var RAU={prea_multe:'Ai trimis prea multe comentarii. Încearcă peste 10 minute.',dublura:'Ai trimis deja acest comentariu.',verificare:'Verificarea anti-robot nu a mers. Încearcă din nou.'};
f.addEventListener('submit',function(e){e.preventDefault();stare('','');if(!bun()){t.focus();return}
  if(!local&&!token){pregateste();stare('info','Așteaptă o clipă verificarea anti-robot, apoi apasă din nou.');return}
  b.disabled=true;var c=new AbortController(),ceas=setTimeout(function(){c.abort()},20000);
  fetch(url,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({p:p,nume:f.elements.nume.value,text:t.value,token:token,capcana:f.elements.capcana.checked})})
  .then(function(r){return r.json().then(function(d){if(!r.ok)throw d;return d})})
  .then(function(d){t.value='';if(d.comentariu){lista.prepend(unul(d.comentariu));gol.hidden=true;stare('bine','Mulțumesc! Comentariul tău e pe pagină.')}else stare('info','Mulțumesc! Comentariul apare după ce îl verific.')})
  .catch(function(d){stare('rau',d&&RAU[d.eroare]||'Comentariul nu a putut fi trimis. Încearcă din nou.')})
  .finally(function(){clearTimeout(ceas);b.disabled=false;token='';if(wid!==null)turnstile.reset(wid)})
});
b.disabled=false;incarca();
})();
