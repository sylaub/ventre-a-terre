"""Assemble src/ en un seul fichier autonome : index.html"""
import base64
import hashlib
import re
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
b64 = lambda name: base64.b64encode((src / name).read_bytes()).decode()

html = (src / "index.src.html").read_text(encoding="utf-8")
html = html.replace("{{FONT}}", b64("dela-gothic-one-latin-400-normal.woff2"))
for nom in ("vera", "hector", "prune", "croquis"):
    html = html.replace("{{PH_" + nom + "}}", b64(f"portraits/{nom}.webp"))
ORDRE = ["base", "aliments", "vera", "croquis", "chiens", "commun", "marseille", "bruxelles", "lyon", "jeu"]
html = html.replace("{{JS}}", "\n".join((src / "js" / f"{f}.js").read_text(encoding="utf-8").rstrip() for f in ORDRE))


def empreinte(balise):
    """Empreinte de l'unique bloc <script> ou <style> : tout autre bloc sera refusé par le navigateur."""
    blocs = re.findall(rf"<{balise}>(.*?)</{balise}>", html, re.S)
    assert len(blocs) == 1, f"un seul bloc <{balise}> attendu, {len(blocs)} trouvé(s)"
    return "'sha256-" + base64.b64encode(hashlib.sha256(blocs[0].encode()).digest()).decode() + "'"


csp = "; ".join([
    "default-src 'none'",
    f"script-src {empreinte('script')}",
    f"style-src {empreinte('style')}",
    "img-src 'self' data:",
    "font-src data:",
    "media-src data:",
    "connect-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
])
html = html.replace(
    "{{CSP}}",
    f'<meta http-equiv="Content-Security-Policy" content="{csp}">\n<meta name="referrer" content="no-referrer">',
)
(root / "index.html").write_text(html, encoding="utf-8")
print(f"index.html : {len(html) // 1024} Ko")
