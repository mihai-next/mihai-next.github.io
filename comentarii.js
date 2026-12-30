// Comentariile de sub articole si proiecte. API = adresa Worker-ului;
(function(){
var API='https://comentarii.mihaitech.workers.dev';
var local=/^127\./.test(location.hostname),baza=local?'':API;
var sec=document.getElementById('comentarii');if(!sec)return;
var f=sec.querySelector('form'),lista=sec.querySelector('.com'),gol=sec.querySelector('.gol'),b=f.querySelector('button'),st=f.querySelector('.stare'),er=document.getElementById('er-com'),t=f.elements.text;
var p=sec.dataset.p,url=baza+'/api/comentarii';
function el(n,x,c){var e=document.createElement(n);if(x!=null)e.textContent=x;if(c)e.className=c;return e}
function timp(ms){var e=el('time',new Date(ms).toLocaleDateString('ro-RO',{day:'numeric',month:'long',year:'numeric'}));e.dateTime=new Date(ms).toISOString();return e}
function unul(c){var li=el('li'),h=el('p',null,'cine');h.append(el('b',c.nume),timp(c.creat));li.append(h,el('p',c.text,'ce'));
  if(c.raspuns){var r=el('div',null,'rasp'),k=el('p',null,'cine'),i=el('img');i.src='portret-cip.webp';i.width=i.height=32;i.alt='';k.append(i,el('b','Mihai'),el('span','Autor','aut'),timp(c.raspuns_la));r.append(k,el('p',c.raspuns,'ce'));li.append(r)}
  li.append(voturi(c));if(jeton)li.append(butoane(c));return li}
/* like / dislike: browserul tine minte votul si un numar la intamplare, facut abia la primul vot */
var CV='com-voturi',mele={};try{mele=JSON.parse(localStorage.getItem(CV))||{}}catch(e){}
var DEGET='M7 10.5V21H3.5V10.5zM7 10.5 11 2.8c1.5 0 2.6 1.1 2.6 2.6V9h5.1c1.3 0 2.2 1.2 1.9 2.4l-1.8 7.5c-.3 1.2-1.3 2.1-2.5 2.1H7';
function deget(jos){var N='http://www.w3.org/2000/svg',s=document.createElementNS(N,'svg'),d=document.createElementNS(N,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');if(jos)s.setAttribute('class','vot-rau');d.setAttribute('d',DEGET);s.append(d);return s}
function voturi(c,art){var ch=art?'p:'+p:c.id,d=el('div',null,'vot'),z=el('span',null,'vot-s'),L=art?[[1,'Da','da'],[-1,'Nu','nu']]:[[1,'Îmi place','da'],[-1,'Nu îmi place','nu']],B=L.map(function(o){var e=buton(null);if(!art)e.title=o[1];e.append(deget(o[0]<0));if(art)e.append(o[1]);e.append(el('span'));e.onclick=function(){apasa(o[0])};return e});
  d.setAttribute('role','group');d.setAttribute('aria-label',art?'Ți-a fost util articolul?':'Votează comentariul');z.setAttribute('role','status');
  function arata(){L.forEach(function(o,i){var n=c[o[2]]||0;B[i].setAttribute('aria-pressed',mele[ch]===o[0]);B[i].setAttribute('aria-label',o[1]+', '+n+(n===1?' vot':' voturi'));B[i].lastChild.textContent=art&&!n?'':n})}
  function apasa(v){if(d.dataset.lucru)return;d.dataset.lucru=1;z.textContent='';if(mele[ch]===v)v=0;
    if(!mele.cine)mele.cine=Array.from(crypto.getRandomValues(new Uint8Array(16)),function(x){return x.toString(16).padStart(2,'0')}).join('');
    fetch(url+'/vot',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(art?{p:p,v:v,cine:mele.cine}:{id:c.id,v:v,cine:mele.cine})}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(x){
      c.da=x.da;c.nu=x.nu;if(v)mele[ch]=v;else delete mele[ch];try{localStorage.setItem(CV,JSON.stringify(mele))}catch(e){}arata();if(art&&v)z.textContent=v>0?'Mulțumesc! Mă bucur că te-a ajutat.':'Mulțumesc! Scrie-mi mai jos ce a lipsit.'
    }).catch(function(s){z.textContent=s===429?'Prea multe voturi. Încearcă mai târziu.':s===404&&!art?'Comentariul nu mai există.':'Votul nu a mers. Încearcă din nou.'}).finally(function(){delete d.dataset.lucru})}
  arata();d.append(B[0],B[1],z);return d}
/* „Ti-a fost util articolul?”, deasupra comentariilor */
var util=null;function parere(a){if(util||!a)return;util=el('div',null,'util');util.append(el('p','Ți-a fost util articolul?'),voturi(a,true));sec.prepend(util)}
/* butoanele autorului: apar doar in browserul in care Mihai le-a pornit din pagina lui; serverul verifica jetonul la fiecare apasare */
var CJ='com-autor',jeton='';try{jeton=localStorage.getItem(CJ)||''}catch(e){}
function uita(){jeton='';try{localStorage.removeItem(CJ)}catch(e){}incarca()}
function fa(btn,d,z){btn.disabled=true;return fetch(url+'/fa',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+jeton},body:JSON.stringify(d)}).then(function(r){
  if(r.status===401){uita();stare('rau','Conectarea a expirat. Pornește din nou butoanele din pagina ta.');return}
  if(!r.ok&&r.status!==404)throw 0;return incarca()}).catch(function(){btn.disabled=false;z.textContent='Nu a mers. Încearcă din nou.'})}
function buton(x,k){var e=el('button',x,k);e.type='button';return e}
/* intrebarea sta pe loc pana alege: „Da, sigur” face actiunea, „Nu vreau” aduce butoanele inapoi */
function intreaba(d,btn,x,da){var q=el('div',null,'adm adm-i'),y=buton('Da, sigur','rosu'),n=buton('Nu vreau'),z=el('span');q.setAttribute('role','group');q.setAttribute('aria-label',x);z.setAttribute('role','status');
  n.onclick=function(){q.remove();d.hidden=false;btn.focus()};y.onclick=function(){n.disabled=true;da(y,z,n)};q.append(el('b',x),y,n,z);d.hidden=true;d.after(q);n.focus()}
function butoane(c){var d=el('div',null,'adm'),r=buton(c.raspuns?'Schimbă răspunsul':'Răspunde'),s=buton('Șterge','rosu');
  s.onclick=function(){intreaba(d,s,'Ștergi comentariul?',function(y,z,n){fa(y,{id:c.id,fa:'sterge'},z).then(function(){n.disabled=false})})};
  r.onclick=function(){var q=el('div',null,'adm-r'),l=el('label','Răspunsul tău'),a=el('textarea'),t=buton('Trimite răspunsul'),n=buton('Renunță');a.id='rasp-'+c.id;l.htmlFor=a.id;a.maxLength=3000;a.value=c.raspuns||'';
    n.onclick=function(){q.remove();d.hidden=false;r.focus()};t.onclick=function(){if(!a.value.trim()&&!c.raspuns)return a.focus();fa(t,{id:c.id,fa:'raspunde',text:a.value},y)};var y=el('span');y.setAttribute('role','status');
    q.append(l,a,t,n,y);d.hidden=true;d.after(q);a.focus()};
  d.append(r,s);return d}
var bara=null;
function autor(){if(!jeton){if(bara)bara.remove();bara=null;return}if(bara)return;bara=el('div',null,'adm-z');var d=el('div','Ești conectat ca autor.','adm-b'),i=buton('Oprește butonul');i.onclick=function(){intreaba(d,i,'Sigur oprești butonul?',uita)};d.append(i);bara.append(d);lista.before(bara)}
var sursa=local?location.origin:API;
addEventListener('message',function(e){if(e.origin!==sursa||e.source!==window.opener||!e.data||!/^\d{13}\.[0-9a-f]{64}$/.test(e.data.jeton))return;jeton=e.data.jeton;try{localStorage.setItem(CJ,jeton)}catch(x){}incarca()});
if(window.opener&&/[?&]autor=1/.test(location.search))window.opener.postMessage('comentarii-gata',sursa);
function stare(fel,x){st.className='stare '+fel;st.textContent=x}
function incarca(){autor();return fetch(url+'?p='+encodeURIComponent(p)).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){parere(d.articol);
  lista.replaceChildren.apply(lista,d.comentarii.map(unul));gol.hidden=d.comentarii.length>0;gol.textContent='Fii primul care lasă un comentariu.'
}).catch(function(){gol.hidden=false;gol.textContent='Comentariile nu se pot încărca acum. Încearcă mai târziu.'})}
function bun(){var ok=t.value.trim().length>=2;t.setAttribute('aria-invalid',!ok);er.textContent=ok?'':'Scrie un comentariu.';return ok}
t.addEventListener('input',function(){if(t.getAttribute('aria-invalid')==='true')bun()});
var RAU={prea_multe:'Ai trimis prea multe comentarii. Încearcă peste 10 minute.',dublura:'Ai trimis deja acest comentariu.'};
f.addEventListener('submit',function(e){e.preventDefault();stare('','');if(!bun()){t.focus();return}
  b.disabled=true;var c=new AbortController(),ceas=setTimeout(function(){c.abort()},20000);
  fetch(url,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({p:p,nume:f.elements.nume.value,text:t.value,capcana:f.elements.capcana.checked})})
  .then(function(r){return r.json().then(function(d){if(!r.ok)throw d;return d})})
  .then(function(d){t.value='';if(d.comentariu){lista.prepend(unul(d.comentariu));gol.hidden=true;stare('bine','Mulțumesc! Comentariul tău e pe pagină.')}else stare('info','Mulțumesc! Comentariul apare după ce îl verific.')})
  .catch(function(d){stare('rau',d&&RAU[d.eroare]||'Comentariul nu a putut fi trimis. Încearcă din nou.')})
  .finally(function(){clearTimeout(ceas);b.disabled=false})
});
b.disabled=false;incarca();
})();
