"""Articolele: autorul cu poza, bannerul clipului langa titlu si "Citeste si" cu imagini.
python aplica.py <site>   toate paginile cu "Scris de Mihai Emil Laposi". Se poate repeta; se ruleaza ULTIMUL (il cheama pune.py, deci si articole.py).
Pe GitHub e .github/articol_frumos.py si il cheama serie.py, dupa fiecare zi noua. Fara Pillow foloseste imaginile mari.
Pastreaza textul 'Citește și</h3><ul class="puncte' si legaturile <!--ziN ... ziN-->, de care au nevoie generatoarele."""
import re,sys,shutil,pathlib
try: from PIL import Image
except ImportError: Image=None
A=pathlib.Path(__file__).resolve().parent
rd=lambda p:p.read_bytes().decode('utf-8'); wr=lambda p,t:p.write_bytes(t.encode('utf-8'))
CSS='<link rel="stylesheet" href="articol.css?v=1">\n'
BANI='Îți explic, cu pași simpli, cum să îți protejezi banii, telefonul și conturile.'
RETEA='Îți explic calculatoarele și rețelele, pe înțelesul tuturor.'
def ruleaza(R):
    """Intoarce fisierele schimbate sau create."""
    R=pathlib.Path(R); atins=[]
    def salveaza(img,cale,**k): img.save(cale,**k); atins.append(cale.name)
    def mic(img):
        """Varianta mica (450 px) a unei imagini, sau cea mare daca nu se poate."""
        m=re.fullmatch(r'clip-([\w-]{11})\.jpg',img)
        mare=R/(f'art-{m[1]}.webp' if m else img)
        if not mare.exists(): mare=R/img
        mica=R/(mare.stem+'-mic.webp')
        if not mica.exists():
            if not Image or not mare.exists(): return mare.name if mare.exists() else None
            i=Image.open(mare).convert('RGB'); h=min(i.height,round(i.width*9/16))
            salveaza(i.crop((0,(i.height-h)//2,i.width,(i.height+h)//2)).resize((450,253),Image.LANCZOS),mica,quality=82,method=6)
        return mica.name
    def imagine(f):
        if f=='dictionar-it.html' and (R/'dictionar-mic.webp').exists(): return 'dictionar-mic.webp'
        p=R/f; m=p.exists() and re.search(r'og:image" content="https://mihaitech\.ro/([^"]+)"',rd(p)); return mic(m[1]) if m else None
    if Image and not (R/'portret-autor.webp').exists():
        i=Image.open(R/'portret-albastru.webp').convert('RGB'); l=round(i.width*.56); x=round(i.width*.5-l/2); y=round(i.height*.13)
        salveaza(i.crop((x,y,x+l,y+l)).resize((168,168),Image.LANCZOS),R/'portret-autor.webp',quality=86,method=6)
    D=[R/f'dic-{x}.webp' for x in('dhcp','dns','nat','vlan')]
    if Image and not (R/'dictionar-mic.webp').exists() and all(d.exists() for d in D):
        c=Image.new('RGB',(450,253),'#021744')
        for n,d in enumerate(D): c.paste(Image.open(d).convert('RGB').resize((224,126),Image.LANCZOS),((n%2)*226,(n//2)*127))
        salveaza(c,R/'dictionar-mic.webp',quality=84,method=6)
    def carduri(m):
        L={};r=''
        for z in re.findall(r'<!--zi\d+ .*?-->|<li>.*?</li>',m[2],re.S):
            if z.startswith('<!--'): r+=z; continue
            f,x=re.search(r'<a href="([^"]+)">(.*?)</a>',z,re.S).groups(); x=re.sub('<[^>]+>','',x)
            if f in L: continue
            L[f]=1; im=imagine(f)
            r+=f'<li><a href="{f}">'+(f'<img src="{im}" width="450" height="253" loading="lazy" alt="">' if im else '')+f'<span>{x}</span></a></li>'
        return m[1]+'<ul class="puncte cu-poze">'+r+'</ul>'
    for p in sorted(R.glob('*.html')):
        t=v=rd(p); m=re.search(r'<p style="margin-top:1\.5rem;color:#b9c5de">(Ziua \d+ din 12\. )?Scris de Mihai Emil Laposi, ([^<]+)</p>',t)
        if not m and 'class="autor"' not in t: continue
        clip=re.search(r'og:image" content="[^"]*/clip-([\w-]{11})\.jpg',t)
        if m: t=t.replace(m[0],f'<div class="autor"><img src="portret-autor.webp" width="168" height="168" alt="Mihai Emil Laposi"><div><b>Mihai Emil Laposi</b><span>Tehnician IT din Timișoara. {BANI if clip else RETEA}</span><span class="cand">{m[1] or ""}Scris pe {m[2]}</span></div></div>')
        if clip and 'class="ban"' not in t and '<section id="clip">' in t:
            vid=clip[1]; vt=re.search(r'<section id="clip">.*?<img[^>]*alt="([^"]*)"',t,re.S)[1]; mare=f'art-{vid}.webp' if (R/f'art-{vid}.webp').exists() else f'clip-{vid}.jpg'; mica=mic(f'clip-{vid}.jpg')
            ban=f'<a class="ban" href="https://www.youtube.com/watch?v={vid}" target="_blank" rel="noopener" aria-label="Vezi clipul pe YouTube: {vt}"><img src="{mare}"'+(f' srcset="{mica} 450w, {mare} 900w" sizes="(max-width:60rem) calc(100vw - 2.5rem), 27rem"' if mica!=mare else '')+' width="900" height="506" alt=""><i aria-hidden="true"></i></a>'
            t,n=re.subn(r'<div class="cap"><div class="lat">(.*?<p class="lead">.*?</p>\n)',lambda k:'<div class="cap"><div class="lat cu-ban">'+k[1]+ban+'\n',t,count=1,flags=re.S); assert n==1,p.name
        t=re.sub(r'(Citește și</h3>)<ul class="puncte(?: cu-poze)?">(.*?)</ul>',carduri,t,flags=re.S)
        if 'articol.css' not in t: t=t.replace('</head>',CSS+'</head>',1)
        if t!=v: wr(p,t); atins.append(p.name)
    return atins
if __name__=='__main__':
    R=pathlib.Path(sys.argv[1]); shutil.copy(A/'articol.css',R/'articol.css')
    if (R/'.github').exists(): shutil.copy(__file__,R/'.github'/'articol_frumos.py')
    print('articole cu autor si imagini:',*ruleaza(R))
