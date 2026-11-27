import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const directory = process.argv[2] ? path.resolve(process.argv[2]) : fileURLToPath(new URL('../docs/', import.meta.url));
const modulePath = process.env.PLAYWRIGHT_CORE_MODULE;
const { chromium } = await import(modulePath ? pathToFileURL(path.resolve(modulePath)).href : 'playwright-core');
const views = ['空间总览', '中央过道', '左侧书桌', '右侧书桌', '黑帘床尾', '面向阳台', '阳台洗漱区', '卫生间', '俯看布局'];
const prefix = '/dorm-room-3d/';

async function startServer() {
  const types = {'.js':'text/javascript', '.css':'text/css', '.html':'text/html; charset=utf-8',
    '.webp':'image/webp', '.glb':'model/gltf-binary', '.txt':'text/plain'};
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      if (!pathname.startsWith(prefix) || request.method !== 'GET') {
        response.writeHead(404).end(); return;
      }
      const file = path.resolve(directory, pathname.slice(prefix.length) || 'index.html');
      const relative = path.relative(directory, file);
      if (relative.startsWith('..') || path.isAbsolute(relative)) {
        response.writeHead(403).end(); return;
      }
      const body = await readFile(file);
      response.writeHead(200, {'content-type':types[path.extname(file)] || 'application/octet-stream'}).end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error',reject);
    server.listen(0,'127.0.0.1',resolve);
  });
  return {server, origin:'http://127.0.0.1:' + server.address().port};
}

