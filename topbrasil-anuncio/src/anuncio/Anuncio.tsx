import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { passo } from "../cenas/base";
import type { Props } from "../dados/anuncio";
import { fimDaFala, VERSOES } from "../dados/versoes";
import { CONEXAO, CORPO, inicioCorpo, quadros } from "../tempo";
import { Confianca } from "./Confianca";
import { Conversao, Passagem } from "./Conversao";
import { Placa } from "./Placa";
import { Legenda, Titulo, useTempo } from "./Titulo";
import { Promessa, Veiculos } from "./Veiculos";

/** a cena 5 começa quando o laranja cobre a tela, logo depois do impacto da trilha */
const ENTRA = 0.24;

/** Escurece o topo enquanto o título do gancho ainda está sobre a lataria clara. */
const Veu: React.FC<{ ate: number }> = ({ ate }) => {
  const t = useTempo();
  return ate > 0 ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.86) 0%, rgba(0,0,0,.72) 26%, rgba(0,0,0,0) 48%)", opacity: 1 - passo(t, ate, ate + 0.3) }} /> : null;
};

export const Anuncio: React.FC<Props> = (p) => {
  const v = VERSOES[p.versao], T0 = inicioCorpo(v), placa = { placas: p.placas, pasta: p.pasta };
  const fimConversao = v.total - T0 - CORPO.conversao;
  /** quando a frase do gancho atravessa o corte, quanto tempo ela ainda fica sobre a cena 2 */
  const sobra = Math.max(0, v.textos[v.textos.length - 1].sai - v.gancho);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Sequence name="01 Gancho" durationInFrames={quadros(v.gancho)} premountFor={30}>
        <Placa plano={v.plano} {...placa} />
      </Sequence>
      <Sequence name="02 Conexão" from={quadros(v.gancho)} durationInFrames={quadros(CONEXAO)} premountFor={30}>
        <Placa plano="detalhes" {...placa} />
        <Veu ate={sobra} />
        <Titulo {...v.conexao} />
      </Sequence>
      <Sequence name="01 Título" durationInFrames={quadros(v.gancho + sobra + 0.3)}>
        {v.textos.map((b, i) => <Titulo key={i} {...b} />)}
      </Sequence>
      {p.legendas && (
        <Sequence name="Legendas" durationInFrames={quadros(T0)}>
          {v.falas.map((f, i) => f && <Legenda key={i} fala={f} ate={Math.min(fimDaFala(p.versao, i) + 0.05, i === v.falas.length - 1 ? T0 - 0.42 : 99)} />)}
        </Sequence>
      )}
      <Sequence name="03 Veículos" from={quadros(T0)} durationInFrames={quadros(CORPO.juntos)} premountFor={30}>
        <Placa plano="rodas" {...placa} />
        <Veiculos />
      </Sequence>
      <Sequence name="04 Benefícios e confiança" from={quadros(T0 + CORPO.juntos)} durationInFrames={quadros(7.7)} premountFor={30}>
        <Placa plano="juntos" {...placa} />
        <Promessa />
        <Confianca aviso={p.aviso} />
        <Passagem />
      </Sequence>
      <Sequence name="05 Conversão" from={quadros(T0 + CORPO.conversao + ENTRA)} durationInFrames={quadros(fimConversao - ENTRA)} premountFor={30}>
        <Conversao consultora={p.consultora} cargo={p.cargo} telefone={p.telefone} chamada={p.chamada} fim={fimConversao - ENTRA} />
      </Sequence>
      {p.audio === "master" && <Audio src={staticFile(`audio/master-${p.versao}.flac`)} />}
      {p.audio === "pistas" && (["voz", "trilha", "efeitos"] as const).map((q) => <Audio key={q} name={q} src={staticFile(`audio/${q}-${p.versao}.flac`)} />)}
    </AbsoluteFill>
  );
};
