# Radi manje .webp verzije slika iz public/. Pokreni kad dodaš novu sliku u galeriju:
#   python scripts/slike.py      (treba: pip install pillow)
from pathlib import Path
from PIL import Image, ImageOps

PUBLIC = Path(__file__).resolve().parent.parent / "public"


def spremi(izvor, cilj, sirina, kvaliteta):
    slika = ImageOps.exif_transpose(Image.open(izvor))
    if slika.width > sirina:
        slika = slika.resize((sirina, round(slika.height * sirina / slika.width)), Image.LANCZOS)
    slika.save(cilj, "WEBP", quality=kvaliteta, method=6)
    print(cilj.name, slika.size, cilj.stat().st_size // 1024, "KB")


for jpg in sorted((PUBLIC / "galerija").glob("*.jpg")):
    spremi(jpg, jpg.with_name(jpg.stem + "-480.webp"), 480, 70)
    spremi(jpg, jpg.with_name(jpg.stem + "-680.webp"), 680, 70)
    spremi(jpg, jpg.with_name(jpg.stem + "-800.webp"), 800, 70)
    spremi(jpg, jpg.with_name(jpg.stem + "-1600.webp"), 1600, 75)

SLIKE = PUBLIC / "slike"
hero = SLIKE / "hero-glazura.jpg"
spremi(hero, SLIKE / "hero-glazura-1000.webp", 1000, 50)
spremi(hero, SLIKE / "hero-glazura-1600.webp", 1600, 60)
spremi(SLIKE / "logo-rf.webp", SLIKE / "logo-rf-360.webp", 360, 85)
