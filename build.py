"""Assemble src/ en un seul fichier autonome : index.html"""
import base64
from pathlib import Path

root = Path(__file__).parent
src = root / "src"
b64 = lambda name: base64.b64encode((src / name).read_bytes()).decode()

html = (src / "index.src.html").read_text(encoding="utf-8")
html = html.replace("{{FONT}}", b64("dela-gothic-one-latin-400-normal.woff2"))
html = html.replace("{{DOG}}", b64("dog.webp"))
(root / "index.html").write_text(html, encoding="utf-8")
print(f"index.html : {len(html) // 1024} Ko")
