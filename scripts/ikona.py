# Radi ikonu stranice (kartica preglednika, Google, mobitel) iz public/slike/logo-rf.webp
#   python scripts/ikona.py      (treba: pip install pillow)
from pathlib import Path
from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parent.parent / "public" / "slike"
POZADINA = (28, 27, 25)     # #1c1b19
NARANCASTA = (232, 112, 42) # #e8702a

# logo je crn na bijelom / prozirnom -> maska (bijelo = slova), bez praznog ruba
logo = Image.open(PUBLIC / "logo-rf.webp").convert("RGBA")
bijelo = Image.new("RGBA", logo.size, "white")
maska = ImageOps.invert(Image.alpha_composite(bijelo, logo).convert("L"))
maska = ImageOps.autocontrast(maska, cutoff=2)
maska = maska.crop(maska.point(lambda p: 255 if p > 60 else 0).getbbox())


def ikona(n, sirina=0.9):
    v = 1024
    slika = Image.new("RGB", (v, v), POZADINA)
    w = round(v * sirina)
    m = maska.resize((w, round(maska.height * w / maska.width)), Image.LANCZOS)
    y = (v - m.height) // 2 - round(v * 0.04)
    slika.paste((255, 255, 255), ((v - w) // 2, y), m)
    crta = y + m.height + round(v * 0.08)
    slika.paste(NARANCASTA, ((v - w) // 2, crta, (v + w) // 2, crta + round(v * 0.075)))
    return slika.resize((n, n), Image.LANCZOS)


ikona(192).save(PUBLIC / "logo192.png", optimize=True)
ikona(512).save(PUBLIC / "logo512.png", optimize=True)
ikona(256, 0.94).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
