"""Publica un articol pregatit pe ramura articol-programat. Ruleaza din .github/workflows/articol.yml.
Ia schimbarile de pe ramura si le pune peste site-ul de acum; clipurile noi de pe prima pagina raman."""
import re, subprocess, sys
from pathlib import Path
RAMURA = 'origin/articol-programat'

def git(*a, ok=True):
    r = subprocess.run(['git', *a], capture_output=True)
    if ok and r.returncode: sys.exit(f'git {a}: {r.stderr.decode()}')
    return r

if git('rev-parse', '--verify', '-q', RAMURA, ok=False).returncode:
    print('nimic programat'); sys.exit()
baza = git('merge-base', 'HEAD', RAMURA).stdout.decode().strip()
noi = git('diff', '--name-only', '--diff-filter=A', baza, RAMURA).stdout.decode().split()
if all(Path(f).exists() for f in noi):
    print('articolul e deja pe site'); sys.exit()
git('merge', '--squash', '--no-commit', RAMURA, ok=False)

# index.html: pagina de acum, plus sectiunea Articole si meniul de pe ramura
acum = git('show', 'HEAD:index.html').stdout.decode('utf-8')
nou = git('show', RAMURA + ':index.html').stdout.decode('utf-8')
for bloc in (r'<!-- articole -->.*?<!-- /articole -->', r'<details class="yt pr" data-m="articole">.*?</details>'):
    x = re.findall(bloc, nou, re.S); assert len(x) == 1, bloc
    acum, n = re.subn(bloc, lambda m: x[0], acum, flags=re.S); assert n == 1, bloc
Path('index.html').write_bytes(acum.encode('utf-8'))
git('add', 'index.html')
rau = git('diff', '--name-only', '--diff-filter=U').stdout.decode().split()
if rau: sys.exit(f'conflict, nu public: {rau}')
print('pregatit:', noi)
