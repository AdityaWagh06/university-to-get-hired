"""Bundle the multi-file site into one self-contained HTML file.
Usage: python3 tools/bundle.py   ->  writes dist/index.html
"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
html = (root / "index.html").read_text()
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: "<style>" + (root / m.group(1)).read_text() + "</style>", html)
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>" + (root / m.group(1)).read_text() + "</script>", html)
out = root / "dist"
out.mkdir(exist_ok=True)
(out / "index.html").write_text(html)
print("wrote", out / "index.html", len(html), "bytes")
