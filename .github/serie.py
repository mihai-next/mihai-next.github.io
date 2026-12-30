"""Seria "Reteaua pe intelesul tuturor": publica in fiecare zi o zi noua (articol + film + imagini).
Pe ramura "seria" sta cate un folder ziNN cu fisierele zilei si zi.json. Ruleaza din .github/workflows/serie.yml, in folderul site-ului.
Se publica in ordine, cel mult o zi pe zi, de la START incolo (ora Romaniei). Proba: TOATE=1 le pune pe toate cele pregatite."""
import datetime, html, json, os, re, subprocess, sys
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
    for x in ('', 'articole.html'):   # se schimba si ele in fiecare zi noua: Google afla din lastmod, fara cerere manuala
        s, n = re.subn(r'(<loc>' + re.escape(BAZA + x) + r'</loc>\s*<lastmod>)[\d-]+', lambda m: m[1] + z['data'], s); assert n == 1, x
    p.write_text(s, encoding='utf-8', newline='\n')

def cuvinte(t):
    """Cuvintele din articol, pentru cautarea din pagina Articole."""
    x = re.sub(r'<!--.*?-->', ' ', t[t.index('<main>'):t.index('</main>')], flags=re.S); x = x.split('<section id="test">')[0].split('<section id="comentarii"')[0]
    x = re.sub(r'<div class="autor">.*?</div></div>', ' ', x, flags=re.S)
    return ' '.join(sorted(set(re.findall(r'[\w-]{3,}', html.unescape(re.sub('<[^>]+>', ' ', x)).lower()))))

def articole(R):
    """Zilele publicate apar in pagina Articole, inainte de dictionar. Se poate rula de mai multe ori."""
    f = Path(R)/'articole.html'; s = f.read_bytes().decode('utf-8'); s = re.sub(r'<li data-s="zi".*?</li>', '', s, flags=re.S); li = ''
    for i, x in enumerate(re.findall(r'<li><a href="([^"]+)">', (Path(R)/HUB).read_text(encoding='utf-8').split('class="lat serie"')[1])):
        t = (Path(R)/x).read_text(encoding='utf-8'); g = lambda r: re.search(r, t, re.S)[1]
        li += f'<li data-s="zi" data-c="retea" data-k="{html.escape(cuvinte(t))}"><a class="ac rand" href="{x}"><img src="{g(chr(60) + "video.*?poster=.([^ ]+?)[" + chr(34) + "]")}" width="1280" height="720" alt="" loading=lazy><span class="at"><i>Rețea, ziua {i+1}</i><strong>{g("<h1>(.*?)</h1>")}</strong><span>{g("name=.description. content=.([^" + chr(34) + "]+)")}</span><b>Citește articolul</b></span></a></li>'
    k = '<li data-s="dic"' if '<li data-s="dic"' in s else '</ul>'; j = s.index(k, s.index('<ul class="lista">')); s = s[:j] + li + s[j:]
    def ld(m):
        d = json.loads(m[2]); l = re.findall(r'<a class="ac rand" href="([^"]+)">.*?<strong>(.*?)</strong>', s, re.S)
        d['mainEntity']['itemListElement'] = [{'@type': 'ListItem', 'position': i+1, 'url': BAZA + a, 'name': html.unescape(b)} for i, (a, b) in enumerate(l)]
        return m[1] + json.dumps(d, ensure_ascii=False) + '</script>'
    f.write_bytes(re.sub(r'(<script type="application/ld\+json">)(.*?)</script>', ld, s, flags=re.S).encode('utf-8'))

RSS = '<link rel="alternate" type="application/rss+xml" title="mihaitech.ro, articole noi" href="https://mihaitech.ro/rss.xml">\n'
def rss(R):
    """rss.xml din pagina Articole, cele mai noi primele: pentru Feedly si alte cititoare."""
    from email.utils import format_datetime
    R = Path(R); e = lambda x: html.escape(html.unescape(x)); l = []
    for f in re.findall(r'<a class="ac rand" href="([^"]+)">', (R/'articole.html').read_text(encoding='utf-8')):
        if f == HUB: continue
        t = (R/f).read_text(encoding='utf-8'); g = lambda x: re.search(x, t)[1]
        l.append((g(r'"datePublished": "([\d-]+)"'), f, g(r'property="og:title" content="([^"]+)"'), g(r'name="description" content="([^"]+)"')))
    l.sort(key=lambda x: x[0], reverse=True)
    d = lambda z: format_datetime(datetime.datetime.fromisoformat(z + 'T10:05:00+02:00'))
    b = ''.join(f'<item><title>{e(t)}</title><link>{BAZA}{f}</link><guid isPermaLink="true">{BAZA}{f}</guid><pubDate>{d(z)}</pubDate><description>{e(x)}</description></item>\n' for z, f, t, x in l)
    (R/'rss.xml').write_text(f'<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>mihaitech.ro: IT și securitate pe înțelesul tuturor</title><link>{BAZA}</link><description>Articole noi de Mihai Emil Laposi: rețele, telefoane, conturi și înșelătorii online.</description><language>ro</language><lastBuildDate>{d(l[0][0])}</lastBuildDate><atom:link href="{BAZA}rss.xml" rel="self" type="application/rss+xml"/>\n{b}</channel></rss>\n', encoding='utf-8', newline='\n')

def aprinde(R, n):
    """Legaturile spre ziua n, pregatite din timp in dictionar (<!--ziN ... ziN-->), devin vizibile."""
    for f in Path(R).glob('*.html'):
        s = f.read_bytes().decode('utf-8'); t = re.sub(rf'<!--zi{n} (.*?) zi{n}-->', r'\1', s, flags=re.S)
        if t != s: f.write_bytes(t.encode('utf-8')); git('add', f.name)

def frumos(R):
    """Autorul cu poza si "Citeste si" cu imagini, ca la celelalte articole. Daca da gres, ziua se publica oricum."""
    try:
        import articol_frumos
        for x in articol_frumos.ruleaza(R): git('add', x)
    except Exception as x: print('fara articol_frumos:', x); subprocess.run(['git', 'checkout', '--', '.'])  # raman doar fisierele deja pregatite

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
                for semn, reper in (('sus', 'Mihai Emil Laposi</a>'), ('cap', '</head>')):
                    x = re.search(f'<!-- retele-{semn} -->.*?<!-- /retele-{semn} -->\\n?', acasa, re.S)
                    if x and f'<!-- retele-{semn} -->' not in t: t = t.replace(reper, reper + x[0] if semn == 'sus' else x[0] + reper, 1)
                if 'rss.xml' not in t: t = t.replace('</head>', RSS + '</head>', 1)
                b = t.encode('utf-8')
            (R/nume).write_bytes(b); git('add', nume)
        prima_pagina(R, z); sitemap(R, z); meniu(R); aprinde(R, n); articole(R); rss(R); git('add', 'index.html', 'articole.html', 'rss.xml', 'sitemap.xml'); frumos(R); st = {'nr': n, 'data': azi}; ultima.write_text(json.dumps(st)); git('add', 'index.html', 'articole.html', 'rss.xml', 'sitemap.xml', 'serie.json'); print('pregatit: ziua', n, z['f'])
