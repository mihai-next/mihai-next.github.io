// Butonul de accesibilitate din stanga jos. Alegerile raman doar in browserul vizitatorului (localStorage "acces").
(function(){
if(window.__acces)return;window.__acces=1;
var H=document.documentElement,EN=/^en/i.test(H.lang||''),a={};
try{a=JSON.parse(localStorage.getItem('acces'))||{}}catch(e){}
var T=EN?{b:'Accessibility',t:'Easier to read',i:'Close',m:'Text size',mic:'Smaller text',mare:'Larger text',r:'Back to normal',o:[['contrast','High contrast','White and yellow on black'],['clar','More space','Letters and lines further apart'],['linkuri','Underline links','Easy to spot in the text'],['stop','Stop motion','No animations or moving clips']]}
:{b:'Accesibilitate',t:'Citește mai ușor',i:'Închide',m:'Mărimea textului',mic:'Text mai mic',mare:'Text mai mare',r:'Revino la normal',o:[['contrast','Contrast puternic','Alb și galben pe negru'],['clar','Text mai aerisit','Litere și rânduri mai depărtate'],['linkuri','Linkuri subliniate','Se văd ușor în text'],['stop','Oprește mișcarea','Fără animații și clipuri care pornesc singure']]};
var M=[100,115,130,150];
function opreste(){if(a.stop)document.querySelectorAll('video').forEach(function(v){if(v.muted||v.autoplay)v.pause()})}
function pune(){
  var m=M[a.marime|0]||100;H.style.fontSize=m>100?m+'%':'';H.classList.toggle('ac-mare',m>100);
  T.o.forEach(function(o){H.classList.toggle('ac-'+o[0],!!a[o[0]])});opreste();
  if(p){p.querySelector('output').textContent=m+'%';p.querySelector('.mic').disabled=!(a.marime|0);p.querySelector('.mare').disabled=(a.marime|0)>=M.length-1;
    p.querySelectorAll('[role=switch]').forEach(function(x){x.setAttribute('aria-checked',!!a[x.dataset.o])})}
}
function tine(){try{Object.keys(a).some(function(k){return a[k]})?localStorage.setItem('acces',JSON.stringify(a)):localStorage.removeItem('acces')}catch(e){}pune()}
var p,b;pune();
document.addEventListener('play',function(e){if(a.stop&&e.target.muted)e.target.pause()},true);
function start(){
  var l=document.createElement('link');l.rel='stylesheet';l.href='/acces.css?v=1';l.onload=function(){d.hidden=false};
  var d=document.createElement('div');d.id='acces';d.hidden=true;
  d.innerHTML='<button type="button" class="ac-b" aria-expanded="false" aria-controls="ac-p" aria-label="'+T.b+'" title="'+T.b+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.3" r="2.1"/><path d="M4.5 8.6 10 9.7v4.1L8 21M19.5 8.6 14 9.7v4.1l2 7.2M10 9.7h4M10.2 14h3.6"/></svg></button>'
  +'<div id="ac-p" role="dialog" aria-label="'+T.b+'" hidden><div class="ac-t"><b>'+T.t+'</b><button type="button" class="ac-x" aria-label="'+T.i+'">×</button></div>'
  +'<div class="ac-m"><span>'+T.m+'</span><button type="button" class="mic" aria-label="'+T.mic+'">A−</button><output aria-live="polite"></output><button type="button" class="mare" aria-label="'+T.mare+'">A+</button></div>'
  +T.o.map(function(o){return'<button type="button" role="switch" class="ac-o" data-o="'+o[0]+'"><span><b>'+o[1]+'</b><small>'+o[2]+'</small></span><i aria-hidden="true"></i></button>'}).join('')
  +'<button type="button" class="ac-r">'+T.r+'</button></div>';
  document.head.append(l);document.body.append(d);p=d.querySelector('#ac-p');b=d.querySelector('.ac-b');
  function arata(v,f){p.hidden=!v;b.setAttribute('aria-expanded',v);if(v)p.querySelector('.ac-x').focus();else if(f)b.focus()}
  b.onclick=function(){arata(p.hidden,1)};
  d.onclick=function(e){var x=e.target.closest('button');if(!x||x===b)return;
    if(x.className==='ac-x')return arata(false,1);
    if(x.dataset.o)a[x.dataset.o]=!a[x.dataset.o];
    else if(x.className==='mic')a.marime=Math.max(0,(a.marime|0)-1);
    else if(x.className==='mare')a.marime=Math.min(M.length-1,(a.marime|0)+1);
    else if(x.className==='ac-r')a={};
    tine()};
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)arata(false,1)});
  document.addEventListener('click',function(e){if(!p.hidden&&!d.contains(e.target))arata(false)});
  pune();
}
document.body?start():document.addEventListener('DOMContentLoaded',start);
})();
