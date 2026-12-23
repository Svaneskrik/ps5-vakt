"""Lager de kjørbare skriptene fra kildefilene, med alle tegn utenfor ASCII som \\u-koder.

photoshop/Pennskole.src.jsx                -> photoshop/Pennskole.jsx
illustrator/Pennskole-Illustrator.src.jsx  -> illustrator/Pennskole-Illustrator.jsx
"""
from pathlib import Path

ROT = Path(__file__).parent
for src in (ROT / "photoshop" / "Pennskole.src.jsx", ROT / "illustrator" / "Pennskole-Illustrator.src.jsx"):
    tekst = src.read_text(encoding="utf-8")
    ut = "".join(c if ord(c) < 128 else "\\u%04x" % ord(c) for c in tekst)
    mal = src.with_name(src.name.replace(".src.jsx", ".jsx"))
    mal.write_text(ut, encoding="ascii")
    print("laget", mal.relative_to(ROT))
