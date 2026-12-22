"""Lager øvelsesarkene (PNG, A4, 300 ppi, gjennomsiktig bakgrunn) for Pennskole trinn 2 og 3.

Kjør:  python3 wacom/maler/lag_ark.py
Resultat: wacom/maler/photoshop/ark/*.png

Arkene legges inn som låst mal-lag av Photoshop-skriptet Lag-ovingsfiler.jsx.
Øvelsesdefinisjonene (filnavn) må stemme med listen OVELSER i skriptet.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W, H = 2480, 3508  # A4 ved 300 ppi
UT = Path(__file__).parent / "photoshop" / "ark"
FONTDIR = Path("/usr/share/fonts/opentype/inter")
F_TITTEL = ImageFont.truetype(str(FONTDIR / "Inter-Bold.otf"), 84)
F_TEKST = ImageFont.truetype(str(FONTDIR / "Inter-Regular.otf"), 42)
F_ETIKETT = ImageFont.truetype(str(FONTDIR / "Inter-SemiBold.otf"), 40)
F_LITEN = ImageFont.truetype(str(FONTDIR / "Inter-Regular.otf"), 34)

INK = (40, 40, 40, 255)
GRA = (150, 150, 150, 255)
LYS = (200, 200, 200, 255)
BLA = (0, 71, 187, 255)
ROSA = (255, 72, 176, 255)
M = 160  # marg
TOPP = 640  # der øvelsesfeltet starter


def nytt():
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    return im, ImageDraw.Draw(im)


def topp(d, nr, tittel, linjer, pensel):
    d.text((M, 120), f"{nr}  {tittel}", font=F_TITTEL, fill=INK)
    y = 250
    for l in linjer:
        d.text((M, y), l, font=F_TEKST, fill=INK)
        y += 58
    d.text((M, y + 10), "Pensel: " + pensel, font=F_ETIKETT, fill=BLA)
    d.line((M, TOPP - 40, W - M, TOPP - 40), fill=LYS, width=4)
    d.text((M, H - 110), "Pennskole · laget «Mal» er låst · tegn på lagene over · skjul malen med øyet når du er ferdig",
           font=F_LITEN, fill=GRA)


def stiplet(d, pts, farge=GRA, bredde=5, strek=22, mellom=16):
    """Stiplet polylinje."""
    rest, tegn = strek, True
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        lengde = math.hypot(x1 - x0, y1 - y0)
        pos = 0.0
        while pos < lengde:
            steg = min(rest, lengde - pos)
            a, b = pos / lengde, (pos + steg) / lengde
            if tegn:
                d.line((x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, x0 + (x1 - x0) * b, y0 + (y1 - y0) * b),
                       fill=farge, width=bredde)
            pos += steg
            rest -= steg
            if rest <= 0:
                tegn = not tegn
                rest = strek if tegn else mellom


def sirkel_pts(cx, cy, r, n=180, a0=0.0, a1=2 * math.pi, ry=None):
    ry = r if ry is None else ry
    return [(cx + r * math.cos(a0 + (a1 - a0) * k / n), cy + ry * math.sin(a0 + (a1 - a0) * k / n)) for k in range(n + 1)]


def taper(d, x0, x1, y, maks=34, farge=LYS):
    """Grå mål-form for tynn–tykk–tynn."""
    n = 80
    over, under = [], []
    for k in range(n + 1):
        t = k / n
        b = (0.08 + 0.12 + 0.78 * math.sin(math.pi * t)) * maks / 2
        x = x0 + (x1 - x0) * t
        over.append((x, y - b))
        under.append((x, y + b))
    d.polygon(over + under[::-1], fill=farge)
    d.line((x0, y - 50, x0, y + 50), fill=BLA, width=6)
    d.line((x1, y - 50, x1, y + 50), fill=BLA, width=6)


def boks(d, x, y, w, h, etikett=None, farge=GRA):
    d.rounded_rectangle((x, y, x + w, y + h), radius=24, outline=farge, width=5)
    if etikett:
        d.text((x + 28, y + 22), etikett, font=F_ETIKETT, fill=farge)


def kopp(d, cx, cy, s=1.0, stiplet_ut=True):
    """Enkel kopp: ellipse oppe, sider, bunn og hank."""
    r, ry, h = 420 * s, 110 * s, 760 * s
    topp_e = sirkel_pts(cx, cy, r, ry=ry)
    venstre = [(cx - r, cy), (cx - r * 0.78, cy + h)]
    hoyre = [(cx + r, cy), (cx + r * 0.78, cy + h)]
    bunn = sirkel_pts(cx, cy + h, r * 0.78, ry=ry * 0.8, a0=0, a1=math.pi)
    hank = sirkel_pts(cx + r * 0.95, cy + h * 0.4, 230 * s, ry=260 * s, a0=-math.pi / 2, a1=math.pi / 2)
    for p in (topp_e, venstre, hoyre, bunn, hank):
        stiplet(d, p) if stiplet_ut else d.line(p, fill=GRA, width=5)


def pil(d, x0, y0, x1, y1, farge=ROSA):
    d.line((x0, y0, x1, y1), fill=farge, width=8)
    a = math.atan2(y1 - y0, x1 - x0)
    for s in (2.6, -2.6):
        d.line((x1, y1, x1 + 50 * math.cos(a + s), y1 + 50 * math.sin(a + s)), fill=farge, width=8)


def lagre(im, navn):
    UT.mkdir(parents=True, exist_ok=True)
    im.save(UT / navn, dpi=(300, 300))
    print("laget", navn)


# ---------- trinn 2: Photoshop ----------

def ark_lerret():
    im, d = nytt()
    topp(d, "2.1", "Første lerret og lag", [
        "1. Velg laget «Skisse» (30 % opasitet) og tegn løst i boks A.",
        "2. Velg laget «Strek» og tegn rent over skissen i boks A. Skjul så «Skisse» med øyet.",
        "3. Tegn hva som helst i boks B, og prøv viskelæret (E) på laget «Strek».",
        "4. Lagre med ⌘S. Eksporter en PNG med ⌥⇧⌘W."], "en enkel rund pensel (B)")
    boks(d, M, TOPP, W - 2 * M, 1500, "A  Skisse, så strek")
    boks(d, M, TOPP + 1580, W - 2 * M, 1100, "B  Tegn og visk ut")
    lagre(im, "2-1-lerret.png")


def ark_pensel():
    im, d = nytt()
    topp(d, "2.2", "Penselen og trykket", [
        "Trekk hver strek fra blå til blå i én bevegelse: lett start, hardest på midten, lett slutt.",
        "Følg den grå formen. Rad 1–8: rund pensel. Rad 9–16: endre størrelse med Touch Ring først.",
        "Sjekk Penselinnstillinger → Shape Dynamics → Pen Pressure hvis streken ikke varierer."],
        "rund pensel med Pen Pressure på størrelse")
    y = TOPP + 90
    for k in range(16):
        taper(d, M + 120, W - M - 120, y)
        d.text((M, y - 24), str(k + 1), font=F_ETIKETT, fill=GRA)
        y += 172
    lagre(im, "2-2-pensel.png")


def ark_nav():
    im, d = nytt()
    topp(d, "2.3", "Zoom, panorer og roter", [
        "Følg spiralen med pennen. Roter lerretet (Touch Ring eller R) slik at hånden alltid går i en naturlig bue.",
        "Sett en prikk i hver lille sirkel. Zoom inn (Touch Ring) for å treffe, og flytt deg med Hånd (mellomrom).",
        "Tilbake til hele siden: ⌘0."], "liten rund pensel")
    cx, cy = W / 2, TOPP + 1350
    n = 1600
    spiral = [(cx + (60 + 1000 * k / n) * math.cos(10 * math.pi * k / n), cy + (60 + 1000 * k / n) * math.sin(10 * math.pi * k / n))
              for k in range(n + 1)]
    stiplet(d, spiral, strek=18, mellom=14)
    for t in range(80, n, 95):
        x, y = spiral[t]
        d.ellipse((x - 14, y - 14, x + 14, y + 14), outline=ROSA, width=4)
    lagre(im, "2-3-navigasjon.png")


PALETT_OVING = [(230, 57, 70), (244, 162, 97), (42, 157, 143), (38, 70, 83), (233, 196, 106)]


def ark_farge():
    im, d = nytt()
    topp(d, "2.4", "Farger og viskelær", [
        "1. Hold ⌥ (ExpressKey 5) og klikk på en fargeprøve for å hente fargen. Fyll én form per farge på laget «Farge».",
        "   Henter pipetten ingenting? Sett «Utvalg» til «Alle lag» i pipettens verktøylinje.",
        "2. Visk ut halve hver form med viskelæret (E) eller ved å snu pennen.",
        "3. Angre (⌘Z) tre ganger, og gjør om (⇧⌘Z) igjen."], "hard rund pensel, viskelær")
    x = M
    for c in PALETT_OVING:
        d.rounded_rectangle((x, TOPP, x + 300, TOPP + 220), radius=20, fill=c + (255,))
        x += 440
    sy = TOPP + 520
    cx = [M + 300, W / 2, W - M - 300]
    r = 260
    stiplet(d, sirkel_pts(cx[0], sy + r, r))
    stiplet(d, [(cx[1] - r, sy), (cx[1] + r, sy), (cx[1] + r, sy + 2 * r), (cx[1] - r, sy + 2 * r), (cx[1] - r, sy)])
    stiplet(d, [(cx[2], sy), (cx[2] + r, sy + 2 * r), (cx[2] - r, sy + 2 * r), (cx[2], sy)])
    sy2 = sy + 900
    stiplet(d, sirkel_pts(W / 2 - 520, sy2 + 330, 420, ry=300))
    hexa = [(W / 2 + 560 + 340 * math.cos(math.pi / 3 * k), sy2 + 330 + 340 * math.sin(math.pi / 3 * k)) for k in range(7)]
    stiplet(d, hexa)
    lagre(im, "2-4-farger.png")


def ark_lag():
    im, d = nytt()
    topp(d, "2.5", "Lag som arbeidsflyt", [
        "Lagene står klare: Skisse (30 %), Farge, Skygge (Multiply, klippet til Farge) og Strek.",
        "1. Skisse koppen løst.  2. Fyll koppen på «Farge».  3. Skygg på «Skygge»: den holder seg inni fargen.",
        "4. Ren strek på «Strek».  5. Skjul «Skisse».  Bytt lag med Touch Ring modus 4."],
        "rund pensel; myk pensel på lav flyt til skygge")
    kopp(d, W / 2 - 120, TOPP + 700)
    pil(d, M + 120, TOPP + 140, M + 420, TOPP + 440)
    d.text((M + 120, TOPP + 40), "Lyset kommer herfra", font=F_ETIKETT, fill=ROSA)
    lagre(im, "2-5-lag.png")


# ---------- trinn 3: True Grit ----------

def ark_startfem():
    im, d = nytt()
    topp(d, "3.1", "Testark for startfem", [
        "Én rad per type, og hver rad har sitt eget lag. Prøv 3–4 kandidater fra pakken per rad.",
        "I hver rad: ett felt med lett, ett med middels og ett med hardt trykk, og en fri strek i det lange feltet.",
        "Skriv navnet på vinneren i Pennskole-appen (leksjonen «Velg startfem»)."],
        "True Grit: én per rad")
    typer = ["Blekk", "Skygge", "Tekstur", "Halvtone", "Blyant"]
    y = TOPP + 20
    bw = (W - 2 * M - 2 * 40) / 3
    for t in typer:
        d.text((M, y), t, font=F_TITTEL, fill=INK)
        for k, n in enumerate(["lett", "middels", "hardt"]):
            boks(d, M + k * (bw + 40), y + 115, bw, 200, n)
        boks(d, M, y + 340, W - 2 * M, 120)
        y += 530
    lagre(im, "3-1-startfem.png")


def ark_blekk():
    im, d = nytt()
    topp(d, "3.2", "Blekkstrek", [
        "Spor de stiplede kurvene raskt: lett inn, kraftig i midten, lett ut. Sakte streker blir skjelvne.",
        "Tegn så bladet: tykkere strek på skyggesiden (nede til høyre), tynnere mot lyset.",
        "Varm opp med «Tynn–tykk–tynn» i appen først."], "True Grit blekkpensel fra startfem")
    for k in range(6):
        y0 = TOPP + 100 + k * 230
        pts = [(M + 100 + t, y0 + 70 * math.sin(t / 260 + k)) for t in range(0, W - 2 * M - 200, 10)]
        stiplet(d, pts)
    cx, cy = W / 2, TOPP + 2150
    blad_o = [(cx - 800 + 1600 * t, cy - 420 * math.sin(math.pi * t)) for t in [i / 100 for i in range(101)]]
    blad_u = [(cx - 800 + 1600 * t, cy + 300 * math.sin(math.pi * t)) for t in [i / 100 for i in range(101)]]
    stiplet(d, blad_o)
    stiplet(d, blad_u)
    stiplet(d, [(cx - 800, cy), (cx + 800, cy - 60)])
    for k in range(1, 8):
        x = cx - 800 + 200 * k
        stiplet(d, [(x, cy - 30 + 7 * k * 0), (x + 160, cy - 300 * math.sin(math.pi * (k / 8)))])
    pil(d, W - M - 420, TOPP + 1500, W - M - 150, TOPP + 1720)
    lagre(im, "3-2-blekk.png")


def ark_tonetrapp():
    im, d = nytt()
    topp(d, "3.3", "Tonetrapp", [
        "Fyll hvert felt med shader-penselen så det matcher grånivået til venstre. Bare trykket skal endres.",
        "Shader-penslene blir mørkere jo hardere du trykker. Når du ikke over felt 5 uten å presse,",
        "gjør pennen mykere i Wacom Center (Tip Feel), eller gjør «Trykktrappa» i appen."],
        "True Grit skyggepensel (shader) fra startfem")
    y = TOPP + 40
    for k, g in enumerate([0.1, 0.3, 0.5, 0.7, 0.9]):
        v = int(255 * (1 - g))
        d.rounded_rectangle((M, y, M + 260, y + 440), radius=20, fill=(v, v, v, 255))
        d.text((M + 80, y + 180), str(k + 1), font=F_TITTEL, fill=(255, 255, 255, 255) if g > 0.45 else INK)
        boks(d, M + 320, y, W - 2 * M - 320, 440)
        y += 530
    lagre(im, "3-3-tonetrapp.png")


def ark_former():
    im, d = nytt()
    topp(d, "3.4", "Skygge med korn: kule og kube", [
        "Lagene: Kastet skygge, Form og Skygge (Multiply, klippet til Form).",
        "1. Fyll kula og kuben med en lys farge på «Form».  2. Bygg skyggen på «Skygge» i flere lette strøk.",
        "3. Kastet skygge på bakken: mørkest helt inntil formen.  Lyset kommer fra pilen."],
        "True Grit skyggepensel; myk rund til kastet skygge")
    pil(d, M + 80, TOPP + 60, M + 420, TOPP + 400)
    cx, cy, r = W * 0.30, TOPP + 1100, 460
    stiplet(d, sirkel_pts(cx, cy, r))
    stiplet(d, sirkel_pts(cx + 120, cy + r + 40, r * 1.05, ry=110), farge=LYS)
    # kube i enkel skråprojeksjon
    x, y, s, dx, dy = W * 0.52, TOPP + 1750, 640, 280, -220
    fram = [(x, y), (x + s, y), (x + s, y + s), (x, y + s), (x, y)]
    bak = [(x + dx, y + dy), (x + s + dx, y + dy), (x + s + dx, y + s + dy)]
    stiplet(d, fram)
    stiplet(d, [(x, y), (x + dx, y + dy)] + bak + [(x + s, y + s)])
    stiplet(d, [(x + s, y), (x + s + dx, y + dy)])
    stiplet(d, [(x + s, y + s), (x + s + 260, y + s + 120), (x + 160, y + s + 170), (x, y + s)], farge=LYS)
    lagre(im, "3-4-former.png")


def ark_tekstur():
    im, d = nytt()
    topp(d, "3.5", "Tekstur og halvtone", [
        "Lagene: Farge, Halvtone (Multiply, klippet til Farge) og Tekstur (Multiply 50 %, over alt).",
        "1. Fyll de tre formene.  2. Halvtone kun i skyggesiden.  3. Stemple tekstur et par ganger over hele arket.",
        "Prøv blandingsmodus Screen og Overlay på Tekstur-laget og se forskjellen."],
        "True Grit halvtone- og teksturpensel fra startfem")
    pil(d, W - M - 420, TOPP + 60, W - M - 120, TOPP + 360)
    stiplet(d, sirkel_pts(W * 0.3, TOPP + 900, 420))
    stiplet(d, [(W * 0.55, TOPP + 600), (W * 0.85, TOPP + 600), (W * 0.85, TOPP + 1200), (W * 0.55, TOPP + 1200), (W * 0.55, TOPP + 600)])
    blob = [(W / 2 + (560 + 90 * math.sin(3 * a)) * math.cos(a), TOPP + 2100 + (420 + 70 * math.cos(2 * a)) * math.sin(a))
            for a in [k * 2 * math.pi / 200 for k in range(201)]]
    stiplet(d, blob)
    lagre(im, "3-5-tekstur.png")


PALETT_TG = [(34, 40, 49), (230, 57, 70), (244, 162, 97), (241, 250, 238)]


def ark_palett():
    im, d = nytt()
    topp(d, "3.6", "Begrenset palett", [
        "Bruk bare de fire fargene (hent dem med pipetten, ⌥).",
        "Skygge lages med den mørke fargen og tekstur, ikke med nye farger.",
        "Lagene: Farge, Skygge (Multiply, klippet til Farge) og Papir (Multiply 40 %) øverst.",
        "Til slutt: legg en papirtekstur på «Papir» for å samle bildet."], "valgfri fra startfem")
    x = M
    for c in PALETT_TG:
        d.rounded_rectangle((x, TOPP, x + 420, TOPP + 260), radius=20, fill=c + (255,), outline=GRA, width=3)
        x += 560
    cx, cy = W / 2, TOPP + 1550
    pære = [(cx + (380 + 220 * math.sin(a / 2) ** 2) * math.sin(a) * (0.55 + 0.45 * (1 - math.cos(a)) / 2) * 1.6,
             cy - 900 * math.cos(a / 2) ** 2 + 600 * math.sin(a / 2) ** 2)
            for a in [k * 2 * math.pi / 240 for k in range(241)]]
    stiplet(d, pære)
    stiplet(d, [(cx, cy - 900), (cx + 60, cy - 1100)])
    stiplet(d, sirkel_pts(cx + 220, cy - 1060, 160, ry=60, a0=math.pi, a1=2 * math.pi))
    lagre(im, "3-6-palett.png")


if __name__ == "__main__":
    for f in (ark_lerret, ark_pensel, ark_nav, ark_farge, ark_lag,
              ark_startfem, ark_blekk, ark_tonetrapp, ark_former, ark_tekstur, ark_palett):
        f()
