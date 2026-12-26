"""Narração, trilha, efeitos e master do anúncio do Daniel. 100 BPM, lá menor que abre em dó maior na chamada.

Grava public/audio/daniel-*.flac e src/daniel/falas.json (instante de cada palavra).
"""
import json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
import mixar as M, voz as V
from sintese import *

TOTAL, B = 28.8, .6; S16 = B / 4
# feed 0, impacto 2.4, vitrine 4.8, celular 9.0, sem esforço 14.4, etapas 17.4, contato 21.6
# palavras medidas no áudio bruto; (onde a frase entra, fim, palavras)
FRASES = [
    (.03, 2.44, 'Seu .04 cliente .24 passa .62 direto .92 por 1.5 anúncio 1.66 comum. 2.05'),
    (2.6, 4.95, 'Mas 2.72 nesse 3.0 aqui 3.3 você 4.28 parou. 4.56'),
    (4.95, 7.26, 'E 5.28 nenhum 5.36 desses 5.76 veículos 6.02 foi 6.5 filmado. 6.72'),
    (7.2, 9.06, 'É 7.48 tudo 7.77 animação 8.0 3D. 8.5'),
    (9.08, 11.04, 'Agora 9.34 imagina 9.58 a 10.04 sua 10.14 empresa 10.3 assim. 10.66'),
    (10.94, 14.72, 'Com 11.29 a 11.4 sua 11.5 marca, 11.64 o 12.3 seu 12.42 produto, 12.62 e 13.31 o 13.42 seu 13.56 WhatsApp 13.76 na 14.22 tela. 14.4'),
    (14.52, 17.61, 'Você 14.96 não 15.16 grava 15.32 nada, 15.64 e 16.26 nem 16.42 precisa 16.62 aparecer. 17.0'),
    (17.42, 21.66, 'Recebe 17.82 pronto: 18.24 roteiro, 18.91 animação, 19.58 narração 20.44 e 21.0 trilha. 21.22'),
    (21.9, 26.37, 'Chame 21.87 o 22.12 Daniel 22.2 Castagna 22.42 no 23.04 WhatsApp, 23.2 diga 23.9 o 24.16 que 24.24 você 24.34 vende, 24.6 e 25.14 peça 25.34 o 25.56 seu 25.66 orçamento. 25.8'),
]


def narrar():
    x = V.tratar(V.ler('daniel')); y = np.zeros(int(TOTAL * SR), np.float32); falas = []
    for t, fim, p in FRASES:
        q = p.split(); pal = [(q[i], float(q[i + 1])) for i in range(0, len(q), 2)]; a = pal[0][1]; pre = min(.05, a, t)
        z = x[int((a - pre) * SR):min(len(x), int((fim + .06) * SR))].copy(); f, g = int(.008 * SR), int(.07 * SR); z[:f] *= np.linspace(0, 1, f); z[-g:] *= np.linspace(1, 0, g) ** 2
        i = int((t - pre) * SR); y[i:i + len(z)] += z[:len(y) - i]; falas.append([{'s': s, 't': round(t + w - a, 3)} for s, w in pal])
    json.dump(falas, open(f'{M.AQUI}/../../src/daniel/falas.json', 'w'), ensure_ascii=False, indent=1); return y.astype(float)


AC = {  # notas do colchão, baixo, arpejo
    'Am': (['A2', 'E3', 'G3', 'B3', 'C4'], 'A1', ['A4', 'E5', 'B4', 'C5', 'E5', 'G5', 'B4', 'C5']),
    'F': (['F2', 'C3', 'A3', 'C4', 'E4'], 'F1', ['A4', 'E5', 'C5', 'F5', 'A5', 'E5', 'C5', 'A4']),
    'C': (['C3', 'G3', 'B3', 'D4', 'E4'], 'C2', ['G4', 'E5', 'B4', 'D5', 'G5', 'E5', 'B4', 'D5']),
    'G': (['G2', 'D3', 'B3', 'D4', 'A4'], 'G1', ['G4', 'D5', 'B4', 'A5', 'D5', 'G5', 'B4', 'D5']),
    'Em': (['E3', 'G3', 'B3', 'D4'], 'E1', ['G4', 'B4', 'E5', 'D5', 'G5', 'B4', 'E5', 'D5']),
}


