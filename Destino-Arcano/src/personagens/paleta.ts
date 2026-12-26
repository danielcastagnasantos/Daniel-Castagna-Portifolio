import {Mat} from '../rig/Boneco';
export const mat = (b: string, s: string, l: string): Mat => ({b, s, l});
export const M = {
  petroleo: mat('#1f6663', '#0d3a3d', '#4f9c90'), petroleoClaro: mat('#6fae9c', '#3f7a72', '#a5d8c4'), calca: mat('#4b4045', '#2b2329', '#74666a'), couro: mat('#7a4a2c', '#46261a', '#b07a4c'), cintoN: mat('#8a5530', '#4d2b1a', '#c08a55'),
  cobre: mat('#b8592c', '#702c1b', '#eb9455'), creme: mat('#e8d6ae', '#a88c66', '#fff2d2'), vinho: mat('#5b2230', '#34121d', '#8a4150'), luva: mat('#5c3626', '#341c16', '#8c5a40'),
  azul: mat('#3c5480', '#22304f', '#6c8abc'), marfim: mat('#e6dac0', '#a3916f', '#fffaf0'), prata: mat('#9aa3b2', '#565e72', '#dfe6f0'), ouro: mat('#e2aa3c', '#92601c', '#ffe08a'),
  aco: mat('#4c5362', '#272b38', '#8e99ae'), acoEscuro: mat('#343947', '#1a1d28', '#68728a'), grena: mat('#8c1f30', '#4e0f1c', '#c94c58'), real: mat('#6d1a2b', '#3a0c18', '#a93a48'), arminho: mat('#e9e1d3', '#a89a8a', '#ffffff'),
  jeans: mat('#3d4f6e', '#232f47', '#6c84ab'), jeansEscuro: mat('#2f3346', '#1a1d2b', '#565c78'), tenis: mat('#dcd6cc', '#8f877c', '#ffffff'), camiseta: mat('#e6dcc6', '#a3927a', '#fff8e8'),
  osso: mat('#c9bfa6', '#7e735f', '#efe6cd'), ferro: mat('#4a4a55', '#25242e', '#7d7f92'), trapo: mat('#3b3547', '#1f1a2a', '#5f5870'),
};
