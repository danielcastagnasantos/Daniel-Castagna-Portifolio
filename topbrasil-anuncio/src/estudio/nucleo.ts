/**
 * Núcleo do estúdio: monta as passadas de render e integra subquadros.
 *
 * Um quadro final é a média de K subquadros. Cada subquadro usa um instante
 * diferente dentro do obturador (motion blur), um ponto diferente da lente
 * (profundidade de campo), um deslocamento de subpixel (antisserrilhado) e uma
 * microinclinação do piso (brilho acetinado). Nada disso é filtro aplicado
 * depois: é o mesmo princípio de uma câmera real.
 */
import { CENTRO } from "../cenas/juntos";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { fragmentoLuzPiso, fragmentoPiso, fragmentoVeiculo, MAX_LINHA, MAX_LUZES, verticePiso, verticeVeiculo } from "./glsl";
import { OBTURADOR } from "./tipos";
import { fragFundo, fragLinha, fragNevoa, fragDesfaz, fragSoma, fragFinal, fragBloomBaixa, fragBloomSobe, fragRisco, vertTela, vertLinha } from "./pos";
import type { Cena, EstadoCena, Luz, V3 } from "./tipos";

export type NomeVeiculo = "bike" | "moto" | "carro" | "caminhao";

type Roda = { centro: V3; raio: number; larg: number; aro: number; ordem: number };
export type DadosModelo = { rodas: Record<string, Roda>; limites: [V3, V3]; piso: [number, number, number, number]; farois: Record<string, [V3, V3]> };
type Modelo = {
  raiz: THREE.Group;
  /** versão leve, usada só no reflexo do piso */
  espelho: THREE.Group;
  lentes: THREE.Group;
  rodas: Record<string, THREE.Object3D[]>;
  dados: DadosModelo;
  mats: THREE.RawShaderMaterial[];
  ocl: THREE.Texture | null;
};

const v3 = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

/** Sequência de baixa discrepância: distribui bem os subquadros mesmo com poucos. */
const r2 = (i: number, d: number) => {
  const g = 1.2207440846057596;
  return (0.5 + (i + 1) / Math.pow(g, d + 1)) % 1;
};

/** Painel preto atrás da grade do sedã, no lugar do radiador: sem ele, a luz atravessaria o cofre vazio do modelo. */
const fundoDaGrade = () => {
  const zs = [-0.5, -0.44, -0.36, -0.28, -0.2, -0.12, 0, 0.12, 0.2, 0.28, 0.36, 0.44, 0.5], xs: Record<string, number> = { 0: 2.494, 0.12: 2.491, 0.2: 2.487, 0.28: 2.477, 0.36: 2.472, 0.44: 2.455, 0.5: 2.435 };
  const pos: number[] = [], idx: number[] = [], rep = (v: number[]) => new THREE.Float32BufferAttribute(zs.flatMap(() => [...v, ...v]), v.length);
  zs.forEach((z, i) => { const x = xs[Math.abs(z)] - 0.05; pos.push(x, 0.48, z, x, 0.77, z); if (i) idx.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2 - 1, i * 2 + 1, i * 2); });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", rep([1, 0, 0]));
  g.setAttribute("_cor", rep([0.07, 0.07, 0.072, 0]));
  g.setAttribute("_mat", rep([0.9, 0, 0, 0]));
  g.setAttribute("_vis", rep([0.5, 0.5, 0.5, 0.05]));
  g.setIndex(idx);
  g.computeBoundingSphere();
  return g;
};

export class Estudio {
  readonly gl: THREE.WebGLRenderer;
  private modelos = new Map<string, Modelo>();
  private carga = new Map<string, Promise<void>>();
  private cVeic = new THREE.Scene();
  private cLente = new THREE.Scene();
  private cEspelho = new THREE.Scene();
  private cPiso = new THREE.Scene();
  private cLinha = new THREE.Scene();
  private cTela = new THREE.Scene();
  private tela: THREE.Mesh;
  private cam = new THREE.PerspectiveCamera(30, 9 / 16, 0.05, 80);
  private camTela = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private u: Record<string, THREE.IUniform>;
  private mPiso: THREE.RawShaderMaterial;
  private mLinha: THREE.RawShaderMaterial;
  private linha: THREE.Mesh;
  private mTela: Record<string, THREE.RawShaderMaterial>;
  private rt: Record<string, THREE.WebGLRenderTarget> = {};
  private tam = "";
  private leves: Modelo[] = [];
  private inv = new THREE.Matrix4();

