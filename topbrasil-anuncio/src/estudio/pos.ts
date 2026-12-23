import { haloGLSL, saoGLSL } from "./glsl";

const JOELHO = "0.5";

/** Passadas de tela: fundo, névoa, acumulação, bloom, revelação e grão. */
export const vertTela = /* glsl */ `
precision highp float; in vec3 position; out vec2 vT;
void main() { vT = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`;

export const vertLinha = /* glsl */ `
precision highp float; in vec3 position; in vec3 dir; in vec3 lado;   // lado: largura, altura (só nas quinas), intensidade
uniform mat4 viewMatrix, projectionMatrix; uniform vec3 uCam; uniform vec4 uEspelho; uniform float uEsp;
out vec3 vL;
void main() {
  vec3 P = position, V = normalize(uCam - P); vL = lado;
  if (dot(dir, dir) > 0.) P += normalize(cross(normalize(dir), V)) * lado.x * uEsp * 3.;
  else { vec3 R = normalize(cross(vec3(0., 1., 0.), V) + vec3(1e-6)); P += (R * lado.x + cross(V, R) * lado.y) * uEsp * 3.; }   // quina: disco voltado para a câmera
  if (uEspelho.y < 0.) P = vec3(P.x + uEspelho.x * P.y, -P.y, P.z + uEspelho.z * P.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}
`;
export const fragLinha = /* glsl */ `
precision highp float; in vec3 vL; uniform vec3 uLinhaCor; out vec4 saida;
void main() { float d = length(vL.xy) * 3.; float nuc = smoothstep(1.15, .7, d), halo = exp(-d * 1.9) * .12 * smoothstep(3., 2., d); saida = vec4((mix(uLinhaCor, vec3(dot(uLinhaCor, vec3(.4))), .35) * nuc * 1.4 + uLinhaCor * halo) * vL.z, 0.); }
`;

export const fragFundo = /* glsl */ `
precision highp float; in vec2 vT; uniform mat4 uInv; uniform vec3 uCam; out vec4 saida;
${haloGLSL}
void main() {
  vec4 a = uInv * vec4(vT * 2. - 1., 1., 1.); vec3 D = normalize(a.xyz / a.w - uCam);
  vec3 O = uCam; if (D.y < 0.) { O.y = -O.y; D.y = -D.y; }   // abaixo do horizonte, além do piso modelado: o mesmo halo espelhado
  saida = vec4(halo(O, D), 0.);
}
`;

/** Espalhamento do farol no ar: integral analítica da luz pontual ao longo do raio. */
export const fragNevoa = /* glsl */ `
precision highp float; in vec2 vT; uniform mat4 uInv; uniform vec3 uCam; uniform vec4 uNevoa; uniform vec3 uFarolP[2]; uniform vec3 uFarolC; uniform vec3 uFarolD; out vec4 saida;
void main() {
  vec4 a = uInv * vec4(vT * 2. - 1., 1., 1.); vec3 D = normalize(a.xyz / a.w - uCam); vec3 s = vec3(0.);
  for (int i = 0; i < 2; i++) {
    vec3 q = uFarolP[i] - uCam; float b = dot(q, D); float c2 = max(dot(q, q) - b * b, 0.); float c = sqrt(c2 + .0016);
    float g = (1.5708 + atan(b / c)) / c;                       // brilho em volta da lente
    // feixe: ponto do raio mais perto do eixo do farol
    vec3 w = -q; float dd = dot(D, uFarolD), den = max(1. - dd * dd, 1e-3); float tv = (dd * dot(uFarolD, w) - dot(D, w)) / den; float ta = (dot(uFarolD, w) - dd * dot(D, w)) / den;
    vec3 pe = uCam + D * max(tv, 0.), pa = uFarolP[i] + uFarolD * max(ta, 0.); float al = max(ta, 0.); float r = .05 + al * .16; float dl = length(pe - pa) / r;
    float feixe = exp(-dl * dl * 1.4) * step(0., tv) * smoothstep(0., .15, al) / (.35 + al * al * .5) / r * .16;
    s += uFarolC * (g * .010 + feixe * .06);
  }
  saida = vec4(s * uNevoa.x, 0.);
}
`;

export const fragSoma = /* glsl */ `
precision highp float; precision highp int; in vec2 vT; uniform sampler2D uTex; uniform float uPeso; out vec4 saida;
${saoGLSL}
// soma em escala comprimida (e desfaz no fim): bordas de luz forte ficam lisas, sem pontos cintilando
void main() { vec4 c = texture(uTex, vT); vec3 x = min(sao(c.rgb), vec3(60.)); saida = vec4(x / (1. + max(x.r, max(x.g, x.b)) * ${JOELHO}), sao(c.a)) * uPeso; }
`;
export const fragDesfaz = /* glsl */ `
precision highp float; in vec2 vT; uniform sampler2D uTex; out vec4 saida;
void main() { vec4 c = texture(uTex, vT); saida = vec4(c.rgb / max(1. - max(c.r, max(c.g, c.b)) * ${JOELHO}, .02), c.a); }
`;

