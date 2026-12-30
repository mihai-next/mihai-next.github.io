"""Seria "Reteaua pe intelesul tuturor": publica in fiecare zi o zi noua (articol + film + imagini).
Pe ramura "seria" sta cate un folder ziNN cu fisierele zilei si zi.json. Ruleaza din .github/workflows/serie.yml, in folderul site-ului.
Se publica in ordine, cel mult o zi pe zi, de la START incolo (ora Romaniei). Proba: TOATE=1 le pune pe toate cele pregatite."""
import datetime, json, os, re, subprocess, sys
from pathlib import Path
START = '2026-12-28'; HUB = 'reteaua-pe-intelesul-tuturor.html'; BAZA = 'https://mihaitech.ro/'
LUNI = 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie'.split()

def prima_pagina(R, z):
    """Seria prima pe prima pagina si la proiecte. Se poate rula de mai multe ori."""
    f = Path(R)/'index.html'; s = f.read_text(encoding='utf-8')
    s = re.sub(r'<!-- serie -->.*?<!-- /serie -->\n?', '', s, flags=re.S); s = re.sub(r'<a class="pj prim".*?</a>', '', s, flags=re.S)
    s = s.replace(f'<a href="{HUB}">Rețeaua pe înțelesul tuturor</a>', '').replace('<link rel="stylesheet" href="serie.css?v=1">\n', '')
    def pune(s, reper, ce, dupa=False):
        assert s.count(reper) == 1, (reper, s.count(reper)); return s.replace(reper, reper + ce if dupa else ce + reper)
    nou = '' if z['nr'] == 1 else f'<p class="nz">Cel mai nou: <a href="{z["f"]}">ziua {z["nr"]}, {z["scurt"]}</a></p>'
    s = pune(s, '<!-- articole -->', f'''<!-- serie --><section class="serie-fata" id="serie"><div class="lat sf"><video controls playsinline preload="none" poster="serie-casa.webp" width="1280" height="720" src="planul-casei-3d.mp4" aria-label="Film 3D: cum se face rețeaua unei case cu 15 oameni"></video><div><span class="nou">Serie nouă, cu filme 3D</span><h2>Rețeaua pe înțelesul tuturor</h2><p>Construiesc o rețea întreagă, de la zero, în 12 zile. O casă, 15 oameni și fiecare cablu explicat, de la stâlpul din stradă până la calculator.</p>{nou}<div class="butoane"><a class="buton" href="planul-retelei.html">Începe cu ziua 1</a><a class="buton doi" href="{HUB}">Vezi toate zilele</a></div></div></div></section><!-- /serie -->
''')
    s = pune(s, '<div class="pjs">', f'<a class="pj prim" href="{HUB}"><span class="pp"><img src="serie-cabluri.webp" width="1200" height="675" loading="lazy" alt="Casa în 3D, văzută prin pereți: toate cablurile ajung în switch"></span><span class="pt"><strong>Rețeaua pe înțelesul tuturor</strong><span>Rețeaua completă a unei case în care lucrează 15 oameni: planul, aparatele, cablurile și protecția. În fiecare zi, un articol și un film 3D.</span><small>Rețele, animație 3D</small><b>Vezi seria</b></span></a>', True)
    s = pune(s, '<summary>Proiecte</summary><div>', f'<a href="{HUB}">Rețeaua pe înțelesul tuturor</a>', True)
    s = pune(s, '</head>', '<link rel="stylesheet" href="serie.css?v=1">\n')
    f.write_text(s, encoding='utf-8', newline='\n')

def meniu(R):
    """Meniul "Articole" din paginile seriei = cel de pe prima pagina de acum (articolele programate il schimba)."""
    M = r'<details class="yt pr" data-m="articole">.*?</details>'; bun = re.findall(M, (Path(R)/'index.html').read_text(encoding='utf-8'), re.S); assert len(bun) == 1
    for f in Path(R).glob('*.html'):
        t = f.read_text(encoding='utf-8')
        if f.name != HUB and HUB + '">Rețeaua' not in t or f.name == 'index.html' or 'class="fir-p"' not in t: continue
        n = re.sub(M, lambda m: bun[0], t, flags=re.S)
        if n != t: f.write_text(n, encoding='utf-8', newline='\n')
        git('add', f.name)

def sitemap(R, z):
    p = Path(R)/'sitemap.xml'; s = p.read_text(encoding='utf-8')
    for x in (HUB, z['f']):
        s = re.sub(r'  <url>\s*<loc>' + re.escape(BAZA + x) + r'</loc>.*?</url>\n', '', s, flags=re.S)
        k = '  <url>\n    <loc>https://mihaitech.ro/packet-shield.html'; assert s.count(k) == 1; s = s.replace(k, f'  <url>\n    <loc>{BAZA}{x}</loc>\n    <lastmod>{z["data"]}</lastmod>\n  </url>\n' + k)
    p.write_text(s, encoding='utf-8', newline='\n')

def git(*a):
    r = subprocess.run(['git', *a], capture_output=True)
    if r.returncode: sys.exit(f'git {a}: {r.stderr.decode()}')
    return r.stdout

if __name__ == '__main__':
    azi = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=2)).date().isoformat(); toate = os.environ.get('TOATE'); R = Path('.')
    if azi < START and not toate: sys.exit(print('seria asteapta', START))
    # o singura zi noua pe data calendaristica, ca zilele intarziate sa nu iasa gramada
    ultima = R/'serie.json'; st = json.loads(ultima.read_text()) if ultima.exists() else {'nr': 0, 'data': ''}
    while st['nr'] < 12:
        n = st['nr'] + 1; d = f'zi{n:02d}'
        if st['data'] == azi and not toate: print('azi a iesit deja ziua', st['nr']); break
        l = git('ls-tree', '-r', '--name-only', 'origin/seria', d + '/').decode().split('\n')[:-1]
        if not l: print('ziua', n, 'nu e pregatita'); break
        z = json.loads(git('show', f'origin/seria:{d}/zi.json')); z['data'] = azi
        for x in l:
            nume = x[len(d)+1:]
            if nume == 'zi.json': continue
            b = git('show', 'origin/seria:' + x)
            if nume.endswith('.html'):  # data reala a publicarii
                t = b.decode('utf-8')
                for semn, q in (('', azi), ('-1', st['data'] or azi)):
                    t = t.replace(f'@@DATA{semn}@@', q).replace(f'@@DATA_RO{semn}@@', f'{int(q[8:])} {LUNI[int(q[5:7])-1]} {q[:4]}')
                assert '@@' not in t, nume
                if 'vizite.js' not in t: t = t.replace('</head>', '<script defer src="vizite.js?v=1"></script>\n</head>', 1)
                acasa = (R/'index.html').read_text(encoding='utf-8')   # bara cu retelele sociale, ca pe prima pagina
                for semn, reper in (('sus', '<header class="bara">'), ('cap', '</head>')):
                    x = re.search(f'<!-- retele-{semn} -->.*?<!-- /retele-{semn} -->\\n?', acasa, re.S)
                    if x and f'<!-- retele-{semn} -->' not in t: t = t.replace(reper, x[0] + reper, 1)
                b = t.encode('utf-8')
            (R/nume).write_bytes(b); git('add', nume)
        prima_pagina(R, z); sitemap(R, z); meniu(R); st = {'nr': n, 'data': azi}; ultima.write_text(json.dumps(st)); git('add', 'index.html', 'sitemap.xml', 'serie.json'); print('pregatit: ziua', n, z['f'])
