/** Desenha as silhuetas de cada objeto (branco no preto, 2048 px); `formas.py` as transforma em campos de distância.
 *  node objetos/mascaras.cjs PASTA */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const saida = process.argv[2], fonte = fs.readFileSync(path.join(__dirname, "../public/fontes/montserrat.woff2")).toString("base64");
(async () => {
  const nav = await chromium.launch(), pg = await nav.newPage();
  await pg.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${fonte});font-weight:100 900}</style><canvas id=c width=2048 height=2048></canvas><p style="font:900 20px M">0</p>`);
  const r = await pg.evaluate(async () => {
    await document.fonts.load("900 200px M"); await document.fonts.load("800 200px M");
    const c = document.getElementById("c"), g = c.getContext("2d"), U = 2048 / 2.3, out = {};
    const faz = (nome, f) => { g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.fillStyle = "#000"; g.fillRect(0, 0, 2048, 2048); g.setTransform(U, 0, 0, U, 1024, 1024); g.fillStyle = g.strokeStyle = "#fff"; g.lineCap = g.lineJoin = "round"; f(); out[nome] = c.toDataURL("image/png"); };
    const disco = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, ret = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }, furo = (f) => { g.fillStyle = g.strokeStyle = "#000"; f(); g.fillStyle = g.strokeStyle = "#fff"; };
    // texto centralizado pela caixa real das letras; `alt` ou `larg` em unidades
    const texto = (s, { alt, larg, x = 0, y = 0, peso = 900, esp = 0 }) => { g.save(); g.font = `${peso} 200px M`; g.letterSpacing = `${esp * 200}px`; const m = g.measureText(s), w = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, k = larg ? larg / w : alt / h; g.translate(x, y); g.scale(k, k); g.fillText(s, -w / 2 + m.actualBoundingBoxLeft, h / 2 - m.actualBoundingBoxDescent); g.restore(); };
    const linha = (a, l) => { g.lineWidth = l; g.beginPath(); a.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
    faz("vazio", () => {});
    faz("bola", () => disco(0, 0, 0.42));
    faz("relogio", () => disco(0, 0, 0.94));
    faz("relogio-d", () => { for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, q = i % 3 === 0; g.save(); g.rotate(a); ret(q ? -0.045 : -0.026, -0.8, q ? 0.09 : 0.052, q ? 0.2 : 0.12, 0.024); g.restore(); } });
    faz("simbolo", () => { const L = 1.72; [0, 45, -45].forEach((a) => { g.save(); g.rotate((a * Math.PI) / 180); g.fillRect(-L / 2, (-0.2013 * L) / 2, L, 0.2013 * L); g.restore(); }); disco(0, -0.4244 * L, 0.1008 * L); disco(0, 0.4244 * L, 0.1008 * L); });
    faz("cinquenta", () => texto("50%", { larg: 2.12, esp: 0.012 }));
    faz("moeda", () => disco(0, 0, 0.94));
    faz("moeda-d", () => { g.lineWidth = 0.05; g.beginPath(); g.arc(0, 0, 0.76, 0, 7); g.stroke(); texto("R$", { larg: 0.98, peso: 800, esp: -0.03 }); });
    faz("pergunta", () => texto("?", { alt: 1.9 }));
    faz("calendario", () => { ret(-0.86, -0.72, 1.72, 1.62, 0.2); ret(-0.52, -0.98, 0.16, 0.5, 0.08); ret(0.36, -0.98, 0.16, 0.5, 0.08); });
    faz("calendario-d", () => { texto("FEV", { alt: 0.2, y: -0.44, peso: 800, esp: 0.06 }); ret(-0.72, -0.22, 1.44, 0.98, 0.11); furo(() => texto("10", { alt: 0.66, y: 0.27, esp: -0.02 })); });
    faz("a2026", () => texto("2026", { larg: 2.12, esp: 0.012 }));
    faz("a2027", () => texto("2027", { larg: 2.12, esp: 0.012 }));
    faz("escudo", () => { g.beginPath(); g.moveTo(0, -0.98); g.bezierCurveTo(0.26, -0.8, 0.55, -0.7, 0.84, -0.68); g.bezierCurveTo(0.9, 0.1, 0.62, 0.68, 0, 1.0); g.bezierCurveTo(-0.62, 0.68, -0.9, 0.1, -0.84, -0.68); g.bezierCurveTo(-0.55, -0.7, -0.26, -0.8, 0, -0.98); g.fill(); });
    faz("escudo-d", () => linha([[-0.38, 0.02], [-0.1, 0.3], [0.42, -0.28]], 0.17));
    faz("cronometro", () => { disco(0, 0.13, 0.82); ret(-0.09, -0.92, 0.18, 0.4, 0.03); ret(-0.24, -1.02, 0.48, 0.2, 0.08); g.save(); g.translate(0, 0.13); g.rotate(0.72); ret(-0.09, -1.0, 0.18, 0.3, 0.06); g.restore(); });
    faz("cronometro-d", () => { g.lineWidth = 0.07; g.beginPath(); g.arc(0, 0.13, 0.63, 0, 7); g.stroke(); });
    faz("balao", () => { disco(0.02, -0.04, 0.88); g.beginPath(); g.moveTo(-0.8, 0.3); g.lineTo(-0.9, 0.88); g.lineTo(-0.3, 0.76); g.closePath(); g.fill(); g.lineWidth = 0.08; g.stroke(); });
    faz("balao-d", () => { g.translate(0.02, -0.04); g.scale(0.054, 0.054); g.translate(-12, -12); g.fill(new Path2D("M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z")); });
    const coracao = (x, y, e) => { g.save(); g.translate(x, y); g.scale(e, e); g.beginPath(); g.moveTo(0, 0.86); g.bezierCurveTo(-0.5, 0.5, -0.98, 0.14, -0.98, -0.32); g.bezierCurveTo(-0.98, -0.64, -0.74, -0.86, -0.46, -0.86); g.bezierCurveTo(-0.26, -0.86, -0.09, -0.75, 0, -0.56); g.bezierCurveTo(0.09, -0.75, 0.26, -0.86, 0.46, -0.86); g.bezierCurveTo(0.74, -0.86, 0.98, -0.64, 0.98, -0.32); g.bezierCurveTo(0.98, 0.14, 0.5, 0.5, 0, 0.86); g.fill(); g.restore(); };
    faz("coracao", () => coracao(0, 0, 1));
    faz("saude", () => { ret(-0.34, -0.94, 0.68, 1.88, 0.2); ret(-0.94, -0.34, 1.88, 0.68, 0.2); });
    faz("saude-d", () => linha([[-0.74, 0], [-0.3, 0], [-0.14, -0.3], [0.1, 0.32], [0.26, 0], [0.74, 0]], 0.12));
    faz("amor", () => { coracao(-0.24, -0.12, 0.8); g.save(); g.translate(0.5, 0.42); g.rotate(0.22); coracao(0, 0, 0.52); g.restore(); });
    faz("trofeu", () => { g.beginPath(); g.moveTo(-0.56, -0.94); g.lineTo(0.56, -0.94); g.bezierCurveTo(0.56, -0.1, 0.42, 0.24, 0, 0.3); g.bezierCurveTo(-0.42, 0.24, -0.56, -0.1, -0.56, -0.94); g.fill(); g.lineWidth = 0.13; [-1, 1].forEach((l) => { g.beginPath(); g.moveTo(0.5 * l, -0.74); g.bezierCurveTo(1.0 * l, -0.78, 0.98 * l, -0.16, 0.42 * l, -0.12); g.stroke(); }); ret(-0.1, 0.2, 0.2, 0.46, 0.03); ret(-0.34, 0.56, 0.68, 0.16, 0.05); ret(-0.48, 0.7, 0.96, 0.24, 0.07); });
    faz("trofeu-d", () => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 0.13 : 0.29; g.lineTo(Math.cos(a) * r, -0.42 + Math.sin(a) * r); } g.closePath(); g.fill(); });
    ["3", "2", "1"].forEach((n) => faz("n" + n, () => texto(n, { alt: 1.96 })));
    return out;
  });
  fs.mkdirSync(saida, { recursive: true });
  for (const [n, d] of Object.entries(r)) fs.writeFileSync(path.join(saida, n + ".png"), Buffer.from(d.split(",")[1], "base64"));
  await nav.close();
})();
