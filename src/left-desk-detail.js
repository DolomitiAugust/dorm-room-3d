import * as THREE from 'three';

// Store fractional thread coverage in alpha. Mip levels average the strands
// into a dark scrim when the individual openings are smaller than a pixel.
function chairMeshMaterial() {
  const n = 64, rgba = new Uint8Array(n * n * 4);
  const smooth = (t) => { t = Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
  const strand = (t) => 1 - smooth((Math.abs(t - Math.round(t)) - .13) / .11);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u=(x+.5)/n, v=(y+.5)/n;
    const warp=strand(u+v), weft=strand(u-v);
    const coverage=1-(1-warp)*(1-weft);
    const shade=Math.round(53 + 14*warp + 4*weft);
    const i=(y*n+x)*4;
    rgba.set([shade,shade+2,shade+3,Math.round(255*(.22+.75*coverage))],i);
  }
  const map = new THREE.DataTexture(rgba,n,n);
  map.name = 'Diamond office mesh';
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.anisotropy = 4;
  map.generateMipmaps = true; map.needsUpdate = true;
  return new THREE.MeshStandardMaterial({
    name:'Left office chair open weave', map, transparent:true, depthWrite:false,
    side:THREE.DoubleSide, forceSinglePass:true, roughness:.94,
  });
}

function chairBack(p, { cable }) {
  const vertex = (u,v) => {
    const side = 2 * u - 1;
    const width = .176 + .047 * Math.sin(Math.PI * (.07 + .88*v));
    const crown = (.018 * v ** 3 + .012 * (1-v) ** 4) * Math.abs(side) ** 5;
    return [side * width,.46 + .438*v - crown*v + crown*(1-v),
      -.175 - .070*v + .036*side*side + .019*Math.sin(v*Math.PI*2)];
  };
  const pos=[], uv=[], tris=[], cols=18, rows=20;
  for(let j=0;j<=rows;j++) for(let i=0;i<=cols;i++) {
    const u=i/cols, v=j/rows;
    pos.push(...vertex(u,v)); uv.push(u*40,v*40);
    if(i<cols && j<rows) {
      const a=j*(cols+1)+i;
      tris.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1);
    }
  }
  const geom=new THREE.BufferGeometry();
  geom.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  geom.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geom.setIndex(tris); geom.computeVertexNormals();
  p.add(new THREE.Mesh(geom,chairMeshMaterial()));
  for(const side of [0,1]) cable(p,Array.from({length:11},(_,i)=>vertex(side,i/10)),.007,'graphite',18);
  for(const edge of [0,1]) cable(p,Array.from({length:11},(_,i)=>vertex(i/10,edge)),.007,'graphite',18);
}

export function addLeftTaskChair(scene, kit) {
  const { group,roundBlock,rod,oval,can,cable,foldedCloth }=kit;
  const chair=group(scene,-1.01,0,-1.82,Math.PI-.17);
  const ivory='#d7dbd4', rubber='#292b2b';
  can(chair,0,.21,0,.027,.27,'silver');
  can(chair,0,.277,0,.038,.134,'charcoal');
  can(chair,0,.102,0,.05,.065,ivory);
  for(let i=0;i<5;i++) {
    const spoke=group(chair,0,0,0,i*2*Math.PI/5+.18);
    cable(spoke,[[0,.116,0],[0,.105,.083],[0,.085,.171],[0,.064,.247]],.016,ivory,12);
    rod(spoke,[0,.065,.243],[0,.034,.249],.012,ivory);
    for(const side of [-1,1]) {
      const wheel=can(spoke,side*.012,.028,.25,.026,.017,rubber);
      wheel.rotation.z=Math.PI/2;
      const hub=can(spoke,side*.022,.028,.25,.013,.003,ivory);
      hub.rotation.z=Math.PI/2;
    }
  }
  roundBlock(chair,0,.402,-.002,.356,.043,.35,.028,ivory);
  const seat=roundBlock(chair,0,.443,0,.40,.063,.40,.035,'iron');
  seat.scale.y=.94;
  for(const side of [-1,1]) {
    cable(chair,[[side*.157,.40,.061],[side*.202,.431,.088],[side*.217,.542,.061],[side*.219,.59,.055]],.012,ivory);
    roundBlock(chair,side*.219,.598,.019,.044,.021,.189,.010,ivory);
    cable(chair,[[side*.134,.40,-.081],[side*.171,.451,-.199],[side*.159,.55,-.208],[side*.118,.644,-.224]],.013,ivory);
  }
  chairBack(chair,kit);
  const coat=group(chair,-.013,.496,-.005,-.09);
  oval(coat,.015,0,.03,.17,.038,.135,'iron');
  foldedCloth(coat,-.071,-.004,.144,.17,.21,.13,'ink',.7);
  oval(coat,.104,.025,-.032,.072,.042,.09,'charcoal');
}

