// Adresa de e-mail: se copiaza la apasare, pe calculator (posta.js). Incarcata de aici fiindca vizite.js e pe toate paginile.
document.head.append(Object.assign(document.createElement("script"),{src:"posta.js?v=1"}));
// Butoanele "Trimite mai departe" din articole.
document.head.append(Object.assign(document.createElement("script"),{src:"distribuie.js?v=1"}));
// Bara cu retelele sociale si mesajul despre cookie-uri, pentru paginile care nu le au scrise in ele.
if(!document.querySelector('script[src*="retele.js"]'))document.head.append(Object.assign(document.createElement("script"),{src:"/retele.js?v=3"}));
// Butonul de accesibilitate din stanga jos.
document.head.append(Object.assign(document.createElement("script"),{src:"/acces.js?v=1"}));
// Randul Termeni / Cookie-uri / Confidentialitate si sageata inapoi sus.
document.head.append(Object.assign(document.createElement("script"),{src:"/jos.js?v=1"}));
// Contorul de vizite din josul paginilor. Numara serverul de comentarii: un om, o data pe zi.
(function(){
var l=/^127\./.test(location.hostname),en=document.documentElement.lang==='en';
if(!l&&location.hostname!=='mihaitech.ro')return;
fetch((l?'':'https://comentarii.mihaitech.workers.dev')+'/api/vizite',{method:'POST'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
  if(!(d.vizite>0))return;
  var n=d.vizite,p=document.createElement('p'),f=document.querySelector('footer .lat')||document.querySelector('main'),u=en?(n===1?' visit':' visits'):n===1?' vizită':(n%100>0&&n%100<20)?' vizite':' de vizite';
  p.id='vizite';p.style.cssText='margin:2rem auto 1.5rem;text-align:center;max-width:none';
  p.innerHTML='<span style="display:inline-flex;align-items:center;gap:.55rem;padding:.5rem 1.1rem;border:1px solid #ffac40;border-radius:99px;background:#021744;color:#fff;font-size:1rem;line-height:1.4"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffac40" stroke-width="2" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg><span></span></span>';
  var b=document.createElement('b');b.textContent=n.toLocaleString(en?'en-GB':'ro-RO');p.querySelector('span span').append(b,u);f.append(p)
}).catch(function(){})})();
/* anul curent in subsol */
(function(){function a(){var p=document.querySelector('.legal p'),y=new Date().getFullYear();if(p&&y>2026)p.textContent=p.textContent.replace(/© 2026(?! –)/,'© 2026 – '+y)}document.readyState==='loading'?document.addEventListener('DOMContentLoaded',a):a()})();
// "Pentru angajatori" in meniul paginilor romanesti, si pe cele programate. Prima pagina il are scris in ea.
(function(){var n=document.querySelector('.bara nav[aria-label="Meniu"]');if(!n||document.documentElement.lang!=='ro'||n.querySelector('a[href$="angajatori.html"]'))return;
var y=[].filter.call(n.children,function(e){var s=e.querySelector('summary');return s&&s.textContent.trim()==='YouTube'})[0];if(!y)return;
var a=document.createElement('a');a.className='opt';a.href='/angajatori.html';a.textContent='Pentru angajatori';if(location.pathname==='/angajatori.html')a.setAttribute('aria-current','page');n.insertBefore(a,y)})();
