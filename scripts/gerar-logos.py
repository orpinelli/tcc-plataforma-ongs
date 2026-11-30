"""Gera logos simples (PNG 256x256) para as ONGs de exemplo.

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
CORES = {
    "Combate à fome": "#C2410C", "Educação": "#1D4ED8", "Idosos": "#7C3AED", "Proteção animal": "#B45309",
    "Meio ambiente": "#15803D", "Mulheres": "#BE185D", "Esporte": "#0E7490", "Pessoas com deficiência": "#4338CA",
    "Moradia": "#78350F", "Cultura": "#A21CAF", "Crianças": "#0369A1", "Saúde": "#B91C1C",
}
PADRAO = "#111111"

BASE = [
    ("lar-esperanca", "Lar Esperança", "Idosos"),
    ("instituto-semear", "Instituto Semear", "Educação"),
    ("patas-unidas", "Patas Unidas", "Proteção animal"),
    ("cozinha-solidaria-vila-nova", "Cozinha Solidária Vila Nova", "Combate à fome"),
]


def extras():
    codigo = "import('./scripts/dados/ongs-extras.mjs').then(m => console.log(JSON.stringify(m.ONGS_EXTRAS.map(o => [o.slug, o.nome, o.causa]))))"
    return json.loads(subprocess.check_output(["node", "-e", codigo], cwd=RAIZ))


LIGACOES = {"de", "da", "do", "das", "dos", "e", "que", "para", "na", "no"}


def iniciais(nome):
    return "".join(p[0] for p in nome.split(" ") if p.lower() not in LIGACOES)[:2].upper()


def logo(nome, causa):
    tam = 256
    img = Image.new("RGB", (tam, tam), CORES.get(causa, PADRAO))
    d = ImageDraw.Draw(img)
    d.ellipse((22, 22, tam - 22, tam - 22), outline="white", width=6)
    fonte = ImageFont.truetype(FONTE, 92)
    d.text((tam / 2, tam / 2 + 4), iniciais(nome), font=fonte, fill="white", anchor="mm")
    return img


for slug, nome, causa in BASE + [tuple(x) for x in extras()]:
    for mvp in ("mvp-a-sem-padroes", "mvp-b-com-padroes"):
        pasta = RAIZ / mvp / "public" / "logos"
        pasta.mkdir(parents=True, exist_ok=True)
        logo(nome, causa).save(pasta / f"{slug}.png", optimize=True)
print("Logos gerados.")