export const fragBloomBaixa = /* glsl */ `
precision highp float; in vec2 vT; uniform sampler2D uTex; uniform vec2 uPx; uniform float uLim; out vec4 saida;
vec3 f(vec2 o) { return texture(uTex, vT + o * uPx).rgb; }
void main() {
  vec3 c = f(vec2(0.)) * .125 + (f(vec2(-2., -2.)) + f(vec2(2., -2.)) + f(vec2(-2., 2.)) + f(vec2(2.))) * .03125 + (f(vec2(0., -2.)) + f(vec2(0., 2.)) + f(vec2(-2., 0.)) + f(vec2(2., 0.))) * .0625 + (f(vec2(-1.)) + f(vec2(1., -1.)) + f(vec2(-1., 1.)) + f(vec2(1.))) * .125;
  if (uLim > 0.) { float l = max(c.r, max(c.g, c.b)); c *= smoothstep(uLim * .5, uLim * 2., l); }
  saida = vec4(c, 1.);
}
`;
export const fragBloomSobe = /* glsl */ `
precision highp float; in vec2 vT; uniform sampler2D uTex; uniform vec2 uPx; uniform float uPeso; out vec4 saida;
vec3 f(vec2 o) { return texture(uTex, vT + o * uPx).rgb; }
void main() { vec3 c = f(vec2(0.)) * .25 + (f(vec2(-1., 0.)) + f(vec2(1., 0.)) + f(vec2(0., -1.)) + f(vec2(0., 1.))) * .125 + (f(vec2(-1.)) + f(vec2(1.)) + f(vec2(-1., 1.)) + f(vec2(1., -1.))) * .0625; saida = vec4(c * uPeso, 0.); }
`;

/** Risco anamórfico: só as luzes muito fortes, esticadas na horizontal. */
export const fragRisco = /* glsl */ `
precision highp float; in vec2 vT; uniform sampler2D uTex; uniform vec2 uPx; uniform float uLim; out vec4 saida;
void main() {
  vec3 s = vec3(0.); float p = 0.;
  for (int i = -4; i <= 4; i++) { float w = exp(-float(i * i) * .11); vec3 c = texture(uTex, vT + vec2(float(i) * uPx.x, 0.)).rgb; if (uLim > 0.) c *= smoothstep(uLim, uLim * 2.5, max(c.r, max(c.g, c.b))); s += c * w; p += w; }
  saida = vec4(s / p, 1.);
}
`;

/** Curva de filme (AgX), vinheta, grão e saída sRGB. O grão também evita faixas nos degradês escuros. */
export const fragFinal = /* glsl */ `
precision highp float; in vec2 vT; uniform sampler2D uTex, uBloom, uRisco; uniform float uRiscoK; uniform vec4 uPar; uniform vec4 uGrao; uniform vec2 uTam; out vec4 saida;
float h(vec2 p, float s) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973) + s * .0137); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 agx(vec3 v) {
  const mat3 a = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
  const mat3 b = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116);
  v = a * v; v = clamp(log2(max(v, 1e-10)), -12.47393, 4.026069); v = (v + 12.47393) / 16.5;
  vec3 x2 = v * v, x4 = x2 * x2;
  v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232;
  // contraste e saturação de comercial automotivo
  float l = dot(v, vec3(.2126, .7152, .0722)); v = pow(max(v, 0.), vec3(1.22)); v = l + (v - l) * 1.18;
  v = b * v; return pow(max(v, 0.), vec3(2.2));
}
void main() {
  vec3 c = texture(uTex, vT).rgb; c += texture(uBloom, vT).rgb * uPar.y; if (uRiscoK > 0.) c += texture(uRisco, vT).rgb * vec3(.55, .78, 1.15) * uRiscoK;
  vec2 d = (vT - .5) * vec2(uTam.x / uTam.y * 1.35, 1.); c *= 1. - uPar.z * smoothstep(.18, .75, dot(d, d) * 1.6);
  c = agx(c * uPar.x); c = mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  c = (c - .5) * uPar.w + .5;
  vec2 p = gl_FragCoord.xy; float g = h(p, uGrao.y) + h(p + 17.3, uGrao.y + 3.) - 1.; float lum = dot(c, vec3(.333));
  c += g * (uGrao.x * (.35 + 1.1 * smoothstep(0., .3, lum) * (1. - .6 * lum)) + .0028);
  saida = vec4(clamp(c, 0., 1.), 1.);
}
`;
