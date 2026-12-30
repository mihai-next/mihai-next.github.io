"""Anunta Bing (IndexNow) ce pagini s-au schimbat azi, dupa lastmod din sitemap.xml. PROBA=1 doar arata lista.
Cheia e publica prin definitie: fisierul <cheie>.txt din radacina site-ului dovedeste ca site-ul e al nostru."""
import datetime, json, os, re, sys, time, urllib.error, urllib.request
from pathlib import Path
BAZA = 'https://mihaitech.ro/'
azi = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=2)).date().isoformat()
cheie = next(f.stem for f in Path('.').glob('*.txt') if re.fullmatch(r'[0-9a-f]{32}', f.stem))
sm = Path('sitemap.xml').read_text(encoding='utf-8')
pagini = [u for u, d in re.findall(r'<loc>([^<]+)</loc>\s*<lastmod>([\d-]+)', sm) if d == azi]
print(len(pagini), 'pagini schimbate azi:', *pagini, sep='\n')
if not pagini or os.environ.get('PROBA'): sys.exit()

def ia(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(f'{u}?t={time.time()}', headers={'User-Agent': 'Mozilla/5.0'}), timeout=15) as r: return r.read().decode('utf-8')
    except (urllib.error.URLError, TimeoutError): return ''
for _ in range(16):   # asteapta pana cand site-ul chiar arata versiunea noua
    if ia(BAZA + 'sitemap.xml').split() == sm.split() and ia(f'{BAZA}{cheie}.txt').strip() == cheie: break
    time.sleep(10)
else: sys.exit('site-ul nu s-a actualizat inca; nu anunt nimic')
date = json.dumps({'host': 'mihaitech.ro', 'key': cheie, 'keyLocation': f'{BAZA}{cheie}.txt', 'urlList': pagini}).encode()
try:
    with urllib.request.urlopen(urllib.request.Request('https://www.bing.com/indexnow', date, {'Content-Type': 'application/json; charset=utf-8'}), timeout=30) as r: print('Bing a raspuns', r.status)
except urllib.error.HTTPError as e: sys.exit(f'Bing a refuzat: {e.code} {e.read().decode()[:300]}')