function wireHanger(parent,x,y,z,width,color,kit) {
  const {group,cable,rod}=kit;
  const h=group(parent,x,y,z);
  cable(h,[[0,.016,0],[.015,.029,0],[.024,.018,0],[.015,0,0],[0,-.019,0],[0,-.033,0]],.0035,color,15);
  for(const s of [-1,1]) rod(h,[0,-.031,0],[s*width/2,-.107,0],.0035,color);
  rod(h,[-width/2,-.107,0],[width/2,-.107,0],.0035,color);
  return h;
}

function cupboard(p,kit) {
  const {group,box,roundBlock,rod,woodDoor,foldedCloth,bottle,book}=kit;
  const leftDoor=woodDoor(p,-.456,1.747,.052,.448,.67,-1.41);
  const innerHanger=wireHanger(leftDoor,.235,.221,-.044,.246,'tweed',kit);
  foldedCloth(innerHanger,-.004,-.108,-.003,.199,.33,0,'rose',.8);
  const rightDoor=woodDoor(p,.456,1.747,.052,.448,.67,1.31);
  wireHanger(rightDoor,-.226,.008,.054,.217,'#ac758c',kit);
  // The white shelf is a freestanding riser on four steel legs.
  for(const x of [-.391,.391]) for(const z of [-.235,-.004])
    rod(p,[x,1.418,z],[x,1.724,z],.0054,'silver');
  for(const z of [-.251,.011]) box(p,0,1.722,z,.808,.016,.012,'white');
  for(const x of [-.40,.40]) box(p,x,1.722,-.12,.011,.016,.262,'white');
  for(let i=0;i<16;i++) box(p,-.377+i*.050,1.724,-.12,.012,.009,.250,'white');
  for(const [i,w] of [.024,.039,.022,.027,.025].entries())
    book(p,-.339+i*.041,1.414,-.108,w,.226+(i%3)*.026,.151,['paper','plum','paper','binding','linen'][i],i<2?-.038:.016);
  // A U-shaped sheet-metal bookend, open through the center.
  box(p,-.103,1.421,-.055,.106,.006,.109,'linen');
  for(const x of [-.137,-.082]) box(p,x,1.473,-.004,.012,.11,.007,'linen');
  roundBlock(p,-.109,1.526,-.004,.066,.016,.007,.005,'linen');
  roundBlock(p,.254,1.453,-.093,.179,.075,.122,.010,'linen');
  box(p,.248,1.492,-.090,.078,.002,.011,'graphite');
  const leaf=box(p,.244,1.51,-.087,.056,.045,.002,'paper'); leaf.rotation.z=.28;
  for(const [i,c] of ['blue','paper','binding','paper'].entries()) {
    const b=group(p,-.159+(i%2)*.023,1.742+i*.023,-.157,(i-1)*.044);
    box(b,0,0,0,.307,.018,.151,'paper');
    for(const s of [-1,1]) box(b,0,s*.01,0,.314,.003,.155,c);
  }
  roundBlock(p,-.09,1.87,-.187,.223,.108,.094,.006,'charcoal');
  for(const [x,z,h] of [[-.285,-.005,.094],[-.174,-.003,.113]]) {
    bottle(p,x,1.733,z,.025,h,'white','white');
    box(p,x,1.767,z+.024,.020,.037,.003,'linen');
  }
  for(const [i,c] of ['plum','cotton','olive'].entries()) {
    const fold=roundBlock(p,.211+(i%2)*.029,1.75+i*.032,-.108,.217-i*.013,.039,.132,.015,c);
    fold.rotation.z=(i-1)*.061;
  }
}

