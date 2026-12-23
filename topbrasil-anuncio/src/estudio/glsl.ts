/**
 * GLSL do estúdio.
 *
 * Em vez de um mapa de ambiente fixo, cada softbox é um retângulo de verdade no
 * espaço. O reflexo na lataria é calculado pela interseção do raio refletido com
 * esse retângulo, borrado conforme a rugosidade. Por isso a luz "escorre" pela
 * carroceria quando a câmera ou a luz se movem, como em um estúdio automotivo.
 */
export const MAX_LUZES = 8;
export const MAX_LINHA = 36;

/** Zera valores inválidos (NaN, infinito): um único pixel desses contaminaria o brilho do quadro inteiro. */
export const saoGLSL = /* glsl */ `
bool ruim(float x) { return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u; }
vec3 sao(vec3 c) { return ruim(c.r) || ruim(c.g) || ruim(c.b) ? vec3(0.) : c; }
float sao(float x) { return ruim(x) ? 0. : x; }
`;

export const comum = /* glsl */ `
precision highp float;
precision highp int;
${saoGLSL}
#define NL ${MAX_LUZES}
uniform vec3 uCam;
uniform int uNL;
uniform vec3 lP[NL];   // centro
uniform vec3 lU[NL];   // eixo da largura (unitário)
uniform vec3 lV[NL];   // eixo da altura (unitário)
uniform vec3 lN[NL];   // para onde o softbox aponta
uniform vec4 lS[NL];   // meia largura, meia altura, difusão da borda, degradê
uniform vec3 lC[NL];   // radiância
uniform vec3 uAmb;     // luz ambiente residual

float borda(float x, float h, float s) {
  float a = (x + h), b = (x - h), s2 = s * s;
  return .5 * (a * inversesqrt(a * a + s2) - b * inversesqrt(b * b + s2));
}

/** Radiância média dos softboxes dentro do lóbulo de reflexão. */
vec3 reflexoLuzes(vec3 P, vec3 R, float lob) {
  vec3 L = vec3(0.);
  for (int i = 0; i < NL; i++) {
    if (i >= uNL) break;
    float c = -dot(R, lN[i]);
    if (c < .004) continue;
    vec3 d = lP[i] - P;
    float t = -dot(d, lN[i]) / c;
    if (t <= 0.) continue;
    vec3 q = R * t - d;
    float s = lob * t / max(c, .25) + lS[i].z;
    float u = dot(q, lU[i]), v = dot(q, lV[i]);
    float k = borda(u, lS[i].x, s) * borda(v, lS[i].y, s);
    k *= 1. - lS[i].w * smoothstep(-1., 1., v / lS[i].y);
    L += lC[i] * k;
  }
  return L;
}

vec3 aresta(vec3 a, vec3 b) {
  float x = dot(a, b), y = abs(x);
  float t = (.8543985 + (.4965155 + .0145206 * y) * y) / (3.4175940 + (4.1616724 + y) * y);
  float th = x > 0. ? t : .5 * inversesqrt(max(1. - x * x, 1e-7)) - t;
  return cross(a, b) * th;
}

/** Fator de forma vetorial de um softbox visto do ponto P. */
vec3 formaLuz(int i, vec3 P) {
  vec3 c = lP[i] - P, u = lU[i] * lS[i].x, v = lV[i] * lS[i].y;
  if (dot(c, lN[i]) > 0.) return vec3(0.);
  vec3 a = normalize(c - u - v), b = normalize(c + u - v), d = normalize(c + u + v), e = normalize(c - u + v);
  vec3 F = aresta(a, b) + aresta(b, d) + aresta(d, e) + aresta(e, a);
  return dot(F, c) < 0. ? -F : F;
}
`;

