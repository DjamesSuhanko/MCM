"""Build the standalone static manual. Python 3, no external dependencies."""
from pathlib import Path
import hashlib
import os
import re
import shutil

ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'dist'
BASE = os.environ.get('BASE_PATH', '').rstrip('/')
if BASE and (not BASE.startswith('/') or any(c not in '/-_.abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' for c in BASE)):
    raise ValueError('BASE_PATH deve ser vazio ou um caminho como /mcm')
if OUT.exists():
    shutil.rmtree(OUT)
OUT.mkdir()
shutil.copytree(ROOT / 'assets', OUT / 'assets')
page = (ROOT / 'index.html').read_text(encoding='utf-8').replace('{{BASE}}', BASE)
def version_asset(match):
    path = match.group(1)
    source = ROOT / path
    if not source.is_file():
        raise FileNotFoundError(source)
    digest = hashlib.sha256(source.read_bytes()).hexdigest()[:12]
    return f'{BASE}/{path}?v={digest}'
page = re.sub(re.escape(BASE) + r'/(assets/[^"?]+)', version_asset, page)
(OUT / 'index.html').write_text(page, encoding='utf-8')
(OUT / '.nojekyll').touch()
shutil.copyfile(ROOT / 'CNAME', OUT / 'CNAME')
print(f'Site estático gerado em {OUT} (BASE_PATH={BASE or "/"})')
