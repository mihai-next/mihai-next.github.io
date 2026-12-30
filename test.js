// Testul de la sfarsitul paginilor. Nimic nu se trimite si nu se salveaza: totul ramane in pagina.
document.querySelectorAll('.tst').forEach(function(f){
  var q=[].slice.call(f.querySelectorAll('fieldset')),b=f.querySelector('button'),st=f.querySelector('.nota-t'),gata=false;
  b.hidden=false;
  function curata(){q.forEach(function(s){s.querySelectorAll('label').forEach(function(l){l.className='';l.querySelector('input').disabled=false});s.querySelector('.ex').hidden=true})}
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(gata){f.reset();curata();gata=false;b.textContent='Verifică răspunsurile';st.textContent='';q[0].querySelector('input').focus();return}
    var gol=q.filter(function(s){return !s.querySelector(':checked')});
    if(gol.length){st.textContent=gol.length===1?'Mai ai o întrebare fără răspuns.':'Mai ai '+gol.length+' întrebări fără răspuns.';gol[0].querySelector('input').focus();return}
    var n=0;
    q.forEach(function(s){
      var r=+s.dataset.r,i=[].slice.call(s.querySelectorAll('input')),a=i.findIndex(function(x){return x.checked}),x=s.querySelector('.ex');
      i.forEach(function(c){c.disabled=true});
      i[r].closest('label').className='bun';
      if(a===r)n++;else i[a].closest('label').className='rau';
      x.querySelector('b').textContent=a===r?'Corect. ':'Nu chiar. Răspunsul bun: „'+i[r].closest('label').textContent.trim()+'”. ';
      x.hidden=false});
    gata=true;b.textContent='Încearcă din nou';
    st.textContent='Ai '+n+' din '+q.length+(n===1?' răspuns bun.':' răspunsuri bune.')+(n===q.length?' Felicitări!':' Citește explicațiile și mai încearcă o dată.')})});
