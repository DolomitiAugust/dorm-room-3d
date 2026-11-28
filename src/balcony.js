import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { addSurfaceGrain } from './room.js';

const x0 = -0.46, x1 = 1.56, z0 = 1.62, z1 = 3.72, height = 2.68;
const cube = new THREE.BoxGeometry(1, 1, 1);
const v = (x,y,z) => new THREE.Vector3(x,y,z);
const up = v(0,1,0);
const surface = (color, roughness=0.75, metalness=0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
const m = {
  plaster:surface('#968c7e'), soffit:surface('#d9d7cc'), concrete:surface('#8c8e88'),
  tile:[surface('#c7c8c4',0.55),surface('#cdceca',0.54),surface('#c9ccca',0.53)],
  mortar:surface('#818381'), trim:surface('#aeb3ae'), granite:surface('#e9ebea',0.25),
  ceramic:surface('#f4f1e6',0.19), drain:surface('#a8afaf',0.27,0.64), chrome:surface('#c1c6c3',0.27,0.64),
  cavity:surface('#333936',0.74), gasket:surface('#575852',0.81),
  pipe:surface('#b9b8a8'), rail:surface('#424644',0.50,0.48), slat:surface('#967c63'),
  warm:surface('#e5d69f'), cotton:surface('#ddd9c7'), greyTowel:surface('#b4b3ac'),
  dark:surface('#494954'), green:surface('#bfceb0',0.35), indigo:surface('#515f8d'),
  ice:surface('#adbfbe',0.33), basin:surface('#d6d0b5',0.39), storage:surface('#a6aaa7',0.46),
  crate:surface('#bea477'), terracotta:surface('#a28d7d'), blush:surface('#c2939f'),
  basinInside:surface('#f1eee0',.18), bottleCap:surface('#dce4d5',.40),
  paper:surface('#e2ddc9',.72), pink:surface('#b8888c',.49),
  wireBlue:surface('#54889d',.46,.15), enamel:surface('#e8e6dd',.47),
  capGreen:surface('#9bcbaa',.25), tubeBlue:surface('#99aaba',.52),
};
m.basinInside.vertexColors=true;
addSurfaceGrain(m.plaster,'plaster',7,5,.26);
addSurfaceGrain(m.granite,'granite',3.5,3.5,.24);
addSurfaceGrain(m.chrome,'brushed',1.5,2,.20);
for(const tile of m.tile) addSurfaceGrain(tile,'outdoorTile',1,1,.23);
for(const cloth of [m.greyTowel,m.cotton,m.dark,m.warm]) {
  addSurfaceGrain(cloth,'woven',3,7,.32); cloth.side=THREE.DoubleSide;
}
function mesh(p,geo,mat,x=0,y=0,z=0) {
  const o=new THREE.Mesh(geo,mat);
  o.position.set(x,y,z); o.receiveShadow=true; o.castShadow=true; p.add(o); return o;
}
function box(p,mat,x,y,z,w,h,d) {
  if(mat===m.granite) {
    // Keep the flecks the same physical size on the shallow apron and the long splashback.
    const geo=new THREE.BoxGeometry(w,h,d), uv=geo.attributes.uv;
    const pos=geo.attributes.position, normal=geo.attributes.normal;
    for(let i=0;i<uv.count;i++){
      const a=Math.abs(normal.getX(i))>.8?pos.getZ(i)+z:pos.getX(i)+x;
      const b=Math.abs(normal.getY(i))>.8?pos.getZ(i)+z:pos.getY(i)+y;
      uv.setXY(i,a,b);
    }
    return mesh(p,geo,mat,x,y,z);
  }
  const o=mesh(p,cube,mat,x,y,z); o.scale.set(w,h,d); return o;
}
function rod(p,mat,a,b,r,steps=9) {
  const d=v(...b).sub(v(...a)), center=v(...a).addScaledVector(d,0.5);
  const o=mesh(p,new THREE.CylinderGeometry(r,r,d.length(),steps),mat);
  o.position.copy(center); o.quaternion.setFromUnitVectors(up,d.normalize());
  return o;
}
function turn(p,mat,x,y,z,profile,sx=1,sz=1,segments=36) {
  const geo=new THREE.LatheGeometry(profile.map(([r,h])=>new THREE.Vector2(r,h)),segments);
  const o=mesh(p,geo,mat,x,y,z); o.scale.set(sx,1,sz); return o;
}
function curvedTube(p,mat,coords,r,segments=14) {
  const path=new THREE.CatmullRomCurve3(coords.map(c=>v(...c)));
  return mesh(p,new THREE.TubeGeometry(path,segments,r,7,false),mat);
}

function rounded(p,mat,x,y,z,w,h,d,r) {
  return mesh(p,new RoundedBoxGeometry(w,h,d,2,r),mat,x,y,z);
}
function labeled(p,name,x=0,y=0,z=0) {
  const group=new THREE.Group(); group.name=name; group.position.set(x,y,z); p.add(group); return group;
}

function shell(p,wall,ceiling) {
  const w=x1-x0,d=z1-z0,xc=(x0+x1)/2,zc=(z0+z1)/2;
  box(p,m.mortar,xc,-0.076,zc,w+0.045,0.102,d);
  const pitch=0.49;
  for(let i=0; i<Math.ceil(w/pitch); i++) for(let j=0; j<Math.ceil(d/pitch); j++) {
    const left=x0+i*pitch, right=Math.min(left+pitch,x1);
    const near=z0+j*pitch, far=Math.min(near+pitch,z1);
    box(p,m.tile[(i*5+j*7)%3],(left+right)/2,-0.022,(near+far)/2,right-left-0.003,0.016,far-near-0.003);
  }
  box(wall,m.plaster,x1+0.031,height/2,zc,0.062,height,d);
  box(wall,m.concrete,x1-0.007,0.035,zc,0.014,0.092,d);
  box(ceiling,m.soffit,xc,height+0.033,zc,w+0.07,0.066,d+0.025);
  box(ceiling,m.plaster,xc,height-0.085,z1-0.09,w,0.17,0.20);
  const mirrorWidth=1.69, mirrorHeight=0.935;
  box(wall,m.gasket,x1-0.006,1.443,2.71,0.012,mirrorHeight+0.009,mirrorWidth+0.009);
  // The reflection uses only the reconstructed scene. Reduced resolution keeps
  // this single planar pass affordable on phones.
  const mirror=new Reflector(new THREE.PlaneGeometry(mirrorWidth,mirrorHeight),{
    color:0xd7dbd6,textureWidth:512,textureHeight:384,clipBias:0.002,multisample:0,
  });
  mirror.name='Mirror'; mirror.rotation.y=-Math.PI/2;
  mirror.position.set(x1-0.016,1.443,2.71); wall.add(mirror);
  for(const z of [2.71-mirrorWidth/2,2.71+mirrorWidth/2]) {
    box(wall,m.trim,x1-.013,1.443,z,.006,mirrorHeight,.003);
  }
  for(const y of [1.04,1.846]) for(const z of [1.91,3.51]){
    rod(wall,m.gasket,[x1-.017,y,z],[x1-.022,y,z],.009,18);
    rod(wall,m.drain,[x1-.022,y,z],[x1-.024,y,z],.006,18);
  }
}

function ceramicBowl(p, x, y, z) {
  const sx=.142, sz=.211, drainRadius=.12;
  turn(p,m.ceramic,x,y,z,[[.12,-.153],[.34,-.149],[.65,-.122],[.91,-.065],[1.028,-.002],
    [1.047,.005],[1.052,.010],[1.043,.015],[1.012,.018],[.985,.015]],
  sx,sz,72);
  // The glazed inner wall has two openings: the drain and the overflow beneath the tap.
  const positions=[],uv=[],colors=[],indices=[];
  function vertex(a,r) {
    const height=-.137+.152*Math.pow(r/.985,2.1);
    positions.push(sx*r*Math.cos(a),height,sz*r*Math.sin(a));
    uv.push(a/(Math.PI*2)+.5,r);
    const occlusion=.80+.20*r*r; colors.push(occlusion,occlusion,occlusion*.995);
    return positions.length/3-1;
  }
  const angleSpan=.105, lo=.795, hi=.867;
  const angles=[-Math.PI,-angleSpan,angleSpan,Math.PI];
  const radii=[drainRadius,lo,hi,.985];
  for(let ia=0;ia<3;ia++) for(let ir=0;ir<3;ir++) {
    if(ia===1&&ir===1) continue;
    const na=ia===1?8:34, nr=ir===0?10:(ir===1?4:5);
    const start=positions.length/3;
    for(let j=0;j<=nr;j++) for(let i=0;i<=na;i++) {
      vertex(THREE.MathUtils.lerp(angles[ia],angles[ia+1],i/na),THREE.MathUtils.lerp(radii[ir],radii[ir+1],j/nr));
      if(i<na&&j<nr) {
        const a=start+j*(na+1)+i,b=a+1,c=a+na+1;
        indices.push(a,b,c,b,c+1,c);
      }
    }
  }
  const center=(lo+hi)/2, half=(hi-lo)/2, ring=[];
  for(let i=0;i<40;i++) {
    const theta=Math.PI*2*i/40, ca=Math.cos(theta), sn=Math.sin(theta);
    const scale=1/Math.max(Math.abs(ca),Math.abs(sn));
    const outer=vertex(angleSpan*ca*scale,center+half*sn*scale);
    const inner=vertex(angleSpan*.84*ca,center+half*.65*sn);
    ring.push([outer,inner]);
  }
  for(let i=0;i<ring.length;i++) {
    const [a,b]=ring[i], [c,d]=ring[(i+1)%ring.length];
    indices.push(a,c,b,b,c,d);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.setIndex(indices); geo.computeVertexNormals();
  mesh(p,geo,m.basinInside,x,y,z).name='Undermount oval washbasin';
  const overflow=mesh(p,new THREE.SphereGeometry(1,16,9),m.cavity,x+sx*center+.006,y-.031,z);
  overflow.scale.set(.0055,.014,.021);
  turn(p,m.drain,x,y-.136,z,[[.015,0],[.019,.001],[.021,.003],[.020,.005],[.015,.005]],1,1,36);
  turn(p,m.cavity,x,y-.135,z,[[.015,0],[0,0]],1,1,24);
  for (const offset of [-.006,.006]) {
    rod(p,m.drain,[x-.012,y-.132,z+offset],[x+.012,y-.132,z+offset],.0014,6);
  }
}

function mixer(p,x,y,z) {
  const tap=labeled(p,'Single-lever basin mixer',x,y,z);
  turn(tap,m.chrome,0,0,0,[[.026,0],[.027,.004],[.026,.008],[.019,.012],[.018,.115],[.016,.122],[0,.122]],1,1,32);
  const spout=rounded(tap,m.chrome,-.049,.094,0,.115,.024,.037,.006);
  spout.rotation.z=.095;
  rod(tap,m.gasket,[-.097,.083,0],[-.097,.077,0],.010,16);
  rod(tap,m.drain,[-.097,.077,0],[-.097,.075,0],.0075,16);
  rod(tap,m.chrome,[0,.116,0],[0,.128,0],.012,22);
  rounded(tap,m.chrome,-.018,.130,0,.067,.009,.024,.004).rotation.z=.066;
}

function detergentJug(p,x,y,z) {
  const group=labeled(p,'Handled mint detergent jug',x,y,z);
  const shape=new THREE.Shape();
  shape.moveTo(-.073,.015); shape.quadraticCurveTo(-.076,.001,-.06,0);
  shape.lineTo(.063,0); shape.quadraticCurveTo(.077,0,.077,.016); shape.lineTo(.077,.146);
  shape.quadraticCurveTo(.077,.166,.049,.185); shape.lineTo(-.011,.215);
  shape.lineTo(-.047,.215); shape.quadraticCurveTo(-.074,.176,-.074,.15); shape.closePath();
  const handle=new THREE.Path();
  handle.moveTo(.028,.069); handle.quadraticCurveTo(.031,.056,.050,.063);
  handle.quadraticCurveTo(.061,.066,.061,.078); handle.lineTo(.061,.145);
  handle.quadraticCurveTo(.060,.171,.040,.161); handle.quadraticCurveTo(.026,.154,.026,.144);
  handle.closePath(); shape.holes.push(handle);
  const body=new THREE.ExtrudeGeometry(shape,{depth:.066,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.003,bevelThickness:.005,curveSegments:10});
  body.rotateY(-Math.PI/2); mesh(group,body,m.green,.033,0,0);
  turn(group,m.capGreen,0,.211,-.03,[[.019,0],[.022,.002],[.023,.017],[.020,.027],[.014,.032],[0,.033]],1,1,28);
  rounded(group,m.paper,-.039,.098,-.026,.002,.09,.046,.0009);
}

function squeezeTube(p,x,y,z,body,band,h) {
  turn(p,m.enamel,x,y,z,[[.014,0],[.014,.012],[.013,.017]],1,1,20);
  turn(p,body,x,y,z,[[.012,.013],[.017,.021],[.021,h*.5],[.024,h-.006],[.024,h-.002],[0,h]],.57,1,26);
  rounded(p,band,x-.0115,y+h*.48,z,.002,.027,.023,.0008);
  box(p,body,x,y+h,z,.013,.003,.049);
}

function wipingCloth(p,x,y,z) {
  const positions=[],uv=[],indices=[],cols=21,rows=10;
  for(let row=0; row<=rows; row++) for(let col=0; col<=cols; col++){
    const u=col/cols,t=row/rows;
    const fold=Math.sin(u*15+t*2.8);
    positions.push((u-.5)*.128+.012*Math.sin(t*5),.006+.012*(1+fold)*Math.sin(Math.PI*t)+.003*t,(t-.5)*.068+.011*Math.sin(u*8));
    uv.push(u,t);
    if(col<cols && row<rows){const i=row*(cols+1)+col; indices.push(i,i+cols+1,i+1,i+1,i+cols+1,i+cols+2);}
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3)); geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setIndex(indices); geo.computeVertexNormals();
  mesh(p,geo,m.cotton,x,y,z).name='Counter wiping cloth';
}

function washstand(p) {
  const cx=1.283, cz=2.745, top=0.865, basinX=1.265, basinZ=3.115;
  const slabShape=new THREE.Shape();
  slabShape.moveTo(-0.842,-0.271); slabShape.lineTo(0.842,-0.271);
  slabShape.lineTo(0.842,0.271); slabShape.lineTo(-0.842,0.271); slabShape.closePath();
  const hole=new THREE.Path();
  hole.absellipse(basinZ-cz,basinX-cx,0.202,0.137,0,Math.PI*2,true,0);
  slabShape.holes.push(hole);
  const geo=new THREE.ExtrudeGeometry(slabShape,{depth:0.036,bevelEnabled:false,curveSegments:26});
  geo.applyMatrix4(new THREE.Matrix4().makeBasis(v(0,0,1),v(1,0,0),v(0,1,0)));
  mesh(p,geo,m.granite,cx,top-0.036,cz);
  box(p,m.granite,1.029,top-0.089,cz,0.029,0.167,1.681);
  box(p,m.granite,1.539,top+0.056,cz,0.024,0.124,1.682);
  for(const z of [cz-0.824,cz+0.824]){
    box(p,m.granite,cx,top-0.087,z,0.535,0.167,0.031);
    rod(p,m.chrome,[1.47,top-0.075,z],[1.50,top-0.28,z],0.010);
  }
  const bowlSeat=top-.044;
  ceramicBowl(p,basinX,bowlSeat,basinZ);
  mixer(p,1.468,top,basinZ);
  curvedTube(p,m.pipe,[[basinX,bowlSeat-.14,basinZ],[basinX,.51,basinZ],[1.313,.45,basinZ],[1.39,.49,basinZ],[1.411,.55,basinZ],[1.55,.55,basinZ]],.021);
  detergentJug(p,1.421,top,2.345);
  turn(p,m.indigo,1.459,top,2.815,[[0,0],[.027,0],[.032,.016],[.028,.141],[.022,.186],[.021,.199],[0,.199]],.90,1,28);
  turn(p,m.indigo,1.459,top+.199,2.815,[[.022,0],[.022,.007],[.019,.009],[0,.009]],.90,1,28);
  squeezeTube(p,1.39,top,2.668,m.enamel,m.ice,.125);
  squeezeTube(p,1.372,top,2.727,m.tubeBlue,m.enamel,.115);
  wipingCloth(p,1.447,top,3.462);
  for(const [z,tint,angle] of [[2.515,m.cotton,.30],[2.533,m.pink,-.20]]) {
    rod(p,tint,[1.375,top+.015,z],[1.349,top+.13,z+angle*.08],.0038);
    const head=mesh(p,new THREE.SphereGeometry(1,10,7),tint,1.345,top+.144,z+angle*.09);
    head.scale.set(.006,.017,.004);head.rotation.z=.2;
  }
  turn(p,m.chrome,1.375,top,2.523,[[0,0],[.025,0],[.03,.084],[.028,.087],[.026,.085],[.022,.006],[0,.006]],1,1,28);
  // Stacked translucent-looking bins support the large laundry bowl by the door.
  const binX=0.773;
  for(const y of [0.17,0.467]){
    box(p,m.storage,binX,y,1.965,0.433,0.273,0.444);
    box(p,m.trim,binX,y+0.137,1.965,0.455,0.018,0.458);
    box(p,m.concrete,binX-0.219,y+0.068,1.965,0.005,0.015,0.111);
  }
  box(p,m.crate,binX,0.623,1.965,0.456,0.033,0.461);
  turn(p,m.basin,binX,0.639,1.971,[[0,0],[0.145,0],[0.182,0.06],[0.221,0.171],
    [0.229,0.177],[0.233,0.185],[0.220,0.19],[0.209,0.18],[0.171,0.066],
    [0.137,0.02],[0,0.02]],0.95,1.03,36);
  const laundry=new THREE.SphereGeometry(1,9,6);
  for (const [x,z,a,s,mat] of [[binX-0.029,1.937,0.48,0.11,m.greyTowel],[binX+0.041,2.002,-0.44,0.092,m.dark]]) {
    const fold=mesh(p,laundry,mat,x,0.696,z); fold.scale.set(s,0.037,s*0.56); fold.rotation.y=a;
  }
  turn(p,m.terracotta,1.26,0.01,2.39,[[0,0],[0.10,0],[0.124,0.19],[0.13,0.195],
    [0.13,0.207],[0.120,0.207],[0.094,0.015],[0,0.015]],1,1,22);
}

function textile(p,mat,cx,top,cz,width,length,folds,phase=0) {
  const pos=[],uv=[],idx=[];
  const cols=40,rows=14,sideVerts=(cols+1)*(rows+1);
  // Two faces drape over the hanger. Soft ridges and a scalloped hem break
  // the silhouette without textures or external images.
  for(let side=0;side<2;side++) {
    for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
      const u=i/cols, t=j/rows, a=u*folds*2*Math.PI+phase;
      const y=top-t*(length-(side?0.06:0))+0.024*Math.cos(2*Math.PI*u)*t+0.009*Math.sin(a)*t;
      const x=cx+(u-0.5)*width*(0.83+0.17*t)+0.010*Math.sin(t*3+phase);
      const z=cz+0.014*Math.sin(a+.22*Math.sin(t*6+u*2))*(0.55+t)+0.012*(side?1:-1)+t*0.013;
      pos.push(x,y,z);
      uv.push(u,1-t);
      if(i<cols&&j<rows){
        const a0=side*sideVerts+j*(cols+1)+i,b=a0+1,c=a0+cols+1;
        if(side) idx.push(a0,c,b,b,c,c+1); else idx.push(a0,b,c,b,c+1,c);
      }
    }
  }
  for(let i=0;i<cols;i++) idx.push(i,i+sideVerts,i+1,i+1,i+sideVerts,i+sideVerts+1);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.setIndex(idx); geo.computeVertexNormals();
  return mesh(p,geo,mat);
}
function clothSheet(p,name,material,cols,rows,point) {
  const pos=[],uv=[],tint=[],indices=[];
  for(let row=0;row<=rows;row++) for(let col=0;col<=cols;col++){
    const u=col/cols, t=row/rows;
    const [x,y,z,shade=1]=point(u,t,row);
    pos.push(x,y,z); uv.push(u,1-t); tint.push(shade,shade,shade);
    if(col<cols && row<rows){
      const a=row*(cols+1)+col, b=a+1, c=a+cols+1;
      indices.push(a,b,c,b,c+1,c);
    }
  }
  const geo=new THREE.BufferGeometry(); geo.setIndex(indices);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(tint,3)); geo.computeVertexNormals();
  const clothMat=material.clone(); clothMat.vertexColors=true;
  return Object.assign(mesh(p,geo,clothMat),{name});
}