function racketAndClips(p,kit) {
  const {group,rod,cable,foldedCloth}=kit;
  const rack=group(p,.493,1.43,-.118,Math.PI*.5);
  const cx=0, cy=0, rx=.085, ry=.112;
  for(const [r,c] of [[.005,'charcoal'],[.002,'binding']]) {
    const points=Array.from({length:33},(_,i)=>{
      const a=i*Math.PI/16;
      return [cx+(rx+(r===.002?.004:0))*Math.cos(a),cy+ry*Math.sin(a),r===.002?.001:0];
    });
    cable(rack,points,r,c,40);
  }
  for(let n=-5;n<=5;n++){
    const f=n/6, radius=Math.sqrt(1-f*f);
    rod(rack,[rx*f,-ry*radius,0],[rx*f,ry*radius,0],.0009,'moss',5);
    rod(rack,[-rx*radius,ry*f,0],[rx*radius,ry*f,0],.0009,'moss',5);
  }
  rod(rack,[0,-.107,0],[0,-.267,0],.0027,'silver');
  rod(rack,[0,-.255,0],[0,-.34,0],.006,'charcoal');
  const hanger=group(p,.503,1.12,-.123,Math.PI/2);
  cable(hanger,[[-.149,-.047,0],[-.094,-.009,0],[0,.01,0],[.097,-.008,0],[.148,-.047,0]],.004,'olive');
  for(const [x,drop,w,h,c] of [[-.106,.037,.081,.21,'blue'],[-.048,.021,.070,.22,'cotton'],[.019,.010,.093,.32,'ochre'],[.096,.029,.082,.22,'pale']]){
    rod(hanger,[x,-drop,0],[x,-drop-.027,.004],.003,'silver');
    foldedCloth(hanger,x,-drop-.028,0,w,h,.12,c,1+x*11);
  }
}

function keyboard(p,kit) {
  const {group,roundBlock,box}=kit;
  const k=group(p,.050,.795,.104,-.035);
  roundBlock(k,0,0,0,.447,.012,.142,.006,'graphite');
  const pitch=.0185, d=.018, cap='#353739', legend='#a4aaa6';
  function key(left,row,w,mark=false) {
    const x=left+w/2, z=-.058+row*.022;
    roundBlock(k,x,.008,z,w-.0024,.0049,d,.0026,cap);
    if(mark) box(k,x-w*.17,.0109,z-.002,.0034,.0007,.0009,legend);
  }
  const upper=[...Array(12).fill(1)];
  const lower=[
    [1,1,1,1,1,1,1,1,1,1,1,1,1.65],
    [1.40,...upper],
    [1.60,...Array(10).fill(1),1.85],
    [2,...Array(9).fill(1),2.6],
    [1.3,1.15,1.15,5.35,1.25,1.25,1.4],
  ];
  for(let c=0;c<13;c++) key(-.213+c*.0194,0,.0165,c%2===0);
  lower.forEach((row,r)=>{
    let x=-.215;
    for(const [n,w] of row.entries()) { key(x,r+1,pitch*w,r<4&&(n%3!==1)); x+=pitch*w; }
  });
  for(const [c,r] of [[1,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2],[1,4],[0,5],[1,5],[2,5]])
    key(.053+c*.017,r,.016);
  for(let r=0;r<6;r++) for(let c=0;c<4;c++){
    if(r===5&&c===1) continue;
    key(.124+c*.022,r,r===5&&c===0?.041:.019,true);
  }
}

