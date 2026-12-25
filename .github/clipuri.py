"""Pune pe prima pagina cele mai noi 3 episoade lungi publice de pe fiecare canal.
Ruleaza singur din .github/workflows/clipuri.yml. Daca YouTube nu raspunde, pagina ramane neschimbata."""
import html, io, re, sys, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image
CANALE = {'packet-shield.html': 'eM4W0ScfJbN2cj2f00wvBQ', 'yay-vai.html': 'rUyM0cn3cGpa6bvvstglLg'}
NS = {'a': 'http://www.w3.org/2005/Atom', 'y': 'http://www.youtube.com/xml/schemas/2015'}
P = Path('index.html')

def ia(url):
    return urllib.request.urlopen(url, timeout=20).read()

def titlu(t):
    """Titlurile sunt in doua limbi: pastreaza doar inceputul, in romana."""
    t = re.sub(r'\s+', ' ', re.sub(r'#\w+', '', t)).strip()
    m = re.search(r'^(.{11,}?)(?:([!?])|\s*[|\U0001F000-\U0001FAFF\u2600-\u27BF])', t)
    t = (m.group(1) + (m.group(2) or '')).strip() if m else t
    return t if len(t) <= 80 else t[:78].rsplit(' ', 1)[0] + '…'

def imagine(v):
    f = Path(f'yt-{v}.webp')
    if f.exists(): return
    for q in ('maxresdefault', 'hqdefault'):
        try: i = Image.open(io.BytesIO(ia(f'https://i.ytimg.com/vi/{v}/{q}.jpg'))).convert('RGB'); break
        except Exception: continue
    else: raise RuntimeError('fara imagine ' + v)
    h = round(i.width * 9 / 16); s = (i.height - h) // 2          # taie benzile negre
    i.crop((0, s, i.width, s + h)).resize((640, 360), Image.LANCZOS).save(f, quality=84)

pagina = initial = P.read_bytes().decode('utf-8')
for link, cod in CANALE.items():
    try:
        r = ET.fromstring(ia('https://www.youtube.com/feeds/videos.xml?playlist_id=UULF' + cod))
        noi = [(e.find('y:videoId', NS).text, e.find('a:title', NS).text) for e in r.findall('a:entry', NS)][:3]
        if len(noi) < 3 or not all(re.fullmatch(r'[\w-]{11}', v) for v, _ in noi): raise RuntimeError('lista incompleta')
        for v, _ in noi: imagine(v)
    except Exception as x:
        print('sar peste', link, x); continue
    bloc = re.compile(r'(<a href="' + re.escape(link) + r'">Toate clipurile</a></div></div><div class="cls">)(.*?)(</div>)', re.S)
    m = bloc.search(pagina)
    if not m: sys.exit('nu gasesc zona clipurilor pentru ' + link)
    vechi = dict(re.findall(r'watch\?v=([\w-]{11}).*?<strong>(.*?)</strong>', m.group(2), re.S))   # titlurile scrise de mana raman
    c = ''.join(f'<a class="cl" href="https://www.youtube.com/watch?v={v}" target="_blank" rel="noopener"><span><img src="yt-{v}.webp" width="640" height="360" loading="lazy" alt=""></span><strong>{vechi.get(v) or html.escape(titlu(t))}</strong></a>' for v, t in noi)
    pagina = pagina[:m.start(2)] + c + pagina[m.end(2):]
if pagina == initial: print('nimic nou')
else:
    P.write_bytes(pagina.encode('utf-8'))
    for f in Path('.').glob('yt-*.webp'):
        if f.name not in pagina: f.unlink()
    print('actualizat')
