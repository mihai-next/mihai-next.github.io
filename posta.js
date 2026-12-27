// Adresa de e-mail, pe calculator: la apasare se copiaza si apare un mesaj cu legatura spre Gmail,
// fiindca multe browsere nu au un program de e-mail ales si nu fac nimic. Pe telefon legatura ramane cea obisnuita.
(function(){
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var en=document.documentElement.lang==='en',cutie,ceas,buton;
var T=en?{da:'Address copied',nu:'Write to me at',g:'Write in Gmail',p:'Open my email app',x:'Close'}:{da:'Adresa a fost copiată',nu:'Scrie-mi la',g:'Scrie din Gmail',p:'Deschide programul de e-mail',x:'Închide'};
function el(n,t,c){var e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e}
function inchide(inapoi){clearTimeout(ceas);if(!cutie)return;var avea=cutie.contains(document.activeElement);cutie.remove();cutie=null;if(inapoi&&avea&&buton)buton.focus()}
function porneste(){clearTimeout(ceas);ceas=setTimeout(function(){inchide()},12000)}
function aseaza(){if(!cutie)return;var r=buton.getBoundingClientRect(),w=cutie.offsetWidth,h=cutie.offsetHeight,jos=r.bottom+10+h<innerHeight;
  cutie.style.left=Math.max(12,Math.min(r.left,document.documentElement.clientWidth-w-12))+scrollX+'px';cutie.style.top=(jos?r.bottom+10:r.top-h-10)+scrollY+'px'}
function arata(a,adresa,copiat){
  inchide();buton=a;cutie=el('div','','posta');
  var m=el('p');m.setAttribute('role','status');var x=el('button','×');x.type='button';x.setAttribute('aria-label',T.x);x.onclick=function(){inchide(true)};
  var g=el('a',T.g,'g');g.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(adresa);g.target='_blank';g.rel='noopener';
  var p=el('a',T.p);p.href=a.href;p.dataset.direct='1';
  var r=el('div');r.append(g,p);cutie.append(m,x,r);document.body.append(cutie);
  m.append(el('strong',copiat?'✓ '+T.da:T.nu),el('span',adresa));
  cutie.onmouseenter=cutie.onfocusin=function(){clearTimeout(ceas)};cutie.onmouseleave=porneste;aseaza();porneste()}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href^="mailto:"]');
  if(!a){if(cutie&&!cutie.contains(e.target))inchide();return}
  if(a.dataset.direct||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();var adresa=decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
  (navigator.clipboard?navigator.clipboard.writeText(adresa):Promise.reject()).then(function(){arata(a,adresa,true)},function(){arata(a,adresa,false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')inchide(true)});addEventListener('resize',aseaza);
var s=el('style');s.textContent='.posta{position:absolute;z-index:50;box-sizing:border-box;width:max-content;max-width:calc(100vw - 24px);padding:1rem 3rem 1rem 1.1rem;border:1px solid #ffac40;border-radius:12px;background:#021744;color:#fff;box-shadow:0 18px 40px #000a;font:400 1.0625rem/1.45 Barlow,Arial,sans-serif;text-shadow:none}'
+'.posta p{margin:0!important;color:#fff!important;font-size:1.0625rem!important}.posta strong{display:block;color:#ffc27a}.posta div{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem 1.1rem;margin-top:.7rem}'
+'.posta a{color:#ffc27a;text-decoration:underline}.posta a.g{padding:.55rem 1rem;border-radius:8px;background:#ffac40;color:#402400;font-weight:600;text-decoration:none}.posta a.g:hover{background:#ffc77e}'
+'.posta button{position:absolute;right:.4rem;top:.4rem;width:36px;height:36px;border:0;border-radius:8px;background:none;color:#fff;font-size:1.5rem;line-height:1;cursor:pointer}.posta button:hover{background:#ffffff22}.posta :is(a,button):focus-visible{outline:3px solid #ffb454;outline-offset:2px}';
document.head.append(s);
})();
