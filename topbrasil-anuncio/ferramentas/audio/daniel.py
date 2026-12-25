"""Narração, trilha, efeitos e master do anúncio do Daniel. 100 BPM, lá menor que abre em dó maior na chamada.

Grava public/audio/daniel-*.flac e src/daniel/falas.json (instante de cada palavra).
"""
import json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfiltfilt
import mixar as M, voz as V
from sintese import *

TOTAL, B = 21.6, .6; S16 = B / 4
CORTES = dict(vitrine=2.4, celular=5.4, etapas=9.0, contato=14.4)
# palavras medidas no áudio bruto; (onde a frase entra, fim, palavras)
FRASES = [
    (.10, 1.90, 'Nenhum 0 desses .4 veículos .62 foi 1.14 filmado. 1.36'),
    (2.52, 4.52, 'Esse 2.04 anúncio 2.4 inteiro 2.76 nasceu 3.16 no 3.68 computador. 3.78'),
    (5.52, 7.68, 'Agora 4.7 imagina 5.1 um 5.62 assim 5.8 com 6.7 a 6.82 sua 6.98 marca. 7.18'),
    (9.10, 11.30, 'Roteiro, 7.92 animação 8.66 3D, 9.16 narração 9.96 e 10.6 trilha. 10.78'),
    (12.62, 13.24, 'Você 11.42 recebe 11.78 pronto 12.16 pra 12.56 postar. 12.72'),
    (14.80, 16.56, 'Chame 13.52 o 13.82 Daniel 13.88 Castagna 14.1 no 14.56 WhatsApp 14.7 e 15.3 peça 15.4 o 15.66 seu 15.74 orçamento. 15.86'),
]