  constructor(gl: THREE.WebGLRenderer) {
    this.gl = gl;
    gl.autoClear = false;
    const arr = (n: number, f: () => unknown) => Array.from({ length: n }, f);
    this.u = {
      uCam: { value: new THREE.Vector3() },
      uNL: { value: 0 },
      lP: { value: arr(MAX_LUZES, () => new THREE.Vector3()) },
      lU: { value: arr(MAX_LUZES, () => new THREE.Vector3(1, 0, 0)) },
      lV: { value: arr(MAX_LUZES, () => new THREE.Vector3(0, 0, 1)) },
      lN: { value: arr(MAX_LUZES, () => new THREE.Vector3(0, -1, 0)) },
      lS: { value: arr(MAX_LUZES, () => new THREE.Vector4(1, 1, 0.1, 0)) },
      lC: { value: arr(MAX_LUZES, () => new THREE.Vector3()) },
      uAmb: { value: new THREE.Vector3() },
      uEspelho: { value: new THREE.Vector4(0, 1, 0, 0) },
      uNS: { value: 0 },
      sP: { value: arr(MAX_LINHA, () => new THREE.Vector4()) },
      uLinhaCor: { value: new THREE.Vector3() },
      uLinhaE: { value: new THREE.Vector4() },
      uLinhaPiso: { value: 1 },
      uLinhaS: { value: 2 },
      uFarolP: { value: [new THREE.Vector3(0, -50, 0), new THREE.Vector3(0, -50, 0)] },
      uFarolC: { value: new THREE.Vector3() },
      uFarolD: { value: new THREE.Vector3(1, -0.05, 0) },
      uArea: { value: new THREE.Vector4(0, 0, 40, 40) },
      uPiso: { value: new THREE.Vector4(0.05, 0.3, 0.03, 9) },
      uCentro: { value: new THREE.Vector2() },
      uOcl: { value: arr(4, () => null) },
      uOclArea: { value: arr(4, () => new THREE.Vector4(0, 0, 1, 1)) },
      uOclPos: { value: arr(4, () => new THREE.Vector4(0, 0, 1, 0)) },
      uOclEsc: { value: [1, 1, 1, 1] },
      uOclK: { value: [1, 1, 1, 1] },
      uForca: { value: 1 },
      uSome: { value: 0.9 },
      uVaza: { value: 0 },
      uNV: { value: 0 },
      uFundo: { value: arr(3, () => new THREE.Vector4()) },
      uFundoCor: { value: arr(3, () => new THREE.Vector3()) },
    };

    const quad = new THREE.PlaneGeometry(2, 2);
    this.mPiso = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, vertexShader: verticePiso, fragmentShader: fragmentoPiso, side: THREE.DoubleSide, depthFunc: THREE.LessEqualDepth,
      depthWrite: false, // a linha de luz apoiada no chão não pode ser cortada ao meio por ele
      uniforms: { ...this.u, uPisoR: { value: null }, uPisoD: { value: null }, uEspTex: { value: null }, uPxT: { value: new THREE.Vector2() } },
    });
    const chao = new THREE.Mesh(quad, this.mPiso);
    chao.frustumCulled = false;
    this.cPiso.add(chao);

    this.mLinha = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3,
      vertexShader: vertLinha,
      fragmentShader: fragLinha,
      uniforms: { ...this.u, uEsp: { value: 0.012 } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.CustomBlending,
      blendEquation: THREE.MaxEquation, // onde a fita cruza com ela mesma, a luz não soma
    });
    this.linha = new THREE.Mesh(new THREE.BufferGeometry(), this.mLinha);
    this.linha.frustumCulled = false;
    this.cLinha.add(this.linha);

    const tela = (frag: string, uniforms: Record<string, THREE.IUniform>, extra: Partial<THREE.ShaderMaterialParameters> = {}) =>
      new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vertTela, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, ...extra });
    const soma: Partial<THREE.ShaderMaterialParameters> = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor };
    this.mTela = {
      fundo: tela(fragFundo, { ...this.u, uInv: { value: new THREE.Matrix4() } }, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneMinusDstAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }),
      luzPiso: tela(fragmentoLuzPiso, { ...this.u, uInv: { value: new THREE.Matrix4() } }),
      nevoa: tela(fragNevoa, { ...this.u, uInv: { value: new THREE.Matrix4() }, uNevoa: { value: new THREE.Vector4() } }, soma),
      soma: tela(fragSoma, { uTex: { value: null }, uPeso: { value: 1 } }, soma),
      desfaz: tela(fragDesfaz, { uTex: { value: null } }),
      baixa: tela(fragBloomBaixa, { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uLim: { value: 0 } }),
      sobe: tela(fragBloomSobe, { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uPeso: { value: 1 } }, soma),
      risco: tela(fragRisco, { uTex: { value: null }, uPx: { value: new THREE.Vector2() }, uLim: { value: 0 } }),
      final: tela(fragFinal, { uTex: { value: null }, uBloom: { value: null }, uRisco: { value: null }, uRiscoK: { value: 0 }, uPar: { value: new THREE.Vector4() }, uGrao: { value: new THREE.Vector4() }, uTam: { value: new THREE.Vector2() } }),
    };
    this.tela = new THREE.Mesh(quad, this.mTela.soma);
    this.tela.frustumCulled = false;
    this.cTela.add(this.tela);
  }

  /** Carrega um modelo preparado (public/modelos). */
  carregar(nome: string, url: string): Promise<void> {
    const antes = this.carga.get(nome);
    if (antes) return antes;
    const p = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url).then(async (g) => {
      const dados = g.scene.userData as DadosModelo;
      const mats = new Map<string, THREE.RawShaderMaterial>();
      const rodas: Modelo["rodas"] = {};
      const raiz = new THREE.Group(), espelho = new THREE.Group(), lentes = new THREE.Group();
      const textura = async (i: number, mip: boolean) => {
        const t = (await g.parser.getDependency("texture", i)) as THREE.Texture;
        t.flipY = false;
        t.colorSpace = THREE.NoColorSpace;
        t.premultiplyAlpha = false;
        t.wrapS = t.wrapT = mip ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
        t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
        t.generateMipmaps = mip;
        t.needsUpdate = true;
        return t;
      };
      const nTex = (g.parser.json.textures as unknown[] | undefined)?.length ?? 0;
      const ocl = nTex > 0 ? await textura(0, false) : null;
      const mapa = nTex > 1 ? await textura(1, true) : null;
      for (const o of [...g.scene.children]) {
        const malha = o as THREE.Mesh;
        const grupo = /^(corpo|lente|roda_[A-Z]+)/.exec(o.name)?.[1] ?? "corpo";
        const ehEspelho = !!o.userData.reflexo;
        const lente = grupo === "lente", qual = grupo.startsWith("roda_") ? grupo.slice(5) : "";
        let m = mats.get(grupo);
        if (!m) {
          const defs: Record<string, number> = {};
          if (lente) defs.LENTE = 1;
          if (qual) defs.PNEU = 1;
          if (mapa && malha.geometry.getAttribute("uv")) defs.COM_MAPA = 1;
          m = new THREE.RawShaderMaterial({
            glslVersion: THREE.GLSL3,
            vertexShader: verticeVeiculo,
            fragmentShader: fragmentoVeiculo,
            defines: defs,
            uniforms: {
              ...this.u,
              uTinta: { value: new THREE.Vector3(0.05, 0.05, 0.055) },
              uTintaB: { value: new THREE.Vector3(0.05, 0.05, 0.055) },
              uTintaMat: { value: new THREE.Vector4(0.4, 1, 1, 0) },
              uGrupo: { value: Array.from({ length: 6 }, () => new THREE.Vector3()) },
              uVarre: { value: new THREE.Vector4() },
              uOnda: { value: new THREE.Vector4() },
              uGiro: { value: new THREE.Vector2(1, 0) },
              uPneu: { value: new THREE.Vector3(0.2, 0.36, 0.12) },
              uMapa: { value: mapa },
            },
            side: THREE.DoubleSide,
          });
          if (lente) {
            m.transparent = true;
            m.depthWrite = false;
            m.blending = THREE.CustomBlending;
            m.blendSrc = THREE.OneFactor;
            m.blendDst = THREE.OneMinusSrcAlphaFactor;
            m.blendSrcAlpha = THREE.ZeroFactor;
            m.blendDstAlpha = THREE.OneFactor;
          }
          if (qual) {
            const r = dados.rodas[qual];
            (m.uniforms.uPneu.value as THREE.Vector3).set(r.aro, r.raio, r.larg / 2);
          }
          mats.set(grupo, m);
        }
        malha.material = m;
        const e = o.userData.esfera as [number, number, number, number] | undefined;
        if (e) malha.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(e[0], e[1], e[2]), e[3]);
        malha.frustumCulled = !ehEspelho && !!e;
        if (qual) (rodas[qual] ??= []).push(o);
        (ehEspelho ? espelho : lente ? lentes : raiz).add(o);
      }
      if (nome === "carro") for (const g of [raiz, espelho]) g.add(new THREE.Mesh(fundoDaGrade(), mats.get("corpo")));
      this.modelos.set(nome, { raiz, espelho, lentes, rodas, dados, mats: [...mats.values()], ocl });
      this.cVeic.add(raiz);
      this.cEspelho.add(espelho);
      this.cLente.add(lentes);
    });
    this.carga.set(nome, p);
    return p;
  }

  dadosDe(nome: string) {
    return this.modelos.get(nome)?.dados;
  }

  private alvos(w: number, h: number) {
    if (this.tam === `${w}x${h}`) return;
    Object.values(this.rt).forEach((r) => r.dispose());
    const novo = (x: number, y: number, depth: boolean, tipo: THREE.TextureDataType = THREE.HalfFloatType) =>
      new THREE.WebGLRenderTarget(Math.max(1, Math.round(x)), Math.max(1, Math.round(y)), { type: tipo, depthBuffer: depth, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
    this.rt = { sub: novo(w, h, true), acc: novo(w, h, false), esp: novo(w / 2, h / 2, true) };
    this.rt.piso = new THREE.WebGLRenderTarget(Math.round(w / 2), Math.round(h / 2), { count: 2, type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
    let x = w, y = h;
    for (let i = 0; i < 6; i++) {
      x /= 2; y /= 2;
      this.rt["b" + i] = novo(x, y, false);
    }
    this.rt.r0 = novo(w / 4, h / 4, false);
    this.rt.r1 = novo(w / 4, h / 4, false);
    this.tam = `${w}x${h}`;
  }

  private passar(m: THREE.RawShaderMaterial, alvo: THREE.WebGLRenderTarget | null, limpar = false) {
    this.tela.material = m;
    this.gl.setRenderTarget(alvo);
    if (limpar) this.gl.clear(true, false, false);
    this.gl.render(this.cTela, this.camTela);
  }

  private aplicarLuzes(luzes: Luz[]) {
    const u = this.u;
    let n = 0;
    for (const l of luzes) {
      if (l.int <= 0 || n >= MAX_LUZES) continue;
      const p = v3(l.pos);
      const dir = v3(l.alvo).sub(p).normalize();
      const ref = Math.abs(dir.y) > 0.98 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      const eu = new THREE.Vector3().crossVectors(ref, dir).normalize();
      if (l.giro) eu.applyAxisAngle(dir, l.giro);
      const ev = new THREE.Vector3().crossVectors(dir, eu).normalize();
      (u.lP.value as THREE.Vector3[])[n].copy(p);
      (u.lU.value as THREE.Vector3[])[n].copy(eu);
      (u.lV.value as THREE.Vector3[])[n].copy(ev);
      (u.lN.value as THREE.Vector3[])[n].copy(dir);
      (u.lS.value as THREE.Vector4[])[n].set(l.larg / 2, l.alt / 2, l.borda ?? 0.06, l.grad ?? 0);
      const c = l.cor ?? [1, 1, 1];
      (u.lC.value as THREE.Vector3[])[n].set(c[0] * l.int, c[1] * l.int, c[2] * l.int);
      n++;
    }
    u.uNL.value = n;
  }

  /** `sorte` (0 a 1) decide, subquadro a subquadro, entre a malha completa e a leve: a troca vira uma fusão, sem salto. */
  private aplicarVeiculos(e: EstadoCena, sorte: number) {
    let nv = 0;
    this.leves.length = 0;
    for (const [nome, m] of this.modelos) {
      const s = e.veiculos[nome as NomeVeiculo];
      m.raiz.visible = m.lentes.visible = m.espelho.visible = !!s;
      if (!s) continue;
      if ((s.leve ?? 0) > sorte) { m.raiz.visible = false; this.leves.push(m); }
      for (const g of [m.raiz, m.lentes, m.espelho]) {
        g.position.set(s.x ?? 0, s.y ?? 0, s.z ?? 0);
        g.rotation.set(0, s.rot ?? 0, 0);
        g.scale.setScalar(s.escala ?? 1);
      }
      for (const [r, os] of Object.entries(m.rodas)) {
        // a roda é igual a cada 1/ordem de volta: girar só dentro desse passo mantém a sombra do para-lama no lugar
        const passo = (2 * Math.PI) / (m.dados.rodas[r]?.ordem || 1);
        const a = (s.giroRodas ?? 0) % passo;
        for (const o of os) o.rotation.z = -a;
      }
      for (const g of [m.raiz, m.lentes, m.espelho]) g.updateMatrixWorld(true);
      for (const mt of m.mats) {
        const u = mt.uniforms;
        const c = s.tinta ?? [0.045, 0.047, 0.052];
        const b = s.tintaBorda ?? c;
        (u.uTinta.value as THREE.Vector3).set(...c);
        (u.uTintaB.value as THREE.Vector3).set(...b);
        (u.uTintaMat.value as THREE.Vector4).set(...(s.tintaMat ?? [0.38, 1, 1, 0.4]));
        (u.uGrupo.value as THREE.Vector3[]).forEach((g, i) => g.set(...((s.grupos?.[i] ?? [0, 0, 0]) as V3)));
        (u.uVarre.value as THREE.Vector4).set(...(s.varre ?? [0, 0, 0, 0]));
        (u.uOnda.value as THREE.Vector4).set(...((s.onda ? [...s.onda, 1] : [0, 0, 0, 0]) as [number, number, number, number]));
        (u.uGiro.value as THREE.Vector2).set(Math.cos(s.rot ?? 0), Math.sin(s.rot ?? 0));
      }
      if (nv < 4 && m.ocl) {
        const p = m.dados.piso, es = s.escala ?? 1, a = s.rot ?? 0;
        (this.u.uOcl.value as (THREE.Texture | null)[])[nv] = m.ocl;
        (this.u.uOclArea.value as THREE.Vector4[])[nv].set(p[0], p[2], 1 / (p[1] - p[0]), 1 / (p[3] - p[2]));
        (this.u.uOclPos.value as THREE.Vector4[])[nv].set(s.x ?? 0, s.z ?? 0, Math.cos(a), Math.sin(a));
        (this.u.uOclEsc.value as number[])[nv] = es;
        (this.u.uOclK.value as number[])[nv] = s.sombra ?? 1;
        nv++;
      }
    }
    for (let i = nv; i < 4; i++) (this.u.uOcl.value as (THREE.Texture | null)[])[i] = (this.u.uOcl.value as (THREE.Texture | null)[])[0];
    this.u.uNV.value = nv;
  }

  private aplicarLinha(e: EstadoCena): boolean {
    const L = e.linha, u = this.u;
    // luz emitida pela linha: poucos segmentos bastam para reflexo e difusa
    const G = L?.guia ?? L?.pontos ?? [];
    const n = Math.min(MAX_LINHA, G.length);
    u.uNS.value = n;
    if (!L || n < 2) return false;
    const passo = (G.length - 1) / (n - 1);
    for (let i = 0; i < n; i++) {
      const k = i * passo, a = Math.floor(k), f = k - a, p = G[a], q = G[Math.min(a + 1, G.length - 1)];
      (u.sP.value as THREE.Vector4[])[i].set(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, p[2] + (q[2] - p[2]) * f, p[3] + (q[3] - p[3]) * f);
    }
    (u.uLinhaCor.value as THREE.Vector3).set(...L.cor);
    const cx = new THREE.Box3().setFromPoints((u.sP.value as THREE.Vector4[]).slice(0, n).filter((p) => p.w > 0).map((p) => new THREE.Vector3(p.x, p.y, p.z)));
    const ce = cx.getCenter(new THREE.Vector3()), re = cx.isEmpty() ? 0 : cx.getSize(new THREE.Vector3()).length() / 2;
    (u.uLinhaE.value as THREE.Vector4).set(ce.x, ce.y, ce.z, re);
    u.uLinhaPiso.value = L.piso ?? 1;
    u.uLinhaS.value = L.quinas ? 1 : 2;
    this.mLinha.uniforms.uEsp.value = L.espessura ?? 0.012;
    // fita voltada para a câmera, com a intensidade por vértice; nas quinas ela se divide e um disco faz a junção
    const Q = L.pontos, N = Q.length, pos: number[] = [], dir: number[] = [], lado: number[] = [], idx: number[] = [];
    const longe = (a: number, b: number) => Math.hypot(Q[a][0] - Q[b][0], Q[a][1] - Q[b][1], Q[a][2] - Q[b][2]) > 1e-5;
    const vivo = (i: number) => i >= 0 && i < N - 1 && Q[i][3] + Q[i + 1][3] > 0 && longe(i, i + 1);
    const rumo = (a: number, b: number) => { const d = [Q[b][0] - Q[a][0], Q[b][1] - Q[a][1], Q[b][2] - Q[a][2]], m = Math.hypot(d[0], d[1], d[2]) || 1; return d.map((v) => v / m); };
    const vertice = (i: number, d: number[], x: number, y = 0) => { pos.push(Q[i][0], Q[i][1], Q[i][2]); dir.push(d[0], d[1], d[2]); lado.push(x, y, Q[i][3]); return lado.length / 3 - 1; };
    const par = (i: number, d: number[]) => { vertice(i, d, -1); return vertice(i, d, 1) - 1; };
    // cada traço tem começo e fim; quando os dois coincidem, a emenda usa a direção do outro lado
    for (let a = 0; a < N; a++) {
      let b = a, antes = -1;
      while (vivo(b)) b++;
      const fecha = b - a > 2 && !longe(a, b);
      for (let i = a; i <= b && b > a; i++) {
        const chega = i > a ? rumo(i - 1, i) : fecha ? rumo(b - 1, b) : rumo(i, i + 1), sai = i < b ? rumo(i, i + 1) : fecha ? rumo(a, a + 1) : chega;
        const quina = chega[0] * sai[0] + chega[1] * sai[1] + chega[2] * sai[2] < 0.97, meio = chega.map((v, k) => v + sai[k]);
        const fim = par(i, quina ? chega : meio);
        if (antes >= 0) idx.push(antes, antes + 1, fim, antes + 1, fim + 1, fim);
        antes = quina ? par(i, sai) : fim;
        if (quina && i < b) { const o = [vertice(i, [0, 0, 0], -1, -1), vertice(i, [0, 0, 0], 1, -1), vertice(i, [0, 0, 0], -1, 1), vertice(i, [0, 0, 0], 1, 1)]; idx.push(o[0], o[1], o[2], o[1], o[3], o[2]); }
      }
      a = b;
    }
    this.linha.geometry.dispose();
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("dir", new THREE.Float32BufferAttribute(dir, 3));
    g.setAttribute("lado", new THREE.Float32BufferAttribute(lado, 3));
    g.setIndex(idx);
    this.linha.geometry = g;
    return true;
  }

  private usarLinha(ligada: boolean) {
    const todos = [this.mTela.luzPiso, ...[...this.modelos.values()].flatMap((m) => m.mats)];
    for (const m of todos) {
      const tem = m.defines && "COM_LINHA" in m.defines;
      if (ligada === !!tem) continue;
      m.defines = { ...(m.defines ?? {}) };
      if (ligada) m.defines.COM_LINHA = 1;
      else delete m.defines.COM_LINHA;
      m.needsUpdate = true;
    }
  }

  private aplicarFundo(e: EstadoCena) {
    for (let i = 0; i < 3; i++) {
      const f = e.fundo?.[i];
      (this.u.uFundo.value as THREE.Vector4[])[i].set(f?.pos[0] ?? 0, f?.pos[1] ?? 0, f?.pos[2] ?? 0, f?.raio ?? 0);
      (this.u.uFundoCor.value as THREE.Vector3[])[i].set(...(f?.cor ?? ([0, 0, 0] as V3)));
    }
  }

  private aplicarFarol(e: EstadoCena) {
    const u = this.u, fa = e.farol;
    for (let i = 0; i < 2; i++) (u.uFarolP.value as THREE.Vector3[])[i].set(...(fa?.pos[i] ?? ([0, -50, 0] as V3)));
    (u.uFarolC.value as THREE.Vector3).set(...(fa?.cor ?? ([0, 0, 0] as V3)));
    (u.uFarolD.value as THREE.Vector3).set(...(fa?.dir ?? ([1, -0.06, 0] as V3))).normalize();
  }

  /** Lente fina com deslocamento (como uma tilt-shift): (lx, ly) é o ponto da abertura, (jx, jy) o do pixel. */
  private mirar(c: EstadoCena["camera"], w: number, h: number, lx = 0, ly = 0, jx = 0, jy = 0) {
    const cam = this.cam, olho = v3(c.pos), dir = v3(c.alvo).sub(olho), foco = c.foco ?? dir.length();
    dir.normalize();
    const px = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
    if (c.giro) px.applyAxisAngle(dir, c.giro);
    const py = new THREE.Vector3().crossVectors(px, dir).normalize();
    cam.position.copy(olho).addScaledVector(px, lx).addScaledVector(py, ly);
    cam.matrixAutoUpdate = false;
    cam.matrixWorldAutoUpdate = false;
    cam.matrix.makeBasis(px, py, dir.clone().negate()).setPosition(cam.position);
    cam.matrixWorld.copy(cam.matrix);
    cam.matrixWorldInverse.copy(cam.matrix).invert();
    const near = c.perto ?? 0.05, far = 90, mh = Math.tan((c.fov * Math.PI) / 360) * near, mw = (mh * w) / h, fx = near / foco;
    const ox = (jx * 2 * mw) / w + (c.desloc?.[0] ?? 0) * 2 * mw, oy = (jy * 2 * mh) / h + (c.desloc?.[1] ?? 0) * 2 * mh;
    cam.projectionMatrix.makePerspective(-mw - lx * fx + ox, mw - lx * fx + ox, mh - ly * fx + oy, -mh - ly * fx + oy, near, far, cam.coordinateSystem, cam.reversedDepth);
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  }

  /** Desenha primeiro o que está mais perto: o que fica escondido nem chega a ser iluminado. */
  private ordenar() {
    const q = new THREE.Vector3();
    for (const m of this.modelos.values()) {
      if (!m.raiz.visible && !m.espelho.visible) continue;
      for (const g of [m.raiz, m.espelho]) for (const o of g.children) {
        const b = (o as THREE.Mesh).geometry.boundingSphere;
        if (b) o.renderOrder = q.copy(b.center).applyMatrix4(o.matrixWorld).distanceTo(this.cam.position) - b.radius;
      }
    }
  }

  /** Renderiza um quadro da cena no instante t (segundos). */
  quadro(cena: Cena, t: number, op: { w: number; h: number; amostras: number; obturador?: number; semente?: number; destino?: THREE.WebGLRenderTarget | null }) {
    const { gl, u } = this;
    const { w, h } = op;
    this.alvos(w, h);
    // o obturador abre em t e fecha depois: assim nenhum quadro mistura os dois lados de um corte
    const obt = op.amostras <= 1 ? 0 : op.obturador ?? OBTURADOR;
    const base = cena(t + obt / 2);
    const K = Math.max(1, Math.round(op.amostras * (base.qualidade ?? 1)));
    gl.setClearColor(0x000000, 0);
    gl.setRenderTarget(this.rt.acc);
    gl.clear(true, false, false);
    const cam = this.cam;
    this.usarLinha(!!base.linha && base.linha.pontos.length > 1);

    for (let k = 0; k < K; k++) {
      const e = K === 1 ? base : cena(t + ((k + 0.5) / K) * obt);
      this.aplicarLuzes(e.luzes);
      this.aplicarVeiculos(e, r2(k, 5));
      const temLinha = this.aplicarLinha(e);
      const amb = e.ambiente ?? [0.004, 0.0042, 0.0048];
      (u.uAmb.value as THREE.Vector3).set(...amb);
      const pi = e.piso ?? {};
      (u.uPiso.value as THREE.Vector4).set(pi.f0 ?? 0.06, pi.rug ?? 0.28, pi.albedo ?? 0.022, pi.alcance ?? 11);
      u.uForca.value = pi.reflexo ?? 1;
      u.uSome.value = pi.some ?? 0.9;
      u.uVaza.value = pi.vaza ?? 0;
      (u.uCentro.value as THREE.Vector2).set(...(pi.centro ?? [0, 0]));
      (u.uArea.value as THREE.Vector4).set((pi.centro ?? [0, 0])[0], (pi.centro ?? [0, 0])[1], 40, 40);
      this.aplicarFundo(e);
      this.aplicarFarol(e);

      // câmera: lente fina + subpixel
      const ang = 2 * Math.PI * r2(k, 1), raio = Math.sqrt((k + 0.5) / K) * (e.camera.abertura ?? 0);
      if (K === 1) this.mirar(e.camera, w, h);
      else this.mirar(e.camera, w, h, Math.cos(ang) * raio, Math.sin(ang) * raio, r2(k, 0) - 0.5, r2(k, 2) - 0.5);
      if (k === 0) this.ordenar();
      const esp = u.uEspelho.value as THREE.Vector4, uc = u.uCam.value as THREE.Vector3;

      // 1. reflexo dos veículos no piso (meia resolução: o piso é acetinado)
      gl.setRenderTarget(this.rt.esp);
      gl.clear(true, true, false);
      if ((pi.reflexo ?? 1) > 0) {
        const rp = (pi.rug ?? 0.28) * (pi.espalha ?? 0.34), a2 = 2 * Math.PI * r2(k, 3), r3 = K === 1 ? 0 : Math.sqrt(r2(k, 4)) * rp;
        esp.set(Math.cos(a2) * r3, -1, Math.sin(a2) * r3, 0);
        uc.set(cam.position.x, -cam.position.y, cam.position.z);
        gl.render(this.cEspelho, cam);
        if (temLinha) gl.render(this.cLinha, cam);
      }
      // 2. luz do piso, só abaixo do horizonte
      esp.set(0, 1, 0, 0);
      uc.copy(cam.position);
      this.inv.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
      this.mTela.luzPiso.uniforms.uInv.value.copy(this.inv);
      const hor = new THREE.Vector3(cam.position.x - cam.matrix.elements[8], cam.position.y, cam.position.z - cam.matrix.elements[10]).project(cam), alvoP = this.rt.piso;
      const topo = Math.abs(cam.matrix.elements[9]) > 0.7 ? 1 : Math.min(1, Math.max(0, hor.y * 0.5 + 0.5 + 8 / h));
      alvoP.scissorTest = true;
      alvoP.scissor.set(0, 0, alvoP.width, Math.ceil(topo * alvoP.height));
      this.passar(this.mTela.luzPiso, alvoP);
      // 3. veículos (da frente para trás), piso, lentes e linha
      gl.setRenderTarget(this.rt.sub);
      gl.clear(true, true, false);
      gl.render(this.cVeic, cam);
      if (this.leves.length) {
        for (const m of this.modelos.values()) m.espelho.visible = this.leves.includes(m);
        gl.render(this.cEspelho, cam);
      }
      const mp = this.mPiso.uniforms;
      mp.uPisoR.value = alvoP.textures[0];
      mp.uPisoD.value = alvoP.textures[1];
      mp.uEspTex.value = this.rt.esp.texture;
      (mp.uPxT.value as THREE.Vector2).set(1 / w, 1 / h);
      gl.render(this.cPiso, cam);
      gl.render(this.cLente, cam);
      if (temLinha) gl.render(this.cLinha, cam);
      // 4. acumula
      this.mTela.soma.uniforms.uTex.value = this.rt.sub.texture;
      this.mTela.soma.uniforms.uPeso.value = 1 / K;
      this.passar(this.mTela.soma, this.rt.acc);
    }

    const luz = this.rt.sub;
    this.mTela.desfaz.uniforms.uTex.value = this.rt.acc.texture;
    this.passar(this.mTela.desfaz, luz, true);

    // fundo e névoa variam devagar: uma vez por quadro, com a câmera no centro do obturador
    this.mirar(base.camera, w, h);
    (u.uCam.value as THREE.Vector3).copy(cam.position);
    this.inv.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);
    if (base.fundo?.length) {
      this.aplicarFundo(base);
      this.mTela.fundo.uniforms.uInv.value.copy(this.inv);
      this.passar(this.mTela.fundo, luz);
    }
    if (base.nevoa && base.nevoa > 0 && base.farol) {
      this.aplicarFarol(base);
      const mn = this.mTela.nevoa.uniforms;
      mn.uInv.value.copy(this.inv);
      (mn.uNevoa.value as THREE.Vector4).set(base.nevoa, 0, 0, 0);
      this.passar(this.mTela.nevoa, luz);
    }

    // bloom em pirâmide
    const lente = base.lente ?? {};
    let fonte: THREE.Texture = luz.texture, fw = w, fh = h;
    const niveis = 6;
    for (let i = 0; i < niveis; i++) {
      const m = this.mTela.baixa.uniforms;
      m.uTex.value = fonte;
      (m.uPx.value as THREE.Vector2).set(1 / fw, 1 / fh);
      m.uLim.value = i === 0 ? lente.limiar ?? 0.9 : 0;
      this.passar(this.mTela.baixa, this.rt["b" + i], true);
      fonte = this.rt["b" + i].texture;
      fw = this.rt["b" + i].width; fh = this.rt["b" + i].height;
    }
    const risco = lente.risco ?? 0;
    if (risco > 0) {
      const m = this.mTela.risco.uniforms, lx = this.rt.r0.width;
      let de: THREE.Texture = this.rt.b1.texture;
      [1, 5, 22].forEach((passoPx, i) => {
        const alvo = i % 2 ? this.rt.r1 : this.rt.r0;
        m.uTex.value = de;
        (m.uPx.value as THREE.Vector2).set((passoPx * (w / 1080)) / lx, 0);
        m.uLim.value = i === 0 ? 1.6 : 0;
        this.passar(this.mTela.risco, alvo, true);
        de = alvo.texture;
      });
      this.mTela.final.uniforms.uRisco.value = de;
    }
    this.mTela.final.uniforms.uRiscoK.value = risco;
    for (let i = niveis - 1; i > 0; i--) {
      const m = this.mTela.sobe.uniforms;
      m.uTex.value = this.rt["b" + i].texture;
      (m.uPx.value as THREE.Vector2).set(1 / this.rt["b" + i].width, 1 / this.rt["b" + i].height);
      m.uPeso.value = lente.espalha ?? 0.85;
      this.passar(this.mTela.sobe, this.rt["b" + (i - 1)]);
    }
    const mf = this.mTela.final.uniforms;
    mf.uTex.value = luz.texture;
    mf.uBloom.value = this.rt.b0.texture;
    (mf.uPar.value as THREE.Vector4).set(base.exposicao ?? 1, lente.bloom ?? 0.06, lente.vinheta ?? 0.25, lente.contraste ?? 1);
    (mf.uGrao.value as THREE.Vector4).set(lente.grao ?? 0.012, op.semente ?? Math.round(t * 60), 0, 0);
    (mf.uTam.value as THREE.Vector2).set(w, h);
    this.passar(this.mTela.final, op.destino ?? null, true);
  }

  private aresta: { linhas: THREE.LineSegments[]; chao: THREE.Scene; anel: THREE.Line; preto: THREE.MeshBasicMaterial } | null = null;
  /** A mesma cena em malha: arestas do modelo, vistas pela mesma câmera do quadro final. */
  malha(cena: Cena, t: number, op: { w: number; h: number }) {
    const e = cena(t + OBTURADOR / 2), { gl, cam } = this;
    if (!this.aresta) {
      const traco = (cor: number, op: number) => new THREE.LineBasicMaterial({ color: cor, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending });
      const forte = traco(0xd9c0ff, 1), fraco = traco(0x8b4dff, 0.6), linhas: THREE.LineSegments[] = [];
      for (const m of this.modelos.values()) for (const g of [m.espelho]) {
        const malhas: THREE.Mesh[] = []; g.traverse((o) => { if ((o as THREE.Mesh).isMesh) malhas.push(o as THREE.Mesh); });
        for (const x of malhas) for (const [geo, mat] of [[new THREE.EdgesGeometry(x.geometry, 32), forte], [new THREE.WireframeGeometry(x.geometry), fraco]] as const) { const l = new THREE.LineSegments(geo, mat); l.layers.set(1); l.frustumCulled = false; x.add(l); linhas.push(l); }
      }
      // grade em trechos curtos, só em volta dos veículos e sumindo com a distância
      const chao = new THREE.Scene(), pos: number[] = [], cor: number[] = [], [cx, cz] = CENTRO, R = 9, base = new THREE.Color(0x8b4dff);
      const ponto = (x: number, z: number) => { const f = Math.max(0, 1 - Math.hypot(x, z) / R) ** 0.8; pos.push(cx + x, 0, cz + z); cor.push(base.r * f, base.g * f, base.b * f); };
      for (let i = -R; i <= R; i++) for (let j = -R; j < R; j += 0.5) { if (Math.hypot(i, j) >= R && Math.hypot(i, j + 0.5) >= R) continue; ponto(i, j); ponto(i, j + 0.5); ponto(j, i); ponto(j + 0.5, i); }
      const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); gg.setAttribute("color", new THREE.Float32BufferAttribute(cor, 3));
      const mg = traco(0xffffff, 1); mg.vertexColors = true; const grade = new THREE.LineSegments(gg, mg); grade.frustumCulled = false; chao.add(grade);
      const anel = new THREE.Line(new THREE.BufferGeometry(), traco(0xe3ccff, 1)); anel.frustumCulled = false; chao.add(anel);
      this.aresta = { linhas, chao, anel, preto: new THREE.MeshBasicMaterial({ color: 0x06030c, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 2 }) };
    }
    const a = this.aresta;
    this.aplicarVeiculos(e, 1); this.mirar(e.camera, op.w, op.h);
    if (e.linha) a.anel.geometry.setAttribute("position", new THREE.Float32BufferAttribute([0, 0.012, 0.024, 0.036, 0.048].flatMap((y) => e.linha!.pontos.flatMap((p) => [p[0], y, p[2]])), 3));
    gl.setRenderTarget(null); gl.setClearColor(0x050308, 1); gl.clear(true, true, false);
    gl.render(a.chao, cam);
    this.cEspelho.overrideMaterial = a.preto; cam.layers.set(0); gl.render(this.cEspelho, cam);
    this.cEspelho.overrideMaterial = null; cam.layers.set(1); gl.render(this.cEspelho, cam); cam.layers.set(0);
  }

  liberar() {
    Object.values(this.rt).forEach((r) => r.dispose());
    Object.values(this.mTela).forEach((m) => m.dispose());
    this.modelos.forEach((m) => m.mats.forEach((x) => x.dispose()));
  }
}