function suspendedTowel(p,x,z,width,length,material,wire,phase,name) {
  const hanger=labeled(p,name,x,0,z);
  const y=2.155;
  // The hook wraps across the pole; the triangular shoulders span its length.
  curvedTube(hanger,wire,[[0,2.332,-.023],[0,2.354,-.016],[0,2.36,.002],
    [0,2.349,.018],[0,2.327,.017],[0,2.309,.004],[0,2.278,0]],.0025,20);
  const edge=width/2+.013;
  curvedTube(hanger,wire,[[0,2.279,0],[-.026,2.256,0],[-edge+.026,y+.032,0],[-edge,y+.015,0],
    [-edge+.007,y+.001,0],[-edge+.033,y,0]],.0028,23);
  curvedTube(hanger,wire,[[0,2.279,0],[.026,2.256,0],[edge-.026,y+.032,0],[edge,y+.015,0],
    [edge-.007,y+.001,0],[edge-.033,y,0]],.0028,23);
  rod(hanger,wire,[-edge+.032,y,0],[edge-.032,y,0],.0028,7);
  const panel=36, crown=8, ribbed=material===m.cotton;
  clothSheet(hanger,'Folded towel with woven end bands',material,36,2*panel+crown,(u,t,row)=>{
    let drop,radiusOffset,shoulder=0;
    const rear=row>panel+crown;
    if(row<panel) {drop=1-row/panel; radiusOffset=-.005;}
    else if(rear) {drop=(row-panel-crown)/panel; radiusOffset=.005;}
    else {
      const theta=Math.PI*(row-panel)/crown;
      drop=0; radiusOffset=-.005*Math.cos(theta); shoulder=.005*Math.sin(theta);
    }
    const a=u*Math.PI*2*3.3+phase, fraction=drop*(rear?1:.89);
    const sway=.011*Math.sin(a+drop*.6)*drop+.004*Math.sin(u*24+phase)*drop;
    const px=(u-.5)*width*(1+.032*drop)+.006*Math.sin(drop*2+phase)*drop;
    const py=y+shoulder-length*fraction+(.012*Math.sin(u*5+phase)+.008*Math.sin(a))*drop;
    const pz=radiusOffset*(1+2*drop)+sway+.004*Math.sin(a)*drop;
    const border=ribbed ? (drop>.95 ? .91 : 1) : ((drop>.80&&drop<.85)||(drop>.89&&drop<.94) ? .81 : 1);
    const rib=1-.046*(.5+.5*Math.cos(u*18*Math.PI));
    return [px,py,pz,border*(ribbed?rib:1)];
  });
}