/** Brilho suave atrás dos veículos. O piso reflete o mesmo halo e, como ele fica a uma distância finita, o horizonte não aparece. */
export const haloGLSL = /* glsl */ `
uniform vec4 uFundo[3]; uniform vec3 uFundoCor[3];
vec3 halo(vec3 P, vec3 D) {
  vec3 c = vec3(0.);
  for (int i = 0; i < 3; i++) {
    if (uFundo[i].w <= 0.) continue;
    vec3 q = uFundo[i].xyz - P; float t = max(dot(q, D), 0.); float d = length(q - D * t) / uFundo[i].w;
    c += uFundoCor[i] * exp(-d * d * 1.6);
  }
  return c;
}
/** Raio que encontra o piso a tp metros: o brilho que está antes do piso chega direto; o que está depois, só pelo reflexo. */
void haloPiso(vec3 C, vec3 D, float tp, out vec3 direto, out vec3 refletido) {
  direto = vec3(0.); refletido = vec3(0.);
  vec3 De = vec3(D.x, -D.y, D.z);
  for (int i = 0; i < 3; i++) {
    float w = uFundo[i].w; if (w <= 0.) continue;
    vec3 q = uFundo[i].xyz - C, qe = vec3(q.x, uFundo[i].y + C.y, q.z);
    float t = max(dot(q, D), 0.), te = max(dot(qe, De), 0.), d = length(q - D * t) / w, de = length(qe - De * te) / w, antes = .5 + .5 * tanh(1.52 * (tp - te) / w);
    direto += uFundoCor[i] * exp(-d * d * 1.6) * antes; refletido += uFundoCor[i] * exp(-de * de * 1.6) * (1. - antes);
  }
}
`;

export const linhaGLSL = /* glsl */ `
#define NS ${MAX_LINHA}
uniform int uNS;            // pontos da linha luminosa
uniform vec4 sP[NS];        // xyz + intensidade no ponto
uniform vec4 uLinhaE;       // esfera que envolve a linha: fora do alcance, nem calcula
uniform vec3 uLinhaCor;
uniform int uLinhaS;        // de quantos em quantos pontos somar a luz difusa

/** Reflexo da linha laranja em dois lóbulos (base e verniz): menor distância entre o raio e cada segmento. */
vec2 reflexoLinha(vec3 P, vec3 R, float lobA, float lobB) {
  vec3 o = uLinhaE.xyz - P; float tc = max(dot(o, R), 0.);
  if (length(o - R * tc) - uLinhaE.w > 4.5 * (max(lobA, lobB) * (tc + uLinhaE.w) + .012)) return vec2(0.);
  vec2 s = vec2(0.);
  for (int i = 0; i < NS - 1; i++) {
    if (i >= uNS - 1) break;
    float w = min(sP[i].w, sP[i + 1].w);
    if (w <= 0.) continue;
    vec3 a = sP[i].xyz - P, b = sP[i + 1].xyz - sP[i].xyz;
    float bb = dot(b, b), rb = dot(R, b), ra = dot(R, a), ab = dot(a, b);
    float h = clamp((rb * ra - ab) / max(bb - rb * rb, 1e-5), 0., 1.);
    vec3 q = a + b * h; float t = max(dot(q, R), 0.); q -= R * t;
    vec2 x = dot(q, q) / pow(vec2(lobA, lobB) * t + .012, vec2(2.));
    s = max(s, w / (1. + x * x));
  }
  return s;
}

/** Luz difusa da linha sobre a superfície (varia devagar: basta um segmento a cada dois pontos). */
vec3 difusaLinha(vec3 P, vec3 N) {
  float s = 0.;
  for (int i = 0; i < NS - 1; i += uLinhaS) {
    if (i >= uNS - 1) break;
    int j = min(i + uLinhaS, uNS - 1); vec4 a = sP[i], b = sP[j];
    vec3 m = (a.xyz + b.xyz) * .5 - P; float d2 = dot(m, m) + .02;
    s += min(a.w, b.w) * distance(a.xyz, b.xyz) * max(dot(m, N) * inversesqrt(d2) * .8 + .2, 0.) / d2;
  }
  return uLinhaCor * s * .012;
}
`;