def compor():
    rit, bx, har, mel, ten = (Pista(TOTAL) for _ in range(5)); bum = []; K, KL, CL = bumbo(52), bumbo(50, .7, 95, .24, .2), palma()
    def chute(t, g=1., leve=False): rit.por(KL if leve else K, t, g); bum.append((t, g))
    def arp(ac, t, n, g, br, passo=S16):
        for i in range(n): mel.por(dedilhado(hz(AC[ac][2][i % 8]), .7, br, .3), t + i * passo, g * (1 if i % 4 == 0 else .6 if i % 2 == 0 else .42))
    def cama(ac, t, d, fc, g=.9, a=.02): har.por(colchao(AC[ac][0], d, fc, a, .14), t, g)
    def grave(ac, t, bat, g=.6):
        f = hz(AC[ac][1]); [bx.por(baixo(f * (2 if f < 40 else 1), B * .4, 1.25), t + q * B, g) for q in bat]
    def groove(t, n, forca=1., abre=True):
        for i in range(n):
            chute(t + i * B, forca)
            if i % 2: rit.por(CL, t + i * B, .75 * forca)
            for j in range(4): rit.por(chimbal(.09, .032 if j == 2 and abre else .013), t + i * B + j * S16, (.5 if j == 2 else .22) * forca)
    def sobe(ate, d, g, f0=300, f1=9000): ten.por(ruido_varre(d, f0, f1, .6, 1.4) * np.linspace(0, 1, int(d * SR)) ** 2.2, ate - d - .03, g)
    # feed: batida abafada e sem graça, que para de repente
    surdo = lambda x: filtro(x, 'lowpass', 520)
    for i in range(4): rit.por(surdo(KL), i * B, .5); rit.por(surdo(CL), i * B + B / 2, .7)
    har.por(surdo(colchao(['A2', 'E3'], 2.3, 500, .02, .1)), 0, .45); sobe(2.4, .8, .3)
    # impacto: três golpes, um por veículo
    o = 2.4
    for i, (t, ac) in enumerate(((0, 'Am'), (B, 'F'), (2 * B, 'Am'))):
        t += o; ten.por(estrondo(1.7, 35 + 3 * (i == 1)), t, .95 if i == 0 else .7); chute(t, 1.); cama(ac, t, B * (1 if i < 2 else 2) + .1, 1600 + 500 * i, .95, .006); grave(ac, t, (0, .75) if i < 2 else (0, .75, 1, 1.5)); arp(ac, t, 4 if i < 2 else 7, .42, 1.3)
    chute(o + 3 * B, .8); rit.por(CL, o + 3 * B, .7); [rit.por(chimbal(), o + i * S16, .3 if i % 2 else .16) for i in range(15)]; sobe(4.8, .7, .26, 500, 7000)
    # vitrine: groove aberto; na malha a música vira só pulso eletrônico
    t = 4.8; ten.por(estrondo(2.2, 35), t, .6); groove(t, 3); cama('Am', t, 3 * B, 1900); grave('Am', t, (0, .5, .75, 1.25, 1.5, 2, 2.5)); arp('Am', t, 12, .48, 1.5)
    t = 6.6; cama('F', t, 4 * B, lambda x: 420 + 900 * (x / 2.4) ** 2, .8); [chute(t + i * B, .55, True) for i in range(4)]; arp('F', t, 15, .5, .9)
    for i in range(30): mel.por(vidro(hz(('A5', 'C6', 'E6', 'G6')[i * 7 % 4]), .25, .5, .25), t + i * S16 / 2, .13 + .003 * i)
    sobe(9.0, 1.5, .36)
    # celular: a virada ("agora imagina"), crescendo até "o seu WhatsApp na tela"
    ten.por(estrondo(1.8, 38), 9.0, .55)
    for k, ac in enumerate(('C', 'G', 'Am', 'F')):
        t = 9.0 + k * 2 * B; cama(ac, t, 2 * B + .1, 1500 + 300 * k); grave(ac, t, (0, .75, 1, 1.5)); groove(t, 2, .82 + .05 * k); arp(ac, t, 8, .44, 1.4)
    t = 13.8; chute(t); cama('G', t, B, 2400); [rit.por(CL, t + i * S16, .3 + .13 * i) for i in range(4)]; arp('G', t, 4, .46, 1.5); sobe(14.4, 1.1, .3, 500, 8500)
    # sem esforço: quase tudo sai, dois golpes marcam "nada" e "aparecer"
    t = 14.4; cama('F', t, 2.5 * B, 800, .7); cama('G', t + 2.5 * B, 2.5 * B, 1000, .7); [chute(t + i * B, .6, True) for i in range(5)]; arp('F', t, 10, .34, .9); arp('G', t + 2.5 * B, 9, .36, 1.)
    for u in (15.2, 16.56): ten.por(estrondo(1.2, 42), u, .5)
    sobe(17.4, .9, .26, 500, 7500)
    # etapas: cada faixa da linha do tempo acrescenta um instrumento
    t = 17.4; ten.por(estrondo(1.8, 36), t, .5); cama('F', t, 3 * B, 1000, .75); cama('G', t + 3 * B, 2 * B, 1400, .8); cama('Am', t + 5 * B, 2 * B, 1800, .85)
    [chute(t + i * B, .85) for i in range(7)]; grave('F', t + 2 * B, (0, .5, .75)); grave('G', t + 3 * B, (0, .75, 1, 1.5)); grave('Am', t + 5 * B, (0, .75, 1, 1.5))
    for i in range(20): rit.por(chimbal(.08, .014), t + 2 * B + i * S16, .3 if i % 2 else .16)
    arp('G', t + 3 * B, 8, .44, 1.3); arp('Am', t + 5 * B, 7, .5, 1.6); [rit.por(CL, t + q * B, .65) for q in (3, 5, 6)]; [rit.por(CL, t + 6 * B + i * S16, .25 + .12 * i) for i in (1, 2, 3)]
    sobe(21.6, 1.7, .46, 260, 9500); ten.por(tom_varre(1.4, hz('G3'), hz('G5'), 5, 1.8) * np.linspace(0, 1, int(1.4 * SR)) ** 2.4, 20.2, .2)
    # contato: dó maior, tudo aberto
    t = 21.6; ten.por(estrondo(3., 34), t, .95)
    for k, ac in enumerate(('C', 'G', 'Am', 'F')): u = t + k * 2 * B; cama(ac, u, 2 * B + .14, 2100, .9); grave(ac, u, (0, .5, .75, 1.25, 1.5)); groove(u, 2, .95); arp(ac, u, 8, .42, 1.5)
    # assinatura: mi, sol, si, mi
    f = 26.4; ten.por(estrondo(1.8, 33), f, .6); chute(f, 1.); cama('C', f, TOTAL - f, 2300, .9); bx.por(baixo(hz('C2'), TOTAL - f, 1.), f, .55)
    for n, d, g in (('E5', 0, .8), ('G5', S16, .8), ('B5', 2 * S16, .85), ('E6', 4 * S16, 1.1)): mel.por(vidro(hz(n), min(2.2, TOTAL - f - d), 1., 1.1), f + d, g); mel.por(dedilhado(hz(n), .9, 1.8, .5), f + d, .3 * g)
    return rit, bx, har, mel, ten, bum


