(()=>{
const q=s=>document.querySelector(s),root=document.documentElement,btn=q('#theme')
function theme(dark){root.classList.toggle('dark',dark);btn.textContent=dark?'☀':'☾';btn.setAttribute('aria-pressed',String(dark))}
try{theme(localStorage.getItem('mihai-theme')==='dark')}catch{}
btn.onclick=()=>{theme(!root.classList.contains('dark'));try{localStorage.setItem('mihai-theme',root.classList.contains('dark')?'dark':'light')}catch{}}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
const hero=q('.sus'),portrait=q('.orbit')
if(hero&&portrait){hero.addEventListener('pointermove',ev=>{if(ev.pointerType!='mouse')return
let r=hero.getBoundingClientRect()
portrait.style.setProperty('--ry',12*(ev.clientX/r.width-.5)+'deg')
portrait.style.setProperty('--rx',10*(.5-(ev.clientY-r.top)/r.height)+'deg')})
hero.onpointerleave=()=>portrait.removeAttribute('style')}
const io=new IntersectionObserver(items=>items.forEach(({target:t,isIntersecting:v})=>{
if(!v)return
io.unobserve(t)
if(t.tagName!=='B'){t.classList.add('entered');return}
const orig=t.textContent,num=parseInt(orig.replace(/[.,]/g,'')),suffix=orig.replace(/^[\d.,]+/,''),start=performance.now()
function tick(now){let k=Math.max(0,(now-start)/930)
if(k>=1){t.textContent=orig;return}
t.textContent=Math.floor(num*(1-(1-k)**3)).toLocaleString(root.lang)+suffix;requestAnimationFrame(tick)}
requestAnimationFrame(tick)
}),{threshold:.06})
document.querySelectorAll('.stats b,.linie li,.pro article,.canale article').forEach(t=>io.observe(t))
})()
;(()=>{
const m=matchMedia('(max-width:52rem)'),labels=[...document.querySelectorAll('.sus .cip b')],ad=labels.find(x=>x.textContent==='AD'),ram=labels.find(x=>x.textContent==='RAM')
function syncChips(){if(ad&&ram){ad.textContent=m.matches?'RAM':'AD';ram.textContent=m.matches?'AD':'RAM'}}
syncChips();m.addEventListener('change',syncChips)
})()
function fitBoard(){const p=document.querySelector('.sus .placa');if(p)p.style.setProperty('--bs',Math.min(document.documentElement.clientWidth*(innerWidth<=832?.00079:.00041),innerWidth<=832?.50:.70))}
fitBoard();addEventListener('resize',fitBoard)

/* meniul de pe telefon */
;(()=>{
const bar=document.querySelector('.bara'),nav=bar.querySelector('nav'),b=bar.querySelector('.meniu-btn')||document.createElement('button'),en=document.documentElement.lang==='en'
b.type='button';b.className='meniu-btn'
function set(open){bar.classList.toggle('deschis',open);b.textContent=open?'✕':'☰';b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',en?(open?'Close menu':'Open menu'):(open?'Închide meniul':'Deschide meniul'))}
b.onclick=()=>set(!bar.classList.contains('deschis'))
nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)})
document.addEventListener('click',e=>{if(!bar.contains(e.target))set(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('deschis')){set(false);b.focus()}})
bar.querySelector('.tools').append(b);bar.classList.add('cu-meniu');set(false)
})()

/* fundalul de la subsol se descarca abia cand te apropii de el */
;(()=>{
const c=document.querySelector('.contact');if(!c)return
const o=new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)){c.classList.add('aproape');o.disconnect()}},{rootMargin:'1500px'})
o.observe(c)
})()