export const verticeVeiculo = /* glsl */ `
precision highp float;
in vec3 position; in vec3 normal; in vec4 _cor; in vec4 _mat; in vec4 _vis;
#ifdef COM_MAPA
in vec2 uv; out vec2 vUV;
#endif
uniform mat4 modelMatrix, viewMatrix, projectionMatrix;
uniform vec4 uEspelho;    // y: +1 direto / -1 reflexo no piso; xz: rugosidade do piso neste subquadro
uniform vec2 uGiro;       // cos e sen da guinada do veículo: a visibilidade assada gira com ele (e não com a roda)
#ifdef PNEU
out vec3 vRad;
#endif
out vec3 vP; out vec3 vN; out vec3 vO; out vec4 vCor; out vec4 vMat; out vec4 vVis;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  vP = w.xyz; vO = position;
  vN = mat3(modelMatrix) * normal;
  vec3 vs = _vis.xyz * 3. - 1.5;
  vCor = _cor; vMat = _mat; vVis = vec4(uGiro.x * vs.x + uGiro.y * vs.z, vs.y, uGiro.x * vs.z - uGiro.y * vs.x, _vis.w * 1.5);
#ifdef PNEU
  vRad = mat3(modelMatrix) * vec3(position.xy, 0.);
#endif
#ifdef COM_MAPA
  vUV = uv;
#endif
  vec3 q = w.xyz;
  if (uEspelho.y < 0.) q = vec3(q.x + uEspelho.x * q.y, -q.y, q.z + uEspelho.z * q.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.);
}
`;

