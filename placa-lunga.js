// Bannerul primei pagini: cipurile adaugate in dreapta placii. Traseele lor sunt in placa-lunga.svg
(function(){
var p=document.querySelector('.sus .placa');if(!p)return;
p.querySelectorAll('.cip:not(.mihai) b').forEach(function(b){if(b.textContent==='DNS')b.textContent='TCP'});
[[2440,640,200,160,'DNS'],[2340,1000,200,180,'IP'],[2880,900,200,160,'VPN'],[2420,1460,220,160,'DHCP'],[2520,120,200,160,'WEB'],[2940,1300,200,160,'SSH']].forEach(function(c){
  var d=document.createElement('div');d.className='cip nou';
  d.style.cssText='left:'+c[0]+'px;top:'+c[1]+'px;width:'+c[2]+'px;height:'+c[3]+'px;--g:44px';
  d.innerHTML='<u></u><u></u><b>'+c[4]+'</b>';p.appendChild(d);
});
})();
