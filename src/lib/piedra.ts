// La piedrita 3D de la marca: la misma piedra de los reels y las portadas (piedra.js).
// Se carga aparte (import dinámico) para que three.js no pese en la primera carga.
import {
  DirectionalLight,
  HemisphereLight,
  IcosahedronGeometry,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';

export function mountPiedra(canvas: HTMLCanvasElement, opts: { spin: boolean }) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const size = () => {
    const { width, height } = canvas.getBoundingClientRect();
    renderer.setSize(Math.max(1, width), Math.max(1, height), false);
  };
  size();

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 5.4;

  scene.add(new HemisphereLight(0xbfd0ff, 0x20140c, 1.1));
  const warm = new DirectionalLight(0xffb870, 4.2);
  warm.position.set(-0.6, 0.9, 0.9);
  scene.add(warm);
  const cool = new DirectionalLight(0x3f66ff, 3.2);
  cool.position.set(0.9, 0.2, -0.5);
  scene.add(cool);

  // Icosaedro deformado con ruido suave: la misma receta que en los reels.
  const geometry = new IcosahedronGeometry(1, 1);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const z = p.getZ(i);
    const n = 1 + 0.28 * Math.sin(x * 5.1 + 6) * Math.cos(y * 4.3 + 2) + 0.16 * Math.sin(z * 7 + 4);
    p.setXYZ(i, x * n, y * n * 0.72, z * n);
  }
  geometry.computeVertexNormals();
  const material = new MeshStandardMaterial({
    color: 0x9dbaff,
    emissive: 0x4a78ff,
    emissiveIntensity: 0.6,
    roughness: 0.34,
    metalness: 0.2,
    flatShading: true,
  });
  const rock = new Mesh(geometry, material);
  const o = 0.72;
  rock.rotation.set(o * 9, o * 7 + 0.9, o * 5);
  scene.add(rock);

  let frame = 0;
  let last = 0;
  let visible = true;
  const draw = () => renderer.render(scene, camera);
  const loop = (t: number) => {
    const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
    last = t;
    rock.rotation.y += dt * 0.7;
    rock.rotation.x = o * 9 + Math.sin(t / 1600) * 0.18;
    draw();
    frame = requestAnimationFrame(loop);
  };
  const start = () => {
    if (!opts.spin || frame || !visible || document.hidden) return;
    last = 0;
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  draw();
  // Gira solo mientras se ve: fuera de pantalla o con la pestaña oculta, se pausa.
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  io.observe(canvas);
  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener('visibilitychange', onVisibility);
  const onResize = () => {
    size();
    draw();
  };
  window.addEventListener('resize', onResize);
  start();

  return () => {
    stop();
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('resize', onResize);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
