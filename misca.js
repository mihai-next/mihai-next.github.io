// Telefon si tableta: bannerul se inclina cand misti telefonul sau plimbi degetul pe el. Pe calculator se misca dupa mouse (index.html).
// Datele senzorului raman in telefon. Imaginea se misca din mobil.css, prin --tx si --ty (de la -1 la 1).
(function(){
if(!matchMedia('(max-width:52rem),(pointer:coarse),(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
var sus=document.querySelector('.sus'),sc=sus&&sus.querySelector('.scena');if(!sc)return;
var en=document.documentElement.lang==='en',D=window.DeviceOrientationEvent;
var tx=0,ty=0,x=0,y=0,cadru=0,vazut=true,deget=false,baza=null,ultim=0,b=null;
function lim(v){return Math.max(-1,Math.min(1,v))}
function pas(){x+=(tx-x)*.16;y+=(ty-y)*.16;var gata=Math.abs(tx-x)+Math.abs(ty-y)<.004;if(gata){x=tx;y=ty}
  sc.style.setProperty('--tx',x.toFixed(4));sc.style.setProperty('--ty',y.toFixed(4));cadru=gata||!vazut?0:requestAnimationFrame(pas)}
function spre(a,c){tx=lim(a);ty=lim(c);if(!cadru&&vazut)cadru=requestAnimationFrame(pas)}
function dif(a,c){return((a-c+540)%360+360)%360-180}
function senzor(e){if(e.beta==null||e.gamma==null)return;
  if(b){b.remove();b=null}
  // directia „in sus” fata de ecran: nu sare cand telefonul e tinut drept
  var r=Math.PI/180,B=e.beta*r,C=e.gamma*r,ux=-Math.cos(B)*Math.sin(C),uy=Math.sin(B),uz=Math.cos(B)*Math.cos(C);
  var u=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*r,s=ux*Math.cos(u)-uy*Math.sin(u),v=ux*Math.sin(u)+uy*Math.cos(u);
  var lat=-Math.asin(lim(s))/r,fata=Math.atan2(v,uz)/r,t=e.timeStamp||performance.now();
  // pozitia in care tii telefonul devine incet mijlocul
  if(!baza||t-ultim>1000)baza=[lat,fata];
  var k=Math.min(1,Math.max(0,t-ultim)/6000);ultim=t;baza[0]+=(lat-baza[0])*k;baza[1]+=dif(fata,baza[1])*k;
  if(!deget)spre((lat-baza[0])/16,dif(fata,baza[1])/16)}
var pornit=false,acord=false;
function porneste(){if(acord&&vazut&&!pornit){pornit=true;baza=null;addEventListener('deviceorientation',senzor)}}
function opreste(){if(pornit){pornit=false;removeEventListener('deviceorientation',senzor)}}
new IntersectionObserver(function(l){vazut=l[l.length-1].isIntersecting;vazut?porneste():opreste()}).observe(sc);
function atinge(e){var t=e.touches[0],r=sus.getBoundingClientRect();deget=true;spre((t.clientX/innerWidth-.5)*2,((t.clientY-r.top)/Math.min(r.height,innerHeight)-.5)*2)}
function gata(){deget=false;spre(0,0)}
sus.addEventListener('touchstart',atinge,{passive:true});sus.addEventListener('touchmove',atinge,{passive:true});
sus.addEventListener('touchend',gata);sus.addEventListener('touchcancel',gata);
if(!D)return;
if(!D.requestPermission){acord=true;porneste();return}
// iPhone: Apple cere acordul, iar el se poate da doar dintr-o apasare
function buton(){if(b)return;b=document.createElement('button');b.type='button';b.className='misca';b.textContent=en?'Tilt your phone':'Mișcă telefonul';
  b.onclick=function(){D.requestPermission().then(function(r){if(r==='granted'){acord=true;porneste()}}).catch(function(){}).then(function(){if(b){b.remove();b=null}})};sus.append(b)}
D.requestPermission().then(function(r){if(r==='granted'){acord=true;porneste()}}).catch(buton);
})();