def trilha():
    from trilha import bombear
    rit, bx, har, mel, ten, bum = compor(); h = bombear(filtro(har.x, 'highpass', 110), bum, .5); m = filtro(mel.x, 'highpass', 220); b = bombear(filtro(bx.x, 'lowpass', 2600), bum, .6, .13)
    molha = sala(h * .35 + m * .5 + eco(m) * .5 + filtro(rit.x, 'highpass', 700) * .3 + filtro(ten.x, 'highpass', 200) * .3, 1.9)
    y = rit.x * .85 + b * .6 + h * 1.4 + m + eco(m) * .35 + ten.x * .6 + molha * .75; y = np.stack([sosfiltfilt(butter(2, 33, 'highpass', fs=SR, output='sos'), q) for q in y]); y -= .62 * sosfiltfilt(butter(1, 62, 'lowpass', fs=SR, output='sos'), y, axis=-1)
    n = int(.5 * SR); y[:, -n:] *= np.linspace(1, 0, n) ** 1.3; 
    for q in (2.4, 21.6): a, c = int((q - .13) * SR), int(q * SR); y[:, a:c] = y[:, a:c] * .1 + molha[:, a:c] * .25
    return y


PASSA = (.3, .75, 1.2, 1.65, 2.12)  # deslizes do feed
TROCA = (9.9, 10.3, 10.6, 10.9)   # telas de exemplo no celular