def narrar():
    x = V.tratar(V.ler('daniel')); y = np.zeros(int(TOTAL * SR), np.float32); falas = []
    for t, fim, p in FRASES:
        q = p.split(); pal = [(q[i], float(q[i + 1])) for i in range(0, len(q), 2)]; a = pal[0][1]; pre = min(.05, a)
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
    # abertura: três golpes, um por veículo, e a sala vibrando no "filmado"
    for i, (t, ac) in enumerate(((0, 'Am'), (B, 'F'), (2 * B, 'Am'))):
        ten.por(estrondo(1.6, 36 + 3 * (i == 1)), t, .7); chute(t, 1.); cama(ac, t, B * (1 if i < 2 else 2) + .1, 1500 + 500 * i, .9, .006); grave(ac, t, (0, .75) if i < 2 else (0, .75, 1, 1.5)); arp(ac, t, 4 if i < 2 else 7, .42, 1.3)
    chute(3 * B, .8); rit.por(CL, 3 * B, .6); [rit.por(chimbal(), i * S16, .3 if i % 2 else .16) for i in range(15)]
    ten.por(ruido_varre(.9, 500, 7000, .6, 1.5) * np.linspace(0, 1, int(.9 * SR)) ** 2, 1.5, .3)
    # vitrine: groove aberto; na malha a música vira só pulso eletrônico
    t = 2.4; ten.por(estrondo(2.2, 35), t, .6); groove(t, 2); cama('Am', t, 2 * B, 1900); grave('Am', t, (0, .5, .75, 1.25, 1.5)); arp('Am', t, 8, .48, 1.5)
    t = 3.6; cama('F', t, 3 * B, lambda x: 420 + 900 * (x / 1.8) ** 2, .8); [chute(t + i * B, .55, True) for i in range(3)]; arp('F', t, 11, .5, .9)
    for i in range(24): mel.por(vidro(hz(('A5', 'C6', 'E6', 'G6')[i * 7 % 4]), .25, .5, .25), t + i * S16 / 2, .13 + .004 * i)
    ten.por(ruido_varre(1.5, 300, 9000, .6, 1.4) * np.linspace(0, 1, int(1.5 * SR)) ** 2.2, 5.4 - 1.55, .36)
    # celular: a virada ("agora imagina"), cresce até "sua marca"
    for k, (ac, n) in enumerate((('C', 2), ('G', 2), ('Am', 2))):
        t = 5.4 + k * 2 * B; cama(ac, t, n * B + .1, 1500 + 400 * k); grave(ac, t, (0, .75, 1, 1.5)); groove(t, 2, .85 + .07 * k); arp(ac, t, 8, .44, 1.4)
    ten.por(estrondo(1.8, 38), 5.4, .55); ten.por(ruido_varre(1.1, 500, 8500, .6, 1.5) * np.linspace(0, 1, int(1.1 * SR)) ** 2.2, 7.9, .32)
    # etapas: cada faixa da linha do tempo acrescenta um instrumento
    t = 9.0; ten.por(estrondo(1.8, 36), t, .5); cama('F', t, 4 * B, 900, .75); cama('G', t + 4 * B, 2 * B, 1300, .8)
    [chute(t + i * B, .8) for i in range(6)]; grave('F', t + 1.2, (0, .75, 1, 1.5)); grave('G', t + 2.4, (0, .75, 1, 1.5))
    for i in range(16): rit.por(chimbal(.08, .014), t + 1.2 + i * S16, .3 if i % 2 else .16)
    arp('F', t + 1.2, 8, .42, 1.2); arp('G', t + 2.4, 8, .5, 1.5); [rit.por(CL, t + q * B, .6) for q in (3, 5)]
    t = 12.6; cama('Am', t, 1.5 * B, 1500, .8); cama('G', t + 1.5 * B, 1.3 * B, 2000, .8); groove(t, 2, .9); arp('G', t, 10, .45, 1.5); [rit.por(CL, t + 2 * B + i * S16, .3 + .12 * i) for i in range(3)]
    ten.por(ruido_varre(1.7, 260, 9500, .6, 1.5) * np.linspace(0, 1, int(1.7 * SR)) ** 2.3, 14.4 - 1.75, .46); ten.por(tom_varre(1.4, hz('G3'), hz('G5'), 5, 1.8) * np.linspace(0, 1, int(1.4 * SR)) ** 2.4, 13.0, .2)
    # contato: dó maior, tudo aberto
    t = 14.4; ten.por(estrondo(3., 34), t, .95)
    for k, ac in enumerate(('C', 'G', 'Am', 'F')): u = t + k * 2 * B; cama(ac, u, 2 * B + .14, 2100, .9); grave(ac, u, (0, .5, .75, 1.25, 1.5)); groove(u, 2, .95); arp(ac, u, 8, .42, 1.5)
    # assinatura: mi, sol, si, ré, mi
    f = 19.2; ten.por(estrondo(1.8, 33), f, .6); chute(f, 1.); cama('C', f, TOTAL - f, 2300, .9); bx.por(baixo(hz('C2'), TOTAL - f, 1.), f, .55)
    for n, d, g in (('E5', 0, .8), ('G5', S16, .8), ('B5', 2 * S16, .85), ('E6', 4 * S16, 1.1)): mel.por(vidro(hz(n), min(2.2, TOTAL - f - d), 1., 1.1), f + d, g); mel.por(dedilhado(hz(n), .9, 1.8, .5), f + d, .3 * g)
    return rit, bx, har, mel, ten, bum


def trilha():
    from trilha import bombear
    rit, bx, har, mel, ten, bum = compor(); h = bombear(filtro(har.x, 'highpass', 110), bum, .5); m = filtro(mel.x, 'highpass', 220); b = bombear(filtro(bx.x, 'lowpass', 2600), bum, .6, .13)
    molha = sala(h * .35 + m * .5 + eco(m) * .5 + filtro(rit.x, 'highpass', 700) * .3 + filtro(ten.x, 'highpass', 200) * .3, 1.9)
    y = rit.x * .85 + b * .6 + h * 1.4 + m + eco(m) * .35 + ten.x * .6 + molha * .75; y = np.stack([sosfiltfilt(butter(2, 33, 'highpass', fs=SR, output='sos'), q) for q in y]); y -= .62 * sosfiltfilt(butter(1, 62, 'lowpass', fs=SR, output='sos'), y, axis=-1)
    n = int(.5 * SR); y[:, -n:] *= np.linspace(1, 0, n) ** 1.3; a, c = int((14.4 - .13) * SR), int(14.4 * SR); y[:, a:c] = y[:, a:c] * .12 + molha[:, a:c] * .3; return y


