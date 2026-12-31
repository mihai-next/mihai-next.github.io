// Randul cu Termeni, Cookie-uri, Confidentialitate (la paginile care nu il au scris in ele) si sageata "inapoi sus". Sursa: SITE_MIHAI/subsol_legal
(function(){
if(window.__jos)return;window.__jos=1;
var d=document,en=d.documentElement.lang==='en',r=d.documentElement;
if(!d.querySelector('link[href*="jos.css"]'))d.head.append(Object.assign(d.createElement('link'),{rel:'stylesheet',href:'/jos.css?v=1'}));
function pune(){
if(!d.querySelector('.legal')){var f=d.querySelector('footer'),m=d.querySelector('main'),h=en?"<nav class=\"legal\" aria-label=\"Legal information\"><div><a href=\"/terms.html\">Terms of use<\/a><a href=\"/cookie-policy.html\">Cookie policy<\/a><a href=\"/privacy.html\">Privacy<\/a><\/div><p>© 2026 Mihai Emil Laposi · mihaitech.ro<\/p><\/nav>":"<nav class=\"legal\" aria-label=\"Informații legale\"><div><a href=\"/termeni.html\">Termeni și condiții<\/a><a href=\"/politica-cookies.html\">Politica de cookie-uri<\/a><a href=\"/confidentialitate.html\">Confidențialitate<\/a><\/div><p>© 2026 Mihai Emil Laposi · mihaitech.ro<\/p><\/nav>";if(f)f.insertAdjacentHTML('beforeend',h);else if(m)m.insertAdjacentHTML('afterend',h)}
d.querySelectorAll('.legal a').forEach(function(a){if(a.pathname===location.pathname)a.setAttribute('aria-current','page')});
var b=d.createElement('button');b.id='la-inceput';b.type='button';b.title=en?'Back to top':'Înapoi sus';b.setAttribute('aria-label',b.title);
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 15l7-7 7 7"/></svg>';
b.onclick=function(){var lin=r.classList.contains('ac-stop')||matchMedia('(prefers-reduced-motion:reduce)').matches;
scrollTo({top:0,behavior:lin?'instant':'smooth'});var n=d.querySelector('.bara .nume')||d.querySelector('main a');if(n)n.focus({preventScroll:true})};
d.body.append(b);
function vezi(){b.classList.toggle('da',scrollY>Math.min(600,innerHeight*.8))}
addEventListener('scroll',vezi,{passive:true});vezi()}
d.body?pune():d.addEventListener('DOMContentLoaded',pune)})();