async function nextPaint(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

// Decode the composited WebGL image. Reading the source canvas after its frame
// is presented can return an empty buffer when preserveDrawingBuffer is false.
async function checkFrame(page, overview) {
  const png = await page.locator('#model').screenshot({
    type:'png', style:'#stage > :not(#model) { visibility: hidden !important; }',
  });
  const result = await page.evaluate(async ({data,overview}) => {
    const raw = Uint8Array.from(atob(data), c => c.charCodeAt(0));
    const bitmap = await createImageBitmap(new Blob([raw], {type:'image/png'}));
    const sample = document.createElement('canvas'); sample.width=48; sample.height=36;
    const ctx = sample.getContext('2d');
    ctx.drawImage(bitmap,bitmap.width*.05,bitmap.height*.05,bitmap.width*.9,bitmap.height*.9,0,0,48,36);
    const pixels = ctx.getImageData(0,0,48,36).data;
    const histogram = new Map();
    for(let i=0;i<pixels.length;i+=4) {
      const key=(pixels[i]>>4)*256+(pixels[i+1]>>4)*16+(pixels[i+2]>>4);
      histogram.set(key,(histogram.get(key) || 0)+1);
    }
    let webp;
    if (overview) {
      const full = document.createElement('canvas'); full.width=bitmap.width; full.height=bitmap.height;
      full.getContext('2d').drawImage(bitmap,0,0);
      webp=full.toDataURL('image/webp',.91).split(',')[1];
    }
    bitmap.close();
    return {colors:histogram.size, dominant:Math.max(...histogram.values())/(48*36), sample:sample.toDataURL(), webp};
  }, {data:png.toString('base64'),overview});
  assert(result.colors>=8 && result.dominant<.97, 'The model canvas contains too little visible geometry');
  return {hash:createHash('sha256').update(result.sample).digest('hex'), webp:result.webp};
}

async function selectView(page, name) {
  const button = page.locator('#views').getByRole('button',{name,exact:true});
  await button.click();
  await nextPaint(page);
  assert.equal(await button.getAttribute('aria-pressed'),'true');
  assert.equal((await page.locator('#view-name').textContent()).trim(),name);
}

async function checkWalking(page) {
  await selectView(page,'中央过道');
  const toggle=page.locator('#walk-toggle');
  await toggle.click(); await nextPaint(page);
  assert.equal(await toggle.getAttribute('aria-pressed'),'true');
  assert(await page.locator('#walk-pad').isVisible());
  const plan=await page.locator('#plan').evaluate(canvas=>canvas.toDataURL());
  await page.keyboard.down('w');
  try {
    await page.waitForFunction(before=>document.querySelector('#plan').toDataURL()!==before,plan,{timeout:12000});
  } finally {
    await page.keyboard.up('w');
  }
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-pressed'),'false');
  assert(await page.locator('#walk-pad').isHidden());
}

function validateModel(bytes) {
  assert(bytes.length>=28 && bytes.toString('ascii',0,4)==='glTF','Missing GLB header');
  assert.equal(bytes.readUInt32LE(4),2); assert.equal(bytes.readUInt32LE(8),bytes.length);
  const jsonLength = bytes.readUInt32LE(12), binaryAt=20+jsonLength;
  assert.equal(bytes.toString('ascii',16,20),'JSON');
  assert(binaryAt+8<=bytes.length && binaryAt%4===0);
  const data = JSON.parse(bytes.toString('utf8',20,binaryAt));
  const size = bytes.readUInt32LE(binaryAt);
  assert.equal(bytes.readUInt32LE(binaryAt+4),0x004e4942);
  assert.equal(binaryAt+8+size,bytes.length);
  assert.equal(data.asset.version,'2.0');
  assert(data.meshes?.length && data.scenes?.length,'Empty model');
  assert.equal(data.buffers.length,1); assert(!data.buffers[0].uri);
  const logicalSize=data.buffers[0].byteLength;
  assert(logicalSize<=size && size-logicalSize<=3);
  assert(data.materials.some(m=>Number.isInteger(m.pbrMetallicRoughness?.baseColorTexture?.index)),'No textured surface');
  assert(data.images?.length && data.textures?.length,'The exported model has no embedded textures');
  for (const image of data.images) {
    assert(!image.uri && Number.isInteger(image.bufferView),'Texture is external');
    const view=data.bufferViews[image.bufferView], offset=view.byteOffset || 0;
    assert.equal(view.buffer,0);
    assert(view.byteLength>=12 && offset>=0 && offset+view.byteLength<=logicalSize,'Invalid texture bounds');
    const at=binaryAt+8+offset;
    const valid = image.mimeType==='image/png' ? bytes.subarray(at,at+8).equals(Buffer.from('89504e470d0a1a0a','hex'))
      : image.mimeType==='image/jpeg' ? bytes[at]===0xff && bytes[at+1]===0xd8
      : image.mimeType==='image/webp' && bytes.toString('ascii',at,at+4)==='RIFF' && bytes.toString('ascii',at+8,at+12)==='WEBP';
    assert(valid,'Invalid embedded image: '+image.mimeType);
  }
  return data;
}

const {server,origin} = await startServer();
let browser;
try {
  browser = await chromium.launch({
    ...(process.env.CHROME_EXECUTABLE ? {executablePath:process.env.CHROME_EXECUTABLE} : {}),
    args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'],
  });
  const context=await browser.newContext({
    viewport:{width:1360,height:860}, deviceScaleFactor:1, reducedMotion:'reduce', serviceWorkers:'block',
  });
  const failures=[];
  await context.route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin===origin || ['data:','blob:'].includes(url.protocol)) await route.continue();
    else { failures.push('External request: '+url.origin); await route.abort(); }
  });
  const page=await context.newPage();
  page.on('pageerror',error=>failures.push(error.message));
  page.on('console',msg=>{if(msg.type()==='error') failures.push(msg.text());});
  page.on('response',r=>{if(r.status()>=400) failures.push(r.status()+' '+r.url());});
  await page.goto(origin+prefix+'?export=1');
  await page.locator('#stage[data-ready="true"]').waitFor({timeout:60000});
  assert(await page.locator('#fallback').isHidden(),'WebGL fallback is active');
  assert.equal(await page.locator('#views button').count(),views.length);
  const frames=new Set(); let preview;
  for(const [i,name] of views.entries()) {
    await selectView(page,name);
    const frame=await checkFrame(page,i===0);
    assert(!frames.has(frame.hash),'Two views rendered identically: '+name);
    frames.add(frame.hash);
    if(i===0) preview=Buffer.from(frame.webp,'base64');
    console.log('Verified view: '+name);
  }
  for (const [hash,name] of [['bed-end','黑帘床尾'],['left','左侧书桌'],['right','右侧书桌']]) {
    await page.evaluate(h=>{location.hash=h;},hash);
    await page.waitForFunction(label=>document.querySelector('#view-name').textContent===label,name);
  }
  assert(preview.toString('ascii',0,4)==='RIFF' && preview.toString('ascii',8,12)==='WEBP');
  assert.equal(preview.readUInt32LE(4)+8,preview.length);
  await checkWalking(page);
  const [download]=await Promise.all([
    page.waitForEvent('download',{timeout:90000}), page.evaluate(()=>window.exportDormModel()),
  ]);
  assert.equal(await download.failure(),null);
  assert.equal(download.suggestedFilename(),'dorm-room.glb');
  const model=await readFile(await download.path());
  const gltf=validateModel(model);
  for (const name of ['Grey zippered mesh bed end', 'Ivory zipper piping', 'Upright ribbed grey suitcase', 'Olive coat draped over luggage']) {
    assert(gltf.nodes.some(n=>n.name===name && Number.isInteger(n.mesh)), 'Missing bed-end detail: '+name);
  }
  const chairMesh = gltf.materials.find(m=>m.name==='Left office chair open weave');
  assert(chairMesh?.alphaMode==='BLEND' && chairMesh.doubleSided && chairMesh.pbrMetallicRoughness.baseColorTexture, 'Missing perforated chair back');
  assert(gltf.materials.some(m=>m.name==='Clear reusable bottle' && m.alphaMode==='BLEND'), 'Missing clear bottle on the right desk');
  const doorNode=gltf.nodes.find(node=>node.name==='Inward-opening bathroom door');
  assert(doorNode?.matrix, 'Missing bathroom door transform');
  const m=doorNode.matrix;
  assert(m[14]>2.65 && m[14]<2.77 && m[12]<-.46, 'Hinge must sit in the outer portion of the balcony');
  assert(m[8]<-.90, 'Bathroom door must swing inward towards negative X');
  assert.deepEqual(failures,[],'Frontend or network errors: '+failures.join('; '));
  await Promise.all([writeFile(path.join(directory,'dorm-room.glb'),model),writeFile(path.join(directory,'preview.webp'),preview)]);
  console.log('Verified walking and GLB: '+gltf.meshes.length+' meshes, '+gltf.images.length+' embedded images, '+model.length+' bytes.');
} finally {
  await browser?.close();
  server.closeAllConnections();
  await new Promise(resolve=>server.close(resolve));
}
