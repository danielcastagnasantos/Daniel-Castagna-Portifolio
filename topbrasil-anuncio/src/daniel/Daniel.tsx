/** Anúncio do serviço de criação de vídeos do Daniel: o próprio vídeo é a prova do que ele vende. */
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import { Placa } from "../anuncio/Placa";
import { quadros } from "../tempo";
import { WhatsApp } from "../marca/WhatsApp";
import { CENA, CONTATO, dita, Frase, LILAS, txt } from "./base";
import { Celular } from "./Celular";
import { Contato } from "./Contato";
import { Etapas } from "./Etapas";
import { Facil } from "./Facil";
import { Feed } from "./Feed";
import { Vitrine } from "./Vitrine";

const de = (a: number, b: number) => ({ from: quadros(a), durationInFrames: quadros(b - a), premountFor: 20 });
const v2 = (f: number, p: number) => dita(f, p) - CENA.vitrine, v1 = (p: number) => dita(1, p) - CENA.impacto;

export const Daniel: React.FC<{ som?: boolean }> = ({ som = true }) => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Sequence name="1 O problema" {...de(0, CENA.impacto)}><Feed /></Sequence>
    <Sequence name="2 O que para o dedo" {...de(CENA.impacto, CENA.vitrine)}>
      <Placa plano="abre" placas pasta="placas" />
      <Frase tam={136} y={236} linhas={[[{ s: "Mas", t: v1(0) - 0.1 }, { s: "nesse aqui", t: v1(1) - 0.1 }], [{ s: "você parou.", t: v1(3), cor: LILAS }]]} />
    </Sequence>
    <Sequence name="3 A prova" {...de(CENA.vitrine, CENA.celular)}>
      <Vitrine />
      <Frase tam={128} y={206} sai={2.14} linhas={[[{ s: "Nenhum", t: v2(2, 1) - 0.1 }, { s: "desses", t: v2(2, 2) }], [{ s: "veículos foi", t: v2(2, 3) }], [{ s: "filmado.", t: v2(2, 5), cor: LILAS }]]} />
      <Frase tam={136} y={236} sai={3.98} linhas={[[{ s: "É tudo", t: v2(3, 0) }], [{ s: "animação 3D.", t: v2(3, 2), cor: LILAS }]]} />
    </Sequence>
    <Sequence name="4 A sua empresa" {...de(CENA.celular, CENA.facil)}><Celular /></Sequence>
    <Sequence name="5 Sem esforço" {...de(CENA.facil, CENA.etapas)}><Facil /></Sequence>
    <Sequence name="6 O que você recebe" {...de(CENA.etapas, CENA.contato)}><Etapas /></Sequence>
    <Sequence name="7 Contato" {...de(CENA.contato, CENA.total)}><Contato /></Sequence>
    {som && <Audio src={staticFile("audio/daniel-master.flac")} />}
  </AbsoluteFill>
);

const COSTURA = (dx: number) => [`${640 + dx}px 0`, `${470 + dx}px 1920px`];
/** Capa e imagem para o grupo: metade quadro final, metade malha. */
export const DanielCapa: React.FC = () => (
  <AbsoluteFill style={{ background: "#050505" }}>
    <Img src={staticFile("placas/vitrine/0066.png")} style={{ position: "absolute", width: 1080 }} />
    <AbsoluteFill style={{ clipPath: `polygon(${COSTURA(0)[0]}, 100% 0, 100% 100%, ${COSTURA(0)[1]})`, background: "#050308" }}>
      <Img src={staticFile("placas/malha-p/0066.png")} style={{ position: "absolute", width: 1080 }} />
      <Img src={staticFile("placas/malha-p/0066.png")} style={{ position: "absolute", width: 1080, filter: "blur(9px) brightness(1.7)", mixBlendMode: "screen", opacity: 0.8 }} />
    </AbsoluteFill>
    <AbsoluteFill style={{ clipPath: `polygon(${COSTURA(-3)[0]}, ${COSTURA(3)[0]}, ${COSTURA(3)[1]}, ${COSTURA(-3)[1]})`, background: "#EFE4FF" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #050505 0%, rgba(5,5,5,.94) 28%, rgba(5,5,5,0) 40%, rgba(5,5,5,0) 74%, rgba(5,5,5,.97) 81%)" }} />
    <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 214, textAlign: "center", fontSize: 124 }}>Seu cliente<br />passa direto pelo<br /><span style={{ color: LILAS }}>seu anúncio?</span></div>
    <div style={{ ...txt, position: "absolute", left: 0, right: 0, top: 1566, textAlign: "center", fontSize: 58, fontWeight: 500, letterSpacing: "-0.035em" }}>Anúncios em 3D para a sua empresa</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1650, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}><WhatsApp tam={82} /><span style={{ ...txt, fontSize: 92, letterSpacing: "-0.05em" }}>{CONTATO.whatsapp}</span></div>
  </AbsoluteFill>
);
