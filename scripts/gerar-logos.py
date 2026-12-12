"""Gera logos simples (PNG 256x256) para os clubes cadastrados pelo seed.

São círculos com a sigla do clube, sem reproduzir marcas do Rotary International.
Uso: python3 scripts/gerar-logos.py   (requer Pillow e Node.js)
Saída: mvp-a-sem-padroes/public/logos/<slug>.png e o mesmo em mvp-b-com-padroes.
"""
import json
import pathlib
import subprocess

from PIL import Image, ImageDraw, ImageFont

RAIZ = pathlib.Path(__file__).resolve().parent.parent
FONTE = "/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf"

# Cor por causa (tons sóbrios, texto branco legível).
CORES = {"Saúde": "#B91C1C", "Juventude e voluntariado": "#0E7490"}
PADRAO = "#111111"


def clubes():
    codigo = "import('./scripts/dados/clubes.mjs').then(m => console.log(JSON.stringify(m.CLUBES.map(c => [c.slug, c.sigla, c.causa]))))"
    return json.loads(subprocess.check_output(["node", "-e", codigo], cwd=RAIZ))


def logo(sigla, causa):
    tam = 256
    img = Image.new("RGB", (tam, tam), CORES.get(causa, PADRAO))
    d = ImageDraw.Draw(img)
    d.ellipse((22, 22, tam - 22, tam - 22), outline="white", width=6)
    fonte = ImageFont.truetype(FONTE, 92)
    d.text((tam / 2, tam / 2 + 4), sigla, font=fonte, fill="white", anchor="mm")
    return img


for slug, sigla, causa in clubes():
    for mvp in ("mvp-a-sem-padroes", "mvp-b-com-padroes"):
        pasta = RAIZ / mvp / "public" / "logos"
        pasta.mkdir(parents=True, exist_ok=True)
        logo(sigla, causa).save(pasta / f"{slug}.png", optimize=True)
print("Logos gerados.")
