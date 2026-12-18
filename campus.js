(()=>{var be=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Im=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function Vd(e,t,n,i,s){let c=(d,f,h,m,x,g,_=13554128)=>e(t+d,f,h,m,x,g,_),l=s===6;if(i===0){c(0,1.12,.096,n,4.5,.048,6974573),c(0,-.54,.54,n,1.14,1.02,5461335),c(0,.069,.565,n,.1,1.06,8881538),c(0,2.91,.51,n,.1,.95,8223092);for(let d=0;d<5;d++)c(0,.39+.51*d,.127,n,.012,.015,5329237);c(-n/2+.21,1.11,.56,.42,4.46,1.07,7830399),c(0,3.16,.89,n,.45,1.15,10330269),s>=5&&s<=7&&(c(0,3.02,1.53,n,1.15,.19),c(0,3.61,1.53,n,.1,.34,14146266));return}if(l){c(0,1.85,.82,n,3.7,1.49);for(let d=0;d<14;d++)c(0,(d+.5)*3.7/14,1.569,n,.012,.01,10198684);c(0,1.85,1.586,.34,3.7,.04,8621710);for(let d of[-.2,.2])c(d,1.85,1.612,.05,3.7,.07,14146266);if(i===1){c(0,1.46,1.84,.12,1.23,.61,3487802),c(0,1.46,1.86,.14,1.08,.45,9870493);for(let d of[.33,.64])c(0,d,1.69,.31,.22,.22,8488840)}return}let u=s===5||s===7;if(i===1){if(c(0,1.76,.11,n,3.5,.065,3422268),!u)c(0,.48,1.24,n,.96,.16);else{c(0,1.48,.17,n-.53,2.91,.07,4671821),c(0,.04,.77,n,.08,1.38,8946810);for(let d of[-1,1])c(d*(n/2-.16),1.48,.75,.32,2.96,1.16)}c(-n/2+.18,1.85,1.08,.36,3.7,.59),c(0,3.18,1.26,n,.46,.19);return}if(i===2){let d=u?1.52:n-.24,f=u?2:5;c(0,.31,.72,n,.62,1.29),c(0,3.285,.72,n,.83,1.29),c(0,1.745,1.19,d,2.25,.08,6517888),u||c(0,1.22,1.234,d,1.16,.006,9544879);for(let h of[-1,1]){let m=(n-d)/2;c(h*(n-m)/2,1.745,.72,m,2.25,1.29)}for(let h=0;h<=f;h++)c((h/f-.5)*d,1.745,1.261,.066,2.25,.068,14146266);for(let h=0;h<f;h++)c(((h+.5)/f-.5)*d,.85,1.24,d/f-.075,.37,.014,12043206);for(let h of[.64,1.74,2.86])c(0,h,1.279,d,.055,.075,14146266);c(0,.6,1.32,d+.15,.077,.28,14146266);return}c(0,1.78,.11,n,3.5,.065,3422268),c(0,.51,1.24,n,1.02,.19),c(0,1.04,1.24,n,.075,.27,14146266),c(0,1.29,1.24,n,.045,.052,14146266);for(let d=0;d<6;d++)c(n*(d/6-.5),1.18,1.24,.034,.26,.045,14146266);for(let d=0;d<3;d++)c(n*(d/3-.5)+.14,2.24,1.16,.28,2.4,.33)}var Hd=be(()=>{});function Lm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Dm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function va(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function e1(){let e=va("canvas");return e.style.display="block",e}function yu(...e){let t="THREE."+e.shift();Mo?Mo("log",t,...e):console.log(t,...e)}function n1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ee(...e){e=n1(e);let t="THREE."+e.shift();if(Mo)Mo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function ie(...e){e=n1(e);let t="THREE."+e.shift();if(Mo)Mo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ua(...e){let t=e.join(" ");t in Wd||(Wd[t]=!0,ee(...e))}function i1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[e&255]+$n[e>>8&255]+$n[e>>16&255]+$n[e>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[n&63|128]+$n[n>>8&255]+"-"+$n[n>>16&255]+$n[n>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function me(e,t,n){return Math.max(t,Math.min(n,e))}function vu(e,t){return(e%t+t)%t}function Nm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Um(e,t,n){return e!==t?(n-e)/(t-e):0}function pa(e,t,n){return(1-n)*e+n*t}function Fm(e,t,n,i){return pa(e,t,1-Math.exp(-n*i))}function Om(e,t=1){return t-Math.abs(vu(e,t*2)-t)}function Bm(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function zm(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function km(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Gm(e,t){return e+Math.random()*(t-e)}function Vm(e){return e*(.5-Math.random())}function Hm(e){e!==void 0&&(Xd=e);let t=Xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(e){return e*da}function Xm(e){return e*So}function qm(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ym(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Mu(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Zm(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),c=a(n/2),l=r((t+i)/2),u=a((t+i)/2),d=r((t-i)/2),f=a((t-i)/2),h=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*d,c*f,o*l);break;case"YZY":e.set(c*f,o*u,c*d,o*l);break;case"ZXZ":e.set(c*d,c*f,o*u,o*l);break;case"XZX":e.set(o*u,c*m,c*h,o*l);break;case"YXY":e.set(c*h,o*u,c*m,o*l);break;case"ZYZ":e.set(c*m,c*h,o*u,o*l);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Su(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r1(e,t){if(t.constructor===Float32Array)return e;let n=Su(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function o1(e,t){if(t.constructor===Float32Array)return e;let n=Su(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function jm(){let e={enabled:!0,workingColorSpace:_a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=_o(s.r),s.g=_o(s.g),s.b=_o(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[_a]:{primaries:t,whitePoint:i,transfer:ya,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),e}function Fs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function _o(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function xh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ul.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function vh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function Ch(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Er.fromArray(e,r);let o=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),c=t.dot(Er),l=n.dot(Er),u=i.dot(Er);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function h3(e,t,n,i,s,r,a,o){let c;if(t.side===Hn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===cr,o),c===null)return null;qc.copy(o),qc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(qc);return l<n.near||l>n.far?null:{distance:l,point:qc.clone(),object:e}}function Yc(e,t,n,i,s,r,a,o,c,l){e.getVertexPosition(o,Vc),e.getVertexPosition(c,Hc),e.getVertexPosition(l,Wc);let u=h3(e,t,n,i,Vc,Hc,Wc,r0);if(u){let d=new k;er.getBarycoord(r0,Vc,Hc,Wc,d),s&&(u.uv=er.getInterpolatedAttribute(s,o,c,l,d,new vt)),r&&(u.uv1=er.getInterpolatedAttribute(r,o,c,l,d,new vt)),a&&(u.normal=er.getInterpolatedAttribute(a,o,c,l,d,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new k,materialIndex:0};er.getNormal(Vc,Hc,Wc,f.normal),u.face=f,u.barycoord=d}return u}function wu(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+d)+(c-o)/d;f*=u,h*=u,s(a,o,f,h)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}function h0(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function p3(e,t){let n=1-e;return n*n*t}function m3(e,t){return 2*(1-e)*e*t}function g3(e,t){return e*e*t}function ma(e,t,n,i){return p3(e,t)+m3(e,n)+g3(e,i)}function x3(e,t){let n=1-e;return n*n*n*t}function _3(e,t){let n=1-e;return 3*n*n*e*t}function y3(e,t){return 3*(1-e)*e*e*t}function v3(e,t){return e*e*e*t}function ga(e,t,n,i,s){return x3(e,t)+_3(e,n)+y3(e,i)+v3(e,s)}function M3(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=c1(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=E3(e,t,r,n)),e.length>80*n){o=e[0],c=e[1];let u=o,d=c;for(let f=n;f<s;f+=n){let h=e[f],m=e[f+1];h<o&&(o=h),m<c&&(c=m),h>u&&(u=h),m>d&&(d=m)}l=Math.max(u-o,d-c),l=l!==0?32767/l:0}return Ba(r,a,n,o,c,l,0),a}function c1(e,t,n,i,s){let r;if(s===O3(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=u0(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=u0(a/i|0,e[a],e[a+1],r);return r&&Ro(r,r.next)&&(ka(r),r=r.next),r}function Rr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Ro(n,n.next)||hn(n.prev,n,n.next)===0)){if(ka(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Ba(e,t,n,i,s,r,a){if(!e)return;!a&&r&&I3(e,i,s,r);let o=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(r?w3(e,i,s,r):S3(e)){t.push(c.i,e.i,l.i),ka(e),e=l.next,o=l.next;continue}if(e=l,e===o){a?a===1?(e=T3(Rr(e),t),Ba(e,t,n,i,s,r,2)):a===2&&b3(e,t,n,i,s,r):Ba(Rr(e),t,n,i,s,r,1);break}}}function S3(e){let t=e.prev,n=e,i=e.next;if(hn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,l=i.y,u=Math.min(s,r,a),d=Math.min(o,c,l),f=Math.max(s,r,a),h=Math.max(o,c,l),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&ha(s,o,r,c,a,l,m.x,m.y)&&hn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function w3(e,t,n,i){let s=e.prev,r=e,a=e.next;if(hn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,d=r.y,f=a.y,h=Math.min(o,c,l),m=Math.min(u,d,f),x=Math.max(o,c,l),g=Math.max(u,d,f),_=Vh(h,m,t,n,i),T=Vh(x,g,t,n,i),A=e.prevZ,p=e.nextZ;for(;A&&A.z>=_&&p&&p.z<=T;){if(A.x>=h&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&ha(o,u,c,d,l,f,A.x,A.y)&&hn(A.prev,A,A.next)>=0||(A=A.prevZ,p.x>=h&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&ha(o,u,c,d,l,f,p.x,p.y)&&hn(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;A&&A.z>=_;){if(A.x>=h&&A.x<=x&&A.y>=m&&A.y<=g&&A!==s&&A!==a&&ha(o,u,c,d,l,f,A.x,A.y)&&hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;p&&p.z<=T;){if(p.x>=h&&p.x<=x&&p.y>=m&&p.y<=g&&p!==s&&p!==a&&ha(o,u,c,d,l,f,p.x,p.y)&&hn(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function T3(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Ro(i,s)&&f1(i,n,n.next,s)&&za(i,s)&&za(s,i)&&(t.push(i.i,n.i,s.i),ka(n),ka(n.next),n=e=s),n=n.next}while(n!==e);return Rr(n)}function b3(e,t,n,i,s,r){let a=e;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&N3(a,o)){let c=h1(a,o);a=Rr(a,a.next),c=Rr(c,c.next),Ba(a,t,n,i,s,r,0),Ba(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function E3(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,l=c1(e,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(D3(l))}s.sort(A3);for(let r=0;r<s.length;r++)n=C3(s[r],n);return n}function A3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function C3(e,t){let n=R3(e,t);if(!n)return t;let i=h1(n,e);return Rr(i,i.next),Rr(n,n.next)}function R3(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(Ro(e,n))return n;do{if(Ro(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r&&(r=d,a=n.x<n.next.x?n:n.next,d===i))return a}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&l1(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);za(n,e)&&(d<u||d===u&&(n.x>a.x||n.x===a.x&&P3(a,n)))&&(a=n,u=d)}n=n.next}while(n!==o);return a}function P3(e,t){return hn(e.prev,e,t.prev)<0&&hn(t.next,e,e.next)<0}function I3(e,t,n,i){let s=e;do s.z===0&&(s.z=Vh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,L3(s)}function L3(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let l=0;l<n&&(o++,a=a.nextZ,!!a);l++);let c=n;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function Vh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function D3(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function l1(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function ha(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&l1(e,t,n,i,s,r,a,o)}function N3(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!U3(e,t)&&(za(e,t)&&za(t,e)&&F3(e,t)&&(hn(e.prev,e,t.prev)||hn(e,t.prev,t))||Ro(e,t)&&hn(e.prev,e,e.next)>0&&hn(t.prev,t,t.next)>0)}function hn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ro(e,t){return e.x===t.x&&e.y===t.y}function f1(e,t,n,i){let s=$c(hn(e,t,n)),r=$c(hn(e,t,i)),a=$c(hn(n,i,e)),o=$c(hn(n,i,t));return!!(s!==r&&a!==o||s===0&&Jc(e,n,t)||r===0&&Jc(e,i,t)||a===0&&Jc(n,e,i)||o===0&&Jc(n,t,i))}function Jc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function $c(e){return e>0?1:e<0?-1:0}function U3(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&f1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function za(e,t){return hn(e.prev,e,e.next)<0?hn(e,t,e.next)>=0&&hn(e,e.prev,t)>=0:hn(e,t,e.prev)<0||hn(e,e.next,t)<0}function F3(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function h1(e,t){let n=Hh(e.i,e.x,e.y),i=Hh(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function u0(e,t,n,i){let s=Hh(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ka(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Hh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O3(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}function d0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function p0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function z3(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}function k3(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}function Br(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(m0(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(m0(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function ii(e){let t={};for(let n=0;n<e.length;n++){let i=Br(e[n]);for(let s in i)t[s]=i[s]}return t}function m0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function G3(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Tu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}function mo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Kc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function d1(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function W3(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function X3(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=d1(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let c=W3(r,t,n,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function g0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function x0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function Au(e,t,n,i){let s=t4(i);switch(n){case du:return e*t;case Vl:return e*t/s.components*s.byteLength;case Hl:return e*t/s.components*s.byteLength;case lr:return e*t*2/s.components*s.byteLength;case Wl:return e*t*2/s.components*s.byteLength;case pu:return e*t*3/s.components*s.byteLength;case ss:return e*t*4/s.components*s.byteLength;case Xl:return e*t*4/s.components*s.byteLength;case $a:case Ka:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yl:case jl:return Math.max(e,16)*Math.max(t,8)/4;case ql:case Zl:return Math.max(e,8)*Math.max(t,8)/2;case Jl:case $l:case Ql:case tf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kl:case ec:case ef:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case sf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rf:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case of:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case af:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case lf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ff:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case df:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case pf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case mf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xf:case _f:case yf:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vf:case Mf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nc:case Sf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function t4(e){switch(e){case mi:case lu:return{byteLength:1,components:1};case Uo:case fu:case is:return{byteLength:2,components:1};case kl:case Gl:return{byteLength:2,components:4};case ns:case zl:case Wi:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var S0,jh,w0,Lr,T0,Lo,cr,Hn,ni,Dr,Do,Jh,$h,Kh,b0,Nr,E0,A0,C0,R0,P0,I0,L0,D0,Qh,tu,N0,U0,F0,O0,B0,z0,k0,G0,V0,il,sl,rl,yo,ol,al,cl,ll,Ul,H0,W0,vs,eu,nu,iu,su,ru,ou,au,cu,Ur,No,Fl,Ol,nr,ps,fl,Nn,X0,Ja,li,Bl,hi,mi,lu,fu,Uo,zl,ns,Wi,is,kl,Gl,Fr,hu,uu,du,pu,ss,Os,Gs,Vl,Hl,lr,Wl,Xl,$a,Ka,Qa,tc,ql,Yl,Zl,jl,Jl,$l,Kl,Ql,tf,ec,ef,nf,sf,rf,of,af,cf,lf,ff,hf,uf,df,pf,mf,gf,xf,_f,yf,vf,Mf,nc,Sf,xa,hl,el,Bh,zh,kh,Gh,q0,ic,Y0,Vs,Ue,_a,ya,Fe,nl,Z0,j0,J0,$0,mu,K0,Q0,gu,xu,t1,_u,ki,vo,Wd,Mo,s1,gs,$n,Xd,da,So,wf,vt,ti,k,mh,qd,ce,gh,Yd,Zd,we,io,ul,Jm,wo,$m,_h,fi,sn,dl,Si,Ma,pl,ae,so,$i,Km,Qm,Js,Lc,vi,jd,Jd,Gi,Sa,t3,$d,ro,Ps,Dc,ra,e3,n3,Kd,Qd,t0,e0,i3,oo,yh,ei,Us,s3,To,a1,$s,Nc,jt,Kn,wa,Ta,Ki,Is,Mh,Ls,ao,co,n0,Sh,wh,Th,bh,Eh,Ah,er,xs,Ds,Qi,Uc,lo,fo,ho,Ks,Qs,br,oa,Fc,Oc,Er,Sn,Bc,r3,es,ba,Ea,ne,o3,aa,Rh,ir,a3,zi,Ph,uo,Mi,ca,Dn,dn,Ih,c3,l3,ts,f3,Bs,Ns,Lh,zc,kc,ml,wn,i0,Ar,Gc,s0,Vc,Hc,Wc,Dh,Xc,r0,qc,Mt,Aa,Ca,po,o0,Zc,a0,u3,la,fa,_s,Cr,d3,jc,sr,c0,gl,Ra,rn,zs,Pa,Ia,Kt,La,fe,xl,wi,bo,_l,l0,f0,Nh,Uh,Fh,Eo,Da,yl,Na,Ao,Ua,Fa,Oa,vl,Co,ks,Gn,Wh,ms,pi,B3,Ga,Va,Qe,Ha,Po,ys,Vn,Pr,u1,V3,H3,Vi,Ml,Ft,Wa,Sl,wl,rr,Tl,bl,El,Al,Ti,or,Cl,Rl,Pl,Xa,ar,Il,Ll,p1,Dl,Io,qa,Oh,_0,y0,Ya,Qc,tl,ds,Za,tr,v0,M0,Qn,Xh,bi,Ir,qh,ja,go,xo,Hi,Nl,bu,q3,Eu,Y3,Z3,j3,J3,$3,K3,Q3,Yh,Ke,w_,Zh,Cu=be(()=>{S0=0,jh=1,w0=2,Lr=1,T0=2,Lo=3,cr=0,Hn=1,ni=2,Dr=0,Do=1,Jh=2,$h=3,Kh=4,b0=5,Nr=100,E0=101,A0=102,C0=103,R0=104,P0=200,I0=201,L0=202,D0=203,Qh=204,tu=205,N0=206,U0=207,F0=208,O0=209,B0=210,z0=211,k0=212,G0=213,V0=214,il=0,sl=1,rl=2,yo=3,ol=4,al=5,cl=6,ll=7,Ul=0,H0=1,W0=2,vs=0,eu=1,nu=2,iu=3,su=4,ru=5,ou=6,au=7,cu=300,Ur=301,No=302,Fl=303,Ol=304,nr=1e3,ps=1001,fl=1002,Nn=1003,X0=1004,Ja=1005,li=1006,Bl=1007,hi=1008,mi=1009,lu=1010,fu=1011,Uo=1012,zl=1013,ns=1014,Wi=1015,is=1016,kl=1017,Gl=1018,Fr=1020,hu=35902,uu=35899,du=1021,pu=1022,ss=1023,Os=1026,Gs=1027,Vl=1028,Hl=1029,lr=1030,Wl=1031,Xl=1033,$a=33776,Ka=33777,Qa=33778,tc=33779,ql=35840,Yl=35841,Zl=35842,jl=35843,Jl=36196,$l=37492,Kl=37496,Ql=37488,tf=37489,ec=37490,ef=37491,nf=37808,sf=37809,rf=37810,of=37811,af=37812,cf=37813,lf=37814,ff=37815,hf=37816,uf=37817,df=37818,pf=37819,mf=37820,gf=37821,xf=36492,_f=36494,yf=36495,vf=36283,Mf=36284,nc=36285,Sf=36286,xa=2300,hl=2301,el=2302,Bh=2303,zh=2400,kh=2401,Gh=2402,q0=3200,ic=0,Y0=1,Vs="",Ue="srgb",_a="srgb-linear",ya="linear",Fe="srgb",nl=7680,Z0=519,j0=512,J0=513,$0=514,mu=515,K0=516,Q0=517,gu=518,xu=519,t1=35044,_u="300 es",ki=2e3,vo=2001;Wd={},Mo=null;s1={[il]:il,[rl]:cl,[ol]:ol,[yo]:al,[sl]:sl,[cl]:rl,[ll]:ll,[al]:yo},gs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xd=1234567,da=Math.PI/180,So=180/Math.PI;wf={DEG2RAD:da,RAD2DEG:So,generateUUID:Or,clamp:me,euclideanModulo:vu,mapLinear:Nm,inverseLerp:Um,lerp:pa,damp:Fm,pingpong:Om,smoothstep:Bm,smootherstep:zm,randInt:km,randFloat:Gm,randFloatSpread:Vm,seededRandom:Hm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Mu,setQuaternionFromProperEuler:Zm,normalize:o1,denormalize:r1},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],h=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==f||l!==h||u!==m){let g=c*f+l*h+u*m+d*x;g<0&&(f=-f,h=-h,m=-m,x=-x,g=-g);let _=1-o;if(g<.9995){let T=Math.acos(g),A=Math.sin(T);_=Math.sin(_*T)/A,o=Math.sin(o*T)/A,c=c*_+f*o,l=l*_+h*o,u=u*_+m*o,d=d*_+x*o}else{c=c*_+f*o,l=l*_+h*o,u=u*_+m*o,d=d*_+x*o;let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}t[n]=c,t[n+1]=l,t[n+2]=u,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[a],f=r[a+1],h=r[a+2],m=r[a+3];return t[n]=o*m+u*d+c*h-l*f,t[n+1]=c*m+u*f+l*d-o*h,t[n+2]=l*m+u*h+o*f-c*d,t[n+3]=u*m-o*d-c*f-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),h=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"YZX":this._x=f*u*d+l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d-f*h*m;break;case"XZY":this._x=f*u*d-l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d+f*h*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],c=n[9],l=n[2],u=n[6],d=n[10],f=i+o+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(a-s)*h}else if(i>o&&i>d){let h=2*Math.sqrt(1+i-o-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+a)/h,this._z=(r+l)/h}else if(o>d){let h=2*Math.sqrt(1+o-i-d);this._w=(r-l)/h,this._x=(s+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-i-o);this._w=(a-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-n;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,n=Math.sin(n*l)/u,this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+s*n,this._z=this._z*c+r*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(qd.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),u=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+c*l+a*d-o*u,this.y=i+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this.z=me(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this.z=me(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,c=n.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new k,qd=new ti,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,c,l)}set(t,n,i,s,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=n,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],f=i[2],h=i[5],m=i[8],x=s[0],g=s[3],_=s[6],T=s[1],A=s[4],p=s[7],M=s[2],S=s[5],y=s[8];return r[0]=a*x+o*T+c*M,r[3]=a*g+o*A+c*S,r[6]=a*_+o*p+c*y,r[1]=l*x+u*T+d*M,r[4]=l*g+u*A+d*S,r[7]=l*_+u*p+d*y,r[2]=f*x+h*T+m*M,r[5]=f*g+h*A+m*S,r[8]=f*_+h*p+m*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return n*a*u-n*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,f=o*c-u*r,h=l*r-a*c,m=n*d+i*f+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=d*x,t[1]=(s*l-u*i)*x,t[2]=(o*i-s*a)*x,t[3]=f*x,t[4]=(u*n-s*c)*x,t[5]=(s*r-o*n)*x,t[6]=h*x,t[7]=(i*c-l*n)*x,t[8]=(a*n-i*r)*x,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+n,0,0,1),this}scale(t,n){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,n)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,n){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new ce,Yd=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we=jm();ul=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{io===void 0&&(io=va("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=io}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=va("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Fs(n[i]/255)*255):n[i]=Fs(n[i]);return{data:n,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,wo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xh(s[a].image)):r.push(xh(s[a]))}else r=xh(s);i.url=r}return n||(t.images[this.uuid]=i),i}};$m=0,_h=new k,fi=class e extends gs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ps,s=ps,r=li,a=hi,o=ss,c=mi,l=e.DEFAULT_ANISOTROPY,u=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Or(),this.name="",this.source=new wo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){ee(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ee(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case ps:t.x=t.x<0?0:1;break;case fl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case ps:t.y=t.y<0?0:1;break;case fl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=cu;fi.DEFAULT_ANISOTROPY=1;sn=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],m=c[9],x=c[2],g=c[6],_=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(l+1)/2,p=(h+1)/2,M=(_+1)/2,S=(u+f)/4,y=(d+x)/4,v=(m+g)/4;return A>p&&A>M?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=S/i,r=y/i):p>M?p<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),i=S/s,r=v/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=y/r,s=v/r),this.set(i,s,r,n),this}let T=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(d-x)/T,this.z=(f-u)/T,this.w=Math.acos((l+h+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=me(this.x,t.x,n.x),this.y=me(this.y,t.y,n.y),this.z=me(this.z,t.z,n.z),this.w=me(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=me(this.x,t,n),this.y=me(this.y,t,n),this.z=me(this.z,t,n),this.w=me(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dl=class extends gs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:li,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new sn(0,0,t,n),this.scissorTest=!1,this.viewport=new sn(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:li,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new wo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends dl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ma=class extends fi{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},pl=class extends fi{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ae=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,c,l,u,d,f,h,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,c,l,u,d,f,h,m,x,g)}set(t,n,i,s,r,a,o,c,l,u,d,f,h,m,x,g){let _=this.elements;return _[0]=t,_[4]=n,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=l,_[6]=u,_[10]=d,_[14]=f,_[3]=h,_[7]=m,_[11]=x,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),r=1/so.setFromMatrixColumn(t,1).length(),a=1/so.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,h=a*d,m=o*u,x=o*d;n[0]=c*u,n[4]=-c*d,n[8]=l,n[1]=h+m*l,n[5]=f-x*l,n[9]=-o*c,n[2]=x-f*l,n[6]=m+h*l,n[10]=a*c}else if(t.order==="YXZ"){let f=c*u,h=c*d,m=l*u,x=l*d;n[0]=f+x*o,n[4]=m*o-h,n[8]=a*l,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=h*o-m,n[6]=x+f*o,n[10]=a*c}else if(t.order==="ZXY"){let f=c*u,h=c*d,m=l*u,x=l*d;n[0]=f-x*o,n[4]=-a*d,n[8]=m+h*o,n[1]=h+m*o,n[5]=a*u,n[9]=x-f*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(t.order==="ZYX"){let f=a*u,h=a*d,m=o*u,x=o*d;n[0]=c*u,n[4]=m*l-h,n[8]=f*l+x,n[1]=c*d,n[5]=x*l+f,n[9]=h*l-m,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(t.order==="YZX"){let f=a*c,h=a*l,m=o*c,x=o*l;n[0]=c*u,n[4]=x-f*d,n[8]=m*d+h,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-l*u,n[6]=h*d+m,n[10]=f-x*d}else if(t.order==="XZY"){let f=a*c,h=a*l,m=o*c,x=o*l;n[0]=c*u,n[4]=-d,n[8]=l*u,n[1]=f*d+x,n[5]=a*u,n[9]=h*d-m,n[2]=m*d-h,n[6]=o*u,n[10]=x*d+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Km,t,Qm)}lookAt(t,n,i){let s=this.elements;return vi.subVectors(t,n),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Js.crossVectors(i,vi),Js.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Js.crossVectors(i,vi)),Js.normalize(),Lc.crossVectors(vi,Js),s[0]=Js.x,s[4]=Lc.x,s[8]=vi.x,s[1]=Js.y,s[5]=Lc.y,s[9]=vi.y,s[2]=Js.z,s[6]=Lc.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],f=i[9],h=i[13],m=i[2],x=i[6],g=i[10],_=i[14],T=i[3],A=i[7],p=i[11],M=i[15],S=s[0],y=s[4],v=s[8],C=s[12],b=s[1],P=s[5],R=s[9],G=s[13],D=s[2],W=s[6],V=s[10],z=s[14],U=s[3],F=s[7],H=s[11],Y=s[15];return r[0]=a*S+o*b+c*D+l*U,r[4]=a*y+o*P+c*W+l*F,r[8]=a*v+o*R+c*V+l*H,r[12]=a*C+o*G+c*z+l*Y,r[1]=u*S+d*b+f*D+h*U,r[5]=u*y+d*P+f*W+h*F,r[9]=u*v+d*R+f*V+h*H,r[13]=u*C+d*G+f*z+h*Y,r[2]=m*S+x*b+g*D+_*U,r[6]=m*y+x*P+g*W+_*F,r[10]=m*v+x*R+g*V+_*H,r[14]=m*C+x*G+g*z+_*Y,r[3]=T*S+A*b+p*D+M*U,r[7]=T*y+A*P+p*W+M*F,r[11]=T*v+A*R+p*V+M*H,r[15]=T*C+A*G+p*z+M*Y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],f=t[10],h=t[14],m=t[3],x=t[7],g=t[11],_=t[15],T=c*h-l*f,A=o*h-l*d,p=o*f-c*d,M=a*h-l*u,S=a*f-c*u,y=a*d-o*u;return n*(x*T-g*A+_*p)-i*(m*T-g*M+_*S)+s*(m*A-x*M+_*y)-r*(m*p-x*S+g*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],u=t[10];return n*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],f=t[10],h=t[11],m=t[12],x=t[13],g=t[14],_=t[15],T=n*o-i*a,A=n*c-s*a,p=n*l-r*a,M=i*c-s*o,S=i*l-r*o,y=s*l-r*c,v=u*x-d*m,C=u*g-f*m,b=u*_-h*m,P=d*g-f*x,R=d*_-h*x,G=f*_-h*g,D=T*G-A*R+p*P+M*b-S*C+y*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return t[0]=(o*G-c*R+l*P)*W,t[1]=(s*R-i*G-r*P)*W,t[2]=(x*y-g*S+_*M)*W,t[3]=(f*S-d*y-h*M)*W,t[4]=(c*b-a*G-l*C)*W,t[5]=(n*G-s*b+r*C)*W,t[6]=(g*p-m*y-_*A)*W,t[7]=(u*y-f*p+h*A)*W,t[8]=(a*R-o*b+l*v)*W,t[9]=(i*b-n*R-r*v)*W,t[10]=(m*S-x*p+_*T)*W,t[11]=(d*p-u*S-h*T)*W,t[12]=(o*C-a*P-c*v)*W,t[13]=(n*P-i*C+s*v)*W,t[14]=(x*A-m*M-g*T)*W,t[15]=(u*M-d*A+f*T)*W,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,c=n._w,l=r+r,u=a+a,d=o+o,f=r*l,h=r*u,m=r*d,x=a*u,g=a*d,_=o*d,T=c*l,A=c*u,p=c*d,M=i.x,S=i.y,y=i.z;return s[0]=(1-(x+_))*M,s[1]=(h+p)*M,s[2]=(m-A)*M,s[3]=0,s[4]=(h-p)*S,s[5]=(1-(f+_))*S,s[6]=(g+T)*S,s[7]=0,s[8]=(m+A)*y,s[9]=(g-T)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=so.set(s[0],s[1],s[2]).length(),o=so.set(s[4],s[5],s[6]).length(),c=so.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$i.copy(this);let l=1/a,u=1/o,d=1/c;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=u,$i.elements[5]*=u,$i.elements[6]*=u,$i.elements[8]*=d,$i.elements[9]*=d,$i.elements[10]*=d,n.setFromRotationMatrix($i),i.x=a,i.y=o,i.z=c,this}makePerspective(t,n,i,s,r,a,o=ki,c=!1){let l=this.elements,u=2*r/(n-t),d=2*r/(i-s),f=(n+t)/(n-t),h=(i+s)/(i-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===ki)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===vo)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=ki,c=!1){let l=this.elements,u=2/(n-t),d=2/(i-s),f=-(n+t)/(n-t),h=-(i+s)/(i-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===ki)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===vo)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},so=new k,$i=new ae,Km=new k(0,0,0),Qm=new k(1,1,1),Js=new k,Lc=new k,vi=new k,jd=new ae,Jd=new ti,Gi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t3=0,$d=new k,ro=new ti,Ps=new ae,Dc=new k,ra=new k,e3=new k,n3=new ti,Kd=new k(1,0,0),Qd=new k(0,1,0),t0=new k(0,0,1),e0={type:"added"},i3={type:"removed"},oo={type:"childadded",child:null},yh={type:"childremoved",child:null},ei=class e extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new k,n=new Gi,i=new ti,s=new k(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new ce}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ro.setFromAxisAngle(t,n),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,n){return ro.setFromAxisAngle(t,n),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(t0,t)}translateOnAxis(t,n){return $d.copy(t).applyQuaternion(this.quaternion),this.position.add($d.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(t0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ps.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Dc.copy(t):Dc.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ps.lookAt(ra,Dc,this.up):Ps.lookAt(Dc,ra,this.up),this.quaternion.setFromRotationMatrix(Ps),s&&(Ps.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(Ps),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(e0),oo.child=t,this.dispatchEvent(oo),oo.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(i3),yh.child=t,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(e0),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,e3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,n3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(n){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),h=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new k(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Us=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},s3={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=n.getJointPose(x,i),_=this._getHandJoint(l,x);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&f>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s3)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Us;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},a1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},Nc={h:0,s:0,l:0};jt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=we.workingColorSpace){return this.r=t,this.g=n,this.b=i,we.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=we.workingColorSpace){if(t=vu(t,1),n=me(n,0,1),i=me(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=vh(a,r,t+1/3),this.g=vh(a,r,t),this.b=vh(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,n=Ue){function i(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ue){let i=a1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return we.workingToColorSpace(Kn.copy(this),t),Math.round(me(Kn.r*255,0,255))*65536+Math.round(me(Kn.g*255,0,255))*256+Math.round(me(Kn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=we.workingColorSpace){we.workingToColorSpace(Kn.copy(this),n);let i=Kn.r,s=Kn.g,r=Kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,n=we.workingColorSpace){return we.workingToColorSpace(Kn.copy(this),n),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=Ue){we.workingToColorSpace(Kn.copy(this),t);let n=Kn.r,i=Kn.g,s=Kn.b;return t!==Ue?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL($s),this.setHSL($s.h+t,$s.s+n,$s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL($s),t.getHSL(Nc);let i=pa($s.h,Nc.h,n),s=pa($s.s,Nc.s,n),r=pa($s.l,Nc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new jt;jt.NAMES=a1;wa=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ta=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Ki=new k,Is=new k,Mh=new k,Ls=new k,ao=new k,co=new k,n0=new k,Sh=new k,wh=new k,Th=new k,bh=new sn,Eh=new sn,Ah=new sn,er=class e{constructor(t=new k,n=new k,i=new k){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Ki.subVectors(t,n),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){Ki.subVectors(s,n),Is.subVectors(i,n),Mh.subVectors(t,n);let a=Ki.dot(Ki),o=Ki.dot(Is),c=Ki.dot(Mh),l=Is.dot(Is),u=Is.dot(Mh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-h-m,m,h)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(t,n,i,s,r,a,o,c){return this.getBarycoord(t,n,i,s,Ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ls.x),c.addScaledVector(a,Ls.y),c.addScaledVector(o,Ls.z),c)}static getInterpolatedAttribute(t,n,i,s,r,a){return bh.setScalar(0),Eh.setScalar(0),Ah.setScalar(0),bh.fromBufferAttribute(t,n),Eh.fromBufferAttribute(t,i),Ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(bh,r.x),a.addScaledVector(Eh,r.y),a.addScaledVector(Ah,r.z),a}static isFrontFacing(t,n,i,s){return Ki.subVectors(i,n),Is.subVectors(t,n),Ki.cross(Is).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ki.subVectors(this.c,this.b),Is.subVectors(this.a,this.b),Ki.cross(Is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;ao.subVectors(s,i),co.subVectors(r,i),Sh.subVectors(t,i);let c=ao.dot(Sh),l=co.dot(Sh);if(c<=0&&l<=0)return n.copy(i);wh.subVectors(t,s);let u=ao.dot(wh),d=co.dot(wh);if(u>=0&&d<=u)return n.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),n.copy(i).addScaledVector(ao,a);Th.subVectors(t,r);let h=ao.dot(Th),m=co.dot(Th);if(m>=0&&h<=m)return n.copy(r);let x=h*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),n.copy(i).addScaledVector(co,o);let g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return n0.subVectors(r,s),o=(d-u)/(d-u+(h-m)),n.copy(s).addScaledVector(n0,o);let _=1/(g+x+f);return a=x*_,o=f*_,n.copy(i).addScaledVector(ao,a).addScaledVector(co,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xs=class{constructor(t=new k(1/0,1/0,1/0),n=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Qi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Qi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Qi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uc.copy(i.boundingBox)),Uc.applyMatrix4(t.matrixWorld),this.union(Uc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Fc.subVectors(this.max,oa),lo.subVectors(t.a,oa),fo.subVectors(t.b,oa),ho.subVectors(t.c,oa),Ks.subVectors(fo,lo),Qs.subVectors(ho,fo),br.subVectors(lo,ho);let n=[0,-Ks.z,Ks.y,0,-Qs.z,Qs.y,0,-br.z,br.y,Ks.z,0,-Ks.x,Qs.z,0,-Qs.x,br.z,0,-br.x,-Ks.y,Ks.x,0,-Qs.y,Qs.x,0,-br.y,br.x,0];return!Ch(n,lo,fo,ho,Fc)||(n=[1,0,0,0,1,0,0,0,1],!Ch(n,lo,fo,ho,Fc))?!1:(Oc.crossVectors(Ks,Qs),n=[Oc.x,Oc.y,Oc.z],Ch(n,lo,fo,ho,Fc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ds=[new k,new k,new k,new k,new k,new k,new k,new k],Qi=new k,Uc=new xs,lo=new k,fo=new k,ho=new k,Ks=new k,Qs=new k,br=new k,oa=new k,Fc=new k,Oc=new k,Er=new k;Sn=new k,Bc=new vt,r3=0,es=class extends gs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:r3++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=t1,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?Su(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Bc.fromBufferAttribute(this,n),Bc.applyMatrix3(t),this.setXY(n,Bc.x,Bc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix3(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(t),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):r1(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):o1(t,this.array)}},ba=class extends es{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Ea=class extends es{constructor(t,n,i){super(new Uint32Array(t),n,i)}},ne=class extends es{constructor(t,n,i){super(new Float32Array(t),n,i)}},o3=new xs,aa=new k,Rh=new k,ir=class{constructor(t=new k,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):o3.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let n=aa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(Rh)),this.expandByPoint(aa.copy(t.center).sub(Rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},a3=0,zi=new ae,Ph=new ei,uo=new k,Mi=new xs,ca=new xs,Dn=new k,dn=class e extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a3++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lm(t)?Ea:ba)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,n,i){return zi.makeTranslation(t,n,i),this.applyMatrix4(zi),this}scale(t,n,i){return zi.makeScale(t,n,i),this.applyMatrix4(zi),this}lookAt(t){return Ph.lookAt(t),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(Dn.addVectors(Mi.min,ca.min),Mi.expandByPoint(Dn),Dn.addVectors(Mi.max,ca.max),Mi.expandByPoint(Dn)):(Mi.expandByPoint(ca.min),Mi.expandByPoint(ca.max))}Mi.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Dn));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Dn.fromBufferAttribute(o,l),c&&(uo.fromBufferAttribute(t,l),Dn.add(uo)),s=Math.max(s,i.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new es(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new k,c[C]=new k;let u=new k,d=new k,f=new k,h=new vt,m=new vt,x=new vt,g=new k,_=new k;function T(C,b,P){l[C]=l[b]=l[P]=1,u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,b),f.fromBufferAttribute(i,P),h.fromBufferAttribute(r,C),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,P),d.sub(u),f.sub(u),m.sub(h),x.sub(h);let R=1/(m.x*x.y-x.x*m.y);isFinite(R)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(R),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(R),o[C].add(g),o[b].add(g),o[P].add(g),c[C].add(_),c[b].add(_),c[P].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let C=0,b=A.length;C<b;++C){let P=A[C],R=P.start,G=P.count;for(let D=R,W=R+G;D<W;D+=3)T(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let p=new k,M=new k,S=new k,y=new k;function v(C){S.fromBufferAttribute(s,C),y.copy(S);let b=o[C];p.copy(b),p.sub(S.multiplyScalar(S.dot(b))).normalize(),M.crossVectors(y,b);let R=M.dot(c[C])<0?-1:1;a.setXYZW(C,p.x,p.y,p.z,R)}for(let C=0,b=i.count;C<b;++C)l[C]&&v(C);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new es(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,d=new k;if(t)for(let f=0,h=t.count;f<h;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(n,m),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,h=n.count;f<h;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),a.fromBufferAttribute(n,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Dn.fromBufferAttribute(t,n),Dn.normalize(),t.setXYZ(n,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,f=new l.constructor(c.length*u),h=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?h=c[x]*o.data.stride+o.offset:h=c[x]*u;for(let _=0;_<u;_++)f[m++]=l[h++]}return new es(f,u,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);n.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=t(f,i);c.push(h)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(n))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(n));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new k,c3=new k,l3=new ce,ts=class{constructor(t=new k(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Ih.subVectors(i,n).cross(c3.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||l3.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},f3=0,Bs=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f3++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Do,this.side=cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qh,this.blendDst=tu,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=yo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){ee(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ee(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ts().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=new k,Lh=new k,zc=new k,kc=new k,ml=class{constructor(t=new k,n=new k(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ns)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ns.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ns.copy(this.origin).addScaledVector(this.direction,n),Ns.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Lh.copy(t).add(n).multiplyScalar(.5),zc.copy(n).sub(t).normalize(),kc.copy(this.origin).sub(Lh);let r=t.distanceTo(n)*.5,a=-this.direction.dot(zc),o=kc.dot(this.direction),c=-kc.dot(zc),l=kc.lengthSq(),u=Math.abs(1-a*a),d,f,h,m;if(u>0)if(d=a*c-o,f=a*o-c,m=r*u,d>=0)if(f>=-m)if(f<=m){let x=1/u;d*=x,f*=x,h=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),h=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Lh).addScaledVector(zc,f),h}intersectSphere(t,n){if(t.radius<0)return null;Ns.subVectors(t.center,this.origin);let i=Ns.dot(this.direction),s=Ns.dot(Ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ns)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=t.x-a.x,f=t.y-a.y,h=t.z-a.z,m=n.x-a.x,x=n.y-a.y,g=n.z-a.z,_=i.x-a.x,T=i.y-a.y,A=i.z-a.z,p=Math.abs(c),M=Math.abs(l),S=Math.abs(u),y,v,C,b,P,R,G,D,W,V,z,U;if(p>=M&&p>=S?(C=c,R=d,W=m,U=_,c>=0?(y=l,v=u,b=f,P=h,G=x,D=g,V=T,z=A):(y=u,v=l,b=h,P=f,G=g,D=x,V=A,z=T)):M>=S?(C=l,R=f,W=x,U=T,l>=0?(y=u,v=c,b=h,P=d,G=g,D=m,V=A,z=_):(y=c,v=u,b=d,P=h,G=m,D=g,V=_,z=A)):(C=u,R=h,W=g,U=A,u>=0?(y=c,v=l,b=d,P=f,G=m,D=x,V=_,z=T):(y=l,v=c,b=f,P=d,G=x,D=m,V=T,z=_)),C===0)return null;let F=y/C,H=v/C,Y=1/C,j=b-F*R,q=P-H*R,$=G-F*W,w=D-H*W,B=V-F*U,E=z-H*U,N=B*w-E*$,K=j*E-q*B,lt=$*q-w*j;if(s){if(N<0||K<0||lt<0)return null}else if((N<0||K<0||lt<0)&&(N>0||K>0||lt>0))return null;let ct=N+K+lt;if(ct===0)return null;let ft=Y*(N*R+K*W+lt*U);return(ct>0?ft<0:ft>0)?null:this.at(ft/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},i0=new ae,Ar=new ml,Gc=new ir,s0=new k,Vc=new k,Hc=new k,Wc=new k,Dh=new k,Xc=new k,r0=new k,qc=new k,Mt=class extends ei{constructor(t=new dn,n=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(Dh.fromBufferAttribute(d,t),a?Xc.addScaledVector(Dh,u):Xc.addScaledVector(Dh.sub(n),u))}n.add(Xc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(Gc.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Gc,s0)===null||Ar.origin.distanceToSquared(s0)>(t.far-t.near)**2))&&(i0.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(i0),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ar)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],_=a[g.materialIndex],T=Math.max(g.start,h.start),A=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let p=T,M=A;p<M;p+=3){let S=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=Yc(this,_,t,i,l,u,d,S,y,v),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(o.count,h.start+h.count);for(let g=m,_=x;g<_;g+=3){let T=o.getX(g),A=o.getX(g+1),p=o.getX(g+2);s=Yc(this,a,t,i,l,u,d,T,A,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],_=a[g.materialIndex],T=Math.max(g.start,h.start),A=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let p=T,M=A;p<M;p+=3){let S=p,y=p+1,v=p+2;s=Yc(this,_,t,i,l,u,d,S,y,v),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let m=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let g=m,_=x;g<_;g+=3){let T=g,A=g+1,p=g+2;s=Yc(this,a,t,i,l,u,d,T,A,p),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Aa=class extends fi{constructor(t=null,n=1,i=1,s,r,a,o,c,l=Nn,u=Nn,d,f){super(null,a,o,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ca=class extends es{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new ae,o0=new ae,Zc=[],a0=new xs,u3=new ae,la=new Mt,fa=new ir,_s=class extends Mt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,u3)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new xs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,po),a0.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(a0)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ir),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,po),fa.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(fa)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),t.ray.intersectsSphere(fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),o0.multiplyMatrices(i,po),la.matrixWorld=o0,la.raycast(t,Zc);for(let a=0,o=Zc.length;a<o;a++){let c=Zc[a];c.instanceId=r,c.object=this,n.push(c)}Zc.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,Vl,Wi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cr=new ir,d3=new vt(.5,.5),jc=new k,sr=class{constructor(t=new ts,n=new ts,i=new ts,s=new ts,r=new ts,a=new ts){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],h=r[7],m=r[8],x=r[9],g=r[10],_=r[11],T=r[12],A=r[13],p=r[14],M=r[15];if(s[0].setComponents(l-a,h-u,_-m,M-T).normalize(),s[1].setComponents(l+a,h+u,_+m,M+T).normalize(),s[2].setComponents(l+o,h+d,_+x,M+A).normalize(),s[3].setComponents(l-o,h-d,_-x,M-A).normalize(),i)s[4].setComponents(c,f,g,p).normalize(),s[5].setComponents(l-c,h-f,_-g,M-p).normalize();else if(s[4].setComponents(l-c,h-f,_-g,M-p).normalize(),n===ki)s[5].setComponents(l+c,h+f,_+g,M+p).normalize();else if(n===vo)s[5].setComponents(c,f,g,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let n=d3.distanceTo(t.center);return Cr.radius=.7071067811865476+n,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(jc.x=s.normal.x>0?t.max.x:t.min.x,jc.y=s.normal.y>0?t.max.y:t.min.y,jc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c0=new ae,gl=class e{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];c0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new sr),i[s].setFromProjectionMatrix(c0,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new sr),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Ra=class extends fi{constructor(t=[],n=Ur,i,s,r,a,o,c,l,u){super(t,n,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rn=class extends fi{constructor(t,n,i,s,r,a,o,c,l){super(t,n,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},zs=class extends fi{constructor(t,n,i=ns,s,r,a,o=Nn,c=Nn,l,u=Os,d=1){if(u!==Os&&u!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:d};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Pa=class extends zs{constructor(t,n=ns,i=Ur,s,r,a=Nn,o=Nn,c,l=Os){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,n,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ia=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kt=class e extends dn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],f=0,h=0;m("z","y","x",-1,-1,i,n,t,a,r,0),m("z","y","x",1,-1,i,n,-t,a,r,1),m("x","z","y",1,1,t,i,n,s,a,2),m("x","z","y",1,-1,t,i,-n,s,a,3),m("x","y","z",1,-1,t,n,i,s,r,4),m("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2));function m(x,g,_,T,A,p,M,S,y,v,C){let b=p/y,P=M/v,R=p/2,G=M/2,D=S/2,W=y+1,V=v+1,z=0,U=0,F=new k;for(let H=0;H<V;H++){let Y=H*P-G;for(let j=0;j<W;j++){let q=j*b-R;F[x]=q*T,F[g]=Y*A,F[_]=D,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[_]=S>0?1:-1,u.push(F.x,F.y,F.z),d.push(j/y),d.push(1-H/v),z+=1}}for(let H=0;H<v;H++)for(let Y=0;Y<y;Y++){let j=f+Y+W*H,q=f+Y+W*(H+1),$=f+(Y+1)+W*(H+1),w=f+(Y+1)+W*H;c.push(j,q,w),c.push(q,$,w),U+=6}o.addGroup(h,U,C),h+=U,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},La=class e extends dn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],c=[],l=new k,u=new vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=n;d++,f+=3){let h=i+d/n*s;l.x=t*Math.cos(h),l.y=t*Math.sin(h),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=n;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fe=class e extends dn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],m=0,x=[],g=i/2,_=0;T(),a===!1&&(t>0&&A(!0),n>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(h,2));function T(){let p=new k,M=new k,S=0,y=(n-t)/i;for(let v=0;v<=r;v++){let C=[],b=v/r,P=b*(n-t)+t;for(let R=0;R<=s;R++){let G=R/s,D=G*c+o,W=Math.sin(D),V=Math.cos(D);M.x=P*W,M.y=-b*i+g,M.z=P*V,d.push(M.x,M.y,M.z),p.set(W,y,V).normalize(),f.push(p.x,p.y,p.z),h.push(G,1-b),C.push(m++)}x.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let b=x[C][v],P=x[C+1][v],R=x[C+1][v+1],G=x[C][v+1];(t>0||C!==0)&&(u.push(b,P,G),S+=3),(n>0||C!==r-1)&&(u.push(P,R,G),S+=3)}l.addGroup(_,S,0),_+=S}function A(p){let M=m,S=new vt,y=new k,v=0,C=p===!0?t:n,b=p===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,g*b,0),f.push(0,b,0),h.push(.5,.5),m++;let P=m;for(let R=0;R<=s;R++){let D=R/s*c+o,W=Math.cos(D),V=Math.sin(D);y.x=C*V,y.y=g*b,y.z=C*W,d.push(y.x,y.y,y.z),f.push(0,b,0),S.x=W*.5+.5,S.y=V*.5*b+.5,h.push(S.x,S.y),m++}for(let R=0;R<s;R++){let G=M+R,D=P+R;p===!0?u.push(D,D+1,G):u.push(D+1,D,G),v+=3}l.addGroup(_,v,p===!0?1:2),_+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xl=class e extends dn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(T){let A=new k,p=new k,M=new k;for(let S=0;S<n.length;S+=3)h(n[S+0],A),h(n[S+1],p),h(n[S+2],M),c(A,p,M,T)}function c(T,A,p,M){let S=M+1,y=[];for(let v=0;v<=S;v++){y[v]=[];let C=T.clone().lerp(p,v/S),b=A.clone().lerp(p,v/S),P=S-v;for(let R=0;R<=P;R++)R===0&&v===S?y[v][R]=C:y[v][R]=C.clone().lerp(b,R/P)}for(let v=0;v<S;v++)for(let C=0;C<2*(S-v)-1;C++){let b=Math.floor(C/2);C%2===0?(f(y[v][b+1]),f(y[v+1][b]),f(y[v][b])):(f(y[v][b+1]),f(y[v+1][b+1]),f(y[v+1][b]))}}function l(T){let A=new k;for(let p=0;p<r.length;p+=3)A.x=r[p+0],A.y=r[p+1],A.z=r[p+2],A.normalize().multiplyScalar(T),r[p+0]=A.x,r[p+1]=A.y,r[p+2]=A.z}function u(){let T=new k;for(let A=0;A<r.length;A+=3){T.x=r[A+0],T.y=r[A+1],T.z=r[A+2];let p=g(T)/2/Math.PI+.5,M=_(T)/Math.PI+.5;a.push(p,1-M)}m(),d()}function d(){for(let T=0;T<a.length;T+=6){let A=a[T+0],p=a[T+2],M=a[T+4],S=Math.max(A,p,M),y=Math.min(A,p,M);S>.9&&y<.1&&(A<.2&&(a[T+0]+=1),p<.2&&(a[T+2]+=1),M<.2&&(a[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function h(T,A){let p=T*3;A.x=t[p+0],A.y=t[p+1],A.z=t[p+2]}function m(){let T=new k,A=new k,p=new k,M=new k,S=new vt,y=new vt,v=new vt;for(let C=0,b=0;C<r.length;C+=9,b+=6){T.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),p.set(r[C+6],r[C+7],r[C+8]),S.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),v.set(a[b+4],a[b+5]),M.copy(T).add(A).add(p).divideScalar(3);let P=g(M);x(S,b+0,T,P),x(y,b+2,A,P),x(v,b+4,p,P)}}function x(T,A,p,M){M<0&&T.x===1&&(a[A]=T.x-1),p.x===0&&p.z===0&&(a[A]=M/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function _(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,h=(a-u)/f;return(s+h)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=n||(a.isVector2?new vt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new k,s=[],r=[],a=[],o=new k,c=new ae;for(let h=0;h<=t;h++){let m=h/t;s[h]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let h=1;h<=t;h++){if(r[h]=r[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(s[h-1],s[h]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(me(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(o,m))}a[h].crossVectors(s[h],r[h])}if(n===!0){let h=Math.acos(me(r[0].dot(r[t]),-1,1));h/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(h=-h);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},bo=class extends wi{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,n=new vt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_l=class extends bo{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};l0=new k,f0=new k,Nh=new wu,Uh=new wu,Fh=new wu,Eo=class extends wi{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new k){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(f0.subVectors(s[0],s[1]).add(s[0]),l=f0);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(l0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=l0),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Nh.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,m,x,g),Uh.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,m,x,g),Fh.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Uh.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Fh.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return i.set(Nh.calc(c),Uh.calc(c),Fh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Da=class extends wi{constructor(t=new vt,n=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yl=class extends wi{constructor(t=new k,n=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new k){let i=n,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ga(t,s.x,r.x,a.x,o.x),ga(t,s.y,r.y,a.y,o.y),ga(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends wi{constructor(t=new vt,n=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new vt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends wi{constructor(t=new k,n=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new k){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new k){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends wi{constructor(t=new vt,n=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends wi{constructor(t=new k,n=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new k){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(ma(t,s.x,r.x,a.x),ma(t,s.y,r.y,a.y),ma(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new vt){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(h0(o,c.x,l.x,u.x,d.x),h0(o,c.y,l.y,u.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new vt().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:_l,CatmullRomCurve3:Eo,CubicBezierCurve:Da,CubicBezierCurve3:yl,EllipseCurve:bo,LineCurve:Na,LineCurve3:Ao,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Oa}),Co=class extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new vl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ks=class extends Co{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Na(this.currentPoint.clone(),new vt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new Ua(this.currentPoint.clone(),new vt(t,n),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let o=new Da(this.currentPoint.clone(),new vt(t,n),new vt(i,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Oa(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,n+c,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,n+u,i,s,r,a,o,c),this}absellipse(t,n,i,s,r,a,o,c){let l=new bo(t,n,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gn=class extends ks{constructor(t){super(t),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new ks().fromJSON(s))}return this}};Wh=class{static triangulate(t,n,i=2){return M3(t,n,i)}},ms=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];d0(t),p0(i,t);let a=t.length;n.forEach(d0);for(let c=0;c<n.length;c++)s.push(a),a+=n[c].length,p0(i,n[c]);let o=Wh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};pi=class e extends dn{constructor(t=new Gn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,h=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:h-.1,x=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,T=n.UVGenerator!==void 0?n.UVGenerator:B3,A,p=!1,M,S,y,v;if(_){A=_.getSpacedPoints(u),p=!0,f=!1;let it=_.isCatmullRomCurve3?_.closed:!1;M=_.computeFrenetFrames(u,it),S=new k,y=new k,v=new k}f||(g=0,h=0,m=0,x=0);let C=o.extractPoints(l),b=C.shape,P=C.holes;if(!ms.isClockWise(b)){b=b.reverse();for(let it=0,Q=P.length;it<Q;it++){let ot=P[it];ms.isClockWise(ot)&&(P[it]=ot.reverse())}}function G(it){let ot=10000000000000001e-36,_t=it[0];for(let xt=1;xt<=it.length;xt++){let Bt=xt%it.length,Ot=it[Bt],se=Ot.x-_t.x,Wt=Ot.y-_t.y,qt=se*se+Wt*Wt,Z=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(_t.x),Math.abs(_t.y)),Ne=ot*Z*Z;if(qt<=Ne){it.splice(Bt,1),xt--;continue}_t=Ot}}G(b),P.forEach(G);let D=P.length,W=b;for(let it=0;it<D;it++){let Q=P[it];b=b.concat(Q)}function V(it,Q,ot){return Q||ie("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,ot)}let z=b.length;function U(it,Q,ot){let _t,xt,Bt,Ot=it.x-Q.x,se=it.y-Q.y,Wt=ot.x-it.x,qt=ot.y-it.y,Z=Ot*Ot+se*se,Ne=Ot*qt-se*Wt;if(Math.abs(Ne)>Number.EPSILON){let _e=Math.sqrt(Z),He=Math.sqrt(Wt*Wt+qt*qt),Pt=Q.x-se/_e,un=Q.y+Ot/_e,Qt=ot.x-qt/He,re=ot.y+Wt/He,O=((Qt-Pt)*qt-(re-un)*Wt)/(Ot*qt-se*Wt);_t=Pt+Ot*O-it.x,xt=un+se*O-it.y;let I=_t*_t+xt*xt;if(I<=2)return new vt(_t,xt);Bt=Math.sqrt(I/2)}else{let _e=!1;Ot>Number.EPSILON?Wt>Number.EPSILON&&(_e=!0):Ot<-Number.EPSILON?Wt<-Number.EPSILON&&(_e=!0):Math.sign(se)===Math.sign(qt)&&(_e=!0),_e?(_t=-se,xt=Ot,Bt=Math.sqrt(Z)):(_t=Ot,xt=se,Bt=Math.sqrt(Z/2))}return new vt(_t/Bt,xt/Bt)}let F=[];for(let it=0,Q=W.length,ot=Q-1,_t=it+1;it<Q;it++,ot++,_t++)ot===Q&&(ot=0),_t===Q&&(_t=0),F[it]=U(W[it],W[ot],W[_t]);let H=[],Y,j=F.concat();for(let it=0,Q=D;it<Q;it++){let ot=P[it];Y=[];for(let _t=0,xt=ot.length,Bt=xt-1,Ot=_t+1;_t<xt;_t++,Bt++,Ot++)Bt===xt&&(Bt=0),Ot===xt&&(Ot=0),Y[_t]=U(ot[_t],ot[Bt],ot[Ot]);H.push(Y),j=j.concat(Y)}let q;if(g===0)q=ms.triangulateShape(W,P);else{let it=[],Q=[];for(let ot=0;ot<g;ot++){let _t=ot/g,xt=h*Math.cos(_t*Math.PI/2),Bt=m*Math.sin(_t*Math.PI/2)+x;for(let Ot=0,se=W.length;Ot<se;Ot++){let Wt=V(W[Ot],F[Ot],Bt);K(Wt.x,Wt.y,-xt),_t===0&&it.push(Wt)}for(let Ot=0,se=D;Ot<se;Ot++){let Wt=P[Ot];Y=H[Ot];let qt=[];for(let Z=0,Ne=Wt.length;Z<Ne;Z++){let _e=V(Wt[Z],Y[Z],Bt);K(_e.x,_e.y,-xt),_t===0&&qt.push(_e)}_t===0&&Q.push(qt)}}q=ms.triangulateShape(it,Q)}let $=q.length,w=m+x;for(let it=0;it<z;it++){let Q=f?V(b[it],j[it],w):b[it];p?(y.copy(M.normals[0]).multiplyScalar(Q.x),S.copy(M.binormals[0]).multiplyScalar(Q.y),v.copy(A[0]).add(y).add(S),K(v.x,v.y,v.z)):K(Q.x,Q.y,0)}for(let it=1;it<=u;it++)for(let Q=0;Q<z;Q++){let ot=f?V(b[Q],j[Q],w):b[Q];p?(y.copy(M.normals[it]).multiplyScalar(ot.x),S.copy(M.binormals[it]).multiplyScalar(ot.y),v.copy(A[it]).add(y).add(S),K(v.x,v.y,v.z)):K(ot.x,ot.y,d/u*it)}for(let it=g-1;it>=0;it--){let Q=it/g,ot=h*Math.cos(Q*Math.PI/2),_t=m*Math.sin(Q*Math.PI/2)+x;for(let xt=0,Bt=W.length;xt<Bt;xt++){let Ot=V(W[xt],F[xt],_t);K(Ot.x,Ot.y,d+ot)}for(let xt=0,Bt=P.length;xt<Bt;xt++){let Ot=P[xt];Y=H[xt];for(let se=0,Wt=Ot.length;se<Wt;se++){let qt=V(Ot[se],Y[se],_t);p?K(qt.x,qt.y+A[u-1].y,A[u-1].x+ot):K(qt.x,qt.y,d+ot)}}}B(),E();function B(){let it=s.length/3;if(f){let Q=0,ot=z*Q;for(let _t=0;_t<$;_t++){let xt=q[_t];lt(xt[2]+ot,xt[1]+ot,xt[0]+ot)}Q=u+g*2,ot=z*Q;for(let _t=0;_t<$;_t++){let xt=q[_t];lt(xt[0]+ot,xt[1]+ot,xt[2]+ot)}}else{for(let Q=0;Q<$;Q++){let ot=q[Q];lt(ot[2],ot[1],ot[0])}for(let Q=0;Q<$;Q++){let ot=q[Q];lt(ot[0]+z*u,ot[1]+z*u,ot[2]+z*u)}}i.addGroup(it,s.length/3-it,0)}function E(){let it=s.length/3,Q=0;N(W,Q),Q+=W.length;for(let ot=0,_t=P.length;ot<_t;ot++){let xt=P[ot];N(xt,Q),Q+=xt.length}i.addGroup(it,s.length/3-it,1)}function N(it,Q){let ot=it.length;for(;--ot>=0;){let _t=ot,xt=ot-1;xt<0&&(xt=it.length-1);for(let Bt=0,Ot=u+g*2;Bt<Ot;Bt++){let se=z*Bt,Wt=z*(Bt+1),qt=Q+_t+se,Z=Q+xt+se,Ne=Q+xt+Wt,_e=Q+_t+Wt;ct(qt,Z,Ne,_e)}}}function K(it,Q,ot){c.push(it),c.push(Q),c.push(ot)}function lt(it,Q,ot){ft(it),ft(Q),ft(ot);let _t=s.length/3,xt=T.generateTopUV(i,s,_t-3,_t-2,_t-1);Ct(xt[0]),Ct(xt[1]),Ct(xt[2])}function ct(it,Q,ot,_t){ft(it),ft(Q),ft(_t),ft(Q),ft(ot),ft(_t);let xt=s.length/3,Bt=T.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);Ct(Bt[0]),Ct(Bt[1]),Ct(Bt[3]),Ct(Bt[1]),Ct(Bt[2]),Ct(Bt[3])}function ft(it){s.push(c[it*3+0]),s.push(c[it*3+1]),s.push(c[it*3+2])}function Ct(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return z3(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=n[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vl[s.type]().fromJSON(s)),new e(i,t.options)}},B3={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new vt(r,a),new vt(o,c),new vt(l,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],d=t[i*3+2],f=t[s*3],h=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new vt(a,1-c),new vt(l,1-d),new vt(f,1-m),new vt(x,1-_)]:[new vt(o,1-c),new vt(u,1-d),new vt(h,1-m),new vt(g,1-_)]}};Ga=class e extends xl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Va=class e extends dn{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=me(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/n,d=new k,f=new vt,h=new k,m=new k,x=new k,g=0,_=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:g=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,h.x=_*1,h.y=-g,h.z=_*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=t[T+1].x-t[T].x,_=t[T+1].y-t[T].y,h.x=_*1,h.y=-g,h.z=_*0,m.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(m)}for(let T=0;T<=n;T++){let A=i+T*u*s,p=Math.sin(A),M=Math.cos(A);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*p,d.y=t[S].y,d.z=t[S].x*M,a.push(d.x,d.y,d.z),f.x=T/n,f.y=S/(t.length-1),o.push(f.x,f.y);let y=c[3*S+0]*p,v=c[3*S+1],C=c[3*S+0]*M;l.push(y,v,C)}}for(let T=0;T<n;T++)for(let A=0;A<t.length-1;A++){let p=A+T*t.length,M=p,S=p+t.length,y=p+t.length+1,v=p+1;r.push(M,S,v),r.push(y,v,S)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Qe=class e extends dn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,d=t/o,f=n/c,h=[],m=[],x=[],g=[];for(let _=0;_<u;_++){let T=_*f-a;for(let A=0;A<l;A++){let p=A*d-r;m.push(p,-T,0),x.push(0,0,1),g.push(A/o),g.push(1-_/c)}}for(let _=0;_<c;_++)for(let T=0;T<o;T++){let A=T+l*_,p=T+l*(_+1),M=T+1+l*(_+1),S=T+1+l*_;h.push(A,p,S),h.push(p,M,S)}this.setIndex(h),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ha=class e extends dn{constructor(t=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=t,f=(n-t)/s,h=new k,m=new vt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let _=r+g/i*a;h.x=d*Math.cos(_),h.y=d*Math.sin(_),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/n+1)/2,m.y=(h.y/n+1)/2,u.push(m.x,m.y)}d+=f}for(let x=0;x<s;x++){let g=x*(i+1);for(let _=0;_<i;_++){let T=_+g,A=T,p=T+i+1,M=T+i+2,S=T+1;o.push(A,p,S),o.push(p,M,S)}}this.setIndex(o),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Po=class e extends dn{constructor(t=new Gn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function l(u){let d=s.length/3,f=u.extractPoints(n),h=f.shape,m=f.holes;ms.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,_=m.length;g<_;g++){let T=m[g];ms.isClockWise(T)===!0&&(m[g]=T.reverse())}let x=ms.triangulateShape(h,m);for(let g=0,_=m.length;g<_;g++){let T=m[g];h=h.concat(T)}for(let g=0,_=h.length;g<_;g++){let T=h[g];s.push(T.x,T.y,0),r.push(0,0,1),a.push(T.x,T.y)}for(let g=0,_=x.length;g<_;g++){let T=x[g],A=T[0]+d,p=T[1]+d,M=T[2]+d;i.push(A,p,M),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return k3(n,t)}static fromJSON(t,n){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=n[t.shapes[s]];i.push(a)}return new e(i,t.curveSegments)}};ys=class e extends dn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new k,f=new k,h=[],m=[],x=[],g=[];for(let _=0;_<=i;_++){let T=[],A=_/i,p=a+A*o,M=t*Math.cos(p),S=Math.sqrt(t*t-M*M),y=0;_===0&&a===0?y=.5/n:_===i&&c===Math.PI&&(y=-.5/n);for(let v=0;v<=n;v++){let C=v/n,b=s+C*r;d.x=-S*Math.cos(b),d.y=M,d.z=S*Math.sin(b),m.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(C+y,1-A),T.push(l++)}u.push(T)}for(let _=0;_<i;_++)for(let T=0;T<n;T++){let A=u[_][T+1],p=u[_][T],M=u[_+1][T],S=u[_+1][T+1];(_!==0||a>0)&&h.push(A,p,S),(_!==i-1||c<Math.PI)&&h.push(p,M,S)}this.setIndex(h),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Vn=class e extends dn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],d=[],f=new k,h=new k,m=new k;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let _=0;_<=s;_++){let T=_/s*r;h.x=(t+n*Math.cos(g))*Math.cos(T),h.y=(t+n*Math.cos(g))*Math.sin(T),h.z=n*Math.sin(g),l.push(h.x,h.y,h.z),f.x=t*Math.cos(T),f.y=t*Math.sin(T),m.subVectors(h,f).normalize(),u.push(m.x,m.y,m.z),d.push(_/s),d.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let _=(s+1)*x+g-1,T=(s+1)*(x-1)+g-1,A=(s+1)*(x-1)+g,p=(s+1)*x+g;c.push(_,T,p),c.push(T,A,p)}this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Pr=class e extends dn{constructor(t=new Fa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new vt,u=new k,d=[],f=[],h=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(h,2));function x(){for(let A=0;A<n;A++)g(A);g(r===!1?n:0),T(),_()}function g(A){u=t.getPointAt(A/n,u);let p=a.normals[A],M=a.binormals[A];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,v=Math.sin(y),C=-Math.cos(y);c.x=C*p.x+v*M.x,c.y=C*p.y+v*M.y,c.z=C*p.z+v*M.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=u.x+i*c.x,o.y=u.y+i*c.y,o.z=u.z+i*c.z,d.push(o.x,o.y,o.z)}}function _(){for(let A=1;A<=n;A++)for(let p=1;p<=s;p++){let M=(s+1)*(A-1)+(p-1),S=(s+1)*A+(p-1),y=(s+1)*A+p,v=(s+1)*(A-1)+p;m.push(M,S,v),m.push(S,y,v)}}function T(){for(let A=0;A<=n;A++)for(let p=0;p<=s;p++)l.x=A/n,l.y=p/s,h.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new vl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};u1={clone:Br,merge:ii},V3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V3,this.fragmentShader=H3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=G3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ae().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends Vi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends Bs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wa=class extends Bs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ic,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sl=class extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};rr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends rr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:r=t,o=2*n-i;break;case Gh:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kh:a=t,c=2*i-n;break;case Gh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=n}let l=(i-n)*.5,u=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(i-n)/(s-n),x=m*m,g=x*m,_=-f*g+2*f*x-f*m,T=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,A=(-1-h)*g+(1.5+h)*x+.5*m,p=h*g-h*x;for(let M=0;M!==o;++M)r[M]=_*a[u+M]+T*a[l+M]+A*a[c+M]+p*a[d+M];return r}},bl=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(i-n)/(s-n),d=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*u;return r}},El=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends rr{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-n)/(s-n),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let f=o*2,h=t-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],_=h*f+m*2,T=d[_],A=d[_+1],p=t*f+m*2,M=u[p],S=u[p+1],y=X3(i,n,T,M,s);r[m]=d1(y,x,A,S,g)}return r}};Ti=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(n,this.TimeBufferType),this.values=mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Kc(t.settings)&&(i.settings={inTangents:mo(t.settings.inTangents,Array),outTangents:mo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case xa:n=this.InterpolantFactoryMethodDiscrete;break;case hl:n=this.InterpolantFactoryMethodLinear;break;case el:n=this.InterpolantFactoryMethodSmooth;break;case Bh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ee("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xa;case this.InterpolantFactoryMethodLinear:return hl;case this.InterpolantFactoryMethodSmooth:return el;case this.InterpolantFactoryMethodBezier:return Bh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Kc(this.settings)&&(g0(this.settings.inTangents,t),g0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Kc(this.settings)&&(x0(this.settings.inTangents,t),x0(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){ie("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ie("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Dm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ie("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,f=d-i,h=d+i;for(let m=0;m!==i;++m){let x=n[d+m];if(x!==n[f+m]||x!==n[h+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let h=0;h!==i;++h)n[f+h]=n[d+h]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Kc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=hl;or=class extends Ti{constructor(t,n,i){super(t,n,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=xa;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;Cl=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};Cl.prototype.ValueTypeName="color";Rl=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};Rl.prototype.ValueTypeName="number";Pl=class extends rr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(s-n),l=t*o;for(let u=l+o;l!==u;l+=4)ti.slerpFlat(r,0,a,l-o,a,l,c);return r}},Xa=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;ar=class extends Ti{constructor(t,n,i){super(t,n,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=xa;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;Il=class extends Ti{constructor(t,n,i,s){super(t,n,i,s)}};Il.prototype.ValueTypeName="vector";Ll=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},p1=new Ll,Dl=class{constructor(t){this.manager=t!==void 0?t:p1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";Io=class extends ei{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},qa=class extends Io{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Oh=new ae,_0=new k,y0=new k,Ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;_0.setFromMatrixPosition(t.matrixWorld),n.position.copy(_0),y0.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(y0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){Oh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Oh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===vo||t.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(Oh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qc=new k,tl=new ti,ds=new k,Za=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qc,tl,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,tl,ds.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Qc,tl,ds),ds.x===1&&ds.y===1&&ds.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,tl,ds.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new k,v0=new vt,M0=new vt,Qn=class extends Za{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,n){return this.getViewBounds(t,v0,M0),n.subVectors(M0,v0)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(da*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,n-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Xh=class extends Ya{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},bi=class extends Io{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Ir=class extends Za{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},qh=class extends Ya{constructor(){super(new Ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends Io{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},go=-90,xo=1,Hi=class extends ei{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(go,xo,t,n);s.layers=this.layers,this.add(s);let r=new Qn(go,xo,t,n);r.layers=this.layers,this.add(r);let a=new Qn(go,xo,t,n);a.layers=this.layers,this.add(a);let o=new Qn(go,xo,t,n);o.layers=this.layers,this.add(o);let c=new Qn(go,xo,t,n);c.layers=this.layers,this.add(c);let l=new Qn(go,xo,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,c]=n;for(let l of n)this.remove(l);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),t.setRenderTarget(d,f,h),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Nl=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},bu="\\[\\]\\.:\\/",q3=new RegExp("["+bu+"]","g"),Eu="[^"+bu+"]",Y3="[^"+bu.replace("\\.","")+"]",Z3=/((?:WC+[\/:])*)/.source.replace("WC",Eu),j3=/(WCOD+)?/.source.replace("WCOD",Y3),J3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eu),$3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eu),K3=new RegExp("^"+Z3+j3+J3+$3+"$"),Q3=["material","materials","bones","map"],Yh=class{constructor(t,n,i){let s=i||Ke.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ke=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q3,"")}static parseTrackName(t){let n=K3.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Q3.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=n.nodeName;ie("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Yh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];w_=new Float32Array(1),Zh=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function F1(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function n4(e){let t=new WeakMap;function n(o,c){let l=o.array,u=o.usage,d=l.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=e.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=e.SHORT;else if(l instanceof Uint32Array)h=e.UNSIGNED_INT;else if(l instanceof Int32Array)h=e.INT;else if(l instanceof Int8Array)h=e.BYTE;else if(l instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(e.bindBuffer(l,o),d.length===0)e.bufferSubData(l,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){let m=d[f],x=d[h];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,d[f]=x)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){let x=d[h];e.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(e.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}function Og(e,t,n,i,s,r){let a=new jt(0),o=s===!0?0:1,c,l,u=null,d=0,f=null;function h(T){let A=T.isScene===!0?T.background:null;if(A&&A.isTexture){let p=T.backgroundBlurriness>0;A=t.get(A,p)}return A}function m(T){let A=!1,p=h(T);p===null?g(a,o):p&&p.isColor&&(g(p,1),A=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function x(T,A){let p=h(A);p&&p.isCubeTexture?(l===void 0&&(l=new Mt(new Kt(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:Br(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(A.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(O1),l.material.toneMapped=we.getTransfer(p.colorSpace)!==Fe,(u!==p||d!==p.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,f=e.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Mt(new Qe(2,2),new Vi({name:"BackgroundMaterial",uniforms:Br(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=we.getTransfer(p.colorSpace)!==Fe,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,f=e.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function g(T,A){T.getRGB(Tf,Tu(e)),n.buffers.color.setClear(Tf.r,Tf.g,Tf.b,A,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,A=1){a.set(T),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,g(a,o)},render:m,addToRenderList:x,dispose:_}}function Bg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(P,R,G,D,W){let V=!1,z=d(P,D,G,R);r!==z&&(r=z,l(r.object)),V=h(P,D,G,W),V&&m(P,D,G,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,p(P,R,G,D),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function c(){return e.createVertexArray()}function l(P){return e.bindVertexArray(P)}function u(P){return e.deleteVertexArray(P)}function d(P,R,G,D){let W=D.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let z=P.isInstancedMesh===!0?P.id:0,U=V[z];U===void 0&&(U={},V[z]=U);let F=U[G.id];F===void 0&&(F={},U[G.id]=F);let H=F[W];return H===void 0&&(H=f(c()),F[W]=H),H}function f(P){let R=[],G=[],D=[];for(let W=0;W<n;W++)R[W]=0,G[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:D,object:P,attributes:{},index:null}}function h(P,R,G,D){let W=r.attributes,V=R.attributes,z=0,U=G.getAttributes();for(let F in U)if(U[F].location>=0){let Y=W[F],j=V[F];if(j===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),Y===void 0||Y.attribute!==j||j&&Y.data!==j.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function m(P,R,G,D){let W={},V=R.attributes,z=0,U=G.getAttributes();for(let F in U)if(U[F].location>=0){let Y=V[F];Y===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let j={};j.attribute=Y,Y&&Y.data&&(j.data=Y.data),W[F]=j,z++}r.attributes=W,r.attributesNum=z,r.index=D}function x(){let P=r.newAttributes;for(let R=0,G=P.length;R<G;R++)P[R]=0}function g(P){_(P,0)}function _(P,R){let G=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;G[P]=1,D[P]===0&&(e.enableVertexAttribArray(P),D[P]=1),W[P]!==R&&(e.vertexAttribDivisor(P,R),W[P]=R)}function T(){let P=r.newAttributes,R=r.enabledAttributes;for(let G=0,D=R.length;G<D;G++)R[G]!==P[G]&&(e.disableVertexAttribArray(G),R[G]=0)}function A(P,R,G,D,W,V,z){z===!0?e.vertexAttribIPointer(P,R,G,W,V):e.vertexAttribPointer(P,R,G,D,W,V)}function p(P,R,G,D){x();let W=D.attributes,V=G.getAttributes(),z=R.defaultAttributeValues;for(let U in V){let F=V[U];if(F.location>=0){let H=W[U];if(H===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){let Y=H.normalized,j=H.itemSize,q=t.get(H);if(q===void 0)continue;let $=q.buffer,w=q.type,B=q.bytesPerElement,E=w===e.INT||w===e.UNSIGNED_INT||H.gpuType===zl;if(H.isInterleavedBufferAttribute){let N=H.data,K=N.isInterleavedBuffer===!0?N.stride:N.itemSize,lt=H.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let ct=0;ct<F.locationSize;ct++)_(F.location+ct,N.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ct=0;ct<F.locationSize;ct++)g(F.location+ct);e.bindBuffer(e.ARRAY_BUFFER,$);for(let ct=0;ct<F.locationSize;ct++)A(F.location+ct,j/F.locationSize,w,Y,K*B,(lt+j/F.locationSize*ct)*B,E)}else{if(H.isInstancedBufferAttribute){for(let N=0;N<F.locationSize;N++)_(F.location+N,H.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let N=0;N<F.locationSize;N++)g(F.location+N);e.bindBuffer(e.ARRAY_BUFFER,$);for(let N=0;N<F.locationSize;N++)A(F.location+N,j/F.locationSize,w,Y,j*B,j/F.locationSize*N*B,E)}}else if(z!==void 0){let Y=z[U];if(Y!==void 0)switch(Y.length){case 2:e.vertexAttrib2fv(F.location,Y);break;case 3:e.vertexAttrib3fv(F.location,Y);break;case 4:e.vertexAttrib4fv(F.location,Y);break;default:e.vertexAttrib1fv(F.location,Y)}}}}T()}function M(){C();for(let P in i){let R=i[P];for(let G in R){let D=R[G];for(let W in D){let V=D[W];for(let z in V)u(V[z].object),delete V[z];delete D[W]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let R=i[P.id];for(let G in R){let D=R[G];for(let W in D){let V=D[W];for(let z in V)u(V[z].object),delete V[z];delete D[W]}}delete i[P.id]}function y(P){for(let R in i){let G=i[R];for(let D in G){let W=G[D];if(W[P.id]===void 0)continue;let V=W[P.id];for(let z in V)u(V[z].object),delete V[z];delete W[P.id]}}}function v(P){for(let R in i){let G=i[R],D=P.isInstancedMesh===!0?P.id:0,W=G[D];if(W!==void 0){for(let V in W){let z=W[V];for(let U in z)u(z[U].object),delete z[U];delete W[V]}delete G[D],Object.keys(G).length===0&&delete i[R]}}}function C(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:T}}function zg(e,t,n){let i;function s(c){i=c}function r(c,l){e.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,u){u!==0&&(e.drawArraysInstanced(i,c,l,u),n.update(l,i,u))}function o(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let h=0;h<u;h++)f+=l[h];n.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ss&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==mi&&y!==Wi&&!v&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);u!==l&&(ee("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),p=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:p,maxSamples:M,samples:S}}function Gg(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ts,o=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||s;return s=f,i=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){n=u(d,f,0)},this.setState=function(d,f,h){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,_=e.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let T=r?0:i,A=T*4,p=_.clippingState||null;c.value=p,p=u(m,f,A,h);for(let M=0;M!==A;++M)p[M]=n[M];_.clippingState=p,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,h,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let _=h+x*4,T=f.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<_)&&(g=new Float32Array(_));for(let A=0,p=h;A!==x;++A,p+=4)a.copy(d[A]).applyMatrix4(T,o),a.normal.toArray(g,p),g[p+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function g1(e,t,n){return new rs(e,{minFilter:hi,generateMipmaps:t,type:is,colorSpace:_a,depthBuffer:n})}function oc(e,t,n){return new Vi({name:e,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:n,side:Hn,blending:Dr,depthTest:!1,depthWrite:!1})}function Yg(){return oc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${B1}u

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
	`)}function Zg(){return oc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:z1}},`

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
	`)}function jg(){return oc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function x1(){return oc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _1(){return oc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jg(e){let t=new WeakMap,n=new WeakMap,i=null;function s(f,h=!1){return f==null?null:h?a(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===Fl||h===Ol)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new rs(m.height);return x.fromEquirectangularTexture(e,f),t.set(f,x),f.addEventListener("dispose",l),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,m=h===Fl||h===Ol,x=h===Ur||h===No;if(m||x){let g=n.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new Ef(e)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{let T=f.image;return m&&T&&T.height>0||x&&T&&c(T)?(i===null&&(i=new Ef(e)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===Fl?f.mapping=Ur:h===Ol&&(f.mapping=No),f}function c(f){let h=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&h++;return h===m}function l(f){let h=f.target;h.removeEventListener("dispose",l);let m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let m=n.get(h);m!==void 0&&(n.delete(h),m.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function $g(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&ua("WebGLRenderer: "+i+" extension not supported."),s}}}function Kg(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,n.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)t.update(x[g],e.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let T=x!==null?x.array.length:g.array.length/3-1,A=g.count>=65535?Ea:ba,p=new A(Math.ceil(T/3)*6,1),M=p.array;if(x!==null){let y=x.array;_=x.version;for(let v=0,C=0;v<T;v+=3){let b=y[v+0],P=y[v+1],R=y[v+2];M[C++]=b,M[C++]=P,M[C++]=P,M[C++]=R,M[C++]=R,M[C++]=b}}else{_=g.version;for(let y=0,v=0;y<T;y+=3){let C=y+0,b=y+1,P=y+2;M[v++]=C,M[v++]=b,M[v++]=b,M[v++]=P,M[v++]=P,M[v++]=C}}p.version=_;let S=r.get(m);S&&t.remove(S),r.set(m,p)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function h(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:f,dispose:h}}function Qg(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){e.drawElements(i,f,r,d*a),n.update(f,i,1)}function l(d,f,h){h!==0&&(e.drawElementsInstanced(i,f,r,d*a,h),n.update(f,i,h))}function u(d,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,h);let x=0;for(let g=0;g<h;g++)x+=f[g];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function tx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ex(e,t,n){let i=new WeakMap,s=new sn;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==d){let C=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],A=0;h===!0&&(A=1),m===!0&&(A=2),x===!0&&(A=3);let p=o.attributes.position.count*A,M=1;p>t.maxTextureSize&&(M=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let S=new Float32Array(p*M*4*d),y=new Ma(S,p,M,d);y.type=Wi,y.needsUpdate=!0;let v=A*4;for(let b=0;b<d;b++){let P=g[b],R=_[b],G=T[b],D=p*M*4*b;for(let W=0;W<P.count;W++){let V=W*v;h===!0&&(s.fromBufferAttribute(P,W),S[D+V+0]=s.x,S[D+V+1]=s.y,S[D+V+2]=s.z,S[D+V+3]=0),m===!0&&(s.fromBufferAttribute(R,W),S[D+V+4]=s.x,S[D+V+5]=s.y,S[D+V+6]=s.z,S[D+V+7]=0),x===!0&&(s.fromBufferAttribute(G,W),S[D+V+8]=s.x,S[D+V+9]=s.y,S[D+V+10]=s.z,S[D+V+11]=G.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new vt(p,M)},i.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let m=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(e,"morphTargetBaseInfluence",m),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function nx(e,t,n,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),n.remove(u.instanceMatrix),u.instanceColor!==null&&n.remove(u.instanceColor)}return{update:a,dispose:o}}function sx(e,t,n,i,s,r){let a=new Si(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new dn;u.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Mt(u,d),h=new Ir(-1,1,1,-1,0,1),m=null,x=null,g=!1,_,T=null,A=[],p=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),c!==null&&c.setSize(M,S);for(let y=0;y<A.length;y++){let v=A[y];v.setSize&&v.setSize(M,S)}},this.setEffects=function(M){A=M,p=A.length>0&&A[0].isRenderPass===!0;let S=a.width,y=a.height;A.length>0&&o===null&&(o=new Si(S,y,{type:is,depthBuffer:!1,stencilBuffer:!1}),c=new Si(S,y,{type:is,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&A.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&l===null&&(l=new zs(S,y),r===!0&&(l.format=Gs,l.type=Fr)),a.dispose(),a.depthTexture=v?l:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<A.length;C++){let b=A[C];b.setSize&&b.setSize(S,y),v&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(M,S){if(g||M.toneMapping===vs&&A.length===0)return!1;if(T=S,S!==null){let y=S.width,v=S.height;(a.width!==y||a.height!==v)&&this.setSize(y,v)}return p===!1&&M.setRenderTarget(a),_=M.toneMapping,M.toneMapping=vs,!0},this.hasRenderPass=function(){return p},this.end=function(M,S){M.toneMapping=_,g=!0;let y=a,v=o;for(let C=0;C<A.length;C++){let b=A[C];b.enabled!==!1&&(b.render(M,v,y,S),b.needsSwap!==!1&&(y=v,v=v===o?c:o))}if(m!==M.outputColorSpace||x!==M.toneMapping){m=M.outputColorSpace,x=M.toneMapping,d.defines={},we.getTransfer(m)===Fe&&(d.defines.SRGB_TRANSFER="");let C=ix[x];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(T),M.render(f,h),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function Oo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=y1[s];if(r===void 0&&(r=new Float32Array(s),y1[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function En(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function An(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Cf(e,t){let n=v1[t];n===void 0&&(n=new Int32Array(t),v1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function rx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ox(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2fv(this.addr,t),An(n,t)}}function ax(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(En(n,t))return;e.uniform3fv(this.addr,t),An(n,t)}}function cx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4fv(this.addr,t),An(n,t)}}function lx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(En(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),An(n,t)}else{if(En(n,i))return;w1.set(i),e.uniformMatrix2fv(this.addr,!1,w1),An(n,i)}}function fx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(En(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),An(n,t)}else{if(En(n,i))return;S1.set(i),e.uniformMatrix3fv(this.addr,!1,S1),An(n,i)}}function hx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(En(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),An(n,t)}else{if(En(n,i))return;M1.set(i),e.uniformMatrix4fv(this.addr,!1,M1),An(n,i)}}function ux(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2iv(this.addr,t),An(n,t)}}function px(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(En(n,t))return;e.uniform3iv(this.addr,t),An(n,t)}}function mx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4iv(this.addr,t),An(n,t)}}function gx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2uiv(this.addr,t),An(n,t)}}function _x(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(En(n,t))return;e.uniform3uiv(this.addr,t),An(n,t)}}function yx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4uiv(this.addr,t),An(n,t)}}function Rf(e){return e.version===0&&(e.compareFunction=xu,e.needsUpdate=!0),e}function vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=Rf(G1):r=k1,n.setTexture2D(t||r,s)}function Mx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||W1,s)}function Sx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Rf(V1):r=X1,n.setTextureCube(t||r,s)}function wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||H1,s)}function Tx(e){switch(e){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return fx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return wx}}function bx(e,t){e.uniform1fv(this.addr,t)}function Ex(e,t){let n=Oo(t,this.size,2);e.uniform2fv(this.addr,n)}function Ax(e,t){let n=Oo(t,this.size,3);e.uniform3fv(this.addr,n)}function Cx(e,t){let n=Oo(t,this.size,4);e.uniform4fv(this.addr,n)}function Rx(e,t){let n=Oo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Px(e,t){let n=Oo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ix(e,t){let n=Oo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Lx(e,t){e.uniform1iv(this.addr,t)}function Dx(e,t){e.uniform2iv(this.addr,t)}function Nx(e,t){e.uniform3iv(this.addr,t)}function Ux(e,t){e.uniform4iv(this.addr,t)}function Fx(e,t){e.uniform1uiv(this.addr,t)}function Ox(e,t){e.uniform2uiv(this.addr,t)}function Bx(e,t){e.uniform3uiv(this.addr,t)}function zx(e,t){e.uniform4uiv(this.addr,t)}function kx(e,t,n){let i=this.cache,s=t.length,r=Cf(n,s);En(i,r)||(e.uniform1iv(this.addr,r),An(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=Rf(G1):a=k1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Gx(e,t,n){let i=this.cache,s=t.length,r=Cf(n,s);En(i,r)||(e.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||W1,r[a])}function Vx(e,t,n){let i=this.cache,s=t.length,r=Cf(n,s);En(i,r)||(e.uniform1iv(this.addr,r),An(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Rf(V1):a=X1;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Hx(e,t,n){let i=this.cache,s=t.length,r=Cf(n,s);En(i,r)||(e.uniform1iv(this.addr,r),An(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||H1,r[a])}function Wx(e){switch(e){case 5126:return bx;case 35664:return Ex;case 35665:return Ax;case 35666:return Cx;case 35674:return Rx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return Ox;case 36295:return Bx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Hx}}function T1(e,t){e.seq.push(t),e.map[t.id]=t}function Xx(e,t,n){let i=e.name,s=i.length;for(Ru.lastIndex=0;;){let r=Ru.exec(i),a=Ru.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){T1(n,l===void 0?new Iu(o,e,t):new Lu(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new Du(o),T1(n,d)),n=d}}}function b1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function Zx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function jx(e){we._getMatrix(E1,we.workingColorSpace,e);let t=`mat3( ${E1.elements.map(n=>n.toFixed(4))} )`;switch(we.getTransfer(e)){case ya:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function A1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Zx(e.getShaderSource(t),o)}else return r}function Jx(e,t){let n=jx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Kx(e,t){let n=$x[t];return n===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Qx(){we.getLuminanceCoefficients(bf);let e=bf.x.toFixed(4),t=bf.y.toFixed(4),n=bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function t6(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function e6(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function n6(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function rc(e){return e!==""}function C1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function R1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Nu(e){return e.replace(i6,s6)}function s6(e,t){let n=pe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(n)}function P1(e){return e.replace(r6,o6)}function o6(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function c6(e){return a6[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function f6(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":l6[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function u6(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":h6[e.combine]||"ENVMAP_BLENDING_NONE"}function d6(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,c=c6(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=f6(n),d=u6(n),f=t6(n),h=e6(r),m=s.createProgram(),x,g,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(rc).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(rc).join(`
`),g.length>0&&(g+=`
`)):(x=[I1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),g=[I1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vs?"#define TONE_MAPPING":"",n.toneMapping!==vs?pe.tonemapping_pars_fragment:"",n.toneMapping!==vs?Kx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Jx("linearToOutputTexel",n.outputColorSpace),Qx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rc).join(`
`)),a=Nu(a),a=C1(a,n),a=R1(a,n),o=Nu(o),o=C1(o,n),o=R1(o,n),a=P1(a),o=P1(o),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",n.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=_+x+a,A=_+g+o,p=b1(s,s.VERTEX_SHADER,T),M=b1(s,s.FRAGMENT_SHADER,A);s.attachShader(m,p),s.attachShader(m,M),n.index0AttributeName!==void 0?s.bindAttribLocation(m,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(b){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",R=s.getShaderInfoLog(p)||"",G=s.getShaderInfoLog(M)||"",D=P.trim(),W=R.trim(),V=G.trim(),z=!0,U=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,m,p,M);else{let F=A1(s,p,"vertex"),H=A1(s,M,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+F+`
`+H)}else D!==""?ee("WebGLProgram: Program Info Log:",D):(W===""||V==="")&&(U=!1);U&&(b.diagnostics={runnable:z,programLog:D,vertexShader:{log:W,prefix:x},fragmentShader:{log:V,prefix:g}})}s.deleteShader(p),s.deleteShader(M),y=new Fo(s,m),v=n6(s,m)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,qx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=p,this.fragmentShader=M,this}function m6(e){return e===lr||e===ec||e===nc}function g6(e,t,n,i,s,r){let a=new Sa,o=new Uu,c=new Set,l=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,b,P,R){let G=b.fog,D=P.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||W,V),U=f[y.type],F=i.precision;y.precision!==null&&(F=i.getMaxPrecision(y.precision),F!==y.precision&&ee("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let H=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Y=H!==void 0?H.length:0,j=0;D.morphAttributes.position!==void 0&&(j=1),D.morphAttributes.normal!==void 0&&(j=2),D.morphAttributes.color!==void 0&&(j=3);let q,$,w,B;if(U){let Dt=Ss[U];q=Dt.vertexShader,$=Dt.fragmentShader}else{q=y.vertexShader,$=y.fragmentShader;let Dt=o.getVertexShaderStage(y),ke=o.getFragmentShaderStage(y);o.update(y,Dt,ke),w=Dt.id,B=ke.id}let E=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),K=P.isInstancedMesh===!0,lt=P.isBatchedMesh===!0,ct=!!y.map,ft=!!y.matcap,Ct=!!z,it=Ct&&z.isPMREMTexture===!0,Q=!!y.aoMap,ot=!!y.lightMap,_t=!!y.bumpMap&&y.wireframe===!1,xt=!!y.normalMap,Bt=!!y.displacementMap,Ot=!!y.emissiveMap,se=!!y.metalnessMap,Wt=!!y.roughnessMap,qt=y.anisotropy>0,Z=y.clearcoat>0,Ne=y.diffuseRoughness>0,_e=y.dispersion>0,He=y.retroreflectivity>0,Pt=y.iridescence>0,un=y.sheen>0,Qt=y.transmission>0,re=qt&&!!y.anisotropyMap,O=Z&&!!y.clearcoatMap,I=Z&&!!y.clearcoatNormalMap,et=Z&&!!y.clearcoatRoughnessMap,yt=Ne&&!!y.diffuseRoughnessMap,gt=Pt&&!!y.iridescenceMap,Tt=Pt&&!!y.iridescenceThicknessMap,It=un&&!!y.sheenColorMap,ht=un&&!!y.sheenRoughnessMap,dt=!!y.specularMap,Et=!!y.specularColorMap,X=!!y.specularIntensityMap,pt=Qt&&!!y.transmissionMap,at=Qt&&!!y.thicknessMap,At=!!y.gradientMap,wt=!!y.alphaMap,bt=y.alphaTest>0,Xt=!!y.alphaHash,de=!!y.extensions,St=vs;y.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(St=e.toneMapping);let $t=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ue={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:$,defines:y.defines,customVertexShaderID:w,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:lt,batchingColor:lt&&P._colorsTexture!==null,instancing:K,instancingColor:K&&P.instanceColor!==null,instancingMorph:K&&P.morphTexture!==null,outputColorSpace:E===null?e.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ct,matcap:ft,envMap:Ct,envMapMode:Ct&&z.mapping,envMapPMREM:it,envMapMaxLod:it?$t.length-1:null,envMapSize:it?$t[0].width:null,aoMap:Q,lightMap:ot,bumpMap:_t,normalMap:xt,displacementMap:Bt,emissiveMap:Ot,normalMapObjectSpace:xt&&y.normalMapType===Y0,normalMapTangentSpace:xt&&y.normalMapType===ic,packedNormalMap:xt&&y.normalMapType===ic&&m6(y.normalMap.format),metalnessMap:se,roughnessMap:Wt,anisotropy:qt,anisotropyMap:re,clearcoat:Z,clearcoatMap:O,clearcoatNormalMap:I,clearcoatRoughnessMap:et,diffuseRoughness:Ne,diffuseRoughnessMap:yt,dispersion:_e,retroreflection:He,iridescence:Pt,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:un,sheenColorMap:It,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Et,specularIntensityMap:X,transmission:Qt,transmissionMap:pt,thicknessMap:at,gradientMap:At,opaque:y.transparent===!1&&y.blending===Do&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:Xt,combine:y.combine,mapUv:ct&&h(y.map.channel),aoMapUv:Q&&h(y.aoMap.channel),lightMapUv:ot&&h(y.lightMap.channel),bumpMapUv:_t&&h(y.bumpMap.channel),normalMapUv:xt&&h(y.normalMap.channel),displacementMapUv:Bt&&h(y.displacementMap.channel),emissiveMapUv:Ot&&h(y.emissiveMap.channel),metalnessMapUv:se&&h(y.metalnessMap.channel),roughnessMapUv:Wt&&h(y.roughnessMap.channel),anisotropyMapUv:re&&h(y.anisotropyMap.channel),clearcoatMapUv:O&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&h(y.sheenRoughnessMap.channel),specularMapUv:dt&&h(y.specularMap.channel),specularColorMapUv:Et&&h(y.specularColorMap.channel),specularIntensityMapUv:X&&h(y.specularIntensityMap.channel),transmissionMapUv:pt&&h(y.transmissionMap.channel),thicknessMapUv:at&&h(y.thicknessMap.channel),alphaMapUv:wt&&h(y.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||qt),vertexNormals:!!D.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ct||wt),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:j,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:R.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:St,decodeVideoTexture:ct&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===Fe,decodeVideoTextureEmissive:Ot&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===Fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ni,flipSided:y.side===Hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:de&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&y.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=c.has(1),ue.vertexUv2s=c.has(2),ue.vertexUv3s=c.has(3),c.clear(),ue}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(g(v,y),_(v,y),v.push(e.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function _(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function T(y){let v=f[y.type],C;if(v){let b=Ss[v];C=u1.clone(b.uniforms)}else C=y.uniforms;return C}function A(y,v){let C=u.get(v);return C!==void 0?++C.usedTimes:(C=new d6(e,v,y,s),l.push(C),u.set(v,C)),C}function p(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:T,acquireProgram:A,releaseProgram:p,releaseShaderCache:M,programs:l,dispose:S}}function x6(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function _6(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function L1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function D1(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,x,g,_){let T=e[t];return T===void 0?(T={id:f.id,object:f,geometry:h,material:m,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:_},e[t]=T):(T.id=f.id,T.object=f,T.geometry=h,T.material=m,T.materialVariant=a(f),T.groupOrder=x,T.renderOrder=f.renderOrder,T.z=g,T.group=_),t++,T}function c(f,h,m,x,g,_,T){T.reversedDepth===!0&&(g=-g);let A=o(f,h,m,x,g,_);m.transmission>0?i.push(A):m.transparent===!0?s.push(A):n.push(A)}function l(f,h,m,x,g,_){let T=o(f,h,m,x,g,_);m.transmission>0?i.unshift(T):m.transparent===!0?s.unshift(T):n.unshift(T)}function u(f,h){n.length>1&&n.sort(f||_6),i.length>1&&i.sort(h||L1),s.length>1&&s.sort(h||L1)}function d(){for(let f=t,h=e.length;f<h;f++){let m=e[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function y6(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new D1,e.set(i,[a])):s>=r.length?(a=new D1,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function v6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new k,color:new jt};break;case"SpotLight":n={position:new k,direction:new k,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new k,color:new jt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new k,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":n={color:new jt,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=n,n}}}function M6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function w6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function T6(e){let t=new v6,n=M6(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new ae,a=new ae;function o(l){let u=0,d=0,f=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let h=0,m=0,x=0,g=0,_=0,T=0,A=0,p=0,M=0,S=0,y=0,v=0,C=0,b=0;l.sort(w6);for(let R=0,G=l.length;R<G;R++){let D=l[R],W=D.color,V=D.intensity,z=D.distance,U=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===lr?U=D.shadow.map.texture:U=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*V,d+=W.g*V,f+=W.b*V;else if(D.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(D.sh.coefficients[F],V);b++}else if(D.isSunLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[m]=Y,i.sunShadowMap[m]=U;let j=H.getViewportCount();for(let q=0;q<j;q++)i.sunShadowMatrix[x+q]=H.getMatrix(q),i.sunShadowCascade[x+q]=H._cascadeData[q];x+=j,m++}i.sun[h]=F,h++}else if(D.isDirectionalLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=U,i.directionalShadowMatrix[g]=D.shadow.matrix,M++}i.directional[g]=F,g++}else if(D.isSpotLight){let F=t.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(W).multiplyScalar(V),F.distance=z,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[T]=F;let H=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,H.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[T]=H.matrix,D.castShadow){let Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[T]=Y,i.spotShadowMap[T]=U,y++}T++}else if(D.isRectAreaLight){let F=t.get(D);F.color.copy(W).multiplyScalar(V),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=F,A++}else if(D.isPointLight){let F=t.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let H=D.shadow,Y=n.get(D);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=D.shadow.matrix,S++}i.point[_]=F,_++}else if(D.isHemisphereLight){let F=t.get(D);F.skyColor.copy(D.color).multiplyScalar(V),F.groundColor.copy(D.groundColor).multiplyScalar(V),i.hemi[p]=F,p++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let P=i.hash;(P.sunLength!==h||P.directionalLength!==g||P.pointLength!==_||P.spotLength!==T||P.rectAreaLength!==A||P.hemiLength!==p||P.numSunShadows!==m||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==v||P.numLightProbes!==b)&&(i.sun.length=h,i.directional.length=g,i.spot.length=T,i.rectArea.length=A,i.point.length=_,i.hemi.length=p,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+v-C,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=b,P.sunLength=h,P.directionalLength=g,P.pointLength=_,P.spotLength=T,P.rectAreaLength=A,P.hemiLength=p,P.numSunShadows=m,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=v,P.numLightProbes=b,i.version=S6++)}function c(l,u){let d=0,f=0,h=0,m=0,x=0,g=0,_=u.matrixWorldInverse;for(let T=0,A=l.length;T<A;T++){let p=l[T];if(p.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(p.matrixWorld),M.direction.transformDirection(_),d++}else if(p.isDirectionalLight){let M=i.directional[f];M.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(_),f++}else if(p.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(p.matrixWorld),M.position.applyMatrix4(_),M.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(_),m++}else if(p.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(p.matrixWorld),M.position.applyMatrix4(_),a.identity(),r.copy(p.matrixWorld),r.premultiply(_),a.extractRotation(r),M.halfWidth.set(p.width*.5,0,0),M.halfHeight.set(0,p.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),x++}else if(p.isPointLight){let M=i.point[h];M.position.setFromMatrixPosition(p.matrixWorld),M.position.applyMatrix4(_),h++}else if(p.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(p.matrixWorld),M.direction.transformDirection(_),g++}}}return{setup:o,setupView:c,state:i}}function N1(e){let t=new T6(e),n=[],i=[],s=[];function r(d){u.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function c(){t.setup(n),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(n,d)}let u={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function b6(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new N1(e),t.set(s,[o])):r>=a.length?(o=new N1(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function P6(e,t,n){let i=new sr,s=new vt,r=new vt,a=new sn,o=new Sl,c=new wl,l={},u=n.maxTextureSize,d={[cr]:Hn,[Hn]:cr,[ni]:ni},f=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:E6,fragmentShader:A6}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let m=new dn;m.setAttribute("position",new es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Mt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let _=this.type;this.render=function(S,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===T0&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let C=e.getRenderTarget(),b=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Dr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let G=_!==this.type;G&&y.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=S.length;D<W;D++){let V=S[D],z=V.shadow;if(z===void 0){ee("WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let U=z.getFrameExtents();s.multiply(U),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,z.mapSize.y=r.y));let F=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=F,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Lo){if(V.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Si(s.x,s.y,{format:lr,type:is,minFilter:li,magFilter:li,generateMipmaps:!1}),z.map.texture.name=V.name+".shadowMap",z.map.depthTexture=new zs(s.x,s.y,Wi),z.map.depthTexture.name=V.name+".shadowMapDepth",z.map.depthTexture.format=Os,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn}else V.isPointLight?(z.map=new rs(s.x),z.map.depthTexture=new Pa(s.x,ns)):(z.map=new Si(s.x,s.y),z.map.depthTexture=new zs(s.x,s.y,ns)),z.map.depthTexture.name=V.name+".shadowMap",z.map.depthTexture.format=Os,this.type===Lr?(z.map.depthTexture.compareFunction=F?gu:mu,z.map.depthTexture.minFilter=li,z.map.depthTexture.magFilter=li):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let H=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();V.isPointLight!==!0&&z.updateMatrices(V,v);let Y=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let j=0;j<H;j++){let q=z.getCamera(j);if(V.isPointLight){let $=z.camera,w=z.matrix,B=V.distance||$.far;B!==$.far&&($.far=B,$.updateProjectionMatrix()),sc.setFromMatrixPosition(V.matrixWorld),$.position.copy(sc),Pu.copy($.position),Pu.add(C6[j]),$.up.copy(R6[j]),$.lookAt(Pu),$.updateMatrixWorld(),w.makeTranslation(-sc.x,-sc.y,-sc.z),U1.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(U1,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,j),e.clear();else{j===0&&(e.setRenderTarget(z.map),e.clear());let $=z.getViewport(j);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),R.viewport(a)}i=z.getFrustum(j),p(y,v,q,V,Y,this.type)}z.isPointLightShadow!==!0&&this.type===Lo&&T(z,v),z.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(C,b,P)};function T(S,y){let v=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null?S.mapPass=new Si(s.x,s.y,{format:lr,type:is}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(y,null,v,f,x,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(y,null,v,h,x,null)}function A(S,y,v,C){let b=null,P=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=v.isPointLight===!0?c:o,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=b.uuid,G=y.uuid,D=l[R];D===void 0&&(D={},l[R]=D);let W=D[G];W===void 0&&(W=b.clone(),D[G]=W,y.addEventListener("dispose",M)),b=W}if(b.visible=y.visible,b.wireframe=y.wireframe,C===Lo?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:d[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,v.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=e.properties.get(b);R.light=v}return b}function p(S,y,v,C,b,P){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Lo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let D=t.update(S),W=S.material;if(Array.isArray(W)){let V=D.groups;for(let z=0,U=V.length;z<U;z++){let F=V[z],H=W[F.materialIndex];if(H&&H.visible){let Y=A(S,H,C,P);S.onBeforeShadow(e,S,y,v,D,Y,F),e.renderBufferDirect(v,null,D,Y,S,F),S.onAfterShadow(e,S,y,v,D,Y,F)}}}else if(W.visible){let V=A(S,W,C,P);S.onBeforeShadow(e,S,y,v,D,V,null),e.renderBufferDirect(v,null,D,V,S,null),S.onAfterShadow(e,S,y,v,D,V,null)}}let G=S.children;for(let D=0,W=G.length;D<W;D++)p(G[D],y,v,C,b,P)}function M(S){S.target.removeEventListener("dispose",M);for(let v in l){let C=l[v],b=S.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function I6(e,t){function n(){let X=!1,pt=new sn,at=null,At=new sn(0,0,0,0);return{setMask:function(wt){at!==wt&&!X&&(e.colorMask(wt,wt,wt,wt),at=wt)},setLocked:function(wt){X=wt},setClear:function(wt,bt,Xt,de,St){St===!0&&(wt*=de,bt*=de,Xt*=de),pt.set(wt,bt,Xt,de),At.equals(pt)===!1&&(e.clearColor(wt,bt,Xt,de),At.copy(pt))},reset:function(){X=!1,at=null,At.set(-1,0,0,0)}}}function i(){let X=!1,pt=!1,at=null,At=null,wt=null;return{setReversed:function(bt){if(pt!==bt){let Xt=t.get("EXT_clip_control");bt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),pt=bt;let de=wt;wt=null,this.setClear(de)}},getReversed:function(){return pt},setTest:function(bt){bt?N(e.DEPTH_TEST):K(e.DEPTH_TEST)},setMask:function(bt){at!==bt&&!X&&(e.depthMask(bt),at=bt)},setFunc:function(bt){if(pt&&(bt=s1[bt]),At!==bt){switch(bt){case il:e.depthFunc(e.NEVER);break;case sl:e.depthFunc(e.ALWAYS);break;case rl:e.depthFunc(e.LESS);break;case yo:e.depthFunc(e.LEQUAL);break;case ol:e.depthFunc(e.EQUAL);break;case al:e.depthFunc(e.GEQUAL);break;case cl:e.depthFunc(e.GREATER);break;case ll:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}At=bt}},setLocked:function(bt){X=bt},setClear:function(bt){wt!==bt&&(wt=bt,pt&&(bt=1-bt),e.clearDepth(bt))},reset:function(){X=!1,at=null,At=null,wt=null,pt=!1}}}function s(){let X=!1,pt=null,at=null,At=null,wt=null,bt=null,Xt=null,de=null,St=null;return{setTest:function($t){X||($t?N(e.STENCIL_TEST):K(e.STENCIL_TEST))},setMask:function($t){pt!==$t&&!X&&(e.stencilMask($t),pt=$t)},setFunc:function($t,ue,Dt){(at!==$t||At!==ue||wt!==Dt)&&(e.stencilFunc($t,ue,Dt),at=$t,At=ue,wt=Dt)},setOp:function($t,ue,Dt){(bt!==$t||Xt!==ue||de!==Dt)&&(e.stencilOp($t,ue,Dt),bt=$t,Xt=ue,de=Dt)},setLocked:function($t){X=$t},setClear:function($t){St!==$t&&(e.clearStencil($t),St=$t)},reset:function(){X=!1,pt=null,at=null,At=null,wt=null,bt=null,Xt=null,de=null,St=null}}}let r=new n,a=new i,o=new s,c={},l=new WeakMap,u={},d={},f={},h=new WeakMap,m=[],x=null,g=!1,_=null,T=null,A=null,p=null,M=null,S=null,y=null,v=new jt(0,0,0),C=0,b=!1,P=null,R=null,G=null,D=null,W=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,U=0,F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=U>=2);let H=null,Y={},j=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),$=new sn().fromArray(j),w=new sn().fromArray(q);function B(X,pt,at,At){let wt=new Uint8Array(4),bt=e.createTexture();e.bindTexture(X,bt),e.texParameteri(X,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(X,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Xt=0;Xt<at;Xt++)X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?e.texImage3D(pt,0,e.RGBA,1,1,At,0,e.RGBA,e.UNSIGNED_BYTE,wt):e.texImage2D(pt+Xt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,wt);return bt}let E={};E[e.TEXTURE_2D]=B(e.TEXTURE_2D,e.TEXTURE_2D,1),E[e.TEXTURE_CUBE_MAP]=B(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),E[e.TEXTURE_2D_ARRAY]=B(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),E[e.TEXTURE_3D]=B(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),N(e.DEPTH_TEST),a.setFunc(yo),_t(!1),xt(jh),N(e.CULL_FACE),Q(Dr);function N(X){u[X]!==!0&&(e.enable(X),u[X]=!0)}function K(X){u[X]!==!1&&(e.disable(X),u[X]=!1)}function lt(X,pt){return f[X]!==pt?(e.bindFramebuffer(X,pt),f[X]=pt,X===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=pt),X===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=pt),!0):!1}function ct(X,pt){let at=m,At=!1;if(X){at=h.get(pt),at===void 0&&(at=[],h.set(pt,at));let wt=X.textures;if(at.length!==wt.length||at[0]!==e.COLOR_ATTACHMENT0){for(let bt=0,Xt=wt.length;bt<Xt;bt++)at[bt]=e.COLOR_ATTACHMENT0+bt;at.length=wt.length,At=!0}}else at[0]!==e.BACK&&(at[0]=e.BACK,At=!0);At&&e.drawBuffers(at)}function ft(X){return x!==X?(e.useProgram(X),x=X,!0):!1}let Ct={[Nr]:e.FUNC_ADD,[E0]:e.FUNC_SUBTRACT,[A0]:e.FUNC_REVERSE_SUBTRACT};Ct[C0]=e.MIN,Ct[R0]=e.MAX;let it={[P0]:e.ZERO,[I0]:e.ONE,[L0]:e.SRC_COLOR,[Qh]:e.SRC_ALPHA,[B0]:e.SRC_ALPHA_SATURATE,[F0]:e.DST_COLOR,[N0]:e.DST_ALPHA,[D0]:e.ONE_MINUS_SRC_COLOR,[tu]:e.ONE_MINUS_SRC_ALPHA,[O0]:e.ONE_MINUS_DST_COLOR,[U0]:e.ONE_MINUS_DST_ALPHA,[z0]:e.CONSTANT_COLOR,[k0]:e.ONE_MINUS_CONSTANT_COLOR,[G0]:e.CONSTANT_ALPHA,[V0]:e.ONE_MINUS_CONSTANT_ALPHA};function Q(X,pt,at,At,wt,bt,Xt,de,St,$t){if(X===Dr){g===!0&&(K(e.BLEND),g=!1);return}if(g===!1&&(N(e.BLEND),g=!0),X!==b0){if(X!==_||$t!==b){if((T!==Nr||M!==Nr)&&(e.blendEquation(e.FUNC_ADD),T=Nr,M=Nr),$t)switch(X){case Do:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jh:e.blendFunc(e.ONE,e.ONE);break;case $h:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Kh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ie("WebGLState: Invalid blending: ",X);break}else switch(X){case Do:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Jh:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $h:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kh:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",X);break}A=null,p=null,S=null,y=null,v.set(0,0,0),C=0,_=X,b=$t}return}wt=wt||pt,bt=bt||at,Xt=Xt||At,(pt!==T||wt!==M)&&(e.blendEquationSeparate(Ct[pt],Ct[wt]),T=pt,M=wt),(at!==A||At!==p||bt!==S||Xt!==y)&&(e.blendFuncSeparate(it[at],it[At],it[bt],it[Xt]),A=at,p=At,S=bt,y=Xt),(de.equals(v)===!1||St!==C)&&(e.blendColor(de.r,de.g,de.b,St),v.copy(de),C=St),_=X,b=!1}function ot(X,pt){X.side===ni?K(e.CULL_FACE):N(e.CULL_FACE);let at=X.side===Hn;pt&&(at=!at),_t(at),X.blending===Do&&X.transparent===!1?Q(Dr):Q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;o.setTest(At),At&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ot(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):K(e.SAMPLE_ALPHA_TO_COVERAGE)}function _t(X){P!==X&&(X?e.frontFace(e.CW):e.frontFace(e.CCW),P=X)}function xt(X){X!==S0?(N(e.CULL_FACE),X!==R&&(X===jh?e.cullFace(e.BACK):X===w0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):K(e.CULL_FACE),R=X}function Bt(X){X!==G&&(z&&e.lineWidth(X),G=X)}function Ot(X,pt,at){X?(N(e.POLYGON_OFFSET_FILL),(D!==pt||W!==at)&&(D=pt,W=at,a.getReversed()&&(pt=-pt,at=-at),e.polygonOffset(pt,at))):K(e.POLYGON_OFFSET_FILL)}function se(X){X?N(e.SCISSOR_TEST):K(e.SCISSOR_TEST)}function Wt(X){X===void 0&&(X=e.TEXTURE0+V-1),H!==X&&(e.activeTexture(X),H=X)}function qt(X,pt,at){at===void 0&&(H===null?at=e.TEXTURE0+V-1:at=H);let At=Y[at];At===void 0&&(At={type:void 0,texture:void 0},Y[at]=At),(At.type!==X||At.texture!==pt)&&(H!==at&&(e.activeTexture(at),H=at),e.bindTexture(X,pt||E[X]),At.type=X,At.texture=pt)}function Z(){let X=Y[H];X!==void 0&&X.type!==void 0&&(e.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Ne(){try{e.compressedTexImage2D(...arguments)}catch(X){ie("WebGLState:",X)}}function _e(){try{e.compressedTexImage3D(...arguments)}catch(X){ie("WebGLState:",X)}}function He(){try{e.texSubImage2D(...arguments)}catch(X){ie("WebGLState:",X)}}function Pt(){try{e.texSubImage3D(...arguments)}catch(X){ie("WebGLState:",X)}}function un(){try{e.compressedTexSubImage2D(...arguments)}catch(X){ie("WebGLState:",X)}}function Qt(){try{e.compressedTexSubImage3D(...arguments)}catch(X){ie("WebGLState:",X)}}function re(){try{e.texStorage2D(...arguments)}catch(X){ie("WebGLState:",X)}}function O(){try{e.texStorage3D(...arguments)}catch(X){ie("WebGLState:",X)}}function I(){try{e.texImage2D(...arguments)}catch(X){ie("WebGLState:",X)}}function et(){try{e.texImage3D(...arguments)}catch(X){ie("WebGLState:",X)}}function yt(X){return d[X]!==void 0?d[X]:e.getParameter(X)}function gt(X,pt){d[X]!==pt&&(e.pixelStorei(X,pt),d[X]=pt)}function Tt(X){$.equals(X)===!1&&(e.scissor(X.x,X.y,X.z,X.w),$.copy(X))}function It(X){w.equals(X)===!1&&(e.viewport(X.x,X.y,X.z,X.w),w.copy(X))}function ht(X,pt){let at=l.get(pt);at===void 0&&(at=new WeakMap,l.set(pt,at));let At=at.get(X);At===void 0&&(At=e.getUniformBlockIndex(pt,X.name),e.uniformBlockBinding(pt,At,At),at.set(X,At))}function dt(X,pt,at){let wt=l.get(pt).get(X);c[wt]!==at&&(e.bindBufferBase(e.UNIFORM_BUFFER,wt,at),c[wt]=at)}function Et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},H=null,Y={},f={},c={},h=new WeakMap,m=[],x=null,g=!1,_=null,T=null,A=null,p=null,M=null,S=null,y=null,v=new jt(0,0,0),C=0,b=!1,P=null,R=null,G=null,D=null,W=null,$.set(0,0,e.canvas.width,e.canvas.height),w.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:N,disable:K,bindFramebuffer:lt,drawBuffers:ct,useProgram:ft,setBlending:Q,setMaterial:ot,setFlipSided:_t,setCullFace:xt,setLineWidth:Bt,setPolygonOffset:Ot,setScissorTest:se,activeTexture:Wt,bindTexture:qt,unbindTexture:Z,compressedTexImage2D:Ne,compressedTexImage3D:_e,texImage2D:I,texImage3D:et,pixelStorei:gt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:dt,texStorage2D:re,texStorage3D:O,texSubImage2D:He,texSubImage3D:Pt,compressedTexSubImage2D:un,compressedTexSubImage3D:Qt,scissor:Tt,viewport:It,reset:Et}}function L6(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,d=new Set,f,h=new WeakMap,m=new Set,x=new FinalizationRegistry(O=>m.delete(O)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,I){return g?new OffscreenCanvas(O,I):va("canvas")}function T(O,I,et){let yt=1,gt=re(O);if((gt.width>et||gt.height>et)&&(yt=et/Math.max(gt.width,gt.height)),yt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Tt=Math.floor(yt*gt.width),It=Math.floor(yt*gt.height);f===void 0&&(f=_(Tt,It));let ht=I?_(Tt,It):f;return ht.width=Tt,ht.height=It,ht.getContext("2d").drawImage(O,0,0,Tt,It),ee("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Tt+"x"+It+")."),ht}else return"data"in O&&ee("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function A(O){return O.generateMipmaps}function p(O){e.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?e.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(O,I,et,yt,gt,Tt=!1){if(O!==null){if(e[O]!==void 0)return e[O];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let It;yt&&(It=t.get("EXT_texture_norm16"),It||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=I;if(I===e.RED&&(et===e.FLOAT&&(ht=e.R32F),et===e.HALF_FLOAT&&(ht=e.R16F),et===e.UNSIGNED_BYTE&&(ht=e.R8),et===e.UNSIGNED_SHORT&&It&&(ht=It.R16_EXT),et===e.SHORT&&It&&(ht=It.R16_SNORM_EXT)),I===e.RED_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.R8UI),et===e.UNSIGNED_SHORT&&(ht=e.R16UI),et===e.UNSIGNED_INT&&(ht=e.R32UI),et===e.BYTE&&(ht=e.R8I),et===e.SHORT&&(ht=e.R16I),et===e.INT&&(ht=e.R32I)),I===e.RG&&(et===e.FLOAT&&(ht=e.RG32F),et===e.HALF_FLOAT&&(ht=e.RG16F),et===e.UNSIGNED_BYTE&&(ht=e.RG8),et===e.UNSIGNED_SHORT&&It&&(ht=It.RG16_EXT),et===e.SHORT&&It&&(ht=It.RG16_SNORM_EXT)),I===e.RG_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RG8UI),et===e.UNSIGNED_SHORT&&(ht=e.RG16UI),et===e.UNSIGNED_INT&&(ht=e.RG32UI),et===e.BYTE&&(ht=e.RG8I),et===e.SHORT&&(ht=e.RG16I),et===e.INT&&(ht=e.RG32I)),I===e.RGB_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGB8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGB16UI),et===e.UNSIGNED_INT&&(ht=e.RGB32UI),et===e.BYTE&&(ht=e.RGB8I),et===e.SHORT&&(ht=e.RGB16I),et===e.INT&&(ht=e.RGB32I)),I===e.RGBA_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGBA8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGBA16UI),et===e.UNSIGNED_INT&&(ht=e.RGBA32UI),et===e.BYTE&&(ht=e.RGBA8I),et===e.SHORT&&(ht=e.RGBA16I),et===e.INT&&(ht=e.RGBA32I)),I===e.RGB&&(et===e.UNSIGNED_SHORT&&It&&(ht=It.RGB16_EXT),et===e.SHORT&&It&&(ht=It.RGB16_SNORM_EXT),et===e.UNSIGNED_INT_5_9_9_9_REV&&(ht=e.RGB9_E5),et===e.UNSIGNED_INT_10F_11F_11F_REV&&(ht=e.R11F_G11F_B10F)),I===e.RGBA){let dt=Tt?ya:we.getTransfer(gt);et===e.FLOAT&&(ht=e.RGBA32F),et===e.HALF_FLOAT&&(ht=e.RGBA16F),et===e.UNSIGNED_BYTE&&(ht=dt===Fe?e.SRGB8_ALPHA8:e.RGBA8),et===e.UNSIGNED_SHORT&&It&&(ht=It.RGBA16_EXT),et===e.SHORT&&It&&(ht=It.RGBA16_SNORM_EXT),et===e.UNSIGNED_SHORT_4_4_4_4&&(ht=e.RGBA4),et===e.UNSIGNED_SHORT_5_5_5_1&&(ht=e.RGB5_A1)}return(ht===e.R16F||ht===e.R32F||ht===e.RG16F||ht===e.RG32F||ht===e.RGBA16F||ht===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(O,I){let et;return O?I===null||I===ns||I===Fr?et=e.DEPTH24_STENCIL8:I===Wi?et=e.DEPTH32F_STENCIL8:I===Uo&&(et=e.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===ns||I===Fr?et=e.DEPTH_COMPONENT24:I===Wi?et=e.DEPTH_COMPONENT32F:I===Uo&&(et=e.DEPTH_COMPONENT16),et}function v(O,I){return A(O)===!0||O.isFramebufferTexture&&O.minFilter!==Nn&&O.minFilter!==li?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function C(O){let I=new WeakRef(O);i.get(O).__ref=I,m.add(I),x.register(O,I,I)}function b(O){let I=i.get(O).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function P(O){G(O.target)}function R(O){D(O.target)}function G(O){O.removeEventListener("dispose",P),b(O),V(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&d.delete(O)}function D(O){O.removeEventListener("dispose",R),b(O),U(O)}function W(){for(let O of m){let I=O.deref();I!==void 0&&(I.isRenderTarget===!0?D(I):G(I))}m.clear(),d.clear()}function V(O){let I=i.get(O);if(I.__webglInit===void 0)return;let et=O.source,yt=h.get(et);if(yt){let gt=yt[I.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&z(O),Object.keys(yt).length===0&&h.delete(et)}i.remove(O)}function z(O){let I=i.get(O);e.deleteTexture(I.__webglTexture);let et=O.source,yt=h.get(et);delete yt[I.__cacheKey],a.memory.textures--}function U(O){let I=i.get(O);I.__depthDisposeCallback&&I.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&G(et),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(I.__webglFramebuffer[gt]))for(let Tt=0;Tt<I.__webglFramebuffer[gt].length;Tt++)e.deleteFramebuffer(I.__webglFramebuffer[gt][Tt]);else e.deleteFramebuffer(I.__webglFramebuffer[gt]);I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer[gt])}else{if(Array.isArray(I.__webglFramebuffer))for(let gt=0;gt<I.__webglFramebuffer.length;gt++)e.deleteFramebuffer(I.__webglFramebuffer[gt]);else e.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&e.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let gt=0;gt<I.__webglColorRenderbuffer.length;gt++)I.__webglColorRenderbuffer[gt]&&e.deleteRenderbuffer(I.__webglColorRenderbuffer[gt]);I.__webglDepthRenderbuffer&&e.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let yt=O.textures;for(let gt=0,Tt=yt.length;gt<Tt;gt++){let It=i.get(yt[gt]);It.__webglTexture&&(e.deleteTexture(It.__webglTexture),a.memory.textures--),i.remove(yt[gt])}i.remove(O)}let F=0;function H(){F=0}function Y(){return F}function j(O){F=O}function q(){let O=F;return O>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,O}function $(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.mipmapsAutoUpdate),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function w(O,I){let et=i.get(O);if(O.isVideoTexture&&un(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let yt=O.image;if(yt===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(et,O,I);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,et.__webglTexture,e.TEXTURE0+I)}function B(O,I){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){ot(et,O,I);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,et.__webglTexture,e.TEXTURE0+I)}function E(O,I){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){ot(et,O,I);return}n.bindTexture(e.TEXTURE_3D,et.__webglTexture,e.TEXTURE0+I)}function N(O,I){let et=i.get(O);if(O.version>0&&et.__version!==O.version){_t(et,O,I);return}n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture,e.TEXTURE0+I)}let K={[nr]:e.REPEAT,[ps]:e.CLAMP_TO_EDGE,[fl]:e.MIRRORED_REPEAT},lt={[Nn]:e.NEAREST,[X0]:e.NEAREST_MIPMAP_NEAREST,[Ja]:e.NEAREST_MIPMAP_LINEAR,[li]:e.LINEAR,[Bl]:e.LINEAR_MIPMAP_NEAREST,[hi]:e.LINEAR_MIPMAP_LINEAR},ct={[j0]:e.NEVER,[xu]:e.ALWAYS,[J0]:e.LESS,[mu]:e.LEQUAL,[$0]:e.EQUAL,[gu]:e.GEQUAL,[K0]:e.GREATER,[Q0]:e.NOTEQUAL};function ft(O,I){if(I.type===Wi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===li||I.magFilter===Bl||I.magFilter===Ja||I.magFilter===hi||I.minFilter===li||I.minFilter===Bl||I.minFilter===Ja||I.minFilter===hi)&&ee("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(O,e.TEXTURE_WRAP_S,K[I.wrapS]),e.texParameteri(O,e.TEXTURE_WRAP_T,K[I.wrapT]),(O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY)&&e.texParameteri(O,e.TEXTURE_WRAP_R,K[I.wrapR]),e.texParameteri(O,e.TEXTURE_MAG_FILTER,lt[I.magFilter]),e.texParameteri(O,e.TEXTURE_MIN_FILTER,lt[I.minFilter]),I.compareFunction&&(e.texParameteri(O,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(O,e.TEXTURE_COMPARE_FUNC,ct[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Nn||I.minFilter!==Ja&&I.minFilter!==hi||I.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");e.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Ct(O,I){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",P),C(I));let yt=I.source,gt=h.get(yt);gt===void 0&&(gt={},h.set(yt,gt));let Tt=$(I);if(Tt!==O.__cacheKey){gt[Tt]===void 0&&(gt[Tt]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,et=!0),gt[Tt].usedTimes++;let It=gt[O.__cacheKey];It!==void 0&&(gt[O.__cacheKey].usedTimes--,It.usedTimes===0&&z(I)),O.__cacheKey=Tt,O.__webglTexture=gt[Tt].texture}return et}function it(O,I,et){return Math.floor(Math.floor(O/et)/I)}function Q(O,I,et,yt){let Tt=O.updateRanges;if(Tt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,I.width,I.height,et,yt,I.data);else{Tt.sort((X,pt)=>X.start-pt.start);let It=0;for(let X=1;X<Tt.length;X++){let pt=Tt[It],at=Tt[X],At=pt.start+pt.count,wt=it(at.start,I.width,4),bt=it(pt.start,I.width,4);at.start<=At+1&&wt===bt&&it(at.start+at.count-1,I.width,4)===wt?pt.count=Math.max(pt.count,at.start+at.count-pt.start):(++It,Tt[It]=at)}Tt.length=It+1;let ht=n.getParameter(e.UNPACK_ROW_LENGTH),dt=n.getParameter(e.UNPACK_SKIP_PIXELS),Et=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,I.width);for(let X=0,pt=Tt.length;X<pt;X++){let at=Tt[X],At=Math.floor(at.start/4),wt=Math.ceil(at.count/4),bt=At%I.width,Xt=Math.floor(At/I.width),de=wt,St=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Xt),n.texSubImage2D(e.TEXTURE_2D,0,bt,Xt,de,St,et,yt,I.data)}O.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ht),n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Et)}}function ot(O,I,et){let yt=e.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(yt=e.TEXTURE_2D_ARRAY),I.isData3DTexture&&(yt=e.TEXTURE_3D);let gt=Ct(O,I),Tt=I.source;n.bindTexture(yt,O.__webglTexture,e.TEXTURE0+et);let It=i.get(Tt);if(Tt.version!==It.__version||gt===!0){if(n.activeTexture(e.TEXTURE0+et),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let St=we.getPrimaries(we.workingColorSpace),$t=I.colorSpace===Vs?null:we.getPrimaries(I.colorSpace),ue=I.colorSpace===Vs||St===$t?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment);let dt=T(I.image,!1,s.maxTextureSize);dt=Qt(I,dt);let Et=r.convert(I.format,I.colorSpace),X=r.convert(I.type),pt=S(I.internalFormat,Et,X,I.normalized,I.colorSpace,I.isVideoTexture);ft(yt,I);let at,At=I.mipmaps,wt=I.isVideoTexture!==!0,bt=It.__version===void 0||gt===!0,Xt=Tt.dataReady,de=v(I,dt);if(I.isDepthTexture)pt=y(I.format===Gs,I.type),bt&&(wt?n.texStorage2D(e.TEXTURE_2D,1,pt,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,null));else if(I.isDataTexture)if(At.length>0){wt&&bt&&n.texStorage2D(e.TEXTURE_2D,de,pt,At[0].width,At[0].height);for(let St=0,$t=At.length;St<$t;St++)at=At[St],wt?Xt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,Et,X,at.data):n.texImage2D(e.TEXTURE_2D,St,pt,at.width,at.height,0,Et,X,at.data);I.generateMipmaps=!1}else wt?(bt&&n.texStorage2D(e.TEXTURE_2D,de,pt,dt.width,dt.height),Xt&&Q(I,dt,Et,X)):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,dt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){wt&&bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,de,pt,At[0].width,At[0].height,dt.depth);for(let St=0,$t=At.length;St<$t;St++)if(at=At[St],I.format!==ss)if(Et!==null)if(wt){if(Xt)if(I.layerUpdates.size>0){let ue=Au(at.width,at.height,I.format,I.type);for(let Dt of I.layerUpdates){let ke=at.data.subarray(Dt*ue/at.data.BYTES_PER_ELEMENT,(Dt+1)*ue/at.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,Dt,at.width,at.height,1,Et,ke)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,at.width,at.height,dt.depth,Et,at.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,St,pt,at.width,at.height,dt.depth,0,at.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Xt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,at.width,at.height,dt.depth,Et,X,at.data):n.texImage3D(e.TEXTURE_2D_ARRAY,St,pt,at.width,at.height,dt.depth,0,Et,X,at.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{wt&&bt&&n.texStorage2D(e.TEXTURE_2D,de,pt,At[0].width,At[0].height);for(let St=0,$t=At.length;St<$t;St++)at=At[St],I.format!==ss?Et!==null?wt?Xt&&n.compressedTexSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,Et,at.data):n.compressedTexImage2D(e.TEXTURE_2D,St,pt,at.width,at.height,0,at.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Xt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,at.width,at.height,Et,X,at.data):n.texImage2D(e.TEXTURE_2D,St,pt,at.width,at.height,0,Et,X,at.data)}else if(I.isDataArrayTexture)if(wt){if(bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,de,pt,dt.width,dt.height,dt.depth),Xt)if(I.layerUpdates.size>0){let St=Au(dt.width,dt.height,I.format,I.type);for(let $t of I.layerUpdates){let ue=dt.data.subarray($t*St/dt.data.BYTES_PER_ELEMENT,($t+1)*St/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$t,dt.width,dt.height,1,Et,X,ue)}I.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isData3DTexture)wt?(bt&&n.texStorage3D(e.TEXTURE_3D,de,pt,dt.width,dt.height,dt.depth),Xt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)):n.texImage3D(e.TEXTURE_3D,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isFramebufferTexture){if(bt)if(wt)n.texStorage2D(e.TEXTURE_2D,de,pt,dt.width,dt.height);else{let St=dt.width,$t=dt.height;for(let ue=0;ue<de;ue++)n.texImage2D(e.TEXTURE_2D,ue,pt,St,$t,0,Et,X,null),St>>=1,$t>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in e){let St=e.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),dt.parentNode!==St){St.appendChild(dt),d.add(I),St.onpaint=$t=>{let ue=$t.changedElements;for(let Dt of d)ue.includes(Dt.image)&&(Dt.needsUpdate=!0)},St.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,dt);else{let ue=e.RGBA,Dt=e.RGBA,ke=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,ue,Dt,ke,dt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(At.length>0){if(wt&&bt){let St=re(At[0]);n.texStorage2D(e.TEXTURE_2D,de,pt,St.width,St.height)}for(let St=0,$t=At.length;St<$t;St++)at=At[St],wt?Xt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,Et,X,at):n.texImage2D(e.TEXTURE_2D,St,pt,Et,X,at);I.generateMipmaps=!1}else if(wt){if(bt){let St=re(dt);n.texStorage2D(e.TEXTURE_2D,de,pt,St.width,St.height)}Xt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,X,dt)}else n.texImage2D(e.TEXTURE_2D,0,pt,Et,X,dt);A(I)&&I.mipmapsAutoUpdate===!0&&p(yt),It.__version=Tt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function _t(O,I,et){if(I.image.length!==6)return;let yt=Ct(O,I),gt=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+et);let Tt=i.get(gt);if(gt.version!==Tt.__version||yt===!0){n.activeTexture(e.TEXTURE0+et);let It=we.getPrimaries(we.workingColorSpace),ht=I.colorSpace===Vs?null:we.getPrimaries(I.colorSpace),dt=I.colorSpace===Vs||It===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Et=I.isCompressedTexture||I.image[0].isCompressedTexture,X=I.image[0]&&I.image[0].isDataTexture,pt=[];for(let Dt=0;Dt<6;Dt++)!Et&&!X?pt[Dt]=T(I.image[Dt],!0,s.maxCubemapSize):pt[Dt]=X?I.image[Dt].image:I.image[Dt],pt[Dt]=Qt(I,pt[Dt]);let at=pt[0],At=r.convert(I.format,I.colorSpace),wt=r.convert(I.type),bt=S(I.internalFormat,At,wt,I.normalized,I.colorSpace),Xt=I.isVideoTexture!==!0,de=Tt.__version===void 0||yt===!0,St=gt.dataReady,$t=v(I,at);ft(e.TEXTURE_CUBE_MAP,I);let ue;if(I.isDepthTexture){if(bt=y(I.format===Gs,I.type),de)if(Xt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,bt,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,at.width,at.height,0,At,wt,null)}else if(Et){Xt&&de&&n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,bt,at.width,at.height);for(let Dt=0;Dt<6;Dt++){ue=pt[Dt].mipmaps;for(let ke=0;ke<ue.length;ke++){let In=ue[ke];I.format!==ss?At!==null?Xt?St&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke,0,0,In.width,In.height,At,In.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke,bt,In.width,In.height,0,In.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke,0,0,In.width,In.height,At,wt,In.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke,bt,In.width,In.height,0,At,wt,In.data)}}}else{if(ue=I.mipmaps,Xt&&de){ue.length>0&&$t++;let Dt=re(pt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,$t,bt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(X){Xt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,pt[Dt].width,pt[Dt].height,At,wt,pt[Dt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,pt[Dt].width,pt[Dt].height,0,At,wt,pt[Dt].data);for(let ke=0;ke<ue.length;ke++){let Zs=ue[ke].image[Dt].image;Xt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke+1,0,0,Zs.width,Zs.height,At,wt,Zs.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke+1,bt,Zs.width,Zs.height,0,At,wt,Zs.data)}}else{Xt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,At,wt,pt[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,bt,At,wt,pt[Dt]);for(let ke=0;ke<ue.length;ke++){let In=ue[ke];Xt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke+1,0,0,At,wt,In.image[Dt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ke+1,bt,At,wt,In.image[Dt])}}}A(I)&&I.mipmapsAutoUpdate===!0&&p(e.TEXTURE_CUBE_MAP),Tt.__version=gt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function xt(O,I,et,yt,gt,Tt){let It=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),dt=S(et.internalFormat,It,ht,et.normalized,et.colorSpace),Et=i.get(I),X=i.get(et);if(X.__renderTarget=I,!Et.__hasExternalTextures){let pt=Math.max(1,I.width>>Tt),at=Math.max(1,I.height>>Tt);gt===e.TEXTURE_3D||gt===e.TEXTURE_2D_ARRAY?n.texImage3D(gt,Tt,dt,pt,at,I.depth,0,It,ht,null):n.texImage2D(gt,Tt,dt,pt,at,0,It,ht,null)}n.bindFramebuffer(e.FRAMEBUFFER,O),Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,gt,X.__webglTexture,0,He(I)):(gt===e.TEXTURE_2D||gt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,yt,gt,X.__webglTexture,Tt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Bt(O,I,et){if(e.bindRenderbuffer(e.RENDERBUFFER,O),I.depthBuffer){let yt=I.depthTexture,gt=yt&&yt.isDepthTexture?yt.type:null,Tt=y(I.stencilBuffer,gt),It=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Pt(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,He(I),Tt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,He(I),Tt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,Tt,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,It,e.RENDERBUFFER,O)}else{let yt=I.textures;for(let gt=0;gt<yt.length;gt++){let Tt=yt[gt],It=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),dt=S(Tt.internalFormat,It,ht,Tt.normalized,Tt.colorSpace);Pt(I)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,He(I),dt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,He(I),dt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,dt,I.width,I.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ot(O,I,et){let yt=I.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(I.depthTexture);gt.__renderTarget=I;let Tt=yt?I.depthTexture.image[0]:I.depthTexture.image;(!gt.__webglTexture||Tt.width!==I.width||Tt.height!==I.height)&&(Tt.width=I.width,Tt.height=I.height,I.depthTexture.needsUpdate=!0),yt?N(I.depthTexture,0):w(I.depthTexture,0);let It=gt.__webglTexture,ht=He(I),dt=yt?e.TEXTURE_CUBE_MAP_POSITIVE_X+et:e.TEXTURE_2D,Et=I.depthTexture.format===Gs?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(I.depthTexture.format===Os)Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,It,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,It,0);else if(I.depthTexture.format===Gs)Pt(I)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,It,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(O){let I=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let yt=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),yt){let gt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,yt.removeEventListener("dispose",gt)};yt.addEventListener("dispose",gt),I.__depthDisposeCallback=gt}I.__boundDepthTexture=yt}if(O.depthTexture&&!I.__autoAllocateDepthBuffer)if(et)for(let yt=0;yt<6;yt++)Ot(I.__webglFramebuffer[yt],O,yt);else O.texture.mipmaps.length>0?Ot(I.__webglFramebuffer[0],O,0):Ot(I.__webglFramebuffer,O,0);else if(et){I.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[yt]),I.__webglDepthbuffer[yt]===void 0)I.__webglDepthbuffer[yt]=e.createRenderbuffer(),Bt(I.__webglDepthbuffer[yt],O,!1);else{let gt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer[yt];e.bindRenderbuffer(e.RENDERBUFFER,Tt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,Tt)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=e.createRenderbuffer(),Bt(I.__webglDepthbuffer,O,!1);else{let gt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Tt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,Tt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Wt(O,I,et){let yt=i.get(O);I!==void 0&&xt(yt.__webglFramebuffer,O,O.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),et!==void 0&&se(O)}function qt(O){let I=O.texture,et=i.get(O),yt=i.get(I);O.addEventListener("dispose",R),C(O);let gt=O.textures,Tt=O.isWebGLCubeRenderTarget===!0,It=gt.length>1;if(It||(yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture()),yt.__version=I.version,a.memory.textures++),Tt){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let dt=0;dt<I.mipmaps.length;dt++)et.__webglFramebuffer[ht][dt]=e.createFramebuffer()}else et.__webglFramebuffer[ht]=e.createFramebuffer()}else{if(I.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<I.mipmaps.length;ht++)et.__webglFramebuffer[ht]=e.createFramebuffer()}else et.__webglFramebuffer=e.createFramebuffer();if(It)for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=i.get(gt[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture(),a.memory.textures++)}if(O.samples>0&&Pt(O)===!1){et.__webglMultisampledFramebuffer=e.createFramebuffer(),et.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let dt=gt[ht];et.__webglColorRenderbuffer[ht]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let Et=r.convert(dt.format,dt.colorSpace),X=r.convert(dt.type),pt=S(dt.internalFormat,Et,X,dt.normalized,dt.colorSpace,O.isXRRenderTarget===!0),at=He(O);e.renderbufferStorageMultisample(e.RENDERBUFFER,at,pt,O.width,O.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}e.bindRenderbuffer(e.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=e.createRenderbuffer(),Bt(et.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Tt){n.bindTexture(e.TEXTURE_CUBE_MAP,yt.__webglTexture),ft(e.TEXTURE_CUBE_MAP,I);for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)xt(et.__webglFramebuffer[ht][dt],O,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else xt(et.__webglFramebuffer[ht],O,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);A(I)?p(e.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}else if(It){for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=gt[ht],X=i.get(Et),pt=e.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pt=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,X.__webglTexture),ft(pt,Et),xt(et.__webglFramebuffer,O,Et,e.COLOR_ATTACHMENT0+ht,pt,0),A(Et)&&p(pt)}n.unbindTexture()}else{let ht=e.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ht=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,yt.__webglTexture),ft(ht,I),I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)xt(et.__webglFramebuffer[dt],O,I,e.COLOR_ATTACHMENT0,ht,dt);else xt(et.__webglFramebuffer,O,I,e.COLOR_ATTACHMENT0,ht,0);A(I)?p(ht):I.mipmaps.length>0&&e.texParameteri(ht,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&se(O)}function Z(O){let I=O.textures;for(let et=0,yt=I.length;et<yt;et++){let gt=I[et];if(A(gt)&&gt.mipmapsAutoUpdate===!0){let Tt=M(O),It=i.get(gt).__webglTexture;n.bindTexture(Tt,It),p(Tt),n.unbindTexture()}}}let Ne=[];function _e(O){if(O.samples>0){if(Pt(O)===!1){let I=O.textures,et=O.width,yt=O.height,gt=e.COLOR_BUFFER_BIT,Tt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,It=i.get(O),ht=I.length>1;if(ht)for(let Et=0;Et<I.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<I.length;Et++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=e.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=e.STENCIL_BUFFER_BIT)),ht){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,et,yt,0,0,et,yt,gt,e.NEAREST),c===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+Et),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&Ne.push(Tt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<I.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,It.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,X,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let I=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[I])}}}function He(O){return Math.min(s.maxSamples,O.samples)}function Pt(O){let I=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function un(O){let I=a.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function Qt(O,I){let et=O.colorSpace,yt=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==_a&&et!==Vs&&(we.getTransfer(et)===Fe?(yt!==ss||gt!==mi)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",et)),I}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.getTextureUnits=Y,this.setTextureUnits=j,this.setTexture2D=w,this.setTexture2DArray=B,this.setTexture3D=E,this.setTextureCube=N,this.rebindTextures=Wt,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Pt,this.dispose=W}function D6(e,t){function n(i,s=Vs){let r,a=we.getTransfer(s);if(i===mi)return e.UNSIGNED_BYTE;if(i===kl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Gl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===uu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lu)return e.BYTE;if(i===fu)return e.SHORT;if(i===Uo)return e.UNSIGNED_SHORT;if(i===zl)return e.INT;if(i===ns)return e.UNSIGNED_INT;if(i===Wi)return e.FLOAT;if(i===is)return e.HALF_FLOAT;if(i===du)return e.ALPHA;if(i===pu)return e.RGB;if(i===ss)return e.RGBA;if(i===Os)return e.DEPTH_COMPONENT;if(i===Gs)return e.DEPTH_STENCIL;if(i===Vl)return e.RED;if(i===Hl)return e.RED_INTEGER;if(i===lr)return e.RG;if(i===Wl)return e.RG_INTEGER;if(i===Xl)return e.RGBA_INTEGER;if(i===$a||i===Ka||i===Qa||i===tc)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ql||i===Yl||i===Zl||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===$l||i===Kl||i===Ql||i===tf||i===ec||i===ef)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===$l)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ql)return r.COMPRESSED_R11_EAC;if(i===tf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ec)return r.COMPRESSED_RG11_EAC;if(i===ef)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nf||i===sf||i===rf||i===of||i===af||i===cf||i===lf||i===ff||i===hf||i===uf||i===df||i===pf||i===mf||i===gf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===of)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===af)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ff)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===df)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xf||i===_f||i===yf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xf)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_f)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vf||i===Mf||i===nc||i===Sf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Mf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function O6(e,t){function n(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,Tu(e)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,T,A,p){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),f(g,_),_.isMeshPhysicalMaterial&&h(g,_,p)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),x(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?c(g,_,T,A):_.isSpriteMaterial?l(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,n(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Hn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,n(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Hn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,n(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,n(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let T=t.get(_),A=T.envMap,p=T.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(F6.makeRotationFromEuler(p)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(q1),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function c(g,_,T,A){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*T,g.scale.value=A*.5,_.map&&(g.map.value=_.map,n(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function l(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,n(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,n(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function h(g,_,T){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Hn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function x(g,_){let T=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B6(e,t,n,i){let s={},r={};function a(T,A){let p=A.program;i.uniformBlockBinding(T,p,s[T.id])}function o(T,A){let p=s[T.id];p===void 0&&(m(T),p=c(T),s[T.id]=p,T.addEventListener("dispose",g));let M=A.program;i.updateUBOMapping(T,M);let S=t.render.frame;r[T.id]!==S&&(l(T),r[T.id]=S)}function c(T){let A=e.createBuffer(),p=T.__size,M=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,p,M),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function l(T){let A=s[T.id],p=T.uniforms,M=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let S=0,y=p.length;S<y;S++){let v=p[S];if(Array.isArray(v))for(let C=0,b=v.length;C<b;C++)u(v[C],S,C,M);else u(v,S,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(T,A,p,M){if(f(T,A,p,M)===!0){let S=T.__offset,y=T.value;if(Array.isArray(y)){let v=0;for(let C=0;C<y.length;C++){let b=y[C],P=x(b,!0);d(b,T.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,T.__data)}}function d(T,A,p){typeof T=="number"||typeof T=="boolean"?A[p]=T:T.isMatrix3?(A[p]=T.elements[0],A[p+1]=T.elements[1],A[p+2]=T.elements[2],A[p+3]=0,A[p+4]=T.elements[3],A[p+5]=T.elements[4],A[p+6]=T.elements[5],A[p+7]=0,A[p+8]=T.elements[6],A[p+9]=T.elements[7],A[p+10]=T.elements[8],A[p+11]=0):ArrayBuffer.isView(T)?A.set(T.subarray(0,A.length-p),p):T.toArray(A,p)}function f(T,A,p,M){let S=T.value,y=A+"_"+p;if(Array.isArray(S)){M[y]===void 0&&(M[y]=[]);let v=M[y],C=!1;for(let b=0;b<S.length;b++)h(S[b],v,b)===!0&&(C=!0);return C}return h(S,M,y)}function h(T,A,p){if(A[p]===void 0)return typeof T=="number"||typeof T=="boolean"?A[p]=T:ArrayBuffer.isView(T)?A[p]=T.slice():A[p]=T.clone(),!0;{let M=A[p];if(typeof T=="number"||typeof T=="boolean"){if(M!==T)return A[p]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(M.equals(T)===!1)return M.copy(T),!0}}return!1}function m(T){let A=T.uniforms,p=0,M=16;for(let y=0,v=A.length;y<v;y++){let C=Array.isArray(A[y])?A[y]:[A[y]];for(let b=0,P=C.length;b<P;b++){let R=C[b],G=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[y])||Array.isArray(R.value),W=p;for(let z=0,U=G.length;z<U;z++){let F=G[z],H=x(F,D),Y=p%M,j=Y%H.boundary,q=Y+j;p+=j,q!==0&&M-q<H.storage&&(p+=M-q),z===0&&(W=p),p+=H.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((p-W)/Float32Array.BYTES_PER_ELEMENT),R.__offset=W}}let S=p%M;return S>0&&(p+=M-S),T.__size=p,T.__cache={},this}function x(T,A){let p={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(p.boundary=4,p.storage=4):T.isVector2?(p.boundary=8,p.storage=8):T.isVector3||T.isColor?(p.boundary=16,p.storage=12):T.isVector4?(p.boundary=16,p.storage=16):T.isMatrix3?(p.boundary=16,p.storage=48):T.isMatrix4?(p.boundary=16,p.storage=64):T.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(p.boundary=16,p.storage=T.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",T),A===!0&&(p.boundary=16,p.storage=Math.ceil(p.storage/16)*16),p}function g(T){let A=T.target;A.removeEventListener("dispose",g),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function _(){for(let T in s)e.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:_}}function k6(){return Ms===null&&(Ms=new Aa(z6,16,16,lr,is),Ms.name="DFG_LUT",Ms.minFilter=li,Ms.magFilter=li,Ms.wrapS=ps,Ms.wrapT=ps,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var i4,s4,r4,o4,a4,c4,l4,f4,h4,u4,d4,p4,m4,g4,x4,_4,y4,v4,M4,S4,w4,T4,b4,E4,A4,C4,R4,P4,I4,L4,D4,N4,U4,F4,O4,B4,z4,k4,G4,V4,H4,W4,X4,q4,Y4,Z4,j4,J4,$4,K4,Q4,t5,e5,n5,i5,s5,r5,o5,a5,c5,l5,f5,h5,u5,d5,p5,m5,g5,x5,_5,y5,v5,M5,S5,w5,T5,b5,E5,A5,C5,R5,P5,I5,L5,D5,N5,U5,F5,O5,B5,z5,k5,G5,V5,H5,W5,X5,q5,Y5,Z5,j5,J5,$5,K5,Q5,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,fg,hg,ug,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,wg,Tg,bg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,pe,Nt,Ss,Tf,Fg,O1,rs,m1,Vg,Hg,B1,z1,Wg,Xg,qg,Ef,ix,k1,G1,V1,H1,W1,X1,y1,v1,M1,S1,w1,Iu,Lu,Du,Ru,Fo,qx,Yx,E1,$x,bf,i6,r6,a6,l6,h6,p6,Uu,Fu,S6,E6,A6,C6,R6,U1,sc,Pu,N6,U6,Ou,Bu,F6,q1,z6,Ms,Af,Cn=be(()=>{Cu();Cu();i4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s4=`#ifdef USE_ALPHAHASH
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
#endif`,r4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l4=`#ifdef USE_AOMAP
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
#endif`,f4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h4=`#ifdef USE_BATCHING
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
#endif`,u4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g4=`#ifdef USE_IRIDESCENCE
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
#endif`,x4=`#ifdef USE_BUMPMAP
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
#endif`,_4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,E4=`#define PI 3.141592653589793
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
} // validated`,A4=`vec3 transformedNormal = objectNormal;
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
#endif`,C4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,R4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L4="gl_FragColor = linearToOutputTexel( gl_FragColor );",D4=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N4=`#ifdef USE_ENVMAP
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
#endif`,U4=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F4=`#ifdef USE_ENVMAP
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
#endif`,O4=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B4=`#ifdef USE_ENVMAP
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
#endif`,z4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H4=`#ifdef USE_GRADIENTMAP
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
}`,W4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y4=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Z4=`#ifdef USE_ENVMAP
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
#endif`,j4=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$4=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q4=`PhysicalMaterial material;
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
#endif`,t5=`uniform sampler2D dfgLUT;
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
}`,e5=`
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
#endif`,n5=`#if defined( RE_IndirectDiffuse )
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
#endif`,i5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s5=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,r5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u5=`#if defined( USE_POINTS_UV )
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
#endif`,d5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g5=`#if defined( USE_MORPHCOLORS )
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
#endif`,x5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_5=`#ifdef USE_MORPHTARGETS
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
#endif`,y5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b5=`#ifdef USE_NORMALMAP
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
#endif`,E5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G5=`float getShadowMask() {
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
}`,V5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H5=`#ifdef USE_SKINNING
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
#endif`,W5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X5=`#ifdef USE_SKINNING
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
#endif`,q5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J5=`#ifdef USE_TRANSMISSION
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
#endif`,$5=`#ifdef USE_TRANSMISSION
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
#endif`,K5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:i4,alphahash_pars_fragment:s4,alphamap_fragment:r4,alphamap_pars_fragment:o4,alphatest_fragment:a4,alphatest_pars_fragment:c4,aomap_fragment:l4,aomap_pars_fragment:f4,batching_pars_vertex:h4,batching_vertex:u4,begin_vertex:d4,beginnormal_vertex:p4,bsdfs:m4,iridescence_fragment:g4,bumpmap_pars_fragment:x4,clipping_planes_fragment:_4,clipping_planes_pars_fragment:y4,clipping_planes_pars_vertex:v4,clipping_planes_vertex:M4,color_fragment:S4,color_pars_fragment:w4,color_pars_vertex:T4,color_vertex:b4,common:E4,defaultnormal_vertex:A4,displacementmap_pars_vertex:C4,displacementmap_vertex:R4,emissivemap_fragment:P4,emissivemap_pars_fragment:I4,colorspace_fragment:L4,colorspace_pars_fragment:D4,envmap_fragment:N4,envmap_common_pars_fragment:U4,envmap_pars_fragment:F4,envmap_pars_vertex:O4,envmap_physical_pars_fragment:Z4,envmap_vertex:B4,fog_vertex:z4,fog_pars_vertex:k4,fog_fragment:G4,fog_pars_fragment:V4,gradientmap_pars_fragment:H4,lightmap_pars_fragment:W4,lights_lambert_fragment:X4,lights_lambert_pars_fragment:q4,lights_pars_begin:Y4,lights_toon_fragment:j4,lights_toon_pars_fragment:J4,lights_phong_fragment:$4,lights_phong_pars_fragment:K4,lights_physical_fragment:Q4,lights_physical_pars_fragment:t5,lights_fragment_begin:e5,lights_fragment_maps:n5,lights_fragment_end:i5,lightprobes_pars_fragment:s5,logdepthbuf_fragment:r5,logdepthbuf_pars_fragment:o5,logdepthbuf_pars_vertex:a5,logdepthbuf_vertex:c5,map_fragment:l5,map_pars_fragment:f5,map_particle_fragment:h5,map_particle_pars_fragment:u5,metalnessmap_fragment:d5,metalnessmap_pars_fragment:p5,morphinstance_vertex:m5,morphcolor_vertex:g5,morphnormal_vertex:x5,morphtarget_pars_vertex:_5,morphtarget_vertex:y5,normal_fragment_begin:v5,normal_fragment_maps:M5,normal_pars_fragment:S5,normal_pars_vertex:w5,normal_vertex:T5,normalmap_pars_fragment:b5,clearcoat_normal_fragment_begin:E5,clearcoat_normal_fragment_maps:A5,clearcoat_pars_fragment:C5,iridescence_pars_fragment:R5,opaque_fragment:P5,packing:I5,premultiplied_alpha_fragment:L5,project_vertex:D5,dithering_fragment:N5,dithering_pars_fragment:U5,roughnessmap_fragment:F5,roughnessmap_pars_fragment:O5,shadowmap_pars_fragment:B5,shadowmap_pars_vertex:z5,shadowmap_vertex:k5,shadowmask_pars_fragment:G5,skinbase_vertex:V5,skinning_pars_vertex:H5,skinning_vertex:W5,skinnormal_vertex:X5,specularmap_fragment:q5,specularmap_pars_fragment:Y5,tonemapping_fragment:Z5,tonemapping_pars_fragment:j5,transmission_fragment:J5,transmission_pars_fragment:$5,uv_pars_fragment:K5,uv_pars_vertex:Q5,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:cg,depth_frag:lg,distance_vert:fg,distance_frag:hg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:yg,meshmatcap_vert:vg,meshmatcap_frag:Mg,meshnormal_vert:Sg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:bg,meshphysical_vert:Eg,meshphysical_frag:Ag,meshtoon_vert:Cg,meshtoon_frag:Rg,points_vert:Pg,points_frag:Ig,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug},Nt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Ss={basic:{uniforms:ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:ii([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:ii([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:ii([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new jt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:ii([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:ii([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:ii([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:ii([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:ii([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:ii([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:ii([Nt.common,Nt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:ii([Nt.lights,Nt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Ss.physical={uniforms:ii([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};Tf={r:0,b:0,g:0},Fg=new ae,O1=new ce;O1.set(-1,0,0,0,1,0,0,0,1);rs=class extends Si{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ra(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Vi({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:Dr});r.uniforms.tEquirect.value=n;let a=new Mt(s,r),o=n.minFilter;return n.minFilter===hi&&(n.minFilter=li),new Hi(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},m1=256,Vg=3,Hg=20,B1=256,z1=16,Wg=3,Xg=new k,qg=new jt,Ef=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hi(1,10,null),this._boxMesh=new Mt(new Kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);n>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,h=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(qg));let g=new Hi(i,s,u);return g.position.copy(o),g.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=h,c.autoClearStencil=m,t.background=x,n>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(m1,Mu(t))}_fromTexture(t,n){t.mapping===Ur||t.mapping===No?this._setSize(t.image.length===0?m1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=g1(t,!1,!1),i=Math.log2(t)-Vg;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=g1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Ur||t.mapping===No?(this._cubemapMaterial===null&&(this._cubemapMaterial=_1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yg(),this._integrationMaterial=Zg());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/z1);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-Wg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(n)+.5*Math.log2(6/(B1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=jg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};ix={[eu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[su]:"ACES_FILMIC_TONE_MAPPING",[ou]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[ru]:"CUSTOM_TONE_MAPPING"};k1=new fi,G1=new zs(1,1),V1=new Pa(1),H1=new Ma,W1=new pl,X1=new Ra,y1=[],v1=[],M1=new Float32Array(16),S1=new Float32Array(9),w1=new Float32Array(4);Iu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Tx(n.type)}},Lu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Wx(n.type)}},Du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},Ru=/(\w+)(\])?(\[|\.)?/g;Fo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),c=t.getUniformLocation(n,o.name);Xx(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};qx=37297,Yx=0;E1=new ce;$x={[eu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[su]:"ACESFilmic",[ou]:"AgX",[au]:"Neutral",[ru]:"Custom"};bf=new k;i6=/^[ \t]*#include +<([\w\d./]+)>/gm;r6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;a6={[Lr]:"SHADOWMAP_TYPE_PCF",[Lo]:"SHADOWMAP_TYPE_VSM"};l6={[No]:"ENVMAP_MODE_REFRACTION"};h6={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};p6=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Fu(t),n.set(t,i)),i}},Fu=class{constructor(t){this.id=p6++,this.code=t,this.usedTimes=0}};S6=0;E6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A6=`uniform sampler2D shadow_pass;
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
}`,C6=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],R6=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],U1=new ae,sc=new k,Pu=new k;N6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U6=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Ia(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Vi({vertexShader:N6,fragmentShader:U6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends gs{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,m=null,x=typeof XRWebGLBinding<"u",g=new Ou,_={},T=n.getContextAttributes(),A=null,p=null,M=[],S=[],y=new vt,v=null,C=null,b=new Qn;b.viewport=new sn;let P=new Qn;P.viewport=new sn;let R=[b,P],G=new Nl,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let w=M[$];return w===void 0&&(w=new To,M[$]=w),w.getTargetRaySpace()},this.getControllerGrip=function($){let w=M[$];return w===void 0&&(w=new To,M[$]=w),w.getGripSpace()},this.getHand=function($){let w=M[$];return w===void 0&&(w=new To,M[$]=w),w.getHandSpace()};function V($){let w=S.indexOf($.inputSource);if(w===-1)return;let B=M[w];B!==void 0&&(B.update($.inputSource,$.frame,l||a),B.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",U);for(let $=0;$<M.length;$++){let w=S[$];w!==null&&(S[$]=null,M[$].disconnect(w))}D=null,W=null,g.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(A),h=null,f=null,d=null,s=null,p=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(y.width,y.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",z),s.addEventListener("inputsourceschange",U),T.xrCompatible!==!0&&await n.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,E=null,N=null;T.depth&&(N=T.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,B=T.stencil?Gs:Os,E=T.stencil?Fr:ns);let K={colorFormat:n.RGBA8,depthFormat:N,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Si(f.textureWidth,f.textureHeight,{format:ss,type:mi,depthTexture:new zs(f.textureWidth,f.textureHeight,E,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,n,B),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),p=new Si(h.framebufferWidth,h.framebufferHeight,{format:ss,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U($){for(let w=0;w<$.removed.length;w++){let B=$.removed[w],E=S.indexOf(B);E>=0&&(S[E]=null,M[E].disconnect(B))}for(let w=0;w<$.added.length;w++){let B=$.added[w],E=S.indexOf(B);if(E===-1){for(let K=0;K<M.length;K++)if(K>=S.length){S.push(B),E=K;break}else if(S[K]===null){S[K]=B,E=K;break}if(E===-1)break}let N=M[E];N&&N.connect(B)}}function F($,w){w===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(w.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let w=$.near,B=$.far;g.texture!==null&&(g.depthNear>0&&(w=g.depthNear),g.depthFar>0&&(B=g.depthFar)),G.near=P.near=b.near=w,G.far=P.far=b.far=B,(D!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,W=G.far),G.layers.mask=$.layers.mask|6,b.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let E=$.parent,N=G.cameras;F(G,E);for(let K=0;K<N.length;K++)F(N[K],E);G.projectionMatrix.copy(b.projectionMatrix),G.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),H($,G,E)};function H($,w,B){B===null?$.matrix.copy(w.matrixWorld):($.matrix.copy(B.matrixWorld),$.matrix.invert(),$.matrix.multiply(w.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(w.projectionMatrix),$.projectionMatrixInverse.copy(w.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=So*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function($){return _[$]};let Y=null;function j($,w){if(u=w.getViewerPose(l||a),m=w,u!==null){let B=u.views;h!==null&&(t.setRenderTargetFramebuffer(p,h.framebuffer),t.setRenderTarget(p));let E=!1;B.length!==G.cameras.length&&(G.cameras.length=0,E=!0);for(let ct=0;ct<B.length;ct++){let ft=B[ct],Ct=null;if(h!==null)Ct=h.getViewport(ft);else{let Q=d.getViewSubImage(f,ft);Ct=Q.viewport,ct===0&&(t.setRenderTargetTextures(p,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(p))}let it=R[ct];it===void 0&&(it=new Qn,it.layers.enable(ct),it.viewport=new sn,R[ct]=it),it.matrix.fromArray(ft.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ft.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),ct===0&&(G.matrix.copy(it.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),E===!0&&G.cameras.push(it)}let N=s.enabledFeatures;if(N&&N.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let ct=d.getDepthInformation(B[0]);ct&&ct.isValid&&ct.texture&&g.init(ct,s.renderState)}if(N&&N.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let ct=0;ct<B.length;ct++){let ft=B[ct].camera;if(ft){let Ct=_[ft];Ct||(Ct=new Ia,_[ft]=Ct);let it=d.getCameraImage(ft);Ct.sourceTexture=it}}}}for(let B=0;B<M.length;B++){let E=S[B],N=M[B];E!==null&&N!==void 0&&N.update(E,w,l||a)}Y&&Y($,w),w.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:w}),m=null}let q=new F1;q.setAnimationLoop(j),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}},F6=new ae,q1=new ce;q1.set(-1,0,0,0,1,0,0,0,1);z6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;Af=class{constructor(t={}){let{canvas:n=e1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=mi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let x=h,g=new Set([Xl,Wl,Hl]),_=new Set([mi,ns,Uo,Fr,kl,Gl]),T=new Uint32Array(4),A=new Int32Array(4),p={textures:[],min:[],max:[],resolution:[]},M=null,S=null,y=[],v=[],C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,R=null,G=null,D=null,W=null;this._outputColorSpace=Ue;let V=0,z=0,U=null,F=-1,H=null,Y=new sn,j=new sn,q=null,$=new jt(0),w=0,B=n.width,E=n.height,N=1,K=null,lt=null,ct=new sn(0,0,B,E),ft=new sn(0,0,B,E),Ct=!1,it=new sr,Q=new gl,ot=!1,_t=!1,xt=new ae,Bt=new k,Ot=new sn,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function qt(){return U===null?N:1}let Z=i;function Ne(L,J){return n.getContext(L,J)}let _e,He,Pt,un,Qt,re,O,I,et,yt,gt,Tt,It,ht,dt,Et,X,pt,at,At,wt,bt,Xt;try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",$t,!1),n.addEventListener("webglcontextrestored",ue,!1),n.addEventListener("webglcontextcreationerror",Dt,!1),Z===null){let J="webgl2";if(Z=Ne(J,L),Z===null)throw Ne(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(L){throw n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",ue,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),ie("WebGLRenderer: "+L.message),L}function de(){_e=new $g(Z),_e.init(),wt=new D6(Z,_e),He=new kg(Z,_e,t,wt),Pt=new I6(Z,_e),He.reversedDepthBuffer&&f&&Pt.buffers.depth.setReversed(!0),G=Z.createFramebuffer(),D=Z.createFramebuffer(),W=Z.createFramebuffer(),un=new tx(Z),Qt=new x6,re=new L6(Z,_e,Pt,Qt,He,wt,un),O=new Jg(b),I=new n4(Z),bt=new Bg(Z,I),et=new Kg(Z,I,un,bt),yt=new nx(Z,et,I,bt,un),pt=new ex(Z,He,re),dt=new Gg(Qt),gt=new g6(b,O,_e,He,bt,dt),Tt=new O6(b,Qt),It=new y6,ht=new b6(_e),X=new Og(b,O,Pt,yt,m,c),Et=new P6(b,yt,He),Xt=new B6(Z,un,He,Pt),at=new zg(Z,_e,un),At=new Qg(Z,_e,un),un.programs=gt.programs,b.capabilities=He,b.extensions=_e,b.properties=Qt,b.renderLists=It,b.shadowMap=Et,b.state=Pt,b.info=un}x!==mi&&(C=new sx(x,n.width,n.height,o,s,r));let St=new Bu(b,Z);this.xr=St,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let L=_e.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=_e.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(L){L!==void 0&&(N=L,this.setSize(B,E,!1))},this.getSize=function(L){return L.set(B,E)},this.setSize=function(L,J,rt=!0){if(St.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,E=J,n.width=Math.floor(L*N),n.height=Math.floor(J*N),rt===!0&&(n.style.width=L+"px",n.style.height=J+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(B*N,E*N).floor()},this.setDrawingBufferSize=function(L,J,rt){B=L,E=J,N=rt,n.width=Math.floor(L*rt),n.height=Math.floor(J*rt),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(x===mi){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Y)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,J,rt,tt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,J,rt,tt),Pt.viewport(Y.copy(ct).multiplyScalar(qt()).round())},this.getScissor=function(L){return L.copy(ft)},this.setScissor=function(L,J,rt,tt){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,J,rt,tt),Pt.scissor(j.copy(ft).multiplyScalar(qt()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(L){Pt.setScissorTest(Ct=L)},this.setOpaqueSort=function(L){K=L},this.setTransparentSort=function(L){lt=L},this.getClearColor=function(L){return L.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,rt=!0){let tt=0;if(L){let nt=!1;if(U!==null){let Lt=U.texture.format;nt=g.has(Lt)}if(nt){let Lt=U.texture.type,zt=_.has(Lt),Rt=X.getClearColor(),Ut=X.getClearAlpha(),Ht=Rt.r,he=Rt.g,Me=Rt.b;zt?(T[0]=Ht,T[1]=he,T[2]=Me,T[3]=Ut,Z.clearBufferuiv(Z.COLOR,0,T)):(A[0]=Ht,A[1]=he,A[2]=Me,A[3]=Ut,Z.clearBufferiv(Z.COLOR,0,A))}else tt|=Z.COLOR_BUFFER_BIT}J&&(tt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&Z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){n.removeEventListener("webglcontextlost",$t,!1),n.removeEventListener("webglcontextrestored",ue,!1),n.removeEventListener("webglcontextcreationerror",Dt,!1),X.dispose(),It.dispose(),ht.dispose(),re.dispose(),Qt.dispose(),O.dispose(),yt.dispose(),et.dispose(),bt.dispose(),Xt.dispose(),gt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Ld),St.removeEventListener("sessionend",Dd),Sr.stop()};function $t(L){L.preventDefault(),yu("WebGLRenderer: Context Lost."),P=!0}function ue(){yu("WebGLRenderer: Context Restored."),P=!1;let L=un.autoReset,J=Et.enabled,rt=Et.autoUpdate,tt=Et.needsUpdate,nt=Et.type;de(),un.autoReset=L,Et.enabled=J,Et.autoUpdate=rt,Et.needsUpdate=tt,Et.type=nt}function Dt(L){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ke(L){let J=L.target;J.removeEventListener("dispose",ke),In(J)}function In(L){Zs(L),Qt.remove(L)}function Zs(L){let J=Qt.get(L).programs;J!==void 0&&(J.forEach(function(rt){gt.releaseProgram(rt)}),L.isShaderMaterial&&gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,rt,tt,nt,Lt){J===null&&(J=se);let zt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Rt=Cm(L,J,rt,tt,nt);Pt.setMaterial(tt,zt);let Ut=rt.index,Ht=1;if(tt.wireframe===!0){if(Ut=et.getWireframeAttribute(rt),Ut===void 0)return;Ht=2}let he=rt.drawRange,Me=rt.attributes.position,kt=he.start*Ht,Se=(he.start+he.count)*Ht;Lt!==null&&(kt=Math.max(kt,Lt.start*Ht),Se=Math.min(Se,(Lt.start+Lt.count)*Ht)),Ut!==null?(kt=Math.max(kt,0),Se=Math.min(Se,Ut.count)):Me!=null&&(kt=Math.max(kt,0),Se=Math.min(Se,Me.count));let Mn=Se-kt;if(Mn<0||Mn===1/0)return;bt.setup(nt,tt,Rt,rt,Ut);let qe,We=at;if(Ut!==null&&(qe=I.get(Ut),We=At,We.setIndex(qe)),nt.isMesh)tt.wireframe===!0?(Pt.setLineWidth(tt.wireframeLinewidth*qt()),We.setMode(Z.LINES)):We.setMode(Z.TRIANGLES);else if(nt.isLine){let jn=tt.linewidth;jn===void 0&&(jn=1),Pt.setLineWidth(jn*qt()),nt.isLineSegments?We.setMode(Z.LINES):nt.isLineLoop?We.setMode(Z.LINE_LOOP):We.setMode(Z.LINE_STRIP)}else nt.isPoints?We.setMode(Z.POINTS):nt.isSprite&&We.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))We.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let jn=nt._multiDrawStarts,Gt=nt._multiDrawCounts,ci=nt._multiDrawCount,Ie=Ut?I.get(Ut).bytesPerElement:1,wr=Qt.get(tt).currentProgram.getUniforms();for(let Jn=0;Jn<ci;Jn++)wr.setValue(Z,"_gl_DrawID",Jn),We.render(jn[Jn]/Ie,Gt[Jn])}else if(nt.isInstancedMesh)We.renderInstances(kt,Mn,nt.count);else if(rt.isInstancedBufferGeometry){let jn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Gt=Math.min(rt.instanceCount,jn);We.renderInstances(kt,Mn,Gt)}else We.render(kt,Mn)};function Id(L,J,rt,tt){R!==null&&L.isNodeMaterial&&R.setObject(tt,L),ot===!0&&dt.setState(L,rt,!1),L.transparent===!0&&L.side===ni&&L.forceSinglePass===!1?(L.side=Hn,L.needsUpdate=!0,sa(L,J,tt),L.side=cr,L.needsUpdate=!0,sa(L,J,tt),L.side=ni):sa(L,J,tt)}this.compile=function(L,J,rt=null){rt===null&&(rt=L),R!==null&&R.renderStart(L,J,rt),S=ht.get(rt),S.init(J),v.push(S),rt.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),L!==rt&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(J.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),_t=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,_t),ot===!0&&dt.setGlobalState(this.clippingPlanes,J),R!==null&&Et.render(S.state.shadowsArray,rt,J);let tt=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Lt=nt.material;if(Lt)if(Array.isArray(Lt))for(let zt=0;zt<Lt.length;zt++){let Rt=Lt[zt];Id(Rt,rt,J,nt),tt.add(Rt)}else Id(Lt,rt,J,nt),tt.add(Lt)}),S=v.pop(),R!==null&&R.renderEnd(),tt},this.compileAsync=function(L,J,rt=null){let tt=this.compile(L,J,rt);return new Promise(nt=>{function Lt(){if(tt.forEach(function(zt){let Ut=Qt.get(zt).currentProgram;(Ut===void 0||Ut.isReady())&&tt.delete(zt)}),tt.size===0){nt(L);return}setTimeout(Lt,10)}_e.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let dh=null;function Em(L){dh&&dh(L)}function Ld(){Sr.stop()}function Dd(){Sr.start()}let Sr=new F1;Sr.setAnimationLoop(Em),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(L){dh=L,St.setAnimationLoop(L),L===null?Sr.stop():Sr.start()},St.addEventListener("sessionstart",Ld),St.addEventListener("sessionend",Dd),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(L,J);let rt=St.enabled===!0&&St.isPresenting===!0,tt=C!==null&&(U===null||rt)&&C.begin(b,U);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(J),J=St.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,J,U),S=ht.get(L,v.length),S.init(J),S.state.textureUnits=re.getTextureUnits(),v.push(S),xt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?Q.setFromArrayCamera(J):it.setFromProjectionMatrix(xt,ki,J.reversedDepth),_t=this.localClippingEnabled,ot=dt.init(this.clippingPlanes,_t),M=It.get(L,y.length),M.init(),y.push(M),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let zt=b.xr.getDepthSensingMesh();zt!==null&&ph(zt,J,-1/0,b.sortObjects)}ph(L,J,0,b.sortObjects),M.finish(),R!==null&&R.updateLights(S.state.lightsArray),b.sortObjects===!0&&M.sort(K,lt),Wt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Wt&&X.addToRenderList(M,L),this.info.autoReset===!0&&this.info.reset(),ot===!0&&dt.beginShadows();let nt=S.state.shadowsArray;if(Et.render(nt,L,J),ot===!0&&dt.endShadows(),(tt&&C.hasRenderPass())===!1){let zt=M.opaque,Rt=M.transmissive;if(S.setupLights(),J.isArrayCamera){let Ut=J.cameras;if(Rt.length>0)for(let Ht=0,he=Ut.length;Ht<he;Ht++){let Me=Ut[Ht];Ud(zt,Rt,L,Me)}Wt&&X.render(L);for(let Ht=0,he=Ut.length;Ht<he;Ht++){let Me=Ut[Ht];Nd(M,L,Me,Me.viewport)}}else Rt.length>0&&Ud(zt,Rt,L,J),Wt&&X.render(L),Nd(M,L,J)}U!==null&&z===0&&(re.updateMultisampleRenderTarget(U),re.updateRenderTargetMipmap(U)),tt&&C.end(b),L.isScene===!0&&L.onAfterRender(b,L,J),bt.resetDefaultState(),F=-1,H=null,v.pop(),v.length>0?(S=v[v.length-1],re.setTextureUnits(S.state.textureUnits),ot===!0&&dt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,R!==null&&R.renderEnd()};function ph(L,J,rt,tt){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)rt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)S.pushLight(L),L.castShadow&&S.pushShadow(L);else if(L.isSprite){let zt=J.isArrayCamera?Q:it;if(!L.frustumCulled||L.intersectsFrustum(zt)){tt&&Ot.setFromMatrixPosition(L.matrixWorld).applyMatrix4(xt);let Rt=yt.update(L),Ut=L.material;Ut.visible&&M.push(L,Rt,Ut,rt,Ot.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){let zt=J.isArrayCamera?Q:it;if(!L.frustumCulled||L.intersectsFrustum(zt)){let Rt=yt.update(L),Ut=L.material;if(tt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Ot.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Ot.copy(Rt.boundingSphere.center)),Ot.applyMatrix4(L.matrixWorld).applyMatrix4(xt)),Array.isArray(Ut)){let Ht=Rt.groups;for(let he=0,Me=Ht.length;he<Me;he++){let kt=Ht[he],Se=Ut[kt.materialIndex];Se&&Se.visible&&M.push(L,Rt,Se,rt,Ot.z,kt,J)}}else Ut.visible&&M.push(L,Rt,Ut,rt,Ot.z,null,J)}}}let Lt=L.children;for(let zt=0,Rt=Lt.length;zt<Rt;zt++)ph(Lt[zt],J,rt,tt)}function Nd(L,J,rt,tt){let{opaque:nt,transmissive:Lt,transparent:zt}=L;S.setupLightsView(rt),ot===!0&&dt.setGlobalState(b.clippingPlanes,rt),tt&&Pt.viewport(Y.copy(tt)),nt.length>0&&Pc(nt,J,rt),Lt.length>0&&Pc(Lt,J,rt),zt.length>0&&Pc(zt,J,rt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ud(L,J,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let kt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new Si(1,1,{generateMipmaps:!0,type:kt?is:mi,minFilter:hi,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[tt.id],zt=tt.viewport||Y;Lt.setSize(zt.z*b.transmissionResolutionScale,zt.w*b.transmissionResolutionScale);let Rt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),Ht=b.getActiveMipmapLevel();b.setRenderTarget(Lt),b.getClearColor($),w=b.getClearAlpha(),w<1&&b.setClearColor(16777215,.5),b.clear(),Wt&&X.render(rt);let he=b.toneMapping;b.toneMapping=vs;let Me=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),ot===!0&&dt.setGlobalState(b.clippingPlanes,tt),Pc(L,rt,tt),re.updateMultisampleRenderTarget(Lt),re.updateRenderTargetMipmap(Lt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Se=0,Mn=J.length;Se<Mn;Se++){let qe=J[Se],{object:We,geometry:jn,material:Gt,group:ci}=qe;if(Gt.side===ni&&We.layers.test(tt.layers)){let Ie=Gt.side;Gt.side=Hn,Gt.needsUpdate=!0,Fd(We,rt,tt,jn,Gt,ci),Gt.side=Ie,Gt.needsUpdate=!0,kt=!0}}kt===!0&&(re.updateMultisampleRenderTarget(Lt),re.updateRenderTargetMipmap(Lt))}b.setRenderTarget(Rt,Ut,Ht),b.setClearColor($,w),Me!==void 0&&(tt.viewport=Me),b.toneMapping=he}function Pc(L,J,rt){let tt=J.isScene===!0?J.overrideMaterial:null;for(let nt=0,Lt=L.length;nt<Lt;nt++){let zt=L[nt],{object:Rt,geometry:Ut,group:Ht}=zt,he=zt.material;he.allowOverride===!0&&tt!==null&&(he=tt),Rt.layers.test(rt.layers)&&Fd(Rt,J,rt,Ut,he,Ht)}}function Fd(L,J,rt,tt,nt,Lt){R!==null&&nt.isNodeMaterial&&R.setObject(L,nt),L.onBeforeRender(b,J,rt,tt,nt,Lt),L.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(b,J,rt,tt,L,Lt),nt.transparent===!0&&nt.side===ni&&nt.forceSinglePass===!1?(nt.side=Hn,nt.needsUpdate=!0,b.renderBufferDirect(rt,J,tt,nt,L,Lt),nt.side=cr,nt.needsUpdate=!0,b.renderBufferDirect(rt,J,tt,nt,L,Lt),nt.side=ni):b.renderBufferDirect(rt,J,tt,nt,L,Lt),L.onAfterRender(b,J,rt,tt,nt,Lt)}function Od(L){let J=0;for(let rt of L)rt.texture!==null&&J++;return J}function sa(L,J,rt){J.isScene!==!0&&(J=se);let tt=Qt.get(L),nt=S.state.lights,Lt=S.state.shadowsArray,zt=nt.state.version,Rt=gt.getParameters(L,nt.state,Lt,J,rt,S.state.lightProbeGridArray),Ut=gt.getProgramCacheKey(Rt),Ht=tt.programs;tt.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,tt.fog=J.fog;let he=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;tt.envMap=O.get(L.envMap||tt.environment,he),tt.envMapRotation=tt.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,Ht===void 0&&(L.addEventListener("dispose",ke),Ht=new Map,tt.programs=Ht,tt.programVariants=new Map);let Me=Ht.get(Ut);if(Me!==void 0){if(tt.currentProgram===Me&&tt.lightsStateVersion===zt)return zd(L,Rt),Me}else Rt.uniforms=gt.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,rt,Rt),L.onBeforeCompile(Rt,b),Me=gt.acquireProgram(Rt,Ut),Ht.set(Ut,Me),tt.uniforms=Rt.uniforms;let kt=tt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(kt.clippingPlanes=dt.uniform),zd(L,Rt),tt.needsLights=Pm(L),tt.lightsStateVersion=zt,tt.needsLights&&(kt.ambientLightColor.value=nt.state.ambient,kt.lightProbe.value=nt.state.probe,kt.sunLights.value=nt.state.sun,kt.sunLightShadows.value=nt.state.sunShadow,kt.directionalLights.value=nt.state.directional,kt.directionalLightShadows.value=nt.state.directionalShadow,kt.spotLights.value=nt.state.spot,kt.spotLightShadows.value=nt.state.spotShadow,kt.rectAreaLights.value=nt.state.rectArea,kt.ltc_1.value=nt.state.rectAreaLTC1,kt.ltc_2.value=nt.state.rectAreaLTC2,kt.pointLights.value=nt.state.point,kt.pointLightShadows.value=nt.state.pointShadow,kt.hemisphereLights.value=nt.state.hemi,kt.sunShadowMatrix.value=nt.state.sunShadowMatrix,kt.sunShadowCascade.value=nt.state.sunShadowCascade,kt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,kt.spotLightMatrix.value=nt.state.spotLightMatrix,kt.spotLightMap.value=nt.state.spotLightMap,kt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=Od(S.state.lightProbeGridArray),tt.currentProgram=Me,tt.uniformsList=null,Me}function Am(L,J,rt,tt,nt){let Lt=Qt.get(L),zt=Lt.currentProgram.id+","+tt+","+nt,Rt=Lt.programVariants.get(zt);return Rt===void 0?(Rt=sa(L,J,rt),Lt.programVariants.set(zt,Rt)):(Lt.currentProgram=Rt,Lt.uniformsList=null,Lt.outputColorSpace=tt,Lt.toneMapping=nt),Rt}function Bd(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=Fo.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function zd(L,J){let rt=Qt.get(L);rt.outputColorSpace=J.outputColorSpace,rt.batching=J.batching,rt.batchingColor=J.batchingColor,rt.instancing=J.instancing,rt.instancingColor=J.instancingColor,rt.instancingMorph=J.instancingMorph,rt.skinning=J.skinning,rt.morphTargets=J.morphTargets,rt.morphNormals=J.morphNormals,rt.morphColors=J.morphColors,rt.morphTargetsCount=J.morphTargetsCount,rt.numClippingPlanes=J.numClippingPlanes,rt.numIntersection=J.numClipIntersection,rt.vertexAlphas=J.vertexAlphas,rt.vertexTangents=J.vertexTangents,rt.toneMapping=J.toneMapping}function Cm(L,J,rt,tt,nt){J.isScene!==!0&&(J=se),re.resetTextureUnits();let Lt=J.fog,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?J.environment:null,Rt=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:we.workingColorSpace,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Ht=O.get(tt.envMap||zt,Ut),he=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Me=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),kt=!!rt.morphAttributes.position,Se=!!rt.morphAttributes.normal,Mn=!!rt.morphAttributes.color,qe=vs;tt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(qe=b.toneMapping);let We=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,jn=We!==void 0?We.length:0,Gt=Qt.get(tt),ci=S.state.lights;if(ot===!0&&(_t===!0||L!==H)){let fn=L===H&&tt.id===F;dt.setState(tt,L,fn)}let Ie=!1,wr=!1;tt.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==ci.state.version||nt.isBatchedMesh&&Gt.batching===!1||!nt.isBatchedMesh&&Gt.batching===!0||nt.isBatchedMesh&&Gt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Gt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Gt.instancing===!1||!nt.isInstancedMesh&&Gt.instancing===!0||nt.isSkinnedMesh&&Gt.skinning===!1||!nt.isSkinnedMesh&&Gt.skinning===!0||nt.isInstancedMesh&&Gt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Gt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Gt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Gt.instancingMorph===!1&&nt.morphTexture!==null||Gt.envMap!==Ht||tt.fog===!0&&Gt.fog!==Lt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==dt.numPlanes||Gt.numIntersection!==dt.numIntersection)||Gt.vertexAlphas!==he||Gt.vertexTangents!==Me||Gt.morphTargets!==kt||Gt.morphNormals!==Se||Gt.morphColors!==Mn||Gt.morphTargetsCount!==jn||Gt.numLightProbeGrids!==Od(S.state.lightProbeGridArray)?Ie=!0:(Gt.outputColorSpace!==Rt||Gt.toneMapping!==qe)&&(wr=!0):(Ie=!0,Gt.__version=tt.version);let Jn=Gt.currentProgram;(Ie===!0||wr===!0)&&(Jn=wr===!0?Am(tt,J,nt,Rt,qe):sa(tt,J,nt),R&&tt.isNodeMaterial&&R.onUpdateProgram(tt,Jn,Gt));let Ic=!1,js=!1,Tr=!1,Ee=Jn.getUniforms(),kn=Gt.uniforms;if(Pt.useProgram(Jn.program)&&(Ic=!0,js=!0,Tr=!0),tt.id!==F&&(F=tt.id,js=!0),Ic||H!==L){Pt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ee.setValue(Z,"projectionMatrix",L.projectionMatrix),Ee.setValue(Z,"viewMatrix",L.matrixWorldInverse);let Ln=Ee.map.cameraPosition;Ln!==void 0&&Ln.setValue(Z,Bt.setFromMatrixPosition(L.matrixWorld)),He.logarithmicDepthBuffer&&Ee.setValue(Z,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(Z,"isOrthographic",L.isOrthographicCamera===!0),H!==L&&(H=L,js=!0,Tr=!0)}if(Gt.needsLights&&(ci.state.sunShadowMap.length>0&&Ee.setValue(Z,"sunShadowMap",ci.state.sunShadowMap,re),ci.state.directionalShadowMap.length>0&&Ee.setValue(Z,"directionalShadowMap",ci.state.directionalShadowMap,re),ci.state.spotShadowMap.length>0&&Ee.setValue(Z,"spotShadowMap",ci.state.spotShadowMap,re),ci.state.pointShadowMap.length>0&&Ee.setValue(Z,"pointShadowMap",ci.state.pointShadowMap,re)),nt.isSkinnedMesh){Ee.setOptional(Z,nt,"bindMatrix"),Ee.setOptional(Z,nt,"bindMatrixInverse");let fn=nt.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ee.setValue(Z,"boneTexture",fn.boneTexture,re))}nt.isBatchedMesh&&(Ee.setOptional(Z,nt,"batchingTexture"),Ee.setValue(Z,"batchingTexture",nt._matricesTexture,re),Ee.setOptional(Z,nt,"batchingIdTexture"),Ee.setValue(Z,"batchingIdTexture",nt._indirectTexture,re),Ee.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ee.setValue(Z,"batchingColorTexture",nt._colorsTexture,re));let Ji=rt.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&pt.update(nt,rt,Jn),(js||Gt.receiveShadow!==nt.receiveShadow)&&(Gt.receiveShadow=nt.receiveShadow,Ee.setValue(Z,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&J.environment!==null&&(kn.envMapIntensity.value=J.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=k6()),js){if(Ee.setValue(Z,"toneMappingExposure",b.toneMappingExposure),Gt.needsLights&&Rm(kn,Tr),Lt&&tt.fog===!0&&Tt.refreshFogUniforms(kn,Lt),Tt.refreshMaterialUniforms(kn,tt,N,E,S.state.transmissionRenderTarget[L.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let fn=p,Ln=0;for(let Rs of S.state.lightProbeGridArray)Rs.texture!==null&&(fn.textures[Ln]=Rs.texture,fn.min[Ln]=Rs.boundingBox.min,fn.max[Ln]=Rs.boundingBox.max,fn.resolution[Ln]=Rs.resolution,Ln++);for(let Rs in fn)fn[Rs].length=Ln;kn.probesSH.value=fn.textures,kn.probesMin.value=fn.min,kn.probesMax.value=fn.max,kn.probesResolution.value=fn.resolution}Fo.upload(Z,Bd(Gt),kn,re)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Fo.upload(Z,Bd(Gt),kn,re),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(Z,"center",nt.center),Ee.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),Ee.setValue(Z,"normalMatrix",nt.normalMatrix),Ee.setValue(Z,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let fn=tt.uniformsGroups;for(let Ln=0,Rs=fn.length;Ln<Rs;Ln++){let Gd=fn[Ln];Xt.update(Gd,Jn),Xt.bind(Gd,Jn)}}return Jn}function Rm(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Pm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,J,rt){let tt=Qt.get(L);tt.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Qt.get(L.texture).__webglTexture=J,Qt.get(L.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let rt=Qt.get(L);rt.__webglFramebuffer=J,rt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,rt=0){U=L,V=J,z=rt;let tt=null,nt=!1,Lt=!1;if(L){let Rt=Qt.get(L);if(Rt.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(Z.FRAMEBUFFER,Rt.__webglFramebuffer),Y.copy(L.viewport),j.copy(L.scissor),q=L.scissorTest,Pt.viewport(Y),Pt.scissor(j),Pt.setScissorTest(q),F=-1;return}else if(Rt.__webglFramebuffer===void 0)re.setupRenderTarget(L);else if(Rt.__hasExternalTextures)re.rebindTextures(L,Qt.get(L.texture).__webglTexture,Qt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let he=L.depthTexture;if(Rt.__boundDepthTexture!==he){if(he!==null&&Qt.has(he)&&(L.width!==he.image.width||L.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(L)}}let Ut=L.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Lt=!0);let Ht=Qt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ht[J])?tt=Ht[J][rt]:tt=Ht[J],nt=!0):L.samples>0&&re.useMultisampledRTT(L)===!1?tt=Qt.get(L).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[rt]:tt=Ht,Y.copy(L.viewport),j.copy(L.scissor),q=L.scissorTest}else Y.copy(ct).multiplyScalar(N).floor(),j.copy(ft).multiplyScalar(N).floor(),q=Ct;if(rt!==0&&(tt=G),Pt.bindFramebuffer(Z.FRAMEBUFFER,tt)&&Pt.drawBuffers(L,tt),Pt.viewport(Y),Pt.scissor(j),Pt.setScissorTest(q),nt){let Rt=Qt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Rt.__webglTexture,rt)}else if(Lt){let Rt=J;for(let Ut=0;Ut<L.textures.length;Ut++){let Ht=Qt.get(L.textures[Ut]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ut,Ht.__webglTexture,rt,Rt)}}else if(L!==null&&rt!==0){let Rt=Qt.get(L.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rt.__webglTexture,rt)}F=-1};function kd(L){let J=Qt.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=He.textureFormatReadable(L.format),J.__typeReadable=He.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,rt,tt,nt,Lt,zt,Rt=0){if(!(L&&L.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut){Pt.bindFramebuffer(Z.FRAMEBUFFER,Ut);try{let Ht=L.textures[Rt],he=Ht.format,Me=Ht.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let kt=kd(Ht);if(kt.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-tt&&rt>=0&&rt<=L.height-nt&&Z.readPixels(J,rt,tt,nt,wt.convert(he),wt.convert(Me),Lt)}finally{let Ht=U!==null?Qt.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,J,rt,tt,nt,Lt,zt,Rt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Qt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&zt!==void 0&&(Ut=Ut[zt],Array.isArray(Ut)&&(Ut=Ut[0])),Ut)if(J>=0&&J<=L.width-tt&&rt>=0&&rt<=L.height-nt){Pt.bindFramebuffer(Z.FRAMEBUFFER,Ut);let Ht=L.textures[Rt],he=Ht.format,Me=Ht.type;L.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Rt);let kt=kd(Ht);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.bufferData(Z.PIXEL_PACK_BUFFER,Lt.byteLength,Z.STREAM_READ),Z.readPixels(J,rt,tt,nt,wt.convert(he),wt.convert(Me),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Mn=U!==null?Qt.get(U).__webglFramebuffer:null;Pt.bindFramebuffer(Z.FRAMEBUFFER,Mn);let qe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await i1(Z,qe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Se),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Lt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Se),Z.deleteSync(qe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,rt=0){let tt=Math.pow(2,-rt),nt=Math.floor(L.image.width*tt),Lt=Math.floor(L.image.height*tt),zt=J!==null?J.x:0,Rt=J!==null?J.y:0;re.setTexture2D(L,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,rt,0,0,zt,Rt,nt,Lt),Pt.unbindTexture()},this.copyTextureToTexture=function(L,J,rt=null,tt=null,nt=0,Lt=0){let zt,Rt,Ut,Ht,he,Me,kt,Se,Mn,qe=L.isCompressedTexture?L.mipmaps[Lt]:L.image;if(rt!==null)zt=rt.max.x-rt.min.x,Rt=rt.max.y-rt.min.y,Ut=rt.isBox3?rt.max.z-rt.min.z:1,Ht=rt.min.x,he=rt.min.y,Me=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-nt);zt=Math.floor(qe.width*Ee),Rt=Math.floor(qe.height*Ee),L.isDataArrayTexture?Ut=qe.depth:L.isData3DTexture?Ut=Math.floor(qe.depth*Ee):Ut=1,Ht=0,he=0,Me=0}tt!==null?(kt=tt.x,Se=tt.y,Mn=tt.z):(kt=0,Se=0,Mn=0);let We=wt.convert(J.format),jn=wt.convert(J.type),Gt;J.isData3DTexture?(re.setTexture3D(J,0),Gt=Z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(re.setTexture2DArray(J,0),Gt=Z.TEXTURE_2D_ARRAY):(re.setTexture2D(J,0),Gt=Z.TEXTURE_2D),Pt.activeTexture(Z.TEXTURE0),Pt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),Pt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Pt.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment);let ci=Pt.getParameter(Z.UNPACK_ROW_LENGTH),Ie=Pt.getParameter(Z.UNPACK_IMAGE_HEIGHT),wr=Pt.getParameter(Z.UNPACK_SKIP_PIXELS),Jn=Pt.getParameter(Z.UNPACK_SKIP_ROWS),Ic=Pt.getParameter(Z.UNPACK_SKIP_IMAGES);Pt.pixelStorei(Z.UNPACK_ROW_LENGTH,qe.width),Pt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,qe.height),Pt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ht),Pt.pixelStorei(Z.UNPACK_SKIP_ROWS,he),Pt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Me);let js=L.isDataArrayTexture||L.isData3DTexture,Tr=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Ee=Qt.get(L),kn=Qt.get(J),Ji=Qt.get(Ee.__renderTarget),fn=Qt.get(kn.__renderTarget);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,Ji.__webglFramebuffer),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Ln=0;Ln<Ut;Ln++)js&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.get(L).__webglTexture,nt,Me+Ln),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Qt.get(J).__webglTexture,Lt,Mn+Ln)),Z.blitFramebuffer(Ht,he,Ht+zt,he+Rt,kt,Se,kt+zt,Se+Rt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||L.isRenderTargetTexture||Qt.has(L)){let Ee=Qt.get(L),kn=Qt.get(J);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,D),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let Ji=0;Ji<Ut;Ji++)js?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ee.__webglTexture,nt,Me+Ji):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ee.__webglTexture,nt),Tr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,kn.__webglTexture,Lt,Mn+Ji):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,kn.__webglTexture,Lt),nt!==0?Z.blitFramebuffer(Ht,he,Ht+zt,he+Rt,kt,Se,kt+zt,Se+Rt,Z.COLOR_BUFFER_BIT,Z.NEAREST):Tr?Z.copyTexSubImage3D(Gt,Lt,kt,Se,Mn+Ji,Ht,he,zt,Rt):Z.copyTexSubImage2D(Gt,Lt,kt,Se,Ht,he,zt,Rt);Pt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Tr?L.isDataTexture||L.isData3DTexture?Z.texSubImage3D(Gt,Lt,kt,Se,Mn,zt,Rt,Ut,We,jn,qe.data):J.isCompressedArrayTexture?Z.compressedTexSubImage3D(Gt,Lt,kt,Se,Mn,zt,Rt,Ut,We,qe.data):Z.texSubImage3D(Gt,Lt,kt,Se,Mn,zt,Rt,Ut,We,jn,qe):L.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Lt,kt,Se,zt,Rt,We,jn,qe.data):L.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Lt,kt,Se,qe.width,qe.height,We,qe.data):Z.texSubImage2D(Z.TEXTURE_2D,Lt,kt,Se,zt,Rt,We,jn,qe);Pt.pixelStorei(Z.UNPACK_ROW_LENGTH,ci),Pt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ie),Pt.pixelStorei(Z.UNPACK_SKIP_PIXELS,wr),Pt.pixelStorei(Z.UNPACK_SKIP_ROWS,Jn),Pt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ic),Lt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Z.generateMipmap(Gt),Pt.unbindTexture()},this.initRenderTarget=function(L){Qt.get(L).__webglFramebuffer===void 0&&re.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?re.setTextureCube(L,0):L.isData3DTexture?re.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?re.setTexture2DArray(L,0):re.setTexture2D(L,0),Pt.unbindTexture()},this.resetState=function(){V=0,z=0,U=null,Pt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),n.unpackColorSpace=we._getUnpackColorSpace()}}});function ac(e){let t=document.createElement("canvas");return t.width=t.height=e,t.getContext("2d")}function zu(e){let t=new rn(e.canvas);return t.wrapS=t.wrapT=nr,t.anisotropy=4,t}function Z1(e,t){e.background=new jt(9750765),e.fog=new wa(14740210,.0025),e.add(new qa(14543615,15326925,1.58));let n=new ja(16774623,2.24);n.position.set(51,112,72),e.add(n),t.shadowMap.enabled=!0,t.shadowMap.type=Lr,n.castShadow=!0;let i=n.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new Mt(new ys(420,32,16),new Vi({side:Hn,depthWrite:!1,uniforms:{lightDir:{value:n.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
 void main(){vDir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir;uniform vec3 lightDir;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(vDir);float a=clamp(d.y,0.,1.);
 vec3 c=mix(vec3(.84,.91,.97),vec3(.088,.33,.68),pow(a,.59));
 vec2 p=d.xz/(a+.13)*vec2(2.6,5.);
 float n=.55*noise(p)+.26*noise(p*2.21)+.13*noise(p*4.67)+.06*noise(p*9.7);
 c=mix(c,vec3(.99,.98,.95),smoothstep(.5,.78,n)*.73*smoothstep(.04,.34,a));
 float l=max(dot(lightDir,d),0.);
 gl_FragColor=vec4(c+vec3(1.,.87,.69)*(.31*pow(l,14.)+.65*pow(l,260.)),1.);
 #include <colorspace_fragment>
 }`}));r.renderOrder=50,e.add(r)}function Pf(e,t,n,i,s){let r=ac(e),a=e/t,o=e/n;r.fillStyle="#909090",r.fillRect(0,0,e,e);for(let d=0;d<t;d++)for(let f=0;f<n;f++){let h=Math.floor(209+Wn()*42),m=d*a,x=f*o;r.fillStyle="rgb("+h+","+h+","+(h-3)+")",r.fillRect(m+1,x+1,a-1,o-1),r.fillStyle="#ffffff38",r.fillRect(m+1,x+1,a-1,1),r.fillStyle="#00000021",r.fillRect(m+1,x+o-1,a-1,1)}let c=r.getImageData(0,0,e,e);for(let d=0;d<c.data.length;d+=4){let f=(Wn()-.5)*23;for(let h=0;h<3;h++)c.data[d+h]+=f}r.putImageData(c,0,0);let l=zu(r),u=new Ft({map:l,bumpMap:l,bumpScale:.009,roughness:s});return u.customProgramCacheKey=()=>"cladding"+i,u.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},u}function ku(e=null){let t=ac(512);t.fillStyle="#dfdfdf",t.fillRect(0,0,512,512);for(let s=0;s<47e3;s++)t.fillStyle=["#67676788","#ffffffcf","#36363666","#fcfcfcb0"][s%4],t.fillRect(Wn()*512,Wn()*512,1+Wn()*2,1+Wn()*2);for(let s=0;s<110;s++){let r=Wn()*512,a=Wn()*512,o=8+Wn()*55,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,s%2?"#ffffff35":"#00000019"),c.addColorStop(1,"#88888800"),t.fillStyle=c,t.fillRect(r-o,a-o,2*o,2*o)}let n=zu(t),i=new Ft({map:n,bumpMap:n,bumpScale:.004,roughness:.84});return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*.85;
   vBumpMapUv=vMapUv;`),e&&(s.uniforms.southOpening={value:e},s.vertexShader=`varying vec3 stoneWS;
`+s.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;stoneWS=p;"),s.fragmentShader=`varying vec3 stoneWS;uniform vec3 southOpening;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 q=stoneWS-southOpening;
    if(abs(q.x)<3. && abs(q.z)<7. && q.y>-.04 && q.y<3.){
     vec3 a=q*vec3(.73,.72,.66);
     vec3 b=(q+vec3(.5,0.,4.95))*vec3(.8,.63,.63);
     float spill=exp(-dot(a,a))+.56*exp(-dot(b,b));
     outgoingLight+=diffuseColor.rgb*vec3(1.14,1.09,1.03)*spill;
    }
    #include <opaque_fragment>`))},i}function G6(){let e=ac(256);for(let n=0;n<28;n++){let i=n*2.4,s=60+Wn()*54,r=128+Math.cos(i)*s,a=128+Math.sin(i)*s;e.strokeStyle="#635834",e.lineWidth=1.8,e.beginPath(),e.moveTo(128,128),e.lineTo(r,a),e.stroke();for(let o=0;o<24;o++){let c=.14+Wn()*.9,l=128+(r-128)*c+(Wn()-.5)*27,u=128+(a-128)*c+(Wn()-.5)*27,d=i+(o%2?1:-1)*(.2+Wn()*.96);e.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Wn()*5)],e.beginPath(),e.ellipse(l,u,6+Wn()*7,2+Wn()*3,d,0,Math.PI*2),e.fill()}}let t=new rn(e.canvas);return t.colorSpace=Ue,t}function V6(){let e=ac(512),t=94,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#aaa6a1",e.fillRect(0,0,512,512);let i=["#676564","#e3e2dc","#494644","#dad5ce","#fffefa","#97918b"];for(let a=0;a<58e3;a++){let o=512*n(),c=512*n(),l=.42+n()**2*1.65;e.fillStyle=i[a%i.length],e.beginPath(),e.moveTo(o-l,c-l*.6),e.lineTo(o+l*.42,c-l),e.lineTo(o+l,c+l*.52),e.lineTo(o-l*.4,c+l),e.fill()}let s=zu(e),r=new Ft({map:s,bumpMap:s,bumpScale:.0012,roughness:.67});return r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*1.12;
   vBumpMapUv=vMapUv;`)},r}function j1(){let e=new Kt,t=new Kt,n=new Kt,i=new Qe,s=new Kt,r=new Kt,a=new Kt,o=new Kt,c=new Kt,l=new Set([9604999,12434096,12104874,11774617,10262928,6906709]),u=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,9997689,4605001]),d=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),f=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105]);function h(V,z,U,F,H){return V===fr||V===os||V===Gu?r:l.has(V)?a:V===5790561?c:V===11646651||V===6641547||V===7828323?o:u.has(V)&&U>.45?n:(V===9538693||V===6645354)&&(U<.1||U===.21&&F>2)?s:f.has(V)?t:d.has(V)&&U>.25&&Math.max(z,F)>.28?e:H}let m=new Wa({map:G6(),alphaTest:.43,side:ni}),x=new Ft({roughness:.18,metalness:.23}),g=new rs(128,{generateMipmaps:!0,minFilter:hi}),_=new Hi(.35,540,g);x.onBeforeCompile=V=>{V.uniforms.court={value:g.texture},V.vertexShader=`varying vec3 pointWS;
`+V.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),V.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.32+.55*f);
  #include <opaque_fragment>`)};let T=new k,A=new Map([[r,V6()],[a,ku(T)],[c,Pf(512,8,8,2.64,.48)],[o,new Ft({metalness:.28,roughness:.34})],[e,Pf(512,10,14,1.4,.57)],[t,Pf(512,8,8,3.2,.9)],[n,x],[i,m]]),p=new rs(64,{generateMipmaps:!0,minFilter:hi}),M=new Hi(.15,220,p),S=new rs(128,{generateMipmaps:!0,minFilter:hi}),y=new Hi(.08,220,S),v=new rs(96,{generateMipmaps:!0,minFilter:hi}),C=new Hi(.09,150,v),b=new rs(96,{generateMipmaps:!0,minFilter:hi}),P=new Hi(.06,45,b),R=Pf(512,8,8,3.2,.32),G=R.onBeforeCompile;R.customProgramCacheKey=()=>"westPolishedTile",R.onBeforeCompile=V=>{G(V),V.uniforms.stairMap={value:b.texture},V.uniforms.turnMap={value:v.texture},V.uniforms.turnCenter={value:C.position},V.uniforms.gallery={value:p.texture},V.uniforms.lobbyMap={value:S.texture},V.uniforms.lobbyCenter={value:y.position},V.vertexShader=`varying vec3 tileWS;
`+V.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;tileWS=p;"),V.fragmentShader=`varying vec3 tileWS;uniform samplerCube gallery,lobbyMap,turnMap,stairMap;uniform vec3 lobbyCenter,turnCenter;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eye=normalize(cameraPosition-tileWS);
   vec3 axis=transformDirectionByInverseViewMatrix(normal,viewMatrix);
   vec3 reflected=textureLod(gallery,reflect(-eye,axis),2.1).rgb;
   float grazing=pow(1.-clamp(dot(eye,axis),0.,1.),3.);
   vec3 local=tileWS-lobbyCenter;
   if(abs(local.y+1.02)<.08 && abs(local.x)<5.7 && abs(local.z)<3.8 && axis.y>.8){
    vec3 ray=reflect(-eye,axis);
    vec3 bounds=mix(vec3(-3.1,-1.03,-2.05),vec3(5.85,2.25,3.85),step(vec3(0.),ray));
    vec3 times=(bounds-local)/(ray+vec3(1.e-6));
    float t=max(.04,min(times.x,min(times.y,times.z)));
    vec3 here=textureLod(lobbyMap,normalize(local+ray*t),1.8).rgb;
    reflected=mix(reflected,here,1.-smoothstep(4.6,5.7,abs(local.x)));
    // Daylight entering across the landing and the open rail.
    vec2 landing=(local.xz-vec2(.2,-1.3))*vec2(.57,.4);
    vec2 courtSide=(local.xz-vec2(3.25,-1.25))*vec2(.56,.49);
    float sky=.48*exp(-dot(landing,landing))+.85*exp(-dot(courtSide,courtSide));
    outgoingLight+=diffuseColor.rgb*sky+reflected*(.16+.65*grazing+.32*sky);
   }else{
    vec3 offset=tileWS-turnCenter;
    float blend=0.;
    if(abs(offset.y+1.1)<.06 && axis.y>.8 && abs(offset.x)<8. && abs(offset.z)<2.){
     vec3 ray=reflect(-eye,axis);
     vec3 bounds=mix(vec3(-3.4,-1.11,-1.36),vec3(8.2,2.13,1.29),step(vec3(0.),ray));
     vec3 times=(bounds-offset)/(ray+vec3(1.e-6));
     float distanceToWall=max(.04,min(times.x,min(times.y,times.z)));
     blend=1.-smoothstep(5.,8.,abs(offset.x));
     vec3 nearby=textureLod(turnMap,normalize(offset+distanceToWall*ray),1.45).rgb;
     reflected=mix(reflected,nearby,blend);
    }
    outgoingLight*=mix(vec3(1.),vec3(.6,.64,.73),blend);
    outgoingLight+=reflected*(.045+.29*grazing+blend*(.14+.32*grazing));
   }
   vec3 stair=tileWS-turnCenter-vec3(-2.35,0.,5.);
   if(abs(stair.y+1.1)<.06 && axis.y>.8 && abs(stair.x)<.86 && stair.z> -3.58 && stair.z<4.52){
    vec3 ray=reflect(-eye,axis);
    vec3 bounds=mix(vec3(-.85,-1.11,-3.59),vec3(.61,2.12,4.55),step(vec3(0.),ray));
    vec3 times=(bounds-stair)/(ray+vec3(1.e-6));
    float t=max(.04,min(times.x,min(times.y,times.z)));
    vec3 screenLight=textureLod(stairMap,normalize(stair+t*ray),1.7).rgb;
    outgoingLight=outgoingLight*.48+screenLight*(.19+.84*grazing);
   }
   #include <opaque_fragment>`)},A.set(s,R);function D(V,z,U,F){T.set(F-57.52,3.7,41.25),U.visible=!1,_.position.set(1,5,4),V.shadowMap.autoUpdate=!1,V.shadowMap.needsUpdate=!0;let H=z.children.find(Y=>Y.geometry===s);H&&(H.visible=!1),_.update(V,z),U.visible=!0,H&&(M.position.set(-37,8.12,33.15),M.update(V,z),y.position.set(F-57.55,4.72,33.09),y.update(V,z),C.position.set(F-55.8,8.5,33.1),C.update(V,z),P.position.set(F-58.15,8.5,38.1),P.update(V,z),H.visible=!0)}function W(V){let z=ac(1024);z.fillStyle="white",z.fillRect(0,0,1024,1024),z.translate(512,512),z.scale(5,-5);for(let[Y,j,q,$]of V)for(let w=1;w<9;w++){let B=w*.135;z.fillStyle="rgba(0,0,0,"+(.095-w*.009)+")",z.fillRect(Y-q+.35-B,j-$+.35-B,2*(q-.35+B),2*($-.35+B))}let U=new rn(z.canvas),F=A.get(t),H=F.onBeforeCompile;F.onBeforeCompile=Y=>{H(Y),Y.uniforms.contact={value:U},Y.vertexShader=`varying vec2 aoPos;
`+Y.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),Y.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+Y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:h,mats:A,sprig:i,pane:n,capture:D,bakeContacts:W}}var Y1,Wn,fr,os,Gu,Bo=be(()=>{Cn();Y1=117,Wn=()=>(Y1=Y1*16807%2147483647)/2147483647;fr=16776697,os=12498347,Gu=9205861});function $1(e){return[Ae-.13,-49.28,e-.13,e+3.44,Ei,31.02]}function K1(e,t){return t>=31.06||e<-56.69||e>-53.3?null:t<Ei+.42||t>as-.34||e>tn-.33||t<gi+.48&&Math.abs(t-Ei-Math.round((t-Ei)/If)*If)<.48&&e<J1+.24||t>gi-.47&&t<gi+1.13&&e>tn-.68||t>21.66&&t<22.99&&e<Ae+1.01?!1:t>26.98?e>-56.52||t>27.96:e>Ae+.5&&e<tn-.54}function Q1(e,t,n){let a=(S,y,v,C,b,P,R)=>e(S,t+y,v,C,b,P,R),o=as-Ei,c=(as+Ei)/2;a((tn+Ae)/2,-.091,(Ei+26.99)/2,tn-Ae,.182,26.99-Ei,fr),a((tn-55.8)/2,-.091,(26.99+as)/2,tn+55.8,.182,as-26.99,fr),a(Ae-.04,1.7,19.1,.17,3.4,15.8,15131094),a((Ae+tn)/2,3.33,c,tn-Ae,.22,o,15131094),a(tn,.42,c,.2,.84,o,15131094),a(tn,.86,c,.25,.055,o,15920868);function l(S,y,v){let C=v-y,b=(y+v)/2;a(S,.065,b,.019,.13,C,9604999);for(let P=0;P<11;P++)a(S,.134+P*.066,b,.009,.008,C,7828586);for(let P=.09;P<C;P+=.19)a(S,.49,y+P,.011,.71,.008,7828586)}l(tn-.104,Ei,as);let u=tn-.42;a(tn-.24,.42,gi+.55,.36,.84,.66,15131094),a(tn-.26,.856,gi+.56,.385,.055,.67,15920868),l(u-.005,gi+.22,gi+.88),a(tn-.26,.065,gi+.884,.32,.13,.016,9604999);for(let S=0;S<11;S++)a(tn-.26,.134+S*.066,gi+.884,.32,.008,.008,7828586);a(tn-.24,.49,gi+.884,.008,.71,.01,7828586);for(let S=1;S<104;S++)a(tn,.889,Ei+S*o/104,.247,.004,.005,9013369);for(let S of[1.04,1.25])a(tn,S,(gi+as)/2,.045,.045,as-gi,11843506);for(let S=0;S<=20;S++)a(tn,1.057,gi+S*(as-gi)/20,S%5?.019:.043,.395,.025,11843506);for(let S=0;S<=5;S++){let y=Ei+S*If;for(let v of S===5?[tn]:S===2||S===3?[Ae]:[Ae,tn]){let C=v===Ae&&S<=4?J1-Ae-.2:0;a(v+C/2,1.65,y,.4+C,3.3,.44,15131094);let b=v===Ae?v+.2+C:v-.2;a(b,.068,y,.021,.136,.44,9604999);for(let D=-2;D<=2;D++)a(b,1.7,y+D*.085,.012,3.12,.007,7828586);for(let D=1;D<13;D++)a(b,D*.25,y,.012,.007,.44,7828586);let P=.4+C,R=v+C/2,G=Math.round(P/.081);for(let D of[-1,1]){for(let W=1;W<G;W++)a(v-.2+W*P/G,1.65,y+D*.222,.005,3.3,.008,7828586);for(let W=1;W<13;W++)a(R,W*.25,y+D*.223,P,.006,.008,7828586);a(R,.067,y+D*.224,P,.134,.018,9604999)}if(S===4&&v===Ae){a(R,1.76,y+.233,.335,.59,.018,3169865);for(let D=0;D<4;D++)a(R-.105+.07*D,1.76,y+.245,.009,.424,.007,11187588);a(b+.013,1.13,y,.026,.122,.162,13288104);for(let D of[-.035,.035])a(b+.029,1.13,y+D,.008,.061,.047,15985107)}}if(a((Ae+tn)/2,3.12,y,tn-Ae,.32,.43,15131094),S===3){let v=y+1.96;a(Ae+.06,1.72,v,.09,1.5,3.46,4478051);for(let C=-2;C<=2;C++)a(Ae+.117,1.72,v+C*.856,.055,1.55,.044,15131094);for(let C of[.96,2.48])a(Ae+.126,C,v,.13,.055,3.49,15131094);a(Ae+.055,.49,v,.019,.96,3.48,15789795),a(Ae+.066,.06,v,.023,.12,3.48,9604999);for(let C=0;C<16;C++)a(Ae+.066,.12+C*.052,v,.007,.005,3.48,7828586);for(let C=-8;C<=8;C++)a(Ae+.067,.54,v+C*.197,.009,.84,.005,7828586)}else if(S<3){a(Ae+.055,1.19,y+1.06,.06,2.38,1.05,5792612);for(let v of[.18,1.01,2.21])a(Ae+.1,v,y+1.06,.05,.035,1.08,11843506);a(Ae+.095,1.83,y+2.64,.08,1.34,1.78,7373186),a(Ae+.15,1.83,y+2.64,.06,1.35,.052,15131094)}}for(let S=0;S<4;S++){let y=Ei+1.97+S*3.92;a(Ae+.16,2.92,y,.63,.43,3.92,15131094),a(Ae+.16,2.68,y,.65,.05,3.92,11776414)}a(Ae+.39,.59,22.34,.74,1.18,.77,9983914);for(let S=0;S<3;S++)a(Ae+.77,.59,22.085+S*.255,.024,1.15,.248,13658326),a(Ae+.785,.99,22.155+S*.255,.009,.068,.022,11843506);let d=-55.48,f=-54.14,h=-56.36,m=(h+d)/2;a(m,1.788,30.93,d-h,3.576,.38,15131094);for(let S=1;S<11;S++)a(h+S*.08,1.788,31.123,.006,3.576,.007,7828586);for(let S=1;S<15;S++)a(m,S*.244,31.123,d-h,.006,.007,7828586);a(m,.064,31.128,d-h,.128,.019,8946811),a(-54.97,3.292,31.005,2.026,.56,.34,15131094),a(-54.97,3.015,31.004,2.028,.032,.355,12893610);let x=f-d,g=(d+f)/2;for(let S=0;S<=10;S++)a(d+S*x/10,.65,as,.016,1.16,.022,15000796);for(let S of[.08,1.22])a(g,S,as,x,.042,.038,15000796);let _=new Ft({color:11712440,metalness:.44,roughness:.28}),T=-55.806,A=-53.969,p=31.206;for(let S of[1.39,1.85]){let y=new Mt(new fe(.022,.022,A-T,16),_);y.rotation.z=Math.PI/2,y.position.set((T+A)/2,t+S,p),n.add(y);for(let[v,C]of[[T,31.12],[A,31.02]])a(v,S,(p+C)/2,.035,.038,p-C,11843506),a(v,S,C+.012,.081,.087,.024,11843506)}a(-57.66,1.61,26.87,2.11,3.22,.22,15131094);let M=-57.39;a(M,1.21,27.006,1.03,2.42,.048,4803400),a(M,1.714,27.043,.886,1.288,.034,6452611),a(M,.588,27.043,.886,.884,.034,4740180);for(let S of[M-.474,M+.474])a(S,1.223,27.067,.063,2.43,.076,11843506);for(let S of[.114,1.05,2.39])a(M,S,27.067,.954,.059,.073,11843506);a(M,1.598,27.076,.328,.451,.022,14867919);for(let S=0;S<5;S++)a(M,1.707-S*.045,27.089,.21,.007,.006,12499373);a(M-.406,1.027,27.105,.068,.262,.052,15131094),a(M-.406,1.027,27.145,.037,.183,.041,7828586),a(M,.044,27.128,1.032,.088,.184,9604999),a(-56.694,2.08,27.04,.33,.139,.04,15131094),a(-56.694,2.08,27.064,.24,.033,.01,7828586),a(M,.009,27.43,.64,.018,.39,3684410),a(-58.329,1.757,27.016,.5,.934,.051,5723724),a(-58.329,1.757,27.046,.436,.867,.017,14867915);for(let S=0;S<7;S++)a(-58.49+S*.052,1.76,27.058,.01,.57,.007,12235940);a(-59.01,1.811,27.009,.676,.729,.048,5655426);for(let S=0;S<6;S++)a(-59.01,2.039-S*.088,27.037,S===0?.32:.542,.011,.009,11709897);a(-58.804,1.063,27.052,.302,.26,.035,14537665);for(let S of[-58.88,-58.73])a(S,1.06,27.073,.044,.073,.012,8859949);a(-58.391,.76,27.35,.655,.06,.54,10319448);for(let S of[-58.67,-58.112])a(S,.38,27.34,.038,.76,.057,11843506),a(S,.04,27.34,.062,.07,.52,11843506);a(-58.391,.229,27.32,.578,.039,.356,11843506),a(-58.391,.706,27.618,.608,.061,.026,6440498),a(-58.92,.43,27.42,.35,.042,.39,9537139),a(-58.92,.718,27.26,.35,.18,.04,9537139);for(let S of[-59.07,-58.77]){a(S,.56,27.26,.025,.52,.026,11843506);for(let y of[-1,1]){let v=new Mt(new fe(.014,.014,Math.hypot(.42,.34),8),_);v.rotation.x=y*Math.atan2(.34,.42),v.position.set(S,t+.21,27.42),n.add(v)}}for(let[S,y]of[[-59.29,0],[-56.705,.19]]){let v=new Mt(new fe(.077,.082,.618,16),new Ft({color:10886696}));v.position.set(S,t+y+.337,27.184),n.add(v),a(S,y+.04,27.184,.165,.044,.167,4405555),a(S,y+.67,27.184,.068,.095,.064,3618360),y&&a(S,y+.058,27.09,.136,.082,.195,11843506),a(S,y+.72,27.184,.19,.058,.083,3618360),a(S,y+.39,27.267,.109,.23,.014,14736333)}}var Ei,tn,Ae,as,If,gi,J1,tp=be(()=>{Cn();Bo();Ei=11.2,tn=-53.94,Ae=-56.55,as=30.88,If=3.92,gi=Ei+4*If,J1=Ae+.54});function Uf(e,t,n){let i=sp(n),s=i.edge;if(e===1&&t>Ai&&Math.abs(n-Yi)<1.01||e===1&&t>=-59.75&&n>=34.9&&n<35.2+ge)return mt;if(t>s){let a=ep(e);return i.court&&n<31+a*le?(e===1?i.low:i.landing)+Hu(n-31,a)*cs:e*mt}if(i.court&&e===1&&n<i.center)return i.low-Hu(s-t,i.n)*i.rise;if(t<=i.turn){if(i.court)return i.mid;let a=n-i.center+kr;return i.landing-(i.n+(a<=0?0:Math.min(zo,1+Math.floor(a/le))))*i.rise}let r=Hu(s-t,i.n)*i.rise;return(n-i.center)*i.side>0?i.landing-r:i.low+r}function ju(e,t,n,i,s){if(e===1){if(i<=-58.07&&i>-59.62&&s>30.8&&s<32.26||Math.abs(i-qi)<.54&&s>qu-.23&&s<Ff+.24)return 0;if(Math.abs(s-Yi)<.98&&i<=-58.4)return i>Ai+.29?1:0;if(i<-58.43&&i>-60.1&&s>=34.24&&s<34.93||i<-58.63&&i>-60.14&&s>=34.93&&s<36.76||i>qi&&i<qi+.74&&Math.abs(s-ws)<.31)return 0;if(i>=-59.75&&i<-58.5&&s>=34.9&&s<35.2+ge)return 1;if(i>=-57.55&&i<-52.08&&s>=33.5&&s<36.88)return s>36.04||i>-53.29&&s>34.02?0:1;let c=K1(i,s);if(c!==null)return c?1:0}if(e===2&&Yu(i,s))return i>-56.25&&s>30.03||s<27.52&&i>-56.28||i>-57.73+Xn||s<27.35?0:2;if(e!==1&&e!==2||i>-56)return null;let r=sp(s),a=r.edge,o=(s-r.center)*r.side;return i>a?(t<=a&&!(r.court&&e===1)&&(e=o>0?2:1),e===1&&!r.court&&i>-57.55&&s>_n-.28?s<_n+.26||s>_n+1.01||i>si-.41?0:1:i>=-56.25?e===2?s>32.56&&s<33.5?e:0:Math.abs(s-Yi)<.43?e:0:e===2&&i<Wu+.23&&s>=29.1&&s<=32.58||e===2&&i<-58.4&&s>32.22&&s<33.05||e===2&&s>=36.1&&(i>-57.81||s>38.86+ge||i<-58.22&&Math.abs(s-37.69-ge)<.47)||e===2&&i<-58.44&&s>34.22&&s<35.88?0:Math.abs(s-Yi)<.89?i>-58.59?e:0:(r.court?o:-o)>1.66||i<-58.72&&(Math.abs(o)>1.64||(e===1?r.court?Math.abs(o)<.28:o>-.28:o<.28))||i>-56.65&&Math.abs(s-Yi)>1.21||e===1&&r.court&&(s<27.95||s>=30.94&&s<32.39&&i>-56.6)||e===1&&s>34.35&&i>-57.55||e===1&&i<-58.65&&s>35.32&&s<37.76+ge||e===2&&s>=34.15&&s<36.1&&i>(s>35.17?-57.82:-57.57)||i>-56.94&&s>34.66&&s<35.92?0:e):Math.abs(o)>1.66||i<-63.83?0:r.court?Math.hypot(i+63.78,s-30.66)<.32?0:e===1&&n<r.center?o<.28?0:1:t>a&&o<.28&&e===2||i>r.turn-.25&&Math.abs(o)<.28?0:o>0?2:1:t>a&&(e===2?o<.28:o>-.28)||i>r.turn-.25&&Math.abs(o)<kr+.16?0:1}function rp(e,t){let o=(A,p,M,S,y,v=10262928)=>e(A,p-.105,M,S,.21,y,v),c=new Ft({color:6831661,roughness:.31}),l=[[.021,0],[.021,.06],[.029,.073],[.029,.106],[.023,.12],[.018,.19],[.022,.27],[.034,.33],[.034,.38],[.022,.44],[.018,.52],[.021,.61],[.03,.69],[.03,.73],[.021,.77],[.018,.86],[.025,.9],[.025,1]],u=new Va(l.map(([A,p])=>new vt(A,p)),12),d=[];function f(A,p,M,S){x([A,p,M],[A,p+.175,M],.014),x([A,p,M],[A,p+.022,M],.025),d.push(new ae().makeScale(1,S-p-.17,1).setPosition(A,p+.154,M))}function h(A,p,M,S){let y=new Mt(new Vn(.058,.041,10,24,Math.PI),c);y.rotation.order="YXZ",y.rotation.x=Math.PI/2,y.rotation.y=S?-Math.PI/2:Math.PI/2,y.position.set(A,p,M),t.add(y)}let m=new Ft({color:9738651,metalness:.31,roughness:.3});function x(A,p,M=.026){let S=new k(...A),y=new k(...p),v=y.clone().sub(S),C=new Mt(new fe(M,M,v.length(),12),m);C.position.copy(S).lerp(y,.5),C.quaternion.setFromUnitVectors(new k(0,1,0),v.normalize()),t.add(C)}function g(A,p,M,S,y,v,C){if(C===m){let P=v?0:S/2,R=v?S/2:0;x([A-P,p-y/2,M-R],[A+P,p+y/2,M+R]);return}let b=new Mt(new Kt(Math.hypot(S,y),.078,.082),C);b.rotation.order="YXZ",b.rotation.y=v?-Math.PI/2:0,b.rotation.z=Math.atan2(y,S),b.position.set(A,p,M),t.add(b)}function _(A,p,M,S){let y=(R,G,D,W)=>{S?e(A,G,p+R,.085,W,D,10262928):(e(A+R,G,p+.009,D,W,.067,14341821),e(A+R,G,p-.0335,D,W,.018,8420980))};if(S){let R=(G,D,W,V)=>{e(A,D,p+G,.084,V,W,9473147),e(A+.048,D,p+G,.012,V,W,12767151)};for(let G=0;G<=20;G++){let D=(G-10)*.2;R(D,5.26,.073,3.12),y(D,9.14,.073,3.16)}for(let G=0;G<=16;G++)R(0,mt+G*.195,M,.073),y(0,7.56+G*.1975,M,.073);e(A+.018,7.19,p,.15,.78,M,10262928),e(A+.034,7.604,p,.16,.048,M,8881790);for(let G of[-1,1])e(A+.018,7.21,p+G*1.915,.17,7.02,.17,10262928)}else{let R=Math.round(M/.28);for(let G=0;G<=R;G++)y(M*(G/R-.5),7.21,.093,7.02);for(let G=0;G<=25;G++)y(0,mt+G*.279,M,.09)}let v=new Kt(S?.02:M,6.86,S?M:.02,S?1:32,S?8:24,1),C=[],b=v.attributes.position;for(let R=0;R<b.count;R++){let G=(b.getY(R)+3.43)/6.86,W=(S?new jt(8815469):new jt(9544581)).lerp(new jt(16776688),Math.min(1,Math.max(0,(G-.28)*2.5)));if(!S){let V=b.getX(R),z=.5+.25*Math.cos(4*V+23*G)+.25*Math.sin(8*V-31*G),U=Math.max(0,1-Math.abs(G-.36)/.17);W.set(16776431).lerp(new jt(869e4),U*z),W.multiplyScalar(.79+.21*Math.cos(1.9*V+12*G)**2)}C.push(W.r,W.g,W.b)}v.setAttribute("color",new ne(C,3));let P=new Mt(v,new wn({vertexColors:!0,toneMapped:!1}));P.position.set(A-(S?.45:0),7.16,p+(S?0:.41)),t.add(P)}Q1(e,qn,t);for(let A of[1,2]){let p=A*mt,M=31+ep(A)*le;if(o(-57.4,p,(M+34.52)/2,3.2,34.52-M,A===1?6645354:9538693),A===1)o(-61.6,p,Yi,5.2,4.52,6645354);else{o(-61.6,p,35.03+ge/2,5.2,1+ge,5790561),e(-67.83,6.942,32.85,17.5,.104,3.38,10066323),e(-61.64,p+1.39,34.57,5.37,3.84,.17,16775654),e(-61.64,p+1.39,31.09,5.37,3.84,.14,14999768);for(let v of[-60.15,-60.69,-61.23])e(v,p+1.98,34.47,.25,1.25,.04,5328971),e(v,p+1.98,34.44,.015,1.25,.04,10593702);e(-62.41,p+1.92,31.34,3.42,1.79,.51,16775913),e(-62.41,p+1.04,31.36,3.48,.09,.58,10262928);for(let[v,C,b]of[[34.484,-64.2,-59.18],[31.168,-60.7,-59.16],[31.606,-64.12,-60.7]]){for(let P=C+.18;P<b;P+=.18)e(P,p+1.83,v,.006,2.84,.008,12434096);for(let P=.54;P<3.21;P+=.11)e((C+b)/2,p+P,v,b-C,.005,.008,12434096)}}if(A===1){let v=_n-.4;e(-56,p+1.61,(36.75+v)/2,.15,3.22,v-36.75,10262928)}let S=A===1?p:Xu[0].landing;if(A===2){e(-57.56,p+2.52,31.46,2.57,.94,.2,9737358),e(-57.56,p+2.91,31.578,2.51,.06,.06,14999768),e(-57.56,p+2.43,31.58,1.06,.34,.03,11973028),e(-57.56,p+2.036,31.565,2.57,.096,.045,3157550);for(let b=0;b<12;b++){let P=new Mt(new Kt(.105,.095,.011),new Ft({color:14922328}));P.position.set(-58.72+b*.21,p+2.036,31.594),P.rotation.z=-.28,t.add(P)}e(-56.04,S+1.69,31.31,.28,3.38,.76,14999768);for(let b=0;b<7;b++)e(-56.182,S+1.69,31+b*.107,.006,3.38,.008,12170150);e(-55.78,p+1.63,31.72,.092,3.26,.092,13553094);for(let b of[.28,1.54,1.91])e(-55.78,p+b,31.72,.135,.049,.135,10593702);e(-55.78,p+1.91,31.87,.074,.074,.32,13553094),e(-55.98,p+.575,32.07,.4,1.15,.15,10262928),e(-55.98,p+1.166,32.07,.41,.033,.16,14999768);let v=(b,...P)=>e(b+Xn,...P);o(-55.8+Xn/2,S,28.69,Xn,3.38,os),e(-55.8+Xn/2,S+1.69,26.97,Xn,3.38,.12,14999768),v(-56,S+.14,28.62,.18,.28,3.36,10262928);for(let b of[-1,1]){for(let P=0;P<2;P++){let R=.44-P*.22,G=28.62+b*(1.68-R/2);v(-56,S+.375+.19*P,G,.18,.19,R,14999768),v(-56,S+2.465-.21*P,G,.18,.21,R,14999768)}v(-56,S+1.42,28.62+b*1.73,.29,2.84,.1,14999768),v(-56,S+.927,28.62+b*.6,.048,.217,.036,10593702)}for(let b of[.63,.83,1.06])v(-56,S+b,28.62,.057,.043,3.37,7829877);for(let b of[28.16,29.08])v(-56,S+.73,b,.04,.22,.035,10593702);v(-56,S+2.97,28.62,.18,.8,3.36,14999768),v(-56.81,S+.089,30.303,1.84,.178,.085,10262928),v(-57.55,S+.056,30.243,.093,.112,.047,3487543),v(-56.32,S+.031,30.08,.26,.062,.071,7748661),x([-56.32+Xn,S+.06,30.08],[-56.24+Xn,S+1.74,30.21],.013);for(let b=0;b<13;b++)v(-56.78,S+.16+b*.245,30.514,1.91,.009,.008,11183774);for(let b=1;b<8;b++)v(-57.74+b*.24,S+1.68,30.514,.007,3.36,.008,11183774);v(-56.78,S+1.69,30.43,1.92,3.38,.16,14999768);for(let b of[-57.13,-56.45]){v(b,S+1.16,30.33,.67,2.32,.07,12963535),v(b,S+1.77,30.28,.56,.89,.035,9214871),v(b,S+.99,30.26,.025,.16,.03,5790561);for(let P of[1.64,1.99])v(b,S+P,30.25,.58,.027,.028,10593702);for(let P of[-.105,.105])v(b+P,S+1.77,30.25,.023,.89,.028,10593702)}e(-55.93,S+1.69,30.69,.15,3.38,.62,14999768),v(-56.86,S+.76,28.5,.69,.036,2.73,4999495),v(-56.86,S+.683,28.46,.055,.09,2.33,10593702);for(let b of[27.31,29.63])v(-56.86,S+.707,b,.59,.056,.065,10593702);for(let b of[-57.13,-56.45]){v(b,S+.065,30.285,.67,.125,.022,10593702);for(let P of[-1,1])v(b+P*.294,S+1.16,30.28,.031,2.32,.027,14737884);v(b,S+1.292,30.279,.61,.043,.028,14737884)}for(let b of[27.32,29.6]){v(-56.86,S+.41,b,.05,.64,.05,10593702),v(-56.86,S+.096,b,.76,.037,.045,10593702);for(let P of[-.31,.31])v(-56.86+P,S+.038,b,.038,.076,.045,5790561)}for(let[b,P]of[27.43,28.2,29.02,28.67].entries()){let R=b===3?-56.41:b===0?-57.38:-57.33,G=new Mt(new fe(.199,.18,.075,20),new Ft({color:3749944}));if(G.position.set(R+Xn,S+.44,P),t.add(G),v(R,S+.236,P,.069,.37,.069,2238249),v(R,S+.152,P,.095,.157,.095,2633009),b===2){v(R-.17,S+.64,P,.042,.42,.055,3421492),v(R-.17,S+.774,P,.076,.28,.37,3749944);for(let D of[-1,1])v(R-.15,S+.774,P+D*.187,.057,.217,.043,3749944)}for(let D=0;D<5;D++){let W=D*Math.PI*.4,V=.263*Math.cos(W),z=.263*Math.sin(W);x([R+Xn,S+.135,P],[R+Xn+V,S+.089,P+z],.021),v(R+V,S+.07,P+z,.029,.059,.029,5790561);let U=new Mt(new fe(.035,.035,.042,10),G.material);U.rotation.order="YXZ",U.rotation.z=Math.PI/2,U.rotation.y=-W,U.position.set(R+Xn+V,S+.035,P+z),t.add(U)}}let C=new Mt(new fe(.086,.094,.63,16),new Ft({color:11805473}));C.position.set(-57.67+Xn,S+.385,27.13),t.add(C),v(-57.67,S+.24,27.06,.14,.15,.094,4604996),v(-57.765,S+.49,27.13,.01,.208,.084,15460312),v(-57.67,S+.746,27.13,.071,.105,.075,3157030),v(-57.67,S+.813,27.13,.18,.032,.063,3747372),x([-57.73+Xn,S+.763,27.14],[-57.76+Xn,S+.72,27.206],.015),x([-57.76+Xn,S+.72,27.206],[-57.76+Xn,S+.14,27.206],.015),e(-57.62,S+1.16,27.025,1.16,2.32,.06,12239551)}else{e(-55.01,p-.055,31.579,2.22,.104,1.122,5126450);for(let z=0;z<20;z++)e(-55.01,p-.006,31.018+(z+.5)*.0561,2.22,.012,.0561-.003,8412748);e(-53.98,p-.022,33.08,3.64,.044,1.88,6645354),e(-55.01,p+.001,32.14,2.22,.002,.029,11117978);let C=-54.51,b=-53.01,P=32.22,R=(C+b)/2,G=b-C;e(R,p+.268,P,G,.536,.17,10262928),e(R,p+.55,P,G,.039,.2,13420214);for(let z of[.71,.87,1.03,1.19])e(R,p+z,P,G,.035,.04,6641547);for(let z of[C,R,b])e(z,p+.871,P,.043,.673,.043,6641547);e(C,p+.865,P+.025,.032,.64,.027,10593702);let D=31+Df*le,W=-56.2;e(-58.81,p-.105,31.57,.38,.21,1.14,10262928);for(let z of[W,-58.53]){let U=D-.155,F=U-31,H=mt+1.24-qn,Y=new Kt(.18,H,F),j=Y.attributes.position;for(let E=0;E<j.count;E++)j.getY(E)>0&&j.getZ(E)<0&&j.setY(E,H/2-.36);Y.computeVertexNormals();let q=new Mt(Y,new Ft({color:12894906,roughness:.87}));q.position.set(z,qn+H/2,31+F/2),t.add(q),e(z,mt+.62,D-.035,.18,1.24,.24,12894906);let $=z===W?1:-1,w=z-$*.22,B=D-.315;x([w,qn+.9,31],[w,mt+.91,B],.022),x([w,mt+.91,B],[w,mt+.91,D+.022],.022),x([w,mt+.91,D+.022],[w+$*.135,mt+.91,D+.022],.022);for(let E of[31.19,31.694]){let N=qn+.9+(mt-qn+.01)*(E-31)/(B-31);x([w,N,E],[w,N-.077,E],.014),x([w,N-.077,E],[w+$*.132,N-.077,E],.014),x([w+$*.116,N-.077,E],[w+$*.136,N-.077,E],.038)}}e(W,mt+.67,D+.089,.194,.9,.015,5790561),e(-56.055,mt+.2,D+.044,.252,.4,.223,10262928);for(let z of[.43,1.09])e(-56.148,mt+z,D+.097,.032,.034,.076,5851515);e(-56.055,mt+.405,D+.108,.261,.037,.116,13420214);for(let z of[-56.16,-55.96])e(z,mt+.76,D+.125,.026,.672,.034,5851515);for(let z of[.43,.65,.87,1.09])e(-56.06,mt+z,D+.125,.225,.028,.034,5851515);e(-57.53,mt+2.65,31.19,2.79,.68,.36,10262928),e(-58.74,mt+1.18,31.16,.41,3.54,.32,14999768);for(let z=0;z<5;z++)e(-58.919+z*.09,mt+1.75,31.323,.006,1.36,.009,9537655);for(let z=0;z<6;z++)e(-58.735,mt+1.13+z*.236,31.324,.4,.008,.01,9537655);let V=-56.007;x([V,mt,31.2],[V,mt+2.57,31.2],.051),x([V,mt+2.57,31.2],[V,mt+2.68,31.33],.052),x([V,mt+2.68,31.33],[V,mt+3.23,31.33],.051);for(let z of[.28,1.38,2.56])x([V,mt+z-.023,31.2],[V,mt+z+.023,31.2],.06),e(V,mt+z,31.15,.077,.04,.066,5855832);e(-58.496,mt+1.18,31.116,.093,3.54,.232,14999768);for(let z=1;z<14;z++)e(-58.447,qn+z*.247,31.116,.008,.008,.232,9866104);e(-58.427,p+.546,31.91,.026,.252,.37,15394265);for(let z of[31.82,32])e(-58.411,p+.579,z,.009,.086,.051,11747927),e(-58.411,p+.476,z,.009,.022,.108,11747927);for(let z of[-55.815,-55.49]){e(z,mt+.078,31.3,.23,.156,.22,11759441),e(z,mt+.175,31.3,.26,.05,.25,12091489),e(z,mt+.2,31.3,.21,.028,.19,4154156);for(let U=0;U<7;U++){let F=U*2.4,H=(z<-55.7?.31:.076)*(1-.085*U),Y=new Mt(new fe(.009,.035,H,5),new Ft({color:U%2?6588985:4284963}));Y.rotation.order="YXZ",Y.rotation.y=F,Y.rotation.x=.53,Y.position.set(z+.052*Math.sin(F),mt+.204+H*.39,31.3+.052*Math.cos(F)),t.add(Y)}}}if(A===2&&H6(e,p,t),A===1){let b=function(U,F,H,Y,j){let q=new Mt(new fe(U,F,Y,20),j);q.position.set(v,p+H,ws),t.add(q)},V=function(U,F,H,Y,j){let q=new ae().makeRotationX(Math.atan2(j-H,Y-F));q.scale(new k(1,Math.hypot(Y-F,j-H),1)),q.setPosition(U,(F+Y)/2,(H+j)/2),D.setMatrixAt(W++,q)};e(-58.09,p+.002,36.435,1.62,.004,.115,10262928);for(let U of[36.374,36.496])e(-58.09,p+.002,U,1.62,.004,.007,5328717);e(qi,p+1.65,Lf,.61,3.3,Vu,10262928);for(let U=1;U<=5;U++)e(qi,p+U*.6,Lf,.62,.011,Vu+.01,7828587);e(qi,p+.017,Lf,.617,.034,Vu+.007,7434087);for(let U of[-.164,.164])e(qi+U,p+1.65,Ff+.002,.006,3.3,.006,8749430);let v=qi+.39,C=new Ft({color:11871522});b(.074,.078,.306,.408,C),b(.032,.074,.532,.044,C),b(.078,.078,.329,.214,new Ft({color:14868440})),b(.026,.033,.579,.05,m),e(v,p+.615,ws,.042,.026,.142,3749173),e(qi+.312,p+.518,ws,.022,.188,.106,5327175),e(qi+.35,p+.558,ws,.092,.019,.044,5327175),e(v,p+.563,ws+.086,.023,.086,.105,3551797),e(v,p+.361,ws+.116,.022,.374,.024,3551797),e(v,p+.202,ws+.105,.032,.039,.065,9798718),e(qi+.312,p+.884,ws,.012,.25,.09,11740196);for(let U=0;U<3;U++)e(qi+.32,p+.823+U*.061,ws,.005,.034,.028,14928830);let P=1.89;e(Ai-.25,p+P/2,Yi,.14,P,2.52,4338988);for(let U of[-1.235,-.414,.414,1.235])e(Ai-.096,p+.95,Yi+U,.174,1.86,.047,6373680);for(let U=0;U<9;U++)for(let F of[-1,0,1]){let H=Yi+F*.832,Y=p+.155+U*.202;e(Ai+.012,Y,H,.046,.177,.817,[9463625,10055249,8871234][(U+F+1)%3]),e(Ai+.036,Y+.082,H,.006,.009,.816,11700843)}e(Ai-.14,p+.034,Yi,.36,.068,2.52,4801336),e(Ai-.14,p+P,Yi,.36,.045,2.54,7622975),e(Ai-.11,p+1.57,34.76,.25,3.14,.46,10262928),e(Ai+.026,p+.765,34.72,.027,.16,.215,12236446),e(Ai+.043,p+.77,34.72,.008,.045,.178,7043655);for(let U=0;U<32;U++){let F=(U+.5)*.058,H=F<1?.68:.68*Math.sqrt(1-(F-1)**2/.86**2);e(Ai-.61,p+1.89+H/2,32.02+F,.106,H,.058,11184537)}let R=Ai-.35,G=new wn({color:12314063}),D=new _s(new fe(.016,.016,1,8),m,88),W=0;for(let U=0;U<10;U++){let F=U*Math.PI/20,H=(U+1)*Math.PI/20,Y=$=>p+2.43+.63*Math.sin($),j=$=>31.2+.67*(1-Math.cos($)),q=new Mt(new Kt(3.22,.021,Math.hypot(Y(H)-Y(F),j(H)-j(F))+.002),G);q.rotation.x=-Math.atan2(Y(H)-Y(F),j(H)-j(F)),q.position.set(R-1.61,(Y(F)+Y(H))/2,(j(F)+j(H))/2),t.add(q);for(let $=0;$<8;$++){let w=R-.45*$;V(w,Y(F)-.025,j(F),Y(H)-.025,j(H)),U===9&&V(w,Y(H)-.025,j(H),Y(H)-.025,34.68)}}t.add(D);let z=new Mt(new Kt(3.22,.02,2.81),G);z.position.set(R-1.61,p+3.06,33.275),t.add(z),e(-59.52,p+.545,31.94,2.04,1.09,.14,10262928),e(-59.52,p+1.104,31.94,2.06,.047,.17,14999768),e(-59.35,p+1.11,36.518,.153,.092,.027,11510666);for(let U of[-.033,.033])e(-59.35+U,p+1.11,36.535,.043,.048,.014,14997177);e(-59.5,p+1.62,36.43,1.2,3.24,.15,10262928),e(-58.98,p+1.62,35.49,.16,3.24,1.82,10262928);for(let U=1;U<=5;U++)e(-59.5,p+U*.58,36.51,1.2,.014,.01,7368038),e(-58.895,p+U*.58,35.5,.01,.014,1.78,7368038);e(-59.16,p+1.35,36.53,.14,.08,.04,13418145),e(-58.87,p+1.98,35.36,.055,.81,.63,14999768),e(-58.838,p+1.98,35.36,.014,.74,.008,7761511);for(let U of[35.3,35.42])e(-58.82,p+1.9,U,.025,.107,.024,6181966);e(-58.85,p+1.64,34.46,.27,3.28,.38,10262928),e(-58.674,p+1.03,34.43,.108,1.66,.34,15130580),e(-58.615,p+1.48,34.43,.016,.012,.34,7629920),e(-58.615,p+1.04,34.43,.016,.132,.21,11946297),e(-58.61,p+.81,34.57,.025,.158,.025,4341561),e(-58.8,p+.24,34.68,.087,.45,.082,11610402),e(-58.8,p+.48,34.68,.075,.035,.12,3617068);for(let U of[34.35,34.51])e(-58.614,p+1.68,U,.026,.084,.078,11348005);e(-58.67,p+1.32,34.668,.14,.09,.017,14141347)}else{e(-59.12,p+.488,33.61,.24,.976,1.9,10262928),e(-58.99,p+.037,33.61,.026,.074,1.9,8486519),e(-59.12,p+.992,33.61,.252,.032,1.9,10262928),e(-58.86,p+.488,32.71,.46,.976,.15,10262928),e(-58.86,p+.992,32.71,.46,.032,.16,10262928),e(-58.82,p+.434,32.138,.24,.868,.993,10262928),e(-58.82,p+.885,32.138,.246,.034,.993,10262928),e(-58.692,p+.035,32.138,.016,.07,.993,8486519),e(-58.665,p+.488,32.603,.07,.976,.064,10262928),e(-58.692,p+.48,32.46,.014,.245,.31,15262941);for(let v of[-1,1]){let C=32.46+v*.071;e(-58.675,p+.516,C,.01,.079,.041,v<0?6511236:11421014),e(-58.675,p+.573,C,.01,.025,.035,11421014),e(-58.675,p+.416,C,.01,.016,.073,11421014);for(let b of[-1,1])for(let P=1;P<=3;P++)e(-58.675,p+.416+b*P*.007,C+v*(.036-P*.009),.01,.014,.012,11421014)}}A===2?e(-59.05,p+1.59,34.97,.22,3.18,.93,10262928):e(-59.75,p+1.59,34.57,1.72,3.18,.16,10262928);let y=A===1?mt-qn:0;if(e(-59.05,p+1.59-y/2,31.44,.22,3.18+y,.87,14999768),A===1){for(let v=0;v<=8;v++)e(-58.934,p+1.21,31.04+v*.104,.012,3.7,.008,8946038);for(let v=0;v<14;v++)e(-58.934,qn+.26*v,31.44,.012,.009,.864,8946038)}if(A===1)e(-59.08,p+1.63,34.419,.095,3.26,.095,11284263);else{let v=new Mt(new fe(.051,.051,3.26,16),new Ft({color:11805744}));v.position.set(-58.87,p+1.63,34.48),t.add(v),x([-58.87,p+.14,34.48],[-58.87,p+.14,34.272],.017),x([-58.87,p+.14,34.272],[-58.87,p+.01,34.272],.017);for(let C of[.22,1.19,2.31])e(-58.952,p+C,34.48,.112,.046,.085,10593702)}if(A===2&&e(-56.01,p+1.6,31.8,.34,3.2,.46,10262928),A===2)for(let v of[-.46,.46]){e(-56.04,p+1.19,36.58+v,.11,2.38,.92,14999768);for(let C=0;C<10;C++)e(-56.113,p+1.19,36.58+v+(C-4.5)*.079,.04,2.18,.079,C%2?12110275:13884627);e(-56.14,p+.93,36.58+v,.045,.06,.91,14999768),e(-56.17,p+1.03,36.58+v*.19,.06,.04,.12,10593702)}if(A===1){e(-54.065,p-.105,35.295,3.47,.21,2.55,6645354),e(-54.72,p+3.31,35.47,4.94,.18,2.84,10262928);let v=-55.28;e(-52.33,p+1.62,35.3,.16,3.24,2.54,10262928);for(let[C,b]of[[-57.12,v-.94],[v+.94,-52.25]]){let P=(C+b)/2;e(P,p+1.62,36.57,b-C,3.24,.18,10262928);for(let R=1;R<=5;R++)e(P,p+R*.61,36.476,b-C,.012,.01,7631208)}for(let C=1;C<=5;C++)e(-52.414,p+C*.61,35.3,.01,.012,2.54,7631208);e(v,p+2.81,36.57,1.88,.86,.18,10262928),e(v,p+1.19,36.63,1.88,2.38,.046,7104608);for(let C of[-1,1]){let b=v+C*.465;for(let P of[-1,1])e(b+P*.433,p+1.19,36.54,.062,2.36,.092,14999768);for(let P of[.076,.974,2.312])e(b,p+P,36.54,.84,.11,.084,14999768);for(let P=0;P<24;P++){let R=Math.sin(P*1.81)+.28*Math.cos(P*.69);e(b+(P-11.5)*.0335,p+1.19,36.562+.018*R,.034,2.18,.028,R>.5?11188660:R<-.45?15133665:12833226)}}e(v-.117,p+.974,36.462,.113,.057,.09,9140050),e(v+.108,p+1.298,36.454,.023,.24,.045,10593702),e(v,p+.012,36.441,1.91,.024,.27,10262928),e(-54.04,p+2.26,36.443,.46,.163,.065,4537911),e(-54.04,p+2.26,36.406,.42,.13,.014,14999768),e(-53.02,p+2.24,36.436,.99,.54,.075,14999768);for(let C of[-53.25,-52.79])e(C,p+2.24,36.385,.407,.44,.03,9018518);e(-53.99,p+1.33,36.44,.14,.09,.05,14999768),e(-52.469,p+1.49,35.32,.095,1.12,.89,14999768),e(-52.48,p+1.49,35.32,.11,1.04,.84,9808548),e(-52.72,p+.79,35.32,.62,.15,.8,12693653),e(-52.75,p+.868,35.32,.39,.013,.54,7827296),e(-52.59,p+.95,35.32,.05,.19,.05,10593702),e(-52.65,p+1.04,35.32,.17,.04,.05,10593702),e(-52.56,p+.43,35.32,.07,.66,.07,10593702);for(let C of[35,35.64])e(-52.72,p+.889,C,.62,.059,.15,12693653);e(-52.994,p+.889,35.32,.072,.059,.52,12693653),e(-52.71,p+.96,36.08,.53,.54,.53,10593702),e(-52.984,p+.96,36.08,.03,.37,.45,4802372);for(let C of[-52.94,-52.49])for(let b of[35.86,36.3])e(C,p+.35,b,.045,.7,.045,10593702);e(-52.67,p+.98,34.58,.49,1.96,.53,5789786);for(let C of[1.18,1.61])e(-52.922,p+C,34.58,.01,.28,.21,13486524);for(let C=0;C<5;C++)e(-52.922,p+.22,34.48+C*.05,.012,.145,.018,3223598)}}for(let A of Xu){let{center:p,edge:M,side:S,n:y,low:v,mid:C,landing:b,rise:P,turn:R,court:G}=A,D=G?14999768:10262928,W=p+(G?2:-2),V=-55.8-M;if(G)o(M+V/2,v,p,V,4,fr);else{let U=p-2,F=p+2,H=.54;o(M+V/2,v,(U+_n-H)/2,V,_n-H-U,10262928),o((M-57.12)/2,v,_n-H/2,-57.12-M,H,10262928),o(-56.46,v,_n-H/2,1.32,H,6842740),o((M+cc)/2,v,(_n+F)/2,cc-M,F-_n,10262928);let Y=(-55.8-cc)/6,j=(F+.08-_n)/5;e((cc-55.8)/2,v-.112,(_n+F+.08)/2,6*Y,.196,5*j,7829890);for(let q=0;q<6;q++)for(let $=0;$<5;$++){let w=[6842740,7434877,7961478,8422028,8882582][$];e(cc+(q+.5)*Y,v-.009,_n+($+.5)*j,Y-.005,.018,j-.005,w)}e(-57.4,v+.038,F+.022,3.2,.076,.12,10262928),e(-55.85,v+1.72,F+.03,.12,3.44,.15,10262928)}if(G){o(M+(V+.027)/2,b,p,V-.027,4,os),e(-57.4,b+cs/2,31.01,3.2,cs,.02,11120563);for(let U=0;U<8;U++)e(-58.75+U*.34,b+.087,30.9994,.014,.014,.0016,4540491);for(let U of[-1,1]){let F=U===1?-56.27:Wu;if(U>0)e(F+.16,b+.81,31.59,.16,1.62,1.28,14999768),e(-56.073,b+1.32,30.69,.21,2.64,.62,14999768),e(F+.16,b+1.635,31.59,.18,.04,1.28,14999768);else{let q=31.641499999999997,$=q-31;e(-58.82,(b+ye)/2,31.77,.24,ye-b,1.54,10262928),e(-58.82,ye+.434,31+$/2,.24,.868,$,10262928),e(-58.82,ye+.885,31+$/2,.246,.034,$,10262928)}let H=31+Nf*le,Y=ye+.9,j=U<0?.18:.16;if(x([F,Y,H],[F,Y,H+j]),x([F,Y,H+j],[F+U*.128,Y,H+j],.021),U<0?(x([F-.106,Y,H+j],[F-.084,Y,H+j],.044),x([F,Y,H+.055],[F,Y-.105,H+.055],.014),x([F,Y-.105,H+.055],[F-.12,Y-.105,H+.055],.014),x([F-.11,Y-.105,H+.055],[F-.087,Y-.105,H+.055],.038)):(e(F+U*.13,Y,H+j,.083,.087,.096,10593702),e(F+U*.16,b+.81,H+j-.032,.16,1.62,.132,10262928)),U>0&&(x([F,b+.9,31],[F+.18,b+.9,31],.021),x([F+.077,b+.9,31],[F+.104,b+.9,31],.046)),U<0){x([F,b+.9,31],[F,b+.9,29.12]);for(let q of[29.24,30.72])x([F,b+.9,q],[F,b+.79,q],.015),x([F,b+.79,q],[F-.15,b+.79,q],.015);e(-58.9,b+1.36,30.05,.44,2.72,1.92,14999768),e(-58.668,b+1.19,30.67,.045,.118,.214,10060907);for(let q of[30.62,30.72])e(-58.641,b+1.19,q,.012,.052,.052,4536624)}for(let q of[.13,.85,1.06]){let $=b+.9+q*cs/le;x([F,$,31+q],[F,$-.106,31+q],.015),x([F,$-.106,31+q],[F+U*.119,$-.106,31+q],.015),x([F+U*.064,$-.106,31+q],[F+U*.112,$-.106,31+q],.04)}}for(let U of[v,b]){let F=U===v?Df:Nf,H=U===v?-57.365:-57.4,Y=U===v?2.15:3.2;for(let j=0;j<F;j++){let q=U+(j+1)*cs,$=31+le*(j+.5),w=U===b&&j===0?.02:0;o(H,q,$+w/2,Y,le-w,U===v?10262928:os),U===v&&e(H,v-.21+j*cs/2,$,Y,.42+j*cs,le,10262928),e(H,q+.002,$-.11,Y-.04,.005,U===v?.014:.032,U===v?8419948:8814193)}if(U===b)for(let j of[Wu,-56.27])g(j,U+cs*F/2+.9,31+F*le/2,F*le,F*cs,!0,m)}}else o(-57.4,ye,35.02+ge/2,3.2,1+ge,6645354),o(-57.4,mt,(36.43+p-2)/2,3.2,p-2-36.43,10262928),e(-57.4,mt-.125,35.475,3.2,.17,1.91,10262928),e(-57.4,mt-.02,35.475,3.2,.04,1.91,6645354),o(-57.4,ye,p,3.2,4,6645354);let z=G?0:zo*P/2;if(G)o((R-64.2)/2,C,p,R+64.2,4,os);else{let U=(R-64.2)/2,F=R+64.2;for(let H of[-1,1]){let Y=p-H*(1+kr/2);o(U,C+H*z,Y,F,2-kr,10262928),e(U,C+H*z-.011,p-H*(kr+.011),F,.022,.022,11907237)}for(let H=1;H<zo;H++){let Y=C+z-H*P,j=p-kr+(H-.5)*le;o(U,Y,j,F,le,10262928);for(let q of[.098,.112])e(U,Y+.0015,j+q,F,.003,.006,7433832)}e(R+.045,C+.22,p,.09,2*z+.64,2*kr,10262928)}if(G)e(-61.6,7.21,W,5.2,7.02,.16,D);else{let U=W-.96;e(-58.99,ye+1.61,(35.42+U)/2,.14,3.22,U-35.42,10262928);for(let F=0;F<=3;F++)e(-58.99,ye+1.61,U+.28*F,.14,3.22,.092,10262928);for(let F=0;F<=11;F++)e(-58.99,ye+.04+.28*F,U+.42,.14,.092,.84,10262928);e(-58.99,ye+1.61,W-.06,.18,3.22,.16,10262928),o(-59.55,mt,35.52+ge/2,1.1,ge,10262928),e(-62.15,5.25,W,4.1,3.1,.16,D),e(-59.55,6.53,W,1.1,.54,.16,D),e(-60.1,mt+1.55,35+ge/2,.14,3.1,1.04+ge,D),e(-59.52,mt+.185,35.5+ge,1.14,.37,.15,10262928);for(let F of[.45,.68,.91])e(-59.52,mt+F,35.5+ge,1.14,.048,.052,5327172);e(-59.96,mt+.65,35.5+ge,.05,.59,.05,5327172);for(let[F,H,Y]of[[.148,W-.006,6710109],[.012,W+.074,13816266]]){for(let j=0;j<=18;j++)e(-64.12+j*.28,8.76,H,.092,3.92,F,Y);for(let j=0;j<=14;j++)e(-61.6,6.8+j*.28,H,5.2,.092,F,Y)}e(-59.09,8.76,W,.2,3.92,.23,10262928)}if(G){let U=v-y*P;e(-61.6,(v+mt)/2,W,5.2,mt-v,.16,D),e(-64.1,(v+mt)/2,p+1,.2,mt-v,2,D);for(let E=0;E<y;E++){let N=M-(E+.5)*le;e(N,v+E*P/2,p+.05,le,(E+1)*P,.1,10262928)}let F=new Mt(new Kt(Math.hypot(y*le,y*P),.16,1.99),new Ft({color:14999768}));F.rotation.z=Math.atan2(P,le),F.position.set((R+M)/2,(C+b)/2-.32,p-1),t.add(F);let H=new Mt(new Kt(Math.hypot(y*le,y*P),.425,.036),F.material);H.rotation.z=F.rotation.z,H.position.set((R+M)/2,(C+b)/2-.153,p-.012),t.add(H),o((R-64.2)/2,U,p-1,R+64.2,2);for(let[E,N]of[[-1.94,.12],[-.36,.72]])e(-64.1,(U+mt)/2,p+E,.2,mt-U,N,D);o(-64.47,U,p-1.3,.94,1.16,10262928);for(let E of[-1.88,-.72])e(-64.5,(U+mt)/2,p+E,.92,mt-U,.091,14999768),e(-64.5,U+1.52,p+E+(E<-1?.05:-.05),.91,.116,.016,11501665);e(-64.93,(U+mt)/2,p-1.3,.1,mt-U,1.16,14011835),e(-64.87,U+1.52,p-1.3,.02,.116,1.12,11501665),e(-64.45,mt-.05,p-1.3,.91,.1,1.16,14999768),e(-63.957,(C+mt)/2,p-1,.12,C-mt,1.97,13158339),e(-63.957,mt+.016,p-1.3,.122,.032,1.16,9604999);let Y=new Mt(new Kt(.115,.045,.88),new wn({color:16774849}));Y.position.set(-64.27,mt-.131,p-1.3),t.add(Y),e(-64.36,U+.035,p-1.3,1,.07,1.07,6710109);for(let E=1;E<12;E++){let N=U+E*.203;if(!(Math.abs(N-U-1.52)<.065)){e(-64.816,N,p-1.3,.01,.007,1.06,11840672);for(let K of[-1.83,-.77])e(-64.45,N,p+K,.86,.007,.01,11840672)}}for(let E=-2;E<=2;E++)e(-64.816,U+1.21,p-1.3+E*.204,.01,2.31,.007,11840672);for(let E of[-1,1]){let N=new Mt(new Kt(Math.hypot(y*le,y*P),.39,.053),new Ft({color:8946811}));N.position.set((R+M)/2,v+E*y*P/2+.068,p+E*1.958),N.rotation.z=-E*Math.atan2(P,le),t.add(N)}e(-63.36,U+.078,27.035,1.28,.156,.094,8946811),e(-59.2,v+.079,30.927,.76,.158,.06,8946811);for(let E of[27.013,30.917])e(M-.12,v+1.36,E,.102,.125,.027,9734520),e(M-.12,v+1.36,E+(E<29?.017:-.017),.04,.067,.016,16184036);e(-63.94,U+1.78,p-.46,.06,.33,.26,9776170),e(-63.902,U+1.78,p-.46,.02,.2,.072,14999768),e(-63.945,U+.9,p-.45,.07,.15,.09,10593702),e(-57.83-zr/2,v+.08,27.005,2.32+zr,.16,.046,7828590),x([M,v+.88,27.14],[-58.55,v+.88,27.14]),e(M+zr/2,v+1.62,31.015,zr,3.24,.16,14999768),e(M+zr/2,b+1.43,31.015,zr,2.86,.16,14999768);for(let E of[v,b])x([M,E+.88,30.86],[-58.84,E+.88,30.86]);for(let E of[27.14,30.86])x([M+.15,v+.88,E],[M+.15,v+.78,E]),x([M+.15,v+.78,E],[M+.15,v+.78,E<29?27:31]);for(let E of[.22,.86,1.58,2.36,2.98]){let N=v+.88-E*P/le;x([M-E,N,27.14],[M-E,N-.095,27.14],.014),x([M-E,N-.095,27.14],[M-E,N-.095,26.99],.014),x([M-E,N-.095,27.014],[M-E,N-.095,26.99],.045)}for(let E of[-58.61,-58.99])x([E,v+.88,27.14],[E,v+.79,27.14],.014),x([E,v+.79,27.14],[E,v+.79,26.99],.014),x([E,v+.79,27.014],[E,v+.79,26.99],.045);e(-61.6,(U+v)/2,26.85,5.2,v-U,.28,D),e(-61.6,(U+v)/2,p-.055,5.2,v-U,.11,10262928);for(let E=0;E<y;E++){let N=M-(E+.5)*le,K=Uf(1,N,p-1);o(N,K,p-1,le,2),e(N+.11,K+.003,p-1,.034,.006,1.96,5790561),f(N,K,p-.058,v+.88-(E+.5)*P)}for(let E of[.058,1.86])g((M+R)/2,(v+U)/2+.88,p-E,y*le,y*P,!1,E<1?c:m),e((R-63.91)/2,U+.88,p-E,R+63.91,.061,.06,10593702);let j=.105;for(let E of[-1,1])e(M+j/2,v+.88,p+E*.058,j,.078,.082,6831661);h(M+j,v+.88,p,!1),h(R,C+.88,p,!0),e(-63.91,U+.88,p-.35,.06,.06,.61,10593702);for(let[E,N]of[[27.39,.78],[29.97,2.06]])e(-64.1,7.21,E,.2,7.02,N,D),x([-63.91,C+.88,Math.max(27.14,E-N/2+.027)],[-63.91,C+.88,Math.min(30.86,E+N/2-.027)]),e(-63.985,C+.087,E,.04,.174,N,10262928);e(-64.1,(C+mt)/2,28.36,.2,C-mt,1.16,D),e(-64.1,8.96,28.36,.2,3.52,1.16,D),e(-64.69,C+.036,28.36,1.38,.072,1.16,10262928),e(-64.08,C+.051,28.36,.16,.102,1.16,14999768),e(-65.32,C+1.18,28.36,.1,2.36,1.16,13943468);for(let E of[27.81,28.91]){e(-64.67,C+1.18,E,1.32,2.36,.06,15060919);for(let N=1;N<11;N++)e(-64.67,C+N*.21,E+(E<28?.034:-.034),1.3,.005,.01,12760229)}for(let E of[27.753,28.967])x([-63.91,C+.88,E],[-64,C+.88,E]),x([-64,C+.88,E],[-63.975,C+.88,E],.045);for(let E of[-1,1]){let N=p+E*1.86;e((R-64)/2,C+.087,p+E*1.962,R+64,.174,.056,8946811);for(let K of[-63.68,R-.19])x([K,C+.88,N],[K,C+.78,N],.014),x([K,C+.78,N],[K,C+.78,N+E*.125],.014),x([K,C+.78,N+E*.125],[K,C+.78,N+E*.042],.042)}let q=new Kt(M-R,.34,.058),$=q.attributes.position;for(let E=0;E<$.count;E++)$.setY(E,$.getY(E)+$.getX(E)*P/le);q.computeVertexNormals();let w=new Mt(q,new Ft({color:7828590}));w.position.set((R+M)/2,(C+b)/2+.004,27.035),t.add(w),e(M+.8,b+.087,27.035,1.6,.174,.058,7828590),e(M+.0135,b-.105,28,.027,.21,2,fr),e(M+.0135,b-.105,30,.027,.21,2,os),e(-63.998,C+.056,28.36,.04,.112,1.15,7828590),e(-64.061,C+.109,28.36,.154,.014,1.15,15262162);for(let E of[27.17,27.64,29.1,29.89,30.69])x([-63.91,C+.88,E],[-63.91,C+.79,E],.014),x([-63.91,C+.79,E],[-64,C+.79,E],.014),x([-64,C+.79,E],[-63.977,C+.79,E],.048);for(let E of[27.81,28.91])for(let N=1;N<5;N++)e(-64.05-N*.26,C+1.18,E+(E<28?.034:-.034),.005,2.36,.01,12760229);e(-65.246,C+1.18,28.36,.048,2.36,1.08,14402476);for(let E=1;E<11;E++)e(-65.216,C+E*.21,28.36,.016,.008,1.08,10262928);for(let E=-1;E<=1;E++)e(-65.216,C+1.18,28.36+E*.27,.016,2.36,.008,10262928);e(-63.987,C+1.395,29.14,.023,.24,.14,15460828),e(-63.976,C+1.218,29.14,.03,.083,.114,13091770);for(let[E,N]of["abgcd","abged"].entries()){let K=C+1.45-E*.11;for(let[lt,ct,ft]of[["a",0,1],["b",1,.5],["g",0,0],["c",1,-.5],["d",0,-1],["e",-1,-.5]])N.includes(lt)&&e(-63.97,K+ft*.046,29.175-ct*.026,.012,ct?.05:.01,ct?.01:.06,3487558);for(let lt of[0,1])e(-63.97,K+lt*.046,29.094,.012,.01,.049,3487558);e(-63.97,K,29.117,.012,.1,.01,3487558)}e(-61.45,6.84,26.85,5.5,7.7,.28,D),e(-57.25,8.49,26.85,2.9,4.43,.28,D);let B=new Mt(new fe(.087,.096,.676,16),new Ft({color:11805473}));B.position.set(-63.78,C+.341,30.66),t.add(B),e(-63.78,C+.719,30.66,.076,.096,.075,4340022),e(-63.78,C+.78,30.66,.061,.044,.213,3552054),e(-63.887,C+.803,30.91,.206,.111,.018,9716541),e(-63.887,C+.803,30.895,.159,.052,.014,14800062),x([-63.706,C+.696,30.66],[-63.706,C+.69,30.76],.017),x([-63.706,C+.69,30.76],[-63.706,C+.11,30.76],.017),e(-63.68,C+.369,30.66,.019,.22,.103,15196364)}else{let U=_n-.08,F=36.48,H=(F+U)/2;e(-57.2,mt+1.735,H,.16,3.47,U-F,10262928);for(let E=1;E<7;E++)e(-57.284,mt+E*.47,H,.01,.009,U-F,7960174);for(let E of[37.48,_n-.96]){e(-57.31,mt+.72,E,.065,.21,.49,5592910);let N=new Mt(new Kt(.016,.15,.44),new wn({color:15597554}));N.position.set(-57.35,mt+.72,E),t.add(N),e(-57.363,mt+.72,E,.013,.024,.21,3642995);for(let K of[-1,1])for(let lt=0;lt<4;lt++)e(-57.363,mt+.72+K*lt*.012,E-.11+lt*.014,.013,.018,.021,3642995)}e(-56.46,mt+1.735,U-.54,1.32,3.47,.16,10262928);for(let E=1;E<8;E++)e(-57.201,mt+E*.47,_n+.004,.158,.009,.008,7960174);e(-56.08,mt+1.735,p+1.83,.32,3.47,.37,10262928),e(-56.08,mt+.043,p+1.83,.344,.086,.392,9012601),e(-55.812,mt+1.735,_n+.335,.02,3.47,1.47,3748655);for(let E=0;E<8;E++)e(-55.89,mt+1.735,_n-.4+E*.21,.094,3.47,.074,8486260);for(let E=0;E<17;E++)e(-55.89,mt+.04+E*.21,_n+.335,.094,.074,1.47,8486260);e(-58.09,mt+.001,_n-.96,1.62,.002,.008,7761764),e(-58.94,mt+1.45,p+1.88,.18,2.9,.32,10262928),e(-59.04,mt+1.13,p+1.88,.025,.105,.151,12564646);for(let E of[-.033,.033])e(-59.06,mt+1.13,p+1.88+E,.016,.065,.038,7104868);let Y=15085880,j=_n-.078;e(si,mt+.024,j,.31,.036,.36,Y),e(si,mt+.09,j-.15,.31,.135,.022,Y);for(let E of[-.144,.144])e(si+E,mt+.062,j,.022,.08,.31,Y);e(si,mt+.51,j-.135,.037,.91,.035,Y),e(si,mt+.132,j-.122,.066,.178,.047,Y),e(si,mt+.018,j+.176,.313,.012,.021,9057590);for(let E of[-1,1])x([si+E*.13,mt+.12,j-.13],[si,mt+.255,j-.135],.012);e(si,mt+.971,j-.135,.146,.033,.039,Y),x([si+.35,mt+.108,j+.19],[si+.51,mt+1.31,j-.18],.017),x([si+.49,mt+1.16,j-.134],[si+.51,mt+1.31,j-.18],.022),e(si+.35,mt+.089,j+.19,.29,.062,.075,6840952);for(let E=0;E<11;E++)e(si+.21+E*.028,mt+.037,j+.19+Math.sin(E)*.035,.025,.065,.128+E%3*.039,8616843);e(-61.6,mt-.19,37.52+ge,5.2,.18,4,6447195),e(-58.96,mt+.185,36.52+ge,.15,.37,2,10262928);for(let E of[.45,.68,.91])e(-58.96,mt+E,36.52+ge,.052,.048,2,5327172);for(let E of[35.55+ge,36.52+ge,37.49+ge])e(-58.96,mt+.65,E,.05,.59,.05,5327172);for(let E of[-1,1]){let Ct=function(it,Q,ot,_t){let xt=new Kt(N,Q,ot);xt.applyMatrix4(new ae().makeShear(K/N,0,0,0,0,0));let Bt=new Mt(xt,_t);Bt.position.set((R+M)/2,lt+K/2+it,ft),t.add(Bt)},N=y*le,K=E*y*P,lt=C+E*z,ct=new Mt(new Kt(Math.hypot(N,K),.21,1.99),new Ft({color:10262928}));ct.rotation.z=Math.atan2(K,N),ct.position.set((R+M)/2,lt+K/2-.325,p+E*S),t.add(ct);let ft=p+E*S*.068;Ct(.11,.86,.132,new Ft({color:10262928})),Ct(.552,.025,.135,new Ft({color:11775910}));for(let it of[.64,.78,.92])Ct(it,it===.92?.042:.024,.045,m);for(let it of[0,1/3,2/3,1]){let Q=R+N*it,ot=lt+K*it;e(Q,ot+.742,ft,.038,.36,.038,10593702),e(Q,ot+.57,ft,.074,.022,.074,10593702)}}let q=y*P,$=new ae().makeShear(-P/le,0,0,0,0,0),w=new Mt(new Kt(y*le,.32,1.99).applyMatrix4($),new Ft({color:10262928}));w.position.set((M+R)/2,b+q/2-.185,p+1),t.add(w),o((R-64.2)/2,b+q,p,R+64.2,4,10262928);for(let E=0;E<y;E++){let N=M-(E+.5)*le,K=b+E*P;e(N,K+.055,p+1,le,.226,1.99,10262928),e(N,K+P+.002,p+1,.26,.004,1.91,os)}for(let E of[.64,.78,.92]){let N=new Mt(new Kt(y*le,.035,.045).applyMatrix4($),m);N.position.set((R+M)/2,b+q/2+E,p+.068),t.add(N)}for(let E=0;E<=3;E++)e(M-y*le*E/3,b+q*E/3+.46,p+.068,.043,.92,.043,10593702);_(-64.09,p,4,!0),_(-60,39.6+ge,8.2,!1),e(-57.49,ye+1.65,37.77+ge/2,.14,3.3,3.48+ge,10262928),e(-57.36,ye+1.61,35.94,.4,3.22,.2,10262928),e(-57.29,ye+1.61,35.8,.26,3.22,.1,10262928);for(let E=1;E<7;E++)e(-57.563,ye+E*.46,37.77+ge/2,.009,.009,3.48+ge,6906709);for(let E of[36.55,37.47]){e(-57.58,ye+.99,E,.039,.17,.32,14539208);for(let N of[-.075,0,.075])e(-57.604,ye+.99,E+N,.012,.081,.041,5657683)}e(-58.71,ye+1.65,39.42+ge,.8,3.3,.19,10262928);let B=p+.17;e(-58.73,ye+.91,B,.52,1.74,.4,8751236),e(-58.73,ye+.91,B-.211,.49,1.7,.021,7829878),e(-58.73,ye+1.49,B-.226,.23,.28,.01,14999768);for(let E of[-.075,.075])for(let N=0;N<6;N++)e(-58.73+E,ye+.19+N*.026,B-.226,.095,.014,.01,3619384);for(let E of[-.19,.19])for(let N of[-.15,.15])e(-58.73+E,ye+.035,B+N,.062,.07,.06,3289907);e(-58.87,ye+.268,p,.26,.536,.164,10262928),e(-58.87,ye+.548,p,.26,.024,.165,11775910),e(-58.944,ye+1.61,p-2,.224,3.22,.22,10262928),x([-59,ye+.88,p-1.86],[-58.79,ye+.88,p-1.86]),x([-58.79,ye+.88,p-1.86],[-58.79,ye+.88,p-1.96]),x([-58.79,ye+.88,p-1.96],[-58.86,ye+.88,p-1.96]),e(-57.57,ye+.043,p-1.36,.02,.086,6.46,5723215),e(-58.906,ye+.043,36.56,.028,.086,2.23,5723215),e(-58.57,ye+.32,39.15+ge,.19,.64,.19,11741473),e(-58.57,ye+.69,39.15+ge,.16,.1,.08,3289907)}for(let U of[-1,1]){let F=p+U*S,H=U*y*P,Y=C+U*z;for(let j=0;j<y;j++){let q=M-(j+.5)*le,$=Uf(U===1?2:1,q,F);if(!G&&U===-1?e(q,$-.194,F,le,.388,2,10262928):o(G?q+U*.0045:q,$,F,G?le-.009:le,2,G?os:10262928),G&&(e(q-U*.138,$-.105,F,.009,.21,2,fr),e(q,$+.002,F,.26,.004,1.92,11249567),e(q-U*.1305,$-.011,F,.023,.021,1.94,9341312)),G)e(q-U*.11,$+.003,F,.034,.006,1.96,7960174);else{e(q-U*.133,$-.01,F,.019,.02,1.96,11907237);for(let w of[.098,.112])e(q-U*w,$+.0015,F,.006,.003,1.96,7433832)}G&&f(q,$,p+U*S*.058,C+H*(1-(j+.5)/y)+.88)}if(G&&U===-1)for(let j of[0,3,6,9]){let q=(j+.5)*le,$=v+.88+q*P/le;e(M-q,$-.095,p+1.914,.035,.038,.14,10593702),e(M-q,$-.046,p+1.86,.036,.12,.035,10593702)}if(G)g((M+R)/2,C+H/2+.88,p+U*S*.058,y*le,H,!1,c);else{let j=p+U*S*1.86,q=U===1?b:v;x([M,q+.88,j],[M,q+.88,U===1?p-1.94:p+2.05]);for(let $ of[10,13,16]){let w=U===1?-64.12+$*.28:-64.1+$*8.2/29,B=U===1?p-1.94:p+2.05,E=Y+H*(w-R)/(y*le)+.88;x([w,E,j],[w,E-.082,j],.014),x([w,E-.082,j],[w,E-.082,B],.014),x([w,E-.082,B+U*.03],[w,E-.082,B],.04)}}g((M+R)/2,Y+H/2+.88,p+U*S*1.86,y*le,H,!1,m),x([-63.91,Y+.88,p+U*S*1.86],[R,Y+.88,p+U*S*1.86])}if(G)for(let U of[R+.28,R+1.14,R+1.98,M-.39]){let F=C+(U-R)*P/le+.88;x([U,F,27.14],[U,F-.09,27.14],.014),x([U,F-.09,27.14],[U,F-.09,26.99],.014),x([U,F-.09,27.014],[U,F-.09,26.99],.042)}if(!G){let U=zo*le/2;g(-63.91,C+.88,p,2*U,-2*z,!0,m);for(let H of[-1,1]){let Y=p+H*1.86,j=H<0?-63.28:-64.1+3*8.2/29,q=C-H*z+.88;x([-63.91,q,Y],[-63.91,q,p+H*U]),x([j,q,Y],[j,q-.084,Y],.014),x([j,q-.084,Y],[j,q-.084,p+H*(H<0?1.94:2.05)],.014)}e(R,C+.42,p,.092,2*z+1,.23,10262928),e(R,C+z+.92,p,.105,.056,.253,5326144),e(R,C-z+.92,p,.105,.056,.253,5326144);for(let H of[.64,.78])e(R,C+z+H,p-.068,.045,.039,.158,10593702),e(R,C-z+H,p+.068,.045,.039,.158,10593702);for(let H of[-1.2,-.2,.2,1.2]){let Y=C+.88-z*Math.max(-1,Math.min(1,H/U));x([-63.91,Y,p+H],[-63.91,Y-.084,p+H],.014),x([-63.91,Y-.084,p+H],[-64.07,Y-.084,p+H],.014)}let F=5326144;e(M-.035,v+.265,p+.092,.18,.53,.22,10262928),e(M-.035,v+.549,p+.092,.19,.038,.23,11775910),e(M,v+.92,p+.112,.076,.055,.166,F),e(M-.089,v+.92,p+.163,.188,.055,.064,F),e(M-.158,v+.737,p+.163,.051,.37,.052,F),e(M-.158,v+.587,p+.163,.084,.024,.084,F),e(M-.158,v+.54,p+.135,.084,.085,.14,10262928)}for(let[U,F]of[[v,1],[b,-1]]){if(G){if(U===v)continue;for(let H of[.058,.29,.52])f(M+H-.058,U,p+.058,U+.88);e(M+.265,U+.88,p+.058,.55,.078,.082,7816756);continue}if(U===b&&e(-58.97,U+.285,p+1,.12,.57,2,10262928),U!==v){for(let H of[.06,1,1.94])e(M+.018,U+.745,p+H,.042,.36,.042,10593702);for(let H of[.64,.78,.92])e(M+.018,U+H,p+1,.045,H===.92?.042:.024,2.16,10593702)}}}let T=new _s(u,c,d.length);d.forEach((A,p)=>T.setMatrixAt(p,A)),t.add(T)}function H6(e,t,n){let i=(M,S,y,v,C,b,P)=>e(M,t+S,y,v,C,b,P);for(let M of[-53.48,-49.8]){i(M,1.56,31.78,.61,3.12,.62,10262928),i(M,.088,31.78,.67,.176,.68,8485746);for(let S of[.56,1.28,2,2.72])i(M,S,31.78,.615,.012,.625,7499110);i(M,2.89,33.12,.45,.43,2.96,11315102),i(M,.006,33.2,.48,.012,2.3,12434096)}for(let[M,S,y]of[[-55.81,-53.48-.305,2],[-53.48+.305,-49.8-.305,3]]){let v=(M+S)/2,C=S-M;i(v,.267,31.79,C,.534,.19,10262928),i(v,.54,31.79,C,.037,.224,12434096),i(v,.066,31.895,C,.12,.022,7894125);for(let b of[.635,.817,.999,1.181])i(v,b,31.79,C,b>1.1?.055:.032,.046,6641547);for(let b=0;b<=y;b++)i(M+.04+(C-.08)*b/y,.861,31.79,.044,.67,.047,6641547)}i(-45.77,-.003,34.25,4.74,.006,.22,9538693),i(-51.97,-.036,33.08,7.66,.072,3.06,9538693),i(-56,1.6,36.84,.14,3.2,2.12,12434096),i(-57.22,1.61,35.14,.14,3.22,1.43,12434096);let d=new wn({color:16776688});function f(M,S,y){i(M,.81,S,y,1.62,.12,12434096),i(M,2.77,S,y,.86,.12,12434096);let v=new Mt(new Kt(y,.72,.04),d);v.position.set(M,t+1.98,S+.046),n.add(v);let C=Math.round(y/.19);for(let b=0;b<=C;b++)i(M-y/2+y*b/C,1.98,S-.04,.063,.72,.12,12434096);for(let b of[1.8,1.98,2.16])i(M,b,S-.04,y,.056,.12,12434096)}f(-56.66,35.78,1.26),f(-52.07,37.9,7.86);for(let M of[-55,-52,-49.4])i(M,2.78,36.6,1.42,.08,.18,16776170);i(-55.56,.81,35.31,3.12,.06,.54,9727569);for(let M of[-57.03,-54.1])i(M,.39,35.31,.08,.78,.5,12434096);for(let M=0;M<7;M++)i(-54.6+M*.072,1.01,35.23,.068,.34+M%3*.045,.21,[4806499,10979696,15066073,6387319][M%4]);for(let M of[-56.84,-55.54])i(M,1.17,35.36,.49,.36,.08,3356215),i(M,.93,35.36,.07,.2,.06,3356215),i(M,.854,35.36,.27,.03,.18,3356215);for(let M of[-53.98,-53.72])for(let[S,y,v,C]of[[.224,.434,.032,6382438],[.192,.402,.04,15066073]]){let b=new Mt(new Kt(S,y,v),new Ft({color:C}));b.position.set(M,t+.212,34.268),b.rotation.x=.265,n.add(b)}for(let[M,S]of[5531237,12629672,6568754,4084309,8550508].entries())i(-55.64+M*.084,.95+M%2*.03,35.15,.076,.21+M%2*.06,.183,S);i(-55.38,.887,35.04,.33,.077,.12,7438968);let h=new Ft({color:13229791,transparent:!0,opacity:.14,roughness:.23,depthWrite:!1});function m(M,S,y){let v=S-M,C=(S+M)/2;i(C,.47,34.43,v,.94,.16,12434096);for(let b of[.09,.51])i(C,b,34.43-.082,v,.009,.01,7499624);for(let b=0;b<y;b++){let P=M+v*(b+.5)/y;if(i(P,2.37,34.43,v/y,.38,.06,9809331),y===8&&(b===3||b===6))continue;let R=new Mt(new Kt(v/y-.05,.81,.012),h);R.position.set(P,t+1.775,34.43),n.add(R),i(P,1.155,34.43,v/y,.43,.06,12767693),i(P,.999,34.43-.035,v/y,.072,.015,11320507)}i(C,2.88,34.43,v,.64,.16,12434096);for(let b=0;b<=y;b++)i(M+v*b/y,1.75,34.43-.066,.05,1.62,.08,15066073);for(let b of[.94,2.18,2.56])i(C,b,34.43-.07,v,.052,.105,15066073);i(C,.92,34.43-.11,v,.052,.18,15066073);for(let b of[.09,.153])i(C,.959,34.43-b,v,.017,.014,9869975);if(y===8)for(let b of[3,6]){let P=M+v*b/y;i(P+.039,1.56,34.43-.116,.023,1.19,.025,15066073),i(P+.055,1.209,34.43-.14,.026,.163,.025,7633268)}}i(-57.08,1.61,34.43,.42,3.22,.18,12434096);for(let M of[.09,.51,.93,1.35,1.77,2.19,2.61])i(-57.08,M,34.43-.093,.42,.008,.008,7499624);i(-58.09,.008,34.36,1.6,.016,.23,13222578),i(-58.09,.009,34.245,1.6,.018,.014,9931645),m(-56.87,-53.48,8),m(-49.43,-48.14,2),i(-49.615,1.6,34.43,.37,3.2,.18,12434096),i(-49.59,.836,34.326,.32,.143,.032,15130819);for(let M=0;M<4;M++)i(-49.7+M*.07,.836,34.304,.04,.068,.02,5591886);let x=new Mt(new fe(.087,.097,.505,20),new Ft({color:11413545}));x.position.set(-49.39,t+.297,34.2),n.add(x),i(-49.39,.058,34.2,.197,.062,.197,3486769),i(-49.39,.354,34.107,.129,.181,.014,15066073),i(-49.39,.566,34.2,.064,.113,.071,3158832),i(-49.39,.636,34.2,.175,.032,.058,3158832);for(let[M,S]of[[-53.48,-52.16],[-51.08,-49.8]]){i((M+S)/2,2.86,34.43,S-M,.68,.15,12434096);for(let y of[M,S])i(y,1.26,34.43,.065,2.52,.15,15066073);i(M+.23,1.24,34.43,.42,2.48,.065,9809331);for(let y of[.04,.93,2.44])i(M+.23,y,34.43-.05,.45,.07,.06,15066073);i(M+.44,1.24,34.43-.04,.051,2.48,.07,15066073);for(let y of[-.064,.04])i((M+S)/2,.009,34.43+y,S-M,.018,.019,9803924);for(let y of[M+.035,S-.035]){i(y,1.243,34.43+.074,.036,2.486,.057,9869715);for(let v of[.23,1.17,2.23])i(y,v,34.43-.084,.036,.061,.021,6908775)}i(M+.393,1.08,34.43-.085,.032,.263,.038,7764855);for(let y of[.967,1.193])i(M+.393,y,34.43-.052,.035,.032,.069,7764855);i(M+.23,.486,34.43-.04,.391,.807,.021,9549763),i(M+.23,1.683,34.43-.039,.39,1.424,.019,12899798)}i(-50.85,1.71,34.43-.05,.382,.83,.014,16051940),i(-50.85,1.89,34.43-.061,.304,.386,.009,11686736),i(-50.85,1.42,34.43-.061,.302,.078,.009,15052113),i(-51.62,1.61,34.43,1.08,3.22,.17,12434096),i(-51.62,1.14,34.22,.75,1.66,.23,14999243);function g(M,S,y,v,C=!1){let b=new Mt(new fe(v,v,.056,20),new Ft({color:11413545}));b.position.set(M,t+S,y),C?b.rotation.z=-Math.PI/2:b.rotation.x=Math.PI/2,n.add(b)}i(-51.62,1.13,34.098,.7,1.59,.02,8617072),i(-51.62,.963,34.08,.67,1.23,.02,15066073),i(-51.62,1.76,34.08,.67,.31,.02,15654840),g(-51.8,1.74,34.05,.067),g(-51.46,1.74,34.05,.11);let _=new Ft({color:11413545,roughness:.42}),T=new Mt(new fe(.025,.025,1.84,12),_);T.position.set(-51.19,t+2.22,34.21),n.add(T);let A=new Mt(new Vn(.068,.025,10,14,Math.PI/2),_);A.rotation.y=-Math.PI/2,A.rotation.x=Math.PI,A.position.set(-51.19,t+1.3,34.278),n.add(A),i(-51.19,1.232,34.33,.05,.05,.104,11413545);for(let M of[1.48,2.58])i(-51.19,M,34.263,.064,.032,.175,8553597);for(let M of[-51.87,-51.39])i(M,1.26,34.059,.055,.19,.023,8750462);i(-51.62,1.026,34.059,.277,.241,.023,13095381),i(-58.873,1.18,35.275,.137,1.65,1.02,15066073),i(-58.85,1.76,35.99,.15,.58,.4,12103318);for(let M of[-.1,.1])i(-58.765,1.76,35.99+M,.023,.52,.19,15066073);i(-58.857,1.18,35.275,.17,1.65,.71,15066073),i(-58.766,1.58,35.275,.022,.018,.71,7760993);for(let M of[35.12,35.43])g(-58.75,1.76,M,.082,!0);i(-58.87,2.12,34.86,.07,.07,.76,11413545);for(let M of[34.934,35.616])i(-58.764,1.123,M,.026,1.49,.017,8485744);i(-58.746,1.18,35.575,.046,.168,.032,5394765),i(-58.753,1.38,35.275,.016,.139,.4,11413545),i(-58.753,1.092,35.275,.016,.375,.37,13684423);for(let M of[35.17,35.35])for(let S=0;S<4;S++)i(-58.741,1.205-S*.069,M,.012,.023,.125,5789267);for(let M of[.26,1.19,2.31])i(-58.87,M,34.48,.137,.054,.14,6775904);i(-58.87,.66,34.48,.105,.22,.105,15066073);let p=new Mt(new fe(.083,.093,.56,18),x.material);p.position.set(-57.48,t+.32,35.51),n.add(p),i(-57.48,.038,35.51,.19,.076,.19,3290421),i(-57.57,.34,35.51,.012,.19,.082,15066073),i(-57.48,.613,35.51,.05,.068,.051,4210494),i(-57.48,.653,35.51,.15,.08,.06,3552307),i(-52.07,.014,36.2,7.86,.02,3.42,11906716);for(let M of[-53.2,-51.55,-50]){i(M,.74,36.43,1.44,.08,.72,9659720);for(let S of[-.65,.65])i(M+S,.35,36.43,.06,.7,.6,5395542);i(M,1.05,36.53,.65,.44,.065,4212553)}}var qi,Ff,qu,Ai,Lf,Vu,ws,mt,ye,le,Yi,Df,Nf,cs,qn,ep,Wu,Xn,Yu,Zu,ge,_n,cc,si,np,ip,zr,zo,kr,Xu,sp,Hu,op=be(()=>{Bo();tp();Cn();qi=-57.25,Ff=34.74,qu=33.84,Ai=-60.48,Lf=(Ff+qu)/2,Vu=Ff-qu,ws=Lf+.034,mt=3.7,ye=7.4,le=.285,Yi=33.26,Df=4,Nf=4,cs=mt/22,qn=mt-Df*cs,ep=e=>e===1?Df:Nf,Wu=-58.59,Xn=1.75,Yu=(e,t)=>e>=-56.65&&e<-53.9&&t>=26.85&&t<31.06,Zu=3.1,ge=Zu,_n=38.18+ge,cc=-57.68,si=-56.53,np=[-64.2,-55.8,mt-.06,10.72,26.7,39.82+ge],ip=[$1(qn),[-55.8,-53.9,mt-.044,mt+.039,31.018,32.14],[-55.8,-53.09,mt+.039,mt+1.34,31.485,31.815],[-55.8,-52.16,mt-.044,mt+.039,32.14,34.02],[-55.82,-52.16,mt+.042,mt+.7,33.9,34.03],[-64.2,-59,mt-.32,mt,35.52+ge,39.52+ge],[-55.82,-52.16,3.698,6.99,34.02,36.87],[-78,-64.19,6.89,10.74,31.16,34.54],[-48.14,-43.4,7.395,7.415,34.14,34.36],[-55.8,-48.14,7.399,7.451,31.55,34.61],[-55.81,-48.14,7.45,10.51,33.96,34.65],[-55.81,-48.14,7.41,10.51,34.6,37.94],[-55.81,-49.78,7.399,10.49,31.48,32.15],[-55.81,-48.12,7.46,10.42,30.96,31.52],[-65.04,-64.19,qn-2.08,mt,27.1,28.36],[-65.4,-64.19,4.81,7.26,27.78,28.94],[-55.81,-47.68,6.46,10.14,24.2,30.97],[-64.2,-59,qn-2.1,qn,26.7,29],[-56.14,-53.88,mt-.12,6.48,30.99,32.51],[-49.34,-47.68,qn+1.04,qn+3.18,11.2,30.97],[-64.2,-55.8,qn-.22,mt,26.7,32.15],[-65.15,-64.19,mt,10.68,35.54+ge,40.32+ge],[-64.2,-55.82,mt,10.68,39.8+ge,40.32+ge]],zr=.58,zo=4,kr=(zo-1)*le/2,Xu=[{court:!0,center:29,side:-1,n:11},{court:!1,center:37.52+ge,side:-1,n:9}].map(e=>{let t=e.court?qn:mt,n=ye-(e.court?Nf*cs:0),i=(n-t)/(2*e.n+(e.court?0:zo)),s=-59-(e.court?zr:0);return{...e,edge:s,rise:i,low:t,mid:(t+n)/2,landing:n,turn:s-e.n*le}}),sp=e=>Xu[+(e>Yi)],Hu=(e,t)=>Math.max(0,Math.min(t,Math.ceil(e/le)))});function lp(e,t){if(t<-27.65||t>lc+1.55||Math.abs(e-hr)>4)return 0;for(let n=2;n>=0;n--){let[i,s]=ap(n);if(((e-hr)/i)**2+(Math.max(0,t-lc)/s)**2<=1)return(n+1)*.14}return 0}function fp(e,t,n,i){let o=(d,f,h,m,x,g,_)=>e(hr+d,f,h,m,x,g,_);function c(d,f,h,m,x){let g=new Mt(d,new Ft({color:x}));return g.position.set(hr+f,h,m),g.castShadow=g.receiveShadow=!0,n.add(g),g}function l(d,f,h,m,x){let g=document.createElement("canvas");g.width=768,g.height=512,x(g.getContext("2d"));let _=new rn(g);_.colorSpace=Ue,_.anisotropy=4;let T=c(new Qe(d,f),0,h,m,16777215);T.material.map=_,T.material.transparent=!0}o(1,.002,-23.45,21.9,.02,2.9,11183516),o(0,5.53,-27.72,21.45,11.1,.15,6841696),o(0,1.76,-27.61,5.94,3.5,.12,3619643);for(let d of[-1,1])o(d*2.55,1.8,-27.1,.72,2.84,1.02,7632500),o(d*2.15,1.8,-26.56,.09,2.84,.1,4539984),o(d*2.88,.54,-25.19,.12,.24,3.17,4539984);o(0,3.05,-26.6,4.35,.34,.23,6580071),o(0,2.78,-27.46,4.24,.08,.15,4539984),o(0,.46,-26.51,4.36,.08,.22,4539984),o(0,.21,-25.625,6.74,.42,4.05,11907495);for(let d=0;d<3;d++){let[f,h]=ap(d),m=new Gn;m.moveTo(-f,0),m.absellipse(0,0,f,h,Math.PI,2*Math.PI,!1),m.closePath();let x=c(new pi(m,{depth:.14,bevelEnabled:!1}),0,.14*d,lc,5724248);x.rotation.x=-Math.PI/2;let g=c(new Po(m),0,.14*(d+1)+.002,lc,11907495);if(g.rotation.x=-Math.PI/2,d===2){let _=new Gn;_.moveTo(-f,0),_.absellipse(0,0,f,h,Math.PI,2*Math.PI,!1),_.absellipse(0,0,f-.09,h-.09,2*Math.PI,Math.PI,!0),_.closePath(),c(new Po(_),0,.426,lc,15121250).rotation.x=-Math.PI/2}}for(let d of[-1,1])o(d*3.13,2.32,-25.6,.4,4.64,4.13,11907495),t(hr+d*3.13,-25.6,.4,4.13),o(d*3.18,7.94,-24.42,.37,6.5,.48,12949634);o(0,4.04,-25.6,6.65,1.48,4.16,11907495),o(0,5.89,-25.17,6.17,2.26,.16,14934487),o(0,5.39,-25.06,2.06,1.21,.12,5328978);for(let d of[-1,0,1])o(d,5.39,-24.96,.05,1.22,.04,11907495);o(0,8.65,-24.67,6.17,4.6,.42,4539984),l(6,4.26,8.73,-24.44,d=>{d.fillStyle="#31736d",d.fillRect(0,0,768,512),d.fillStyle="#ecdfbd",d.beginPath(),d.arc(309,171,182,0,Math.PI*2),d.fill(),d.fillStyle="#d6a553";for(let f of["M382 217 Q640 16 768 38 L768 117 Q621 62 382 237","M409 243 Q658 92 768 170 L768 238 Q659 146 409 261","M461 262 Q717 169 755 425 L620 510 L493 510 Q665 393 461 262","M6 141 Q122 260 191 275 Q139 242 175 108 Q195 51 130 50 Q248 -9 237 124 Q228 248 328 198 Q410 75 561 28 Q474 98 437 192 Q370 350 213 299 Q90 271 6 141"]){let h=new Path2D(f);d.fill(h),d.strokeStyle="#f4dfaa",d.lineWidth=5,d.stroke(h)}d.fillStyle="#fff5cd";for(let f=0;f<6;f++)for(let h=0;h<6-f;h++)d.beginPath(),d.arc(320+25*f+19*h,186-20*f+12*h,6,0,7),d.fill()}),l(5.82,1.1,4.08,-23.51,d=>{d.fillStyle="#513820",d.textAlign="center",d.textBaseline="middle",d.scale(1,3.3),d.font="bold 104px serif",d.fillText("\u56DB\u3000\u7DAD\u3000\u6A13",384,80)});for(let[d,f]of[[-6.85,7.1],[7.2,7.8]]){o(d,5.5,-25.12,f,11,.24,14934487);for(let h of[1.8,5.6,9.2]){o(d,h,-24.96,f-.45,1.21,.1,5265499);for(let m=0;m<7;m++)o(d+(m-3)*.95,h,-24.87,.073,1.21,.07,14934487)}}for(let d=0;d<24;d++){let f=3.32+(d+.5)*.278,h=(24-d)*.198;o(f,h-.13,-23.61,.278,.26,1.92,11907495),d%3===0&&o(f,h+.42,-22.72,.046,.89,.046,4539984)}for(let d of[-.36,.24,.52,.85]){let f=c(new Kt(8.2,d<0?.89:.052,d<0?1.95:.052),6.65,2.47+d,d<0?-23.61:-22.72,d<0?11907495:4539984);f.rotation.z=-Math.atan2(.198,.278)}t(hr+6.7,-23.61,6.76,1.96),o(-1,11.15,-24.45,19.5,1.02,1.26,12884092);for(let d=0;d<32;d++){let f=(d+.5)*.065;o(-1,11.22+f/2,-24.44-d*.2,19.31,f+.4,.2,11975568)}let u=.32;c(new Kt(19.4,.18,6.8),-1,12.47,-27.6,11975568).rotation.x=u;for(let d=0;d<10;d++)c(new Kt(1.78,.09,2.85),-9.28+d*1.84,13.02,-28.79,5199474).rotation.x=u}var hr,lc,ap,cp,hp=be(()=>{Cn();hr=-38.55,lc=-23.6,ap=e=>[3.95-e*.29,1.55-e*.29],cp=[hr-10.4,hr+11.1,-.02,11.19,-27.8,-21.86]});function up(e,t,n){let a=(l,u,d,f,h,m,x=10262928)=>e(t+l,u,n-d,f,h,m,x);function o(l,u,d){a(l,u,d+.08,.045,.045,.18,11646651),a(l,u-.04,d+.16,.045,.11,.04,11646651),a(l,u+.05,d+.06,.09,.023,.03,11646651)}let c=13549473;for(let l of[2.91,4.57,6.23]){a(l,.31,n-.399,1.63,.55,.038,8550760);for(let u of[-1,1])a(l+u*.81,.32,n-.56,.04,.566,.36,c);for(let u=0;u<=3;u++)a(l,.063+u*.18,n-.56,1.65,.031,.36,c),a(l,.063+u*.18,n-.746,1.65,.026,.016,15655885),u<3&&a(l,.084+u*.18,n-.55,1.56,.009,.31,8878174);for(let u of[-.74,.74])a(l+u,.051,n-.54,.06,.073,.28,5591886)}a(1.49,.91,n-.337,.39,.16,.086,15591642),a(1.72,.91,n-.36,.062,.17,.06,5591886),a(1.89,1.03,.206,2.7,.93,.134),a(1.89,.591,.543,2.65,.076,.55),a(1.89,.636,.54,2.48,.018,.515,4539456),a(1.89,.718,.836,2.7,.32,.087),a(1.89,.88,.836,2.7,.012,.091,12434096),a(1.89,.426,.278,2.42,.054,.053,11646651),a(2.51,.351,.44,.065,.4,.065,11646651),a(1.24,.351,.44,.065,.4,.065,11646651),a(1.89,.085,.539,2.77,.092,.73),a(1.89,.142,.53,2.54,.025,.59,5591886),a(1.89,.34,.23,2.59,.43,.075,4736317);for(let l of[.595,1.89,3.185]){let u=l===1.89;a(l,u?.345:.498,.54,.11,u?.46:.76,.66)}for(let l of[1.06,1.89,2.72])o(l,1.018,.274);for(let[l,u,d,f]of[[1.54,.31,.19,13949400],[1.87,.22,.27,12172206],[2.21,.38,.226,10864075],[2.64,.4,.2,10010058]]){a(l,1.33,.28,u,d,.015,f);for(let h of[-.037,.031])a(l,1.33+h,.29,u*.77,.017,.01,5402247)}for(let[l,u,d,f]of[[.6,.41,.22,3290179],[.6,.565,.17,15593188],[3.18,.46,.236,14204499],[3.18,.61,.196,14506280]])a(l,.878+d/2,u,.084,d,.095,f),a(l+.043,.878+d*.47,u,.006,d*.51,.063,15065039),a(l,.9+d,u,.039,.055,.04,14473425),a(l,.931+d,u+.016,.039,.018,.088,4801866);a(-.79,.65,.17,1.24,1.3,.15),a(-.79,.056,.51,1.3,.112,.79,12434096),a(-.79,.13,.51,1.08,.04,.52,5591886),a(-.79,.305,.784,1.21,.4,.09);for(let l of[-1.35,-.23])a(l,.305,.5,.09,.4,.55);o(-.82,.805,.245);for(let[l,u,d]of[[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])a(-.232,l,.138,d,u,d,15000023);for(let l of[.52,1.17,1.82,2.47])a(.16,l,.09,.686,.012,.696,7499110);a(.16,.095,.09,.699,.128,.704,8420985)}var dp=be(()=>{});function pp(e,t,n){function a(l,u,d,f,h=3.5){e(l,h/2,u,d,h,f,10262928),t(l,u,d,f)}let o=new Ft({color:9944502,transparent:!0,opacity:.27,roughness:.26});function c(l,u,d,f,h,m){let x=new Mt(new Kt(f,h,m),o);x.position.set(l,u,d),n.add(x)}a(-9.86,41.27,.8,2.24),a(-13.99,42.48,.24,3.36),e(-12,3.41,41.36,4.2,.22,2.66,15526627),e(-12,.04,43.99,4.2,.08,3.1,10262928),a(-10.04,36.1,.68,.78),a(-10.04,40.13,.68,.64),a(-12,34.68,4.2,.16),e(-12,3.43,37.45,4.2,.16,5.55,15526627),e(-12,3.32,37.45,.26,.06,1.6,16776161),a(-10,38.15,.32,3.32,.86),e(-10,2.99,38.15,.32,1,3.32,10262928),e(-9.91,.9,38.15,.78,.09,3.43,15526627),t(-9.91,38.15,.78,3.43);for(let l of[.96,2.04,2.5])e(-9.93,l,38.15,.09,.055,3.34,15526627);for(let l=0;l<=4;l++)e(-9.93,1.73,36.49+.83*l,.085,1.54,.052,15526627);c(-9.94,2.27,38.15,.03,.42,3.32);for(let l of[36.905,39.395])c(-9.94,1.5,l,.03,1.04,.79);for(let[l,u]of[[.48,.96],[2.94,1.12]])e(-12,l,42.34,4.18,u,.21,10262928);for(let l of[-13.76,-10.24])e(l,1.67,42.34,.66,1.42,.21,10262928);for(let l of[-13.43,-12,-10.57])e(l,1.67,42.34,.055,1.42,.13,15526627);c(-12,1.67,42.34,2.86,1.42,.04),e(-12,.95,42.34,2.94,.08,.36,15526627),e(-12,2.02,42.44,2.92,.055,.09,15526627);for(let l of[40.65,41.28,41.91])e(-9.45,1.58,l,.025,.023,.59,8749436);e(-13.72,1.1,37.43,.68,2.2,4.8,8475965);for(let l=0;l<7;l++)e(-13.36,1.06,35.4+l*.67,.04,2.06,.64,11834481),e(-13.32,1,35.6+l*.67,.05,.14,.03,15526627);e(-12,.4,39.2,2.1,.8,.7,8475965),e(-11.4,1.18,39.2,.12,.57,.8,3356472),e(-10.7,.79,38.1,1,.08,3.1,8475965),e(-9.73,1.09,37.17,.29,.27,.42,5614906);for(let l of[37.04,37.28])e(-9.73,1.27,l,.19,.15,.025,5614906);e(-9.49,.5,36.61,.25,.97,.21,12162411);for(let l of[36.69,37.12])e(-9.66,1.78,l,.02,.32,.27,15526627);e(-9.79,2.66,38.15,.09,.43,3.32,10333596);for(let l of[36.5,37.33,38.16,38.99,39.8])e(-9.72,2.66,l,.05,.47,.052,15526627);for(let l of[2.42,2.9])e(-9.72,l,38.15,.05,.05,3.32,15526627);c(-10.49,1.29,35.23,.035,2.58,1.08),e(-11.73,1.42,35.85,2.46,2.84,.08,15000283),e(-11.65,2.88,35.24,1.96,.05,.15,16776933),e(-12.9,1.17,35.24,.12,2.34,1.03,7439488);for(let l of[.85,1.72])e(-12.83,l,35.24,.04,.06,1,15526627);for(let l of[34.71,35.75])e(-10.4,1.3,l,.13,2.6,.08,15526627);e(-10.4,2.16,35.23,.13,.07,1.08,15526627),e(-10.47,3,35.23,.26,.83,1.08,10262928),e(-9.61,1.72,36.38,.085,3.44,.085,10823721),e(-9.91,.51,35.45,.42,1.02,.49,8475965),e(-9.91,1.05,35.45,.55,.065,.57,8475965),t(-9.91,35.45,.55,.57),e(-9.48,.96,35.99,.08,.89,.56,15526627),t(-9.48,35.99,.4,.62);for(let l of[35.7,36.28])e(-9.48,.74,l,.035,1.4,.035,3355443),e(-9.48,.065,l,.4,.07,.04,3355443)}function mp(e,t,n){let r=new fe(.235,.235,.105,20),a=new fe(.12,.12,.12,16);function o(c,l){for(let u of[r,a]){let d=new Mt(u,new Ft({color:u===r?2697772:10000792}));d.rotation.z=Math.PI/2,d.position.set(c,.31,l),d.castShadow=!0,n.add(d)}}for(let[c,l,u]of[[-11.74,45.44,4345173],[-12.7,45.49,5400455],[-13.7,45.41,15460315],[-15,45.55,13617872]]){t(c,l,.68,1.71);for(let d of[-1,1])o(c,l+d*.58),e(c+d*.26,1.19,l-.56,.02,.29,.025,10000792),e(c+d*.26,1.33,l-.56,.16,.106,.06,2697772);e(c,.42,l,.47,.15,1.26,2697772),e(c,.65,l+.32,.56,.35,.92,u),e(c,.85,l+.29,.55,.11,.87,2697772),e(c,.74,l-.54,.46,.6,.19,u),e(c,1.04,l-.55,.73,.075,.09,2697772),e(c,.69,l+.8,.36,.105,.04,12072489),e(c,.54,l+.82,.29,.15,.025,14539989)}for(let c=0;c<=5;c++)e(-15.58+c*.98,.085,45.67,.027,.01,2.04,15657699);for(let c of[52.41,53.25]){for(let l of[.59,.96])e(-14.46,l,c,8.6,.043,.043,10000792);for(let l=0;l<=5;l++)e(-18.74+1.71*l,.52,c,.046,.91,.046,10000792);t(-14.46,c,8.6,.05)}}var gp=be(()=>{Cn()});var Ju,xp=be(()=>{Ju={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var $u,_p=be(()=>{$u=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,338],floors:5},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,344],floors:5},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4}]});function vp(e,t,n,i,s,r){let{start:a,screenBack:o,wall:c}=yn,l=o-a,u=(a+o)/2,d=(f,h,m,x,g,_)=>e((f+h)/2,g+_/2,(m+x)/2,h-f,_,x-m,r);d(a,s,t,n,0,7.4),d(a,s,t,n,11.1,i-11.1),d(o,s,t,n,7.4,3.7),d(a,o,t,c,7.4,3.7),e(u,9.36,c+.06,l,1.55,.14,5792354),e(u,9.84,c+.15,l,.057,.08,14209730);for(let f=0;f<=22;f++)e(a+f*l/22,9.36,c+.16,.064,1.58,.09,14209730)}function Mp(e,t,n,i){return e===2&&t>14.3&&t<yn.screenBack-.32&&n>yn.wall+.43&&n<Of(e,i)-.38?n<Of(e,i)-.9||!yp.some(s=>Math.abs(t-s)<.72):Ku(e)&&t>13.34+.32&&t<15.25&&n>=i-.39&&n<Of(e,i)-.38}function Sp(e,t,n,i,s){if(t===1){e((n+s)/2,1.66,i+.06,s-n,3.32,.21,11380378),e(s-.28,1.21,37.93,.09,2.42,.92,4669237);for(let h of[37.46,38.4])e(s-.33,1.23,h,.085,2.46,.07,13945782);e(s-.36,2.45,37.93,.07,.088,1.02,13945782),e(s-.52,.31,38.63,.35,.62,.38,12960956);for(let h=0;h<5;h++)e(s-.52,.78+h*.065,38.63+.13*Math.sin(h),.16,.19,.21,5732169);return}let c=13.34-n;e(n+c/2,.27,i,c,.54,.18,11380378);for(let h of[.59,.78,.97,1.16])e(n+c/2,h,i,c,.042,.055,9470637);for(let h=0;h<=2;h++)e(n+c*h/2,.85,i,.052,.66,.052,9470637);let l=Of(t,i),u=t===2?14012882:9470637,d=l-i,f=(i+l)/2;e((13.34+16.8)/2,-.12,f,16.8-13.34,.24,d,5790561),e(13.34,.27,f,.16,.54,d,11380378),e(15.03,.27,l,3.4,.54,.18,11380378);for(let h=0;h<=7;h++)e(13.34,.87,i+d*h/7,.047,.67,.05,u);for(let h=0;h<=4;h++)e(13.34+.84*h,.87,l,.05,.67,.05,u);for(let h of t===2?[.68,.93,1.17]:[.59,.82,1.17])e(13.34,h,f,.05,.045,d,u),e(15.03,h,l,3.4,.045,.05,u);if(t===2){for(let x of[.12,1.02,1.14])e(13.34,.86,l-x,.056,.66,.05,u);e(13.34+.12,.86,l,.05,.66,.054,u);let h=yn.screenBack-yn.start,m=yn.start+h/2;e(m,.008,(yn.wall+l)/2,h,.016,l-yn.wall,5790561),e(m,.12,l,h+.15,.24,.18,11380378);for(let x of[.4,.69,.98,1.17])e(m,x,l,h+.15,.042,.05,u);for(let x=0;x<=22;x++)e(yn.start+x*h/22,.69,l,.05,.99,.05,u);for(let x of yp){let g=l-.44;for(let _ of[-.38,.38])e(x+_,.09,g,.1,.15,.61,5855571);e(x,.61,g,1.1,.89,.51,15526105),e(x-.1,.6,g+.265,.74,.69,.04,5725537);for(let _=0;_<12;_++)e(x-.1,.29+_*.056,g+.29,.75,.024,.028,12764350);e(x+.42,.89,g+.26,.13,.07,.02,5141140);for(let _ of[-.56,.56]){e(x+_,.61,g,.022,.55,.39,7830392);for(let T=0;T<9;T++)e(x+_,.37+T*.06,g,.028,.022,.39,14013387)}e(x+.45,.31,g-.275,.08,.3,.06,14605257)}e(15.03,-.045,l,3.44,.09,.27,12959145)}e(s,1.65,40.49,.25,3.3,1.52,11380378),e(s-.23,1.03,39.41,.25,1.71,.92,14801604),e(s-.37,1.06,39.41,.025,.02,.87,6905684);for(let h of[39.12,39.7])e(s-.39,1.67,h,.06,.145,.15,10564915);if(t===3){e(12.36,-.33,i+1.28,1.91,.14,2.56,7433834);for(let h=0;h<5;h++)e(12.36,-.25,i+.16+h*.54,1.89,.023,.03,12894911);e(12.36,-.19,i+2.54,1.91,.3,.15,11380378),e(13.81,.41,40.68,.56,.05,1.84,6117977);for(let h of[39.87,41.48])e(13.81,.2,h,.05,.4,.07,6117977);for(let h of[40.22,41.12])e(13.81,.58,h,.47,.31,.78,10047802),e(13.81,.75,h,.4,.035,.7,5456440)}else e(13.78,.42,39.58,.43,.84,.66,12040630),e(13.78,.86,39.58,.44,.055,.69,7830397)}var yn,yp,Of,Ku,fc=be(()=>{yn={start:16.8,end:26.5,screenBack:39.352,wall:42.36},yp=[20.15,24.8,32.35,34.52];Of=(e,t)=>e===2?t+5.1:44.25,Ku=e=>e===2||e===3});function wp(e,t){function n(i,s,r){let{boundsPx:[a,o,c,l]}=e.find(m=>m.name==="\u5FE0\u5B5D\u6A13\xB7"+i),u=m=>(m-t.originPixel[1])*t.metersPerPixel,d=u(o),f=u(l),h=(c-a)*t.metersPerPixel;return{north:d,south:f,bay:h/Math.round(h/4.9),right:(c-t.originPixel[0])*t.metersPerPixel,walk:s,setback:r,aisle:d+s/2,body:f-d-s-r}}return{west:n("\u897F\u68DF",2.95,0),east:n("\u6771\u68DF",3.15,1.28)}}function Tp(e,t,n,i,s=!0){e(t,3.04,i/2,n,.1,i-.02,14999768),s&&e(t-n/2+.16,2.89,i/2,.38,.43,i,11315102),e(t,2.94,i-.14,n,.58,.38,10722448);for(let a of[.48,1.02])e(t,2.58,a,n,.115,.042,6711146);for(let a=0;a<18;a++)e(t+n*((a+.5)/18-.5),2.53,.75,.034,.038,.58,6711146);for(let a of[.59,.72,.86])e(t,2.6,a,n,.057,.064,4473927);e(t,2.62,i-.6,n,.091,.091,9516848);for(let a of[-.27,.27]){for(let o of[.49,1.01,i-.6])e(t+n*a,2.79,o,.024,.47,.024,6711146);e(t+n*a,2.56,i-.6,.056,.026,.18,6711146)}e(t,2.96,1.5,1.24,.08,.19,6711146);for(let a of[1.45,1.55])e(t,2.91,a,1.19,.045,.052,16775912)}function bp(e,t,n,i,s){let r=-t/2,a=r+yn.end-yn.start,o=r+yn.screenBack-yn.start,c=14209730,l=9606830,u=5727336;if(n===2){let h=t/2-o,m=o+h/2;e(0,-.16,s/2,t,.32,s,c),e(m,1.84,.04,h,3.4,.08,3750713);for(let x of[o,t/2-.11])e(x,1.85,s/2,.22,3.7,s,c);for(let x of[.28,3.42])e(m,x,s-.16,h,.56,.32,c);for(let x=0;x<=12;x++)e(o+.1+x*(h-.2)/12,1.85,s-.16,.079,2.62,.22,c);for(let x=0;x<=13;x++)e(m,.55+x*.2,s-.16,h,.077,.22,c);for(let x=0;x<=20;x++){let g=a+x*(o-a)/20;e(g,1.85,s+.13,.21,3.7,.8,c),e(g,1.85,s-.49,.19,3.7,.46,11775133)}return}let d=r,f=t;e(d+f/2,1.96,.06,f,1.55,.14,5792354),e(d+f/2,2.44,.15,f,.057,.08,c);for(let h=d;h<t/2;h+=1.04)e(h,1.96,.16,.064,1.58,.09,c);if(!(s<.45)){for(let h of[r+.24,a,o,t/2-.24])e(h,1.85,s/2,.44,3.7,s,c);if(n!==0){if(e(0,-.16,s/2,t,.32,s,c),e(0,.1,s-.09,t,.21,.18,c),n===i-1){e(r+4.85,.23,s-.11,9.7,.46,.22,c);for(let h of[.64,.83,1.04])e(r+4.85,h,s-.11,9.7,.045,.055,l);for(let h=0;h<9;h++)e(r+.2+h*1.16,.73,s-.11,.05,.63,.055,u);e((a+t/2)/2,.53,s-.11,t/2-a,.99,.22,c)}else{for(let h of[.4,.7,1.04])e(d+f/2,h,s-.11,f,.055,.055,l);for(let h=0;h<=24;h++)r+.25+h*(t-.5)/24>=d&&e(r+.25+h*(t-.5)/24,.58,s-.11,.06,1.05,.06,l);for(let h=0;h<21;h++){let m=a+h*(o-a)/20;e(m,1.85,s+.13,.21,3.7,.8,c)}}for(let h of[r+3.35,r+8,o+1.28]){for(let m of[-.34,.34])e(h+m,.085,.66,.11,.17,.56,u);e(h,.55,.66,1.04,.76,.49,16052703),e(h-.09,.55,.915,.68,.61,.035,u);for(let m=0;m<10;m++)e(h-.09,.28+m*.06,.94,.68,.022,.025,13291725);e(h+.39,.72,.92,.12,.055,.025,5339285)}}}}var Ep=be(()=>{fc()});function Ap(e,t){e(71.5,1,58,19,2,.5,13024426),t(71.5,58,19,.5),e(71.5,2.04,58,19.1,.1,.64,7695970),e(71.5,2.11,58,19.14,.07,.67,13024426);let s=19/7;for(let r=0;r<7;r++){let a=62+(r+.5)*s;e(a,.94,58.26,s-.28,1.41,.04,7695970),e(a,.94,58.29,s-.37,1.32,.04,13024426),e(a,.91,58.32,s-.64,1.03,.04,10985363),e(a,.91,58.35,s-.72,.96,.04,13289926);for(let o of[-1,1])e(a+o*(s/2-.2),1.58,58.34,.26,.26,.12,13024426),e(a+o*(s/2-.37),1.36,58.38,.11,.11,.04,7695970)}for(let r=0;r<58;r++)for(let a=0;a<9;a++){let o=52.25+r*.5,c=58.6+a*.4;e(o,.012,c,.489,.022,.391,(r+a)%2?11893094:12103067)}e(66.5,.032,61.96,29,.085,.12,13024426),e(140,-.02,72,82,.04,20,5592404),e(90,-.026,131,18,.05,100,6579300);for(let r=0;r<10;r++)e(82+r*1.75,.014,60.45,.85,.024,2.8,15065558)}var Cp=be(()=>{});function Rp(e,t,n,i,s,r,a,o){let f=n-18,h=s-f,m=(f+s)/2,x=h/6,g=r+1.18;e(m,7.52,r-.08,h,.24,.22,11774617),e(m,10.62,r-.08,h,.98,.22,11774617);for(let p=0;p<=6;p++){let M=f+.18+p*(h-.36)/6;if(e(M,8.91,r+.59,.36,2.57,1.39,11774617),p===6)break;let S=M+(h-.36)/12;e(S,8.91,r,x-.27,2.59,.08,4605001),e(S,8.91,r+.075,.062,2.56,.08,14737368);for(let y of[8.47,9.31])e(S,y,r+.07,x-.28,.07,.09,14737368)}for(let p of[7.65,8.48,9.31,10.1])e(m,p,r+.76,h,.15,1.52,14209730),e(m,p,r+1.52,h,.1,.07,11905432);e(m,10.87,g-.24,h,1.38,.48,14209730);for(let p of[10.2,11.52])e(m,p,g,h,.105,.18,11774617);t("\u5BB6\u9F4A\u9AD8\u4E2D",m-n+2.28,10.86,g+.055,7.36,1.18,"#342064"),e(m,11.2,(a+g)/2,h,.23,g-a,14209730);let _=i-.05,T=-5.56;e((_+T)/2,12.97,(a+r)/2,T-_,3.74,r-a,11774617),e((_+T)/2,14.62,r,T-_+.16,.34,.54,14209730),e((_+T)/2,14.99,r-.13,T-_,.55,.27,11774617);for(let p of[_+.85,T-.85]){e(p,12.68,r+.03,1.11,1.96,.09,5525072);for(let M=-4;M<=4;M++)e(p+M*.133,12.68,r+.13,.032,1.97,.045,14737368);for(let M of[11.71,12.84,13.13,13.65])e(p,M,r+.13,1.12,.036,.044,14737368);for(let M of[-1,1])for(let S=0;S<=16;S++){let y=Math.PI*S/16;e(p+M*.26+.21*Math.cos(y),13.25+.31*Math.sin(y),r+.15,.05,.072,.041,14737368)}}e((T+s)/2,12.95,a-.15,s-T,3.7,.3,11774617);for(let p of[T,s-.17])e(p,12.95,(a+o)/2,.33,3.7,a-o,11774617);for(let p of[T+1.12,s-1.18]){e(p,12.65,a+.035,1.65,1.65,.09,4548212);for(let M of[-.82,0,.82])e(p+M,12.65,a+.1,.055,1.7,.067,14737368);for(let M of[11.82,13.48])e(p,M,a+.1,1.68,.053,.068,14737368)}for(let[p,M]of[[f+.94,_],[T,s]]){let S=Math.round((M-p)/.47);for(let y=0;y<S;y++)e(p+(y+.5)*(M-p)/S,14.46,a+.83,.145,.23,1.76,14209730);e((p+M)/2,14.71,a+.72,M-p,.18,1.64,14209730)}let A=(T+s)/2;e(A,12.58,a+.33,1.03,.11,.85,11774617),e(A,13,a+.37,.91,.74,.63,14737368);for(let p=0;p<8;p++)e(A-.07,12.75+p*.071,a+.7,.61,.032,.038,7567476)}var Qu=be(()=>{});function Pp(e,t,n,i,s,r){let a=(i-n)/10,o=[],c=[],l=[];function u(x,g,_,T){for(let[A,p,M]of[x,g,_])o.push(A,p,M),c.push((A-n)*14,p*14),l.push(...new jt(T).toArray())}for(let x of[-1,1]){let g=x>0?r:s;for(let _=0;_<=10;_++){let T=n+_*a;t(T,9.12,g,.09,11.45,.21,4470612);for(let A of[-.058,.058])t(T+A,9.12,g+x*.105,.029,11.45,.047,12699600);if(_!==10){for(let A=1;A<10;A++)t(T+A*a/10,9.1,g,.011,11.21,.012,11184305);for(let A=0;A<3;A++){let p=3.64+3.7*A;for(let b of[0,1.85,3.62])t(T+a/2,p+b,g+x*.1,a,.046,.165,10198953);let M=[T+.08,p,g+x*.14],S=[T+a-.08,p,g+x*.14],y=[S[0],p+3.62,S[2]],v=[M[0],p+3.62,M[2]],C=[(M[0]+S[0])/2,p+1.85,g+x*.4];if(t(T,p+.05,g+x*.22,.085,.13,.47,4866904),x>0){if(_<2)u(M,v,_===0?y:S,12502474),A===1&&u(S,y,_===0?M:v,9608355);else{for(let G=1;G<20;G++)t(T+G*a/20,p+1.81,g+x*.14,.014,3.62,.022,10199203);let b=(G,D)=>[G[0],Math.min(p+3.62,Math.max(p,D)),G[2]],P=4.15+.36*(_-2),R=11.54+.61*(_-2);if(p<R+.61&&p+3.62>P){let G=b(M,P),D=b(S,P+.36),W=b(y,R+.61),V=b(v,R),z=[C[0],(G[1]+D[1]+W[1]+V[1])/4,g+.18];u(G,D,z,10922683),u(V,z,W,11908803),u(G,z,V,9606310),u(D,W,z,10987702)}}continue}_<4||A===0||((_+A)%4===0?(u(M,v,C,13554394),u(C,S,y,11975879)):(_+A)%4!==1&&(u(M,S,C,13027788),u(v,C,y,14737112),u(M,C,v,11712447),u(S,y,C,10594224)))}}}for(let _=0;_<=100;_++)t((n+i)/2,3.5+_*.112,g,i-n,.01,.012,11184305)}let d=new dn;d.setAttribute("position",new ne(o,3)),d.setAttribute("uv",new ne(c,2)),d.setAttribute("color",new ne(l,3)),d.computeVertexNormals();let f=document.createElement("canvas");f.width=f.height=32;let h=f.getContext("2d");h.fillStyle="white",h.fillRect(0,0,32,32),h.beginPath(),h.arc(16,16,11,0,Math.PI*2),h.fillStyle="black",h.fill();let m=new rn(f);m.wrapS=m.wrapT=nr,e.add(new Mt(d,new Ft({vertexColors:!0,side:ni,alphaMap:m,alphaTest:.56,roughness:.52})))}function Ip(e,t,n){for(let r of[!1,!0]){let a=(m,x,g,_,T,A,p)=>r?e(t+3.78+g,x,n-4.75+m,A,T,_,p):e(t+m,x,n-4.75-g,_,T,A,p),o=r?1.84:0,c=r?3.62:7.64,l=r?13:29,u=(c-1.04)/l,d=3.04/13,f=.078,h=.134;for(let m of[-1,1])a(o+m*(c-.52)/2,9.25,.02,.52,18.5,.45,13223872);for(let m=0;m<5;m++){let x=m*3.7;a(o,x+.11,.025,c,.66,.46,13223872);for(let g=0;g<=13;g++)a(o,x+.44+g*d,-.05,c-.98,f,h,12104874),a(o,x+.44+g*d,.022,c-.98,f,.012,12959927);for(let g=0;g<=l;g++)a(o+(g-l/2)*u,x+1.96,-.05,f,3.04,h,12104874),a(o+(g-l/2)*u,x+1.96,.022,f,3.04,.012,12959927)}a(o,18.36,.02,c,.48,.46,13223872)}e(t+4.05,9.22,n-1.09,.09,18.44,.09,8750721);for(let r=0;r<10;r++)e(t+4,1+r*1.85,n-1.09,.2,.047,.14,6842470);e(t,19.96,n-2.22,7.72,3,5.21,13223872);for(let r=-1;r<=1;r++)e(t+r*2.25,19.89,n-4.86,.5,1.35,.13,5464944);e(t,21.51,n-2.22,7.93,.16,5.4,12959927)}function Lp(e,t,n,i){function o(c,l,u,d,f,h){e(c,l,h,u,d,.08,4675672);for(let m=0;m<=f;m++)e(c-u/2+m*u/f,l,h+.06,.058,d,.085,13290179);for(let m of[-d/2,d/2])e(c,l+m,h+.06,u,.066,.09,13290179)}for(let c=0;c<3;c++){let l=n-3-6*c,u=l-2.69;e(u,3.68,i+1.69,.78,7.36,1.05,11907496),t(u,i+1.69,.78,1.05);for(let d=1;d<12;d++)e(u,.61*d,i+2.22,.78,.014,.01,7960435);if(e(u,6.97,i+1.06,.78,.68,2.19,11907496),e(l,7.2,i+1,6,.24,2.26,15131094),e(l,6.99,i+1.92,6,.61,.58,11907496),e(l,3.46,i+.99,6,.48,2.14,11907496),c===0?(o(l-1.85,1.97,1.44,2.28,2,i+.09),e(l-1.85,2.44,i+.16,1.44,.08,.11,13290179),e(l-1.85,.83,i+.19,1.5,.12,.42,11907496)):(o(l,1.97,5.16,2.28,6,i+.09),e(l,2.44,i+.16,5.22,.08,.11,13290179),e(l,.83,i+.19,5.35,.12,.42,11907496)),c===0){o(l,6.21,5.1,1.05,6,i+.1),e(l,4.69,i+.13,5.21,1.91,.25,11907496),e(l+.6,4.42,i+.56,1.12,.12,.82,5327205),e(l+.6,4.86,i+.54,.96,.75,.63,13290179);for(let d=0;d<8;d++)e(l+.55,4.61+d*.07,i+.87,.66,.029,.035,7501685)}else{o(l,5.21,5.3,2.91,5,i+.09),e(l,3.85,i+1.92,6,.39,.27,11907496);for(let d=0;d<=5;d++)e(l-2.6+1.04*d,4.4,i+1.92,.047,.88,.055,5327205);for(let d=0;d<4;d++)e(l,4.13+d*.22,i+1.92,5.4,.041,.062,5327205);e(l+.76,6.06,i+.54,1.05,.8,.71,13290179);for(let d=0;d<9;d++)e(l+.76,5.8+.064*d,i+.91,.78,.023,.034,6908257)}if(c!==0)for(let d=2;d<5;d++){let f=d*3.7;o(l,f+2,5.27,1.63,6,i+.1),e(l,f+3.42,i+.51,6,.47,1.14,11907496),e(u,f+1.85,i+.35,.63,3.7,.84,11907496),e(l,f+.58,i+.33,5.37,1.16,.69,11907496)}}for(let c of[11.1,14.8])o(n-3,c+2,5.31,1.69,5,i+.09),e(n-3,c+2.41,i+.16,5.31,.06,.09,13290179),e(n-3,c+3.43,i+.39,6,.44,.87,11907496);e(n-.28,3.68,i+1.62,1.26,7.36,1.21,11907496);for(let c=1;c<12;c++)e(n-.28,c*.6,i+2.23,1.26,.012,.015,7565161);e(n-.28,3.39,44.35,1.26,.48,3.22,11907496),t(n-.28,i+1.62,1.26,1.21),e(-8.43,7.21,44.87,4.53,.27,2.99,14538961),e(-8.43,6.97,46.04,4.53,.61,.58,11907496);for(let c of[-10.57,-6.66])e(c,6.97,45,.59,.61,2.64,11907496);e(-8.43,5.25,43.72,3.12,2.96,.19,9799297),o(-8.43,6.92,3.12,.36,4,43.72);for(let c=0;c<16;c++)for(let l=0;l<14;l++){let u=(c*7+l*3)%23<3;e(-9.88+c*.194,3.96+l*.2,43.82,.189,.195,.015,u?11511968:9865606)}for(let c=0;c<4;c++)e(-9.98,4.36+c*.61,44.14,.045,.045,.79,7038821);e(-8.43,3.45,43.92,3.4,.56,.61,11907496)}var Dp=be(()=>{Cn()});function Np(e,t){e(12.7,9.59,41.94,1.13,19.18,1.28,12038048),t(12.7,41.94,1.13,1.28),e(12.7-.58,9.59,41.94+.46,.044,19.18,.105,9144190);for(let c=1;c<=30;c++)e(12.7-.57,c*.62,41.94,.015,.012,1.27,9867141);e(16.93,9.24,45.13,.44,18.48,2.07,12038048),t(16.93,45.13,.44,2.07);for(let c of[2,3,4,5]){let l=3.7*c;e(16.71,l-.37,45.17,.44,.74,2.09,12038048),e(17.19,l-.38,46.18,1.35,.76,.35,12038048),e(14.98,l-.25,42.09,3.58,.14,4.29,13419958),e(14.98,l-.12,44.27,3.77,.25,.34,12038048),e(13.39,l-.13,42.32,.59,.26,4.19,12038048),e(12.83,l-.38,42.15,1.34,.76,.8,12038048)}for(let c=1;c<=5;c++){let l=c*3.7;if(e(14.1,l-.37,39.55,5.4,.64,.96,12038048),e(12.7,l-.4,40.7,.72,.72,3.08,12038048),e(12.23,l-.4,40.07,2.14,.72,.39,12038048),e(16.38,l-.25,35.62,.86,.49,7.64,12038048),c===1){e(14.77,l-.27,41.1,3.81,.54,2.94,12038048),e(14.77,l-.37,42.4,3.81,.74,.36,12038048),e(14.77,l+.21,42.47,3.8,.42,.18,12038048);for(let u of[.54,.79,1.04])e(14.77,l+u,42.47,3.8,.045,.055,13948110);for(let u=0;u<=5;u++)e(12.92+u*.73,l+.73,42.47,.055,.65,.055,13948110);continue}if(Ku(c)||e(14.96,l-.12,41.96,3.71,.24,4.86,13419958),e(13.39,l-.39,42.3,.58,.7,4.18,12038048),e(14.98,l-.39,44.18,3.76,.7,.51,12038048),e(15.07,l-.39,41.1,3.41,.69,.32,12038048),c!==5&&c===4){e(16.04,l+1.69,41.01,1.48,3.38,.22,12038048),e(13.39,l+.49,42.3,.24,.98,4.18,12038048),e(14.98,l+.49,44.26,3.76,.98,.24,12038048);continue}}e(13.36,18.54,42.51,.36,.26,3.7,12038048),e(14.98,18.54,44.22,3.45,.26,.28,12038048),e(16.56,3.6,41.53,.42,7.2,3.95,12038048),e(16.56,1.72,44.02,.42,3.44,1.22,12038048),e(16.56,5.45,44.56,.42,3.9,.18,12038048),e(16.56,3.75,44,.42,.62,1.15,12038048),e(16.68,5.61,43.97,.18,3.08,1.09,2565926);for(let c=0;c<=4;c++)e(16.56,5.61,43.47+c*.25,.1,3.12,.114,12038048);for(let c=0;c<=12;c++)e(16.56,4.06+c*.26,43.97,.1,.117,1.1,12038048);e(16.33,1.59,43.91,.09,3.07,1.05,5263183),e(16.24,1.31,43.91,.12,2.48,1,12959409);for(let c=0;c<12;c++)e(16.16,1.32+c*.098,43.91,.062,.043,.95,8749686);for(let c of[43.47,44.36])e(16.15,.73,c,.055,1.03,.04,6776416);e(16.09,2.88,43.35,.28,.26,.36,13419958),e(15.94,2.88,43.35,.04,.16,.21,6776416),e(16.15,1.41,41.98,.15,.88,1.64,8414793),e(16.04,1.41,41.98,.085,.76,1.53,14865327),e(15.9,.15,43.14,.96,.3,2.72,6776416),t(15.9,43.14,.96,2.72),e(16.19,2.91,43.26,.086,1.27,.055,6776416),e(16.19,3.48,42.86,.086,.06,.84,6776416);for(let c of[35.8,37.37,38.94]){e(15.31,.74,c,.73,.064,1.46,13419958);for(let l of[-.27,.27])for(let u of[-.58,.58])e(15.31+l,.37,c+u,.041,.74,.04,6776416);t(15.31,c,.73,1.46)}for(let c=2;c<5;c++){let l=3.7*c;if(c===2){e(16.68,l+1.76,(39.765+yn.wall)/2,.24,3.52,yn.wall-39.765,12038048),e(16.53,l+2.17,41.32,.08,1.07,1.78,5792354);for(let d=0;d<4;d++)e(16.46,l+2.17,40.43+d*.59,.054,1.11,.052,13419958);continue}if(e(16.68,l+1.76,42.04,.24,3.52,4.55,12038048),c!==4){e(16.53,l+2.17,41.87,.08,1.07,2.03,5792354);for(let u=0;u<4;u++)e(16.46,l+2.17,40.86+u*.67,.054,1.11,.052,13419958)}}}var Up=be(()=>{fc()});function td(e,t){return e===-2&&t>0?1.91:e===-1&&t<0?.94:e===0&&t>0?.36:0}function Hs(e,t,n){let{lower:i,upper:s,mid:r,total:a,rise:o}=Op.get(e),c=t>0?i:s,l=td(e,t),u=Math.max(0,Math.ceil(c*(n-l)/(ri-l))),d=n<ri?t>0?u:a-u:i+Math.max(0,Math.min(r,Math.ceil(r*(Rn-t)/(2*Rn))));return Un(e)+d*o}function zf(e,t,n,i){if(i<0)return t===null?null:{deck:t+(n<0?1:0),active:null};if(i>on-.45||Math.abs(n)>en+.62||i<ri+.38&&Math.abs(n)<en-.61)return!1;if(t===null){let s=e-(n<0?1:0);return i>.26||!ed.includes(s)?!1:{deck:e,active:s}}return{deck:e,active:t}}function Z6(e,t){let n=new Ft({color:12370885,metalness:.32,roughness:.31});function i(s,r=.032){let a=new Eo(s.map(([o,c,l])=>new k(Oe+o,c,Yt-l)));t.add(new Mt(new Pr(a,s.length*6,r,8,!1),n))}for(let s of ed){let r=s===-2?os:10262928,a=s===-2?7498083:7894638,{lower:o,upper:c,mid:l,rise:u}=Op.get(s),d=2*Rn/l,f=(ri+on)/2;e(-en,Un(s+1)+.017,-.17,2.02,.02,.34,13881024);for(let h of[1,-1]){let m=h>0?o:c,x=h*en,g=td(s,h),_=(ri-g)/m;if(s===-2&&h>0&&e(x,Un(s)-.12,g/2,2.02,.24,g,r),g&&s!==-2&&(e(x,-.096,g/2,2.02,.2,g,r),h<0)){e(x,.006,.66,1.38,.012,.31,12622932);for(let A=-10;A<=10;A++)for(let p=-2;p<=2;p++)e(x+A*.063,.016,.66+p*.058,.027,.009,.027,14202982)}for(let A=0;A<m;A++){let p=g+(A+.5)*_,M=Hs(s,x,p);e(x,M-.115,p,2.02,.23,_,r),e(x,M-.004,p-h*(_/2-.035),2,.012,.034,a)}let T=3.73-Rn;e(h*(Rn+T/2),Hs(s,x,f)-.115,f,T,.23,on-ri,r)}for(let h=0;h<l;h++){let m=Rn-(h+.5)*d,x=Hs(s,m,f);e(m,x-.115,f,d,.23,on-ri,r),e(m+d/2-.035,x-.004,f,.034,.012,on-ri-.02,a)}for(let h of[!0,!1]){let m=h?3.59:1.84,x=h?on-.23:ri+.13,g=Un(s)+.92,_=Un(s+1)+.92,T=g+o*u,A=_-c*u;for(let p of[1,-1]){let M=p>0?g:_,S=p>0?T:A,y=p>0?o:c,v=td(s,p),C=(ri-v)/y,b=M+p*u*.25,P=v>.6?[[p*m,b,.36],[p*m,b,.65]]:[],R=h&&s<0,G=s===-2&&(p>0?h:!h),D=G?[[p*m,b-.13,1.22],[p*m,b,1.16]]:[[p*m,b-.14,.31],[p*m,b-.2,.19],[p*m,b-.13,.105],[p*m,b,.14],...P],W=G&&p<0?[[p*m,M-3.5*u,1.28]]:[[p*m,b,Math.max(.18,v)],[p*m,M+p*u,v+C]];if(G&&p<0)for(let V of D)V[1]-=3*u;if(i([...D,...W,[p*m,S-p*u*.5,ri-.18],[p*m,S,ri],...R?[[p*m,S,ri+.32],[p*m,S,x-.12],[p*(m-.12),S,x],[p*(m-.38),S,x],[p*(Rn+.26),S,x],[p*Rn,S,x]]:[[p*m,S-.14,ri+.06]]]),R){for(let V of[ri+.4,x-.25])i([[p*3.73,S-.11,V],[p*m,S-.11,V],[p*m,S,V]],.018);for(let V of s===-2&&p<0?[1.72]:[1.72,2.54,3.23])i([[p*V,S-.12,on+.04],[p*V,S-.12,x],[p*V,S,x]],.018)}if(s===-2&&p>0)for(let V of[.42,1.38])G&&V<1.1||i([[p*(h?3.73:1.7),M-.11,V],[p*m,M-.11,V],[p*m,M,V]],.018);for(let V=0;V<y;V+=3){let z=v+(V+.5)*C,U=M+p*(V+.5)*u;if(!(G&&z<1.1))if(h&&s>=0&&z>1.22)i([[p*m,Hs(s,p*m,z),z],[p*m,U,z]],.021);else{let F=p*(h?3.73:1.7);i([[F,U-.1,z],[p*m,U-.1,z],[p*m,U,z]],.019),e(F,U-.1,z,.048,.086,.086,7435379)}}}h&&s<0?i([[Rn,T,x],[0,(T+A)/2,x],[-Rn,A,x]]):i([[Rn+.08,T-.14,x],[Rn+.08,T,x],[Rn,T,x],[0,(T+A)/2,x],[-Rn,A,x],[-Rn-.08,A,x],[-Rn-.08,A-.14,x]]);for(let p of[-Rn,0,Rn]){let M=(T+A)/2-p*(A-T)/(2*Rn);h&&s>=0?i([[p,Hs(s,p,x),x],[p,M,x]],.021):i([[p,M-.1,h?on+.05:ri-.04],[p,M-.1,x],[p,M,x]],.02)}}}}function j6(e){for(let t of[-2,-1,0,1,2,3,4]){let n=t<0?15131355:10262928,i=Un(t),s=(Un(t+1)??18.5)-i,r=(o,c,l,u,d,f,h)=>e(o,i+c,l,u,d,f,h);r(0,s/2,1.29,3.42,s,2.44,n);for(let o of[-1,1]){if(r(o*.293,1.12,.006,.58,2.24,.09,t<0?3316157:7852517),r(o*.294,1.47,-.043,t<0?.235:.18,t<0?.98:.82,.02,1653054),r(o*.636,1.15,-.005,.08,2.3,.14,7633275),t>=1&&o===1){r(3.78,.34,.68,.16,.68,1.36,n);for(let c=0;c<3;c++)r(3.78,.76+c*.2,.68,.045,.046,1.36,6641547);for(let c=0;c<3;c++)r(3.78,1,.12+c*.58,.05,.65,.05,6641547)}else if(o===1&&t===0)r(3.78,s/2,.61,.15,s,1.22,n);else if(t===0){r(-3.78,s/2,.63,.15,s,1.26,n);let c=on-1.26,l=c/14,u=.089;r(-3.78,.019,1.26+c/2,.16,.038,c,n);for(let d=0;d<=14;d++){let f=1.26+d*l;r(-3.78,1.85,f,.15,3.7,u,n),r(-3.703,1.85,f,.008,3.7,.009,7433577)}for(let d=0;d<=15;d++){let f=.04+d*.241;r(-3.78,f,1.26+c/2,.15,u,c,n),r(-3.702,f,1.26+c/2,.009,.008,c,7433577)}}else if(t===4){for(let c=0;c<11;c++)r(o*3.78,.14+c*.34,2.39,.15,.11,4.78,n);for(let c=0;c<=14;c++)r(o*3.78,s/2,c*.34,.15,s,.11,n)}else if(t>0){r(o*3.78,s/2,1.49,.12,s,2.98,n);for(let c=0;c<11;c++)r(o*3.78,.14+c*.34,3.87,.15,.11,1.78,12434096);for(let c=0;c<6;c++)r(o*3.78,s/2,3+c*.34,.15,s,.11,12434096)}else r(o*3.78,s/2,2.39,.12,s,4.78,n);(t!==-2||o>0)&&r(o*2.72,s-.22,.09,2.06,.44,.18,n)}if(t===0){for(let o of[-1,1])for(let c of[-1,1]){r(o*en+c*.97,1.44,.02,.06,2.88,.105,10789019);for(let l=1;l<=4;l++)r(o*en+c*.986,l*.62,.63,.048,.012,1.22,7630697)}r(3.678,1.28,.46,.055,.17,.13,14735298),r(3.678,1.28,.62,.055,.09,.12,14207401),r(-1.13,1.11,-.085,.54,.53,.08,14149811),r(-1.13,1.11,-.14,.23,.16,.03,5869688)}r(0,2.28,-.005,1.36,.08,.16,7633275),r(.83,1.19,-.025,.14,.65,.12,11646651),r(0,.016,-.067,1.33,.032,.19,7830397);for(let o of[-1,1]){r(o*1.66,s/2,-.037,.11,s,.18,n),r(o*2.72,s-.54,.04,2.01,.2,.35,n);for(let c=0;c<4;c++)r(o*1.16,.68+c*.69,-.004,1,.008,.16,7828846)}for(let o of[1.06,1.17])r(.83,o,-.093,.076,.072,.012,5592914);r(.83,1.28,-.09,.07,.07,.03,15394778),r(t===0||t===4?1.31:-1.04,1.82,-.02,.47,.78,.08,4867447);for(let o=0;o<5;o++)r(t===0||t===4?1.31:-1.04,2.05-o*.1,-.067,.35,.016,.017,13025758);r(.73,1.65,-.01,.26,.34,.09,5329492);let a=["cdefg","bc","abged","abgcd","fgbc","afgcd"][t+1];if(t!==-2)for(let[o,c,l]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["f",-1,.5],["e",-1,-.5]])a.includes(o)&&r(.73+c*.068,1.65+l*.118,-.062,c?.02:.14,c?.12:.02,.012,15658700);if(t<0){for(let o of[-1,1])if(r(o*1.18,1.24,-.104,1,2.48,.045,15131355),!(t===-2&&o===-1)){for(let c of[-.91,.91])r(o*en+c,1.15,-.04,.09,2.3,.12,3356217);r(o*en,2.32,-.04,1.91,.09,.12,3356217),r(o*en,2.49,-.053,.49,.15,.13,14153934)}if(t===-1){r(1.25,1.78,-.14,.47,.265,.04,2703958);for(let[o,c,l,u]of[[1.09,1.78,.021,.19],[1.19,1.78,.02,.16],[1.14,1.865,.105,.02],[1.14,1.78,.105,.02],[1.14,1.695,.105,.02],[1.33,1.78,.023,.19],[1.307,1.857,.045,.018]])r(o,c,-.164,l,u,.012,14872050);r(-1.59,1.58,-.22,.12,.36,.14,10364710),r(-1.59,1.81,-.22,.08,.1,.09,3420725),r(-1.59,1.57,-.295,.102,.16,.018,15262669),r(-1.31,1.13,-.19,.029,.22,.028,5854542),r(-1.31,1.83,-.19,.035,.41,.035,8552052);for(let o=0;o<5;o++)r(-1.31,1.35+o*.038,-.267,.155,.013,.01,6510928);r(0,.008,-.48,1.36,.016,.42,12102290);for(let o=-9;o<=9;o++)for(let c=-2;c<=2;c++)r(o*.066,.019,-.48+c*.071,.025,.008,.025,14011054)}if(t===-2){for(let o of[-1,1])r(o*1.19,1.39,-.245,1,2.78,.26,n);r(0,2.555,-.245,1.4,.51,.26,n),r(-1.37,1.44,-.447,.218,.34,.15,11184289),r(-1.37,2.18,-.415,.03,1.17,.039,7039847),r(-1.37,1.19,-.44,.03,.2,.04,7039847),r(-.96,1.47,-.389,.354,.157,.035,3290428);for(let[o,c]of["abcdefg","abged"].entries())for(let[l,u,d]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["e",-1,-.5],["f",-1,.5]])c.includes(l)&&r(-1.025+o*.138+u*.039,1.47+d*.056,-.412,u?.012:.084,u?.055:.01,.01,15132381);r(.86,1.36,-.396,.147,.88,.05,4802889),r(.86,1.636,-.43,.11,.026,.03,11872041);for(let o of[1.1,1.22])r(.86,o,-.43,.07,.07,.027,12368568);r(.88,2.03,-.39,.235,.236,.04,3688567),r(0,2.81,-.43,7.59,.065,.066,7500403)}else{r(-1.32,1.43,-.19,.28,.42,.14,13086085),r(-1.48,1.45,-.27,.07,.39,.09,5263697),r(-.87,1.64,-.151,.3,.21,.045,4412263),r(.91,1.42,-.155,.14,.67,.058,7829621);for(let o=0;o<4;o++)r(.91,1.22+.11*o,-.195,.072,.056,.025,o?14539195:13780293)}}if(t===-2){let o=Hs(t,-en,.1)-i-.23;r(-en,o/2,.1,2.06,o,.18,n)}if(t===4&&(r(-en,3.27,.08,2.06,.44,.22,n),r(0,3.44,2.38,7.68,.28,4.84,n),r(-1.34,1.39,-.04,.14,.42,.1,15261899),r(-1.34,1.44,-.11,.082,.085,.046,9845040)),t===4)for(let o=0;o<Y6;o++)r(en,.185*o+.0925,.15+o*.3,1.99,.185,.3,12434096),r(en,.185*(o+1),.035+o*.3,1.99,.013,.042,5723987)}}function Bp(e,t,n){let i=(o,c,l,u,d,f,h)=>e(Oe+o,c,Yt-l,u,d,f,h);Z6(i,t),j6(i);let s=n();s.rotation.y=-Math.PI/2,s.position.set(Oe,Un(-2),Yt+6),t.add(s),i(0,-4.65,on+.11,7.7,3.1,.12,15131355);let r=Hs(-2,-en,on-.4)+.065;i(-en,r+.67,on-.125,1.72,1.34,.06,4213059);for(let o of[-1,0,1])i(-en+o*.85,r+.67,on-.16,.043,1.37,.04,12500145),i(-en,r+.67+o*.67,on-.16,1.74,.04,.04,12500145);i(-en,r-.03,on-.15,1.78,.06,.19,12368560),i(en,-3.915,on-.025,1.52,.83,.05,6909808);for(let o of[-.76,0,.76])i(en+o,-3.915,on-.064,.038,.85,.05,11250602);i(en,-4.354,on-.065,1.62,.058,.148,12500148);let a=Un(-2);i(en,a+.002,1.42,1.39,.004,.34,Gu);for(let o of[-1,1])i(en+o*.99,a+.045,.955,.025,.09,1.91,9011319);i(3.57,a+1.1,.53,.055,2.2,1.02,3424067),i(3.49,a+.028,.92,.115,.055,.24,8542539),i(-1.87,Un(-1)+1.1,.53,.055,2.2,1.02,3424067),i(0,-1.55,on+.11,7.7,3.1,.12,15131355),i(0,-1.4,on-.045,7.53,3.54,.06,15131355),i(-en,.008,-.02,1.88,.016,.065,11908786),i(0,18.43,2.38,7.68,.22,4.84,10262928);for(let o=-2;o<4;o++){let c=(Un(o)+Un(o+1))/2;i(0,c+2.25,on-.18,1.38,.08,.09,16775133);for(let l of[-.54,.54])i(l,c+2.25,on-.085,.07,.11,.12,8421241)}}function zp(e,t,n,i,s,r,a,o){let c=t-s/2,l=t+s/2,u=i-a/2,d=i+a/2,f=Math.max(c,Oe-hc),h=Math.min(l,Oe+hc),m=Math.max(u,Yt-on),x=Math.min(d,Yt);if(f>=h||m>=x)return e(t,n,i,s,r,a,o);c<f&&e((c+f)/2,n,i,f-c,r,a,o),h<l&&e((h+l)/2,n,i,l-h,r,a,o),u<m&&e((f+h)/2,n,(m+u)/2,h-f,r,m-u,o),x<d&&e((f+h)/2,n,(x+d)/2,h-f,r,d-x,o)}var q6,Un,Bf,Y6,ri,on,Rn,en,hc,Fp,ed,Op,Oe,Yt,nd=be(()=>{Bo();Cn();q6=[-6.2,-3.1,0,3.7,7.4,11.1,14.8],Un=e=>q6[e+2],Bf=e=>e<0?"B"+-e:e+1+"F",Y6=10,ri=2.55,on=4.75,Rn=1.36,en=2.72,hc=3.76,Fp=on,ed=[-2,-1,0,1,2,3],Op=new Map(ed.map(e=>{let t=e===-2?2:e===-1?6:7,n=e===-2?7:t,i=e===-2?10:t+1,s=t+n+i;return[e,{lower:t,upper:n,mid:i,total:s,rise:(Un(e+1)-Un(e))/s}]}));Oe=-3.56,Yt=34.8});function kp(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=350;let s=i.getContext("2d");s.fillStyle="#eae7dc",s.fillRect(0,0,1024,350),s.fillStyle="#643862",s.fillRect(0,0,1024,92),s.fillStyle="#fcf7ed",s.font="bold 30px sans-serif",s.fillText("\u570B\u7ACB\u81FA\u5357\u5BB6\u9F4A\u9AD8\u7D1A\u4E2D\u7B49\u5B78\u6821",70,46);for(let o=0;o<11;o++)s.fillRect(24+o*91,72,51,5);s.fillStyle="#76547e",s.font="bold 38px sans-serif",s.fillText("TIMELINE",19,315);for(let o=0;o<9;o++){let c=213+o*89,l=54+o%3*15;s.fillStyle=o%3?"#716f66":"#999486",s.fillRect(c,111,71,l),s.fillStyle="#766e66";for(let u=0;u<5+o%4;u++)s.fillRect(c,125+l+u*10,u===4?39:68,3)}let r=new rn(i);r.colorSpace=Ue;let a=new Mt(new Qe(3.33,1.14),new Ft({map:r}));a.rotation.y=Math.PI,a.position.set(-1.61,t+1.64,n-.119),e.add(a)}var Gp=be(()=>{Cn()});function Vp(e,t){e(-4.7,1.68,t+.12,9.98,3.36,.24,10920344);for(let i of[-7.41,-5.13])e(i,1.65,t-.05,.26,3.3,.34,9867142);for(let i=0;i<27;i++)e(-7.23+i*.074,1.49,t-.057,.075,2.94,.055,i%2?12101274:10061946);for(let i of[-7.25,-6.26,-5.27])e(i,1.5,t-.12,.082,3,.098,13947334);for(let i of[.08,1.13,2.06,2.97])e(-6.26,i,t-.12,2.05,.088,.105,13947334);e(-5.79,1.64,t-.19,.29,.42,.014,14936027),e(-4.17,2.14,t-.03,1.52,1.04,.065,8881532);for(let i of[-4.94,-4.17,-3.4])e(i,2.14,t-.081,.05,1.08,.058,13947334);for(let i of[1.61,2.67])e(-4.17,i,t-.081,1.6,.054,.058,13947334);e(-.24,2.38,t-.05,.83,.76,.08,6517888);for(let i of[-.64,-.24,.16])e(i,2.38,t-.11,.05,.82,.066,13947334);for(let i of[-2.02,-1.69])e(i,2.44,t-.11,.14,.14,.19,13023388);e(-1.84,1.61,t-.07,2.97,1.16,.13,8543813),e(-1.84,1.61,t-.15,2.84,1.03,.036,12626566);for(let i=0;i<7;i++){let s=-3.02+i*.39;e(s,1.62,t-.18,.36,.92,.012,i%2?15460051:13818327),e(s,1.96,t-.19,.31,.13,.01,i%3?11424076:6587767);for(let r=0;r<6;r++)e(s,1.31+r*.1,t-.19,.26,.018,.01,7895928)}for(let i of[-4.01,-3.34]){e(i,.16,t-.39,.65,.068,.63,8948876);for(let s of[-1,1])e(i+s*.27,.08,t-.39,.06,.16,.55,6909549);for(let s=0;s<6;s++)e(i,.2,t-.63+s*.092,.6,.014,.038,5396822)}}function Hp(e,t,n,i){let o=-5.56;e(-4.95,.008,38.87,10.46,.016,8.12,5658199);for(let u=0;u<20;u++)e(-4.95,.019,34.92+u*.41,10.46,.005,.012,7960951);for(let u=0;u<25;u++)e(-9.96+u*.41,.019,38.87,.012,.005,8.12,7960951);for(let u of[36.84,39.37,41.78])e(-3.22,3.17,u,1.25,.064,.13,16774364);e(-4.94,3.12,t-.24,10.63,.58,.49,11314843);for(let u of[o,.04,-9.9])e(u,1.7,t-.27,.49,3.4,.53,11314843),e(u,3.18,38.91,.43,.48,7.9,11314843);e(-7.84,.54,t-.14,4.5,1.08,.28,11314843),e(-2.74,.21,t-.14,5.61,.42,.28,11314843);for(let u of[.51,.79,1.11,1.35])e(-2.74,u,t-.14,5.61,.045,.052,6575222);for(let u=0;u<9;u++)e(-5.3+u*.64,.88,t-.14,.039,.93,.045,6575222);e(.17,.52,41.06,.29,1.04,3.82,11314843),e(-8.79,1.67,39.52,.19,3.34,6.22,11314843);let c=new Ft({color:11719897,transparent:!0,opacity:.24,roughness:.12,side:ni,depthWrite:!1}),l=new Qe(2.26,2.28);for(let u of[37.74,40.31]){let d=new Mt(l,c);d.rotation.y=Math.PI/2,d.position.set(-7.85,i+1.445,u),n.add(d),e(-8.65,1.44,u,.12,2.33,2.31,5599348);for(let f of[.28,2.61])e(-8.29,f,u,.85,.08,2.37,14539988);for(let f of[-1,1])e(-8.29,1.44,u+f*1.14,.85,2.32,.067,14539988);for(let f=0;f<10;f++)e(-8.24,.41+f%3*.031,u-.95+f*.21,.21,.18,.18,[5728589,10766402,14137186][f%3]);for(let f of[-1,1])e(-8.52,1.36,u+f*.46,.13,1.44,.63,3621707),e(-8.51,2.15,u+f*.46,.14,.18,.36,12105902);e(-7.89,1.44,u,.042,2.31,.041,14539988)}e(-8.79,1.67,36.11,.19,3.34,.62,11314843),e(-8.62,1.17,36.17,.15,.77,.75,14539988),e(-8.53,1.17,36.17,.05,.67,.65,7571081),e(-8.62,1.79,36.03,.15,.52,.36,14737104),e(-8.91,.76,35.89,.1,1.52,.1,10763832);for(let u of[.63,.76])e(-8.91,u,35.89,.18,.08,.18,9580082);for(let u=0;u<6;u++)e(-10.17-u*.84,.05,32.29,.064,.009,1.04,[13873990,10763336,13727825][u%3]);e(-9.02,.59,31.66,2.56,1.18,.17,11314843),e(-9.02,1.2,31.66,2.57,.062,.21,11314843),e(-8.5,.49,36.18,.21,.72,.2,10433588)}var Wp=be(()=>{Qu();Cn()});function Gr(e,t,n,i=0){e(t,i+.14,n,.29,.28,.27,9652021),e(t,i+.27,n,.34,.06,.32,11822156);for(let s=0;s<8;s++)e(t+.12*Math.cos(s*2.4),i+.36+s%3*.067,n+.11*Math.sin(s*2.4),.104,.13+s*.019,.09,s%2?4813891:7508299)}function Vr(e,t,n,i,s,r,a){e(t,r,n,i,.064,s,a);for(let o of[-1,1])for(let c of[-1,1])e(t+o*(i/2-.065),r/2,n+c*(s/2-.065),.039,r,.039,oe)}function kf(e,t,n,i){Vr(e,t,n,.44,.43,.435,11441780);for(let s of[-1,1])e(t+s*.19,.62,n+i*.2,.024,.52,.025,oe);e(t,.75,n+i*.2,.42,.21,.032,11968380)}function id(e){return e<=-49?.416:.076}function Xp(e,t){for(let c=0;c<121;c++){let l=c<40?.475:.48148148148148145,u=c<40?-68+(c+.5)*l:-49+(c-39.5)*l,d=id(u);e(u,d/2-.002,50.3,l,d-.004,5.76,12876892);for(let f=0;f<24;f++)e(u-l/2+f%2*l/2,d,47.54+f*.24,.009,.005,.233,12949630);if(c<40?c%3===0:(c-40)%3===0){let f=Math.min(3,(c<40?40:121)-c)*l;for(let h=0;h<=24;h++)e(u+(f-l)/2,d+.001,47.42+h*.24,f,.004,.009,12420457)}}e(-26.8,.064,53.5,33.6,.075,.64,Tn),e(-26.8,.06,55.34,33.6,.1,2.87,6378302),e(-26.8,.11,53.87,33.6,.18,.14,11840931);for(let c=6;c<40;c++){let l=-49.5+c;if(e(l,.105,53.5,.016,.008,.63,oe),c%4===0)for(let u=0;u<12;u++)e(l+u*.036,.109,53.52,.018,.008,.39,oe);for(let u=0;u<3;u++)e(l+u*.32,.22+c%4*.035,56.6,.36,.41,.64,u?4875582:6848071)}e(-54.8,.034,54.33,22.4,.072,2.3,12434096),e(-72.45,.033,55.5,12.9,.072,2.22,12434096),e(-79.63,.033,52.66,1.45,.072,7.88,12434096);function i(c,l,u,d,f){e(c,f/2,l,u,f,d,12434096),e(c,f+.025,l,u+.036,.05,d+.036,11973286),t(c,l,u,d)}e(-48.77,.05,50.39,.46,.06,5.97,12434096),e(-57.5,.211,53,17,.422,.4,Tn),e(-49.1,.211,50.13,.22,.422,5.52,Tn),t(-57.5,53.08,17,.18),t(-49.1,50.13,.2,5.52),i(-57.1,53.045,6.2,.22,1.08),e(-57.1,.56,52.55,6.2,.3,.77,5721151);for(let c=0;c<17;c++){let l=-60+c*.36;e(l,.91+c%3*.045,52.58,.39,.54,.68,c%2?5534524:4547381);for(let u=0;u<3;u++)e(l+.11*Math.sin(c+u),1.19+.12*Math.cos(c*u),52.73+.18*Math.cos(c+u),.14,.17,.13,u===1&&c%3===0?11757962:7508557)}t(-57.1,52.55,6.2,.77),e(-55.4,3.53,49.22,13,.32,5.48,Tn),e(-55.4,3.23,51.72,13,.51,.48,8748918);for(let c of[-49.28,-55.25,-61.42]){e(c,1.75,51.72,.51,3.5,.51,Tn),e(c,3.16,49.07,.51,.46,5.4,Tn);for(let l=1;l<6;l++)e(c,.54*l,51.72,.516,.013,.516,7959919);t(c,51.72,.51,.51)}for(let c of[-52.15,-58.25]){e(c,3.31,49.45,1.22,.085,.23,Te);for(let l of[0,.16])e(c,3.1,51.21+l,5.96,.085,.085,oe)}for(let c of[-53.22,-52.66]){for(let l of[.52,1.09])e(c,l,50.77,.54,.065,.45,7440009);for(let l of[-.23,.23])e(c+l,.8,50.77,.049,.57,.45,5465705);t(c,50.77,.54,.45)}Gr(e,-49.66,51.52,.416),Gr(e,-54.41,51.82,.416),i(-66.38,53.63,.24,1.2,.96),i(-71.44,54.21,10.36,.22,.31),e(-71.45,.26,53.45,10.34,.26,1.3,5785657);for(let c=0;c<36;c++){let l=-76.44+c*.286;for(let u=0;u<3;u++)e(l,.49+Math.sin(c+u)*.052,53.07+u*.354,.35,.35,.39,[4612163,5466952,6849097][(c+u)%3])}t(-71.45,53.45,10.34,1.3),i(-57.39,55.41,17.1,.19,.42);for(let c=0;c<46;c++)e(-49.04-c*.37,1.22,55.42,.245,1.6,.39,Tn);e(-57.39,.18,55.19,17.1,.038,.04,oe),e(-57.39,.249,55.19,17.1,.034,.037,oe),i(-65.89,56.13,.2,1.6,.92),i(-72.2,56.86,12.7,.22,.4),e(-54.8,.065,56.58,22.4,.12,1.93,6378302);for(let c=0;c<22;c++)e(-65.4+c*.68,.38,56.15,.74,.62,.86,5531978);for(let c=0;c<=28;c++)e(-48.56+c*.176,.99,55.39,.056,1.98,.083,3422525);t(-46.1,55.39,4.96,.09),e(-46.1,1.96,55.39,4.96,.085,.09,3422525),e(-46.1,1.4,55.32,1.74,.22,.038,15449669);for(let c=0;c<7;c++){let l=-17.5-6.55*c;e(l,1.78,46.12,.69,3.56,.85,10262928);for(let d=1;d<7;d++)e(l,.5*d,46.12,.694,.014,.854,8420985);t(l,46.12,.69,.85),e(l-3.275,3.42,45.38,6.55,.39,2.36,Tn);let u=l-3.275;e(u,1.64,44.47,6.55,3.28,.37,Tn),e(u,1.95,44.68,5.82,2.12,.05,6517888);for(let d=0;d<=6;d++)e(u-2.91+d*.97,1.95,44.734,.06,2.18,.066,Te);for(let d of[.86,2.37,3.03])e(u,d,44.735,5.87,.074,.085,Te);if(c===0||c===3||c===5){e(u,1.21,44.8,1.91,2.33,.13,5398106);for(let d=-1;d<=1;d++)e(u+d*.94,1.21,44.89,.066,2.39,.07,Te);for(let d of[-1,1])e(u+d*.1,1.09,44.97,.039,.35,.047,oe)}}let s=new fe(1,1,1,24).rotateX(Math.PI/2);for(let[c,l,u]of[[-20,44.98,2.27],[-30,45.15,.12],[-33.2,45.14,.99],[-34.42,45.14,.99],[-41,45.12,.14],[-42.4,45.12,.14],[-51,45.12,.14],[-52.4,45.12,.14]]){e(c,u+.47,l,1.16,.88,.57,Te),e(c-.1,u+.46,l+.294,.366,.366,.023,oe,s);for(let d=-7;d<=7;d++)e(c-.1,u+.46+d*.046,l+.312,.752,.011,.018,Te);e(c-.1,u+.46,l+.331,.082,.082,.024,Te,s),e(c+.47,u+.68,l+.293,.104,.052,.029,6323351),e(c+.55,u+.91,l-.12,.047,1.02,.049,Te);for(let d of[-1,1])e(c+d*.4,u,l,.075,.094,.77,oe);u<1.8&&t(c,l,1.18,.78)}e(-29,1.12,45.67,.84,2.18,.57,12369336);for(let c=0;c<4;c++)e(-28.62+c*.11,1.02,46.01,.041,1.85,.045,c%2?oe:9982021);let r=new fe(1,1,1,20).rotateZ(Math.PI/2),a=new ys(1,16,10);for(let c of[-18.5,-19.5,-22,-23,-29.8]){let l=c===-29.8?11743283:c===-22?Te:4277059;for(let u of[46.76,47.94])e(c,.32,u,.154,.241,.241,2368551,r),e(c,.32,u,.166,.148,.148,oe,r);e(c,.41,47.34,.43,.105,1.34,oe),e(c,.61,46.98,.305,.244,.59,l,a),e(c,.81,47.01,.282,.116,.47,3420729,a),e(c,.77,47.8,.247,.411,.18,l,a),e(c,1.12,47.88,.73,.065,.08,oe),e(c,1.1,47.9,.24,.146,.156,l,a),e(c,1.11,48.028,.162,.079,.044,Te,a);for(let u of[-1,1])e(c+u*.32,1.23,47.91,.022,.24,.022,oe),e(c+u*.32,1.35,47.91,.091,.047,.039,oe,a);t(c,47.34,.62,1.7)}let o=new Vn(.33,.024,6,24).rotateY(Math.PI/2);for(let c of[-50,-50.71]){for(let l of[46.84,47.95]){e(c,.43,l,1,1,1,3356213,o);for(let u=0;u<6;u++)e(c,.43,l,.009,.648,.009,oe)[0].makeRotationX(u*Math.PI/6).scale(new k(.009,.648,.009)).setPosition(c,.43,l)}for(let[l,u,d,f]of[[47.14,.43,0,.6],[47.02,.68,-.94,.62],[47.41,.89,0,.64],[47.3,.69,1.22,.63],[47.58,.66,-.91,.61],[47.83,.78,1.24,.75]])e(c,u,l,.035,.035,f,4805462)[0].makeRotationX(d).scale(new k(.035,.035,f)).setPosition(c,u,l);e(c,1.135,47.71,.56,.038,.04,oe),e(c,.99,47.2,.187,.064,.21,oe),t(c,47.4,.58,1.86)}}function qp(e){e(-10.19,1.7,37.69,.22,3.4,5.92,Tn),e(-10.05,1.67,37.52,.06,.95,2.67,14538175),e(-10,1.67,37.52,.052,.85,2.56,10041674);for(let t=0;t<3;t++)e(-9.967,1.48+t*.17,37.52,.012,.033,2.13,15391679);for(let t of[-8.71,-6.66]){Vr(e,t,39.49,.86,1.41,.77,9848658);for(let n of[-.36,.36])e(t+n,.31,39.49,.045,.05,1.31,8799052);kf(e,t,38.52,-1)}for(let t of[-8.02,-7.42])Vr(e,t,39.49,.51,1.36,.42,4802377);Vr(e,-9.6,38.45,.57,.99,.22,Zi);for(let t of[-9.83,-9.37])e(t,.54,38.92,.044,.72,.04,oe);e(-9.6,.9,38.92,.5,.044,.04,oe);for(let t of[-9.8,-9.4])for(let n of[38.06,38.84])e(t,.085,n,.08,.17,.15,3683895);for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=-9.73+n*.45,s=.4+t*.48;e(i,s,43.59,.444,.469,.08,8947586);for(let r=0;r<3;r++)e(i,s+.08+r*.034,43.54,.11,.012,.016,oe)}e(-9.93,.88,39.55,.25,1.76,.7,Te);for(let t of[-.16,.16])e(-9.79,1.57,39.55+t,.045,.12,.12,10501697)}function Yp(e){for(let[r,a,o]of[[-20.14,-15.3,31.55],[-15.3,-10.304,29.77]]){let c=(r+a)/2,l=39.16-o;e(c,-.098,o+l/2,a-r,.244,l,5790561),e(c,3.39,o+l/2,a-r,.12,l,11183515)}for(let[r,a]of[[-19.98,31.65],[-15.3,29.94],[-10.51,29.94]])e(r,1.67,a,.38,3.34,.37,11183515),e(r,3.1,(39.08+a)/2,.44,.48,39.08-a,Tn);function i(r,a,o,c=!1){let l=(d,f,h,m,x,g)=>c?e(r,f,a+d,x,m,h,g):e(r+d,f,a,h,m,x,g);l(0,.29,o,.58,.15,Tn);for(let d of[.65,.86,1.08])l(0,d,o,.05,.05,5524576);let u=Math.ceil(o/1.05);for(let d=0;d<=u;d++)l(o*(d/u-.5),.83,.046,.62,.05,5524576)}i(-17.72,31.65,4.84),i(-15.3,30.78,1.74,!0),i(-12.802,29.91,4.996);for(let r of[-17.64,-12.94])e(r,3.28,34.88,1.22,.065,.16,16774879),e(r,3.28,r<-15.3?32.38:31.69,1.22,.065,.16,16774879);for(let r=0;r<6;r++)for(let a of[-1,1])for(let o=0;o<14;o++){let c=(o+.5)/14;e(-15.04+(r+c)*.72,.93+a*(c-.5)*.64,29.97,.056,.047,.033,5524576)}e(-15.2,.033,35.66,9.77,.017,.36,12235684);for(let r=0;r<24;r++)e(-19.9+r*.4,.027,r<12?35.28:34.44,.009,.005,r<12?7.38:9.06,7829368);for(let r=0;r<23;r++)e(r<4?-12.81:-15.2,.027,30.04+r*.4,r<4?4.94:9.77,.005,.009,7829368);e(-15,1.67,39.09,10.48,3.34,.14,11183515),e(-15,.075,38.99,10.48,.15,.07,oe),e(-12.49,2.41,38.995,5.1,.79,.055,6386033);for(let r=0;r<9;r++)e(-15+r*.625,2.41,38.95,.044,.84,.05,Te);for(let r of[2.01,2.82])e(-12.5,r,38.95,5.06,.05,.05,Te);for(let r=1;r<=4;r++)e(-15,.49*r,39.01,10.43,.011,.017,8419438);e(-11.4,.25,38.41,.12,.5,.12,oe);for(let r=-7;r<=7;r++)e(-11.4,.56,38.41+r*.04,2*Math.sqrt(.31**2-(r*.04)**2),.042,.041,13479041);e(-20.03,1.67,36.73,.21,3.34,4.86,11183515),e(-19.89,1.69,36.69,.068,1.55,4.21,6056298);for(let r=0;r<=6;r++)e(-19.84,1.69,34.62+r*.69,.06,1.57,.053,Zi);for(let r of[-14.34,-13.91,-13.49,-11.67,-11.21,-10.77,-9.35,-8.93,-8.51,-8.09,-7.68])Gr(e,r,30.18);for(let r of[-9.87,-12.34]){for(let a=-8;a<=8;a++)e(r,.76,31.35+a*.065,2*Math.sqrt(.556**2-(a*.065)**2),.048,.066,5796207);e(r,.38,31.35,.094,.76,.094,oe),e(r,.047,31.35,.54,.07,.54,oe);for(let a of[-1,1])kf(e,r,31.35+a*.73,a)}Vr(e,-17.53,32.36,1.35,.8,.75,13746834);let s=(r,a,o,c,l,u,d)=>e(o,a,r,u,l,c,d);for(let r of[-1,1])kf(s,32.32,-17.53+r*1.07,r);for(let r of[30.4,30.87,31.34])Gr(e,-14.99,r);e(-19.69,.62,31.42,.92,1.24,.17,Tn),e(-19.68,.26,31.81,.84,.52,.1,Tn);for(let r of[-20.04,-19.32])e(r,.26,31.63,.11,.52,.39,Tn);for(let r of[-19.91,-19.69,-19.47])Gr(e,r,31.64,.3);e(-19.97,.72,31.92,.033,1.4,.033,10505027),e(-8.78,.48,35.09,1.66,.96,.49,11183515),e(-8.78,.98,35.09,1.76,.07,.55,Zi);for(let r of[-9.59,-7.97])e(r,1.97,35.09,.061,2,.47,Zi);for(let r of[1.52,2.15,2.91])e(-8.78,r,35.09,1.68,.053,.46,Zi);for(let r=0;r<5;r++)e(-9.37+r*.29,1.1,35.16,.23,.15,.22,[Te,Zi,oe][r%3]);e(-7.88,1.77,35.23,.16,.39,.14,11090733);for(let r=0;r<4;r++)e(-7.88,1.64+r*.09,35.23,.19,.035,.17,7219496);e(-9.7,.55,35.1,.17,1.1,.67,11183515),e(-8.66,.77,35.35,.52,.16,.03,Te),e(-8.66,.77,35.37,.23,.05,.018,4489808),e(-9.26,.55,38.52,.61,1.1,.66,Te),e(-9.26,1.14,38.52,.66,.11,.66,oe),e(-9.26,1.24,38.52,.56,.08,.5,Te);for(let r=0;r<3;r++)e(-9.26,.34+r*.22,38.18,.52,.015,.04,oe);for(let r of[-10.69,-12.14]){e(r,.23,38.45,.76,.46,.81,13018998),e(r,.57,38.77,.77,.5,.17,14796184);for(let a of[-1,1])e(r+a*.34,.51,38.44,.094,.24,.67,14796184)}for(let r of[-10.17,-9.84])for(let a of[38.26,38.68])e(r,.38,a,.031,.68,.031,oe);for(let r of[.15,.64])e(-10,r,38.47,.41,.036,.48,oe);Vr(e,-15.04,36.99,1.63,.86,.76,6717294);for(let r of[-15.51,-14.57])kf(e,r,37.77,1),Gr(e,r,37,.8);for(let r=0;r<6;r++){let a=34.98+r*.68;e(-19.72,.48,a,.38,.96,.65,Zi),e(-19.72,1.62,a,.35,1.32,.62,5661794);for(let o of[-1,1])e(-19.51,1.61,a+o*.31,.055,1.37,.045,Zi);e(-19.51,2.28,a,.06,.084,.68,Zi),e(-19.48,1.24,a+.22,.045,.19,.038,Te)}e(-18.83,.35,36.35,.51,.7,1.56,Zi);for(let r=0;r<12;r++){e(-18.51-r*.035,.74+r*.039,36.35,.047,.05,1.72,Zi);for(let a of[35.84,36.35,36.86])e(-18.48-r*.035,.76+r*.039,a,.046,.04,.47,r%4?Te:11182489)}e(-18.81,1.19,36.35,.46,.06,1.79,Zi)}function Zp(e){let{west:t,east:n,front:i,back:s}=ur,r=n-t,a=s-i,o=(t+n)/2,c=(i+s)/2,l=11183515,u=9851698,d=12883303,f=5521976;for(let x of[t+.09,n-.09])e(x,1.66,c,.18,3.32,a,l);e(o,3.34,c,r,.15,a,14144713),e(o,.015,c,r,.03,a,11840160);let h=(x,g,_,T,A,p=0,M=.18)=>e(x,g,i+p,_,T,M,A),m=(x,g)=>{let _=(x+g)/2;h(_,1.66,g-x,3.32,l,.09),h(_,.065,g-x,.13,7367009,-.014,.032);for(let T of[.67,1.34,2.01,2.68])h(_,T,g-x,.012,8551796,-.005,.012)};m(t,-6.53),m(-5.35,-4.55),m(-3.44,n);for(let[x,g]of[[-6.53,-5.35],[-4.55,-3.44]]){let _=(x+g)/2,T=g-x;h(_,2.87,T,.9,l,.09);for(let A of[x+.045,g-.045])h(A,1.22,.09,2.44,d,.055,.24);h(_,2.41,T,.1,d,.055,.24),h(_,1.18,T-.18,2.36,u,.14,.058),h(_,1.68,T-.37,1.04,6517888,.104,.026);for(let A of[.17,1.07,2.24])h(_,A,T-.26,.065,d,.093,.034);h(g-.21,1.04,.047,.31,14006407,.042,.09),h(g+.17,2.31,.28,.135,f,-.025,.05)}h(-4.95,1.52,.62,1.19,6315618,-.044,.085),h(-4.95,1.52,.55,1.1,13095621,-.092,.022);for(let x=0;x<10;x++)h(-4.95,1.92-x*.084,.43,.016,7962240,-.106,.01);h(-4.95,.77,.44,.16,11072205,-.063,.09),h(-1.61,1.64,3.33,1.14,Te,-.042,.078),h(-1.61,2.08,3.33,.27,6441306,-.088,.035);for(let x=0;x<8;x++){let g=-3.05+x*.41;h(g,1.72,.22,.33,x%2?9668992:7892581,-.09,.035);for(let _=0;_<4;_++)h(g,1.44-_*.068,.28,.021,oe,-.09,.03)}for(let x=0;x<4;x++){let g=-9.27+x*.68;h(g,1.69,.53,.98,x%2?14408651:13029320,-.09,.032),h(g,2.04,.42,.071,x%2?11095105:5326946,-.113,.015);for(let _=0;_<7;_++)h(g,1.36+_*.084,.39,.016,oe,-.114,.014)}for(let x of[-8.3,-5.03,-1.73])e(x,3.15,37.22,1.18,.06,.14,16775390);for(let x=0;x<3;x++)e(-6.52,3.02,i-.27-x*.086,6.17,.058,.058,oe);h(-7.86,2.83,1.21,.42,Te,-.06,.06);for(let x=0;x<4;x++)e(-8.93,.24+x*.176,38.24,.04,.025,.51,oe);e(-9.23,1.19,38.22,.58,.18,.58,5263440),e(-9.25,1.32,38.22,.49,.08,.45,11053739),e(-9.28,.43,i-.29,.86,.86,.56,u),e(-9.28,.88,i-.29,.86,.04,.56,Te);for(let x=0;x<2;x++){let g=-2.9+x*1.85;h(g,2.57,.14,.19,oe,-.115,.23),h(g,2.5,.12,.04,Te,-.15,.17)}e(-7.82,.86,i-.34,2.14,.075,.62,8797745),e(-7.82,.54,i-.51,2.04,.57,.07,u);for(let x of[-8.82,-6.82])e(x,.42,i-.36,.08,.84,.51,u);for(let x=0;x<4;x++)e(-8.38+x*.36,.99,i-.34,.27,.18,.24,x%2?Te:d)}function jp(e,t,n){let i=n-t;for(let r=0;r<5;r++){let a=t+(r+.5)*i/5;e(a,2.92,33.33,1.32,.08,.12,16775393),e(a,2.87,33.33,1.18,.03,.074,16777196)}for(let r=0;r<66;r++)e(17+r*.34,.036,33.32,.009,.005,2.58,8947330);for(let r=0;r<8;r++)e(28,.036,32.11+r*.34,22.25,.005,.009,8947330);for(let r of[19,25.65,29.4,33.57,38.05]){e(r,.038,33.29,.29,.012,2.54,12563877);for(let a=0;a<3;a++)Gr(e,r+.67+a*.38,34.37,.034)}for(let r of[19.38,20.01])e(r,.41,32.41,.58,.77,.54,Te),e(r,.81,32.41,.63,.055,.57,15657438),e(r,.84,32.41,.51,.018,.43,8879477),e(r,.72,32.693,.22,.033,.038,oe);let s=i/Math.round(i/4.9);for(let r of[t+1.35*s,t+3.42*s]){e(r,.81,32.45,1.88,.13,.62,Tn),e(r,.9,32.46,1.69,.05,.44,4671299),e(r,1.08,32.18,1.88,.6,.12,Tn),e(r,.92,32.74,1.88,.19,.085,Tn);for(let a of[-1,1])e(r+a*.89,.68,32.47,.095,1.36,.65,Tn),e(r+a*.44,1.16,32.34,.043,.047,.25,oe),e(r+a*.44,1.12,32.46,.045,.102,.044,oe),e(r+a*.44,1.22,32.29,.13,.035,.035,oe),e(r+a*.44,1.19,32.29,.03,.078,.03,oe);e(r,.23,32.44,.081,.46,.52,Tn),e(r+.39,.18,32.43,.32,.32,.3,10239267),Vr(e,r+1.44,32.45,.83,.53,.69,oe);for(let a=0;a<3;a++)e(r+1.19+a*.18,.85,32.46,.12,.26,.14,[Te,3378313,10900306][a])}}function Jp(e,t,n,i,s){let c=s+2.24,l=t*3.7,u=[n,-59.48,-51.08,-48.81,-43.39,-38.22,-33.3,i],d=i-n,f=(n+i)/2;e(f,l-.18,s+1.25,d,.37,2.51,10262928),e(f,l+3.54,s+1.25,d,.32,2.51,12434096);for(let h of u){e(h,l+1.68,c-.19,.49,3.37,.69,10262928),e(h,l+3.18,s+1.09,.49,.41,2.17,10262928);for(let m=1;m<5;m++)e(h,l+m*.704,c-.19,.495,.012,.696,7564901)}for(let h=1;h<u.length;h++){let m=u[h-1]+.245,x=u[h]-.245,g=(m+x)/2,_=x-m,T=t<4&&(h===2||h===3||h===5||t>=2&&h===4);if(t===1&&h===4){e(g,l+.44,s+.16,_,.88,.32,10262928),e(g,l+1.91,s+.09,_,2.06,.17,12041651);for(let S=0;S<=6;S++)e(m+_*S/6,l+1.91,s+.2,.053,2.07,.08,oe);e(g,l+3.15,s+.19,_,.43,.39,10262928),e(g,l+3.36,s+1.21,_,.06,1.63,Te),e(g,l-.14,c,_,.64,.34,10262928);for(let S=0;S<4;S++)e(g,l+.39+S*.232,c,_,.036,.044,9868974);for(let S=0;S<=5;S++)e(m+_*S/5,l+.63,c,.044,.92,.049,9868974);for(let S of[-1,1]){let y=g+S*(_/2-.79);e(y,l+.48,c-.49,.88,.73,.54,15262932),e(y-.095,l+.44,c-.209,.59,.52,.03,oe);for(let v=0;v<=13;v++)e(y-.38+v*.044,l+.44,c-.184,.013,.52,.022,Te);for(let v=0;v<4;v++)e(y-.095,l+.2+v*.16,c-.18,.59,.013,.02,Te);for(let v of[-.3,.3])e(y+v,l+.07,c-.49,.08,.14,.59,oe);e(g+S*1.03,l+3.3,s+1.16,.74,.056,.16,12434096),e(g+S*1.03,l+3.265,s+1.16,.66,.024,.084,Te)}e(m+.29,l+1.47,s+.46,.082,2.68,.084,Te),e(m+.29,l+.18,s+1.02,.082,.082,1.2,Te);continue}e(g,l+1.72,s+.048,_,2.11,.096,6517888);for(let p=0;p<=6;p++)e(m+_*p/6,l+1.72,s+.125,.057,2.12,.059,Te);for(let p of[.68,2.07,2.77])e(g,l+p,s+.13,_,.061,.057,Te);if(e(g,l+3.32,s+1.32,1.27,.062,.19,16315868),T){let p=Math.round(_/.257);for(let M=0;M<=p;M++)e(m+_*M/p,l+1.68,c,.089,3.36,.164,12434096);for(let M=0;M<=13;M++)e(g,l+M*3.36/13,c,_,.09,.164,12434096);continue}e(g,l+.092,c,_,.182,.23,10262928);for(let p of[.38,.64,.9,1.14])e(g,l+p,c,_,.044,.045,6641547);let A=Math.ceil(_/1.26);for(let p=0;p<=A;p++)e(m+p*_/A,l+.65,c,.058,1.02,.059,6641547);if(t===2&&h>=4)for(let p=0;p<Math.floor(_/.15);p++)e(m+.09+p*.15,l+2.33,c,.028,2.01,.21,11646651);if(h>=5&&t<4){e(m+1.09,l+2.35,s+.47,.92,.66,.57,Te);for(let p=0;p<9;p++)e(m+1.06,l+2.12+p*.057,s+.77,.7,.019,.029,oe);for(let p of[-1,1])e(m+1.09+p*.32,l+1.98,s+.45,.052,.072,.83,oe)}}}var Tn,oe,Zi,Te,sd,ur,rd=be(()=>{Cn();Tn=11183515,oe=5198419,Zi=9985593,Te=14867920;sd=40.55;ur={west:-9.78,east:.38,front:39.16,back:44.2}});function $p(e,t){let n=od,i=Yt,s=5.4;e(n,.13,i,s,.26,.92,2631467);for(let o=0;o<8;o++)e(n,.266,i-.4025+o*.115,s,.012,.109,o%2?5328199:4604736);for(let o=-2;o<=2;o++){let c=n+o*.988;for(let l of[-.25,.25]){e(c+l,.27,i,.14,.018,.22,9868696);for(let u of[-.08,.08])e(c+l,.286,i+u,.024,.018,.024,5723730)}}t(n,i,s,.92);for(let o=0;o<3;o++)e(n,.04+.083*o,i+.461,s,.012,.01,1645345);let r=(s-.46)/5,a=9537460;for(let o=0;o<5;o++){let c=n+(o-2)*r;e(c,.334,i,.63,.1,.47,14859887),e(c,1.56,i-.2,r-.05,1.49,.055,8813740);for(let l of[-1,1])e(c+l*.25,.51,i,.045,.38,.045,7828323)}for(let o=0;o<=5;o++){let c=n+(o-2.5)*r;e(c,1.98,i-.32,.05,3.46,.05,a),e(c,1.53,i+.19,.052,1.58,.05,a);for(let l of[.67,2.29,3.49])e(c,l,i-.065,.05,.05,.57,a)}e(n,2.94,i,.075,1.52,.075,6641547);for(let o of[.67,2.29,3.49])e(n,o,i-.32,s-.4,.052,.052,a);for(let o=0;o<61;o++)e(n+(o-30)*.081,2.06,i-.34,.008,2.79,.009,a);for(let o=0;o<33;o++)e(n,.74+o*.083,i-.34,s-.46,.008,.009,a);e(n,1.52,i+.21,s-.42,1.55,.046,2650456);for(let o of[.74,2.31])e(n,o,i+.24,s-.32,.052,.062,6641547);for(let o=-2;o<=2;o++)e(n+o*1.11,1.52,i+.24,.025,1.56,.04,11178602);for(let o=0;o<4;o++){let c=n+[-1.52,-.34,.48,1.41][o],l=[1.62,1.23,1.28,1.52][o];e(c,l,i+.255,.52,.72,.012,o===1?15257249:14869469);for(let u=0;u<4;u++)e(c,l+.2-u*.092,i+.27,.35,.013,.008,8816770)}}function Kp(e,t,n,i){if(Mp(i,e,t,Ye))return!0;if(i===1&&e<pn&&t>sd-.3||i===2&&e>=ur.west-.2&&e<=ur.east+.2&&t>=ur.front-.2||e<pn&&t>=(i>=3?uc-.83:Ri-.4)||i===4&&e<-7.61&&t>35.57||i===3&&(e<pn&&t>=Ye-.32||e<-6.73&&e>-8&&t>37.63&&t<38.36||e<-7.42&&e>-9.7&&t>35.75&&t<38.4||e>-4.9&&e<-3.6&&t>Ye-1.02||e>=pn&&e<.7&&t>Ye-.32))return!1;if(e>-9.12&&e<pn-.62&&t>Yt+.32&&t<47.8||e>-9.12&&e<(i===4?13.14:14.72)&&t>xi+.34&&t<Ye-.34)return!0;if(i===4){let s=t-Ve;return e>11.74&&e<13.14&&s>-3.83&&s<2.56||e>12&&e<14.81&&s>-3.83&&s<-3.21||e>14.12&&e<14.81&&s>-3.83&&s<2.47?!0:e<-9.05&&e>-69?Math.abs(t-n.west.aisle)<.39:e>-9.12&&e<-8.02&&t>32.63&&t<35.97}if(t>30.56&&e>-9.12&&e<-7.98&&t<47.6)return!0;if(i===3&&e<12.59&&e>Fn&&t>36.16&&t<37.04)return!1;if(e>Fn+.39&&e<14.72&&t>32.5&&t<Ye-.36)return!0;if(e<=-69||e>=40)return!1;if(i===2){let{north:s,bay:r,right:a}=n.west,o=e-(a-6*r);if((o>-r+.8&&o<-1.63||e>-23.56&&e<-22.4)&&t>=s+.395&&t<s+1.5)return!0;if(o>.22&&o<3.6&&t<s+1.23||o>1.74&&o<7.4&&t>s+1.86||o>-1.63&&o<.22&&t<s+1.24||e<-18.54&&e>-19.9&&t>35.29&&t<37.42||Math.abs(e+15.04)<.9&&t>37.31)return!1;if(e>-19.72&&e<-8.12&&t>(e<-15.2?32.98:32.53)&&t<37.98||e>-14.92&&e<-8.12&&t>30.56&&t<=32.53)return!0}return e<-10.6?Math.abs(t-n.west.aisle)<.44:e<-7.95?t>32.56&&t<33.5:e<Fn+.39?!1:e<16.8?t>32.74&&t<34.12:Math.abs(t-n.east.aisle)<.44}function Qp(e,t,n){for(let o=1;o<=4;o++){let l=function(f,h,m,x,g,_,T){e(f,c+h,m,x,g,_,T)},c=o*3.7,u=o===1?sd:$6(o),d=t.west.right;if(l((d+pn)/2,-.12,(Yt+u)/2,pn-d,.24,u-Yt,10262928),l((d-7.68)/2,-.12,(33.94+Yt)/2,-7.68-d,.24,Yt-33.94,10262928),l(14.1,-.11,(31.57+Ye)/2,5.4,.22,Ye-31.57,4802896),o===3?K6(l):l(pn,3.02,Ve,.55,.72,Ts+1.76,10262928),o===4){Hp(l,uc,n,c),l(-3.56,3.35,37.04,8.18,.24,4.41,10262928);for(let f of[-6.55,-2.02])l(f,3.18,37.1,.18,.105,1.34,16775913);l(pn,3.12,Ve,.62,.69,6.06,10262928);for(let f of[xi,Ye])l(.38,1.5,f+(f<Ve?-.68:.64),.55,3,.48,10262928),l(.13,.51,f+(f<Ve?-.92:.92),.33,1.02,1.84,10262928)}{for(let f of[Yt,Ye+.46])l(Ci,-.15,f,oi,.26,.12,5720684);for(let f=0;f<=20;f++)l(pn+oi*f/20,-.155,(Yt+Ye+.46)/2,.059,.16,Ye+.46-Yt,5720684);for(let f=0;f<4;f++)l(Ci,-.195,xi+.25+f*.59,oi,.19,.08,5720684),l(Ci,-.105,Yt+.22+f*.45,oi,.065,.038,8881049);for(let f=1;f<5;f++)l(pn+oi*f/5,-.31,Ve,.15,.16,.15,14867130)}if(o===1){for(let f of[Yt+.06,xi,Ye])l(Ci,-.33,f,oi,.24,.066,5720684),l(Ci,-.46,f,oi,.034,.21,5720684);for(let f=0;f<=9;f++){let h=Gf(f);l(h,-.32,Ve-.73,.11,.24,4.49,5720684),l(h,-.45,Ve-.73,.22,.028,4.49,5720684)}}if(l(Ci,-.09,Ve,oi+.08,.18,Ts+.13,11774617),l(Ci,-.19,Ve,oi,.03,Ts,4274e3),o<=3){let f=(xi+Yt)/2;l(.21,.276,f,.26,.552,xi-Yt,10262928),l(.17,.565,f,.29,.037,xi-Yt,12828854),l(.25,1.56,Yt-.2,.35,3.12,.36,10262928),l(.34,1.53,Ye+.17,.36,3.06,.34,10262928);for(let h=0;h<4;h++)l(.21,.58+h*.18,f,.042,.042,1.93,9536179);for(let h of[Yt+.08,f,xi-.08])l(.21,.82,h,.05,.68,.05,9536179);o===2&&(Zp(l),kp(n,c,ur.front));for(let h of[xi,Ye]){let m=h===Ye,x=m?-.075:.075;for(let g=0;g<5;g++)l(Ci,.22+g*.225,h,oi,.028,.036,9536179);for(let g=0;g<=9;g++)l(Gf(g),.56,h,.038,1.12,.041,9536179);l(Ci,.78,h+x,oi,.036,.038,11646651);for(let g=0;g<=9;g++)l(Gf(g),.76,h+x/2,.045,.05,.17,11646651);if(m)for(let g=0;g<36;g++)l(Ci,.05+g*.019,h+.035,oi,.016,.025,12166857)}for(let h of[pn,Fn])l(h,.012,Ve,.115,.024,Ts,15053881),l(h+.1,.009,Ve,.075,.018,Ts,4539728)}else{for(let f of[xi,Ye]){for(let m=0;m<=9;m++)l(Gf(m),.56,f,.052,1.12,.052,10062522);for(let m of[.12,.43,.76,1.1])l(Ci,m,f,oi,.046,.05,10984136);for(let m=0;m<27;m++)l(Ci,.14+m*.023,f,oi,.016,.02,10063030);l(Ci,.78,f+(f===xi?.07:-.07),oi,.044,.046,11646651);let h=f===xi?-1:1;l(11.46,.52,f+h*.89,.18,1.04,1.8,10262928),h>0&&l(12.58,.52,Ve+2.94,2.26,1.04,.18,10262928),l(-.96,.51,f,2.68,1.02,.15,10262928)}l(pn,.012,Ve,.12,.024,Ts,15053881),l(12.57,-.11,(Ye+Ve+3)/2,2.34,.22,Ve+3-Ye,10262928),t_(l,10262928),l((d+pn)/2,3.49,(Yt+u)/2,pn-d,.27,u-Yt,10262928)}for(let f of[-9.79,-7.67]){if(o===4)continue;if(f===-7.67&&o===2){for(let x=0;x<5;x++)l(f,.26+x*.22,Yt-2.52,.068,.048,4.94,9536179);for(let x=0;x<5;x++)l(f,.59,Yt-4.95+x*1.2,.064,1.18,.062,9536179);continue}if(f===-7.67){for(let x=0;x<5;x++)l(f,.26+x*.22,(32.55+Yt)/2,.068,.048,Yt-32.55,9536179);for(let x=0;32.58+x*1.15<Yt;x++)l(f,.59,32.58+x*1.15,.064,1.18,.062,9536179);continue}if(o===1||o===2)continue;let h=34.37,m=o===2||o===3?ur.front:u-.14;for(let x=0;x<5;x++)l(f,.26+x*.22,(h+m)/2,.068,.048,m-h,9536179);for(let x=h;x<m;x+=1.16)l(f,.59,x,.064,1.18,.062,9536179)}if(o===2){for(let f=0;f<15;f++)l(-4.62,.007,34.86+f*.29,9.75,.012,.009,7236973);for(let f=0;f<33;f++)l(-9.46+f*.29,.007,37.02,.009,.012,4.28,7236973);l(-4.64,3.33,37,9.62,.22,4.46,13946820);for(let f of[-7.87,-4.31,-.14])l(f,3.07,37,.36,.47,4.36,10262928);l(-7.91,1.71,35.13,.11,3.36,.11,9647412),l(-7.91,3.11,36.88,.11,.11,3.52,9647412)}if(o===1){l(-4.8,.22,u-.08,10.26,.44,.16,10262928);for(let f of[.53,.8,1.08])l(-4.8,f,u-.08,10.26,.045,.052,5720684);for(let f=0;f<=9;f++)l(-9.83+f*1.12,.76,u-.08,.052,.67,.055,5720684);for(let f of[-6.65,-.06])l(f,-.26,(u+Ri)/2,.48,.52,Ri-u,10262928);l(-4.85,-.25,u,10.45,.5,.46,10262928);for(let f=0;f<4;f++)l(-4.9,.06+f*.044,Ri-.26,10.4,.032,.04,5327945)}if(l((d-7.3)/2,-.095,31.92,-7.3-d,.19,4.04,5790561),o!==2){let f=d,h=-7.32,m=(f+h)/2;l(m,.27,29.99,h-f,.54,.2,10262928),l(m,.54,29.99,h-f,.05,.25,14209730);for(let x=0;x<4;x++)l(m,.71+.17*x,29.99,h-f,.046,.055,9536179);for(let x=0;x<=3;x++)l(f+x*(h-f)/3,.89,29.99,.06,.71,.06,9536179);l(f,.27,30.82,.18,.54,1.72,10262928);for(let x=0;x<4;x++)l(f,.71+.17*x,30.82,.055,.046,1.72,9536179);l(f,.89,31.65,.06,.71,.06,9536179)}if(o===2){l(-9.07,3.34,31.92,3.35,.24,4.12,10262928),l(-9.07,.29,29.91,3.35,.58,.15,10262928);for(let f=0;f<3;f++)l(-9.07,.68+f*.21,29.91,3.35,.05,.05,5787989);l(-9.07,3.07,32.1,3.35,.38,.33,10262928)}if(o===1&&qp(l),o===2&&Yp(l),o===3&&jp(l,16.8,t.east.right),o<4){if(Q6(l,o),o===1){l(15.52,1.18,37.06,.15,2.36,.69,7367009),l(15.54,1.16,35.68,.08,1.69,1.67,11836843);for(let f=0;f<4;f++)for(let h=0;h<4;h++)l(15.47,.56+h*.39,35.11+f*.39,.05,.31,.3,(f+h)%2?15129293:11103894)}else if(o===2){l(13.6,.006,37.94,4.37,.012,2.42,8947584);for(let f=-5;f<=5;f++)l(15.13+f*.06,.73,37.54,.061,.047,2*Math.sqrt(.115-f*f*.0036),4739404);l(15.13,.37,37.54,.06,.72,.06,11646651);for(let f of[37.01,38.11]){l(15.14,.44,f,.48,.056,.41,11371606);for(let h=0;h<5;h++)l(15.34,.69,f-.18+h*.09,.042,.46,.034,11241819);l(15.34,.92,f,.045,.04,.44,11371606);for(let h of[-.17,.17])for(let m of[-.15,.15])l(15.14+h,.22,f+m,.036,.44,.04,11646651)}for(let f of[35,37.32,38.08]){l(15.64,1.23,f,.055,.78,.52,f===37.32?4470833:14670786);for(let h=0;h<6;h++)l(15.6,1.47-h*.095,f,.02,.018,.35,f===37.32?14800826:8483432)}}}for(let f of[-45,-21,21,35]){if(o===3&&f>0||o===2&&f===-45)continue;let h=(f<0?t.west:t.east).north+.17;if(o===1||o===3){l(f-1.14,.2,h,.44,.4,.42,9786937);for(let m=0;m<6;m++)l(f-1.14+Math.sin(m)*.16,.47+m*.043,h+Math.cos(m)*.14,.15,.25,.14,m%2?4616776:6524229)}l(f,.81,h,1.62,.14,.63,10262928),l(f,.89,h,1.45,.035,.46,4936016),l(f,1.1,h-.29,1.62,.54,.1,10262928);for(let m of[-1,1])l(f+m*.73,.4,h,.11,.8,.6,10262928),l(f+m*.4,1.21,h-.15,.043,.045,.26,11646651),l(f+m*.4,1.17,h-.03,.044,.105,.044,11646651);l(f+1.65,.019,h+1.12,.27,.02,2.32,12434096),l(f+2.24,.72,h+2.17,.47,1.16,.19,14012865),l(f+2.24,1.02,h+2.06,.12,.12,.04,11417894)}}}function K6(e){let s=Ye;for(let r of[-1,1]){let a=-3.56+r*1.43;e(a,1.58,34.96,.49,3.16,.46,10065293);for(let o=1;o<=5;o++)e(a,.51*o,35.195,.49,.014,.014,6841438)}e(-3.56,2.71,34.98,2.42,.72,.45,10065293),e(-3.56,.018,34.99,2.54,.025,.39,12235428),e(-4.65,.006,36.98,9.5,.012,4.34,3750720);for(let r=0;r<34;r++)e(-.18-r*.28,.014,36.98,.009,.004,4.34,5592922);for(let r=0;r<16;r++)e(-4.65,.014,Yt+.08+r*.28,9.5,.004,.009,5592922);e(.12,.015,Ve,.5,.025,Ts,12235428),e(.2,2.81,(Yt+s)/2,.48,1.08,s-Yt+.4,10065293),e(-3.16,3.12,s-.04,6.86,.48,.37,10065293),e(-4.45,3.43,37.01,9.46,.18,4.45,12959925);for(let r of[-6.7,-1.8])e(r,3.09,36.96,.39,.56,4.36,10065293),e(r+1.22,3.26,37.04,1.34,.09,.17,16774881);for(let r=0;r<3;r++)e(-4.08,2.84,s-.45-r*.13,8.51,.072,.072,6711138);Vp(e,s),e(-4.43,.94,s-.43,.45,1.4,.8,11774870),e(-4.19,.94,s-.43,.038,1.26,.72,14011833);for(let r=0;r<3;r++)e(-4.161,1.48,s-.65+r*.2,.039,.075,.075,14034981),e(-4.16,1.15-r*.09,s-.43,.027,.045,.23,7295042);e(-4.46,.57,s-.94,.13,1.14,.13,10761265),e(-4.37,.12,s-.42,.72,.24,.81,4539974),e(-8.04,1.66,37.04,.24,3.32,2.07,10065293);for(let r=0;r<7;r++)for(let a=0;a<9;a++)e(-7.82,.2+.19*a,36.11+.27*r,.25,.18,.258,7695970),e(-7.68,.21+.19*a,36.11+.27*r,.035,.054,.13,13419955);e(-7.79,2.37,37,.1,.96,1.97,10332329),e(-7.46,1.41,38.04,.94,2.82,.1,12243919);for(let r=0;r<7;r++)e(-7.86+r*.13,1.86,37.97,.029,1.84,.045,8948102);e(-7.46,.46,38,.94,.92,.18,10065293),e(-7.44,.96,37.99,1,.068,.25,12235428);for(let r=0;r<4;r++)e(-7.27,1.74+r*.19,37.94,.52,.012,.04,15331822)}function Q6(e,t){let r=(Fn+15.82)/2,a=15.82-Fn;e(15.82,1.7,37,.24,3.4,5.52,11380378),e(Fn,2.89,Ve,.56,.86,4.94,11380378),e(r,3.39,36.26,a,.21,6.79,13223096);for(let o of[34.47,36.65,39.31])e(r,3.18,o,a,.37,.27,11380378);e(Fn,.27,34.2,.18,.54,5.06,11380378),e(r,.27,31.71,a,.54,.18,11380378),Sp(e,t,Fn,Ye,15.82);for(let o=0;o<4;o++)e(Fn,.59+o*.18,34.2,.05,.045,5.06,10129075),e(r,.59+o*.18,31.71,a,.045,.045,10129075);for(let o=0;o<=4;o++)e(Fn,.86,31.71+o*1.24,.052,.64,.052,10129075),e(Fn+o*a/4,.86,31.71,.052,.64,.052,10129075);for(let o of t===2?[35,37.43,39.52]:[35,37.34,39.55])e(15.82-.15,2.36,o,.1,.63,.66,14605004),e(15.82-.22,2.36,o,.06,.54,.55,5792099);if(e(15.57,1.69,38.65,.1,3.38,.095,10303026),t===3){e(11.52,.29,36.06,.24,.58,1.34,11380378);for(let o=0;o<6;o++)e(12.04,.043+o*.082,36.56,.6,.076,.29,12035716);for(let o=0;o<3;o++)e(11.97,.49+o*.094,36.53,.24,.092,.21,10982520);for(let o=0;o<4;o++)e(11.54,.58+.18*o,36.06,.052,.05,1.34,10129075);for(let o=0;o<3;o++){e(11.87,.22,32.13+o*.45,.39,.44,.36,8993329);for(let c=-1;c<=1;c++)e(11.86+.13*c,.57,32.12+o*.45,.17,.31+.08*c,.24,5599300)}for(let o of[12.14,12.48]){e(o,.25,32.04,.27,.5,.28,o>12.3?9253936:6574915),e(o,.89,32.04,.036,1.1,.036,6705977);for(let c=0;c<9;c++)e(o+.13*Math.sin(c*2),.55+c*.112,32.04+.12*Math.cos(c*2),.21,.12,.19,c%2?4611382:6718292)}for(let o of[12.86,13.21,13.54])e(o,.69,32.12,.031,1.32,.03,8615525),e(o,.076,32.12,.29,.15,.14,5852482);for(let o of[12.49,13.61])e(o,.57,32.08,.04,1.14,.05,8948356);e(13.05,1.16,32.08,1.17,.047,.047,8948356);for(let o=0;o<16;o++)e(Fn+.28*o,.004,35.47,.009,.007,7.23,6118234);for(let o=0;o<26;o++)e(r,.004,31.94+o*.28,a,.007,.009,6118234);e(Fn+.18,.01,Ve,.31,.02,Ts,12367015),e(15.28,.2,35.86,.52,.4,1.62,9003077);for(let o=0;o<5;o++){let c=[.32,.58,.24,.39,.51][o];e(15.32,c/2,36.87+o*.38,.34,c,.34,o===1?11102292:13946299);for(let l=-1;l<=1;l++)e(15.32+l*.09,c+.12,36.87+o*.38+l*.06,.16,.2+.09*l+.024*o,.13,5337163)}for(let o of[34.1,35.12]){e(15.28,.32,o,.72,.4,.78,12156760),e(15.23,.54,o,.66,.09,.64,12879709);for(let c of[-.26,.26])for(let l of[-.28,.28])e(15.28+c,.07,o+l,.065,.14,.065,7622199);e(15.55,.76,o,.17,.68,.78,11695955);for(let c of[-.37,.37])e(15.25,.61,o+c,.65,.2,.12,11367251)}e(15.14,.29,34.61,.53,.06,.29,9064755),e(15.14,.16,34.61,.06,.32,.06,9064755),e(15.14,.4,34.61,.27,.16,.24,9911094),e(15.41,1.6,32.1,.64,3.2,.69,11380378),e(16.13,.013,33.32,.48,.021,2.84,12169121)}}function t_(e,t){let n=(i,s,r,a,o,c,l=t)=>e(i,s,Ve+r,a,o,c,l);n(11.46,.52,-3.58,.18,1.04,1.38),n(13.32,.52,-4.24,3.9,1.04,.18),n(15.22,1.69,-.64,.2,3.38,7.36),n(14.46,1.69,2.94,1.52,3.38,.2),n(13.7,1.62,.06,.2,3.24,5.88),n(14.46,.006,1.36,1.34,.012,3.12,8947329),n(13.46,3.25,-.44,4.1,.28,7.73),n(14.52,3.92,.1,.19,1.06,6.55);for(let i of[-3.08,3.28])n(15.63,3.92,i,2.26,1.06,.18);for(let i of[1.6,2.61])n(14.97,4.57,i,.055,.32,.055,12499888);n(14.97,4.73,2.1,.055,.055,1.07,12499888);for(let i of[-3.61,-1.95,-.22,1.54])n(11.33,3.18,i,.42,.16,.09,5785717);n(11.29,3.34,-1.05,.19,.08,5.42,13222061),n(13.51,1.37,-.33,.13,.99,2.76,4736587),n(13.43,1.37,-.33,.04,.87,2.64,9341337);for(let i=0;i<12;i++)n(13.4,1.18+.38*(i%2),-1.39+.42*Math.floor(i/2),.02,.31,.22,i%3?14932412:15263974);n(13.37,1.55,1.34,.091,3.1,.091,11156274),n(13.31,1.45,1.34,.11,.05,.11,5392456),n(13.31,.76,1.78,.26,1.32,.66,13682354);for(let i of[1.6,1.94])n(13.16,1.31,i,.05,.1,.1,11286066);for(let i of[-2.07,.18,2.43]){n(13.54,2.19,i,.12,.57,.56,14605004);for(let s=0;s<5;s++)n(13.46,2+s*.09,i,.04,.034,.46,9670276)}}var xi,Ts,Ve,Ye,pn,Fn,Ri,uc,$6,oi,Ci,od,Gf,t2=be(()=>{Gp();fc();Wp();rd();nd();xi=Yt+1.93,Ts=2.43,Ve=xi+Ts/2,Ye=xi+Ts,pn=.38,Fn=11.4,Ri=ur.back,uc=42.97,$6=e=>e<4?Ri:uc,oi=Fn-pn,Ci=(Fn+pn)/2,od=.38+5*9.68/9,Gf=e=>pn+e*oi/9});function e2(e,t,n,i,s,r){let l=new Vn(.227,.019,8,32).rotateX(Math.PI/2),u=new Kt(1.8,1.06,.027),d=new Ft({color:13556701,transparent:!0,opacity:.21,roughness:.21,depthWrite:!1}),f=(m,x,g,_)=>{let T=x.clone().sub(m),A=m.clone().lerp(x,.5),[p]=i(A.x,A.y,A.z,g,T.length(),g,_);p.compose(A,new ti().setFromUnitVectors(new k(0,1,0),T.normalize()),new k(g,m.distanceTo(x),g))};for(let{bx:m,bz:x,dir:g,split:_}of e){let T=(S,y,v)=>new k(m+S,y-n,x+g*v),A=(S,y,v,C,b,P,R)=>i(m+S,y-n,x+g*v,C,b,P,R),p=_?-.43:-.88;A(0,1.84,p,.113,3.68,.113,9607318),_||A(0,1.05,p,.195,2.1,.195,g<0&&m>0?3753296:2185352),s(m,x+g*p,.17,.17);let M=new Mt(u,d);M.position.copy(T(0,3.47,1.18)),r.add(M);for(let[S,y,v,C]of[[1.8,1.06,3.47,.052],[.59,.45,3.285,.038]])for(let b of[-1,1])A(b*S/2,v,1.21,C,y+C,.045,15526882),A(0,v+b*y/2,1.21,S,C,.045,15526882);for(let S of[-1,1])f(T(0,3.59,p),T(S*.78,3.95,1.15),.038,9607318),f(T(0,3.59,p),T(S*.78,2.99,1.15),.029,9607318);f(T(0,2.3,p),T(0,3,1.17),.06,_?9607318:2185352),A(0,3.04,1.27,.145,.045,.16,11815977),i(m,3.05-n,x+g*1.51,1,1,1,13978916,l)}let h=e[0].bx;for(let m of[-1,1])i(h+5*m,1.29-n,t,.085,2.58,.085,2185352),s(h+5*m,t,.09,.09);i(h,2.32-n,t,10,.054,.025,15526882);for(let m=0;m<10;m++)i(h,1.37-n+m*.096,t,9.52,.008,.01,5658966);for(let m=0;m<=95;m++)i(h-4.75+m*.1,1.84-n,t,.008,.94,.01,5658966);s(h,t,9.5,.01)}var n2=be(()=>{Cn()});function i2(e,t,n,i,s,r){let a=document.createElement("canvas");a.width=2048,a.height=256;let o=a.getContext("2d");o.scale(a.width/86.5,a.height/7.9),o.translate(47.5,22),o.fillStyle="#afa18a",o.fillRect(-47.5,-22,86.5,7.9);let c=o.createLinearGradient(-37,0,-27,0);c.addColorStop(0,"#888377"),c.addColorStop(1,"#afa18a"),o.fillStyle=c,o.fillRect(-47.5,-22,20.5,7.9);for(let[b,P,R]of[[-22,1.45,"#978e78"],[-20.55,2.35,"#ab917c"],[-18.2,1.3,"#9c9375"],[-16.9,.6,"#a66555"],[-16.3,1.6,"#9a916f"],[-14.7,.6,"#ae9b87"]])o.fillStyle=R,o.fillRect(-25,b,56,P);for(let b=-44;b<39;b+=2)o.fillStyle="#6a655952",o.fillRect(b,-22,.035,3.8);let l=651,u=()=>(l=l*16807%2147483647)/2147483647;for(let b=0;b<32e3;b++)o.fillStyle=b%2?"#52494125":"#ebe4c827",o.fillRect(u()*86.5-47.5,-22+u()*7.9,.04+u()*.13,.07);for(let b of[-44,-31,-26,-20,-12,0,9,18,26,32]){let P=o.createRadialGradient(b,-22,0,b,-22,4);P.addColorStop(0,"#322c20a1"),P.addColorStop(1,"#322c2000"),o.fillStyle=P,o.fillRect(b-4,-22,8,4)}let d=new rn(a);d.colorSpace=Ue,d.anisotropy=8;let f=new Qe(86.5,7.9).rotateX(-Math.PI/2),h=f.attributes.position;for(let b=0;b<h.count;b++)h.setY(b,t(-3,h.getZ(b)-18.05));f.computeVertexNormals();let m=new Mt(f,new Ft({map:d}));m.position.set(-4.25,.003,-18.05),m.receiveShadow=!0,e.add(m);let x=new Qe(2.1,21.3).rotateX(-Math.PI/2),g=x.attributes.position;for(let b=0;b<g.count;b++)g.setY(b,t(-48.55+g.getX(b),-5));x.computeVertexNormals();let _=new Mt(x,new Ft({color:8946551}));_.position.set(-48.55,.003,-3.45),_.receiveShadow=!0,e.add(_);for(let b of[-44,-31,-20,-12,0,9,18,26])for(let P of[-1,1]){let R=new k(b+P*1.58,6.55+Math.sin(b+P),(b<=-31?-17.6:-21.6)+P*.61);s(new k(b===-44?-42.77:b,3.75,b===-44?-16.76:b===-31?-17.9:-22),R,.154),r(R.x,R.y,R.z,1.87)}let T=-31,A=-20.42;for(let b=0;b<24;b++){let P=(b+.5)*Math.PI/24,R=T+2.48*Math.cos(P),G=A+1.58*Math.sin(P),D=.37-t(R,G),[W]=n(R,.37-D/2,G,.39,D,.21,9012603);W.makeRotationY(Math.atan2(-1.58*Math.cos(P),-2.48*Math.sin(P))).scale(new k(.39,D,.21)).setPosition(R,.37-D/2,G),i(R,G,.32,.26)}let p=new Mt(new fe(1,1,.78,40),new Ft({color:5590327}));p.scale.set(2.39,1,1.48),p.position.set(T,-.14,A),p.receiveShadow=!0,e.add(p);for(let b=0;b<8;b++)r(T+1.55*Math.sin(b*2.4),.39,A+.85*Math.cos(b*2.4),.56);i(T,A,4,2.43);let M=-43.83,S=-15.68,y=t(M,S);i(M,S,1.33,1.33),n(M,y+.09,S,1.32,.34,1.32,7433054);let v=new k(M,2.87,S);s(new k(M,y,S),v,.58);for(let b=0;b<14;b++){let P=new k(M+Math.sin(b*2.4)*1.66,5.84+Math.sin(b*1.17)*1.95,S+Math.cos(b*2.4)*1.62);s(v,P,.184),r(P.x,P.y,P.z,1.8,-45.39)}let C=-18.8;for(let b=0;b<9;b++){let P=-18.1+b*1.05,[R]=n(P,t(P,C)+.125,C,1.035,.18,1.75,b%2?5859714:6649495);if(R.makeRotationX(Math.atan(-t(P,-14.1)/7.9)).scale(new k(1.035,.18,1.75)).setPosition(P,t(P,C)+.125,C),b%2)continue;let G=C+(b%4?.94:-.94),D=t(P,G);for(let W of[-1,1])n(P+W*.47,D+.45,G,.04,.9,.04,9930359);n(P,D+.78,G,.98,.53,.05,13935453),i(P,G,1,.08)}i(-13.9,C,9.46,1.75);for(let[b,P,R,G]of[[-26.65,-18.55,4.35,1.68],[-24.43,-18.75,1.47,.84]]){let D=t(b,P);i(b,P,.34,.34);for(let W of[-1,1]){let V=new k(b+W*.34*G,D+R,P+W*.23);s(new k(b,D,P),V,R*.042),r(V.x,V.y,V.z,G)}}}var s2=be(()=>{Cn()});function r2(e,t){for(let r=0;r<48;r++)for(let a=0;a<80;a++){if(r>=10&&a>=10)continue;let o=r===4&&a>=4||a===4&&r>=4;e(-84.8+r*.4,.019,61.8-a*.4,.391,.03,.391,o?14857289:[11891812,11250078,12105128,10314325][(r%4<2?0:2)+(a%4<2?0:1)])}for(let r=0;r<8;r++)e(-86-r*1.55,.012,60.2,.8,.02,2.8,15657432);for(let r of[3.45,7.15]){e(-76,r,48,7.2,.45,13,9604999);for(let a=0;a<3;a++)e(-79.5,r+.55+a*.24,48,.05,.045,13,5395543);for(let a=0;a<9;a++)e(-79.5,r+.6,42+a*1.5,.06,1.12,.06,5395543)}for(let r of[-79.3,-73])for(let a of[42,48,54])e(r,3.6,a,.56,7.2,.56,9604999);t(-76,48,7.2,13);for(let r=0;r<2;r++){let a=1.77+r*3.7;e(-76,a,51.6,6.1,3.3,.2,3750198);for(let o=0;o<=23;o++)e(-79+o*.26,a,51.8,.095,3.3,.18,12434096);for(let o=-6;o<=6;o++)e(-76,a+o*.25,51.82,6.12,.092,.15,12434096)}t(-80.15,41,1.7,11),e(-80,3.55,41,1.8,7.1,11,9604999);for(let[r,a]of[[37.5,3.35],[41.45,3.35],[44.85,1.95]]){e(-81,1.44,r,.22,2.88,a,13948366);for(let o=0;o<25;o++)e(-81.12,.08+o*.11,r,.03,.018,a,9606802);e(-81.04,3,r,.22,.28,a,12434096),e(-80.94,4.53,r,.13,2.44,a,3355960);for(let o=.08;o<a;o+=.115)e(-81.04,4.53,r-a/2+o,.055,2.44,.033,12434096);for(let o of[3.5,4.54,5.62])e(-81.05,o,r,.06,.052,a,12434096)}for(let[r,a,o,c,l]of[[-81,52.25,.36,11.5,19],[-75.33,58,11.34,.36,19]]){e(r,.32,a,o,.64,c,9604999);for(let u=0;u<l;u++){let d=(u+.5)/l-.5;e(r+(o>c?o*d:0),1.28,a+(c>o?c*d:0),.29,1.5,.29,9604999)}}for(let r=0;r<3;r++)e(-75.7+r*1.2,1+r*.14,58,1.2,2+r*.28,.42,9604999);e(-74.5,.45,58.53,3.55,.14,.55,12434096);for(let r of[-75.75,-73.25])e(r,.2,58.53,.4,.4,.48,9604999);t(-74.5,58.53,3.55,.55)}function o2(e){e(-99.2-4,6.2,33,8,12.4,12,15194555),e(-99.2-5,7.7,24,8,15.4,6,13158847);for(let r=0;r<4;r++){let a=r*3.08;e(-99.2+.08,a+.52,33,.18,1.04,11.9,11363156);for(let o of[30.21,35.56]){e(-99.2+.04,a+1.91,o,.14,1.66,4.88,7965328);for(let c=0;c<=6;c++)e(-99.2+.15,a+1.91,o+(c-3)*.81,.075,1.69,.055,15194555);e(-99.2+.16,a+2.29,o,.085,.055,4.89,15194555),e(-99.2+.16,a+1.09,o,.22,.1,4.9,15194555)}e(-99.2+.16,a+2.95,33,.28,.18,12,15194555)}for(let r of[27.38,32.88,38.53])e(-99.2+.26,6.24,r,.36,12.48,.42,15194555);e(-99.2+.12,12.87,33,.23,1.15,11.97,11363156),e(-99.2+.2,13.46,33,.38,.13,12,15194555)}var a2=be(()=>{});function c2(){let e=new Us,t=new Kt,n=new fe(1,1,1,16),i=new ys(1,12,8),s=n.clone().rotateX(Math.PI/2),r=new Kt,a=new Kt,o=new Map;function c(w,B,E,N,K,lt,ct,ft=t,Ct=0){ft===t&&[14875108,16775644,16776168,16776931,16382708,16777195].includes(ct)&&(ft=a),ft===t&&[8947587,9472898,6906709,15131355].includes(ct)&&(ft=r);let it=new ae().makeRotationZ(Ct).scale(new k(N,K,lt)).setPosition(w,B,E);o.has(ft)||o.set(ft,[]),o.get(ft).push([it,ct])}let l=8947587,u=15131355,d=10761762,f=6707074,h=4802898,m=13672757,x=4343620,g=9512233,_=58,T=-36,A=_-T,p=(_+T)/2;for(let[w,B]of[[T,-3.73],[-1.71,_]])c(1,-.12,(w+B)/2,20,.24,B-w,l);c(2.5,-.12,-2.72,17,.24,2.02,l),c(-8.455,-.12,-2.72,1.09,.24,2.02,l),c(2.5,6.03,p,17,.23,A,l);for(let[w,B]of[[T,-3.82],[3.82,_]])c(-7.5,6.03,(w+B)/2,3,.23,B-w,l);let M=new Map;function S(w,B,E,N){let K=w+N;if(!M.has(K)){let lt=new Gn(B.map(([ft,Ct])=>new vt(ft,Ct))),ct=new pi(lt,{depth:E,bevelSegments:2,bevelSize:.045,bevelThickness:.07,steps:1});ct.translate(0,0,-E/2),N<0&&ct.rotateY(Math.PI),M.set(K,ct)}return M.get(K)}for(let w of[-18,-23,-28,-33]){for(let E of[-3.38,3.42,7.31])c(E,2.97,w,.63,5.94,.55,u);c(1,5.71,w,20,.4,.48,u);for(let E of[-5.9,5.45])P(E,w-1.34,E>0?-1:1,E<0?h:u);if(P(5.45,w+1.31,-1,3619906),y([-3.38,0,w+.32],[-3.38,5.58,w+.32],.033,g),c(-3.38,1.38,w+.37,.196,.25,.09,d),c(-3.38,1.41,w+.43,.062,.053,.041,16725538,a),w===-28){for(let E of[-.36,.36])y([E,3.8,w],[E,4.8,w],.015,x);c(0,3.7,w,1.08,.25,.12,14875108)}let B=new bi(16773086,13,8);B.position.set(5,3.98,w),e.add(B)}for(let w=-10;w<51;w+=5)c(7.15,2.62,w,7.65,.4,.56,u),w!==0&&c(-6.18,2.69,w,5.46,.31,.53,u);c(7,2.96,(Yn+dr)/2,8,.28,Yn-dr,l),c((11+vn)/2,2.96,55.5,11-vn,.28,5,l),c(-1.5,2.96,0,9,.28,7.64,8750724),c(11,3,p,.16,6,A,u);for(let[w,B]of[[T,-3.82],[3.82,_]])c(-9,3,(w+B)/2,.16,6,B-w,u);c(1,3,T,20,6,.2,u);for(let w of[2.64,5.63]){c(-4.3,w,0,1.1,.08,.22,16776931);let B=new bi(16776436,8,7);B.position.set(-4.3,w-.11,0),e.add(B)}for(let w=0;w<15;w++)c(-5.91+w*.62,3.104,0,.012,.006,7.5,7829369);for(let w=0;w<13;w++)c(-1.5,3.104,-3.7+w*.62,8.97,.006,.012,7829369);for(let w of[-3.81,3.81]){for(let B=0;B<4;B++)c(-1.5,3.34+B*.25,w,9,.05,.05,f);for(let B=0;B<=8;B++)c(-5.94+B*1.11,3.65,w,.058,1.11,.058,f);for(let B of[1.65,4.55])c(-7.5,B,w,3,3,.17,u)}for(let[w,B]of[[dr,-3.81],[3.81,Yn]]){let E=(w+B)/2;for(let N=0;N<4;N++)c(3.08,3.34+N*.25,E,.031,.031,B-w,4603480);for(let N=w;N<B;N+=1.2)for(let K of[0,.11])c(3.08,3.65,N+K,.036,1.11,.035,4603480);c(3.08,4.21,E,.058,.057,B-w,4274510),c(3.24,2.71,E,.5,.27,B-w,u)}for(let w=-15;w<=50;w+=5){c(2.5,5.76,w,17,.35,.43,u),w!==0&&c(-7.5,5.76,w,3,.35,.43,u);for(let B of[-3.38,3.42])(B>0||w!==0)&&c(B,1.55,B<0&&w===45?44.03:w,.71,3.1,.57,u),w!==0&&w<=Yn&&c(B,4.56,w,.68,2.93,.56,u),(B>0||w!==0)&&c(B-Math.sign(B)*.38,1.43,B<0&&w===45?44.03:w,.06,.18,.12,d);if(w<Yn&&c(w>=5?9.59:9.98,4.56,w,w>=5?2.82:2,2.92,.48,u),w<=40&&c(7,5.47,w,.23,.06,1.6,16776168),w%10===0&&c(.87,5.46,w,.23,.06,1.6,16776168),w%10===0){let B=new bi(16251135,14,10);B.position.set(3.95,5.38,w),e.add(B)}}c(0,.004,p,3.06,.007,A,11315359);for(let w of[-1.53,1.53])c(w,.011,p,.064,.01,A,13025713);for(let w of[-.85,.85]){c(w,.012,p,.095,.006,A,8552312);for(let B=-14;B<51;B+=3)c(w,.018,B,.25,.009,.15,h)}function y(w,B,E,N){let[K,lt,ct]=w,[ft,Ct,it]=B.map((ot,_t)=>ot-w[_t]),Q=Math.hypot(ft,Ct,it);c(K+ft/2,lt+Ct/2,ct+it/2,E,it?E:Q,it?Q:E,N,it?s:n,ft?Math.PI/2:0)}function v(w,B,E){for(let N=1;N<w.length;N++)y(w[N-1],w[N],B,E),N<w.length-1&&c(...w[N],B*1.12,B*1.12,B*1.12,E,i)}for(let[w,B,E,N]of[[2.06,5.23,.067,g],[2.32,5.19,.047,m],[-1.62,5.35,.029,m]]){y([w,B,T],[w,B,_],E,N);for(let K=-14;K<54;K+=4)y([w,B,K],[w,5.94,K],.012,x),c(w,B,K,E+.018,E+.018,.065,x,s)}for(let w of[-10.34,5.34,15.34]){v([[2.06,5.23,w],[-2.78,5.23,w],[-2.78,4.97,w],[-3.38,4.97,w],[-3.38,0,w]],.044,g);for(let B of[.4,2.28,4.45])c(-3.38,B,w,.064,.06,.064,x,n);c(-3.24,1.51,w,.27,.055,.06,d),c(-3.07,1.51,w,.07,.14,.15,d),c(-3.026,1.51,w,.025,.034,.034,16724002,a)}for(let w of[-8.6,6.44,16.44])v([[-.44,4.96,w],[-2.68,4.96,w],[-2.68,4.54,w],[-8.81,4.54,w],[-8.81,1.14,w],[-8.96,1.14,w]],.031,x),v([[2.32,5.19,w+.15],[2.32,5.04,w+.15],[-1.62,5.04,w+.15],[-1.62,5.35,w+.15]],.026,m),c(-.86,5.04,w+.15,.078,.16,.078,g,n,Math.PI/2);c(0,1.57,T+.14,5.8,3.14,.12,5527381);for(let w of[-2.9,2.9])c(w,2.95,T+.39,.54,5.9,.64,u);for(let w=0;w<18;w++)c(0,.14+w*.17,T+.217,5.28,.025,.045,h);c(0,3.31,T+.29,6.1,.35,.53,u),c(0,3.08,T+.57,1.22,.24,.08,16777194);for(let w of[-10,10,30])c(0,5.12,w,6.9,.29,.47,u),c(0,4.93,w,1,.085,.2,16777195);for(let w of[-6,7])c(w,1.41,_,Math.abs(w)*2-6,2.82,.12,u);c(-4.87,1.42,4.98,2.4,2.84,.53,u),c(-4.57,2.61,3.38,2.86,.42,2.72,u),c(-5.95,1.19,3.24,.08,2.38,2.92,9013889);for(let w of[3.6,4.04])c(-5.87,1.23,w,.1,.28,.17,h),c(-5.85,.56,w,.055,1.12,.054,h);c(-3.91,.145,4.19,.77,.082,.66,2698539);for(let w of[-4.18,-3.64])for(let B of[3.96,4.42])c(w,.071,B,.068,.068,.049,h,s);for(let w of[3.92,4.46])c(-4.24,.52,w,.035,.82,.035,12303801),c(-4.24,.95,w,.048,.06,.052,h);for(let w of[.61,.92])c(-4.24,w,4.19,.033,.033,.56,12106679);for(let w of[3.49,4.15])c(-4.76,.47,w,.3,.94,.3,2106410,n),c(-4.76,.93,w,.324,.08,.324,3421497,n);for(let w of[-4.72,-4.55,-4.41])c(w,.9,3.49,.14,.16,.28,14854697,t,.32);for(let w=0;w<4;w++)c(-4.76,.164+w*.33,2.51,1.19,.321,.82,10987166),c(-4.16,.297+w*.33,2.51,.047,.035,.855,12697528);c(-4.76,1.79,2.51,1.13,.93,.79,11831896),c(-4.185,1.79,2.51,.025,.92,.07,12361850);for(let w=0;w<3;w++)c(-3.84,.038+w*.068,2.46,.51,.066,.51,w===1?d:h);let C=new fe(.052,.185,.72,16);c(-3.84,.56,2.46,1,1,1,15541781,C),c(-3.84,.731,2.46,.096,.088,.096,u,n),c(-5.53,1.4,-4.205,.96,2.8,.88,u);for(let w of[-4.06,-4.34])c(-4.91,.315,w,.107,.62,.107,d,n),c(-4.91,.635,w,.068,.073,.068,h,n),c(-4.91,.7,w,.067,.04,.21,h),c(-4.81,.34,w,.016,.22,.114,15657690);c(-5.028,1.02,-4.2,.04,.39,.14,d);for(let w of[-4.2,5]){let B=w<0?-5.024:-2.995;c(B,1.69,w,.08,.13,.13,d),c(B,1.56,w+.16,.07,.094,.16,11903103)}c(-3.51,1.85,4.69,.37,.49,.04,7511215),c(-2.99,2.61,4.94,.08,.17,.17,h),c(-2.98,2.61,5.16,.09,.13,.12,d);for(let[w,B]of[[T,-3.95],[3.95,_]]){for(let N of[-.55,.55])c(N,4.83,(w+B)/2,.068,.14,B-w,h);for(let N=w+.1;N<B-.05;N+=.42)c(0,4.8,N,1.1,.04,.055,h);for(let N=0;N<6;N++)y([-.49+N*.054,4.86,w],[-.49+N*.054,4.86,B],.024,5398618);y([.33,4.89,w],[.33,4.89,B],.054,g);let E=Math.ceil((B-w)/4);for(let N=0;N<=E;N++){let K=w+.08+N*(B-w-.16)/E;for(let lt of[-.55,.55])c(lt,5.38,K,.029,1.1,.029,h);c(0,4.756,K,1.24,.044,.058,x)}}for(let w of[-3.66,3.66]){c(-1.51,2.62,w,9,.4,.32,u),c(-.12,2.32,w,.73,.19,.13,14875108);for(let B of[-.34,.1])c(B,2.47,w,.022,.18,.023,h)}for(let w of[-1,1]){let B=w*3.28;for(let[N,K]of[[2.43,.026],[2.62,.016]]){let lt=2.49-(N-2.43)*.23;v([[N,2.24,w*4.26],[N,2.24,B],[N,lt,B],[N,lt,0]],K,m);for(let ct of[1.02,2.86])y([N,lt,w*ct],[N,2.84,w*ct],.009,x),c(N,lt,w*ct,.041,.041,.043,x,s)}let E=w*4.65;v([[2.43,2.24,w*4.26],[2.43,2.24,E],[3.16,2.24,E],[3.16,.24,E]],.031,m),v([[-2.53,2.4,0],[-2.53,2.4,B],[-2.53,2.24,B],[-2.53,2.24,w*4.28]],.025,m),y([-2.53,2.24,w*4.28],[2.62,2.24,w*4.28],.023,m);for(let N of[-2.53,2.43])c(N,2.24,w*4.28,.055,.055,.088,g,s)}for(let w of[-2,2]){c(0,2.76,w,1.55,.072,.22,u);for(let E of[-.064,.064])c(0,2.694,w+E,.027,1.48,.027,16775644,n,Math.PI/2);let B=new bi(16775658,9,5);B.position.set(0,2.6,w),e.add(B)}for(let w of[-1,1]){let B=-w;c(w*1.57,.026,3.94,.19,.014,1.85,u);for(let E=0;E<10;E++)c(w*1.57,.026,3.94+B*(.92+E*.09),.94-.09*E,.014,.095,u)}c(5.35,4.46,52.95,1.41,2.74,.42,u),c(6.07,4.15,52.95,.048,.16,.31,15794147),c(8.47,4.45,53.14,.52,2.7,.32,u),c(5.11,4.06,53.23,.036,1.92,.036,d,n),c(5.61,5.02,53.23,.036,1,.036,d,n,Math.PI/2),c(6.11,5.29,53.23,.036,.54,.036,d,n),c(6.11,5.56,49.95,.055,.055,6.56,d,s);for(let[w,B]of[[5.11,5.02],[6.11,5.02],[6.11,5.56]])c(w,B,53.23,.049,.049,.049,d,i);for(let w=0;w<4;w++)c(vn,3.29+w*.23,55.59,.042,.042,4.84,f);for(let w=0;w<5;w++)for(let B of[-.04,.04])c(vn,3.61,53.26+w*1.16+B,.042,1.02,.043,f);c(vn,4.2,55.59,.059,.06,4.84,f),c(vn-.16,3.94,55.59,.089,.089,4.84,16741413,s),c(vn-.1,5.46,55.61,.21,.79,4.78,u),c(8.58,5.51,55.5,.28,.68,5,u),c(vn,3.1,55.61,.15,.07,4.75,u),c(8.21,3.56,53.43,.103,.57,.103,d,n),c(8.21,3.84,53.43,.098,.062,.098,d,i),c(8.21,3.93,53.43,.14,.064,.074,h),c(8.28,4.22,53.317,.11,.28,.025,d),c(8.74,4.43,55.5,.22,2.72,5,u);for(let w=50;w<58;w+=2)c(6.93,5.66,w,.18,.07,1.41,16776418);let b=new bi(15332845,6,9);b.position.set(6.94,5.34,56.5),e.add(b);for(let w=-15;w<51;w+=2.5){for(let B of[-6,6])w>=45||B<0&&(Math.abs(w)<5||w===42.5)||(c(B,.017,w,5.3,.02,.065,u),w<50&&(B>0||w>=5||w<=-7.5)&&c(Math.sign(B)*3.45,.017,w+1.25,.058,.02,2.5,u));w<42.5&&Math.abs(w+1.25)>5&&w%10!==0&&P(-6.14,w+1.25,w===7.5?-1:1,Math.abs(w)<10||w%5?u:5724512),w<45&&w%10!==5&&w!==-5&&w!==-2.5&&w!==-7.5&&P(6.24,w+1.25,-1,w===-10||w===0||w%5?u:4737874)}P(6.24,-1.25,-1,u);for(let[w,B]of[[6.45,"abgcd"],[6.05,"abged"]])for(let[E,N,K]of[["a",-.235,0],["g",0,0],["d",.235,0],["b",-.12,-.13],["c",.12,-.13],["e",.12,.13]])B.includes(E)&&c(-3.751+N,.013,w+K,K?.23:.047,.007,K?.041:.293,12434354);P(-6.14,45.28,1,u),P(-6.14,42.68,1,3487289),c(-6.14,.017,44.03,5.3,.02,.065,u),c(-3.45,.017,45.23,.058,.02,2.4,u),c(-3.45,.017,43.265,.058,.02,1.53,u),c(6,.017,45,5.3,.02,.065,u);function P(w,B,E,N){let K=(lt,ct,ft,Ct,it,Q,ot)=>c(w+E*lt,ct,B+ft,Ct,it,Q,ot);c(w,0,B,1,1,1,N,S("base",[[-2.14,.36],[-2.13,.84],[-1.88,1.02],[1.13,.97],[2.02,.83],[2.16,.56],[2.08,.31],[-1.85,.28]],1.69,E)),c(w,0,B,1,1,1,1911086,S("glass",[[-1.98,1.03],[-1.61,1.52],[.37,1.49],[1.22,.954]],1.56,E)),K(-.63,1.55,0,2.07,.075,1.62,N),K(2.173,.568,0,.105,.302,1.04,1514526),K(2.236,.49,0,.028,.15,.41,u),K(-2.16,.58,0,.046,.16,.46,u),K(-2.17,.37,0,.05,.11,1.61,h);for(let lt of[-1,1]){K(2.112,.762,lt*.637,.121,.12,.438,15526355),K(2.171,.42,lt*.695,.076,.125,.181,h),K(-2.136,.825,lt*.637,.085,.15,.492,10035497),K(-.42,1.24,lt*.85,.085,.51,.04,2236967),K(1.01,1.04,lt*.956,.19,.115,.18,N);for(let ct of[-1.29,.02])K(ct,.876,lt*.919,.174,.033,.03,10000789);for(let ct of[-1.37,1.35])c(w+E*ct,.32,B+lt*.83,.32,.32,.26,2237222,s),c(w+E*ct,.32,B+lt*.97,.19,.19,.028,9606293,s)}}function R(w,B,E,N,K){let lt=K??[3750728,8409676,11974062,4217459][Math.abs(N)%4],ct=(ft,Ct,it,Q,ot,_t,xt)=>c(w+E*ft,Ct+3.1,B+it,Q,ot,_t,xt);ct(0,.34,0,1.46,.18,.48,h),c(w-E*.39,3.65,B,.55,.23,.31,lt,i),c(w-E*.31,3.85,B,.52,.095,.286,2237223,i),ct(.54,.63,0,.19,.64,.46,lt),ct(.54,1.03,0,.14,.095,.72,h),ct(.65,.95,0,.09,.14,.21,u);for(let ft of[-1,1])ct(.54,1.18,ft*.29,.022,.34,.024,h),c(w+E*.54,4.46,B+ft*.29,.047,.061,.105,2369062,i),c(w+ft*.57,3.36,B,.26,.26,.15,2434858,s);ct(-.919,.61,0,.055,.105,.36,10890793),ct(-.91,.45,0,.032,.14,.27,14079179),N%3&&(c(w-E*.55,4.105,B,.17,.17,.154,[13223606,h,10579328,15062163][Math.abs(N)%4],i),ct(-.41,1.01,0,.042,.098,.235,4408394))}let G=new Set([8,16,17,23,29,30,31,38]);for(let w=-14;w<=Yn;w++)c(9.56,3.114,w,2.6,.016,.045,u),w%5&&w%5!==-1&&w>=-10&&!G.has(w)&&w!==-9&&w!==-8&&R(9.62,w+.5,w%7?1:-1,w),(w>=-10&&w<-4||w>=4&&w<=40)&&(c(4.52,3.114,w,2.4,.016,.045,u),w%5&&w%5!==-1&&w!==32&&w!==31&&R(4.52,w+.5,w%6?-1:1,w+3,w===-9?2049429:void 0));c(8.26,3.113,13,.063,.014,54,u);for(let[w,B]of[[-10,-5],[4,40]])c(5.72,3.113,(w+B)/2,.063,.014,B-w,u);for(let[w,B]of[[Yn,ai],[ai,Hr]]){let E=(w+B)/2,N=B-w;c((11+vn)/2,2.96,E,11-vn,.28,N,l),c(vn+.1,2.68,E,.35,.31,N,u);for(let lt=0;lt<5;lt++)c(vn,3.29+lt*.225,E,.042,.043,N,f);for(let lt=0;lt<=4;lt++){let ct=w+.16+lt*(N-.32)/4;for(let ft of[-.045,.045])c(vn,3.64,ct+ft,.039,1.11,.037,f)}let K=w;c(9.59,4.51,K,2.82,2.82,.48,u),c(9.59,5.58,E,2.82,.67,N,u),c(vn+.08,5.63,E,.26,.53,N,u),c(6.77,5.58,K,3.3,.59,.46,u)}c(vn+.03,4.5,ai,.92,2.8,.54,u);let D=15951385;for(let w of[3.88,5.18]){let B=vn-.075-(w>4?.23:0);c(B,w,(Hr+ai)/2,.092,.092,Hr-ai,D,s),c(B,w/2+1.55,ai+.37,.095,w-3.1,.095,D,n),c(B,w,ai+.37,.104,.104,.104,D,i);for(let E=0;E<4;E++)c(B,w,ai+.74+E*1.65,.106,.106,.046,h,s);c(B,3.55,ai+.37,.1,.34,.1,u,n)}c(vn-.39,5.19,(Yn+ai)/2,.087,.087,ai-Yn,D,s),c(vn-.39,5.19,Yn,.087,.087,.087,D,i),c(vn-1.1,5.19,Yn,.087,1.42,.087,D,n,Math.PI/2),c(4.43,4.5,Yn,2.11,2.79,.48,u),c(5.66,3.42,Yn+.24,.124,.63,.124,d,n),c(5.66,3.78,Yn+.24,.123,.078,.12,h);for(let[w,B,E]of[[Yn+.28,ai-.28,6],[ai+.28,Hr-.28,6]]){let N=(B-w)/E;c(8.26,3.113,(w+B)/2,.062,.014,B-w,u);for(let K=0;K<=E;K++)c(9.56,3.114,w+K*N,2.6,.016,.045,u),!(K>=E||K===0||K===E-1||w>ai&&K===1)&&R(9.62,w+(K+.5)*N,1,41+K,w>ai&&K===2?14083112:void 0)}for(let w of[-10,5,10,15,20,25,30,35]){c(4.37,4.51,w,1.58,2.82,.48,u);for(let B of[-.11,.11])c(5.21,4.49,w+B,.049,2.78,.049,13869631),c(5.25,4.51,w+B,.085,.155,.13,d),c(5.3,4.51,w+B,.021,.073,.073,10364723)}c(4.31,4.5,-5,2.34,2.8,.49,u),c(4.82,4.23,-4.6,.96,1.76,.32,12433836),c(4.82,4.07,-4.426,.915,1.39,.035,14933968),c(4.82,4.964,-4.426,.915,.295,.035,14078662),c(4.43,4.06,-4.39,.037,.13,.025,h);let W=document.createElement("canvas");W.width=384,W.height=512;let V=W.getContext("2d");V.fillStyle="#732523",V.textAlign="center",V.font="bold 87px sans-serif",V.fillText("\u6D88\u9632\u6813",192,104),V.font="bold 46px sans-serif",V.fillText("HYDRANT",192,160),V.strokeStyle="#8d5547",V.lineWidth=4;for(let w=0;w<3;w++){let B=194+w*94;V.strokeRect(48,B,288,94),V.fillText(String(w+1),88,B+65);for(let E=0;E<3;E++)V.fillRect(139,B+24+E*16,148-17*E,5)}let z=new rn(W);z.colorSpace=Ue;let U=new Mt(new Qe(.51,.68),new wn({map:z,transparent:!0}));U.position.set(4.82,4.25,-4.404),e.add(U),c(5.05,4.96,-4.388,.096,.096,.047,9771050,s),c(5.05,4.96,-4.355,.039,.039,.028,h,s);let F=new Mt(new ys(.064,12,8),new wn({color:16720181}));F.position.set(4.57,4.96,-4.386),e.add(F);let H=new bi(16717606,.14,.55);H.position.set(4.57,4.96,-4.29),e.add(H);for(let w=0;w<4;w++)for(let B=0;B<5;B++)c(4.77+w*.026,4.91+B*.019,-4.403,.009,.009,.01,h);c(5.38,5.23,-4.65,.037,1.35,.037,d,n),c(5.33,4.57,-4.65,.035,.15,.035,d,n,Math.PI/2),c(5.14,3.3,-4.63,.027,.21,.027,h,n),c(4.93,3.2,-4.63,.029,.47,.029,h,n,Math.PI/2);for(let w of[-.105,.105])c(5.596,3.59,-5+w,.094,.55,.094,d,n),c(5.596,3.86,-5+w,.092,.068,.092,d,i),c(5.596,3.955,-5+w,.16,.043,.048,h),c(5.684,3.62,-5+w,.012,.19,.068,u);c(5.491,4.39,-5,.018,.38,.116,d);let Y=new Vn(.326,.019,6,24);function j(w,B,E=4.57,N=1){let K=[5404011,14402129,4474705,8552075][B%4];function lt(ct,ft,Ct,it,Q,ot=.033){c(E+N*(ct+Ct)/2,3.1+N*(ft+it)/2,w,N*Math.hypot(Ct-ct,it-ft),ot,ot,Q,t,Math.atan2(it-ft,Ct-ct))}for(let ct of[-.54,.54]){c(E+N*ct,3.1+N*.345,w,N,N,N,2368297,Y);for(let ft=0;ft<6;ft++)c(E+N*ct,3.1+N*.345,w,N*.63,.007,.007,12041143,t,ft*Math.PI/6)}for(let[ct,ft,Ct,it]of[[-.54,.345,-.18,.79],[-.54,.345,0,.31],[0,.31,-.23,.92],[0,.31,.36,.79],[-.18,.79,.36,.79],[.54,.345,.29,1.05]])lt(ct,ft,Ct,it,K);c(E-N*.23,3.1+N*.93,w,.24,.07,.16,h),c(E+N*.29,3.1+N*1.05,w,.045,.042,.53,h)}for(let w=0;w<6;w++)j(-13.48+w*.574,w);for(let w=0;w<3;w++)j(-10.58-w*.62,w+1,9.59);j(-12.49,3,9.03,.72);for(let w=0;w<=6;w++)c(4.43,3.114,-13.8+w*.574,2.55,.015,.032,u);c(5.72,3.113,-12.08,.056,.016,3.45,u),c(5.07,4.51,dr,.94,2.82,.55,u),c(9.75,4.51,dr,2.5,2.82,.26,u);for(let[w,B]of[[3.08,4.6],[5.54,8.5]]){for(let E=0;E<5;E++)c((w+B)/2,3.29+E*.22,dr,B-w,.042,.045,f);for(let E=0;E<=2;E++)c(w+(B-w)*E/2,3.65,dr,.048,1.1,.055,f)}c(9.69,4.97,-14.62,2.92,.14,.15,l,t,-.69);for(let w of[5.32,5.45])c(6.95,w,-14.43,7.76,.042,.046,14856783);for(let w=0;w<3;w++)c(8.01+w*.98,3.18,-13.86,.16,.15,1.38,8414278);for(let w=0;w<7;w++)c(9,3.277,-14.43+w*.19,2.29,.07,.142,10518610);for(let w=0;w<4;w++){let B=8.24+w*.51,E=-13.78-w%2*.13;c(B,3.46,E,.56,.28,.88,11971997),c(B,3.685,E,.5,.17,.83,13878960,t,.06-w*.04),w!==0&&(c(B,3.96,E,.49,.38,.58,10845004,t,.13-w*.09),c(B,4.16,E,.06,.019,.58,12755574,t,.13-w*.09))}for(let w of[-10,5,15,25,35])c(5.37,3.43,w,.21,.66,.21,d),c(5.37,3.8,w,.13,.1,.14,h),c(5.18,4.31,w,.022,.44,.15,d),c(3.56,4.54,w+.31,.066,2.84,.066,14726224);for(let w of[5.88,8.05])c(w,5.43,13,.075,.084,55,14200654);for(let w=-12.5;w<50;w+=5){c(7,5.5,w,1.58,.055,.56,16382708);let B=new bi(16776688,10,6);B.position.set(7,5.32,w),e.add(B)}let q=ku(),$=q.onBeforeCompile;q.onBeforeCompile=w=>{$(w),w.vertexShader=`varying vec3 garagePoint;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 garagePoint=(instanceMatrix*vec4(position,1.)).xyz;`),w.fragmentShader=`varying vec3 garagePoint;
`+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float shade=smoothstep(24.,42.,garagePoint.z)*smoothstep(1.,4.,garagePoint.x)*smoothstep(2.8,3.05,garagePoint.y);
    diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.46,.42),shade);
    // 03:13\u201303:15. Light concrete beyond the B2 doorway.
    float spill=(1.-smoothstep(2.,7.,abs(garagePoint.z+2.72)))*
      (1.-smoothstep(0.,5.,garagePoint.x))*step(-6.01,garagePoint.x)*
      (1.-smoothstep(0.,.03,abs(garagePoint.y)));
    float deep=smoothstep(3.1,7.6,abs(garagePoint.x));
    float lower=1.-smoothstep(1.45,4.65,garagePoint.y);
    float away=smoothstep(3.8,9.,abs(garagePoint.z))*(1.-smoothstep(39.,48.,garagePoint.z));
    float overhead=smoothstep(2.6,4.6,garagePoint.y)*(1.-smoothstep(1.9,4.,garagePoint.x));
    diffuseColor.rgb*=mix(1.,mix(.54,.13,deep),lower*away);
    diffuseColor.rgb*=mix(1.,.51,overhead*away);
    diffuseColor.rgb*=1.-.56*(1.-smoothstep(-33.,-13.,garagePoint.z));
    diffuseColor.rgb*=1.+3.35*spill;`)};for(let[w,B]of o){let E=new _s(w,w===r?q:w===a?new wn({toneMapped:!1}):new Ft,B.length);B.forEach(([N,K],lt)=>{E.setMatrixAt(lt,N);let[ct,ft,Ct]=N.elements.slice(12,15),it=w!==r&&K!==D&&K!==16741413&&ct>3&&ft>=2.95?Math.max(0,Math.min(1,(Ct-25)/11)):0,Q=ft>=2.95?.94-.52*it:.64,ot=w!==r&&ft<2.26&&Math.abs(ct)>3.8&&Math.abs(Ct)>5.2,_t=ft<.05&&Math.abs(ct)<1.7&&N.elements[10]>40,xt=w===a?1.35:_t?.33:ot?.21:ft===2.96?.87:Q*(1-.18*Math.abs(ct)/8+.06*Math.cos(Ct*1.25));E.setColorAt(lt,new jt(K).multiplyScalar(xt))}),E.castShadow=E.receiveShadow=!0,e.add(E)}return e}function l2(e,t,n){if(e===-1&&-t>Yn-.58&&-t<Hr+.58){let i=n-6,s=-t;return s>Hr-.58?i>6.48&&i<7.76:Math.abs(s-Yn)<.58?i>6.16&&i<7.83:Math.abs(s-ai)<.63?i>5.98&&i<7.83:i>vn+.36&&i<8.02}return e===-1&&t>12.1&&t<=13.1&&n>14.04||e===-1&&t>13.1&&(n>13.51||t>14.16&&n<11.88)||e===-1&&t>4.42&&t<5.58&&n<=12.04?!1:e===-1&&t<-Hr-.58&&t>-57.55?n>vn+6.36&&n<14.19:e===-1&&t<-4.4&&Math.abs(t-5*Math.round(t/5))<.58&&n>=13.83?!1:e===-1?Math.abs(t)<3.39&&n>0&&n<13.65||t>-58.3&&t<-dr-.38&&n>(t<-51?12.44:11.84)&&n<14.26:Math.abs(t)<2.06&&n<.72||t<-1.76&&n<2.78||t<-3.05&&n<3.5?!1:Math.abs(t)<3.39&&n>0&&n<8.54||t>-46.8&&t<34.9&&n>3.5&&n<8.54}var dr,Hr,ai,Yn,vn,f2=be(()=>{Bo();Cn();dr=-14.79,Hr=53,ai=46.5,Yn=40,vn=4.82});function u2(e,t){return e<46||e>48.2?!1:!!(e<46.94&&Wr.some(n=>Math.abs(t-n)<1.39)||e>47.32&&h2.some(n=>Math.abs(t-n)<1.41)||e>47.35&&Math.abs(t-14.2)<.62)}function d2(e,t){let o=(u,d,f,h,m,x,g)=>e(u,t+d,f,h,m,x,g),l=3.5633333333333335;for(let u=0;u<15;u++){let d=-25.45+(u+.5)*l;o(48.18,1.37,d,.18,2.74,l,14933970),o(48,.06,d,.22,.12,l,3683895),o(48.032,1.65,d,.1,1.35,l-.34,5398880),o(47.97,.96,d,.28,.062,l-.34,14933970);for(let h=0;h<5;h++)o(47.96,1.65,d+(h-2)*(l-.34)/4,.065,1.36,.042,12567228);for(let h of[1,2.03,2.31])o(47.95,h,d,.06,.04,l-.34,12567228);for(let h=1;h<=9;h++)o(48.083,.115+h*.086,d,.017,.009,l,7829103);for(let h=-5;h<=5;h++)o(48.081,.51,d+h*.316,.019,.81,.01,7829103);let f=d-l/2;o(47.95,1.37,f,.45,2.74,.39,14933970),o(47.95,.062,f,.47,.124,.41,3683895);for(let h=1;h<=7;h++)o(47.718,.12+h*.35,f,.016,.009,.4,7829103);for(let h=-2;h<=2;h++)o(47.718,1.42,f+h*.074,.016,2.56,.009,7829103);for(let h of[-1,1])for(let m=0;m<6;m++)o(47.76+m*.075,1.42,f+h*.198,.009,2.56,.01,7829103);o(47.08,2.64,f,2.19,.28,.32,14933970),o(47.11,2.74,d,.19,.065,1.12,16776173),(u===2||u===13)&&(o(47.69,.4,f,.12,.56,.16,11482161),o(47.69,.57,f,.13,.13,.17,3683895),o(47.706,1.47,f,.028,.42,.15,11612720))}for(let[u,d]of[[-25.45,Wr[0]-1.06],[Wr[0]+1.06,Wr[1]-1.06],[Wr[1]+1.06,28.1]]){let f=(u+d)/2,h=d-u;o(46.05,.36,f,.16,.72,h,14933970);for(let x=1;x<9;x++)o(46.136,x*.083,f,.015,.008,h,7829103);for(let x=u+.16;x<d;x+=.34)o(46.136,.36,x,.015,.72,.009,7829103);for(let x of[.87,1.17])o(46.05,x,f,.053,.05,h,12567228);let m=Math.ceil(h/1.28);for(let x=0;x<=m;x++)o(46.05,.95,u+x*h/m,.045,.46,.045,12567228)}for(let u of Wr){o(46.1,.625,u,.14,1.25,2.12,10262928),o(46.37,.58,u,.56,.13,2.12,10262928),o(46.37,.65,u,.43,.022,1.89,4868421),o(46.62,.72,u,.1,.29,2.12,10262928);for(let d of[-1,1]){o(46.36,.64,u+d,.63,1.28,.12,10262928);let f=u+d*.54;o(46.19,1.19,f,.037,.23,.037,4610668),o(46.13,1.3,f,.15,.034,.034,12567228),o(46.29,1.09,f,.22,.048,.046,12567228),o(46.4,1.055,f,.045,.089,.045,12567228),o(46.24,1.16,f,.028,.029,.136,5861495),o(46.24,1.126,f,.028,.078,.028,12567228)}o(46.182,1.11,u,.024,.16,.39,6524569)}for(let u of h2){o(47.8,.77,u,.49,.049,2.04,11250080),o(47.8,.706,u,.4,.076,1.97,3683895);for(let d of[-1,1])for(let f of[47.61,47.99])o(f,.35,u+d*.88,.039,.7,.039,3683895)}o(47.81,.46,14.2,.41,.055,.48,10385741),o(48,.73,14.2,.046,.51,.48,10385741);for(let u of[47.65,47.98])for(let d of[14.02,14.38])o(u,.22,d,.033,.44,.033,3683895);o(46.1,2.67,1.33,.25,.2,53.55,14933970);for(let u=-24;u<28;u+=3.56){let d=Wr.find(h=>Math.abs(h-u)<1.15),f=d===void 0?u:d+Math.sign(u-d)*1.18;o(46.12,1.36,f,.112,2.72,.13,14933970)}for(let u=0;u<10;u++)o(46.1,1.96+.063*u,12.57,.142,.041,30.92,12960693)}var Wr,h2,p2=be(()=>{Wr=[-5.6,22.65],h2=[-5.6,22.65,28.87]});function ad(e,t){return t>-33.9&&t<-32.38&&e>7.18&&e<12.22?!0:e>7.18&&e<10.44&&t>=-32.38&&t<-30.21}function g2(e,t){let n=(d,f,h,m,x,g,_,T)=>e(d,f+t,h,m,x,g,_,T);n(9.27,-.11,-30.99,4.94,.22,6.62,12433316),n(9.27,2.87,-30.99,4.94,.15,6.62,15394264),n(12.88,.015,dc,2.28,.03,.14,10857128),n(12.88,2.55,dc,2.28,.44,.18,15394264),n(12.88,.004,-30.875,2.28,.008,6.39,12433316);for(let d of[11.79,13.96])n(d,1.24,dc,.1,2.48,.16,3750974);n(14.01,2.46,-31.01,.12,.72,6.72,15394264),n(11.76,2.46,-35.47,.14,.72,2.65,15394264),n(14.01,2.46,-35.47,.14,.72,2.65,15394264),n(12.88,2.53,-27.69,2.3,.54,.18,13748911),n(13.97,1.36,-27.82,.16,2.72,.26,13748911),n(12.88,.012,dc-.58,2.28,.024,1.01,5460820),n(12.88,.032,dc,2.26,.035,.115,10857128),n(9.21,.36,-27.77,4.82,.72,.16,13748911),n(9.21,.74,-27.8,4.82,.05,.27,15394264);for(let d=0;d<=6;d++)n(6.83+d*.79,1.73,-27.77,.055,2.08,.1,10857128);for(let d of[1.92,2.66])n(9.21,d,-27.77,4.82,.055,.1,10857128);n(8.95,.76,-28.55,3.36,.075,.76,8477758);for(let d of[7.46,10.44])n(d,.36,-28.55,.065,.72,.59,3750974);for(let d of[7.88,8.95,10.02]){n(d,.45,-29.28,.47,.06,.43,13476683),n(d,.72,-29.49,.47,.45,.055,13476683);for(let f of[-1,1])for(let h of[-1,1])n(d+f*.18,.22,-29.28+h*.17,.032,.44,.032,3750974)}n(9.15,2.74,-31.15,1.36,.08,.21,16775132),n(11.03,.24,-31.04,.86,.48,1.94,8477758),n(11.03,.49,-31.04,.9,.04,1.97,15394264);let c=-32.05,l=4.32,u=l/5;for(let d of[c,c+l])n(11.65,1.36,d,.57,2.72,.11,13748911);for(let d of[.055,2.65])n(11.65,d,c+l/2,.54,.11,l,8477758);for(let d of[-1,1]){let f=new Kt(1,.046,Math.SQRT2).rotateX(d*Math.PI/4);for(let h=0;h<5;h++)for(let m=0;m<3;m++){if((m+h)%2!==(d>0?0:1))continue;let x=.06+(m+.5)*u,g=c+(h+.5)*u;n(11.64,x,g,.51,u+.03,u+.03,8477758,f),n(11.91,x,g,.032,u+.03,u+.03,15394264,f)}}n(11.75,1.38,-26.57,.16,2.76,2.24,13748911),n(11.94,2.54,-26.56,.48,.51,2.22,13748911),n(12.88,.007,-27.63,2.26,.014,.09,11314839),n(12.71,.375,-25.51,2.8,.75,.18,13748911);for(let d=1;d<9;d++)n(12.71,d*.077,-25.606,2.8,.008,.014,6841947);for(let d=0;d<8;d++)n(11.38+d*.36,.35,-25.606,.009,.7,.014,6841947);for(let d of[11.4,12.78,14.03])n(d,.95,-25.51,.042,.5,.045,10857128);for(let d of[.85,1.19])n(12.66,d,-25.49,2.7,.052,.071,10857128)}var m2,dc,x2=be(()=>{Cn();m2=[6.8,11.75,12.4,15.24,-34.3,-27.68],dc=-34.14});function M2(e,t){return ad(e,t)?!0:e<12.19&&e>11.74&&t>-32.38&&t<-27.45||t>-26.2&&t<-25.4&&v2.some(n=>Math.abs(e-n)<1.02)||Math.abs(e-y2)<1.32&&t>-26.44&&t<-25.4||u2(e,t)?!1:e>39.42&&e<47.8&&t>32.6&&t<34.18||e>44.18&&e<45.7&&t>28.45&&t<33.36||e>44.18&&e<47.82&&t>28.45&&t<29.59?!0:_2.slice(0,3).some(([n,i,s,r])=>e>n+.32&&e<i-.32&&t>s+.32&&t<r-.32)}function S2(e,t){return ad(e,t)?cd:e<11.74||t>=pr?0:t<=28.1||e>=46.04?cd:e<43.84?0:Xr*Math.min(qr,Math.ceil((pr-t)/Hf))}function w2(e,t,n=[]){let i=_2.map(([s,r,a,o],c)=>[s,r,11.08,c===4?14.18:15.24,a,o]);i.push(m2,[48.16,48.35,12.45,15.24,-25.45,28.1],...n),i.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28]),pc(e,t,i)}function pc(e,t,n){let i=Math.min(...n.map(r=>r[2])),s=Math.max(...n.map(r=>r[3]));for(let r of t){let a=e.get(r);if(!a)continue;let o=[];for(let c of a){let[l,u]=c,d=l.elements;if(d[1]||d[2]||d[4]||d[6]||d[8]||d[9]||d[13]+d[5]/2<=i||d[13]-d[5]/2>=s){o.push(c);continue}let f=[[d[12]-d[0]/2,d[12]+d[0]/2,d[13]-d[5]/2,d[13]+d[5]/2,d[14]-d[10]/2,d[14]+d[10]/2]],h=f[0];for(let m of n){let x=[];for(let g of f){if([0,2,4].some(T=>g[T]>=m[T+1]||g[T+1]<=m[T])){x.push(g);continue}let _=g.slice();for(let T of[0,2,4]){if(_[T]<m[T]){let A=_.slice();A[T+1]=_[T]=m[T],x.push(A)}if(_[T+1]>m[T+1]){let A=_.slice();A[T]=_[T+1]=m[T+1],x.push(A)}}}f=x}for(let m of f){if(m===h){o.push(c);continue}let[x,g,_,T,A,p]=m;Math.min(g-x,T-_,p-A)>.001&&o.push([new ae().makeScale(g-x,T-_,p-A).setPosition((x+g)/2,(_+T)/2,(A+p)/2),u])}}e.set(r,o)}}function T2(e){function i(s,r,a,o,c){e((s+r)/2,c-.11,(a+o)/2,r-s,.22,o-a,9604741),e((s+r)/2,c+2.87,(a+o)/2,r-s,.15,o-a,14209730)}i(11.74,14.02,-52,-27.68,Xe),i(11.74,48.17,-27.68,-25.45,Xe),i(46.04,48.17,-25.45,30.04,Xe),i(39.1,48.17,pr,34.56,11.1),g2(e,Xe),e_(e),n_(e);for(let[s,r]of[[14,19.82],[21.78,28.9],[32.7,46.05]]){let a=r-s,o=Math.ceil(a/1.14),c=(s+r)/2;for(let l=0;l<=o;l++)e(s+l*a/o,Xe+.965,-25.5,.044,.45,.044,11646651);for(let l of[.86,1.18])e(c,Xe+l,-25.5,a,.052,.062,11646651)}e(30.025,Xe+.37,-25.49,32.05,.74,.17,14209730),e(30.025,Xe+.754,-25.49,32.05,.028,.194,15261899),e(46.05,Xe+.36,-25.2,.16,.72,.55,14209730);for(let s of[.88,1.19])e(46.05,Xe+s,-25.21,.068,.054,.62,11646651);d2(e,Xe);for(let s=-50;s<-34.5;s+=3.45){e(12.88,Xe+2.41,s,1.18,.06,.2,16119015);for(let r of[11.76,14])e(r,Xe+1.28,s,.055,2.56,.12,11646651)}}function e_(e){let t=(o,c,l,u,d,f,h)=>e(o,Xe+c,l,u,d,f,h);for(let o=16;o<46;o+=5.9){t(o,2.63,-26.56,.34,.35,2.24,14933452),t(o,2.52,-27.63,5.9,.58,.16,14933452),t(o,2.61,-25.5,5.9,.4,.18,14933452),t(o,1.35,-27.53,.42,2.7,.26,14933452),t(o,.075,-27.53,.44,.15,.29,4540745);for(let c=1;c<22;c++)t(o,.12*c,-27.391,.42,.007,.013,10065548);t(o+2.9,2.76,-26.55,1.25,.08,.18,16775906)}for(let o=1;o<10;o++)t(30.025,.077*o,-25.582,32.05,.009,.012,10065548);for(let o=0;o<90;o++)t(14+.355*o,.37,-25.582,.009,.74,.012,10065548);for(let o of[.9,2.39])t(30.8,o,-25.52,3.8,.29,.23,14933452);for(let o of[-1,1]){t(30.8+o*1.67,1.65,-25.52,.46,1.24,.23,14933452);for(let c=0;c<16;c++){let u=.32*(c+.5)/16,d=.32-Math.sqrt(.32*.32-u*u);for(let f of[-1,1])t(30.8+o*(1.44-.32+u),1.645+f*(.6-d/2),-25.52,.32/16,d,.23,14933452)}}let a=y2;t(a,.78,-25.86,1.96,.12,.64,10065548),t(a,.85,-25.86,1.73,.035,.48,4540745),t(a,1.03,-25.56,1.96,.53,.13,10065548);for(let o of[-1,1])t(a+o*.94,.65,-25.85,.11,1.3,.66,10065548),t(a+o*.43,1.12,-25.75,.047,.05,.26,11515574),t(a+o*.43,1.08,-25.88,.05,.11,.045,11515574);for(let o of v2){for(let c of[.37,.54,.72])t(o,c,-25.9,1.39,.024,.026,11515574);for(let c of[0,.14,.28])t(o,.37,-25.9+c,1.39,.022,.026,11515574);for(let c of[-.68,0,.68]){t(o+c,.55,-25.9,.028,.38,.027,11515574);for(let l of[.37,.72])t(o+c,l,-25.74,.025,.028,.34,11515574)}if(o===33.6)for(let c=-2;c<=2;c++)t(o+c*.26,.54,-25.74,.235,.3,.23,9849906),t(o+c*.26,.73,-25.74,.24,.16,.21,5268788)}t(48,1.27,-26.55,.12,2.54,2.12,3624018);for(let o of[-27.54,-26.58,-26.49,-25.54])t(47.91,1.25,o,.07,2.5,.064,11515574);for(let o of[.1,1.01,2.46])t(47.91,o,-26.54,.07,.08,2.05,11515574);for(let o of[-26.69,-26.39])t(47.85,1.13,o,.06,.34,.035,4540745)}function n_(e){e(43.85,11.11,33.42,9.5,.02,2.25,4736844);for(let o=0;o<33;o++)e(39.23+o*.28,11.123,33.42,.008,.004,2.25,7829113);for(let o=0;o<8;o++)e(43.85,11.123,32.42+o*.28,9.5,.004,.008,7829113);e(40.5,11.13,33.42,.53,.018,2.25,12434096),e(43.53,12.6,32.15,.6,3,.46,10262928),e(43.43,12.63,34.64,9.78,3.06,.19,10262928),e(46.09,13.21,31.14,.14,4.22,2.32,15263455),e(47.12,12.59,32.18,2.11,3.03,.19,15263455),e(50.68,11.04,33.42,5.06,.12,2.28,2697517);for(let o of[32.22,34.62])e(50.68,12.63,o,5.06,3.1,.12,8552311);e(50.68,14.17,33.42,5.06,.1,2.28,10262928),e(53.16,12.64,33.42,.08,3.1,2.28,3684411);for(let o=0;o<9;o++)e(50.82+o*.27,11.16+o*.15,33.42,.27,.16,2.12,6447713);for(let o of[41.75,42.44])e(o,11.96,32.31,.62,1.68,.58,11646651),e(o,12.25,32.61,.47,.68,.025,3618876),e(o,12.31,32.66,.081,.19,.11,11646651),e(o,11.91,32.68,.47,.046,.21,2697517),e(o,12.65,32.63,.19,.048,.033,11679054);e(45.24,12.54,34.47,.12,2.88,.12,11544624),e(44.72,12.51,34.46,.72,.93,.16,14867405);for(let o of[44.52,44.83])e(o,12.82,34.36,.086,.086,.04,13580598);e(43.76,13.34,31.04,.15,4.48,2.34,10262928);for(let o=0;o<6;o++)e(43.84,11.44+o*.58,31.04,.012,.014,2.33,7499624);for(let o of[30.07,31.91])e(43.9,11.99+(32-o)*.5,o,.16,.06,.056,11646651);e(43.88,12,32.24,.18,.055,.06,11646651),e(43.96,12,32.14,.06,.056,.25,11646651);for(let o of[43.32,46.9]){e(o,12.31,34.48,1.58,2.39,.09,11646651);for(let c=0;c<18;c++)e(o-.71+c*.083,12.34,34.42,.076,2.17,.045,c%2?9602420:11773077);e(o,12.41,34.38,1.59,.056,.053,11646651),e(o,12.27,34.38,.061,2.31,.054,11646651)}for(let o of[12.15,12.49,12.93])e(45.24,o,34.38,.16,.08,.18,10761769);e(44.94,12.21,34.34,.26,.22,.032,15591131),e(ko,bs-.12,(28.1+Vf)/2,2.2,.24,Vf-28.1,10262928),e(ko,15.24,30.26,2.2,.17,4.32,15263455);for(let o=0;o<qr;o++){let c=pr-Hf*(o+.5),l=11.1+(o+1)*Xr;e(ko,l-.12,c,2.2,.24,Hf,10262928),e(ko,l+.003,c+.125,2.18,.007,.029,12434096)}let r=pr-Vf,a=new fe(.029,.029,Math.hypot(r,Xr*qr),12);a.rotateX(-Math.atan2(r,Xr*qr)),e(43.96,(11.1+bs)/2+.91,(pr+Vf)/2,1,1,1,7566969,a);for(let o of[30.07,31.91])e(43.96,12.01+(pr-o)*.5,o,.05,.12,.05,11646651);e(43.86,12.23,31.84,.045,.13,.16,14601641),e(ko,bs+.18,28.15,2.2,.36,.15,10262928);for(let o=0;o<4;o++)e(ko,bs+.47+o*.2,28.15,2.2,.047,.05,11646651);for(let o of[43.92,45,46])e(o,bs+.72,28.15,.046,.76,.046,11646651);e(46.035,bs+.075,29.06,.055,.15,1.79,10262928),e(46.04,Xe+.005,29.06,.055,.015,1.79,11646651);for(let o=0;o<13;o++)e(46.09,Xe+1.83+o*.064,26.04,.13,.039,4.06,13092024);e(46.09,Xe+1.38,28.045,.13,2.76,.114,15263455),e(46.09,Xe+2.16,26.04,.15,.85,.068,15263455),e(47.91,Xe+1.38,28.03,.46,2.76,.39,15263455),e(47.91,Xe+.063,28.03,.49,.126,.41,2697517);for(let o=0;o<8;o++)e(47.675,Xe+.2+o*.35,28.03,.016,.009,.39,8157555);for(let o=0;o<5;o++)e(47.674,Xe+1.41,27.88+o*.075,.016,2.56,.009,8157555);for(let o=0;o<10;o++)e(48.062,Xe+.07+o*.088,29.17,.022,.008,1.78,8157555);for(let o=0;o<7;o++){let c=43.69-o*.3,l=bs+Xr*(o+1);e(c,l-.12,28.99,.3,.24,1.78,10262928);for(let u of[28.16,29.81]){e(c,l+.2,u,.31,.54,.12,10262928);for(let d=0;d<4;d++)e(c+.115-d*.075,l+.95+d*.0375,u,.087,.06,.055,11646651)}}e(42.57,14.04,29.89,2.67,3.47,.16,10262928);for(let o=0;o<5;o++)e(42.57,12.42+o*.57,29.802,2.67,.015,.02,7695976);e(43.84,13.19,29.96,.22,.06,.06,11646651),e(43.92,13.19,29.87,.057,.055,.18,11646651),e(41.47,bs+.93,28.98,.62,.24,1.82,10262928),e(41.21,bs+1.27,28.98,.12,.44,1.82,10262928);for(let o=0;o<3;o++)e(41.21,bs+1.59+o*.22,28.98,.05,.05,1.82,11646651);e(48.15,Xe+1.33,29.07,.16,2.66,1.94,15263455),e(48.04,Xe+1.65,29.07,.1,1.36,1.84,5859689);for(let o of[28.18,29.07,29.96])e(47.97,Xe+1.65,o,.06,1.38,.044,11646651);e(47.12,Xe+.006,1.17,1.93,.011,55.35,10262928)}var ko,pr,qr,Hf,Xr,Vf,bs,cd,Xe,_2,y2,v2,b2=be(()=>{p2();x2();Cn();ko=44.94,pr=32.28,qr=8,Hf=.3,Xr=.15,Vf=pr-qr*Hf,bs=11.1+qr*Xr,cd=(qr+1)*Xr,Xe=11.1+cd,_2=[[11.74,14.02,-52,-25.45],[11.74,48.17,-27.68,-25.45],[46.04,48.17,-27.68,30.04],[43.84,46.04,28.1,32.6],[39.1,48.17,32.28,34.56]],y2=20.8,v2=[24.4,27.2,33.6,44.65]});function _i(e,t){if(e.lowerRun){let n=e.end-e.lowerRun,i=e.lowerRun*e.lowerGrade;return t>=n?-e.drop+Math.max(0,e.end-t)*e.lowerGrade:-(e.drop-i)*Math.max(0,t-e.start)/(n-e.start)}return-e.drop*Math.max(0,Math.min(1,(t-e.start)/(e.end-e.start)))}function ld(e,t){return Pi.find(n=>e>=n.start&&e<=n.end&&Math.abs(t-n.z)<n.half-.24)}function E2(e,t,n){for(let i of Pi){if(e===i.level&&t<i.end+.15)return t>=i.start-.16&&Math.abs(n-i.z)<i.half-.24;if(e===0){if(t>-84.9&&t<i.start&&Math.abs(n-i.z)<i.half-.24)return!(i.level===-2&&Math.abs(t+81)<.48&&Math.abs(n-i.z)<.37);if(t>=i.start&&t<i.end&&Math.abs(n-i.z)<i.half+.2)return!1}}return e===0&&t>=Pi[0].start-.3&&t<=Pi[0].end+.3&&n>49.11&&n<50.43||e===0&&(t>-76.96&&t<-65.92&&Math.abs(n-54.21)<.45||t>-78.89&&t<-65.51&&Math.abs(n-56.86)<.45||Math.abs(t+65.89)<.44&&n>55.38&&n<57.27||n>49.48&&n<56.55&&t<-80.16&&t>-80.96)?!1:e===0&&t>-80.56&&t<-78.83&&n>47.4&&n<56.64||e===0&&t>-80.56&&t<-66&&n>54.4&&n<56.64?!0:null}function A2(e,t,n){function o(m,x,g,_,T,A,p,M){let S=m.end-m.lowerRun;if(m.lowerRun&&x<S&&S<g){o(m,x,S,_,T,A,p,M),o(m,S,g,_,T,A,p,M);return}let y=_i(m,g)-_i(m,x),v=Math.atan2(y,g-x),C=new Mt(new Kt(Math.hypot(g-x,y),p,T),new Ft({color:M,roughness:.87}));C.rotation.z=v,C.position.set((x+g)/2+Math.sin(v)*p/2,(_i(m,x)+_i(m,g))/2+A-Math.cos(v)*p/2,_),C.receiveShadow=C.castShadow=!0,e.add(C)}for(let m of Pi){let R=function(E,N,K,lt,ct){let ft=Math.round((N-E)/.162),Ct=Math.round((lt-K)/.162);for(let it=0;it<=ft;it++)t(E+it*(N-E)/ft,(lt+K)/2,y-ct,.062,lt-K,.148,10262928);for(let it=0;it<=Ct;it++)P(E,N,K+it*(lt-K)/Ct,ct,.063,.15)},D=function(E,N,K,lt,ct,ft){let Ct=new Kt,it=Ct.attributes.position;for(let Q=0;Q<it.count;Q++){let ot=it.getX(Q)<0?E:N;it.setY(Q,it.getY(Q)<0?ct(ot):ft(ot))}Ct.computeVertexNormals(),t((E+N)/2,0,K,N-E,1,lt,10262928,Ct)},U=function(E,N){let K=N.clone().sub(E),lt=E.clone().lerp(N,.5);t(lt.x,lt.y,lt.z,1,K.length(),1,12007720,V)[0].makeRotationFromQuaternion(new ti().setFromUnitVectors(new k(0,1,0),K.normalize())).scale(new k(1,E.distanceTo(N),1)).setPosition(lt)},{start:x,end:g,half:_,z:T,drop:A}=m,p=(x+g)/2,M=g-x,S=m.level===-2;o(m,x,g,T,_*2,0,.16,S?9472898:11183515),t((-82+x)/2,-.07,T,x+82,.14,2*_,10262928);for(let E of[-1,1]){let N=T+E*(_+.09);if(S&&E===1){let K=Pi[0].end;t((x+K)/2,-A/2-.01,N,K-x,A+.07,.18,10262928);let lt=new Gn;lt.moveTo(K,-A-.1);for(let ct of[K,g-m.lowerRun,g])lt.lineTo(ct,_i(m,ct));lt.lineTo(g,-A-.1),lt.closePath(),t(0,0,N-.09,1,1,1,10262928,new pi(lt,{depth:.18,bevelEnabled:!1}))}else S&&t(p,-A/2-.01,N,M,A+.07,.18,10262928);o(m,x,g,T+E*(_-.08),.16,.09,.1,12695978),S&&t(p,1.52,N,M,3.08,.18,10262928)}t(g-.1,-A+.026,T,.24,.036,2*_,3618873);for(let E=-_+.06;E<_;E+=.047)t(g-.1,-A+.05,T+E,.24,.017,.014,7828323);if(S){for(let N=g-.51;N>x+.12;N-=.42)o(m,N,N+.112,T,5.68,.007,.01,5459537);for(let N=x+.5;N<Pi[0].end-1.2;N+=2.4)o(m,N,N+1.2,T,.09,.014,.012,15458733);for(let N of[-1,1])o(m,x,Pi[0].end,T+N*2.64,.08,.017,.012,15131355);for(let N=x+3;N<-44.56;N+=5){let lt=(N<Pi[0].end?3.12:-.285)-.145;t(N,lt,T,.28,.29,5.96,10262928),t(N,lt-.17,T,.12,.065,1.24,16776423)}let E=new bi(16772828,46,18,1.7);E.position.set(x+10,_i(m,x+10)+2.24,T),e.add(E),t(-70,3.23,T,20,.22,6.02,10262928);continue}let y=T-_,v=-80.78,C=x+4.58,b=C+.19,P=(E,N,K,lt,ct,ft,Ct=10262928)=>t((E+N)/2,K,y-lt,N-E,ct,ft,Ct);P(v,x,.166,.18,.34,.36),P(v,b,.945,.18,.57,.36),R(v,b,.34,.66,.41),R(v,b,1.23,3.21,.15),P(v,b,3.31,.23,.2,.5),P(v,b,1.65,.61,3.35,.08,4736836),P(C-.18,b,.33,.18,.88,.36),P(b,g,1.95,.295,2.82,.33),P(x,b,-1.49,.39,3.32,.16);let G=g-1.14,W=E=>_i(m,E)-.16;D(x,b,y-.12,.24,W,()=>.335),D(b,g,y-.079,.158,W,E=>_i(m,E)+.84),D(b,g,y-.14,.28,E=>_i(m,E)+1.42,()=>.64),D(b,g,y-.33,.08,W,()=>.64);let V=new fe(.068,.068,1,12),z=new k(G,_i(m,G)+1.02,y-.19);U(new k(b,_i(m,b)+1.02,y-.19),z),U(z,z.clone().setZ(y-.39)),t(G,z.y,y-.28,.186,.186,.046,7828323,new fe(.5,.5,1,16).rotateX(Math.PI/2)),t(g-.6,_i(m,g-.6)+1.24,y-.27,.18,.15,.09,15131355),t(v+.11,.77,y+.05,.24,1.54,.12,7828323);let F=y+.015;t(g-.05,.17,T,.46,.56,2.94,10262928),t(g+.12,.461,T,.17,.046,2.95,7828323),n(g-.05,T,.46,2.94);let H=[x+1,g-5.45,g-.18];for(let E of H){t(E,1.68,T+_+.27,.52,3.36,.52,10262928);for(let N=1;N<6;N++)t(E,N*.565,T+_+.27,.526,.012,.526,7828323);n(E,T+_+.27,.52,.52)}for(let E of[g,g+5.8,g+11.6]){t(E,1.72,F,.55,3.44,.56,10262928),n(E,F,.55,.56),t(E,3.14,T,.54,.43,3.68,10262928);for(let N=1;N<6;N++)t(E,N*.565,F,.556,.012,.566,7828323)}t(g+5.8,3.44,T,12.14,.22,3.81,10262928),t(g+5.8,3.19,T+_+.22,12.14,.34,.47,10262928);for(let E of[-.29,.29])t(g+5.8,2.87,T+E,12,.077,.045,7828323);for(let E=0;E<47;E++)t(g+E*.255,2.85,T,.035,.048,.6,7828323);for(let E=0;E<4;E++)t(g+5.8,2.94,T-.19+E*.12,12,.058,.073,4802113);for(let E=0;E<3;E++)t(g-3.45,.618+E*.052,y+.017,6.3,.04,.04,7828323);t(g-.37,1.98,y-.038,.043,2.81,.043,7828323);let Y=document.createElement("canvas");Y.width=192,Y.height=512;let j=Y.getContext("2d");j.fillStyle="#efce52",j.fillRect(0,0,192,512),j.fillStyle="#953737",j.font="bold 50px sans-serif",j.textAlign="center";for(let[E,N]of["\u5B78\u7FD2\u751F\u6D3B\u79E9\u5E8F","\u91CD\u8996\u4EA4\u901A\u5B89\u5168"].entries())Array.from(N).forEach((K,lt)=>j.fillText(K,137-E*82,62+lt*57));j.fillStyle="#373239";for(let E of[52,137])j.fillRect(E-16,445,32,30);j.fillRect(48,417,94,22),j.fillRect(43,385,21,45);let q=new rn(Y);q.colorSpace=Ue;let $=new Mt(new Qe(.43,1.15),new wn({map:q}));$.position.set(g-.283,1.34,F),$.rotation.y=-Math.PI/2,e.add($);let w=E=>.25-1.66*(E-x)/M;D(x,g,T+_+.085,.17,W,w),D(x,g,T+_+.195,.39,E=>w(E)-.085,E=>w(E)+.02),D(x,g,T+_+.56,.76,E=>w(E)-.48,w),D(x,g,T+_+.97,.15,E=>w(E)-.48,()=>.42);for(let E of H)t(E,w(E)/2,T+_+.27,.52,.6-w(E),.52,10262928);let B=new Ga(1,0);for(let E=0;E<54;E++){let N=x+.31+E*.302;if(!H.some(K=>Math.abs(K-N)<.52)){t(N,w(N)+.24,T+_+.56,.36,.48,.52,4677429);for(let K=0;K<7;K++){let lt=E*7+K;t(N+.15*Math.cos(lt*3.12),w(N)+.42+.14*Math.sin(lt*3.7),T+_+.52+.22*Math.cos(lt*2.4),.205,.218,.222,[4349240,5667393,5795902,6520907][lt%4],B)}}}for(let E of[-1,1])t(g,-1.44,T+E*1.31,.46,3.4,.22,10262928);t(g,-.39,T,.52,.44,2.75,11774880),t(g-.28,-.39,T,.07,.39,2.73,7828323);for(let E of[-1,1])t(g-.322,-.39,T+E*1.356,.026,.39,.043,15131355);t(g-.34,-.39,T,.026,.24,.33,15131355),t(g+1,-.14,T,2,.26,2.75,10262928),t(g+1,-1.56,T+1.36,2,3,.18,12502456)}for(let m of[37.62,40.8,43.98,46.24,49.35])t(-81,1.59,m,.45,3.22,m===40.8?.23:.32,10262928),n(-81,m,.45,.26);for(let[m,x]of[[39.22,2.93],[42.38,2.93],[47.8,2.72]]){t(-81,2.69,m,.37,.48,x,12040629),t(-81.22,2.85,m,.07,.21,.36,3354164),t(-81.27,2.85,m,.036,.09,.07,14502215);for(let g=0;g<4;g++)t(-81.22,2.45+g*.057,m,.04,.013,x,7828323)}t(-81,1.5,45.12,.41,3,2.04,10262928),t(-81.23,1.64,45.16,.05,.65,1.16,15131355);let c=document.createElement("canvas");c.width=512,c.height=288;let l=c.getContext("2d");l.fillStyle="#eeeae5",l.fillRect(0,0,512,288),l.textAlign="center",l.fillStyle="#253e65",l.font="bold 83px sans-serif",l.fillText("\u8ECA\u8F1B\u51FA\u5165\u53E3",256,108),l.fillText("\u8ACB\u52FF\u505C\u8ECA",256,210),l.font="41px sans-serif",l.fillText("\u5BB6\u9F4A\u9AD8\u4E2D",394,267);let u=new rn(c);u.colorSpace=Ue;let d=new Mt(new Qe(1.16,.65),new wn({map:u}));d.position.set(-81.265,1.64,45.16),d.rotation.y=-Math.PI/2,e.add(d),t(-81.25,1.02,45.15,.08,.33,.16,7828323),t(-81.27,2.27,46.19,.1,.2,.14,12466483),t(-80.62,1.14,49.45,.92,2.28,.09,3422525),t(-80.15,1.13,49.49,.056,2.26,.07,7828323),t(-80.44,1.71,49.51,.31,.18,.02,15131355),t(-72.43,.039,55.51,12.86,.062,2.21,12170409),t(-79.57,.039,52.91,1.92,.062,7.41,12170409),t(-79.48,.073,49.56,1.94,.015,.31,4472632);for(let m=0;m<44;m++)t(-80.41+m*.043,.088,49.56,.018,.019,.3,7828323);for(let m=0;m<33;m++)t(-80.43+m*.445,1.14,56.94,.22,1.54,.23,10262928);t(-79.55,.215,56.86,2.16,.43,.24,10262928),t(-80.62,.225,53.1,.23,.45,7.46,10262928),t(-80.62,1.1,51.2,.24,2.2,3.3,10262928);for(let m=0;m<9;m++)t(-80.62,1.14,52.99+m*.44,.24,1.54,.226,10262928);for(let m of[.18,.257])t(-80.47,m,53.04,.034,.034,7.14,7828323),t(-73.28,m,56.61,14.4,.034,.034,7828323);t(-77.46,1.8,49.32,1.98,.56,.31,10262928);for(let m=0;m<9;m++)t(-78.37+m*.226,2.69,49.32,.071,1.38,.25,10262928);for(let m=0;m<7;m++)t(-77.46,2.08+m*.213,49.32,1.98,.062,.25,10262928);n(-77.48,52.02,1.74,4.38),t(-77.48,.18,52.02,1.74,.36,4.38,10262928);let f=new fe(1,1,1,24);t(-77.62,.404,53.32,.56,.105,.56,9481404,f),t(-77.62,1.69,53.32,.087,2.51,.087,9677232,f),t(-77.62,.74,53.32,.092,.64,.092,8431295,f);let h=f.clone().rotateZ(Math.PI/2);t(-77.62,2.96,53.32,.14,.5,.5,10262928,h),t(-77.54,2.96,53.32,.022,.445,.445,9544613,h),t(-77.38,1.84,51.83,.46,3.68,.49,10262928),t(-77.38,.57,50.46,.45,.35,2.3,10262928);for(let m=0;m<=10;m++)t(-77.38,2.15,49.39+m*.22,.19,2.86,.069,10262928);for(let m=0;m<=13;m++)t(-77.38,.79+m*.215,50.49,.19,.07,2.33,10262928)}var Pi,C2=be(()=>{Cn();Pi=[{level:-1,z:47.8,half:1.35,start:-78.5,end:-61.56,drop:3.1},{level:-2,z:40.8,half:3,start:-79,end:-50.06,drop:6.2,lowerRun:7,lowerGrade:.15}]});function mc(e,t){return!(t>=41.26&&t<=46.31&&e>=-50.13&&e<-48.56)&&Math.abs(e- -46.1)>2.46||t<31.46||t>53.39?null:t>49.4?.07+.32*(53.39-t)/3.99:.39*Math.min(1,(t-31.46)/13.34)}function I2(e,t){return t>=41.26&&t<=46.31&&e>=-46.1-2.46-1.57&&e<-46.1-2.46+.48?t>41.64&&t<45.39&&e>-46.1-2.46-1.19:t<30||t>50.05||Math.abs(e- -46.1)>2.46+.14?null:Math.abs(e- -46.1)<2.46-.48}function D2(e,t){for(let c=0;c<5;c++){let l=11.2+3.92*c,u=l+3.92/2,d=t(-48.32,l);e(-48.32,(d+2.79)/2,l,.31,2.79-d,.34,10262928),c>=3&&e(-48.32,d+.97,l,.43,1.94,.45,2512957),e(-48.82,2.67,l,1.49,.32,.37,12434096),e(-49.2,1.03,u,.15,3.31,3.92-.15,7960941);for(let f=0;f<25;f++)e(-49.11,-.4+f*.117,u,.046,.039,3.92-.24,11250325);e(-48.9,-.46,u,.81,.63,3.92-.16,12434096),e(-48.78,2.63,u,1.12,.19,3.92,12434096)}e(-48.13,2.8,21,.22,.22,19.6,6576721);let a=(53.39-31.46)/110;for(let c=0;c<110;c++){let l=31.46+(c+.5)*a,u=mc(-46.1,l);e(-46.1,u-.034,l,2*2.46,.068,a+2e-4,l<33?12156521:12434096)}for(let c of[-1,1]){let l=-46.1+c*2.378;if(c>0)e(l,1.65,38.5,.164,3.24,15.6,10262928);else{e(l,1.65,35.98,.164,3.24,10.56,10262928),e(l-1.57,1.65,43.78,.164,3.24,5.04,10262928),e(l-.77,1.65,41.26,1.57,3.24,.16,10262928),e(l-.77,3.31,43.78,1.57,.24,5.04,12434096);for(let u=0;u<26;u++){let d=41.26+(u+.5)*5.05/26;e(l-.77,mc(l-.77,d)-.17,d,1.57,.34,5.05/26+2e-4,12434096)}e(l-.89,.57,46.11,1.28,1.13,.42,10262928);for(let u of[-1.28,-.85,-.46]){e(l+u,1.27,46.11,.29,.27,.29,9983039);for(let d=0;d<7;d++)e(l+u+.09*Math.sin(d*2.4),1.49+d%3*.06,46.11+.09*Math.cos(d*2.4),.115,.16,.104,d%2?4809271:7576642)}}e(l,.59,47.97,.164,1.15,3.92,10262928),e(l,1.19,47.97,.22,.065,3.92,12434096);for(let u of[31,35.98,40.96,46.03])e(l,1.74,u,.39,3.48,.55,10262928)}for(let c of[31,35.98,40.96,46.03])if(e(-46.1,3.11,c,4.92,.4,.55,10262928),c<45)for(let l of[-1,1])e(-46.1+l*.94,3.15,c+2.48,1.27,.076,.21,16775134);e(-46.1,3.31,38.6,4.92,.24,15.4,12236463);for(let c of[45.62,46.17]){e(-46.1,2.69,c,4.77,.065,.05,5658197);for(let l of[-2.29,0,2.29])e(-46.1+l,2.9,c,.043,.39,.04,10262928)}for(let c=-10;c<=10;c++)e(-46.1+c*.235,2.74,45.895,.035,.056,.64,7697265);for(let c=0;c<4;c++)e(-46.1,2.81,45.72+c*.11,4.76,.072,.074,4539209);let o=-46.1-2.46;e(o+.25,1.57,34.92,.114,3.14,.114,9778731),e(o+.28,1.19,34.27,.25,1.41,.87,14078660);for(let c of[34.05,34.43])e(o+.42,1.72,c,.04,.12,.13,11218468);for(let c of[-1,1])for(let l=1;l<=4;l++)e(-46.1+c*(2.46-.164),l*.64,c<0?35.98:38.5,.016,.014,c<0?10.56:15.52,7761768);for(let c=0;c<103;c++){let l=31.95+c*.175,u=mc(-46.1,l)+.87;e(-46.1+2.46-.4,u,l,.058,.058,.18,7828323),c%5===0&&e(-46.1+2.46-.27,u-.044,l,.28,.05,.05,7828323)}for(let c of[39.66]){e(o+.206,2.18,c,.072,.74,1.59,6517888);for(let l of[1.79,2.57])e(o+.273,l,c,.143,.058,1.7,12434096)}for(let c of[37.8,35.8])e(-46.1-2.46+.21,1.54,c,.06,2.47,1.52,6380885),e(-46.1-2.46+.26,2.14,c,.045,.71,1.32,6517888);e(-46.1-2.46+.32,.67,36.92,.22,.65,.22,11810598),e(-46.1-2.46+.32,1.04,36.92,.13,.1,.11,5198419)}var R2,P2,L2,N2=be(()=>{R2=[-48.56,-43.64,.004,3.19,30,53.39],P2=[-46.1-2.46-1.57,-46.1-2.46+.04,.004,3.19,41.26,46.31];L2=[-49.29,-47.08,-1.08,2.69,11.15,30.02]});function U2(e,t,n){let i=new Map,s=(r,a,o)=>r*1e4+(a+20)*100+o;for(let r of t)for(let[a]of e.get(r)||[]){let o=a.elements;if(o[1]||o[2]||o[4]||o[6]||o[8]||o[9])continue;let c=Math.abs(o[0])/2+.16,l=Math.abs(o[10])/2+.16,u=Math.abs(o[5])/2,d=Math.max(-20.6,o[12]-c),f=Math.min(18,o[12]+c),h=Math.max(29.9,o[14]-l),m=Math.min(48,o[14]+l);if(d>f||h>m)continue;let x=[d,f,h,m];for(let g=1;g<=4;g++){let _=n(g);if(!(o[13]+u<=_+.23||o[13]-u>=_+1.8))for(let T=Math.floor(d);T<=f;T++)for(let A=Math.floor(h);A<=m;A++){let p=s(g,T,A);i.has(p)||i.set(p,[]),i.get(p).push(x)}}}return(r,a,o)=>{if(a<-20.6||a>18||o<29.9||o>48)return!1;let c=i.get(s(r,Math.floor(a),Math.floor(o)));return!!c&&c.some(([l,u,d,f])=>a>=l&&a<=u&&o>=d&&o<=f)}}var F2=be(()=>{});function On(e,t,n,i,s,r,a=nn,o=[t+.29,n-.29,i+.29,s-.29]){a&&z2.push([t,n,i,s,r,a]),Yr(e,...o,r)}function Es(e,t,n,i,s,r,a,o,c,l){let u=Math.hypot(i,s),d=i/u,f=s/u,h=(_,T)=>Math.min(1,Math.max(0,((_-t)*d+(T-n)*f)/u)),m=(_,T)=>a+(o-a)*(c?Math.min(c,1+Math.floor(h(_,T)*c))/c:h(_,T)),x=Math.abs(f)*(r/2-.27),g=Math.abs(d)*(r/2-.27);Yr(e,Math.min(t,t+i)-x,Math.max(t,t+i)+x,Math.min(n,n+s)-g,Math.max(n,n+s)+g,m),k2.push({x:t,z:n,dx:i,dz:s,w:r,a,b:o,count:c,c:l,length:u,ex:d,ez:f})}function fd(e,t,n){for(let i of B2)if(e===i.k&&Go(t,n,i.l-1e-6,i.r+1e-6,i.n-1e-6,i.s+1e-6))return typeof i.h=="function"?i.h(t,n):i.h}function hd(e,t,n){return fd(e,t,n)}function ud(e,t,n,i,s){if(e<0||e>3)return null;if(Go(i,s,-56.65,-52.08,41.1,42)&&Go(t,n,-56.66,-52,41,42.1)){if(e===0&&t<-53.03&&i>=-53.03)return 1;if(e===1&&t>=-53.03&&i<-53.03&&s>=41.11&&s<=41.99)return 0}if(e===1&&Go(i,s,-56.54,-53.03,40.83,42.36))return!1;if(e>0&&i>14.91&&i<16.23&&Math.abs(s+41.2)<.1){if(n<-41.2&&s>=-41.2&&e<3)return e+1;if(n>=-41.2&&s<-41.2&&e>1)return e-1;if(n>=-41.2&&s<-41.2)return!1}let r=fd(e,t,n),a=fd(e,i,s);return a!==void 0?e===1&&Go(i,s,10.53,11.84,-41.2,-40.32)||e>0&&Go(i,s,16.53,17.45,-38.63,-37.81)||e===1&&(Math.abs(i-1.98)<.51||Math.abs(i-8.69)<.51)&&s<-28.46||r!==void 0&&Math.abs(r-a)>.2||e===0&&r===void 0&&i<-49&&s<46||e===1&&i>-49.2&&i<-48.74&&s>30.12&&s<31.32||e===1&&i<-49.12&&i>-49.68&&s>30.12&&s<31.43||e===1&&i>-48.27&&i<-47.64&&s>-11.73&&s<-11.33||e===1&&r===void 0&&i>-49.94&&s>20&&s<31.88?!1:e:r===void 0||e===0&&(n>53||t>-48.4)||e===1&&(t<-49.9&&n>32.7||t<-49.9&&n>18&&n<20||t<-49.7&&n>11.5&&n<12||t<-52&&n>40.65&&n<42)||e===3&&(n>-37.75||i>12.07&&i<13.68&&s<=-41.19)?null:!1}function G2(e,t){function n(f,h,m,x,g,_,T=.16){e((f+h)/2,g-T/2,(m+x)/2,h-f,T,x-m,_)}function i(f,h,m,x,g,_,T=Ws){e((f+h)/2,g+_/2,(m+x)/2,h-f,_,x-m,T)}function s(f,h,m,x,g,_,T,A){let p=x-f,M=_-m,S=Math.hypot(p,M),[y]=e((f+x)/2,(h+g)/2,(m+_)/2,S,T,T,A),v=new ae().makeRotationY(-Math.atan2(M,p)).multiply(new ae().makeRotationZ(Math.atan2(g-h,S)));v.scale({x:Math.hypot(S,g-h),y:T,z:T}),y.copy(v.setPosition((f+x)/2,(h+g)/2,(m+_)/2))}function r(f,h,m,x,g,_=g,T=te,A=!1){let p=Math.hypot(m-f,x-h),M=Math.ceil(p/(A?.16:1.22));for(let S of[.1,.77,1.03])s(f,g+S,h,m,_+S,x,.047,S>1&&T===te?an:T);for(let S=0;S<=M;S++){let y=S/M,v=A&&S%7?.021:.046;e(f+(m-f)*y,g+(_-g)*y+.52,h+(x-h)*y,v,1.04,v,T)}}for(let[f,h,m,x,g,_]of z2)if(n(f,h,m,x,g,_),_===As){let T=Math.ceil((x-m)/.105);for(let A=0;A<T;A++)e((f+h)/2,g+.002,m+(A+.5)*(x-m)/T,h-f,.004,.007,3681576)}for(let{x:f,z:h,dx:m,dz:x,w:g,a:_,b:T,count:A,c:p,length:M,ex:S,ez:y}of k2){let v=A||Math.ceil(M/.105);for(let C=0;C<v;C++){let b=(C+.5)/v,P=_+(T-_)*(A?(C+1)/v:b),R=A?.21:.135,[G]=e(f+m*b,P-R/2,h+x*b,m?M/v:g,R,m?g:M/v,A?p:[7033158,8412491,7952199][C%3]);A?e(f+m*C/v+S*.024,P+.002,h+x*C/v+y*.024,m?.024:g-.06,.005,m?g-.06:.024,Ii):G.multiply(new ae().makeScale(m?.967:1,1,x?.967:1))}for(let C of[-1,1]){let b=f+y*C*(g/2-.067),P=h-S*C*(g/2-.067);r(b,P,b+m,P+x,_,T,A?an:te,!A),s(b,_-.06,P,b+m,T-.06,P+x,.14,A?nn:Ii)}}for(let f=0;f<23;f++)e(-81.14,2.15+f*.019,47.8,.06,.016,2.57,8685699);for(let f=0;f<17;f++)e(-80.64,1.12,49.78+f*.19,.19,1.84,.115,7433829);e(-81.01,1.09,46.05,.31,2.18,.86,3490386),e(-60.82,-1.94,46.59,.68,1.26,.24,te);for(let f of[-.14,.14])e(-60.82+f,-1.54,46.72,.098,.09,.035,xc);for(let f=0;f<5;f++){let h=-65+f*2.68;e(h,.55,54.2,.37,1.09,.38,nn),e(h+1.31,.44,54.2,2.27,.87,.24,nn)}for(let f=0;f<16;f++){let h=f*Math.PI/32;e(-49.4+1.96*Math.sin(h),.51,52.34+1.96*Math.cos(h),.24,1,.24,nn)}let a=new Vn(.305,.028,6,24),o=new Ft({color:2172458});for(let f=0;f<3;f++){let h=-58.8+f*1.52,m=48.84;for(let x of[-.49,.49]){let g=new Mt(a,o);g.position.set(h+x,-2.775,m),t.add(g);for(let _=0;_<4;_++){let T=.29*Math.cos(_*Math.PI/4),A=.29*Math.sin(_*Math.PI/4);s(h+x-T,-2.775-A,m,h+x+T,-2.775+A,m,.01,an)}}for(let x of[-.49,.49])s(h+x,-2.77,m,h+x*.54,-2.25,m,.04,Ii);s(h-.28,-2.28,m,h+.28,-2.28,m,.04,an),s(h-.49,-2.77,m,h,-2.72,m,.03,an),s(h,-2.72,m,h+.28,-2.28,m,.045,an),s(h,-2.72,m,h-.28,-2.28,m,.035,Ii),e(h+.27,-2.24,m,.23,.063,.14,3288876),e(h-.29,-2.24,m,.045,.05,.43,Ii)}e(-60.81,-1.98,46.73,.61,.9,.024,13617849),e(-60.81,-1.56,46.75,.37,.07,.026,xc),e(-61.43,-.55,47.8,.48,.48,2.72,nn),e(-80.75,1.13,46.05,.07,2.26,.85,3359574),e(-80.7,1.42,46.05,.02,.14,.36,te);for(let f=0;f<12;f++)e(-80.79,2.21+f*.021,47.8,.03,.018,2.51,12895935);for(let f=0;f<7;f++)e(-50.54+f*.31,.364,44.38,.009,.009,2.79,14992547);for(let f=0;f<9;f++)e(-49.63,.364,43.08+f*.31,2.13,.009,.009,14992547);e(-49.62,1.1,43.32,1.3,.062,.5,9332556);for(let f of[-50.18,-49.06])for(let h of[43.14,43.5])e(f,.73,h,.038,.74,.038,an);e(-49.1,.53,43.35,.44,.34,.38,13406878),i(-50.8,-48.46,42.92,43.02,.36,1.71,nn),e(-49.63,2.49,42.98,2.35,.82,.05,Wf);for(let f=0;f<5;f++)e(-50.77+f*.57,2.5,43.03,.044,.9,.05,te);for(let f of[43.36,43.84])e(-49.56,3.04,f,2.58,.08,.064,an);for(let f=0;f<11;f++)e(-50.76+f*.24,3.05,43.6,.045,.05,.52,an);i(-56.59,-50.69,45.16,45.32,.36,4.84,nn),i(-54.15,-50.69,43.11,43.26,.38,2.94,nn),i(-56.68,-56.53,40.75,45.19,.34,2.94,nn);for(let f=0;f<17;f++)e(-56.6,4.5,40.78+.27*f,.14,2.46,.073,Ws);for(let f=0;f<10;f++)e(-56.6,3.28+.27*f,42.97,.14,.069,4.41,Ws);e(-56.51,3.13,44.13,.04,.38,.31,te);for(let f of[-1,1])e(-56.48,3.13+f*.085,44.13,.024,.14,.21,f===1?15051584:xc);i(-53.63,-51.67,42.94,43.03,3.68,2.98,11060434),n(-53.63,-51.67,42.43,43.02,3.73,te);for(let f of[-53.42,-52.34,-51.78])e(f,4.97,42.45,.085,2.57,.11,te);e(-52.61,6.23,42.45,1.76,.12,.11,te),e(-52.07,5.02,42.46,.45,2.48,.11,9349823),n(-51.56,-49.5,36.45,37.54,3.712,12434096),i(-51.56,-49.5,37.43,37.54,3.7,2.94,13882308),e(-50.54,6.37,36.52,1.91,.53,.095,Wf);for(let f of[-51.48,-50.54,-49.6])e(f,5.18,36.49,.067,2.95,.115,te);for(let f of[6.07,6.66])e(-50.54,f,36.49,1.98,.055,.12,te);for(let f=0;f<15;f++)e(-50.46+.056*f,4.89,36.53,.053,2.31,.092,f%2?te:11913150);e(-51.42,4.9,36.95,.068,2.28,.91,12567994);for(let f=0;f<14;f++)e(-52.88,4.51+f*.068,42.41,.88,.059,.069,11823666);e(-52.14,5.31,42.39,.27,.27,.035,3561879),r(-56.42,45.07,-54.15,45.07,2.364),r(-56.43,45.07,-56.43,43.29,2.364),r(-56.43,42.31,-56.43,40.88,3.032),r(-56.43,40.88,-54.15,40.88,3.032),r(-49.15,30.16,-48.8,30.16,3.7),r(-46.81,30.14,-46.81,32.04,3.7),r(-46.81,32.04,-49.77,32.04,3.7),r(-46.81,18.11,-46.81,19.96,Ge),r(-49.14,18.11,-46.81,18.11,Ge);for(let f of[20,23.5,27,30])e(-46.91,1.54,f,.21,3.08,.21,nn);function c(f,h,m,x=!1){let g=(_,T,A,p,M)=>e(f+(x?_:0),m+T,h+(x?0:_),x?A:.1,p,x?.1:A,M);g(0,1.15,1.49,2.3,Wf);for(let _ of[-.75,0,.75])g(_,1.16,.13,2.36,an);for(let _ of[.12,.96,2.32])e(f,m+_,h,x?1.63:.14,.09,x?.14:1.63,te)}c(-51.72,19,Ge),e(-51.14,Ge+.012,19,.68,.024,1.16,9123130),i(-51.99,-51.84,-14.4,11.2,Ge,3.04),n(-52,-49.12,-14.4,11.2,Ge+3.17,Ws);for(let f=0;f<=6;f++){let h=10.8-f*4;e(-51.68,Ge+1.52,h,.48,3.04,.48,Ws),e(-50.5,Ge+2.91,h,2.72,.28,.4,te),f<5&&c(-51.8,h-1.4,Ge)}for(let[f,h]of[[-14.4,-11.73],[-9.56,11.21]])i(-49.32,-49.16,f,h,Ge,.87),r(-49.22,f,-49.22,h,Ge+.24);i(-49.35,-49.14,-6.4,-3.16,Ge,3),i(-51.92,-49.16,-14.45,-14.31,Ge,3.14),e(-51.73,Ge+1.15,-10.78,.19,2.3,1.62,an),e(-51.62,Ge+1.15,-10.78,.024,2.3,.018,Ii),e(-51.61,Ge+1.48,-9.84,.04,.21,.15,Ii),r(-49.19,-9.62,-45.72,-9.62,Ge),r(-49.19,-11.65,-47.76,-11.65,Ge);for(let[f,h,m,x]of[[-45.72,-11.73,-9.6,Ge],[-47.74,-22.95,-20.73,De]])r(f,h,f,m,x);r(-47.76,-22.94,-45.66,-22.94,De);for(let f of[-11,-16,-21])e(-46.87,1.34,f,.19,2.68,.19,nn);for(let f of[-45.55,-41.3,-37.14,-33,-27.84])e(f,1.31,-20.94,.22,2.71,.22,nn),e(f,2.56,-21.86,.26,.18,2.23,nn);for(let f=0;f<9;f++)e(-48.15-f*.311,Ge+.13+f*.166,-20.52,.312,.19,1.71,nn);i(-51.3,-47.81,-21.54,-21.38,Ge,3,te),i(-51.3,-47.81,-19.65,-19.5,Ge,3,te);for(let f=0;f<7;f++)e(-47.83,Ge+1.55,-21.44+f*.29,.054,2.92,.052,an);for(let f of[-22.94,-19.24,-15.5,-11.91])e(-47.91,Ge+1.43,f,.27,2.97,.28,Ws);for(let f=0;f<4;f++){let h=-46.81+f*2.31;e(h,4.23,-23.44,2.33,2.16,.07,12373965);for(let m of[3.18,4.64,5.31])e(h,m,-23.36,2.37,.066,.071,6832202);e(h-1.14,4.23,-23.34,.055,2.23,.08,6832202)}i(-37.24,-26.54,-23.19,-23.01,De,3.22,te),c(-36,-22.94,De,!0);for(let f of[-36.95,-33.95,-30.95,-27.95])e(f,De+1.61,-22.91,.35,3.22,.36,12355684);n(-37.14,-26.54,-23.15,-20.7,De+3.38,Ws),r(-37,-20.84,-36.1,-20.84,De,De,6634582),r(-34.52,-20.84,-24.35,-20.84,De,De,6634582),e(-29.55,De+.51,-20.857,8.54,.83,.029,9912140);for(let f=0;f<6;f++)e(-31.44+f*.8,De+.55,-20.88,.63,.16,.022,15119946);r(-24.38,-20.85,-24.38,-24.68,De,De,6634582),r(-26.44,-23,-26.44,-29.3,De,De,6634582);for(let f=0;f<11;f++){e(-35.31,De-.24-.18*f,-20.54+f*.28,1.7,.19,.28,nn);for(let h of[-36.1,-34.52])e(h,De+.25-.18*f,-20.54+f*.28,.086,.99,.085,6634582)}for(let f of[-36.1,-34.52])s(f,De+.78,-20.6,f,De-1.02,-17.7,.069,6634582);for(let f=0;f<153;f++){let h=(f+.5)/153;e(-24.288+27.968*h,De+.89*h+.008,-25.55,.179,.015,1.74,f%2?As:7952712)}r(-24.26,-26.38,3.63,-26.38,De,Le,te,!0),r(3.67,-24.69,5.61,-24.69,Le),r(5.61,-24.69,5.61,-26.53,Le),i(-26.51,-22.49,-29.48,-29.37,De,3.42),i(-22.5,-5.28,-29.49,-29.38,Le,3.2),i(-.53,11.82,-29.49,-29.38,Le,3.2),n(-26.52,14,-29.48,-26.49,Le+3.25,te);for(let[f,h]of[[-22.5,-1.48],[1.31,3.68],[5.68,14]])i(f,h,-26.67,-26.51,Le,.8),r(f,-26.57,h,-26.57,Le+.33);for(let f=0;f<9;f++){let h=-22.25+4*f;e(h,Le+1.52,-29.18,.42,3.04,.36,Ws),e(h,Le+2.95,-27.97,.44,.24,2.9,te),!(f>=8||f===4||f===5)&&(f%3===0&&c(h+1.14,-29.29,Le,!0),f!==7&&(e(h+2.89,Le+1.68,-29.32,1.78,1.33,.075,Wf),e(h+2.89,Le+.991,-29.21,1.89,.061,.23,te)))}for(let f=0;f<9;f++){let h=-22.25+4*f;if(e(h+1.45,Le+3.034,-27.93,1.38,.055,.2,16775913),f<6||f===7)for(let m=0;m<9;m++)e(h+1.86,Le+.087*(m+1),-26.678,3.68,.006,.012,Ii);f<7&&f!==4&&f!==5&&e(h+2.89,Le+1.68,-29.265,.047,1.33,.056,te)}n(-5.28,-.53,-30.45,-29.4,Le,nn);for(let f of[-5.26,-.58])i(f-.05,f+.05,-34.65,-29.4,2.15,4.73);for(let f=0;f<11;f++)for(let h of[-1,1]){let m=Le+h*.161*(f+1),x=-30.61-f*.306;e(-2.92+h*1.07,m-.095,x,2.06,.19,.307,nn),e(-2.92+h*.09,m+.41,x,.045,.82,.045,an)}for(let f=0;f<10;f++)e(-5.06,Le+.83+f*.042,-29.55,.14,.028,.079,an);for(let f of[-1,1])s(-2.92+f*.09,Le+.84,-30.46,-2.92+f*.09,Le+.84+f*1.77,-33.84,.06,an);e(-5.03,Le+.5,-29.74,.29,1,.28,xc);let l=new Gn;l.moveTo(-1.4,0),l.lineTo(1.4,0),l.lineTo(1.4,3.22),l.lineTo(-1.4,3.22),l.closePath();let u=new ks;u.absarc(0,1.48,.7,0,Math.PI*2,!0),l.holes.push(u);let d=new Mt(new pi(l,{depth:.26,bevelEnabled:!1,curveSegments:32}),new Ft({color:te}));d.position.set(-.085,Le,-26.79),t.add(d);for(let f of[-18,-12,-7,2.7,6.3,10.4])e(f,Le+1.51,-26.73,.33,3.02,.38,Ws),e(f,Le+2.94,-27.99,.34,.24,2.77,te);for(let f of[1.98,8.69])e(f,Le+.68,-29.05,.56,1.36,.52,an),e(f,Le+.94,-28.78,.36,.42,.032,3691862),e(f,Le+.69,-28.69,.53,.06,.26,te);for(let f=1;f<=3;f++){let h=ls[f];if(f!==3){n(6.8,14.13,-37.8,-29.4,h+3.32,te),i(6.73,6.84,-37.8,-29.4,h,3.17,te),i(13.96,14.11,-37.8,-29.4,h,3.17,f===1?15053606:12147009),i(6.8,11.85,-29.49,-29.39,h,3.12,te),i(6.8,11.89,-37.8,-37.7,h,3.11,te),e(6.91,h+1.48,-33.42,.07,2.11,6.15,3422007);for(let m=0;m<7;m++)e(6.96,h+1.08+m*.188,-33.62,.015,.014,3.4-m%3*.5,9539196);for(let m=0;m<6;m++)e(11.63,h+1.31,-30.01-m*.63,.42,2.62,.044,11371353);for(let m=0;m<6;m++)e(11.63,h+m*.51,-31.59,.43,.039,3.18,12490092);for(let m=0;m<2;m++){let x=-31.8-4*m;e(9.23,h+.757,x,2.86,.077,.88,te);for(let g of[-1.22,1.22])e(9.23+g,h+.37,x,.062,.74,.71,an);for(let g of[-1,1])for(let _=0;_<3;_++){let T=8.35+_*.88;e(T,h+.45,x+g*.78,.43,.05,.42,te),e(T,h+.68,x+g*.972,.43,.49,.045,[14986055,9874339,13463350][_]);for(let A of[-.17,.17])e(T+A,h+.22,x+g*.78,.03,.44,.33,an)}}for(let m=0;m<3;m++)e(12.96,h+3.1,-30.5-2.69*m,.2,.064,1.47,te);e(13.67,h+.79,-36.3,.48,1.58,.76,an),e(13.42,h+.98,-36.3,.05,.5,.52,3752774),e(13.32,h+.76,-36.3,.25,.048,.55,te)}n(9.87,23.2,-41.18,-37.81,h+3.34,te),i(9.8,9.94,-41.2,-37.8,h,3.24),i(23.07,23.21,-41.2,-37.8,h,3.24),i(14.12,23.1,-37.92,-37.81,h,.96,nn),f!==3?i(9.84,14.58,-41.31,-41.18,h,3.35,te):(i(9.84,11.75,-41.31,-41.18,h,3.35,te),i(14,14.58,-41.31,-41.18,h,3.35,te),n(11.74,14.02,-46.6,-41.2,h,12433316),i(11.66,11.76,-46.6,-41.2,h,2.91,te),i(13.98,14.1,-46.6,-41.2,h,2.91,te),n(11.74,14.02,-46.6,-41.2,h+2.91,te)),i(16.52,19.4,-41.31,-41.18,h,3.35,te),i(21.34,23.11,-41.31,-41.18,h,3.35,te),e(17.6,h+1.16,-41.12,1.41,2.32,.12,an),e(17.6,h+1.16,-41.045,.021,2.32,.035,Ii),e(18.83,h+1.49,-41.074,.68,.42,.043,te),e(18.83,h+1.65,-41.048,.65,.087,.02,2834512),e(16.99,h+1.1,-38.17,.42,1.38,.46,xc),e(16.99,h+1.48,-38.416,.3,.12,.045,te);for(let m=0;m<11;m++)e(17.6,h+1.06+m*.157,-37.84,1.39,.072,.21,Ii);i(9.92,11.89,-37.91,-37.79,h,3.13,te),e(17.6,h+1.22,-41.02,.028,2.42,.03,3685186);for(let m of[-1,1])e(17.6+m*.74,h+1.19,-41.01,.091,2.38,.12,10724776),e(18.83+m*.142,h+1.46,-41.045,.24,.16,.022,m===1?10924189:13217157);e(17.6,h+2.34,-41.01,1.55,.12,.12,10331051);for(let m of[1.04,1.16])e(18.45,h+m,-40.99,.07,.07,.06,Ii);for(let m of[11.3,15,19.9])e(m,h+3.135,-39.52,1.21,.062,.19,16775124);if(f===1)for(let m=0;m<4;m++)e(11.18,h+.065+.114*m,-40.74,.86,.091,.41,Ii);f===1&&r(14.6,-41.16,16.51,-41.16,h),f===3&&r(19.4,-41.16,21.33,-41.16,h)}i(14.44,14.58,-46.46,-41.2,ls[1],11.62,te),i(21.34,21.46,-46.46,-41.2,ls[1],11.62,te),i(16.52,19.4,-44.2,-41.29,ls[1],11.62,te),i(14.44,21.46,-46.61,-46.46,ls[1],11.62,te);for(let f=1;f<=2;f++){let h=ls[f];e(20.29,h+2.78,-46.44,1.82,1.53,.032,13164259);for(let g=0;g<10;g++)e(19.43+g*.19,h+2.78,-46.41,.033,1.53,.038,an);let m=h+6*(ls[f+1]-h)/26,x=h+16*(ls[f+1]-h)/26;r(21.27,-43,21.27,-46.39,m),r(21.27,-46.39,19.4,-46.39,m),r(16.52,-46.39,14.65,-46.39,x),r(14.65,-46.39,14.65,-44.2,x),e(15.54,h+4.09,-46.44,1.63,1.67,.034,14280680);for(let g=0;g<8;g++)e(14.78+g*.21,h+4.09,-46.41,.03,1.67,.03,an);e(16.92,h+3.8,-46.41,.87,.116,.09,te)}n(14.4,21.5,-46.64,-41.18,15.58,te),i(14.11,18.2,-32.52,-32.4,3.48,8.88),i(18.09,18.2,-37.81,-32.46,3.48,8.88);for(let f of[3.7,8.08,12.45])for(let h=0;h<4;h++){let m=14.8+h*.91;e(m,f-.49,-33.1,.78,.61,.58,te),e(m,f-.48,-33.41,.48,.44,.026,Ii);for(let x=0;x<7;x++)e(m,f-.66+x*.059,-33.43,.45,.016,.019,an);e(m,f-.83,-33.03,.81,.075,.93,an)}}var Ge,De,Le,ls,nn,te,Ws,gc,an,As,xc,Wf,Ii,O2,B2,Yr,Go,z2,k2,V2=be(()=>{Cn();Ge=3.7-4*3.7/22,De=2.79,Le=3.68,ls=[0,3.68,8.065,12.45],nn=10262928,te=15197916,Ws=14209730,gc=6784917,an=11646651,As=7491644,xc=10433843,Wf=4478051,Ii=6906709,O2=[[-66,-45,.07,3.04,54.45,56.51],[-56.65,-51.99,3.37,5.45,43.02,45.27],[-56.65,-48.3,.32,3.38,42.93,45.86],[-56.65,-53.58,.36,5.46,40.74,43.06],[-54.16,-53.03,1.8,5.96,40.79,42.37],[-49.16,-46.25,2.84,6.36,17.9,31.47],[-50.02,-47.85,3.027,5.87,18.04,19.96],[-49.99,-46.35,3.68,6.38,31.02,32.14],[-51.92,-49.05,2.8,6.26,-14.5,11.42],[-49.35,-45.36,2.59,6.17,-23.15,-9.4],[-51.3,-47.78,2.59,6.18,-22.92,-18.6],[-45.36,-23.94,2.56,5.94,-23.2,-20.51],[-26.55,-23.35,2.56,5.94,-29.42,-22.95],[-46.8,-37.1,2.72,6.15,-24.37,-22.89],[-24.31,14.1,2.76,6.95,-29.45,-26.5],[-5.28,-.53,2.15,6.89,-34.65,-29.39],[-51.56,-49.5,3.68,6.7,36.45,37.54],[-53.63,-51.67,3.71,6.71,42.43,43.03],[3.65,5.78,3.55,6.95,-27,-24.33],[6.75,14.21,3.48,6.98,-38,-29.4],[6.75,14.21,7.87,11.31,-38,-29.4],[9.8,23.3,3.48,15.62,-46.6,-37.8],[14.1,18.2,3.51,12.36,-37.8,-32.4]],B2=[],Yr=(e,t,n,i,s,r)=>B2.push({k:e,l:t,r:n,n:i,s,h:r}),Go=(e,t,n,i,s,r)=>e>=n&&e<=i&&t>=s&&t<=r,z2=[];k2=[];On(0,-65.99,-45.9,54.46,56.49,.07,12156521,[-66.1,-45.95,54.82,56.15]);On(0,-47.34,-44.96,53.39,56.49,.07,12156521,[-47.05,-45.28,53.32,56.15]);On(0,-50.7,-48.3,42.97,45.79,.36,12156521,[-50.7,-48.3,43.38,45.38]);Es(0,-50.7,44.22,-3.45,0,1.86,.36,2.364,12,nn);On(0,-56.53,-54.15,43.29,45.15,2.364,nn,[-56.19,-54.15,43.29,44.83]);Es(0,-55.34,43.29,0,-.98,2.36,2.364,3.032,4,nn);On(0,-56.53,-54.15,40.79,42.31,3.032,nn,[-56.19,-54.15,41.11,42.31]);Es(0,-54.15,41.55,1.12,0,1.52,3.032,3.7,4,nn);Yr(1,-53.03,-52.83,40.73,41.97,3.7);Yr(1,-50.94,-50.12,31.46,33.3,3.7);On(1,-49.22,-46.44,30.14,32.14,3.7,As,[-50.64,-46.8,30.14,31.86]);Es(1,-47.79,30.14,0,-10.18,2.05,3.7,Ge,0,As);On(1,-49.34,-46.76,18.04,19.96,Ge,As,[-50.7,-47.1,18.37,19.96]);On(1,-51.89,-49.16,-14.4,11.42,Ge,16776697,[-51.1,-49.72,-13.94,11.84]);On(1,-49.16,-45.66,-11.73,-9.56,Ge,As,[-50.45,-46,-11.73,-9.94]);Es(1,-46.73,-11.73,0,-9,2.14,Ge,De,0,As);On(1,-47.8,-45.66,-23,-20.73,De,As,[-47.47,-45.66,-22.66,-20.73]);Es(1,-45.66,-21.86,8.66,0,2.26,De,De,0,As);On(1,-37,-24.3,-23,-20.73,De,16776697,[-37,-24.64,-22.68,-21.1]);On(1,-26.5,-24.3,-29.4,-23,De,16776697,[-26.15,-24.3,-29.05,-22.12]);Yr(1,-24.32,3.68,-26.08,-24.99,e=>De+.89*(e+24.288)/27.968);Es(1,-24.3,-27.95,1.8,0,2.47,De,Le,6,nn);On(1,-22.5,14,-29.4,-26.51,Le,16776697,[-22.5,13.58,-28.82,-27.02]);On(1,3.68,5.68,-26.51,-24.64,Le,As,[3.68,5.36,-27.6,-25]);for(let e of[1,2,3]){let t=ls[e];if(e<3&&(On(e,6.8,14.13,-37.8,-29.4,t,12433316,[11.94,13.81,-38.2,e===1?-27.73:-29.76]),Yr(e,9.3,12.2,-34.9,-33.65,t)),On(e,9.9,23.1,-41.2,-37.8,t,12433316,[10.23,22.74,-41.2,-38.1]),Yr(e,12.05,13.61,-39.2,-37.5,t),e===3)continue;let n=(ls[e+1]-t)/26;Es(e,20.37,-41.2,0,-1.8,1.94,t,t+6*n,6,gc),On(e,19.4,21.34,-46.46,-43,t+6*n,gc,[19.4,21.03,-46.12,-43]),Es(e,19.4,-45.33,-2.88,0,2.26,t+6*n,t+16*n,10,gc),On(e,14.58,16.52,-46.46,-44.2,t+16*n,gc,[14.92,16.52,-46.12,-44.2]),Es(e,15.55,-44.2,0,3,1.94,t+16*n,ls[e+1],10,gc)}});function H2(e,t,n,i){let s=(p,M,S)=>Math.min(S,Math.max(M,p)),r={x:0,z:4,zoom:1,forward:0,right:0},a=new Map,o=document.querySelector("#pad"),c=o.firstElementChild,l=document.querySelector("#resetView"),u=document.querySelector("#more");function d(p){document.body.classList.toggle("expanded",p),u.setAttribute("aria-expanded",String(p)),u.setAttribute("aria-label",p?"\u6536\u8D77\u5730\u9EDE\u9078\u55AE":"\u5C55\u958B\u5730\u9EDE\u9078\u55AE"),u.textContent=p?"\xD7":"\u2022\u2022\u2022"}u.onclick=()=>{T(),d(!document.body.classList.contains("expanded"))},document.querySelector("footer").addEventListener("click",()=>d(!1)),document.querySelector("select").addEventListener("change",()=>d(!1)),addEventListener("keydown",p=>{p.key==="Escape"&&d(!1)});let f=null,h=()=>Math.max(178/innerWidth,150/Math.max(1,innerHeight-94))/r.zoom;function m(p,M,S,y,v){if(!t().active){v!==1&&(l.hidden=i(v)===1);return}let C=h();r.zoom=s(r.zoom*v,1,16);let b=h(),P=t().tilted?Math.hypot(160,79)/160:1;r.x=s(r.x+(p-innerWidth/2)*C-(S-innerWidth/2)*b,-91,91),r.z=s(r.z+((M-innerHeight/2)*C-(y-innerHeight/2)*b)*P,-74,82),r.zoom===1&&v<1&&(r.x=0,r.z=4)}function x(){let[p,M]=a.values();return M?[(p.x+M.x)/2,(p.y+M.y)/2,Math.max(12,Math.hypot(p.x-M.x,p.y-M.y))]:[p.x,p.y,0]}e.onpointerdown=p=>{p.button!==0||a.size>=2||(d(!1),e.setPointerCapture(p.pointerId),a.set(p.pointerId,{x:p.clientX,y:p.clientY}))},e.onpointermove=p=>{if(!a.has(p.pointerId))return;let[M,S,y]=x();a.set(p.pointerId,{x:p.clientX,y:p.clientY});let[v,C,b]=x();y||t().active?m(M,S,v,C,y?b/y:1):n(v-M,C-S)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=p=>a.delete(p.pointerId),e.addEventListener("wheel",p=>{!t().active||p.ctrlKey||(p.preventDefault(),m(p.clientX,p.clientY,p.clientX,p.clientY,Math.exp(-s(p.deltaY*(p.deltaMode?16:1),-250,250)*.002)))},{passive:!1});function g(){o.classList.remove("held"),f=null,r.right=r.forward=0,c.style.transform=""}function _(p){if(p.pointerId!==f)return;let M=o.getBoundingClientRect(),S=p.clientX-M.left-M.width/2,y=p.clientY-M.top-M.height/2,v=M.width*.33,C=Math.hypot(S,y),b=s((C-5)/(v-5),0,1)/Math.max(C,1);r.forward=-y*b,r.right=S*b,c.style.transform="translate("+S*b*v+"px,"+y*b*v+"px)"}o.onpointerdown=p=>{f===null&&(o.classList.add("held"),f=p.pointerId,o.setPointerCapture(f),_(p))},o.onpointermove=_,o.onpointerup=o.onpointercancel=o.onlostpointercapture=p=>{p.pointerId===f&&g()};function T(){a.clear(),g()}function A(){T(),t().active?(r.x=0,r.z=4,r.zoom=1):(i(0),l.hidden=!0)}return l.onpointerup=p=>{if(p.pointerType!=="touch")return;let M=l.getBoundingClientRect();p.clientX>=M.left&&p.clientX<=M.right&&p.clientY>=M.top&&p.clientY<=M.bottom&&A()},l.onclick=A,addEventListener("blur",T),addEventListener("resize",T),document.addEventListener("visibilitychange",T),{view:r,scale:h,home:A,switchMode(){T(),d(!1),l.textContent=t().active?"\u91CD\u8A2D\u9CE5\u77B0":"\u91CD\u8A2D\u7E2E\u653E",l.hidden=!t().active&&i(1)===1}}}var W2=be(()=>{});var v_=Im(()=>{Hd();op();hp();dp();gp();Cn();Bo();xp();_p();fc();Ep();Cp();Qu();Dp();Up();nd();t2();n2();s2();rd();a2();f2();b2();C2();N2();F2();V2();W2();var Je=new Ta,Di=new Qn(55,1,.06,600),Xs=new Af({antialias:!0});document.body.append(Xs.domElement);function Q2(){Di.fov=innerWidth<innerHeight?69:55,Xs.setPixelRatio(Math.min(1.6,devicePixelRatio)),Xs.setSize(innerWidth,innerHeight),Di.aspect=innerWidth/innerHeight,Di.updateProjectionMatrix()}onresize=Q2;Q2();Z1(Je,Xs);var Zn=j1(),Oi=new Map,Jf=[],qs=new Kt;function st(e,t,n,i,s,r,a,o=qs){o===qs&&(o=Zn.kind(a,i,s,r,qs)),Oi.has(o)||Oi.set(o,[]);let c=[new ae().makeScale(i,s,r).setPosition(e,t,n),new jt(a)];return Oi.get(o).push(c),c}function Jt(e,t,n,i){Jf.push([e,t,n/2+.34,i/2+.34])}var{metersPerPixel:Ze,originPixel:[tm,i_]}=Ju,je=e=>(e-tm)*Ze,mn=e=>(e-i_)*Ze,xe=11774617,ln=14209730,cn=7828323,Ce=wp($u,Ju),zn=Ce.west.bay,X2=([e,t,...n])=>[e+zn,t+zn,...n],vd=$u.map(({name:e,boundsPx:t,floors:n})=>[e,...t,n]),Xo=15194555,ve=16183519,s_=11032899,$r=4548212,r_=2570054;for(let[e,t,n,i,s,r]of vd){let g=function(M,S,y,v,C,b,P){st(je((M+y)/2),h+C,mn((S+v)/2),(y-M)*Ze,b,(v-S)*Ze,P)},_=function(M,S,y,v,C){let b=je((M+y)/2),P=mn((S+v)/2),R=(y-M)*Ze,G=(v-S)*Ze;for(let D of[-1,1])for(let W of[!1,!0]){let V=W?.31:.19,z=h+.24+(W?C:C/2),U=W?.085:C,F=W?15065038:13025711;st(b+D*R/2,z,P,V,U,G+V,F),st(b,z,P+D*G/2,R,U,V,F)}},A=function(M,S,y,v,C){g(M,S,y,v,.25+C/2,C,13683899),g(M-.7,S-.7,y+.7,v+.7,C+.18,.15,9539204),g(M-1,S-1,y+1,v+1,C+.34,.18,ve);let b=je((M+y)/2),P=mn(v)+.04;st(b,h+1.31,P,1.18,2.12,.09,6450025);for(let R=0;R<5;R++)st(b,h+1.68+R*.08,P+.06,.91,.044,.08,10396827)},a=e.startsWith("\u5FE0\u5B5D\u6A13"),o=a?e.endsWith("\u6771\u68DF")?Ce.east:Ce.west:null,c=o===Ce.east?16.8:je(t),l=(c+je(i))/2,u=je(i)-c,d=o?o.body:(s-n)*Ze,f=o?o.north+o.walk+d/2:mn((n+s)/2),h=r*3.7;o===Ce.west?(Jt(l-1.9,f,u-3.8,d),Jt(c+u-1.9,(34.6+42.5)/2,3.8,42.5-34.6)):Jt(l,f,u,d),o===Ce.east?vp(st,f-d/2,f+d/2,h,c+u,xe):o===Ce.west?(st(l,(h+3.7)/2,f,u,h-3.7,d,xe),st(l-1.9,1.85,f,u-3.8,3.7,d,xe)):st(l,h/2,f,u,h,d,a?xe:Xo);for(let M=0;M<r;M++){let S=M*3.7;o===Ce.east?st(l+.225,S+3.55,f,u+.45,.32,d+.9,xe):st(l,S+3.55,f,u+.9,.32,d+.9,ve);for(let y of[-1,1])for(let v of[!0,!1]){let R=function(j,q,$,w,B,E,N){let K=y*((v?u:d)/2+$);st(l+(v?K:j),S+q,f+(v?j:K),v?E:w,B,v?w:E,N)};if(o===Ce.east&&v&&y===-1||o===Ce.west&&v&&y===1&&M<=1)continue;let C=v?d:u,b=Math.round(C/4),P=C/b,G=e==="\u96C1\u7FD4\u6A13",D=e==="\u56DB\u7DAD\u6A13",W=e==="\u4FE1\u7FA9\u6A13",V=e==="\u6559\u8CC7\u9928",z=e==="\u79D1\u5BE6\u6A13",U=e==="\u5370\u67D3\u5927\u6A13",F=e==="\u6559\u8CC7\u4E2D\u5FC3";if(v?y<0?G:!a&&!G&&!D&&!F:y<0&&(D||F)){let B=function(E){let N=new Gn,K=w/2-.19;N.moveTo(-K,0),N.quadraticCurveTo(0,1.25,K,0),N.lineTo(K,.67),N.lineTo(-K,.67);let lt=new Mt(new pi(N,{depth:.23,bevelEnabled:!1}),new Ft({color:j}));lt.position.set(v?l-u/2-1.03:l+E,S+2.78,v?f+E:f-d/2-.38),v&&(lt.rotation.y=Math.PI/2),lt.castShadow=lt.receiveShadow=!0,Je.add(lt)},j=G?14013385:D?13546913:F?11184547:z?9673892:13158847,q=z?5661038:D?5323584:14342346;R(0,1.85,.03,C,3.69,.06,D?15920867:j),R(0,3.49,.29,C,.38,.68,D?ve:j);let $=Math.round(C/(D?6:4.25)),w=C/$;for(let E=0;E<$;E++){let N=(E+.5)*w-C/2,K=N-w/2+.15;if(R(K,1.85,G?.52:.31,.31,3.7,G?1.1:.67,j),F&&Math.abs(N)<w*.6){for(let ft=1;ft<=3;ft++)R(N,ft,.14,w,.065,.19,j);continue}if(V&&M===2){R(N,1.83,.32,w-.18,3.2,.62,11316900);let ft=new Mt(new Ha(1.04,1.15,48),new Ft({color:14803158}));ft.rotation.y=Math.PI/2,ft.position.set(l+u/2+.65,S+1.85,f+N),Je.add(ft);let Ct=new Mt(new La(1.05,48),new Ft({color:3752004}));Ct.rotation.copy(ft.rotation),Ct.position.copy(ft.position),Je.add(Ct);continue}let lt=w*(F?.65:D?.94:.84),ct=D&&M===2?1.05:G&&M>=3?1.23:1.9;R(N,2,.1,lt,ct,.08,E%3===1?6517888:4478051);for(let ft=0;ft<=4;ft++)R(N+lt*(ft/4-.5),2,.17,.058,ct,.07,q);if(R(N,2+ct*.24,.18,lt,.067,.08,q),G&&(R(N,.52,.55,w,1.04,1.12,j),(M===3||M===2&&N<0)&&B(N),M===1||M===2&&N>0))for(let ft=1;ft<4;ft++)R(K+ft*w/4,1.89,.54,.12,3.12,1.15,j);if(D&&M===1){R(N,.06,1,w,.34,2.2,ve),R(K,1.85,1.9,.35,3.7,.42,j),R(N,.72,1.96,w-.3,.85,.05,12240325);for(let ft of[.26,1.12,1.31])R(N,ft,2,w,.065,.095,q);for(let ft=0;ft<5;ft++)R(K+ft*w/5,.76,2,.06,1.12,.09,q);R(N,3.15,1.74,w,.069,.069,10042162)}if(F&&M===0&&Math.abs(N)>w*1.6&&B(N),z)for(let ft=1;ft<=2;ft++)R(K+ft*w/3,1.85,.46,.135,3.7,.56,q);if(F||G&&M>=3||D&&M===2||z&&E%3===1){let ft=N+lt*.27;R(ft,1.18,.65,.92,.7,.66,ve);for(let Ct=0;Ct<7;Ct++)R(ft,.96+Ct*.073,1,.54,.044,.035,7633017)}}if(F&&M===1){let E=new Co,N=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([ct,ft])=>new k(l+ct,S+ft,f-d/2-.39));for(let ct=1;ct<4;ct++)E.add(new Ao(N[ct-1],N[ct]));let K=new Ft({color:14870254});Je.add(new Mt(new Pr(E,60,.068,8,!0),K));let lt=new Mt(new Vn(.3,.053,8,24),K);lt.position.set(l,S+2.46,f-d/2-.39),Je.add(lt)}if(F)for(let E of[-1,1])for(let N=0;N<11;N++)R(E*(2.24+N*.16),1.85,.67,.069,3.7,.28,6909590);if(U)for(let E=0;E<8;E++)R(0,.1+E*.11,.09,C,.012,.09,9606281);continue}if(a&&y===1&&!v){if(o===Ce.west&&M===0)continue;if(o===Ce.east){bp(R,u,M,r,o.setback);continue}Jp(st,M,c,c+u-18,o.south);continue}let Y=e==="\u4EC1\u611B\u6A13";if(v?G&&y===1||Y&&y===-1:y===(a||z?-1:1)&&(a||z||D||V||W)){let j=a||z?12104874:G?14800827:W?13880501:14342089,q=a?o.walk:G?1.32:Y&&M===3?2.4:Y?1.12:1.7,$=Math.round(C/(G?4.3:W?5.6:4.9)),w=C/$;R(0,1.85,.035,C,3.69,.07,j),R(0,3.52,q/2,C,.32,q+.25,j);for(let B=0;B<$;B++){let E=(B+.5)*w-C/2;if(G&&(B<9||M===2&&B<=10)){Vd(R,E,w,M,B);continue}if(W&&(B===3||B===10)){M||Jt(l+E,f+d/2+q+.35,4,.42);let Q=new Gn;if(Q.moveTo(-2,0),Q.lineTo(2,0),Q.lineTo(2,3.7),Q.lineTo(-2,3.7),Q.closePath(),M||B===3){let _t=M?1.9:2.13,xt=new ks;xt.absarc(0,_t,.42,0,2*Math.PI,!0),Q.holes.push(xt);for(let Bt=-3;Bt<=3;Bt++)R(E+Bt*.1,_t,q+.14,.022,.86,.025,3684919)}for(let _t of[-1.94,1.94])R(E+_t,1.85,q+.53,.065,3.7,.062,11577757);B===3&&R(E+2.08,1.85,q+.43,.084,3.7,.09,9127484);let ot=new Mt(new pi(Q,{depth:.32,bevelEnabled:!1}),new Ft({color:14801094}));ot.position.set(l+E,S,f+d/2+q+.2),ot.castShadow=ot.receiveShadow=!0,Je.add(ot),R(E,1.85,.18,4.1,3.68,.11,3618866),R(E+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let _t=0;_t<11;_t++)R(E+2.95,.15+_t*.17,1.58-_t*.13,1.82,.17,.16,8094590);for(let _t=0;_t<3;_t++)R(E+2.96,.78+_t*.16,1.85,1.92,.04,.04,12369333);if(M===3){let _t=B===3?-7.25:.28;R(E+_t,4.97,-.88,4.6,2.83,3.9,j),R(E+_t,6.41,-.88,5,.21,4.15,ve);let xt=new Mt(new fe(1.03,1.03,.14,40),new Ft({color:13673555}));xt.rotation.x=Math.PI/2,xt.position.set(l+E+_t+1.09,S+5.23,f+d/2+1.16),Je.add(xt),R(E,3.7,1.05,4.2,.26,2.55,j)}continue}if(W){M||Jt(l+E-w/2+.16,f+d/2+q-.09,.34,.51);let Q=M?0:1.125,ot=3.38-Q;R(E,Q+ot/2,.14,w-.1,ot,.09,M?7499362:14012867);let _t=E-w/2+.16;R(_t,Q+ot/2,q-.09,.38,ot,.51,j);let xt=E-w/2+1.03;R(xt,Q+ot*.45,.24,1.08,ot*.9,.12,3750967),(B!==1||M)&&(R(xt,Q+ot*.44,.326,.91,ot*.86,.06,8485233),R(xt,Q+ot*.65,.373,.72,ot*.27,.048,5660253));let Bt=E+.6,Ot=w-1.94,se=M?1.79:1.15,Wt=Q+(M?1.03:.83);R(Bt,Wt+se/2,.265,Ot,se,.084,4608597);for(let qt=0;qt<=5;qt++)R(Bt+Ot*(qt/5-.5),Wt+se/2,.34,.05,se,.05,11909295);for(let qt of[0,se*.74,se])R(Bt,Wt+qt,.34,Ot,.052,.05,14013382);if(R(Bt,Wt-.065,.36,Ot+.16,.096,.32,j),R(E,3.24,q-.16,w,.082,.082,M?4933955:8865585),M){R(E,.37,q,w,.74,.2,12829357);for(let qt=0;qt<3;qt++)R(E,.78+qt*.16,q,w,.039,.05,7829613);for(let qt=0;qt<6;qt++)R(E+(qt-2.5)*w/6,.93,q,.038,.37,.05,7829613)}if(M===3)for(let qt of[-1,1])R(E+qt*w/4,3.71,q,w/2,.8,.23,j),R(E+qt*w/4,3.72,q+.12,w/2-.4,.51,.05,11182477),R(E+qt*w/4,3.72,q+.16,w/2-.53,.4,.055,j);continue}if(Y){if(R(E,1.65,.12,w,3.24,.1,12433063),R(E,2.54,.31,w-1.35,.065,.074,ve),R(E,1.27,.32,w-1.3,.092,.19,ln),R(E-w*.39,2.17,.37,.64,.73,.055,4675925),R(E-w*.39+.3,1.36,.37,.045,.2,.06,14011840),M)for(let Q=0;Q<5;Q++)R(E+(Q-2)*w/5,1.13,q,.043,.37,.06,cn);R(E,2.05,.2,w-1.42,1.53,.09,4806996);for(let Q=0;Q<5;Q++)R(E+(Q-2)*.79,2.05,.27,.067,1.53,.08,ve);if(R(E-w*.39,1.61,.28,.91,2.95,.13,7297092),R(E-w/2+.16,1.85,q,.35,3.7,.39,j),M){R(E,.49,q,w,.97,.2,j);for(let Q=0;Q<3;Q++)R(E,1+Q*.13,q,w,.04,.05,cn)}if(R(E,3.5,q+.13,w,.39,.16,12236463),R(E,3.28,q+.14,w,.065,.17,7367785),M){R(E,.96,q+.12,w,.095,.13,ve);for(let Q=0;Q<8;Q++)R(E+(Q-3.5)*w/8,.48,q+.105,.015,.89,.018,11578276)}if(M>=2){for(let Q of[-.5,0])R(E+Q*w,2.54,q+.36,.083,1.81,.12,ve);for(let Q=M===3?5:0;Q<16;Q++)R(E,1.74+Q*.107,q+.22,w-.03,.078,.27,15657700);R(E,M===3?2.22:1.69,q+.22,w,.065,.35,ve)}M===3&&(R(E,4.08,q,w,.8,.31,13091770),R(E,4.5,q,w,.09,.45,cn),R(E-w/2,4.09,q+.16,.026,.78,.023,8683901));continue}let N=o===Ce.west&&M===2&&(B===5||B===6);if(a&&(Tp(R,E,w,q,!N),!M&&o===Ce.east)){R(E,.94,q,w,4,.24,11183513),R(E,1.64,q+.14,w-.29,1.78,.09,5792871);for(let Q=0;Q<=4;Q++)R(E+(Q/4-.5)*(w-.29),1.64,q+.21,.065,1.8,.07,ve);R(E,1.98,q+.22,w,.066,.06,ve);for(let Q of[-.24,.24]){R(E+Q*w,-.48,q+.17,w*.41,.64,.08,4670269);for(let ot=0;ot<6;ot++)R(E+Q*w,-.73+ot*.1,q+.2,w*.41,.045,.08,11182999)}R(E-w/2+.15,1.38,q+.18,.35,4.84,.38,j);continue}let K=G&&(B===0||B===$-1||B===Math.floor($/2)),lt=G&&M===2||K,ct=lt?q:.13;R(E,1.85,ct,w-.1,3.3,.12,lt?j:7565154);let ft=K?1.7:w-.55,Ct=K?3.22:lt?1.34:1.85;R(E,1.95,ct+.09,ft,Ct,.07,lt?6452611:3425866);let it=K?2:lt?6:4;for(let Q=0;Q<=it;Q++)R(E+ft*(Q/it-.5),1.95,ct+.14,.065,Ct,.06,ve);if(R(E,2.32,ct+.15,ft,.065,.06,ve),N||R(E-w/2+.16,1.85,q-.09,a?.68:.34,3.7,a?.69:.51,j),a&&M){let Q=o===Ce.west&&M===2&&B>=6&&B<=8,ot=o===Ce.west&&M===1;R(E,N||ot?-.0175:.014,q*.53,w,.035,q-.15,ot?6645354:N||Q?9538693:M===4&&o===Ce.west?12367790:5790561),R(E,1.44,.24,w-.03,2.86,.06,11315614);let _t=o===Ce.west&&M===2;_t&&B===7&&up(R,E-w/2,q);let xt=B%2===0&&!(_t&&(B===5||B===6||B===8)),Bt=w-(xt?1.38:.36),Ot=E+(xt?.54:0);R(Ot,1.92,.289,Bt,1.49,.062,6452611);let se=Math.round(Bt/.75);for(let Wt=0;Wt<=se;Wt++)R(Ot+Bt*(Wt/se-.5),1.92,.33,.048,1.55,.062,ve);for(let Wt of[1.16,2.32,2.67])R(Ot,Wt,.33,Bt+.07,.045,.095,ve);if(xt){let Wt=E-w/2+.59;R(Wt,1.33,.305,1.05,2.66,.08,ve),R(Wt,1.32,.36,.91,2.44,.06,7967128);for(let Z of[.42,1.02,2.22])R(Wt,Z,.4,.94,.065,.04,ve);R(Wt+.36,1.13,.43,.13,.04,.065,cn);let qt=.72;R(Ot,.32,.435,Bt*qt,.59,.31,13287326);for(let Z=0;Z<3;Z++)R(Ot,.13+.18*Z,.596,Bt*(qt-.03),.137,.015,8484962)}if(Q?(N||R(E-w/2+.16,.036,q/2,.49,.01,q-.24,11973030),R(Ot,1.72,.33,Bt,.78,.015,11451325),R(Ot,1.215,.33,Bt,.16,.015,9545388)):N||R(E-w/2,ot?-.003:.036,q/2,.28,.01,q-.24,ot?10262928:11973030),R(E,3.22,q-.11,w,.12,.22,9538693),M===4&&o===Ce.west){R(E,.59,q,w,1.18,.19,j),R(E,1.18,q,w,.062,.24,xe);continue}if(M<=3){if(o===Ce.west&&M===2&&B===$-1)continue;let Wt=.54,qt=6641547;R(E,Wt/2,q,w,Wt,.21,10262928),R(E,Wt,q,w,.05,.25,ln);for(let Ne=0;Ne<4;Ne++)R(E+(Ne/4-.5)*w,(1.23+Wt)/2,q,.057,1.23-Wt,.066,qt);let Z=_t?3:4;for(let Ne=0;Ne<Z;Ne++)R(E,1.23-Ne*(1.23-Wt)/Z,q,w,Ne?.043:.075,Ne?.055:.092,qt);continue}}if(!lt&&M){let Q=G||W||V;Q&&R(E,.46,q,w,.92,.19,j);for(let ot=Q?3:0;ot<=4;ot++)R(E,.14+ot*.255,q,w,.052,.08,10790558);for(let ot=0;ot<4;ot++)R(E+w*(ot/4-.5),.61,q,.049,1.16,.055,8948869)}if(!M&&G){R(E,1.55,q,w-.3,2.93,.09,6774609);for(let Q=0;Q<13;Q++)R(E,.17+Q*.23,q+.07,w,.078,.12,j);for(let Q=0;Q<17;Q++)R(E+w*(Q/17-.5),1.55,q+.07,.068,2.91,.12,j)}}!M&&o===Ce.west?Jt(l-1.9,f-q/2,C-3.8,q+.4):M||Jt(l+(v?y*q/2:0),f+(v?0:y*q/2),v?q+.4:C,v?C:q+.4);continue}R(0,.55,.03,C,.95,.09,s_);for(let j=0;j<b;j++){let q=(j+.5)*P-C/2;R(q,2.05,.06,P-.48,1.97,.12,$r),R(q,2.05,.14,.08,2,.07,ve),R(q,2.58,.14,P-.4,.065,.07,ve),R(q-P/2,1.8,.18,.31,3.6,.38,Xo),R(q,1.05,.18,P-.35,.15,.4,ve)}}}let m=t===235||t===463,x=t===242?12897460:t===234?9937562:m?10855324:12368561,T=o===Ce.east?tm+c/Ze:t;if(g(T-1,n-1,i+1,s+1,.1,.3,x),_(T,n,i,s,m?.52:t===365?.43:.73),t===387&&A(453,66,466,82,2.1),t===235&&A(239,310,263,336,2.65),t===234&&A(239,155,260,170,2.55),t===242&&(g(341,66,364,149,.32,.13,6789515),g(344,80,354,91,.64,.55,13883588),g(344,98,354,108,.64,.55,13883588)),t===234&&g(236,290,282,302,.37,.22,7903370),t===365&&(A(388,96,399,122,1.45),A(526,97,536,127,2.35),g(366,101,385,137,.42,.35,10001301)),t===560&&A(565,130,598,148,2.65),t===562){A(567,155,588,173,2.6),A(566,274,593,292,2.75),g(561,294,600,302,.03,.42,ln);for(let M=1;M<=3;M++){g(562,294,600,301,M*3.7-h,.23,ln);for(let S of[562,599])for(let y of[.95,1.17])g(S,294,S+.24,301,M*3.7-h+y,.06,cn)}}if(t===547){A(552,316,576,341,2.85),g(548,302,599,313,.45,.4,15066068),g(582,321,598,345,.34,.18,8489342),g(601,351,644,363,-h/2,h,12237228),g(600,351,645,364,.1,.3,8885622),_(601,351,644,363,.52),Jt(je(622.5),mn(357),43*Ze,12*Ze),g(601,302,619,351,.31,.09,8426855);for(let M=0;M<4;M++){g(601,362.9,644,363.3,2+3.7*M-h,1.67,$r),g(601,363,644,364,3.4+3.7*M-h,.23,ln);for(let S=601;S<644;S+=4)g(S,363,S+.34,363.7,2+3.7*M-h,1.85,ve)}g(601,281,641,301,-h/2,h,11908782),g(600,280,642,301,.1,.3,x),_(601,281,641,301,.62),Jt(je(621),mn(291),40*Ze,20*Ze);for(let M=0;M<4;M++){st(je(641),M*3.7+2,mn(291),.14,1.85,6.4,$r);for(let S=0;S<8;S++)st(je(641)+.1,M*3.7+2,mn(291)+(S-3.5)*.9,.21,2,.09,ve);st(je(641),M*3.7+3.48,mn(291),.85,.25,7.5,ln)}}let p={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[477,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[M,S,y,v,C,b]of p[t]||[]){let P=m?1.55:t===234?.98:.5;for(let V=0;V<C;V++){let z=je(M+(V+.5)*(y-M)/C);for(let U of[-1,1]){let F=z+U*(y-M)*Ze/C*.38;st(F,h+P+.02,mn((v+S)/2),.13,.16,(v-S)*Ze-.55,cn);for(let H=0;H<=b;H++)st(F,h+.125+P/2,mn(S+(v-S)*H/b)-.42*(2*H/b-1),.12,P-.25,.12,cn)}}let R=(y-M)*Ze/C,G=(v-S)*Ze/b,D=Math.ceil(R/1.7),W=Math.ceil(G/2.2);for(let V=0;V<C;V++)for(let z=0;z<b;z++)for(let U=0;U<D;U++)for(let F=0;F<W;F++)st(je(M)+(V+(U+.5)/D)*R,h+P+.19,mn(S)+(z+(F+.5)/W)*G,(R-.48)/D-.035,.23,(G-.48)/W-.035,r_)}}var em=[[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[e,t,n,i,s]of em){let r=(n-e)*Ze,a=(i-t)*Ze,o=je((e+n)/2),c=mn((t+i)/2);st(o,s,c,r,.23,a,s>10?14210505:12106408);for(let l of[-1,1]){if(st(o,s-.16,c+l*a/2,r,.19,.13,cn),s>10)continue;let u=Math.ceil(Math.max(r,a)/5);for(let d=0;d<=u;d++){let f=o+(r>a?d/u-.5:l*.43)*r,h=c+(r>a?l*.43:d/u-.5)*a;st(f,s/2,h,.22,s,.22,xe),Jt(f,h,.22,.22)}}}function Md(e,t,n,i,s,r,a,o){let[c]=st(0,0,0,Math.hypot(t-e,i-n),r,a,o);c.makeRotationZ(Math.atan2(i-n,t-e)).scale(new k(Math.hypot(t-e,i-n),r,a)).setPosition((e+t)/2,(n+i)/2,s)}var Kr=je(364),Mc=je(440),qo=2.68,$f=3.57,nm=-24.68;Md(Kr,Mc,qo,$f,-25.55,.22,1.82,ln);for(let[e,t,n]of[[-.09,.15,15460055],[.08,.09,5328713],[.24,.04,cn],[.48,.043,cn],[.73,.043,cn],[1.13,.058,ve]])Md(Kr,Mc,qo+e,$f+e,nm,t,.068,n);for(let e=0;e<=20;e++){let t=Kr+(Mc-Kr)*e/20,n=qo+($f-qo)*e/20;st(t,n+.6,nm,.048,1.08,.064,ve),e%5===0&&(st(t,n/2,-24.98,.255,n,.26,ln),Jt(t,-24.98,.255,.26),st(t,n-.18,-25.55,.31,.18,1.91,xe))}function o_(e,t){if(e<Kr-.2||e>Mc+.2||t<-26.66||t>-24.43)return!1;let n=(e-Kr)/(Mc-Kr);return qo+($f-qo)*n-(Math.abs(n*4-Math.round(n*4))<.06?.27:.11)-pm(e,t)<1.93}function im(e,t,n,i,s){for(let r=1;r<=s;r++){let a=3.7*r-.15;if(st(e,a,t,n,.3,i,ln),r!==s)for(let o of[-1,1])st(e,a+.57,t+o*i/2,n,.85,.15,Xo),st(e,a+1.15,t+o*i/2,n,.055,.065,cn)}for(let r of[-1,1])for(let a of[-1,1]){let o=e+r*(n/2-.16),c=t+a*(i/2-.16);st(o,s*1.85,c,.31,s*3.7,.31,ln),Jt(o,c,.31,.31)}}im(je(580),mn(297.5),37*Ze,7*Ze,4);im(je(465),mn(92),5.9,1.53,4);st(je(465),14.96,mn(92),6.35,.31,2.38,xe);Ap(st,Jt);var Ui=je(435);function Pn(e,t,n,i,s,r,a){st(Ui+e,t,n,i,s,r,a)}function Yo(e,t,n,i,s,r,a){let o=document.createElement("canvas");o.width=1024,o.height=256,e.length===1&&(o.width=256);let c=o.getContext("2d");c.fillStyle=a,c.font='bold 216px "Kaiti TC",serif',c.textAlign="center",Array.from(e).forEach((d,f)=>c.fillText(d,(f+.5)*o.width/e.length,206));let l=new rn(o);l.colorSpace=Ue;let u=new Mt(new Qe(s,r),new wn({map:l,transparent:!0}));u.position.set(Ui+t,n,i),Je.add(u)}var Ec=je(644),Zo=mn(363),md=5397350,sm=14207923;function $e(e,t,n,i,s,r,a){st(Ec+e,t,Zo+n,i,s,r,a)}$e(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let e of[-13.1,-3.1]){for(let t=0;t<4;t++){let n=3.7*t+2;$e(e,n,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)$e(e+i*.78,n,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)$e(e,n-.93+i*.16,1.12,5.1,.035,.08,md);$e(e,n+.57,1.04,5.1,.065,.1,ln)}for(let t=-2;t<=2;t++)$e(e+t*1.28,7.42,1.08,.15,14.84,.52,md)}for(let e of[-15.72,-10.3,-6,-.38])$e(e,7.72,1.04,.53,15.44,.85,9474188);$e(-8.15,7.6,1.01,3.78,15.2,.41,sm);$e(-8,15.21,1.03,16.55,.59,1,10986910);for(let e=0;e<4;e++){let t=Ec-8.15-Ui,n=11.1-e*1.85;Yo("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t+.045,n-.05,Zo+1.25,1.42,1.42,"#60482a"),Yo("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t,n,Zo+1.27,1.42,1.42,"#d5ac55")}Yo("\u25BD",Ec-8.15-Ui,13.52,Zo+1.26,1.66,1.55,"#886d32");Yo("Chia Chi",Ec-8.15-Ui,12.66,Zo+1.28,1.87,.38,"#886d32");Jt(Ec-8,Zo+.72,16,1.5);for(let e=0;e<4;e++){let t=2+3.7*e;$e(.19,t,-1.98,.28,2.08,4.46,6583162),$e(.28,t+.51,-1.98,.25,.064,4.52,ln),$e(.17,t+1.49,-1.98,.36,.74,4.54,sm);for(let n=0;n<3;n++)$e(.46,t-.91+n*.15,-1.98,.065,.042,4.45,md)}for(let e=0;e<=5;e++)$e(.44,7.56,.29-e*.905,.72,15.12,.17,7830912);$e(.26,15.14,-1.8,1,.58,5.72,10986910);for(let e=0;e<4;e++)$e(-8.15,11.1-e*1.85,1.223,3.62,.022,.016,11838087);for(let e of[-25,-22])$e(e,8.77,-4.85,.48,17.54,.51,xe),$e(e,16.15,-8.3,.44,.46,7.4,xe);for(let e=0;e<30;e++)$e(-23.5,6+e*.36,-4.57,2.66,.13,.37,ln);$e(-23.5,17.03,-4.87,3.45,.44,.52,xe);for(let e=0;e<4;e++){let t=3.7*e;$e(-30.4,t+3.36,-4.09,10.2,.47,1.42,xe),$e(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let n of[-28,-32.5]){$e(n,t+1.3,-3.82,1.08,.73,.55,ve);for(let i=0;i<5;i++)$e(n,t+1.05+i*.12,-3.52,.81,.045,.06,cn)}$e(-30.4,t+2,-4.28,10.1,1.65,.35,$r);for(let n=0;n<12;n++)$e(-35+n*.84,t+2,-4.05,.064,1.7,.12,cn)}var no=Ce.west.right,Kf=pn,Ac=Kf-no,Cc=(no+Kf)/2;for(let e of[no+.14,Kf-.44]){if(e<0){st(e,5.53,Ri-.52,.89,3.86,1.18,xe);continue}st(e,3.73,Ri-.52,.89,7.46,1.18,xe),Jt(e,Ri-.52,.89,1.18),st(e,7.65,(Ye+Ri)/2,.54,.6,Ri-Ye,xe)}for(let e of[39.52,41.83,43.87])st(Cc,6.94,e,Ac,.69,.67,xe);for(let e of[no+.14,-6.65,Kf-.44])st(e,6.96,41.61,.76,.65,5.14,xe);st(-6.65,5.4,43.66,.86,3.8,1.15,xe);st(Cc,7.22,41.61,Ac,.13,5.14,14604490);st(Cc,3.5,Ri-.2,Ac,.38,.41,xe);Lp(st,Jt,no,Ce.west.south);Rp(st,Yo,Ui,no,pn,Ri,uc,Ye);st(no+.16,16.53,41.16,.32,3.46,4.54,xe);st(Cc,18.48,41.16,Ac,.18,4.54,ln);st(Cc,18.83,43.23,Ac,.62,.19,xe);st(.23,18.83,41.06,.18,.62,4.38,xe);var a_=3679863;for(let e=0;e<6;e++)st(12.33+e*.13,1.56,40.73,.057,3.12,.15,a_);for(let e=1;e<=3;e++)st(od,3.7*e+1.84,Yt,.062,3.68,.074,8878752);Pp(Je,st,pn,Fn,Yt,Ye+.46);Np(st,Jt);st(14.1,18.37,35.66,5.45,.26,7.7,ln);for(let e of[13.18,16.8])st(e,9.18,31.94,.87,18.36,.93,xe),Jt(e,31.94,.87,.93);for(let e=1;e<=5;e++)if(st(14.98,3.7*e-.32,31.94,4.46,.64,.9,xe),e<5){st(14.98,3.7*e+.27,31.89,3.6,.54,.19,xe);for(let t=0;t<4;t++)st(14.98,3.7*e+.58+t*.19,31.89,3.6,.045,.06,7892358)}Bp(st,Je,c2);var vr=(...e)=>zp(st,...e);Jt(Oe,Yt-2.4,7.6,4.8);Ip(st,Oe,Yt);pc(Oi,[qs,...Array.from(Zn.mats.keys()).filter(e=>e!==Zn.sprig)],[cp,X2(np),...ip.map(X2),[-20.14,-9.68,7.4,10.74,31.26,39.16]]);rp((e,...t)=>st(e+zn,...t),{add(e){e.position.x+=zn,Je.add(e)}});Qp(st,Ce,Je);st(13.16,1.65,35.74,.72,3.3,.72,xe);Jt(13.16,35.74,.72,.72);st(14.87,3.28,34.42,4.28,.54,5.35,xe);$p(st,Jt);st(16.68,1.75,36.85,.24,3.5,5.3,xe);for(let e=0;e<6;e++){let t=35.22+e*.66;st(16.15,.47,t,.46,.08,.54,9266506),st(16.4,.74,t,.06,.48,.54,8610377);for(let n of[-.2,.2])for(let i of[-.2,.2])st(16.15+n,.22,t+i,.04,.44,.04,cn)}Jt(16.24,36.9,.75,4.2);st(16.53,1.78,37.1,.05,1.13,4.12,8546131);st(16.49,1.78,37.1,.04,.98,3.99,14206366);var xr=Oe-.52;for(let e of[.54,xr])st(e,1.77,40.18,.94,3.54,1.02,xe),Jt(e,40.18,.94,1.02);for(let e=0;e<9;e++)st(xr+(e-4)*.128,.429,38.53,.123,.058,2.36,6706506);for(let e of[37.4,38.51,39.64]){st(xr,.39,e,1.18,.065,.066,3486260);for(let t of[-1,1])st(xr+t*.555,.21,e,.069,.38,.07,3486260)}for(let e of[-1,1]){st(xr+e*.56,.08,38.51,.065,.07,2.32,3486260);for(let t=0;t<4;t++)st(xr+e*.475,.75+t*.59,40.18,.013,.012,1.02,6906717)}Jt(xr,38.53,1.18,2.36);st(xr-.482,.49,40.19,.14,.69,.21,11350058);vr(3.15,.013,37.61,26.9,.014,5.62,12037024);for(let e=-16;e<28;e++)vr(e*.6,.022,37.61,.012,.004,5.62,9537662);for(let e=0;e<10;e++)vr(3.15,.022,34.9+.6*e,26.9,.004,.012,9537662);st(2.84,.031,48.91,26.32,.014,16.98,10576459);for(let e=0;e<84;e++)st(2.84,.039,40.45+.2*e,26.32,.005,.012,13472375);for(let e=0;e<65;e++)st(-10+e*.4,.039,48.91,.009,.005,16.98,11828068);for(let e of[35.02,37.68,40.18]){st(-4.55,3.04,e,10.9,.5,.38,xe);for(let t of[-7.65,-3.56,-.14])st(t,3.37,e+.86,1.23,.07,.17,16774877)}for(let e of[-9.9,.47])st(e,3.07,37.56,.47,.59,5.91,xe);pp(st,Jt,Je);mp(st,Jt,Je);Pn(0,.036,59.4,18,.024,2.18,9337192);for(let e=-9;e<9;e++){let t=59.4+(e%2?.43:-.43);Pn(e+.5,.054,t,1.16,.012,.17,ve),Pn(e,.054,59.4,.16,.012,1,ve),Pn(e+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let e of[-1,1]){let t=e*10;Pn(t,1.3,58,1.1,2.6,1.15,6512469),Jt(Ui+t,58,1.1,1.15),Pn(t,2.97,58,.34,.55,.34,ve),Pn(t,3.3,58,.52,.15,.52,cn);let n=e>0?62-Ui-10.5:61,i=e*(10.5+n/2);Pn(i,.42,58,n,.84,.55,xe),Jt(Ui+i,58,n,.55);for(let s=0;s<(e>0?106:128);s++)Pn(e*(10.7+s*.47),1.33,58,.2,1.3,.32,ln);Pn(e*13.9,1.57,58,6.3,2,.65,3692886),Pn(e*13.9,2.65,58,6.7,.15,1,cn);for(let s=0;s<6;s++)Pn(e*(11.42+s),1.54,58.34,.83,1.35,.04,ve);for(let s=0;s<40;s++){let r=1.8+1.15*Math.cos(s/39*Math.PI/2)**2;Pn(e*(2.2+s*.18),r/2,58,.032,r,.045,9800040),Pn(e*(2.2+s*.18),r,58,.19,.09,.12,cn)}for(let s of[.2,.62,1.73])Pn(e*5.75,s,58,7.16,.065,.12,cn);Jt(Ui+e*5.75,58,7.16,.12),Yo(e<0?"\u5BB6":"\u9F4A",e*3.4,1.3,58.11,1.43,1.25,"#f3d799")}var Qf=7,th=.14,Sc=.32,jo=.075,Be=th*Qf+jo,_r=28.64,eh=_r+.58,yi=eh+Sc*Qf,ji=8.2,Jo=16.8,$o=(ji+Jo)/2,Ko=Jo-ji,Xf=[-52,-47.5,Jo,Jo+.04,41.9,42,43.5,44],q2=[-22,-14.1,_r,yi];function Ys(e,t){return e>Jo&&e<42&&t>=_r&&t<yi?-Be:-Be*Math.max(0,Math.min(1,(e+52)/4.5,(44-e)/.5,(t+22)/7.9,(yi-t)/(yi-_r)))}function nh(e,t,n,i,s,r,a){let o=e-i/2,c=e+i/2,l=n-r/2,u=n+r/2;function d(f,h,m,x){m>f&&x>h&&vr((f+m)/2,t,(h+x)/2,m-f,s,x-h,a)}d(o,l,c,Math.min(u,-22)),d(o,Math.max(l,yi),c,u),d(o,Math.max(l,-22),Math.min(c,-52),Math.min(u,yi)),d(Math.max(o,44),Math.max(l,-22),c,Math.min(u,yi))}nh(0,-.15,0,650,.15,650,12569264);nh(0,-.06,0,162,.11,124,13945785);for(let e=-80;e<81;e+=3)nh(e,.002,0,.018,.003,124,10985362);for(let e=-60;e<61;e+=3)nh(0,.002,e,162,.003,.018,10985362);var _c=[];for(let e=0;e<Xf.length-1;e++)for(let t=0;t<3;t++){let n=Xf[e],i=Xf[e+1],s=q2[t],r=q2[t+1];if(t===2&&e===1){let d=function(f,h,m){let x=Ys(f,m);_c.push(f,-Be,s,f,x,m,h,-Be,s,h,-Be,s,f,x,m,h,x,m)},o=ji,c=Oe-hc,l=Oe+hc,u=Yt-Fp;d(n,c,r),d(c,l,u),d(l,o,r),_c.push(o,-Be,s,o,-Be,r,i,-Be,r,o,-Be,s,i,-Be,r,i,-Be,s);continue}if(t===2&&e===3){_c.push(n,-Be,s,n,-Be,r,i,-Be,r,n,-Be,s,i,-Be,r,i,-Be,s);continue}let a=[[n,s],[n,r],[i,r],[i,s]];(e===0&&t===2||e===Xf.length-2&&t===0)&&a.push(a.shift());for(let o of[0,1,2,0,2,3]){let[c,l]=a[o];_c.push(c,Ys(c,l)-.005,l)}}var Sd=new dn;Sd.setAttribute("position",new ne(_c,3));Sd.computeVertexNormals();var rm=new Mt(Sd,new Ft({color:13945785}));rm.receiveShadow=!0;Je.add(rm);Pn(0,.012,56,25,.014,12,12156521);for(let e=-25;e<=25;e++)Pn(e*.5,.022,56,.012,.005,12,ln);for(let e=0;e<24;e++)Pn(0,.023,50+e*.5,25,.005,.012,ln);st(0,-.02,72,162,.04,20,5592404);for(let e=0;e<12;e++)Pn(12,.026,63+e*1.5,5,.01,.66,ve);var yr=document.createElement("canvas");yr.width=2048;yr.height=1024;var ut=yr.getContext("2d"),Mr=91,ia=42.6,hs=-2,gr=7.2,Bi=ia/2,fs=Mr/2-Bi,ui=yr.width/Mr,bn=yr.height/ia,wd=6,Td=1.03,om=.11,Fi=om+wd*Td+.38,gd=-46,am=41,Qo=1024+(gd-hs)*ui,ih=1024+(am-hs)*ui,Yf=13.05,Jr=7.461,cm=1.135,wc=[-8.048,7.352,23.902].map(e=>1024+(e-hs)*ui);function sh(e,t){let n=Bi-t;e.beginPath(),e.moveTo(-fs,-n),e.lineTo(fs,-n),e.arc(fs,0,n,-Math.PI/2,Math.PI/2),e.lineTo(-fs,n),e.arc(-fs,0,n,Math.PI/2,3*Math.PI/2),e.closePath()}function bd(e,t,n=!0){ut.save(),ut.translate(yr.width/2,yr.height/2),ut.scale(ui,bn),sh(ut,e),ut.fillStyle=ut.strokeStyle=t,ut.lineWidth=.105,n?ut.fill():ut.stroke(),ut.restore()}function lm(e,t){return Math.hypot(Math.max(0,Math.abs(e-1024)/ui-fs),(t-512)/bn)}ut.save();ut.translate(1024,512);ut.scale(ui,bn);var fm=ut.createRadialGradient(-fs,0,Bi,-fs,0,Bi+9);for(let[e,t]of[[0,"#7d815b"],[.12,"#85845e"],[.16,"#817e69"],[.35,"#888377"],[1,"#888377"]])fm.addColorStop(e,t);ut.fillStyle=fm;ut.fillRect(-Mr/2,-Bi,Bi,Bi);ut.restore();bd(0,"#ac5050");bd(Fi,"#918576");ut.fillStyle="#ac5050";ut.fillRect(Qo,1024-Fi*bn,ih-Qo,Fi*bn);var Y2=137;function Qr(){return(Y2=Y2*16807%2147483647)/2147483647}for(let e=0;e<6e4;e++){let t=Qr()*2048,n=Qr()*1024;lm(t,n)<Bi-Fi&&(ut.fillStyle=e%2?"#b39d84a0":"#70775280",ut.fillRect(t,n,4,3))}ut.save();ut.translate(1024,512);ut.scale(ui,bn);sh(ut,Fi);ut.clip();for(let e=0;e<410;e++){let t=Qr()*78-39,n=Qr()*30-15,i=.25+Qr()*2.3,s=ut.createRadialGradient(t,n,0,t,n,i);s.addColorStop(0,e%3?"#e3c9ad65":"#62705160"),s.addColorStop(1,"#aa996000"),ut.fillStyle=s,ut.fillRect(t-i,n-i,2*i,2*i)}for(let e=0;e<6;e++)ut.strokeStyle="#65764c26",ut.lineWidth=.4+e*.24,ut.stroke();ut.restore();ut.save();ut.translate(1024,512);ut.scale(ui,bn);sh(ut,Fi);ut.clip();var hm=-18.74-hs;ut.fillStyle="#91b689";ut.fillRect(hm,-Bi,Mr,ia);ut.beginPath();ut.rect(hm,-Bi,Mr,ia);ut.clip();for(let[e,t,n]of[[-2.69,12.43,1.3],[14.6,1.12,1.5],[-1.08,6.06,.75],[-10.63,-.23,.64],[3.26,17.41,.82]])for(let i=0;i<11;i++){let s=e-hs+n*Math.sin(5*i)*.72,r=t-gr+n*Math.sin(2*i)*.46,a=n*(.32+.06*(i%5)),o=ut.createRadialGradient(s,r,0,s,r,a);o.addColorStop(0,"#473f4352"),o.addColorStop(1,"#65555400"),ut.fillStyle=o,ut.fillRect(s-a,r-a,2*a,2*a)}ut.restore();ut.strokeStyle="#fbf3da";ut.lineWidth=2;var um=[];for(let e of wc){let t=e===wc[2];for(let n of[-1,1]){let a=function(l,u,d,f){ut.beginPath(),ut.arc(0,l,u,d,f),ut.stroke()},i=t?512+n*cm*bn:512+n*Yf*bn,s=t?n:-n;ut.save(),ut.translate(e,i),ut.scale((t?.8:1)*Jr*ui/170,s);let r=t?210:Yf*bn;ut.fillStyle="#b95861",ut.fillRect(-56,0,112,131),ut.strokeRect(-170,0,340,r),ut.strokeRect(-56,0,112,131),a(131,41,0,Math.PI*2),a(36,150,0,Math.PI);for(let l of[-1,1])ut.strokeRect(l*150,0,.5,36);t||(ut.fillRect(-40,r,80,1),a(r,41,Math.PI,Math.PI*2)),ut.restore();let o=hs+(e-1024)*Mr/2048,c=gr+(i-512)*ia/1024;um.push({bx:o,bz:c,dir:s,split:t})}t||(ut.fillStyle="#b95861",ut.beginPath(),ut.arc(e,512,40,0,Math.PI*2),ut.fill(),ut.beginPath(),ut.moveTo(e-Jr*ui,512),ut.lineTo(e+Jr*ui,512),ut.stroke())}ut.save();ut.translate(wc[0],512);ut.scale(ui,bn);ut.lineWidth=.052;ut.strokeStyle="#f2db83";ut.strokeRect(-4.5,-8.1,9,16.2);for(let e of[-3,0,3])ut.beginPath(),ut.moveTo(-4.5,e),ut.lineTo(4.5,e),ut.stroke();ut.strokeStyle="#507992";ut.lineWidth=.04;ut.strokeRect(-5.24,-10.74,10.48,21.48);ut.restore();ut.save();var rh=-20.68,oh=20.13;ut.translate(1024+(rh-hs)*ui,512+(oh-gr)*bn);ut.scale(ui,bn);ut.beginPath();ut.arc(0,0,1.13,0,2*Math.PI);ut.fillStyle="#817f7b";ut.fill();ut.strokeStyle="#454447";ut.lineWidth=.075;ut.stroke();ut.strokeStyle="#cdc8bf";ut.lineWidth=.026;ut.setLineDash([.12,.18]);ut.beginPath();ut.arc(0,0,.85,0,Math.PI*2);ut.stroke();ut.setLineDash([]);ut.strokeStyle="#eae4d4";ut.lineWidth=.055;ut.beginPath();ut.moveTo(-.97,.56);ut.lineTo(.97,-.56);ut.stroke();ut.restore();for(let e=0;e<95e3;e++){let t=Qr()*2048,n=Qr()*1024;(lm(t,n)<Bi-.08||t>Qo&&t<ih&&n>1024-Fi*bn)&&(ut.fillStyle=e%2?"#ffffff12":"#00000014",ut.fillRect(t,n,2,2))}var dd=Bi-Fi+.18;ut.save();ut.translate(1024,512);ut.scale(ui,bn);ut.fillStyle="#98948c";for(let e of[-1,1]){for(let t=-fs+1;t<fs;t+=3.1)ut.fillRect(t-.29,e*dd-.13,.58,.26);for(let t=0;t<15;t++){let n=(t+.5)*Math.PI/15-Math.PI/2;ut.save(),ut.translate(e*(fs+Math.cos(n)*dd),Math.sin(n)*dd),ut.rotate(e*n),ut.fillRect(-.13,-.29,.26,.58),ut.fillStyle="#45494a";for(let i=-3;i<=3;i++)ut.fillRect(-.105,i*.074,.21,.042);ut.restore()}}ut.restore();for(let e=0;e<=wd;e++){let t=om+e*Td;bd(t,"#fff2dc",!1),ut.fillStyle="#fff2dc",ut.fillRect(Qo,1024-(t+.0525)*bn,ih-Qo,.105*bn)}for(let e of[Qo+1,ih-4])ut.fillRect(e,1024-(Fi-.38)*bn,2.5,Td*wd*bn);var Ed=new rn(yr);Ed.colorSpace=Ue;Ed.anisotropy=8;e2(um,gr,Be,st,Jt,Je);st(rh-.91,.37-Be,oh-1.51,.052,.74,.052,5722186);st(rh-.91,.055-Be,oh-1.51,.27,.1,.27,ve);Jt(rh-.91,oh-1.51,.08,.08);var ah=new Mt(new Qe(Mr,ia),new Ft({map:Ed,alphaTest:.5}));ah.rotation.x=-Math.PI/2;ah.position.set(hs,.018-Be,gr);ah.receiveShadow=!0;Je.add(ah);var dm=[];function Zf(e,t,n,i,s,r){st(e,s/2,t,n,s,i,r),dm.push([e,t,n/2,i/2,s])}fp(st,Jt,Je,Ys);function pm(e,t){let n=mc(e,t);if(n!==null)return n;let i=lp(e,t);if(i)return i;let s=Ys(e,t);if(e>=-68&&e<=-10&&t>=47.42&&t<=53.18)return id(e);if(e<=-43.6&&e>=-66&&t>53.18&&t<=55.48||e<-66&&e>=-79&&t>=54.39&&t<=56.61||e<-78.9&&e>=-80.35&&t>=48.72&&t<=56.6)return .07;if(s<0)return e>=ji&&e<=Jo&&t>=_r&&t<yi?-Be+jo+th*Math.max(0,1+Math.floor((t-eh)/Sc)):s;let r=c_(e,t);for(let[a,o,c,l,u]of dm)Math.abs(e-a)<=c&&Math.abs(t-o)<=l&&(r=Math.max(r,u));return r}st($o,-Be+.013,_r-.14,Ko,.026,.25,cn);for(let e=0;e<86;e++)st(ji+.05+e*.1,-Be+.028,_r-.14,.042,.008,.19,3422012);st($o,-Be+jo/2,_r+.29,Ko,jo,.58,xe);for(let e=0;e<Qf;e++){let t=jo+th*(e+1),n=eh+(e+.5)*Sc;st($o,t/2-Be,n,Ko,t,Sc,9538693),st($o,t-Be+.005,n-.13,Ko,.011,.045,13420735)}vr(6,-.065,(yi+34.8)/2,21.6,.13,34.8-yi,11709346);st(7.25,.072,31.34,1.88,.144,.24,10262928);Jt(7.25,31.34,1.88,.24);for(let e=0;e<6;e++)vr(6,.003,yi+e*.6,21.6,.007,.015,8748146);for(let e=0;e<28;e++)vr(.45+e*.6,.003,(yi+34.8)/2,.014,.007,34.8-yi,8748146);var mm=-10,Ad=ji-mm,Cd=(mm+ji)/2;vr(Cd,-Be/2,29.94,Ad,Be,2.6,xe);st(Cd,.07,28.95,Ad,.14,.62,11906209);st(ji-.13,.07,30.13,.26,.14,2.68,xe);for(let e=0;e<5;e++)st(ji-.016,-.49,29.1+e*.51,.035,1.01,.498,11183254);for(let e=0;e<3;e++)st(ji-.011,-.23-e*.255,30.07,.04,.012,2.56,8486263);for(let e=0;e<9;e++)st(ji-.4-e*.18,.076,29.23,.174,.154,.42,11644323);st($o,.008,yi+.035,Ko,.014,.095,15248677);for(let e=0;e<Qf;e++)for(let t of[.03,.065])st($o,jo+th*(e+1)-Be+.003,eh+e*Sc+t,Ko,.006,.012,7499626);Jt(Cd,29.94,Ad,2.6);for(let e=0;e<8;e++)st(ji-1.18-e*2.08,-.6,28.62,1.34,.2,.045,5715797);var us=Math.SQRT1_2,Tc=43.25,ta=-24.25,gm=[];function xm(e,t){return[Tc+(e-t)*us,ta+(e+t)*us]}function ze(e,t,n,i,s,r,a,o=0){let c=t-s/2,l=t+s/2;if(!o&&l>12.45&&c<15.24){c<12.45&&qf(e,(c+12.45)/2,n,i,12.45-c,r,a),l>15.24&&qf(e,(l+15.24)/2,n,i,l-15.24,r,a);let u=Math.max(12.45,c),d=Math.min(15.24,l),f=(-27.68-ta)/us-n-r/2,h=(-25.45-ta)/us-n+r/2,m=(46.04-Tc)/us+n-r/2;for(let[x,g]of[[e-i/2,Math.min(f,e+i/2)],[Math.max(e-i/2,h),Math.min(m,e+i/2)]])g>x&&qf((x+g)/2,(u+d)/2,n,g-x,d-u,r,a);return}qf(e,t,n,i,s,r,a,o)}function qf(e,t,n,i,s,r,a,o=0){let[c,l]=xm(e,n),u=Zn.kind(a,i,s,r,qs),d=st(c,t,l,i,s,r,a,u);a===ch&&d[1].multiplyScalar(1.65);let f=d[0];f.makeRotationY(-Math.PI/4).multiply(new ae().makeRotationX(o)),f.scale(new k(i,s,r)).setPosition(c,t,l)}function _m(e,t,n,i){let[s,r]=xm(e,t);Jf.push([s,r,n/2+.34,i/2+.34,!0])}function ym(e,t,n,i,s){ze(0,i/2,e,t,i,n,s),gm.push([e,t/2,n/2,i])}function c_(e,t){let n=(e-Tc+t-ta)*us,i=(t-ta-e+Tc)*us,s=0;for(let[r,a,o,c]of gm)Math.abs(n)<=a&&Math.abs(i-r)<=o&&(s=Math.max(s,c));return s}var ch=16758037,xd=14539471,eo=9410196;ze(0,7.4,-.25,12.6,14.8,.48,14342089);_m(0,-.5,12.5,1.16);ze(0,2.25,.09,5.1,2.45,.19,ch);ze(0,2.03,.205,3.64,1.87,.065,$r);for(let e of[-1.8,-.9,0,.9,1.8])ze(e,2.04,.262,.052,1.86,.06,xd);for(let e of[1.2,2.66,2.94])ze(0,e,.27,3.65,.05,.06,ve);for(let e of[-1,1])ze(e*.11,1.98,.323,.038,.48,.06,cn),ze(e*2.53,2.28,.24,.16,2.49,.49,ch),ze(e*3.54,2.07,.05,1.22,1.99,.11,5852486),ze(e*3.54,2.38,.15,.98,.74,.07,$r),ze(e*4.34,1.83,.17,.36,3.65,.47,Xo);ze(0,3.19,.245,5.18,.49,.26,ch);for(let e of[-1,1]){ze(e*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)ze(e*2.04,1.45+t*.2,.27,.32,.025,.02,ve);ze(e*2.92,2.12,.17,.24,.42,.08,9120035),ze(e*2.92,2.12,.22,.14,.065,.02,ve)}for(let e=-2;e<=2;e++)ze(e*1.83,3.31,1.06,.7,.055,.13,16776163);var lh=document.createElement("canvas");lh.width=1024;lh.height=128;var fh=lh.getContext("2d");fh.fillStyle="#fffce8";fh.font="600 82px Georgia,serif";fh.textAlign="center";fh.fillText("Y O U R   L I B R A R Y",512,92,982);var vm=new rn(lh);vm.colorSpace=Ue;var Rd=new Mt(new Qe(3.56,.43),new wn({map:vm,transparent:!0}));Rd.rotation.y=-Math.PI/4;Rd.position.set(Tc-.39*us,3.2,ta+.39*us);Je.add(Rd);for(let e=1;e<=4;e++){let t=e*3.7;if(ze(0,t-.15,.84,11.8,.3,2.02,Xo),ze(0,t-.36,1.7,11.85,.13,.22,xe),e===4)break;ze(0,t+1.93,.07,8,1.65,.14,$r);for(let n=-5;n<=5;n++)ze(n*.79,t+1.93,.16,.06,1.68,.06,ve);ze(0,t+.44,1.75,10.52,.9,.19,14342089);for(let n=0;n<3;n++)ze(0,t+.94+n*.14,1.76,10.5,.04,.052,eo);for(let n=-6;n<=6;n++)ze(n*.84,t+1.05,1.76,.046,.46,.06,cn);for(let n of[-1,1])ze(n*4.81,t+.47,1.7,.34,.96,.26,ln),ze(n*4.33,t-.19,.88,.23,.49,1.82,ln);for(let n of[-3.8,3.8])ze(n,t+1.84,.42,.28,3.68,.37,Xo)}var Mm=.125,yc=.33,Pd=1.125;for(let e=0;e<9;e++){let t=(8.5-e)*yc,n=(e+1)*Mm;Zf(8.7,-26.5+t,65.4,yc+.001,n,9407105),Zf(47-t,2.1,yc+.001,48.2,n,9604741);let i=1.5+t,s=9.7-.82*i;ym(i,s,yc+.003,n+.004,11709346),ze(0,n+.009,i+.128,s,.011,.044,14538440),st(8.7,n+.005,-26.36+t,65.4,.012,.04,xd),st(46.86-t,n+.005,2.1,.04,.012,48.2,xd)}ym(.75,10.55,1.51,Pd+.004,11709346);Zf(10,-27.62,68,2.27,Pd,xe);Zf(47.84,1,1.68,51,Pd,xe);for(let e of[-1.55,1.55]){for(let t=0;t<4;t++)ze(e,1.57-t*.375,1.45+t*.99,.056,.98,.056,eo);for(let t of[1.45,1.7,1.95])ze(e,t-.54,2.93,.057,.057,3.35,eo,Math.atan(Mm/yc));_m(e,2.9,.06,3.1)}for(let e of[21,37.35]){for(let t=0;t<4;t++)st(e,.51+t*.36,-23.61-t*.96,.057,.97,.057,eo);for(let t of[.45,.72,.96]){let[n]=st(e,0,0,.055,.055,3.25,eo);n.makeRotationX(.355).scale(new k(.055,.055,3.25)).setPosition(e,t+.565,-25.07)}Jt(e,-25.07,.06,3.07)}for(let e of[-11,3,17]){for(let t=0;t<4;t++)st(44.12+t*.96,.51+t*.36,e,.057,.97,.057,eo);for(let t of[.45,.72,.96])Md(44.06,47.1,t,t+1.13,e,.054,.054,eo);Jt(45.58,e,3.08,.06)}var _d=6768946;for(let e of[39.25,42.5]){st(e,3.08,-12,.19,.26,8.4,_d);for(let t of[-16,-12,-8])st(e,1.52,t,.17,3.04,.17,_d),Jt(e,t,.17,.17),st(e,.16,t,.29,.32,.29,cn)}for(let e=0;e<21;e++)st(40.88,3.28,-16.35+e*.435,4.07,.16,.105,7953211);for(let e of[-14,-10]){st(42.12,.47,e,.57,.12,2.84,_d);for(let t of[-1,1])st(42.12,.21,e+t*1.1,.41,.42,.24,cn);Jt(42.12,e,.57,2.84)}for(let e of[-18,-3.15,16,29])st(e,.55,-24.8,2.5,1.1,1.25,ln),st(e,1.34,-24.8,2.35,.49,1.13,5472821),Jt(e,-24.8,2.5,1.25);var ea=31;function gn(){return(ea=ea*16807%2147483647)/2147483647}var l_=new fe(.69,.72,.065,24),f_=new Vn(.71,.047,6,28).rotateX(Math.PI/2);function hh(e,t){st(e,.023,t,1,1,1,5785401,l_),st(e,.062,t,1,1,1,9932414,f_);for(let n=0;n<5;n++){let i=1.257*n+e;xn(new k(e+.54*Math.sin(i),.05,t+.54*Math.cos(i)),new k(e,.45,t),.2)}}var Vo=[];Oi.set(Zn.sprig,Vo);function di(e,t,n,i,s=-1/0){for(let r=0;r<9;r++){let a=r*2.4+gn()*.68,o=gn()*1.8-.75,c=.62*i,l=i*(1.15+gn()*.66),u=new ae().makeRotationFromEuler(new Gi(-o,a,gn()*3,"YXZ"));u.scale(new k(l,l*.85,1));let d=(Math.abs(u.elements[0])+Math.abs(u.elements[4]))*.5;u.setPosition(Math.max(s+d,e+Math.sin(a)*c),t+o*c*.84,n+Math.cos(a)*c),Vo.push([u,new jt([6389847,9547110,4485714,7968854][r%4]).multiplyScalar(.9+o*.28)])}}function bc(e,t){let n=4.7+gn()*2.6;Jt(e,t,.5,.5),hh(e,t);let i=new k(e+.26,n*.48,t-.14);xn(new k(e,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,a=s<7?1.6+gn()*.82:gn()*1.12,o=new k(e+a*Math.cos(r),n+gn()*1.4-a*.57,t+a*Math.sin(r)),c=i.clone().lerp(o,.57);c.y-=.48,xn(i,c,.23),xn(c,o,.13),di(o.x,o.y,o.z,1.32+gn()*.75)}}for(let e=0;e<480;e++)gn();var pd=new fe(.32,.5,1,8);function xn(e,t,n){let i=t.clone().sub(e),s=new ae().compose(e.clone().lerp(t,.5),new ti().setFromUnitVectors(new k(0,1,0),i.clone().normalize()),new k(n,i.length(),n));Oi.has(pd)||Oi.set(pd,[]),Oi.get(pd).push([s,new jt(6837062)])}var h_=ea;for(let[e,t]of[...[-3,5,12,19].map(n=>[43,n]),...[-29,-20,-12,0,9,18,26,32].map(n=>[n,n===-29?-18:-22])]){let n=(t===-22?8.8:9.6)+gn()*2.55;Jt(e,t,.62,.62),hh(e,t),xn(new k(e,0,t),new k(e,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+e*.6,r=new k(e+Math.cos(s)*(1.3+gn()*1.6),n+gn()*2.1,t+Math.sin(s)*2.1),a=new k(e+(r.x-e)*.52,6.9+gn(),t+(r.z-t)*.53);xn(new k(e,4+gn()*2,t),a,.31),xn(a,r,.22);let o=r.clone().add(new k(1.48*Math.sin(s),-1.15,-1.48*Math.cos(s)));xn(a,o,.124),di(o.x,o.y,o.z,t===-22?1.52:1.06),di(r.x,r.y,r.z,(t===-22?2.26:1.75)+gn()*.68)}}hh(37.6,-13.85);Jt(37.6,-13.85,.42,.42);xn(new k(37.6,0,-13.85),new k(37.7,3.6,-13.85),.31);for(let e=0;e<8;e++){let t=37.7+1.42*Math.cos(e*2.4),n=-13.85+Math.sin(e*2.4)*1.3,i=4.4+gn()*1.55;xn(new k(37.7,2.45,-13.85),new k(t,i,n),.11),di(t,i,n,1.23)}for(let[e,t,n]of[[-42.77,-16.76,8.6],[-31,-17.9,7.4]]){bc(e,t);for(let i=0;i<7;i++){let s=i*2.4,r=new k(e+1.52*Math.sin(s),n+Math.sin(3*s),t+1.47*Math.cos(s));xn(new k(e,3,t),r,.21),di(r.x,r.y,r.z,2.04)}}var jf=-46.38;{Jt(-45.18,17.2,.46,.46),xn(new k(-45.18,Ys(-45.18,17.2),17.2),new k(-45.18,4,17.2),.48);for(let n=0;n<12;n++){let i=new k(-45.18+Math.cos(n*2.4)*1.86,5.01+Math.sin(n*1.7),17.2+Math.sin(n*2.4)*1.7);i.x=Math.max(i.x,jf+.16),xn(new k(-45.18,3,17.2),i,.18),di(i.x,i.y,i.z,2.05,jf)}}{let n=Ys(-45.49,22.7);Jt(-45.49,22.7,.42,.42),xn(new k(-45.49,n,22.7),new k(-45.49,2.35,22.7),.32);for(let i=0;i<11;i++){let s=i*2.4,r=new k(-45.49+1.23*Math.cos(s),3.08+Math.sin(i*1.67),22.7+1.6*Math.sin(s));r.x=Math.max(r.x,jf+.16),xn(new k(-45.49,1.12,22.7),r,.115),di(r.x,r.y,r.z,1.6,jf)}di(-45.49,n+.72,22.7,.7)}for(let[e,t]of[[29,-15.4],[34.4,-12.5]]){let n=Ys(e,t);Jt(e,t,.36,.36),xn(new k(e,n,t),new k(e,n+2.5,t),.28);for(let i=0;i<10;i++){let s=new k(e+1.7*Math.cos(i*2.4),n+2.85+Math.sin(i*1.7)*.63,t+1.67*Math.sin(i*2.4));xn(new k(e,n+1.38,t),s,.098),di(s.x,s.y,s.z,1.84)}di(e,n+4.33,t,1.86)}i2(Je,Ys,st,Jt,xn,di);ea=h_;for(let e=0;e<240;e++)gn();var Sm=[[-4.35,8.7],[12.6,15.8]];for(let[e,t]of Sm){if(Jt(74,e,7,t),e>0)for(let n=0;n<3;n++)st(77,8.16,e+(n-1)*5.6,6.2,.16,5.43,14869974);for(let n=0;n<=3;n++){let i=n*2.65;if(st(74,i+.12,e,7.35,.24,t+.25,n===3?9017995:12434353),n!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)st(s,i+1.4,e+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)st(s,i+.4+r*.19,e,.09,.06,t,12174269)}for(let s of[-1,1])st(74,i+.68,e+s*t/2,7,.94,.16,11909295)}}}for(let e=-51;e<50;e+=9)e<-11&&e%3===0&&Math.abs(e+24)>5&&Math.abs(e-39)>5&&Math.abs(e-9)>5&&bc(73,e),Math.abs(e-5)>6&&e<35&&bc(-76,e);Xp(st,Jt);for(let e=-60;e<60;e+=10)Math.abs(e)>15&&bc(e,e<=-50?56.49:55);var u_=ea;for(let e=-65;e<-14;e+=10){bc(e,e<-50?56.82:e===-45?57.2:55.3);for(let t=0;t<7;t++)Math.abs(e+t*.84+46.1)>3&&di(e+t*.84,.64,56.5,.63)}ea=u_;r2(st,Jt);o2(st);for(let[e,t]of[[-71.65,58.65],[-81.9,50],[-81.85,38.6]]){hh(e,t),Jt(e,t,.68,.68);let n=new k(e,0,t),i=new k(e-.12,3.4,t);xn(n,i,.95);for(let s=0;s<13;s++){let r=s*2.4,a=Math.cos(r),o=Math.sin(r),c=new k(e+a*2,4.4+gn(),t+o*2),l=new k(e+a*4.3,5.7+gn()*2,t+o*4.3);xn(i,c,.36),xn(c,l,.18),di(l.x,l.y,l.z,2.45),di(c.x,c.y+1.6,c.z,2);for(let u=0;u<5;u++){let d=c.clone().lerp(l,u*.08);xn(d,d.clone().add(new k(.07,-.45-gn()*1.92,.04)),.021+gn()*.022)}}}for(let e=0;e<22;e++)st(-84.94,.067,61.5-e,.17,.13,.984,12434096);for(let e=0;e<19;e++)st(-84.5+e,.067,61.94,.984,.13,.17,12434096);var wm=new fe(.052,.065,3.9,12);st(-81.55,1.95,49.64,1,1,1,7567473,wm);for(let[e,t,n]of[[.49,.12,9980470],[.439,.14,8756129]]){let i=new fe(e,e,t,40).rotateZ(1.46).rotateY(.4);st(-81.55,3.34,49.64,1,1,1,n,i)}Jt(-81.55,49.64,.14,.14);st(-84.54,1.95,59,1,1,1,8882308,wm);var d_=new fe(.069,.069,.21,10);for(let e=0;e<9;e++)st(-84.54,.37+e*.21,59,1,1,1,e%2?3420978:15118658,d_);Jt(-84.54,59,.14,.14);for(let e of[-1,1])st(e*90,-.026,0,18,.05,162,6579300),st(e*90,.003,3,.1,.01,154,14993291),st(e*81,1,e<0?-11.25:0,.32,2,e<0?93.5:116,e===1?12365456:11183773),Jt(e*81,0,.32,116);for(let e=-56;e<58&&(st(81.18,1,e,.1,2.1,.3,ln),!(e+4>58));e+=4){for(let t of[.37,1.64])st(81.19,t,e+2,.1,.11,3.42,ln);for(let t of[.3,3.7])st(81.19,1,e+t,.1,1.34,.11,ln)}st(0,-.025,-71,162,.045,18,6513506);st(0,.002,-71,162,.009,.1,14993291);st(-48,1,-59,65,2,.35,11183773);Jt(-48,-59,65,.35);var Vt=0,Bn=null,mr=document.querySelector("#routeHint"),Wo=[["\u64CD\u5834\u671D\u5317 \xB7 \u4FE1\u7FA9\u6A13",11,-6,0,.27],["\u64CD\u5834\u671D\u897F \xB7 \u96C1\u7FD4\u6A13",-18,6,Math.PI/2,.16],["\u64CD\u5834\u671D\u6771 \xB7 \u4EC1\u611B\u6A13",4,6,-Math.PI/2,.12],["\u64CD\u5834\u671D\u5357 \xB7 \u5FE0\u5B5D\u6A13\u8207\u53F8\u4EE4\u81FA",6,-4,Math.PI,.16],["\u6C38\u798F\u8DEF \xB7 \u96C1\u7FD4\u6A13",-95,5,-Math.PI/2,.31],["\u4E94\u5983\u8857 \xB7 \u56DB\u7DAD\u6A13",-46,-76,Math.PI,.21],["\u4E94\u5983\u8857 \xB7 \u6559\u8CC7\u4E2D\u5FC3",11,-76,Math.PI,.21],["\u5FE0\u7FA9\u8DEF \xB7 \u6771\u5317\u89D2",96,-27,Math.PI/2,.22],["\u5FE0\u7FA9\u8DEF \xB7 \u4EC1\u611B\u6A13",96,9,Math.PI/2,.16],["\u5FE0\u7FA9\u8DEF \xB7 \u79D1\u5BE6\u6A13",96,39,Math.PI/2,.2],["\u53F8\u4EE4\u81FA \xB7 \u6B63\u9762",7,17,Math.PI-.25,.32],["\u7A7F\u5802 \xB7 \u671D\u64CD\u5834",9.25,44,0,.01],["\u4EC1\u611B\u6A13 \xB7 \u659C\u770B\u8D70\u5ECA",31,18,-.88,.19],["\u6821\u6176\u5F71\u7247 \xB7 \u9AD8\u8655\u4FEF\u770B",40,-21,Math.PI-.55,-.18,14],["\u6821\u9580\u5167 \xB7 \u7A7F\u5802\u5165\u53E3",-2.5,55.8,.02,.2],["\u8DD1\u9053 \xB7 \u53F8\u4EE4\u81FA\u5074\u9762",17,24,1.97,.085],["\u64CD\u5834 \xB7 \u4EC1\u611B\u6A13\u6B63\u9762",16,1,-Math.PI/2,.155],["\u7A7F\u5802 \xB7 \u56DE\u671B\u6821\u9580",5,36,Math.PI,.05],["\u53F8\u4EE4\u81FA \xB7 \u8DD1\u9053\u659C\u770B\u78DA\u5854",10,19,2.28,.19],["\u7A7F\u5802\u4E2D\u592E \xB7 \u671D\u64CD\u5834",Ui+2,39,0,-.055],["\u4EC1\u611B\u6A13 \xB7 \u5168\u666F",-6,2,-Math.PI/2,.12,5],["\u5357\u5074\u8DD1\u9053 \xB7 \u4EC1\u611B\u6A13\u8207\u4FE1\u7FA9\u6A13",-10,26,-1.03,.105],["\u6771\u5357\u89D2 \xB7 \u5C4B\u9802\u7FA4",93,66,.78,-.62,52],["\u5FE0\u5B5D\u6A13 \xB7 \u5C4B\u9802\u8207\u5854\u6A13",-16,-5,Math.PI+.38,-.36,36],["\u4FE1\u7FA9\u6A13 \xB7 \u5C4B\u9802",-2,4,-.13,-.43,35],["\u4EC1\u611B\u6A13\u6771\u5074 \xB7 \u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",66,19,-.45,.15],["\u4E94\u5983\u8857\u4E0A\u7A7A \xB7 \u4FE1\u7FA9\u6A13\u8207\u5F8C\u68DF",-10,-78,-2.5,-.59,38],["\u4FE1\u7FA9\u6A13 \xB7 \u897F\u6BB5\u659C\u5ECA",-5.95,-9,0,.18],["\u6771\u5317\u89D2 \xB7 \u8F49\u89D2\u9023\u5ECA",28,-12,-.89,.04,6],["\u6771\u5357\u89D2 \xB7 \u6CBF\u8857\u68DA\u9802",93,73,.77,-.57,27],["\u5065\u5EB7\u8DEF\u53E3 \xB7 \u6771\u5357\u89D2\u6821\u540D",85,70,.65,.45],["\u5065\u5EB7\u8DEF \xB7 \u5FE0\u5B5D\u6A13\u683C\u67F5",10,68,.51,.46],["\u5716\u66F8\u9928 \xB7 \u9EC3\u8272\u5165\u53E3",34.76,-15.76,-Math.PI/4,.135],["\u5716\u66F8\u9928 \xB7 \u968E\u68AF\u5EE3\u5834",34.6,-21.9,-1.54,.04,3.55],["\u5716\u66F8\u9928 \xB7 \u82B1\u67B6\u4E0B",40.74,-9.3,-.15,.09],["\u5716\u66F8\u9928 \xB7 \u56DE\u671B\u64CD\u5834",42.58,-23.58,2.38,-.08],["\u64CD\u5834 \xB7 \u8DD1\u9053\u8207\u7403\u5834",-2,7.72,0,-Math.PI/2,62],["\u5357\u5074\u76F4\u9053 \xB7 \u671D\u897F",36,25,Math.PI/2,-.14,5.8],["\u6771\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",12,-8,-2.32,-.86,28],["\u897F\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",-14,-8,2.32,-.86,28],["\u5065\u5EB7\u8DEF \xB7 \u897F\u5357\u89D2\u77F3\u6905",-72.5,61.65,.87,.08],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u5EAB\u5916\u89C0",-89,46,-1.05,.17],["B1 \xB7 \u6A5F\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-28,13,-1.54,-.15,0,1],["B2 \xB7 \u6C7D\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-12,6,-1.54,.08,0,2],["\u5065\u5EB7\u8DEF\u5074 \xB7 B1 \u8D70\u4E0A\u56DB\u6A13",2.72,1.45,0,.14,0,1],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u4E09\u6A13\u770B\u64CD\u5834",-28.4,Ce.west.aisle,-.72,-.33,9.05,0,!0],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u56DB\u6A13\u6CBF\u5ECA",-29.5,Ce.west.aisle,-1.39,-.14,12.75,0,!0],["\u4E8C\u6A13 \xB7 \u6D17\u624B\u81FA\u8207\u8D70\u5ECA",-26,Ce.west.aisle,-1.46,-.07,5.35,0,!0],["\u56DB\u6A13 \xB7 \u7D2B\u8272\u9023\u6A4B\u5F80\u96FB\u68AF",10.6,Ve,Math.PI/2,-.08,12.75,0,!0],["\u4E09\u6A13 \xB7 \u96FB\u68AF\u524D\u5E73\u53F0",Oe,Yt+1.9,0,-.2,9.05,0,!0],["\u4E8C\u6A13 \xB7 \u6771\u68DF\u5F80\u64CD\u5834",23,Ce.east.aisle,.56,-.22,5.35,0,!0],["B1 \xB7 \u96FB\u68AF\u8207\u6A13\u68AF\u5165\u53E3",0,4,.065,.03,0,1],["\u56DB\u6A13 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u5F80\u4EC1\u611B\u6A13\uFF08\u8D77\u9EDE\u63A8\u4F30\uFF09",12.78,-35.22,2.94,-.17,14.1,0,!0],["\u56DB\u6A13 \xB7 \u4EC1\u611B\u6A13\u5357\u884C",47.12,-16.4,Math.PI+.28,-.09,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u5357\u77ED\u968E\uFF08\u63A8\u4F30\uFF09",47.12,24.35,Math.PI,-.34,12.75,0,!0],["\u4E00\u6A13 \xB7 \u6821\u9580\u770B\u96FB\u68AF",-3.56,55,0,.06],["\u5FE0\u5B5D\u6A13 \xB7 \u897F\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",-88,52,-1.2,-.46,28],["\u5FE0\u5B5D\u6A13 \xB7 \u6771\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",5,59.6,-.91,-.53,30],["\u5065\u5EB7\u8DEF \xB7 \u6771\u68DF\u8A2D\u5099\u5E73\u53F0",14,56,-.44,.14,10],["\u56DB\u6A13 \xB7 \u5F9E\u96FB\u68AF\u5DE6\u5074\u4E0B\u4E09\u6A13",Oe-2.72,Yt+1.45,0,-.5,12.75,0,!0],["\u7A7F\u5802\u51FA\u53E3 \xB7 \u4E0B\u968E\u5F80\u64CD\u5834",9.25,33.2,0,-.52],["\u56DB\u6A13 \xB7 \u6A4B\u4E0A\u53F3\u770B\u64CD\u5834",7,Ve,.45,-.27,12.75,0,!0],["\u7A7F\u5802 \xB7 \u516C\u544A\u677F\u8207\u6A4B\u53F3\u5074",2.1,32,-2.34,.32],["\u4E00\u6A13 \xB7 B1 \u68AF\u53E3\u770B\u516C\u544A\u677F",-.84,Yt+1.45,-1.02,-.12],["\u7A7F\u5802 \xB7 \u56DE\u770B\u516C\u544A\u677F\u8207\u64CD\u5834",3.89,44.85,-.56,-.16],["\u6821\u9580\u5F80\u5167 \xB7 \u516C\u544A\u677F\u6B63\u9762",5.92,53,0,.035],["\u5F71\u7247\u5C0D\u7167 \xB7 \u7A7F\u5802\u5F80\u516C\u544A\u677F",-.91,Yt+1.44,-1.35,-.14],["\u5F71\u7247\u5C0D\u7167 \xB7 \u4E8C\u6A13\u6A4B\u982D",-2.56,Yt+.65,-1.74,-.27,5.35,0,!0],["\u5F71\u7247\u5C0D\u7167 \xB7 \u56DB\u6A13\u904E\u6A4B",11,Ve,1.47,-.25,12.75,0,!0],["16:27 \xB7 \u8DD1\u9053\u56DE\u671B\u7A7F\u5802",18.55,18.74,2.391,-.02],["16:27 \xB7 \u9EC3\u7DDA\u8207\u516C\u544A\u677F\u80CC\u9762",10.6,29.5,2.4,.12],["16:40 \xB7 \u56DB\u6A13\u904E\u6A4B\u770B\u6771\u68DF",-1,Ve,-1.56,-.08,12.75,0,!0],["04:18 \xB7 \u4E94\u6A13\u9732\u5929\u9023\u6A4B",-3.31,36.88,-1.268,-.17,16.45,0,!0],["04:21 \xB7 \u4E94\u6A13\u96FB\u68AF\u8207\u6A13\u68AF",Oe,37.24,0,-.09,16.45,0,!0],["03:33 \xB7 \u56DB\u6A13\u6709\u9802\u9023\u6A4B",-3.55,36.09,-1.68,-.13,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",18.2,33.17,-1.49,-.04,12.75,0,!0],["\u56DB\u6A13 \xB7 \u897F\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",-11.3,33.28,1.42,.07,12.75,0,!0],["\u4E09\u6A13 \xB7 \u9023\u6A4B\u92FC\u6881\u8207\u71C8\u5177",3.55,Ve,-1.53,.61,9.05,0,!0],["\u56DB\u6A13 00:03 \xB7 \u68AF\u53E3\u6A6B\u6881\u8207\u77EE\u7246",-4.18,36.46,-1.649,-.172,12.75,0,!0],["\u56DB\u6A13 00:13 \xB7 \u6771\u7AEF\u9580\u6ABB",4.49,38.47,-1.657,-.039,12.75,0,!0],["\u56DB\u6A13 01:44 \xB7 \u56DE\u770B\u96FB\u68AF\u5EF3",4.8,38.32,1.283,-.16,12.75,0,!0],["00:54 \xB7 \u98F2\u6C34\u6A5F\u65C1\u5DE6\u8F49",40.62,33.41,-1.42,-.21,12.75,0,!0],["00:56 \xB7 \u6771\u68DF\u4E0A\u884C\u77ED\u968E",43.48,33.94,-.49,-.17,12.75,0,!0],["01:01 \xB7 \u5E73\u81FA\u53F3\u8F49\u770B\u9AD8\u5DEE",44.97,29.54,-1.12,-.35,12.75,0,!0],["01:05 \xB7 \u4EC1\u611B\u6A13\u6CBF\u5ECA",47.08,27.74,-.04,-.16,12.75,0,!0],["16:23 \xB7 \u6A4B\u5E95\u4EF0\u8996",9.58,31.65,2.56,1.09],["16:27 \xB7 \u96FB\u68AF\u8207\u65B9\u5B54\u7246",-5.36,38.07,-.49,-.1],["16:28 \xB7 \u897F\u68DF\u7D05\u78DA\u8DEF",-16,50.3,1.57,-.15],["16:28 \xB7 B1 \u6A5F\u8ECA\u67F1\u5217",-39,13,-1.57,-.19,0,1],["16:28 \xB7 B2 \u56DE\u671B\u4E0A\u5C64\u8ECA\u4F4D",-9,6,-1.72,.12,0,2],["16:33 \xB7 \u8B66\u885B\u5BA4\u4E0A\u65B9 \xB7 \u4E8C\u6A13\u958B\u653E\u5E73\u53F0",-7.42,36.48,3.02,-.24,5.35,0,!0],["16:33 \xB7 \u4E09\u6A13\u95B1\u5831\u5340",-10.36,36.18,1.65,-.14,9.05,0,!0],["16:33 \xB7 \u4E09\u6A13\u5C55\u677F\u8207\u6A4B\u53E3",-6.13,37.88,-1.58,-.11,9.05,0,!0],["16:40 \xB7 \u6771\u5ECA\u82B1\u76C6\u53CA\u6C34\u69FD",32.25,33.45,-1.58,-.15,12.75,0,!0],["16:40 \xB7 \u8F49\u89D2\u6298\u8FD4",45.58,29.02,2.15,-.19,12.75,0,!0],["02:57 \xB7 B1 \u5DE6\u4E0B\u53F3\u4E0A",-.83,5.3,0,-.07,0,1],["02:59 \xB7 B1 \u770B\u897F\u5074\u4EAE\u53E3",-2.44,5.67,1.57,-.26,0,1],["03:19 \xB7 B2 \u56DE\u770B\u96FB\u68AF",.56,4.76,-.12,-.02,0,2],["03:21 \xB7 B2 \u897F\u5411\u8ECA\u9053",-.44,6,1.55,-.02,0,2],["03:33 \xB7 B2 \u6771\u5411\u8ECA\u9053",4.6,6,-1.69,.12,0,2],["01:27 \xB7 \u6CBF\u570D\u7246\u5F80\u6C38\u798F\u8DEF",-73,55.6,Math.PI/2,-.12],["01:35 \xB7 B1 \u6A5F\u8ECA\u5761\u9053\u5165\u53E3",-79.36,47.8,-Math.PI/2,-.22],["01:40 \xB7 B1 \u6A6B\u5411\u6392\u6C34\u6E9D",-65-Oe,13,-Math.PI/2,-.28,0,1],["01:43 \xB7 B1 \u5DE6\u770B\u6C7D\u8ECA\u9053",-56,13,-.89,-.37,0,1],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u8F1B\u51FA\u5165\u53E3",-89,45,-1.32,.085],["\u6C7D\u8ECA\u5761\u9053 \xB7 \u5F80 B2",-83,42.22,-Math.PI/2,-.17],["B2 \xB7 \u4E0A\u5761\u56DE\u6C38\u798F\u8DEF",-38,7.42,Math.PI/2,.09,0,2],["\u4E09\u6A13 \xB7 \u51FA\u96FB\u68AF\u770B\u623F\u9593",Oe,35.69,3.02,-.11,9.05,0,!0],["02:08 \xB7 \u4E09\u6A13\u623F\u9580\u5F80\u9023\u6A4B",-7.64,37.61,-1.89,-.105,9.05,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u6821\u540D\u8207\u4E0A\u5C64\u7ACB\u9762",-5,72,0,.31],["\u6821\u9580 \xB7 \u4EF0\u770B\u4E09\u6A13\u8207\u6A4B\u982D",6,56,.45,.52],["\u64CD\u5834 \xB7 \u56DE\u770B\u9023\u6A4B\u8207\u65B9\u5B54\u7246",14.7,9.4,2.82,.29],["02:06 \xB7 \u4E09\u6A13\u6AC3\u53F0\u8207\u5F71\u5370\u6A5F",-11.33,36.45,-1.97,-.15,9.05,0,!0],["03:12 \xB7 \u56DB\u6A13\u62C9\u7C3E\u9580\u8207\u9AD8\u7A97",-4.94,35.78,3.14,-.23,12.75,0,!0],["03:55 \xB7 \u4E94\u6A13\u5C55\u793A\u6AC3\u8207\u958B\u653E\u5E73\u53F0",-5.74,35.23,3.1,-.36,16.45,0,!0],["04:15 \xB7 \u4E94\u6A13\u4FEF\u770B\u5065\u5EB7\u8DEF",-4.9,39.65,3.06,-.22,16.45,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u5C0D\u7167\u6821\u9580\u5916\u89C0",.12,77.59,.203,.082],["\u4E94\u6A13 \xB7 \u5C55\u793A\u6AC3\u65C1\u8F49\u5411\u897F\u5ECA",-6.25,35.57,1.87,-.18,16.45,0,!0],["\u6821\u9580 \xB7 \u4EF0\u770B\u6771\u68DF\u8F49\u89D2",0,48,-1.16,.64],["\u6821\u9580 \xB7 \u6771\u68DF\u6A4B\u4E0B",0,48,-1.16,.13],["\u4E8C\u6A13 \xB7 \u6771\u6A4B\u982D\u9580\u53E3",5,37.8,-1.55,-.08,5.35,0,!0],["\u4E09\u6A13 \xB7 \u6771\u6A4B\u982D\u5F80\u6821\u9580",14.55,38.05,3.14,-.24,9.05,0,!0],["\u56DB\u6A13 \xB7 \u6A4B\u53E3\u770B\u8F49\u89D2\u82B1\u76C6",12.06,38.27,-2.21,-.26,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6821\u9580\u5074\u56DE\u770B\u6A4B\u53E3",14.55,42.94,.33,-.22,12.75,0,!0],["\u4E94\u6A13 \xB7 \u9732\u5929\u6A4B\u5F80\u6771\u7AEF",6,37.94,-1.57,-.08,16.45,0,!0],["\u4E94\u6A13 \xB7 \u6771\u7AEF\u77ED\u5E73\u53F0",12.33,39.92,.2,-.22,16.45,0,!0],["\u4E09\u6A13 \xB7 \u62D6\u628A\u69FD\u65C1\u770B\u897F\u5F4E\u9053",Ce.west.right-6*zn-1.65,32.09,-.46,-.32,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u9762\u5411\u6AC3\u7246\uFF08\u53F3\u767D\u78DA\u68AF\u3001\u5DE6\u65B9\u5B54\u7246\u68AF\uFF09",zn-55,33.26,1.57,-.12,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u64CD\u5834\u5074\u767D\u78DA\u68AF",zn-57.44,30,1.57,-.06,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E09\u6A13\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF",zn-58.2,36.52+Zu,1.57,-.43,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u6728\u5730\u677F\u671B\u767D\u78DA\u901A\u9053",zn-55.25,33.26,0,-.14,5.35,0,!0],["\u897F\u5F4E\u9053 \xB7 \u56DB\u7DAD\u6A13",-38.55,-8,0,.26],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u767D\u78DA\u901A\u9053\u5165\u53E3",zn-55.36,29.95,0,-.11,5.35,0,!0]],p_=[[-82,-59.8,-.38,3.1,37.8,43.8],[-82,-61.56,-.38,3.12,46.24,49.15],[-78.5,-61.56,-1.92,.55,49.15,50.12],[-80.78,-61.56,-3.11,3.37,45.78,46.47],[-80.6,-78.6,-.01,2.9,49.1,56.6],[-80.6,-66,.01,2.9,54.25,56.65]];w2(Oi,[qs,...Array.from(Zn.mats.keys()).filter(e=>e!==Zn.sprig)],p_);A2(Je,st,Jt);pc(Oi,[qs,...Array.from(Zn.mats.keys()).filter(e=>e!==Zn.sprig)],[R2,P2,L2]);D2(st,Ys);T2(st);pc(Oi,[qs,...Array.from(Zn.mats.keys()).filter(e=>e!==Zn.sprig)],O2);G2(st,Je);var m_=U2(Oi,[qs,...Array.from(Zn.mats.keys()).filter(e=>e!==Zn.sprig)],Un);for(let e=Vo.length-1;e>=0;e--){let t=Vo[e][0].elements;if(t[12]>11&&t[12]<48&&t[13]>11.7&&t[14]>-28&&t[14]<-25.2){Vo.splice(e,1);continue}t[12]>44&&t[13]>10&&t[14]>-28&&t[14]<29&&t[12]<49&&Vo.splice(e,1)}var g_=Wo.length;Wo.push(["12/18 \xB7 B1 \u5F80\u6C38\u798F\u8DEF\u51FA\u53E3",-53.44,13,1.57,-.13,0,1],["12/18 \xB7 \u4E00\u6A13\u7D05\u78DA\u68AF\u53E3",-46.1,44.22,1.57,-.06],["12/18 \xB7 \u4E8C\u6A13\u6728\u5761\u9053\u5165\u53E3",zn-55.25,33.26,0,-.27,5.35,0,!0],["12/18 \xB7 \u767D\u78DA\u8D70\u5ECA\u56DE\u671B\u5761\u9053",-50.48,19,-1.65,-.19,5.35,0,!0],["12/18 \xB7 \u96FB\u68AF\u65C1\u6728\u6A4B",-50.5,-10.6,-1.57,-.12,5.35,0,!0],["12/18 \xB7 \u56DB\u7DAD\u6A13\u4E8C\u6A13\u5916\u5ECA",-34,-21.8,-1.57,-.07,5.35,0,!0],["12/18 \xB7 \u4FE1\u7FA9\u6A13\u5761\u9053\u8207\u77ED\u968E",-25.3,-26,-1.57,-.1,5.35,0,!0],["12/18 \xB7 \u4E8C\u6A13\u9EC3\u7246\u8207\u683C\u6AC3",12.85,-28.1,0,-.1,5.35,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u4E8C\u6A13\u68AF\u5EF3",18.45,-39.08,-.31,.01,5.35,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u4E09\u6A13",13,-39,3.14,-.11,9.05,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u56DB\u6A13",13,-39,3.14,-.11,14.1,0,!0]);var Ho=document.querySelector("select");for(let e of[...Wo.keys()].slice(g_).concat([109,110,111,107,108,100,101,102,103,104,105,106,95,96,97,98,99,85,86,87,88,89,90,91,92,93,94,81,82,83,84,78,79,80,74,75,76,77,72,73,66,67,68,44,52,53,54,55,...Wo.keys()]).filter((t,n,i)=>i.indexOf(t)===n))Ho.add(new Option(Wo[e][0],e));Ho.onchange=()=>{let[e,t,n,i,s,r,a=0,o=!1]=Wo[+Ho.value];Vt=a?-a:o?Math.round((r-1.65)/3.7):0,Bn=null,vc=o?0:r||0,Re=a?Oe+t:t,Pe=a?Yt+n:n,Cs=i,na=s,Ni&&uh(),Rc.home(),Ho.selectedIndex=0,Ho.blur()};for(let e of[-18,-3.15,16,29])for(let t=-2;t<=2;t++)di(e+t*.46,1.53,-24.8,.47);Zn.bakeContacts(Jf);var Tm;for(let[e,t]of Oi){let n=new _s(e,Zn.mats.get(e)||new Ft,t.length);e===Zn.pane&&(Tm=n),t.forEach(([i,s],r)=>{n.setMatrixAt(r,i),n.setColorAt(r,s)}),n.castShadow=n.receiveShadow=!0,Je.add(n)}Zn.capture(Xs,Je,Tm,zn);var bm=document.querySelector("#mode"),Zt=document.querySelector("#map").getContext("2d"),vc=0,Re=Ui,Pe=77,Cs=0,na=.27,Ni=!1,Li={},Zr=new Ir(-1,1,1,-1,.1,500),Z2=document.querySelector("#names"),x_=[...vd.map(([e,t,n,i,s,r])=>[e,je((t+i)/2),r*3.7,mn((n+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([e,t,n,i])=>{let s=document.createElement("span");return s.textContent=e,s.className="tag",document.body.append(s),[s,new k(t,n,i)]});Z2.onclick=()=>{let e=document.body.classList.toggle("noNames");Z2.textContent=e?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var j2=document.querySelector("#angle"),to=!1;j2.onclick=()=>{to=!to,j2.textContent=to?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function uh(){Ni=!Ni,Rc.switchMode(),document.body.classList.toggle("air",Ni),bm.textContent=Ni?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}bm.onclick=uh;document.querySelectorAll("footer button:not(#mode)").forEach((e,t)=>e.onclick=()=>{Vt=0,Bn=null,vc=0,[Re,Pe,Cs,na]=[[Ui,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][t],Ni&&uh(),Rc.home()});onkeydown=e=>{e.target!==Ho&&(Li[e.code]=!0,e.code==="KeyM"&&!e.repeat&&uh())};onkeyup=e=>Li[e.code]=!1;onblur=()=>{Li={}};var Rc=H2(Xs.domElement,()=>({active:Ni,tilted:to}),(e,t)=>{Cs-=e*.005/Di.zoom,na=wf.clamp(na-t*.005/Di.zoom,-1.3,1.3)},e=>(Di.zoom=wf.clamp(Di.zoom*e,1,4),Di.updateProjectionMatrix(),Di.zoom)),jr=Rc.view;function __(e,t){let n=ud(Vt,Re,Pe,e,t);if(n!==null)return n!==!1;let i=ju(Vt,Re-zn,Pe,e-zn,t);if(i!==null)return!!i;let s=e-Oe,r=Yt-t;if(Bn!==null)return!!zf(Vt,Bn,s,r);if(Math.abs(s)<3.82&&r>=0&&r<4.84)return Pe>Yt&&r<.1&&!!zf(Vt,null,s,r);let a=Vt===0?I2(e,t):null;if(a!==null)return a;if(Vt<=0&&e<-42){let o=ld(e,t);if(o&&(Vt===o.level||Vt===0&&Re<=o.start+.08))return!0;let c=E2(Vt,e,t);if(c!==null)return c}return Vt<0?l2(Vt,s,-r):Vt>0&&m_(Vt,e,t)||Vt===3&&Math.abs(Math.abs(s)-1.43)<.53&&r>-.74&&r<0?!1:Vt===3&&M2(e,t)?!0:Vt>0?Kp(e,t,Ce,Vt)||Math.abs(s)<3.45&&r<0&&r>-1.85:Math.abs(s)<3.45&&r<0&&r>-1.85?!0:o_(e,t)?!1:Math.abs(e)<98&&t>-79&&t<81&&!Jf.some(([o,c,l,u,d])=>d?Math.abs((e-o+t-c)*us)<l&&Math.abs((t-c-e+o)*us)<u:Math.abs(e-o)<l&&Math.abs(t-c)<u)}function J2(e,t){if(!__(e,t))return;if(Vt=ud(Vt,Re,Pe,e,t)??ju(Vt,Re-zn,Pe,e-zn,t)??Vt,Bn!==null||t<=Yt&&Pe>Yt&&Math.abs(e-Oe)<3.82){let i=zf(Vt,Bn,e-Oe,Yt-t);if(!i)return;Vt=i.deck,Bn=i.active}if(Bn===null&&Vt<=0){let i=ld(e,t);Vt===0&&i&&Re<=i.start+.08?Vt=i.level:Vt<0&&e<Pi[-Vt-1].start&&(Vt=0)}Re=e,Pe=t}function y_(){let e=hd(Vt,Re,Pe);if(e!==void 0)return e;let t=Re-zn;if((t<-56||Vt===2&&Yu(t,Pe)||Vt===1&&t<-53.3&&Pe<31.06)&&(Vt===1||Vt===2))return Uf(Vt,t,Pe);if(Bn!==null)return Hs(Bn,Re-Oe,Yt-Pe);if(Vt<0){let n=Pi[-Vt-1];if(Re<n.end)return _i(n,Re)}return Vt===3?Un(3)+S2(Re,Pe):Vt===-2?-6.2:Vt===0?pm(Re,Pe):Un(Vt)}var $2=performance.now(),K2;function yd(e){let t=Math.max(0,Math.min(.075,(e-$2)/1e3));$2=e;let n=jr.forward+ +!!(Li.KeyW||Li.ArrowUp)-+!!(Li.KeyS||Li.ArrowDown),i=jr.right+ +!!(Li.KeyD||Li.ArrowRight)-+!!(Li.KeyA||Li.ArrowLeft),s=t*(Li.ShiftLeft||Li.ShiftRight?10:4.8)/Math.max(1,Math.hypot(n,i)),r=s*(i*Math.cos(Cs)-n*Math.sin(Cs)),a=s*(-n*Math.cos(Cs)-i*Math.sin(Cs)),o=[Vt,Bn,Re,Pe,Cs,na,vc,Ni,to,jr.x,jr.z,jr.zoom,Di.zoom,innerWidth,innerHeight].join(",");if((Ni||!n&&!i)&&o===K2){requestAnimationFrame(yd);return}if(K2=o,Ni){let u=Rc.scale(),d=innerWidth*u/2,f=innerHeight*u/2;Object.assign(Zr,{left:-d,right:d,top:f,bottom:-f}),Zr.position.set(jr.x,160,jr.z+(to?79:0)),Zr.rotation.set(to?-Math.atan2(160,79):-Math.PI/2,0,0),Zr.updateProjectionMatrix(),Zr.updateMatrixWorld();for(let[h,m]of x_){let x=m.clone().project(Zr);h.style.left=(1+x.x)*50+"%",h.style.top=(1-x.y)*50+"%"}}else{let u=Math.max(1,Math.ceil(Math.hypot(r,a)/.075));for(let d=0;d<u;d++)J2(Re+r/u,Pe),J2(Re,Pe+a/u);(n||i)&&(vc=0),Di.position.set(Re,vc||1.65+y_(),Pe),Di.rotation.set(na,Cs,0,"YXZ")}Zt.setTransform(.9,0,0,.9,104,80),Zt.clearRect(-116,-90,232,180),Zt.fillStyle="#93b89d";for(let[,u,d,f,h]of vd)Zt.fillRect(je(u),mn(d),(f-u)*Ze,(h-d)*Ze);for(let[u,d,f,h]of em)Zt.fillRect(je(u),mn(d),(f-u)*Ze,(h-d)*Ze);Zt.fillRect(68,50.4,9.9,9.7),Zt.fillRect(je(465)-3,mn(90),6,1.6),Zt.fillStyle="#ffc447",Zt.beginPath(),Zt.moveTo(39,-28.7),Zt.lineTo(48,-28.7),Zt.lineTo(48,-19.7),Zt.fill(),Zt.fillStyle="#93b89d",Zt.fillRect(je(601),mn(281),43*Ze,82*Ze);for(let[u,d]of Sm)Zt.fillRect(70.5,u-d/2,7,d);Zt.strokeStyle="#eda482",Zt.save(),Zt.translate(hs,gr),Zt.fillStyle=Zt.strokeStyle,Zt.fillRect(gd-hs,Bi-Fi,am-gd,Fi),Zt.lineWidth=Fi,sh(Zt,Fi/2),Zt.stroke(),Zt.restore(),Zt.strokeStyle="#b7e6cc",Zt.lineWidth=.7;for(let u of wc){let d=hs+(u-1024)*Mr/2048;if(u===wc[2])for(let f of[-1,1])Zt.strokeRect(d-.8*Jr,gr+f*cm,1.6*Jr,f*210/bn);else Zt.strokeRect(d-Jr,gr-Yf,2*Jr,2*Yf)}Zt.fillStyle="white",Zt.textAlign="center",Zt.font="10px sans-serif";for(let[u,d,f]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])Zt.fillText(u,d,f);let c=Math.abs(Re-Oe)<5&&Math.abs(Pe-Yt)<6,l=Vt===-2?"B2":Bf(Vt);if(mr.hidden=Ni||!c&&Vt===0,mr.textContent=Bn!==null?Bf(Bn)+" \u2194 "+Bf(Bn+1)+"\u3000"+(Pe<Yt-2.93?Math.abs(Re-Oe)<1.36?"\u4E2D\u6BB5\u968E\u68AF \xB7 \u5F80\u897F\u4E0A\u6A13\uFF0C\u5F80\u6771\u4E0B\u6A13":Re>Oe?"\u5F80\u897F\u8F49\u5F4E\u4E0A\u6A13 \xB7 \u5F80\u5357\u4E0B\u6A13":"\u5F80\u5357\u4E0A\u6A13 \xB7 \u5F80\u6771\u8F49\u5F4E\u4E0B\u6A13":Re>Oe?"\u5F80\u5317\u4E0A\u968E":"\u5F80\u5357\u4E0A\u968E"):l+"\u3000"+(c?Vt===4?"\u4E94\u6A13 \xB7 \u5DE6\u5074\u4E0B\u6A13":Vt===3?"\u53F3\u4E0A\u4E94\u6A13 \xB7 \u5DE6\u4E0B\u4E09\u6A13":Vt===-2?"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u5074\u4E0A B1":Vt===-1?"\u5DE6\u4E0B B2 \xB7 \u53F3\u4E0A 1F":"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u4E0A\u5DE6\u4E0B":Vt<0?"\u5730\u4E0B\u505C\u8ECA\u5340":"\u6CBF\u5ECA\u53EF\u8D70\u5F80\u9023\u6A4B"),Re-zn<-56&&(Vt===1||Vt===2)&&(mr.textContent=(Pe<32.16?"\u64CD\u5834\u5074\u767D\u78DA\u68AF":Pe>34.52?"\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF":"\u6C38\u798F\u8DEF\u7AEF \xB7 \u5F80\u5317\u767D\u78DA\u68AF\uFF0C\u5F80\u5357\u65B9\u5B54\u7246\u68AF")+"\u30002F \u2194 3F \xB7 \u4F4D\u7F6E\u63A8\u4F30"),hd(Vt,Re,Pe)!==void 0&&(mr.hidden=Ni,mr.textContent=(Vt===0?"\u897F\u68DF\u4E00\u6A13 \xB7 \u5F80\u897F\u4E0A\u4E8C\u6A13":Pe<-41.19?"\u6559\u8CC7\u4E2D\u5FC3 \xB7 \u5F80\u4E0A\u8D70\u8ACB\u5FAA\u6276\u624B\u8F49\u5F4E":l+" \xB7 "+(Pe>12?"\u6728\u5761\u9053\u8207\u767D\u78DA\u8D70\u5ECA":Re<-42?"\u897F\u5074\u9023\u5ECA\u8207\u6728\u6A4B":Re<6?"\u56DB\u7DAD\u6A13\u8207\u4FE1\u7FA9\u6A13\u5916\u5ECA":"\u6559\u8CC7\u4E2D\u5FC3"))+" \xB7 \u9AD8\u5DEE\u63A8\u4F30"),Vt<0&&Bn===null){let u=Yt+(Vt===-1?13:6),d=Pi[-Vt-1];Re<d.end&&(mr.textContent=l+"\u3000\u5F80\u897F\u4E0A\u5761\u81F3\u6C38\u798F\u8DEF \xB7 \u5F80\u6771\u4E0B\u5761\u81F3\u505C\u8ECA\u5340"),Zt.beginPath(),Zt.moveTo(Oe,Yt),Zt.lineTo(Oe,u),Zt.moveTo(-81,u),Zt.lineTo(Oe+15,u),Zt.strokeStyle="#ffdd74",Zt.lineWidth=2,Zt.stroke()}if(Vt===2&&Bn===null&&Re>yn.end&&Pe>yn.wall&&(mr.textContent=Re>yn.screenBack-2?"3F\u3000\u65B9\u5B54\u7246\u5074 \xB7 \u63A5\u9EDE\u5F85\u78BA\u8A8D\uFF0C\u8ACB\u539F\u8DEF\u6298\u8FD4":"3F\u3000\u5065\u5EB7\u8DEF\u5074 \xB7 \u683C\u67F5\u5F8C\u901A\u884C\u7BC4\u570D\u70BA\u63A8\u4F30"),Vt===3&&Bn===null&&Pe<30&&(mr.textContent=Pe>25?"4F\u3000\u6771\u5357\u8F49\u89D2 \xB7 \u9AD8\u5DEE\u63A8\u4F30":Re>45?"4F\u3000\u4EC1\u611B\u6A13 \xB7 \u64CD\u5834\u5728\u897F\u5074":Pe<-30?"4F\u3000\u6559\u8CC7\u4E2D\u5FC3\u5F80\u5357 \xB7 \u63A5\u9EDE\u63A8\u4F30":"4F\u3000\u5317\u5074\u9023\u5ECA\u5F80\u6771"),Vt===3&&Bn===null){Zt.beginPath();for(let[u,d]of[[Oe,Yt+1.45],[Oe,Ve],[13,Ve],[13,Ce.east.aisle],[44.94,Ce.east.aisle],[44.94,29.37],[47.12,29.37],[47.12,-26.58],[12.88,-26.58],[12.88,-50.58]])Zt.lineTo(u,d);Zt.strokeStyle="#ffdd74",Zt.lineWidth=2.3,Zt.stroke()}Zt.translate(Re,Pe),Zt.rotate(-Cs),Zt.beginPath(),Zt.moveTo(0,-8),Zt.lineTo(-5,5),Zt.lineTo(5,5),Zt.closePath(),Zt.fillStyle="#ffda55",Zt.fill(),Xs.render(Je,Ni?Zr:Di),Xs.shadowMap.autoUpdate&&(Xs.shadowMap.autoUpdate=!1),requestAnimationFrame(yd)}requestAnimationFrame(yd)});v_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
