"""Mostradores do painel (desenho próprio): acendem, varrem os ponteiros e repousam."""
import math, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
AQUI = os.path.dirname(os.path.abspath(__file__)); FONTE = os.path.join(AQUI, "..", "public", "fontes", "inter.ttf"); E = 2
def fonte(t, peso=500):
    f = ImageFont.truetype(FONTE, t * E)
    try: f.set_variation_by_axes([14, peso] if len(f.get_variation_axes()) > 1 else [peso])
    except Exception: pass
    return f
def lim(x): return max(0, min(1, x))
def suave(x): x = lim(x); return x * x * (3 - 2 * x)
def quadro(t):
    # o mostrador ocupa a faixa 40..944 x 290..630 da textura de 1024
    im = Image.new("RGB", (1024 * E, 1024 * E)); d = ImageDraw.Draw(im); liga = suave((t - .08) / .25); var = suave((t - .18) / .24) - suave((t - .44) / .34) * .88
    def mostrador(cx, cy, r, marcas, valor, rotulo, cor=(235, 238, 242)):
        for i in range(marcas * 5 + 1):
            if i / (marcas * 5) > suave((t - .05) / .3) + .001: continue
            g = math.radians(135 + 270 * i / (marcas * 5)); forte = i % 5 == 0; r0 = r - (17 if forte else 9); c = tuple(int(v * liga * (1 if forte else .5)) for v in ((245, 130, 32) if i > marcas * 5 * .86 else cor))
            d.line([(cx + r0 * math.cos(g)) * E, (cy + r0 * math.sin(g)) * E, (cx + r * math.cos(g)) * E, (cy + r * math.sin(g)) * E], fill=c, width=(4 if forte else 2) * E)
            if forte: d.text(((cx + (r - 34) * math.cos(g)) * E, (cy + (r - 34) * math.sin(g)) * E), rotulo(i // 5), font=fonte(17), fill=tuple(int(v * liga * .9) for v in cor), anchor="mm")
        g = math.radians(135 + 270 * valor); d.line([(cx + 34 * math.cos(g)) * E, (cy + 34 * math.sin(g)) * E, (cx + (r - 22) * math.cos(g)) * E, (cy + (r - 22) * math.sin(g)) * E], fill=tuple(int(v * liga) for v in (255, 112, 20)), width=5 * E)
        d.ellipse([(cx - r - 9) * E, (cy - r - 9) * E, (cx + r + 9) * E, (cy + r + 9) * E], outline=tuple(int(v * liga) for v in (70, 74, 80)), width=2 * E)
    mostrador(222, 460, 138, 8, lim(var) , lambda i: str(i)); mostrador(766, 460, 138, 12, lim(suave((t - .18) / .24) - suave((t - .44) / .34)), lambda i: str(i * 20))
    b = suave((t - .3) / .25); d.text((494 * E, 440 * E), "0", font=fonte(110, 600), fill=tuple(int(v * b) for v in (240, 242, 245)), anchor="mm"); d.text((494 * E, 520 * E), "km/h", font=fonte(26), fill=tuple(int(v * b) for v in (150, 154, 160)), anchor="mm")
    return im.resize((1024, 1024), Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM)
if __name__ == "__main__":
    os.makedirs(os.path.join(AQUI, "painel"), exist_ok=True)
    for f in range(60): quadro(f / 60).save(os.path.join(AQUI, "painel", f"{f:04d}.png"))
