"""Clipurile „tabel 3D”: pune pe site pagina a carei zi a venit. Ruleaza din serie.yml, dupa serie.py (10:05, ora Romaniei, cu doua reluari).
Pe ramura "tabel3d" sta cate un folder tN: fisierele paginii + zi.json {data, f, card}. TOATE=1 = proba, indiferent de data.
Daca ceva da gres, nu lasa nimic pe jumatate: seria se publica oricum."""
import datetime, json, os, re, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import serie
B = serie.BAZA; R = Path('.'); X = ['articole.html', 'sitemap.xml', 'rss.xml']
def git(*a):
    r = subprocess.run(['git', *a], capture_output=True)
    if r.returncode: raise RuntimeError(f'git {a}: {r.stderr.decode()}')
    return r.stdout
def zile():
    if subprocess.run(['git', 'rev-parse', '-q', '--verify', 'origin/tabel3d'], capture_output=True).returncode: return []
    l = git('ls-tree', '-r', '--name-only', 'origin/tabel3d').decode().split('\n')[:-1]; d = {}
    for x in l: d.setdefault(x.split('/')[0], []).append(x)
    return sorted(((json.loads(git('show', f'origin/tabel3d:{k}/zi.json')), k, v) for k, v in d.items() if k + '/zi.json' in v), key=lambda z: z[0]['data'])
def pune(z, k, l):
    for x in l:
        if not x.endswith('/zi.json'): (R/x[len(k)+1:]).write_bytes(git('show', 'origin/tabel3d:' + x))
    s = (R/'articole.html').read_bytes().decode('utf-8'); assert s.count('<ul class="lista">') == 1
    (R/'articole.html').write_bytes(s.replace('<ul class="lista">', '<ul class="lista">' + z['card'], 1).encode('utf-8'))
    s = (R/'sitemap.xml').read_text(encoding='utf-8'); s = s.replace('</urlset>', f'  <url>\n    <loc>{B}{z["f"]}</loc>\n    <lastmod>{z["data"]}</lastmod>\n  </url>\n</urlset>')
    s = re.sub(r'(<loc>' + re.escape(B + 'articole.html') + r'</loc>\s*<lastmod>)([\d-]+)', lambda m: m[1] + max(m[2], z['data']), s)
    (R/'sitemap.xml').write_text(s, encoding='utf-8', newline='\n'); serie.articole(R); serie.rss(R)
    git('add', *X, *[x[len(k)+1:] for x in l if not x.endswith('/zi.json')])
if __name__ == '__main__':
    azi = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=2)).date().isoformat()
    for z, k, l in zile():
        if (R/z['f']).exists(): print(k, 'e deja pe site'); continue
        if z['data'] > azi and not os.environ.get('TOATE'): print(k, 'asteapta', z['data']); continue
        vechi = {x: (R/x).read_bytes() for x in X}; noi = [x[len(k)+1:] for x in l if not x.endswith('/zi.json') and not (R/x[len(k)+1:]).exists()]
        try: pune(z, k, l); print('pregatit:', k, z['f'])
        except Exception as e:
            print('::warning::tabel3d', k, 'a dat gres:', repr(e))
            subprocess.run(['git', 'reset', '-q', '--', *X, *noi])
            for x, b in vechi.items(): (R/x).write_bytes(b)
            for x in noi: (R/x).unlink(missing_ok=True)
            subprocess.run(['git', 'add', *X]); break
