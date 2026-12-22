import * as THREE from "three";
import { Show, loadAssets } from "../../src/episodes/voce-tem-que-subir/show";
let s: Show;
export const init = async (c: HTMLCanvasElement, k: number) => { c.width = 1080 * k; c.height = 1920 * k; const r = new THREE.WebGLRenderer({ canvas: c, preserveDrawingBuffer: true }); r.setSize(c.width, c.height, false); s = new Show(r, c.width, c.height, await loadAssets((p) => p)); };
export const frame = (t: number) => s.frame(t);
