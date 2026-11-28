var N0=Object.defineProperty;var Ul=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var U0=(i,t)=>{for(var e in t)N0(i,e,{get:t[e],enumerable:!0})};function F0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wf(){let i=mo("canvas");return i.style.display="block",i}function Gh(...i){let t="THREE."+i.shift();wr?wr("log",t,...i):console.log(t,...i)}function Af(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Af(i);let t="THREE."+i.shift();if(wr)wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Af(i);let t="THREE."+i.shift();if(wr)wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Hs(...i){let t=i.join(" ");t in ud||(ud[t]=!0,Jt(...i))}function Rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Vh(i,t){return(i%t+t)%t}function B0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function z0(i,t,e){return i!==t?(e-i)/(t-i):0}function lo(i,t,e){return(1-e)*i+e*t}function H0(i,t,e,n){return lo(i,t,1-Math.exp(-e*n))}function k0(i,t=1){return t-Math.abs(Vh(i,t*2)-t)}function G0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function V0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function W0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function X0(i,t){return i+Math.random()*(t-i)}function q0(i){return i*(.5-Math.random())}function Y0(i){i!==void 0&&(dd=i);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Z0(i){return i*co}function J0(i){return i*Ar}function K0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function j0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function If(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pf(i,t){if(t.constructor===Float32Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Q0(){let i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:t,whitePoint:n,transfer:po,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Rr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}function Vl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function $l(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Os.fromArray(i,r);let a=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=t.dot(Os),l=e.dot(Os),h=n.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function mm(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ts,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ia);return l<e.near||l>e.far?null:{distance:l,point:Ia.clone(),object:i}}function Pa(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,wa),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ra);let h=mm(i,t,e,n,wa,Aa,Ra,wd);if(h){let u=new D;ms.getBarycoord(wd,wa,Aa,Ra,u),s&&(h.uv=ms.getInterpolatedAttribute(s,a,c,l,u,new rt)),r&&(h.uv1=ms.getInterpolatedAttribute(r,a,c,l,u,new rt)),o&&(h.normal=ms.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};ms.getNormal(wa,Aa,Ra,f.normal),h.face=f,h.barycoord=u}return h}function Ua(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),e.distanceSqToSegment(tc,ec,ih,Pd)>n)return;ih.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ih);if(!(l<t.near||l>t.far))return{distance:l,point:Pd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function qh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}function Fd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function xm(i,t){let e=1-i;return e*e*t}function ym(i,t){return 2*(1-i)*i*t}function Mm(i,t){return i*i*t}function ho(i,t,e,n){return xm(i,t)+ym(i,e)+Mm(i,n)}function vm(i,t){let e=1-i;return e*e*e*t}function bm(i,t){let e=1-i;return 3*e*e*i*t}function Sm(i,t){return 3*(1-i)*i*i*t}function Em(i,t){return i*i*i*t}function uo(i,t,e,n,s){return vm(i,t)+bm(i,e)+Sm(i,n)+Em(i,s)}function Tm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Df(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Im(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Co(r,o,e,a,c,l,0),o}function Df(i,t,e,n,s){let r;if(s===km(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Od(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Od(o/n|0,i[o],i[o+1],r);return r&&Pr(r,r.next)&&(Po(r),r=r.next),r}function Ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Pr(e,e.next)||Be(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Um(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Am(i,n,s,r):wm(i)){t.push(c.i,i.i,l.i),Po(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rm(Ws(i),t),Co(i,t,e,n,s,r,2)):o===2&&Cm(i,t,e,n,s,r):Co(Ws(i),t,e,n,s,r,1);break}}}function wm(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&ao(s,a,r,c,o,l,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Am(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),g=dh(d,p,t,e,n),y=dh(_,m,t,e,n),v=i.prevZ,M=i.nextZ;for(;v&&v.z>=g&&M&&M.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ao(a,h,c,u,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ao(a,h,c,u,l,f,M.x,M.y)&&Be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&ao(a,h,c,u,l,f,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&ao(a,h,c,u,l,f,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Pr(n,s)&&Uf(n,e,e.next,s)&&Io(n,s)&&Io(s,n)&&(t.push(n.i,e.i,s.i),Po(e),Po(e.next),e=i=s),e=e.next}while(e!==i);return Ws(e)}function Cm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Bm(o,a)){let c=Ff(o,a);o=Ws(o,o.next),c=Ws(c,c.next),Co(o,t,e,n,s,r,0),Co(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Im(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Df(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Om(l))}s.sort(Pm);for(let r=0;r<s.length;r++)e=Lm(s[r],e);return e}function Pm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Lm(i,t){let e=Dm(i,t);if(!e)return t;let n=Ff(e,i);return Ws(n,n.next),Ws(e,e.next)}function Dm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Pr(i,e))return e;do{if(Pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Nf(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Io(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Nm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Nm(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Um(i,t,e,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Om(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Nf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ao(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Nf(i,t,e,n,s,r,o,a)}function Bm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zm(i,t)&&(Io(i,t)&&Io(t,i)&&Hm(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Pr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Pr(i,t){return i.x===t.x&&i.y===t.y}function Uf(i,t,e,n){let s=Oa(Be(i,t,e)),r=Oa(Be(i,t,n)),o=Oa(Be(e,n,i)),a=Oa(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&Fa(i,e,t)||r===0&&Fa(i,n,t)||o===0&&Fa(e,i,n)||a===0&&Fa(e,t,n))}function Fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Oa(i){return i>0?1:i<0?-1:0}function zm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Uf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Io(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Hm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ff(i,t){let e=fh(i.i,i.x,i.y),n=fh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Od(i,t,e,n){let s=fh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Po(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Bd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Vm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Wm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}function js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=js(i[e]);for(let s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}function xr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Of(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Of(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Zm(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}function kd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Kh(i,t,e,n){let s=sg(n);switch(e){case Fh:return i*t;case Ic:return i*t/s.components*s.byteLength;case Pc:return i*t/s.components*s.byteLength;case ws:return i*t*2/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case Oh:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case Dc:return i*t*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Oc:return Math.max(i,16)*Math.max(t,8)/4;case Nc:case Fc:return Math.max(i,8)*Math.max(t,8)/2;case Bc:case zc:case kc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Yo:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zo:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sg(i){switch(i){case Xn:case Lh:return{byteLength:1,components:1};case Hr:case Dh:case Qn:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case bi:case Ac:case hi:return{byteLength:4,components:1};case Nh:case Uh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Ss,Es,Yd,yh,Zd,Xs,Jd,Fr,Ts,vn,Re,qs,Or,Mh,vh,bh,Kd,Ys,$d,jd,Qd,tf,ef,nf,sf,rf,Sh,Eh,of,af,cf,lf,hf,uf,df,ff,pf,Va,Wa,Xa,br,qa,Ya,Za,Ja,Sc,mf,gf,Bi,Th,wh,Ah,Go,Rh,Ch,Ih,Ph,Zs,Br,Ec,Tc,fn,ai,Sr,tn,wc,Js,Pe,zr,Ze,Xn,Lh,Dh,Hr,Ac,bi,hi,Qn,Rc,Cc,Ks,Nh,Uh,Fh,Oh,bn,Ki,es,Ic,Pc,ws,Lc,Dc,Vo,Wo,Xo,qo,Nc,Uc,Fc,Oc,Bc,zc,Hc,kc,Gc,Yo,Vc,Wc,Xc,qc,Yc,Zc,Jc,Kc,$c,jc,Qc,tl,el,nl,il,sl,rl,ol,al,cl,Zo,ll,ks,Er,ka,ch,lh,hh,uh,_f,Jo,xf,ti,Te,fo,po,Se,Ga,yf,Mf,vf,bf,Bh,Sf,Ef,zh,Hh,Tf,kh,ci,Tr,ud,wr,Cf,Mi,Rn,dd,co,Ar,qt,$h,rt,Bn,jh,D,Bl,fd,Qh,ee,zl,pd,md,ge,ar,Rr,tm,$i,em,kl,Pn,tu,Le,Ka,zn,go,$a,bc,he,cr,_i,nm,im,hs,ga,Zn,gd,_d,Li,_o,sm,xd,lr,Wi,_a,to,rm,om,yd,Md,vd,bd,am,hr,Gl,we,$t,cm,Cr,Lf,us,xa,Kt,Cn,Di,xi,Xi,Wl,qi,ur,dr,Sd,Xl,ql,Yl,Zl,Jl,Kl,ms,Ni,Yi,yi,ya,fr,pr,mr,ds,fs,Fs,eo,Ma,va,Os,Qe,ba,lm,en,xo,yo,mt,hm,no,jl,ji,um,oi,Ql,gr,Jn,io,dn,ne,th,dm,fm,On,pm,vi,Zi,eh,Sa,Ea,Gs,ja,Ed,Bs,Ta,Td,wa,Aa,Ra,nh,Ca,wd,Ia,Lt,Hn,Mo,_r,Ad,La,Rd,gm,so,ro,kn,zs,_m,Da,gs,Cd,Qa,_s,tc,ec,Id,oo,Na,ih,Pd,nc,Ld,Dd,Vs,xs,vo,Qi,ts,bo,So,ze,ys,We,Kn,Ir,ic,Nd,Ud,sh,rh,oh,He,Eo,sc,To,rc,wo,Ao,Ro,oc,ac,Ui,pn,ph,Pi,Gn,Gm,Fi,Vn,Lo,$n,Mn,nn,Do,hl,qm,Ym,li,cc,ue,No,Uo,lc,hc,Ms,uc,dc,fc,pc,jn,vs,mc,gc,_c,Fo,bs,xc,yc,Bf,Mc,Lr,Oo,ah,Vd,Wd,Bo,za,Ha,Ii,zo,ps,Xd,qd,In,mh,Oi,Ho,gh,Dr,yr,Mr,Nr,vc,Zh,Km,Jh,$m,jm,Qm,tg,eg,ng,ig,_h,be,Kv,Ur,eu,xh,ko,nu=Ul(()=>{Ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Yd=0,yh=1,Zd=2,Xs=1,Jd=2,Fr=3,Ts=0,vn=1,Re=2,qs=0,Or=1,Mh=2,vh=3,bh=4,Kd=5,Ys=100,$d=101,jd=102,Qd=103,tf=104,ef=200,nf=201,sf=202,rf=203,Sh=204,Eh=205,of=206,af=207,cf=208,lf=209,hf=210,uf=211,df=212,ff=213,pf=214,Va=0,Wa=1,Xa=2,br=3,qa=4,Ya=5,Za=6,Ja=7,Sc=0,mf=1,gf=2,Bi=0,Th=1,wh=2,Ah=3,Go=4,Rh=5,Ch=6,Ih=7,Ph=300,Zs=301,Br=302,Ec=303,Tc=304,fn=1e3,ai=1001,Sr=1002,tn=1003,wc=1004,Js=1005,Pe=1006,zr=1007,Ze=1008,Xn=1009,Lh=1010,Dh=1011,Hr=1012,Ac=1013,bi=1014,hi=1015,Qn=1016,Rc=1017,Cc=1018,Ks=1020,Nh=35902,Uh=35899,Fh=1021,Oh=1022,bn=1023,Ki=1026,es=1027,Ic=1028,Pc=1029,ws=1030,Lc=1031,Dc=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,Nc=35840,Uc=35841,Fc=35842,Oc=35843,Bc=36196,zc=37492,Hc=37496,kc=37488,Gc=37489,Yo=37490,Vc=37491,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Jc=37813,Kc=37814,$c=37815,jc=37816,Qc=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,cl=36284,Zo=36285,ll=36286,ks=2300,Er=2301,ka=2302,ch=2303,lh=2400,hh=2401,uh=2402,_f=3200,Jo=0,xf=1,ti="",Te="srgb",fo="srgb-linear",po="linear",Se="srgb",Ga=7680,yf=519,Mf=512,vf=513,bf=514,Bh=515,Sf=516,Ef=517,zh=518,Hh=519,Tf=35044,kh="300 es",ci=2e3,Tr=2001;ud={},wr=null;Cf={[Va]:Va,[Xa]:Za,[qa]:qa,[br]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:br},Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,co=Math.PI/180,Ar=180/Math.PI;qt={DEG2RAD:co,RAD2DEG:Ar,generateUUID:$s,clamp:oe,euclideanModulo:Vh,mapLinear:B0,inverseLerp:z0,lerp:lo,damp:H0,pingpong:k0,smoothstep:G0,smootherstep:V0,randInt:W0,randFloat:X0,randFloatSpread:q0,seededRandom:Y0,degToRad:Z0,radToDeg:J0,isPowerOfTwo:K0,ceilPowerOfTwo:$0,floorPowerOfTwo:Wh,setQuaternionFromProperEuler:j0,normalize:Pf,denormalize:If},$h=class $h{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$h.prototype.isVector2=!0;rt=$h,Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),v=Math.sin(y);g=Math.sin(g*y)/v,a=Math.sin(a*y)/v,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*d-l*f,t[e+1]=c*p+h*f+l*u-a*d,t[e+2]=l*p+h*d+a*f-c*u,t[e+3]=h*p-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jh=class jh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bl.copy(this).projectOnVector(t),this.sub(Bl)}reflect(t){return this.sub(Bl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jh.prototype.isVector3=!0;D=jh,Bl=new D,fd=new Bn,Qh=class Qh{constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],v=s[4],M=s[7],b=s[2],S=s[5],x=s[8];return r[0]=o*_+a*y+c*b,r[3]=o*m+a*v+c*S,r[6]=o*g+a*M+c*x,r[1]=l*_+h*y+u*b,r[4]=l*m+h*v+u*S,r[7]=l*g+h*M+u*x,r[2]=f*_+d*y+p*b,r[5]=f*m+d*v+p*S,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(t,e)),this}rotate(t){return Hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-t)),this}translate(t,e){return Hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Qh.prototype.isMatrix3=!0;ee=Qh,zl=new ee,pd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge=Q0();Rr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ar===void 0&&(ar=mo("canvas")),ar.width=t.width,ar.height=t.height;let s=ar.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ar}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tm=0,$i=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hl(s[o].image)):r.push(Hl(s[o]))}else r=Hl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};em=0,kl=new D,Pn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=Pe,o=Ze,a=bn,c=Xn,l=i.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=$s(),this.name="",this.source=new $i(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fn:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Sr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fn:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Sr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Ph;Pn.DEFAULT_ANISOTROPY=1;tu=class tu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,M=(d+1)/2,b=(g+1)/2,S=(h+f)/4,x=(u+_)/4,E=(p+m)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=S/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tu.prototype.isVector4=!0;Le=tu,Ka=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $i(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},go=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},$a=class extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},bc=class bc{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+p*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=p+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f+_*a,e[4]=p*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;e[0]=c*h,e[4]=p*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+p,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nm,t,im)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),hs.crossVectors(n,Zn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),hs.crossVectors(n,Zn)),hs.normalize(),ga.crossVectors(Zn,hs),s[0]=hs.x,s[4]=ga.x,s[8]=Zn.x,s[1]=hs.y,s[5]=ga.y,s[9]=Zn.y,s[2]=hs.z,s[6]=ga.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],v=n[7],M=n[11],b=n[15],S=s[0],x=s[4],E=s[8],L=s[12],R=s[1],A=s[5],C=s[9],U=s[13],P=s[2],B=s[6],H=s[10],z=s[14],it=s[3],W=s[7],K=s[11],$=s[15];return r[0]=o*S+a*R+c*P+l*it,r[4]=o*x+a*A+c*B+l*W,r[8]=o*E+a*C+c*H+l*K,r[12]=o*L+a*U+c*z+l*$,r[1]=h*S+u*R+f*P+d*it,r[5]=h*x+u*A+f*B+d*W,r[9]=h*E+u*C+f*H+d*K,r[13]=h*L+u*U+f*z+d*$,r[2]=p*S+_*R+m*P+g*it,r[6]=p*x+_*A+m*B+g*W,r[10]=p*E+_*C+m*H+g*K,r[14]=p*L+_*U+m*z+g*$,r[3]=y*S+v*R+M*P+b*it,r[7]=y*x+v*A+M*B+b*W,r[11]=y*E+v*C+M*H+b*K,r[15]=y*L+v*U+M*z+b*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],_=t[7],m=t[11],g=t[15],y=c*d-l*f,v=a*d-l*u,M=a*f-c*u,b=o*d-l*h,S=o*f-c*h,x=o*u-a*h;return e*(_*y-m*v+g*M)-n*(p*y-m*b+g*S)+s*(p*v-_*b+g*x)-r*(p*M-_*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],_=t[13],m=t[14],g=t[15],y=e*a-n*o,v=e*c-s*o,M=e*l-r*o,b=n*c-s*a,S=n*l-r*a,x=s*l-r*c,E=h*_-u*p,L=h*m-f*p,R=h*g-d*p,A=u*m-f*_,C=u*g-d*_,U=f*g-d*m,P=y*U-v*C+M*A+b*R-S*L+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(a*U-c*C+l*A)*B,t[1]=(s*C-n*U-r*A)*B,t[2]=(_*x-m*S+g*b)*B,t[3]=(f*S-u*x-d*b)*B,t[4]=(c*R-o*U-l*L)*B,t[5]=(e*U-s*R+r*L)*B,t[6]=(m*M-p*x-g*v)*B,t[7]=(h*x-f*M+d*v)*B,t[8]=(o*C-a*R+l*E)*B,t[9]=(n*R-e*C-r*E)*B,t[10]=(p*S-_*M+g*y)*B,t[11]=(u*M-h*S-d*y)*B,t[12]=(a*L-o*A-c*E)*B,t[13]=(e*A-n*L+s*E)*B,t[14]=(_*v-p*b-m*y)*B,t[15]=(h*b-u*v+f*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=c*l,v=c*h,M=c*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(_+g))*b,s[1]=(d+M)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+v)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length(),a=cr.set(s[4],s[5],s[6]).length(),c=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_i.copy(this);let l=1/o,h=1/a,u=1/c;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===ci)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Tr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ci,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===ci)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Tr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};bc.prototype.isMatrix4=!0;he=bc,cr=new D,_i=new he,nm=new D(0,0,0),im=new D(1,1,1),hs=new D,ga=new D,Zn=new D,gd=new he,_d=new Bn,Li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";_o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sm=0,xd=new D,lr=new Bn,Wi=new he,_a=new D,to=new D,rm=new D,om=new Bn,yd=new D(1,0,0),Md=new D(0,1,0),vd=new D(0,0,1),bd={type:"added"},am={type:"removed"},hr={type:"childadded",child:null},Gl={type:"childremoved",child:null},we=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Li,n=new Bn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ee}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_a.copy(t):_a.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(to,_a,this.up):Wi.lookAt(_a,to,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(Wi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),hr.child=t,this.dispatchEvent(hr),hr.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,t,rm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,om,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new D(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$t=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},xa={h:0,s:0,l:0};Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=Vh(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ge.workingToColorSpace(Cn.copy(this),t),Math.round(oe(Cn.r*255,0,255))*65536+Math.round(oe(Cn.g*255,0,255))*256+Math.round(oe(Cn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Te){ge.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(xa);let n=lo(us.h,xa.h,e),s=lo(us.s,xa.s,e),r=lo(us.l,xa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Kt;Kt.NAMES=Lf;Di=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new D,Xi=new D,Wl=new D,qi=new D,ur=new D,dr=new D,Sd=new D,Xl=new D,ql=new D,Yl=new D,Zl=new Le,Jl=new Le,Kl=new Le,ms=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Xi.subVectors(n,e),Wl.subVectors(t,e);let o=xi.dot(xi),a=xi.dot(Xi),c=xi.dot(Wl),l=Xi.dot(Xi),h=Xi.dot(Wl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zl,r.x),o.addScaledVector(Jl,r.y),o.addScaledVector(Kl,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Xi.subVectors(t,e),xi.cross(Xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),xi.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,n),dr.subVectors(r,n),Xl.subVectors(t,n);let c=ur.dot(Xl),l=dr.dot(Xl);if(c<=0&&l<=0)return e.copy(n);ql.subVectors(t,s);let h=ur.dot(ql),u=dr.dot(ql);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(ur,o);Yl.subVectors(t,r);let d=ur.dot(Yl),p=dr.dot(Yl);if(p>=0&&d<=p)return e.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(dr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Sd.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Sd,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(n).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(t.matrixWorld),this.union(ya)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),Ma.subVectors(this.max,eo),fr.subVectors(t.a,eo),pr.subVectors(t.b,eo),mr.subVectors(t.c,eo),ds.subVectors(pr,fr),fs.subVectors(mr,pr),Fs.subVectors(fr,mr);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Fs.z,Fs.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Fs.z,0,-Fs.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Fs.y,Fs.x,0];return!$l(e,fr,pr,mr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,fr,pr,mr,Ma))?!1:(va.crossVectors(ds,fs),e=[va.x,va.y,va.z],$l(e,fr,pr,mr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,ya=new Ni,fr=new D,pr=new D,mr=new D,ds=new D,fs=new D,Fs=new D,eo=new D,Ma=new D,va=new D,Os=new D;Qe=new D,ba=new rt,lm=0,en=class extends Mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):If(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pf(t,this.array)}},xo=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}},yo=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}},mt=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=new Ni,no=new D,jl=new D,ji=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(no,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(jl)),this.expandByPoint(no.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},um=0,oi=new he,Ql=new we,gr=new D,Jn=new Ni,io=new Ni,dn=new D,ne=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F0(t)?yo:xo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Jn.min,io.min),Jn.expandByPoint(dn),dn.addVectors(Jn.max,io.max),Jn.expandByPoint(dn)):(Jn.expandByPoint(io.min),Jn.expandByPoint(io.max))}Jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(t,l),dn.add(gr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new D,c[L]=new D;let h=new D,u=new D,f=new D,d=new rt,p=new rt,_=new rt,m=new D,g=new D;function y(L,R,A){l[L]=l[R]=l[A]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,A),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(C),a[L].add(m),a[R].add(m),a[A].add(m),c[L].add(g),c[R].add(g),c[A].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,R=v.length;L<R;++L){let A=v[L],C=A.start,U=A.count;for(let P=C,B=C+U;P<B;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let M=new D,b=new D,S=new D,x=new D;function E(L){S.fromBufferAttribute(s,L),x.copy(S);let R=a[L];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),b.crossVectors(x,R);let C=b.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,C)}for(let L=0,R=n.count;L<R;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new en(f,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new D,dm=new D,fm=new ee,On=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=th.subVectors(n,e).cross(dm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fm.getNormalMatrix(t),s=this.coplanarPoint(th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pm=0,vi=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Or,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Eh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new On().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Zi=new D,eh=new D,Sa=new D,Ea=new D,Gs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){eh.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),Ea.copy(this.origin).sub(eh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=Ea.dot(this.direction),c=-Ea.dot(Sa),l=Ea.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(eh).addScaledVector(Sa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(c),b=Math.abs(l),S=Math.abs(h),x,E,L,R,A,C,U,P,B,H,z,it;if(M>=b&&M>=S?(L=c,C=u,B=p,it=g,c>=0?(x=l,E=h,R=f,A=d,U=_,P=m,H=y,z=v):(x=h,E=l,R=d,A=f,U=m,P=_,H=v,z=y)):b>=S?(L=l,C=f,B=_,it=y,l>=0?(x=h,E=c,R=d,A=u,U=m,P=p,H=v,z=g):(x=c,E=h,R=u,A=d,U=p,P=m,H=g,z=v)):(L=h,C=d,B=m,it=v,h>=0?(x=c,E=l,R=u,A=f,U=p,P=_,H=g,z=y):(x=l,E=c,R=f,A=u,U=_,P=p,H=y,z=g)),L===0)return null;let W=x/L,K=E/L,$=1/L,bt=R-W*C,Bt=A-K*C,q=U-W*B,ut=P-K*B,Ct=H-W*it,et=z-K*it,Z=Ct*ut-et*q,st=bt*et-Bt*Ct,Wt=q*Bt-ut*bt;if(s){if(Z<0||st<0||Wt<0)return null}else if((Z<0||st<0||Wt<0)&&(Z>0||st>0||Wt>0))return null;let xt=Z+st+Wt;if(xt===0)return null;let Pt=$*(Z*C+st*B+Wt*it);return(xt>0?Pt<0:Pt>0)?null:this.at(Pt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ja=class extends vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ed=new he,Bs=new Gs,Ta=new ji,Td=new D,wa=new D,Aa=new D,Ra=new D,nh=new D,Ca=new D,wd=new D,Ia=new D,Lt=class extends we{constructor(t=new ne,e=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(nh.fromBufferAttribute(u,t),o?Ca.addScaledVector(nh,h):Ca.addScaledVector(nh.sub(e),h))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(Ta.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ta,Td)===null||Bs.origin.distanceToSquared(Td)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Ed),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let S=a.getX(M),x=a.getX(M+1),E=a.getX(M+2);s=Pa(this,g,t,n,l,h,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),M=a.getX(m+2);s=Pa(this,o,t,n,l,h,u,y,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,b=v;M<b;M+=3){let S=M,x=M+1,E=M+2;s=Pa(this,g,t,n,l,h,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,v=m+1,M=m+2;s=Pa(this,o,t,n,l,h,u,y,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};Hn=class extends Pn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=tn,h=tn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mo=class extends en{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_r=new he,Ad=new he,La=[],Rd=new Ni,gm=new he,so=new Lt,ro=new ji,kn=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),Rd.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_r),ro.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),t.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_r),Ad.multiplyMatrices(n,_r),so.matrixWorld=Ad,so.raycast(t,La);for(let o=0,a=La.length;o<a;o++){let c=La[o];c.instanceId=r,c.object=this,e.push(c)}La.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hn(new Float32Array(s*this.count),s,this.count,Ic,hi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new ji,_m=new rt(.5,.5),Da=new D,gs=class{constructor(t=new On,e=new On,n=new On,s=new On,r=new On,o=new On){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-p,b-y).normalize(),s[1].setComponents(l+o,d+h,g+p,b+y).normalize(),s[2].setComponents(l+a,d+u,g+_,b+v).normalize(),s[3].setComponents(l-a,d-u,g-_,b-v).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,g-m,b-M).normalize();else if(s[4].setComponents(l-c,d-f,g-m,b-M).normalize(),e===ci)s[5].setComponents(l+c,d+f,g+m,b+M).normalize();else if(e===Tr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=_m.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Da.x=s.normal.x>0?t.max.x:t.min.x,Da.y=s.normal.y>0?t.max.y:t.min.y,Da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cd=new he,Qa=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gs),n[s].setFromProjectionMatrix(Cd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new gs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},_s=class extends vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new D,ec=new D,Id=new he,oo=new Gs,Na=new ji,ih=new D,Pd=new D,nc=class extends we{constructor(t=new ne,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new mt(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Na.copy(n.boundingSphere),Na.applyMatrix4(s),Na.radius+=r,t.ray.intersectsSphere(Na)===!1)return;Id.copy(s).invert(),oo.copy(t.ray).applyMatrix4(Id);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=h.getX(_),y=h.getX(_+1),v=Ua(this,t,oo,c,g,y,_);v&&e.push(v)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=Ua(this,t,oo,c,_,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=Ua(this,t,oo,c,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Ua(this,t,oo,c,p-1,d,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ld=new D,Dd=new D,Vs=class extends nc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ld.fromBufferAttribute(e,s),Dd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ld.distanceTo(Dd);t.setAttribute("lineDistance",new mt(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},xs=class extends Pn{constructor(t=[],e,n,s,r,o,a,c,l,h,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},vo=class extends Pn{constructor(t=[],e=Zs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Pn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ts=class extends Pn{constructor(t,e,n=bi,s,r,o,a=tn,c=tn,l,h=Ki,u=1){if(h!==Ki&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $i(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bo=class extends ts{constructor(t,e=bi,n=Zs,s,r,o=tn,a=tn,c,l=Ki){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},So=class extends Pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ze=class i extends ne{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function p(_,m,g,y,v,M,b,S,x,E,L){let R=M/x,A=b/E,C=M/2,U=b/2,P=S/2,B=x+1,H=E+1,z=0,it=0,W=new D;for(let K=0;K<H;K++){let $=K*A-U;for(let bt=0;bt<B;bt++){let Bt=bt*R-C;W[_]=Bt*y,W[m]=$*v,W[g]=P,l.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[g]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(bt/x),u.push(1-K/E),z+=1}}for(let K=0;K<E;K++)for(let $=0;$<x;$++){let bt=f+$+B*K,Bt=f+$+B*(K+1),q=f+($+1)+B*(K+1),ut=f+($+1)+B*K;c.push(bt,Bt,ut),c.push(Bt,q,ut),it+=6}a.addGroup(d,it,L),d+=it,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ys=class i extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},We=class i extends ne{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function y(){let M=new D,b=new D,S=0,x=(e-t)/n;for(let E=0;E<=r;E++){let L=[],R=E/r,A=R*(e-t)+t;for(let C=0;C<=s;C++){let U=C/s,P=U*c+a,B=Math.sin(P),H=Math.cos(P);b.x=A*B,b.y=-R*n+m,b.z=A*H,u.push(b.x,b.y,b.z),M.set(B,x,H).normalize(),f.push(M.x,M.y,M.z),d.push(U,1-R),L.push(p++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=_[L][E],A=_[L+1][E],C=_[L+1][E+1],U=_[L][E+1];(t>0||L!==0)&&(h.push(R,A,U),S+=3),(e>0||L!==r-1)&&(h.push(A,C,U),S+=3)}l.addGroup(g,S,0),g+=S}function v(M){let b=p,S=new rt,x=new D,E=0,L=M===!0?t:e,R=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),p++;let A=p;for(let C=0;C<=s;C++){let P=C/s*c+a,B=Math.cos(P),H=Math.sin(P);x.x=L*H,x.y=m*R,x.z=L*B,u.push(x.x,x.y,x.z),f.push(0,R,0),S.x=B*.5+.5,S.y=H*.5*R+.5,d.push(S.x,S.y),p++}for(let C=0;C<s;C++){let U=b+C,P=A+C;M===!0?h.push(P,P+1,U):h.push(P+1,P,U),E+=3}l.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new rt:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],o=[],a=new D,c=new he;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ir=class extends Kn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ic=class extends Ir{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Nd=new D,Ud=new D,sh=new qh,rh=new qh,oh=new qh,He=class extends Kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ud.subVectors(s[0],s[1]).add(s[0]),l=Ud);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),sh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),rh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),oh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(sh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),rh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),oh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(sh.calc(c),rh.calc(c),oh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Eo=class extends Kn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sc=class extends Kn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(uo(t,s.x,r.x,o.x,a.x),uo(t,s.y,r.y,o.y,a.y),uo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Kn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rc=class extends Kn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wo=class extends Kn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Kn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ho(t,s.x,r.x,o.x),ho(t,s.y,r.y,o.y),ho(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Fd(a,c.x,l.x,h.x,u.x),Fd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:He,CubicBezierCurve:Eo,CubicBezierCurve3:sc,EllipseCurve:Ir,LineCurve:To,LineCurve3:rc,QuadraticBezierCurve:wo,QuadraticBezierCurve3:Ao,SplineCurve:Ro}),ac=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ui=class extends ac{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new To(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wo(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Eo(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Ir(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pn=class extends Ui{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ui().fromJSON(s))}return this}};ph=class{static triangulate(t,e,n=2){return Tm(t,e,n)}},Pi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bd(t),zd(n,t);let o=t.length;e.forEach(Bd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,zd(n,e[c]);let a=ph.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Gn=class i extends ne{constructor(t=new pn([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new mt(s,3)),this.setAttribute("uv",new mt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Gm,v,M=!1,b,S,x,E;if(g){v=g.getSpacedPoints(h),M=!0,f=!1;let Y=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,Y),S=new D,x=new D,E=new D}f||(m=0,d=0,p=0,_=0);let L=a.extractPoints(l),R=L.shape,A=L.holes;if(!Pi.isClockWise(R)){R=R.reverse();for(let Y=0,at=A.length;Y<at;Y++){let lt=A[Y];Pi.isClockWise(lt)&&(A[Y]=lt.reverse())}}function U(Y){let lt=10000000000000001e-36,wt=Y[0];for(let ft=1;ft<=Y.length;ft++){let jt=ft%Y.length,ot=Y[jt],Ht=ot.x-wt.x,Gt=ot.y-wt.y,Vt=Ht*Ht+Gt*Gt,F=Math.max(Math.abs(ot.x),Math.abs(ot.y),Math.abs(wt.x),Math.abs(wt.y)),Ne=lt*F*F;if(Vt<=Ne){Y.splice(jt,1),ft--;continue}wt=ot}}U(R),A.forEach(U);let P=A.length,B=R;for(let Y=0;Y<P;Y++){let at=A[Y];R=R.concat(at)}function H(Y,at,lt){return at||Qt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(at,lt)}let z=R.length;function it(Y,at,lt){let wt,ft,jt,ot=Y.x-at.x,Ht=Y.y-at.y,Gt=lt.x-Y.x,Vt=lt.y-Y.y,F=ot*ot+Ht*Ht,Ne=ot*Vt-Ht*Gt;if(Math.abs(Ne)>Number.EPSILON){let se=Math.sqrt(F),xe=Math.sqrt(Gt*Gt+Vt*Vt),pt=at.x-Ht/se,Ve=at.y+ot/se,Zt=lt.x-Vt/xe,te=lt.y+Gt/xe,I=((Zt-pt)*Vt-(te-Ve)*Gt)/(ot*Vt-Ht*Gt);wt=pt+ot*I-Y.x,ft=Ve+Ht*I-Y.y;let T=wt*wt+ft*ft;if(T<=2)return new rt(wt,ft);jt=Math.sqrt(T/2)}else{let se=!1;ot>Number.EPSILON?Gt>Number.EPSILON&&(se=!0):ot<-Number.EPSILON?Gt<-Number.EPSILON&&(se=!0):Math.sign(Ht)===Math.sign(Vt)&&(se=!0),se?(wt=-Ht,ft=ot,jt=Math.sqrt(F)):(wt=ot,ft=Ht,jt=Math.sqrt(F/2))}return new rt(wt/jt,ft/jt)}let W=[];for(let Y=0,at=B.length,lt=at-1,wt=Y+1;Y<at;Y++,lt++,wt++)lt===at&&(lt=0),wt===at&&(wt=0),W[Y]=it(B[Y],B[lt],B[wt]);let K=[],$,bt=W.concat();for(let Y=0,at=P;Y<at;Y++){let lt=A[Y];$=[];for(let wt=0,ft=lt.length,jt=ft-1,ot=wt+1;wt<ft;wt++,jt++,ot++)jt===ft&&(jt=0),ot===ft&&(ot=0),$[wt]=it(lt[wt],lt[jt],lt[ot]);K.push($),bt=bt.concat($)}let Bt;if(m===0)Bt=Pi.triangulateShape(B,A);else{let Y=[],at=[];for(let lt=0;lt<m;lt++){let wt=lt/m,ft=d*Math.cos(wt*Math.PI/2),jt=p*Math.sin(wt*Math.PI/2)+_;for(let ot=0,Ht=B.length;ot<Ht;ot++){let Gt=H(B[ot],W[ot],jt);st(Gt.x,Gt.y,-ft),wt===0&&Y.push(Gt)}for(let ot=0,Ht=P;ot<Ht;ot++){let Gt=A[ot];$=K[ot];let Vt=[];for(let F=0,Ne=Gt.length;F<Ne;F++){let se=H(Gt[F],$[F],jt);st(se.x,se.y,-ft),wt===0&&Vt.push(se)}wt===0&&at.push(Vt)}}Bt=Pi.triangulateShape(Y,at)}let q=Bt.length,ut=p+_;for(let Y=0;Y<z;Y++){let at=f?H(R[Y],bt[Y],ut):R[Y];M?(x.copy(b.normals[0]).multiplyScalar(at.x),S.copy(b.binormals[0]).multiplyScalar(at.y),E.copy(v[0]).add(x).add(S),st(E.x,E.y,E.z)):st(at.x,at.y,0)}for(let Y=1;Y<=h;Y++)for(let at=0;at<z;at++){let lt=f?H(R[at],bt[at],ut):R[at];M?(x.copy(b.normals[Y]).multiplyScalar(lt.x),S.copy(b.binormals[Y]).multiplyScalar(lt.y),E.copy(v[Y]).add(x).add(S),st(E.x,E.y,E.z)):st(lt.x,lt.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let at=Y/m,lt=d*Math.cos(at*Math.PI/2),wt=p*Math.sin(at*Math.PI/2)+_;for(let ft=0,jt=B.length;ft<jt;ft++){let ot=H(B[ft],W[ft],wt);st(ot.x,ot.y,u+lt)}for(let ft=0,jt=A.length;ft<jt;ft++){let ot=A[ft];$=K[ft];for(let Ht=0,Gt=ot.length;Ht<Gt;Ht++){let Vt=H(ot[Ht],$[Ht],wt);M?st(Vt.x,Vt.y+v[h-1].y,v[h-1].x+lt):st(Vt.x,Vt.y,u+lt)}}}Ct(),et();function Ct(){let Y=s.length/3;if(f){let at=0,lt=z*at;for(let wt=0;wt<q;wt++){let ft=Bt[wt];Wt(ft[2]+lt,ft[1]+lt,ft[0]+lt)}at=h+m*2,lt=z*at;for(let wt=0;wt<q;wt++){let ft=Bt[wt];Wt(ft[0]+lt,ft[1]+lt,ft[2]+lt)}}else{for(let at=0;at<q;at++){let lt=Bt[at];Wt(lt[2],lt[1],lt[0])}for(let at=0;at<q;at++){let lt=Bt[at];Wt(lt[0]+z*h,lt[1]+z*h,lt[2]+z*h)}}n.addGroup(Y,s.length/3-Y,0)}function et(){let Y=s.length/3,at=0;Z(B,at),at+=B.length;for(let lt=0,wt=A.length;lt<wt;lt++){let ft=A[lt];Z(ft,at),at+=ft.length}n.addGroup(Y,s.length/3-Y,1)}function Z(Y,at){let lt=Y.length;for(;--lt>=0;){let wt=lt,ft=lt-1;ft<0&&(ft=Y.length-1);for(let jt=0,ot=h+m*2;jt<ot;jt++){let Ht=z*jt,Gt=z*(jt+1),Vt=at+wt+Ht,F=at+ft+Ht,Ne=at+ft+Gt,se=at+wt+Gt;xt(Vt,F,Ne,se)}}}function st(Y,at,lt){c.push(Y),c.push(at),c.push(lt)}function Wt(Y,at,lt){Pt(Y),Pt(at),Pt(lt);let wt=s.length/3,ft=y.generateTopUV(n,s,wt-3,wt-2,wt-1);zt(ft[0]),zt(ft[1]),zt(ft[2])}function xt(Y,at,lt,wt){Pt(Y),Pt(at),Pt(wt),Pt(at),Pt(lt),Pt(wt);let ft=s.length/3,jt=y.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);zt(jt[0]),zt(jt[1]),zt(jt[3]),zt(jt[1]),zt(jt[2]),zt(jt[3])}function Pt(Y){s.push(c[Y*3+0]),s.push(c[Y*3+1]),s.push(c[Y*3+2])}function zt(Y){r.push(Y.x),r.push(Y.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oc[s.type]().fromJSON(s)),new i(n,t.options)}},Gm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new rt(r,o),new rt(a,c),new rt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new rt(o,1-c),new rt(l,1-u),new rt(f,1-p),new rt(_,1-g)]:[new rt(a,1-c),new rt(h,1-u),new rt(d,1-p),new rt(m,1-g)]}};Fi=class i extends ne{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new rt,d=new D,p=new D,_=new D,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let y=0;y<=e;y++){let v=n+y*h*s,M=Math.sin(v),b=Math.cos(v);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*M,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=y/e,f.y=S/(t.length-1),a.push(f.x,f.y);let x=c[3*S+0]*M,E=c[3*S+1],L=c[3*S+0]*b;l.push(x,E,L)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){let M=v+y*t.length,b=M,S=M+t.length,x=M+t.length+1,E=M+1;r.push(b,S,E),r.push(x,E,S)}this.setIndex(r),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(a,2)),this.setAttribute("normal",new mt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Vn=class i extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let v=0;v<l;v++){let M=v*u-r;p.push(M,-y,0),_.push(0,0,1),m.push(v/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let v=y+l*g,M=y+l*(g+1),b=y+1+l*(g+1),S=y+1+l*g;d.push(v,M,S),d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Lo=class i extends ne{constructor(t=new pn([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(r,3)),this.setAttribute("uv",new mt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Pi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Pi.isClockWise(y)===!0&&(p[m]=y.reverse())}let _=Pi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],v=y[0]+u,M=y[1]+u,b=y[2]+u;n.push(v,M,b),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Wm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};$n=class i extends ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,M=o+v*a,b=t*Math.cos(M),S=Math.sqrt(t*t-b*b),x=0;g===0&&o===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let L=E/e,R=s+L*r;u.x=-S*Math.cos(R),u.y=b,u.z=S*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(L+x,1-v),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=h[g][y+1],M=h[g][y],b=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(v,M,S),(g!==n-1||c<Math.PI)&&d.push(M,b,S)}this.setIndex(d),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(_,3)),this.setAttribute("uv",new mt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mn=class i extends ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new D,d=new D,p=new D;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),l.push(d.x,d.y,d.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,v=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(g,y,M),c.push(y,v,M)}this.setIndex(c),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},nn=class i extends ne{constructor(t=new Ao(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new rt,h=new D,u=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),y(),g()}function m(v){h=t.getPointAt(v/e,h);let M=o.normals[v],b=o.binormals[v];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,E=Math.sin(x),L=-Math.cos(x);c.x=L*M.x+E*b.x,c.y=L*M.y+E*b.y,c.z=L*M.z+E*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function g(){for(let v=1;v<=e;v++)for(let M=1;M<=s;M++){let b=(s+1)*(v-1)+(M-1),S=(s+1)*v+(M-1),x=(s+1)*v+M,E=(s+1)*(v-1)+M;p.push(b,S,E),p.push(S,x,E)}}function y(){for(let v=0;v<=e;v++)for(let M=0;M<=s;M++)l.x=v/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new oc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Do=class extends vi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};hl={clone:js,merge:Ln},qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,li=class extends vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=Xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new he().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cc=class extends li{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ue=class extends vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},No=class extends ue{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Uo=class extends vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lc=class extends vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hc=class extends vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hh:r=t,a=2*e-n;break;case uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hh:o=t,c=2*n-e;break;case uh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+y*o[l+b]+v*o[c+b]+M*o[u+b];return r}},dc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},fc=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pc=class extends Ms{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=d*f+p*2,y=u[g],v=u[g+1],M=t*f+p*2,b=h[M],S=h[M+1],x=Jm(n,e,y,b,s);r[p]=Of(x,_,v,S,m)}return r}};jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xr(e,this.TimeBufferType),this.values=xr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xr(t.times,Array),values:xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ba(t.settings)&&(n.settings={inTangents:xr(t.settings.inTangents,Array),outTangents:xr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case Er:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return Er;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ba(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ba(this.settings)&&(Gd(this.settings.inTangents,t),Gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Qt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Qt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&O0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Qt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[f+p]||_!==e[d+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Er;vs=class extends jn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ks;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;mc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};mc.prototype.ValueTypeName="color";gc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};gc.prototype.ValueTypeName="number";_c=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fo=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;bs=class extends jn{constructor(t,e,n){super(t,e,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=ks;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};xc.prototype.ValueTypeName="vector";yc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new yc,Mc=class{constructor(t){this.manager=t!==void 0?t:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";Lr=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oo=class extends Lr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ah=new he,Vd=new D,Wd=new D,Bo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vd),Wd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Tr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},za=new D,Ha=new Bn,Ii=new D,zo=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Ha,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,Ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Ha,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Ha,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new D,Xd=new rt,qd=new rt,In=class extends zo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ar*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,Xd,qd),e.subVectors(qd,Xd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(co*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mh=class extends Bo{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Oi=class extends Lr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ho=class extends zo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gh=class extends Bo{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},yr=-90,Mr=1,Nr=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(yr,Mr,t,e);s.layers=this.layers,this.add(s);let r=new In(yr,Mr,t,e);r.layers=this.layers,this.add(r);let o=new In(yr,Mr,t,e);o.layers=this.layers,this.add(o);let a=new In(yr,Mr,t,e);a.layers=this.layers,this.add(a);let c=new In(yr,Mr,t,e);c.layers=this.layers,this.add(c);let l=new In(yr,Mr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Zh="\\[\\]\\.:\\/",Km=new RegExp("["+Zh+"]","g"),Jh="[^"+Zh+"]",$m="[^"+Zh.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Qm=/(WCOD+)?/.source.replace("WCOD",$m),tg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),ng=new RegExp("^"+jm+Qm+tg+eg+"$"),ig=["material","materials","bones","map"],_h=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Km,"")}static parseTrackName(t){let e=ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=_h;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Kv=new Float32Array(1),Ur=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},eu=class eu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};eu.prototype.isMatrix2=!0;xh=eu,ko=class extends Mi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function op(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rg(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function H_(i,t,e,n,s,r){let o=new Kt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){let M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(y){let v=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,v){let M=d(v);M&&M.isCubeTexture?(l===void 0&&(l=new Lt(new ze(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:js(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ap),l.material.toneMapped=ge.getTransfer(M.colorSpace)!==Se,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Lt(new Vn(2,2),new li({name:"BackgroundMaterial",uniforms:js(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ge.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,v){y.getRGB(ul,Yh(i)),e.buffers.color.setClear(ul.r,ul.g,ul.b,v,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function k_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,C,U,P,B){let H=!1,z=u(A,P,U,C);r!==z&&(r=z,l(r.object)),H=d(A,P,U,B),H&&p(A,P,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(A,C,U,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,C,U,P){let B=P.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let z=A.isInstancedMesh===!0?A.id:0,it=H[z];it===void 0&&(it={},H[z]=it);let W=it[U.id];W===void 0&&(W={},it[U.id]=W);let K=W[B];return K===void 0&&(K=f(c()),W[B]=K),K}function f(A){let C=[],U=[],P=[];for(let B=0;B<e;B++)C[B]=0,U[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:P,object:A,attributes:{},index:null}}function d(A,C,U,P){let B=r.attributes,H=C.attributes,z=0,it=U.getAttributes();for(let W in it)if(it[W].location>=0){let $=B[W],bt=H[W];if(bt===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(bt=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(bt=A.instanceColor)),$===void 0||$.attribute!==bt||bt&&$.data!==bt.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function p(A,C,U,P){let B={},H=C.attributes,z=0,it=U.getAttributes();for(let W in it)if(it[W].location>=0){let $=H[W];$===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&($=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&($=A.instanceColor));let bt={};bt.attribute=$,$&&$.data&&(bt.data=$.data),B[W]=bt,z++}r.attributes=B,r.attributesNum=z,r.index=P}function _(){let A=r.newAttributes;for(let C=0,U=A.length;C<U;C++)A[C]=0}function m(A){g(A,0)}function g(A,C){let U=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;U[A]=1,P[A]===0&&(i.enableVertexAttribArray(A),P[A]=1),B[A]!==C&&(i.vertexAttribDivisor(A,C),B[A]=C)}function y(){let A=r.newAttributes,C=r.enabledAttributes;for(let U=0,P=C.length;U<P;U++)C[U]!==A[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function v(A,C,U,P,B,H,z){z===!0?i.vertexAttribIPointer(A,C,U,B,H):i.vertexAttribPointer(A,C,U,P,B,H)}function M(A,C,U,P){_();let B=P.attributes,H=U.getAttributes(),z=C.defaultAttributeValues;for(let it in H){let W=H[it];if(W.location>=0){let K=B[it];if(K===void 0&&(it==="instanceMatrix"&&A.instanceMatrix&&(K=A.instanceMatrix),it==="instanceColor"&&A.instanceColor&&(K=A.instanceColor)),K!==void 0){let $=K.normalized,bt=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let q=Bt.buffer,ut=Bt.type,Ct=Bt.bytesPerElement,et=ut===i.INT||ut===i.UNSIGNED_INT||K.gpuType===Ac;if(K.isInterleavedBufferAttribute){let Z=K.data,st=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,Wt=K.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt,Z.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let xt=0;xt<W.locationSize;xt++)v(W.location+xt,bt/W.locationSize,ut,$,st*Ct,(Wt+bt/W.locationSize*xt)*Ct,et)}else{if(K.isInstancedBufferAttribute){for(let Z=0;Z<W.locationSize;Z++)g(W.location+Z,K.meshPerAttribute);A.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Z=0;Z<W.locationSize;Z++)m(W.location+Z);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Z=0;Z<W.locationSize;Z++)v(W.location+Z,bt/W.locationSize,ut,$,bt*Ct,bt/W.locationSize*Z*Ct,et)}}else if(z!==void 0){let $=z[it];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(W.location,$);break;case 3:i.vertexAttrib3fv(W.location,$);break;case 4:i.vertexAttrib4fv(W.location,$);break;default:i.vertexAttrib1fv(W.location,$)}}}}y()}function b(){L();for(let A in n){let C=n[A];for(let U in C){let P=C[U];for(let B in P){let H=P[B];for(let z in H)h(H[z].object),delete H[z];delete P[B]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let U in C){let P=C[U];for(let B in P){let H=P[B];for(let z in H)h(H[z].object),delete H[z];delete P[B]}}delete n[A.id]}function x(A){for(let C in n){let U=n[C];for(let P in U){let B=U[P];if(B[A.id]===void 0)continue;let H=B[A.id];for(let z in H)h(H[z].object),delete H[z];delete B[A.id]}}}function E(A){for(let C in n){let U=n[C],P=A.isInstancedMesh===!0?A.id:0,B=U[P];if(B!==void 0){for(let H in B){let z=B[H];for(let it in z)h(z[it].object),delete z[it];delete B[H]}delete U[P],Object.keys(U).length===0&&delete n[C]}}}function L(){R(),o=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function G_(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function V_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==bn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==hi&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Jt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:S}}function W_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new On,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,v=y*4,M=g.clippingState||null;c.value=M,M=h(p,f,v,d);for(let b=0;b!==v;++b)M[b]=e[b];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=d;v!==_;++v,M+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Hf(i,t,e){return new jo(i,{minFilter:Ze,generateMipmaps:t,type:Qn,colorSpace:fo,depthBuffer:e})}function Qo(i,t,e){return new li({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:vn,blending:qs,depthTest:!1,depthWrite:!1})}function K_(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $_(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j_(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kf(){return Qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gf(){return Qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ec||d===Tc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new jo(p.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ec||d===Tc,_=d===Zs||d===Br;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Ec?f.mapping=Zs:d===Tc&&(f.mapping=Br),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function tx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Hs("WebGLRenderer: "+n+" extension not supported."),s}}}function ex(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,v=m.count>=65535?yo:xo,M=new v(Math.ceil(y/3)*6,1),b=M.array;if(_!==null){let x=_.array;g=_.version;for(let E=0,L=0;E<y;E+=3){let R=x[E+0],A=x[E+1],C=x[E+2];b[L++]=R,b[L++]=A,b[L++]=A,b[L++]=C,b[L++]=C,b[L++]=R}}else{g=m.version;for(let x=0,E=0;x<y;x+=3){let L=x+0,R=x+1,A=x+2;b[E++]=L,b[E++]=R,b[E++]=R,b[E++]=A,b[E++]=A,b[E++]=L}}M.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function nx(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ix(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sx(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let L=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",L)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*u),x=new go(S,M,b,u);x.type=hi,x.needsUpdate=!0;let E=v*4;for(let R=0;R<u;R++){let A=m[R],C=g[R],U=y[R],P=M*b*4*R;for(let B=0;B<A.count;B++){let H=B*E;d===!0&&(s.fromBufferAttribute(A,B),S[P+H+0]=s.x,S[P+H+1]=s.y,S[P+H+2]=s.z,S[P+H+3]=0),p===!0&&(s.fromBufferAttribute(C,B),S[P+H+4]=s.x,S[P+H+5]=s.y,S[P+H+6]=s.z,S[P+H+7]=0),_===!0&&(s.fromBufferAttribute(U,B),S[P+H+8]=s.x,S[P+H+9]=s.y,S[P+H+10]=s.z,S[P+H+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new rt(M,b)},n.set(a,f),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rx(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}function ax(i,t,e,n,s,r){let o=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ne;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let u=new cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Lt(h,u),d=new Ho(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,v=[],M=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),c!==null&&c.setSize(b,S);for(let x=0;x<v.length;x++){let E=v[x];E.setSize&&E.setSize(b,S)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let S=o.width,x=o.height;v.length>0&&a===null&&(a=new zn(S,x,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),c=new zn(S,x,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&v.some(L=>L.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&l===null&&(l=new ts(S,x),r===!0&&(l.format=es,l.type=Ks)),o.dispose(),o.depthTexture=E?l:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let L=0;L<v.length;L++){let R=v[L];R.setSize&&R.setSize(S,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(b,S){if(m||b.toneMapping===Bi&&v.length===0)return!1;if(y=S,S!==null){let x=S.width,E=S.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Bi,!0},this.hasRenderPass=function(){return M},this.end=function(b,S){b.toneMapping=g,m=!0;let x=o,E=a;for(let L=0;L<v.length;L++){let R=v[L];R.enabled!==!1&&(R.render(b,E,x,S),R.needsSwap!==!1&&(x=E,E=E===a?c:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,u.defines={},ge.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");let L=ox[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pl(i,t){let e=Wf[t];e===void 0&&(e=new Int32Array(t),Wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Yf.set(n),i.uniformMatrix2fv(this.addr,!1,Yf),rn(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),rn(e,n)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),rn(e,n)}}function mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function yx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function ml(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(up):r=hp,e.setTexture2D(t||r,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pp,s)}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(dp):r=mp,e.setTextureCube(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fp,s)}function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return _x;case 35669:case 35673:return xx;case 5125:return yx;case 36294:return Mx;case 36295:return vx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return wx}}function Rx(i,t){i.uniform1fv(this.addr,t)}function Cx(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ix(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Px(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function Lx(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nx(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ux(i,t){i.uniform1iv(this.addr,t)}function Fx(i,t){i.uniform2iv(this.addr,t)}function Ox(i,t){i.uniform3iv(this.addr,t)}function Bx(i,t){i.uniform4iv(this.addr,t)}function zx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function Gx(i,t){i.uniform4uiv(this.addr,t)}function Vx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ml(up):o=hp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pp,r[o])}function Xx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ml(dp):o=mp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qx(i,t,e){let n=this.cache,s=t.length,r=pl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fp,r[o])}function Yx(i){switch(i){case 5126:return Rx;case 35664:return Cx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Hx;case 36295:return kx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Wx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}function Zf(i,t){i.seq.push(t),i.map[t.id]=t}function Zx(i,t,e){let n=i.name,s=n.length;for(iu.lastIndex=0;;){let r=iu.exec(n),o=iu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zf(e,l===void 0?new ru(a,i,t):new ou(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new au(a),Zf(e,u)),e=u}}}function Jf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function $x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function jx(i){ge._getMatrix(Kf,ge.workingColorSpace,i);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case po:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function $f(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(t),a)}else return r}function Qx(i,t){let e=jx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function ey(i,t){let e=ty[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ny(){ge.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),t=dl.y.toFixed(4),e=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function sy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ry(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $o(i){return i!==""}function jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function cu(i){return i.replace(oy,ay)}function ay(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}function tp(i){return i.replace(cy,ly)}function ly(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function uy(i){return hy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function fy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function my(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":py[i.combine]||"ENVMAP_BLENDING_NONE"}function gy(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=uy(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fy(e),u=my(e),f=iy(e),d=sy(r),p=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($o).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter($o).join(`
`),m.length>0&&(m+=`
`)):(_=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[ep(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?le.tonemapping_pars_fragment:"",e.toneMapping!==Bi?ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Qx("linearToOutputTexel",e.outputColorSpace),ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($o).join(`
`)),o=cu(o),o=jf(o,e),o=Qf(o,e),a=cu(a),a=jf(a,e),a=Qf(a,e),o=tp(o),a=tp(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,v=g+m+a,M=Jf(s,s.VERTEX_SHADER,y),b=Jf(s,s.FRAGMENT_SHADER,v);s.attachShader(p,M),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(p)||"",C=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(b)||"",P=A.trim(),B=C.trim(),H=U.trim(),z=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,b);else{let W=$f(s,M,"vertex"),K=$f(s,b,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+K)}else P!==""?Jt("WebGLProgram: Program Info Log:",P):(B===""||H==="")&&(it=!1);it&&(R.diagnostics={runnable:z,programLog:P,vertexShader:{log:B,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(M),s.deleteShader(b),x=new kr(s,p),E=ry(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,Jx)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=b,this}function xy(i){return i===ws||i===Yo||i===Zo}function yy(i,t,e,n,s,r){let o=new _o,a=new lu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,E,L,R,A,C){let U=R.fog,P=A.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||B,H),it=f[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=K!==void 0?K.length:0,bt=0;P.morphAttributes.position!==void 0&&(bt=1),P.morphAttributes.normal!==void 0&&(bt=2),P.morphAttributes.color!==void 0&&(bt=3);let Bt,q,ut,Ct;if(it){let At=Hi[it];Bt=At.vertexShader,q=At.fragmentShader}else{Bt=x.vertexShader,q=x.fragmentShader;let At=a.getVertexShaderStage(x),Ee=a.getFragmentShaderStage(x);a.update(x,At,Ee),ut=At.id,Ct=Ee.id}let et=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),st=A.isInstancedMesh===!0,Wt=A.isBatchedMesh===!0,xt=!!x.map,Pt=!!x.matcap,zt=!!z,Y=zt&&z.isPMREMTexture===!0,at=!!x.aoMap,lt=!!x.lightMap,wt=!!x.bumpMap&&x.wireframe===!1,ft=!!x.normalMap,jt=!!x.displacementMap,ot=!!x.emissiveMap,Ht=!!x.metalnessMap,Gt=!!x.roughnessMap,Vt=x.anisotropy>0,F=x.clearcoat>0,Ne=x.diffuseRoughness>0,se=x.dispersion>0,xe=x.retroreflectivity>0,pt=x.iridescence>0,Ve=x.sheen>0,Zt=x.transmission>0,te=Vt&&!!x.anisotropyMap,I=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,ct=Ne&&!!x.diffuseRoughnessMap,nt=pt&&!!x.iridescenceMap,gt=pt&&!!x.iridescenceThicknessMap,Et=Ve&&!!x.sheenColorMap,j=Ve&&!!x.sheenRoughnessMap,Q=!!x.specularMap,yt=!!x.specularColorMap,N=!!x.specularIntensityMap,tt=Zt&&!!x.transmissionMap,J=Zt&&!!x.thicknessMap,Mt=!!x.gradientMap,dt=!!x.alphaMap,_t=x.alphaTest>0,Xt=!!x.alphaHash,ce=!!x.extensions,ht=Bi;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ht=i.toneMapping);let Yt=Y?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ae={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:q,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Wt,batchingColor:Wt&&A._colorsTexture!==null,instancing:st,instancingColor:st&&A.instanceColor!==null,instancingMorph:st&&A.morphTexture!==null,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:Pt,envMap:zt,envMapMode:zt&&z.mapping,envMapPMREM:Y,envMapMaxLod:Y?Yt.length-1:null,envMapSize:Y?Yt[0].width:null,aoMap:at,lightMap:lt,bumpMap:wt,normalMap:ft,displacementMap:jt,emissiveMap:ot,normalMapObjectSpace:ft&&x.normalMapType===xf,normalMapTangentSpace:ft&&x.normalMapType===Jo,packedNormalMap:ft&&x.normalMapType===Jo&&xy(x.normalMap.format),metalnessMap:Ht,roughnessMap:Gt,anisotropy:Vt,anisotropyMap:te,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:G,diffuseRoughness:Ne,diffuseRoughnessMap:ct,dispersion:se,retroreflection:xe,iridescence:pt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Ve,sheenColorMap:Et,sheenRoughnessMap:j,specularMap:Q,specularColorMap:yt,specularIntensityMap:N,transmission:Zt,transmissionMap:tt,thicknessMap:J,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===Or&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:_t,alphaHash:Xt,combine:x.combine,mapUv:xt&&d(x.map.channel),aoMapUv:at&&d(x.aoMap.channel),lightMapUv:lt&&d(x.lightMap.channel),bumpMapUv:wt&&d(x.bumpMap.channel),normalMapUv:ft&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:ot&&d(x.emissiveMap.channel),metalnessMapUv:Ht&&d(x.metalnessMap.channel),roughnessMapUv:Gt&&d(x.roughnessMap.channel),anisotropyMapUv:te&&d(x.anisotropyMap.channel),clearcoatMapUv:I&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(x.sheenRoughnessMap.channel),specularMapUv:Q&&d(x.specularMap.channel),specularColorMapUv:yt&&d(x.specularColorMap.channel),specularIntensityMapUv:N&&d(x.specularIntensityMap.channel),transmissionMapUv:tt&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:dt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||Vt),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(xt||dt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:C.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:ot&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)E.push(L),E.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let E=f[x.type],L;if(E){let R=Hi[E];L=hl.clone(R.uniforms)}else L=x.uniforms;return L}function v(x,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new gy(i,E,x,s),l.push(L),h.set(E,L)),L}function M(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:l,dispose:S}}function My(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ip(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function c(f,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let v=a(f,d,p,_,m,g);p.transmission>0?n.push(v):p.transparent===!0?s.push(v):e.push(v)}function l(f,d,p,_,m,g){let y=a(f,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,d){e.length>1&&e.sort(f||vy),n.length>1&&n.sort(d||np),s.length>1&&s.sort(d||np)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function by(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ip,i.set(n,[o])):s>=r.length?(o=new ip,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Kt};break;case"SpotLight":e={position:new D,direction:new D,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function wy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ay(i){let t=new Sy,e=Ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let s=new D,r=new he,o=new he;function a(l){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,y=0,v=0,M=0,b=0,S=0,x=0,E=0,L=0,R=0;l.sort(wy);for(let C=0,U=l.length;C<U;C++){let P=l[C],B=P.color,H=P.intensity,z=P.distance,it=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ws?it=P.shadow.map.texture:it=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,u+=B.g*H,f+=B.b*H;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],H);R++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,$=e.get(P);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=it;let bt=K.getViewportCount();for(let Bt=0;Bt<bt;Bt++)n.sunShadowMatrix[_+Bt]=K.getMatrix(Bt),n.sunShadowCascade[_+Bt]=K._cascadeData[Bt];_+=bt,p++}n.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,$=e.get(P);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=it,n.directionalShadowMatrix[m]=P.shadow.matrix,b++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(H),W.distance=z,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[y]=W;let K=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,K.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[y]=K.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=it,x++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(B).multiplyScalar(H),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[v]=W,v++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let K=P.shadow,$=e.get(P);$.shadowIntensity=K.intensity,$.shadowBias=K.bias,$.shadowNormalBias=K.normalBias,$.shadowRadius=K.radius,$.shadowMapSize=K.mapSize,$.shadowCameraNear=K.camera.near,$.shadowCameraFar=K.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=it,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(H),W.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[M]=W,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==E||A.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=E,A.numLightProbes=R,n.version=Ty++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,v=l.length;y<v;y++){let M=l[y];if(M.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function sp(i){let t=new Ay(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Ry(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sp(i),t.set(s,[a])):r>=o.length?(a=new sp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Dy(i,t,e){let n=new gs,s=new rt,r=new rt,o=new Le,a=new lc,c=new hc,l={},h=e.maxTextureSize,u={[Ts]:vn,[vn]:Ts,[Re]:Re},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Cy,fragmentShader:Iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Lt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Jd&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(qs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=S.length;P<B;P++){let H=S[P],z=H.shadow;if(z===void 0){Jt("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let it=z.getFrameExtents();s.multiply(it),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Fr){if(H.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new zn(s.x,s.y,{format:ws,type:Qn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ts(s.x,s.y,hi),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=Ki,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn}else H.isPointLight?(z.map=new jo(s.x),z.map.depthTexture=new bo(s.x,bi)):(z.map=new zn(s.x,s.y),z.map.depthTexture=new ts(s.x,s.y,bi)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=Ki,this.type===Xs?(z.map.depthTexture.compareFunction=W?zh:Bh,z.map.depthTexture.minFilter=Pe,z.map.depthTexture.magFilter=Pe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=tn,z.map.depthTexture.magFilter=tn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,E);let $=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let bt=0;bt<K;bt++){let Bt=z.getCamera(bt);if(H.isPointLight){let q=z.camera,ut=z.matrix,Ct=H.distance||q.far;Ct!==q.far&&(q.far=Ct,q.updateProjectionMatrix()),Ko.setFromMatrixPosition(H.matrixWorld),q.position.copy(Ko),su.copy(q.position),su.add(Py[bt]),q.up.copy(Ly[bt]),q.lookAt(su),q.updateMatrixWorld(),ut.makeTranslation(-Ko.x,-Ko.y,-Ko.z),rp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(rp,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(bt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),C.viewport(o)}n=z.getFrustum(bt),M(x,E,Bt,H,$,this.type)}z.isPointLightShadow!==!0&&this.type===Fr&&y(z,E),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,A)};function y(S,x){let E=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new zn(s.x,s.y,{format:ws,type:Qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,d,_,null)}function v(S,x,E,L){let R=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=E.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=R.uuid,U=x.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let B=P[U];B===void 0&&(B=R.clone(),P[U]=B,x.addEventListener("dispose",b)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Fr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let C=i.properties.get(R);C.light=E}return R}function M(S,x,E,L,R,A){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Fr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let P=t.update(S),B=S.material;if(Array.isArray(B)){let H=P.groups;for(let z=0,it=H.length;z<it;z++){let W=H[z],K=B[W.materialIndex];if(K&&K.visible){let $=v(S,K,L,A);S.onBeforeShadow(i,S,x,E,P,$,W),i.renderBufferDirect(E,null,P,$,S,W),S.onAfterShadow(i,S,x,E,P,$,W)}}}else if(B.visible){let H=v(S,B,L,A);S.onBeforeShadow(i,S,x,E,P,H,null),i.renderBufferDirect(E,null,P,H,S,null),S.onAfterShadow(i,S,x,E,P,H,null)}}let U=S.children;for(let P=0,B=U.length;P<B;P++)M(U[P],x,E,L,R,A)}function b(S){S.target.removeEventListener("dispose",b);for(let E in l){let L=l[E],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Ny(i,t){function e(){let N=!1,tt=new Le,J=null,Mt=new Le(0,0,0,0);return{setMask:function(dt){J!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),J=dt)},setLocked:function(dt){N=dt},setClear:function(dt,_t,Xt,ce,ht){ht===!0&&(dt*=ce,_t*=ce,Xt*=ce),tt.set(dt,_t,Xt,ce),Mt.equals(tt)===!1&&(i.clearColor(dt,_t,Xt,ce),Mt.copy(tt))},reset:function(){N=!1,J=null,Mt.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,J=null,Mt=null,dt=null;return{setReversed:function(_t){if(tt!==_t){let Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let ce=dt;dt=null,this.setClear(ce)}},getReversed:function(){return tt},setTest:function(_t){_t?Z(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(_t){J!==_t&&!N&&(i.depthMask(_t),J=_t)},setFunc:function(_t){if(tt&&(_t=Cf[_t]),Mt!==_t){switch(_t){case Va:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=_t}},setLocked:function(_t){N=_t},setClear:function(_t){dt!==_t&&(dt=_t,tt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){N=!1,J=null,Mt=null,dt=null,tt=!1}}}function s(){let N=!1,tt=null,J=null,Mt=null,dt=null,_t=null,Xt=null,ce=null,ht=null;return{setTest:function(Yt){N||(Yt?Z(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(Yt){tt!==Yt&&!N&&(i.stencilMask(Yt),tt=Yt)},setFunc:function(Yt,ae,At){(J!==Yt||Mt!==ae||dt!==At)&&(i.stencilFunc(Yt,ae,At),J=Yt,Mt=ae,dt=At)},setOp:function(Yt,ae,At){(_t!==Yt||Xt!==ae||ce!==At)&&(i.stencilOp(Yt,ae,At),_t=Yt,Xt=ae,ce=At)},setLocked:function(Yt){N=Yt},setClear:function(Yt){ht!==Yt&&(i.clearStencil(Yt),ht=Yt)},reset:function(){N=!1,tt=null,J=null,Mt=null,dt=null,_t=null,Xt=null,ce=null,ht=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,v=null,M=null,b=null,S=null,x=null,E=new Kt(0,0,0),L=0,R=!1,A=null,C=null,U=null,P=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,it=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=it>=2);let K=null,$={},bt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),q=new Le().fromArray(bt),ut=new Le().fromArray(Bt);function Ct(N,tt,J,Mt){let dt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(N,_t),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<J;Xt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(tt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return _t}let et={};et[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(br),wt(!1),ft(yh),Z(i.CULL_FACE),at(qs);function Z(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function st(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Wt(N,tt){return f[N]!==tt?(i.bindFramebuffer(N,tt),f[N]=tt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=tt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function xt(N,tt){let J=p,Mt=!1;if(N){J=d.get(tt),J===void 0&&(J=[],d.set(tt,J));let dt=N.textures;if(J.length!==dt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Xt=dt.length;_t<Xt;_t++)J[_t]=i.COLOR_ATTACHMENT0+_t;J.length=dt.length,Mt=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(J)}function Pt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let zt={[Ys]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[jd]:i.FUNC_REVERSE_SUBTRACT};zt[Qd]=i.MIN,zt[tf]=i.MAX;let Y={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function at(N,tt,J,Mt,dt,_t,Xt,ce,ht,Yt){if(N===qs){m===!0&&(st(i.BLEND),m=!1);return}if(m===!1&&(Z(i.BLEND),m=!0),N!==Kd){if(N!==g||Yt!==R){if((y!==Ys||b!==Ys)&&(i.blendEquation(i.FUNC_ADD),y=Ys,b=Ys),Yt)switch(N){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",N);break}else switch(N){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",N);break}v=null,M=null,S=null,x=null,E.set(0,0,0),L=0,g=N,R=Yt}return}dt=dt||tt,_t=_t||J,Xt=Xt||Mt,(tt!==y||dt!==b)&&(i.blendEquationSeparate(zt[tt],zt[dt]),y=tt,b=dt),(J!==v||Mt!==M||_t!==S||Xt!==x)&&(i.blendFuncSeparate(Y[J],Y[Mt],Y[_t],Y[Xt]),v=J,M=Mt,S=_t,x=Xt),(ce.equals(E)===!1||ht!==L)&&(i.blendColor(ce.r,ce.g,ce.b,ht),E.copy(ce),L=ht),g=N,R=!1}function lt(N,tt){N.side===Re?st(i.CULL_FACE):Z(i.CULL_FACE);let J=N.side===vn;tt&&(J=!J),wt(J),N.blending===Or&&N.transparent===!1?at(qs):at(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Mt=N.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){A!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),A=N)}function ft(N){N!==Yd?(Z(i.CULL_FACE),N!==C&&(N===yh?i.cullFace(i.BACK):N===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),C=N}function jt(N){N!==U&&(z&&i.lineWidth(N),U=N)}function ot(N,tt,J){N?(Z(i.POLYGON_OFFSET_FILL),(P!==tt||B!==J)&&(P=tt,B=J,o.getReversed()&&(tt=-tt,J=-J),i.polygonOffset(tt,J))):st(i.POLYGON_OFFSET_FILL)}function Ht(N){N?Z(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Gt(N){N===void 0&&(N=i.TEXTURE0+H-1),K!==N&&(i.activeTexture(N),K=N)}function Vt(N,tt,J){J===void 0&&(K===null?J=i.TEXTURE0+H-1:J=K);let Mt=$[J];Mt===void 0&&(Mt={type:void 0,texture:void 0},$[J]=Mt),(Mt.type!==N||Mt.texture!==tt)&&(K!==J&&(i.activeTexture(J),K=J),i.bindTexture(N,tt||et[N]),Mt.type=N,Mt.texture=tt)}function F(){let N=$[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function xe(){try{i.texSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function pt(){try{i.texSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Ve(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function te(){try{i.texStorage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function T(){try{i.texImage2D(...arguments)}catch(N){Qt("WebGLState:",N)}}function G(){try{i.texImage3D(...arguments)}catch(N){Qt("WebGLState:",N)}}function ct(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function nt(N,tt){u[N]!==tt&&(i.pixelStorei(N,tt),u[N]=tt)}function gt(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function Et(N){ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function j(N,tt){let J=l.get(tt);J===void 0&&(J=new WeakMap,l.set(tt,J));let Mt=J.get(N);Mt===void 0&&(Mt=i.getUniformBlockIndex(tt,N.name),i.uniformBlockBinding(tt,Mt,Mt),J.set(N,Mt))}function Q(N,tt,J){let dt=l.get(tt).get(N);c[dt]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,J),c[dt]=J)}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,$={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,v=null,M=null,b=null,S=null,x=null,E=new Kt(0,0,0),L=0,R=!1,A=null,C=null,U=null,P=null,B=null,q.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:st,bindFramebuffer:Wt,drawBuffers:xt,useProgram:Pt,setBlending:at,setMaterial:lt,setFlipSided:wt,setCullFace:ft,setLineWidth:jt,setPolygonOffset:ot,setScissorTest:Ht,activeTexture:Gt,bindTexture:Vt,unbindTexture:F,compressedTexImage2D:Ne,compressedTexImage3D:se,texImage2D:T,texImage3D:G,pixelStorei:nt,getParameter:ct,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:te,texStorage3D:I,texSubImage2D:xe,texSubImage3D:pt,compressedTexSubImage2D:Ve,compressedTexSubImage3D:Zt,scissor:gt,viewport:Et,reset:yt}}function Uy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new rt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):mo("canvas")}function y(I,T,G){let ct=1,nt=te(I);if((nt.width>G||nt.height>G)&&(ct=G/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let gt=Math.floor(ct*nt.width),Et=Math.floor(ct*nt.height);f===void 0&&(f=g(gt,Et));let j=T?g(gt,Et):f;return j.width=gt,j.height=Et,j.getContext("2d").drawImage(I,0,0,gt,Et),Jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+Et+")."),j}else return"data"in I&&Jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),I;return I}function v(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(I,T,G,ct,nt,gt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et;ct&&(Et=t.get("EXT_texture_norm16"),Et||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8),G===i.UNSIGNED_SHORT&&Et&&(j=Et.R16_EXT),G===i.SHORT&&Et&&(j=Et.R16_SNORM_EXT)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),T===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8),G===i.UNSIGNED_SHORT&&Et&&(j=Et.RG16_EXT),G===i.SHORT&&Et&&(j=Et.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_SHORT&&Et&&(j=Et.RGB16_EXT),G===i.SHORT&&Et&&(j=Et.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),T===i.RGBA){let Q=gt?po:ge.getTransfer(nt);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Q===Se?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Et&&(j=Et.RGBA16_EXT),G===i.SHORT&&Et&&(j=Et.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,T){let G;return I?T===null||T===bi||T===Ks?G=i.DEPTH24_STENCIL8:T===hi?G=i.DEPTH32F_STENCIL8:T===Hr&&(G=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===Ks?G=i.DEPTH_COMPONENT24:T===hi?G=i.DEPTH_COMPONENT32F:T===Hr&&(G=i.DEPTH_COMPONENT16),G}function E(I,T){return v(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==Pe?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function L(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),_.register(I,T,T)}function R(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function A(I){U(I.target)}function C(I){P(I.target)}function U(I){I.removeEventListener("dispose",A),R(I),H(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",C),R(I),it(I)}function B(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):U(T))}p.clear(),u.clear()}function H(I){let T=n.get(I);if(T.__webglInit===void 0)return;let G=I.source,ct=d.get(G);if(ct){let nt=ct[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(I),Object.keys(ct).length===0&&d.delete(G)}n.remove(I)}function z(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let G=I.source,ct=d.get(G);delete ct[T.__cacheKey],o.memory.textures--}function it(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&U(G),I.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let gt=0;gt<T.__webglFramebuffer[nt].length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[nt][gt]);else i.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)i.deleteFramebuffer(T.__webglFramebuffer[nt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=I.textures;for(let nt=0,gt=ct.length;nt<gt;nt++){let Et=n.get(ct[nt]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(ct[nt])}n.remove(I)}let W=0;function K(){W=0}function $(){return W}function bt(I){W=I}function Bt(){let I=W;return I>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,I}function q(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ut(I,T){let G=n.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let ct=I.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(G,I,T);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function Ct(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){lt(G,I,T);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function et(I,T){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){lt(G,I,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function Z(I,T){let G=n.get(I);if(I.version>0&&G.__version!==I.version){wt(G,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let st={[fn]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},Wt={[tn]:i.NEAREST,[wc]:i.NEAREST_MIPMAP_NEAREST,[Js]:i.NEAREST_MIPMAP_LINEAR,[Pe]:i.LINEAR,[zr]:i.LINEAR_MIPMAP_NEAREST,[Ze]:i.LINEAR_MIPMAP_LINEAR},xt={[Mf]:i.NEVER,[Hh]:i.ALWAYS,[vf]:i.LESS,[Bh]:i.LEQUAL,[bf]:i.EQUAL,[zh]:i.GEQUAL,[Sf]:i.GREATER,[Ef]:i.NOTEQUAL};function Pt(I,T){if(T.type===hi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Pe||T.magFilter===zr||T.magFilter===Js||T.magFilter===Ze||T.minFilter===Pe||T.minFilter===zr||T.minFilter===Js||T.minFilter===Ze)&&Jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,st[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,st[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,st[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Wt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Wt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Js&&T.minFilter!==Ze||T.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function zt(I,T){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A),L(T));let ct=T.source,nt=d.get(ct);nt===void 0&&(nt={},d.set(ct,nt));let gt=q(T);if(gt!==I.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),nt[gt].usedTimes++;let Et=nt[I.__cacheKey];Et!==void 0&&(nt[I.__cacheKey].usedTimes--,Et.usedTimes===0&&z(T)),I.__cacheKey=gt,I.__webglTexture=nt[gt].texture}return G}function Y(I,T,G){return Math.floor(Math.floor(I/G)/T)}function at(I,T,G,ct){let gt=I.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,ct,T.data);else{gt.sort((N,tt)=>N.start-tt.start);let Et=0;for(let N=1;N<gt.length;N++){let tt=gt[Et],J=gt[N],Mt=tt.start+tt.count,dt=Y(J.start,T.width,4),_t=Y(tt.start,T.width,4);J.start<=Mt+1&&dt===_t&&Y(J.start+J.count-1,T.width,4)===dt?tt.count=Math.max(tt.count,J.start+J.count-tt.start):(++Et,gt[Et]=J)}gt.length=Et+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),yt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let N=0,tt=gt.length;N<tt;N++){let J=gt[N],Mt=Math.floor(J.start/4),dt=Math.ceil(J.count/4),_t=Mt%T.width,Xt=Math.floor(Mt/T.width),ce=dt,ht=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Xt,ce,ht,G,ct,T.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,yt)}}function lt(I,T,G){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);let nt=zt(I,T),gt=T.source;e.bindTexture(ct,I.__webglTexture,i.TEXTURE0+G);let Et=n.get(gt);if(gt.version!==Et.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ht=ge.getPrimaries(ge.workingColorSpace),Yt=T.colorSpace===ti?null:ge.getPrimaries(T.colorSpace),ae=T.colorSpace===ti||ht===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let Q=y(T.image,!1,s.maxTextureSize);Q=Zt(T,Q);let yt=r.convert(T.format,T.colorSpace),N=r.convert(T.type),tt=S(T.internalFormat,yt,N,T.normalized,T.colorSpace,T.isVideoTexture);Pt(ct,T);let J,Mt=T.mipmaps,dt=T.isVideoTexture!==!0,_t=Et.__version===void 0||nt===!0,Xt=gt.dataReady,ce=E(T,Q);if(T.isDepthTexture)tt=x(T.format===es,T.type),_t&&(dt?e.texStorage2D(i.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,yt,N,null));else if(T.isDataTexture)if(Mt.length>0){dt&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,tt,Mt[0].width,Mt[0].height);for(let ht=0,Yt=Mt.length;ht<Yt;ht++)J=Mt[ht],dt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,yt,N,J.data):e.texImage2D(i.TEXTURE_2D,ht,tt,J.width,J.height,0,yt,N,J.data);T.generateMipmaps=!1}else dt?(_t&&e.texStorage2D(i.TEXTURE_2D,ce,tt,Q.width,Q.height),Xt&&at(T,Q,yt,N)):e.texImage2D(i.TEXTURE_2D,0,tt,Q.width,Q.height,0,yt,N,Q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){dt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,tt,Mt[0].width,Mt[0].height,Q.depth);for(let ht=0,Yt=Mt.length;ht<Yt;ht++)if(J=Mt[ht],T.format!==bn)if(yt!==null)if(dt){if(Xt)if(T.layerUpdates.size>0){let ae=Kh(J.width,J.height,T.format,T.type);for(let At of T.layerUpdates){let Ee=J.data.subarray(At*ae/J.data.BYTES_PER_ELEMENT,(At+1)*ae/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,At,J.width,J.height,1,yt,Ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Q.depth,yt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,tt,J.width,J.height,Q.depth,0,J.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Q.depth,yt,N,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,tt,J.width,J.height,Q.depth,0,yt,N,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{dt&&_t&&e.texStorage2D(i.TEXTURE_2D,ce,tt,Mt[0].width,Mt[0].height);for(let ht=0,Yt=Mt.length;ht<Yt;ht++)J=Mt[ht],T.format!==bn?yt!==null?dt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,yt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,tt,J.width,J.height,0,J.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,J.width,J.height,yt,N,J.data):e.texImage2D(i.TEXTURE_2D,ht,tt,J.width,J.height,0,yt,N,J.data)}else if(T.isDataArrayTexture)if(dt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,tt,Q.width,Q.height,Q.depth),Xt)if(T.layerUpdates.size>0){let ht=Kh(Q.width,Q.height,T.format,T.type);for(let Yt of T.layerUpdates){let ae=Q.data.subarray(Yt*ht/Q.data.BYTES_PER_ELEMENT,(Yt+1)*ht/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,Q.width,Q.height,1,yt,N,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,yt,N,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,yt,N,Q.data);else if(T.isData3DTexture)dt?(_t&&e.texStorage3D(i.TEXTURE_3D,ce,tt,Q.width,Q.height,Q.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,yt,N,Q.data)):e.texImage3D(i.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,yt,N,Q.data);else if(T.isFramebufferTexture){if(_t)if(dt)e.texStorage2D(i.TEXTURE_2D,ce,tt,Q.width,Q.height);else{let ht=Q.width,Yt=Q.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,tt,ht,Yt,0,yt,N,null),ht>>=1,Yt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let ht=i.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),Q.parentNode!==ht){ht.appendChild(Q),u.add(T),ht.onpaint=Yt=>{let ae=Yt.changedElements;for(let At of u)ae.includes(At.image)&&(At.needsUpdate=!0)},ht.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Q);else{let ae=i.RGBA,At=i.RGBA,Ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,At,Ee,Q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(dt&&_t){let ht=te(Mt[0]);e.texStorage2D(i.TEXTURE_2D,ce,tt,ht.width,ht.height)}for(let ht=0,Yt=Mt.length;ht<Yt;ht++)J=Mt[ht],dt?Xt&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,yt,N,J):e.texImage2D(i.TEXTURE_2D,ht,tt,yt,N,J);T.generateMipmaps=!1}else if(dt){if(_t){let ht=te(Q);e.texStorage2D(i.TEXTURE_2D,ce,tt,ht.width,ht.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,N,Q)}else e.texImage2D(i.TEXTURE_2D,0,tt,yt,N,Q);v(T)&&T.mipmapsAutoUpdate===!0&&M(ct),Et.__version=gt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function wt(I,T,G){if(T.image.length!==6)return;let ct=zt(I,T),nt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let gt=n.get(nt);if(nt.version!==gt.__version||ct===!0){e.activeTexture(i.TEXTURE0+G);let Et=ge.getPrimaries(ge.workingColorSpace),j=T.colorSpace===ti?null:ge.getPrimaries(T.colorSpace),Q=T.colorSpace===ti||Et===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let yt=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let At=0;At<6;At++)!yt&&!N?tt[At]=y(T.image[At],!0,s.maxCubemapSize):tt[At]=N?T.image[At].image:T.image[At],tt[At]=Zt(T,tt[At]);let J=tt[0],Mt=r.convert(T.format,T.colorSpace),dt=r.convert(T.type),_t=S(T.internalFormat,Mt,dt,T.normalized,T.colorSpace),Xt=T.isVideoTexture!==!0,ce=gt.__version===void 0||ct===!0,ht=nt.dataReady,Yt=E(T,J);Pt(i.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(_t=x(T.format===es,T.type),ce)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,J.width,J.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,J.width,J.height,0,Mt,dt,null)}else if(yt){Xt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,J.width,J.height);for(let At=0;At<6;At++){ae=tt[At].mipmaps;for(let Ee=0;Ee<ae.length;Ee++){let hn=ae[Ee];T.format!==bn?Mt!==null?Xt?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,0,0,hn.width,hn.height,Mt,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,_t,hn.width,hn.height,0,hn.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,0,0,hn.width,hn.height,Mt,dt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee,_t,hn.width,hn.height,0,Mt,dt,hn.data)}}}else{if(ae=T.mipmaps,Xt&&ce){ae.length>0&&Yt++;let At=te(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,At.width,At.height)}for(let At=0;At<6;At++)if(N){Xt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,tt[At].width,tt[At].height,Mt,dt,tt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,tt[At].width,tt[At].height,0,Mt,dt,tt[At].data);for(let Ee=0;Ee<ae.length;Ee++){let cs=ae[Ee].image[At].image;Xt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,0,0,cs.width,cs.height,Mt,dt,cs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,_t,cs.width,cs.height,0,Mt,dt,cs.data)}}else{Xt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Mt,dt,tt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,_t,Mt,dt,tt[At]);for(let Ee=0;Ee<ae.length;Ee++){let hn=ae[Ee];Xt?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,0,0,Mt,dt,hn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Ee+1,_t,Mt,dt,hn.image[At])}}}v(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),gt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ft(I,T,G,ct,nt,gt){let Et=r.convert(G.format,G.colorSpace),j=r.convert(G.type),Q=S(G.internalFormat,Et,j,G.normalized,G.colorSpace),yt=n.get(T),N=n.get(G);if(N.__renderTarget=T,!yt.__hasExternalTextures){let tt=Math.max(1,T.width>>gt),J=Math.max(1,T.height>>gt);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,Q,tt,J,T.depth,0,Et,j,null):e.texImage2D(nt,gt,Q,tt,J,0,Et,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,nt,N.__webglTexture,0,xe(T)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,nt,N.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(I,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let ct=T.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,gt=x(T.stencilBuffer,nt),Et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(T),gt,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(T),gt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,gt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,I)}else{let ct=T.textures;for(let nt=0;nt<ct.length;nt++){let gt=ct[nt],Et=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),Q=S(gt.internalFormat,Et,j,gt.normalized,gt.colorSpace);pt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(T),Q,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(T),Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(I,T,G){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let gt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),ct?Z(T.depthTexture,0):ut(T.depthTexture,0);let Et=nt.__webglTexture,j=xe(T),Q=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,yt=T.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ki)pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,Q,Et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,yt,Q,Et,0);else if(T.depthTexture.format===es)pt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,Q,Et,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,yt,Q,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(I){let T=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ct=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ct}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(G)for(let ct=0;ct<6;ct++)ot(T.__webglFramebuffer[ct],I,ct);else I.texture.mipmaps.length>0?ot(T.__webglFramebuffer[0],I,0):ot(T.__webglFramebuffer,I,0);else if(G){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),jt(T.__webglDepthbuffer[ct],I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),jt(T.__webglDepthbuffer,I,!1);else{let nt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(I,T,G){let ct=n.get(I);T!==void 0&&ft(ct.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ht(I)}function Vt(I){let T=I.texture,G=n.get(I),ct=n.get(T);I.addEventListener("dispose",C),L(I);let nt=I.textures,gt=I.isWebGLCubeRenderTarget===!0,Et=nt.length>1;if(Et||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,o.memory.textures++),gt){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<T.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=i.createFramebuffer()}else G.__webglFramebuffer[j]=i.createFramebuffer()}else{if(T.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)G.__webglFramebuffer[j]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Et)for(let j=0,Q=nt.length;j<Q;j++){let yt=n.get(nt[j]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&pt(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<nt.length;j++){let Q=nt[j];G.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let yt=r.convert(Q.format,Q.colorSpace),N=r.convert(Q.type),tt=S(Q.internalFormat,yt,N,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),J=xe(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,G.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(G.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ft(G.__webglFramebuffer[j][Q],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else ft(G.__webglFramebuffer[j],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let j=0,Q=nt.length;j<Q;j++){let yt=nt[j],N=n.get(yt),tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,N.__webglTexture),Pt(tt,yt),ft(G.__webglFramebuffer,I,yt,i.COLOR_ATTACHMENT0+j,tt,0),v(yt)&&M(tt)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,ct.__webglTexture),Pt(j,T),T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)ft(G.__webglFramebuffer[Q],I,T,i.COLOR_ATTACHMENT0,j,Q);else ft(G.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,j,0);v(T)?M(j):T.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Ht(I)}function F(I){let T=I.textures;for(let G=0,ct=T.length;G<ct;G++){let nt=T[G];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let gt=b(I),Et=n.get(nt).__webglTexture;e.bindTexture(gt,Et),M(gt),e.unbindTexture()}}}let Ne=[];function se(I){if(I.samples>0){if(pt(I)===!1){let T=I.textures,G=I.width,ct=I.height,nt=i.COLOR_BUFFER_BIT,gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(I),j=T.length>1;if(j)for(let yt=0;yt<T.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let yt=0;yt<T.length;yt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);let N=n.get(T[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,G,ct,0,0,G,ct,nt,i.NEAREST),c===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+yt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ne.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let yt=0;yt<T.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[yt]);let N=n.get(T[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xe(I){return Math.min(s.maxSamples,I.samples)}function pt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ve(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Zt(I,T){let G=I.colorSpace,ct=I.format,nt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==fo&&G!==ti&&(ge.getTransfer(G)===Se?(ct!==bn||nt!==Xn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",G)),T}function te(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=$,this.setTextureUnits=bt,this.setTexture2D=ut,this.setTexture2DArray=Ct,this.setTexture3D=et,this.setTextureCube=Z,this.rebindTextures=Gt,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=pt,this.dispose=B}function Fy(i,t){function e(n,s=ti){let r,o=ge.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===bn)return i.RGBA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===Ic)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===ws)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===zc||n===Hc||n===kc||n===Gc||n===Yo||n===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===zc)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kc)return r.COMPRESSED_R11_EAC;if(n===Gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===tl||n===el||n===nl||n===il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===ol)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===cl||n===Zo||n===ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function Hy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Yh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,v):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===vn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===vn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,M=y.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(zy.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(gp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},r={};function o(y,v){let M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let b=v.program;n.updateUBOMapping(y,b);let S=t.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let v=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function l(y){let v=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let S=0,x=M.length;S<x;S++){let E=M[S];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)h(E[L],S,L,b);else h(E,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,v,M,b){if(f(y,v,M,b)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let L=0;L<x.length;L++){let R=x[L],A=_(R,!0);u(R,y.__data,E),E+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function f(y,v,M,b){let S=y.value,x=v+"_"+M;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let E=b[x],L=!1;for(let R=0;R<S.length;R++)d(S[R],E,R)===!0&&(L=!0);return L}return d(S,b,x)}function d(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{let b=v[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let v=y.uniforms,M=0,b=16;for(let x=0,E=v.length;x<E;x++){let L=Array.isArray(v[x])?v[x]:[v[x]];for(let R=0,A=L.length;R<A;R++){let C=L[R],U=Array.isArray(C.value)?C.value:[C.value],P=Array.isArray(v[x])||Array.isArray(C.value),B=M;for(let z=0,it=U.length;z<it;z++){let W=U[z],K=_(W,P),$=M%b,bt=$%K.boundary,Bt=$+bt;M+=bt,Bt!==0&&b-Bt<K.storage&&(M+=b-Bt),z===0&&(B=M),M+=K.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((M-B)/Float32Array.BYTES_PER_ELEMENT),C.__offset=B}}let S=M%b;return S>0&&(M+=b-S),y.__size=M,y.__cache={},this}function _(y,v){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let v=y.target;v.removeEventListener("dispose",m),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}function Vy(){return zi===null&&(zi=new Hn(Gy,16,16,ws,Qn),zi.name="DFG_LUT",zi.minFilter=Pe,zi.magFilter=Pe,zi.wrapS=ai,zi.wrapT=ai,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var og,ag,cg,lg,hg,ug,dg,fg,pg,mg,gg,_g,xg,yg,Mg,vg,bg,Sg,Eg,Tg,wg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,Hg,kg,Gg,Vg,Wg,Xg,qg,Yg,Zg,Jg,Kg,$g,jg,Qg,t1,e1,n1,i1,s1,r1,o1,a1,c1,l1,h1,u1,d1,f1,p1,m1,g1,_1,x1,y1,M1,v1,b1,S1,E1,T1,w1,A1,R1,C1,I1,P1,L1,D1,N1,U1,F1,O1,B1,z1,H1,k1,G1,V1,W1,X1,q1,Y1,Z1,J1,K1,$1,j1,Q1,t_,e_,n_,i_,s_,r_,o_,a_,c_,l_,h_,u_,d_,f_,p_,m_,g_,__,x_,y_,M_,v_,b_,S_,E_,T_,w_,A_,R_,C_,I_,P_,L_,D_,N_,U_,F_,O_,B_,le,Rt,Hi,ul,z_,ap,jo,zf,X_,q_,cp,lp,Y_,Z_,J_,Gr,ox,hp,up,dp,fp,pp,mp,Vf,Wf,Xf,qf,Yf,ru,ou,au,iu,kr,Jx,Kx,Kf,ty,dl,oy,cy,hy,dy,py,_y,lu,hu,Ty,Cy,Iy,Py,Ly,rp,Ko,su,Oy,By,uu,du,zy,gp,Gy,zi,fl,mn=Ul(()=>{nu();nu();og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,yg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,i1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,s1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,r1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,o1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,m1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,y1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,b1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,V1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,W1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,X1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,q1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Y1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,J1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Q1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,t_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,s_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,d_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,f_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,p_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,y_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,M_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,E_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,w_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,I_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,O_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,B_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:cg,alphamap_pars_fragment:lg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:yg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:bg,clipping_planes_pars_vertex:Sg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:wg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:Hg,envmap_physical_pars_fragment:$g,envmap_vertex:kg,fog_vertex:Gg,fog_pars_vertex:Vg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:Kg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:t1,lights_phong_pars_fragment:e1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:o1,lightprobes_pars_fragment:a1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:l1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:d1,map_pars_fragment:f1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:_1,morphinstance_vertex:x1,morphcolor_vertex:y1,morphnormal_vertex:M1,morphtarget_pars_vertex:v1,morphtarget_vertex:b1,normal_fragment_begin:S1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:w1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:O1,dithering_pars_fragment:B1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:H1,shadowmap_pars_fragment:k1,shadowmap_pars_vertex:G1,shadowmap_vertex:V1,shadowmask_pars_fragment:W1,skinbase_vertex:X1,skinning_pars_vertex:q1,skinning_vertex:Y1,skinnormal_vertex:Z1,specularmap_fragment:J1,specularmap_pars_fragment:K1,tonemapping_fragment:$1,tonemapping_pars_fragment:j1,transmission_fragment:Q1,transmission_pars_fragment:t_,uv_pars_fragment:e_,uv_pars_vertex:n_,uv_vertex:i_,worldpos_vertex:s_,background_vert:r_,background_frag:o_,backgroundCube_vert:a_,backgroundCube_frag:c_,cube_vert:l_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:f_,distance_frag:p_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:__,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:v_,meshlambert_frag:b_,meshmatcap_vert:S_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:w_,meshphong_vert:A_,meshphong_frag:R_,meshphysical_vert:C_,meshphysical_frag:I_,meshtoon_vert:P_,meshtoon_frag:L_,points_vert:D_,points_frag:N_,shadow_vert:U_,shadow_frag:F_,sprite_vert:O_,sprite_frag:B_},Rt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hi={basic:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ln([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ln([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ln([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ln([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ln([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ln([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ln([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ln([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ln([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ln([Rt.lights,Rt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Hi.physical={uniforms:Ln([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};ul={r:0,b:0,g:0},z_=new he,ap=new ee;ap.set(-1,0,0,0,1,0,0,0,1);jo=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ze(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:qs});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===Ze&&(e.minFilter=Pe),new Nr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zf=256,X_=3,q_=20,cp=256,lp=16,Y_=3,Z_=new D,J_=new Kt,Gr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new Lt(new ze(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Z_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(J_));let m=new Nr(n,s,h);return m.position.copy(a),m.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,Wh(t))}_fromTexture(t,e){t.mapping===Zs||t.mapping===Br?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hf(t,!1,!1),n=Math.log2(t)-X_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zs||t.mapping===Br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=K_(),this._integrationMaterial=$_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/lp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Y_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(cp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=j_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};ox={[Th]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Ah]:"CINEON_TONE_MAPPING",[Go]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ih]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};hp=new Pn,up=new ts(1,1),dp=new bo(1),fp=new go,pp=new $a,mp=new vo,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),Yf=new Float32Array(4);ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yx(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},iu=/(\w+)(\])?(\[|\.)?/g;kr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Zx(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};Jx=37297,Kx=0;Kf=new ee;ty={[Th]:"Linear",[wh]:"Reinhard",[Ah]:"Cineon",[Go]:"ACESFilmic",[Ch]:"AgX",[Ih]:"Neutral",[Rh]:"Custom"};dl=new D;oy=/^[ \t]*#include +<([\w\d./]+)>/gm;cy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;hy={[Xs]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};dy={[Br]:"ENVMAP_MODE_REFRACTION"};py={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};_y=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hu(t),e.set(t,n)),n}},hu=class{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}};Ty=0;Cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Py=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Ly=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],rp=new he,Ko=new D,su=new D;Oy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new li({vertexShader:Oy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Lt(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new uu,g={},y=e.getContextAttributes(),v=null,M=null,b=[],S=[],x=new rt,E=null,L=null,R=new In;R.viewport=new Le;let A=new In;A.viewport=new Le;let C=[R,A],U=new vc,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ut=b[q];return ut===void 0&&(ut=new Cr,b[q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(q){let ut=b[q];return ut===void 0&&(ut=new Cr,b[q]=ut),ut.getGripSpace()},this.getHand=function(q){let ut=b[q];return ut===void 0&&(ut=new Cr,b[q]=ut),ut.getHandSpace()};function H(q){let ut=S.indexOf(q.inputSource);if(ut===-1)return;let Ct=b[ut];Ct!==void 0&&(Ct.update(q.inputSource,q.frame,l||o),Ct.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",it);for(let q=0;q<b.length;q++){let ut=S[q];ut!==null&&(S[q]=null,b[q].disconnect(ut))}P=null,B=null,m.reset();for(let q in g)delete g[q];if(t.setRenderTarget(v),d=null,f=null,u=null,s=null,M=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,et=null,Z=null;y.depth&&(Z=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?es:Ki,et=y.stencil?Ks:bi);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new zn(f.textureWidth,f.textureHeight,{format:bn,type:Xn,depthTexture:new ts(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new zn(d.framebufferWidth,d.framebufferHeight,{format:bn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(q){for(let ut=0;ut<q.removed.length;ut++){let Ct=q.removed[ut],et=S.indexOf(Ct);et>=0&&(S[et]=null,b[et].disconnect(Ct))}for(let ut=0;ut<q.added.length;ut++){let Ct=q.added[ut],et=S.indexOf(Ct);if(et===-1){for(let st=0;st<b.length;st++)if(st>=S.length){S.push(Ct),et=st;break}else if(S[st]===null){S[st]=Ct,et=st;break}if(et===-1)break}let Z=b[et];Z&&Z.connect(Ct)}}function W(q,ut){ut===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ut.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ut=q.near,Ct=q.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),U.near=A.near=R.near=ut,U.far=A.far=R.far=Ct,(P!==U.near||B!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,B=U.far),U.layers.mask=q.layers.mask|6,R.layers.mask=U.layers.mask&-5,A.layers.mask=U.layers.mask&-3;let et=q.parent,Z=U.cameras;W(U,et);for(let st=0;st<Z.length;st++)W(Z[st],et);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),K(q,U,et)};function K(q,ut,Ct){Ct===null?q.matrix.copy(ut.matrixWorld):(q.matrix.copy(Ct.matrixWorld),q.matrix.invert(),q.matrix.multiply(ut.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ut.projectionMatrix),q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ar*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return g[q]};let $=null;function bt(q,ut){if(h=ut.getViewerPose(l||o),p=ut,h!==null){let Ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let et=!1;Ct.length!==U.cameras.length&&(U.cameras.length=0,et=!0);for(let xt=0;xt<Ct.length;xt++){let Pt=Ct[xt],zt=null;if(d!==null)zt=d.getViewport(Pt);else{let at=u.getViewSubImage(f,Pt);zt=at.viewport,xt===0&&(t.setRenderTargetTextures(M,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(M))}let Y=C[xt];Y===void 0&&(Y=new In,Y.layers.enable(xt),Y.viewport=new Le,C[xt]=Y),Y.matrix.fromArray(Pt.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(Pt.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(zt.x,zt.y,zt.width,zt.height),xt===0&&(U.matrix.copy(Y.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),et===!0&&U.cameras.push(Y)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let xt=u.getDepthInformation(Ct[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(Z&&Z.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<Ct.length;xt++){let Pt=Ct[xt].camera;if(Pt){let zt=g[Pt];zt||(zt=new So,g[Pt]=zt);let Y=u.getCameraImage(Pt);zt.sourceTexture=Y}}}}for(let Ct=0;Ct<b.length;Ct++){let et=S[Ct],Z=b[Ct];et!==null&&Z!==void 0&&Z.update(et,ut,l||o)}$&&$(q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let Bt=new op;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(q){$=q},this.dispose=function(){}}},zy=new he,gp=new ee;gp.set(-1,0,0,0,1,0,0,0,1);Gy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;fl=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Dc,Lc,Pc]),g=new Set([Xn,bi,Hr,Ks,Rc,Cc]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,C=null,U=null,P=null,B=null;this._outputColorSpace=Te;let H=0,z=0,it=null,W=-1,K=null,$=new Le,bt=new Le,Bt=null,q=new Kt(0),ut=0,Ct=e.width,et=e.height,Z=1,st=null,Wt=null,xt=new Le(0,0,Ct,et),Pt=new Le(0,0,Ct,et),zt=!1,Y=new gs,at=new Qa,lt=!1,wt=!1,ft=new he,jt=new D,ot=new Le,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function Vt(){return it===null?Z:1}let F=n;function Ne(w,O){return e.getContext(w,O)}let se,xe,pt,Ve,Zt,te,I,T,G,ct,nt,gt,Et,j,Q,yt,N,tt,J,Mt,dt,_t,Xt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let O="webgl2";if(F=Ne(O,w),F===null)throw Ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(w){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Qt("WebGLRenderer: "+w.message),w}function ce(){se=new tx(F),se.init(),dt=new Fy(F,se),xe=new V_(F,se,t,dt),pt=new Ny(F,se),xe.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),U=F.createFramebuffer(),P=F.createFramebuffer(),B=F.createFramebuffer(),Ve=new ix(F),Zt=new My,te=new Uy(F,se,pt,Zt,xe,dt,Ve),I=new Q_(R),T=new rg(F),_t=new k_(F,T),G=new ex(F,T,Ve,_t),ct=new rx(F,G,T,_t,Ve),tt=new sx(F,xe,te),Q=new W_(Zt),nt=new yy(R,I,se,xe,_t,Q),gt=new Hy(R,Zt),Et=new by,j=new Ry(se),N=new H_(R,I,pt,ct,p,c),yt=new Dy(R,ct,xe),Xt=new ky(F,Ve,xe,pt),J=new G_(F,se,Ve),Mt=new nx(F,se,Ve),Ve.programs=nt.programs,R.capabilities=xe,R.extensions=se,R.properties=Zt,R.renderLists=Et,R.shadowMap=yt,R.state=pt,R.info=Ve}_!==Xn&&(L=new ax(_,e.width,e.height,a,s,r));let ht=new du(R,F);this.xr=ht,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=se.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=se.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(w){w!==void 0&&(Z=w,this.setSize(Ct,et,!1))},this.getSize=function(w){return w.set(Ct,et)},this.setSize=function(w,O,X=!0){if(ht.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=w,et=O,e.width=Math.floor(w*Z),e.height=Math.floor(O*Z),X===!0&&(e.style.width=w+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Ct*Z,et*Z).floor()},this.setDrawingBufferSize=function(w,O,X){Ct=w,et=O,Z=X,e.width=Math.floor(w*X),e.height=Math.floor(O*X),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===Xn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy($)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,O,X,k){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,O,X,k),pt.viewport($.copy(xt).multiplyScalar(Vt()).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,O,X,k){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,O,X,k),pt.scissor(bt.copy(Pt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(w){pt.setScissorTest(zt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){Wt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,X=!0){let k=0;if(w){let V=!1;if(it!==null){let Tt=it.texture.format;V=m.has(Tt)}if(V){let Tt=it.texture.type,Nt=g.has(Tt),St=N.getClearColor(),It=N.getClearAlpha(),kt=St.r,ie=St.g,pe=St.b;Nt?(y[0]=kt,y[1]=ie,y[2]=pe,y[3]=It,F.clearBufferuiv(F.COLOR,0,y)):(v[0]=kt,v[1]=ie,v[2]=pe,v[3]=It,F.clearBufferiv(F.COLOR,0,v))}else k|=F.COLOR_BUFFER_BIT}O&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",At,!1),N.dispose(),Et.dispose(),j.dispose(),te.dispose(),Zt.dispose(),I.dispose(),ct.dispose(),G.dispose(),_t.dispose(),Xt.dispose(),nt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ed),ht.removeEventListener("sessionend",nd),Ds.stop()};function Yt(w){w.preventDefault(),Gh("WebGLRenderer: Context Lost."),A=!0}function ae(){Gh("WebGLRenderer: Context Restored."),A=!1;let w=Ve.autoReset,O=yt.enabled,X=yt.autoUpdate,k=yt.needsUpdate,V=yt.type;ce(),Ve.autoReset=w,yt.enabled=O,yt.autoUpdate=X,yt.needsUpdate=k,yt.type=V}function At(w){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ee(w){let O=w.target;O.removeEventListener("dispose",Ee),hn(O)}function hn(w){cs(w),Zt.remove(w)}function cs(w){let O=Zt.get(w).programs;O!==void 0&&(O.forEach(function(X){nt.releaseProgram(X)}),w.isShaderMaterial&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,X,k,V,Tt){O===null&&(O=Ht);let Nt=V.isMesh&&V.matrixWorld.determinantAffine()<0,St=P0(w,O,X,k,V);pt.setMaterial(k,Nt);let It=X.index,kt=1;if(k.wireframe===!0){if(It=G.getWireframeAttribute(X),It===void 0)return;kt=2}let ie=X.drawRange,pe=X.attributes.position,Ft=ie.start*kt,me=(ie.start+ie.count)*kt;Tt!==null&&(Ft=Math.max(Ft,Tt.start*kt),me=Math.min(me,(Tt.start+Tt.count)*kt)),It!==null?(Ft=Math.max(Ft,0),me=Math.min(me,It.count)):pe!=null&&(Ft=Math.max(Ft,0),me=Math.min(me,pe.count));let je=me-Ft;if(je<0||je===1/0)return;_t.setup(V,k,St,X,It);let De,Ce=J;if(It!==null&&(De=T.get(It),Ce=Mt,Ce.setIndex(De)),V.isMesh)k.wireframe===!0?(pt.setLineWidth(k.wireframeLinewidth*Vt()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(V.isLine){let wn=k.linewidth;wn===void 0&&(wn=1),pt.setLineWidth(wn*Vt()),V.isLineSegments?Ce.setMode(F.LINES):V.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else V.isPoints?Ce.setMode(F.POINTS):V.isSprite&&Ce.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let wn=V._multiDrawStarts,Ot=V._multiDrawCounts,Fn=V._multiDrawCount,ye=It?T.get(It).bytesPerElement:1,Ns=Zt.get(k).currentProgram.getUniforms();for(let An=0;An<Fn;An++)Ns.setValue(F,"_gl_DrawID",An),Ce.render(wn[An]/ye,Ot[An])}else if(V.isInstancedMesh)Ce.renderInstances(Ft,je,V.count);else if(X.isInstancedBufferGeometry){let wn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ot=Math.min(X.instanceCount,wn);Ce.renderInstances(Ft,je,Ot)}else Ce.render(Ft,je)};function td(w,O,X,k){C!==null&&w.isNodeMaterial&&C.setObject(k,w),lt===!0&&Q.setState(w,X,!1),w.transparent===!0&&w.side===Re&&w.forceSinglePass===!1?(w.side=vn,w.needsUpdate=!0,Qr(w,O,k),w.side=Ts,w.needsUpdate=!0,Qr(w,O,k),w.side=Re):Qr(w,O,k)}this.compile=function(w,O,X=null){X===null&&(X=w),C!==null&&C.renderStart(w,O,X),S=j.get(X),S.init(O),E.push(S),X.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),C!==null&&C.updateLights(S.state.lightsArray),wt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,wt),lt===!0&&Q.setGlobalState(this.clippingPlanes,O),C!==null&&yt.render(S.state.shadowsArray,X,O);let k=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Tt=V.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){let St=Tt[Nt];td(St,X,O,V),k.add(St)}else td(Tt,X,O,V),k.add(Tt)}),S=E.pop(),C!==null&&C.renderEnd(),k},this.compileAsync=function(w,O,X=null){let k=this.compile(w,O,X);return new Promise(V=>{function Tt(){if(k.forEach(function(Nt){let It=Zt.get(Nt).currentProgram;(It===void 0||It.isReady())&&k.delete(Nt)}),k.size===0){V(w);return}setTimeout(Tt,10)}se.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Dl=null;function C0(w){Dl&&Dl(w)}function ed(){Ds.stop()}function nd(){Ds.start()}let Ds=new op;Ds.setAnimationLoop(C0),typeof self<"u"&&Ds.setContext(self),this.setAnimationLoop=function(w){Dl=w,ht.setAnimationLoop(w),w===null?Ds.stop():Ds.start()},ht.addEventListener("sessionstart",ed),ht.addEventListener("sessionend",nd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(w,O);let X=ht.enabled===!0&&ht.isPresenting===!0,k=L!==null&&(it===null||X)&&L.begin(R,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(O),O=ht.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,O,it),S=j.get(w,E.length),S.init(O),S.state.textureUnits=te.getTextureUnits(),E.push(S),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?at.setFromArrayCamera(O):Y.setFromProjectionMatrix(ft,ci,O.reversedDepth),wt=this.localClippingEnabled,lt=Q.init(this.clippingPlanes,wt),b=Et.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Nt=R.xr.getDepthSensingMesh();Nt!==null&&Nl(Nt,O,-1/0,R.sortObjects)}Nl(w,O,0,R.sortObjects),b.finish(),C!==null&&C.updateLights(S.state.lightsArray),R.sortObjects===!0&&b.sort(st,Wt),Gt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Gt&&N.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),lt===!0&&Q.beginShadows();let V=S.state.shadowsArray;if(yt.render(V,w,O),lt===!0&&Q.endShadows(),(k&&L.hasRenderPass())===!1){let Nt=b.opaque,St=b.transmissive;if(S.setupLights(),O.isArrayCamera){let It=O.cameras;if(St.length>0)for(let kt=0,ie=It.length;kt<ie;kt++){let pe=It[kt];sd(Nt,St,w,pe)}Gt&&N.render(w);for(let kt=0,ie=It.length;kt<ie;kt++){let pe=It[kt];id(b,w,pe,pe.viewport)}}else St.length>0&&sd(Nt,St,w,O),Gt&&N.render(w),id(b,w,O)}it!==null&&z===0&&(te.updateMultisampleRenderTarget(it),te.updateRenderTargetMipmap(it)),k&&L.end(R),w.isScene===!0&&w.onAfterRender(R,w,O),_t.resetDefaultState(),W=-1,K=null,E.pop(),E.length>0?(S=E[E.length-1],te.setTextureUnits(S.state.textureUnits),lt===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,C!==null&&C.renderEnd()};function Nl(w,O,X,k){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let Nt=O.isArrayCamera?at:Y;if(!w.frustumCulled||w.intersectsFrustum(Nt)){k&&ot.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ft);let St=ct.update(w),It=w.material;It.visible&&b.push(w,St,It,X,ot.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=O.isArrayCamera?at:Y;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let St=ct.update(w),It=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ot.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ot.copy(St.boundingSphere.center)),ot.applyMatrix4(w.matrixWorld).applyMatrix4(ft)),Array.isArray(It)){let kt=St.groups;for(let ie=0,pe=kt.length;ie<pe;ie++){let Ft=kt[ie],me=It[Ft.materialIndex];me&&me.visible&&b.push(w,St,me,X,ot.z,Ft,O)}}else It.visible&&b.push(w,St,It,X,ot.z,null,O)}}}let Tt=w.children;for(let Nt=0,St=Tt.length;Nt<St;Nt++)Nl(Tt[Nt],O,X,k)}function id(w,O,X,k){let{opaque:V,transmissive:Tt,transparent:Nt}=w;S.setupLightsView(X),lt===!0&&Q.setGlobalState(R.clippingPlanes,X),k&&pt.viewport($.copy(k)),V.length>0&&pa(V,O,X),Tt.length>0&&pa(Tt,O,X),Nt.length>0&&pa(Nt,O,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function sd(w,O,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let Ft=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new zn(1,1,{generateMipmaps:!0,type:Ft?Qn:Xn,minFilter:Ze,samples:Math.max(4,xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Tt=S.state.transmissionRenderTarget[k.id],Nt=k.viewport||$;Tt.setSize(Nt.z*R.transmissionResolutionScale,Nt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),It=R.getActiveCubeFace(),kt=R.getActiveMipmapLevel();R.setRenderTarget(Tt),R.getClearColor(q),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),Gt&&N.render(X);let ie=R.toneMapping;R.toneMapping=Bi;let pe=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),lt===!0&&Q.setGlobalState(R.clippingPlanes,k),pa(w,X,k),te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let me=0,je=O.length;me<je;me++){let De=O[me],{object:Ce,geometry:wn,material:Ot,group:Fn}=De;if(Ot.side===Re&&Ce.layers.test(k.layers)){let ye=Ot.side;Ot.side=vn,Ot.needsUpdate=!0,rd(Ce,X,k,wn,Ot,Fn),Ot.side=ye,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&(te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt))}R.setRenderTarget(St,It,kt),R.setClearColor(q,ut),pe!==void 0&&(k.viewport=pe),R.toneMapping=ie}function pa(w,O,X){let k=O.isScene===!0?O.overrideMaterial:null;for(let V=0,Tt=w.length;V<Tt;V++){let Nt=w[V],{object:St,geometry:It,group:kt}=Nt,ie=Nt.material;ie.allowOverride===!0&&k!==null&&(ie=k),St.layers.test(X.layers)&&rd(St,O,X,It,ie,kt)}}function rd(w,O,X,k,V,Tt){C!==null&&V.isNodeMaterial&&C.setObject(w,V),w.onBeforeRender(R,O,X,k,V,Tt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,O,X,k,w,Tt),V.transparent===!0&&V.side===Re&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,R.renderBufferDirect(X,O,k,V,w,Tt),V.side=Ts,V.needsUpdate=!0,R.renderBufferDirect(X,O,k,V,w,Tt),V.side=Re):R.renderBufferDirect(X,O,k,V,w,Tt),w.onAfterRender(R,O,X,k,V,Tt)}function od(w){let O=0;for(let X of w)X.texture!==null&&O++;return O}function Qr(w,O,X){O.isScene!==!0&&(O=Ht);let k=Zt.get(w),V=S.state.lights,Tt=S.state.shadowsArray,Nt=V.state.version,St=nt.getParameters(w,V.state,Tt,O,X,S.state.lightProbeGridArray),It=nt.getProgramCacheKey(St),kt=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,k.fog=O.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=I.get(w.envMap||k.environment,ie),k.envMapRotation=k.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,kt===void 0&&(w.addEventListener("dispose",Ee),kt=new Map,k.programs=kt,k.programVariants=new Map);let pe=kt.get(It);if(pe!==void 0){if(k.currentProgram===pe&&k.lightsStateVersion===Nt)return cd(w,St),pe}else St.uniforms=nt.getUniforms(w),C!==null&&w.isNodeMaterial&&C.build(w,X,St),w.onBeforeCompile(St,R),pe=nt.acquireProgram(St,It),kt.set(It,pe),k.uniforms=St.uniforms;let Ft=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=Q.uniform),cd(w,St),k.needsLights=D0(w),k.lightsStateVersion=Nt,k.needsLights&&(Ft.ambientLightColor.value=V.state.ambient,Ft.lightProbe.value=V.state.probe,Ft.sunLights.value=V.state.sun,Ft.sunLightShadows.value=V.state.sunShadow,Ft.directionalLights.value=V.state.directional,Ft.directionalLightShadows.value=V.state.directionalShadow,Ft.spotLights.value=V.state.spot,Ft.spotLightShadows.value=V.state.spotShadow,Ft.rectAreaLights.value=V.state.rectArea,Ft.ltc_1.value=V.state.rectAreaLTC1,Ft.ltc_2.value=V.state.rectAreaLTC2,Ft.pointLights.value=V.state.point,Ft.pointLightShadows.value=V.state.pointShadow,Ft.hemisphereLights.value=V.state.hemi,Ft.sunShadowMatrix.value=V.state.sunShadowMatrix,Ft.sunShadowCascade.value=V.state.sunShadowCascade,Ft.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ft.spotLightMatrix.value=V.state.spotLightMatrix,Ft.spotLightMap.value=V.state.spotLightMap,Ft.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=od(S.state.lightProbeGridArray),k.currentProgram=pe,k.uniformsList=null,pe}function I0(w,O,X,k,V){let Tt=Zt.get(w),Nt=Tt.currentProgram.id+","+k+","+V,St=Tt.programVariants.get(Nt);return St===void 0?(St=Qr(w,O,X),Tt.programVariants.set(Nt,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=k,Tt.toneMapping=V),St}function ad(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=kr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function cd(w,O){let X=Zt.get(w);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function P0(w,O,X,k,V){O.isScene!==!0&&(O=Ht),te.resetTextureUnits();let Tt=O.fog,Nt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?O.environment:null,St=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ge.workingColorSpace,It=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,kt=I.get(k.envMap||Nt,It),ie=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pe=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ft=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,je=!!X.morphAttributes.color,De=Bi;k.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(De=R.toneMapping);let Ce=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,wn=Ce!==void 0?Ce.length:0,Ot=Zt.get(k),Fn=S.state.lights;if(lt===!0&&(wt===!0||w!==K)){let Oe=w===K&&k.id===W;Q.setState(k,w,Oe)}let ye=!1,Ns=!1;k.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Fn.state.version||V.isBatchedMesh&&Ot.batching===!1||!V.isBatchedMesh&&Ot.batching===!0||V.isBatchedMesh&&Ot.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ot.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ot.instancing===!1||!V.isInstancedMesh&&Ot.instancing===!0||V.isSkinnedMesh&&Ot.skinning===!1||!V.isSkinnedMesh&&Ot.skinning===!0||V.isInstancedMesh&&Ot.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ot.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ot.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ot.instancingMorph===!1&&V.morphTexture!==null||Ot.envMap!==kt||k.fog===!0&&Ot.fog!==Tt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection)||Ot.vertexAlphas!==ie||Ot.vertexTangents!==pe||Ot.morphTargets!==Ft||Ot.morphNormals!==me||Ot.morphColors!==je||Ot.morphTargetsCount!==wn||Ot.numLightProbeGrids!==od(S.state.lightProbeGridArray)?ye=!0:(Ot.outputColorSpace!==St||Ot.toneMapping!==De)&&(Ns=!0):(ye=!0,Ot.__version=k.version);let An=Ot.currentProgram;(ye===!0||Ns===!0)&&(An=Ns===!0?I0(k,O,V,St,De):Qr(k,O,V),C&&k.isNodeMaterial&&C.onUpdateProgram(k,An,Ot));let ma=!1,ls=!1,Us=!1,_e=An.getUniforms(),yn=Ot.uniforms;if(pt.useProgram(An.program)&&(ma=!0,ls=!0,Us=!0),k.id!==W&&(W=k.id,ls=!0),ma||K!==w){pt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(F,"projectionMatrix",w.projectionMatrix),_e.setValue(F,"viewMatrix",w.matrixWorldInverse);let un=_e.map.cameraPosition;un!==void 0&&un.setValue(F,jt.setFromMatrixPosition(w.matrixWorld)),xe.logarithmicDepthBuffer&&_e.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_e.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,ls=!0,Us=!0)}if(Ot.needsLights&&(Fn.state.sunShadowMap.length>0&&_e.setValue(F,"sunShadowMap",Fn.state.sunShadowMap,te),Fn.state.directionalShadowMap.length>0&&_e.setValue(F,"directionalShadowMap",Fn.state.directionalShadowMap,te),Fn.state.spotShadowMap.length>0&&_e.setValue(F,"spotShadowMap",Fn.state.spotShadowMap,te),Fn.state.pointShadowMap.length>0&&_e.setValue(F,"pointShadowMap",Fn.state.pointShadowMap,te)),V.isSkinnedMesh){_e.setOptional(F,V,"bindMatrix"),_e.setOptional(F,V,"bindMatrixInverse");let Oe=V.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),_e.setValue(F,"boneTexture",Oe.boneTexture,te))}V.isBatchedMesh&&(_e.setOptional(F,V,"batchingTexture"),_e.setValue(F,"batchingTexture",V._matricesTexture,te),_e.setOptional(F,V,"batchingIdTexture"),_e.setValue(F,"batchingIdTexture",V._indirectTexture,te),_e.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(F,"batchingColorTexture",V._colorsTexture,te));let gi=X.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&tt.update(V,X,An),(ls||Ot.receiveShadow!==V.receiveShadow)&&(Ot.receiveShadow=V.receiveShadow,_e.setValue(F,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&O.environment!==null&&(yn.envMapIntensity.value=O.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Vy()),ls){if(_e.setValue(F,"toneMappingExposure",R.toneMappingExposure),Ot.needsLights&&L0(yn,Us),Tt&&k.fog===!0&&gt.refreshFogUniforms(yn,Tt),gt.refreshMaterialUniforms(yn,k,Z,et,S.state.transmissionRenderTarget[w.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Oe=M,un=0;for(let Vi of S.state.lightProbeGridArray)Vi.texture!==null&&(Oe.textures[un]=Vi.texture,Oe.min[un]=Vi.boundingBox.min,Oe.max[un]=Vi.boundingBox.max,Oe.resolution[un]=Vi.resolution,un++);for(let Vi in Oe)Oe[Vi].length=un;yn.probesSH.value=Oe.textures,yn.probesMin.value=Oe.min,yn.probesMax.value=Oe.max,yn.probesResolution.value=Oe.resolution}kr.upload(F,ad(Ot),yn,te)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(kr.upload(F,ad(Ot),yn,te),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_e.setValue(F,"center",V.center),_e.setValue(F,"modelViewMatrix",V.modelViewMatrix),_e.setValue(F,"normalMatrix",V.normalMatrix),_e.setValue(F,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let Oe=k.uniformsGroups;for(let un=0,Vi=Oe.length;un<Vi;un++){let hd=Oe[un];Xt.update(hd,An),Xt.bind(hd,An)}}return An}function L0(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function D0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,O,X){let k=Zt.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Zt.get(w.texture).__webglTexture=O,Zt.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let X=Zt.get(w);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,X=0){it=w,H=O,z=X;let k=null,V=!1,Tt=!1;if(w){let St=Zt.get(w);if(St.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(F.FRAMEBUFFER,St.__webglFramebuffer),$.copy(w.viewport),bt.copy(w.scissor),Bt=w.scissorTest,pt.viewport($),pt.scissor(bt),pt.setScissorTest(Bt),W=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(St.__hasExternalTextures)te.rebindTextures(w,Zt.get(w.texture).__webglTexture,Zt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(St.__boundDepthTexture!==ie){if(ie!==null&&Zt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Tt=!0);let kt=Zt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[O])?k=kt[O][X]:k=kt[O],V=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?k=Zt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?k=kt[X]:k=kt,$.copy(w.viewport),bt.copy(w.scissor),Bt=w.scissorTest}else $.copy(xt).multiplyScalar(Z).floor(),bt.copy(Pt).multiplyScalar(Z).floor(),Bt=zt;if(X!==0&&(k=U),pt.bindFramebuffer(F.FRAMEBUFFER,k)&&pt.drawBuffers(w,k),pt.viewport($),pt.scissor(bt),pt.setScissorTest(Bt),V){let St=Zt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,X)}else if(Tt){let St=O;for(let It=0;It<w.textures.length;It++){let kt=Zt.get(w.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,kt.__webglTexture,X,St)}}else if(w!==null&&X!==0){let St=Zt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,X)}W=-1};function ld(w){let O=Zt.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=xe.textureFormatReadable(w.format),O.__typeReadable=xe.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,X,k,V,Tt,Nt,St=0){if(!(w&&w.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt],Array.isArray(It)&&(It=It[0])),It){pt.bindFramebuffer(F.FRAMEBUFFER,It);try{let kt=w.textures[St],ie=kt.format,pe=kt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St);let Ft=ld(kt);if(Ft.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-k&&X>=0&&X<=w.height-V&&F.readPixels(O,X,k,V,dt.convert(ie),dt.convert(pe),Tt)}finally{let kt=it!==null?Zt.get(it).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(w,O,X,k,V,Tt,Nt,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Zt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(It=It[Nt],Array.isArray(It)&&(It=It[0])),It)if(O>=0&&O<=w.width-k&&X>=0&&X<=w.height-V){pt.bindFramebuffer(F.FRAMEBUFFER,It);let kt=w.textures[St],ie=kt.format,pe=kt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St);let Ft=ld(kt);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,me),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(O,X,k,V,dt.convert(ie),dt.convert(pe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let je=it!==null?Zt.get(it).__webglFramebuffer:null;pt.bindFramebuffer(F.FRAMEBUFFER,je);let De=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Rf(F,De,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(me),F.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,X=0){let k=Math.pow(2,-X),V=Math.floor(w.image.width*k),Tt=Math.floor(w.image.height*k),Nt=O!==null?O.x:0,St=O!==null?O.y:0;te.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Nt,St,V,Tt),pt.unbindTexture()},this.copyTextureToTexture=function(w,O,X=null,k=null,V=0,Tt=0){let Nt,St,It,kt,ie,pe,Ft,me,je,De=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(X!==null)Nt=X.max.x-X.min.x,St=X.max.y-X.min.y,It=X.isBox3?X.max.z-X.min.z:1,kt=X.min.x,ie=X.min.y,pe=X.isBox3?X.min.z:0;else{let _e=Math.pow(2,-V);Nt=Math.floor(De.width*_e),St=Math.floor(De.height*_e),w.isDataArrayTexture?It=De.depth:w.isData3DTexture?It=Math.floor(De.depth*_e):It=1,kt=0,ie=0,pe=0}k!==null?(Ft=k.x,me=k.y,je=k.z):(Ft=0,me=0,je=0);let Ce=dt.convert(O.format),wn=dt.convert(O.type),Ot;O.isData3DTexture?(te.setTexture3D(O,0),Ot=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(te.setTexture2DArray(O,0),Ot=F.TEXTURE_2D_ARRAY):(te.setTexture2D(O,0),Ot=F.TEXTURE_2D),pt.activeTexture(F.TEXTURE0),pt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),pt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pt.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Fn=pt.getParameter(F.UNPACK_ROW_LENGTH),ye=pt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ns=pt.getParameter(F.UNPACK_SKIP_PIXELS),An=pt.getParameter(F.UNPACK_SKIP_ROWS),ma=pt.getParameter(F.UNPACK_SKIP_IMAGES);pt.pixelStorei(F.UNPACK_ROW_LENGTH,De.width),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,De.height),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,kt),pt.pixelStorei(F.UNPACK_SKIP_ROWS,ie),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,pe);let ls=w.isDataArrayTexture||w.isData3DTexture,Us=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let _e=Zt.get(w),yn=Zt.get(O),gi=Zt.get(_e.__renderTarget),Oe=Zt.get(yn.__renderTarget);pt.bindFramebuffer(F.READ_FRAMEBUFFER,gi.__webglFramebuffer),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let un=0;un<It;un++)ls&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(w).__webglTexture,V,pe+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.get(O).__webglTexture,Tt,je+un)),F.blitFramebuffer(kt,ie,kt+Nt,ie+St,Ft,me,Ft+Nt,me+St,F.DEPTH_BUFFER_BIT,F.NEAREST);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Zt.has(w)){let _e=Zt.get(w),yn=Zt.get(O);pt.bindFramebuffer(F.READ_FRAMEBUFFER,P),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let gi=0;gi<It;gi++)ls?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_e.__webglTexture,V,pe+gi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,V),Us?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yn.__webglTexture,Tt,je+gi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yn.__webglTexture,Tt),V!==0?F.blitFramebuffer(kt,ie,kt+Nt,ie+St,Ft,me,Ft+Nt,me+St,F.COLOR_BUFFER_BIT,F.NEAREST):Us?F.copyTexSubImage3D(Ot,Tt,Ft,me,je+gi,kt,ie,Nt,St):F.copyTexSubImage2D(Ot,Tt,Ft,me,kt,ie,Nt,St);pt.bindFramebuffer(F.READ_FRAMEBUFFER,null),pt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Us?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ot,Tt,Ft,me,je,Nt,St,It,Ce,wn,De.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Ot,Tt,Ft,me,je,Nt,St,It,Ce,De.data):F.texSubImage3D(Ot,Tt,Ft,me,je,Nt,St,It,Ce,wn,De):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,Ft,me,Nt,St,Ce,wn,De.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,Ft,me,De.width,De.height,Ce,De.data):F.texSubImage2D(F.TEXTURE_2D,Tt,Ft,me,Nt,St,Ce,wn,De);pt.pixelStorei(F.UNPACK_ROW_LENGTH,Fn),pt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ye),pt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ns),pt.pixelStorei(F.UNPACK_SKIP_ROWS,An),pt.pixelStorei(F.UNPACK_SKIP_IMAGES,ma),Tt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Ot),pt.unbindTexture()},this.initRenderTarget=function(w){Zt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),pt.unbindTexture()},this.resetState=function(){H=0,z=0,it=null,pt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}});var T0={};U0(T0,{GLTFExporter:()=>or});function as(i,t){return i.length===t.length&&i.every(function(e,n){return e===t[n]})}function Ov(i){return new TextEncoder().encode(i).buffer}function Bv(i){return as(i.elements,[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}function zv(i,t,e){let n={min:new Array(i.itemSize).fill(Number.POSITIVE_INFINITY),max:new Array(i.itemSize).fill(Number.NEGATIVE_INFINITY)};for(let s=t;s<t+e;s++)for(let r=0;r<i.itemSize;r++){let o;i.itemSize>4?o=i.array[s*i.itemSize+r]:(r===0?o=i.getX(s):r===1?o=i.getY(s):r===2?o=i.getZ(s):r===3&&(o=i.getW(s)),i.normalized===!0&&(o=qt.normalize(o,i.array))),n.min[r]=Math.min(n.min[r],o),n.max[r]=Math.max(n.max[r],o)}return n}function E0(i){return Math.ceil(i/4)*4}function Uu(i,t=0){let e=E0(i.byteLength);if(e!==i.byteLength){let n=new Uint8Array(e);if(n.set(new Uint8Array(i)),t!==0)for(let s=i.byteLength;s<e;s++)n[s]=t;return n.buffer}return i}function Fu(){return typeof document>"u"&&typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")}function Hv(i,t){if(typeof OffscreenCanvas<"u"&&i instanceof OffscreenCanvas){let e;return t==="image/jpeg"?e=.92:t==="image/webp"&&(e=.8),i.convertToBlob({type:t,quality:e})}else return new Promise(e=>i.toBlob(e,t))}var M0,or,fe,Nu,ri,v0,Lv,b0,Dv,Nv,S0,Uv,Fv,Ou,Bu,zu,Hu,ku,Gu,Vu,Wu,Xu,qu,Yu,Zu,Ju,Ku,$u,w0=Ul(()=>{mn();M0={POSITION:["byte","byte normalized","unsigned byte","unsigned byte normalized","short","short normalized","unsigned short","unsigned short normalized"],NORMAL:["byte normalized","short normalized"],TANGENT:["byte normalized","short normalized"],TEXCOORD:["byte","byte normalized","unsigned byte","short","short normalized","unsigned short"]},or=class{constructor(){this.textureUtils=null,this.pluginCallbacks=[],this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Vu(t)}),this.register(function(t){return new Wu(t)}),this.register(function(t){return new Xu(t)}),this.register(function(t){return new qu(t)}),this.register(function(t){return new Hu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Gu(t)}),this.register(function(t){return new Yu(t)}),this.register(function(t){return new Zu(t)}),this.register(function(t){return new Ju(t)}),this.register(function(t){return new Ku(t)}),this.register(function(t){return new $u(t)})}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}setTextureUtils(t){return this.textureUtils=t,this}parse(t,e,n,s){let r=new Ou,o=[];for(let a=0,c=this.pluginCallbacks.length;a<c;a++)o.push(this.pluginCallbacks[a](r));r.setPlugins(o),r.setTextureUtils(this.textureUtils),r.writeAsync(t,e,s).catch(n)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,s,r,e)})}},fe={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,BYTE:5120,UNSIGNED_BYTE:5121,SHORT:5122,UNSIGNED_SHORT:5123,INT:5124,UNSIGNED_INT:5125,FLOAT:5126,ARRAY_BUFFER:34962,ELEMENT_ARRAY_BUFFER:34963,NEAREST:9728,LINEAR:9729,NEAREST_MIPMAP_NEAREST:9984,LINEAR_MIPMAP_NEAREST:9985,NEAREST_MIPMAP_LINEAR:9986,LINEAR_MIPMAP_LINEAR:9987,CLAMP_TO_EDGE:33071,MIRRORED_REPEAT:33648,REPEAT:10497},Nu="KHR_mesh_quantization",ri={};ri[tn]=fe.NEAREST;ri[wc]=fe.NEAREST_MIPMAP_NEAREST;ri[Js]=fe.NEAREST_MIPMAP_LINEAR;ri[Pe]=fe.LINEAR;ri[zr]=fe.LINEAR_MIPMAP_NEAREST;ri[Ze]=fe.LINEAR_MIPMAP_LINEAR;ri[ai]=fe.CLAMP_TO_EDGE;ri[fn]=fe.REPEAT;ri[Sr]=fe.MIRRORED_REPEAT;v0={scale:"scale",position:"translation",quaternion:"rotation",morphTargetInfluences:"weights"},Lv=new Kt,b0=12,Dv=1179937895,Nv=2,S0=8,Uv=1313821514,Fv=5130562;Ou=class{constructor(){this.plugins=[],this.options={},this.pending=[],this.buffers=[],this.byteOffset=0,this.buffers=[],this.nodeMap=new Map,this.skins=[],this.extensionsUsed={},this.extensionsRequired={},this.uids=new Map,this.uid=0,this.json={asset:{version:"2.0",generator:"THREE.GLTFExporter r187"}},this.cache={meshes:new Map,attributes:new Map,attributesNormalized:new Map,materials:new Map,textures:new Map,images:new Map,normalMaps:new Map},this.textureUtils=null}setPlugins(t){this.plugins=t}setTextureUtils(t){this.textureUtils=t}async writeAsync(t,e,n={}){this.options=Object.assign({binary:!1,trs:!1,onlyVisible:!0,maxTextureSize:1/0,animations:[],includeCustomExtensions:!1,copyright:null},n),this.options.animations.length>0&&(this.options.trs=!0),await this.processInputAsync(t),await Promise.all(this.pending);let s=this,r=s.buffers,o=s.json;n=s.options;let a=s.extensionsUsed,c=s.extensionsRequired,l=new Blob(r,{type:"application/octet-stream"}),h=Object.keys(a),u=Object.keys(c);if(h.length>0&&(o.extensionsUsed=h),u.length>0&&(o.extensionsRequired=u),o.buffers&&o.buffers.length>0&&(o.buffers[0].byteLength=l.size),n.copyright&&(o.asset.copyright=n.copyright),n.binary===!0){let f=new FileReader;f.readAsArrayBuffer(l),f.onloadend=function(){let d=Uu(f.result),p=new DataView(new ArrayBuffer(S0));p.setUint32(0,d.byteLength,!0),p.setUint32(4,Fv,!0);let _=Uu(Ov(JSON.stringify(o)),32),m=new DataView(new ArrayBuffer(S0));m.setUint32(0,_.byteLength,!0),m.setUint32(4,Uv,!0);let g=new ArrayBuffer(b0),y=new DataView(g);y.setUint32(0,Dv,!0),y.setUint32(4,Nv,!0);let v=b0+m.byteLength+_.byteLength+p.byteLength+d.byteLength;y.setUint32(8,v,!0);let M=new Blob([g,m,_,p,d],{type:"application/octet-stream"}),b=new FileReader;b.readAsArrayBuffer(M),b.onloadend=function(){e(b.result)}}}else if(o.buffers&&o.buffers.length>0){let f=new FileReader;f.readAsDataURL(l),f.onloadend=function(){let d=f.result;o.buffers[0].uri=d,e(o)}}else e(o)}serializeUserData(t,e){if(Object.keys(t.userData).length===0)return;let n=this.options,s=this.extensionsUsed;try{let r=JSON.parse(JSON.stringify(t.userData));if(n.includeCustomExtensions&&r.gltfExtensions){e.extensions===void 0&&(e.extensions={});for(let o in r.gltfExtensions)e.extensions[o]=r.gltfExtensions[o],s[o]=!0;delete r.gltfExtensions}Object.keys(r).length>0&&(e.extras=r)}catch(r){console.warn("THREE.GLTFExporter: userData of '"+t.name+"' won't be serialized because of JSON.stringify error - "+r.message)}}getUID(t,e=!1){if(this.uids.has(t)===!1){let s=new Map;s.set(!0,this.uid++),s.set(!1,this.uid++),this.uids.set(t,s)}return this.uids.get(t).get(e)}isNormalizedNormalAttribute(t){if(this.cache.attributesNormalized.has(t))return!1;let n=new D;for(let s=0,r=t.count;s<r;s++)if(Math.abs(n.fromBufferAttribute(t,s).length()-1)>5e-4)return!1;return!0}createNormalizedNormalAttribute(t){let e=this.cache;if(e.attributesNormalized.has(t))return e.attributesNormalized.get(t);let n=t.clone(),s=new D;for(let r=0,o=n.count;r<o;r++)s.fromBufferAttribute(n,r),s.x===0&&s.y===0&&s.z===0?s.setX(1):s.normalize(),n.setXYZ(r,s.x,s.y,s.z);return e.attributesNormalized.set(t,n),n}applyTextureTransform(t,e){let n=!1,s={};(e.offset.x!==0||e.offset.y!==0)&&(s.offset=e.offset.toArray(),n=!0),e.rotation!==0&&(s.rotation=e.rotation,n=!0),(e.repeat.x!==1||e.repeat.y!==1)&&(s.scale=e.repeat.toArray(),n=!0),n&&(t.extensions=t.extensions||{},t.extensions.KHR_texture_transform=s,this.extensionsUsed.KHR_texture_transform=!0)}async buildMetalRoughTextureAsync(t,e){if(t===e)return t;function n(d){return d.colorSpace===Te?function(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}:function(_){return _}}t instanceof xs&&(t=await this.decompressTextureAsync(t)),e instanceof xs&&(e=await this.decompressTextureAsync(e));let s=t?t.image:null,r=e?e.image:null,o=Math.max(s?s.width:0,r?r.width:0),a=Math.max(s?s.height:0,r?r.height:0),c=Fu();c.width=o,c.height=a;let l=c.getContext("2d",{willReadFrequently:!0});l.fillStyle="#00ffff",l.fillRect(0,0,o,a);let h=l.getImageData(0,0,o,a);if(s){l.drawImage(s,0,0,o,a);let d=n(t),p=l.getImageData(0,0,o,a).data;for(let _=2;_<p.length;_+=4)h.data[_]=d(p[_]/256)*256}if(r){l.drawImage(r,0,0,o,a);let d=n(e),p=l.getImageData(0,0,o,a).data;for(let _=1;_<p.length;_+=4)h.data[_]=d(p[_]/256)*256}l.putImageData(h,0,0);let f=(t||e).clone();return f.source=new $i(c),f.colorSpace=ti,f.channel=(t||e).channel,t&&e&&t.channel!==e.channel&&console.warn("THREE.GLTFExporter: UV channels for metalnessMap and roughnessMap textures must match."),console.warn("THREE.GLTFExporter: Merged metalnessMap and roughnessMap textures."),f}async buildNormalMapTextureAsync(t,e,n){t instanceof xs&&(t=await this.decompressTextureAsync(t));let s=t.image,r=Fu();r.width=s.width,r.height=s.height;let o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0,r.width,r.height);let a=o.getImageData(0,0,r.width,r.height),c=a.data;for(let h=0;h<c.length;h+=4)e&&(c[h+0]=255-c[h+0]),n&&(c[h+1]=255-c[h+1]);o.putImageData(a,0,0);let l=t.clone();return l.source=new $i(r),l}async decompressTextureAsync(t,e=1/0){if(this.textureUtils===null)throw new Error("THREE.GLTFExporter: setTextureUtils() must be called to process compressed textures.");return await this.textureUtils.decompress(t,e)}processBuffer(t){let e=this.json,n=this.buffers;return e.buffers||(e.buffers=[{byteLength:0}]),n.push(t),0}processBufferView(t,e,n,s,r){let o=this.json;o.bufferViews||(o.bufferViews=[]);let a;switch(e){case fe.BYTE:case fe.UNSIGNED_BYTE:a=1;break;case fe.SHORT:case fe.UNSIGNED_SHORT:a=2;break;default:a=4}let c=t.itemSize*a;r===fe.ARRAY_BUFFER&&(c=Math.ceil(c/4)*4);let l=E0(s*c),h=new DataView(new ArrayBuffer(l)),u=0;for(let p=n;p<n+s;p++){for(let _=0;_<t.itemSize;_++){let m;t.itemSize>4?m=t.array[p*t.itemSize+_]:(_===0?m=t.getX(p):_===1?m=t.getY(p):_===2?m=t.getZ(p):_===3&&(m=t.getW(p)),t.normalized===!0&&(m=qt.normalize(m,t.array))),e===fe.FLOAT?h.setFloat32(u,m,!0):e===fe.INT?h.setInt32(u,m,!0):e===fe.UNSIGNED_INT?h.setUint32(u,m,!0):e===fe.SHORT?h.setInt16(u,m,!0):e===fe.UNSIGNED_SHORT?h.setUint16(u,m,!0):e===fe.BYTE?h.setInt8(u,m):e===fe.UNSIGNED_BYTE&&h.setUint8(u,m),u+=a}u%c!==0&&(u+=c-u%c)}let f={buffer:this.processBuffer(h.buffer),byteOffset:this.byteOffset,byteLength:l};return r!==void 0&&(f.target=r),r===fe.ARRAY_BUFFER&&(f.byteStride=c),this.byteOffset+=l,o.bufferViews.push(f),{id:o.bufferViews.length-1,byteLength:0}}processBufferViewImage(t){let e=this,n=e.json;return n.bufferViews||(n.bufferViews=[]),new Promise(function(s){let r=new FileReader;r.readAsArrayBuffer(t),r.onloadend=function(){let o=Uu(r.result),a={buffer:e.processBuffer(o),byteOffset:e.byteOffset,byteLength:o.byteLength};e.byteOffset+=o.byteLength,s(n.bufferViews.push(a)-1)}})}processAccessor(t,e,n,s){let r=this.json,o={1:"SCALAR",2:"VEC2",3:"VEC3",4:"VEC4",9:"MAT3",16:"MAT4"},a;if(t.array.constructor===Float32Array)a=fe.FLOAT;else if(t.array.constructor===Int32Array)a=fe.INT;else if(t.array.constructor===Uint32Array)a=fe.UNSIGNED_INT;else if(t.array.constructor===Int16Array)a=fe.SHORT;else if(t.array.constructor===Uint16Array)a=fe.UNSIGNED_SHORT;else if(t.array.constructor===Int8Array)a=fe.BYTE;else if(t.array.constructor===Uint8Array)a=fe.UNSIGNED_BYTE;else throw new Error("THREE.GLTFExporter: Unsupported bufferAttribute component type: "+t.array.constructor.name);if(n===void 0&&(n=0),(s===void 0||s===1/0)&&(s=t.count),s===0)return null;let c=zv(t,n,s),l;e!==void 0&&(l=t===e.index?fe.ELEMENT_ARRAY_BUFFER:fe.ARRAY_BUFFER);let h=this.processBufferView(t,a,n,s,l),u={bufferView:h.id,byteOffset:h.byteOffset,componentType:a,count:s,max:c.max,min:c.min,type:o[t.itemSize]};return t.normalized===!0&&(u.normalized=!0),r.accessors||(r.accessors=[]),r.accessors.push(u)-1}processImage(t,e,n,s="image/png"){if(t!==null){let r=this,o=r.cache,a=r.json,c=r.options,l=r.pending;o.images.has(t)||o.images.set(t,{});let h=o.images.get(t),u=s+":flipY/"+n.toString();if(h[u]!==void 0)return h[u];a.images||(a.images=[]);let f={mimeType:s},d=Fu();d.width=Math.min(t.width,c.maxTextureSize),d.height=Math.min(t.height,c.maxTextureSize);let p=d.getContext("2d",{willReadFrequently:!0});if(n===!0&&(p.translate(0,d.height),p.scale(1,-1)),t.data!==void 0){e!==bn&&console.error("GLTFExporter: Only RGBAFormat is supported.",e),(t.width>c.maxTextureSize||t.height>c.maxTextureSize)&&console.warn("GLTFExporter: Image size is bigger than maxTextureSize",t);let m=new Uint8ClampedArray(t.height*t.width*4);for(let g=0;g<m.length;g+=4)m[g+0]=t.data[g+0],m[g+1]=t.data[g+1],m[g+2]=t.data[g+2],m[g+3]=t.data[g+3];p.putImageData(new ImageData(m,t.width,t.height),0,0)}else if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap||typeof OffscreenCanvas<"u"&&t instanceof OffscreenCanvas)p.drawImage(t,0,0,d.width,d.height);else throw new Error("THREE.GLTFExporter: Invalid image type. Use HTMLImageElement, HTMLCanvasElement, ImageBitmap or OffscreenCanvas.");c.binary===!0?l.push(Hv(d,s).then(m=>r.processBufferViewImage(m)).then(m=>{f.bufferView=m})):f.uri=Rr.getDataURL(d,s);let _=a.images.push(f)-1;return h[u]=_,_}else throw new Error("THREE.GLTFExporter: No valid image data found. Unable to process texture.")}processSampler(t){let e=this.json;e.samplers||(e.samplers=[]);let n={magFilter:ri[t.magFilter],minFilter:ri[t.minFilter],wrapS:ri[t.wrapS],wrapT:ri[t.wrapT]};return e.samplers.push(n)-1}async processTextureAsync(t){let n=this.options,s=this.cache,r=this.json;if(s.textures.has(t))return s.textures.get(t);r.textures||(r.textures=[]),t instanceof xs&&(t=await this.decompressTextureAsync(t,n.maxTextureSize));let o=t.userData.mimeType,a=this.processImage(t.image,t.format,t.flipY,o),c={sampler:this.processSampler(t)};o==="image/webp"?(c.extensions=c.extensions||{},c.extensions.EXT_texture_webp={source:a},this.extensionsUsed.EXT_texture_webp=!0,this.extensionsRequired.EXT_texture_webp=!0):c.source=a,t.name&&(c.name=t.name),await this._invokeAllAsync(async function(h){h.writeTexture&&await h.writeTexture(t,c)});let l=r.textures.push(c)-1;return s.textures.set(t,l),l}async processMaterialAsync(t,e){let n=this.cache,s=this.json,r=e!==void 0&&e.hasAttribute("tangent"),o=t.normalMap?t.uuid+":"+r:t.uuid;if(n.materials.has(o))return n.materials.get(o);if(t.isShaderMaterial)return console.warn("GLTFExporter: THREE.ShaderMaterial not supported."),null;s.materials||(s.materials=[]);let a={pbrMetallicRoughness:{}};t.isMeshStandardMaterial!==!0&&t.isMeshBasicMaterial!==!0&&console.warn("GLTFExporter: Use MeshStandardMaterial or MeshBasicMaterial for best results.");let c=t.color.toArray().concat([t.opacity]);if(as(c,[1,1,1,1])||(a.pbrMetallicRoughness.baseColorFactor=c),t.isMeshStandardMaterial?(a.pbrMetallicRoughness.metallicFactor=t.metalness,a.pbrMetallicRoughness.roughnessFactor=t.roughness):(a.pbrMetallicRoughness.metallicFactor=0,a.pbrMetallicRoughness.roughnessFactor=1),t.metalnessMap||t.roughnessMap){let h=await this.buildMetalRoughTextureAsync(t.metalnessMap,t.roughnessMap),u={index:await this.processTextureAsync(h),texCoord:h.channel};this.applyTextureTransform(u,h),a.pbrMetallicRoughness.metallicRoughnessTexture=u}if(t.map){let h={index:await this.processTextureAsync(t.map),texCoord:t.map.channel};this.applyTextureTransform(h,t.map),a.pbrMetallicRoughness.baseColorTexture=h}if(t.emissive){let h=t.emissive;if(Math.max(h.r,h.g,h.b)>0&&(a.emissiveFactor=t.emissive.toArray()),t.emissiveMap){let f={index:await this.processTextureAsync(t.emissiveMap),texCoord:t.emissiveMap.channel};this.applyTextureTransform(f,t.emissiveMap),a.emissiveTexture=f}}if(t.normalMap){let h=t.normalScale,u=h.x<0,f=r?h.y<0:h.y>0,d=t.normalMap;if(u||f){n.normalMaps.has(t.normalMap)===!1&&n.normalMaps.set(t.normalMap,{});let _=n.normalMaps.get(t.normalMap),m=`${u}:${f}`;_[m]===void 0&&(_[m]=await this.buildNormalMapTextureAsync(t.normalMap,u,f)),d=_[m]}let p={index:await this.processTextureAsync(d),texCoord:t.normalMap.channel};Math.abs(h.x)!==1&&(p.scale=Math.abs(h.x)),this.applyTextureTransform(p,t.normalMap),a.normalTexture=p}if(t.aoMap){let h={index:await this.processTextureAsync(t.aoMap),texCoord:t.aoMap.channel};t.aoMapIntensity!==1&&(h.strength=t.aoMapIntensity),this.applyTextureTransform(h,t.aoMap),a.occlusionTexture=h}t.transparent?a.alphaMode="BLEND":t.alphaTest>0&&(a.alphaMode="MASK",a.alphaCutoff=t.alphaTest),t.side===Re&&(a.doubleSided=!0),t.name!==""&&(a.name=t.name),this.serializeUserData(t,a),await this._invokeAllAsync(async function(h){h.writeMaterialAsync&&await h.writeMaterialAsync(t,a)});let l=s.materials.push(a)-1;return n.materials.set(o,l),l}async processMeshAsync(t){let e=this.cache,n=this.json,s=[t.geometry.uuid];if(Array.isArray(t.material))for(let M=0,b=t.material.length;M<b;M++)s.push(t.material[M].uuid);else s.push(t.material.uuid);let r=s.join(":");if(e.meshes.has(r))return e.meshes.get(r);let o=t.geometry,a;t.isLineSegments?a=fe.LINES:t.isLineLoop?a=fe.LINE_LOOP:t.isLine?a=fe.LINE_STRIP:t.isPoints?a=fe.POINTS:a=t.material.wireframe?fe.LINES:fe.TRIANGLES;let c={},l={},h=[],u=[],f={uv:"TEXCOORD_0",uv1:"TEXCOORD_1",uv2:"TEXCOORD_2",uv3:"TEXCOORD_3",color:"COLOR_0",skinWeight:"WEIGHTS_0",skinIndex:"JOINTS_0"},d=o.getAttribute("normal");d!==void 0&&!this.isNormalizedNormalAttribute(d)&&(console.warn("THREE.GLTFExporter: Creating normalized normal attribute from the non-normalized one."),o.setAttribute("normal",this.createNormalizedNormalAttribute(d)));let p=null;for(let M in o.attributes){if(M.slice(0,5)==="morph")continue;let b=o.attributes[M];if(M=f[M]||M.toUpperCase(),!/^(POSITION|NORMAL|TANGENT|TEXCOORD_\d+|COLOR_\d+|JOINTS_\d+|WEIGHTS_\d+)$/.test(M)&&!M.startsWith("_")&&(M="_"+M),e.attributes.has(this.getUID(b))){l[M]=e.attributes.get(this.getUID(b));continue}p=null;let x=b.array;M==="JOINTS_0"&&!(x instanceof Uint16Array)&&!(x instanceof Uint8Array)?(console.warn('GLTFExporter: Attribute "skinIndex" converted to type UNSIGNED_SHORT.'),p=or.Utils.toTypedBufferAttribute(b,Uint16Array)):(x instanceof Uint32Array||x instanceof Int32Array)&&!M.startsWith("_")&&(console.warn(`GLTFExporter: Attribute "${M}" converted to type FLOAT.`),p=or.Utils.toTypedBufferAttribute(b,Float32Array));let E=this.processAccessor(p||b,o);E!==null&&(M.startsWith("_")||this.detectMeshQuantization(M,b),l[M]=E,e.attributes.set(this.getUID(b),E))}if(d!==void 0&&o.setAttribute("normal",d),Object.keys(l).length===0)return null;if(t.morphTargetInfluences!==void 0&&t.morphTargetInfluences.length>0){let M=[],b=[],S={};if(t.morphTargetDictionary!==void 0)for(let x in t.morphTargetDictionary)S[t.morphTargetDictionary[x]]=x;for(let x=0;x<t.morphTargetInfluences.length;++x){let E={},L=!1;for(let R in o.morphAttributes){if(R!=="position"&&R!=="normal"){L||(console.warn("GLTFExporter: Only POSITION and NORMAL morph are supported."),L=!0);continue}let A=o.morphAttributes[R][x],C=R.toUpperCase(),U=o.attributes[R];if(e.attributes.has(this.getUID(A,!0))){E[C]=e.attributes.get(this.getUID(A,!0));continue}let P=A.clone();if(!o.morphTargetsRelative)for(let B=0,H=A.count;B<H;B++)for(let z=0;z<A.itemSize;z++)z===0&&P.setX(B,A.getX(B)-U.getX(B)),z===1&&P.setY(B,A.getY(B)-U.getY(B)),z===2&&P.setZ(B,A.getZ(B)-U.getZ(B)),z===3&&P.setW(B,A.getW(B)-U.getW(B));E[C]=this.processAccessor(P,o),e.attributes.set(this.getUID(U,!0),E[C])}u.push(E),M.push(t.morphTargetInfluences[x]),t.morphTargetDictionary!==void 0&&b.push(S[x])}c.weights=M,b.length>0&&(c.extras={},c.extras.targetNames=b)}let _=Array.isArray(t.material);if(_&&o.groups.length===0)return null;let m=!1;if(_&&o.index===null){let M=[];for(let b=0,S=o.attributes.position.count;b<S;b++)M[b]=b;o.setIndex(M),m=!0}let g=_?t.material:[t.material],y=_?o.groups:[{materialIndex:0,start:void 0,count:void 0}];for(let M=0,b=y.length;M<b;M++){let S={mode:a,attributes:l};if(this.serializeUserData(o,S),u.length>0&&(S.targets=u),o.index!==null){let E=this.getUID(o.index);(y[M].start!==void 0||y[M].count!==void 0)&&(E+=":"+y[M].start+":"+y[M].count),e.attributes.has(E)?S.indices=e.attributes.get(E):(S.indices=this.processAccessor(o.index,o,y[M].start,y[M].count),e.attributes.set(E,S.indices)),S.indices===null&&delete S.indices}let x=await this.processMaterialAsync(g[y[M].materialIndex],o);x!==null&&(S.material=x),h.push(S)}m===!0&&o.setIndex(null),c.primitives=h,n.meshes||(n.meshes=[]),await this._invokeAllAsync(function(M){M.writeMesh&&M.writeMesh(t,c)});let v=n.meshes.push(c)-1;return e.meshes.set(r,v),v}detectMeshQuantization(t,e){if(this.extensionsUsed[Nu])return;let n;switch(e.array.constructor){case Int8Array:n="byte";break;case Uint8Array:n="unsigned byte";break;case Int16Array:n="short";break;case Uint16Array:n="unsigned short";break;default:return}e.normalized&&(n+=" normalized");let s=t.split("_",1)[0];M0[s]&&M0[s].includes(n)&&(this.extensionsUsed[Nu]=!0,this.extensionsRequired[Nu]=!0)}processCamera(t){let e=this.json;e.cameras||(e.cameras=[]);let n=t.isOrthographicCamera,s={type:n?"orthographic":"perspective"};return n?s.orthographic={xmag:t.right,ymag:t.top,zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near}:s.perspective={aspectRatio:t.aspect,yfov:qt.degToRad(t.fov),zfar:t.far<=0?.001:t.far,znear:t.near<0?0:t.near},t.name!==""&&(s.name=t.type),e.cameras.push(s)-1}processAnimation(t,e){let n=this.json,s=this.nodeMap;n.animations||(n.animations=[]),t=or.Utils.mergeMorphTargetTracks(t.clone(),e);let r=t.tracks,o=[],a=[];for(let l=0;l<r.length;++l){let h=r[l],u=be.parseTrackName(h.name),f=be.findNode(e,u.nodeName),d=v0[u.propertyName];if(u.objectName==="bones"&&(f.isSkinnedMesh===!0?f=f.skeleton.getBoneByName(u.objectIndex):f=void 0),!f||!d){console.warn('THREE.GLTFExporter: Could not export animation track "%s".',h.name);continue}let p=1,_=h.values.length/h.times.length;d===v0.morphTargetInfluences&&(_/=f.morphTargetInfluences.length);let m;h.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline===!0?(m="CUBICSPLINE",_/=3):h.getInterpolation()===ks?m="STEP":m="LINEAR",a.push({input:this.processAccessor(new en(h.times,p)),output:this.processAccessor(new en(h.values,_)),interpolation:m}),o.push({sampler:a.length-1,target:{node:s.get(f),path:d}})}let c={name:t.name||"clip_"+n.animations.length,samplers:a,channels:o};return this.serializeUserData(t,c),n.animations.push(c),n.animations.length-1}processSkin(t){let e=this.json,n=this.nodeMap,s=e.nodes[n.get(t)],r=t.skeleton;if(r===void 0)return null;let o=t.skeleton.bones[0];if(o===void 0)return null;let a=[],c=new Float32Array(r.bones.length*16),l=new he;for(let u=0;u<r.bones.length;++u)a.push(n.get(r.bones[u])),l.copy(r.boneInverses[u]),l.multiply(t.bindMatrix).toArray(c,u*16);return e.skins===void 0&&(e.skins=[]),e.skins.push({inverseBindMatrices:this.processAccessor(new en(c,16)),joints:a,skeleton:n.get(o)}),s.skin=e.skins.length-1}async processNodeAsync(t){let e=this.json,n=this.options,s=this.nodeMap;if(e.nodes||(e.nodes=[]),t.pivot!==null)return await this._processNodeWithPivotAsync(t);let r={};if(n.trs){let a=t.quaternion.toArray(),c=t.position.toArray(),l=t.scale.toArray();as(a,[0,0,0,1])||(r.rotation=a),as(c,[0,0,0])||(r.translation=c),as(l,[1,1,1])||(r.scale=l)}else t.matrixAutoUpdate&&t.updateMatrix(),Bv(t.matrix)===!1&&(r.matrix=t.matrix.elements);if(t.name!==""&&(r.name=String(t.name)),this.serializeUserData(t,r),t.isMesh||t.isLine||t.isPoints){let a=await this.processMeshAsync(t);a!==null&&(r.mesh=a)}else t.isCamera&&(r.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let o=e.nodes.push(r)-1;if(s.set(t,o),t.children.length>0){let a=[];for(let c=0,l=t.children.length;c<l;c++){let h=t.children[c];if(h.visible||n.onlyVisible===!1){let u=await this.processNodeAsync(h);u!==null&&a.push(u)}}a.length>0&&(r.children=a)}return await this._invokeAllAsync(function(a){a.writeNode&&a.writeNode(t,r)}),o}async _processNodeWithPivotAsync(t){let e=this.json,n=this.options,s=this.nodeMap,r=t.pivot,o={},a=t.quaternion.toArray(),c=[t.position.x+r.x,t.position.y+r.y,t.position.z+r.z],l=t.scale.toArray();as(a,[0,0,0,1])||(o.rotation=a),as(c,[0,0,0])||(o.translation=c),as(l,[1,1,1])||(o.scale=l),o.extras={pivot:r.toArray()},t.name!==""&&(o.name=String(t.name)),this.serializeUserData(t,o);let h=e.nodes.push(o)-1;s.set(t,h);let u={},f=[-r.x,-r.y,-r.z];if(as(f,[0,0,0])||(u.translation=f),t.isMesh||t.isLine||t.isPoints){let _=await this.processMeshAsync(t);_!==null&&(u.mesh=_)}else t.isCamera&&(u.camera=this.processCamera(t));t.isSkinnedMesh&&this.skins.push(t);let p=[e.nodes.push(u)-1];if(t.children.length>0){let _=[];for(let m=0,g=t.children.length;m<g;m++){let y=t.children[m];if(y.visible||n.onlyVisible===!1){let v=await this.processNodeAsync(y);v!==null&&_.push(v)}}_.length>0&&(u.children=_)}return o.children=p,await this._invokeAllAsync(function(_){_.writeNode&&_.writeNode(t,o)}),h}async processSceneAsync(t){let e=this.json,n=this.options;e.scenes||(e.scenes=[],e.scene=0);let s={};t.name!==""&&(s.name=t.name),e.scenes.push(s);let r=[];for(let o=0,a=t.children.length;o<a;o++){let c=t.children[o];if(c.visible||n.onlyVisible===!1){let l=await this.processNodeAsync(c);l!==null&&r.push(l)}}r.length>0&&(s.nodes=r),this.serializeUserData(t,s)}async processObjectsAsync(t){let e=new Di;e.name="AuxScene";for(let n=0;n<t.length;n++)e.children.push(t[n]);await this.processSceneAsync(e)}async processInputAsync(t){let e=this.options;t=t instanceof Array?t:[t],await this._invokeAllAsync(function(s){s.beforeParse&&s.beforeParse(t)});let n=[];for(let s=0;s<t.length;s++)t[s]instanceof Di?await this.processSceneAsync(t[s]):n.push(t[s]);n.length>0&&await this.processObjectsAsync(n);for(let s=0;s<this.skins.length;++s)this.processSkin(this.skins[s]);if(t.length===1)for(let s=0;s<e.animations.length;++s)this.processAnimation(e.animations[s],t[0]);else for(let s=0;s<t.length;s++){let r=e.animations[s]||[];for(let o=0;o<r.length;++o)this.processAnimation(r[o],t[s])}await this._invokeAllAsync(function(s){s.afterParse&&s.afterParse(t)})}async _invokeAllAsync(t){for(let e=0,n=this.plugins.length;e<n;e++)await t(this.plugins[e])}},Bu=class{constructor(t){this.writer=t,this.name="KHR_lights_punctual"}writeNode(t,e){if(!t.isLight)return;if(!t.isDirectionalLight&&!t.isPointLight&&!t.isSpotLight){console.warn("THREE.GLTFExporter: Only directional, point, and spot lights are supported.",t);return}let n=this.writer,s=n.json,r=n.extensionsUsed,o={};t.name&&(o.name=t.name),o.color=t.color.toArray(),o.intensity=t.intensity,t.isDirectionalLight?o.type="directional":t.isPointLight?(o.type="point",t.distance>0&&(o.range=t.distance)):t.isSpotLight&&(o.type="spot",t.distance>0&&(o.range=t.distance),o.spot={},o.spot.innerConeAngle=(1-t.penumbra)*t.angle,o.spot.outerConeAngle=t.angle),t.decay!==void 0&&t.decay!==2&&console.warn("THREE.GLTFExporter: Light decay may be lost. glTF is physically-based, and expects light.decay=2."),t.target&&(t.target.parent!==t||t.target.position.x!==0||t.target.position.y!==0||t.target.position.z!==-1)&&console.warn("THREE.GLTFExporter: Light direction may be lost. For best results, make light.target a child of the light with position 0,0,-1."),r[this.name]||(s.extensions=s.extensions||{},s.extensions[this.name]={lights:[]},r[this.name]=!0);let a=s.extensions[this.name].lights;a.push(o),e.extensions=e.extensions||{},e.extensions[this.name]={light:a.length-1}}},zu=class{constructor(t){this.writer=t,this.name="KHR_materials_unlit"}async writeMaterialAsync(t,e){if(!t.isMeshBasicMaterial)return;let s=this.writer.extensionsUsed;e.extensions=e.extensions||{},e.extensions[this.name]={},s[this.name]=!0,e.pbrMetallicRoughness.metallicFactor=0,e.pbrMetallicRoughness.roughnessFactor=.9}},Hu=class{constructor(t){this.writer=t,this.name="KHR_materials_clearcoat"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.clearcoat===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.clearcoatFactor=t.clearcoat,t.clearcoatMap){let o={index:await n.processTextureAsync(t.clearcoatMap),texCoord:t.clearcoatMap.channel};n.applyTextureTransform(o,t.clearcoatMap),r.clearcoatTexture=o}if(r.clearcoatRoughnessFactor=t.clearcoatRoughness,t.clearcoatRoughnessMap){let o={index:await n.processTextureAsync(t.clearcoatRoughnessMap),texCoord:t.clearcoatRoughnessMap.channel};n.applyTextureTransform(o,t.clearcoatRoughnessMap),r.clearcoatRoughnessTexture=o}if(t.clearcoatNormalMap){let o={index:await n.processTextureAsync(t.clearcoatNormalMap),texCoord:t.clearcoatNormalMap.channel};t.clearcoatNormalScale.x!==1&&(o.scale=t.clearcoatNormalScale.x),n.applyTextureTransform(o,t.clearcoatNormalMap),r.clearcoatNormalTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},ku=class{constructor(t){this.writer=t,this.name="KHR_materials_dispersion"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.dispersion===0)return;let s=this.writer.extensionsUsed,r={};r.dispersion=t.dispersion,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Gu=class{constructor(t){this.writer=t,this.name="KHR_materials_iridescence"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.iridescence===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.iridescenceFactor=t.iridescence,t.iridescenceMap){let o={index:await n.processTextureAsync(t.iridescenceMap),texCoord:t.iridescenceMap.channel};n.applyTextureTransform(o,t.iridescenceMap),r.iridescenceTexture=o}if(r.iridescenceIor=t.iridescenceIOR,r.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,r.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,t.iridescenceThicknessMap){let o={index:await n.processTextureAsync(t.iridescenceThicknessMap),texCoord:t.iridescenceThicknessMap.channel};n.applyTextureTransform(o,t.iridescenceThicknessMap),r.iridescenceThicknessTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Vu=class{constructor(t){this.writer=t,this.name="KHR_materials_transmission"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.transmissionFactor=t.transmission,t.transmissionMap){let o={index:await n.processTextureAsync(t.transmissionMap),texCoord:t.transmissionMap.channel};n.applyTextureTransform(o,t.transmissionMap),r.transmissionTexture=o}e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Wu=class{constructor(t){this.writer=t,this.name="KHR_materials_volume"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.transmission===0)return;let n=this.writer,s=n.extensionsUsed,r={};if(r.thicknessFactor=t.thickness,t.thicknessMap){let o={index:await n.processTextureAsync(t.thicknessMap),texCoord:t.thicknessMap.channel};n.applyTextureTransform(o,t.thicknessMap),r.thicknessTexture=o}t.attenuationDistance!==1/0&&(r.attenuationDistance=t.attenuationDistance),r.attenuationColor=t.attenuationColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Xu=class{constructor(t){this.writer=t,this.name="KHR_materials_ior"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.ior===1.5)return;let s=this.writer.extensionsUsed,r={};r.ior=t.ior,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},qu=class{constructor(t){this.writer=t,this.name="KHR_materials_specular"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.specularIntensity===1&&t.specularColor.equals(Lv)&&!t.specularIntensityMap&&!t.specularColorMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.specularIntensityMap){let o={index:await n.processTextureAsync(t.specularIntensityMap),texCoord:t.specularIntensityMap.channel};n.applyTextureTransform(o,t.specularIntensityMap),r.specularTexture=o}if(t.specularColorMap){let o={index:await n.processTextureAsync(t.specularColorMap),texCoord:t.specularColorMap.channel};n.applyTextureTransform(o,t.specularColorMap),r.specularColorTexture=o}r.specularFactor=t.specularIntensity,r.specularColorFactor=t.specularColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Yu=class{constructor(t){this.writer=t,this.name="KHR_materials_sheen"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.sheen==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.sheenRoughnessMap){let o={index:await n.processTextureAsync(t.sheenRoughnessMap),texCoord:t.sheenRoughnessMap.channel};n.applyTextureTransform(o,t.sheenRoughnessMap),r.sheenRoughnessTexture=o}if(t.sheenColorMap){let o={index:await n.processTextureAsync(t.sheenColorMap),texCoord:t.sheenColorMap.channel};n.applyTextureTransform(o,t.sheenColorMap),r.sheenColorTexture=o}r.sheenRoughnessFactor=t.sheenRoughness,r.sheenColorFactor=t.sheenColor.toArray(),e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Zu=class{constructor(t){this.writer=t,this.name="KHR_materials_anisotropy"}async writeMaterialAsync(t,e){if(!t.isMeshPhysicalMaterial||t.anisotropy==0)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.anisotropyMap){let o={index:await n.processTextureAsync(t.anisotropyMap)};n.applyTextureTransform(o,t.anisotropyMap),r.anisotropyTexture=o}r.anisotropyStrength=t.anisotropy,r.anisotropyRotation=t.anisotropyRotation,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ju=class{constructor(t){this.writer=t,this.name="KHR_materials_emissive_strength"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.emissiveIntensity===1)return;let s=this.writer.extensionsUsed,r={};r.emissiveStrength=t.emissiveIntensity,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},Ku=class{constructor(t){this.writer=t,this.name="EXT_materials_bump"}async writeMaterialAsync(t,e){if(!t.isMeshStandardMaterial||t.bumpScale===1&&!t.bumpMap)return;let n=this.writer,s=n.extensionsUsed,r={};if(t.bumpMap){let o={index:await n.processTextureAsync(t.bumpMap),texCoord:t.bumpMap.channel};n.applyTextureTransform(o,t.bumpMap),r.bumpTexture=o}r.bumpFactor=t.bumpScale,e.extensions=e.extensions||{},e.extensions[this.name]=r,s[this.name]=!0}},$u=class{constructor(t){this.writer=t,this.name="EXT_mesh_gpu_instancing"}writeNode(t,e){if(!t.isInstancedMesh)return;let n=this.writer,s=t,r=new Float32Array(s.count*3),o=new Float32Array(s.count*4),a=new Float32Array(s.count*3),c=new he,l=new D,h=new Bn,u=new D;for(let d=0;d<s.count;d++)s.getMatrixAt(d,c),c.decompose(l,h,u),l.toArray(r,d*3),h.toArray(o,d*4),u.toArray(a,d*3);let f={TRANSLATION:n.processAccessor(new en(r,3)),ROTATION:n.processAccessor(new en(o,4)),SCALE:n.processAccessor(new en(a,3))};s.instanceColor&&(f._COLOR_0=n.processAccessor(s.instanceColor)),e.extensions=e.extensions||{},e.extensions[this.name]={attributes:f},n.extensionsUsed[this.name]=!0,n.extensionsRequired[this.name]=!0}};or.Utils={insertKeyframe:function(i,t){let n=i.getValueSize(),s=new i.TimeBufferType(i.times.length+1),r=new i.ValueBufferType(i.values.length+n),o=i.createInterpolant(new i.ValueBufferType(n)),a;if(i.times.length===0){s[0]=t;for(let c=0;c<n;c++)r[c]=0;a=0}else if(t<i.times[0]){if(Math.abs(i.times[0]-t)<.001)return 0;s[0]=t,s.set(i.times,1),r.set(o.evaluate(t),0),r.set(i.values,n),a=0}else if(t>i.times[i.times.length-1]){if(Math.abs(i.times[i.times.length-1]-t)<.001)return i.times.length-1;s[s.length-1]=t,s.set(i.times,0),r.set(i.values,0),r.set(o.evaluate(t),i.values.length),a=s.length-1}else for(let c=0;c<i.times.length;c++){if(Math.abs(i.times[c]-t)<.001)return c;if(i.times[c]<t&&i.times[c+1]>t){s.set(i.times.slice(0,c+1),0),s[c+1]=t,s.set(i.times.slice(c+1),c+2),r.set(i.values.slice(0,(c+1)*n),0),r.set(o.evaluate(t),(c+1)*n),r.set(i.values.slice((c+1)*n),(c+2)*n),a=c+1;break}}return i.times=s,i.values=r,a},mergeMorphTargetTracks:function(i,t){let e=[],n={},s=i.tracks;for(let r=0;r<s.length;++r){let o=s[r],a=be.parseTrackName(o.name),c=be.findNode(t,a.nodeName);if(a.propertyName!=="morphTargetInfluences"||a.propertyIndex===void 0){e.push(o);continue}if(o.createInterpolant!==o.InterpolantFactoryMethodDiscrete&&o.createInterpolant!==o.InterpolantFactoryMethodLinear){if(o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)throw new Error("THREE.GLTFExporter: Cannot merge tracks with glTF CUBICSPLINE interpolation.");console.warn("THREE.GLTFExporter: Morph target interpolation mode not yet supported. Using LINEAR instead."),o=o.clone(),o.setInterpolation(Er)}let l=c.morphTargetInfluences.length,h=c.morphTargetDictionary[a.propertyIndex];if(h===void 0)throw new Error("THREE.GLTFExporter: Morph target name not found: "+a.propertyIndex);let u;if(n[c.uuid]===void 0){u=o.clone();let d=new u.ValueBufferType(l*u.times.length);for(let p=0;p<u.times.length;p++)d[p*l+h]=u.values[p];u.name=(a.nodeName||"")+".morphTargetInfluences",u.values=d,n[c.uuid]=u,e.push(u);continue}let f=o.createInterpolant(new o.ValueBufferType(1));u=n[c.uuid];for(let d=0;d<u.times.length;d++)u.values[d*l+h]=f.evaluate(u.times[d]);for(let d=0;d<o.times.length;d++){let p=this.insertKeyframe(u,o.times[d]);u.values[p*l+h]=o.values[d]}}return i.tracks=e,i},toTypedBufferAttribute:function(i,t){let e=new en(new t(i.count*i.itemSize),i.itemSize,!1);if(!i.normalized&&!i.isInterleavedBufferAttribute)return e.array.set(i.array),e;for(let n=0,s=i.count;n<s;n++)for(let r=0;r<i.itemSize;r++)e.setComponent(n,r,i.getComponent(n,r));return e}}});var Fl=.7219999999999998,Ol=-77*Math.PI/180,Ie={start:2.68,end:3.44,hingeX:-.478,hingeZ:2.698,width:Fl,angle:Ol,tipX:-.478+Fl*Math.sin(Ol),tipZ:2.698+Fl*Math.cos(Ol)};mn();mn();var _p={type:"change"},mu={type:"start"},yp={type:"end"},gl=new Gs,xp=new On,Wy=Math.cos(70*qt.DEG2RAD),on=new D,qn=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},pu=1e-6,_l=class extends ko{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ss.ROTATE,MIDDLE:Ss.DOLLY,RIGHT:Ss.PAN},this.touches={ONE:Es.ROTATE,TWO:Es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Bn,this._lastTargetPosition=new D,this._quat=new Bn().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new D,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new D,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qy.bind(this),this._onPointerDown=Xy.bind(this),this._onPointerUp=Yy.bind(this),this._onContextMenu=tM.bind(this),this._onMouseWheel=Ky.bind(this),this._onKeyDown=$y.bind(this),this._onTouchStart=jy.bind(this),this._onTouchMove=Qy.bind(this),this._onMouseDown=Zy.bind(this),this._onMouseMove=Jy.bind(this),this._interceptControlDown=eM.bind(this),this._interceptControlUp=nM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_p),this.update(),this.state=Me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;on.copy(e).sub(this.target),on.applyQuaternion(this._quat),this._spherical.setFromVector3(on),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=qn:n>Math.PI&&(n-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(on.setFromSpherical(this._spherical),on.applyQuaternion(this._quatInverse),e.copy(this.target).add(on),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=on.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=on.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gl.origin.copy(this.object.position),gl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gl.direction))<Wy?this.object.lookAt(this.target):(xp.setFromNormalAndCoplanarPoint(this.object.up,this.target),gl.intersectPlane(xp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>pu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>pu||this._lastTargetPosition.distanceToSquared(this.target)>pu?(this.dispatchEvent(_p),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){on.setFromMatrixColumn(e,0),on.multiplyScalar(-t),this._panOffset.add(on)}_panUp(t,e){this.screenSpacePanning===!0?on.setFromMatrixColumn(e,1):(on.setFromMatrixColumn(e,0),on.crossVectors(this.object.up,on)),on.multiplyScalar(t),this._panOffset.add(on)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;on.copy(s).sub(this.target);let r=on.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xy(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qy(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yy(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yp),this.state=Me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zy(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case Ss.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case Ss.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mu)}function Jy(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ky(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(mu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(yp))}function $y(i){this.enabled!==!1&&this._handleKeyDown(i)}function jy(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Es.ROTATE:if(this.enableRotate===!1){this.state=Me.NONE;break}this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case Es.PAN:if(this.enablePan===!1){this.state=Me.NONE;break}this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case Es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(mu)}function Qy(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function tM(i){this.enabled!==!1&&i.preventDefault()}function eM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}mn();var xl=class extends Di{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ze;t.deleteAttribute("uv");let e=new ue({side:vn}),n=new ue,s=new Oi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Lt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new kn(t,n,6),a=new we;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Lt(t,Wr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Lt(t,Wr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Lt(t,Wr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Lt(t,Wr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new Lt(t,Wr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Lt(t,Wr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wr(i){return new Uo({color:0,emissive:16777215,emissiveIntensity:i})}mn();mn();function Mp(i){let t=i?256:128,e=i?512:256,n=new Uint8Array(t*e*4),s=11293,r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let a=0;a<e;a++)for(let c=0;c<t;c++){let l=c/t,h=a/e,u=2*Math.PI,f;if(i){let p=Math.cos(u*(l-.22))*.5+.5,_=.043*Math.sin(u*h)+.016*Math.sin(u*(2*h+l)),m=l+_*p+.0035*Math.sin(u*(3*l+h)),g=u*(15*m+.2*Math.sin(u*(2*m-h))),y=Math.pow(.5+.5*Math.cos(g),8),v=Math.cos(u*(2*l-h))*Math.sin(u*(l+h)),M=r();f=239+5.3*v+4.7*Math.sin(u*m*3)-13*y+2.4*Math.sin(u*(73*m+h))+(M-.5)*5-(M>.985?10:0)}else f=243+5*Math.cos(u*c/4)*Math.cos(u*a/4)+6*(r()-.5);let d=(c+t*a)*4;n[d]=Math.round(f),n[d+1]=Math.round(f-(i?1.5:0)),n[d+2]=Math.round(f-(i?4:0)),n[d+3]=255}let o=new Hn(n,t,e,bn);return o.name=i?"Maple veneer":"Woven textile",o.colorSpace=Te,o.wrapS=o.wrapT=fn,o.magFilter=Pe,o.minFilter=Ze,o.generateMipmaps=!0,o.needsUpdate=!0,o}var ta=Mp(!0),vp=Mp(!1);mn();mn();var ea=new D;function ui(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ea.copy(t),ea[n]=0,ea.normalize();let l=.5*o/(o+a),h=1-ea.angleTo(i)/c;return Math.sign(ea[e])===1?h*l:a/(o+a)+l+l*(1-h)}var As=class i extends ze{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new D,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[y+0]=ui(_,l,"z","y",r,n),d[y+1]=1-ui(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),d[y+0]=1-ui(_,l,"z","y",r,n),d[y+1]=1-ui(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),d[y+0]=1-ui(_,l,"x","z",r,t),d[y+1]=ui(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-ui(_,l,"x","z",r,t),d[y+1]=1-ui(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-ui(_,l,"x","y",r,t),d[y+1]=1-ui(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),d[y+0]=ui(_,l,"x","y",r,t),d[y+1]=1-ui(_,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};mn();var Qs=(i,t,e,n=0)=>new ue({name:i,color:t,roughness:e,metalness:n});function iM(){let i=Qs("Corridor enamel room plate",16777215,.53);if(typeof document>"u")return i.color.setHex(3225912),i;let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#303638",e.fillRect(0,0,256,256),e.fillStyle="#f1efe4",e.font="500 117px Arial, sans-serif",e.textAlign="center",e.fillText("606",128,166),e.lineWidth=5,e.strokeStyle="#95ad47",e.fillStyle="#95ad47",e.beginPath();for(let n=0;n<6;n++){let s=(n+.5)*Math.PI/3,r=68+32*Math.cos(s),o=202+32*Math.sin(s);n===0?e.moveTo(r,o):e.lineTo(r,o)}e.closePath(),e.stroke(),e.fillRect(98,203,108,15);for(let n=0;n<3;n++)e.beginPath(),e.arc(55+n*12,197,4,0,Math.PI*2),e.fill();return e.fillRect(54,205,27,7),i.map=new Qi(t),i.map.name="Drawn corridor plate",i.map.colorSpace=Te,i}function bp(i,t,e,n,s,r,o,a){let c=new $t;c.name="Recessed corridor entrance",i.add(c);let l=e.plaster,h=n-.36,u=n-.075,f=s/2+.055,d=Qs("Grey enamel corridor frame",10266016,.48,.16),p=Qs("Corridor reveal paint",11778993,.74),_=Qs("Corridor charcoal floor tile",6446936,.56),m=Qs("Dark aluminium corridor sash",3159863,.44,.45),g=Qs("Corridor glazing gasket",2304553,.86),y=Qs("Smoked corridor glazing",4278599,.2,.28),v=(ot,Ht,Gt,Vt,F,Ne,se,xe)=>{let pt=t(c,ot,Gt-Ht,F-Vt,se-Ne,(Ht+Gt)/2,(F+Vt)/2,(Ne+se)/2);return xe&&(pt.name=xe),pt},{left:M,right:b,top:S}=o,{x0:x,x1:E,y0:L,y1:R}=a;for(let[ot,Ht,Gt,Vt]of[[-f,x,0,r],[x,E,0,L],[x,E,R,r],[E,M,0,r],[M,b,S,r],[b,f,0,r]])v(l,ot,Ht,Gt,Vt,h,u);for(let ot of[M,b])v(p,ot-.006,ot+.006,0,S,h,u),v(d,ot-.031,ot+.031,0,S,h-.015,h+.01);v(p,M,b,S-.008,S+.008,h,u),v(d,M-.031,b+.031,S-.018,S+.048,h-.015,h+.01),v(_,M,b,-.018,.001,h-.018,n-.031,"Inset stone threshold"),v(e.steel,M,b,-.006,.002,h-.022,h-.017);for(let ot=0;ot<6;ot++){let Ht=-f+ot*2*f/6,Gt=Ht+2*f/6;v(_,Ht+.0015,Gt-.0015,-.05,-.007,h-.46,h)}for(let[ot,Ht]of[[-f,M-.031],[b+.031,f]])v(_,ot,Ht,0,.073,h-.009,h);let A=.055,C=.095,U=(ot,Ht,Gt,Vt,F)=>[[ot,Gt,F],[Ht,Gt,F],[Ht,Vt,F],[ot,Vt,F]],P=U(x,E,L,R,h-6e-4),B=U(x+A,E-A,L+A,R-A,h+C),H=[],z=[];for(let ot=0;ot<4;ot++){let Ht=(ot+1)%4,Gt=H.length/3;H.push(...P[ot],...B[ot],...P[Ht],...B[Ht]),z.push(Gt,Gt+1,Gt+2,Gt+2,Gt+1,Gt+3)}let it=new ne;it.setAttribute("position",new mt(H,3)),it.setIndex(z),it.computeVertexNormals();let W=p.clone();W.side=Re;let K=new Lt(it,W);c.add(K);let $=x+A,bt=E-A,Bt=L+A,q=R-A,ut=h+C,Ct=.036;function et(ot,Ht,Gt,Vt,F){for(let[Ne,se,xe,pt]of[[$+Vt,$+Vt+ot,Bt+Vt,q-Vt],[bt-Vt-ot,bt-Vt,Bt+Vt,q-Vt],[$+Vt+ot,bt-Vt-ot,Bt+Vt,Bt+Vt+ot],[$+Vt+ot,bt-Vt-ot,q-Vt-ot,q-Vt]])v(F,Ne,se,xe,pt,Ht,Ht+Gt)}et(Ct,ut,.033,0,m),et(.015,ut+.014,.023,Ct,m),et(.008,ut+.025,.012,Ct+.015,g);let Z=Ct+.021;v(y,$+Z,bt-Z,Bt+Z,q-Z,ut+.032,ut+.041,"Dark horizontal corridor window");for(let ot of[x,E])v(p,ot-.005,ot+.005,L,R,ut+.032,n-.001);for(let ot of[L,R])v(p,x,E,ot-.005,ot+.005,ut+.032,n-.001);let st=.035;for(let[ot,Ht,Gt,Vt]of[[x,x+st,L,R],[E-st,E,L,R],[x+st,E-st,L,L+st],[x+st,E-st,R-st,R]])v(m,ot,Ht,Gt,Vt,u,n+.005);let Wt=M-.112,xt=L-.08,Pt=h-.013;v(m,Wt-.076,Wt+.076,xt-.078,xt+.078,Pt,h);let zt=new Lt(new Vn(.147,.15),iM());zt.name="Room plate below corridor window",zt.position.set(Wt,xt,Pt-8e-4),zt.rotation.y=Math.PI,c.add(zt);let Y=o.x-o.width/2+.066,at=.981,lt=n-.0405,wt=new Lt(new We(.021,.021,.006,24),e.steel);wt.rotation.x=Math.PI/2,wt.position.set(Y,at,lt-.003),c.add(wt);let ft=new He([[0,0,-.002],[0,0,-.028],[.01,-.001,-.044],[.044,-.003,-.048],[.08,0,-.044],[.094,.004,-.035]].map(ot=>new D(...ot))),jt=new Lt(new nn(ft,20,.007,10,!1),e.steel);jt.position.set(Y,at,lt),jt.name="Curved corridor door lever",c.add(jt)}mn();var Ei=3.12,qe=2.85,Xe=-2.82,cn=1.62,na=cn-Xe,Rs=(cn+Xe)/2,yu=new ze(1,1,1),sM=new We(1,1,1,20);function an(i,t=.78,e=0){return new ue({color:i,roughness:t,metalness:e})}var gu=new Map;function xu(i,t,e=0){let n=Math.imul(i+73,374761393)^Math.imul(t+29,668265263)^e;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function _u(i,t,e,n){let s=Math.floor(i*e),r=Math.floor(t*e),o=i*e-s,a=t*e-r;o=o*o*(3-2*o),a=a*a*(3-2*a);let c=(u,f)=>xu(u%e,f%e,n),l=qt.lerp(c(s,r),c(s+1,r),o),h=qt.lerp(c(s,r+1),c(s+1,r+1),o);return qt.lerp(l,h,a)}function rM(i){if(gu.has(i))return gu.get(i);let t=i==="granite"?256:128,e=t*t,n=new Uint8ClampedArray(e*4),s=new Uint8ClampedArray(e*4),r=new Float32Array(e);for(let c=0;c<t;c++)for(let l=0;l<t;l++){let h=l/t,u=c/t,f=c*t+l,d=xu(l,c,19),p=_u(h,u,4,83),_=_u(h,u,16,41),m,g;if(i==="granite"){let y=_u(h,u,74,103),v=Math.max(0,(y-.62)*2.3);m=37+p*17+_*13+72*v+44*Math.max(0,d-.8)+(d-.5)*16,g=v*.33+d*.07}else if(i==="woven"||i==="brocade"){let y=Math.cos(l*Math.PI/2),v=Math.cos(c*Math.PI/2);if(g=((Math.floor(l/2)+Math.floor(c/2))%2?y+.42*v:v+.42*y)*.27+d*.11,m=229+g*29+(p-.5)*14+(d-.5)*7,i==="brocade"){let b=Math.PI*2,S=Math.sin(b*h+.95*Math.sin(b*u)),x=Math.exp(-100*(S-.28*Math.cos(b*2*u))**2),E=Math.exp(-18*(Math.sin(b*h+.85*Math.sin(b*u))**2+.45*Math.cos(b*2*u+.6*Math.sin(b*h))**2)),L=x*.52+E;m+=L*19-2.5,g+=L*.14}}else if(i==="brushed")g=(xu(0,c,90)-.5)*.24+d*.08,m=236+g*65+(d-.5)*6;else if(i==="plaster")g=.25*_+.32*d+.09*p,m=247+(p-.5)*8+(_-.5)*4+(d-.5)*8;else{let y=i==="outdoorTile";g=d*(y?.17:.08)+_*.2,m=(y?231:246)+(p-.5)*(y?30:9)+(_-.5)*(y?17:7)+(d-.5)*(y?12:5)}n.set([m,m,m,255],f*4),r[f]=g}for(let c=0;c<t;c++)for(let l=0;l<t;l++){let h=c*t+l,u=r[c*t+(l+1)%t]-r[c*t+(l+t-1)%t],f=r[(c+1)%t*t+l]-r[(c+t-1)%t*t+l],d=1/Math.hypot(u,f,1);s.set([127.5-127.5*u*d,127.5+127.5*f*d,127.5+127.5*d,255],h*4)}let o=(c,l)=>{let h;if(typeof document<"u"){let u=document.createElement("canvas");u.width=u.height=t,u.getContext("2d").putImageData(new ImageData(c,t,t),0,0),h=new Qi(u)}else h=new Hn(new Uint8Array(c.buffer),t,t),h.generateMipmaps=!0;return h.wrapS=h.wrapT=fn,h.minFilter=Ze,h.magFilter=Pe,h.colorSpace=l?Te:ti,h.name=i+(l?" albedo":" normal"),h.needsUpdate=!0,h},a=[o(n,!0),o(s,!1)];return gu.set(i,a),a}function Sn(i,t,e,n,s){let[r,o]=rM(t);i.map=r.clone(),i.normalMap=o.clone();for(let a of[i.map,i.normalMap])a.repeat.set(e,n),a.needsUpdate=!0;return i.normalScale.set(s,s),i}var Dt={plaster:an(15329248),ceiling:an(14934492),grout:an(10066316),stone:an(12434609),tile:an(16777215,.32),frame:an(8884364,.55,.16),door:an(10463656,.58,.05),shadow:an(5134165),steel:an(9870231,.36,.55),enamel:an(15065800,.6,.12),ivory:an(14145226),conduit:an(13092538),blade:an(11843229,.54,.12),darkAluminum:an(3225397,.45,.42),glass:new ue({color:11587283,transparent:!0,opacity:.13,roughness:.16,metalness:.12,depthWrite:!1}),acCover:an(15000796,.43),acSlat:an(12040880,.53),wrapped:an(12036994,.74),binding:an(13221270,.66),vent:an(5396817),curtain:new ue({color:12304064,roughness:.52,metalness:.11,side:Re,vertexColors:!0}),diffuser:new ue({color:16119017,roughness:.35,emissive:16776424,emissiveIntensity:.55})};Sn(Dt.plaster,"plaster",9,6,.21);Sn(Dt.tile,"porcelain",1,1,.11);Sn(Dt.steel,"brushed",1.5,2,.17);Sn(Dt.curtain,"brocade",4,9,.26);function re(i,t,e,n,s,r,o,a){let c=new Lt(yu,t);return c.scale.set(e,n,s),c.position.set(r,o,a),c.receiveShadow=!0,i.add(c),c}function Cs(i,t,e,n,s,r,o){let a=new Lt(sM,t);return a.scale.set(e,n,e),a.position.set(s,r,o),i.add(a),a}function ia(i,t,e,n,s,r){let o=new $t;if(o.position.set(t,e,n),o.rotation.y=s,i.add(o),re(o,Dt.acSlat,.088,.088,.011,0,0,0),re(o,Dt.ivory,.084,.084,.009,0,0,.008),r)for(let[a,c,l]of[[0,.005,0],[-.013,-.01,-.48],[.013,-.01,.48],[-.011,.024,0],[.011,.024,0]]){let h=re(o,Dt.shadow,.004,.014,.0015,a,c,.0134);h.rotation.z=l}else{re(o,Dt.acSlat,.063,.052,.003,0,0,.014);let a=re(o,Dt.acCover,.058,.047,.006,0,0,.017);a.rotation.x=-.1}}function oM(i){re(i,Dt.grout,Ei+.1,.09,na+.05,0,-.062,Rs-.025);let t=[],e=.6,n=.003;for(let a=-3;a<3;a++){let c=Math.max(-Ei/2,a*e-.07),l=Math.min(Ei/2,(a+1)*e-.07);for(let h=Math.floor((Xe-.04)/e);h<Math.ceil((cn-.04)/e);h++){let u=Math.max(Xe,h*e+.04),f=Math.min(cn,(h+1)*e+.04);t.push([c,l,u,f])}}let s=new kn(yu,Dt.tile,t.length),r=new we,o=new Kt;t.forEach(([a,c,l,h],u)=>{r.scale.set(c-a-n,.018,h-l-n),r.position.set((a+c)/2,-.009,(l+h)/2),r.updateMatrix(),s.setMatrixAt(u,r.matrix),o.setHex(14802899).multiplyScalar(.985+u*7%9*.003),s.setColorAt(u,o)}),s.receiveShadow=!0,i.add(s)}function aM(i){let r=.32800000000000007,o=.81+.87/2+.047,a=(h,u)=>(h+u)/2,c={x0:-.94,x1:.21,y0:1.62,y1:2.13},l=Ei/2+.055;for(let[h,u,f,d]of[[-l,c.x0,0,qe],[c.x0,c.x1,0,c.y0],[c.x0,c.x1,c.y1,qe],[c.x1,r,0,qe],[o,l,0,qe]])re(i,Dt.plaster,u-h,d-f,.075,a(h,u),a(f,d),Xe-.0375);for(let[h,u]of[[-l,r],[o,l]])re(i,Dt.stone,u-h,.065,.018,a(h,u),.0325,Xe+.009);re(i,Dt.plaster,o-r,qe-2.08-.047,.075,.81,a(qe,2.08+.047),Xe-.0375);for(let h of[-1,1])re(i,Dt.frame,.047,2.08,.083,.81+h*(.87+.047)/2,2.08/2,Xe-.018);re(i,Dt.frame,.87+2*.047,.047,.083,.81,2.08+.047/2,Xe-.018);for(let h of[-1,1])re(i,Dt.shadow,.009,2.08,.022,.81+h*(.87-.009)/2,2.08/2,Xe-.043);re(i,Dt.shadow,.87,.01,.022,.81,2.08-.005,Xe-.043),re(i,Dt.door,.87-.012,2.08-.016,.033,.81,2.08/2-.002,Xe-.024),re(i,Dt.steel,.032,.122,.009,r+.111,.961,Xe-.001),re(i,Dt.steel,.016,.019,.042,r+.111,.981,Xe+.021),re(i,Dt.steel,.083,.015,.017,r+.145,.981,Xe+.04);for(let h of[.27,1.02,1.78])Cs(i,Dt.steel,.006,.075,.81+.87/2-.003,h,Xe+.007);bp(i,re,Dt,Xe,Ei,qe,{left:r,right:o,top:2.08+.047,x:.81,width:.87},c),re(i,Dt.conduit,.014,.49,.017,-.27,qe-.245,Xe+.009),re(i,Dt.ivory,.103,.102,.038,-.27,qe-.49,Xe+.02),re(i,Dt.ivory,.068,.108,.026,.35,qe-.51,Xe+.015),re(i,Dt.shadow,.021,.009,.003,.35,qe-.515,Xe+.029),ia(i,.34,1.115,Xe+.006,0,!1)}function cM(i){let t=new $t;t.position.set(.035,2.46,cn-.106),i.add(t);let e=new pn;e.moveTo(-.405,-.119),e.lineTo(.405,-.119),e.quadraticCurveTo(.428,-.119,.428,-.095),e.lineTo(.428,.094),e.quadraticCurveTo(.428,.12,.401,.12),e.lineTo(-.401,.12),e.quadraticCurveTo(-.428,.12,-.428,.094),e.lineTo(-.428,-.095),e.quadraticCurveTo(-.428,-.119,-.405,-.119);let n=new Gn(e,{depth:.15,bevelEnabled:!0,bevelThickness:.017,bevelSize:.016,bevelSegments:3,curveSegments:5});n.translate(0,0,-.075);let s=new Lt(n,Dt.acCover);s.receiveShadow=!0,t.add(s),re(t,Dt.vent,.726,.038,.013,0,-.091,-.092);let r=re(t,Dt.acSlat,.711,.012,.035,0,-.103,-.098);r.rotation.x=-.28,re(t,Dt.ivory,.728,.05,.009,0,-.05,-.094),re(t,Dt.acSlat,.718,.006,.005,0,-.077,-.098);let o=new kn(yu,Dt.acSlat,15),a=new we;for(let p=0;p<15;p++)a.position.set(-.318+.0455*p,-.087,-.102),a.scale.set(.004,.017,.015),a.rotation.y=.32,a.updateMatrix(),o.setMatrixAt(p,a.matrix);t.add(o),re(t,Dt.ivory,.04,.006,.002,-.005,.012,-.094);let c=(p,_,m)=>{let g=new He(p.map(([y,v,M])=>new D(y,v,cn+M)));return i.add(new Lt(new nn(g,32,_,12,!1),m)),g},l=c([[-.365,2.38,-.072],[-.54,2.365,-.064],[-.73,2.32,-.06],[-.92,2.265,-.052],[-1.02,2.236,-.042],[-1.066,2.225,.011]],.031,Dt.wrapped),h=Cs(i,Dt.acCover,.063,.013,-1.062,2.225,cn-.005);h.rotation.x=Math.PI/2;let u=new kn(new Mn(.0312,.0016,5,18),Dt.binding,24),f=new we,d=new D(0,0,1);for(let p=0;p<u.count;p++){let _=(p+.5)/u.count;f.position.copy(l.getPointAt(_)),f.quaternion.setFromUnitVectors(d,l.getTangentAt(_)),f.rotateY(.12),f.updateMatrix(),u.setMatrixAt(p,f.matrix)}i.add(u),ia(i,-.526,2.091,cn-.006,Math.PI,!0),c([[-.373,2.39,-.097],[-.484,2.352,-.1],[-.481,2.11,-.1],[-.466,1.875,-.087],[-.422,1.628,-.075],[-.509,1.588,-.068],[-.596,1.727,-.063],[-.548,1.956,-.061],[-.526,2.085,-.049]],.0058,Dt.conduit),ia(i,-.61,1.095,cn-.006,Math.PI,!1)}function lM(i,t){let e=Cs(i,Dt.steel,.012,1.25,.115,t+.103,cn-.093);e.rotation.z=Math.PI/2;let n=68,s=20,r=[],o=[],a=[],c=[];for(let f=0;f<=s;f++){let d=f/s;for(let p=0;p<=n;p++){let _=p/n,m=Math.PI*2*(_*6.5+.12*Math.sin(4*d+2.5*_)),g=Math.cos(m),y=.26+.13*d,v=.373-.066*d+y*_,M=.2+.021*Math.sin(_*12)+.014*g,b=qt.lerp(t+.091-.011*g,M,d),S=cn-.1-(.028+.013*d)*g-.014*Math.sin(d*5.5+_);r.push(v,b,S),a.push(_,1-d);let x=.91+.076*g;if(o.push(x,x,x),f<s&&p<n){let E=f*(n+1)+p;c.push(E,E+n+1,E+1,E+1,E+n+1,E+n+2)}}}let l=new ne;l.setAttribute("position",new mt(r,3)),l.setAttribute("uv",new mt(a,2)),l.setAttribute("color",new mt(o,3)),l.setIndex(c),l.computeVertexNormals(),i.add(new Lt(l,Dt.curtain));let h=new kn(new Mn(.017,.0025,6,14),Dt.steel,10),u=new we;u.rotation.y=Math.PI/2;for(let f=0;f<h.count;f++)u.position.set(.375+f*.028,t+.102,cn-.094),u.updateMatrix(),h.setMatrixAt(f,u.matrix);i.add(h)}function hM(i){let s=Ei/2+.055,r=.88/2+.042;for(let f of[-1,1]){let d=f*(s+r)/2;re(i,Dt.plaster,s-r,qe,.068,d,qe/2,cn+.034),re(i,Dt.stone,s-r,.065,.018,d,.0325,cn-.009),re(i,Dt.darkAluminum,.042,2.13,.065,f*(.88+.042)/2,2.13/2,cn+.022)}re(i,Dt.plaster,r*2,qe-2.13-.042,.068,0,(qe+2.13+.042)/2,cn+.034),re(i,Dt.darkAluminum,r*2,.042,.065,0,2.13+.042/2,cn+.022),re(i,Dt.darkAluminum,.88,.02,.094,0,.01,cn+.027);let o=new $t;o.name="Outward-open glass balcony door",o.position.set(-.88/2+.003,.022,cn+.052),o.rotation.y=-Math.PI*.34,i.add(o);let a=.88-.011,c=2.13-.029,l=.036;for(let f of[l/2,a-l/2])re(o,Dt.darkAluminum,l,c,.035,f,c/2,0);for(let f of[l/2,c-l/2])re(o,Dt.darkAluminum,a-2*l,l,.035,a/2,f,0);let h=re(o,Dt.glass,a-2*l,c-2*l,.006,a/2,c/2,0);h.receiveShadow=!1;let u=a-l/2;re(o,Dt.darkAluminum,.021,.092,.018,u,.969,-.023),re(o,Dt.darkAluminum,.071,.016,.033,u-.027,.989,-.041),lM(i,2.13),cM(i)}function uM(i){let t=new $t;t.position.set(.045,qe,Rs+.15),i.add(t),Cs(t,Dt.enamel,.083,.051,0,-.026,0);let e=new Lt(new We(.071,.045,.18,24),Dt.enamel);e.position.y=-.139,t.add(e),Cs(t,Dt.enamel,.051,.09,0,-.245,0);let n=new He([new D(-.057,-.083,0),new D(-.105,-.135,.014),new D(-.088,-.222,.03),new D(-.046,-.215,.024)]);t.add(new Lt(new nn(n,14,.003,5,!1),Dt.ivory));let s=new $t;s.position.set(0,-.315,.006),s.rotation.z=-.11,t.add(s),Cs(s,Dt.enamel,.045,.09,0,.008,0);let r=new pn;r.moveTo(.022,-.011),r.quadraticCurveTo(.115,-.034,.195,-.013),r.quadraticCurveTo(.222,.025,.179,.065),r.quadraticCurveTo(.113,.078,.038,.018),r.closePath();let o=new Lo(r,8);o.rotateX(-Math.PI/2),Dt.blade.side=Re;let a=new kn(o,Dt.blade,3),c=new we;for(let p=0;p<3;p++)c.rotation.set(0,p*Math.PI*2/3,.045),c.updateMatrix(),a.setMatrixAt(p,c.matrix);s.add(a);let l=[],h=(p,_,m)=>[p*Math.cos(m),_,p*Math.sin(m)],u=(p,_)=>l.push(...p,..._);function f(p,_){for(let m=0;m<72;m++)u(h(p,_,2*Math.PI*m/72),h(p,_,2*Math.PI*(m+1)/72))}for(let p of[-1,1]){f(.231,p*.017),f(.208,p*.032),f(.132,p*.047);for(let _=0;_<36;_++){let m=_*2*Math.PI/36,g=h(.231,p*.017,m),y=h(.208,p*.032,m);u(g,y),u(y,h(.041,p*.058,m+.07)),p===1&&u(g,h(.231,-.017,m))}}let d=new ne;d.setAttribute("position",new mt(l,3)),s.add(new Vs(d,new _s({color:10856087}))),Cs(s,Dt.enamel,.044,.014,0,-.059,0)}function Sp(){let i=new $t,t=new $t,e=new $t,n=new $t,s=new $t,r=new $t;i.add(t,e,n,s,r),i.name="Room shell",t.name="Left wall",e.name="Right wall",n.name="Door wall",s.name="Balcony door wall and air conditioner",r.name="Ceiling and fixtures",oM(i);for(let[o,a]of[[t,-1],[e,1]])re(o,Dt.plaster,.055,qe,na,a*(Ei/2+.0275),qe/2,Rs),re(o,Dt.stone,.018,.065,na,a*(Ei/2-.009),.0325,Rs);aM(n),ia(t,-Ei/2+.006,.94,-1.92,Math.PI/2,!0),ia(e,Ei/2-.006,.95,-1.88,-Math.PI/2,!0),hM(s),re(r,Dt.ceiling,Ei+.11,.065,na,0,qe+.0325,Rs),re(r,Dt.conduit,.016,.015,na,-.27,qe-.008,Rs);for(let o of[Rs-1.09,Rs+1.1]){re(r,Dt.ivory,.081,.036,.91,.02,qe-.018,o);let a=Cs(r,Dt.diffuser,.018,.865,.02,qe-.045,o);a.rotation.x=Math.PI/2}return uM(r),{group:i,leftWall:t,rightWall:e,backWall:n,frontWall:s,ceiling:r}}var Mu=Math.PI*2,yl=i=>new D(...i),tr=qt.lerp,gn=(i,t=.72,e=0)=>new ue({color:i,roughness:t,metalness:e,side:Re});function Ml(i,t,e,n=0,s=0,r=0){let o=new Lt(t,e);return o.position.set(n,s,r),o.castShadow=o.receiveShadow=!0,i.add(o),o}function ns(i,t,e,n,s=18){let r=new He(e.map(yl));return Ml(i,new nn(r,s,n,5,!1),t)}function ei(i,t,e,n,s){return Ml(i,new As(...n,3,s),t,...e)}function Is(i,t,e,n,s,r){let o=new Vn(1,1,e,n),a=o.attributes.position;for(let l=0;l<=n;++l)for(let h=0;h<=e;++h)a.setXYZ(l*(e+1)+h,...s(h/e,1-l/n));o.computeVertexNormals();let c=Ml(i,o,t);return c.name=r,c}function dM(){let t=new Uint8Array(1024);for(let s=0;s<16;++s)for(let r=0;r<16;++r){let o=(s*16+r)*4,a=(r+s)%4===0,c=(r-s+16)%4===0,l=a?240:c?221:196,h=r%8===3&&s%8===4;t.set([l,l-2,l-5,h?0:255],o)}let e=new Hn(t,16,16);e.colorSpace=Te,e.wrapS=e.wrapT=fn,e.repeat.set(62,78),e.generateMipmaps=!0,e.magFilter=Pe,e.minFilter=Ze,e.needsUpdate=!0;let n=gn("#99958d",.92);return n.map=e,n.alphaTest=.35,n}function wp(i,t,e,n,s){let o=e-t,a=gn("#e3d9c6",.75),c=gn("#ada38c"),l=gn("#c5c5bc",.32,.48),h=Sn(gn("#9d9b91"),"woven",7,7,.14);function u(C,U){let P=($,bt)=>Math.exp(-((C-$)*(C-$))/(bt*bt)),B=.028*(1-U),H=.062*P(.14+B,.059)-.039*P(.21+B,.032)+.053*P(.28+.033*U,.051)-.025*P(.34+.038*U,.029)+.026*P(.41+.02*U,.068)-.012*P(.51,.056)+.01*P(.72-.026*U,.16),z=(U-.075-.2*(.97-C))/.031,it=.022*Math.exp(-z*z)*P(.78,.22),W=.005*Math.sin(30*C+.6*U)*Math.sin(Math.PI*C),K=n-.016-(.67+.33*Math.sin(Math.PI*U))*(H+W)-.012*Math.sin(Math.PI*U)-it;return[t+o*C,tr(.428+.025*Math.sin(Mu*C+.3),s-.07,U),K]}let f=ei(i,gn("#c5cdc2"),[t+o*.51,.477,n+.055],[o*.89,.077,.21],.033);f.name="Mattress behind the mesh",Is(i,dM(),68,33,u,"Grey zippered mesh bed end"),Is(i,h,177,10,(C,U)=>{let P=s-.206-.027*Math.sin(3.2*C)+.01*Math.sin(7*C)+.0025*Math.cos(Mu*53*C);return[t-.012+(o+.019)*C,tr(P,s+.015-.012*Math.sin(Math.PI*C),U),n-.047-.012*(1-U)-.006*Math.sin(4*Math.PI*C+.8*U)]},"Grey bed-end valance");let d=.074,p=.043,_=.964,m=.969,g=[],y=(C,U)=>{let P=u(C,U);return P[2]-=.009,P};for(let C=0;C<=12;++C)g.push(y(p,tr(m,.11,C/12)));for(let C=1;C<=9;++C){let U=tr(Math.PI,Math.PI*1.5,C/9);g.push(y(p+d+d*Math.cos(U),.11+.085*Math.sin(U)))}for(let C=1;C<=18;++C)g.push(y(tr(p+d,_-d,C/18),.025));for(let C=1;C<=9;++C){let U=tr(Math.PI*1.5,Mu,C/9);g.push(y(_-d+d*Math.cos(U),.11+.085*Math.sin(U)))}for(let C=1;C<=12;++C)g.push(y(_,tr(.11,m,C/12)));let v=new He(g.map(yl)),M=(C,U)=>{let P=v.getPointAt(C),B=v.getTangentAt(C),H=U/Math.hypot(B.x,B.y);return[P.x-B.y*H,P.y+B.x*H,P.z-.0015*(1-Math.min(1,Math.abs(U)/.012))]};Is(i,a,112,4,(C,U)=>M(C,(U-.5)*.024),"Cream zipper binding");let b=g.map(([C,U,P])=>[C,U,P-.0033]);ns(i,c,b,.0021,112).name="Ivory zipper piping";let S=[];for(let C of[-.008,.008]){let U=Math.floor(v.getLength()/.008);for(let P=0;P<U;P++)for(let B of[P/U,(P+.55)/U]){let H=M(B,C);S.push(H[0],H[1],H[2]-.0016)}}let x=new ne;x.setAttribute("position",new mt(S,3));let E=new Vs(x,new _s({color:"#a69c86"}));E.name="Twin backstitch rows",i.add(E);let[L,R,A]=y(_,.22);ei(i,l,[L,R,A-.007],[.014,.024,.011],.003),ns(i,a,[[L,R-.006,A-.01],[L-.009,R-.025,A-.024],[L-.019,R-.035,A-.025],[L-.006,R-.024,A-.015]],.0022,14)}function fM(i,t){let e=ei(i,t.shell,[0,.39,0],[.425,.63,.264],.048);e.name="Upright ribbed grey suitcase";for(let n=-3;n<=3;n++)ei(i,t.rib,[n*.047,.383,.132],[.016,.464-.011*Math.abs(n),.01],.004);for(let n of[-.212,.212])for(let s of[.015,.04,.065])ei(i,t.rib,[n,.386,s],[.01,.432,.011],.004);for(let n of[-.027,-.015]){let s=[[-.159,.709,n],[.157,.709,n],[.202,.69,n],[.214,.649,n],[.214,.13,n],[.196,.092,n],[.156,.074,n],[-.155,.074,n],[-.197,.089,n],[-.213,.128,n],[-.213,.651,n],[-.199,.686,n],[-.159,.709,n]];ns(i,t.trim,s,.004,65)}for(let n of[-.16,.16])for(let s of[-.085,.085]){ei(i,t.trim,[n,.078,s],[.046,.049,.04],.009);for(let r of[-.013,.013]){let o=Ml(i,new We(.03,.03,.016,16),t.trim,n+r,.032,s);o.rotation.z=Math.PI/2}}ei(i,t.trim,[.162,.193,-.132],[.025,.055,.008],.004),ns(i,t.trim,[[-.075,.704,.015],[-.065,.736,.015],[.065,.736,.015],[.075,.704,.015]],.009,16)}function Ep(i,t,e,n,s){let r=[0,1,2].map(a=>new He(e.map(c=>yl(c[a])),!1,"centripetal")),o=(a,c)=>{let l=r.map(g=>g.getPoint(c)),h=Math.max(0,1-2*a),u=Math.max(0,2*a-1),f=1-h-u,d=l[0].multiplyScalar(h).addScaledVector(l[1],f).addScaledVector(l[2],u),p=Math.PI*a,_=(Math.sin(24*a+3.1*c+s)+.42*Math.sin(45*a-3.8*c+s))*.007*Math.sin(p),m=qt.smoothstep(c,.47,.78);return d.y+=(1-.68*m)*_,d.z-=m*_,d.toArray()};return Is(i,t,48,36,o,n),o}function Tp(i,t,e,n,s){let r=[0,1].map(h=>new He(n.map(u=>yl(u[h])))),o=(h,u)=>{let f=r[0].getPoint(u).lerp(r[1].getPoint(u),h),d=Math.sin(Math.PI*h)*(.004+.004*Math.sin(11.2*u+2*h)**2),p=.003*Math.sin(27*u+2.8*h)*Math.sin(Math.PI*h);return f.y+=d+p,f.z-=d*.7,f.toArray()};Is(i,t,14,30,o,s);let a=Array.from({length:11},(h,u)=>o(u/10,1));ns(i,e,a,.0022,16),Is(i,e,14,2,(h,u)=>{let[f,d,p]=o(h,1);return[f,d-.009*u,p+.004*u]},"Flattened cuff turned under");let l=Array.from({length:19},(h,u)=>o(.045,u/18));ns(i,e,l,.0015,27)}function pM(i,t){let e=Ep(i,t.coatDark,[[[-.208,.654,.088],[-.039,.687,.115],[.153,.674,.119]],[[-.201,.696,.075],[-.024,.716,.088],[.178,.704,.074]],[[-.213,.698,-.022],[-.03,.734,.002],[.172,.713,-.046]],[[-.216,.657,-.105],[-.025,.711,-.106],[.179,.681,-.125]],[[-.21,.571,-.149],[-.015,.642,-.146],[.16,.618,-.149]],[[-.198,.416,-.151],[.004,.446,-.153],[.145,.526,-.153]],[[-.174,.316,-.157],[-.045,.27,-.158],[.117,.412,-.153]]],"Dark jacket beneath outer coat",.6),n=Ep(i,t.coat,[[[-.181,.688,.118],[.024,.711,.133],[.179,.671,.116]],[[-.2,.713,.074],[.011,.743,.079],[.206,.694,.09]],[[-.212,.718,-.031],[.032,.755,.007],[.22,.678,.005]],[[-.206,.712,-.084],[.067,.73,-.094],[.23,.635,-.066]],[[-.171,.684,-.133],[.075,.672,-.146],[.234,.598,-.101]],[[-.094,.624,-.154],[.104,.535,-.161],[.221,.507,-.139]],[[-.06,.585,-.162],[.116,.456,-.16],[.222,.428,-.146]]],"Olive coat draped over luggage",2.8);for(let[r,o]of[[n,t.seam],[e,t.coatDark]]){let a=Array.from({length:29},(c,l)=>r(l/28,1));ns(i,o,a,.002,32)}let s=Array.from({length:25},(r,o)=>n(0,o/24));ns(i,t.seam,s,.002,32),Tp(i,t.coat,t.seam,[[[.172,.736,.048],[.135,.746,.115]],[[.085,.762,-.023],[.045,.758,.051]],[[-.041,.748,-.056],[-.087,.742,.018]],[[-.14,.727,-.107],[-.194,.723,-.047]],[[-.152,.672,-.14],[-.201,.678,-.123]],[[-.105,.629,-.155],[-.169,.606,-.153]],[[-.083,.591,-.161],[-.142,.571,-.156]]],"Sleeve bent across the top of the case"),Tp(i,t.coat,t.seam,[[[.123,.744,.061],[.113,.744,-.055]],[[.193,.718,.071],[.197,.723,-.036]],[[.222,.65,.061],[.229,.653,-.035]],[[.236,.566,.036],[.235,.552,-.057]],[[.228,.506,-.01],[.228,.483,-.095]],[[.215,.487,-.085],[.211,.449,-.138]],[[.177,.479,-.143],[.18,.431,-.155]]],"Sleeve hanging across the suitcase corner")}function mM(i,t,e,n,s,r){let o=gn("#91765a"),a=gn("#dfd9c7"),c=new $t;c.position.set(t,0,e),c.rotation.y=.06,i.add(c),c.name="Open bedside carton";let l=.005;ei(c,o,[0,.022,0],[n-.005,.009,r-.005],.001);for(let h of[-1,1]){ei(c,a,[h*(n-l)/2,s/2,0],[l,s,r],.001),ei(c,a,[0,s/2,h*(r-l)/2],[n,s,l],.001);let u=ei(c,o,[0,s+.028,h*(r/2+.01)],[n-.004,.06,l],.001);u.rotation.x=h*.38}ei(c,gn("#718369"),[.014,.093,-r/2-.0015],[.085,.022,.0014],5e-4)}function gM(i,t,e){let n=gn("#bbab92"),s=gn("#a99577"),r=new $t;r.position.set(t,0,e),r.rotation.y=.14,i.add(r);let o=.147,a=.108,c=.257;for(let l of[-1,1])Is(r,n,18,12,(h,u)=>[(h-.5)*(o+.027*u),u*(c+.009*Math.sin(5*h)),l*(a*(.34+.16*u)+.004*Math.cos(7*h+u))],"Paper shopping bag"),Is(r,n,12,10,(h,u)=>[l*((o+.027*u)*.5-.019*(1-Math.abs(2*h-1))*u),u*(c-.014*Math.sin(Math.PI*h)),(h-.5)*a*(.68+.32*u)],"Paper bag gusset"),ns(r,s,[[-.034,c,l*.048],[-.035,.302,l*.05],[-.011,.324,l*.052],[.016,.324,l*.052],[.035,.3,l*.05],[.034,c,l*.048]],.0032)}function Ap(i){let t={shell:gn("#676763",.57),rib:gn("#70706a",.6),trim:gn("#2c2e2d"),seam:gn("#464841"),coat:Sn(gn("#4d5046",.94),"woven",5,5,.17),coatDark:Sn(gn("#262726",.98),"woven",6,6,.17)},e=new $t;e.name="Desk-side bed luggage",e.position.set(.904,0,-1.137),e.rotation.y=-.115,i.add(e),fM(e,t),pM(e,t),mM(i,.543,-1.097,.174,.298,.213),gM(i,1.249,-1.108);let n=ei(i,gn("#bca481"),[1.478,.295,-1.113],[.017,.583,.227],.002);n.rotation.z=.095,n.name="Wood board resting against the wall"}var fi=1.2,En=-.9,Je=.55,ni=1.53,Tn=1.47,er=Math.PI*2,_M=new ze(1,1,1),xM=new $n(1,16,10),yM=new We(1,1,1,12);function is(i,t,e,n,s,r,o,a){let c=new Lt(_M,t);return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function El(i,t,e,n,s,r,o,a){let c=new Lt(xM,t);return c.position.set(e,n,s),c.scale.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,i.add(c),c}function di(i,t,e,n,s,r=1,o=0){let a=[],c=[],l=[],h=[];for(let d=0;d<=n;d++)for(let p=0;p<=e;p++){let _=p/e,m=d/n,[g,y,v,M=1]=s(_,m);if(a.push(g,y,v),c.push(M,M,M),l.push(o+_*r,m),d<n&&p<e){let b=d*(e+1)+p;h.push(b,b+1,b+e+1,b+1,b+e+2,b+e+1)}}let u=new ne;u.setAttribute("position",new mt(a,3)),u.setAttribute("color",new mt(c,3)),u.setAttribute("uv",new mt(l,2)),u.setIndex(h),u.computeVertexNormals();let f=new Lt(u,t);return f.castShadow=!0,f.receiveShadow=!0,i.add(f),f}function Su(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function Rp(i,t,e,n,s,r=0){i.fillStyle=s,i.beginPath();for(let o=0;o<10;o++){let a=r-Math.PI/2+o*Math.PI/5,c=n*(o%2?.46:1),l=t+Math.cos(a)*c,h=e+Math.sin(a)*c;o===0?i.moveTo(l,h):i.lineTo(l,h)}i.closePath(),i.fill()}function vu(i,t,e,n,s=0){let r=[];for(let a=0;a<10;a++){let c=s-Math.PI/2+a*Math.PI/5,l=a%2?.56*n:n;r.push([t+Math.cos(c)*l,e+Math.sin(c)*l])}i.beginPath(),r.forEach(([a,c],l)=>l?i.lineTo(a,c):i.moveTo(a,c)),i.closePath();let o=i.createLinearGradient(t-.45*n,e-n,t+.56*n,e+n);o.addColorStop(0,"#fff3ad"),o.addColorStop(.52,"#f2d356"),o.addColorStop(1,"#d4a638"),i.fillStyle=o,i.fill(),i.beginPath(),i.moveTo(...r[0]),i.lineTo(...r[1]),i.lineTo(...r[2]),i.lineTo(t-.09*n,e-.06*n),i.closePath(),i.fillStyle="rgba(255,249,201,.52)",i.fill()}function MM(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n);let s=(l,h)=>{i.fillStyle=h,i.fill(new Path2D(l))};s("M-12 32 C-25 18 -47 -19 -44 -45 C-43 -59 -36 -66 -25 -61 C-17 -59 -13 -52 -15 -48 C-20 -45 -28 -55 -32 -50 C-39 -41 -29 -16 -18 2 L-4 24Z","#d9d8cd");let r=i.createLinearGradient(-20,0,21,-4);r.addColorStop(0,"#d3d3c8"),r.addColorStop(.37,"#f1f1e5"),r.addColorStop(.77,"#faf9e9"),r.addColorStop(1,"#dedfd2"),s("M-18 25 Q-22 3 -15 -18 L-9 -37 Q-17 -53 -15 -70 L-1 -64 Q5 -67 11 -63 L18 -69 Q21 -61 18 -53 Q25 -44 17 -35 L11 -29 Q11 -16 18 2 Q21 16 14 35 L13 65 Q8 59 3 41 Q-2 34 -4 43 L-6 55 Q-14 51 -18 25Z",r),s("M-13 -66 L-6 -61 L-12 -57Z M12 -59 L16 -64 L15 -56Z","#beaea0"),i.strokeStyle="#414443",i.lineCap="round",i.lineWidth=1.15;for(let[l,h,u,f,d,p]of[[-4,-47,-2,-43,0,-46],[8,-48,10,-45,12,-49],[3,-40,5,-39,6,-42],[3,-40,2,-38,0,-39]])i.beginPath(),i.moveTo(l,h),i.quadraticCurveTo(u,f,d,p),i.stroke();s("M2 -43 L7 -44 L4 -40Z","#4b4643"),i.lineWidth=.75;for(let[l,h,u,f]of[[-4,-40,-13,-43],[-4,-38,-13,-38],[11,-42,18,-45],[11,-39,20,-40]])i.beginPath(),i.moveTo(l,h),i.lineTo(u,f),i.stroke();vu(i,22,-7,31,.18),s("M-7 -23 Q-1 -17 5 -9 Q15 -2 29 -2 Q36 -3 34 1 Q31 6 22 5 Q9 4 -1 -2 Q-8 -9 -11 -15Z","#e7e7d9"),i.save(),i.translate(49,14);let o=new Path2D("M2 9 Q0 7 1 4 Q3 1 17 1 L31 2 Q37 2 37 5 L36 9 L33 9 Q33 13 37 18 Q42 23 42 32 L42 64 Q42 68 39 69 Q22 72 0 69 Q-4 69 -4 65 L-4 33 Q-4 24 1 19 Q6 12 5 9Z");i.save(),i.clip(o);let a=i.createLinearGradient(-4,0,42,0);a.addColorStop(0,"rgba(203,211,198,.54)"),a.addColorStop(.14,"rgba(176,195,185,.25)"),a.addColorStop(.48,"rgba(226,232,212,.17)"),a.addColorStop(.87,"rgba(178,194,183,.33)"),a.addColorStop(1,"rgba(226,227,205,.63)"),i.fillStyle=a,i.fillRect(-6,0,50,74);let c=Su(1213);for(let l=0;l<28;l++){let h=-3+c()*46,u=43+c()*29;Rp(i,h,u,3+c()*4,["#ead16c","#eddaa0","#d4b463","#f8ebbd","#d9c393"][l%5],c())}for(let[l,h,u]of[[5,29,3.7],[16,18,3.2],[30,13,2.7],[29,35,4.2]])Rp(i,l,h,u,"#f6e5a3",.12);i.restore(),i.lineWidth=1,i.strokeStyle="rgba(221,225,211,.72)",i.stroke(o),i.strokeStyle="#c5cbb9",i.beginPath(),i.ellipse(19,5,17.1,3.3,.015,0,er),i.stroke(),i.strokeStyle="rgba(249,248,221,.62)",i.beginPath(),i.moveTo(0,31),i.quadraticCurveTo(-1,46,0,61),i.stroke(),i.restore(),i.restore()}function Cp(i,t){let e=new Qi(i);return e.wrapS=fn,e.anisotropy=4,t&&(e.colorSpace=Te),e}function Ip(i){if(typeof document>"u")return{};let t=i==="night",e=t?640:1120,n=t?744:618,s=()=>{let g=document.createElement("canvas");return g.width=e,g.height=n,g},r=s(),o=s(),a=r.getContext("2d"),c=o.getContext("2d");if(!a||!c)return{};let l=Su(t?741:623),h=a.createImageData(e,n),u=c.createImageData(e,n);for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=(g*e+y)*4,M=l(),b=(y&1?-.4:.4)+(g%3===0?.5:-.2),S=1.15*Math.sin(y*.016+Math.sin(g*.014))+.68*Math.sin(y*.048+g*.011),x=b*1.15+(M-.5)*4.3+S;h.data[v]=(t?19:31)+x,h.data[v+1]=31+x,h.data[v+2]=(t?39:32)+x;let E=128+b*2+(M-.5)*6;u.data[v]=u.data[v+1]=u.data[v+2]=E,u.data[v+3]=h.data[v+3]=255}if(a.putImageData(h,0,0),c.putImageData(u,0,0),t){for(let g=0;g<44;g++){let y=l()*e,v=12+l()*(n-24),M=2.3+l()**2*6.9;g%3?vu(a,y,v,M,l()*.7):(a.fillStyle="#d7deca",a.beginPath(),a.moveTo(y,v-M*.78),a.quadraticCurveTo(y+.3*M,v-.1*M,y+.59*M,v),a.lineTo(y,v+.88*M),a.lineTo(y-.52*M,v+.12*M),a.closePath(),a.fill())}for(let[g,y,v,M]of[[.06,.39,14,-.13],[.24,.23,16,.19],[.4,.53,13,-.2],[.58,.31,17,.06],[.76,.72,15,-.05],[.91,.43,19,.14]]){let b=g*e,S=y*n;a.lineWidth=1.15,a.strokeStyle="rgba(200,208,191,.63)",a.beginPath(),a.moveTo(b-2,0),a.bezierCurveTo(b+1,S*.32,b-2,S*.67,b,S),a.stroke(),vu(a,b,S+v*.35,v,M)}MM(a,.465*e,.747*n,1.59)}let f=(g,y,v,M,b,S,x,E)=>{g.beginPath(),g.moveTo(v,M),g.bezierCurveTo(v+b*.33,M+S*.18+x,v+b*.68,M+S*.8-x*.25,v+b,M+S),g.strokeStyle=y,g.lineWidth=E,g.lineCap="round",g.stroke()},d=t?32:185;for(let g=0;g<d;g++){let y=l()*e,v=l()*n,M=(.017+l()**1.55*.16)*e,b=(l()-.45)*M*.75,S=(l()-.5)*M*.22,x=t?.038:.05+l()*.065,E=.5+l()**2*1.9,L=a.createLinearGradient(y,v,y+M,v+b);L.addColorStop(0,"rgba(0,0,0,0)"),L.addColorStop(.33,"rgba(0,0,0,"+x+")"),L.addColorStop(.72,"rgba(0,0,0,"+x*.65+")"),L.addColorStop(1,"rgba(0,0,0,0)");let R=a.createLinearGradient(y,v,y+M,v+b);R.addColorStop(0,"rgba(207,209,206,0)"),R.addColorStop(.43,"rgba(207,209,206,"+x*.66+")"),R.addColorStop(1,"rgba(207,209,206,0)"),f(a,L,y,v,M,b,S,E*2.1),f(a,R,y,v-1.5,M,b,S,E),t||(f(c,"#777777",y,v,M,b,S,E*2.3),f(c,"#868686",y,v-1.1,M,b,S,E*.85))}if(!t)for(let[g,y]of Fp)for(let[v,M,b,S]of[[a,"rgba(155,156,151,.19)",-1.4,2.1],[a,"rgba(2,2,4,.30)",2,3.8],[c,"#8f8f8f",-1,2.4]]){v.strokeStyle=M,v.lineWidth=S,v.beginPath();for(let x=0;x<=112;x++){let E=x/112,L=(1-Op(E,g,y))*n+b;x===0?v.moveTo(0,L):v.lineTo(E*e,L)}v.stroke()}let p=c.getImageData(0,0,e,n).data,_=c.createImageData(e,n),m=t?.005:.012;for(let g=0;g<n;g++)for(let y=0;y<e;y++){let v=4*(g*e+y),M=m*(p[4*(g*e+(y+e-1)%e)]-p[4*(g*e+(y+1)%e)]),b=m*(p[4*(Math.min(n-1,g+1)*e+y)]-p[4*(Math.max(0,g-1)*e+y)]),S=1/Math.hypot(M,b,1);_.data[v]=127.5*(1+M*S),_.data[v+1]=127.5*(1+b*S),_.data[v+2]=127.5*(1+S),_.data[v+3]=255}return c.putImageData(_,0,0),{map:Cp(r,!0),normalMap:Cp(o,!1)}}function Xr(i,t={},e="plain"){let n=e==="black",s=e==="blue";return new No({color:t.map?16777215:i,...t,side:Re,vertexColors:!0,roughness:n?.6:s?.7:.79,metalness:0,sheen:n?.34:s?.19:.14,sheenColor:n?"#687174":s?"#687981":"#d5ccbc",sheenRoughness:n?.55:.76,specularIntensity:n?.4:.36})}var Eu=[[.026,.015,.008,-.006],[.14,.035,.021,.017],[.205,.014,.013,-.035],[.303,.032,.022,.013],[.37,.01,.027,.016],[.491,.025,.009,-.026],[.559,.047,.025,.018],[.615,.013,.013,-.011],[.73,.022,.03,-.012],[.818,.037,.018,.025],[.89,.017,.012,-.021],[.972,.021,.024,-.01]],bu=[[.03,.024,.019,.009],[.124,.043,.023,-.012],[.206,.023,.012,.022],[.324,.051,.02,-.023],[.437,.028,.018,.029],[.491,.018,.009,.014],[.61,.037,.026,-.019],[.734,.053,.02,.008],[.842,.022,.014,-.019],[.923,.035,.021,.017]],Ke=i=>Math.exp(-i*i);function Sl(i,t,e){let n=0;for(let[s,r,o,a]of e){let c=e===Eu,l=s+a*(1-t)+(c?.014:.007)*Math.sin(5.7*t+s*19)*Math.sin(Math.PI*t),h=(i-l)/r,u=c?.35+.65*Math.sin(s*19+t*2.05)**2:.69+.31*Math.sin(s*3+t*2.2)**2;Math.abs(h)<3.2&&(n+=o*(Math.exp(-h*h)-.57*Ke((h+1.04)/.65))*u)}return n}function Yr(i,t){let e=1;for(;e<t.length-1&&i>t[e];)e++;let n=qt.clamp((i-t[e-1])/(t[e]-t[e-1]),0,1);return 4*n*(1-n)}var ra=[0,.107,.247,.367,.535,.664,.822,.932,1],vM=(()=>{let i=Su(59),t=[];for(let e=0;e<48;e++)t.push([i(),.15+i()*.83,(i()-.44)*2.75,.024+i()*.061,.0017+i()*.0029]);return t})(),Fp=[[.22,.8],[.48,2.4],[.735,4.1]];function Op(i,t,e){return t+.022*Math.sin(6*i+e)+.013*Math.sin(19*i+e)+.008*Math.sin(43*i+.8*e)}function Pp(i,t,e,n=0){let s=En+.023,r=fi-(i?.027:.055),o=qt.lerp(s,r,t),a=1-e,c=Sl(t,e,i?bu:Eu),l=Math.exp(-a*12),h=.005*l*Math.sin(t*295+2*Math.cos(46*t))*Math.sin(27*t+.3)**2,u=i?.006*Math.sin(24*t+2.1*e):.009*Math.sin(15*t+2*e)*Math.sin(3.2*e+9*t),f=0;if(!i){for(let[g,y]of Fp){let v=(e-Op(t,g,y))/.02,M=.012+.014*Math.sin(8*t+y)**2;f+=M*(Ke(v)-.59*Ke((v+.98)/.75))}for(let[g,y,v,M]of[[.13,.76,.52,.08],[.21,.63,-.44,.12],[.33,.42,.61,.11],[.43,.19,-.65,.12],[.56,.69,.5,.15],[.76,.48,-.83,.11],[.83,.34,.72,.09],[.91,.86,-.41,.1]]){let b=(t-g)/M,S=(e-y-(t-g)*v)/.024;Math.abs(b)<2.3&&Math.abs(S)<3.2&&(f+=.009*Math.exp(-b*b)*(Math.exp(-S*S)-.55*Ke((S+1.1)/.7)))}for(let[g,y,v,M,b]of vM){let S=(t-g)/M,x=(e-y-(t-g)*v)/.012;Math.abs(S)<2.3&&Math.abs(x)<3&&(f+=b*Ke(S)*(Ke(x)-.45*Ke((x+.95)/.72)))}}let d=Je-.009-c-h-u-f-n+(i?.021*e**5-.049*(1-qt.smoothstep(e,0,.16)):0),p=.371-.15*Ke((t-.027)/.13)-.032*Ke((t-.27)/.15)+.0028*Math.cos(233*t),_=(i?.335:p)+.021*Math.sin(4.6*Math.PI*t+.8)+.016*Math.sin(10.7*t+.7)**2-.39*c,m=Tn+.002-(i?.028:.018)*Yr(t,ra)+.003*Math.sin(152*t)*l-(i?0:.02*Math.sin(Math.PI*t)**2);return[d,qt.lerp(_,m,e),o,.91-1.08*c+.033*e]}function bM(i,t,e){if(t){let s=di(i,e,134,30,(r,o)=>Pp(!0,r,o),2.06,-.09);s.name="Printed navy side curtain";return}let n=[[0,.354,0],[.343,.706,.003],[.696,1,.007]];for(let[s,r,o]of n){let a=(c,l)=>{let h=qt.lerp(s,r,c),u=Pp(!1,h,l,o);return u[0]-=.004*Ke((1-c)/.028)*(.72+.28*Math.sin(l*8+h*29)),u};di(i,e,58,51,a,r-s,s).name="Overlapping blackout panel",r<1&&di(i,e,2,51,(c,l)=>{let h=a(1,l);return h[0]+=.014*c,h[2]-=.006*c,h[3]*=.8,h},.004,r-.004)}}function vl(i,t,e){let n=Yr(i,ra),s=Math.sin(Math.PI*t),r=Math.sin(Math.PI*i),o=Tn+.016-(e?.077:.043)*s*(.37+.63*r);e&&(o-=.056*t*t*n+.015*(1-t)*(1-t)*n);for(let[a,c,l]of[[.06,.2,.013],[.3,-.15,.01],[.64,.16,.014],[.91,-.22,.015]]){let h=a+c*(1-t),u=(i-h)/(.016+.019*(1-t));o+=l*Ke(u)*s*(.45+.55*t)}return o+.0028*Math.sin(23*i+t*7)*s}function SM(i,t,e){let n=t?e.grayCanopy:e.darkCanopy,s=En-.012,r=fi+.008;if(di(i,n,94,30,(o,a)=>[qt.lerp(Je-.025,ni,a),vl(o,a,t),qt.lerp(s,r,o),.95-.045*Math.sin(Math.PI*a)*Yr(o,ra)]),t){let o=[[.023,.033,.036,.018],[.074,.012,.021,-.007],[.19,.019,.007,.008],[.347,.045,.01,-.029],[.49,.014,.014,.021],[.62,.042,.02,-.017],[.755,.023,.031,.013],[.824,.011,.012,-.013],[.97,.04,.018,.01]];di(i,n,184,12,(a,c)=>{let l=qt.lerp(s,r,a),h=Sl(a,c,o),u=vl(a,0,!0),f=.097+.098*Ke((a-.018)/.073)+.048*Ke((a-.46)/.2)+.06*Ke((a-.87)/.1),d=.0028*(1-Math.cos(er*90*a));return[Je-.025-(1-c)*(.014+h)-.007*Math.sin(Math.PI*c),u-(1-c)*(f+.3*h+d),l,.95+.04*c-.6*h]})}for(let[o,a]of[[s,-1],[r,1]]){if(!t&&a<0){wp(i,Je,ni,En,Tn);continue}let c=(ni-Je)/1,l=t?e.blueCurtain:n;di(i,l,66,29,(h,u)=>{let f=qt.lerp(Je+.006,ni-.004,h),d=Sl(h,u,t?bu:Eu)*(t?.7:.25),p=o+a*((t?.021-.031*u**5:.01)+d),_=(t?.326:.389)+.023*Math.sin(4.5*h+.8)-.3*d,m=t?vl(a===1?1:0,h,!0)-.043-.018*Yr(h,[0,.21,.41,.64,.8,1]):Tn-.005-.011*Yr(h,[0,.21,.41,.64,.8,1]);return[f,qt.lerp(_,m,u),p,.91+.038*u-.8*d]},t?c*a:.46,t?a===1?.03:1.02:.34),di(i,n,94,10,(h,u)=>{let f=qt.lerp(Je-.025,ni,h),d=vl(a===1?1:0,h,t),p=t?.08+.094*Ke((h-.045)/.14)+.036*Ke((h-.46)/.24)+.032*Ke((h-.95)/.16):.17+.018*Ke((h-.52)/.32),_=Sl(h,u,bu)*.7,m=o+a*(.006+(1-u)*(.018+_)+.007*Math.sin(Math.PI*u));return[f,d-(1-u)*(p+.003*(1-Math.cos(er*45*h))),m,.92+.065*u]})}if(!t){for(let[f,d]of[[s,s+.09],[r-.13,r]])di(i,n,10,10,(p,_)=>{let m=qt.lerp(f,d,p);return[Je+.013+.004*Math.sin(9*p+_),qt.lerp(.39,Tn+.005,_),m,.86+.09*_]});let o=(f,d)=>{let p=.083+.165*d,_=Je-.018+f*p,m=Tn+.012+.068*Ke((f-.71)/.36)-.025*f,g=qt.lerp(1.14+.18*f,m,d),y=.025*Ke((f-.19-.14*d)/.16)-.009*Ke((f-.68+.1*d)/.12),v=s-.056-y-.012*(1-f)*(1-d);return[_,g,v,.84+.12*d-.7*y]};di(i,e.blackCurtain,42,23,o,.13,.66),di(i,e.patch,10,8,(f,d)=>{let p=o(.61+.29*f,.28+.18*d);return p[2]-=.0016,p}).name="Sewn eyelet patch";let[a,c,l]=o(.8,.377),h=new Lt(new Mn(.0079,.0024,7,24),e.metal);h.position.set(a,c,l-.0039),i.add(h);let u=new Lt(new ys(.0061,20),e.blackCurtain);u.rotation.y=Math.PI,u.position.set(a,c,l-.0032),i.add(u)}}function sa(i,t,e,n,s,r,o,a){let c=new Lt(yM,t);c.position.set(e,n,s),c.scale.set(r,o,r),a==="x"&&(c.rotation.z=Math.PI/2),a==="z"&&(c.rotation.x=Math.PI/2),c.castShadow=!0,c.receiveShadow=!0,i.add(c)}function EM(i,t,e){let n=[];for(let[a,c]of ra.entries()){let l=qt.lerp(En+.018,fi-.018,c);a%2===0&&n.push([Je+.003,Tn+.006,l,0]),e&&n.push([ni-.024,Tn+.023,l,0])}for(let a of[En+.01,fi-.012])for(let c of[0,.24,.52,.77,1])n.push([qt.lerp(Je+.006,ni-.026,c),Tn+.008,a,Math.PI/2]);let s=new Mn(.014,.0023,6,18),r=new kn(s,t,n.length),o=new we;n.forEach(([a,c,l,h],u)=>{o.position.set(a,c,l),o.rotation.set(.08*Math.sin(u*1.7),h,.09*Math.cos(2.3*u)),o.scale.set(1,1.18,1),o.updateMatrix(),r.setMatrixAt(u,o.matrix)}),r.castShadow=!0,i.add(r)}function Lp(i,t,e,n,s,r,o){di(i,t,2,9,(a,c)=>{let l=1-c,h=l*2.8+o;return[e+l*.014*Math.sin(h)+(a-.5)*.01*Math.cos(h),n-r*l,s+l*.014*Math.cos(h)+(a-.5)*.01*Math.sin(h),.93+.07*c]})}function qr(i,t,e,n){let s=new He(e.map(o=>new D(...o))),r=new Lt(new nn(s,8,n,5,!1),t);return r.castShadow=!0,i.add(r),r}function bl(i,t,e,n,s=0){let r=new pn,o=-.133-s,a=.13+s,c=.05+s;r.moveTo(o,-.009),r.bezierCurveTo(o,-c*.8,-.106,-c,-.073,-c),r.bezierCurveTo(-.004,-c,.018,-.71*c,.058,-.8*c),r.bezierCurveTo(.107,-c*.92,a,-c*.75,a,-.008),r.bezierCurveTo(a,c*.65,.114,c*.84,.071,c*.89),r.bezierCurveTo(.04,c*.88,.007,c*.77,-.038,c*.93),r.bezierCurveTo(-.092,c*1.16,o,c*.9,o,-.009),r.closePath();let l=new Gn(r,{depth:n,steps:1,bevelEnabled:!0,bevelThickness:.0017,bevelSize:.0017,bevelSegments:2,curveSegments:10});l.rotateX(Math.PI/2);let h=new Lt(l,t);h.position.y=e,h.castShadow=!0,h.receiveShadow=!0,i.add(h)}function Dp(i,t,e,n){let s=[],r=[];e.forEach(([l,h,u],f)=>{for(let d=0;d<=18;d++){let p=d*Math.PI/18;if(s.push(l,n+u*Math.sin(p)**.8,h*Math.cos(p)),f<e.length-1&&d<18){let _=f*19+d;r.push(_,_+18+1,_+1,_+1,_+18+1,_+18+2)}}});let a=new ne;a.setAttribute("position",new mt(s,3)),a.setIndex(r),a.computeVertexNormals();let c=new Lt(a,t);c.castShadow=!0,c.receiveShadow=!0,i.add(c)}function Np(i,t,e){let s=[[.067,.058,.045],[.031,.046,.047],[-.03,.052,.047],[-.008,.036,.047],[.035,.037,.046],[.073,.052,.043]].flatMap(([o,a,c])=>[o,a,e*c]),r=new ne;r.setAttribute("position",new mt(s,3)),r.setIndex([0,1,5,1,4,5,1,2,4,2,3,4]),r.computeVertexNormals(),i.add(new Lt(r,t))}function TM(i,t){let e=[[.07,.067,.044,.034],[.073,.065,.045,.055],[.076,.06,.043,.083],[.076,.056,.042,.092],[.075,.051,.038,.096],[.074,.043,.031,.089],[.074,.039,.028,.067],[.074,.032,.023,.047]],n=32,s=[],r=[];for(let c=0;c<e.length;c++){let[l,h,u,f]=e[c];for(let d=0;d<n;d++){let p=er*d/n,_=Math.cos(p),m=c===0?0:.01*_;if(s.push(l+h*_,f+m,u*Math.sin(p)),c+1<e.length){let g=c*n+d,y=c*n+(d+1)%n;r.push(g,g+n,y,y,g+n,y+n)}}}let o=new ne;o.setAttribute("position",new mt(s,3)),o.setIndex(r),o.addGroup(0,5*n*6,0),o.addGroup(5*n*6,2*n*6,1),o.computeVertexNormals();let a=new Lt(o,[t.shoe,t.inner]);a.name="Padded black heel and recessed collar",a.castShadow=a.receiveShadow=!0,i.add(a),El(i,t.inner,.074,.049,0,.036,.004,.026)}function wM(i,t){for(let[e,n]of[[.73,-.19],[.82,.07]]){let s=new $t;s.position.set(.458,0,En+(fi-En)*e),s.rotation.y=n,i.add(s),bl(s,t.rubber,.013,.01),bl(s,t.slipper,.022,.009),El(s,t.footbed,.044,.023,0,.078,.008,.037);for(let r of[-1,1])for(let o=-2;o<=2;o++){let a=.044+o*.02,c=.025*(1-.11*Math.abs(o));qr(s,t.tread,[[a-r*.014,.028,-c],[a,.032,0],[a+r*.014,.028,c]],9e-4)}Dp(s,t.slipper,[[-.132,.018,.009],[-.119,.039,.027],[-.093,.046,.043],[-.056,.047,.051],[-.027,.043,.05]],.023),qr(s,t.tread,[[-.028,.024,-.043],[-.028,.059,-.029],[-.028,.073,0],[-.028,.059,.029],[-.028,.024,.043]],.0023)}for(let[e,n]of[[.164,1.24],[.331,-1.3]]){let s=new $t;s.position.set(.422,0,En+(fi-En)*e),s.rotation.y=n,i.add(s),bl(s,t.shoe,.014,.011,.001),bl(s,t.sole,.029,.015),s.name="Two-tone running shoe",Dp(s,t.trainerUpper,[[-.131,.014,.004],[-.119,.038,.017],[-.096,.049,.029],[-.064,.05,.034],[-.041,.048,.038],[-.017,.047,.046],[.012,.045,.052],[.04,.043,.05]],.032),TM(s,t);let r=El(s,t.meshToe,-.006,.079,0,.054,.009,.027);r.rotation.z=.33;for(let o of[-1,1]){let a=[[-.056,.056,.031],[-.037,.067,.029],[-.012,.075,.027],[.017,.084,.027],[.038,.082,.032]];qr(s,t.shoe,a.map(([l,h,u])=>[l,h,o*u]),.005);let c=[[-.113,.05,.029],[-.094,.055,.038],[-.071,.054,.044],[-.044,.052,.045]];qr(s,t.sole,c.map(([l,h,u])=>[l,h,o*u]),.0012)}for(let o=0;o<4;o++){let a=-.045+o*.018,c=.064+o*.0055;qr(s,t.lace,[[a,c,-.025],[a+.005,c+.008,-.012],[a+.014,c+.006,.016],[a+.015,c+.001,.024]],.0018),qr(s,t.lace,[[a,c,.024],[a+.008,c+.009,0],[a+.014,c+.002,-.023]],.0017)}Np(s,t.shoe,-1),Np(s,t.shoe,1)}}function Up(i,t,e){let n=new $t,s=t===1;n.name=s?"Bed \u2014 navy star curtain":"Bed \u2014 black curtain",n.scale.x=t;let r=fi-En,o=(fi+En)/2,a=(Je+ni)/2;is(n,e.darkWood,a,.301,o,.985,.13,r),is(n,e.mattress,a,.405,o,.96,.09,r-.04);let c=s?.152:.06,l=.378-c,h=c+l/2;is(n,e.wood,Je,h,o,.046,l,r+.025),is(n,e.edge,Je-.006,.387,o,.063,.031,r+.034);for(let f of[En+.013,fi-.013]){is(n,e.wood,a,h,f,1.005,l,.038);for(let p of[Je+.035,ni-.045])is(n,e.darkWood,p,.161,f,.061,.316,.067),sa(n,e.metal,p,.94,f,.012,1.075,"y");let d=f<o?En+.01:fi-.012;sa(n,e.metal,a,Tn+.005,d,.007,.98,"x")}if(sa(n,e.metal,Je+.003,Tn+.004,o,.0068,r,"z"),sa(n,e.metal,ni-.024,Tn+.023,o,.007,r,"z"),EM(n,e.metal,s),s){for(let f of[En-.018,fi+.015])sa(n,e.metal,Je-.015,.934,f,.0103,1.083,"y"),El(n,e.metal,Je-.015,Tn+.015,f,.017,.019,.017),Lp(n,e.grayCanopy,Je-.04,Tn-.072,f+.022,.087,.5);Lp(n,e.grayCanopy,Je-.04,Tn-.078,En+.105,.073,1.1)}for(let f of[.34,.67]){let d=En+r*f;is(n,e.seam,Je-.024,h,d,.002,l-.008,.004)}bM(n,s,s?e.blueCurtain:e.blackCurtain),SM(n,s,e);let u=di(n,s?e.navyLining:e.darkCanopy,46,10,(f,d)=>{let p=qt.lerp(En-.006,fi+.004,f),_=Math.sin(er*(5.3*f+.12*Math.sin(4.2*f)+.06*(1-d))),m=ni-.003+.008*_*Math.sin(Math.PI*f),g=.387+.018*Math.sin(er*1.65*f)+.008*_,y=s?Tn+.014-.076*Yr(f,ra):Tn+.007+.003*Math.cos(er*5.2*f);return[m,qt.lerp(g,y,d),p,.87+.085*d+.026*_]});u.name="Plain wall-side curtain lining",is(n,e.wood,ni-.012,h,o,.03,l,r+.02),is(n,e.edge,ni-.012,.387,o,.038,.029,r+.024),s||(wM(n,e),Ap(n)),i.add(n)}function Bp(){let i=new $t;i.name="Curtained beds";let t=s=>new ue({color:s,roughness:.79}),e=ta.clone();e.rotation=Math.PI/2,e.repeat.set(1.1,.7),e.needsUpdate=!0;let n={wood:new ue({color:"#d1bd9f",map:e,roughness:.64}),edge:t("#dfc49b"),darkWood:t("#87725c"),mattress:t("#c7c2b1"),seam:t("#8a7b67"),metal:t("#dedfd8"),rubber:t("#797970"),slipper:t("#a7a599"),footbed:t("#868579"),tread:t("#969588"),inner:t("#191b1a"),sole:t("#d1d0c4"),shoe:t("#222729"),meshToe:t("#242829"),lace:t("#4d5150"),trainerUpper:t("#dbdace"),patch:Xr("#c7ae75"),blueCurtain:Xr("#131f27",Ip("night"),"blue"),blackCurtain:Xr("#1f1f20",Ip("black"),"black"),grayCanopy:Sn(Xr("#c6c5b6"),"woven",12,6,.2),darkCanopy:Sn(Xr("#9a9b94"),"woven",12,6,.16),navyLining:Xr("#1b2a32")};return Up(i,-1,n),Up(i,1,n),i}mn();mn();var oa=2*Math.PI;function Tu(i,t,e,n){let s=[],r=[];for(let[l,h]of e.entries())if(s.push(...h[0],...h[1]),l){let u=2*l-2;r.push(u,u+1,u+2,u+2,u+1,u+3)}let o=Array.from(r),a=s.length/3;s.push(...s.slice());for(let l=0;l<o.length;l+=3)r.push(a+o[l],a+o[l+2],a+o[l+1]);let c=new ne;return c.setAttribute("position",new mt(s,3)),c.setIndex(r),c.computeVertexNormals(),t.mesh(i,c,n)}function Tl(i,t,e,n,s,r){return t.mesh(i,new Mn(e,s,5,42),r,0,0,n)}function zp(i,t,e,n,s,r,o){let{group:a,box:c,oval:l,can:h,mesh:u}=t,f=a(i,e,n,s,o?-.14:.1),d=o?"#b4b89a":"#858787",p=o?"#b4bd8f":"#54595b",_=o?"#b3be7c":"#8b9391",m=r*.22;l(f,0,.009,0,r*.68,.01,r*.37,d),c(f,0,m+.009,-.006,r*.22,.05,.02,d);let g=a(f,0,r+m,0);g.rotation.x=-.085;let y=-r*.21;Tl(g,t,r*.977,y,r*.032,d),Tl(g,t,r*.987,r*.125,r*.038,d),l(g,0,0,y,r*.245,r*.245,r*.22,p);for(let b=0;b<16;b++){let S=oa*b/16,x=Math.cos(S),E=Math.sin(S);t.rod(g,[r*.23*x,r*.23*E,y-r*.13],[r*.966*x,r*.966*E,y],r*.012,p),t.rod(g,[r*.979*x,r*.979*E,y],[r*.989*x,r*.989*E,r*.13],r*.015,d)}for(let b of[-1,1]){let S=b*r;t.cable(f,[[b*r*.4,.014,0],[b*r*.7,.019,0],[S,.045,0],[S,r+m,0]],r*.038,d,14);let x=h(g,S,0,0,r*.065,r*.09,p);x.rotation.z=Math.PI/2}for(let b=0;b<5;b++){let S=[];for(let x=0;x<=9;x++){let E=x/9,L=r*(.14+.7*E),R=oa*b/5+E*.75,A=.12+.39*Math.sin(Math.PI*E*.86);S.push([R-A,R+A].map((C,U)=>[L*Math.cos(C),L*Math.sin(C),r*(.12+.065*Math.sin(E*Math.PI)+U*.043)]))}Tu(g,t,S,_)}for(let b of o?[.59,.97]:[.48,.73,.95,1])Tl(g,t,r*b,r*(.34-.13*b*b),r*(b>.94?.026:.012),b>.96?d:p);let v=o?17:30;for(let b=0;b<v;b++){let S=[];for(let x=0;x<=8;x++){let E=x/8,L=r*(.14+.82*E),R=b*oa/v+.4*Math.sin(Math.PI*E*.85),A=Math.min(.043,.011*r/L);S.push([R-A,R+A].map(C=>[L*Math.cos(C),L*Math.sin(C),r*(.34-.13*E*E)]))}Tu(g,t,S,p)}let M=h(g,0,0,r*.34,r*.16,r*.057,o?d:"#414649");M.rotation.x=Math.PI/2,u(g,new ys(r*.07,12),o?"#b8bd9e":"#a1a4a1",0,0,r*.374)}function AM(i,t,e,n,s){let r=t.group(i,e,n,s,-.05);t.roundBlock(r,0,.021,0,.116,.042,.081,.007,"#a5c9c6");for(let o=0;o<4;o++)t.box(r,0,.008+o*.006,.041,.102,.002,.0015,"paper");t.oval(r,0,.043,0,.034,.0016,.007,"#657e7c"),Tu(r,t,[[[-.026,.044,-.004],[.024,.044,.003]],[[-.032,.058,-.002],[.025,.067,.001]],[[-.043,.08,-.006],[.013,.077,-.002]],[[-.049,.083,-.004],[-.01,.084,-.004]]],"paper")}function RM(i,t){zp(i,t,-.327,1.1325,-.15,.101,!1),zp(i,t,-.148,1.1325,-.17,.062,!0),AM(i,t,-.364,1.1325,-.008);let{group:n,box:s,bottle:r,roundBlock:o,can:a,rod:c,oval:l}=t,h=n(i,.076,1.1325,-.162,.045);o(h,0,.069,0,.068,.138,.045,.011,"white"),s(h,0,.065,.024,.05,.044,.002,"#628398"),a(h,0,.145,0,.018,.015,"#43668a"),a(h,0,.157,0,.007,.013,"white"),o(h,.01,.166,0,.032,.008,.012,.003,"white");let u=n(i,.181,1.1325,-.158,-.08);r(u,0,0,0,.022,.143,"#c5c9b0","#99ae6c"),c(u,[0,.14,0],[.002,.166,0],.005,"#a5b380");for(let[p,_,m,g,y,v,M]of[[-.046,-.136,.018,.125,"#343536","#303333","#727370"],[.248,-.139,.019,.108,"#e2deca","#d0c9b4","#b8b09d"],[.302,-.135,.021,.115,"#bbb4a0","#a6977c","#918569"],[.044,-.047,.025,.101,"#e3ddd0","#af554c","#b89282"],[.117,-.05,.02,.095,"#dcded7","#d4d6c9","#83a0ac"],[.277,-.038,.024,.086,"#4d4944","#383431","#dccfbb"],[.365,-.04,.026,.093,"#45423f","#343537","#d7c6b9"],[-.086,-.041,.016,.039,"#a5af7c","white","#7d985c"]])r(i,p,1.1325,_,m,g,y,v),a(i,p,1.1325+g*.43,_,m*1.004,g*.32,M);let f=n(i,.353,1.1325,-.174,-.1);a(f,0,.009,0,.013,.018,"#384357"),o(f,0,.064,0,.042,.094,.021,.009,"#344454"),s(f,0,.114,0,.049,.006,.021,"#2a3645"),l(i,-.19,1.1325+.026,-.029,.042,.027,.027,"white"),o(i,.209,1.1325+.019,.006,.055,.038,.048,.005,"#bdaab1"),o(i,.149,1.1325+.016,.004,.054,.032,.043,.006,"charcoal"),o(i,.046,1.1325+.008,.003,.104,.014,.04,.006,"linen");let d=n(i,-.241,1.1325+.01,-.03,-.2);for(let[p,_]of["linen","white","grey"].entries())o(d,p*.004,.006+p*.009,0,.087-p*.008,.009,.048,.004,_);t.box(i,0,1.378,-.1,.39,.011,.031,"white"),t.cable(i,[[-.192,1.377,-.104],[-.33,1.364,-.103],[-.434,1.344,-.112],[-.433,1.224,-.113],[-.433,1.106,-.034],[-.412,1.101,-.019],[-.408,1.17,-.023]],.0021,"white",28),o(i,-.434,1.223,-.109,.014,.04,.009,.004,"white")}var wu=new ue({color:13294549,roughness:.22,metalness:.03,transparent:!0,opacity:.32,depthWrite:!1});wu.name="Clear reusable bottle";var CM=new ue({name:"Bottle water and meniscus",color:12440782,roughness:.12,transparent:!0,opacity:.19,depthWrite:!1}),IM=new ue({name:"Desk spectacle lenses",color:13097172,side:Re,transparent:!0,opacity:.13,roughness:.16,depthWrite:!1});function PM(i,t,e,n,s){let r=t.group(i,e,n,s),o=[[.003,.002],[.024,.002],[.029,.007],[.03,.014],[.03,.162],[.029,.173],[.025,.183],[.018,.19],[.017,.195],[.017,.213],[.015,.216],[.0135,.214],[.014,.192],[.024,.181],[.027,.168],[.027,.013],[.022,.009]],a=new Fi(o.map(([l,h])=>new rt(l,h)),32);r.add(new Lt(a,wu));let c=new Lt(new We(.0268,.0268,.089,32),CM);c.position.y=.056,r.add(c);for(let l=0;l<4;l++){let h=new Lt(new Mn(.0173,.0011,6,32),wu);h.position.y=.196+l*.0047,h.rotation.x=Math.PI/2,h.rotation.y=.025,r.add(h)}t.cable(r,[[.017,.191,0],[.03,.189,.003],[.035,.169,.007],[.036,.122,.01],[.032,.105,.01],[.024,.109,.006],[.019,.145,.004]],.0014,"linen",20)}function LM(i,t,e,n,s){let r=t.group(i,e,n,s,-.2);r.rotation.x=-.13;for(let o of[-1,1]){let a=[];for(let l=0;l<=36;l++){let h=l*oa/36;a.push([o*.027+.0235*Math.cos(h),.015+.013*Math.sin(h),.007*Math.sin(h)])}let c=new Lt(new ys(1,40),IM);c.scale.set(.0232,.0146,1),c.rotation.x=Math.atan2(.007,.013),c.position.set(o*.027,.015,0),r.add(c),t.oval(r,o*.05,.017,-.001,.0026,.0024,.003,"silver"),t.cable(r,a,.0014,"#676562",38),t.cable(r,[[o*.05,.019,0],[o*.056,.019,-.014],[o*.055,.012,-.072],[o*.051,.007,-.103],[o*.048,.002,-.11]],.0014,"#464446",16),t.oval(r,o*.005,.014,-.002,.002,.003,.0015,"#bdb8a8")}t.cable(r,[[-.005,.018,0],[-.003,.02,-.001],[.003,.02,-.001],[.005,.018,0]],.0013,"silver",7)}function DM(i,t){let{box:e,group:n,roundBlock:s,cable:r,rod:o,oval:a}=t,c=.786,l=n(i,.01,c+.006,-.189,-.04);l.rotation.x=-.18,s(l,0,.076,0,.215,.151,.009,.009,"graphite"),s(l,0,.076,.005,.203,.139,.002,.006,"#25292d"),e(l,0,.126,.0063,.196,.033,7e-4,"#272c2e"),a(l,0,.146,.006,.0018,.0018,.001,"graphite");let h=n(i,.006,c,-.214);for(let g of[-.056,.056])o(h,[g,0,-.022],[g,.09,.021],.0028,"graphite");let u=n(i,.182,c,.015,.024);s(u,0,.006,0,.327,.01,.201,.006,"silver"),s(u,0,.013,0,.327,.007,.201,.006,"#3c3b3e"),e(u,0,.01,.101,.301,.0018,.001,"#383739"),e(u,0,.0105,.102,.045,.003,.0015,"graphite");for(let g of[-1,1])o(u,[g*.085,.01,-.101],[g*.137,.01,-.101],.0045,"graphite");let f=n(i,.243,c,-.148,-.17);a(f,0,.01,0,.033,.012,.048,"#ae8580"),a(f,0,.018,-.003,.033,.018,.047,"#dfb2aa"),r(f,[[0,.031,-.031],[0,.035,-.02],[5e-4,.036,-.009]],8e-4,"#a37b79",8),a(f,0,.034,-.012,.0031,.0028,.008,"#b78e89"),PM(i,t,-.373,c,.055);let d=n(i,-.297,c,-.145,-.07);s(d,0,.011,0,.166,.022,.056,.009,"white");for(let g of[-.059,-.024,.014,.054])for(let y of[-1,1])e(d,g+y*.004,.0232,.006,.002,.0014,.008,"graphite");for(let g of[-.048,.036])s(d,g,.035,-.001,.028,.037,.027,.004,"black");let p=c+.003;for(let[g,y,v]of[[[[-.342,.831,-.134],[-.333,.837,-.117],[-.303,.811,-.085],[-.254,p,.092],[-.137,p,.164],[-.105,p,.101],[-.216,p,.052],[-.144,p,-.122]],"black",.0027],[[[-.267,.835,-.146],[-.232,.823,-.119],[-.159,p,-.098],[-.072,p,-.067],[-.002,p,-.055],[.042,p,-.079]],"graphite",.0024],[[[-.084,.812,-.191],[-.131,p,-.149],[-.197,p,-.062],[-.17,p,.075],[-.248,p,.135],[-.306,p,.1],[-.218,p,.038]],"#777d80",.0018]])r(i,g,v,y,32);let _=n(i,-.225,c+.001,.11,.13);e(_,0,.001,0,.135,.0018,.085,"paper"),e(_,.003,.0028,.002,.126,.0016,.083,"white").rotation.y=-.075;let m=n(i,-.053,c+.001,.106,-.06);s(m,0,.037,0,.046,.073,.036,.002,"#e4dfcd"),e(m,0,.07,5e-4,.047,.006,.037,"#697e63"),e(m,0,.027,.0185,.039,.014,.0011,"#b39a6f"),o(m,[.005,.073,0],[.013,.115,.003],.0018,"white"),LM(i,t,.314,c+.002,.203)}function NM(i,t,e,n,s,r,o,a){let c=t.group(i,e,0,n,s);t.oval(c,0,.022,-.001,.043,.017,.103,a),t.oval(c,0,.038,-.012,.041,.026,.096,r),t.oval(c,0,.054,.032,.039,.041,.059,r),t.oval(c,0,.085,.038,.025,.006,.033,"charcoal"),t.oval(c,0,.058,.08,.029,.022,.012,o),t.roundBlock(c,0,.066,.086,.022,.017,.006,.003,o);for(let l=0;l<3;l++){let h=-.034+l*.012,u=.059+l*.0046;for(let f of[-1,1])t.rod(c,[f*.017,u,h],[-f*.014,u+.004,h+.01],.002,"linen",5)}for(let l of[-1,1])t.cable(c,[[l*.032,.05,.061],[l*.04,.047,.034],[l*.041,.052,-.004],[l*.037,.047,-.045]],.0023,o,9)}function UM(i,t){let e=t.group(i,-.607,0,.036),n=[[0,.009],[.064,.009],[.075,.016],[.089,.242],[.089,.25],[.082,.253],[.079,.245],[.063,.022],[0,.022]];t.mesh(e,new Fi(n.map(r=>new rt(...r)),22),"graphite");let s=Tl(e,t,.086,0,.004,"#3d4040");s.rotation.x=Math.PI/2,s.position.y=.245,t.oval(e,0,.225,0,.071,.015,.071,"#414242");for(let[r,o]of["paper","#80916a","#ba966a","white"].entries())t.roundBlock(e,-.037+r*.022,.239,.024*Math.sin(r*2),.052,.017,.035,.006,o).rotation.set(.23*r,.7*r,.27*r)}function FM(i,t){let e=[],n=[],s=[],o=[[.453,.75],[.456,.93],[.466,1],[.478,1.015],[.489,.97],[.496,.81],[.501,.48]];for(let[l,[h,u]]of o.entries())for(let f=0;f<56;f++){let d=oa*f/56,p=Math.cos(d),_=Math.sin(d),m=.199*u*Math.sign(p)*Math.pow(Math.abs(p),.58),g=.19*u*Math.sign(_)*Math.pow(Math.abs(_),.58),y=h+.002*(l/o.length)*Math.cos(2*d);if(e.push(m,y,g),s.push(m*5,g*5),l){let v=(l-1)*56+f,M=(l-1)*56+(f+1)%56,b=l*56+f,S=l*56+(f+1)%56;n.push(v,b,M,M,b,S)}}let a=(o.length-1)*56;for(let l=1;l<55;l++)n.push(a,a+l+1,a+l,0,l,l+1);let c=new ne;c.setAttribute("position",new mt(e,3)),c.setAttribute("uv",new mt(s,2)),c.setIndex(n),c.computeVertexNormals(),t.mesh(i,c,"beige")}function Hp(i,t,e,n,s,r,o){let a=[[-.148,.652],[-.166,.75],[-.19,.812],[-.211,.817],[-.226,.806],[-.243,.753],[-.256,.817-o*.35],[-.268,.817-o*.67],[-.275,.817-o]],c=18,l=[],h=[],u=[];for(let[m,[g,y]]of a.entries()){let v=m/(a.length-1);for(let M=0;M<=c;M++){let b=M/c,S=(b-.5)*2,x=e+(b-.5)*n*(.8+.2*v)+.011*Math.sin(v*3+s),E=.011*Math.sin(S*8+s+.9*v)+.004*Math.cos(13*S-v);if(l.push(x,y-.01*S*S+.009*Math.sin(4*S+s)*v,g+E),u.push(b,v*2),m&&M){let L=(m-1)*(c+1)+M-1,R=L+1,A=m*(c+1)+M-1,C=A+1;h.push(L,R,A,R,C,A)}}}let f=h.slice(),d=l.length/3;l.push(...l.slice()),u.push(...u.slice());for(let m=0;m<f.length;m+=3)h.push(f[m]+d,f[m+2]+d,f[m+1]+d);let p=new ne;p.setAttribute("position",new mt(l,3)),p.setAttribute("uv",new mt(u,2)),p.setIndex(h),p.computeVertexNormals(),t.mesh(i,p,r);let _=[];for(let m=0;m<=c;m+=2){let g=((a.length-1)*(c+1)+m)*3;_.push([l[g],l[g+1]+.009,l[g+2]-8e-4])}t.cable(i,_,.0015,r,18)}function OM(i,t){let e=t.group(i,.7,0,-1.44,Math.PI/2-.16),n="#898c89";for(let a of[-.172,.172]){for(let l of[-.158,.158]){let h=t.group(e,a,.22,l);h.rotation.x=l<0?-.043:.055,t.box(h,0,0,0,.024,.427,.027,n),t.box(h,0,-.209,0,.025,.012,.028,"graphite")}let c=t.box(e,a,.608,-.178,.025,.391,.026,n);c.rotation.x=-.115,t.box(e,a,.424,0,.019,.024,.348,n)}for(let a of[-.155,.155])t.box(e,0,.424,a,.35,.023,.022,n);let s=t.roundBlock(e,0,.442,0,.388,.025,.367,.008,"board");s.rotation.z=.004,FM(e,t);let r=t.roundBlock(e,0,.711,-.197,.335,.186,.021,.01,"board");r.rotation.x=-.115;for(let a of[-.154,.154]){let c=t.can(e,a,.761,-.214,.004,.005,"silver");c.rotation.x=Math.PI/2}let o=t.group(e,.059,.38,-.285,-.07);t.clothVolume(o,[[.048,0,.08,.033,0],[.011,.002,.109,.043,0],[-.114,.007,.121,.052,-.006],[-.187,.017,.113,.05,-.008],[-.226,.017,.085,.038,.004]],"iron",2.7,.2);for(let a of[-.042,.137])t.cable(e,[[a,.385,-.28],[a+.009,.561,-.267],[a-.015,.786,-.223],[a-.021,.801,-.195],[a-.03,.595,-.184]],.0064,"ink",17);Hp(e,t,-.075,.205,.7,"#b3aabc",.439),Hp(e,t,.046,.184,2.1,"cotton",.365),t.foldedCloth(e,.125,.718,-.254,.074,.271,.16,"cotton",.65)}function kp(i,t,e){let n=e.can(i,0,.691,.274,.013,.006,"silver");n.rotation.x=Math.PI/2;let s=e.can(i,0,.691,.278,.008,.002,"graphite");s.rotation.x=Math.PI/2,e.box(i,0,.691,.28,.002,.006,.001,"black"),RM(i,e),DM(i,e);for(let[o,a,c,l,h,u]of[[-.348,-.104,-.03,"linen","#b19443","sole"],[-.149,-.112,.036,"grey","#878d8b","linen"],[-.272,.141,-.08,"charcoal","#505256","white"]])for(let f of[-1,1])NM(i,e,o+f*.048,a+f*.005,c+f*.02,l,h,u);UM(i,e);let r=e.group(i,-.485,1.735,-.09,Math.PI/2+.05);e.rod(r,[0,.031,-.005],[0,.019,.031],.004,"silver"),e.garment(r,"iron",.756,"coat",1.82),OM(t,e)}mn();function BM(){let t=new Uint8Array(16384),e=r=>(r=Math.max(0,Math.min(1,r)),r*r*(3-2*r)),n=r=>1-e((Math.abs(r-Math.round(r))-.13)/.11);for(let r=0;r<64;r++)for(let o=0;o<64;o++){let a=(o+.5)/64,c=(r+.5)/64,l=n(a+c),h=n(a-c),u=1-(1-l)*(1-h),f=Math.round(53+14*l+4*h),d=(r*64+o)*4;t.set([f,f+2,f+3,Math.round(255*(.22+.75*u))],d)}let s=new Hn(t,64,64);return s.name="Diamond office mesh",s.colorSpace=Te,s.wrapS=s.wrapT=fn,s.magFilter=Pe,s.minFilter=Ze,s.anisotropy=4,s.generateMipmaps=!0,s.needsUpdate=!0,new ue({name:"Left office chair open weave",map:s,transparent:!0,depthWrite:!1,side:Re,forceSinglePass:!0,roughness:.94})}function zM(i,{cable:t}){let e=(l,h)=>{let u=2*l-1,f=.176+.047*Math.sin(Math.PI*(.07+.88*h)),d=(.018*h**3+.012*(1-h)**4)*Math.abs(u)**5;return[u*f,.46+.438*h-d*h+d*(1-h),-.175-.07*h+.036*u*u+.019*Math.sin(h*Math.PI*2)]},n=[],s=[],r=[];for(let l=0;l<=20;l++)for(let h=0;h<=18;h++){let u=h/18,f=l/20;if(n.push(...e(u,f)),s.push(u*40,f*40),h<18&&l<20){let d=l*19+h;r.push(d,d+1,d+18+1,d+1,d+18+2,d+18+1)}}let c=new ne;c.setAttribute("position",new mt(n,3)),c.setAttribute("uv",new mt(s,2)),c.setIndex(r),c.computeVertexNormals(),i.add(new Lt(c,BM()));for(let l of[0,1])t(i,Array.from({length:11},(h,u)=>e(l,u/10)),.007,"graphite",18);for(let l of[0,1])t(i,Array.from({length:11},(h,u)=>e(u/10,l)),.007,"graphite",18)}function nr(i,t,e,n,s,r,o=!1){let a=[],c=[],l=[];for(let f=0;f<=e;f++)for(let d=0;d<=t;d++){let p=d/t,_=f/e;if(a.push(...n(p,_)),c.push(p,_),f===e||d===t)continue;let m=f*(t+1)+d,g=m+1,y=m+t+1,v=y+1;l.push(...o?[m,y,g,g,y,v]:[m,g,y,g,v,y])}let h=new ne;if(h.setAttribute("position",new mt(a,3)),h.setAttribute("uv",new mt(c,2)),h.setIndex(l),h.computeVertexNormals(),typeof s=="string")return r.mesh(i,h,s);let u=new Lt(h,s);return i.add(u),u}function HM(i,t){let{cable:e,oval:n}=t;function s(a,c){let l=2*a-1,h=Math.max(0,(c-.67)/.33),u=Math.sin(13*a+2.2*c)+.35*Math.sin(29*a-2*c),f=.484+.031*Math.sin(Math.PI*c)+.011*u-.155*h*h,d=-.1+.46*c-.133*h+.015*Math.cos(7*a+.7)*c;return[.01+l*(.134+.033*Math.sin(2.4*c))-.038*c,f,d]}nr(i,26,16,s,"ink",t,!0);let r=Array.from({length:20},(a,c)=>s(c/19,.983));e(i,r,.0018,"iron",26),n(i,.073,.49,-.039,.112,.031,.079,"iron"),nr(i,8,15,(a,c)=>{let l=2*a-1;return[.155-.232*c+.012*l,.51+.014*Math.sin(Math.PI*c)+.008*Math.cos(Math.PI*l)-.013*c,.08-.111*c+l*(.035+.018*c)]},"charcoal",t,!0)}function kM(i,t){let{group:e,roundBlock:n,box:s,cable:r}=t,o=e(i,-.1,.5,-.01,-.1);o.rotation.x=-.38,o.rotation.z=.13;let a=new ue({name:"Office chair pouch \xB7 folded clear film",color:"#d4e2de",roughness:.23,transparent:!0,opacity:.26,depthWrite:!1,side:Re,forceSinglePass:!0}),c=(h,u)=>{let f=2*h-1,d=Math.sin(Math.PI*h),p=.004*Math.cos(13*h+u*8)*Math.sin(Math.PI*u);return[f*(.086+.005*u)+.005*Math.sin(4*u),.176*u+.002*Math.cos(11*h),.003+d*(.022+.003*Math.sin(7*u))*(1-.8*u**6)+p]},l=(h,u)=>{let[f,d,p]=c(h,u);return[f,d,-p*.5]};nr(o,12,9,c,a,t),nr(o,12,9,l,a,t,!0);for(let h of[0,1])nr(o,2,9,(u,f)=>{let d=c(h,f),p=l(h,f);return[d[0]+.002*Math.sin(Math.PI*u),d[1],d[2]*(1-u)+p[2]*u]},a,t),r(o,Array.from({length:7},(u,f)=>c(h,f/6)),9e-4,"#a6b0ad",9);for(let h of[.92,.968])r(o,Array.from({length:9},(u,f)=>c(f/8,h)),9e-4,"#bdc9c5",10);n(o,0,.109,.003,.131,.081,.022,.009,"iron").rotation.z=.09,s(o,.026,.11,.017,.021,.012,.001,"paper").rotation.z=.09;for(let h=0;h<3;h++){let u=Array.from({length:18},(f,d)=>{let p=d/17*2*Math.PI;return[-.015+.034*Math.cos(p)+.004*h,.04+.019*Math.sin(p)-.002*h,.012+h*.002]});r(o,u,.0018,"cotton",19)}}function qp(i,t){let{group:e,roundBlock:n,rod:s,can:r,cable:o}=t,a=e(i,-1.01,0,-1.82,1.03),c="#d7dbd4",l="#292b2b";r(a,0,.21,0,.027,.27,"silver"),r(a,0,.277,0,.038,.134,"charcoal"),r(a,0,.102,0,.05,.065,c);for(let u=0;u<5;u++){let f=e(a,0,0,0,u*2*Math.PI/5+.18);o(f,[[0,.116,0],[0,.105,.083],[0,.085,.171],[0,.064,.247]],.016,c,12),s(f,[0,.065,.243],[0,.034,.249],.012,c);for(let d of[-1,1]){let p=r(f,d*.012,.028,.25,.026,.017,l);p.rotation.z=Math.PI/2;let _=r(f,d*.022,.028,.25,.013,.003,c);_.rotation.z=Math.PI/2}}n(a,0,.402,-.002,.356,.043,.35,.028,c);let h=n(a,0,.443,0,.4,.063,.4,.035,"iron");h.scale.y=.94;for(let u of[-1,1]){o(a,[[u*.157,.4,.061],[u*.202,.431,.045],[u*.217,.542,-.053],[u*.219,.595,-.066]],.012,c);let f=e(a,u*.219,.597,-.065);f.rotation.x=u<0?-1.19:-.03,n(f,0,0,.083,.044,.021,.19,.01,c);let d=r(a,u*.219,.595,-.066,.013,.042,c);d.rotation.z=Math.PI/2,o(a,[[u*.134,.4,-.081],[u*.171,.451,-.199],[u*.159,.55,-.208],[u*.118,.644,-.224]],.013,c)}zM(a,t),HM(a,t),kM(a,t)}function Gp(i,t,e,n,s,r,o){let{group:a,cable:c,rod:l}=o,h=a(i,t,e,n);c(h,[[0,.016,0],[.015,.029,0],[.024,.018,0],[.015,0,0],[0,-.019,0],[0,-.033,0]],.0035,r,15);for(let u of[-1,1])c(h,[[0,-.031,0],[u*s*.15,-.04,0],[u*s*.44,-.087,0],[u*s*.5,-.098,0],[u*s*.48,-.107,0]],.0035,r,12);return l(h,[-s/2,-.107,0],[s/2,-.107,0],.0035,r),h}function Vp(i,t,e,n,s){let{can:r,rod:o,box:a}=s,c=e*.456,l=-e,h=.052;for(let u of[-.67*.31,.67*.31]){let f=r(t,l*.042,u,-.02,.015,.01,"silver");f.rotation.x=Math.PI/2;let d=l*.029,p=-.026,_=c+Math.cos(n)*d+Math.sin(n)*p,m=h-Math.sin(n)*d+Math.cos(n)*p,g=1.747+u,y=e*.442;a(i,y,g,.013,.009,.039,.057,"silver");for(let v of[-.008,.008]){let M=[e*.421,g+v,.043];o(i,[_,g+v,m],M,.0047,"silver"),o(i,M,[y,g+v,.017],.0047,"silver")}o(i,[e*.421,g-.013,.043],[e*.421,g+.013,.043],.004,"graphite");for(let v of[-.01,.01]){let M=r(t,l*.046,u+v,-.026,.0038,.0022,"graphite");M.rotation.x=Math.PI/2}}}function Wp(i,t,e,n,s){let{roundBlock:r,cable:o}=s,a=Math.sign(n);r(i,t,e+.014,a*.014,.032,.041,.006,.004,"#c2bfb4"),o(i,[[t,e+.026,a*.017],[t,e+.004,a*.021],[t,e-.003,n],[t,e+.012,n+a*.004]],.0029,"silver",10)}function GM(i,t){let{cable:e}=t;function n(s,r,o){let a=2*s-1,c=o?.285:.315,l=.0025*(Math.sin(s*13)+.5*Math.cos(29*s))*r,h=.0068*Math.sin(12*s+r*1.2)+.0025*Math.cos(27*s-r*3);return[a*(.096+.006*r)+.004*Math.sin(r*4),-.107-c*r+l,(o?-.008:.008)+r*h+.004*r*r]}for(let s of[!0,!1]){let r=(o,a)=>n(o,a,s);nr(i,28,13,r,"rose",t,!s);for(let o of[.948,.971])e(i,Array.from({length:16},(a,c)=>r(c/15,o)),.0011,"#b69485",20)}nr(i,24,6,(s,r)=>[(s*2-1)*.096,-.107+.008*Math.sin(Math.PI*r),-.008*Math.cos(Math.PI*r)],"rose",t,!0)}function VM(i,t){let{group:e,box:n,roundBlock:s,rod:r,woodDoor:o,bottle:a,book:c}=t,l=o(i,-.456,1.747,.052,.448,.67,-1.41),h=Gp(l,.235,.221,-.044,.246,"#879493",t);Wp(l,.25,.242,-.044,t),Vp(i,l,-1,-1.41,t),GM(h,t);let u=o(i,.456,1.747,.052,.448,.67,1.31);Gp(u,-.226,.008,.054,.217,"#ac758c",t),Wp(u,-.211,.029,.054,t),Vp(i,u,1,1.31,t);for(let d of[-.391,.391])for(let p of[-.235,-.004])r(i,[d,1.418,p],[d,1.724,p],.0054,"silver");for(let d of[-.251,.011])n(i,0,1.722,d,.808,.016,.012,"white");for(let d of[-.4,.4])n(i,d,1.722,-.12,.011,.016,.262,"white");for(let d=0;d<16;d++)n(i,-.377+d*.05,1.724,-.12,.012,.009,.25,"white");for(let[d,p]of[.024,.039,.022,.027,.025].entries())c(i,-.339+d*.041,1.414,-.108,p,.226+d%3*.026,.151,["paper","plum","paper","binding","linen"][d],d<2?-.038:.016);n(i,-.103,1.421,-.055,.106,.006,.109,"linen");for(let d of[-.137,-.082])n(i,d,1.473,-.004,.012,.11,.007,"linen");s(i,-.109,1.526,-.004,.066,.016,.007,.005,"linen"),s(i,.254,1.453,-.093,.179,.075,.122,.01,"linen"),n(i,.248,1.492,-.09,.078,.002,.011,"graphite");let f=n(i,.244,1.51,-.087,.056,.045,.002,"paper");f.rotation.z=.28;for(let[d,p]of["blue","paper","binding","paper"].entries()){let _=e(i,-.159+d%2*.023,1.742+d*.023,-.157,(d-1)*.044);n(_,0,0,0,.307,.018,.151,"paper");for(let m of[-1,1])n(_,0,m*.01,0,.314,.003,.155,p)}s(i,-.09,1.87,-.187,.223,.108,.094,.006,"charcoal");for(let[d,p,_]of[[-.285,-.005,.094],[-.174,-.003,.113]])a(i,d,1.733,p,.025,_,"white","white"),n(i,d,1.767,p+.024,.02,.037,.003,"linen");for(let[d,p]of["plum","cotton","olive"].entries()){let _=s(i,.211+d%2*.029,1.75+d*.032,-.108,.217-d*.013,.039,.132,.015,p);_.rotation.z=(d-1)*.061}}function WM(i,t){let{group:e,rod:n,cable:s,foldedCloth:r}=t,o=e(i,.493,1.43,-.118,Math.PI*.5),a=0,c=0,l=.085,h=.112;for(let[d,p]of[[.005,"charcoal"],[.002,"binding"]]){let _=Array.from({length:33},(m,g)=>{let y=g*Math.PI/16;return[a+(l+(d===.002?.004:0))*Math.cos(y),c+h*Math.sin(y),d===.002?.001:0]});s(o,_,d,p,40)}for(let d=-7;d<=7;d++){let p=d/8,_=Math.sqrt(1-p*p);n(o,[l*p,-h*_,0],[l*p,h*_,0],65e-5,"#b0ad38",5),n(o,[-l*_,h*p,0],[l*_,h*p,0],65e-5,"#b0ad38",5)}n(o,[0,-.107,0],[0,-.267,0],.0027,"silver"),n(o,[0,-.255,0],[0,-.34,0],.006,"charcoal");for(let d of[-.115,.115])s(o,[[d,-.17,-.03],[d,-.193,-.02],[d,-.184,-.003]],.0027,"silver",9);let u=e(i,.503,1.12,-.123,Math.PI/2);s(u,[[0,.014,0],[0,.055,0],[.009,.068,0],[.019,.062,0],[.017,.052,0]],.003,"silver",11),s(u,[[-.149,-.047,0],[-.094,-.009,0],[0,.01,0],[.097,-.008,0],[.148,-.047,0]],.004,"olive");for(let[d,p,_,m,g]of[[-.106,.037,.081,.21,"blue"],[-.048,.021,.07,.22,"cotton"],[.019,.01,.093,.32,"ochre"],[.096,.029,.082,.22,"pale"]])Xp(u,d,-p,t),r(u,d,-p-.028,0,_,m,.12,g,1+d*11);let f=e(i,.514,.52,-.145,Math.PI/2);n(f,[-.132,0,0],[.13,0,0],.005,"side");for(let[d,p]of["iron","cotton","tweed","graphite"].entries()){let _=-.101+d*.064;Xp(f,_,0,t),r(f,_,-.028,0,.047,.126+.025*(d%2),d*.06,p,d+1)}}function Xp(i,t,e,n){let{rod:s,box:r}=n;s(i,[t,e+.003,0],[t,e-.016,0],.002,"silver");for(let o of[-1,1]){let a=r(i,t,e-.023,o*.0024,.009,.015,.0028,"silver");a.rotation.x=o*.11}s(i,[t-.006,e-.019,0],[t+.006,e-.019,0],.0023,"graphite")}function XM(i,t){let{group:e,roundBlock:n,box:s}=t,r=e(i,.05,.795,.104,-.035);n(r,0,0,0,.447,.012,.142,.006,"graphite");let o=.0185,a=.018,c="#353739",l="#a4aaa6";function h(d,p,_,m=!1){let g=d+_/2,y=-.058+p*.022;n(r,g,.008,y,_-.0024,.0049,a,.0026,c),m&&s(r,g-_*.17,.0109,y-.002,.0034,7e-4,9e-4,l)}let u=[...Array(12).fill(1)],f=[[1,1,1,1,1,1,1,1,1,1,1,1,1.65],[1.4,...u],[1.6,...Array(10).fill(1),1.85],[2,...Array(9).fill(1),2.6],[1.3,1.15,1.15,5.35,1.25,1.25,1.4]];for(let d=0;d<13;d++)h(-.213+d*.0194,0,.0165,d%2===0);f.forEach((d,p)=>{let _=-.215;for(let[m,g]of d.entries())h(_,p+1,o*g,p<4&&m%3!==1),_+=o*g});for(let[d,p]of[[1,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2],[1,4],[0,5],[1,5],[2,5]])h(.053+d*.017,p,.016);for(let d=0;d<6;d++)for(let p=0;p<4;p++)d===5&&p===1||h(.124+p*.022,d,d===5&&p===0?.041:.019,!0)}function qM(i,t){let{group:e,roundBlock:n,box:s,oval:r,rod:o,can:a,cable:c}=t,l=e(i,-.213,.787,-.147,-.13);r(l,0,.009,0,.078,.009,.06,"white"),a(l,0,.066,0,.022,.112,"white");let h=n(l,0,.213,-.005,.018,.219,.018,.006,"white");h.rotation.x=-.055;let u=r(l,.015,.32,.008,.06,.074,.017,"white");u.rotation.y=.33,r(l,.018,.32,-.005,.05,.066,.004,"warm").rotation.y=.33;let f=new Oi(16757093,.94,1.05,2);f.position.set(-.185,1.102,-.16),i.add(f);let d=e(i,.099,.787,-.141,-.018);for(let m of[-1,1]){let g=e(d,m*.063,0,m*.002,m*.015);n(g,0,.036,0,.127,.067,.147,.012,"cotton");for(let y of[-1,1])s(g,y*.05,.068,0,.009,.002,.124,"moss"),s(g,y*.05,.036,.072,.009,.054,.002,"moss"),c(g,[[y*.056,.059,.07],[y*.037,.045,.074],[y*.027,.035,.074],[y*.054,.017,.07]],.0012,"linen",10);for(let y=0;y<3;y++){let v=.021+y*.009;c(g,[[-.036,v,.074],[-.006,v+.003,.075],[.03,v-.001,.074]],9e-4,"linen",8)}}n(d,0,.076,-.006,.233,.013,.158,.005,"graphite"),a(d,0,.115,-.028,.028,.079,"graphite");let p=e(d,.011,.273,-.033);p.rotation.x=-.045,n(p,0,0,0,.482,.28,.025,.006,"charcoal"),s(p,0,.002,.014,.463,.254,.004,"screen"),s(p,.197,-.132,.014,.006,.0013,.002,"silver"),o(i,[-.45,1.26,-.118],[-.366,1.26,-.118],.009,"white");let _=e(i,-.37,1.246,-.119,.9);c(_,[[-.068,-.06,0],[-.069,.003,0],[-.051,.059,0],[0,.08,0],[.052,.054,0],[.071,-.006,0],[.067,-.06,0]],.008,"graphite",24),c(_,[[-.046,.051,0],[-.021,.065,0],[.009,.065,0],[.043,.047,0]],.0085,"ink",14);for(let m of[-1,1]){r(_,m*.064,-.062,0,.018,.042,.034,"charcoal");let g=t.mesh(_,new Mn(.026,.0065,8,30),"iron",m*.049,-.062,0);g.rotation.y=Math.PI/2,g.scale.set(.93,1.26,1),r(_,m*.054,-.062,0,.005,.027,.022,"ink"),c(_,[[m*.069,-.007,0],[m*.078,-.026,-.011],[m*.077,-.05,-.019],[m*.075,-.062,-.015]],.0035,"graphite",12);let y=a(_,m*.081,-.06,-.013,.004,.004,"silver");y.rotation.z=Math.PI/2}}function YM(i,t){let{group:e,box:n,can:s,cable:r,roundBlock:o,rod:a}=t;qM(i,t),XM(i,t),r(i,[[.087,.875,-.175],[.203,.8,-.147],[.169,.791,-.039],[-.106,.792,.011],[-.185,.792,-.017],[-.192,.801,-.143]],.0025,"charcoal",30),r(i,[[-.171,1.417,-.04],[-.222,1.291,.062],[-.229,.985,.114],[-.254,.803,.238],[-.26,.724,.306],[-.255,.506,.322]],.0023,"black",28),r(i,[[-.144,.797,.105],[-.201,.793,.143],[-.221,.792,.207],[-.249,.794,.27],[-.249,.752,.302]],.0018,"#983e3f",18);let c=e(i,-.443,1.01,-.086,Math.PI/2);o(c,0,0,0,.076,.041,.006,.003,"linen");for(let p of[-.022,.013])for(let _ of[-1,1])n(c,p+_*.0035,.003,.0038,.0018,.006,.0014,"graphite");o(c,.055,0,0,.027,.031,.006,.004,"cotton"),n(c,.055,-.001,.004,.014,.018,.003,"linen");let l=e(i,-.09,.799,.208,.22);o(l,0,0,0,.082,.009,.051,.008,"pale");for(let p=0;p<3;p++)n(l,0,.005,-.012+p*.011,.07,.0014,.002,"white");for(let p of[-1,1])r(l,[[p*.038,.002,-.016],[p*.052,.008,-.007],[p*.056,.005,.017],[p*.035,.002,.017]],.0012,"white",10);let h=e(i,.349,.794,.16,.15);a(h,[0,0,-.062],[0,0,.047],.0031,"#b34945"),a(h,[0,0,.044],[0,0,.057],.0021,"silver"),o(i,.047,.79,.244,.067,.003,.043,.002,"paper").rotation.y=-.19,o(i,-.341,.809,-.13,.065,.044,.061,.014,"tweed"),s(i,-.292,.796,-.045,.013,.016,"olive");let u=s(i,0,.704,.268,.011,.006,"silver");u.rotation.x=Math.PI/2,n(i,0,.704,.272,.0018,.008,.002,"charcoal");let f=s(i,-.048,.82,-.278,.028,.007,"linen");f.rotation.x=Math.PI/2;let d=s(i,-.048,.82,-.273,.022,.005,"graphite");d.rotation.x=Math.PI/2}function Yp(i,t){VM(i,t),WM(i,t),YM(i,t)}var Kp={drawer:"#cab597",maple:"#c8ad84",side:"#bda380",grain:"#baa17e",edge:"#d7c29e",recess:"#a58d70",board:"#cdbc99",charcoal:"#292a2b",graphite:"#414244",silver:"#979b96",black:"#252526",denim:"#3e4b60",blue:"#788ca6",clay:"#936c5c",plum:"#664152",plumEdge:"#4c3241",ink:"#282630",olive:"#747565",white:"#dddccf",linen:"#c5c2ac",pale:"#aebac5",moss:"#789632",warm:"#ffdc98",glass:"#9aaba3",screen:"#25292a"},aa=(i,t,e)=>new D(i,t,e),ZM=new ze(1,1,1),JM=aa(0,1,0),$p={iron:"#25272a",ink:"#303138",faded:"#62616c",cotton:"#d4d1c3",grey:"#b2b3ae",beige:"#aaa18a",navy:"#404759",straw:"#be9b69"},jp=new Set(["maple","side","edge","recess","board","drawer"]),KM=new Set([...Object.keys($p),"plum","plumEdge","denim","pale","linen","ochre","rose","tweed"]);Object.assign(Kp,{ochre:"#e3b547",rose:"#c6937e",tweed:"#94999a",paper:"#efebd9",binding:"#93674d",sole:"#b5ac96"});function $M(i){let t=new ue({color:Kp[i]||$p[i]||i,roughness:i==="silver"?.42:.84,metalness:i==="silver"?.4:.03,...i==="warm"?{emissive:16758099,emissiveIntensity:.78}:{},...jp.has(i)?{map:ta,roughness:.61}:KM.has(i)?{map:vp,roughness:.96}:{}});return t.name=i,t}var Au=new Map;function ki(i,t,e,n=0,s=0,r=0){Au.has(e)||Au.set(e,$M(e));let o=new Lt(t,Au.get(e));return o.position.set(n,s,r),i.add(o),o}function wi(i,t,e,n,s=0){let r=new $t;return r.position.set(t,e,n),r.rotation.y=s,i.add(r),r}function Dn(i,t,e,n,s,r,o,a){let c=ki(i,ZM,a,t,e,n);return c.scale.set(s,r,o),c}function Ti(i,t,e,n,s,r=7){let o=aa(...e).sub(aa(...t)),a=ki(i,new We(n,n,o.length(),r),s);return a.position.copy(aa(...t)).addScaledVector(o,.5),a.quaternion.setFromUnitVectors(JM,o.normalize()),a}function ca(i,t,e,n,s,r,o){return ki(i,new We(s,s*.96,r,12),o,t,e,n)}function Ps(i,t,e,n,s=14){let r=new He(t.map(o=>aa(...o)));return ki(i,new nn(r,s,e,5,!1),n)}function Qp(i,t,e,n,s,r,o,a){let c=ki(i,new $n(1,16,10),a,t,e,n);return c.scale.set(s,r,o),c}function ss(i,t,e,n,s,r,o,a,c){let l=new pn,h=-s/2,u=-r/2,f=s/2,d=r/2;l.moveTo(h+a,u),l.lineTo(f-a,u),l.quadraticCurveTo(f,u,f,u+a),l.lineTo(f,d-a),l.quadraticCurveTo(f,d,f-a,d),l.lineTo(h+a,d),l.quadraticCurveTo(h,d,h,d-a),l.lineTo(h,u+a),l.quadraticCurveTo(h,u,h+a,u);let p=Math.min(.012,a*.22,o*.15),_=new Gn(l,{depth:o-2*p,bevelEnabled:!0,bevelSize:p,bevelThickness:p,bevelSegments:1,curveSegments:3});return _.translate(0,0,-o/2+p),ki(i,_,c,t,e,n)}function Zp(i,t){let e=new pn;e.moveTo(-.315,.02),e.lineTo(.29,.02),e.lineTo(.29,.82),e.quadraticCurveTo(.29,1.12,.04,1.39),e.lineTo(.04,2.1),e.lineTo(-.315,2.1),e.closePath();let n=new Gn(e,{depth:.024,bevelEnabled:!0,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:9});n.rotateY(-Math.PI/2),ki(i,n,"side",t+.0135)}var jM=new ue({name:"Brushed cabinet pulls",color:12106937,metalness:.67,roughness:.32});function Iu(i,t,e,n,s,r,o){let a=wi(i,t,e,n,o),c=t<0?1:-1;ss(a,c*s/2,0,0,s,r,.022,.005,"maple");for(let d of[-r*.31,r*.31])Dn(a,c*.032,d,-.014,.048,.025,.009,"silver"),Ti(a,[c*.012,d-.018,-.021],[c*.012,d+.018,-.021],.006,"silver");let l=c*(s-.047),h=-r*.32,u=new He([[-.055,.01],[-.054,.022],[-.047,.034],[-.033,.038],[.032,.038],[.047,.035],[.054,.025],[.055,.01]].map(([d,p])=>new D(0,d,p))),f=new Lt(new nn(u,24,.0067,10,!1),jM);return f.position.set(l,h,0),f.scale.x=1.28,a.add(f),a}function QM(i,t,e,n,s,r,o,a="silver"){let c=[[0,0],[s*.9,0],[s,.012],[s,r*.7],[s*.88,r*.78],[s*.48,r*.84],[s*.47,r*.92],[0,r*.92]];ki(i,new Fi(c.map(([l,h])=>new rt(l,h)),16),o,t,e,n),ca(i,t,e+r*.96,n,s*.52,r*.1,a)}function tv(i,t,e,n,s,r,o,a,c=0){let l=wi(i,t,e,n);l.rotation.z=c,Dn(l,0,r/2,0,s-.004,r-.005,o-.009,"paper");for(let h of[-1,1])Dn(l,h*s/2,r/2,0,.003,r,o,a);ss(l,0,r/2,o/2,s,r,.006,.002,a);for(let h of[.21,.76,.8])Dn(l,0,r*h,o/2+.004,s*.6,.0014,.001,"linen")}function ev(i,t){let e=wi(i,t?.015:0,2.12,-.1,t?-.04:.045),n=t?.85:.82,s=t?.285:.38,r=.38,o=t?"charcoal":"pale",a=t?"black":"graphite";ss(e,0,.016+s/2,0,n,s,r,.045,o);for(let c=0;c<10;c++){let l=-n*.41+c*n*.091;ss(e,l,.02+s*.35,r/2+.004,.012,s*.48,.009,.005,o),ss(e,l,.02+s*.8,r/2+.004,.012,s*.29,.009,.005,o),Dn(e,l,s+.023,0,.012,.007,r*.77,o)}Dn(e,0,.016+s*.58,r/2+.009,n-.015,.023,.013,a);for(let c of[-n/2,n/2]){Dn(e,c,.016+s*.58,0,.016,.023,r,a);for(let l of[-.12,.12])ca(e,c*.85,.012,l,.028,.028,"black")}ss(e,0,.016+s*.43,r/2+.015,.16,.023,.014,.006,a);for(let c of[-.22,.22])Dn(e,c,.016+s*.57,r/2+.022,.025,.035,.009,"silver"),Dn(e,c,.016+s*.56,r/2+.028,.014,.015,.005,a);for(let c of[-.091,.091])Ti(e,[c,s+.022,-.09],[c,s+.039,-.09],.006,"silver");if(Ti(e,[-.091,s+.039,-.09],[.091,s+.039,-.09],.0085,a),!t){let c=wi(e,-.012,s+.09,0,-.065);ss(c,0,0,0,.88,.115,.38,.05,"plum");for(let l of[-.21,.21])Dn(c,l,.068,0,.025,.009,.36,"plumEdge"),Ps(c,[[l,.06,.18],[l*.94,-.045,.214],[l*.8,-.162,.228],[l*.66,-.21,.215]],.011,"plumEdge");Ti(c,[-.139,-.21,.215],[.139,-.21,.215],.011,"plumEdge"),Ps(c,[[-.37,.041,.18],[-.2,.05,.204],[0,.044,.204],[.19,.057,.202],[.376,.022,.181]],.003,"plumEdge");for(let l of[-1,1])Qp(c,l*.37,.012,-.025,.078,.057,.14,"plum")}}var Ru={group:wi,box:Dn,rod:Ti,can:ca,cable:Ps,oval:Qp,roundBlock:ss,woodDoor:Iu,bottle:QM,book:tv,mesh:ki,foldedCloth:t0,clothVolume:ir,garment:e0};function nv(i,t){Dn(i,0,(.037+2.1)/2,-.296,.91,2.063,.024,"recess");let o=new Vn(.91,2.063,28,84),a=o.getAttribute("position"),c=o.getAttribute("uv"),l=[],h=t?[.765,1.4,2.1]:[.765,1.12,1.4,2.1];for(let d=0;d<a.count;d++){let p=a.getX(d),_=a.getY(d)+2.063/2+.037,m=Math.max(0,.91/2-Math.abs(p)),g=h.find(x=>x>=_)??2.1,y=Math.max(.037,...h.filter(x=>x<_)),v=.18*Math.exp(-m/.065),M=.36*Math.exp(-(g-_)/.1),b=.1*Math.exp(-(_-y)/.037),S=(_<.765?.71:1)*(1-v)*(1-M)*(1-b);l.push(S,S,S),c.setXY(d,(p+.91/2)*1.15,_*.69)}o.setAttribute("color",new mt(l,3));let u=new ue({name:"Maple cabinet back",map:ta,color:12099712,roughness:.75,vertexColors:!0}),f=new Lt(o,u);f.position.set(0,(.037+2.1)/2,-.283),i.add(f)}function Jp(i,t){let e=wi(i,t?-1.074:1.237,0,t?-2.495:-1.413,t?0:-Math.PI/2);Zp(e,-.465),Zp(e,.465),nv(e,t),ss(e,0,.765,0,.92,.04,.57,.012,"maple"),Dn(e,0,.689,.236,.915,.125,.053,"drawer"),Dn(e,0,.766,.292,.91,.033,.014,"edge");for(let n of t?[1.4,2.1]:[1.12,1.4,2.1])Dn(e,0,n,-.13,.923,.025,.345,"maple"),Dn(e,0,n,.044,.925,.026,.007,"edge");t?(Yp(e,Ru),qp(i,Ru)):(Iu(e,-.456,1.747,.052,.449,.67,0),Iu(e,.456,1.747,.052,.449,.67,0),kp(e,i,Ru)),ev(e,t)}function ir(i,t,e,n=0,s=1){let r=[],o=[],a=[],l=Math.abs(t.at(-1)[0]-t[0][0]);t.forEach(([f,d,p,_,m],g)=>{let y=g/(t.length-1);for(let v=0;v<24;v++){let M=2*Math.PI*v/24,b=Math.cos(M),S=Math.sin(M),x=.27*Math.sin(b*12+n+y*.9)+.13*Math.cos(M*3-n),E=g===t.length-1?s*Math.min(.021,l*.035)*Math.sin(3*M+n):0;if(r.push(d+b*p*(1+.035*Math.sin(n+2*M)),f+E,m+S*_*(1+x)+Math.min(_*.27,.006)*Math.sin(14*b+n+y)),a.push(v/24*2,y*l*2.4),g>0){let L=(g-1)*24+v,R=(g-1)*24+(v+1)%24,A=g*24+v,C=g*24+(v+1)%24;o.push(L,R,A,R,C,A)}}});let h=(t.length-1)*24;for(let f=1;f<23;f++)o.push(0,f+1,f,h,h+f,h+f+1);let u=new ne;u.setAttribute("position",new mt(r,3)),u.setAttribute("uv",new mt(a,2)),u.setIndex(o),u.computeVertexNormals(),ki(i,u,e)}function t0(i,t,e,n,s,r,o,a,c){let l=wi(i,t,e,n,o),u=a==="tweed"||a==="ochre"?[.12,.32,.45,.5,.52]:[.46,.48,.5,.51,.46],f=[0,.1,.37,.71,1].map((d,p)=>[-d*r,.022*Math.sin(d*2+c),s*u[p],.017+.015*d,.017*d*Math.sin(c)]);if(ir(l,f,a,c),a==="tweed"||a==="rose")for(let d of[-1,1]){let p=f.map(([_,m,g,y,v])=>[m+d*g*.76,_,v+y*.78]);Ps(l,p,.0018,a==="tweed"?"white":"linen",14)}}function e0(i,t,e,n,s){if(n==="trousers"){ir(i,[[0,0,.126,.041,0],[-.08*e,.004,.136,.049,0],[-.16*e,0,.139,.048,.006],[-.235*e,.002,.131,.043,.005]],t,s,0);for(let l of[-1,1]){let h=l*.016*Math.sin(s+1);ir(i,[[-.205*e,l*.063,.062,.026,0],[-.42*e,l*.071,.063,.036,.005],[-.66*e,l*.066+h,.056,.031,-.011],[-.83*e,l*.073+h,.054,.025,.014],[-e,l*.083+h,.048,.022,.003]],t,s+l*1.2)}return}if(n==="towel"){t0(i,0,0,0,.293,e,0,t,s);return}let r=n==="tee",o=r?.149:.154,a=[[0,0,.047,.024,0],[-.047*e,.002,o*.78,.035,0],[-.12*e,0,o,.05,.003],[-.32*e,-.004,.148,.057,0],[-.53*e,.003,.131,.045,-.004],[-.77*e,.008,.136,.053,.006],[-e,.01,.144,.047,.012]];ir(i,a,t,s);for(let l of[-1,1]){let h=e*(r?.37:.84),u=r?.065:.015;ir(i,[[-.065*e,l*(o-.029),.042,.035,.006],[-.16*e,l*o,.052,.041,.006],[-h*.68,l*(o+.024),.045,.042,.016],[-h*.84,l*(o+u),.033,.035,.035],[-h,l*(o+u-.009),r?.039:.028,.027,.045]],t,s+.9*l)}let c=t==="cotton"?"linen":t==="iron"?"graphite":t;if(Ps(i,[[-.06,-.019,.026],[-.039,-.044,.038],[0,-.06,.039],[.041,-.044,.038],[.058,-.019,.027]],.005,c),!r){Ps(i,[[.001,-.06,.04],[.002,-.17*e,.059],[-.004,-.5*e,.054],[.012,-.76*e,.061],[.015,-.99*e,.058]],.0025,c);for(let l of[-1,1])Ps(i,[[l*.102,-e*.63,.043],[l*.087,-e*.7,.057],[l*.083,-e*.76,.062]],.0031,c)}}function iv(i){let t=wi(i,-.101,0,-2.51),e=.013,n=.488;for(let o of[-n,n]){Ti(t,[o,.04,0],[o,2,0],e+.004,"charcoal"),Ti(t,[o,.055,-.18],[o,.055,.18],e,"charcoal");for(let a of[-.15,.15])ca(t,o,.026,a,.025,.04,"black");ca(t,o,2.008,0,.025,.031,"graphite")}for(let o of[1.944,.995])Ti(t,[-n,o,0],[n,o,0],e,"graphite",10);Ti(t,[-n,.105,0],[n,.105,0],e*.85,"charcoal"),[[["iron",.87],["ink",.67],["cotton",.58],["iron",.75],["navy",.7],["straw",.49],["grey",.58]],[["iron",.81],["olive",.72],["beige",.76],["ink",.7],["cotton",.65],["pale",.6],["navy",.71]]].forEach((o,a)=>{let c=a===0?1.944:.995;o.forEach(([l,h],u)=>{let f=-.392+u*.129,d=(u%3-1)*.036,p=.82+Math.sin(u*3.42+a)*.23,_=wi(t,f,c,d,p);Ti(_,[0,.017,-.018],[0,-.062,.004],.004,"silver",5);for(let y of[-1,1])Ti(_,[0,-.059,.004],[y*.151,-.12,.004],.0045,u%2?"graphite":"silver",5);let m=wi(t,f,c-.077,d,p);m.rotation.z=.06*Math.sin(u*5+a);let g=(a?["trousers","trousers","trousers","coat","tee","tee","coat"]:["coat","tee","tee","coat","coat","towel","towel"])[u];e0(m,l,h,g,u+a)})});let r=wi(i,-.55,0,-2.1,-.29);ir(r,[[.344,.01,.117,.048,0],[.315,.012,.137,.057,.003],[.224,.002,.157,.076,.009],[.127,-.008,.151,.075,0],[.035,-.003,.126,.06,.007]],"moss",.6,.23);for(let o of[-.036,.04])Ps(r,[[-.078,.333,o],[-.073,.402,o],[-.038,.452,o],[.014,.461,o],[.064,.418,o],[.077,.34,o]],.0067,"olive",18)}function Cu(i,t){i.updateMatrixWorld(!0);let e=new Map,n=[];i.traverse(r=>{if(r.isLight){let p=r.clone();r.getWorldPosition(p.position),n.push(p);return}if(!r.isMesh)return;let o=r.geometry.clone();o.applyMatrix4(r.matrixWorld),e.has(r.material)||e.set(r.material,{p:[],n:[],uv:[],indices:[],colors:[]});let a=e.get(r.material);if(r.material.vertexColors){let p=o.getAttribute("color");for(let _=0;_<p.count;_++)a.colors.push(p.getX(_),p.getY(_),p.getZ(_))}let c=a.p.length/3,l=o.getIndex(),h=l?l.count:o.getAttribute("position").count;for(let p=0;p<h;p++)a.indices.push(c+(l?l.getX(p):p));for(let[p,_]of[["p","position"],["n","normal"]]){let m=o.getAttribute(_).array;for(let g=0;g<m.length;g++)a[p].push(m[g])}let u=o.getAttribute("position"),f=o.getAttribute("normal"),d=o.getAttribute("uv");for(let p=0;p<u.count;p++)if(jp.has(r.material.name)||!d){let _=Math.abs(f.getX(p)),m=Math.abs(f.getY(p)),g=Math.abs(f.getZ(p)),y=u.getX(p),v=u.getY(p),M=u.getZ(p);m>_&&m>g?a.uv.push(y*1.24,M*.86):r.material.name==="drawer"?a.uv.push(v*1.84,(_>g?M:y)*.78):a.uv.push((_>g?M:y)*1.84,v*.78)}else a.uv.push(d.getX(p),d.getY(p));o.dispose()});let s=new $t;s.name=t;for(let[r,{p:o,n:a,uv:c,indices:l,colors:h}]of e){let u=new ne;u.setAttribute("position",new mt(o,3)),u.setAttribute("normal",new mt(a,3)),u.setAttribute("uv",new mt(c,2)),h.length&&u.setAttribute("color",new mt(h,3)),u.setIndex(l),u.computeBoundingSphere();let f=new Lt(u,r);f.castShadow=!0,f.receiveShadow=!0,s.add(f)}for(let r of n)s.add(r);return s}function n0(){let i=new $t,t=new $t,e=new $t;Jp(i,!0),Jp(t,!1),iv(e);let n=new $t;return n.name="Study desks and laundry",n.add(Cu(i,"Open desk at the rear wall"),Cu(t,"Desk beside the blue bed"),Cu(e,"Clothes rack")),n}mn();mn();var la=class i extends Lt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=e.color!==void 0?new Kt(e.color):new Kt(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new On,u=new D,f=new D,d=new D,p=new he,_=new D(0,0,-1),m=new Le,g=new D,y=new D,v=new Le,M=new he,b=new zn(r,o,{samples:l,type:Qn}),S=new li({name:c.name!==void 0?c.name:"unspecified",uniforms:hl.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=b.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(x,E,L){let R=this.getReflectionCamera(L);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),p.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(p),g.subVectors(f,d),g.dot(u)>0===!0&&this.forceUpdate===!1)return;g.reflect(u).negate(),g.add(f),p.extractRotation(L.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(d),y.subVectors(f,_),y.reflect(u).negate(),y.add(f),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(u),R.lookAt(y),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,f),h.applyMatrix4(R.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=R.projectionMatrix;R.isOrthographicCamera?(v.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],v.z=-L.far,v.w=1):(v.x=(Math.sign(m.x)+C.elements[8])/C.elements[0],v.y=(Math.sign(m.y)+C.elements[9])/C.elements[5],v.z=-1,v.w=(1+C.elements[10])/C.elements[14]),m.multiplyScalar(2/m.dot(v)),C.elements[2]=m.x,C.elements[6]=m.y,R.isOrthographicCamera?(C.elements[10]=m.z-a,C.elements[14]=m.w-1):(C.elements[10]=m.z+1-a,C.elements[14]=m.w),n.visible=!1;let U=x.getRenderTarget(),P=x.xr.enabled,B=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(b),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(E,R),x.xr.enabled=P,x.shadowMap.autoUpdate=B,x.setRenderTarget(U);let H=L.viewport;H!==void 0&&x.state.viewport(H),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let E=this._reflectionCameras.get(x);return E===void 0&&(E=x.clone(),this._reflectionCameras.set(x,E)),E}}};la.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ai=-.46,ln=1.56,Pu=1.62,ii=3.72,Zr=2.68,sv=new ze(1,1,1),Ls=(i,t,e)=>new D(i,t,e),rv=Ls(0,1,0),de=(i,t=.75,e=0)=>new ue({color:i,roughness:t,metalness:e}),vt={plaster:de("#968c7e"),soffit:de("#d9d7cc"),concrete:de("#8c8e88"),tile:[de("#c7c8c4",.55),de("#cdceca",.54),de("#c9ccca",.53)],mortar:de("#818381"),trim:de("#aeb3ae"),granite:de("#e9ebea",.25),ceramic:de("#f4f1e6",.19),drain:de("#a8afaf",.27,.64),chrome:de("#c1c6c3",.27,.64),cavity:de("#333936",.74),gasket:de("#575852",.81),pipe:de("#b9b8a8"),rail:de("#424644",.5,.48),slat:de("#967c63"),warm:de("#e5d69f"),cotton:de("#ddd9c7"),greyTowel:de("#b4b3ac"),dark:de("#494954"),green:de("#bfceb0",.35),indigo:de("#515f8d"),ice:de("#adbfbe",.33),basin:de("#d6d0b5",.39),storage:de("#a6aaa7",.46),crate:de("#bea477"),terracotta:de("#a28d7d"),blush:de("#c2939f"),basinInside:de("#f1eee0",.18),bottleCap:de("#dce4d5",.4),paper:de("#e2ddc9",.72),pink:de("#b8888c",.49),wireBlue:de("#54889d",.46,.15),enamel:de("#e8e6dd",.47),capGreen:de("#9bcbaa",.25),tubeBlue:de("#99aaba",.52)};vt.basinInside.vertexColors=!0;Sn(vt.plaster,"plaster",7,5,.26);Sn(vt.granite,"granite",3.5,3.5,.24);Sn(vt.chrome,"brushed",1.5,2,.2);for(let i of vt.tile)Sn(i,"outdoorTile",1,1,.23);for(let i of[vt.greyTowel,vt.cotton,vt.dark,vt.warm])Sn(i,"woven",3,7,.32),i.side=Re;function Wn(i,t,e,n=0,s=0,r=0){let o=new Lt(t,e);return o.position.set(n,s,r),o.receiveShadow=!0,o.castShadow=!0,i.add(o),o}function Ue(i,t,e,n,s,r,o,a){if(t===vt.granite){let l=new ze(r,o,a),h=l.attributes.uv,u=l.attributes.position,f=l.attributes.normal;for(let d=0;d<h.count;d++){let p=Math.abs(f.getX(d))>.8?u.getZ(d)+s:u.getX(d)+e,_=Math.abs(f.getY(d))>.8?u.getZ(d)+s:u.getY(d)+n;h.setXY(d,p,_)}return Wn(i,l,t,e,n,s)}let c=Wn(i,sv,t,e,n,s);return c.scale.set(r,o,a),c}function Yn(i,t,e,n,s,r=9){let o=Ls(...n).sub(Ls(...e)),a=Ls(...e).addScaledVector(o,.5),c=Wn(i,new We(s,s,o.length(),r),t);return c.position.copy(a),c.quaternion.setFromUnitVectors(rv,o.normalize()),c}function si(i,t,e,n,s,r,o=1,a=1,c=36){let l=new Fi(r.map(([u,f])=>new rt(u,f)),c),h=Wn(i,l,t,e,n,s);return h.scale.set(o,1,a),h}function ha(i,t,e,n,s=14){let r=new He(e.map(o=>Ls(...o)));return Wn(i,new nn(r,s,n,7,!1),t)}function wl(i,t,e,n,s,r,o,a,c){return Wn(i,new As(r,o,a,2,c),t,e,n,s)}function ua(i,t,e=0,n=0,s=0){let r=new $t;return r.name=t,r.position.set(e,n,s),i.add(r),r}function ov(i,t,e){let n=ln-Ai,s=ii-Pu,r=(Ai+ln)/2,o=(Pu+ii)/2;Ue(i,vt.mortar,r,-.076,o,n+.045,.102,s);let a=.49;for(let u=0;u<Math.ceil(n/a);u++)for(let f=0;f<Math.ceil(s/a);f++){let d=Ai+u*a,p=Math.min(d+a,ln),_=Pu+f*a,m=Math.min(_+a,ii);Ue(i,vt.tile[(u*5+f*7)%3],(d+p)/2,-.022,(_+m)/2,p-d-.003,.016,m-_-.003)}Ue(t,vt.plaster,ln+.031,Zr/2,o,.062,Zr,s),Ue(t,vt.concrete,ln-.007,.035,o,.014,.092,s),Ue(e,vt.soffit,r,Zr+.033,o,n+.07,.066,s+.025),Ue(e,vt.plaster,r,Zr-.085,ii-.09,n,.17,.2);let c=1.69,l=.935;Ue(t,vt.gasket,ln-.006,1.443,2.71,.012,l+.009,c+.009);let h=new la(new Vn(c,l),{color:14146518,textureWidth:512,textureHeight:384,clipBias:.002,multisample:0});h.name="Mirror",h.rotation.y=-Math.PI/2,h.position.set(ln-.016,1.443,2.71),t.add(h);for(let u of[2.71-c/2,2.71+c/2])Ue(t,vt.trim,ln-.013,1.443,u,.006,l,.003);for(let u of[1.04,1.846])for(let f of[1.91,3.51])Yn(t,vt.gasket,[ln-.017,u,f],[ln-.022,u,f],.009,18),Yn(t,vt.drain,[ln-.022,u,f],[ln-.024,u,f],.006,18)}function av(i,t,e,n){si(i,vt.ceramic,t,e,n,[[.12,-.153],[.34,-.149],[.65,-.122],[.91,-.065],[1.028,-.002],[1.047,.005],[1.052,.01],[1.043,.015],[1.012,.018],[.985,.015]],.142,.211,72);let a=[],c=[],l=[],h=[];function u(S,x){let E=-.137+.152*Math.pow(x/.985,2.1);a.push(.142*x*Math.cos(S),E,.211*x*Math.sin(S)),c.push(S/(Math.PI*2)+.5,x);let L=.8+.2*x*x;return l.push(L,L,L*.995),a.length/3-1}let f=.105,d=.795,p=.867,_=[-Math.PI,-f,f,Math.PI],m=[.12,d,p,.985];for(let S=0;S<3;S++)for(let x=0;x<3;x++){if(S===1&&x===1)continue;let E=S===1?8:34,L=x===0?10:x===1?4:5,R=a.length/3;for(let A=0;A<=L;A++)for(let C=0;C<=E;C++)if(u(qt.lerp(_[S],_[S+1],C/E),qt.lerp(m[x],m[x+1],A/L)),C<E&&A<L){let U=R+A*(E+1)+C,P=U+1,B=U+E+1;h.push(U,P,B,P,B+1,B)}}let g=(d+p)/2,y=(p-d)/2,v=[];for(let S=0;S<40;S++){let x=Math.PI*2*S/40,E=Math.cos(x),L=Math.sin(x),R=1/Math.max(Math.abs(E),Math.abs(L)),A=u(f*E*R,g+y*L*R),C=u(f*.84*E,g+y*.65*L);v.push([A,C])}for(let S=0;S<v.length;S++){let[x,E]=v[S],[L,R]=v[(S+1)%v.length];h.push(x,L,E,E,L,R)}let M=new ne;M.setAttribute("position",new mt(a,3)),M.setAttribute("color",new mt(l,3)),M.setAttribute("uv",new mt(c,2)),M.setIndex(h),M.computeVertexNormals(),Wn(i,M,vt.basinInside,t,e,n).name="Undermount oval washbasin",Wn(i,new $n(1,16,9),vt.cavity,t+.142*g+.006,e-.031,n).scale.set(.0055,.014,.021),si(i,vt.drain,t,e-.136,n,[[.015,0],[.019,.001],[.021,.003],[.02,.005],[.015,.005]],1,1,36),si(i,vt.cavity,t,e-.135,n,[[.015,0],[0,0]],1,1,24);for(let S of[-.006,.006])Yn(i,vt.drain,[t-.012,e-.132,n+S],[t+.012,e-.132,n+S],.0014,6)}function cv(i,t,e,n){let s=ua(i,"Single-lever basin mixer",t,e,n);si(s,vt.chrome,0,0,0,[[.026,0],[.027,.004],[.026,.008],[.019,.012],[.018,.115],[.016,.122],[0,.122]],1,1,32);let r=wl(s,vt.chrome,-.049,.094,0,.115,.024,.037,.006);r.rotation.z=.095,Yn(s,vt.gasket,[-.097,.083,0],[-.097,.077,0],.01,16),Yn(s,vt.drain,[-.097,.077,0],[-.097,.075,0],.0075,16),Yn(s,vt.chrome,[0,.116,0],[0,.128,0],.012,22),wl(s,vt.chrome,-.018,.13,0,.067,.009,.024,.004).rotation.z=.066}function lv(i,t,e,n){let s=ua(i,"Handled mint detergent jug",t,e,n),r=new pn;r.moveTo(-.073,.015),r.quadraticCurveTo(-.076,.001,-.06,0),r.lineTo(.063,0),r.quadraticCurveTo(.077,0,.077,.016),r.lineTo(.077,.146),r.quadraticCurveTo(.077,.166,.049,.185),r.lineTo(-.011,.215),r.lineTo(-.047,.215),r.quadraticCurveTo(-.074,.176,-.074,.15),r.closePath();let o=new Ui;o.moveTo(.028,.069),o.quadraticCurveTo(.031,.056,.05,.063),o.quadraticCurveTo(.061,.066,.061,.078),o.lineTo(.061,.145),o.quadraticCurveTo(.06,.171,.04,.161),o.quadraticCurveTo(.026,.154,.026,.144),o.closePath(),r.holes.push(o);let a=new Gn(r,{depth:.066,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.003,bevelThickness:.005,curveSegments:10});a.rotateY(-Math.PI/2),Wn(s,a,vt.green,.033,0,0),si(s,vt.capGreen,0,.211,-.03,[[.019,0],[.022,.002],[.023,.017],[.02,.027],[.014,.032],[0,.033]],1,1,28),wl(s,vt.paper,-.039,.098,-.026,.002,.09,.046,9e-4)}function i0(i,t,e,n,s,r,o){si(i,vt.enamel,t,e,n,[[.014,0],[.014,.012],[.013,.017]],1,1,20),si(i,s,t,e,n,[[.012,.013],[.017,.021],[.021,o*.5],[.024,o-.006],[.024,o-.002],[0,o]],.57,1,26),wl(i,r,t-.0115,e+o*.48,n,.002,.027,.023,8e-4),Ue(i,s,t,e+o,n,.013,.003,.049)}function hv(i,t,e,n){let s=[],r=[],o=[];for(let h=0;h<=10;h++)for(let u=0;u<=21;u++){let f=u/21,d=h/10,p=Math.sin(f*15+d*2.8);if(s.push((f-.5)*.128+.012*Math.sin(d*5),.006+.012*(1+p)*Math.sin(Math.PI*d)+.003*d,(d-.5)*.068+.011*Math.sin(f*8)),r.push(f,d),u<21&&h<10){let _=h*22+u;o.push(_,_+21+1,_+1,_+1,_+21+1,_+21+2)}}let l=new ne;l.setAttribute("position",new mt(s,3)),l.setAttribute("uv",new mt(r,2)),l.setIndex(o),l.computeVertexNormals(),Wn(i,l,vt.cotton,t,e,n).name="Counter wiping cloth"}function uv(i){let o=new pn;o.moveTo(-.842,-.271),o.lineTo(.842,-.271),o.lineTo(.842,.271),o.lineTo(-.842,.271),o.closePath();let a=new Ui;a.absellipse(3.115-2.745,1.265-1.283,.202,.137,0,Math.PI*2,!0,0),o.holes.push(a);let c=new Gn(o,{depth:.036,bevelEnabled:!1,curveSegments:26});c.applyMatrix4(new he().makeBasis(Ls(0,0,1),Ls(1,0,0),Ls(0,1,0))),Wn(i,c,vt.granite,1.283,.865-.036,2.745),Ue(i,vt.granite,1.029,.865-.089,2.745,.029,.167,1.681),Ue(i,vt.granite,1.539,.865+.056,2.745,.024,.124,1.682);for(let f of[2.745-.824,2.745+.824])Ue(i,vt.granite,1.283,.865-.087,f,.535,.167,.031),Yn(i,vt.chrome,[1.47,.865-.075,f],[1.5,.865-.28,f],.01);let l=.865-.044;av(i,1.265,l,3.115),cv(i,1.468,.865,3.115),ha(i,vt.pipe,[[1.265,l-.14,3.115],[1.265,.51,3.115],[1.313,.45,3.115],[1.39,.49,3.115],[1.411,.55,3.115],[1.55,.55,3.115]],.021),lv(i,1.421,.865,2.345),si(i,vt.indigo,1.459,.865,2.815,[[0,0],[.027,0],[.032,.016],[.028,.141],[.022,.186],[.021,.199],[0,.199]],.9,1,28),si(i,vt.indigo,1.459,.865+.199,2.815,[[.022,0],[.022,.007],[.019,.009],[0,.009]],.9,1,28),i0(i,1.39,.865,2.668,vt.enamel,vt.ice,.125),i0(i,1.372,.865,2.727,vt.tubeBlue,vt.enamel,.115),hv(i,1.447,.865,3.462);for(let[f,d,p]of[[2.515,vt.cotton,.3],[2.533,vt.pink,-.2]]){Yn(i,d,[1.375,.865+.015,f],[1.349,.865+.13,f+p*.08],.0038);let _=Wn(i,new $n(1,10,7),d,1.345,.865+.144,f+p*.09);_.scale.set(.006,.017,.004),_.rotation.z=.2}si(i,vt.chrome,1.375,.865,2.523,[[0,0],[.025,0],[.03,.084],[.028,.087],[.026,.085],[.022,.006],[0,.006]],1,1,28);let h=.773;for(let f of[.17,.467])Ue(i,vt.storage,h,f,1.965,.433,.273,.444),Ue(i,vt.trim,h,f+.137,1.965,.455,.018,.458),Ue(i,vt.concrete,h-.219,f+.068,1.965,.005,.015,.111);Ue(i,vt.crate,h,.623,1.965,.456,.033,.461),si(i,vt.basin,h,.639,1.971,[[0,0],[.145,0],[.182,.06],[.221,.171],[.229,.177],[.233,.185],[.22,.19],[.209,.18],[.171,.066],[.137,.02],[0,.02]],.95,1.03,36);let u=new $n(1,9,6);for(let[f,d,p,_,m]of[[h-.029,1.937,.48,.11,vt.greyTowel],[h+.041,2.002,-.44,.092,vt.dark]]){let g=Wn(i,u,m,f,.696,d);g.scale.set(_,.037,_*.56),g.rotation.y=p}si(i,vt.terracotta,1.26,.01,2.39,[[0,0],[.1,0],[.124,.19],[.13,.195],[.13,.207],[.12,.207],[.094,.015],[0,.015]],1,1,22)}function s0(i,t,e,n,s,r,o,a,c=0){let l=[],h=[],u=[];for(let m=0;m<2;m++)for(let g=0;g<=14;g++)for(let y=0;y<=40;y++){let v=y/40,M=g/14,b=v*a*2*Math.PI+c,S=n-M*(o-(m?.06:0))+.024*Math.cos(2*Math.PI*v)*M+.009*Math.sin(b)*M,x=e+(v-.5)*r*(.83+.17*M)+.01*Math.sin(M*3+c),E=s+.014*Math.sin(b+.22*Math.sin(M*6+v*2))*(.55+M)+.012*(m?1:-1)+M*.013;if(l.push(x,S,E),h.push(v,1-M),y<40&&g<14){let L=m*615+g*41+y,R=L+1,A=L+40+1;m?u.push(L,A,R,R,A,A+1):u.push(L,R,A,R,A+1,A)}}for(let m=0;m<40;m++)u.push(m,m+615,m+1,m+1,m+615,m+615+1);let _=new ne;return _.setAttribute("position",new mt(l,3)),_.setAttribute("uv",new mt(h,2)),_.setIndex(u),_.computeVertexNormals(),Wn(i,_,t)}function o0(i,t,e,n,s,r){let o=[],a=[],c=[],l=[];for(let f=0;f<=s;f++)for(let d=0;d<=n;d++){let p=d/n,_=f/s,[m,g,y,v=1]=r(p,_,f);if(o.push(m,g,y),a.push(p,1-_),c.push(v,v,v),d<n&&f<s){let M=f*(n+1)+d,b=M+1,S=M+n+1;l.push(M,b,S,b,S+1,S)}}let h=new ne;h.setIndex(l),h.setAttribute("position",new mt(o,3)),h.setAttribute("uv",new mt(a,2)),h.setAttribute("color",new mt(c,3)),h.computeVertexNormals();let u=e.clone();return u.vertexColors=!0,Object.assign(Wn(i,h,u),{name:t})}function r0(i,t,e,n,s,r,o,a,c){let l=ua(i,c,t,0,e),h=2.155;ha(l,o,[[0,2.332,-.023],[0,2.354,-.016],[0,2.36,.002],[0,2.349,.018],[0,2.327,.017],[0,2.309,.004],[0,2.278,0]],.0025,20);let u=n/2+.013;ha(l,o,[[0,2.279,0],[-.026,2.256,0],[-u+.026,h+.032,0],[-u,h+.015,0],[-u+.007,h+.001,0],[-u+.033,h,0]],.0028,23),ha(l,o,[[0,2.279,0],[.026,2.256,0],[u-.026,h+.032,0],[u,h+.015,0],[u-.007,h+.001,0],[u-.033,h,0]],.0028,23),Yn(l,o,[-u+.032,h,0],[u-.032,h,0],.0028,7);let f=36,d=8,p=r===vt.cotton;o0(l,"Folded towel with woven end bands",r,36,2*f+d,(_,m,g)=>{let y,v,M=0,b=g>f+d;if(g<f)y=1-g/f,v=-.005;else if(b)y=(g-f-d)/f,v=.005;else{let P=Math.PI*(g-f)/d;y=0,v=-.005*Math.cos(P),M=.005*Math.sin(P)}let S=_*Math.PI*2*3.3+a,x=y*(b?1:.89),E=.011*Math.sin(S+y*.6)*y+.004*Math.sin(_*24+a)*y,L=(_-.5)*n*(1+.032*y)+.006*Math.sin(y*2+a)*y,R=h+M-s*x+(.012*Math.sin(_*5+a)+.008*Math.sin(S))*y,A=v*(1+2*y)+E+.004*Math.sin(S)*y,C=p?y>.95?.91:1:y>.8&&y<.85||y>.89&&y<.94?.81:1,U=1-.046*(.5+.5*Math.cos(_*18*Math.PI));return[L,R,A,C*(p?U:1)]})}function dv(i){let t=ua(i,"Ceiling suspended drying rail"),e=3.265,n=2.34;Yn(t,vt.chrome,[Ai+.102,n,e],[ln-.087,n,e],.013,24);for(let f of[Ai+.31,ln-.33])si(t,vt.chrome,f,Zr-.017,e,[[.01,0],[.026,.006],[.032,.01],[.032,.017]],1,1,24),Yn(t,vt.chrome,[f,n+.005,e],[f,Zr-.016,e],.008,14),Yn(t,vt.drain,[f-.013,n,e],[f+.013,n,e],.015,20);r0(t,.604,e,.354,.813,vt.cotton,vt.wireBlue,.58,"Blue hanger and ribbed ivory towel"),r0(t,.194,e,.392,.897,vt.greyTowel,vt.enamel,1.82,"White hanger and grey bath towel");let s=ua(i,"Slotted aluminium curtain track"),r=3.585,o=(Ai+ln)/2,a=ln-Ai-.1;Ue(s,vt.trim,o,2.503,r,a,.014,.027);for(let f of[-.0115,.0115])Ue(s,vt.trim,o,2.491,r+f,a,.015,.004),Ue(s,vt.chrome,o,2.485,r+f*.78,a,.003,.008);for(let f of[-1,1])Ue(s,vt.enamel,o+f*(a/2-.006),2.495,r,.012,.026,.031);let c=1.195,l=.41,h=2.432,u=8;for(let f=0;f<=u;f++){let d=c+l*(f/u-.5);Ue(s,vt.enamel,d,2.484,r,.015,.011,.008),ha(s,vt.enamel,[[d,2.484,r],[d,2.463,r],[d,2.435,r-.006],[d+.01,2.427,r-.006],[d+.012,2.444,r-.008]],.0027,12)}o0(s,"Gathered cream curtain",vt.warm,72,25,(f,d)=>{let p=f*Math.PI*2*u,_=c+(f-.5)*l*(1+.2*d)+.013*d,m=h-2.17*d-.008*(1-Math.cos(p))*(1-d)+.014*Math.sin(p*.5)*d,g=r-.006-.023*(1-Math.cos(p+.19*d*Math.sin(f*8)))-.015*d,y=d>.955?.91:1;return[_,m,g,y]})}function fv(i){let t=(Ai+ln)/2,e=ln-Ai;Ue(i,vt.concrete,t,.06,ii-.065,e+.015,.164,.145),Ue(i,vt.trim,t,.15,ii-.065,e+.028,.023,.158);for(let n of[.2,1.17])Yn(i,vt.rail,[Ai+.015,n,ii-.061],[ln-.02,n,ii-.061],n>1?.017:.008);for(let n=0;n<=16;n++){let s=Ai+.026+(e-.052)*n/16;Yn(i,vt.rail,[s,.161,ii-.061],[s,1.17,ii-.061],n===0||n===16?.012:.0065,7)}for(let n=0;n<6;n++)Ue(i,vt.slat,.955+.112*n,1.304,ii-.033,.035,2.284,.047);dv(i),s0(i,vt.dark,.18,1.17,ii-.068,.105,.34,2,.41),s0(i,vt.greyTowel,-.3,1.17,ii-.068,.15,.25,2,1.14)}function a0(){let i=new $t,t=new $t,e=new $t;return i.name="Balcony",t.name="Sink wall and mirror",e.name="Balcony roof",i.add(t,e),ov(i,t,e),uv(i),fv(i),{group:i,sinkWall:t,ceiling:e}}mn();var $e=-1.56,_n=-.46,Fe=1.62,Ae=3.72,Nn=2.62,{start:rs,end:os}=Ie,Jr=2.025,sr=-1.01,Kr=2.2,u0=new ze(1,1,1),pv=new We(1,1,1,16),mv=new $n(1,18,12),gv=new D(0,1,0),$r=(i,t,e)=>new D(i,t,e),Ye=(i,t=.66,e=0)=>new ue({color:i,roughness:t,metalness:e}),Ut={wall:Ye("#cac5b4"),joint:Ye("#aba99f"),wallTile:Ye("#e6e2d4",.37),floorJoint:Ye("#777b77"),floorTile:Ye("#acafaa",.57),base:Ye("#3e4140"),porcelain:Ye("#eeeee6",.25),inner:Ye("#d7d9cf",.23),water:Ye("#646b64",.2),chrome:Ye("#aaafab",.23,.63),steel:Ye("#767d78",.39,.46),white:Ye("#e4e5dd",.44),lightGray:Ye("#b5bab3"),black:Ye("#393d3d",.54),occlusion:Ye("#343937"),screen:Ye("#a4aea6",.38),plastic:Ye("#b7b2a0"),hook:Ye("#f5f1db",.44),ochre:Ye("#cfac5b"),bin:Ye("#a3a8a5",.52),roof:Ye("#d1d1c7",.65),vent:Ye("#c8bea0",.68)};Ut.screen.transparent=!0;Ut.screen.opacity=.91;function _v(){let t=new Uint8Array(36864),e=31383,n=()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296),s=Array.from({length:100},n);for(let o=0;o<96;o++)for(let a=0;a<96;a++){let c=a/96*10,l=o/96*10,h=Math.floor(c),u=Math.floor(l),f=c-h,d=l-u,p=f*f*(3-2*f),_=d*d*(3-2*d),m=(M,b)=>s[(u+b)%10*10+(h+M)%10],g=qt.lerp(qt.lerp(m(0,0),m(1,0),p),qt.lerp(m(0,1),m(1,1),p),_),y=Math.round(231+16*g+7*n()),v=4*(o*96+a);t.set([y,y,y,255],v)}let r=new Hn(t,96,96,bn);return r.wrapS=r.wrapT=fn,r.magFilter=Pe,r.minFilter=Ze,r.generateMipmaps=!0,r.needsUpdate=!0,r}Ut.floorTile.map=_v();function Gi(i,t,e,n,s,r){let o=new Lt(t,e);return o.position.set(n,s,r),o.castShadow=!0,o.receiveShadow=!0,i.add(o),o}function ke(i,t,e,n,s,r,o,a){let c=Gi(i,u0,t,e,n,s);return c.scale.set(r,o,a),c}function c0(i,t,e,n,s,r,o,a,c){return Gi(i,new As(r,o,a,3,c),t,e,n,s)}function Lu(i,t,e,n,s,r,o,a){let c=Gi(i,mv,t,e,n,s);return c.scale.set(r,o,a),c}function Un(i,t,e,n,s){let r=$r(...e),o=$r(...n).sub(r),a=r.addScaledVector(o,.5),c=Gi(i,pv,t,a.x,a.y,a.z);return c.scale.set(s,o.length(),s),c.quaternion.setFromUnitVectors(gv,o.normalize()),c}function Al(i,t,e,n){let s=new He(e.map(r=>$r(...r)));return Gi(i,new nn(s,36,n,8,!1),t,0,0,0)}function jr(i,t,e){if(!e.length)return;let n=new kn(u0,t,e.length),s=new we;e.forEach(([r,o,a,c,l,h,u],f)=>{s.position.set(r,o,a),s.scale.set(c,l,h),s.updateMatrix(),n.setMatrixAt(f,s.matrix),u!==void 0&&n.setColorAt(f,new Kt().setScalar(u))}),n.receiveShadow=!0,n.castShadow=!0,i.add(n)}function l0(i,t,e,n){let s=sr-.236,r=sr+.236,o=Kr-.346,a=Kr+.346;return t<=s||i>=r||n<=o||e>=a?[[i,t,e,n]]:[[i,Math.min(t,s),e,n],[Math.max(i,r),t,e,n],[Math.max(i,s),Math.min(t,r),e,Math.min(n,o)],[Math.max(i,s),Math.min(t,r),Math.max(e,a),n]].filter(([c,l,h,u])=>l>c&&u>h)}function xv(i){let t=(s,r,o,a)=>s.map(([c,l,h,u])=>[(c+l)/2,r,(h+u)/2,l-c,o,u-h,a]);jr(i,Ut.floorJoint,t(l0($e,_n,Fe,Ae),-.074,.105));let e=[],n=.365;for(let s=0;$e+s*n<_n;s++)for(let r=0;Fe+r*n<Ae;r++){let o=$e+s*n+.002,a=Math.min(_n,$e+(s+1)*n)-.002,c=Fe+r*n+.002,l=Math.min(Ae,Fe+(r+1)*n)-.002;a>o&&l>c&&e.push(...t(l0(o,a,c,l),-.024,.014,.89+(7*s+11*r)%9*.012))}jr(i,Ut.floorTile,e)}function h0(i,t){let e=t==="x",n=e?Fe:$e,s=e?Ae:_n;e?ke(i,Ut.joint,$e-.032,Nn/2,(n+s)/2,.064,Nn,s-n+.043):ke(i,Ut.joint,(n+s)/2,Nn/2,Ae+.032,s-n+.055,Nn,.064);let r=[];for(let o=0;n+o*.59<s;o++)for(let a=0;a*.42<Nn;a++){let c=n+o*.59+.0012,l=Math.min(s,n+(o+1)*.59)-.0012,h=a*.42+.0012,u=Math.min(Nn,(a+1)*.42)-.0012,f=l-c,d=u-h,p=(l+c)/2,_=(u+h)/2,m=.968+(3*o+a*5)%4*.009;f>0&&d>0&&r.push(e?[$e+.002,_,p,.008,d,f,m]:[p,_,Ae-.002,f,d,.008,m])}jr(i,Ut.wallTile,r),e?ke(i,Ut.base,$e+.009,.041,(n+s)/2,.018,.108,s-n):ke(i,Ut.base,(n+s)/2,.041,Ae-.009,s-n,.108,.018)}function yv(i){let t=(rs+os)/2,e=2.35,n=.084,s=new pn;s.moveTo(Fe,0),s.lineTo(rs,0),s.lineTo(rs,Jr),s.lineTo(os,Jr),s.lineTo(os,0),s.lineTo(Ae,0),s.lineTo(Ae,Nn),s.lineTo(Fe,Nn),s.closePath();let r=new Ui;r.absarc(t,e,n,0,2*Math.PI,!0),s.holes.push(r);let o=new Gn(s,{depth:.065,curveSegments:24,bevelEnabled:!1});o.applyMatrix4(new he().makeBasis($r(0,0,1),$r(0,1,0),$r(-1,0,0))),Gi(i,o,Ut.wall,_n+.031,0,0);for(let[u,f]of[[Fe,rs],[os,Ae]])ke(i,Ut.base,_n-.039,.041,(u+f)/2,.014,.108,f-u);for(let u of[_n+.036,_n-.039]){let f=Gi(i,new Mn(n+.004,.008,7,32),Ut.white,u,e,t);f.rotation.y=Math.PI/2;for(let d=-2;d<=2;d++){let p=d*.025,_=2*Math.sqrt(n*n-p*p);ke(i,Ut.lightGray,u,e+p,t,.017,.006,_).rotation.z=-.17}}for(let u of[rs,os])ke(i,Ut.black,_n,Jr/2,u,.085,Jr,.031);ke(i,Ut.black,_n,Jr,(rs+os)/2,.086,.037,os-rs+.034),ke(i,Ut.steel,_n,-.005,(rs+os)/2,.083,.018,os-rs);let a=new $t;a.name="Inward-opening bathroom door",a.position.set(Ie.hingeX,0,Ie.hingeZ),a.rotation.y=Ie.angle,i.add(a);let c=Ie.width,l=Jr-.038,h=.041;for(let u of[h/2,c-h/2])ke(a,Ut.black,0,l/2,u,.035,l,h);for(let u of[h/2,.658,l-h/2])ke(a,Ut.black,0,u,c/2,.037,h,c);ke(a,Ut.screen,0,(l+.66)/2,c/2,.013,l-.705,c-2*h),ke(a,Ut.occlusion,0,.343,c/2,.012,.587,c-2*h);for(let u=0;u<12;u++)ke(a,Ut.black,0,.083+.046*u,c/2,.026,.033,c-.077).rotation.z=-.33;for(let u of[-1,1])ke(a,Ut.black,u*.024,.977,c-.076,.021,.103,.035),Un(a,Ut.black,[u*.024,1,c-.075],[u*.061,1,c-.075],.008),Un(a,Ut.black,[u*.06,1,c-.075],[u*.06,1,c-.17],.009)}function Mv(i){let e=[],n=[],s=[[.245,.362,-.018,0,.16],[.245,.362,-.002,0,.16],[.239,.355,.011,0,.17],[.151,.297,.014,0,.29],[.119,.278,.019,-.001,.62],[.111,.265,.009,-.005,.79],[.103,.245,-.024,-.012,.85],[.084,.19,-.061,-.037,.89],[.06,.102,-.092,-.082,.96],[.041,.047,-.111,-.116,1],[.032,.033,-.116,-.12,1]];for(let _=0;_<s.length;_++){let[m,g,y,v,M]=s[_];for(let b=0;b<72;b++){let S=2*Math.PI*b/72,x=Math.cos(S),E=Math.sin(S);if(e.push(m*Math.sign(x)*Math.abs(x)**M,y,v+g*Math.sign(E)*Math.abs(E)**M),_+1<s.length){let L=_*72+b,R=_*72+(b+1)%72;n.push(L,L+72,R,R,L+72,R+72)}}}let r=new ne;r.setAttribute("position",new mt(e,3)),r.setIndex(n),r.computeVertexNormals(),Gi(i,r,Ut.porcelain,sr,0,Kr),Un(i,Ut.water,[sr,-.124,Kr-.12],[sr,-.114,Kr-.12],.036);let o=[];for(let _ of[-1,1])for(let m=0;m<11;m++)o.push([sr+_*.174,.016,Kr-.228+m*.045,.084,.006,.01]);jr(i,Ut.inner,o);let a=sr+.04,c=Fe+.12;c0(i,Ut.porcelain,a,.661,c,.39,.36,.158,.052),c0(i,Ut.white,a,.846,c-.004,.391,.044,.161,.019),Lu(i,Ut.chrome,a+.09,.871,c-.003,.017,.004,.012),Un(i,Ut.white,[a,.49,c],[a,.015,c],.022);let l=a-.273,h=.263;Un(i,Ut.chrome,[l,h,Fe],[l,h,Fe+.066],.012),ke(i,Ut.steel,l,h+.015,Fe+.064,.056,.014,.019),Al(i,Ut.steel,[[l,h,Fe+.059],[l+.041,h-.02,Fe+.066],[a-.119,.194,c-.038],[a-.089,.23,c-.04],[a-.09,.483,c-.04]],.0065);let u=$e+.18,f=Fe+.23,d=new We(.1,.081,.267,22,1,!0);Gi(i,d,Ut.bin,u,.129,f);let p=Gi(i,new Mn(.096,.005,6,22),Ut.lightGray,u,.264,f);p.rotation.x=Math.PI/2,Lu(i,Ut.white,u,.243,f,.091,.01,.091)}function vv(i){let e=Ae-.073,n=.91;for(let l of[-.065,.065])Un(i,Ut.chrome,[-1.12+l,n,Ae-.005],[-1.12+l,n,e],.022),Un(i,Ut.chrome,[-1.12+l,n,Ae-.003],[-1.12+l,n,Ae-.017],.031);Un(i,Ut.chrome,[-1.12-.086,n,e],[-1.12+.092,n,e],.026),Al(i,Ut.chrome,[[-1.12+.068,n+.017,e],[-1.12+.092,n+.026,e-.018],[-1.12+.127,n,e-.031],[-1.12+.146,n-.061,e-.022]],.008),Un(i,Ut.chrome,[-1.12,n,e],[-1.12,n-.032,e-.054],.012);let s=[-1.12-.115,1.748,Ae-.078],r=[-1.12-.065,1.925,Ae-.166];Un(i,Ut.chrome,[s[0],s[1],Ae-.004],s,.016),Un(i,Ut.white,[-1.12-.118,1.704,Ae-.06],r,.019);let o=[r[0]+.008,r[1]-.021,r[2]-.037];Un(i,Ut.white,r,o,.046),Un(i,Ut.lightGray,o,[o[0]+.001,o[1]-.003,o[2]-.004],.041),Al(i,Ut.steel,[[-1.12-.122,1.7,Ae-.06],[-1.12-.13,1.43,Ae-.083],[-1.12-.11,1.07,Ae-.112],[-1.12-.048,.59,Ae-.154],[-1.12+.019,.51,Ae-.118],[-1.12+.04,.625,Ae-.091],[-1.12+.035,.875,e]],.006);let a=$e+.19,c=Ae-.2;ke(i,Ut.steel,a,-.0135,c,.109,.007,.109);for(let l=-3;l<=3;l++)ke(i,Ut.occlusion,a+l*.012,-.0087,c,.005,.003,.077)}function bv(i,t){let e=Fe+.07,n=1.64;for(let s of[$e+.2,_n-.17])Un(i,Ut.chrome,[s,n,Fe],[s,n,e],.014),Un(i,Ut.chrome,[s,n,Fe+.002],[s,n,Fe+.015],.028);Un(i,Ut.chrome,[$e+.19,n,e],[_n-.165,n,e],.01);for(let[s,r]of[[2.72,Ut.hook],[2.55,Ut.hook],[2.38,Ut.ochre]])Lu(t,r,$e+.013,1.73,s,.012,.035,.026),Al(t,Ut.chrome,[[$e+.017,1.72,s],[$e+.033,1.708,s],[$e+.046,1.72,s]],.0038)}function Sv(i){let t=($e+_n)/2,e=(Fe+Ae)/2;ke(i,Ut.roof,t,Nn+.032,e,_n-$e+.077,.064,Ae-Fe+.07);let n=[];for(let a=Fe+.36;a<Ae;a+=.36)n.push([t,Nn-.003,a,_n-$e,.004,.004]);n.push([t,Nn-.003,e,.004,.004,Ae-Fe]),jr(i,Ut.joint,n);let s=t+.05,r=2.43;ke(i,Ut.vent,s,Nn-.022,r,.27,.043,.27),ke(i,Ut.occlusion,s,Nn-.047,r,.217,.009,.217);let o=[];for(let a=0;a<6;a++){let c=.208-.028*a,l=.008;for(let h of[-1,1])o.push([s+h*c/2,Nn-.054,r,l,.011,c+l]),o.push([s,Nn-.054,r+h*c/2,c,.011,l])}jr(i,Ut.vent,o),ke(i,Ut.vent,s,Nn-.055,r,.043,.012,.043)}function d0(){let i=new $t,t=new $t,e=new $t,n=new $t,s=new $t;return i.name="Bathroom",t.name="Bathroom partition and ajar door",e.name="Bathroom outside wall",n.name="Bathroom shower-end wall",s.name="Bathroom ceiling and extractor",i.add(t,e,n,s),xv(i),h0(e,"x"),h0(n,"z"),yv(t),Sv(s),ke(i,Ut.base,($e+_n)/2,.041,Fe+.008,_n-$e,.108,.016),Mv(i),vv(i),bv(i,e),{group:i,partition:t,outerWall:e,frontWall:n,ceiling:s}}mn();var Ev=1.58,rr=.105,Tv=1.25,f0={KeyW:"forward",ArrowUp:"forward",KeyS:"back",ArrowDown:"back",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right"},p0=["forward","back","left","right"],wv=[[-1.56,-.49,-.9,1.2],[.49,1.56,-.9,1.2],[1.1,1.31,-2.12,-1.93],[-1.46,-.46,-1.35,-.91],[-1.55,-.59,-2.81,-2.19],[.94,1.55,-1.89,-.933],[-1.55,-1.42,-2.2,-1.99],[-.78,-.54,-2.2,-1.99],[-1.25,-.77,-2.06,-1.58],[.46,.94,-1.68,-1.2],[-.61,.41,-2.71,-2.31],[-.71,-.39,-2.21,-1.99],[-1.56,-.4,1.6,1.69],[.4,1.56,1.6,1.69],[-.5,-.42,1.62,Ie.start],[-.5,-.42,Ie.end,3.72],[1.01,1.56,1.9,3.59],[.54,1,1.74,2.2],[-1.25,-.77,1.8,2.54]],Av=[[-.437,1.672,-.018,2.433],[Ie.hingeX,Ie.hingeZ,Ie.tipX,Ie.tipZ]];function Rl(i,t){if(i<-1.56+rr||i>1.56-rr||t<-2.82+rr||t>3.65-rr)return!1;for(let[e,n,s,r]of wv){let o=i-qt.clamp(i,e,n),a=t-qt.clamp(t,s,r);if(o*o+a*a<rr*rr)return!1}for(let[e,n,s,r]of Av){let o=s-e,a=r-n,c=qt.clamp(((i-e)*o+(t-n)*a)/(o*o+a*a),0,1),l=i-e-c*o,h=t-n-c*a;if(l*l+h*h<(rr+.019)**2)return!1}return!0}function Rv(i){if(Rl(i.x,i.z))return[i.x,i.z];for(let t=.05;t<=.45;t+=.05)for(let e=0;e<16;e++){let n=e*Math.PI/8,s=i.x+t*Math.cos(n),r=i.z+t*Math.sin(n);if(Rl(s,r))return[s,r]}return[.08,.94]}function m0({canvas:i,camera:t,onMove:e,onExit:n}){let s=document.querySelector("#walk-pad"),r=new Set,o=new Map,a=null,c=null,l=0,h=0,u="",f="",d="";function p(){t.rotation.set(h,-l,0,"YXZ"),t.updateMatrixWorld()}function _(A,C,U){let P=Math.hypot(A,C);if(!P||!(U>0))return;let B=(Math.cos(l)*A+Math.sin(l)*C)*U/P,H=(Math.sin(l)*A-Math.cos(l)*C)*U/P,z=Math.ceil(U/.03),it=t.position;for(let W=0;W<z;W++)Rl(it.x+B/z,it.z)&&(it.x+=B/z),Rl(it.x,it.z+H/z)&&(it.z+=H/z);t.updateMatrixWorld()}function m(){r.clear(),c&&(i.hasPointerCapture(c.id)&&i.releasePointerCapture(c.id),c=null);for(let[A,{button:C}]of o)C.hasPointerCapture(A)&&C.releasePointerCapture(A);o.clear(),a&&(i.style.cursor="grab")}function g(){a&&(a.abort(),a=null,m(),i.style.cursor=u,i.style.touchAction=f,s&&(s.style.touchAction=d))}function y(A){if(A.code==="Escape"){A.preventDefault(),g(),n();return}!Object.hasOwn(f0,A.code)||A.altKey||A.ctrlKey||A.metaKey||A.target?.closest?.("input,textarea,select,[contenteditable=true]")||(A.preventDefault(),r.has(A.code)||(r.add(A.code),e()))}function v(A){r.delete(A.code)&&(A.preventDefault(),e())}function M(A){c||A.button!==0||(A.preventDefault(),i.focus({preventScroll:!0}),i.setPointerCapture(A.pointerId),c={id:A.pointerId,x:A.clientX,y:A.clientY},i.style.cursor="grabbing")}function b(A){if(!c||c.id!==A.pointerId)return;let C=2.45/Math.max(320,i.clientHeight);l+=(A.clientX-c.x)*C,h=qt.clamp(h-(A.clientY-c.y)*C,-1.38,1.38),c.x=A.clientX,c.y=A.clientY,p(),e()}function S(A){c?.id===A.pointerId&&(c=null,i.style.cursor="grab")}function x(A){let C=A.target.closest?.("[data-step]");!C||!p0.includes(C.dataset.step)||A.button!==0||(A.preventDefault(),C.setPointerCapture(A.pointerId),o.set(A.pointerId,{direction:C.dataset.step,button:C,stepped:!1}),e())}function E(A){let C=o.get(A.pointerId);if(C){if(o.delete(A.pointerId),A.type==="pointerup"&&!C.stepped&&!r.size&&!o.size){let U=C.direction;_(+(U==="right")-+(U==="left"),+(U==="forward")-+(U==="back"),.075)}e()}}function L(A,C){g();let U=A.y>.15&&A.y<2.68&&Math.abs(A.x)<1.8&&A.z>-3&&A.z<3.9,[P,B]=U?Rv(A):[.08,.94];t.position.set(P,Ev,B);let H=C.x-A.x,z=C.y-A.y,it=C.z-A.z,W=Math.hypot(H,it);l=U&&W>.001?Math.atan2(H,-it):0,h=U&&W>.001?qt.clamp(Math.atan2(z,W),-1.38,1.38):0,p(),u=i.style.cursor,f=i.style.touchAction,i.style.cursor="grab",i.style.touchAction="none",a=new AbortController;let K={signal:a.signal};window.addEventListener("keydown",y,K),window.addEventListener("keyup",v,K),window.addEventListener("blur",m,K),document.addEventListener("visibilitychange",()=>{document.hidden&&m()},K),i.addEventListener("pointerdown",M,K),i.addEventListener("pointermove",b,K);for(let $ of["pointerup","pointercancel","lostpointercapture"])i.addEventListener($,S,K);if(s){d=s.style.touchAction,s.style.touchAction="none",s.addEventListener("pointerdown",x,K);for(let $ of["pointerup","pointercancel","lostpointercapture"])s.addEventListener($,E,K);s.addEventListener("click",$=>{let bt=$.target.closest?.("[data-step]")?.dataset.step;$.detail!==0||!p0.includes(bt)||(_(+(bt==="right")-+(bt==="left"),+(bt==="forward")-+(bt==="back"),.14),e())},K)}e()}function R(A){if(!a||!r.size&&!o.size)return!1;let C=new Set([...r].map(H=>f0[H]));for(let{direction:H}of o.values())C.add(H);let U=Number(C.has("right"))-Number(C.has("left")),P=Number(C.has("forward"))-Number(C.has("back"));if(!U&&!P)return!1;let B=Number.isFinite(A)?qt.clamp(A,0,.09):0;if(B>0)for(let H of o.values())H.stepped=!0;return _(U,P,Tv*B),!0}return{start:L,stop:g,step:R,get active(){return!!a}}}var da=256,fa=136,xn=33.5,Cl="#f7f4ec",Du="#273b50",pi="#66788a",g0="#9ca8ad",Cv="#b44730",x0=new WeakMap,Ri=i=>da/2+(i-.45)*xn,Ci=i=>fa/2-i*xn,_0=(i,t,e)=>Math.max(t,Math.min(e,i));function Iv(i){function t(o,a,c,l,h=1,u=Du){i.beginPath(),i.moveTo(Ri(a),Ci(o)),i.lineTo(Ri(l),Ci(c)),i.lineWidth=h,i.strokeStyle=u,i.stroke()}function e(o,a,c,l,h,u=.7,f=pi){let d=Ri(a),p=Ci(c),_=(l-a)*xn,m=(c-o)*xn;h&&(i.fillStyle=h,i.fillRect(d,p,_,m)),i.lineWidth=u,i.strokeStyle=f,i.strokeRect(d,p,_,m)}function n(o,a,c,l,h){i.beginPath(),i.ellipse(Ri(a),Ci(o),l*xn,c*xn,0,0,Math.PI*2),h&&(i.fillStyle=h,i.fill()),i.lineWidth=.65,i.strokeStyle=pi,i.stroke()}function s(o,a){let h=Ri(-.9),u=Ri(1.2),f=Ci(a),d=Ci(o);e(o,-.9,a,1.2,"#e7e9e4",.85),i.save(),i.beginPath(),i.rect(h+.55,f+.55,u-h-1.1,d-f-1.1),i.clip(),i.beginPath();for(let p=h-(d-f);p<u;p+=4.5)i.moveTo(p,d),i.lineTo(p+d-f,f);i.strokeStyle="#b6c1c2",i.lineWidth=.45,i.stroke(),i.restore();for(let p of[-.9+.065,1.2-.065])t(o,p,a,p,.55,pi)}function r(o,a,c,l,h){let u=Ri(l)-Ri(a),f=Ci(c)-Ci(o),d=Math.hypot(u,f),p=Math.atan2(f,u),_=Math.atan2(Math.sin(p-h),Math.cos(p-h));i.save(),i.setLineDash([1.6,1.3]),i.lineWidth=.55,i.strokeStyle=pi,i.beginPath(),i.arc(Ri(a),Ci(o),d,h,h+_,_<0),i.stroke(),i.restore(),t(o,a,c,l,1.05,Du),i.fillStyle=Du,i.beginPath(),i.arc(Ri(a),Ci(o),1.05,0,Math.PI*2),i.fill()}i.lineCap="butt",i.lineJoin="miter",s(-1.53,-.55),s(.55,1.53),e(-1.54,-2.78,-.61,-2.19,"#e6e2d7"),t(-1.54,-2.43,-.61,-2.43,.55,g0),i.save(),i.translate(Ri(-1.82),Ci(-1.01)),i.rotate(-1.03),i.strokeStyle=pi,i.lineWidth=.6,i.strokeRect(-.195*xn,-.2*xn,.39*xn,.4*xn),i.lineWidth=1.1,i.beginPath(),i.moveTo(-.19*xn,-.2*xn),i.lineTo(-.19*xn,.2*xn),i.stroke(),i.restore(),e(.95,-1.891,1.54,-.933,"#e6e2d7"),t(1.2,-1.891,1.2,-.933,.55,g0),e(.5,-1.64,.9,-1.24,null,.6),t(.51,-1.64,.51,-1.24,1.1,pi),t(-.585,-2.51,.385,-2.51,.8,pi);for(let o of[-.585,.385])t(o,-2.67,o,-2.35,.65,pi);e(-1.12,-1.27,-.69,-1.005,"#e0e2da",.55),e(1.025,1.94,1.54,3.55,"#e6e8e3"),n(1.265,3.115,.137,.202,Cl),t(1.47,3.115,1.35,3.115,.75),n(.76,1.97,.18,.19,null),e(-1.246,1.854,-.774,2.546,"#eeefea",.58),n(-1.01,2.2,.127,.265,Cl),e(-1.13,1.683,-.83,1.8,null,.5),t(1.56,-2.82,1.56,3.72,2),t(-1.56,-2.82,-1.56,3.72,2),t(-1.56,-2.82,.375,-2.82,2),t(1.245,-2.82,1.56,-2.82,2),t(.375,-2.82,1.245,-2.82,.85,pi);for(let o of[.328,1.292])t(o,-3.18,o,-2.82,.7,pi);t(-1.56,-3.18,.328,-3.18,1,pi),t(1.292,-3.18,1.56,-3.18,1,pi),t(-1.56,1.62,-.44,1.62,2),t(.44,1.62,1.56,1.62,2),t(-.46,1.62,-.46,Ie.start,1.7),t(-.46,Ie.end,-.46,3.72,1.7),t(-1.56,3.72,-.46,3.72,2);for(let o of[3.68,3.74])t(-.46,o,1.56,o,.58);for(let o=0;o<=7;o++){let a=-.46+o*2.02/7;t(a,3.66,a,3.76,.8)}r(-.437,1.672,-.018,2.433,-Math.PI/2),r(Ie.hingeX,Ie.hingeZ,Ie.tipX,Ie.tipZ,0)}function Pv(i,t,e,n){let s=document.createElement("canvas");s.width=Math.round(t*n),s.height=Math.round(e*n);let r=s.getContext("2d"),o=Math.min(t/da,e/fa),a=(t-da*o)/2,c=(e-fa*o)/2;r.setTransform(n,0,0,n,0,0),r.fillStyle=Cl,r.fillRect(0,0,t,e),r.translate(a,c),r.scale(o,o),Iv(r);let l={back:s,w:t,h:e,dpr:n,zoom:o,left:a,top:c};return x0.set(i,l),l}function y0(i,t,e){let n=i.clientWidth,s=i.clientHeight;if(!(n>0&&s>0))return;let r=Math.min(window.devicePixelRatio||1,2.5),o=x0.get(i);(!o||o.w!==n||o.h!==s||o.dpr!==r)&&(o=Pv(i,n,s,r),i.width!==o.back.width&&(i.width=o.back.width),i.height!==o.back.height&&(i.height=o.back.height));let a=i.getContext("2d");a.setTransform(1,0,0,1,0,0),a.drawImage(o.back,0,0),a.setTransform(r*o.zoom,0,0,r*o.zoom,r*o.left,r*o.top);let c=(t.z-.45)*xn,l=-t.x*xn,h=Math.max(1,Math.abs(c)/(3.4*xn),Math.abs(l)/(1.75*xn));c=_0(da/2+c/h,8,da-8),l=_0(fa/2+l/h,8,fa-8),a.save(),a.translate(c,l),Math.hypot(e.x,e.z)>.04?(a.rotate(Math.atan2(-e.x,e.z)),a.fillStyle="rgba(180,71,48,.14)",a.beginPath(),a.moveTo(0,0),a.arc(0,0,12,-.46,.46),a.closePath(),a.fill(),a.beginPath(),a.moveTo(5.2,0),a.lineTo(-3.4,-3.4),a.lineTo(-2.1,0),a.lineTo(-3.4,3.4),a.closePath()):(a.beginPath(),a.arc(0,0,2.9,0,Math.PI*2)),a.lineWidth=1.8,a.strokeStyle=Cl,a.stroke(),a.fillStyle=Cv,a.fill(),a.restore()}var kv={notebook:'<path d="M3 4h8c2 0 3 1 3 2v15c-1-2-2-2-4-2H3z M14 6c0-1 1-2 3-2h5v15h-5c-1 0-2 0-3 2 M6 8h4 M6 11h4"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5 M4 16v5h16v-5"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',chevron:'<path d="m5 9 7 6 7-6"/>',pencil:'<path d="m4 16 12-12 4 4L8 20l-5 1z M14 6l4 4"/>',external:'<path d="M6 18 18 6 M7 6h11v11"/>',walk:'<circle cx="14" cy="4" r="2"/><path d="m7 13 2-4 4-1 2 4 4 1 M12 9l-2 7-4 5 M10 16l5 1 2 5"/>',plus:'<path d="M12 5v14 M5 12h14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M4 11a8 8 0 1 1 2 6 M4 5v6h6"/>',expand:'<path d="M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5"/>',drag:'<path d="M8 13V7a1.4 1.4 0 0 1 2.8 0v5-8a1.4 1.4 0 0 1 2.8 0v8-6a1.4 1.4 0 0 1 2.8 0v6-3a1.4 1.4 0 0 1 2.8 0v5c0 4-2 7-6 7-3 0-4-1-6-4l-3-4a1.6 1.6 0 0 1 2.3-2z"/>'};function Gv(i){return'<svg aria-hidden="true" viewBox="0 0 24 24">'+kv[i]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>{i.innerHTML=Gv(i.dataset.icon)});var Ge=[{id:"overview",name:"\u7A7A\u95F4\u603B\u89C8",eye:[-6,6.7,5.8],look:[0,.8,.43],fov:38},{id:"aisle",name:"\u4E2D\u592E\u8FC7\u9053",eye:[-.02,1.58,1.39],look:[0,1.26,-2.35],fov:77,inside:!0},{id:"left",name:"\u5DE6\u4FA7\u4E66\u684C",eye:[-.45,1.34,-.96],look:[-1.07,1.16,-2.47],fov:66,minHorizontalFov:49,inside:!0},{id:"right",name:"\u53F3\u4FA7\u4E66\u684C",eye:[-.18,1.22,-1.45],look:[1.23,1.12,-1.41],fov:73,minHorizontalFov:52,inside:!0},{id:"bed-end",name:"\u9ED1\u5E18\u5E8A\u5C3E",eye:[.27,1.43,-2.05],look:[-.97,.78,-.53],fov:61,minHorizontalFov:52,inside:!0},{id:"glass",name:"\u9762\u5411\u9633\u53F0",eye:[.02,1.54,-1.37],look:[0,1.34,1.68],fov:73,inside:!0},{id:"balcony",name:"\u9633\u53F0\u6D17\u6F31\u533A",eye:[-.13,1.57,1.94],look:[.96,1.12,3.18],fov:85,inside:!0},{id:"bath",name:"\u536B\u751F\u95F4",eye:[.09,1.55,3.09],look:[-1.08,1.24,3.4],fov:81,inside:!0},{id:"entrance",name:"\u8D70\u5ECA\u4FA7\u5165\u53E3",eye:[.02,1.35,-4.69],look:[.13,1.16,-3.18],fov:73,minHorizontalFov:73,exterior:!0},{id:"plan",name:"\u4FEF\u770B\u5E03\u5C40",eye:[0,10.9,.46],look:[0,.2,.45],fov:39}],Vv={overview:"\u4E24\u5F20\u5E8A\u6CBF\u8FC7\u9053\u76F8\u5BF9\u6446\u653E\u3002\u7070\u95E8\u4E00\u7AEF\u662F\u4E66\u684C\uFF0C\u53E6\u4E00\u7AEF\u7684\u73BB\u7483\u95E8\u901A\u5411\u9633\u53F0\u3002",aisle:"\u4ECE\u9633\u53F0\u4E00\u7AEF\u770B\u5411\u7070\u95E8\uFF0C\u9ED1\u5E18\u5E8A\u4E0E\u661F\u7EB9\u5E8A\u5206\u5217\u8FC7\u9053\u4E24\u4FA7\u3002",entrance:"\u4ECE\u8D70\u5ECA\u770B\uFF0C\u7070\u95E8\u9000\u5728\u5DE6\u4FA7\u7684\u95E8\u6D1E\u91CC\uFF0C\u5F2F\u628A\u624B\u9760\u95E8\u6247\u53F3\u8FB9\u3002\u53F3\u4FA7\u7684\u6DF1\u8272\u6A2A\u7A97\u5D4C\u5728\u5916\u5899\u4E2D\uFF0C\u95E8\u724C\u4F4D\u4E8E\u7A97\u7684\u5DE6\u4E0B\u65B9\u3002",plan:"\u4FEF\u770B\u80FD\u8FA8\u8BA4\u4E24\u5F20\u4E66\u684C\u7684\u671D\u5411\u3002\u53F3\u684C\u987A\u7740\u957F\u5899\uFF0C\u5DE6\u684C\u80CC\u9760\u7070\u95E8\u6240\u5728\u7684\u5899\u3002",left:"\u4E24\u6247\u67DC\u95E8\u655E\u5F00\uFF0C\u7C89\u6BDB\u5DFE\u642D\u5728\u5DE6\u95E8\u8863\u67B6\u4E0A\u3002\u67DC\u5185\u7684\u767D\u8272\u5C42\u67B6\u9694\u51FA\u4E0A\u4E0B\u4E24\u5C42\uFF0C\u663E\u793A\u5668\u5E95\u5EA7\u4E0B\u57AB\u7740\u7EFF\u767D\u5305\u88C5\u3002",right:"\u53F3\u684C\u9760\u7740\u84DD\u5E18\u5E8A\u3002\u5927\u5C0F\u4E24\u53F0\u98CE\u6247\u5E76\u6392\u7ACB\u5728\u6401\u677F\u5DE6\u7AEF\u3002\u5408\u76D6\u7B14\u8BB0\u672C\u540E\u9732\u51FA\u7C89\u8272\u9F20\u6807\uFF0C\u900F\u660E\u6C34\u74F6\u548C\u773C\u955C\u5206\u5C45\u684C\u9762\u4E24\u4FA7\u3002","bed-end":"\u9ED1\u5E03\u7684\u6A2A\u6298\u75D5\u5EF6\u4F38\u5230\u5E8A\u4FA7\uFF0C\u4E0B\u7F18\u76D6\u4F4F\u4E00\u90E8\u5206\u6728\u677F\u3002\u7070\u7EB1\u4E00\u4FA7\u677E\u3001\u4E00\u4FA7\u7D27\uFF0C\u6D45\u8272\u5305\u8FB9\u4E00\u76F4\u7ED5\u5230\u5E8A\u811A\u3002",glass:"\u73BB\u7483\u95E8\u8BBE\u5728\u4E24\u5E8A\u4E4B\u95F4\uFF0C\u6253\u5F00\u7684\u95E8\u6247\u4F38\u5165\u9633\u53F0\u3002",balcony:"\u9762\u671D\u680F\u6746\uFF0C\u5DE6\u624B\u7684\u957F\u955C\u6CBF\u9ED1\u77F3\u53F0\u9762\u5EF6\u4F38\u3002\u4E24\u6839\u540A\u6746\u652F\u6491\u667E\u8863\u6746\uFF0C\u9760\u7A97\u8FD8\u6709\u4E00\u6761\u72EC\u7ACB\u7684\u5E18\u8F68\u3002",bath:"\u536B\u751F\u95F4\u5165\u53E3\u9760\u5916\u680F\u6746\uFF0C\u95E8\u5411\u91CC\u5F00\uFF0C\u7ED9\u9633\u53F0\u4E00\u4FA7\u7559\u51FA\u901A\u9053\u3002"},Wv=["overview","aisle","plan","left","bed-end","right","glass","balcony","bath","entrance"],Xv=[{id:"left",letter:"A",point:[-1.07,1.73,-2.49],offset:[-48,-29]},{id:"bed-end",letter:"B",point:[-.89,.71,-1.14],offset:[-55,35]},{id:"right",letter:"C",point:[1.22,1.75,-1.41],offset:[41,-29]},{id:"balcony",letter:"D",point:[1.265,.865,3.115],offset:[-41,30]},{id:"entrance",letter:"E",point:[.81,2.02,-3.18],offset:[48,-37]}],ve=i=>document.getElementById(i),Il=ve("stage"),mi=ve("model"),Pl=Ge.map(i=>{let t=document.createElement("button");return t.className="view-button",t.textContent=i.name,t.setAttribute("aria-pressed","false"),t});Wv.forEach(i=>ve("views").append(Pl[Ge.findIndex(t=>t.id===i)]));var Qu=ve("plan-pane"),Ll=matchMedia("(max-width:730px)");function A0(){Qu.open=!Ll.matches}A0();Ll.addEventListener("change",A0);matchMedia("(pointer: coarse)").matches&&(ve("gesture").lastElementChild.textContent="\u5355\u6307\u65CB\u8F6C \xB7 \u53CC\u6307\u7F29\u653E\u6216\u5E73\u79FB");var qv=matchMedia("(prefers-reduced-motion: reduce)").matches;document.fullscreenEnabled||(ve("fullscreen").hidden=!0);function R0(){Il.classList.add("unavailable"),ve("fallback").hidden=!1,Pl.forEach(i=>{i.disabled=!0}),ve("mode-name").textContent="\u6A21\u578B\u9884\u89C8",document.querySelector(".drawing-key").hidden=!0,ve("gesture").hidden=!0,Qu.hidden=!0}var ju;try{ju=new fl({canvas:mi,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{R0()}ju&&Yv(ju);function Yv(i){let t=new Di;i.setClearColor(15856363,0);let e=Sp(),n=a0(),s=d0(),r=new $t;r.name="Dormitory",r.add(e.group,Bp(),n0(),n.group,s.group),t.add(r);let o=new $t,a=new ue({color:12830142,roughness:.86}),c=new ue({color:4673620,roughness:.6});function l(et,Z,st,Wt,xt,Pt,zt){let Y=new Lt(new ze(xt,zt,Math.hypot(st-et,Wt-Z)),Pt);Y.position.set((et+st)/2,zt/2,(Z+Wt)/2),Y.rotation.y=Math.atan2(st-et,Wt-Z),Y.receiveShadow=!0,o.add(Y)}l(-.46,1.62,-.46,Ie.start,.053,a,.28),l(-.46,Ie.end,-.46,3.72,.053,a,.28),l(Ie.hingeX,Ie.hingeZ,Ie.tipX,Ie.tipZ,.032,c,.26),t.add(o),i.outputColorSpace=Te,i.toneMapping=Go,i.toneMappingExposure=1.08,i.shadowMap.enabled=!0,i.shadowMap.type=Xs,i.setPixelRatio(Math.min(devicePixelRatio||1,1.8));let h=new Gr(i),u=new xl,f=h.fromScene(u,.045);t.environment=f.texture,t.environmentIntensity=.25,u.dispose(),h.dispose();let d=new Oo(16776175,11841186,1.95),p=new Dr(16773594,2.1);p.position.set(3,8,4),p.castShadow=!0;let _=p.shadow;_.mapSize.set(2048,2048),Object.assign(_.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.15,far:19}),_.camera.updateProjectionMatrix(),_.normalBias=.012,_.bias=-15e-5;let m=new Dr(14872575,.63);m.position.set(-4,3,-2);let g=new Oi(16775916,11,8,2);g.position.set(0,2.51,.32);let y=new Oi(16774627,4.8,3.2,2);y.position.set(-1,2.37,2.68),t.add(d,p,m,g,y);let v=new Lt(new Vn(180,180),new Do({color:4609097,opacity:.14}));v.rotation.x=-Math.PI/2,v.position.y=-.145,v.receiveShadow=!0,t.add(v);let M=new In(37,1,.025,110),b=new _l(M,mi);b.maxPolarAngle=Math.PI*.493,b.minDistance=.17,b.maxDistance=25,b.enableDamping=!0,b.dampingFactor=.12,b.listenToKeyEvents(mi);let S=0,x=null,E=0;function L(){E||(E=requestAnimationFrame(q))}b.addEventListener("change",L),b.addEventListener("start",()=>{x=null,mi.focus({preventScroll:!0}),L()});function R(et){let Z=Ge[et],st=new D(...Z.eye),Wt=new D(...Z.look);if(!Z.inside&&!Z.exterior){let Pt=st.clone().sub(Wt).normalize(),zt=new D().crossVectors(new D(0,1,0),Pt).normalize(),Y=new D().crossVectors(Pt,zt),at=Math.tan(qt.degToRad(Z.fov/2)),lt=0;for(let wt of[-1.64,1.64])for(let ft of[-.13,2.89])for(let jt of[-2.9,3.79]){let ot=new D(wt,ft,jt).sub(Wt),Ht=Math.abs(ot.dot(zt))/M.aspect,Gt=Math.abs(ot.dot(Y));lt=Math.max(lt,ot.dot(Pt)+1.12*Math.max(Ht,Gt)/at)}st.copy(Wt).addScaledVector(Pt,lt)}let xt=Z.id==="bath"&&M.aspect<.85?102:Z.fov;if(Z.minHorizontalFov){let Pt=Math.tan(qt.degToRad(Z.minHorizontalFov/2)),zt=2*qt.radToDeg(Math.atan(Pt/M.aspect));xt=Math.max(xt,Math.min(110,zt))}return{eye:st,look:Wt,fov:xt}}let A=ve("gesture").lastElementChild.textContent,C=m0({canvas:mi,camera:M,onMove:L,onExit:()=>P(S,!1)});function U(et){b.enabled=!et,ve("walk-toggle").setAttribute("aria-pressed",String(et)),ve("walk-toggle").lastElementChild.textContent=et?"\u9000\u51FA\u8D70\u52A8":"\u81EA\u7531\u8D70\u52A8",ve("walk-pad").hidden=!et,ve("gesture").lastElementChild.textContent=et?"\u62D6\u52A8\u73AF\u89C6 \xB7 \u65B9\u5411\u952E\u6216\u4E0B\u65B9\u6309\u94AE\u8D70\u52A8":A,ve("zoom-in").disabled=ve("zoom-out").disabled=et}ve("walk-toggle").onclick=()=>{if(C.active){P(S,!1);return}x=null;let et=Ge[S];et.inside||(et=Ge[1]);let Z=new D(...et.eye),st=new D(...et.look);U(!0),M.fov=78,M.updateProjectionMatrix(),C.start(Z,st),ve("view-name").textContent="\u81EA\u7531\u8D70\u52A8",ve("mode-name").textContent="\u7B2C\u4E00\u4EBA\u79F0",ve("view-note").textContent="\u6CBF\u8FC7\u9053\u8D70\u52A8\u65F6\uFF0C\u5E73\u9762\u7D22\u5F15\u4E2D\u7684\u7EA2\u8272\u7BAD\u5934\u4F1A\u8DDF\u968F\u89C2\u5BDF\u4F4D\u7F6E\u4E0E\u671D\u5411\u3002",L()};function P(et,Z=!0){C.active&&C.stop(),U(!1),S=et;let st=R(et);Pl.forEach((Wt,xt)=>Wt.setAttribute("aria-pressed",String(xt===et))),ve("view-name").textContent=Ge[et].name,ve("mode-name").textContent=Ge[et].exterior?"\u8D70\u5ECA\u89C6\u89D2":Ge[et].inside?"\u5BA4\u5185\u89C6\u89D2":Ge[et].id==="plan"?"\u5E73\u9762\u4FEF\u89C6":"\u5256\u5207\u89C6\u56FE",ve("view-note").textContent=Vv[Ge[et].id],b.maxPolarAngle=Ge[et].inside||Ge[et].exterior?Math.PI*.91:Math.PI*.493,b.enableDamping=!1,b.update(),b.enableDamping=!0,Z&&!qv?x={from:M.position.clone(),focus:b.target.clone(),fov:M.fov,dest:st,at:performance.now()}:(x=null,M.position.copy(st.eye),b.target.copy(st.look),M.fov=st.fov,M.updateProjectionMatrix(),b.update()),L()}function B(et,Z=!1){let st=Ge.findIndex(Wt=>Wt.id===et);st<0||(history.replaceState(null,"","#"+et),P(st),Z&&ve("drawing").scrollIntoView({block:"start"}))}Pl.forEach((et,Z)=>et.addEventListener("click",()=>B(Ge[Z].id,Ll.matches))),document.querySelectorAll("[data-view-link]").forEach(et=>{et.addEventListener("click",Z=>{Z.ctrlKey||Z.metaKey||Z.shiftKey||Z.altKey||(Z.preventDefault(),B(et.dataset.viewLink,!0),mi.focus({preventScroll:!0}))})});function H(et){x=null;let Z=M.position.clone().sub(b.target);Z.setLength(qt.clamp(Z.length()*et,b.minDistance,b.maxDistance)),M.position.copy(b.target).add(Z),b.update(),L()}ve("zoom-in").onclick=()=>H(.8),ve("zoom-out").onclick=()=>H(1.25),ve("reset").onclick=()=>P(S),ve("fullscreen").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await Il.requestFullscreen()}catch{}};let z=ve("plan"),it=new D;Qu.addEventListener("toggle",L);let W=ve("annotations"),K=Xv.map(et=>{let Z=document.createElement("span");Z.className="leader",Z.setAttribute("aria-hidden","true");let st=document.createElement("button");st.className="marker",st.textContent=et.letter;let Wt="\u67E5\u770B"+Ge.find(xt=>xt.id===et.id).name;return st.title=Wt,st.setAttribute("aria-label",Wt),st.onclick=()=>B(et.id),W.append(Z,st),{...et,anchor:new D(...et.point),leader:Z,button:st}}),$=new D;function bt(){let et=Ge[S].id==="overview"&&!C.active&&!x;if(W.hidden=!et,document.querySelector(".drawing-key").style.visibility=et?"visible":"hidden",!et)return;let Z=mi.clientWidth,st=mi.clientHeight;for(let{anchor:Wt,button:xt,leader:Pt,offset:zt}of K){$.copy(Wt).project(M);let Y=($.x+1)*Z/2,at=(1-$.y)*st/2;if(xt.hidden=Pt.hidden=$.z<-1||$.z>1||Y<5||Y>Z-5||at<5||at>st-5,xt.hidden)continue;let lt=Ll.matches?.64:1,wt=qt.clamp(Y+zt[0]*lt,14,Z-14),ft=qt.clamp(at+zt[1]*lt,14,st-14);xt.style.left=wt+"px",xt.style.top=ft+"px",Pt.style.left=Y+"px",Pt.style.top=at+"px",Pt.style.width=Math.hypot(wt-Y,ft-at)+"px",Pt.style.transform="rotate("+Math.atan2(ft-at,wt-Y)+"rad)"}}let Bt=0;function q(et){E=0;let Z=Math.min(.05,(et-Bt)/1e3);if(Bt=et,x){let zt=Math.min(1,(et-x.at)/550),Y=zt*zt*(3-2*zt);M.position.lerpVectors(x.from,x.dest.eye,Y),b.target.lerpVectors(x.focus,x.dest.look,Y),M.fov=qt.lerp(x.fov,x.dest.fov,Y),M.updateProjectionMatrix(),zt===1?x=null:L()}C.active?C.step(Z)&&L():b.update();let{x:st,y:Wt,z:xt}=M.position,Pt=Wt>3.05;e.leftWall.visible=st>-1.66,e.rightWall.visible=st<1.66,e.backWall.visible=xt>-2.92||Ge[S].exterior&&!C.active,e.frontWall.visible=!Pt,e.ceiling.visible=Wt<2.75&&Math.abs(st)<1.65&&xt<1.65&&xt>-2.88,n.ceiling.visible=Wt<2.65&&st>-.48&&st<1.6&&xt>1.6&&xt<3.76,n.sinkWall.visible=st<1.63,s.ceiling.visible=Wt<2.6&&xt>1.6&&xt<3.76&&st<.05&&st>-1.6,s.partition.visible=!Pt&&st>-1.57,o.visible=Pt,s.outerWall.visible=st>-1.62,s.frontWall.visible=xt<3.77,Ge[S].id==="plan"&&Pt&&(e.leftWall.visible=e.rightWall.visible=e.backWall.visible=!1,n.sinkWall.visible=s.outerWall.visible=s.frontWall.visible=!1),i.render(t,M),M.getWorldDirection(it),y0(z,M.position,it),bt(),Il.dataset.ready="true"}let ut=()=>{let et=mi.clientWidth,Z=mi.clientHeight;if(!(et&&Z))return;let st=M.aspect;if(M.aspect=et/Z,M.updateProjectionMatrix(),i.setSize(et,Z,!1),!C.active&&Math.abs(M.aspect-st)>.03){if(!Ge[S].inside&&!Ge[S].exterior)P(S,!1);else if(Ge[S].minHorizontalFov||Ge[S].id==="bath"){let Wt=R(S).fov;x?x.dest.fov=Wt:(M.fov=Wt,M.updateProjectionMatrix())}}L()};function Ct(){let et=Ge.findIndex(Z=>"#"+Z.id===location.hash);et>=0?(P(et,!1),ve("drawing").scrollIntoView({block:"start"})):location.hash||P(0,!1)}ut(),P(0,!1),Ct(),window.addEventListener("hashchange",Ct),new ResizeObserver(ut).observe(Il),mi.addEventListener("webglcontextlost",et=>{et.preventDefault(),R0()}),mi.addEventListener("webglcontextrestored",()=>location.reload()),new URLSearchParams(location.search).has("export")&&(window.exportDormModel=async()=>{let{GLTFExporter:et}=await Promise.resolve().then(()=>(w0(),T0)),Z=[];r.traverse(Pt=>{Pt.material?.isShaderMaterial&&(Z.push([Pt,Pt.material]),Pt.material=new ue({color:11912388,metalness:.78,roughness:.12}))});let st;try{st=await new et().parseAsync(r,{binary:!0,onlyVisible:!1,maxTextureSize:2048})}finally{for(let[Pt,zt]of Z)Pt.material.dispose(),Pt.material=zt}let Wt=URL.createObjectURL(new Blob([st],{type:"model/gltf-binary"})),xt=document.createElement("a");xt.href=Wt,xt.download="dorm-room.glb",xt.click(),setTimeout(()=>URL.revokeObjectURL(Wt),1e4)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
