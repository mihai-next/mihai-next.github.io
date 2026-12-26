/* en.html pe telefon: fiecare proiect e un rand cu poza; detaliile se deschid la atingere. Fara JavaScript se vede tot. */
(function(){
var pro=document.querySelector('#proiecte .pro');if(!pro)return;
var art=[].slice.call(pro.children).filter(function(e){return e.tagName==='ARTICLE'});
function id(x){return document.getElementById(x)}
function cu(t){return art.filter(function(a){var h=a.querySelector('h3');return h&&h.textContent.trim()===t})[0]}
var G=[
 [[id('lab')],'School network security lab','Five separate zones, a firewall and intrusion detection. 23 of 24 tests passed.','proiect-laborator-securitate-retea.jpg'],
 [[cu('Active Directory lab'),id('laborator-ad')],'Active Directory lab','A Windows server and a test company: user, group, shared folder and policy.','active-directory.jpg?v=2'],
 [[id('angajat-nou')],'New employee in 1 minute','One script creates the account, group and folder. Another closes access when someone leaves.','an-2.webp'],
 [[id('ai')],'AI network intrusion detection','A neural network that separates normal connections from suspicious ones.','card-ai.webp'],
 [[id('casa')],'Smart home','Three connected Arduino boards: PIN alarm, sensors and an LCD.','casa-inteligenta.webp'],
 [[id('automatizari'),cu('The three scripts at a glance')],'IT automation','Computer inventory, outage alerts and verified daily backups.','auto-inventar-EN.webp'],
 [[cu('Secure school network')],'Secure school network','My degree project: 14 VLANs, Wi-Fi 6 and device access control.','']];
var toate=[];G.forEach(function(g){toate=toate.concat(g[0])});
if(toate.length!==art.length||toate.some(function(a){return !a}))return;   /* pagina s-a schimbat: ramane totul vizibil */
G.forEach(function(g,k){
  var o=k*10,b=document.createElement('button'),x=document.createElement('button');
  b.type=x.type='button';b.className='cap-pr';b.style.setProperty('--o',o);
  b.innerHTML='<span class="mic">'+(g[3]?'<img src="'+g[3]+'" alt="" loading="lazy" width="96" height="96">':'VLAN')+'</span><span class="tx"><strong></strong><span></span></span><i aria-hidden="true"></i>';
  b.querySelector('strong').textContent=g[1];b.querySelector('.tx span').textContent=g[2];
  b.setAttribute('aria-controls',g[0].map(function(a,j){a.id=a.id||'pr-'+k+'-'+j;return a.id}).join(' '));
  x.className='gata-pr';x.textContent='Close project ↑';x.style.setProperty('--o',o+9);
  function pune(d){b.setAttribute('aria-expanded',d);b.classList.toggle('deschis',d);x.classList.toggle('ascuns',!d);g[0].forEach(function(a){a.classList.toggle('ascuns',!d);if(!d)[].forEach.call(a.querySelectorAll('video'),function(v){v.pause()})})}
  g[0].forEach(function(a,j){a.style.setProperty('--o',o+1+j)});
  b.onclick=function(){pune(b.getAttribute('aria-expanded')!=='true')};
  x.onclick=function(){pune(false);b.focus({preventScroll:true});b.scrollIntoView({block:'center'})};
  g.pune=pune;pune(false);
  /* randul sta in pagina inaintea primului articol din grup, ca Tab sa urmeze ordinea de pe ecran */
  pro.insertBefore(b,art.filter(function(a){return g[0].indexOf(a)>=0})[0]);pro.insertBefore(x,g[0][g[0].length-1].nextSibling);
});
pro.classList.add('pliat');
function tinta(h){
  var t=h.length>1&&id(decodeURIComponent(h.slice(1)));if(!t||!pro.contains(t)||t===pro)return;
  G.forEach(function(g){if(g[0].some(function(a){return a.contains(t)})){g.pune(true);if(matchMedia('(max-width:52rem)').matches)requestAnimationFrame(function(){g[0][0].scrollIntoView()})}});
}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a)tinta(a.getAttribute('href'))});
addEventListener('hashchange',function(){tinta(location.hash)});
addEventListener('load',function(){tinta(location.hash)});
})();
