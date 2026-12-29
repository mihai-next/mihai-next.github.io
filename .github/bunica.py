"""Pagina seriei "Bunica, Mihai si Hackerul": un episod apare cu imagine si link abia cand e PUBLIC pe YouTube.
Ruleaza din .github/workflows/clipuri.yml, in folderul site-ului. PROBA=N arata primele N ca publice, fara sa intrebe YouTube si fara sa salveze starea."""
import datetime, html, io, json, os, sys, urllib.error, urllib.request
from pathlib import Path
P, J = Path('bunica-mihai-hackerul.html'), Path('bunica.json')
LUNI = 'ianuarie februarie martie aprilie mai iunie iulie august septembrie octombrie noiembrie decembrie'.split()
ZILE = 'luni marți miercuri joi vineri sâmbătă duminică'.split()

def zi(d):
    d = datetime.date.fromisoformat(d); return f'{ZILE[d.weekday()]}, {d.day} {LUNI[d.month - 1]}'
def e_public(v):
    try: urllib.request.urlopen(f'https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v={v}', timeout=20).read(); return True
    except urllib.error.HTTPError as x:
        if x.code in (400, 401, 403, 404): return False
        raise
def imagine(e):
    from PIL import Image
    f = Path(f'bunica-ep{e["n"]:02d}.webp')
    if f.exists(): return
    for q in ('maxresdefault', 'hqdefault'):
        try: i = Image.open(io.BytesIO(urllib.request.urlopen(f'https://i.ytimg.com/vi/{e["id"]}/{q}.jpg', timeout=20).read())).convert('RGB'); break
        except urllib.error.HTTPError: continue
    else: raise RuntimeError('fara imagine ' + e['id'])
    h = round(i.width * 9 / 16); s = (i.height - h) // 2
    i.crop((0, s, i.width, s + h)).resize((640, 360), Image.LANCZOS).save(f, quality=84)
def pagina(E):
    x = html.escape; gata = [e for e in E if e['public']]; vin = [e for e in E if not e['public']]; r = ''
    if gata:
        r += '<section id="episoade"><h2>Episoadele</h2><ol class="eps">' + ''.join(
            f'<li><a href="https://www.youtube.com/watch?v={e["id"]}" target="_blank" rel="noopener"><img src="bunica-ep{e["n"]:02d}.webp" width="640" height="360" loading="lazy" alt=""><b>Episodul {e["n"]}</b><strong>{x(e["t"])}</strong><span>{x(e["d"])}</span></a></li>' for e in reversed(gata)) + '</ol></section>'
    if vin:
        a, rest = vin[:6], vin[6:]
        r += f'<section id="urmeaza"><h2>{"Ce urmează" if gata else "Primele episoade"}</h2><ol class="urm">' + ''.join(
            f'<li><time datetime="{e["data"]}">{zi(e["data"])}</time><div><strong>{x(e["t"])}</strong><span>{x(e["d"])}</span></div></li>' for e in a) + '</ol>'
        if rest: r += f'<p class="rest">{"Mai vine un episod" if len(rest) == 1 else f"Mai vin {len(rest)}{" de" if len(rest) > 19 else ""} episoade"}, până {zi(rest[-1]["data"])}.</p>'
        r += '</section>'
    return r

if __name__ == '__main__':
    E = json.loads(J.read_text(encoding='utf-8')); n = os.environ.get('PROBA')
    for e in E:
        if n is not None: e['public'] = e['n'] <= int(n); continue
        if e['public']: continue
        # intreb doar de la data programata incolo
        if e['data'] > datetime.datetime.now(datetime.timezone.utc).date().isoformat(): continue
        try:
            if e_public(e['id']): imagine(e); e['public'] = True; print('public: episodul', e['n'])
        except Exception as x: print('sar peste episodul', e['n'], x)
    s = P.read_bytes().decode('utf-8'); a, b = '<!-- episoade -->', '<!-- /episoade -->'; assert s.count(a) == s.count(b) == 1
    P.write_bytes((s[:s.index(a) + len(a)] + pagina(E) + s[s.index(b):]).encode('utf-8'))
    if n is None: J.write_bytes(json.dumps(E, ensure_ascii=False, indent=1).encode('utf-8'))