function curtainHardware(p) {
  const rail=labeled(p,'Ceiling suspended drying rail');
  const rackZ=3.265, rackY=2.34;
  rod(rail,m.chrome,[x0+.102,rackY,rackZ],[x1-.087,rackY,rackZ],.013,24);
  for(const x of [x0+.31,x1-.33]) {
    turn(rail,m.chrome,x,height-.017,rackZ,[[.010,0],[.026,.006],[.032,.010],[.032,.017]],1,1,24);
    rod(rail,m.chrome,[x,rackY+.005,rackZ],[x,height-.016,rackZ],.008,14);
    rod(rail,m.drain,[x-.013,rackY,rackZ],[x+.013,rackY,rackZ],.015,20);
  }
  suspendedTowel(rail,.604,rackZ,.354,.813,m.cotton,m.wireBlue,.58,'Blue hanger and ribbed ivory towel');
  suspendedTowel(rail,.194,rackZ,.392,.897,m.greyTowel,m.enamel,1.82,'White hanger and grey bath towel');

  const track=labeled(p,'Slotted aluminium curtain track'), trackZ=3.585;
  const trackX=(x0+x1)/2, span=x1-x0-.10;
  box(track,m.trim,trackX,2.503,trackZ,span,.014,.027);
  for(const dz of [-.0115,.0115]){
    box(track,m.trim,trackX,2.491,trackZ+dz,span,.015,.004);
    box(track,m.chrome,trackX,2.485,trackZ+dz*.78,span,.003,.008);
  }
  for(const end of [-1,1]) box(track,m.enamel,trackX+end*(span/2-.006),2.495,trackZ,.012,.026,.031);
  const center=1.195, width=.41, top=2.432, pleats=8;
  for(let i=0;i<=pleats;i++) {
    const x=center+width*(i/pleats-.5);
    box(track,m.enamel,x,2.484,trackZ,.015,.011,.008);
    curvedTube(track,m.enamel,[[x,2.484,trackZ],[x,2.463,trackZ],
      [x,2.435,trackZ-.006],[x+.01,2.427,trackZ-.006],[x+.012,2.444,trackZ-.008]],.0027,12);
  }
  clothSheet(track,'Gathered cream curtain',m.warm,72,25,(u,t)=>{
    const phase=u*Math.PI*2*pleats;
    const x=center+(u-.5)*width*(1+.20*t)+.013*t;
    const y=top-2.17*t-.008*(1-Math.cos(phase))*(1-t)+.014*Math.sin(phase*.5)*t;
    const z=trackZ-.006-.023*(1-Math.cos(phase+.19*t*Math.sin(u*8)))-.015*t;
    const shade=t>.955 ? .91 : 1;
    return [x,y,z,shade];
  });
}