export const fragmentoVeiculo = /* glsl */ `
${comum}
in vec3 vP; in vec3 vN; in vec3 vO; in vec4 vCor; in vec4 vMat; in vec4 vVis;
uniform vec3 uTinta;        // cor da pintura (linear)
uniform vec3 uTintaB;       // tom de borda da pintura (metálico em ângulo rasante)
uniform vec4 uTintaMat;     // rugosidade, metal, verniz, flocos
uniform vec3 uGrupo[6];     // emissão por grupo de luz
uniform vec4 uVarre;        // varredura do DRL: eixo z local de-até, suavidade, ativo
uniform vec3 uFarolP[2]; uniform vec3 uFarolC;
uniform vec4 uOnda;         // varredura no chão: centro x z, raio, ativa
uniform vec4 uEspelho; uniform float uSome, uVaza;   // o reflexo perde força com a altura do que reflete; uVaza: e deixa o piso aparecer
#ifdef PNEU
in vec3 vRad;
uniform vec3 uPneu;         // raio interno, raio externo, meia largura
#endif
#ifdef COM_MAPA
in vec2 vUV; uniform sampler2D uMapa;
#endif
out vec4 saida;

#ifdef COM_LINHA
${linhaGLSL}
#endif

float ruido(vec3 p) { p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }

/** Abre o lóbulo do reflexo conforme a curvatura que cabe no pixel: chanfro fino vira um fio de luz contínuo em vez de faiscar. */
float abre(float lob, float curva) { return sqrt(lob * lob + curva); }

void main() {
  vec3 N = normalize(vN), dNx = dFdx(N), dNy = dFdy(N); float curva = min(.8 * (dot(dNx, dNx) + dot(dNy, dNy)), .8);
  float frenteOnda = 0.;
  if (uOnda.w > .5) { float d = uOnda.z - distance(vP.xz, uOnda.xy); if (d < 0.) discard; frenteOnda = exp(-d * 26.) + .05 * exp(-d * 5.); }
  vec3 V = uCam - vP; float dist = length(V); V /= dist;
  float nv = dot(N, V);
  if (nv < 0.) { N = normalize(N - V * (nv * 1.6 - .02)); nv = dot(N, V); }
  // triângulos quase de perfil extrapolam a interpolação: sem o limite, um único pixel vira um clarão de um quadro
  vec4 tom = clamp(vCor, 0., 1.), m = clamp(vMat, 0., 1.); vec3 base = tom.rgb * tom.rgb; int g = int(m.w * 12.75 + .5);
  float marca = 0.;
#ifdef COM_MAPA
  if (g == 9) {
    // grafismo laranja da carroceria: máscara com borda refeita na resolução da tela
    float a = texture(uMapa, vUV).r, w = clamp(fwidth(a) * .75, .03, .5);
    marca = smoothstep(.5 - w, .5 + w, a); base = mix(base, vec3(.83, .133, .003), marca); m.xyz = mix(m.xyz, vec3(.4, 0., .5), marca); g = 0;
  }
#endif
#ifdef PNEU
  if (g == 8) {
    // borracha: frisos no flanco e desenho da banda, sem marca de fabricante
    float r = length(vO.xy), a = atan(vO.y, vO.x), lat = abs(vO.z) / uPneu.z, k = clamp((r - uPneu.x) / (uPneu.y - uPneu.x), 0., 1.), tipo = m.z;
    vec3 rad = normalize(vRad); float dn = 0., br = 0., esc = 0.;
    float fl = k * 9., af = fwidth(fl) + 1e-4, fr = abs(fract(fl) - .5) * 2.;                                   // frisos concêntricos
    float zona = smoothstep(.10, .16, k) * (1. - smoothstep(.56, .62, k)) * (1. - smoothstep(.35, .8, af));
    dn += (step(.5, fract(fl)) * 2. - 1.) * smoothstep(.55, .95, fr) * zona * .20;
    float cordao = smoothstep(.62, .64, k) * (1. - smoothstep(.66, .68, k)); br += cordao;                       // cordão de proteção do aro
    if (tipo < .25) {
      float s = smoothstep(.955, .975, k); esc = s * max(smoothstep(.07, .035, abs(lat - .24)), smoothstep(.07, .035, abs(lat - .64)));
      float omb = smoothstep(.80, .84, k) * (1. - smoothstep(.93, .96, k)); float q = fract(a * 11.14 + lat * .4); esc = max(esc, omb * smoothstep(.10, .04, abs(q - .5)) * .8);
    } else if (tipo > .75) {
      // cravos da bike: blocos alternados na banda
      float z = vO.z / uPneu.z, n = a * 9.55, linhaC = step(abs(z), .34), o = linhaC > .5 ? 0. : .5; float u = abs(fract(n + o) - .5) * 2., v = linhaC > .5 ? abs(z) / .34 : (abs(z) - .34) / .5;
      float bloco = smoothstep(.86, .74, u) * smoothstep(1., .88, abs(v * 2. - 1.) * .9 + .1); esc = smoothstep(.62, .72, k) * (1. - bloco) * .9;
    }
    base = max(base, vec3(.026, .0262, .027)) * (1. - .8 * esc); m.x = mix(m.x, .4, br * .7); m.z = 0.;
    N = normalize(N + rad * dn); nv = max(dot(N, V), .001); g = 0;
  }
#endif
  float pint = tom.a;
  if (pint > .5) { base = mix(uTinta, uTintaB, pow(1. - nv, 2.5)); m.xyz = uTintaMat.xyz; }
  float rug = max(m.x, .03), metal = m.y, verniz = m.z;
  vec3 R = reflect(-V, N);
  float vis0 = clamp(vVis.w + dot(vVis.xyz, N), 0., 1.);

  // --- difusa
  vec3 E = vec3(0.);
  if (metal < .95) {
    for (int i = 0; i < NL; i++) {
      if (i >= uNL) break;
      vec3 F = formaLuz(i, vP); float l = length(F);
      if (l < 1e-4) continue;
      float e = max((l * l + dot(F, N)) / (l + 1.), 0.);
      E += lC[i] * e * clamp(vVis.w + dot(vVis.xyz, F / l), 0., 1.);
    }
  }
  E += uAmb * (.55 + .45 * N.y) * vis0;
  vec3 extra = vec3(0.);
  // vizinhança do farol aceso
  for (int i = 0; i < 2; i++) {
    vec3 d = uFarolP[i] - vP; float d2 = dot(d, d) + .004; vec3 l = d * inversesqrt(d2);
    extra += uFarolC * max(dot(N, l), 0.) * .02 / d2 * clamp(vVis.w + dot(vVis.xyz, l), 0., 1.);
  }
#ifdef COM_LINHA
  extra += difusaLinha(vP, N) * (.1 + .9 * vis0);
#endif
  vec3 cor = (E + extra) * base * (1. - metal);

  // --- especular da base (metal, plástico, flocos da pintura)
  float lob0 = 1.35 * rug * rug + .004, lob = abre(lob0, curva), fino = abre(.006, curva);
  float visR = clamp(vVis.w + dot(vVis.xyz, R), 0., 1.); visR = mix(visR, vis0, min(rug * 1.2, .8)); visR = pow(visR, 1. + .8 * (1. - rug));
  vec3 F0 = mix(vec3(.04), base, metal);
  vec3 Fr = F0 + (max(vec3(1. - rug), F0) - F0) * pow(1. - nv, 5.);
  vec3 Lr = reflexoLuzes(vP, R, lob);
#ifdef COM_LINHA
#ifdef LENTE
  vec2 rl = reflexoLinha(vP, R, fino, fino) * (.006 / fino);      // a linha é estreita: reflexo mais aberto, mais fraco
#else
  float medio = abre(.008, curva); vec2 rl = reflexoLinha(vP, R, lob, medio) * vec2(lob0 / lob, .008 / medio);
#endif
  Lr += uLinhaCor * rl.x * (.35 + .65 * metal);
#endif
  // o que não vê softbox vê o estúdio escuro; para baixo, vê o piso
  Lr += uAmb * (R.y > 0. ? 1. : .5);
  if (uTintaMat.w > 0. && pint > .5) {
    float fl = ruido(floor(vO * 900.)); Lr *= 1. + uTintaMat.w * (fl * fl * fl * 3. - .75) * smoothstep(9., 2., dist);
  }
  cor += Lr * Fr * visR;

  // --- verniz
  if (verniz > .01) {
    float Fc = .04 + .96 * pow(1. - nv, 5.);
    float vc = clamp(vVis.w + dot(vVis.xyz, R), 0., 1.); vc = smoothstep(.12, .62, vc);
    vec3 Lc = reflexoLuzes(vP, R, fino) + uAmb * (R.y > 0. ? 1. : .4);
#ifdef COM_LINHA
    Lc += uLinhaCor * rl.y * 1.6;
#endif
    cor = cor * (1. - Fc * verniz) + Lc * Fc * vc * verniz * 1.15;
  }

  // --- luzes do próprio veículo
  if (g > 0 && g < 6) {
    vec3 e = uGrupo[g];
    if (g == 1 && uVarre.w > .5) { float z = abs(vO.z); e *= smoothstep(uVarre.x - uVarre.z, uVarre.x + uVarre.z, z) * (1. - smoothstep(uVarre.y - uVarre.z, uVarre.y + uVarre.z, z)); }
    cor += e * (.35 + .65 * nv);
  }
  cor += uGrupo[5] * marca + vec3(.83, .133, .003) * frenteOnda * (.5 + 4. * pow(1. - nv, 2.));
  float some = uEspelho.y < 0. ? exp(-max(vP.y, 0.) * uSome) : 1., vaza = mix(1., some, uVaza);
  cor *= some;
#ifdef LENTE
  float Fl = .04 + .96 * pow(1. - nv, 5.);
  vec3 Ll = reflexoLuzes(vP, R, abre(.004, curva));
#ifdef COM_LINHA
  Ll += uLinhaCor * rl.x;
#endif
  saida = vec4(sao(Ll * Fl * 1.2), sao(.06 + .5 * Fl)) * vaza;
#else
  saida = vec4(sao(cor), vaza);
#endif
}
`;

