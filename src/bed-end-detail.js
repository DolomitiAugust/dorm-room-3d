import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { addSurfaceGrain } from './room.js';

const tau = Math.PI * 2;
const xyz = point => new THREE.Vector3(...point);
const mix = THREE.MathUtils.lerp;
const finish = (color, roughness = .72, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });

function part(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function line(parent, material, points, radius, smooth = 18) {
  const curve = new THREE.CatmullRomCurve3(points.map(xyz));
  return part(parent, new THREE.TubeGeometry(curve, smooth, radius, 5, false), material);
}

function rounded(parent, material, position, dimensions, radius) {
  return part(parent, new RoundedBoxGeometry(...dimensions, 3, radius), material, ...position);
}

function fabricPanel(parent, material, cols, rows, point, name) {
  const geo = new THREE.PlaneGeometry(1, 1, cols, rows);
  const pos = geo.attributes.position;
  for (let j = 0; j <= rows; ++j)
    for (let i = 0; i <= cols; ++i)
      pos.setXYZ(j * (cols + 1) + i, ...point(i / cols, 1 - j / rows));
  geo.computeVertexNormals();
  const mesh = part(parent, geo, material);
  mesh.name = name;
  return mesh;
}

function meshNet() {
  // A small repeating woven sample. Mipmapping blends the crossed threads
  // at a distance while retaining a slight view into the enclosure.
  const size = 16;
  const pixels = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; ++y) {
    for (let x = 0; x < size; ++x) {
      const i = (y * size + x) * 4;
      const crossing = (x + y) % 8 < 2 || (x - y + size) % 8 < 2;
      pixels.set(crossing ? [232, 228, 218, 225] : [201, 198, 188, 103], i);
    }
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(85, 95);
  map.generateMipmaps = true;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.needsUpdate = true;
  const mat = finish('#bdb8ab', .94);
  Object.assign(mat, {map, transparent:true, depthWrite:false});
  return mat;
}

// Coordinates run from the aisle corner towards the wall. Negative Z looks
// toward the desks. makeBed reflects this entire local frame onto the left.
export function meshDoor(group, inside, outside, far, rail) {
  const bottom = .428;
  const width = outside - inside;
  const pale = finish('#e3d9c6', .75);
  const thread = finish('#ada38c');
  const metal = finish('#c5c5bc', .32, .48);
  const linen = addSurfaceGrain(finish('#9d9b91'), 'woven', 7, 7, .14);
  function skin(u, v) {
    const fold = .029 * Math.sin(u * 17.8 + 1.4 * (1 - v)) * Math.sin(Math.PI * u)
      + .013 * Math.sin(u * 28 - 1.3 * v) * Math.pow(1-u, 2);
    const z = far - .021 - fold - .015 * Math.sin(v * Math.PI);
    return [inside + width * u, mix(bottom + .025 * Math.sin(tau*u + .3), rail - .07, v), z];
  }
  // The lightly coloured inner bedding reads through the net, especially at
  // the rounded lower corner where the mesh draws tight over the mattress.
  const cushion = rounded(group, finish('#c5cdc2'), [inside+width*.51,.477,far+.055], [width*.89,.077,.21], .033);
  cushion.name = 'Mattress behind the mesh';
  fabricPanel(group, meshNet(), 52, 24, skin, 'Grey zippered mesh bed end');
  fabricPanel(group, linen, 76, 12, (u,v) => {
    const hem = rail - .21 - .014*Math.sin(3.2*u) + .011*Math.sin(7*u) + .0026*Math.cos(tau*53*u);
    return [inside-.012+(width+.019)*u, mix(hem, rail+.015-.012*Math.sin(Math.PI*u), v),
      far-.047-.012*(1-v)-.006*Math.sin(4*Math.PI*u+.8*v)];
  }, 'Grey bed-end valance');
  // U-shaped zipper with a soft bend at the foot of each side. The seam
  // carries a slightly darker stitched centre, like the tape in the photo.
  const bend = .074, min = .043, max = .964, maxV = .969;
  const track = [];
  const at = (u, v) => {
    const p=skin(u,v);
    p[2]-=.009;
    return p;
  };
  for (let i=0; i<=12; ++i) track.push(at(min, mix(maxV,.11,i/12)));
  for (let i=1; i<=9; ++i) {
    const a = mix(Math.PI, Math.PI*1.5, i/9);
    track.push(at(min+bend+bend*Math.cos(a), .11 + .085*Math.sin(a)));
  }
  for (let i=1; i<=18; ++i) track.push(at(mix(min+bend,max-bend,i/18), .025));
  for (let i=1; i<=9; ++i) {
    const a=mix(Math.PI*1.5, tau, i/9);
    track.push(at(max-bend+bend*Math.cos(a), .11+.085*Math.sin(a)));
  }
  for (let i=1;i<=12;++i) track.push(at(max, mix(.11,maxV,i/12)));
  line(group,pale,track,.0068,88).name = 'Ivory zipper piping';
  line(group,thread,track.map(([x,y,z])=>[x,y,z-.0062]),.0010,88);
  const [sx,sy,sz] = at(max,.22);
  rounded(group,metal,[sx,sy,sz-.007],[.014,.024,.011],.003);
  line(group,pale,[[sx,sy-.006,sz-.010],[sx-.009,sy-.025,sz-.024],[sx-.019,sy-.035,sz-.025],[sx-.006,sy-.024,sz-.015]],.0022,14);

}

function travelCase(parent, mat) {
  const body = rounded(parent,mat.shell,[0,.39,0],[.425,.630,.264],.048);
  body.name='Upright ribbed grey suitcase';
  for (const z of [-.132,.132]) {
    for (let i=-3; i<=3; ++i) {
      const height = .465 - .011*Math.abs(i);
      rounded(parent,mat.rib,[i*.047,.385,z],[.019,height,.012],.005);
    }
  }
  for (const z of [-.027,-.015]) {
    const points=[[-.159,.709,z],[.157,.709,z],[.202,.690,z],[.214,.649,z],[.214,.13,z],
      [.196,.092,z],[.156,.074,z],[-.155,.074,z],[-.197,.089,z],[-.213,.128,z],
      [-.213,.651,z],[-.199,.686,z],[-.159,.709,z]];
    line(parent,mat.trim,points,.004,65);
  }
  for (const x of [-.16,.16]) for (const z of [-.085,.085]) {
    rounded(parent,mat.trim,[x,.078,z],[.046,.049,.040],.009);
    for (const dx of [-.013,.013]) {
      const wheel=part(parent,new THREE.CylinderGeometry(.030,.030,.016,16),mat.trim,x+dx,.032,z);
      wheel.rotation.z=Math.PI/2;
    }
  }
  rounded(parent,mat.trim,[.162,.193,-.132],[.025,.055,.008],.004);
  line(parent,mat.trim,[[-.075,.704,.015],[-.065,.736,.015],[.065,.736,.015],[.075,.704,.015]],.009,16);
}

// Each coat is built around a shoulder profile. The outer panel has two
// separate front edges, so the darker underlayer shows through the opening.
function coats(parent, mats) {
  const dark = mats.coatDark, olive=mats.coat, edge=mats.seam;
  const levels=[
    [.35,.194,.133], [.43,.214,.148], [.62,.225,.150], [.75,.215,.157],
    [.826,.204,.146],[.865,.158,.113],[.890,.066,.070]
  ];
  function shellAt(u,v,outer) {
    const level=v*(levels.length-1), i=Math.min(levels.length-2,Math.floor(level)), t=level-i;
    const lo=levels[i],hi=levels[i+1], q=(k)=>mix(lo[k],hi[k],t);
    const hemFold = Math.sin(5.2*u*tau+v*1.3) + .35*Math.sin(9*u*tau-2*v);
    const angle = outer ? mix(.20+.24*(1-v),tau-.29-.15*(1-v),u) : tau*u;
    const s=Math.sin(angle),c=Math.cos(angle);
    const drape = (outer?.014:.009) * hemFold * (1-.58*v);
    const w=q(1)+(outer?.021:0)+drape;
    return [s*w-.012*v*v, q(0)+(outer?.045:-.079)*(1-v)+.011*hemFold*(1-v),
      -c*(q(2)+(outer?.022:0)+drape)-.004*v];
  }
  fabricPanel(parent,dark,58,24,(u,v)=>shellAt(u,v,false),'Dark jacket beneath outer coat');
  fabricPanel(parent,olive,66,34,(u,v)=>shellAt(u,v,true),'Olive coat draped over luggage');
  for(const u of [0,1]) {
    const pts=Array.from({length:15},(_,i)=>shellAt(u,i/14,true));
    line(parent,edge,pts,.0023,34);
  }
  // A padded collar drapes across the top of the case. Its open mouth faces
  // the desk, allowing a glimpse of the dark lining between the shoulders.
  fabricPanel(parent,olive,36,15,(u,v)=>{
    const a=.23+u*(tau-.51), y=.865+.053*v;
    return [-.014+Math.sin(a)*(.082-.020*v),y+.008*Math.sin(2*a)*v,
      -.01-Math.cos(a)*(.079-.015*v)]; 
  },'Folded jacket collar');
  for(const sign of [-1,1]) {
    const sleevePoint=(u,v) => {
      const a=tau*u, t=1-v;
      const sx=sign*(.175 + .103*Math.sin(t*Math.PI*.78)+.017*t);
      const sy=.818-.387*t+(sign<0?.030*t:0);
      const sz=-.021-.035*t-.062*Math.sin(t*Math.PI*.84);
      const fold=(.009*Math.sin(t*28+.9*Math.cos(a))+.006*Math.sin(3*a+4*t))*Math.sin(Math.PI*t);
      const radius=.070-.026*t+fold;
      return [sx+Math.cos(a)*radius,sy+.015*Math.cos(a)*t,sz+Math.sin(a)*radius*.86];
    };
    fabricPanel(parent,olive,22,22,sleevePoint,'Hanging jacket sleeve');
    const cuff=Array.from({length:19},(_,i)=>sleevePoint(i/18,0));
    line(parent,edge,cuff,.0040,30);
  }
  const pocket=[[-.165,.601,-.142],[-.132,.573,-.166],[-.104,.548,-.178]];
  line(parent,edge,pocket,.0022,16);
}

function carton(parent, x, z, w, h, d) {
  const card=finish('#91765a'), paper=finish('#dfd9c7');
  const carton=new THREE.Group();carton.position.set(x,0,z);carton.rotation.y=.06;parent.add(carton);
  carton.name='Open bedside carton';
  const wall=.005;
  rounded(carton,card,[0,.022,0],[w-.005,.009,d-.005],.001);
  for(const side of [-1,1]){
    rounded(carton,paper,[side*(w-wall)/2,h/2,0],[wall,h,d],.001);
    rounded(carton,paper,[0,h/2,side*(d-wall)/2],[w,h,wall],.001);
    const flap=rounded(carton,card,[0,h+.028,side*(d/2+.010)],[w-.004,.060,wall],.001);
    flap.rotation.x=side*.38;
  }
  rounded(carton,finish('#718369'),[.014,.093,-d/2-.0015],[.085,.022,.0014],.0005);
}

function shoppingBag(parent,x,z) {
  const paper=finish('#bbab92'), seam=finish('#a99577');
  const bag=new THREE.Group();bag.position.set(x,0,z);bag.rotation.y=.14;parent.add(bag);
  const width=.147,depth=.108,top=.257;
  for(const side of [-1,1]){
    fabricPanel(bag,paper,18,12,(u,v)=>[
      (u-.5)*(width+.027*v),v*(top+.009*Math.sin(5*u)),
      side*(depth*(.34+.16*v)+.004*Math.cos(7*u+v))],'Paper shopping bag');
    fabricPanel(bag,paper,12,10,(u,v)=>[
      side*((width+.027*v)*.5-.019*(1-Math.abs(2*u-1))*v),
      v*(top-.014*Math.sin(Math.PI*u)),(u-.5)*depth*(.68+.32*v)],'Paper bag gusset');
    line(bag,seam,[[-.034,top,side*.048],[-.035,.302,side*.050],[-.011,.324,side*.052],
      [.016,.324,side*.052],[.035,.300,side*.050],[.034,top,side*.048]],.0032);
  }
}

export function addBedEndLuggage(group) {
  const mats={shell:finish('#666761',.55),rib:finish('#70716b',.60),trim:finish('#2c2e2d'),seam:finish('#464841'),
    coat:addSurfaceGrain(finish('#4d5046',.94),'woven',5,5,.17),
    coatDark:addSurfaceGrain(finish('#262726',.98),'woven',6,6,.17)};
  const stack=new THREE.Group();
  stack.name='Desk-side bed luggage';
  stack.position.set(.904,0,-1.137); stack.rotation.y=-.115;
  group.add(stack);
  travelCase(stack,mats);
  coats(stack,mats);
  carton(group,.543,-1.097,.174,.298,.213);
  shoppingBag(group,1.249,-1.108);
  const board=rounded(group,finish('#bca481'),[1.478,.295,-1.113],[.017,.583,.227],.002);
  board.rotation.z=.095;
  board.name='Wood board resting against the wall';
}
