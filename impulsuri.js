// Telefon si tableta: impulsurile care circula pe traseele din banner, peste imaginea fixa. Se inclina odata cu ea (banner.css).
// Traseele sunt calculate de SITE_MIHAI/banner_aliniat/impulsuri.py, in pixelii imaginii (2070 x 1600).
(function(){
if(!matchMedia('(max-width:52rem),(pointer:coarse),(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
if(!window.CSS||!CSS.supports('offset-path','path("M0 0L1 1")'))return;
var sc=document.querySelector('.sus .scena');if(!sc)return;
var d=document.createElement('div'),p=document.createElement('div');d.className='impulsuri';d.append(p);
[["M704 763L612 656L671 590L728 576",0],["M831 727L774 670L816 615L799 599",0],["M951 694L891 639L909 613L872 580",0],["M1065 662L1054 653L1069 626L1105 616L1192 627L1311 593",0],["M1200 699L1352 654L1383 657L1434 642L1443 602L1418 586",0],["M1278 758L1504 687L1696 711L1729 731",0],["M1363 824L1523 770L1694 793L1746 774",0],["M973 1072L986 1088L975 1113L787 1183L666 1161L521 1213",0],["M1119 1019L1280 1182L1367 1197L1405 1235",0],["M1256 969L1425 1122L1510 1136L1550 1171",0],["M1385 922L1401 935L1476 947L1818 818",0],["M681 852L646 863L453 833L417 777L387 772L340 785",0],["M741 927L705 939L242 864L230 840",0],["M808 1011L472 1124L434 1117L405 1127L384 1154L401 1190",0],["M712 561L580 592L472 703L315 743",1],["M733 537L725 530L700 527L375 602L246 714L257 734",1],["M769 529L753 515L703 509L343 591L177 732L187 752",1],["M804 521L796 514L805 503L1283 393L1331 398L1358 391",1],["M855 527L1379 402",1],["M872 541L1041 501L1251 524L1274 539",1],["M890 556L960 539L1231 571L1264 562",1],["M1321 526L1298 512L1330 431L1401 414",1],["M1367 514L1344 500L1348 489L1451 463L1461 424L1450 419",1],["M1446 534L1476 526L1644 544L1673 536",1],["M1471 549L1486 544L1657 563L1701 550",1]].forEach(function(t,i){var e=document.createElement('i');e.style.offsetPath='path("'+t[0]+'")';
  e.style.animationDelay=t[1]*1.6+'s';p.append(e)});
sc.append(d);
function masura(){p.style.transform='scale('+d.offsetWidth/2070+')'}masura();addEventListener('resize',masura);
// se opresc cand bannerul nu se vede, ca sa nu consume bateria
new IntersectionObserver(function(l){d.classList.toggle('stau',!l[l.length-1].isIntersecting)}).observe(sc);
})();