export const verticePiso = /* glsl */ `
precision highp float;
in vec3 position;
uniform mat4 viewMatrix, projectionMatrix; uniform vec4 uArea;
void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uArea.x + position.x * uArea.z, 0., uArea.y + position.y * uArea.w, 1.); }
`;

/** Composição do piso na resolução cheia: luz do piso + imagem espelhada dos veículos, ambas já calculadas em meia resolução. */
export const fragmentoPiso = /* glsl */ `
precision highp float;
precision highp int;
uniform sampler2D uPisoR, uPisoD, uEspTex; uniform vec2 uPxT; out vec4 saida;
${saoGLSL}
void main() {
  vec2 s = gl_FragCoord.xy * uPxT; vec4 r = texture(uPisoR, s), m = texture(uEspTex, s);
  saida = vec4(sao(r.rgb * (1. - m.a) + m.rgb * r.a + texture(uPisoD, s).rgb), sao(m.a));
}
`;

/** Luz do piso: [0] reflexo dos softboxes e força do espelho; [1] difusa com sombra de contato. */
export const fragmentoLuzPiso = /* glsl */ `
${comum}
#define NV 4
in vec2 vT;
uniform mat4 uInv;
uniform vec4 uPiso;                // F0, rugosidade, albedo, alcance
uniform vec2 uCentro; uniform float uForca;   // quanto o piso reflete
uniform sampler2D uOcl[NV];        // sombra de contato assada de cada veículo
uniform vec4 uOclArea[NV];         // x0, z0, 1/largura, 1/profundidade (no espaço do veículo)
uniform vec4 uOclPos[NV];          // x, z, cos, sen
uniform float uOclEsc[NV]; uniform float uOclK[NV]; uniform int uNV;
uniform vec3 uFarolP[2]; uniform vec3 uFarolD; uniform vec3 uFarolC; uniform float uLinhaPiso;
${haloGLSL}
#ifdef COM_LINHA
${linhaGLSL}
#endif
layout(location = 0) out vec4 refl; layout(location = 1) out vec4 difu;

vec4 ocl(int i, vec3 P) {
  vec2 d = (P.xz - uOclPos[i].xy) / uOclEsc[i]; vec2 q = vec2(d.x * uOclPos[i].z - d.y * uOclPos[i].w, d.x * uOclPos[i].w + d.y * uOclPos[i].z);
  vec2 uv = (q - uOclArea[i].xy) * uOclArea[i].zw;
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return vec4(0., 0., 0., 1.);
  vec4 t = i == 0 ? texture(uOcl[0], uv) : i == 1 ? texture(uOcl[1], uv) : i == 2 ? texture(uOcl[2], uv) : texture(uOcl[3], uv);
  vec3 c = t.xyz * 3. - 1.5; c = vec3(c.x * uOclPos[i].z + c.z * uOclPos[i].w, c.y, -c.x * uOclPos[i].w + c.z * uOclPos[i].z);
  vec2 b = smoothstep(0., .08, uv) * smoothstep(0., .08, 1. - uv); float k = b.x * b.y;
  return mix(vec4(0., 0., 0., 1.), vec4(c, t.w * 1.5), k * uOclK[i]);
}

void main() {
  vec4 a = uInv * vec4(vT * 2. - 1., 1., 1.); vec3 D = normalize(a.xyz / a.w - uCam); D.y = min(D.y, -2e-4);
  vec3 vP = uCam - D * (uCam.y / D.y), V = -D;
  float som = 1. - smoothstep(uPiso.w * .45, uPiso.w, distance(vP.xz, uCentro));
  vec3 R = vec3(-V.x, V.y, -V.z);
  float Fh = uPiso.x + (1. - uPiso.x) * pow(1. - max(V.y, 0.), 5.), F = Fh * (1. - uPiso.y * .5) * uForca;
  vec3 ha, h; haloPiso(uCam, D, -uCam.y / D.y, ha, h); h *= Fh;
  if (som <= 0.) { refl = vec4(h, 0.); difu = vec4(0.); return; }
  vec3 L = reflexoLuzes(vP, R, 1.35 * uPiso.y * uPiso.y + .02);
#ifdef COM_LINHA
  float lp = 1.35 * uPiso.y * uPiso.y + .02; L += uLinhaCor * reflexoLinha(vP, R, lp, lp).x;
#endif
  refl = vec4(sao(L * F * som + h), sao(F * som));

  vec3 E = vec3(0.); vec4 o[NV];
  for (int k = 0; k < NV; k++) o[k] = k < uNV ? ocl(k, vP) : vec4(0., 0., 0., 1.);
  for (int i = 0; i < NL; i++) {
    if (i >= uNL) break;
    vec3 Fl = formaLuz(i, vP); float l = length(Fl); if (l < 1e-4) continue;
    vec3 d = Fl / l; float e = max((l * l + Fl.y) / (l + 1.), 0.);
    for (int k = 0; k < NV; k++) e *= clamp(o[k].w + dot(o[k].xyz, d), 0., 1.);
    E += lC[i] * e;
  }
  for (int i = 0; i < 2; i++) {
    vec3 d = vP - uFarolP[i]; float d2 = dot(d, d) + .02; vec3 l = d * inversesqrt(d2);
    float c = dot(l, uFarolD); E += uFarolC * smoothstep(.86, .985, c) * max(-l.y, 0.) / d2 * 2.2;
  }
#ifdef COM_LINHA
  vec3 El = difusaLinha(vP, vec3(0., 1., 0.)) * uLinhaPiso; for (int k = 0; k < NV; k++) El *= clamp(o[k].w + .3, 0., 1.); E += El;
#endif
  difu = vec4(sao(E * uPiso.z * som), 0.);
}
`;
