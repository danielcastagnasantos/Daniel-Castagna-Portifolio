import * as THREE from "three";
import { Human, parseHuman } from "../../src/holo3d/human";
import { netMaterial } from "../../src/holo3d/materials";
import { Post } from "../../src/holo3d/post";
import { H } from "../../src/holo3d/poses";
let post: Post, scene: THREE.Scene, cam: THREE.PerspectiveCamera, P: Record<string, Human> = {};
export const init = async (c: HTMLCanvasElement, s: number) => {
  c.width = 1080 * s; c.height = 1920 * s;
  const r = new THREE.WebGLRenderer({ canvas: c, preserveDrawingBuffer: true }); r.setSize(c.width, c.height, false); r.setClearColor(0, 1);
  post = new Post(r, c.width, c.height); scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(32, 9 / 16, 0.05, 80);
  for (const n of ["heroi", "atleta", "mae"]) { P[n] = new Human(parseHuman(await (await fetch(`holo/${n}.json`)).json(), await (await fetch(`holo/${n}.bin`)).arrayBuffer())); scene.add(P[n].group); }
  const g = new THREE.PlaneGeometry(30, 30, 200, 200); g.rotateX(-Math.PI / 2); scene.add(new THREE.Mesh(g, netMaterial()));
};
const names = Object.keys(H) as (keyof typeof H)[];
export const frame = (i: number) => {
  const k = names[Math.floor(i) % names.length]; const who = i % 1 > 0.6 ? "mae" : i % 1 > 0.2 ? "atleta" : "heroi";
  for (const n in P) P[n].group.visible = n === who;
  P[who].group.rotation.y = 0.35; P[who].pose(H[k]);
  const z = i >= 20; cam.position.set(0, z ? 1.6 : 1.25, z ? 2.2 : 5); cam.lookAt(0, z ? 1.45 : 1.05, 0); post.render(scene, cam, { time: i });
};
