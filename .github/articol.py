"""Publica articolele pregatite pe ramurile articol-programat*. Ruleaza din .github/workflows/articol.yml.
Fiecare ramura are UN commit; a doua e facuta peste prima. Se publica in ordine, de la data ei incolo (ora Romaniei).
Proba: TOATE=1 le pune pe toate, indiferent de data. Clipurile noi de pe prima pagina raman."""
import datetime, os, re, subprocess, sys
from pathlib import Path
PROGRAM = [('2026-12-28', 'origin/articol-programat'), ('2026-12-29', 'origin/articol-programat-2')]
AZI = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=2)).date().isoformat()

def git(*a, ok=True):
    r = subprocess.run(['git', *a], capture_output=True)
    if ok and r.returncode: sys.exit(f'git {a}: {r.stderr.decode()}')
    return r

for data, ramura in PROGRAM:
    if data > AZI and not os.environ.get('TOATE'): print(ramura, 'asteapta', data); continue
    if git('rev-parse', '--verify', '-q', ramura, ok=False).returncode: print(ramura, 'nu exista'); continue
    noi = git('diff', '--name-only', '--diff-filter=A', ramura + '^', ramura).stdout.decode().split()
    if all(Path(f).exists() for f in noi): print(ramura, 'e deja pe site'); continue
    # index.html: pagina de acum, plus sectiunea Articole si meniul de pe ramura
    acum = git('show', ':index.html').stdout.decode('utf-8')
    nou = git('show', ramura + ':index.html').stdout.decode('utf-8')
    git('cherry-pick', '--no-commit', ramura, ok=False)
    for bloc in (r'<!-- articole -->.*?<!-- /articole -->', r'<details class="yt pr" data-m="articole">.*?</details>'):
        x = re.findall(bloc, nou, re.S); assert len(x) == 1, bloc
        acum, n = re.subn(bloc, lambda m: x[0], acum, flags=re.S); assert n == 1, bloc
    Path('index.html').write_bytes(acum.encode('utf-8'))
    git('add', 'index.html')
    rau = git('diff', '--name-only', '--diff-filter=U').stdout.decode().split()
    if rau: sys.exit(f'{ramura}: conflict, nu public: {rau}')
    if not all(Path(f).exists() for f in noi): sys.exit(f'{ramura}: lipsesc fisiere')
    print('pregatit:', ramura, noi)
