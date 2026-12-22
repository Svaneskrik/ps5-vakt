"""Lager photoshop/Lag-ovingsfiler.jsx fra kildefilen, med alle tegn utenfor ASCII som \\u-koder."""
from pathlib import Path
d = Path(__file__).parent / "photoshop"
src = (d / "Lag-ovingsfiler.src.jsx").read_text(encoding="utf-8")
out = "".join(c if ord(c) < 128 else "\\u%04x" % ord(c) for c in src)
(d / "Lag-ovingsfiler.jsx").write_text(out, encoding="ascii")
print("laget Lag-ovingsfiler.jsx")
