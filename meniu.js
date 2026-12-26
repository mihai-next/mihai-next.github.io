/* meniul de pe telefon pentru paginile de articole si proiecte; se incarca imediat dupa antet */
(()=>{
const bar=document.querySelector('.bara'),nav=bar.querySelector('nav'),t=bar.querySelector('#theme'),b=document.createElement('button'),box=document.createElement('div'),m=matchMedia('(max-width:52rem)')
b.type='button';b.className='meniu-btn';box.className='tools';box.append(b);bar.querySelector('.lat').append(box)
function set(o){bar.classList.toggle('deschis',o);b.textContent=o?'✕':'☰';b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Închide meniul':'Deschide meniul')}
function loc(){m.matches?box.prepend(t):nav.append(t);box.hidden=!m.matches;box.style.display=m.matches?'':'none'}
b.onclick=()=>set(!bar.classList.contains('deschis'))
nav.addEventListener('click',e=>{if(e.target.closest('a'))set(false)})
document.addEventListener('click',e=>{if(!bar.contains(e.target))set(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('deschis')){set(false);b.focus()}})
m.addEventListener('change',loc);loc();bar.classList.add('cu-meniu');set(false)
})()
