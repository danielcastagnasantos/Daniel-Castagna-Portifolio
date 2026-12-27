import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Personagem } from './characters/Personagem';
import { ATENDENTE, ENFERMEIRA, IVO, IVO_CASACO, MAE_IVO } from './config/personagens';
import { Antena, CasacoMao, ContratoG, ControleD, CrachaAjuda, Cupula, Dedo, Estouro, EtiquetaIvo, EtiquetaMae, EtiquetaPeito, Ficha, GotaOleo, Headset, Jorro, LagrimaOleo, Laudo, Leitor, Lenco, ListaFrases, ManchaOleo, Monitor, NarizFone, OrelhaFalante, Pino, Portinhola, TagGola, Tomada, Tubo, Van } from './props/Garantia';
/** Folha de modelos do EP13, para conferir desenho e leitura. */
export const FolhaEP13: React.FC = () => <AbsoluteFill style={{ background: '#CFE3E8' }}><svg viewBox="0 0 1920 1480" width={1920} height={1480}>
  <Personagem d={IVO} t={1} x={150} y={620} s={0.72} semPisca expr="susto" chapeu={<><Antena /><ManchaOleo t={0.4} /></>} />
  <Personagem d={IVO} t={1} x={390} y={620} s={0.72} semPisca expr="telefone" chapeu={<><Antena metal={1} luz={1} /><OrelhaFalante k={1} som={0.6} t={0.2} /></>} peito={<Portinhola abre={1} t={0} />} />
  <Personagem d={IVO} t={1} x={660} y={620} s={0.72} semPisca expr="vesgo" chapeu={<><Antena /><NarizFone toca={1} /></>} />
  <Personagem d={IVO_CASACO} t={1} x={890} y={620} s={0.72} semPisca expr="comovida" chapeu={<><Antena metal={1} luz={0.6} corLuz="#FFC36B" /><LagrimaOleo k={1} desce={0.5} /></>} peito={<EtiquetaIvo s={0.34} y={-60} v={1} rasgada />} />
  <Personagem d={MAE_IVO} t={1} x={1130} y={620} s={0.72} semPisca expr="calma" peito={<Lenco />} />
  <Personagem d={MAE_IVO} t={1} x={1360} y={620} s={0.72} semPisca expr="comovida" peito={<EtiquetaPeito />} />
  <Personagem d={ATENDENTE} t={1} x={1590} y={620} s={0.72} semPisca expr="vendedora" chapeu={<Headset luz={1} />} peito={<><TagGola /><CrachaAjuda x={-52} y={10} s={0.8} /></>} />
  <Personagem d={ENFERMEIRA} t={1} x={1810} y={620} s={0.72} semPisca expr="desespero" />
  <g transform="translate(40 660) scale(.62)"><EtiquetaIvo x={230} y={0} /><EtiquetaIvo x={720} y={0} rasgada v={1} /><EtiquetaMae x={1210} y={0} /><EtiquetaMae x={1700} y={0} risca={1} minha={1} /><ContratoG x={2190} y={300} /><Laudo x={2640} y={260} /></g>
  <g transform="translate(20 1060) scale(.5)"><Van x={520} y={760} porta={0} t={0.4} /><Van x={1600} y={760} porta={1} flip t={0.4} /></g>
  <g transform="translate(1240 1230) scale(.5)"><Monitor t={0}><Ficha modelo="MÃE" foto={<Personagem d={MAE_IVO} t={0} y={250} s={0.62} sombra={false} expr="calma" />} linhas={[['VENCIDA HÁ 20 ANOS', '#FFD93B'], ['NÃO LOCALIZADA', '#FF8A8A']]} /></Monitor></g>
  <g transform="translate(1700 1230) scale(.5)"><Monitor t={0}><ListaFrases t={1} marca={(i) => (i < 2 ? 0 : 9)} /></Monitor></g>
  <Tubo x={1080} y={1060} s={0.6} nivel={0.6} cor="#1A1524" claro="#8F88C4" nome="IVO" t={1} /><ControleD x={1120} y={1410} s={0.32} luz={1} /><Pino x={1000} y={1160} s={0.5} /><Leitor x={1000} y={1260} s={0.6} luz={1} /><GotaOleo x={1040} y={1360} s={1.4} />
  <Estouro x={1500} y={960} s={0.4} /><Dedo x={1580} y={1000} s={0.4} /><Tomada x={1180} y={1000} s={0.6} benjamim={1} /><CasacoMao x={1880} y={1000} s={0.4} /><Jorro x={950} y={1000} u={0.3} alt={300} /><g transform="translate(1000 1420) scale(.3)"><Cupula aceso={1} /></g>
</svg></AbsoluteFill>;