def efeitos():
    p, r = Pista(TOTAL), Pista(TOTAL)
    def por(x, t, g, s=.15): p.por(x, t, g); r.por(x, t, g * s)
    w1, w2 = M.efeito('whoosh1', graves=90), M.efeito('whoosh2', graves=90); pico = lambda x: np.argmax(M.uniform_filter1d(np.abs(x).sum(0), int(.05 * SR))) / SR; p1, p2 = pico(w1), pico(w2)
    por(M.efeito('moto', .1, .9, 7000, 80, .2), 0, .6); por(M.efeito('carro', .72, 1.5, None, 90, .2), .6, .5); por(M.efeito('caminhao', 0, 1.2, 9500, 80, .3), 1.2, .42)
    for t in (.6, 1.2, 2.4): por(M.trecho(w1, p1, .2, .3), t - .2, .45)
    # leitura da malha: fio de luz e tiques digitais
    por(M.linha_viva(.95), 3.3, .16, .5); por(M.baque(.5, 60), 4.2, .35); [por(M.rele(i % 2 == 0), 3.35 + i * .075, .1 + .006 * i, .4) for i in range(12)]; por(M.linha_viva(.5), 4.85, .12, .5)
    por(w2, 5.5 - p2, .5); por(M.baque(.6, 50), 5.95, .4)
    for i, t in enumerate((6.9, 7.2, 7.5)): por(M.trecho(w1, p1, .12, .16), t - .1, .24); por(M.toque(hz(('G5', 'A5', 'B5')[i]), .4, .7), t, .22, .4)
    por(M.trecho(w1, p1, .2, .3), 7.6, .4); por(M.toque(hz('E6'), 1., 1.), 7.86, .4, .6); por(M.baque(.5, 58), 7.8, .5)
    por(w1, 9.0 - p1, .45)
    for i, t in enumerate((9.10, 9.84, 11.14, 11.90)): por(M.baque(.35, 78 + 6 * i), t, .42, .2); por(M.toque(hz(('C5', 'E5', 'G5', 'B5')[i]), .6, .8), t + .03, .28, .5)
    por(w2, 12.6 - p2, .4); por(M.toque(hz('G5'), .5, .8), 13.36, .24, .5); por(M.toque(hz('D6'), .7, .9), 13.44, .3, .5)
    por(M.efeito('impacto', 0, 1.3, graves=45, saida=1.1), 14.4, .6, .1); por(w1, 14.4 - p1, .5)
    por(M.baque(.35, 84), 15.0, .26); por(M.toque(hz('B5'), .5, .7), 15.98, .22, .5); por(M.toque(hz('E6'), .6, .7), 16.06, .22, .5); por(M.baque(.3, 90), 16.68, .24)
    return p.x + sala(r.x, 1.7)


if __name__ == '__main__':
    L = lambda x: M.LUFS.integrated_loudness(x.T); f = narrar(); f *= db(-16.3 - L(f[None].repeat(2, 0))); ve = np.stack([f, f]); ve = ve + sala(filtro(ve, 'highpass', 300), .5, .012, .5) * .045
    tri = trilha(); tri *= db(-15.5 - L(tri)); efe = efeitos(); efe *= db(-20.5 - L(efe)); solto = tri.copy(); tri = M.abaixar(tri, f, (-4, -9, -6)); efe = M.abaixar(efe, f, (-2, -7, -5)); m = M.compor_master(ve, tri, efe)
    for n, x in (('master', m), ('voz', ve), ('trilha', solto)): sf.write(f'{M.SAIDA}/daniel-{n}.flac', np.clip(x, -1, 1).T, SR, subtype='PCM_24' if n == 'master' else 'PCM_16')
    # formas de onda reais para a cena da linha do tempo
    onda = lambda x, n=220: [round(float(q), 3) for q in (lambda e: e / e.max())(np.array([np.sqrt((c ** 2).mean()) for c in np.array_split(x.mean(0), n)]))]
    json.dump({'voz': onda(ve), 'trilha': onda(solto)}, open(f'{M.AQUI}/../../src/daniel/ondas.json', 'w'))
    print('LUFS', round(L(m), 2), 'pico', round(M.pico_real(m), 2))