function outdoors(p) {
  const xc=(x0+x1)/2, width=x1-x0;
  box(p,m.concrete,xc,0.060,z1-0.065,width+0.015,0.164,0.145);
  box(p,m.trim,xc,0.150,z1-0.065,width+0.028,0.023,0.158);
  for(const y of [0.20,1.17]) rod(p,m.rail,[x0+0.015,y,z1-0.061],[x1-0.020,y,z1-0.061],y>1?0.017:0.008);
  for(let i=0;i<=16;i++) {
    const x=x0+0.026+(width-0.052)*i/16;
    rod(p,m.rail,[x,0.161,z1-0.061],[x,1.17,z1-0.061],(i===0||i===16)?0.012:0.0065,7);
  }
  // Partial vertical sun screen at the washstand end of the outer opening.
  for(let i=0;i<6;i++) box(p,m.slat,0.955+0.112*i,1.304,z1-0.033,0.035,2.284,0.047);
  curtainHardware(p);
  textile(p,m.dark,0.18,1.17,z1-0.068,0.105,0.34,2,0.41);
  textile(p,m.greyTowel,-0.30,1.17,z1-0.068,0.15,0.25,2,1.14);
}

export function makeBalcony() {
  const group=new THREE.Group(), sinkWall=new THREE.Group(), ceiling=new THREE.Group();
  group.name='Balcony'; sinkWall.name='Sink wall and mirror'; ceiling.name='Balcony roof';
  group.add(sinkWall,ceiling);
  shell(group,sinkWall,ceiling); washstand(group); outdoors(group);
  return {group,sinkWall,ceiling};
}
