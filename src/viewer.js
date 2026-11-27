import { bathroomDoor } from './bath-door.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { makeBeds } from './beds.js';
import { makeFurniture } from './furniture.js';
import { makeRoom } from './room.js';
import { makeBalcony } from './balcony.js';
import { makeBathroom } from './bathroom.js';
import { makeWalk } from './walk.js';

const icons = {
  room: '<path d="m3 7 9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7 5l9 5"/>',
  external: '<path d="M6 18 18 6 M7 6h11v11"/>',
  overview: '<path d="m3 8 9-5 9 5-9 5z M3 8v8l9 5 9-5V8 M12 13v8"/>',
  aisle: '<path d="M3 20V4l6 4v8z M21 20V4l-6 4v8z M9 8h6 M9 16h6"/>',
  bed: '<path d="M3 17V7m18 10V9M3 14h18M5 14v-4h5v4m0-3h8a3 3 0 0 1 3 3M3 17h18"/>',
  desk: '<path d="M3 13h18 M5 13v7 M19 13v7 M8 4h8v6H8z M12 10v3"/>',
  plan: '<path d="M3 3h18v18H3z M3 13h6V3 M21 13h-6V3 M3 17h5 M21 17h-4"/>',
  balcony: '<path d="M3 12h18 M4 20h16 M5 12v8 M10 12v8 M15 12v8 M19 12v8 M6 9V4h12v5"/>',
  bath: '<path d="M4 18v-3h16v3 M5 18l1 3 M19 18l-1 3 M6 15V6a3 3 0 0 1 6 0 M9 8h6 M10 11v1 M14 11v1"/>',
  walk: '<circle cx="14" cy="4" r="2"/><path d="m7 13 2-4 4-1 2 4 4 1 M12 9l-2 7-4 5 M10 16l5 1 2 5"/>',
  plus: '<path d="M12 5v14 M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  reset: '<path d="M4 11a8 8 0 1 1 2 6 M4 5v6h6"/>',
  expand: '<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',
  drag: '<path d="M8 13V7a1.4 1.4 0 0 1 2.8 0v5-8a1.4 1.4 0 0 1 2.8 0v8-6a1.4 1.4 0 0 1 2.8 0v6-3a1.4 1.4 0 0 1 2.8 0v5c0 4-2 7-6 7-3 0-4-1-6-4l-3-4a1.6 1.6 0 0 1 2.3-2z"/>'
};
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[name] + '</svg>';
}
document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
const views = [
  { id: 'overview', name: '空间总览', glyph: 'overview', eye: [-6.0, 6.7, 5.8], look: [0, 0.80, 0.43], fov: 38 },
  { id: 'aisle', name: '中央过道', glyph: 'aisle', eye: [-0.02, 1.58, 1.39], look: [0, 1.26, -2.35], fov: 77, inside: true },
  { id: 'left', name: '左侧书桌', glyph: 'desk', eye: [-0.45, 1.34, -0.96], look: [-1.07, 1.16, -2.47], fov: 66, minHorizontalFov: 49, inside: true },
  { id: 'right', name: '右侧书桌', glyph: 'desk', eye: [-0.18, 1.22, -1.45], look: [1.23, 1.12, -1.41], fov: 73, minHorizontalFov: 52, inside: true },
  { id: 'bed-end', name: '黑帘床尾', glyph: 'bed', eye: [0.27, 1.43, -2.05], look: [-0.97, 0.78, -0.53], fov: 61, minHorizontalFov: 52, inside: true },
  { id: 'glass', name: '面向阳台', glyph: 'balcony', eye: [0.02, 1.54, -1.37], look: [0, 1.34, 1.68], fov: 73, inside: true },
  { id: 'balcony', name: '阳台洗漱区', glyph: 'balcony', eye: [-0.13, 1.57, 1.94], look: [0.96, 1.12, 3.18], fov: 85, inside: true },
  { id: 'bath', name: '卫生间', glyph: 'bath', eye: [0.09, 1.55, 3.09], look: [-1.08, 1.24, 3.40], fov: 81, inside: true },
  { id: 'plan', name: '俯看布局', glyph: 'plan', eye: [0, 10.9, 0.46], look: [0, 0.2, 0.45], fov: 39 }
];
const byId = id => document.getElementById(id);
const stage = byId('stage');
const canvas = byId('model');
const viewButtons = views.map(view => {
  const button = document.createElement('button');
  button.className = 'view-button';
  button.innerHTML = icon(view.glyph) + '<span>' + view.name + '</span>';
  button.setAttribute('aria-pressed', 'false');
  byId('views').append(button);
  return button;
});
if (matchMedia('(pointer: coarse)').matches) byId('gesture').lastElementChild.textContent = '单指旋转 · 双指缩放或平移';
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!document.fullscreenEnabled) byId('fullscreen').hidden = true;