function lampAndDisplay(p,kit){
  const {group,roundBlock,box,oval,rod,can,cable}=kit;
  const lamp=group(p,-.213,.787,-.147,-.13);
  oval(lamp,0,.009,0,.078,.009,.060,'white');
  can(lamp,0,.066,0,.022,.112,'white');
  const neck=roundBlock(lamp,0,.177,-.005,.018,.15,.018,.006,'white');
  neck.rotation.x=-.055;
  const head=oval(lamp,.015,.246,.008,.060,.074,.017,'white');
  head.rotation.y=.33;
  oval(lamp,.018,.246,-.005,.05,.066,.004,'warm').rotation.y=.33;
  const bulb=new THREE.PointLight(0xffb165,.94,1.05,2);
  bulb.position.set(-.185,1.077,-.160); p.add(bulb);
  // Wrapped packs raising the rectangular monitor foot.
  const lift=group(p,.099,.787,-.141,-.018);
  roundBlock(lift,0,.036,0,.243,.068,.152,.010,'white');
  for(const s of [-1,1]) box(lift,s*.088,.036,0,.018,.073,.154,'moss');
  roundBlock(lift,0,.076,-.006,.233,.013,.158,.005,'graphite');
  can(lift,0,.115,-.028,.028,.079,'graphite');
  const display=group(lift,.011,.273,-.033);
  display.rotation.x=-.045;
  roundBlock(display,0,0,0,.482,.280,.025,.006,'charcoal');
  box(display,0,.002,.014,.463,.254,.004,'screen');
  box(display,.197,-.132,.014,.006,.0013,.002,'silver');
  rod(p,[-.450,1.26,-.118],[-.366,1.26,-.118],.009,'white');
  const phones=group(p,-.370,1.246,-.119,.90);
  cable(phones,[[-.068,-.060,0],[-.069,.003,0],[-.051,.059,0],[0,.080,0],[.052,.054,0],[.071,-.006,0],[.067,-.060,0]],.008,'graphite',24);
  cable(phones,[[-.046,.051,0],[-.021,.065,0],[.009,.065,0],[.043,.047,0]],.0085,'ink',14);
  for(const side of [-1,1]){
    oval(phones,side*.064,-.062,0,.018,.042,.034,'charcoal');
    oval(phones,side*.051,-.062,0,.012,.037,.030,'iron');
  }
}

function desktop(p,kit){
  const {group,box,can,cable,roundBlock,rod}=kit;
  lampAndDisplay(p,kit); keyboard(p,kit);
  cable(p,[[.087,.875,-.175],[.203,.8,-.147],[.169,.791,-.039],[-.106,.792,.011],[-.185,.792,-.017],[-.192,.801,-.143]],.0025,'charcoal',30);
  cable(p,[[-.171,1.417,-.040],[-.222,1.291,.062],[-.229,.985,.114],[-.254,.803,.238],[-.260,.724,.306],[-.255,.506,.322]],.0023,'black',28);
  cable(p,[[-.144,.797,.105],[-.201,.793,.143],[-.221,.792,.207],[-.249,.794,.270],[-.249,.752,.302]],.0018,'#983e3f',18);
  const mask=group(p,-.09,.799,.208,.22);
  roundBlock(mask,0,0,0,.082,.009,.051,.008,'pale');
  for(let i=0;i<3;i++) box(mask,0,.005,-.012+i*.011,.07,.0014,.002,'white');
  for(const s of [-1,1]) cable(mask,[[s*.038,.002,-.016],[s*.052,.008,-.007],[s*.056,.005,.017],[s*.035,.002,.017]],.0012,'white',10);
  const pen=group(p,.349,.794,.16,.15);
  rod(pen,[0,0,-.062],[0,0,.047],.0031,'#b34945');
  rod(pen,[0,0,.044],[0,0,.057],.0021,'silver');
  roundBlock(p,.047,.790,.244,.067,.003,.043,.002,'paper').rotation.y=-.19;
  roundBlock(p,-.341,.809,-.13,.065,.044,.061,.014,'tweed');
  can(p,-.292,.796,-.045,.013,.016,'olive');
  // Drawer face shows a round keyed barrel, close to the front lip.
  const lock=can(p,0,.704,.268,.011,.006,'silver'); lock.rotation.x=Math.PI/2;
  box(p,0,.704,.272,.0018,.008,.002,'charcoal');
  const grommet=can(p,-.048,.82,-.278,.028,.007,'linen'); grommet.rotation.x=Math.PI/2;
  const hole=can(p,-.048,.82,-.273,.022,.005,'graphite'); hole.rotation.x=Math.PI/2;
}

export function addLeftDeskDetails(p,kit) {
  cupboard(p,kit);
  racketAndClips(p,kit);
  desktop(p,kit);
}