def efeitos():
    p, r = Pista(TOTAL), Pista(TOTAL)
    def por(x, t, g, s=.15): p.por(x, t, g); r.por(x, t, g * s)
    w1, w2 = M.efeito('whoosh1', graves=90), M.efeito('whoosh2', graves=90); pico = lambda x: np.argmax(M.uniform_filter1d(np.abs(x).sum(0), int(.05 * SR))) / SR; p1, p2 = pico(w1), pico(w2)
    for i, t in enumerate(PASSA): por(M.trecho(w1, p1, .1, .14), t - .08, .3 + .02 * i, .05)
    o = 2.4; por(M.efeito('impacto', 0, 1.2, graves=45, saida=1.), o, .5, .1); por(M.efeito('moto', .1, .9, 7000, 80, .2), o, .6); por(M.efeito('carro', .72, 1.5, None, 90, .2), o + .6, .5); por(M.efeito('caminhao', 0, 1.2, 9500, 80, .3), o + 1.2, .42)
    for t in (3.0, 3.6, 4.8): por(M.trecho(w1, p1, .2, .3), t - .2, .45)
    # leitura da malha: fio de luz e tiques digitais
    por(M.linha_viva(.85), 6.5, .16, .5); por(M.baque(.5, 60), 7.3, .35); [por(M.rele(i % 2 == 0), 6.55 + i * .075, .1 + .006 * i, .4) for i in range(12)]; por(M.linha_viva(.5), 8.4, .12, .5)
    # celular: recuo, trocas de tela, marca, produto, botão
    por(w2, 9.1 - p2, .5); por(M.baque(.6, 50), 9.6, .4)
    for i, t in enumerate(TROCA): por(M.trecho(w1, p1, .12, .16), t - .1, .24); por(M.toque(hz(('G5', 'A5', 'B5')[i % 3]), .4, .7), t, .22, .4)
    por(M.trecho(w1, p1, .2, .3), 11.0, .35)
    for t, n in ((11.29, 'C6'), (12.27, 'E6'), (13.41, 'G6')): por(M.baque(.45, 62), t, .5); por(M.toque(hz(n), .9, 1.), t + .02, .38, .6)
    por(w1, 14.4 - p1, .4)
    for t in (15.2, 16.56): por(M.baque(.45, 52), t, .55); por(M.trecho(w1, p1, .08, .16), t - .06, .3)
    por(w1, 17.4 - p1, .45)
    for i, t in enumerate((18.51, 19.18, 20.04, 20.82)): por(M.baque(.35, 78 + 6 * i), t, .42, .2); por(M.toque(hz(('C5', 'E5', 'G5', 'B5')[i]), .6, .8), t + .03, .28, .5)
    por(M.efeito('impacto', 0, 1.3, graves=45, saida=1.1), 21.6, .6, .1); por(w1, 21.6 - p1, .5)
    por(M.baque(.35, 84), 22.2, .26); [por(M.rele(i % 2 == 0), 23.75 + i * .055, .12, .1) for i in range(20)]
    por(M.trecho(w1, p1, .08, .14), 25.0, .3); por(M.toque(hz('B5'), .5, .7), 25.05, .26, .5); por(M.toque(hz('E6'), .6, .7), 25.13, .26, .5); por(M.baque(.3, 90), 25.85, .3)
    return p.x + sala(r.x, 1.7)


if __name__ == '__main__':
    L = lambda x: M.LUFS.integrated_loudness(x.T); f = narrar(); f *= db(-16.3 - L(f[None].repeat(2, 0))); ve = np.stack([f, f]); ve = ve + sala(filtro(ve, 'highpass', 300), .5, .012, .5) * .045
    tri = trilha(); tri *= db(-15.5 - L(tri)); efe = efeitos(); efe *= db(-20.5 - L(efe)); solto = tri.copy(); tri = M.abaixar(tri, f, (-4, -9, -6)); efe = M.abaixar(efe, f, (-2, -7, -5)); m = M.compor_master(ve, tri, efe)
    for n, x in (('master', m), ('voz', ve), ('trilha', solto)): sf.write(f'{M.SAIDA}/daniel-{n}.flac', np.clip(x, -1, 1).T, SR, subtype='PCM_24' if n == 'master' else 'PCM_16')
    # formas de onda reais para a cena da linha do tempo
    onda = lambda x, n=220: [round(float(q), 3) for q in (lambda e: e / e.max())(np.array([np.sqrt((c ** 2).mean()) for c in np.array_split(x.mean(0), n)]))]
    json.dump({'voz': onda(ve), 'trilha': onda(solto)}, open(f'{M.AQUI}/../../src/daniel/ondas.json', 'w'))
    print('LUFS', round(L(m), 2), 'pico', round(M.pico_real(m), 2))
