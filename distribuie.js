// Butoanele "Trimite mai departe" din articole, sus si jos. Incarcate de vizite.js, ca sa apara singure si pe paginile noi.
// Fara scripturi de la WhatsApp sau Facebook: sunt simple legaturi, deci nimeni nu e urmarit cat timp nu apasa.
(function(){
var cap=document.querySelector('.cap .lat'),q=function(a){return document.querySelector(a)};
if(!cap||q('.fir-p a[href="./#proiecte"]')||document.documentElement.lang!=='ro'||!q('meta[property="og:type"][content="article"]'))return;
var c=q('link[rel=canonical]'),u=c?c.href:location.href.split('#')[0],t=q('h1').textContent.trim();
var S=function(d){return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">'+d+'</svg>'};
var L='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
var I={
wa:S('<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.200s.9 2.500 1 2.700c.2.2 1.900 2.900 4.600 4 1.700.7 2.300.8 3.200.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.5-.3Z"/>'),
fb:S('<path d="M13.500 22v-8h2.700l.5-3.300h-3.200V8.600c0-1 .4-1.700 1.800-1.700h1.500V4c-.6-.1-1.400-.2-2.300-.2-2.600 0-4.200 1.500-4.200 4.300v2.600H7.500V14h2.800v8z"/>'),
ln:L+'<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1"/><path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/></svg>',
ma:L+'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.600 13.500 6.800 4M15.400 6.500l-6.800 4"/></svg>'};
var st=document.createElement('style');st.textContent='.dis{display:flex;flex-wrap:wrap;align-items:center;gap:.6rem;margin-top:1.6rem}.dis p{width:100%;margin:0!important;font-weight:600}.dis a,.dis button{display:inline-flex;align-items:center;gap:.5rem;min-height:46px;padding:.5rem 1rem;border:1.5px solid #8fa1c8;border-radius:.65rem;background:none;color:inherit;font:600 1.0625rem/1.2 Barlow,"Segoe UI",sans-serif;text-decoration:none;cursor:pointer}.dis a:hover,.dis button:hover{border-color:currentColor}.dis .wa{background:#137a41;border-color:#137a41;color:#fff}.dis .wa:hover{background:#0f6636}.dis .fb{background:#1763cf;border-color:#1763cf;color:#fff}.dis .fb:hover{background:#114fa8}.dis svg{flex:none}.dis-jos{margin-top:clamp(2.75rem,6vw,4rem);padding:1.4rem;background:var(--foaie);border:1px solid var(--linie);border-radius:16px;max-width:44rem}.dis-jos p{font-size:1.2rem}@media(max-width:44rem){.dis{display:grid;grid-template-columns:1fr 1fr}.dis p,.dis .wa{grid-column:1/-1}.dis a,.dis button{justify-content:center;padding-inline:.6rem}}@media print{.dis{display:none}}';
document.head.append(st);
function cutie(jos){
  var d=document.createElement('div');d.className='dis'+(jos?' dis-jos':'');d.setAttribute('role','group');d.setAttribute('aria-label','Trimite pagina mai departe');
  d.innerHTML=(jos?'<p>Știi pe cineva care are nevoie de pagina asta? Trimite-i-o.</p>':'')+
  '<a class="wa" target="_blank" rel="noopener">'+I.wa+'<span>Trimite pe WhatsApp</span></a><a class="fb" target="_blank" rel="noopener">'+I.fb+'<span>Facebook</span></a><button type="button" class="ln">'+I.ln+'<span aria-live="polite">Copiază linkul</span></button>';
  d.querySelector('.wa').href='https://wa.me/?text='+encodeURIComponent(t+'\n'+u);
  d.querySelector('.fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(u);
  var b=d.querySelector('.ln'),x=b.querySelector('span'),ceas;
  b.onclick=function(){
    var gata=function(m){x.textContent=m;clearTimeout(ceas);ceas=setTimeout(function(){x.textContent='Copiază linkul'},2500)};
    var vechi=function(){var i=document.createElement('textarea');i.value=u;i.style.cssText='position:fixed;opacity:0';document.body.append(i);i.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}i.remove();b.focus();gata(ok?'Link copiat ✓':'Nu s-a copiat')};
    if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){gata('Link copiat ✓')},vechi);else vechi()};
  if(navigator.share&&matchMedia('(pointer:coarse)').matches){
    var m=document.createElement('button');m.type='button';m.className='ma';m.innerHTML=I.ma+'<span>Mai multe…</span>';
    m.onclick=function(){navigator.share({title:t,url:u}).catch(function(){})};d.append(m);
    d.querySelector('.fb').style.gridColumn='1/-1'}
  return d}
cap.append(cutie(false));
var com=document.getElementById('comentarii');if(com)com.before(cutie(true));else{var f=q('[data-dis]')||q('article');if(f)f.append(cutie(true))}
})();
