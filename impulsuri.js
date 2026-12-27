// Telefon si tableta: impulsurile care circula pe traseele din banner, peste imaginea fixa. Se inclina odata cu ea (banner.css).
// Traseele sunt calculate de SITE_MIHAI/banner_aliniat/impulsuri.py, in pixelii imaginii (2070 x 1600).
(function(){
if(!matchMedia('(max-width:52rem),(pointer:coarse),(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
if(!window.CSS||!CSS.supports('offset-path','path("M0 0L1 1")'))return;
var sc=document.querySelector('.sus .scena');if(!sc)return;
var d=document.createElement('div'),p=document.createElement('div');d.className='impulsuri';d.append(p);
[["M704 763L612 656L671 590L728 576",288],["M831 727L774 670L816 615L799 599",173],["M951 694L891 639L909 613L872 580",162],["M1065 662L1054 653L1069 626L1105 616L1192 627L1311 593",294],["M1200 699L1352 654L1383 657L1434 642L1443 602L1418 586",314],["M1385 922L1401 935L1476 947L1818 818",462],["M804 521L796 514L805 503L1283 393L1331 398L1358 391",592],["M872 541L1041 501L1251 524L1274 539",412],["M1401 414L1330 431L1298 512L1321 526",186]].forEach(function(t,i){var e=document.createElement('i');e.style.offsetPath='path("'+t[0]+'")';
  e.style.animationDuration=(2.6+t[1]/220).toFixed(2)+'s';e.style.animationDelay=(-i*.83).toFixed(2)+'s';p.append(e)});
sc.append(d);
function masura(){p.style.transform='scale('+d.offsetWidth/2070+')'}masura();addEventListener('resize',masura);
// se opresc cand bannerul nu se vede, ca sa nu consume bateria
new IntersectionObserver(function(l){d.classList.toggle('stau',!l[l.length-1].isIntersecting)}).observe(sc);
})();
