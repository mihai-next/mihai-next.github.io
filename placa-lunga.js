// Cipurile adaugate pe placa: in dreapta, la banner (placa-lunga.svg), si in stanga, jos la contact (placa-contact.svg)
(function(){
function pune(p,l){l.forEach(function(c){
  var d=document.createElement('div');d.className='cip nou';
  d.style.cssText='left:'+c[0]+'px;top:'+c[1]+'px;width:'+c[2]+'px;height:'+c[3]+'px;--g:44px';
  d.innerHTML='<u></u><u></u><b>'+c[4]+'</b>';p.appendChild(d);
})}
var p=document.querySelector('.sus .placa'),j=document.querySelector('.contact .placa');
if(p){
  p.querySelectorAll('.cip:not(.mihai) b').forEach(function(b){if(b.textContent==='DNS')b.textContent='TCP'});
  pune(p,[[2440,640,200,160,'DNS'],[2340,1000,200,180,'IP'],[2880,900,200,160,'VPN'],[2420,1460,220,160,'DHCP'],[2520,120,200,160,'WEB'],[2940,1300,200,160,'SSH']]);
}
if(j){pune(j,[[480,-240,220,160,'DHCP'],[1120,-260,200,160,'WEB'],[1740,-260,200,160,'SSH'],[-120,0,200,160,'VPN'],[-480,560,200,180,'IP'],[-860,420,200,160,'FTP'],[-560,-160,200,160,'WI-FI'],[-60,-560,200,160,'UDP']]);
  var l=document.createElement('i');l.className='lum';j.appendChild(l)}
})();