function fallback() {
  stage.classList.add('unavailable');
  byId('fallback').hidden = false;
  viewButtons.forEach(button => { button.disabled = true; });
}
let renderer;
try {
  renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false, powerPreference: 'high-performance'});
} catch { fallback(); }
if (renderer) start(renderer);

function start(renderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xe9eae3);
  const room = makeRoom();
  const balcony = makeBalcony();
  const bath = makeBathroom();
  const model = new THREE.Group();
  model.name = 'Dormitory';
  model.add(room.group, makeBeds(), makeFurniture(), balcony.group, bath.group);
  scene.add(model);
  // Low sections preserve the outline of the door when looking into the cutaway.
  const bathCut = new THREE.Group();
  const cutMaterial = new THREE.MeshStandardMaterial({color:0xc3c5be,roughness:.86});
  const cutDoor = new THREE.MeshStandardMaterial({color:0x475054,roughness:.6});
  function cutSegment(x1,z1,x2,z2,thickness,mat,height) {
    const piece = new THREE.Mesh(new THREE.BoxGeometry(thickness,height,Math.hypot(x2-x1,z2-z1)),mat);
    piece.position.set((x1+x2)/2,height/2,(z1+z2)/2);
    piece.rotation.y = Math.atan2(x2-x1,z2-z1); piece.receiveShadow = true;
    bathCut.add(piece);
  }
  cutSegment(-.46,1.62,-.46,bathroomDoor.start,.053,cutMaterial,.28);
  cutSegment(-.46,bathroomDoor.end,-.46,3.72,.053,cutMaterial,.28);
  cutSegment(bathroomDoor.hingeX,bathroomDoor.hingeZ,bathroomDoor.tipX,bathroomDoor.tipZ,.032,cutDoor,.26);
  scene.add(bathCut);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.8));
  const generator = new THREE.PMREMGenerator(renderer);
  const studio = new RoomEnvironment();
  const reflection = generator.fromScene(studio, 0.045);
  scene.environment = reflection.texture;
  scene.environmentIntensity = 0.25;
  studio.dispose(); generator.dispose();

  const sky = new THREE.HemisphereLight(0xfffbef, 0xb4aea2, 1.95);
  const sun = new THREE.DirectionalLight(0xfff1da, 2.1);
  sun.position.set(3, 8, 4);
  sun.castShadow = true;
  const shadow = sun.shadow;
  shadow.mapSize.set(2048, 2048);
  Object.assign(shadow.camera, {left: -4.5, right: 4.5, top: 4.5, bottom: -4.5, near: 0.15, far: 19});
  shadow.camera.updateProjectionMatrix();
  shadow.normalBias = 0.012;
  shadow.bias = -0.00015;
  const fill = new THREE.DirectionalLight(0xe2efff, 0.63);
  fill.position.set(-4, 3, -2);
  const interiorLight = new THREE.PointLight(0xfffaec, 11, 8, 2);
  interiorLight.position.set(0, 2.51, 0.32);
  const bathroomLight = new THREE.PointLight(0xfff5e3, 4.8, 3.2, 2);
  bathroomLight.position.set(-1.00, 2.37, 2.68);
  scene.add(sky, sun, fill, interiorLight, bathroomLight);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), new THREE.ShadowMaterial({color:0x465449, opacity:0.14}));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.145;
  ground.receiveShadow = true;
  scene.add(ground);

  const camera = new THREE.PerspectiveCamera(37, 1, 0.025, 110);
  const controls = new OrbitControls(camera, canvas);
  controls.maxPolarAngle = Math.PI * 0.493;
  controls.minDistance = 0.17;
  controls.maxDistance = 25;
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.listenToKeyEvents(canvas);
  let active = 0, flight = null, frameId = 0;
  function invalidate() {
    if (!frameId) frameId = requestAnimationFrame(render);
  }
  controls.addEventListener('change', invalidate);
  controls.addEventListener('start', () => { flight = null; canvas.focus({preventScroll:true}); invalidate(); });
  function pose(i) {
    const v = views[i], eye = new THREE.Vector3(...v.eye), look = new THREE.Vector3(...v.look);
    if (!v.inside) {
      const outward = eye.clone().sub(look).normalize();
      const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),outward).normalize();
      const up = new THREE.Vector3().crossVectors(outward,right);
      const halfTan = Math.tan(THREE.MathUtils.degToRad(v.fov/2));
      let distance = 0;
      for (const x of [-1.64,1.64]) for (const y of [-0.13,2.89]) for (const z of [-2.9,3.79]) {
        const p = new THREE.Vector3(x,y,z).sub(look);
        const across = Math.abs(p.dot(right)) / camera.aspect;
        const height = Math.abs(p.dot(up));
        distance = Math.max(distance, p.dot(outward)+1.12*Math.max(across,height)/halfTan);
      }
      eye.copy(look).addScaledVector(outward,distance);
    }
    let fov = v.id==='bath' && camera.aspect < 0.85 ? 102 : v.fov;
    if (v.minHorizontalFov) {
      const halfWidth = Math.tan(THREE.MathUtils.degToRad(v.minHorizontalFov / 2));
      const portraitFov = 2 * THREE.MathUtils.radToDeg(Math.atan(halfWidth / camera.aspect));
      fov = Math.max(fov, Math.min(110, portraitFov));
    }
    return {eye, look, fov};
  }
  const normalHint = byId('gesture').lastElementChild.textContent;
  const walk = makeWalk({canvas, camera, onMove:invalidate, onExit:() => applyView(active,false)});
  function walkUI(enabled) {
    controls.enabled = !enabled;
    byId('walk-toggle').setAttribute('aria-pressed', String(enabled));
    byId('walk-toggle').lastElementChild.textContent = enabled ? '退出漫游' : '自由走动';
    byId('walk-pad').hidden = !enabled;
    byId('gesture').lastElementChild.textContent = enabled ? '拖动环视 · 方向键或下方按钮走动' : normalHint;
    byId('zoom-in').disabled = byId('zoom-out').disabled = enabled;
  }
  byId('walk-toggle').onclick = () => {
    if (walk.active) { applyView(active, false); return; }
    flight = null;
    let v = views[active];
    if (!v.inside) v = views[1];
    // Start in the open aisle or at the doorway selected by the visitor.
    const e = new THREE.Vector3(...v.eye), l = new THREE.Vector3(...v.look);
    walkUI(true); camera.fov = 78; camera.updateProjectionMatrix(); walk.start(e,l);
    byId('view-name').textContent = '自由走动'; invalidate();
  };
  function applyView(i, animate = true) {
    if (walk.active) walk.stop();
    walkUI(false);
    active = i;
    const dest = pose(i);
    viewButtons.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
    byId('view-name').textContent = views[i].name;
    controls.maxPolarAngle = views[i].inside ? Math.PI * 0.91 : Math.PI * 0.493;
    // Flush any orbit momentum before restoring an exact camera preset.
    controls.enableDamping = false;
    controls.update();
    controls.enableDamping = true;
    if (animate && !reduceMotion) {
      flight = {from: camera.position.clone(), focus: controls.target.clone(), fov: camera.fov, dest, at: performance.now()};
    } else {
      flight = null;
      camera.position.copy(dest.eye); controls.target.copy(dest.look); camera.fov = dest.fov;
      camera.updateProjectionMatrix(); controls.update();
    }
    invalidate();
  }
  viewButtons.forEach((button, i) => button.addEventListener('click', () => {
    history.replaceState(null, '', '#' + views[i].id);
    applyView(i);
  }));
  function zoom(factor) {
    flight = null;
    const offset = camera.position.clone().sub(controls.target);
    offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance));
    camera.position.copy(controls.target).add(offset); controls.update(); invalidate();
  }
  byId('zoom-in').onclick = () => zoom(0.8);
  byId('zoom-out').onclick = () => zoom(1.25);
  byId('reset').onclick = () => applyView(active);
  byId('fullscreen').onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await stage.requestFullscreen();
    } catch { /* Fullscreen may be unavailable in an embedded browser. */ }
  };
  const mini = byId('plan'), ctx = mini.getContext('2d');
  function drawPlan() {
    if (!mini.offsetWidth || !ctx) return;
    const w = mini.width, h = mini.height;
    ctx.clearRect(0, 0, w, h);
    const scale = 53;
    const sx = z => 230 + (z - 0.45) * scale, sy = x => 146 - x * scale;
    function rect(x1, z1, x2, z2, color) {
      ctx.fillStyle = color; ctx.fillRect(sx(z1), sy(x2), (z2-z1)*scale, (x2-x1)*scale);
    }
    rect(-1.56,-2.82,1.56,1.62,'#faf9f1');
    rect(-0.46,1.62,1.56,3.72,'#e5ebe2'); rect(-1.56,1.62,-0.46,3.72,'#d8e5e4');
    ctx.lineWidth=4; ctx.strokeStyle='#707f73';
    ctx.strokeRect(sx(-2.82),sy(1.56),6.54*scale,3.12*scale);
    rect(-1.56,1.60,-0.47,1.65,'#707f73'); rect(0.47,1.60,1.56,1.65,'#707f73');
    rect(-0.48,1.62,-0.44,bathroomDoor.start,'#707f73');
    rect(-0.48,bathroomDoor.end,-0.44,3.72,'#707f73');
    ctx.beginPath(); ctx.moveTo(sx(bathroomDoor.hingeZ),sy(bathroomDoor.hingeX));
    ctx.lineTo(sx(bathroomDoor.tipZ),sy(bathroomDoor.tipX));
    ctx.strokeStyle='#324d50'; ctx.lineWidth=3; ctx.stroke();
    rect(1.08,1.85,1.54,3.52,'#8c9b92'); rect(-1.32,1.78,-0.72,2.27,'#f8f8ec');
    rect(-1.52,-0.90,-0.54,1.20,'#b5b7ab'); rect(0.54,-0.90,1.52,1.20,'#a3b1bb');
    rect(-1.36,-1.29,-0.69,-0.92,'#797d77'); // Luggage at the foot of the black bed
    rect(-1.54,-2.80,-0.61,-2.19,'#cbb797'); rect(0.95,-1.89,1.54,-0.93,'#cbb797');
    rect(-0.58,-2.71,0.38,-2.43,'#bbb9ac'); rect(0.38,-2.85,1.24,-2.78,'#a0aba5');
    const a = new THREE.Vector3();
    camera.getWorldDirection(a);
    const px = Math.max(22, Math.min(w-22, sx(camera.position.z))), py = Math.max(22,Math.min(h-22, sy(camera.position.x)));
    ctx.save();ctx.translate(px, py);ctx.rotate(Math.atan2(-a.x, a.z));
    ctx.fillStyle='rgba(41,109,89,.18)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,38,-0.43,0.43);ctx.closePath();ctx.fill();
    ctx.fillStyle='#24624c';ctx.strokeStyle='#fafaf2';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,7.5,0,2*Math.PI);ctx.fill();ctx.stroke();ctx.restore();
  }
  let lastFrame = 0;
  function render(time) {
    frameId = 0;
    const delta = Math.min(0.05, (time-lastFrame)/1000); lastFrame = time;
    if (flight) {
      const t = Math.min(1, (time-flight.at)/550), ease = t*t*(3-2*t);
      camera.position.lerpVectors(flight.from, flight.dest.eye, ease);
      controls.target.lerpVectors(flight.focus, flight.dest.look, ease);
      camera.fov = THREE.MathUtils.lerp(flight.fov, flight.dest.fov, ease);
      camera.updateProjectionMatrix();
      if (t === 1) flight = null; else invalidate();
    }
    if (walk.active) { if (walk.step(delta)) invalidate(); }
    else controls.update();
    const {x,y,z} = camera.position;
    const overhead = y > 3.05;
    room.leftWall.visible = x > -1.66;
    room.rightWall.visible = x < 1.66;
    room.backWall.visible = z > -2.92;
    room.frontWall.visible = !overhead;
    room.ceiling.visible = y < 2.75 && Math.abs(x)<1.65 && z<1.65 && z>-2.88;
    balcony.ceiling.visible = y < 2.65 && x>-.48 && x<1.6 && z>1.6 && z<3.76;
    balcony.sinkWall.visible = x < 1.63;
    bath.ceiling.visible = y < 2.60 && z>1.6 && z<3.76 && x<.05 && x>-1.6;
    bath.partition.visible = !overhead && x > -1.57;
    bathCut.visible = overhead;
    bath.outerWall.visible = x > -1.62;
    bath.frontWall.visible = z < 3.77;
    // Keep the architectural outline readable without hiding any furnishings in plan.
    if (active===views.length-1 && overhead) {
      room.leftWall.visible = room.rightWall.visible = room.backWall.visible = false;
      balcony.sinkWall.visible = bath.outerWall.visible = bath.frontWall.visible = false;
    }
    renderer.render(scene, camera);
    drawPlan();
    stage.dataset.ready = 'true';
  }
  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!(w && h)) return;
    const oldAspect = camera.aspect;
    camera.aspect = w/h; camera.updateProjectionMatrix(); renderer.setSize(w,h,false);
    if (!walk.active && Math.abs(camera.aspect-oldAspect) > 0.03) {
      if (!views[active].inside) applyView(active,false);
      else if (views[active].minHorizontalFov || views[active].id==='bath') {
        const fov = pose(active).fov;
        if (flight) flight.dest.fov = fov;
        else { camera.fov = fov; camera.updateProjectionMatrix(); }
      }
    }
    invalidate();
  };
  function openLinkedView() {
    const index = views.findIndex(view => '#' + view.id === location.hash);
    applyView(index < 0 ? 0 : index, false);
  }
  resize(); openLinkedView();
  window.addEventListener('hashchange', openLinkedView);
  new ResizeObserver(resize).observe(stage);
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); fallback(); });
  canvas.addEventListener('webglcontextrestored', () => location.reload());

  // The build page can serialize all room objects, including the cutaway walls.
  if (new URLSearchParams(location.search).has('export')) {
    window.exportDormModel = async () => {
      const { GLTFExporter } = await import('three/addons/exporters/GLTFExporter.js');
      // Planar mirror shaders are renderer-specific. GLB carries a portable
      // metallic material for this surface, and all other materials as authored.
      const replacements = [];
      model.traverse(obj => {
        if (obj.material?.isShaderMaterial) {
          replacements.push([obj,obj.material]);
          obj.material = new THREE.MeshStandardMaterial({color:0xb5c4c4,metalness:0.78,roughness:0.12});
        }
      });
      let data;
      try {
        data = await new GLTFExporter().parseAsync(model, {binary:true, onlyVisible:false, maxTextureSize:2048});
      } finally {
        for (const [obj,original] of replacements) { obj.material.dispose(); obj.material = original; }
      }
      const url = URL.createObjectURL(new Blob([data], {type:'model/gltf-binary'}));
      const link = document.createElement('a'); link.href = url; link.download = 'dorm-room.glb'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    };
  }
}
