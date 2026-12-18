"""
Gera public/vira/pages/pNN.png a partir do e-book (fontes/Metodo_VIRA_Ebook.pdf).

O PDF e as páginas renderizadas são conteúdo pago do curso: ficam só na máquina
local (estão no .gitignore) e nunca vão para o repositório público.

Uso:  python3 scripts/extract_pages.py [caminho/do/ebook.pdf]
"""
import os
import sys

import pypdfium2 as pdfium

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = [8, 33, 34, 36, 37]  # páginas mostradas na cena 8
WIDTH = 1080

pdf_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "fontes", "Metodo_VIRA_Ebook.pdf")
out_dir = os.path.join(ROOT, "public", "vira", "pages")
os.makedirs(out_dir, exist_ok=True)
pdf = pdfium.PdfDocument(pdf_path)
for n in PAGES:
    page = pdf[n - 1]
    img = page.render(scale=WIDTH / page.get_width()).to_pil()
    img.save(os.path.join(out_dir, f"p{n:02d}.png"))
    print("ok", f"p{n:02d}.png", img.size)
