(()=>{var Ie=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Qm=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};function Qd(e,t,n,i,s){let a=(u,d,f,p,g,x,_=13554128)=>e(t+u,d,f,p,g,x,_),l=s===6;if(i===0){a(0,1.12,.096,n,4.5,.048,6974573),a(0,-.54,.54,n,1.14,1.02,5461335),a(0,.069,.565,n,.1,1.06,8881538),a(0,2.91,.51,n,.1,.95,8223092);for(let u=0;u<5;u++)a(0,.39+.51*u,.127,n,.012,.015,5329237);a(-n/2+.21,1.11,.56,.42,4.46,1.07,7830399),a(0,3.16,.89,n,.45,1.15,10330269),s>=5&&s<=7&&(a(0,3.02,1.53,n,1.15,.19),a(0,3.61,1.53,n,.1,.34,14146266));return}if(l){a(0,1.85,.82,n,3.7,1.49);for(let u=0;u<14;u++)a(0,(u+.5)*3.7/14,1.569,n,.012,.01,10198684);a(0,1.85,1.586,.34,3.7,.04,8621710);for(let u of[-.2,.2])a(u,1.85,1.612,.05,3.7,.07,14146266);if(i===1){a(0,1.46,1.84,.12,1.23,.61,3487802),a(0,1.46,1.86,.14,1.08,.45,9870493);for(let u of[.33,.64])a(0,u,1.69,.31,.22,.22,8488840)}return}let h=s===5||s===7;if(i===1){if(a(0,1.76,.11,n,3.5,.065,3422268),!h)a(0,.48,1.24,n,.96,.16);else{a(0,1.48,.17,n-.53,2.91,.07,4671821),a(0,.04,.77,n,.08,1.38,8946810);for(let u of[-1,1])a(u*(n/2-.16),1.48,.75,.32,2.96,1.16)}a(-n/2+.18,1.85,1.08,.36,3.7,.59),a(0,3.18,1.26,n,.46,.19);return}if(i===2){let u=h?1.52:n-.24,d=h?2:5;a(0,.31,.72,n,.62,1.29),a(0,3.285,.72,n,.83,1.29),a(0,1.745,1.19,u,2.25,.08,6517888),h||a(0,1.22,1.234,u,1.16,.006,9544879);for(let f of[-1,1]){let p=(n-u)/2;a(f*(n-p)/2,1.745,.72,p,2.25,1.29)}for(let f=0;f<=d;f++)a((f/d-.5)*u,1.745,1.261,.066,2.25,.068,14146266);for(let f=0;f<d;f++)a(((f+.5)/d-.5)*u,.85,1.24,u/d-.075,.37,.014,12043206);for(let f of[.64,1.74,2.86])a(0,f,1.279,u,.055,.075,14146266);a(0,.6,1.32,u+.15,.077,.28,14146266);return}a(0,1.78,.11,n,3.5,.065,3422268),a(0,.51,1.24,n,1.02,.19),a(0,1.04,1.24,n,.075,.27,14146266),a(0,1.29,1.24,n,.045,.052,14146266);for(let u=0;u<6;u++)a(n*(u/6-.5),1.18,1.24,.034,.26,.045,14146266);for(let u=0;u<3;u++)a(n*(u/3-.5)+.14,2.24,1.16,.28,2.4,.33)}var t0=Ie(()=>{});function t3(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function e3(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ca(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function u1(){let e=Ca("canvas");return e.style.display="block",e}function Au(...e){let t="THREE."+e.shift();Ro?Ro("log",t,...e):console.log(t,...e)}function d1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ne(...e){e=d1(e);let t="THREE."+e.shift();if(Ro)Ro("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function re(...e){e=d1(e);let t="THREE."+e.shift();if(Ro)Ro("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function va(...e){let t=e.join(" ");t in e0||(e0[t]=!0,ne(...e))}function p1(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Vr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ti[e&255]+ti[e>>8&255]+ti[e>>16&255]+ti[e>>24&255]+"-"+ti[t&255]+ti[t>>8&255]+"-"+ti[t>>16&15|64]+ti[t>>24&255]+"-"+ti[n&63|128]+ti[n>>8&255]+"-"+ti[n>>16&255]+ti[n>>24&255]+ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]).toLowerCase()}function _e(e,t,n){return Math.max(t,Math.min(n,e))}function Cu(e,t){return(e%t+t)%t}function n3(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function i3(e,t,n){return e!==t?(n-e)/(t-e):0}function Sa(e,t,n){return(1-n)*e+n*t}function s3(e,t,n,i){return Sa(e,t,1-Math.exp(-n*i))}function r3(e,t=1){return t-Math.abs(Cu(e,t*2)-t)}function o3(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function a3(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function c3(e,t){return e+Math.floor(Math.random()*(t-e+1))}function l3(e,t){return e+Math.random()*(t-e)}function f3(e){return e*(.5-Math.random())}function h3(e){e!==void 0&&(n0=e);let t=n0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u3(e){return e*Ma}function d3(e){return e*Po}function p3(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function m3(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Ru(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function g3(e,t,n,i,s){let r=Math.cos,o=Math.sin,c=r(n/2),a=o(n/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":e.set(c*h,a*u,a*d,c*l);break;case"YZY":e.set(a*d,c*h,a*u,c*l);break;case"ZXZ":e.set(a*u,a*d,c*h,c*l);break;case"XZX":e.set(c*h,a*p,a*f,c*l);break;case"YXY":e.set(a*f,c*h,a*p,c*l);break;case"ZYZ":e.set(a*p,a*f,c*h,c*l);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function g1(e,t){if(t.constructor===Float32Array)return e;let n=Pu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function x1(e,t){if(t.constructor===Float32Array)return e;let n=Pu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function x3(){let e={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=Eo(s.r),s.g=Eo(s.g),s.b=Eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ea]:{primaries:t,whitePoint:i,transfer:Aa,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),e}function zs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Eo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function bh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?vl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function Ch(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function Fh(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Ir.fromArray(e,r);let c=s.x*Math.abs(Ir.x)+s.y*Math.abs(Ir.y)+s.z*Math.abs(Ir.z),a=t.dot(Ir),l=n.dot(Ir),h=i.dot(Ir);if(Math.max(-Math.max(a,l,h),Math.min(a,l,h))>c)return!1}return!0}function D3(e,t,n,i,s,r,o,c){let a;if(t.side===qn?a=i.intersectTriangle(o,r,s,!0,c):a=i.intersectTriangle(s,r,o,t.side===ur,c),a===null)return null;tl.copy(c),tl.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(tl);return l<n.near||l>n.far?null:{distance:l,point:tl.clone(),object:e}}function el(e,t,n,i,s,r,o,c,a,l){e.getVertexPosition(c,Jc),e.getVertexPosition(a,$c),e.getVertexPosition(l,Kc);let h=D3(e,t,n,i,Jc,$c,Kc,g0);if(h){let u=new G;rr.getBarycoord(g0,Jc,$c,Kc,u),s&&(h.uv=rr.getInterpolatedAttribute(s,c,a,l,u,new vt)),r&&(h.uv1=rr.getInterpolatedAttribute(r,c,a,l,u,new vt)),o&&(h.normal=rr.getInterpolatedAttribute(o,c,a,l,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:c,b:a,c:l,normal:new G,materialIndex:0};rr.getNormal(Jc,$c,Kc,d.normal),h.face=d,h.barycoord=u}return h}function Iu(){let e=0,t=0,n=0,i=0;function s(r,o,c,a){e=r,t=c,n=-3*r+3*o-2*c-a,i=2*r-2*o+c+a}return{initCatmullRom:function(r,o,c,a,l){s(o,c,l*(c-r),l*(a-o))},initNonuniformCatmullRom:function(r,o,c,a,l,h,u){let d=(o-r)/l-(c-r)/(l+h)+(c-o)/h,f=(c-o)/h-(a-o)/(h+u)+(a-c)/u;d*=h,f*=h,s(o,c,d,f)},calc:function(r){let o=r*r,c=o*r;return e+t*r+n*o+i*c}}}function S0(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,c=e*e,a=e*c;return(2*n-2*i+r+o)*a+(-3*n+3*i-2*r-o)*c+r*e+n}function F3(e,t){let n=1-e;return n*n*t}function O3(e,t){return 2*(1-e)*e*t}function B3(e,t){return e*e*t}function wa(e,t,n,i){return F3(e,t)+O3(e,n)+B3(e,i)}function z3(e,t){let n=1-e;return n*n*n*t}function k3(e,t){let n=1-e;return 3*n*n*e*t}function G3(e,t){return 3*(1-e)*e*e*t}function V3(e,t){return e*e*e*t}function Ta(e,t,n,i,s){return z3(e,t)+k3(e,n)+G3(e,i)+V3(e,s)}function H3(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=y1(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let c,a,l;if(i&&(r=j3(e,t,r,n)),e.length>80*n){c=e[0],a=e[1];let h=c,u=a;for(let d=n;d<s;d+=n){let f=e[d],p=e[d+1];f<c&&(c=f),p<a&&(a=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-c,u-a),l=l!==0?32767/l:0}return qa(r,o,n,c,a,l,0),o}function y1(e,t,n,i,s){let r;if(s===r4(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=w0(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=w0(o/i|0,e[o],e[o+1],r);return r&&Oo(r,r.next)&&(ja(r),r=r.next),r}function Nr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Oo(n,n.next)||dn(n.prev,n,n.next)===0)){if(ja(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function qa(e,t,n,i,s,r,o){if(!e)return;!o&&r&&Q3(e,i,s,r);let c=e;for(;e.prev!==e.next;){let a=e.prev,l=e.next;if(r?X3(e,i,s,r):W3(e)){t.push(a.i,e.i,l.i),ja(e),e=l.next,c=l.next;continue}if(e=l,e===c){o?o===1?(e=q3(Nr(e),t),qa(e,t,n,i,s,r,2)):o===2&&Y3(e,t,n,i,s,r):qa(Nr(e),t,n,i,s,r,1);break}}}function W3(e){let t=e.prev,n=e,i=e.next;if(dn(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,c=t.y,a=n.y,l=i.y,h=Math.min(s,r,o),u=Math.min(c,a,l),d=Math.max(s,r,o),f=Math.max(c,a,l),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&ya(s,c,r,a,o,l,p.x,p.y)&&dn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function X3(e,t,n,i){let s=e.prev,r=e,o=e.next;if(dn(s,r,o)>=0)return!1;let c=s.x,a=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(c,a,l),p=Math.min(h,u,d),g=Math.max(c,a,l),x=Math.max(h,u,d),_=Jh(f,p,t,n,i),w=Jh(g,x,t,n,i),E=e.prevZ,m=e.nextZ;for(;E&&E.z>=_&&m&&m.z<=w;){if(E.x>=f&&E.x<=g&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&ya(c,h,a,u,l,d,E.x,E.y)&&dn(E.prev,E,E.next)>=0||(E=E.prevZ,m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==s&&m!==o&&ya(c,h,a,u,l,d,m.x,m.y)&&dn(m.prev,m,m.next)>=0))return!1;m=m.nextZ}for(;E&&E.z>=_;){if(E.x>=f&&E.x<=g&&E.y>=p&&E.y<=x&&E!==s&&E!==o&&ya(c,h,a,u,l,d,E.x,E.y)&&dn(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;m&&m.z<=w;){if(m.x>=f&&m.x<=g&&m.y>=p&&m.y<=x&&m!==s&&m!==o&&ya(c,h,a,u,l,d,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.nextZ}return!0}function q3(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Oo(i,s)&&M1(i,n,n.next,s)&&Ya(i,s)&&Ya(s,i)&&(t.push(i.i,n.i,s.i),ja(n),ja(n.next),n=e=s),n=n.next}while(n!==e);return Nr(n)}function Y3(e,t,n,i,s,r){let o=e;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&n4(o,c)){let a=S1(o,c);o=Nr(o,o.next),a=Nr(a,a.next),qa(o,t,n,i,s,r,0),qa(a,t,n,i,s,r,0);return}c=c.next}o=o.next}while(o!==e)}function j3(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let c=t[r]*i,a=r<o-1?t[r+1]*i:e.length,l=y1(e,c,a,i,!1);l===l.next&&(l.steiner=!0),s.push(e4(l))}s.sort(Z3);for(let r=0;r<s.length;r++)n=J3(s[r],n);return n}function Z3(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function J3(e,t){let n=$3(e,t);if(!n)return t;let i=S1(n,e);return Nr(i,i.next),Nr(n,n.next)}function $3(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(Oo(e,n))return n;do{if(Oo(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r&&(r=u,o=n.x<n.next.x?n:n.next,u===i))return o}n=n.next}while(n!==t);if(!o)return null;let c=o,a=o.x,l=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=a&&i!==n.x&&v1(s<l?i:r,s,a,l,s<l?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);Ya(n,e)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&K3(o,n)))&&(o=n,h=u)}n=n.next}while(n!==c);return o}function K3(e,t){return dn(e.prev,e,t.prev)<0&&dn(t.next,e,e.next)<0}function Q3(e,t,n,i){let s=e;do s.z===0&&(s.z=Jh(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,t4(s)}function t4(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,c=0;for(let l=0;l<n&&(c++,o=o.nextZ,!!o);l++);let a=n;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,c--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function Jh(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function e4(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function v1(e,t,n,i,s,r,o,c){return(s-o)*(t-c)>=(e-o)*(r-c)&&(e-o)*(i-c)>=(n-o)*(t-c)&&(n-o)*(r-c)>=(s-o)*(i-c)}function ya(e,t,n,i,s,r,o,c){return!(e===o&&t===c)&&v1(e,t,n,i,s,r,o,c)}function n4(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!i4(e,t)&&(Ya(e,t)&&Ya(t,e)&&s4(e,t)&&(dn(e.prev,e,t.prev)||dn(e,t.prev,t))||Oo(e,t)&&dn(e.prev,e,e.next)>0&&dn(t.prev,t,t.next)>0)}function dn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Oo(e,t){return e.x===t.x&&e.y===t.y}function M1(e,t,n,i){let s=rl(dn(e,t,n)),r=rl(dn(e,t,i)),o=rl(dn(n,i,e)),c=rl(dn(n,i,t));return!!(s!==r&&o!==c||s===0&&sl(e,n,t)||r===0&&sl(e,i,t)||o===0&&sl(n,e,i)||c===0&&sl(n,t,i))}function sl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function rl(e){return e>0?1:e<0?-1:0}function i4(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&M1(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Ya(e,t){return dn(e.prev,e,e.next)<0?dn(e,t,e.next)>=0&&dn(e,e.prev,t)>=0:dn(e,t,e.prev)<0||dn(e,e.next,t)<0}function s4(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function S1(e,t){let n=$h(e.i,e.x,e.y),i=$h(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function w0(e,t,n,i){let s=$h(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function $h(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function r4(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}function T0(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function b0(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}function a4(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}function c4(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}function Hr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(E0(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(E0(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function oi(e){let t={};for(let n=0;n<e.length;n++){let i=Hr(e[n]);for(let s in i)t[s]=i[s]}return t}function E0(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function l4(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Lu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}function wo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ol(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function T1(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function u4(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function d4(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let c=T1(r,t,n,i,s)-e;if(Math.abs(c)<1e-10)break;let a=u4(r,t,n,i,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-c/a))}return r}function A0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function C0(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function Uu(e,t,n,i){let s=S4(i);switch(n){case Mu:return e*t;case Jl:return e*t/s.components*s.byteLength;case $l:return e*t/s.components*s.byteLength;case dr:return e*t*2/s.components*s.byteLength;case Kl:return e*t*2/s.components*s.byteLength;case Su:return e*t*3/s.components*s.byteLength;case cs:return e*t*4/s.components*s.byteLength;case Ql:return e*t*4/s.components*s.byteLength;case rc:case oc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ac:case cc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ef:case sf:return Math.max(e,16)*Math.max(t,8)/4;case tf:case nf:return Math.max(e,8)*Math.max(t,8)/2;case rf:case of:case cf:case lf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case af:case lc:case ff:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case uf:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case df:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pf:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case mf:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gf:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xf:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _f:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case yf:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vf:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sf:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wf:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tf:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bf:case Ef:case Af:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cf:case Rf:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fc:case Pf:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function S4(e){switch(e){case vi:case xu:return{byteLength:1,components:1};case Ho:case _u:case as:return{byteLength:2,components:1};case jl:case Zl:return{byteLength:2,components:4};case os:case Yl:case ji:return{byteLength:4,components:1};case yu:case vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var D0,iu,N0,Or,U0,ko,ur,qn,ri,Br,Go,su,ru,ou,F0,zr,O0,B0,z0,k0,G0,V0,H0,W0,au,cu,X0,q0,Y0,j0,Z0,J0,$0,K0,Q0,hl,ul,dl,Ao,pl,ml,gl,xl,Hl,t1,e1,ws,lu,fu,hu,uu,du,pu,mu,gu,kr,Vo,Wl,Xl,or,xs,_l,Bn,n1,sc,di,ql,mi,vi,xu,_u,Ho,Yl,os,ji,as,jl,Zl,Gr,yu,vu,Mu,Su,cs,ks,Ws,Jl,$l,dr,Kl,Ql,rc,oc,ac,cc,tf,ef,nf,sf,rf,of,af,cf,lf,lc,ff,hf,uf,df,pf,mf,gf,xf,_f,yf,vf,Mf,Sf,wf,Tf,bf,Ef,Af,Cf,Rf,fc,Pf,ba,yl,ll,qh,Yh,jh,Zh,i1,hc,s1,Xs,ke,Ea,Aa,Ge,fl,r1,o1,a1,c1,wu,l1,f1,Tu,bu,h1,Eu,Wi,Co,e0,Ro,m1,ys,ti,n0,Ma,Po,If,vt,ii,G,wh,i0,fe,Th,s0,r0,Ce,ho,vl,_3,Io,y3,Eh,pi,on,Ml,Pi,Ra,Sl,le,uo,es,v3,M3,tr,kc,Ci,o0,a0,Xi,Pa,S3,c0,po,Ds,Gc,da,w3,T3,l0,f0,h0,u0,b3,mo,Ah,si,Bs,E3,Lo,_1,er,Vc,$t,ei,Ia,La,ns,Ns,Rh,Us,go,xo,d0,Ph,Ih,Lh,Dh,Nh,Uh,rr,vs,Fs,is,Hc,_o,yo,vo,nr,ir,Pr,pa,Wc,Xc,Ir,En,qc,A3,rs,Da,Na,se,C3,ma,Oh,ar,R3,Hi,Bh,Mo,Ri,ga,On,gn,zh,P3,I3,ss,L3,Gs,Os,kh,Yc,jc,wl,An,p0,Lr,Zc,m0,Jc,$c,Kc,Gh,Qc,g0,tl,Mt,Ua,Fa,So,x0,nl,_0,N3,xa,_a,Ms,Dr,U3,il,cr,y0,Tl,Oa,an,Vs,Ba,za,te,ka,pe,bl,Ii,Do,El,v0,M0,Vh,Hh,Wh,No,Ga,Al,Va,Uo,Ha,Wa,Xa,Cl,Fo,Hs,Wn,Kh,_s,_i,o4,Za,Ja,nn,$a,Bo,Ss,Xn,Ur,w1,f4,h4,qi,Rl,Ot,Ka,Pl,Il,lr,Ll,Dl,Nl,Ul,Li,fr,Fl,Ol,Bl,Qa,hr,zl,kl,b1,Gl,zo,tc,Xh,R0,P0,ec,al,cl,gs,nc,sr,I0,L0,ni,Qh,yi,Fr,tu,ic,To,bo,Yi,Vl,Du,p4,Nu,m4,g4,x4,_4,y4,v4,M4,eu,en,X_,nu,Fu=Ie(()=>{D0=0,iu=1,N0=2,Or=1,U0=2,ko=3,ur=0,qn=1,ri=2,Br=0,Go=1,su=2,ru=3,ou=4,F0=5,zr=100,O0=101,B0=102,z0=103,k0=104,G0=200,V0=201,H0=202,W0=203,au=204,cu=205,X0=206,q0=207,Y0=208,j0=209,Z0=210,J0=211,$0=212,K0=213,Q0=214,hl=0,ul=1,dl=2,Ao=3,pl=4,ml=5,gl=6,xl=7,Hl=0,t1=1,e1=2,ws=0,lu=1,fu=2,hu=3,uu=4,du=5,pu=6,mu=7,gu=300,kr=301,Vo=302,Wl=303,Xl=304,or=1e3,xs=1001,_l=1002,Bn=1003,n1=1004,sc=1005,di=1006,ql=1007,mi=1008,vi=1009,xu=1010,_u=1011,Ho=1012,Yl=1013,os=1014,ji=1015,as=1016,jl=1017,Zl=1018,Gr=1020,yu=35902,vu=35899,Mu=1021,Su=1022,cs=1023,ks=1026,Ws=1027,Jl=1028,$l=1029,dr=1030,Kl=1031,Ql=1033,rc=33776,oc=33777,ac=33778,cc=33779,tf=35840,ef=35841,nf=35842,sf=35843,rf=36196,of=37492,af=37496,cf=37488,lf=37489,lc=37490,ff=37491,hf=37808,uf=37809,df=37810,pf=37811,mf=37812,gf=37813,xf=37814,_f=37815,yf=37816,vf=37817,Mf=37818,Sf=37819,wf=37820,Tf=37821,bf=36492,Ef=36494,Af=36495,Cf=36283,Rf=36284,fc=36285,Pf=36286,ba=2300,yl=2301,ll=2302,qh=2303,Yh=2400,jh=2401,Zh=2402,i1=3200,hc=0,s1=1,Xs="",ke="srgb",Ea="srgb-linear",Aa="linear",Ge="srgb",fl=7680,r1=519,o1=512,a1=513,c1=514,wu=515,l1=516,f1=517,Tu=518,bu=519,h1=35044,Eu="300 es",Wi=2e3,Co=2001;e0={},Ro=null;m1={[hl]:hl,[dl]:gl,[pl]:pl,[Ao]:ml,[ul]:ul,[gl]:dl,[xl]:xl,[ml]:Ao},ys=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],n0=1234567,Ma=Math.PI/180,Po=180/Math.PI;If={DEG2RAD:Ma,RAD2DEG:Po,generateUUID:Vr,clamp:_e,euclideanModulo:Cu,mapLinear:n3,inverseLerp:i3,lerp:Sa,damp:s3,pingpong:r3,smoothstep:o3,smootherstep:a3,randInt:c3,randFloat:l3,randFloatSpread:f3,seededRandom:h3,degToRad:u3,radToDeg:d3,isPowerOfTwo:p3,ceilPowerOfTwo:m3,floorPowerOfTwo:Ru,setQuaternionFromProperEuler:g3,normalize:x1,denormalize:g1},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,c){let a=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],f=r[o+1],p=r[o+2],g=r[o+3];if(u!==g||a!==d||l!==f||h!==p){let x=a*d+l*f+h*p+u*g;x<0&&(d=-d,f=-f,p=-p,g=-g,x=-x);let _=1-c;if(x<.9995){let w=Math.acos(x),E=Math.sin(w);_=Math.sin(_*w)/E,c=Math.sin(c*w)/E,a=a*_+d*c,l=l*_+f*c,h=h*_+p*c,u=u*_+g*c}else{a=a*_+d*c,l=l*_+f*c,h=h*_+p*c,u=u*_+g*c;let w=1/Math.sqrt(a*a+l*l+h*h+u*u);a*=w,l*=w,h*=w,u*=w}}t[n]=a,t[n+1]=l,t[n+2]=h,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,s,r,o){let c=i[s],a=i[s+1],l=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[n]=c*p+h*u+a*f-l*d,t[n+1]=a*p+h*d+l*u-c*f,t[n+2]=l*p+h*f+c*d-a*u,t[n+3]=h*p-c*u-a*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,a=Math.sin,l=c(i/2),h=c(s/2),u=c(r/2),d=a(i/2),f=a(s/2),p=a(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],c=n[5],a=n[9],l=n[2],h=n[6],u=n[10],d=i+c+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-a)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>c&&i>u){let f=2*Math.sqrt(1+i-c-u);this._w=(h-a)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(c>u){let f=2*Math.sqrt(1+c-i-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(a+h)/f}else{let f=2*Math.sqrt(1+u-i-c);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(a+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,c=n._x,a=n._y,l=n._z,h=n._w;return this._x=i*h+o*c+s*l-r*a,this._y=s*h+o*a+r*c-i*l,this._z=r*h+o*l+i*a-s*c,this._w=o*h-i*c-s*a-r*l,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(i=-i,s=-s,r=-r,o=-o,c=-c);let a=1-n;if(c<.9995){let l=Math.acos(c),h=Math.sin(l);a=Math.sin(a*l)/h,n=Math.sin(n*l)/h,this._x=this._x*a+i*n,this._y=this._y*a+s*n,this._z=this._z*a+r*n,this._w=this._w*a+o*n,this._onChangeCallback()}else this._x=this._x*a+i*n,this._y=this._y*a+s*n,this._z=this._z*a+r*n,this._w=this._w*a+o*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(i0.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(i0.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,c=t.z,a=t.w,l=2*(o*s-c*i),h=2*(c*n-r*s),u=2*(r*i-o*n);return this.x=n+a*l+o*u-c*h,this.y=i+a*h+c*l-r*u,this.z=s+a*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this.z=_e(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this.z=_e(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,c=n.y,a=n.z;return this.x=s*a-r*c,this.y=r*o-i*a,this.z=i*c-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wh.copy(this).projectOnVector(t),this.sub(wh)}reflect(t){return this.sub(wh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wh=new G,i0=new ii,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,c,a,l)}set(t,n,i,s,r,o,c,a,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=c,h[3]=n,h[4]=r,h[5]=a,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],c=i[3],a=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],g=s[0],x=s[3],_=s[6],w=s[1],E=s[4],m=s[7],v=s[2],S=s[5],y=s[8];return r[0]=o*g+c*w+a*v,r[3]=o*x+c*E+a*S,r[6]=o*_+c*m+a*y,r[1]=l*g+h*w+u*v,r[4]=l*x+h*E+u*S,r[7]=l*_+h*m+u*y,r[2]=d*g+f*w+p*v,r[5]=d*x+f*E+p*S,r[8]=d*_+f*m+p*y,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8];return n*o*h-n*c*l-i*r*h+i*c*a+s*r*l-s*o*a}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],u=h*o-c*l,d=c*a-h*r,f=l*r-o*a,p=n*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*l-h*i)*g,t[2]=(c*i-s*o)*g,t[3]=d*g,t[4]=(h*n-s*a)*g,t[5]=(s*r-c*n)*g,t[6]=f*g,t[7]=(i*a-l*n)*g,t[8]=(o*n-i*r)*g,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,c){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*o+l*c)+o+t,-s*l,s*a,-s*(-l*o+a*c)+c+n,0,0,1),this}scale(t,n){return va("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,n)),this}rotate(t){return va("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,n){return va("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new fe,s0=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ce=x3();vl=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ho===void 0&&(ho=Ca("canvas")),ho.width=t.width,ho.height=t.height;let s=ho.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ho}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ca("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(zs(n[i]/255)*255):n[i]=zs(n[i]);return{data:n,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_3=0,Io=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_3++}),this.uuid=Vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);i.url=r}return n||(t.images[this.uuid]=i),i}};y3=0,Eh=new G,pi=class e extends ys{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=xs,s=xs,r=di,o=mi,c=cs,a=vi,l=e.DEFAULT_ANISOTROPY,h=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y3++}),this.uuid=Vr(),this.name="",this.source=new Io(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Eh).x}get height(){return this.source.getSize(Eh).y}get depth(){return this.source.getSize(Eh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ne(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case _l:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case _l:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=gu;pi.DEFAULT_ANISOTROPY=1;on=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,a=t.elements,l=a[0],h=a[4],u=a[8],d=a[1],f=a[5],p=a[9],g=a[2],x=a[6],_=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+f+_-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(l+1)/2,m=(f+1)/2,v=(_+1)/2,S=(h+d)/4,y=(u+g)/4,M=(p+x)/4;return E>m&&E>v?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=S/i,r=y/i):m>v?m<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),i=S/s,r=M/s):v<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),i=y/r,s=M/r),this.set(i,s,r,n),this}let w=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(x-p)/w,this.y=(u-g)/w,this.z=(d-h)/w,this.w=Math.acos((l+f+_-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=_e(this.x,t.x,n.x),this.y=_e(this.y,t.y,n.y),this.z=_e(this.z,t.z,n.z),this.w=_e(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=_e(this.x,t,n),this.y=_e(this.y,t,n),this.z=_e(this.z,t,n),this.w=_e(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(_e(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ml=class extends ys{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new on(0,0,t,n),this.scissorTest=!1,this.viewport=new on(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Io(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Ml{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Ra=class extends pi{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Sl=class extends pi{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},le=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,o,c,a,l,h,u,d,f,p,g,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,c,a,l,h,u,d,f,p,g,x)}set(t,n,i,s,r,o,c,a,l,h,u,d,f,p,g,x){let _=this.elements;return _[0]=t,_[4]=n,_[8]=i,_[12]=s,_[1]=r,_[5]=o,_[9]=c,_[13]=a,_[2]=l,_[6]=h,_[10]=u,_[14]=d,_[3]=f,_[7]=p,_[11]=g,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),o=1/uo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),c=Math.sin(i),a=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=c*h,g=c*u;n[0]=a*h,n[4]=-a*u,n[8]=l,n[1]=f+p*l,n[5]=d-g*l,n[9]=-c*a,n[2]=g-d*l,n[6]=p+f*l,n[10]=o*a}else if(t.order==="YXZ"){let d=a*h,f=a*u,p=l*h,g=l*u;n[0]=d+g*c,n[4]=p*c-f,n[8]=o*l,n[1]=o*u,n[5]=o*h,n[9]=-c,n[2]=f*c-p,n[6]=g+d*c,n[10]=o*a}else if(t.order==="ZXY"){let d=a*h,f=a*u,p=l*h,g=l*u;n[0]=d-g*c,n[4]=-o*u,n[8]=p+f*c,n[1]=f+p*c,n[5]=o*h,n[9]=g-d*c,n[2]=-o*l,n[6]=c,n[10]=o*a}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=c*h,g=c*u;n[0]=a*h,n[4]=p*l-f,n[8]=d*l+g,n[1]=a*u,n[5]=g*l+d,n[9]=f*l-p,n[2]=-l,n[6]=c*a,n[10]=o*a}else if(t.order==="YZX"){let d=o*a,f=o*l,p=c*a,g=c*l;n[0]=a*h,n[4]=g-d*u,n[8]=p*u+f,n[1]=u,n[5]=o*h,n[9]=-c*h,n[2]=-l*h,n[6]=f*u+p,n[10]=d-g*u}else if(t.order==="XZY"){let d=o*a,f=o*l,p=c*a,g=c*l;n[0]=a*h,n[4]=-u,n[8]=l*h,n[1]=d*u+g,n[5]=o*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=c*h,n[10]=g*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v3,t,M3)}lookAt(t,n,i){let s=this.elements;return Ci.subVectors(t,n),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),tr.crossVectors(i,Ci),tr.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),tr.crossVectors(i,Ci)),tr.normalize(),kc.crossVectors(Ci,tr),s[0]=tr.x,s[4]=kc.x,s[8]=Ci.x,s[1]=tr.y,s[5]=kc.y,s[9]=Ci.y,s[2]=tr.z,s[6]=kc.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],c=i[4],a=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],g=i[6],x=i[10],_=i[14],w=i[3],E=i[7],m=i[11],v=i[15],S=s[0],y=s[4],M=s[8],A=s[12],b=s[1],P=s[5],R=s[9],B=s[13],N=s[2],W=s[6],V=s[10],k=s[14],U=s[3],F=s[7],H=s[11],j=s[15];return r[0]=o*S+c*b+a*N+l*U,r[4]=o*y+c*P+a*W+l*F,r[8]=o*M+c*R+a*V+l*H,r[12]=o*A+c*B+a*k+l*j,r[1]=h*S+u*b+d*N+f*U,r[5]=h*y+u*P+d*W+f*F,r[9]=h*M+u*R+d*V+f*H,r[13]=h*A+u*B+d*k+f*j,r[2]=p*S+g*b+x*N+_*U,r[6]=p*y+g*P+x*W+_*F,r[10]=p*M+g*R+x*V+_*H,r[14]=p*A+g*B+x*k+_*j,r[3]=w*S+E*b+m*N+v*U,r[7]=w*y+E*P+m*W+v*F,r[11]=w*M+E*R+m*V+v*H,r[15]=w*A+E*B+m*k+v*j,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],c=t[5],a=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],g=t[7],x=t[11],_=t[15],w=a*f-l*d,E=c*f-l*u,m=c*d-a*u,v=o*f-l*h,S=o*d-a*h,y=o*u-c*h;return n*(g*w-x*E+_*m)-i*(p*w-x*v+_*S)+s*(p*E-g*v+_*y)-r*(p*m-g*S+x*y)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],c=t[9],a=t[2],l=t[6],h=t[10];return n*(o*h-c*l)-i*(r*h-c*a)+s*(r*l-o*a)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],c=t[5],a=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],g=t[13],x=t[14],_=t[15],w=n*c-i*o,E=n*a-s*o,m=n*l-r*o,v=i*a-s*c,S=i*l-r*c,y=s*l-r*a,M=h*g-u*p,A=h*x-d*p,b=h*_-f*p,P=u*x-d*g,R=u*_-f*g,B=d*_-f*x,N=w*B-E*R+m*P+v*b-S*A+y*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/N;return t[0]=(c*B-a*R+l*P)*W,t[1]=(s*R-i*B-r*P)*W,t[2]=(g*y-x*S+_*v)*W,t[3]=(d*S-u*y-f*v)*W,t[4]=(a*b-o*B-l*A)*W,t[5]=(n*B-s*b+r*A)*W,t[6]=(x*m-p*y-_*E)*W,t[7]=(h*y-d*m+f*E)*W,t[8]=(o*R-c*b+l*M)*W,t[9]=(i*b-n*R-r*M)*W,t[10]=(p*S-g*m+_*w)*W,t[11]=(u*m-h*S-f*w)*W,t[12]=(c*A-o*P-a*M)*W,t[13]=(n*P-i*A+s*M)*W,t[14]=(g*E-p*v-x*w)*W,t[15]=(h*v-u*E+d*w)*W,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,c=t.y,a=t.z,l=r*o,h=r*c;return this.set(l*o+i,l*c-s*a,l*a+s*c,0,l*c+s*a,h*c+i,h*a-s*o,0,l*a-s*c,h*a+s*o,r*a*a+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,c=n._z,a=n._w,l=r+r,h=o+o,u=c+c,d=r*l,f=r*h,p=r*u,g=o*h,x=o*u,_=c*u,w=a*l,E=a*h,m=a*u,v=i.x,S=i.y,y=i.z;return s[0]=(1-(g+_))*v,s[1]=(f+m)*v,s[2]=(p-E)*v,s[3]=0,s[4]=(f-m)*S,s[5]=(1-(d+_))*S,s[6]=(x+w)*S,s[7]=0,s[8]=(p+E)*y,s[9]=(x-w)*y,s[10]=(1-(d+g))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let o=uo.set(s[0],s[1],s[2]).length(),c=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),es.copy(this);let l=1/o,h=1/c,u=1/a;return es.elements[0]*=l,es.elements[1]*=l,es.elements[2]*=l,es.elements[4]*=h,es.elements[5]*=h,es.elements[6]*=h,es.elements[8]*=u,es.elements[9]*=u,es.elements[10]*=u,n.setFromRotationMatrix(es),i.x=o,i.y=c,i.z=a,this}makePerspective(t,n,i,s,r,o,c=Wi,a=!1){let l=this.elements,h=2*r/(n-t),u=2*r/(i-s),d=(n+t)/(n-t),f=(i+s)/(i-s),p,g;if(a)p=r/(o-r),g=o*r/(o-r);else if(c===Wi)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(c===Co)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,c=Wi,a=!1){let l=this.elements,h=2/(n-t),u=2/(i-s),d=-(n+t)/(n-t),f=-(i+s)/(i-s),p,g;if(a)p=1/(o-r),g=o/(o-r);else if(c===Wi)p=-2/(o-r),g=-(o+r)/(o-r);else if(c===Co)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},uo=new G,es=new le,v3=new G(0,0,0),M3=new G(1,1,1),tr=new G,kc=new G,Ci=new G,o0=new le,a0=new ii,Xi=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],a=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,f),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(c,f));break;case"XZY":this._z=Math.asin(-_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return o0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(o0,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return a0.setFromEuler(this),this.setFromQuaternion(a0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S3=0,c0=new G,po=new ii,Ds=new le,Gc=new G,da=new G,w3=new G,T3=new ii,l0=new G(1,0,0),f0=new G(0,1,0),h0=new G(0,0,1),u0={type:"added"},b3={type:"removed"},mo={type:"childadded",child:null},Ah={type:"childremoved",child:null},si=class e extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S3++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Xi,i=new ii,s=new G(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new fe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return po.setFromAxisAngle(t,n),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,n){return po.setFromAxisAngle(t,n),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(l0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(h0,t)}translateOnAxis(t,n){return c0.copy(t).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(l0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(h0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ds.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Gc.copy(t):Gc.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ds.lookAt(da,Gc,this.up):Ds.lookAt(Gc,da,this.up),this.quaternion.setFromRotationMatrix(Ds),s&&(Ds.extractRotation(s.matrixWorld),po.setFromRotationMatrix(Ds),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(u0),mo.child=t,this.dispatchEvent(mo),mo.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(b3),Ah.child=t,this.dispatchEvent(Ah),Ah.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(u0),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,w3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,T3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,h=a.length;l<h;l++){let u=a[l];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(r(t.materials,this.material[a]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];s.animations.push(r(t.animations,a))}}if(n){let c=o(t.geometries),a=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);c.length>0&&(i.geometries=c),a.length>0&&(i.materials=a),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(c){let a=[];for(let l in c){let h=c[l];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new G(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Bs=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},E3={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let x=n.getJointPose(g,i),_=this._getHandJoint(l,g);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(E3)))}return c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Bs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},_1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Vc={h:0,s:0,l:0};$t=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=Ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=Ce.workingColorSpace){if(t=Cu(t,1),n=_e(n,0,1),i=_e(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Ch(o,r,t+1/3),this.g=Ch(o,r,t),this.b=Ch(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,n=ke){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ke){let i=_1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ce.workingToColorSpace(ei.copy(this),t),Math.round(_e(ei.r*255,0,255))*65536+Math.round(_e(ei.g*255,0,255))*256+Math.round(_e(ei.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ce.workingColorSpace){Ce.workingToColorSpace(ei.copy(this),n);let i=ei.r,s=ei.g,r=ei.b,o=Math.max(i,s,r),c=Math.min(i,s,r),a,l,h=(c+o)/2;if(c===o)a=0,l=0;else{let u=o-c;switch(l=h<=.5?u/(o+c):u/(2-o-c),o){case i:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-i)/u+2;break;case r:a=(i-s)/u+4;break}a/=6}return t.h=a,t.s=l,t.l=h,t}getRGB(t,n=Ce.workingColorSpace){return Ce.workingToColorSpace(ei.copy(this),n),t.r=ei.r,t.g=ei.g,t.b=ei.b,t}getStyle(t=ke){Ce.workingToColorSpace(ei.copy(this),t);let n=ei.r,i=ei.g,s=ei.b;return t!==ke?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(er),this.setHSL(er.h+t,er.s+n,er.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(er),t.getHSL(Vc);let i=Sa(er.h,Vc.h,n),s=Sa(er.s,Vc.s,n),r=Sa(er.l,Vc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ei=new $t;$t.NAMES=_1;Ia=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},La=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ns=new G,Ns=new G,Rh=new G,Us=new G,go=new G,xo=new G,d0=new G,Ph=new G,Ih=new G,Lh=new G,Dh=new on,Nh=new on,Uh=new on,rr=class e{constructor(t=new G,n=new G,i=new G){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),ns.subVectors(t,n),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){ns.subVectors(s,n),Ns.subVectors(i,n),Rh.subVectors(t,n);let o=ns.dot(ns),c=ns.dot(Ns),a=ns.dot(Rh),l=Ns.dot(Ns),h=Ns.dot(Rh),u=o*l-c*c;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*a-c*h)*d,p=(o*h-c*a)*d;return r.set(1-f-p,p,f)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Us)===null?!1:Us.x>=0&&Us.y>=0&&Us.x+Us.y<=1}static getInterpolation(t,n,i,s,r,o,c,a){return this.getBarycoord(t,n,i,s,Us)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Us.x),a.addScaledVector(o,Us.y),a.addScaledVector(c,Us.z),a)}static getInterpolatedAttribute(t,n,i,s,r,o){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,n),Nh.fromBufferAttribute(t,i),Uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,n,i,s){return ns.subVectors(i,n),Ns.subVectors(t,n),ns.cross(Ns).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ns.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,c;go.subVectors(s,i),xo.subVectors(r,i),Ph.subVectors(t,i);let a=go.dot(Ph),l=xo.dot(Ph);if(a<=0&&l<=0)return n.copy(i);Ih.subVectors(t,s);let h=go.dot(Ih),u=xo.dot(Ih);if(h>=0&&u<=h)return n.copy(s);let d=a*u-h*l;if(d<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),n.copy(i).addScaledVector(go,o);Lh.subVectors(t,r);let f=go.dot(Lh),p=xo.dot(Lh);if(p>=0&&f<=p)return n.copy(r);let g=f*l-a*p;if(g<=0&&l>=0&&p<=0)return c=l/(l-p),n.copy(i).addScaledVector(xo,c);let x=h*p-f*u;if(x<=0&&u-h>=0&&f-p>=0)return d0.subVectors(r,s),c=(u-h)/(u-h+(f-p)),n.copy(s).addScaledVector(d0,c);let _=1/(x+g+d);return o=g*_,c=d*_,n.copy(i).addScaledVector(go,o).addScaledVector(xo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vs=class{constructor(t=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(is.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(is.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=is.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hc.copy(i.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pa),Wc.subVectors(this.max,pa),_o.subVectors(t.a,pa),yo.subVectors(t.b,pa),vo.subVectors(t.c,pa),nr.subVectors(yo,_o),ir.subVectors(vo,yo),Pr.subVectors(_o,vo);let n=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return!Fh(n,_o,yo,vo,Wc)||(n=[1,0,0,0,1,0,0,0,1],!Fh(n,_o,yo,vo,Wc))?!1:(Xc.crossVectors(nr,ir),n=[Xc.x,Xc.y,Xc.z],Fh(n,_o,yo,vo,Wc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fs=[new G,new G,new G,new G,new G,new G,new G,new G],is=new G,Hc=new vs,_o=new G,yo=new G,vo=new G,nr=new G,ir=new G,Pr=new G,pa=new G,Wc=new G,Xc=new G,Ir=new G;En=new G,qc=new vt,A3=0,rs=class extends ys{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A3++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=h1,this.updateRanges=[],this.gpuType=ji,this.version=0,this._normalizationScale=t!==void 0?Pu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qc.fromBufferAttribute(this,n),qc.applyMatrix3(t),this.setXY(n,qc.x,qc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyMatrix3(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyMatrix4(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyNormalMatrix(t),this.setXYZ(n,En.x,En.y,En.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.transformDirection(t),this.setXYZ(n,En.x,En.y,En.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):g1(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):x1(t,this.array)}},Da=class extends rs{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Na=class extends rs{constructor(t,n,i){super(new Uint32Array(t),n,i)}},se=class extends rs{constructor(t,n,i){super(new Float32Array(t),n,i)}},C3=new vs,ma=new G,Oh=new G,ar=class{constructor(t=new G,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):C3.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ma.subVectors(t,this.center);let n=ma.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ma,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ma.copy(t.center).add(Oh)),this.expandByPoint(ma.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R3=0,Hi=new le,Bh=new si,Mo=new G,Ri=new vs,ga=new vs,On=new G,gn=class e extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R3++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(t3(t)?Na:Da)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,n,i){return Hi.makeTranslation(t,n,i),this.applyMatrix4(Hi),this}scale(t,n,i){return Hi.makeScale(t,n,i),this.applyMatrix4(Hi),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let c=n[r];ga.setFromBufferAttribute(c),this.morphTargetsRelative?(On.addVectors(Ri.min,ga.min),Ri.expandByPoint(On),On.addVectors(Ri.max,ga.max),Ri.expandByPoint(On)):(Ri.expandByPoint(ga.min),Ri.expandByPoint(ga.max))}Ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(On));if(n)for(let r=0,o=n.length;r<o;r++){let c=n[r],a=this.morphTargetsRelative;for(let l=0,h=c.count;l<h;l++)On.fromBufferAttribute(c,l),a&&(Mo.fromBufferAttribute(t,l),On.add(Mo)),s=Math.max(s,i.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new rs(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(i.count);for(let A=0;A<i.count;A++)c[A]=new G,a[A]=new G;let h=new G,u=new G,d=new G,f=new vt,p=new vt,g=new vt,x=new G,_=new G;function w(A,b,P){l[A]=l[b]=l[P]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,P),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,P),u.sub(h),d.sub(h),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),_.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),c[A].add(x),c[b].add(x),c[P].add(x),a[A].add(_),a[b].add(_),a[P].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let A=0,b=E.length;A<b;++A){let P=E[A],R=P.start,B=P.count;for(let N=R,W=R+B;N<W;N+=3)w(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let m=new G,v=new G,S=new G,y=new G;function M(A){S.fromBufferAttribute(s,A),y.copy(S);let b=c[A];m.copy(b),m.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(y,b);let R=v.dot(a[A])<0?-1:1;o.setXYZW(A,m.x,m.y,m.z,R)}for(let A=0,b=i.count;A<b;++A)l[A]&&M(A);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new rs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,c=new G,a=new G,l=new G,h=new G,u=new G;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),g=t.getX(d+1),x=t.getX(d+2);s.fromBufferAttribute(n,p),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),c.fromBufferAttribute(i,p),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.add(h),a.add(h),l.add(h),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)On.fromBufferAttribute(t,n),On.normalize(),t.setXYZ(n,On.x,On.y,On.z)}toNonIndexed(){function t(c,a){let l=c.array,h=c.itemSize,u=c.normalized,d=new l.constructor(a.length*h),f=0,p=0;for(let g=0,x=a.length;g<x;g++){c.isInterleavedBufferAttribute?f=a[g]*c.data.stride+c.offset:f=a[g]*h;for(let _=0;_<h;_++)d[p++]=l[f++]}return new rs(d,h,u)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let c in s){let a=s[c],l=t(a,i);n.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let a=[],l=r[c];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);a.push(f)}n.morphAttributes[c]=a}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(t[l]=a[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let a in i){let l=i[a];t.data.attributes[a]=l.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(n))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zh=new G,P3=new G,I3=new fe,ss=class{constructor(t=new G(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=zh.subVectors(i,n).cross(P3.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:n.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||I3.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},L3=0,Gs=class extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L3++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=Go,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fl,this.stencilZFail=fl,this.stencilZPass=fl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){ne(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let c in r){let a=r[c];delete a.metadata,o.push(a)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ss().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Os=new G,kh=new G,Yc=new G,jc=new G,wl=class{constructor(t=new G,n=new G(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Os)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Os.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Os.copy(this.origin).addScaledVector(this.direction,n),Os.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){kh.copy(t).add(n).multiplyScalar(.5),Yc.copy(n).sub(t).normalize(),jc.copy(this.origin).sub(kh);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Yc),c=jc.dot(this.direction),a=-jc.dot(Yc),l=jc.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*a-c,d=o*c-a,p=r*h,u>=0)if(d>=-p)if(d<=p){let g=1/h;u*=g,d*=g,f=u*(u+o*d+2*c)+d*(o*u+d+2*a)+l}else d=r,u=Math.max(0,-(o*d+c)),f=-u*u+d*(d+2*a)+l;else d=-r,u=Math.max(0,-(o*d+c)),f=-u*u+d*(d+2*a)+l;else d<=-p?(u=Math.max(0,-(-o*r+c)),d=u>0?-r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-a),r),f=d*(d+2*a)+l):(u=Math.max(0,-(o*r+c)),d=u>0?r:Math.min(Math.max(-r,-a),r),f=-u*u+d*(d+2*a)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+c)),f=-u*u+d*(d+2*a)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kh).addScaledVector(Yc,d),f}intersectSphere(t,n){if(t.radius<0)return null;Os.subVectors(t.center,this.origin);let i=Os.dot(this.direction),s=Os.dot(Os)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=i-o,a=i+o;return a<0?null:c<0?this.at(a,n):this.at(c,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,c,a,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(c=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(c=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),i>a||c>s)||((c>i||i!==i)&&(i=c),(a<s||s!==s)&&(s=a),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Os)!==null}intersectTriangle(t,n,i,s,r){let o=this.origin,c=this.direction,a=c.x,l=c.y,h=c.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=n.x-o.x,g=n.y-o.y,x=n.z-o.z,_=i.x-o.x,w=i.y-o.y,E=i.z-o.z,m=Math.abs(a),v=Math.abs(l),S=Math.abs(h),y,M,A,b,P,R,B,N,W,V,k,U;if(m>=v&&m>=S?(A=a,R=u,W=p,U=_,a>=0?(y=l,M=h,b=d,P=f,B=g,N=x,V=w,k=E):(y=h,M=l,b=f,P=d,B=x,N=g,V=E,k=w)):v>=S?(A=l,R=d,W=g,U=w,l>=0?(y=h,M=a,b=f,P=u,B=x,N=p,V=E,k=_):(y=a,M=h,b=u,P=f,B=p,N=x,V=_,k=E)):(A=h,R=f,W=x,U=E,h>=0?(y=a,M=l,b=u,P=d,B=p,N=g,V=_,k=w):(y=l,M=a,b=d,P=u,B=g,N=p,V=w,k=_)),A===0)return null;let F=y/A,H=M/A,j=1/A,J=b-F*R,q=P-H*R,K=B-F*W,T=N-H*W,z=V-F*U,C=k-H*U,L=z*T-C*K,Y=J*C-q*z,ut=K*q-T*J;if(s){if(L<0||Y<0||ut<0)return null}else if((L<0||Y<0||ut<0)&&(L>0||Y>0||ut>0))return null;let rt=L+Y+ut;if(rt===0)return null;let lt=j*(L*R+Y*W+ut*U);return(rt>0?lt<0:lt>0)?null:this.at(lt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends Gs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},p0=new le,Lr=new wl,Zc=new ar,m0=new G,Jc=new G,$c=new G,Kc=new G,Gh=new G,Qc=new G,g0=new G,tl=new G,Mt=class extends si{constructor(t=new gn,n=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Qc.set(0,0,0);for(let a=0,l=r.length;a<l;a++){let h=c[a],u=r[a];h!==0&&(Gh.fromBufferAttribute(u,t),o?Qc.addScaledVector(Gh,h):Qc.addScaledVector(Gh.sub(n),h))}n.add(Qc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(r),Lr.copy(t.ray).recast(t.near),!(Zc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Zc,m0)===null||Lr.origin.distanceToSquared(m0)>(t.far-t.near)**2))&&(p0.copy(r).invert(),Lr.copy(t.ray).applyMatrix4(p0),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Lr)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,c=r.index,a=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(c!==null)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],w=Math.max(x.start,f.start),E=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let m=w,v=E;m<v;m+=3){let S=c.getX(m),y=c.getX(m+1),M=c.getX(m+2);s=el(this,_,t,i,l,h,u,S,y,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let w=c.getX(x),E=c.getX(x+1),m=c.getX(x+2);s=el(this,o,t,i,l,h,u,w,E,m),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let p=0,g=d.length;p<g;p++){let x=d[p],_=o[x.materialIndex],w=Math.max(x.start,f.start),E=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let m=w,v=E;m<v;m+=3){let S=m,y=m+1,M=m+2;s=el(this,_,t,i,l,h,u,S,y,M),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=x.materialIndex,n.push(s))}}else{let p=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=p,_=g;x<_;x+=3){let w=x,E=x+1,m=x+2;s=el(this,o,t,i,l,h,u,w,E,m),s&&(s.faceIndex=Math.floor(x/3),n.push(s))}}}};Ua=class extends pi{constructor(t=null,n=1,i=1,s,r,o,c,a,l=Bn,h=Bn,u,d){super(null,o,c,a,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fa=class extends rs{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new le,x0=new le,nl=[],_0=new vs,N3=new le,xa=new Mt,_a=new ar,Ms=class extends Mt{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,N3)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new vs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,So),_0.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(_0)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,So),_a.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(_a)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let c=0;c<i.length;c++)i[c]=s[o+c]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(xa.geometry=this.geometry,xa.material=this.material,xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),x0.multiplyMatrices(i,So),xa.matrixWorld=x0,xa.raycast(t,nl);for(let o=0,c=nl.length;o<c;o++){let a=nl[o];a.instanceId=r,a.object=this,n.push(a)}nl.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ua(new Float32Array(s*this.count),s,this.count,Jl,ji));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=c,r.set(i,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Dr=new ar,U3=new vt(.5,.5),il=new G,cr=class{constructor(t=new ss,n=new ss,i=new ss,s=new ss,r=new ss,o=new ss){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(n),c[2].copy(i),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Wi,i=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],a=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],_=r[11],w=r[12],E=r[13],m=r[14],v=r[15];if(s[0].setComponents(l-o,f-h,_-p,v-w).normalize(),s[1].setComponents(l+o,f+h,_+p,v+w).normalize(),s[2].setComponents(l+c,f+u,_+g,v+E).normalize(),s[3].setComponents(l-c,f-u,_-g,v-E).normalize(),i)s[4].setComponents(a,d,x,m).normalize(),s[5].setComponents(l-a,f-d,_-x,v-m).normalize();else if(s[4].setComponents(l-a,f-d,_-x,v-m).normalize(),n===Wi)s[5].setComponents(l+a,f+d,_+x,v+m).normalize();else if(n===Co)s[5].setComponents(a,d,x,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(t){Dr.center.set(0,0,0);let n=U3.distanceTo(t.center);return Dr.radius=.7071067811865476+n,Dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(il.x=s.normal.x>0?t.max.x:t.min.x,il.y=s.normal.y>0?t.max.y:t.min.y,il.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},y0=new le,Tl=class e{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new cr),i[s].setFromProjectionMatrix(y0,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new cr),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Oa=class extends pi{constructor(t=[],n=kr,i,s,r,o,c,a,l,h){super(t,n,i,s,r,o,c,a,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},an=class extends pi{constructor(t,n,i,s,r,o,c,a,l){super(t,n,i,s,r,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class extends pi{constructor(t,n,i=os,s,r,o,c=Bn,a=Bn,l,h=ks,u=1){if(h!==ks&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:u};super(d,s,r,o,c,a,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Ba=class extends Vs{constructor(t,n=os,i=kr,s,r,o=Bn,c=Bn,a,l=ks){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,n,i,s,r,o,c,a,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},za=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},te=class e extends gn{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,t,o,r,0),p("z","y","x",1,-1,i,n,-t,o,r,1),p("x","z","y",1,1,t,i,n,s,o,2),p("x","z","y",1,-1,t,i,-n,s,o,3),p("x","y","z",1,-1,t,n,i,s,r,4),p("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function p(g,x,_,w,E,m,v,S,y,M,A){let b=m/y,P=v/M,R=m/2,B=v/2,N=S/2,W=y+1,V=M+1,k=0,U=0,F=new G;for(let H=0;H<V;H++){let j=H*P-B;for(let J=0;J<W;J++){let q=J*b-R;F[g]=q*w,F[x]=j*E,F[_]=N,l.push(F.x,F.y,F.z),F[g]=0,F[x]=0,F[_]=S>0?1:-1,h.push(F.x,F.y,F.z),u.push(J/y),u.push(1-H/M),k+=1}}for(let H=0;H<M;H++)for(let j=0;j<y;j++){let J=d+j+W*H,q=d+j+W*(H+1),K=d+(j+1)+W*(H+1),T=d+(j+1)+W*H;a.push(J,q,T),a.push(q,K,T),U+=6}c.addGroup(f,U,A),f+=U,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ka=class e extends gn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],o=[],c=[],a=[],l=new G,h=new vt;o.push(0,0,0),c.push(0,0,1),a.push(.5,.5);for(let u=0,d=3;u<=n;u++,d+=3){let f=i+u/n*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),c.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=n;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class e extends gn{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:a};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,g=[],x=i/2,_=0;w(),o===!1&&(t>0&&E(!0),n>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function w(){let m=new G,v=new G,S=0,y=(n-t)/i;for(let M=0;M<=r;M++){let A=[],b=M/r,P=b*(n-t)+t;for(let R=0;R<=s;R++){let B=R/s,N=B*a+c,W=Math.sin(N),V=Math.cos(N);v.x=P*W,v.y=-b*i+x,v.z=P*V,u.push(v.x,v.y,v.z),m.set(W,y,V).normalize(),d.push(m.x,m.y,m.z),f.push(B,1-b),A.push(p++)}g.push(A)}for(let M=0;M<s;M++)for(let A=0;A<r;A++){let b=g[A][M],P=g[A+1][M],R=g[A+1][M+1],B=g[A][M+1];(t>0||A!==0)&&(h.push(b,P,B),S+=3),(n>0||A!==r-1)&&(h.push(P,R,B),S+=3)}l.addGroup(_,S,0),_+=S}function E(m){let v=p,S=new vt,y=new G,M=0,A=m===!0?t:n,b=m===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,x*b,0),d.push(0,b,0),f.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let N=R/s*a+c,W=Math.cos(N),V=Math.sin(N);y.x=A*V,y.y=x*b,y.z=A*W,u.push(y.x,y.y,y.z),d.push(0,b,0),S.x=W*.5+.5,S.y=V*.5*b+.5,f.push(S.x,S.y),p++}for(let R=0;R<s;R++){let B=v+R,N=P+R;m===!0?h.push(N,N+1,B):h.push(N+1,N,B),M+=3}l.addGroup(_,M,m===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends gn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];c(s),l(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(w){let E=new G,m=new G,v=new G;for(let S=0;S<n.length;S+=3)f(n[S+0],E),f(n[S+1],m),f(n[S+2],v),a(E,m,v,w)}function a(w,E,m,v){let S=v+1,y=[];for(let M=0;M<=S;M++){y[M]=[];let A=w.clone().lerp(m,M/S),b=E.clone().lerp(m,M/S),P=S-M;for(let R=0;R<=P;R++)R===0&&M===S?y[M][R]=A:y[M][R]=A.clone().lerp(b,R/P)}for(let M=0;M<S;M++)for(let A=0;A<2*(S-M)-1;A++){let b=Math.floor(A/2);A%2===0?(d(y[M][b+1]),d(y[M+1][b]),d(y[M][b])):(d(y[M][b+1]),d(y[M+1][b+1]),d(y[M+1][b]))}}function l(w){let E=new G;for(let m=0;m<r.length;m+=3)E.x=r[m+0],E.y=r[m+1],E.z=r[m+2],E.normalize().multiplyScalar(w),r[m+0]=E.x,r[m+1]=E.y,r[m+2]=E.z}function h(){let w=new G;for(let E=0;E<r.length;E+=3){w.x=r[E+0],w.y=r[E+1],w.z=r[E+2];let m=x(w)/2/Math.PI+.5,v=_(w)/Math.PI+.5;o.push(m,1-v)}p(),u()}function u(){for(let w=0;w<o.length;w+=6){let E=o[w+0],m=o[w+2],v=o[w+4],S=Math.max(E,m,v),y=Math.min(E,m,v);S>.9&&y<.1&&(E<.2&&(o[w+0]+=1),m<.2&&(o[w+2]+=1),v<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function f(w,E){let m=w*3;E.x=t[m+0],E.y=t[m+1],E.z=t[m+2]}function p(){let w=new G,E=new G,m=new G,v=new G,S=new vt,y=new vt,M=new vt;for(let A=0,b=0;A<r.length;A+=9,b+=6){w.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),m.set(r[A+6],r[A+7],r[A+8]),S.set(o[b+0],o[b+1]),y.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),v.copy(w).add(E).add(m).divideScalar(3);let P=x(v);g(S,b+0,w,P),g(y,b+2,E,P),g(M,b+4,m,P)}}function g(w,E,m,v){v<0&&w.x===1&&(o[E]=w.x-1),m.x===0&&m.z===0&&(o[E]=v/2/Math.PI+.5)}function x(w){return Math.atan2(w.z,-w.x)}function _(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let c=0,a=r-1,l;for(;c<=a;)if(s=Math.floor(c+(a-c)/2),l=i[s]-o,l<0)c=s+1;else if(l>0)a=s-1;else{a=s;break}if(s=a,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),a=n||(o.isVector2?new vt:new G);return a.copy(c).sub(o).normalize(),a}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new G,s=[],r=[],o=[],c=new G,a=new le;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new G)}r[0]=new G,o[0]=new G;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),c.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),c.crossVectors(s[f-1],s[f]),c.length()>Number.EPSILON){c.normalize();let p=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(a.makeRotationAxis(c,p))}o[f].crossVectors(s[f],r[f])}if(n===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(a.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Do=class extends Ii{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(t,n=new vt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=a-this.aX,f=l-this.aY;a=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},El=class extends Do{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};v0=new G,M0=new G,Vh=new Iu,Hh=new Iu,Wh=new Iu,No=class extends Ii{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new G){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:a===0&&c===r-1&&(c=r-2,a=1);let l,h;this.closed||c>0?l=s[(c-1)%r]:(M0.subVectors(s[0],s[1]).add(s[0]),l=M0);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?h=s[(c+2)%r]:(v0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=v0),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),p<1e-4&&(p=g),x<1e-4&&(x=g),Vh.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,g,x),Hh.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,g,x),Wh.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,g,x)}else this.curveType==="catmullrom"&&(Vh.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Hh.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Wh.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Vh.calc(a),Hh.calc(a),Wh.calc(a)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ga=class extends Ii{constructor(t=new vt,n=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Ta(t,s.x,r.x,o.x,c.x),Ta(t,s.y,r.y,o.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends Ii{constructor(t=new G,n=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new G){let i=n,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return i.set(Ta(t,s.x,r.x,o.x,c.x),Ta(t,s.y,r.y,o.y,c.y),Ta(t,s.z,r.z,o.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends Ii{constructor(t=new vt,n=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new vt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Ii{constructor(t=new G,n=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new G){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new G){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Ii{constructor(t=new vt,n=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends Ii{constructor(t=new G,n=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new G){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(wa(t,s.x,r.x,o.x),wa(t,s.y,r.y,o.y),wa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new vt){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,a=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(S0(c,a.x,l.x,h.x,u.x),S0(c,a.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new vt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:No,CubicBezierCurve:Ga,CubicBezierCurve3:Al,EllipseCurve:Do,LineCurve:Va,LineCurve3:Uo,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:Xa}),Fo=class extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,c=this.curves[r],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(c);for(let l=0;l<a.length;l++){let h=a[l];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hs=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Va(this.currentPoint.clone(),new vt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new Ha(this.currentPoint.clone(),new vt(t,n),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let c=new Ga(this.currentPoint.clone(),new vt(t,n),new vt(i,s),new vt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Xa(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+c,n+a,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,c,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,n+h,i,s,r,o,c,a),this}absellipse(t,n,i,s,r,o,c,a){let l=new Do(t,n,i,s,r,o,c,a);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Wn=class extends Hs{constructor(t){super(t),this.uuid=Vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Hs().fromJSON(s))}return this}};Kh=class{static triangulate(t,n,i=2){return H3(t,n,i)}},_s=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];T0(t),b0(i,t);let o=t.length;n.forEach(T0);for(let a=0;a<n.length;a++)s.push(o),o+=n[a].length,b0(i,n[a]);let c=Kh.triangulate(i,s);for(let a=0;a<c.length;a+=3)r.push(c.slice(a,a+3));return r}};_i=class e extends gn{constructor(t=new Wn([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let c=0,a=t.length;c<a;c++){let l=t[c];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(c){let a=[],l=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,g=n.bevelOffset!==void 0?n.bevelOffset:0,x=n.bevelSegments!==void 0?n.bevelSegments:3,_=n.extrudePath,w=n.UVGenerator!==void 0?n.UVGenerator:o4,E,m=!1,v,S,y,M;if(_){E=_.getSpacedPoints(h),m=!0,d=!1;let it=_.isCatmullRomCurve3?_.closed:!1;v=_.computeFrenetFrames(h,it),S=new G,y=new G,M=new G}d||(x=0,f=0,p=0,g=0);let A=c.extractPoints(l),b=A.shape,P=A.holes;if(!_s.isClockWise(b)){b=b.reverse();for(let it=0,Q=P.length;it<Q;it++){let at=P[it];_s.isClockWise(at)&&(P[it]=at.reverse())}}function B(it){let at=10000000000000001e-36,xt=it[0];for(let _t=1;_t<=it.length;_t++){let kt=_t%it.length,Bt=it[kt],oe=Bt.x-xt.x,Xt=Bt.y-xt.y,jt=oe*oe+Xt*Xt,Z=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(xt.x),Math.abs(xt.y)),ze=at*Z*Z;if(jt<=ze){it.splice(kt,1),_t--;continue}xt=Bt}}B(b),P.forEach(B);let N=P.length,W=b;for(let it=0;it<N;it++){let Q=P[it];b=b.concat(Q)}function V(it,Q,at){return Q||re("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,at)}let k=b.length;function U(it,Q,at){let xt,_t,kt,Bt=it.x-Q.x,oe=it.y-Q.y,Xt=at.x-it.x,jt=at.y-it.y,Z=Bt*Bt+oe*oe,ze=Bt*jt-oe*Xt;if(Math.abs(ze)>Number.EPSILON){let Se=Math.sqrt(Z),qe=Math.sqrt(Xt*Xt+jt*jt),Rt=Q.x-oe/Se,mn=Q.y+Bt/Se,ee=at.x-jt/qe,ae=at.y+Xt/qe,O=((ee-Rt)*jt-(ae-mn)*Xt)/(Bt*jt-oe*Xt);xt=Rt+Bt*O-it.x,_t=mn+oe*O-it.y;let I=xt*xt+_t*_t;if(I<=2)return new vt(xt,_t);kt=Math.sqrt(I/2)}else{let Se=!1;Bt>Number.EPSILON?Xt>Number.EPSILON&&(Se=!0):Bt<-Number.EPSILON?Xt<-Number.EPSILON&&(Se=!0):Math.sign(oe)===Math.sign(jt)&&(Se=!0),Se?(xt=-oe,_t=Bt,kt=Math.sqrt(Z)):(xt=Bt,_t=oe,kt=Math.sqrt(Z/2))}return new vt(xt/kt,_t/kt)}let F=[];for(let it=0,Q=W.length,at=Q-1,xt=it+1;it<Q;it++,at++,xt++)at===Q&&(at=0),xt===Q&&(xt=0),F[it]=U(W[it],W[at],W[xt]);let H=[],j,J=F.concat();for(let it=0,Q=N;it<Q;it++){let at=P[it];j=[];for(let xt=0,_t=at.length,kt=_t-1,Bt=xt+1;xt<_t;xt++,kt++,Bt++)kt===_t&&(kt=0),Bt===_t&&(Bt=0),j[xt]=U(at[xt],at[kt],at[Bt]);H.push(j),J=J.concat(j)}let q;if(x===0)q=_s.triangulateShape(W,P);else{let it=[],Q=[];for(let at=0;at<x;at++){let xt=at/x,_t=f*Math.cos(xt*Math.PI/2),kt=p*Math.sin(xt*Math.PI/2)+g;for(let Bt=0,oe=W.length;Bt<oe;Bt++){let Xt=V(W[Bt],F[Bt],kt);Y(Xt.x,Xt.y,-_t),xt===0&&it.push(Xt)}for(let Bt=0,oe=N;Bt<oe;Bt++){let Xt=P[Bt];j=H[Bt];let jt=[];for(let Z=0,ze=Xt.length;Z<ze;Z++){let Se=V(Xt[Z],j[Z],kt);Y(Se.x,Se.y,-_t),xt===0&&jt.push(Se)}xt===0&&Q.push(jt)}}q=_s.triangulateShape(it,Q)}let K=q.length,T=p+g;for(let it=0;it<k;it++){let Q=d?V(b[it],J[it],T):b[it];m?(y.copy(v.normals[0]).multiplyScalar(Q.x),S.copy(v.binormals[0]).multiplyScalar(Q.y),M.copy(E[0]).add(y).add(S),Y(M.x,M.y,M.z)):Y(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<k;Q++){let at=d?V(b[Q],J[Q],T):b[Q];m?(y.copy(v.normals[it]).multiplyScalar(at.x),S.copy(v.binormals[it]).multiplyScalar(at.y),M.copy(E[it]).add(y).add(S),Y(M.x,M.y,M.z)):Y(at.x,at.y,u/h*it)}for(let it=x-1;it>=0;it--){let Q=it/x,at=f*Math.cos(Q*Math.PI/2),xt=p*Math.sin(Q*Math.PI/2)+g;for(let _t=0,kt=W.length;_t<kt;_t++){let Bt=V(W[_t],F[_t],xt);Y(Bt.x,Bt.y,u+at)}for(let _t=0,kt=P.length;_t<kt;_t++){let Bt=P[_t];j=H[_t];for(let oe=0,Xt=Bt.length;oe<Xt;oe++){let jt=V(Bt[oe],j[oe],xt);m?Y(jt.x,jt.y+E[h-1].y,E[h-1].x+at):Y(jt.x,jt.y,u+at)}}}z(),C();function z(){let it=s.length/3;if(d){let Q=0,at=k*Q;for(let xt=0;xt<K;xt++){let _t=q[xt];ut(_t[2]+at,_t[1]+at,_t[0]+at)}Q=h+x*2,at=k*Q;for(let xt=0;xt<K;xt++){let _t=q[xt];ut(_t[0]+at,_t[1]+at,_t[2]+at)}}else{for(let Q=0;Q<K;Q++){let at=q[Q];ut(at[2],at[1],at[0])}for(let Q=0;Q<K;Q++){let at=q[Q];ut(at[0]+k*h,at[1]+k*h,at[2]+k*h)}}i.addGroup(it,s.length/3-it,0)}function C(){let it=s.length/3,Q=0;L(W,Q),Q+=W.length;for(let at=0,xt=P.length;at<xt;at++){let _t=P[at];L(_t,Q),Q+=_t.length}i.addGroup(it,s.length/3-it,1)}function L(it,Q){let at=it.length;for(;--at>=0;){let xt=at,_t=at-1;_t<0&&(_t=it.length-1);for(let kt=0,Bt=h+x*2;kt<Bt;kt++){let oe=k*kt,Xt=k*(kt+1),jt=Q+xt+oe,Z=Q+_t+oe,ze=Q+_t+Xt,Se=Q+xt+Xt;rt(jt,Z,ze,Se)}}}function Y(it,Q,at){a.push(it),a.push(Q),a.push(at)}function ut(it,Q,at){lt(it),lt(Q),lt(at);let xt=s.length/3,_t=w.generateTopUV(i,s,xt-3,xt-2,xt-1);Lt(_t[0]),Lt(_t[1]),Lt(_t[2])}function rt(it,Q,at,xt){lt(it),lt(Q),lt(xt),lt(Q),lt(at),lt(xt);let _t=s.length/3,kt=w.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);Lt(kt[0]),Lt(kt[1]),Lt(kt[3]),Lt(kt[1]),Lt(kt[2]),Lt(kt[3])}function lt(it){s.push(a[it*3+0]),s.push(a[it*3+1]),s.push(a[it*3+2])}function Lt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return a4(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=n[t.shapes[r]];i.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new e(i,t.options)}},o4={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],c=t[i*3],a=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(c,a),new vt(l,h)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],c=t[n*3+1],a=t[n*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],g=t[r*3],x=t[r*3+1],_=t[r*3+2];return Math.abs(c-h)<Math.abs(o-l)?[new vt(o,1-a),new vt(l,1-u),new vt(d,1-p),new vt(g,1-_)]:[new vt(c,1-a),new vt(h,1-u),new vt(f,1-p),new vt(x,1-_)]}};Za=class e extends bl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,n),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}},Ja=class e extends gn{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=_e(s,0,Math.PI*2);let r=[],o=[],c=[],a=[],l=[],h=1/n,u=new G,d=new vt,f=new G,p=new G,g=new G,x=0,_=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:x=t[w+1].x-t[w].x,_=t[w+1].y-t[w].y,f.x=_*1,f.y=-x,f.z=_*0,g.copy(f),f.normalize(),a.push(f.x,f.y,f.z);break;case t.length-1:g.normalize(),a.push(g.x,g.y,g.z);break;default:x=t[w+1].x-t[w].x,_=t[w+1].y-t[w].y,f.x=_*1,f.y=-x,f.z=_*0,p.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),a.push(f.x,f.y,f.z),g.copy(p)}for(let w=0;w<=n;w++){let E=i+w*h*s,m=Math.sin(E),v=Math.cos(E);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*m,u.y=t[S].y,u.z=t[S].x*v,o.push(u.x,u.y,u.z),d.x=w/n,d.y=S/(t.length-1),c.push(d.x,d.y);let y=a[3*S+0]*m,M=a[3*S+1],A=a[3*S+0]*v;l.push(y,M,A)}}for(let w=0;w<n;w++)for(let E=0;E<t.length-1;E++){let m=E+w*t.length,v=m,S=m+t.length,y=m+t.length+1,M=m+1;r.push(v,S,M),r.push(y,M,S)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(c,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},nn=class e extends gn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,c=Math.floor(i),a=Math.floor(s),l=c+1,h=a+1,u=t/c,d=n/a,f=[],p=[],g=[],x=[];for(let _=0;_<h;_++){let w=_*d-o;for(let E=0;E<l;E++){let m=E*u-r;p.push(m,-w,0),g.push(0,0,1),x.push(E/c),x.push(1-_/a)}}for(let _=0;_<a;_++)for(let w=0;w<c;w++){let E=w+l*_,m=w+l*(_+1),v=w+1+l*(_+1),S=w+1+l*_;f.push(E,m,S),f.push(m,v,S)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},$a=class e extends gn{constructor(t=.5,n=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let c=[],a=[],l=[],h=[],u=t,d=(n-t)/s,f=new G,p=new vt;for(let g=0;g<=s;g++){for(let x=0;x<=i;x++){let _=r+x/i*o;f.x=u*Math.cos(_),f.y=u*Math.sin(_),a.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/n+1)/2,p.y=(f.y/n+1)/2,h.push(p.x,p.y)}u+=d}for(let g=0;g<s;g++){let x=g*(i+1);for(let _=0;_<i;_++){let w=_+x,E=w,m=w+i+1,v=w+i+2,S=w+1;c.push(E,m,S),c.push(m,v,S)}}this.setIndex(c),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(l,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Bo=class e extends gn{constructor(t=new Wn([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};let i=[],s=[],r=[],o=[],c=0,a=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(c,a,h),c+=a,a=0;this.setIndex(i),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(r,3)),this.setAttribute("uv",new se(o,2));function l(h){let u=s.length/3,d=h.extractPoints(n),f=d.shape,p=d.holes;_s.isClockWise(f)===!1&&(f=f.reverse());for(let x=0,_=p.length;x<_;x++){let w=p[x];_s.isClockWise(w)===!0&&(p[x]=w.reverse())}let g=_s.triangulateShape(f,p);for(let x=0,_=p.length;x<_;x++){let w=p[x];f=f.concat(w)}for(let x=0,_=f.length;x<_;x++){let w=f[x];s.push(w.x,w.y,0),r.push(0,0,1),o.push(w.x,w.y)}for(let x=0,_=g.length;x<_;x++){let w=g[x],E=w[0]+u,m=w[1]+u,v=w[2]+u;i.push(E,m,v),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes;return c4(n,t)}static fromJSON(t,n){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=n[t.shapes[s]];i.push(o)}return new e(i,t.curveSegments)}};Ss=class e extends gn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let a=Math.min(o+c,Math.PI),l=0,h=[],u=new G,d=new G,f=[],p=[],g=[],x=[];for(let _=0;_<=i;_++){let w=[],E=_/i,m=o+E*c,v=t*Math.cos(m),S=Math.sqrt(t*t-v*v),y=0;_===0&&o===0?y=.5/n:_===i&&a===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){let A=M/n,b=s+A*r;u.x=-S*Math.cos(b),u.y=v,u.z=S*Math.sin(b),p.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(A+y,1-E),w.push(l++)}h.push(w)}for(let _=0;_<i;_++)for(let w=0;w<n;w++){let E=h[_][w+1],m=h[_][w],v=h[_+1][w],S=h[_+1][w+1];(_!==0||o>0)&&f.push(E,m,S),(_!==i-1||a<Math.PI)&&f.push(m,v,S)}this.setIndex(f),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Xn=class e extends gn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:c},i=Math.floor(i),s=Math.floor(s);let a=[],l=[],h=[],u=[],d=new G,f=new G,p=new G;for(let g=0;g<=i;g++){let x=o+g/i*c;for(let _=0;_<=s;_++){let w=_/s*r;f.x=(t+n*Math.cos(x))*Math.cos(w),f.y=(t+n*Math.cos(x))*Math.sin(w),f.z=n*Math.sin(x),l.push(f.x,f.y,f.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(_/s),u.push(g/i)}}for(let g=1;g<=i;g++)for(let x=1;x<=s;x++){let _=(s+1)*g+x-1,w=(s+1)*(g-1)+x-1,E=(s+1)*(g-1)+x,m=(s+1)*g+x;a.push(_,w,m),a.push(w,E,m)}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ur=class e extends gn{constructor(t=new Wa(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(n,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new G,a=new G,l=new vt,h=new G,u=[],d=[],f=[],p=[];g(),this.setIndex(p),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(f,2));function g(){for(let E=0;E<n;E++)x(E);x(r===!1?n:0),w(),_()}function x(E){h=t.getPointAt(E/n,h);let m=o.normals[E],v=o.binormals[E];for(let S=0;S<=s;S++){let y=S/s*Math.PI*2,M=Math.sin(y),A=-Math.cos(y);a.x=A*m.x+M*v.x,a.y=A*m.y+M*v.y,a.z=A*m.z+M*v.z,a.normalize(),d.push(a.x,a.y,a.z),c.x=h.x+i*a.x,c.y=h.y+i*a.y,c.z=h.z+i*a.z,u.push(c.x,c.y,c.z)}}function _(){for(let E=1;E<=n;E++)for(let m=1;m<=s;m++){let v=(s+1)*(E-1)+(m-1),S=(s+1)*E+(m-1),y=(s+1)*E+m,M=(s+1)*(E-1)+m;p.push(v,S,M),p.push(S,y,M)}}function w(){for(let E=0;E<=n;E++)for(let m=0;m<=s;m++)l.x=E/n,l.y=m/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new Cl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};w1={clone:Hr,merge:oi},f4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qi=class extends Gs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f4,this.fragmentShader=h4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=l4(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new on().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends Gs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ka=class extends Gs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Hl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pl=class extends Gs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends Gs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};lr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(r=s,s=n[++i],t<s)break t}o=n.length;break e}if(!(t>=r)){let c=n[1];t<c&&(i=2,r=c);for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(s=r,r=n[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let c=i+o>>>1;t<n[c]?o=c:i=c+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends lr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],a=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case jh:r=t,c=2*n-i;break;case Zh:r=s.length-2,c=n+s[r]-s[r+1];break;default:r=t,c=i}if(a===void 0)switch(this.getSettings_().endingEnd){case jh:o=t,a=2*i-n;break;case Zh:o=1,a=i+s[1]-s[0];break;default:o=t-1,a=n}let l=(i-n)*.5,h=this.valueSize;this._weightPrev=l/(n-c),this._weightNext=l/(a-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(s-n),g=p*p,x=g*p,_=-d*x+2*d*g-d*p,w=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*p+1,E=(-1-f)*x+(1.5+f)*g+.5*p,m=f*x-f*g;for(let v=0;v!==c;++v)r[v]=_*o[h+v]+w*o[l+v]+E*o[a+v]+m*o[u+v];return r}},Dl=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==c;++d)r[d]=o[l+d]*u+o[a+d]*h;return r}},Nl=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ul=class extends lr{interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=t*c,l=a-c,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-n)/(s-n),g=1-p;for(let x=0;x!==c;++x)r[x]=o[l+x]*g+o[a+x]*p;return r}let d=c*2,f=t-1;for(let p=0;p!==c;++p){let g=o[l+p],x=o[a+p],_=f*d+p*2,w=u[_],E=u[_+1],m=t*d+p*2,v=h[m],S=h[m+1],y=d4(i,n,w,v,s);r[p]=T1(y,g,E,S,x)}return r}};Li=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wo(n,this.TimeBufferType),this.values=wo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:wo(t.times,Array),values:wo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ol(t.settings)&&(i.settings={inTangents:wo(t.settings.inTangents,Array),outTangents:wo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case ba:n=this.InterpolantFactoryMethodDiscrete;break;case yl:n=this.InterpolantFactoryMethodLinear;break;case ll:n=this.InterpolantFactoryMethodSmooth;break;case qh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ba;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;ol(this.settings)&&(A0(this.settings.inTangents,t),A0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;ol(this.settings)&&(C0(this.settings.inTangents,t),C0(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let a=i[c];if(typeof a=="number"&&isNaN(a)){re("KeyframeTrack: Time is not a valid number.",this,c,a),t=!1;break}if(o!==null&&o>a){re("KeyframeTrack: Out of order keys.",this,c,a,o),t=!1;break}o=a}if(s!==void 0&&e3(s))for(let c=0,a=s.length;c!==a;++c){let l=s[c];if(isNaN(l)){re("KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=t.length-1,o=1;for(let c=1;c<r;++c){let a=!1,l=t[c],h=t[c+1];if(l!==h&&(c!==1||l!==t[0]))if(s)a=!0;else{let u=c*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let g=n[u+p];if(g!==n[d+p]||g!==n[f+p]){a=!0;break}}}if(a){if(c!==o){t[o]=t[c];let u=c*i,d=o*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++o}}if(r>0){t[o]=t[r];for(let c=r*i,a=o*i,l=0;l!==i;++l)n[a+l]=n[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,ol(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=yl;fr=class extends Li{constructor(t,n,i){super(t,n,i)}};fr.prototype.ValueTypeName="bool";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=ba;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;Fl=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};Fl.prototype.ValueTypeName="color";Ol=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};Ol.prototype.ValueTypeName="number";Bl=class extends lr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(i-n)/(s-n),l=t*c;for(let h=l+c;l!==h;l+=4)ii.slerpFlat(r,0,o,l-c,o,l,a);return r}},Qa=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Bl(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;hr=class extends Li{constructor(t,n,i){super(t,n,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ba;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;zl=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};zl.prototype.ValueTypeName="vector";kl=class{constructor(t,n,i){let s=this,r=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,c),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},b1=new kl,Gl=class{constructor(t){this.manager=t!==void 0?t:b1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";zo=class extends si{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},tc=class extends zo{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},Xh=new le,R0=new G,P0=new G,ec=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;R0.setFromMatrixPosition(t.matrixWorld),n.position.copy(R0),P0.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(P0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,a=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Co||t.reversedDepth?n.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),n.multiply(Xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},al=new G,cl=new ii,gs=new G,nc=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(al,cl,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,gs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(al,cl,gs),gs.x===1&&gs.y===1&&gs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(al,cl,gs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},sr=new G,I0=new vt,L0=new vt,ni=class extends nc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Po*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(sr.x,sr.y).multiplyScalar(-t/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-t/sr.z)}getViewSize(t,n){return this.getViewBounds(t,I0,L0),n.subVectors(L0,I0)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ma*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/a,n-=o.offsetY*i/l,s*=o.width/a,i*=o.height/l}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Qh=class extends ec{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0}},yi=class extends zo{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Fr=class extends nc{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,c=s+n,a=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,c-=h*this.view.offsetY,a=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},tu=class extends ec{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ic=class extends zo{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},To=-90,bo=1,Yi=class extends si{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(To,bo,t,n);s.layers=this.layers,this.add(s);let r=new ni(To,bo,t,n);r.layers=this.layers,this.add(r);let o=new ni(To,bo,t,n);o.layers=this.layers,this.add(o);let c=new ni(To,bo,t,n);c.layers=this.layers,this.add(c);let a=new ni(To,bo,t,n);a.layers=this.layers,this.add(a);let l=new ni(To,bo,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,c,a]=n;for(let l of n)this.remove(l);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,a,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(i,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Vl=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Du="\\[\\]\\.:\\/",p4=new RegExp("["+Du+"]","g"),Nu="[^"+Du+"]",m4="[^"+Du.replace("\\.","")+"]",g4=/((?:WC+[\/:])*)/.source.replace("WC",Nu),x4=/(WCOD+)?/.source.replace("WCOD",m4),_4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),y4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),v4=new RegExp("^"+g4+x4+_4+y4+"$"),M4=["material","materials","bones","map"],eu=class{constructor(t,n,i){let s=i||en.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},en=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p4,"")}static parseTrackName(t){let n=v4.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);M4.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===n||c.uuid===n)return c;let a=i(c.children);if(a)return a}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;re("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=eu;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];X_=new Float32Array(1),nu=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Y1(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function T4(e){let t=new WeakMap;function n(c,a){let l=c.array,h=c.usage,u=l.byteLength,d=e.createBuffer();e.bindBuffer(a,d),e.bufferData(a,l,h),c.onUploadCallback();let f;if(l instanceof Float32Array)f=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=e.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?f=e.HALF_FLOAT:f=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=e.SHORT;else if(l instanceof Uint32Array)f=e.UNSIGNED_INT;else if(l instanceof Int32Array)f=e.INT;else if(l instanceof Int8Array)f=e.BYTE;else if(l instanceof Uint8Array)f=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,a,l){let h=a.array,u=a.updateRanges;if(e.bindBuffer(l,c),u.length===0)e.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],g=u[f];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let g=u[f];e.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let a=t.get(c);a&&(e.deleteBuffer(a.buffer),t.delete(c))}function o(c,a){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=t.get(c);(!h||h.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,n(c,a));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,a),l.version=c.version}}return{get:s,remove:r,update:o}}function rx(e,t,n,i,s,r){let o=new $t(0),c=s===!0?0:1,a,l,h=null,u=0,d=null;function f(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let m=w.backgroundBlurriness>0;E=t.get(E,m)}return E}function p(w){let E=!1,m=f(w);m===null?x(o,c):m&&m.isColor&&(x(m,1),E=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(w,E){let m=f(E);m&&m.isCubeTexture?(l===void 0&&(l=new Mt(new te(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:Hr(bs.backgroundCube.uniforms),vertexShader:bs.backgroundCube.vertexShader,fragmentShader:bs.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(j1),l.material.toneMapped=Ce.getTransfer(m.colorSpace)!==Ge,(h!==m||u!==m.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new Mt(new nn(2,2),new qi({name:"BackgroundMaterial",uniforms:Hr(bs.background.uniforms),vertexShader:bs.background.vertexShader,fragmentShader:bs.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=Ce.getTransfer(m.colorSpace)!==Ge,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==e.toneMapping)&&(a.material.needsUpdate=!0,h=m,u=m.version,d=e.toneMapping),a.layers.enableAll(),w.unshift(a,a.geometry,a.material,0,0,null))}function x(w,E){w.getRGB(Lf,Lu(e)),n.buffers.color.setClear(Lf.r,Lf.g,Lf.b,E,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),c=E,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,x(o,c)},render:p,addToRenderList:g,dispose:_}}function ox(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function c(P,R,B,N,W){let V=!1,k=u(P,N,B,R);r!==k&&(r=k,l(r.object)),V=f(P,N,B,W),V&&p(P,N,B,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,m(P,R,B,N),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function a(){return e.createVertexArray()}function l(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function u(P,R,B,N){let W=N.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let k=P.isInstancedMesh===!0?P.id:0,U=V[k];U===void 0&&(U={},V[k]=U);let F=U[B.id];F===void 0&&(F={},U[B.id]=F);let H=F[W];return H===void 0&&(H=d(a()),F[W]=H),H}function d(P){let R=[],B=[],N=[];for(let W=0;W<n;W++)R[W]=0,B[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,R,B,N){let W=r.attributes,V=R.attributes,k=0,U=B.getAttributes();for(let F in U)if(U[F].location>=0){let j=W[F],J=V[F];if(J===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),j===void 0||j.attribute!==J||J&&j.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function p(P,R,B,N){let W={},V=R.attributes,k=0,U=B.getAttributes();for(let F in U)if(U[F].location>=0){let j=V[F];j===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(j=P.instanceColor));let J={};J.attribute=j,j&&j.data&&(J.data=j.data),W[F]=J,k++}r.attributes=W,r.attributesNum=k,r.index=N}function g(){let P=r.newAttributes;for(let R=0,B=P.length;R<B;R++)P[R]=0}function x(P){_(P,0)}function _(P,R){let B=r.newAttributes,N=r.enabledAttributes,W=r.attributeDivisors;B[P]=1,N[P]===0&&(e.enableVertexAttribArray(P),N[P]=1),W[P]!==R&&(e.vertexAttribDivisor(P,R),W[P]=R)}function w(){let P=r.newAttributes,R=r.enabledAttributes;for(let B=0,N=R.length;B<N;B++)R[B]!==P[B]&&(e.disableVertexAttribArray(B),R[B]=0)}function E(P,R,B,N,W,V,k){k===!0?e.vertexAttribIPointer(P,R,B,W,V):e.vertexAttribPointer(P,R,B,N,W,V)}function m(P,R,B,N){g();let W=N.attributes,V=B.getAttributes(),k=R.defaultAttributeValues;for(let U in V){let F=V[U];if(F.location>=0){let H=W[U];if(H===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),H!==void 0){let j=H.normalized,J=H.itemSize,q=t.get(H);if(q===void 0)continue;let K=q.buffer,T=q.type,z=q.bytesPerElement,C=T===e.INT||T===e.UNSIGNED_INT||H.gpuType===Yl;if(H.isInterleavedBufferAttribute){let L=H.data,Y=L.isInterleavedBuffer===!0?L.stride:L.itemSize,ut=H.offset;if(L.isInstancedInterleavedBuffer||L.isInstancedBufferAttribute){for(let rt=0;rt<F.locationSize;rt++)_(F.location+rt,L.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let rt=0;rt<F.locationSize;rt++)x(F.location+rt);e.bindBuffer(e.ARRAY_BUFFER,K);for(let rt=0;rt<F.locationSize;rt++)E(F.location+rt,J/F.locationSize,T,j,Y*z,(ut+J/F.locationSize*rt)*z,C)}else{if(H.isInstancedBufferAttribute){for(let L=0;L<F.locationSize;L++)_(F.location+L,H.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let L=0;L<F.locationSize;L++)x(F.location+L);e.bindBuffer(e.ARRAY_BUFFER,K);for(let L=0;L<F.locationSize;L++)E(F.location+L,J/F.locationSize,T,j,J*z,J/F.locationSize*L*z,C)}}else if(k!==void 0){let j=k[U];if(j!==void 0)switch(j.length){case 2:e.vertexAttrib2fv(F.location,j);break;case 3:e.vertexAttrib3fv(F.location,j);break;case 4:e.vertexAttrib4fv(F.location,j);break;default:e.vertexAttrib1fv(F.location,j)}}}}w()}function v(){A();for(let P in i){let R=i[P];for(let B in R){let N=R[B];for(let W in N){let V=N[W];for(let k in V)h(V[k].object),delete V[k];delete N[W]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let R=i[P.id];for(let B in R){let N=R[B];for(let W in N){let V=N[W];for(let k in V)h(V[k].object),delete V[k];delete N[W]}}delete i[P.id]}function y(P){for(let R in i){let B=i[R];for(let N in B){let W=B[N];if(W[P.id]===void 0)continue;let V=W[P.id];for(let k in V)h(V[k].object),delete V[k];delete W[P.id]}}}function M(P){for(let R in i){let B=i[R],N=P.isInstancedMesh===!0?P.id:0,W=B[N];if(W!==void 0){for(let V in W){let k=W[V];for(let U in k)h(k[U].object),delete k[U];delete W[V]}delete B[N],Object.keys(B).length===0&&delete i[R]}}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:A,resetDefaultState:b,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:g,enableAttribute:x,disableUnusedAttributes:w}}function ax(e,t,n){let i;function s(a){i=a}function r(a,l){e.drawArrays(i,a,l),n.update(l,i,1)}function o(a,l,h){h!==0&&(e.drawArraysInstanced(i,a,l,h),n.update(l,i,h))}function c(a,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,a,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function cx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==cs&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(y){let M=y===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==vi&&y!==ji&&!M&&i.convert(y)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function a(y){if(y==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",h=a(l);h!==l&&(ne("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),x=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),m=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:m,maxSamples:v,samples:S}}function lx(e){let t=this,n=null,i=0,s=!1,r=!1,o=new ss,c=new fe,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,_=e.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):l();else{let w=r?0:i,E=w*4,m=_.clippingState||null;a.value=m,m=h(p,d,E,f);for(let v=0;v!==E;++v)m[v]=n[v];_.clippingState=m,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=w}};function l(){a.value!==n&&(a.value=n,a.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=a.value,p!==!0||x===null){let _=f+g*4,w=d.matrixWorldInverse;c.getNormalMatrix(w),(x===null||x.length<_)&&(x=new Float32Array(_));for(let E=0,m=f;E!==g;++E,m+=4)o.copy(u[E]).applyMatrix4(w,c),o.normal.toArray(x,m),x[m+3]=o.constant}a.value=x,a.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function A1(e,t,n){return new ls(e,{minFilter:mi,generateMipmaps:t,type:as,colorSpace:Ea,depthBuffer:n})}function pc(e,t,n){return new qi({name:e,uniforms:t,vertexShader:xe.cube_vert,fragmentShader:n,side:qn,blending:Br,depthTest:!1,depthWrite:!1})}function mx(){return pc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Z1}u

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
	`)}function gx(){return pc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:J1}},`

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
	`)}function xx(){return pc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function C1(){return pc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function R1(){return pc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _x(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wl||f===Xl)if(t.has(d)){let p=t.get(d).texture;return c(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let g=new ls(p.height);return g.fromEquirectangularTexture(e,d),t.set(d,g),d.addEventListener("dispose",l),c(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Wl||f===Xl,g=f===kr||f===Vo;if(p||g){let x=n.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Nf(e)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),x.texture;if(x!==void 0)return x.texture;{let w=d.image;return p&&w&&w.height>0||g&&w&&a(w)?(i===null&&(i=new Nf(e)),x=p?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,n.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function c(d,f){return f===Wl?d.mapping=kr:f===Xl&&(d.mapping=Vo),d}function a(d){let f=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function u(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function yx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&va("WebGLRenderer: "+i+" extension not supported."),s}}}function vx(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function c(p){a(p.target)}function a(p){p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);p.removeEventListener("dispose",c),delete s[p.id],o.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function l(p,g){return s[g.id]!==void 0||(g.addEventListener("dispose",c),s[g.id]=new WeakRef(g),o.register(g,g.id,g),n.memory.geometries++),g}function h(p){let g=p.attributes;for(let x in g)t.update(g[x],e.ARRAY_BUFFER)}function u(p){let g=p.index,x=p.attributes.position,_=0;if(x===void 0)return;let w=g!==null?g.array.length:x.array.length/3-1,E=x.count>=65535?Na:Da,m=new E(Math.ceil(w/3)*6,1),v=m.array;if(g!==null){let y=g.array;_=g.version;for(let M=0,A=0;M<w;M+=3){let b=y[M+0],P=y[M+1],R=y[M+2];v[A++]=b,v[A++]=P,v[A++]=P,v[A++]=R,v[A++]=R,v[A++]=b}}else{_=x.version;for(let y=0,M=0;y<w;y+=3){let A=y+0,b=y+1,P=y+2;v[M++]=A,v[M++]=b,v[M++]=b,v[M++]=P,v[M++]=P,v[M++]=A}}m.version=_;let S=r.get(p);S&&t.remove(S),r.set(p,m)}function d(p){let g=r.get(p);if(g){let x=p.index;x!==null&&g.version<x.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let g=s[p].deref();g!==void 0&&a(g)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function Mx(e,t,n){let i;function s(u){i=u}let r,o;function c(u){r=u.type,o=u.bytesPerElement}function a(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function l(u,d,f){f!==0&&(e.drawElementsInstanced(i,d,r,u*o,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let g=0;for(let x=0;x<f;x++)g+=d[x];n.update(g,i,1)}this.setMode=s,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Sx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,c){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=c*(r/3);break;case e.LINES:n.lines+=c*(r/2);break;case e.LINE_STRIP:n.lines+=c*(r-1);break;case e.LINE_LOOP:n.lines+=c*r;break;case e.POINTS:n.points+=c*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function wx(e,t,n){let i=new WeakMap,s=new on;function r(o,c,a){let l=o.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(c);if(d===void 0||d.count!==u){let A=function(){y.dispose(),i.delete(c),c.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,g=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),g===!0&&(E=3);let m=c.attributes.position.count*E,v=1;m>t.maxTextureSize&&(v=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let S=new Float32Array(m*v*4*u),y=new Ra(S,m,v,u);y.type=ji,y.needsUpdate=!0;let M=E*4;for(let b=0;b<u;b++){let P=x[b],R=_[b],B=w[b],N=m*v*4*b;for(let W=0;W<P.count;W++){let V=W*M;f===!0&&(s.fromBufferAttribute(P,W),S[N+V+0]=s.x,S[N+V+1]=s.y,S[N+V+2]=s.z,S[N+V+3]=0),p===!0&&(s.fromBufferAttribute(R,W),S[N+V+4]=s.x,S[N+V+5]=s.y,S[N+V+6]=s.z,S[N+V+7]=0),g===!0&&(s.fromBufferAttribute(B,W),S[N+V+8]=s.x,S[N+V+9]=s.y,S[N+V+10]=s.z,S[N+V+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:y,size:new vt(m,v)},i.set(c,d),c.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let p=c.morphTargetsRelative?1:1-f;a.getUniforms().setValue(e,"morphTargetBaseInfluence",p),a.getUniforms().setValue(e,"morphTargetInfluences",l)}a.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),a.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function Tx(e,t,n,i,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==h&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function c(){r=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:c}}function Ex(e,t,n,i,s,r){let o=new Pi(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,h=new gn;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Mt(h,u),f=new Fr(-1,1,1,-1,0,1),p=null,g=null,x=!1,_,w=null,E=[],m=!1;this.setSize=function(v,S){o.setSize(v,S),c!==null&&c.setSize(v,S),a!==null&&a.setSize(v,S);for(let y=0;y<E.length;y++){let M=E[y];M.setSize&&M.setSize(v,S)}},this.setEffects=function(v){E=v,m=E.length>0&&E[0].isRenderPass===!0;let S=o.width,y=o.height;E.length>0&&c===null&&(c=new Pi(S,y,{type:as,depthBuffer:!1,stencilBuffer:!1}),a=new Pi(S,y,{type:as,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new Vs(S,y),r===!0&&(l.format=Ws,l.type=Gr)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<E.length;A++){let b=E[A];b.setSize&&b.setSize(S,y),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(l)}},this.begin=function(v,S){if(x||v.toneMapping===ws&&E.length===0)return!1;if(w=S,S!==null){let y=S.width,M=S.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return m===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=ws,!0},this.hasRenderPass=function(){return m},this.end=function(v,S){v.toneMapping=_,x=!0;let y=o,M=c;for(let A=0;A<E.length;A++){let b=E[A];b.enabled!==!1&&(b.render(v,M,y,S),b.needsSwap!==!1&&(y=M,M=M===c?a:c))}if(p!==v.outputColorSpace||g!==v.toneMapping){p=v.outputColorSpace,g=v.toneMapping,u.defines={},Ce.getTransfer(p)===Ge&&(u.defines.SRGB_TRANSFER="");let A=bx[g];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(w),v.render(d,f),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),h.dispose(),u.dispose()}}function Xo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=P1[s];if(r===void 0&&(r=new Float32Array(s),P1[s]=r),t!==0){i.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=n,e[o].toArray(r,c)}return r}function Rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Pn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ff(e,t){let n=I1[t];n===void 0&&(n=new Int32Array(t),I1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Ax(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Cx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rn(n,t))return;e.uniform2fv(this.addr,t),Pn(n,t)}}function Rx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Rn(n,t))return;e.uniform3fv(this.addr,t),Pn(n,t)}}function Px(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rn(n,t))return;e.uniform4fv(this.addr,t),Pn(n,t)}}function Ix(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pn(n,t)}else{if(Rn(n,i))return;N1.set(i),e.uniformMatrix2fv(this.addr,!1,N1),Pn(n,i)}}function Lx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pn(n,t)}else{if(Rn(n,i))return;D1.set(i),e.uniformMatrix3fv(this.addr,!1,D1),Pn(n,i)}}function Dx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pn(n,t)}else{if(Rn(n,i))return;L1.set(i),e.uniformMatrix4fv(this.addr,!1,L1),Pn(n,i)}}function Nx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ux(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rn(n,t))return;e.uniform2iv(this.addr,t),Pn(n,t)}}function Fx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Rn(n,t))return;e.uniform3iv(this.addr,t),Pn(n,t)}}function Ox(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rn(n,t))return;e.uniform4iv(this.addr,t),Pn(n,t)}}function Bx(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function zx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Rn(n,t))return;e.uniform2uiv(this.addr,t),Pn(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Rn(n,t))return;e.uniform3uiv(this.addr,t),Pn(n,t)}}function Gx(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Rn(n,t))return;e.uniform4uiv(this.addr,t),Pn(n,t)}}function Of(e){return e.version===0&&(e.compareFunction=bu,e.needsUpdate=!0),e}function Vx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=Of(K1):r=$1,n.setTexture2D(t||r,s)}function Hx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||ep,s)}function Wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Of(Q1):r=np,n.setTextureCube(t||r,s)}function Xx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||tp,s)}function qx(e){switch(e){case 5126:return Ax;case 35664:return Cx;case 35665:return Rx;case 35666:return Px;case 35674:return Ix;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Vx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}function Yx(e,t){e.uniform1fv(this.addr,t)}function jx(e,t){let n=Xo(t,this.size,2);e.uniform2fv(this.addr,n)}function Zx(e,t){let n=Xo(t,this.size,3);e.uniform3fv(this.addr,n)}function Jx(e,t){let n=Xo(t,this.size,4);e.uniform4fv(this.addr,n)}function $x(e,t){let n=Xo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Kx(e,t){let n=Xo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Qx(e,t){let n=Xo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t6(e,t){e.uniform1iv(this.addr,t)}function e6(e,t){e.uniform2iv(this.addr,t)}function n6(e,t){e.uniform3iv(this.addr,t)}function i6(e,t){e.uniform4iv(this.addr,t)}function s6(e,t){e.uniform1uiv(this.addr,t)}function r6(e,t){e.uniform2uiv(this.addr,t)}function o6(e,t){e.uniform3uiv(this.addr,t)}function a6(e,t){e.uniform4uiv(this.addr,t)}function c6(e,t,n){let i=this.cache,s=t.length,r=Ff(n,s);Rn(i,r)||(e.uniform1iv(this.addr,r),Pn(i,r));let o;this.type===e.SAMPLER_2D_SHADOW?o=Of(K1):o=$1;for(let c=0;c!==s;++c)n.setTexture2D(t[c]||o,r[c])}function l6(e,t,n){let i=this.cache,s=t.length,r=Ff(n,s);Rn(i,r)||(e.uniform1iv(this.addr,r),Pn(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||ep,r[o])}function f6(e,t,n){let i=this.cache,s=t.length,r=Ff(n,s);Rn(i,r)||(e.uniform1iv(this.addr,r),Pn(i,r));let o;this.type===e.SAMPLER_CUBE_SHADOW?o=Of(Q1):o=np;for(let c=0;c!==s;++c)n.setTextureCube(t[c]||o,r[c])}function h6(e,t,n){let i=this.cache,s=t.length,r=Ff(n,s);Rn(i,r)||(e.uniform1iv(this.addr,r),Pn(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||tp,r[o])}function u6(e){switch(e){case 5126:return Yx;case 35664:return jx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return Kx;case 35676:return Qx;case 5124:case 35670:return t6;case 35667:case 35671:return e6;case 35668:case 35672:return n6;case 35669:case 35673:return i6;case 5125:return s6;case 36294:return r6;case 36295:return o6;case 36296:return a6;case 35678:case 36198:case 36298:case 36306:case 35682:return c6;case 35679:case 36299:case 36307:return l6;case 35680:case 36300:case 36308:case 36293:return f6;case 36289:case 36303:case 36311:case 36292:return h6}}function U1(e,t){e.seq.push(t),e.map[t.id]=t}function d6(e,t,n){let i=e.name,s=i.length;for(Ou.lastIndex=0;;){let r=Ou.exec(i),o=Ou.lastIndex,c=r[1],a=r[2]==="]",l=r[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===s){U1(n,l===void 0?new zu(c,e,t):new ku(c,e,t));break}else{let u=n.map[c];u===void 0&&(u=new Gu(c),U1(n,u)),n=u}}}function F1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function g6(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let c=o+1;i.push(`${c===t?">":" "} ${c}: ${n[o]}`)}return i.join(`
`)}function x6(e){Ce._getMatrix(O1,Ce.workingColorSpace,e);let t=`mat3( ${O1.elements.map(n=>n.toFixed(4))} )`;switch(Ce.getTransfer(e)){case Aa:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function B1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+g6(e.getShaderSource(t),c)}else return r}function _6(e,t){let n=x6(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function v6(e,t){let n=y6[t];return n===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function M6(){Ce.getLuminanceCoefficients(Df);let e=Df.x.toFixed(4),t=Df.y.toFixed(4),n=Df.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S6(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dc).join(`
`)}function w6(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function T6(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,c=1;r.type===e.FLOAT_MAT2&&(c=2),r.type===e.FLOAT_MAT3&&(c=3),r.type===e.FLOAT_MAT4&&(c=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:c}}return n}function dc(e){return e!==""}function z1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function k1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Vu(e){return e.replace(b6,E6)}function E6(e,t){let n=xe[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vu(n)}function G1(e){return e.replace(A6,C6)}function C6(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function V1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function P6(e){return R6[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function L6(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":I6[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function N6(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":D6[e.combine]||"ENVMAP_BLENDING_NONE"}function U6(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,c=n.fragmentShader,a=P6(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=L6(n),u=N6(n),d=S6(n),f=w6(r),p=s.createProgram(),g,x,_=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(dc).join(`
`),g.length>0&&(g+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(dc).join(`
`),x.length>0&&(x+=`
`)):(g=[V1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+a:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dc).join(`
`),x=[V1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+a:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ws?"#define TONE_MAPPING":"",n.toneMapping!==ws?xe.tonemapping_pars_fragment:"",n.toneMapping!==ws?v6("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,_6("linearToOutputTexel",n.outputColorSpace),M6(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dc).join(`
`)),o=Vu(o),o=z1(o,n),o=k1(o,n),c=Vu(c),c=z1(c,n),c=k1(c,n),o=G1(o),c=G1(c),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,x=["#define varying in",n.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=_+g+o,E=_+x+c,m=F1(s,s.VERTEX_SHADER,w),v=F1(s,s.FRAGMENT_SHADER,E);s.attachShader(p,m),s.attachShader(p,v),n.index0AttributeName!==void 0?s.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(b){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(m)||"",B=s.getShaderInfoLog(v)||"",N=P.trim(),W=R.trim(),V=B.trim(),k=!0,U=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,p,m,v);else{let F=B1(s,m,"vertex"),H=B1(s,v,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+N+`
`+F+`
`+H)}else N!==""?ne("WebGLProgram: Program Info Log:",N):(W===""||V==="")&&(U=!1);U&&(b.diagnostics={runnable:k,programLog:N,vertexShader:{log:W,prefix:g},fragmentShader:{log:V,prefix:x}})}s.deleteShader(m),s.deleteShader(v),y=new Wo(s,p),M=T6(s,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(p,p6)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m6++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=m,this.fragmentShader=v,this}function O6(e){return e===dr||e===lc||e===fc}function B6(e,t,n,i,s,r){let o=new Pa,c=new Hu,a=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return a.add(y),y===0?"uv":`uv${y}`}function p(y,M,A,b,P,R){let B=b.fog,N=P.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||W,V),U=d[y.type],F=i.precision;y.precision!==null&&(F=i.getMaxPrecision(y.precision),F!==y.precision&&ne("WebGLProgram.getParameters:",y.precision,"not supported, using",F,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,j=H!==void 0?H.length:0,J=0;N.morphAttributes.position!==void 0&&(J=1),N.morphAttributes.normal!==void 0&&(J=2),N.morphAttributes.color!==void 0&&(J=3);let q,K,T,z;if(U){let Nt=bs[U];q=Nt.vertexShader,K=Nt.fragmentShader}else{q=y.vertexShader,K=y.fragmentShader;let Nt=c.getVertexShaderStage(y),We=c.getFragmentShaderStage(y);c.update(y,Nt,We),T=Nt.id,z=We.id}let C=e.getRenderTarget(),L=e.state.buffers.depth.getReversed(),Y=P.isInstancedMesh===!0,ut=P.isBatchedMesh===!0,rt=!!y.map,lt=!!y.matcap,Lt=!!k,it=Lt&&k.isPMREMTexture===!0,Q=!!y.aoMap,at=!!y.lightMap,xt=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,kt=!!y.displacementMap,Bt=!!y.emissiveMap,oe=!!y.metalnessMap,Xt=!!y.roughnessMap,jt=y.anisotropy>0,Z=y.clearcoat>0,ze=y.diffuseRoughness>0,Se=y.dispersion>0,qe=y.retroreflectivity>0,Rt=y.iridescence>0,mn=y.sheen>0,ee=y.transmission>0,ae=jt&&!!y.anisotropyMap,O=Z&&!!y.clearcoatMap,I=Z&&!!y.clearcoatNormalMap,et=Z&&!!y.clearcoatRoughnessMap,yt=ze&&!!y.diffuseRoughnessMap,gt=Rt&&!!y.iridescenceMap,Tt=Rt&&!!y.iridescenceThicknessMap,Pt=mn&&!!y.sheenColorMap,ht=mn&&!!y.sheenRoughnessMap,dt=!!y.specularMap,Et=!!y.specularColorMap,X=!!y.specularIntensityMap,pt=ee&&!!y.transmissionMap,ft=ee&&!!y.thicknessMap,At=!!y.gradientMap,wt=!!y.alphaMap,bt=y.alphaTest>0,qt=!!y.alphaHash,ge=!!y.extensions,St=ws;y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(St=e.toneMapping);let Qt=it?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,me={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:q,fragmentShader:K,defines:y.defines,customVertexShaderID:T,customFragmentShaderID:z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:F,batching:ut,batchingColor:ut&&P._colorsTexture!==null,instancing:Y,instancingColor:Y&&P.instanceColor!==null,instancingMorph:Y&&P.morphTexture!==null,outputColorSpace:C===null?e.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:rt,matcap:lt,envMap:Lt,envMapMode:Lt&&k.mapping,envMapPMREM:it,envMapMaxLod:it?Qt.length-1:null,envMapSize:it?Qt[0].width:null,aoMap:Q,lightMap:at,bumpMap:xt,normalMap:_t,displacementMap:kt,emissiveMap:Bt,normalMapObjectSpace:_t&&y.normalMapType===s1,normalMapTangentSpace:_t&&y.normalMapType===hc,packedNormalMap:_t&&y.normalMapType===hc&&O6(y.normalMap.format),metalnessMap:oe,roughnessMap:Xt,anisotropy:jt,anisotropyMap:ae,clearcoat:Z,clearcoatMap:O,clearcoatNormalMap:I,clearcoatRoughnessMap:et,diffuseRoughness:ze,diffuseRoughnessMap:yt,dispersion:Se,retroreflection:qe,iridescence:Rt,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:mn,sheenColorMap:Pt,sheenRoughnessMap:ht,specularMap:dt,specularColorMap:Et,specularIntensityMap:X,transmission:ee,transmissionMap:pt,thicknessMap:ft,gradientMap:At,opaque:y.transparent===!1&&y.blending===Go&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:qt,combine:y.combine,mapUv:rt&&f(y.map.channel),aoMapUv:Q&&f(y.aoMap.channel),lightMapUv:at&&f(y.lightMap.channel),bumpMapUv:xt&&f(y.bumpMap.channel),normalMapUv:_t&&f(y.normalMap.channel),displacementMapUv:kt&&f(y.displacementMap.channel),emissiveMapUv:Bt&&f(y.emissiveMap.channel),metalnessMapUv:oe&&f(y.metalnessMap.channel),roughnessMapUv:Xt&&f(y.roughnessMap.channel),anisotropyMapUv:ae&&f(y.anisotropyMap.channel),clearcoatMapUv:O&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ht&&f(y.sheenRoughnessMap.channel),specularMapUv:dt&&f(y.specularMap.channel),specularColorMapUv:Et&&f(y.specularColorMap.channel),specularIntensityMapUv:X&&f(y.specularIntensityMap.channel),transmissionMapUv:pt&&f(y.transmissionMap.channel),thicknessMapUv:ft&&f(y.thicknessMap.channel),alphaMapUv:wt&&f(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_t||jt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(rt||wt),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:L,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:J,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:R.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:St,decodeVideoTexture:rt&&y.map.isVideoTexture===!0&&Ce.getTransfer(y.map.colorSpace)===Ge,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(y.emissiveMap.colorSpace)===Ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ri,flipSided:y.side===qn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ge&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&y.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=a.has(1),me.vertexUv2s=a.has(2),me.vertexUv3s=a.has(3),a.clear(),me}function g(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(x(M,y),_(M,y),M.push(e.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function x(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function _(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function w(y){let M=d[y.type],A;if(M){let b=bs[M];A=w1.clone(b.uniforms)}else A=y.uniforms;return A}function E(y,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new U6(e,M,y,s),l.push(A),h.set(M,A)),A}function m(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function v(y){c.remove(y)}function S(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:w,acquireProgram:E,releaseProgram:m,releaseShaderCache:v,programs:l,dispose:S}}function z6(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let c=e.get(o);return c===void 0&&(c={},e.set(o,c)),c}function i(o){e.delete(o)}function s(o,c,a){e.get(o)[c]=a}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function k6(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function H1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function W1(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function c(d,f,p,g,x,_){let w=e[t];return w===void 0?(w={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:x,group:_},e[t]=w):(w.id=d.id,w.object=d,w.geometry=f,w.material=p,w.materialVariant=o(d),w.groupOrder=g,w.renderOrder=d.renderOrder,w.z=x,w.group=_),t++,w}function a(d,f,p,g,x,_,w){w.reversedDepth===!0&&(x=-x);let E=c(d,f,p,g,x,_);p.transmission>0?i.push(E):p.transparent===!0?s.push(E):n.push(E)}function l(d,f,p,g,x,_){let w=c(d,f,p,g,x,_);p.transmission>0?i.unshift(w):p.transparent===!0?s.unshift(w):n.unshift(w)}function h(d,f){n.length>1&&n.sort(d||k6),i.length>1&&i.sort(f||H1),s.length>1&&s.sort(f||H1)}function u(){for(let d=t,f=e.length;d<f;d++){let p=e[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:h}}function G6(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new W1,e.set(i,[o])):s>=r.length?(o=new W1,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function V6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new $t};break;case"SpotLight":n={position:new G,direction:new G,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new $t,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":n={color:new $t,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function H6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function X6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function q6(e){let t=new V6,n=H6(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new G);let s=new G,r=new le,o=new le;function c(l){let h=0,u=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,p=0,g=0,x=0,_=0,w=0,E=0,m=0,v=0,S=0,y=0,M=0,A=0,b=0;l.sort(X6);for(let R=0,B=l.length;R<B;R++){let N=l[R],W=N.color,V=N.intensity,k=N.distance,U=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===dr?U=N.shadow.map.texture:U=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=W.r*V,u+=W.g*V,d+=W.b*V;else if(N.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(N.sh.coefficients[F],V);b++}else if(N.isSunLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,j=n.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=U;let J=H.getViewportCount();for(let q=0;q<J;q++)i.sunShadowMatrix[g+q]=H.getMatrix(q),i.sunShadowCascade[g+q]=H._cascadeData[q];g+=J,p++}i.sun[f]=F,f++}else if(N.isDirectionalLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,j=n.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[x]=j,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=N.shadow.matrix,v++}i.directional[x]=F,x++}else if(N.isSpotLight){let F=t.get(N);F.position.setFromMatrixPosition(N.matrixWorld),F.color.copy(W).multiplyScalar(V),F.distance=k,F.coneCos=Math.cos(N.angle),F.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),F.decay=N.decay,i.spot[w]=F;let H=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,H.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[w]=H.matrix,N.castShadow){let j=n.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[w]=j,i.spotShadowMap[w]=U,y++}w++}else if(N.isRectAreaLight){let F=t.get(N);F.color.copy(W).multiplyScalar(V),F.halfWidth.set(N.width*.5,0,0),F.halfHeight.set(0,N.height*.5,0),i.rectArea[E]=F,E++}else if(N.isPointLight){let F=t.get(N);if(F.color.copy(N.color).multiplyScalar(N.intensity),F.distance=N.distance,F.decay=N.decay,N.castShadow){let H=N.shadow,j=n.get(N);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=U,i.pointShadowMatrix[_]=N.shadow.matrix,S++}i.point[_]=F,_++}else if(N.isHemisphereLight){let F=t.get(N);F.skyColor.copy(N.color).multiplyScalar(V),F.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[m]=F,m++}}E>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==x||P.pointLength!==_||P.spotLength!==w||P.rectAreaLength!==E||P.hemiLength!==m||P.numSunShadows!==p||P.numDirectionalShadows!==v||P.numPointShadows!==S||P.numSpotShadows!==y||P.numSpotMaps!==M||P.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=x,i.spot.length=w,i.rectArea.length=E,i.point.length=_,i.hemi.length=m,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=b,P.sunLength=f,P.directionalLength=x,P.pointLength=_,P.spotLength=w,P.rectAreaLength=E,P.hemiLength=m,P.numSunShadows=p,P.numDirectionalShadows=v,P.numPointShadows=S,P.numSpotShadows=y,P.numSpotMaps=M,P.numLightProbes=b,i.version=W6++)}function a(l,h){let u=0,d=0,f=0,p=0,g=0,x=0,_=h.matrixWorldInverse;for(let w=0,E=l.length;w<E;w++){let m=l[w];if(m.isSunLight){let v=i.sun[u];v.direction.setFromMatrixPosition(m.matrixWorld),v.direction.transformDirection(_),u++}else if(m.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),d++}else if(m.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),p++}else if(m.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(_),o.identity(),r.copy(m.matrixWorld),r.premultiply(_),o.extractRotation(r),v.halfWidth.set(m.width*.5,0,0),v.halfHeight.set(0,m.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(m.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(_),f++}else if(m.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(m.matrixWorld),v.direction.transformDirection(_),x++}}}return{setup:c,setupView:a,state:i}}function X1(e){let t=new q6(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):n.push(u)}function c(u){i.push(u)}function a(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Y6(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),c;return o===void 0?(c=new X1(e),t.set(s,[c])):r>=o.length?(c=new X1(e),o.push(c)):c=o[r],c}function i(){t=new WeakMap}return{get:n,dispose:i}}function K6(e,t,n){let i=new cr,s=new vt,r=new vt,o=new on,c=new Pl,a=new Il,l={},h=n.maxTextureSize,u={[ur]:qn,[qn]:ur,[ri]:ri},d=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:j6,fragmentShader:Z6}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new gn;p.setAttribute("position",new rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Mt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let _=this.type;this.render=function(S,y,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===U0&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let A=e.getRenderTarget(),b=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Br),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let B=_!==this.type;B&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=S.length;N<W;N++){let V=S[N],k=V.shadow;if(k===void 0){ne("WebGLShadowMap:",V,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let U=k.getFrameExtents();s.multiply(U),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/U.x),s.x=r.x*U.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/U.y),s.y=r.y*U.y,k.mapSize.y=r.y));let F=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=F,k.map===null||B===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ko){if(V.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Pi(s.x,s.y,{format:dr,type:as,minFilter:di,magFilter:di,generateMipmaps:!1}),k.map.texture.name=V.name+".shadowMap",k.map.depthTexture=new Vs(s.x,s.y,ji),k.map.depthTexture.name=V.name+".shadowMapDepth",k.map.depthTexture.format=ks,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn}else V.isPointLight?(k.map=new ls(s.x),k.map.depthTexture=new Ba(s.x,os)):(k.map=new Pi(s.x,s.y),k.map.depthTexture=new Vs(s.x,s.y,os)),k.map.depthTexture.name=V.name+".shadowMap",k.map.depthTexture.format=ks,this.type===Or?(k.map.depthTexture.compareFunction=F?Tu:wu,k.map.depthTexture.minFilter=di,k.map.depthTexture.magFilter=di):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let H=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();V.isPointLight!==!0&&k.updateMatrices(V,M);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let J=0;J<H;J++){let q=k.getCamera(J);if(V.isPointLight){let K=k.camera,T=k.matrix,z=V.distance||K.far;z!==K.far&&(K.far=z,K.updateProjectionMatrix()),uc.setFromMatrixPosition(V.matrixWorld),K.position.copy(uc),Bu.copy(K.position),Bu.add(J6[J]),K.up.copy($6[J]),K.lookAt(Bu),K.updateMatrixWorld(),T.makeTranslation(-uc.x,-uc.y,-uc.z),q1.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(q1,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,J),e.clear();else{J===0&&(e.setRenderTarget(k.map),e.clear());let K=k.getViewport(J);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(o)}i=k.getFrustum(J),m(y,M,q,V,j,this.type)}k.isPointLightShadow!==!0&&this.type===ko&&w(k,M),k.needsUpdate=!1}_=this.type,x.needsUpdate=!1,e.setRenderTarget(A,b,P)};function w(S,y){let M=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pi(s.x,s.y,{format:dr,type:as}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(y,null,M,d,g,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(y,null,M,f,g,null)}function E(S,y,M,A){let b=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)b=P;else if(b=M.isPointLight===!0?a:c,e.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let R=b.uuid,B=y.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let W=N[B];W===void 0&&(W=b.clone(),N[B]=W,y.addEventListener("dispose",v)),b=W}if(b.visible=y.visible,b.wireframe=y.wireframe,A===ko?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:u[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=e.properties.get(b);R.light=M}return b}function m(S,y,M,A,b,P){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===ko)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let N=t.update(S),W=S.material;if(Array.isArray(W)){let V=N.groups;for(let k=0,U=V.length;k<U;k++){let F=V[k],H=W[F.materialIndex];if(H&&H.visible){let j=E(S,H,A,P);S.onBeforeShadow(e,S,y,M,N,j,F),e.renderBufferDirect(M,null,N,j,S,F),S.onAfterShadow(e,S,y,M,N,j,F)}}}else if(W.visible){let V=E(S,W,A,P);S.onBeforeShadow(e,S,y,M,N,V,null),e.renderBufferDirect(M,null,N,V,S,null),S.onAfterShadow(e,S,y,M,N,V,null)}}let B=S.children;for(let N=0,W=B.length;N<W;N++)m(B[N],y,M,A,b,P)}function v(S){S.target.removeEventListener("dispose",v);for(let M in l){let A=l[M],b=S.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function Q6(e,t){function n(){let X=!1,pt=new on,ft=null,At=new on(0,0,0,0);return{setMask:function(wt){ft!==wt&&!X&&(e.colorMask(wt,wt,wt,wt),ft=wt)},setLocked:function(wt){X=wt},setClear:function(wt,bt,qt,ge,St){St===!0&&(wt*=ge,bt*=ge,qt*=ge),pt.set(wt,bt,qt,ge),At.equals(pt)===!1&&(e.clearColor(wt,bt,qt,ge),At.copy(pt))},reset:function(){X=!1,ft=null,At.set(-1,0,0,0)}}}function i(){let X=!1,pt=!1,ft=null,At=null,wt=null;return{setReversed:function(bt){if(pt!==bt){let qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),pt=bt;let ge=wt;wt=null,this.setClear(ge)}},getReversed:function(){return pt},setTest:function(bt){bt?L(e.DEPTH_TEST):Y(e.DEPTH_TEST)},setMask:function(bt){ft!==bt&&!X&&(e.depthMask(bt),ft=bt)},setFunc:function(bt){if(pt&&(bt=m1[bt]),At!==bt){switch(bt){case hl:e.depthFunc(e.NEVER);break;case ul:e.depthFunc(e.ALWAYS);break;case dl:e.depthFunc(e.LESS);break;case Ao:e.depthFunc(e.LEQUAL);break;case pl:e.depthFunc(e.EQUAL);break;case ml:e.depthFunc(e.GEQUAL);break;case gl:e.depthFunc(e.GREATER);break;case xl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}At=bt}},setLocked:function(bt){X=bt},setClear:function(bt){wt!==bt&&(wt=bt,pt&&(bt=1-bt),e.clearDepth(bt))},reset:function(){X=!1,ft=null,At=null,wt=null,pt=!1}}}function s(){let X=!1,pt=null,ft=null,At=null,wt=null,bt=null,qt=null,ge=null,St=null;return{setTest:function(Qt){X||(Qt?L(e.STENCIL_TEST):Y(e.STENCIL_TEST))},setMask:function(Qt){pt!==Qt&&!X&&(e.stencilMask(Qt),pt=Qt)},setFunc:function(Qt,me,Nt){(ft!==Qt||At!==me||wt!==Nt)&&(e.stencilFunc(Qt,me,Nt),ft=Qt,At=me,wt=Nt)},setOp:function(Qt,me,Nt){(bt!==Qt||qt!==me||ge!==Nt)&&(e.stencilOp(Qt,me,Nt),bt=Qt,qt=me,ge=Nt)},setLocked:function(Qt){X=Qt},setClear:function(Qt){St!==Qt&&(e.clearStencil(Qt),St=Qt)},reset:function(){X=!1,pt=null,ft=null,At=null,wt=null,bt=null,qt=null,ge=null,St=null}}}let r=new n,o=new i,c=new s,a={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],g=null,x=!1,_=null,w=null,E=null,m=null,v=null,S=null,y=null,M=new $t(0,0,0),A=0,b=!1,P=null,R=null,B=null,N=null,W=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,U=0,F=e.getParameter(e.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),k=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),k=U>=2);let H=null,j={},J=e.getParameter(e.SCISSOR_BOX),q=e.getParameter(e.VIEWPORT),K=new on().fromArray(J),T=new on().fromArray(q);function z(X,pt,ft,At){let wt=new Uint8Array(4),bt=e.createTexture();e.bindTexture(X,bt),e.texParameteri(X,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(X,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let qt=0;qt<ft;qt++)X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?e.texImage3D(pt,0,e.RGBA,1,1,At,0,e.RGBA,e.UNSIGNED_BYTE,wt):e.texImage2D(pt+qt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,wt);return bt}let C={};C[e.TEXTURE_2D]=z(e.TEXTURE_2D,e.TEXTURE_2D,1),C[e.TEXTURE_CUBE_MAP]=z(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[e.TEXTURE_2D_ARRAY]=z(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),C[e.TEXTURE_3D]=z(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),L(e.DEPTH_TEST),o.setFunc(Ao),xt(!1),_t(iu),L(e.CULL_FACE),Q(Br);function L(X){h[X]!==!0&&(e.enable(X),h[X]=!0)}function Y(X){h[X]!==!1&&(e.disable(X),h[X]=!1)}function ut(X,pt){return d[X]!==pt?(e.bindFramebuffer(X,pt),d[X]=pt,X===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=pt),X===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=pt),!0):!1}function rt(X,pt){let ft=p,At=!1;if(X){ft=f.get(pt),ft===void 0&&(ft=[],f.set(pt,ft));let wt=X.textures;if(ft.length!==wt.length||ft[0]!==e.COLOR_ATTACHMENT0){for(let bt=0,qt=wt.length;bt<qt;bt++)ft[bt]=e.COLOR_ATTACHMENT0+bt;ft.length=wt.length,At=!0}}else ft[0]!==e.BACK&&(ft[0]=e.BACK,At=!0);At&&e.drawBuffers(ft)}function lt(X){return g!==X?(e.useProgram(X),g=X,!0):!1}let Lt={[zr]:e.FUNC_ADD,[O0]:e.FUNC_SUBTRACT,[B0]:e.FUNC_REVERSE_SUBTRACT};Lt[z0]=e.MIN,Lt[k0]=e.MAX;let it={[G0]:e.ZERO,[V0]:e.ONE,[H0]:e.SRC_COLOR,[au]:e.SRC_ALPHA,[Z0]:e.SRC_ALPHA_SATURATE,[Y0]:e.DST_COLOR,[X0]:e.DST_ALPHA,[W0]:e.ONE_MINUS_SRC_COLOR,[cu]:e.ONE_MINUS_SRC_ALPHA,[j0]:e.ONE_MINUS_DST_COLOR,[q0]:e.ONE_MINUS_DST_ALPHA,[J0]:e.CONSTANT_COLOR,[$0]:e.ONE_MINUS_CONSTANT_COLOR,[K0]:e.CONSTANT_ALPHA,[Q0]:e.ONE_MINUS_CONSTANT_ALPHA};function Q(X,pt,ft,At,wt,bt,qt,ge,St,Qt){if(X===Br){x===!0&&(Y(e.BLEND),x=!1);return}if(x===!1&&(L(e.BLEND),x=!0),X!==F0){if(X!==_||Qt!==b){if((w!==zr||v!==zr)&&(e.blendEquation(e.FUNC_ADD),w=zr,v=zr),Qt)switch(X){case Go:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case su:e.blendFunc(e.ONE,e.ONE);break;case ru:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ou:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:re("WebGLState: Invalid blending: ",X);break}else switch(X){case Go:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case su:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ru:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",X);break}E=null,m=null,S=null,y=null,M.set(0,0,0),A=0,_=X,b=Qt}return}wt=wt||pt,bt=bt||ft,qt=qt||At,(pt!==w||wt!==v)&&(e.blendEquationSeparate(Lt[pt],Lt[wt]),w=pt,v=wt),(ft!==E||At!==m||bt!==S||qt!==y)&&(e.blendFuncSeparate(it[ft],it[At],it[bt],it[qt]),E=ft,m=At,S=bt,y=qt),(ge.equals(M)===!1||St!==A)&&(e.blendColor(ge.r,ge.g,ge.b,St),M.copy(ge),A=St),_=X,b=!1}function at(X,pt){X.side===ri?Y(e.CULL_FACE):L(e.CULL_FACE);let ft=X.side===qn;pt&&(ft=!ft),xt(ft),X.blending===Go&&X.transparent===!1?Q(Br):Q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let At=X.stencilWrite;c.setTest(At),At&&(c.setMask(X.stencilWriteMask),c.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),c.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Bt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):Y(e.SAMPLE_ALPHA_TO_COVERAGE)}function xt(X){P!==X&&(X?e.frontFace(e.CW):e.frontFace(e.CCW),P=X)}function _t(X){X!==D0?(L(e.CULL_FACE),X!==R&&(X===iu?e.cullFace(e.BACK):X===N0?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Y(e.CULL_FACE),R=X}function kt(X){X!==B&&(k&&e.lineWidth(X),B=X)}function Bt(X,pt,ft){X?(L(e.POLYGON_OFFSET_FILL),(N!==pt||W!==ft)&&(N=pt,W=ft,o.getReversed()&&(pt=-pt,ft=-ft),e.polygonOffset(pt,ft))):Y(e.POLYGON_OFFSET_FILL)}function oe(X){X?L(e.SCISSOR_TEST):Y(e.SCISSOR_TEST)}function Xt(X){X===void 0&&(X=e.TEXTURE0+V-1),H!==X&&(e.activeTexture(X),H=X)}function jt(X,pt,ft){ft===void 0&&(H===null?ft=e.TEXTURE0+V-1:ft=H);let At=j[ft];At===void 0&&(At={type:void 0,texture:void 0},j[ft]=At),(At.type!==X||At.texture!==pt)&&(H!==ft&&(e.activeTexture(ft),H=ft),e.bindTexture(X,pt||C[X]),At.type=X,At.texture=pt)}function Z(){let X=j[H];X!==void 0&&X.type!==void 0&&(e.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ze(){try{e.compressedTexImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function qe(){try{e.texSubImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function Rt(){try{e.texSubImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function mn(){try{e.compressedTexSubImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function ee(){try{e.compressedTexSubImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function ae(){try{e.texStorage2D(...arguments)}catch(X){re("WebGLState:",X)}}function O(){try{e.texStorage3D(...arguments)}catch(X){re("WebGLState:",X)}}function I(){try{e.texImage2D(...arguments)}catch(X){re("WebGLState:",X)}}function et(){try{e.texImage3D(...arguments)}catch(X){re("WebGLState:",X)}}function yt(X){return u[X]!==void 0?u[X]:e.getParameter(X)}function gt(X,pt){u[X]!==pt&&(e.pixelStorei(X,pt),u[X]=pt)}function Tt(X){K.equals(X)===!1&&(e.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Pt(X){T.equals(X)===!1&&(e.viewport(X.x,X.y,X.z,X.w),T.copy(X))}function ht(X,pt){let ft=l.get(pt);ft===void 0&&(ft=new WeakMap,l.set(pt,ft));let At=ft.get(X);At===void 0&&(At=e.getUniformBlockIndex(pt,X.name),e.uniformBlockBinding(pt,At,At),ft.set(X,At))}function dt(X,pt,ft){let wt=l.get(pt).get(X);a[wt]!==ft&&(e.bindBufferBase(e.UNIFORM_BUFFER,wt,ft),a[wt]=ft)}function Et(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,j={},d={},a={},f=new WeakMap,p=[],g=null,x=!1,_=null,w=null,E=null,m=null,v=null,S=null,y=null,M=new $t(0,0,0),A=0,b=!1,P=null,R=null,B=null,N=null,W=null,K.set(0,0,e.canvas.width,e.canvas.height),T.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:L,disable:Y,bindFramebuffer:ut,drawBuffers:rt,useProgram:lt,setBlending:Q,setMaterial:at,setFlipSided:xt,setCullFace:_t,setLineWidth:kt,setPolygonOffset:Bt,setScissorTest:oe,activeTexture:Xt,bindTexture:jt,unbindTexture:Z,compressedTexImage2D:ze,compressedTexImage3D:Se,texImage2D:I,texImage3D:et,pixelStorei:gt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:dt,texStorage2D:ae,texStorage3D:O,texSubImage2D:qe,texSubImage3D:Rt,compressedTexSubImage2D:mn,compressedTexSubImage3D:ee,scissor:Tt,viewport:Pt,reset:Et}}function t_(e,t,n,i,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,g=new FinalizationRegistry(O=>p.delete(O)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,I){return x?new OffscreenCanvas(O,I):Ca("canvas")}function w(O,I,et){let yt=1,gt=ae(O);if((gt.width>et||gt.height>et)&&(yt=et/Math.max(gt.width,gt.height)),yt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Tt=Math.floor(yt*gt.width),Pt=Math.floor(yt*gt.height);d===void 0&&(d=_(Tt,Pt));let ht=I?_(Tt,Pt):d;return ht.width=Tt,ht.height=Pt,ht.getContext("2d").drawImage(O,0,0,Tt,Pt),ne("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+Tt+"x"+Pt+")."),ht}else return"data"in O&&ne("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function E(O){return O.generateMipmaps}function m(O){e.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?e.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(O,I,et,yt,gt,Tt=!1){if(O!==null){if(e[O]!==void 0)return e[O];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Pt;yt&&(Pt=t.get("EXT_texture_norm16"),Pt||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=I;if(I===e.RED&&(et===e.FLOAT&&(ht=e.R32F),et===e.HALF_FLOAT&&(ht=e.R16F),et===e.UNSIGNED_BYTE&&(ht=e.R8),et===e.UNSIGNED_SHORT&&Pt&&(ht=Pt.R16_EXT),et===e.SHORT&&Pt&&(ht=Pt.R16_SNORM_EXT)),I===e.RED_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.R8UI),et===e.UNSIGNED_SHORT&&(ht=e.R16UI),et===e.UNSIGNED_INT&&(ht=e.R32UI),et===e.BYTE&&(ht=e.R8I),et===e.SHORT&&(ht=e.R16I),et===e.INT&&(ht=e.R32I)),I===e.RG&&(et===e.FLOAT&&(ht=e.RG32F),et===e.HALF_FLOAT&&(ht=e.RG16F),et===e.UNSIGNED_BYTE&&(ht=e.RG8),et===e.UNSIGNED_SHORT&&Pt&&(ht=Pt.RG16_EXT),et===e.SHORT&&Pt&&(ht=Pt.RG16_SNORM_EXT)),I===e.RG_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RG8UI),et===e.UNSIGNED_SHORT&&(ht=e.RG16UI),et===e.UNSIGNED_INT&&(ht=e.RG32UI),et===e.BYTE&&(ht=e.RG8I),et===e.SHORT&&(ht=e.RG16I),et===e.INT&&(ht=e.RG32I)),I===e.RGB_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGB8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGB16UI),et===e.UNSIGNED_INT&&(ht=e.RGB32UI),et===e.BYTE&&(ht=e.RGB8I),et===e.SHORT&&(ht=e.RGB16I),et===e.INT&&(ht=e.RGB32I)),I===e.RGBA_INTEGER&&(et===e.UNSIGNED_BYTE&&(ht=e.RGBA8UI),et===e.UNSIGNED_SHORT&&(ht=e.RGBA16UI),et===e.UNSIGNED_INT&&(ht=e.RGBA32UI),et===e.BYTE&&(ht=e.RGBA8I),et===e.SHORT&&(ht=e.RGBA16I),et===e.INT&&(ht=e.RGBA32I)),I===e.RGB&&(et===e.UNSIGNED_SHORT&&Pt&&(ht=Pt.RGB16_EXT),et===e.SHORT&&Pt&&(ht=Pt.RGB16_SNORM_EXT),et===e.UNSIGNED_INT_5_9_9_9_REV&&(ht=e.RGB9_E5),et===e.UNSIGNED_INT_10F_11F_11F_REV&&(ht=e.R11F_G11F_B10F)),I===e.RGBA){let dt=Tt?Aa:Ce.getTransfer(gt);et===e.FLOAT&&(ht=e.RGBA32F),et===e.HALF_FLOAT&&(ht=e.RGBA16F),et===e.UNSIGNED_BYTE&&(ht=dt===Ge?e.SRGB8_ALPHA8:e.RGBA8),et===e.UNSIGNED_SHORT&&Pt&&(ht=Pt.RGBA16_EXT),et===e.SHORT&&Pt&&(ht=Pt.RGBA16_SNORM_EXT),et===e.UNSIGNED_SHORT_4_4_4_4&&(ht=e.RGBA4),et===e.UNSIGNED_SHORT_5_5_5_1&&(ht=e.RGB5_A1)}return(ht===e.R16F||ht===e.R32F||ht===e.RG16F||ht===e.RG32F||ht===e.RGBA16F||ht===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function y(O,I){let et;return O?I===null||I===os||I===Gr?et=e.DEPTH24_STENCIL8:I===ji?et=e.DEPTH32F_STENCIL8:I===Ho&&(et=e.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===os||I===Gr?et=e.DEPTH_COMPONENT24:I===ji?et=e.DEPTH_COMPONENT32F:I===Ho&&(et=e.DEPTH_COMPONENT16),et}function M(O,I){return E(O)===!0||O.isFramebufferTexture&&O.minFilter!==Bn&&O.minFilter!==di?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function A(O){let I=new WeakRef(O);i.get(O).__ref=I,p.add(I),g.register(O,I,I)}function b(O){let I=i.get(O).__ref;I!==void 0&&(p.delete(I),g.unregister(I))}function P(O){B(O.target)}function R(O){N(O.target)}function B(O){O.removeEventListener("dispose",P),b(O),V(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&u.delete(O)}function N(O){O.removeEventListener("dispose",R),b(O),U(O)}function W(){for(let O of p){let I=O.deref();I!==void 0&&(I.isRenderTarget===!0?N(I):B(I))}p.clear(),u.clear()}function V(O){let I=i.get(O);if(I.__webglInit===void 0)return;let et=O.source,yt=f.get(et);if(yt){let gt=yt[I.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(O),Object.keys(yt).length===0&&f.delete(et)}i.remove(O)}function k(O){let I=i.get(O);e.deleteTexture(I.__webglTexture);let et=O.source,yt=f.get(et);delete yt[I.__cacheKey],o.memory.textures--}function U(O){let I=i.get(O);I.__depthDisposeCallback&&I.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&B(et),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(I.__webglFramebuffer[gt]))for(let Tt=0;Tt<I.__webglFramebuffer[gt].length;Tt++)e.deleteFramebuffer(I.__webglFramebuffer[gt][Tt]);else e.deleteFramebuffer(I.__webglFramebuffer[gt]);I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer[gt])}else{if(Array.isArray(I.__webglFramebuffer))for(let gt=0;gt<I.__webglFramebuffer.length;gt++)e.deleteFramebuffer(I.__webglFramebuffer[gt]);else e.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&e.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let gt=0;gt<I.__webglColorRenderbuffer.length;gt++)I.__webglColorRenderbuffer[gt]&&e.deleteRenderbuffer(I.__webglColorRenderbuffer[gt]);I.__webglDepthRenderbuffer&&e.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let yt=O.textures;for(let gt=0,Tt=yt.length;gt<Tt;gt++){let Pt=i.get(yt[gt]);Pt.__webglTexture&&(e.deleteTexture(Pt.__webglTexture),o.memory.textures--),i.remove(yt[gt])}i.remove(O)}let F=0;function H(){F=0}function j(){return F}function J(O){F=O}function q(){let O=F;return O>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,O}function K(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.mipmapsAutoUpdate),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function T(O,I){let et=i.get(O);if(O.isVideoTexture&&mn(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let yt=O.image;if(yt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{at(et,O,I);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,et.__webglTexture,e.TEXTURE0+I)}function z(O,I){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){at(et,O,I);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,et.__webglTexture,e.TEXTURE0+I)}function C(O,I){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){at(et,O,I);return}n.bindTexture(e.TEXTURE_3D,et.__webglTexture,e.TEXTURE0+I)}function L(O,I){let et=i.get(O);if(O.version>0&&et.__version!==O.version){xt(et,O,I);return}n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture,e.TEXTURE0+I)}let Y={[or]:e.REPEAT,[xs]:e.CLAMP_TO_EDGE,[_l]:e.MIRRORED_REPEAT},ut={[Bn]:e.NEAREST,[n1]:e.NEAREST_MIPMAP_NEAREST,[sc]:e.NEAREST_MIPMAP_LINEAR,[di]:e.LINEAR,[ql]:e.LINEAR_MIPMAP_NEAREST,[mi]:e.LINEAR_MIPMAP_LINEAR},rt={[o1]:e.NEVER,[bu]:e.ALWAYS,[a1]:e.LESS,[wu]:e.LEQUAL,[c1]:e.EQUAL,[Tu]:e.GEQUAL,[l1]:e.GREATER,[f1]:e.NOTEQUAL};function lt(O,I){if(I.type===ji&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===di||I.magFilter===ql||I.magFilter===sc||I.magFilter===mi||I.minFilter===di||I.minFilter===ql||I.minFilter===sc||I.minFilter===mi)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(O,e.TEXTURE_WRAP_S,Y[I.wrapS]),e.texParameteri(O,e.TEXTURE_WRAP_T,Y[I.wrapT]),(O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY)&&e.texParameteri(O,e.TEXTURE_WRAP_R,Y[I.wrapR]),e.texParameteri(O,e.TEXTURE_MAG_FILTER,ut[I.magFilter]),e.texParameteri(O,e.TEXTURE_MIN_FILTER,ut[I.minFilter]),I.compareFunction&&(e.texParameteri(O,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(O,e.TEXTURE_COMPARE_FUNC,rt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Bn||I.minFilter!==sc&&I.minFilter!==mi||I.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");e.texParameterf(O,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Lt(O,I){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",P),A(I));let yt=I.source,gt=f.get(yt);gt===void 0&&(gt={},f.set(yt,gt));let Tt=K(I);if(Tt!==O.__cacheKey){gt[Tt]===void 0&&(gt[Tt]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,et=!0),gt[Tt].usedTimes++;let Pt=gt[O.__cacheKey];Pt!==void 0&&(gt[O.__cacheKey].usedTimes--,Pt.usedTimes===0&&k(I)),O.__cacheKey=Tt,O.__webglTexture=gt[Tt].texture}return et}function it(O,I,et){return Math.floor(Math.floor(O/et)/I)}function Q(O,I,et,yt){let Tt=O.updateRanges;if(Tt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,I.width,I.height,et,yt,I.data);else{Tt.sort((X,pt)=>X.start-pt.start);let Pt=0;for(let X=1;X<Tt.length;X++){let pt=Tt[Pt],ft=Tt[X],At=pt.start+pt.count,wt=it(ft.start,I.width,4),bt=it(pt.start,I.width,4);ft.start<=At+1&&wt===bt&&it(ft.start+ft.count-1,I.width,4)===wt?pt.count=Math.max(pt.count,ft.start+ft.count-pt.start):(++Pt,Tt[Pt]=ft)}Tt.length=Pt+1;let ht=n.getParameter(e.UNPACK_ROW_LENGTH),dt=n.getParameter(e.UNPACK_SKIP_PIXELS),Et=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,I.width);for(let X=0,pt=Tt.length;X<pt;X++){let ft=Tt[X],At=Math.floor(ft.start/4),wt=Math.ceil(ft.count/4),bt=At%I.width,qt=Math.floor(At/I.width),ge=wt,St=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(e.UNPACK_SKIP_ROWS,qt),n.texSubImage2D(e.TEXTURE_2D,0,bt,qt,ge,St,et,yt,I.data)}O.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,ht),n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Et)}}function at(O,I,et){let yt=e.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(yt=e.TEXTURE_2D_ARRAY),I.isData3DTexture&&(yt=e.TEXTURE_3D);let gt=Lt(O,I),Tt=I.source;n.bindTexture(yt,O.__webglTexture,e.TEXTURE0+et);let Pt=i.get(Tt);if(Tt.version!==Pt.__version||gt===!0){if(n.activeTexture(e.TEXTURE0+et),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let St=Ce.getPrimaries(Ce.workingColorSpace),Qt=I.colorSpace===Xs?null:Ce.getPrimaries(I.colorSpace),me=I.colorSpace===Xs||St===Qt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment);let dt=w(I.image,!1,s.maxTextureSize);dt=ee(I,dt);let Et=r.convert(I.format,I.colorSpace),X=r.convert(I.type),pt=S(I.internalFormat,Et,X,I.normalized,I.colorSpace,I.isVideoTexture);lt(yt,I);let ft,At=I.mipmaps,wt=I.isVideoTexture!==!0,bt=Pt.__version===void 0||gt===!0,qt=Tt.dataReady,ge=M(I,dt);if(I.isDepthTexture)pt=y(I.format===Ws,I.type),bt&&(wt?n.texStorage2D(e.TEXTURE_2D,1,pt,dt.width,dt.height):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,null));else if(I.isDataTexture)if(At.length>0){wt&&bt&&n.texStorage2D(e.TEXTURE_2D,ge,pt,At[0].width,At[0].height);for(let St=0,Qt=At.length;St<Qt;St++)ft=At[St],wt?qt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,ft.width,ft.height,Et,X,ft.data):n.texImage2D(e.TEXTURE_2D,St,pt,ft.width,ft.height,0,Et,X,ft.data);I.generateMipmaps=!1}else wt?(bt&&n.texStorage2D(e.TEXTURE_2D,ge,pt,dt.width,dt.height),qt&&Q(I,dt,Et,X)):n.texImage2D(e.TEXTURE_2D,0,pt,dt.width,dt.height,0,Et,X,dt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){wt&&bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ge,pt,At[0].width,At[0].height,dt.depth);for(let St=0,Qt=At.length;St<Qt;St++)if(ft=At[St],I.format!==cs)if(Et!==null)if(wt){if(qt)if(I.layerUpdates.size>0){let me=Uu(ft.width,ft.height,I.format,I.type);for(let Nt of I.layerUpdates){let We=ft.data.subarray(Nt*me/ft.data.BYTES_PER_ELEMENT,(Nt+1)*me/ft.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,Nt,ft.width,ft.height,1,Et,We)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,ft.width,ft.height,dt.depth,Et,ft.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,St,pt,ft.width,ft.height,dt.depth,0,ft.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?qt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,St,0,0,0,ft.width,ft.height,dt.depth,Et,X,ft.data):n.texImage3D(e.TEXTURE_2D_ARRAY,St,pt,ft.width,ft.height,dt.depth,0,Et,X,ft.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{wt&&bt&&n.texStorage2D(e.TEXTURE_2D,ge,pt,At[0].width,At[0].height);for(let St=0,Qt=At.length;St<Qt;St++)ft=At[St],I.format!==cs?Et!==null?wt?qt&&n.compressedTexSubImage2D(e.TEXTURE_2D,St,0,0,ft.width,ft.height,Et,ft.data):n.compressedTexImage2D(e.TEXTURE_2D,St,pt,ft.width,ft.height,0,ft.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?qt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,ft.width,ft.height,Et,X,ft.data):n.texImage2D(e.TEXTURE_2D,St,pt,ft.width,ft.height,0,Et,X,ft.data)}else if(I.isDataArrayTexture)if(wt){if(bt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ge,pt,dt.width,dt.height,dt.depth),qt)if(I.layerUpdates.size>0){let St=Uu(dt.width,dt.height,I.format,I.type);for(let Qt of I.layerUpdates){let me=dt.data.subarray(Qt*St/dt.data.BYTES_PER_ELEMENT,(Qt+1)*St/dt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qt,dt.width,dt.height,1,Et,X,me)}I.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isData3DTexture)wt?(bt&&n.texStorage3D(e.TEXTURE_3D,ge,pt,dt.width,dt.height,dt.depth),qt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Et,X,dt.data)):n.texImage3D(e.TEXTURE_3D,0,pt,dt.width,dt.height,dt.depth,0,Et,X,dt.data);else if(I.isFramebufferTexture){if(bt)if(wt)n.texStorage2D(e.TEXTURE_2D,ge,pt,dt.width,dt.height);else{let St=dt.width,Qt=dt.height;for(let me=0;me<ge;me++)n.texImage2D(e.TEXTURE_2D,me,pt,St,Qt,0,Et,X,null),St>>=1,Qt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in e){let St=e.canvas;if(St.hasAttribute("layoutsubtree")||St.setAttribute("layoutsubtree","true"),dt.parentNode!==St){St.appendChild(dt),u.add(I),St.onpaint=Qt=>{let me=Qt.changedElements;for(let Nt of u)me.includes(Nt.image)&&(Nt.needsUpdate=!0)},St.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,dt);else{let me=e.RGBA,Nt=e.RGBA,We=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,me,Nt,We,dt)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(At.length>0){if(wt&&bt){let St=ae(At[0]);n.texStorage2D(e.TEXTURE_2D,ge,pt,St.width,St.height)}for(let St=0,Qt=At.length;St<Qt;St++)ft=At[St],wt?qt&&n.texSubImage2D(e.TEXTURE_2D,St,0,0,Et,X,ft):n.texImage2D(e.TEXTURE_2D,St,pt,Et,X,ft);I.generateMipmaps=!1}else if(wt){if(bt){let St=ae(dt);n.texStorage2D(e.TEXTURE_2D,ge,pt,St.width,St.height)}qt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Et,X,dt)}else n.texImage2D(e.TEXTURE_2D,0,pt,Et,X,dt);E(I)&&I.mipmapsAutoUpdate===!0&&m(yt),Pt.__version=Tt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function xt(O,I,et){if(I.image.length!==6)return;let yt=Lt(O,I),gt=I.source;n.bindTexture(e.TEXTURE_CUBE_MAP,O.__webglTexture,e.TEXTURE0+et);let Tt=i.get(gt);if(gt.version!==Tt.__version||yt===!0){n.activeTexture(e.TEXTURE0+et);let Pt=Ce.getPrimaries(Ce.workingColorSpace),ht=I.colorSpace===Xs?null:Ce.getPrimaries(I.colorSpace),dt=I.colorSpace===Xs||Pt===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Et=I.isCompressedTexture||I.image[0].isCompressedTexture,X=I.image[0]&&I.image[0].isDataTexture,pt=[];for(let Nt=0;Nt<6;Nt++)!Et&&!X?pt[Nt]=w(I.image[Nt],!0,s.maxCubemapSize):pt[Nt]=X?I.image[Nt].image:I.image[Nt],pt[Nt]=ee(I,pt[Nt]);let ft=pt[0],At=r.convert(I.format,I.colorSpace),wt=r.convert(I.type),bt=S(I.internalFormat,At,wt,I.normalized,I.colorSpace),qt=I.isVideoTexture!==!0,ge=Tt.__version===void 0||yt===!0,St=gt.dataReady,Qt=M(I,ft);lt(e.TEXTURE_CUBE_MAP,I);let me;if(I.isDepthTexture){if(bt=y(I.format===Ws,I.type),ge)if(qt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,bt,ft.width,ft.height);else for(let Nt=0;Nt<6;Nt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,ft.width,ft.height,0,At,wt,null)}else if(Et){qt&&ge&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Qt,bt,ft.width,ft.height);for(let Nt=0;Nt<6;Nt++){me=pt[Nt].mipmaps;for(let We=0;We<me.length;We++){let Un=me[We];I.format!==cs?At!==null?qt?St&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,Un.width,Un.height,At,Un.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,bt,Un.width,Un.height,0,Un.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,0,0,Un.width,Un.height,At,wt,Un.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We,bt,Un.width,Un.height,0,At,wt,Un.data)}}}else{if(me=I.mipmaps,qt&&ge){me.length>0&&Qt++;let Nt=ae(pt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qt,bt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(X){qt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,pt[Nt].width,pt[Nt].height,At,wt,pt[Nt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,pt[Nt].width,pt[Nt].height,0,At,wt,pt[Nt].data);for(let We=0;We<me.length;We++){let Ks=me[We].image[Nt].image;qt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,Ks.width,Ks.height,At,wt,Ks.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,bt,Ks.width,Ks.height,0,At,wt,Ks.data)}}else{qt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,At,wt,pt[Nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,bt,At,wt,pt[Nt]);for(let We=0;We<me.length;We++){let Un=me[We];qt?St&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,0,0,At,wt,Un.image[Nt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,We+1,bt,At,wt,Un.image[Nt])}}}E(I)&&I.mipmapsAutoUpdate===!0&&m(e.TEXTURE_CUBE_MAP),Tt.__version=gt.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function _t(O,I,et,yt,gt,Tt){let Pt=r.convert(et.format,et.colorSpace),ht=r.convert(et.type),dt=S(et.internalFormat,Pt,ht,et.normalized,et.colorSpace),Et=i.get(I),X=i.get(et);if(X.__renderTarget=I,!Et.__hasExternalTextures){let pt=Math.max(1,I.width>>Tt),ft=Math.max(1,I.height>>Tt);gt===e.TEXTURE_3D||gt===e.TEXTURE_2D_ARRAY?n.texImage3D(gt,Tt,dt,pt,ft,I.depth,0,Pt,ht,null):n.texImage2D(gt,Tt,dt,pt,ft,0,Pt,ht,null)}n.bindFramebuffer(e.FRAMEBUFFER,O),Rt(I)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,yt,gt,X.__webglTexture,0,qe(I)):(gt===e.TEXTURE_2D||gt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,yt,gt,X.__webglTexture,Tt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function kt(O,I,et){if(e.bindRenderbuffer(e.RENDERBUFFER,O),I.depthBuffer){let yt=I.depthTexture,gt=yt&&yt.isDepthTexture?yt.type:null,Tt=y(I.stencilBuffer,gt),Pt=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Rt(I)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe(I),Tt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe(I),Tt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,Tt,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Pt,e.RENDERBUFFER,O)}else{let yt=I.textures;for(let gt=0;gt<yt.length;gt++){let Tt=yt[gt],Pt=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),dt=S(Tt.internalFormat,Pt,ht,Tt.normalized,Tt.colorSpace);Rt(I)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe(I),dt,I.width,I.height):et?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe(I),dt,I.width,I.height):e.renderbufferStorage(e.RENDERBUFFER,dt,I.width,I.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Bt(O,I,et){let yt=I.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(I.depthTexture);gt.__renderTarget=I;let Tt=yt?I.depthTexture.image[0]:I.depthTexture.image;(!gt.__webglTexture||Tt.width!==I.width||Tt.height!==I.height)&&(Tt.width=I.width,Tt.height=I.height,I.depthTexture.needsUpdate=!0),yt?L(I.depthTexture,0):T(I.depthTexture,0);let Pt=gt.__webglTexture,ht=qe(I),dt=yt?e.TEXTURE_CUBE_MAP_POSITIVE_X+et:e.TEXTURE_2D,Et=I.depthTexture.format===Ws?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(I.depthTexture.format===ks)Rt(I)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,Pt,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,Pt,0);else if(I.depthTexture.format===Ws)Rt(I)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,dt,Pt,0,ht):e.framebufferTexture2D(e.FRAMEBUFFER,Et,dt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(O){let I=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let yt=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),yt){let gt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,yt.removeEventListener("dispose",gt)};yt.addEventListener("dispose",gt),I.__depthDisposeCallback=gt}I.__boundDepthTexture=yt}if(O.depthTexture&&!I.__autoAllocateDepthBuffer)if(et)for(let yt=0;yt<6;yt++)Bt(I.__webglFramebuffer[yt],O,yt);else O.texture.mipmaps.length>0?Bt(I.__webglFramebuffer[0],O,0):Bt(I.__webglFramebuffer,O,0);else if(et){I.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[yt]),I.__webglDepthbuffer[yt]===void 0)I.__webglDepthbuffer[yt]=e.createRenderbuffer(),kt(I.__webglDepthbuffer[yt],O,!1);else{let gt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer[yt];e.bindRenderbuffer(e.RENDERBUFFER,Tt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,Tt)}}else if(O.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=e.createRenderbuffer(),kt(I.__webglDepthbuffer,O,!1);else{let gt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Tt=I.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Tt),e.framebufferRenderbuffer(e.FRAMEBUFFER,gt,e.RENDERBUFFER,Tt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(O,I,et){let yt=i.get(O);I!==void 0&&_t(yt.__webglFramebuffer,O,O.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),et!==void 0&&oe(O)}function jt(O){let I=O.texture,et=i.get(O),yt=i.get(I);O.addEventListener("dispose",R),A(O);let gt=O.textures,Tt=O.isWebGLCubeRenderTarget===!0,Pt=gt.length>1;if(Pt||(yt.__webglTexture===void 0&&(yt.__webglTexture=e.createTexture()),yt.__version=I.version,o.memory.textures++),Tt){et.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0){et.__webglFramebuffer[ht]=[];for(let dt=0;dt<I.mipmaps.length;dt++)et.__webglFramebuffer[ht][dt]=e.createFramebuffer()}else et.__webglFramebuffer[ht]=e.createFramebuffer()}else{if(I.mipmaps.length>0){et.__webglFramebuffer=[];for(let ht=0;ht<I.mipmaps.length;ht++)et.__webglFramebuffer[ht]=e.createFramebuffer()}else et.__webglFramebuffer=e.createFramebuffer();if(Pt)for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=i.get(gt[ht]);Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture(),o.memory.textures++)}if(O.samples>0&&Rt(O)===!1){et.__webglMultisampledFramebuffer=e.createFramebuffer(),et.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ht=0;ht<gt.length;ht++){let dt=gt[ht];et.__webglColorRenderbuffer[ht]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,et.__webglColorRenderbuffer[ht]);let Et=r.convert(dt.format,dt.colorSpace),X=r.convert(dt.type),pt=S(dt.internalFormat,Et,X,dt.normalized,dt.colorSpace,O.isXRRenderTarget===!0),ft=qe(O);e.renderbufferStorageMultisample(e.RENDERBUFFER,ft,pt,O.width,O.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ht,e.RENDERBUFFER,et.__webglColorRenderbuffer[ht])}e.bindRenderbuffer(e.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=e.createRenderbuffer(),kt(et.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Tt){n.bindTexture(e.TEXTURE_CUBE_MAP,yt.__webglTexture),lt(e.TEXTURE_CUBE_MAP,I);for(let ht=0;ht<6;ht++)if(I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)_t(et.__webglFramebuffer[ht][dt],O,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,dt);else _t(et.__webglFramebuffer[ht],O,I,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);E(I)?m(e.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}else if(Pt){for(let ht=0,dt=gt.length;ht<dt;ht++){let Et=gt[ht],X=i.get(Et),pt=e.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(pt=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(pt,X.__webglTexture),lt(pt,Et),_t(et.__webglFramebuffer,O,Et,e.COLOR_ATTACHMENT0+ht,pt,0),E(Et)&&m(pt)}n.unbindTexture()}else{let ht=e.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ht=O.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ht,yt.__webglTexture),lt(ht,I),I.mipmaps.length>0)for(let dt=0;dt<I.mipmaps.length;dt++)_t(et.__webglFramebuffer[dt],O,I,e.COLOR_ATTACHMENT0,ht,dt);else _t(et.__webglFramebuffer,O,I,e.COLOR_ATTACHMENT0,ht,0);E(I)?m(ht):I.mipmaps.length>0&&e.texParameteri(ht,e.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),n.unbindTexture()}O.depthBuffer&&oe(O)}function Z(O){let I=O.textures;for(let et=0,yt=I.length;et<yt;et++){let gt=I[et];if(E(gt)&&gt.mipmapsAutoUpdate===!0){let Tt=v(O),Pt=i.get(gt).__webglTexture;n.bindTexture(Tt,Pt),m(Tt),n.unbindTexture()}}}let ze=[];function Se(O){if(O.samples>0){if(Rt(O)===!1){let I=O.textures,et=O.width,yt=O.height,gt=e.COLOR_BUFFER_BIT,Tt=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Pt=i.get(O),ht=I.length>1;if(ht)for(let Et=0;Et<I.length;Et++)n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Et=0;Et<I.length;Et++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=e.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=e.STENCIL_BUFFER_BIT)),ht){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0)}e.blitFramebuffer(0,0,et,yt,0,0,et,yt,gt,e.NEAREST),a===!0&&(ze.length=0,ze.push(e.COLOR_ATTACHMENT0+Et),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&ze.push(Tt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ze))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ht)for(let Et=0;Et<I.length;Et++){n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.RENDERBUFFER,Pt.__webglColorRenderbuffer[Et]);let X=i.get(I[Et]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Pt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Et,e.TEXTURE_2D,X,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&a){let I=O.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[I])}}}function qe(O){return Math.min(s.maxSamples,O.samples)}function Rt(O){let I=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function mn(O){let I=o.render.frame;h.get(O)!==I&&(h.set(O,I),O.update())}function ee(O,I){let et=O.colorSpace,yt=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==Ea&&et!==Xs&&(Ce.getTransfer(et)===Ge?(yt!==cs||gt!==vi)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",et)),I}function ae(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=J,this.setTexture2D=T,this.setTexture2DArray=z,this.setTexture3D=C,this.setTextureCube=L,this.rebindTextures=Xt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Rt,this.dispose=W}function e_(e,t){function n(i,s=Xs){let r,o=Ce.getTransfer(s);if(i===vi)return e.UNSIGNED_BYTE;if(i===jl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===vu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return e.BYTE;if(i===_u)return e.SHORT;if(i===Ho)return e.UNSIGNED_SHORT;if(i===Yl)return e.INT;if(i===os)return e.UNSIGNED_INT;if(i===ji)return e.FLOAT;if(i===as)return e.HALF_FLOAT;if(i===Mu)return e.ALPHA;if(i===Su)return e.RGB;if(i===cs)return e.RGBA;if(i===ks)return e.DEPTH_COMPONENT;if(i===Ws)return e.DEPTH_STENCIL;if(i===Jl)return e.RED;if(i===$l)return e.RED_INTEGER;if(i===dr)return e.RG;if(i===Kl)return e.RG_INTEGER;if(i===Ql)return e.RGBA_INTEGER;if(i===rc||i===oc||i===ac||i===cc)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===rc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===rc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ac)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tf||i===ef||i===nf||i===sf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ef)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rf||i===of||i===af||i===cf||i===lf||i===lc||i===ff)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rf||i===of)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===af)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cf)return r.COMPRESSED_R11_EAC;if(i===lf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lc)return r.COMPRESSED_RG11_EAC;if(i===ff)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hf||i===uf||i===df||i===pf||i===mf||i===gf||i===xf||i===_f||i===yf||i===vf||i===Mf||i===Sf||i===wf||i===Tf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===df)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_f)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tf)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bf||i===Ef||i===Af)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===bf)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cf||i===Rf||i===fc||i===Pf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function r_(e,t){function n(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function i(x,_){_.color.getRGB(x.fogColor.value,Lu(e)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,w,E,m){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),u(x,_)):_.isMeshPhongMaterial?(r(x,_),h(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&f(x,_,m)):_.isMeshMatcapMaterial?(r(x,_),p(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),g(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(o(x,_),_.isLineDashedMaterial&&c(x,_)):_.isPointsMaterial?a(x,_,w,E):_.isSpriteMaterial?l(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,n(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,n(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,n(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===qn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,n(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===qn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,n(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,n(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,n(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let w=t.get(_),E=w.envMap,m=w.envMapRotation;E&&(x.envMap.value=E,x.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(m)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ip),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,n(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,n(_.aoMap,x.aoMapTransform))}function o(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,n(_.map,x.mapTransform))}function c(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function a(x,_,w,E){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*w,x.scale.value=E*.5,_.map&&(x.map.value=_.map,n(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,n(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function l(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,n(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,n(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function h(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function u(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,n(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,n(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function f(x,_,w){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,n(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,n(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,n(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,n(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,n(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,n(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,n(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,n(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,n(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,n(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,n(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,n(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,n(_.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,_){_.matcap&&(x.matcap.value=_.matcap)}function g(x,_){let w=t.get(_).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function o_(e,t,n,i){let s={},r={};function o(w,E){let m=E.program;i.uniformBlockBinding(w,m,s[w.id])}function c(w,E){let m=s[w.id];m===void 0&&(p(w),m=a(w),s[w.id]=m,w.addEventListener("dispose",x));let v=E.program;i.updateUBOMapping(w,v);let S=t.render.frame;r[w.id]!==S&&(l(w),r[w.id]=S)}function a(w){let E=e.createBuffer(),m=w.__size,v=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,m,v),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function l(w){let E=s[w.id],m=w.uniforms,v=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let S=0,y=m.length;S<y;S++){let M=m[S];if(Array.isArray(M))for(let A=0,b=M.length;A<b;A++)h(M[A],S,A,v);else h(M,S,0,v)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(w,E,m,v){if(d(w,E,m,v)===!0){let S=w.__offset,y=w.value;if(Array.isArray(y)){let M=0;for(let A=0;A<y.length;A++){let b=y[A],P=g(b,!0);u(b,w.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,w.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,w.__data)}}function u(w,E,m){typeof w=="number"||typeof w=="boolean"?E[m]=w:w.isMatrix3?(E[m]=w.elements[0],E[m+1]=w.elements[1],E[m+2]=w.elements[2],E[m+3]=0,E[m+4]=w.elements[3],E[m+5]=w.elements[4],E[m+6]=w.elements[5],E[m+7]=0,E[m+8]=w.elements[6],E[m+9]=w.elements[7],E[m+10]=w.elements[8],E[m+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-m),m):w.toArray(E,m)}function d(w,E,m,v){let S=w.value,y=E+"_"+m;if(Array.isArray(S)){v[y]===void 0&&(v[y]=[]);let M=v[y],A=!1;for(let b=0;b<S.length;b++)f(S[b],M,b)===!0&&(A=!0);return A}return f(S,v,y)}function f(w,E,m){if(E[m]===void 0)return typeof w=="number"||typeof w=="boolean"?E[m]=w:ArrayBuffer.isView(w)?E[m]=w.slice():E[m]=w.clone(),!0;{let v=E[m];if(typeof w=="number"||typeof w=="boolean"){if(v!==w)return E[m]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(v.equals(w)===!1)return v.copy(w),!0}}return!1}function p(w){let E=w.uniforms,m=0,v=16;for(let y=0,M=E.length;y<M;y++){let A=Array.isArray(E[y])?E[y]:[E[y]];for(let b=0,P=A.length;b<P;b++){let R=A[b],B=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(E[y])||Array.isArray(R.value),W=m;for(let k=0,U=B.length;k<U;k++){let F=B[k],H=g(F,N),j=m%v,J=j%H.boundary,q=j+J;m+=J,q!==0&&v-q<H.storage&&(m+=v-q),k===0&&(W=m),m+=H.storage}let V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((m-W)/Float32Array.BYTES_PER_ELEMENT),R.__offset=W}}let S=m%v;return S>0&&(m+=v-S),w.__size=m,w.__cache={},this}function g(w,E){let m={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(m.boundary=4,m.storage=4):w.isVector2?(m.boundary=8,m.storage=8):w.isVector3||w.isColor?(m.boundary=16,m.storage=12):w.isVector4?(m.boundary=16,m.storage=16):w.isMatrix3?(m.boundary=16,m.storage=48):w.isMatrix4?(m.boundary=16,m.storage=64):w.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(m.boundary=16,m.storage=w.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(m.boundary=16,m.storage=Math.ceil(m.storage/16)*16),m}function x(w){let E=w.target;E.removeEventListener("dispose",x),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function _(){for(let w in s)e.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:c,dispose:_}}function c_(){return Ts===null&&(Ts=new Ua(a_,16,16,dr,as),Ts.name="DFG_LUT",Ts.minFilter=di,Ts.magFilter=di,Ts.wrapS=xs,Ts.wrapT=xs,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var b4,E4,A4,C4,R4,P4,I4,L4,D4,N4,U4,F4,O4,B4,z4,k4,G4,V4,H4,W4,X4,q4,Y4,j4,Z4,J4,$4,K4,Q4,t5,e5,n5,i5,s5,r5,o5,a5,c5,l5,f5,h5,u5,d5,p5,m5,g5,x5,_5,y5,v5,M5,S5,w5,T5,b5,E5,A5,C5,R5,P5,I5,L5,D5,N5,U5,F5,O5,B5,z5,k5,G5,V5,H5,W5,X5,q5,Y5,j5,Z5,J5,$5,K5,Q5,tg,eg,ng,ig,sg,rg,og,ag,cg,lg,fg,hg,ug,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,wg,Tg,bg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,jg,Zg,Jg,$g,Kg,Qg,tx,ex,nx,ix,xe,Ut,bs,Lf,sx,j1,ls,E1,fx,hx,Z1,J1,ux,dx,px,Nf,bx,$1,K1,Q1,tp,ep,np,P1,I1,L1,D1,N1,zu,ku,Gu,Ou,Wo,p6,m6,O1,y6,Df,b6,A6,R6,I6,D6,F6,Hu,Wu,W6,j6,Z6,J6,$6,q1,uc,Bu,n_,i_,Xu,qu,s_,ip,a_,Ts,Uf,In=Ie(()=>{Fu();Fu();b4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E4=`#ifdef USE_ALPHAHASH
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
#endif`,A4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,C4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R4=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P4=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I4=`#ifdef USE_AOMAP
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
#endif`,L4=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D4=`#ifdef USE_BATCHING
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
#endif`,N4=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U4=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F4=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O4=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B4=`#ifdef USE_IRIDESCENCE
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
#endif`,z4=`#ifdef USE_BUMPMAP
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
#endif`,k4=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V4=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y4=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j4=`#define PI 3.141592653589793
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
} // validated`,Z4=`vec3 transformedNormal = objectNormal;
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
#endif`,J4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t5="gl_FragColor = linearToOutputTexel( gl_FragColor );",e5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n5=`#ifdef USE_ENVMAP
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
#endif`,i5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s5=`#ifdef USE_ENVMAP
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
#endif`,r5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o5=`#ifdef USE_ENVMAP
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
#endif`,a5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h5=`#ifdef USE_GRADIENTMAP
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
}`,u5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m5=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g5=`#ifdef USE_ENVMAP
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
#endif`,x5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M5=`PhysicalMaterial material;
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
#endif`,S5=`uniform sampler2D dfgLUT;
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
}`,w5=`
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
#endif`,T5=`#if defined( RE_IndirectDiffuse )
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
#endif`,b5=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E5=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,A5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P5=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N5=`#if defined( USE_POINTS_UV )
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
#endif`,U5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B5=`#if defined( USE_MORPHCOLORS )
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
#endif`,z5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k5=`#ifdef USE_MORPHTARGETS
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
#endif`,G5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y5=`#ifdef USE_NORMALMAP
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
#endif`,j5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform float backgroundBlurriness;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,Xg=`#define NORMAL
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
}`,qg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,$g=`#define TOON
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
}`,Kg=`uniform float size;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 color;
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
}`,nx=`uniform float rotation;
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
}`,ix=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:b4,alphahash_pars_fragment:E4,alphamap_fragment:A4,alphamap_pars_fragment:C4,alphatest_fragment:R4,alphatest_pars_fragment:P4,aomap_fragment:I4,aomap_pars_fragment:L4,batching_pars_vertex:D4,batching_vertex:N4,begin_vertex:U4,beginnormal_vertex:F4,bsdfs:O4,iridescence_fragment:B4,bumpmap_pars_fragment:z4,clipping_planes_fragment:k4,clipping_planes_pars_fragment:G4,clipping_planes_pars_vertex:V4,clipping_planes_vertex:H4,color_fragment:W4,color_pars_fragment:X4,color_pars_vertex:q4,color_vertex:Y4,common:j4,defaultnormal_vertex:Z4,displacementmap_pars_vertex:J4,displacementmap_vertex:$4,emissivemap_fragment:K4,emissivemap_pars_fragment:Q4,colorspace_fragment:t5,colorspace_pars_fragment:e5,envmap_fragment:n5,envmap_common_pars_fragment:i5,envmap_pars_fragment:s5,envmap_pars_vertex:r5,envmap_physical_pars_fragment:g5,envmap_vertex:o5,fog_vertex:a5,fog_pars_vertex:c5,fog_fragment:l5,fog_pars_fragment:f5,gradientmap_pars_fragment:h5,lightmap_pars_fragment:u5,lights_lambert_fragment:d5,lights_lambert_pars_fragment:p5,lights_pars_begin:m5,lights_toon_fragment:x5,lights_toon_pars_fragment:_5,lights_phong_fragment:y5,lights_phong_pars_fragment:v5,lights_physical_fragment:M5,lights_physical_pars_fragment:S5,lights_fragment_begin:w5,lights_fragment_maps:T5,lights_fragment_end:b5,lightprobes_pars_fragment:E5,logdepthbuf_fragment:A5,logdepthbuf_pars_fragment:C5,logdepthbuf_pars_vertex:R5,logdepthbuf_vertex:P5,map_fragment:I5,map_pars_fragment:L5,map_particle_fragment:D5,map_particle_pars_fragment:N5,metalnessmap_fragment:U5,metalnessmap_pars_fragment:F5,morphinstance_vertex:O5,morphcolor_vertex:B5,morphnormal_vertex:z5,morphtarget_pars_vertex:k5,morphtarget_vertex:G5,normal_fragment_begin:V5,normal_fragment_maps:H5,normal_pars_fragment:W5,normal_pars_vertex:X5,normal_vertex:q5,normalmap_pars_fragment:Y5,clearcoat_normal_fragment_begin:j5,clearcoat_normal_fragment_maps:Z5,clearcoat_pars_fragment:J5,iridescence_pars_fragment:$5,opaque_fragment:K5,packing:Q5,premultiplied_alpha_fragment:tg,project_vertex:eg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:sg,roughnessmap_pars_fragment:rg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:fg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Tg,background_frag:bg,backgroundCube_vert:Eg,backgroundCube_frag:Ag,cube_vert:Cg,cube_frag:Rg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Og,meshbasic_vert:Bg,meshbasic_frag:zg,meshlambert_vert:kg,meshlambert_frag:Gg,meshmatcap_vert:Vg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:Xg,meshphong_vert:qg,meshphong_frag:Yg,meshphysical_vert:jg,meshphysical_frag:Zg,meshtoon_vert:Jg,meshtoon_frag:$g,points_vert:Kg,points_frag:Qg,shadow_vert:tx,shadow_frag:ex,sprite_vert:nx,sprite_frag:ix},Ut={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},bs={basic:{uniforms:oi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:oi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:oi([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:oi([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:oi([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new $t(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:oi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:oi([Ut.points,Ut.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:oi([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:oi([Ut.common,Ut.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:oi([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:oi([Ut.sprite,Ut.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distance:{uniforms:oi([Ut.common,Ut.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distance_vert,fragmentShader:xe.distance_frag},shadow:{uniforms:oi([Ut.lights,Ut.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};bs.physical={uniforms:oi([bs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};Lf={r:0,b:0,g:0},sx=new le,j1=new fe;j1.set(-1,0,0,0,1,0,0,0,1);ls=class extends Pi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oa(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new te(5,5,5),r=new qi({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Br});r.uniforms.tEquirect.value=n;let o=new Mt(s,r),c=n.minFilter;return n.minFilter===mi&&(n.minFilter=di),new Yi(1,10,this).update(t,o),n.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},E1=256,fx=3,hx=20,Z1=256,J1=16,ux=3,dx=new G,px=new $t,Nf=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Yi(1,10,null),this._boxMesh=new Mt(new te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:c=dx}=r,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,d=a.autoClearColor,f=a.autoClearDepth,p=a.autoClearStencil,g=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,g===null&&(t.background=a.getClearColor(px));let x=new Yi(i,s,h);return x.position.copy(c),x.update(a,t),a.autoClear=u,a.autoClearColor=d,a.autoClearDepth=f,a.autoClearStencil=p,t.background=g,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=R1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=C1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(E1,Ru(t))}_fromTexture(t,n){t.mapping===kr||t.mapping===Vo?this._setSize(t.image.length===0?E1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=A1(t,!1,!1),i=Math.log2(t)-fx;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=A1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let o=t.width>>n;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===kr||t.mapping===Vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=R1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=C1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/J1);for(let o=0;o<=i;o++){let c=e.lodToRoughness(o,i);if(o>i-ux)r.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let a=c>0?Math.log2(n)+.5*Math.log2(6/(Z1*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=a,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=xx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};bx={[lu]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[uu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};$1=new pi,K1=new Vs(1,1),Q1=new Ba(1),tp=new Ra,ep=new Sl,np=new Oa,P1=[],I1=[],L1=new Float32Array(16),D1=new Float32Array(9),N1=new Float32Array(4);zu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=qx(n.type)}},ku=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=u6(n.type)}},Gu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,n[c.id],i)}}},Ou=/(\w+)(\])?(\[|\.)?/g;Wo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let c=t.getActiveUniform(n,o),a=t.getUniformLocation(n,c.name);d6(c,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let c=n[r],a=i[c.id];a.needsUpdate!==!1&&c.setValue(t,a.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};p6=37297,m6=0;O1=new fe;y6={[lu]:"Linear",[fu]:"Reinhard",[hu]:"Cineon",[uu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};Df=new G;b6=/^[ \t]*#include +<([\w\d./]+)>/gm;A6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;R6={[Or]:"SHADOWMAP_TYPE_PCF",[ko]:"SHADOWMAP_TYPE_VSM"};I6={[Vo]:"ENVMAP_MODE_REFRACTION"};D6={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[t1]:"ENVMAP_BLENDING_MIX",[e1]:"ENVMAP_BLENDING_ADD"};F6=0,Hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Wu(t),n.set(t,i)),i}},Wu=class{constructor(t){this.id=F6++,this.code=t,this.usedTimes=0}};W6=0;j6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z6=`uniform sampler2D shadow_pass;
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
}`,J6=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],$6=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],q1=new le,uc=new G,Bu=new G;n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new za(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new qi({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Mt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qu=class extends ys{constructor(t,n){super();let i=this,s=null,r=1,o=null,c="local-floor",a=1,l=null,h=null,u=null,d=null,f=null,p=null,g=typeof XRWebGLBinding<"u",x=new Xu,_={},w=n.getContextAttributes(),E=null,m=null,v=[],S=[],y=new vt,M=null,A=null,b=new ni;b.viewport=new on;let P=new ni;P.viewport=new on;let R=[b,P],B=new Vl,N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let T=v[K];return T===void 0&&(T=new Lo,v[K]=T),T.getTargetRaySpace()},this.getControllerGrip=function(K){let T=v[K];return T===void 0&&(T=new Lo,v[K]=T),T.getGripSpace()},this.getHand=function(K){let T=v[K];return T===void 0&&(T=new Lo,v[K]=T),T.getHandSpace()};function V(K){let T=S.indexOf(K.inputSource);if(T===-1)return;let z=v[T];z!==void 0&&(z.update(K.inputSource,K.frame,l||o),z.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",U);for(let K=0;K<v.length;K++){let T=S[K];T!==null&&(S[K]=null,v[K].disconnect(T))}N=null,W=null,x.reset();for(let K in _)delete _[K];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,m=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),A!==null){let K=A.camera;K.fov=A.fov,K.zoom=A.zoom,K.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){c=K,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",k),s.addEventListener("inputsourceschange",U),w.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,C=null,L=null;w.depth&&(L=w.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,z=w.stencil?Ws:ks,C=w.stencil?Gr:os);let Y={colorFormat:n.RGBA8,depthFormat:L,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Y),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new Pi(d.textureWidth,d.textureHeight,{format:cs,type:vi,depthTexture:new Vs(d.textureWidth,d.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let z={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Pi(f.framebufferWidth,f.framebufferHeight,{format:cs,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await s.requestReferenceSpace(c),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function U(K){for(let T=0;T<K.removed.length;T++){let z=K.removed[T],C=S.indexOf(z);C>=0&&(S[C]=null,v[C].disconnect(z))}for(let T=0;T<K.added.length;T++){let z=K.added[T],C=S.indexOf(z);if(C===-1){for(let Y=0;Y<v.length;Y++)if(Y>=S.length){S.push(z),C=Y;break}else if(S[Y]===null){S[Y]=z,C=Y;break}if(C===-1)break}let L=v[C];L&&L.connect(z)}}function F(K,T){T===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(T.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let T=K.near,z=K.far;x.texture!==null&&(x.depthNear>0&&(T=x.depthNear),x.depthFar>0&&(z=x.depthFar)),B.near=P.near=b.near=T,B.far=P.far=b.far=z,(N!==B.near||W!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,W=B.far),B.layers.mask=K.layers.mask|6,b.layers.mask=B.layers.mask&-5,P.layers.mask=B.layers.mask&-3;let C=K.parent,L=B.cameras;F(B,C);for(let Y=0;Y<L.length;Y++)F(L[Y],C);B.projectionMatrix.copy(b.projectionMatrix),B.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&K.isPerspectiveCamera&&(A={camera:K,fov:K.fov,zoom:K.zoom}),H(K,B,C)};function H(K,T,z){z===null?K.matrix.copy(T.matrixWorld):(K.matrix.copy(z.matrixWorld),K.matrix.invert(),K.matrix.multiply(T.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(T.projectionMatrix),K.projectionMatrixInverse.copy(T.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Po*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return a},this.setFoveation=function(K){a=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(K){return _[K]};let j=null;function J(K,T){if(h=T.getViewerPose(l||o),p=T,h!==null){let z=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let C=!1;z.length!==B.cameras.length&&(B.cameras.length=0,C=!0);for(let rt=0;rt<z.length;rt++){let lt=z[rt],Lt=null;if(f!==null)Lt=f.getViewport(lt);else{let Q=u.getViewSubImage(d,lt);Lt=Q.viewport,rt===0&&(t.setRenderTargetTextures(m,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(m))}let it=R[rt];it===void 0&&(it=new ni,it.layers.enable(rt),it.viewport=new on,R[rt]=it),it.matrix.fromArray(lt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(lt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),rt===0&&(B.matrix.copy(it.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),C===!0&&B.cameras.push(it)}let L=s.enabledFeatures;if(L&&L.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let rt=u.getDepthInformation(z[0]);rt&&rt.isValid&&rt.texture&&x.init(rt,s.renderState)}if(L&&L.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let rt=0;rt<z.length;rt++){let lt=z[rt].camera;if(lt){let Lt=_[lt];Lt||(Lt=new za,_[lt]=Lt);let it=u.getCameraImage(lt);Lt.sourceTexture=it}}}}for(let z=0;z<v.length;z++){let C=S[z],L=v[z];C!==null&&L!==void 0&&L.update(C,T,l||o)}j&&j(K,T),T.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:T}),p=null}let q=new Y1;q.setAnimationLoop(J),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},s_=new le,ip=new fe;ip.set(-1,0,0,0,1,0,0,0,1);a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;Uf=class{constructor(t={}){let{canvas:n=u1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=f,x=new Set([Ql,Kl,$l]),_=new Set([vi,os,Ho,Gr,jl,Zl]),w=new Uint32Array(4),E=new Int32Array(4),m={textures:[],min:[],max:[],resolution:[]},v=null,S=null,y=[],M=[],A=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,R=null,B=null,N=null,W=null;this._outputColorSpace=ke;let V=0,k=0,U=null,F=-1,H=null,j=new on,J=new on,q=null,K=new $t(0),T=0,z=n.width,C=n.height,L=1,Y=null,ut=null,rt=new on(0,0,z,C),lt=new on(0,0,z,C),Lt=!1,it=new cr,Q=new Tl,at=!1,xt=!1,_t=new le,kt=new G,Bt=new on,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function jt(){return U===null?L:1}let Z=i;function ze(D,$){return n.getContext(D,$)}let Se,qe,Rt,mn,ee,ae,O,I,et,yt,gt,Tt,Pt,ht,dt,Et,X,pt,ft,At,wt,bt,qt;try{let D={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Qt,!1),n.addEventListener("webglcontextrestored",me,!1),n.addEventListener("webglcontextcreationerror",Nt,!1),Z===null){let $="webgl2";if(Z=ze($,D),Z===null)throw ze($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(D){throw n.removeEventListener("webglcontextlost",Qt,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Nt,!1),re("WebGLRenderer: "+D.message),D}function ge(){Se=new yx(Z),Se.init(),wt=new e_(Z,Se),qe=new cx(Z,Se,t,wt),Rt=new Q6(Z,Se),qe.reversedDepthBuffer&&d&&Rt.buffers.depth.setReversed(!0),B=Z.createFramebuffer(),N=Z.createFramebuffer(),W=Z.createFramebuffer(),mn=new Sx(Z),ee=new z6,ae=new t_(Z,Se,Rt,ee,qe,wt,mn),O=new _x(b),I=new T4(Z),bt=new ox(Z,I),et=new vx(Z,I,mn,bt),yt=new Tx(Z,et,I,bt,mn),pt=new wx(Z,qe,ae),dt=new lx(ee),gt=new B6(b,O,Se,qe,bt,dt),Tt=new r_(b,ee),Pt=new G6,ht=new Y6(Se),X=new rx(b,O,Rt,yt,p,a),Et=new K6(b,yt,qe),qt=new o_(Z,mn,qe,Rt),ft=new ax(Z,Se,mn),At=new Mx(Z,Se,mn),mn.programs=gt.programs,b.capabilities=qe,b.extensions=Se,b.properties=ee,b.renderLists=Pt,b.shadowMap=Et,b.state=Rt,b.info=mn}g!==vi&&(A=new Ex(g,n.width,n.height,c,s,r));let St=new qu(b,Z);this.xr=St,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let D=Se.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Se.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(D){D!==void 0&&(L=D,this.setSize(z,C,!1))},this.getSize=function(D){return D.set(z,C)},this.setSize=function(D,$,ot=!0){if(St.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,C=$,n.width=Math.floor(D*L),n.height=Math.floor($*L),ot===!0&&(n.style.width=D+"px",n.style.height=$+"px"),A!==null&&A.setSize(n.width,n.height),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(z*L,C*L).floor()},this.setDrawingBufferSize=function(D,$,ot){z=D,C=$,L=ot,n.width=Math.floor(D*ot),n.height=Math.floor($*ot),this.setViewport(0,0,D,$)},this.setEffects=function(D){if(g===vi){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let $=0;$<D.length;$++)if(D[$].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(j)},this.getViewport=function(D){return D.copy(rt)},this.setViewport=function(D,$,ot,tt){D.isVector4?rt.set(D.x,D.y,D.z,D.w):rt.set(D,$,ot,tt),Rt.viewport(j.copy(rt).multiplyScalar(jt()).round())},this.getScissor=function(D){return D.copy(lt)},this.setScissor=function(D,$,ot,tt){D.isVector4?lt.set(D.x,D.y,D.z,D.w):lt.set(D,$,ot,tt),Rt.scissor(J.copy(lt).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(D){Rt.setScissorTest(Lt=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){ut=D},this.getClearColor=function(D){return D.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ot=!0){let tt=0;if(D){let nt=!1;if(U!==null){let It=U.texture.format;nt=x.has(It)}if(nt){let It=U.texture.type,Gt=_.has(It),Ct=X.getClearColor(),Ft=X.getClearAlpha(),Wt=Ct.r,ue=Ct.g,Ee=Ct.b;Gt?(w[0]=Wt,w[1]=ue,w[2]=Ee,w[3]=Ft,Z.clearBufferuiv(Z.COLOR,0,w)):(E[0]=Wt,E[1]=ue,E[2]=Ee,E[3]=Ft,Z.clearBufferiv(Z.COLOR,0,E))}else tt|=Z.COLOR_BUFFER_BIT}$&&(tt|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&Z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),R=D},this.dispose=function(){n.removeEventListener("webglcontextlost",Qt,!1),n.removeEventListener("webglcontextrestored",me,!1),n.removeEventListener("webglcontextcreationerror",Nt,!1),X.dispose(),Pt.dispose(),ht.dispose(),ae.dispose(),ee.dispose(),O.dispose(),yt.dispose(),et.dispose(),bt.dispose(),qt.dispose(),gt.dispose(),St.dispose(),St.removeEventListener("sessionstart",Hd),St.removeEventListener("sessionend",Wd),Ar.stop()};function Qt(D){D.preventDefault(),Au("WebGLRenderer: Context Lost."),P=!0}function me(){Au("WebGLRenderer: Context Restored."),P=!1;let D=mn.autoReset,$=Et.enabled,ot=Et.autoUpdate,tt=Et.needsUpdate,nt=Et.type;ge(),mn.autoReset=D,Et.enabled=$,Et.autoUpdate=ot,Et.needsUpdate=tt,Et.type=nt}function Nt(D){re("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function We(D){let $=D.target;$.removeEventListener("dispose",We),Un($)}function Un(D){Ks(D),ee.remove(D)}function Ks(D){let $=ee.get(D).programs;$!==void 0&&($.forEach(function(ot){gt.releaseProgram(ot)}),D.isShaderMaterial&&gt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ot,tt,nt,It){$===null&&($=oe);let Gt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ct=Jm(D,$,ot,tt,nt);Rt.setMaterial(tt,Gt);let Ft=ot.index,Wt=1;if(tt.wireframe===!0){if(Ft=et.getWireframeAttribute(ot),Ft===void 0)return;Wt=2}let ue=ot.drawRange,Ee=ot.attributes.position,Vt=ue.start*Wt,Ae=(ue.start+ue.count)*Wt;It!==null&&(Vt=Math.max(Vt,It.start*Wt),Ae=Math.min(Ae,(It.start+It.count)*Wt)),Ft!==null?(Vt=Math.max(Vt,0),Ae=Math.min(Ae,Ft.count)):Ee!=null&&(Vt=Math.max(Vt,0),Ae=Math.min(Ae,Ee.count));let bn=Ae-Vt;if(bn<0||bn===1/0)return;bt.setup(nt,tt,Ct,ot,Ft);let je,Ye=ft;if(Ft!==null&&(je=I.get(Ft),Ye=At,Ye.setIndex(je)),nt.isMesh)tt.wireframe===!0?(Rt.setLineWidth(tt.wireframeLinewidth*jt()),Ye.setMode(Z.LINES)):Ye.setMode(Z.TRIANGLES);else if(nt.isLine){let Kn=tt.linewidth;Kn===void 0&&(Kn=1),Rt.setLineWidth(Kn*jt()),nt.isLineSegments?Ye.setMode(Z.LINES):nt.isLineLoop?Ye.setMode(Z.LINE_LOOP):Ye.setMode(Z.LINE_STRIP)}else nt.isPoints?Ye.setMode(Z.POINTS):nt.isSprite&&Ye.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ye.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let Kn=nt._multiDrawStarts,Ht=nt._multiDrawCounts,ui=nt._multiDrawCount,Oe=Ft?I.get(Ft).bytesPerElement:1,Cr=ee.get(tt).currentProgram.getUniforms();for(let Qn=0;Qn<ui;Qn++)Cr.setValue(Z,"_gl_DrawID",Qn),Ye.render(Kn[Qn]/Oe,Ht[Qn])}else if(nt.isInstancedMesh)Ye.renderInstances(Vt,bn,nt.count);else if(ot.isInstancedBufferGeometry){let Kn=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ht=Math.min(ot.instanceCount,Kn);Ye.renderInstances(Vt,bn,Ht)}else Ye.render(Vt,bn)};function Vd(D,$,ot,tt){R!==null&&D.isNodeMaterial&&R.setObject(tt,D),at===!0&&dt.setState(D,ot,!1),D.transparent===!0&&D.side===ri&&D.forceSinglePass===!1?(D.side=qn,D.needsUpdate=!0,ua(D,$,tt),D.side=ur,D.needsUpdate=!0,ua(D,$,tt),D.side=ri):ua(D,$,tt)}this.compile=function(D,$,ot=null){ot===null&&(ot=D),R!==null&&R.renderStart(D,$,ot),S=ht.get(ot),S.init($),M.push(S),ot.traverseVisible(function(nt){nt.isLight&&nt.layers.test($.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),D!==ot&&D.traverseVisible(function(nt){nt.isLight&&nt.layers.test($.layers)&&(S.pushLight(nt),nt.castShadow&&S.pushShadow(nt))}),S.setupLights(),R!==null&&R.updateLights(S.state.lightsArray),xt=this.localClippingEnabled,at=dt.init(this.clippingPlanes,xt),at===!0&&dt.setGlobalState(this.clippingPlanes,$),R!==null&&Et.render(S.state.shadowsArray,ot,$);let tt=new Set;return D.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let It=nt.material;if(It)if(Array.isArray(It))for(let Gt=0;Gt<It.length;Gt++){let Ct=It[Gt];Vd(Ct,ot,$,nt),tt.add(Ct)}else Vd(It,ot,$,nt),tt.add(It)}),S=M.pop(),R!==null&&R.renderEnd(),tt},this.compileAsync=function(D,$,ot=null){let tt=this.compile(D,$,ot);return new Promise(nt=>{function It(){if(tt.forEach(function(Gt){let Ft=ee.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&tt.delete(Gt)}),tt.size===0){nt(D);return}setTimeout(It,10)}Se.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let Mh=null;function jm(D){Mh&&Mh(D)}function Hd(){Ar.stop()}function Wd(){Ar.start()}let Ar=new Y1;Ar.setAnimationLoop(jm),typeof self<"u"&&Ar.setContext(self),this.setAnimationLoop=function(D){Mh=D,St.setAnimationLoop(D),D===null?Ar.stop():Ar.start()},St.addEventListener("sessionstart",Hd),St.addEventListener("sessionend",Wd),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(D,$);let ot=St.enabled===!0&&St.isPresenting===!0,tt=A!==null&&(U===null||ot)&&A.begin(b,U);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera($),$=St.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,$,U),S=ht.get(D,M.length),S.init($),S.state.textureUnits=ae.getTextureUnits(),M.push(S),_t.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Q.setFromArrayCamera($):it.setFromProjectionMatrix(_t,Wi,$.reversedDepth),xt=this.localClippingEnabled,at=dt.init(this.clippingPlanes,xt),v=Pt.get(D,y.length),v.init(),y.push(v),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let Gt=b.xr.getDepthSensingMesh();Gt!==null&&Sh(Gt,$,-1/0,b.sortObjects)}Sh(D,$,0,b.sortObjects),v.finish(),R!==null&&R.updateLights(S.state.lightsArray),b.sortObjects===!0&&v.sort(Y,ut),Xt=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,Xt&&X.addToRenderList(v,D),this.info.autoReset===!0&&this.info.reset(),at===!0&&dt.beginShadows();let nt=S.state.shadowsArray;if(Et.render(nt,D,$),at===!0&&dt.endShadows(),(tt&&A.hasRenderPass())===!1){let Gt=v.opaque,Ct=v.transmissive;if(S.setupLights(),$.isArrayCamera){let Ft=$.cameras;if(Ct.length>0)for(let Wt=0,ue=Ft.length;Wt<ue;Wt++){let Ee=Ft[Wt];qd(Gt,Ct,D,Ee)}Xt&&X.render(D);for(let Wt=0,ue=Ft.length;Wt<ue;Wt++){let Ee=Ft[Wt];Xd(v,D,Ee,Ee.viewport)}}else Ct.length>0&&qd(Gt,Ct,D,$),Xt&&X.render(D),Xd(v,D,$)}U!==null&&k===0&&(ae.updateMultisampleRenderTarget(U),ae.updateRenderTargetMipmap(U)),tt&&A.end(b),D.isScene===!0&&D.onAfterRender(b,D,$),bt.resetDefaultState(),F=-1,H=null,M.pop(),M.length>0?(S=M[M.length-1],ae.setTextureUnits(S.state.textureUnits),at===!0&&dt.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?v=y[y.length-1]:v=null,R!==null&&R.renderEnd()};function Sh(D,$,ot,tt){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){let Gt=$.isArrayCamera?Q:it;if(!D.frustumCulled||D.intersectsFrustum(Gt)){tt&&Bt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(_t);let Ct=yt.update(D),Ft=D.material;Ft.visible&&v.push(D,Ct,Ft,ot,Bt.z,null,$)}}else if(D.isMesh||D.isLine||D.isPoints){let Gt=$.isArrayCamera?Q:it;if(!D.frustumCulled||D.intersectsFrustum(Gt)){let Ct=yt.update(D),Ft=D.material;if(tt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Bt.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Bt.copy(Ct.boundingSphere.center)),Bt.applyMatrix4(D.matrixWorld).applyMatrix4(_t)),Array.isArray(Ft)){let Wt=Ct.groups;for(let ue=0,Ee=Wt.length;ue<Ee;ue++){let Vt=Wt[ue],Ae=Ft[Vt.materialIndex];Ae&&Ae.visible&&v.push(D,Ct,Ae,ot,Bt.z,Vt,$)}}else Ft.visible&&v.push(D,Ct,Ft,ot,Bt.z,null,$)}}}let It=D.children;for(let Gt=0,Ct=It.length;Gt<Ct;Gt++)Sh(It[Gt],$,ot,tt)}function Xd(D,$,ot,tt){let{opaque:nt,transmissive:It,transparent:Gt}=D;S.setupLightsView(ot),at===!0&&dt.setGlobalState(b.clippingPlanes,ot),tt&&Rt.viewport(j.copy(tt)),nt.length>0&&Bc(nt,$,ot),It.length>0&&Bc(It,$,ot),Gt.length>0&&Bc(Gt,$,ot),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function qd(D,$,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[tt.id]===void 0){let Vt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[tt.id]=new Pi(1,1,{generateMipmaps:!0,type:Vt?as:vi,minFilter:mi,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let It=S.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||j;It.setSize(Gt.z*b.transmissionResolutionScale,Gt.w*b.transmissionResolutionScale);let Ct=b.getRenderTarget(),Ft=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(It),b.getClearColor(K),T=b.getClearAlpha(),T<1&&b.setClearColor(16777215,.5),b.clear(),Xt&&X.render(ot);let ue=b.toneMapping;b.toneMapping=ws;let Ee=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),S.setupLightsView(tt),at===!0&&dt.setGlobalState(b.clippingPlanes,tt),Bc(D,ot,tt),ae.updateMultisampleRenderTarget(It),ae.updateRenderTargetMipmap(It),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Ae=0,bn=$.length;Ae<bn;Ae++){let je=$[Ae],{object:Ye,geometry:Kn,material:Ht,group:ui}=je;if(Ht.side===ri&&Ye.layers.test(tt.layers)){let Oe=Ht.side;Ht.side=qn,Ht.needsUpdate=!0,Yd(Ye,ot,tt,Kn,Ht,ui),Ht.side=Oe,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(ae.updateMultisampleRenderTarget(It),ae.updateRenderTargetMipmap(It))}b.setRenderTarget(Ct,Ft,Wt),b.setClearColor(K,T),Ee!==void 0&&(tt.viewport=Ee),b.toneMapping=ue}function Bc(D,$,ot){let tt=$.isScene===!0?$.overrideMaterial:null;for(let nt=0,It=D.length;nt<It;nt++){let Gt=D[nt],{object:Ct,geometry:Ft,group:Wt}=Gt,ue=Gt.material;ue.allowOverride===!0&&tt!==null&&(ue=tt),Ct.layers.test(ot.layers)&&Yd(Ct,$,ot,Ft,ue,Wt)}}function Yd(D,$,ot,tt,nt,It){R!==null&&nt.isNodeMaterial&&R.setObject(D,nt),D.onBeforeRender(b,$,ot,tt,nt,It),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),nt.onBeforeRender(b,$,ot,tt,D,It),nt.transparent===!0&&nt.side===ri&&nt.forceSinglePass===!1?(nt.side=qn,nt.needsUpdate=!0,b.renderBufferDirect(ot,$,tt,nt,D,It),nt.side=ur,nt.needsUpdate=!0,b.renderBufferDirect(ot,$,tt,nt,D,It),nt.side=ri):b.renderBufferDirect(ot,$,tt,nt,D,It),D.onAfterRender(b,$,ot,tt,nt,It)}function jd(D){let $=0;for(let ot of D)ot.texture!==null&&$++;return $}function ua(D,$,ot){$.isScene!==!0&&($=oe);let tt=ee.get(D),nt=S.state.lights,It=S.state.shadowsArray,Gt=nt.state.version,Ct=gt.getParameters(D,nt.state,It,$,ot,S.state.lightProbeGridArray),Ft=gt.getProgramCacheKey(Ct),Wt=tt.programs;tt.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?$.environment:null,tt.fog=$.fog;let ue=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;tt.envMap=O.get(D.envMap||tt.environment,ue),tt.envMapRotation=tt.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Wt===void 0&&(D.addEventListener("dispose",We),Wt=new Map,tt.programs=Wt,tt.programVariants=new Map);let Ee=Wt.get(Ft);if(Ee!==void 0){if(tt.currentProgram===Ee&&tt.lightsStateVersion===Gt)return Jd(D,Ct),Ee}else Ct.uniforms=gt.getUniforms(D),R!==null&&D.isNodeMaterial&&R.build(D,ot,Ct),D.onBeforeCompile(Ct,b),Ee=gt.acquireProgram(Ct,Ft),Wt.set(Ft,Ee),tt.uniforms=Ct.uniforms;let Vt=tt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Vt.clippingPlanes=dt.uniform),Jd(D,Ct),tt.needsLights=Km(D),tt.lightsStateVersion=Gt,tt.needsLights&&(Vt.ambientLightColor.value=nt.state.ambient,Vt.lightProbe.value=nt.state.probe,Vt.sunLights.value=nt.state.sun,Vt.sunLightShadows.value=nt.state.sunShadow,Vt.directionalLights.value=nt.state.directional,Vt.directionalLightShadows.value=nt.state.directionalShadow,Vt.spotLights.value=nt.state.spot,Vt.spotLightShadows.value=nt.state.spotShadow,Vt.rectAreaLights.value=nt.state.rectArea,Vt.ltc_1.value=nt.state.rectAreaLTC1,Vt.ltc_2.value=nt.state.rectAreaLTC2,Vt.pointLights.value=nt.state.point,Vt.pointLightShadows.value=nt.state.pointShadow,Vt.hemisphereLights.value=nt.state.hemi,Vt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Vt.sunShadowCascade.value=nt.state.sunShadowCascade,Vt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Vt.spotLightMatrix.value=nt.state.spotLightMatrix,Vt.spotLightMap.value=nt.state.spotLightMap,Vt.pointShadowMatrix.value=nt.state.pointShadowMatrix),tt.numLightProbeGrids=jd(S.state.lightProbeGridArray),tt.currentProgram=Ee,tt.uniformsList=null,Ee}function Zm(D,$,ot,tt,nt){let It=ee.get(D),Gt=It.currentProgram.id+","+tt+","+nt,Ct=It.programVariants.get(Gt);return Ct===void 0?(Ct=ua(D,$,ot),It.programVariants.set(Gt,Ct)):(It.currentProgram=Ct,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=nt),Ct}function Zd(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=Wo.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Jd(D,$){let ot=ee.get(D);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Jm(D,$,ot,tt,nt){$.isScene!==!0&&($=oe),ae.resetTextureUnits();let It=$.fog,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?$.environment:null,Ct=U===null?b.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ce.workingColorSpace,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Wt=O.get(tt.envMap||Gt,Ft),ue=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Ee=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!ot.morphAttributes.position,Ae=!!ot.morphAttributes.normal,bn=!!ot.morphAttributes.color,je=ws;tt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(je=b.toneMapping);let Ye=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Kn=Ye!==void 0?Ye.length:0,Ht=ee.get(tt),ui=S.state.lights;if(at===!0&&(xt===!0||D!==H)){let un=D===H&&tt.id===F;dt.setState(tt,D,un)}let Oe=!1,Cr=!1;tt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==ui.state.version||nt.isBatchedMesh&&Ht.batching===!1||!nt.isBatchedMesh&&Ht.batching===!0||nt.isBatchedMesh&&Ht.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Ht.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Ht.instancing===!1||!nt.isInstancedMesh&&Ht.instancing===!0||nt.isSkinnedMesh&&Ht.skinning===!1||!nt.isSkinnedMesh&&Ht.skinning===!0||nt.isInstancedMesh&&Ht.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Ht.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Ht.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Ht.instancingMorph===!1&&nt.morphTexture!==null||Ht.envMap!==Wt||tt.fog===!0&&Ht.fog!==It||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==dt.numPlanes||Ht.numIntersection!==dt.numIntersection)||Ht.vertexAlphas!==ue||Ht.vertexTangents!==Ee||Ht.morphTargets!==Vt||Ht.morphNormals!==Ae||Ht.morphColors!==bn||Ht.morphTargetsCount!==Kn||Ht.numLightProbeGrids!==jd(S.state.lightProbeGridArray)?Oe=!0:(Ht.outputColorSpace!==Ct||Ht.toneMapping!==je)&&(Cr=!0):(Oe=!0,Ht.__version=tt.version);let Qn=Ht.currentProgram;(Oe===!0||Cr===!0)&&(Qn=Cr===!0?Zm(tt,$,nt,Ct,je):ua(tt,$,nt),R&&tt.isNodeMaterial&&R.onUpdateProgram(tt,Qn,Ht));let zc=!1,Qs=!1,Rr=!1,De=Qn.getUniforms(),Hn=Ht.uniforms;if(Rt.useProgram(Qn.program)&&(zc=!0,Qs=!0,Rr=!0),tt.id!==F&&(F=tt.id,Qs=!0),zc||H!==D){Rt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),De.setValue(Z,"projectionMatrix",D.projectionMatrix),De.setValue(Z,"viewMatrix",D.matrixWorldInverse);let Fn=De.map.cameraPosition;Fn!==void 0&&Fn.setValue(Z,kt.setFromMatrixPosition(D.matrixWorld)),qe.logarithmicDepthBuffer&&De.setValue(Z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&De.setValue(Z,"isOrthographic",D.isOrthographicCamera===!0),H!==D&&(H=D,Qs=!0,Rr=!0)}if(Ht.needsLights&&(ui.state.sunShadowMap.length>0&&De.setValue(Z,"sunShadowMap",ui.state.sunShadowMap,ae),ui.state.directionalShadowMap.length>0&&De.setValue(Z,"directionalShadowMap",ui.state.directionalShadowMap,ae),ui.state.spotShadowMap.length>0&&De.setValue(Z,"spotShadowMap",ui.state.spotShadowMap,ae),ui.state.pointShadowMap.length>0&&De.setValue(Z,"pointShadowMap",ui.state.pointShadowMap,ae)),nt.isSkinnedMesh){De.setOptional(Z,nt,"bindMatrix"),De.setOptional(Z,nt,"bindMatrixInverse");let un=nt.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),De.setValue(Z,"boneTexture",un.boneTexture,ae))}nt.isBatchedMesh&&(De.setOptional(Z,nt,"batchingTexture"),De.setValue(Z,"batchingTexture",nt._matricesTexture,ae),De.setOptional(Z,nt,"batchingIdTexture"),De.setValue(Z,"batchingIdTexture",nt._indirectTexture,ae),De.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&De.setValue(Z,"batchingColorTexture",nt._colorsTexture,ae));let ts=ot.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&pt.update(nt,ot,Qn),(Qs||Ht.receiveShadow!==nt.receiveShadow)&&(Ht.receiveShadow=nt.receiveShadow,De.setValue(Z,"receiveShadow",nt.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&$.environment!==null&&(Hn.envMapIntensity.value=$.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=c_()),Qs){if(De.setValue(Z,"toneMappingExposure",b.toneMappingExposure),Ht.needsLights&&$m(Hn,Rr),It&&tt.fog===!0&&Tt.refreshFogUniforms(Hn,It),Tt.refreshMaterialUniforms(Hn,tt,L,C,S.state.transmissionRenderTarget[D.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let un=m,Fn=0;for(let Ls of S.state.lightProbeGridArray)Ls.texture!==null&&(un.textures[Fn]=Ls.texture,un.min[Fn]=Ls.boundingBox.min,un.max[Fn]=Ls.boundingBox.max,un.resolution[Fn]=Ls.resolution,Fn++);for(let Ls in un)un[Ls].length=Fn;Hn.probesSH.value=un.textures,Hn.probesMin.value=un.min,Hn.probesMax.value=un.max,Hn.probesResolution.value=un.resolution}Wo.upload(Z,Zd(Ht),Hn,ae)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Wo.upload(Z,Zd(Ht),Hn,ae),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&De.setValue(Z,"center",nt.center),De.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),De.setValue(Z,"normalMatrix",nt.normalMatrix),De.setValue(Z,"modelMatrix",nt.matrixWorld),tt.uniformsGroups!==void 0){let un=tt.uniformsGroups;for(let Fn=0,Ls=un.length;Fn<Ls;Fn++){let Kd=un[Fn];qt.update(Kd,Qn),qt.bind(Kd,Qn)}}return Qn}function $m(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.sunLights.needsUpdate=$,D.sunLightShadows.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Km(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,$,ot){let tt=ee.get(D);tt.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ee.get(D.texture).__webglTexture=$,ee.get(D.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let ot=ee.get(D);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,ot=0){U=D,V=$,k=ot;let tt=null,nt=!1,It=!1;if(D){let Ct=ee.get(D);if(Ct.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(Z.FRAMEBUFFER,Ct.__webglFramebuffer),j.copy(D.viewport),J.copy(D.scissor),q=D.scissorTest,Rt.viewport(j),Rt.scissor(J),Rt.setScissorTest(q),F=-1;return}else if(Ct.__webglFramebuffer===void 0)ae.setupRenderTarget(D);else if(Ct.__hasExternalTextures)ae.rebindTextures(D,ee.get(D.texture).__webglTexture,ee.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ue=D.depthTexture;if(Ct.__boundDepthTexture!==ue){if(ue!==null&&ee.has(ue)&&(D.width!==ue.image.width||D.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(D)}}let Ft=D.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let Wt=ee.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Wt[$])?tt=Wt[$][ot]:tt=Wt[$],nt=!0):D.samples>0&&ae.useMultisampledRTT(D)===!1?tt=ee.get(D).__webglMultisampledFramebuffer:Array.isArray(Wt)?tt=Wt[ot]:tt=Wt,j.copy(D.viewport),J.copy(D.scissor),q=D.scissorTest}else j.copy(rt).multiplyScalar(L).floor(),J.copy(lt).multiplyScalar(L).floor(),q=Lt;if(ot!==0&&(tt=B),Rt.bindFramebuffer(Z.FRAMEBUFFER,tt)&&Rt.drawBuffers(D,tt),Rt.viewport(j),Rt.scissor(J),Rt.setScissorTest(q),nt){let Ct=ee.get(D.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ct.__webglTexture,ot)}else if(It){let Ct=$;for(let Ft=0;Ft<D.textures.length;Ft++){let Wt=ee.get(D.textures[Ft]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ft,Wt.__webglTexture,ot,Ct)}}else if(D!==null&&ot!==0){let Ct=ee.get(D.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ct.__webglTexture,ot)}F=-1};function $d(D){let $=ee.get(D);return($.__readFormat!==D.format||$.__readType!==D.type)&&($.__readFormat=D.format,$.__readType=D.type,$.__formatReadable=qe.textureFormatReadable(D.format),$.__typeReadable=qe.textureTypeReadable(D.type)),$}this.readRenderTargetPixels=function(D,$,ot,tt,nt,It,Gt,Ct=0){if(!(D&&D.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){Rt.bindFramebuffer(Z.FRAMEBUFFER,Ft);try{let Wt=D.textures[Ct],ue=Wt.format,Ee=Wt.type;D.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ct);let Vt=$d(Wt);if(Vt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-tt&&ot>=0&&ot<=D.height-nt&&Z.readPixels($,ot,tt,nt,wt.convert(ue),wt.convert(Ee),It)}finally{let Wt=U!==null?ee.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(Z.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ot,tt,nt,It,Gt,Ct=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ee.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if($>=0&&$<=D.width-tt&&ot>=0&&ot<=D.height-nt){Rt.bindFramebuffer(Z.FRAMEBUFFER,Ft);let Wt=D.textures[Ct],ue=Wt.format,Ee=Wt.type;D.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ct);let Vt=$d(Wt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ae),Z.bufferData(Z.PIXEL_PACK_BUFFER,It.byteLength,Z.STREAM_READ),Z.readPixels($,ot,tt,nt,wt.convert(ue),wt.convert(Ee),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let bn=U!==null?ee.get(U).__webglFramebuffer:null;Rt.bindFramebuffer(Z.FRAMEBUFFER,bn);let je=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await p1(Z,je,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ae),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,It),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ae),Z.deleteSync(je),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ot=0){let tt=Math.pow(2,-ot),nt=Math.floor(D.image.width*tt),It=Math.floor(D.image.height*tt),Gt=$!==null?$.x:0,Ct=$!==null?$.y:0;ae.setTexture2D(D,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,ot,0,0,Gt,Ct,nt,It),Rt.unbindTexture()},this.copyTextureToTexture=function(D,$,ot=null,tt=null,nt=0,It=0){let Gt,Ct,Ft,Wt,ue,Ee,Vt,Ae,bn,je=D.isCompressedTexture?D.mipmaps[It]:D.image;if(ot!==null)Gt=ot.max.x-ot.min.x,Ct=ot.max.y-ot.min.y,Ft=ot.isBox3?ot.max.z-ot.min.z:1,Wt=ot.min.x,ue=ot.min.y,Ee=ot.isBox3?ot.min.z:0;else{let De=Math.pow(2,-nt);Gt=Math.floor(je.width*De),Ct=Math.floor(je.height*De),D.isDataArrayTexture?Ft=je.depth:D.isData3DTexture?Ft=Math.floor(je.depth*De):Ft=1,Wt=0,ue=0,Ee=0}tt!==null?(Vt=tt.x,Ae=tt.y,bn=tt.z):(Vt=0,Ae=0,bn=0);let Ye=wt.convert($.format),Kn=wt.convert($.type),Ht;$.isData3DTexture?(ae.setTexture3D($,0),Ht=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ae.setTexture2DArray($,0),Ht=Z.TEXTURE_2D_ARRAY):(ae.setTexture2D($,0),Ht=Z.TEXTURE_2D),Rt.activeTexture(Z.TEXTURE0),Rt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Rt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Rt.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let ui=Rt.getParameter(Z.UNPACK_ROW_LENGTH),Oe=Rt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Cr=Rt.getParameter(Z.UNPACK_SKIP_PIXELS),Qn=Rt.getParameter(Z.UNPACK_SKIP_ROWS),zc=Rt.getParameter(Z.UNPACK_SKIP_IMAGES);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,je.width),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,je.height),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Wt),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,ue),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ee);let Qs=D.isDataArrayTexture||D.isData3DTexture,Rr=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let De=ee.get(D),Hn=ee.get($),ts=ee.get(De.__renderTarget),un=ee.get(Hn.__renderTarget);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,ts.__webglFramebuffer),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Fn=0;Fn<Ft;Fn++)Qs&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get(D).__webglTexture,nt,Ee+Fn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ee.get($).__webglTexture,It,bn+Fn)),Z.blitFramebuffer(Wt,ue,Wt+Gt,ue+Ct,Vt,Ae,Vt+Gt,Ae+Ct,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||D.isRenderTargetTexture||ee.has(D)){let De=ee.get(D),Hn=ee.get($);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,N),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,W);for(let ts=0;ts<Ft;ts++)Qs?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,De.__webglTexture,nt,Ee+ts):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,De.__webglTexture,nt),Rr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Hn.__webglTexture,It,bn+ts):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Hn.__webglTexture,It),nt!==0?Z.blitFramebuffer(Wt,ue,Wt+Gt,ue+Ct,Vt,Ae,Vt+Gt,Ae+Ct,Z.COLOR_BUFFER_BIT,Z.NEAREST):Rr?Z.copyTexSubImage3D(Ht,It,Vt,Ae,bn+ts,Wt,ue,Gt,Ct):Z.copyTexSubImage2D(Ht,It,Vt,Ae,Wt,ue,Gt,Ct);Rt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Rr?D.isDataTexture||D.isData3DTexture?Z.texSubImage3D(Ht,It,Vt,Ae,bn,Gt,Ct,Ft,Ye,Kn,je.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ht,It,Vt,Ae,bn,Gt,Ct,Ft,Ye,je.data):Z.texSubImage3D(Ht,It,Vt,Ae,bn,Gt,Ct,Ft,Ye,Kn,je):D.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,It,Vt,Ae,Gt,Ct,Ye,Kn,je.data):D.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,It,Vt,Ae,je.width,je.height,Ye,je.data):Z.texSubImage2D(Z.TEXTURE_2D,It,Vt,Ae,Gt,Ct,Ye,Kn,je);Rt.pixelStorei(Z.UNPACK_ROW_LENGTH,ui),Rt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Oe),Rt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Cr),Rt.pixelStorei(Z.UNPACK_SKIP_ROWS,Qn),Rt.pixelStorei(Z.UNPACK_SKIP_IMAGES,zc),It===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Z.generateMipmap(Ht),Rt.unbindTexture()},this.initRenderTarget=function(D){ee.get(D).__webglFramebuffer===void 0&&ae.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ae.setTextureCube(D,0):D.isData3DTexture?ae.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ae.setTexture2DArray(D,0):ae.setTexture2D(D,0),Rt.unbindTexture()},this.resetState=function(){V=0,k=0,U=null,Rt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ce._getUnpackColorSpace()}}});function mc(e){let t=document.createElement("canvas");return t.width=t.height=e,t.getContext("2d")}function Yu(e){let t=new an(e.canvas);return t.wrapS=t.wrapT=or,t.anisotropy=4,t}function rp(e,t){e.background=new $t(9750765),e.fog=new Ia(14740210,.0025),e.add(new tc(14543615,15326925,1.58));let n=new ic(16774623,2.24);n.position.set(51,112,72),e.add(n),t.shadowMap.enabled=!0,t.shadowMap.type=Or,n.castShadow=!0;let i=n.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new Mt(new Ss(420,32,16),new qi({side:qn,depthWrite:!1,uniforms:{lightDir:{value:n.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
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
 }`}));r.renderOrder=50,e.add(r)}function Bf(e,t,n,i,s){let r=mc(e),o=e/t,c=e/n;r.fillStyle="#909090",r.fillRect(0,0,e,e);for(let u=0;u<t;u++)for(let d=0;d<n;d++){let f=Math.floor(209+Yn()*42),p=u*o,g=d*c;r.fillStyle="rgb("+f+","+f+","+(f-3)+")",r.fillRect(p+1,g+1,o-1,c-1),r.fillStyle="#ffffff38",r.fillRect(p+1,g+1,o-1,1),r.fillStyle="#00000021",r.fillRect(p+1,g+c-1,o-1,1)}let a=r.getImageData(0,0,e,e);for(let u=0;u<a.data.length;u+=4){let d=(Yn()-.5)*23;for(let f=0;f<3;f++)a.data[u+f]+=d}r.putImageData(a,0,0);let l=Yu(r),h=new Ot({map:l,bumpMap:l,bumpScale:.009,roughness:s});return h.customProgramCacheKey=()=>"cladding"+i,h.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},h}function ju(e=null){let t=mc(512);t.fillStyle="#dfdfdf",t.fillRect(0,0,512,512);for(let s=0;s<47e3;s++)t.fillStyle=["#67676788","#ffffffcf","#36363666","#fcfcfcb0"][s%4],t.fillRect(Yn()*512,Yn()*512,1+Yn()*2,1+Yn()*2);for(let s=0;s<110;s++){let r=Yn()*512,o=Yn()*512,c=8+Yn()*55,a=t.createRadialGradient(r,o,0,r,o,c);a.addColorStop(0,s%2?"#ffffff35":"#00000019"),a.addColorStop(1,"#88888800"),t.fillStyle=a,t.fillRect(r-c,o-c,2*c,2*c)}let n=Yu(t),i=new Ot({map:n,bumpMap:n,bumpScale:.004,roughness:.84});return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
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
    #include <opaque_fragment>`))},i}function l_(){let e=mc(256);for(let n=0;n<28;n++){let i=n*2.4,s=60+Yn()*54,r=128+Math.cos(i)*s,o=128+Math.sin(i)*s;e.strokeStyle="#635834",e.lineWidth=1.8,e.beginPath(),e.moveTo(128,128),e.lineTo(r,o),e.stroke();for(let c=0;c<24;c++){let a=.14+Yn()*.9,l=128+(r-128)*a+(Yn()-.5)*27,h=128+(o-128)*a+(Yn()-.5)*27,u=i+(c%2?1:-1)*(.2+Yn()*.96);e.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Yn()*5)],e.beginPath(),e.ellipse(l,h,6+Yn()*7,2+Yn()*3,u,0,Math.PI*2),e.fill()}}let t=new an(e.canvas);return t.colorSpace=ke,t}function f_(){let e=mc(512),t=94,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;e.fillStyle="#aaa6a1",e.fillRect(0,0,512,512);let i=["#676564","#e3e2dc","#494644","#dad5ce","#fffefa","#97918b"];for(let o=0;o<58e3;o++){let c=512*n(),a=512*n(),l=.42+n()**2*1.65;e.fillStyle=i[o%i.length],e.beginPath(),e.moveTo(c-l,a-l*.6),e.lineTo(c+l*.42,a-l),e.lineTo(c+l,a+l*.52),e.lineTo(c-l*.4,a+l),e.fill()}let s=Yu(e),r=new Ot({map:s,bumpMap:s,bumpScale:.0012,roughness:.67});return r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vMapUv=(abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy))*1.12;
   vBumpMapUv=vMapUv;`)},r}function op(){let e=new te,t=new te,n=new te,i=new nn,s=new te,r=new te,o=new te,c=new te,a=new te,l=new Set([9604999,12434096,12104874,11774617,10262928,6906709]),h=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,9997689,4605001]),u=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),d=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105]);function f(V,k,U,F,H){return V===pr||V===fs||V===Zu?r:l.has(V)?o:V===5790561?a:V===11646651||V===6641547||V===7828323?c:h.has(V)&&U>.45?n:(V===9538693||V===6645354)&&(U<.1||U===.21&&F>2)?s:d.has(V)?t:u.has(V)&&U>.25&&Math.max(k,F)>.28?e:H}let p=new Ka({map:l_(),alphaTest:.43,side:ri}),g=new Ot({roughness:.18,metalness:.23}),x=new ls(128,{generateMipmaps:!0,minFilter:mi}),_=new Yi(.35,540,x);g.onBeforeCompile=V=>{V.uniforms.court={value:x.texture},V.vertexShader=`varying vec3 pointWS;
`+V.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),V.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+V.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.32+.55*f);
  #include <opaque_fragment>`)};let w=new G,E=new Map([[r,f_()],[o,ju(w)],[a,Bf(512,8,8,2.64,.48)],[c,new Ot({metalness:.28,roughness:.34})],[e,Bf(512,10,14,1.4,.57)],[t,Bf(512,8,8,3.2,.9)],[n,g],[i,p]]),m=new ls(64,{generateMipmaps:!0,minFilter:mi}),v=new Yi(.15,220,m),S=new ls(128,{generateMipmaps:!0,minFilter:mi}),y=new Yi(.08,220,S),M=new ls(96,{generateMipmaps:!0,minFilter:mi}),A=new Yi(.09,150,M),b=new ls(96,{generateMipmaps:!0,minFilter:mi}),P=new Yi(.06,45,b),R=Bf(512,8,8,3.2,.32),B=R.onBeforeCompile;R.customProgramCacheKey=()=>"westPolishedTile",R.onBeforeCompile=V=>{B(V),V.uniforms.stairMap={value:b.texture},V.uniforms.turnMap={value:M.texture},V.uniforms.turnCenter={value:A.position},V.uniforms.gallery={value:m.texture},V.uniforms.lobbyMap={value:S.texture},V.uniforms.lobbyCenter={value:y.position},V.vertexShader=`varying vec3 tileWS;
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
   #include <opaque_fragment>`)},E.set(s,R);function N(V,k,U,F){w.set(F-57.52,3.7,41.25),U.visible=!1,_.position.set(1,5,4),V.shadowMap.autoUpdate=!1,V.shadowMap.needsUpdate=!0;let H=k.children.find(j=>j.geometry===s);H&&(H.visible=!1),_.update(V,k),U.visible=!0,H&&(v.position.set(-37,8.12,33.15),v.update(V,k),y.position.set(F-57.55,4.72,33.09),y.update(V,k),A.position.set(F-55.8,8.5,33.1),A.update(V,k),P.position.set(F-58.15,8.5,38.1),P.update(V,k),H.visible=!0)}function W(V){let k=mc(1024);k.fillStyle="white",k.fillRect(0,0,1024,1024),k.translate(512,512),k.scale(5,-5);for(let[j,J,q,K]of V)for(let T=1;T<9;T++){let z=T*.135;k.fillStyle="rgba(0,0,0,"+(.095-T*.009)+")",k.fillRect(j-q+.35-z,J-K+.35-z,2*(q-.35+z),2*(K-.35+z))}let U=new an(k.canvas),F=E.get(t),H=F.onBeforeCompile;F.onBeforeCompile=j=>{H(j),j.uniforms.contact={value:U},j.vertexShader=`varying vec2 aoPos;
`+j.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),j.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+j.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:f,mats:E,sprig:i,pane:n,capture:N,bakeContacts:W}}var sp,Yn,pr,fs,Zu,qo=Ie(()=>{In();sp=117,Yn=()=>(sp=sp*16807%2147483647)/2147483647;pr=16776697,fs=12498347,Zu=9205861});function cp(e){return[Ne-.13,-49.28,e-.13,e+3.44,Di,31.02]}function lp(e,t){return t>=31.06||e<-56.69||e>-53.3?null:t<Di+.42||t>hs-.34||e>sn-.33||t<Mi+.48&&Math.abs(t-Di-Math.round((t-Di)/zf)*zf)<.48&&e<ap+.24||t>Mi-.47&&t<Mi+1.13&&e>sn-.68||t>21.66&&t<22.99&&e<Ne+1.01?!1:t>26.98?e>-56.52||t>27.96:e>Ne+.5&&e<sn-.54}function fp(e,t,n){let o=(S,y,M,A,b,P,R)=>e(S,t+y,M,A,b,P,R),c=hs-Di,a=(hs+Di)/2;o((sn+Ne)/2,-.091,(Di+26.99)/2,sn-Ne,.182,26.99-Di,pr),o((sn-55.8)/2,-.091,(26.99+hs)/2,sn+55.8,.182,hs-26.99,pr),o(Ne-.04,1.7,19.1,.17,3.4,15.8,15131094),o((Ne+sn)/2,3.33,a,sn-Ne,.22,c,15131094),o(sn,.42,a,.2,.84,c,15131094),o(sn,.86,a,.25,.055,c,15920868);function l(S,y,M){let A=M-y,b=(y+M)/2;o(S,.065,b,.019,.13,A,9604999);for(let P=0;P<11;P++)o(S,.134+P*.066,b,.009,.008,A,7828586);for(let P=.09;P<A;P+=.19)o(S,.49,y+P,.011,.71,.008,7828586)}l(sn-.104,Di,hs);let h=sn-.42;o(sn-.24,.42,Mi+.55,.36,.84,.66,15131094),o(sn-.26,.856,Mi+.56,.385,.055,.67,15920868),l(h-.005,Mi+.22,Mi+.88),o(sn-.26,.065,Mi+.884,.32,.13,.016,9604999);for(let S=0;S<11;S++)o(sn-.26,.134+S*.066,Mi+.884,.32,.008,.008,7828586);o(sn-.24,.49,Mi+.884,.008,.71,.01,7828586);for(let S=1;S<104;S++)o(sn,.889,Di+S*c/104,.247,.004,.005,9013369);for(let S of[1.04,1.25])o(sn,S,(Mi+hs)/2,.045,.045,hs-Mi,11843506);for(let S=0;S<=20;S++)o(sn,1.057,Mi+S*(hs-Mi)/20,S%5?.019:.043,.395,.025,11843506);for(let S=0;S<=5;S++){let y=Di+S*zf;for(let M of S===5?[sn]:S===2||S===3?[Ne]:[Ne,sn]){let A=M===Ne&&S<=4?ap-Ne-.2:0;o(M+A/2,1.65,y,.4+A,3.3,.44,15131094);let b=M===Ne?M+.2+A:M-.2;o(b,.068,y,.021,.136,.44,9604999);for(let N=-2;N<=2;N++)o(b,1.7,y+N*.085,.012,3.12,.007,7828586);for(let N=1;N<13;N++)o(b,N*.25,y,.012,.007,.44,7828586);let P=.4+A,R=M+A/2,B=Math.round(P/.081);for(let N of[-1,1]){for(let W=1;W<B;W++)o(M-.2+W*P/B,1.65,y+N*.222,.005,3.3,.008,7828586);for(let W=1;W<13;W++)o(R,W*.25,y+N*.223,P,.006,.008,7828586);o(R,.067,y+N*.224,P,.134,.018,9604999)}if(S===4&&M===Ne){o(R,1.76,y+.233,.335,.59,.018,3169865);for(let N=0;N<4;N++)o(R-.105+.07*N,1.76,y+.245,.009,.424,.007,11187588);o(b+.013,1.13,y,.026,.122,.162,13288104);for(let N of[-.035,.035])o(b+.029,1.13,y+N,.008,.061,.047,15985107)}}if(o((Ne+sn)/2,3.12,y,sn-Ne,.32,.43,15131094),S===3){let M=y+1.96;o(Ne+.06,1.72,M,.09,1.5,3.46,4478051);for(let A=-2;A<=2;A++)o(Ne+.117,1.72,M+A*.856,.055,1.55,.044,15131094);for(let A of[.96,2.48])o(Ne+.126,A,M,.13,.055,3.49,15131094);o(Ne+.055,.49,M,.019,.96,3.48,15789795),o(Ne+.066,.06,M,.023,.12,3.48,9604999);for(let A=0;A<16;A++)o(Ne+.066,.12+A*.052,M,.007,.005,3.48,7828586);for(let A=-8;A<=8;A++)o(Ne+.067,.54,M+A*.197,.009,.84,.005,7828586)}else if(S<3){o(Ne+.055,1.19,y+1.06,.06,2.38,1.05,5792612);for(let M of[.18,1.01,2.21])o(Ne+.1,M,y+1.06,.05,.035,1.08,11843506);o(Ne+.095,1.83,y+2.64,.08,1.34,1.78,7373186),o(Ne+.15,1.83,y+2.64,.06,1.35,.052,15131094)}}for(let S=0;S<4;S++){let y=Di+1.97+S*3.92;o(Ne+.16,2.92,y,.63,.43,3.92,15131094),o(Ne+.16,2.68,y,.65,.05,3.92,11776414)}o(Ne+.39,.59,22.34,.74,1.18,.77,9983914);for(let S=0;S<3;S++)o(Ne+.77,.59,22.085+S*.255,.024,1.15,.248,13658326),o(Ne+.785,.99,22.155+S*.255,.009,.068,.022,11843506);let u=-55.48,d=-54.14,f=-56.36,p=(f+u)/2;o(p,1.788,30.93,u-f,3.576,.38,15131094);for(let S=1;S<11;S++)o(f+S*.08,1.788,31.123,.006,3.576,.007,7828586);for(let S=1;S<15;S++)o(p,S*.244,31.123,u-f,.006,.007,7828586);o(p,.064,31.128,u-f,.128,.019,8946811),o(-54.97,3.292,31.005,2.026,.56,.34,15131094),o(-54.97,3.015,31.004,2.028,.032,.355,12893610);let g=d-u,x=(u+d)/2;for(let S=0;S<=10;S++)o(u+S*g/10,.65,hs,.016,1.16,.022,15000796);for(let S of[.08,1.22])o(x,S,hs,g,.042,.038,15000796);let _=new Ot({color:11712440,metalness:.44,roughness:.28}),w=-55.806,E=-53.969,m=31.206;for(let S of[1.39,1.85]){let y=new Mt(new pe(.022,.022,E-w,16),_);y.rotation.z=Math.PI/2,y.position.set((w+E)/2,t+S,m),n.add(y);for(let[M,A]of[[w,31.12],[E,31.02]])o(M,S,(m+A)/2,.035,.038,m-A,11843506),o(M,S,A+.012,.081,.087,.024,11843506)}o(-57.66,1.61,26.87,2.11,3.22,.22,15131094);let v=-57.39;o(v,1.21,27.006,1.03,2.42,.048,4803400),o(v,1.714,27.043,.886,1.288,.034,6452611),o(v,.588,27.043,.886,.884,.034,4740180);for(let S of[v-.474,v+.474])o(S,1.223,27.067,.063,2.43,.076,11843506);for(let S of[.114,1.05,2.39])o(v,S,27.067,.954,.059,.073,11843506);o(v,1.598,27.076,.328,.451,.022,14867919);for(let S=0;S<5;S++)o(v,1.707-S*.045,27.089,.21,.007,.006,12499373);o(v-.406,1.027,27.105,.068,.262,.052,15131094),o(v-.406,1.027,27.145,.037,.183,.041,7828586),o(v,.044,27.128,1.032,.088,.184,9604999),o(-56.694,2.08,27.04,.33,.139,.04,15131094),o(-56.694,2.08,27.064,.24,.033,.01,7828586),o(v,.009,27.43,.64,.018,.39,3684410),o(-58.329,1.757,27.016,.5,.934,.051,5723724),o(-58.329,1.757,27.046,.436,.867,.017,14867915);for(let S=0;S<7;S++)o(-58.49+S*.052,1.76,27.058,.01,.57,.007,12235940);o(-59.01,1.811,27.009,.676,.729,.048,5655426);for(let S=0;S<6;S++)o(-59.01,2.039-S*.088,27.037,S===0?.32:.542,.011,.009,11709897);o(-58.804,1.063,27.052,.302,.26,.035,14537665);for(let S of[-58.88,-58.73])o(S,1.06,27.073,.044,.073,.012,8859949);o(-58.391,.76,27.35,.655,.06,.54,10319448);for(let S of[-58.67,-58.112])o(S,.38,27.34,.038,.76,.057,11843506),o(S,.04,27.34,.062,.07,.52,11843506);o(-58.391,.229,27.32,.578,.039,.356,11843506),o(-58.391,.706,27.618,.608,.061,.026,6440498),o(-58.92,.43,27.42,.35,.042,.39,9537139),o(-58.92,.718,27.26,.35,.18,.04,9537139);for(let S of[-59.07,-58.77]){o(S,.56,27.26,.025,.52,.026,11843506);for(let y of[-1,1]){let M=new Mt(new pe(.014,.014,Math.hypot(.42,.34),8),_);M.rotation.x=y*Math.atan2(.34,.42),M.position.set(S,t+.21,27.42),n.add(M)}}for(let[S,y]of[[-59.29,0],[-56.705,.19]]){let M=new Mt(new pe(.077,.082,.618,16),new Ot({color:10886696}));M.position.set(S,t+y+.337,27.184),n.add(M),o(S,y+.04,27.184,.165,.044,.167,4405555),o(S,y+.67,27.184,.068,.095,.064,3618360),y&&o(S,y+.058,27.09,.136,.082,.195,11843506),o(S,y+.72,27.184,.19,.058,.083,3618360),o(S,y+.39,27.267,.109,.23,.014,14736333)}}var Di,sn,Ne,hs,zf,Mi,ap,hp=Ie(()=>{In();qo();Di=11.2,sn=-53.94,Ne=-56.55,hs=30.88,zf=3.92,Mi=Di+4*zf,ap=Ne+.54});function Hf(e,t,n){let i=mp(n),s=i.edge;if(e===1&&t>Ni&&Math.abs(n-$i)<1.01||e===1&&t>=-59.75&&n>=34.9&&n<35.2+ye)return mt;if(t>s){let o=up(e);return i.court&&n<31+o*he?(e===1?i.low:i.landing)+$u(n-31,o)*us:e*mt}if(i.court&&e===1&&n<i.center)return i.low-$u(s-t,i.n)*i.rise;if(t<=i.turn){if(i.court)return i.mid;let o=n-i.center+Xr;return i.landing-(i.n+(o<=0?0:Math.min(Yo,1+Math.floor(o/he))))*i.rise}let r=$u(s-t,i.n)*i.rise;return(n-i.center)*i.side>0?i.landing-r:i.low+r}function id(e,t,n,i,s){if(e===1){if(i<=-58.07&&i>-59.62&&s>30.8&&s<32.26||Math.abs(i-Ji)<.54&&s>td-.23&&s<Wf+.24)return 0;if(Math.abs(s-$i)<.98&&i<=-58.4)return i>Ni+.29?1:0;if(i<-58.43&&i>-60.1&&s>=34.24&&s<34.93||i<-58.63&&i>-60.14&&s>=34.93&&s<36.76||i>Ji&&i<Ji+.74&&Math.abs(s-Es)<.31)return 0;if(i>=-59.75&&i<-58.5&&s>=34.9&&s<35.2+ye)return 1;if(i>=-57.55&&i<-52.08&&s>=33.5&&s<36.88)return s>36.04||i>-53.29&&s>34.02?0:1;let a=lp(i,s);if(a!==null)return a?1:0}if(e===2&&ed(i,s))return i>-56.25&&s>30.03||s<27.52&&i>-56.28||i>-57.73+jn||s<27.35?0:2;if(e!==1&&e!==2||i>-56)return null;let r=mp(s),o=r.edge,c=(s-r.center)*r.side;return i>o?(t<=o&&!(r.court&&e===1)&&(e=c>0?2:1),e===1&&!r.court&&i>-57.55&&s>vn-.28?s<vn+.26||s>vn+1.01||i>ai-.41?0:1:i>=-56.25?e===2?s>32.56&&s<33.5?e:0:Math.abs(s-$i)<.43?e:0:e===2&&i<Ku+.23&&s>=29.1&&s<=32.58||e===2&&i<-58.4&&s>32.22&&s<33.05||e===2&&s>=36.1&&(i>-57.81||s>38.86+ye||i<-58.22&&Math.abs(s-37.69-ye)<.47)||e===2&&i<-58.44&&s>34.22&&s<35.88?0:Math.abs(s-$i)<.89?i>-58.59?e:0:(r.court?c:-c)>1.66||i<-58.72&&(Math.abs(c)>1.64||(e===1?r.court?Math.abs(c)<.28:c>-.28:c<.28))||i>-56.65&&Math.abs(s-$i)>1.21||e===1&&r.court&&(s<27.95||s>=30.94&&s<32.39&&i>-56.6)||e===1&&s>34.35&&i>-57.55||e===1&&i<-58.65&&s>35.32&&s<37.76+ye||e===2&&s>=34.15&&s<36.1&&i>(s>35.17?-57.82:-57.57)||i>-56.94&&s>34.66&&s<35.92?0:e):Math.abs(c)>1.66||i<-63.83?0:r.court?Math.hypot(i+63.78,s-30.66)<.32?0:e===1&&n<r.center?c<.28?0:1:t>o&&c<.28&&e===2||i>r.turn-.25&&Math.abs(c)<.28?0:c>0?2:1:t>o&&(e===2?c<.28:c>-.28)||i>r.turn-.25&&Math.abs(c)<Xr+.16?0:1}function gp(e,t){let c=(E,m,v,S,y,M=10262928)=>e(E,m-.105,v,S,.21,y,M),a=new Ot({color:6831661,roughness:.31}),l=[[.021,0],[.021,.06],[.029,.073],[.029,.106],[.023,.12],[.018,.19],[.022,.27],[.034,.33],[.034,.38],[.022,.44],[.018,.52],[.021,.61],[.03,.69],[.03,.73],[.021,.77],[.018,.86],[.025,.9],[.025,1]],h=new Ja(l.map(([E,m])=>new vt(E,m)),12),u=[];function d(E,m,v,S){g([E,m,v],[E,m+.175,v],.014),g([E,m,v],[E,m+.022,v],.025),u.push(new le().makeScale(1,S-m-.17,1).setPosition(E,m+.154,v))}function f(E,m,v,S){let y=new Mt(new Xn(.058,.041,10,24,Math.PI),a);y.rotation.order="YXZ",y.rotation.x=Math.PI/2,y.rotation.y=S?-Math.PI/2:Math.PI/2,y.position.set(E,m,v),t.add(y)}let p=new Ot({color:9738651,metalness:.31,roughness:.3});function g(E,m,v=.026){let S=new G(...E),y=new G(...m),M=y.clone().sub(S),A=new Mt(new pe(v,v,M.length(),12),p);A.position.copy(S).lerp(y,.5),A.quaternion.setFromUnitVectors(new G(0,1,0),M.normalize()),t.add(A)}function x(E,m,v,S,y,M,A){if(A===p){let P=M?0:S/2,R=M?S/2:0;g([E-P,m-y/2,v-R],[E+P,m+y/2,v+R]);return}let b=new Mt(new te(Math.hypot(S,y),.078,.082),A);b.rotation.order="YXZ",b.rotation.y=M?-Math.PI/2:0,b.rotation.z=Math.atan2(y,S),b.position.set(E,m,v),t.add(b)}function _(E,m,v,S){let y=(R,B,N,W)=>{S?e(E,B,m+R,.085,W,N,10262928):(e(E+R,B,m+.009,N,W,.067,14341821),e(E+R,B,m-.0335,N,W,.018,8420980))};if(S){let R=(B,N,W,V)=>{e(E,N,m+B,.084,V,W,9473147),e(E+.048,N,m+B,.012,V,W,12767151)};for(let B=0;B<=20;B++){let N=(B-10)*.2;R(N,5.26,.073,3.12),y(N,9.14,.073,3.16)}for(let B=0;B<=16;B++)R(0,mt+B*.195,v,.073),y(0,7.56+B*.1975,v,.073);e(E+.018,7.19,m,.15,.78,v,10262928),e(E+.034,7.604,m,.16,.048,v,8881790);for(let B of[-1,1])e(E+.018,7.21,m+B*1.915,.17,7.02,.17,10262928)}else{let R=Math.round(v/.28);for(let B=0;B<=R;B++)y(v*(B/R-.5),7.21,.093,7.02);for(let B=0;B<=25;B++)y(0,mt+B*.279,v,.09)}let M=new te(S?.02:v,6.86,S?v:.02,S?1:32,S?8:24,1),A=[],b=M.attributes.position;for(let R=0;R<b.count;R++){let B=(b.getY(R)+3.43)/6.86,W=(S?new $t(8815469):new $t(9544581)).lerp(new $t(16776688),Math.min(1,Math.max(0,(B-.28)*2.5)));if(!S){let V=b.getX(R),k=.5+.25*Math.cos(4*V+23*B)+.25*Math.sin(8*V-31*B),U=Math.max(0,1-Math.abs(B-.36)/.17);W.set(16776431).lerp(new $t(869e4),U*k),W.multiplyScalar(.79+.21*Math.cos(1.9*V+12*B)**2)}A.push(W.r,W.g,W.b)}M.setAttribute("color",new se(A,3));let P=new Mt(M,new An({vertexColors:!0,toneMapped:!1}));P.position.set(E-(S?.45:0),7.16,m+(S?0:.41)),S||(P.scale.x=(v/2+1)/v,P.position.x-=(v/2-1)/2),t.add(P)}fp(e,Zn,t);for(let E of[1,2]){let m=E*mt,v=31+up(E)*he;if(c(-57.4,m,(v+34.52)/2,3.2,34.52-v,E===1?6645354:9538693),E===1)c(-61.6,m,$i,5.2,4.52,6645354);else{c(-61.6,m,35.03+ye/2,5.2,1+ye,5790561),e(-67.83,6.942,32.85,17.5,.104,3.38,10066323),e(-61.64,m+1.39,34.57,5.37,3.84,.17,16775654),e(-61.64,m+1.39,31.09,5.37,3.84,.14,14999768);for(let M of[-60.15,-60.69,-61.23])e(M,m+1.98,34.47,.25,1.25,.04,5328971),e(M,m+1.98,34.44,.015,1.25,.04,10593702);e(-62.41,m+1.92,31.34,3.42,1.79,.51,16775913),e(-62.41,m+1.04,31.36,3.48,.09,.58,10262928);for(let[M,A,b]of[[34.484,-64.2,-59.18],[31.168,-60.7,-59.16],[31.606,-64.12,-60.7]]){for(let P=A+.18;P<b;P+=.18)e(P,m+1.83,M,.006,2.84,.008,12434096);for(let P=.54;P<3.21;P+=.11)e((A+b)/2,m+P,M,b-A,.005,.008,12434096)}}if(E===1){let M=vn-.4;e(-56,m+1.61,(36.75+M)/2,.15,3.22,M-36.75,10262928)}let S=E===1?m:Qu[0].landing;if(E===2){e(-57.56,m+2.52,31.46,2.57,.94,.2,9737358),e(-57.56,m+2.91,31.578,2.51,.06,.06,14999768),e(-57.56,m+2.43,31.58,1.06,.34,.03,11973028),e(-57.56,m+2.036,31.565,2.57,.096,.045,3157550);for(let b=0;b<12;b++){let P=new Mt(new te(.105,.095,.011),new Ot({color:14922328}));P.position.set(-58.72+b*.21,m+2.036,31.594),P.rotation.z=-.28,t.add(P)}e(-56.04,S+1.69,31.31,.28,3.38,.76,14999768);for(let b=0;b<7;b++)e(-56.182,S+1.69,31+b*.107,.006,3.38,.008,12170150);e(-55.78,m+1.63,31.72,.092,3.26,.092,13553094);for(let b of[.28,1.54,1.91])e(-55.78,m+b,31.72,.135,.049,.135,10593702);e(-55.78,m+1.91,31.87,.074,.074,.32,13553094),e(-55.98,m+.575,32.07,.4,1.15,.15,10262928),e(-55.98,m+1.166,32.07,.41,.033,.16,14999768);let M=(b,...P)=>e(b+jn,...P);c(-55.8+jn/2,S,28.69,jn,3.38,fs),e(-55.8+jn/2,S+1.69,26.97,jn,3.38,.12,14999768),M(-56,S+.14,28.62,.18,.28,3.36,10262928);for(let b of[-1,1]){for(let P=0;P<2;P++){let R=.44-P*.22,B=28.62+b*(1.68-R/2);M(-56,S+.375+.19*P,B,.18,.19,R,14999768),M(-56,S+2.465-.21*P,B,.18,.21,R,14999768)}M(-56,S+1.42,28.62+b*1.73,.29,2.84,.1,14999768),M(-56,S+.927,28.62+b*.6,.048,.217,.036,10593702)}for(let b of[.63,.83,1.06])M(-56,S+b,28.62,.057,.043,3.37,7829877);for(let b of[28.16,29.08])M(-56,S+.73,b,.04,.22,.035,10593702);M(-56,S+2.97,28.62,.18,.8,3.36,14999768),M(-56.81,S+.089,30.303,1.84,.178,.085,10262928),M(-57.55,S+.056,30.243,.093,.112,.047,3487543),M(-56.32,S+.031,30.08,.26,.062,.071,7748661),g([-56.32+jn,S+.06,30.08],[-56.24+jn,S+1.74,30.21],.013);for(let b=0;b<13;b++)M(-56.78,S+.16+b*.245,30.514,1.91,.009,.008,11183774);for(let b=1;b<8;b++)M(-57.74+b*.24,S+1.68,30.514,.007,3.36,.008,11183774);M(-56.78,S+1.69,30.43,1.92,3.38,.16,14999768);for(let b of[-57.13,-56.45]){M(b,S+1.16,30.33,.67,2.32,.07,12963535),M(b,S+1.77,30.28,.56,.89,.035,9214871),M(b,S+.99,30.26,.025,.16,.03,5790561);for(let P of[1.64,1.99])M(b,S+P,30.25,.58,.027,.028,10593702);for(let P of[-.105,.105])M(b+P,S+1.77,30.25,.023,.89,.028,10593702)}e(-55.93,S+1.69,30.69,.15,3.38,.62,14999768),M(-56.86,S+.76,28.5,.69,.036,2.73,4999495),M(-56.86,S+.683,28.46,.055,.09,2.33,10593702);for(let b of[27.31,29.63])M(-56.86,S+.707,b,.59,.056,.065,10593702);for(let b of[-57.13,-56.45]){M(b,S+.065,30.285,.67,.125,.022,10593702);for(let P of[-1,1])M(b+P*.294,S+1.16,30.28,.031,2.32,.027,14737884);M(b,S+1.292,30.279,.61,.043,.028,14737884)}for(let b of[27.32,29.6]){M(-56.86,S+.41,b,.05,.64,.05,10593702),M(-56.86,S+.096,b,.76,.037,.045,10593702);for(let P of[-.31,.31])M(-56.86+P,S+.038,b,.038,.076,.045,5790561)}for(let[b,P]of[27.43,28.2,29.02,28.67].entries()){let R=b===3?-56.41:b===0?-57.38:-57.33,B=new Mt(new pe(.199,.18,.075,20),new Ot({color:3749944}));if(B.position.set(R+jn,S+.44,P),t.add(B),M(R,S+.236,P,.069,.37,.069,2238249),M(R,S+.152,P,.095,.157,.095,2633009),b===2){M(R-.17,S+.64,P,.042,.42,.055,3421492),M(R-.17,S+.774,P,.076,.28,.37,3749944);for(let N of[-1,1])M(R-.15,S+.774,P+N*.187,.057,.217,.043,3749944)}for(let N=0;N<5;N++){let W=N*Math.PI*.4,V=.263*Math.cos(W),k=.263*Math.sin(W);g([R+jn,S+.135,P],[R+jn+V,S+.089,P+k],.021),M(R+V,S+.07,P+k,.029,.059,.029,5790561);let U=new Mt(new pe(.035,.035,.042,10),B.material);U.rotation.order="YXZ",U.rotation.z=Math.PI/2,U.rotation.y=-W,U.position.set(R+jn+V,S+.035,P+k),t.add(U)}}let A=new Mt(new pe(.086,.094,.63,16),new Ot({color:11805473}));A.position.set(-57.67+jn,S+.385,27.13),t.add(A),M(-57.67,S+.24,27.06,.14,.15,.094,4604996),M(-57.765,S+.49,27.13,.01,.208,.084,15460312),M(-57.67,S+.746,27.13,.071,.105,.075,3157030),M(-57.67,S+.813,27.13,.18,.032,.063,3747372),g([-57.73+jn,S+.763,27.14],[-57.76+jn,S+.72,27.206],.015),g([-57.76+jn,S+.72,27.206],[-57.76+jn,S+.14,27.206],.015),e(-57.62,S+1.16,27.025,1.16,2.32,.06,12239551)}else{e(-55.01,m-.055,31.579,2.22,.104,1.122,5126450);for(let k=0;k<20;k++)e(-55.01,m-.006,31.018+(k+.5)*.0561,2.22,.012,.0561-.003,8412748);e(-53.98,m-.022,33.08,3.64,.044,1.88,6645354),e(-55.01,m+.001,32.14,2.22,.002,.029,11117978);let A=-54.51,b=-53.01,P=32.22,R=(A+b)/2,B=b-A;e(R,m+.268,P,B,.536,.17,10262928),e(R,m+.55,P,B,.039,.2,13420214);for(let k of[.71,.87,1.03,1.19])e(R,m+k,P,B,.035,.04,6641547);for(let k of[A,R,b])e(k,m+.871,P,.043,.673,.043,6641547);e(A,m+.865,P+.025,.032,.64,.027,10593702);let N=31+Gf*he,W=-56.2;e(-58.81,m-.105,31.57,.38,.21,1.14,10262928);for(let k of[W,-58.53]){let U=N-.155,F=U-31,H=mt+1.24-Zn,j=new te(.18,H,F),J=j.attributes.position;for(let C=0;C<J.count;C++)J.getY(C)>0&&J.getZ(C)<0&&J.setY(C,H/2-.36);j.computeVertexNormals();let q=new Mt(j,new Ot({color:12894906,roughness:.87}));q.position.set(k,Zn+H/2,31+F/2),t.add(q),e(k,mt+.62,N-.035,.18,1.24,.24,12894906);let K=k===W?1:-1,T=k-K*.22,z=N-.315;g([T,Zn+.9,31],[T,mt+.91,z],.022),g([T,mt+.91,z],[T,mt+.91,N+.022],.022),g([T,mt+.91,N+.022],[T+K*.135,mt+.91,N+.022],.022);for(let C of[31.19,31.694]){let L=Zn+.9+(mt-Zn+.01)*(C-31)/(z-31);g([T,L,C],[T,L-.077,C],.014),g([T,L-.077,C],[T+K*.132,L-.077,C],.014),g([T+K*.116,L-.077,C],[T+K*.136,L-.077,C],.038)}}e(W,mt+.67,N+.089,.194,.9,.015,5790561),e(-56.055,mt+.2,N+.044,.252,.4,.223,10262928);for(let k of[.43,1.09])e(-56.148,mt+k,N+.097,.032,.034,.076,5851515);e(-56.055,mt+.405,N+.108,.261,.037,.116,13420214);for(let k of[-56.16,-55.96])e(k,mt+.76,N+.125,.026,.672,.034,5851515);for(let k of[.43,.65,.87,1.09])e(-56.06,mt+k,N+.125,.225,.028,.034,5851515);e(-57.53,mt+2.65,31.19,2.79,.68,.36,10262928),e(-58.74,mt+1.18,31.16,.41,3.54,.32,14999768);for(let k=0;k<5;k++)e(-58.919+k*.09,mt+1.75,31.323,.006,1.36,.009,9537655);for(let k=0;k<6;k++)e(-58.735,mt+1.13+k*.236,31.324,.4,.008,.01,9537655);let V=-56.007;g([V,mt,31.2],[V,mt+2.57,31.2],.051),g([V,mt+2.57,31.2],[V,mt+2.68,31.33],.052),g([V,mt+2.68,31.33],[V,mt+3.23,31.33],.051);for(let k of[.28,1.38,2.56])g([V,mt+k-.023,31.2],[V,mt+k+.023,31.2],.06),e(V,mt+k,31.15,.077,.04,.066,5855832);e(-58.496,mt+1.18,31.116,.093,3.54,.232,14999768);for(let k=1;k<14;k++)e(-58.447,Zn+k*.247,31.116,.008,.008,.232,9866104);e(-58.427,m+.546,31.91,.026,.252,.37,15394265);for(let k of[31.82,32])e(-58.411,m+.579,k,.009,.086,.051,11747927),e(-58.411,m+.476,k,.009,.022,.108,11747927);for(let k of[-55.815,-55.49]){e(k,mt+.078,31.3,.23,.156,.22,11759441),e(k,mt+.175,31.3,.26,.05,.25,12091489),e(k,mt+.2,31.3,.21,.028,.19,4154156);for(let U=0;U<7;U++){let F=U*2.4,H=(k<-55.7?.31:.076)*(1-.085*U),j=new Mt(new pe(.009,.035,H,5),new Ot({color:U%2?6588985:4284963}));j.rotation.order="YXZ",j.rotation.y=F,j.rotation.x=.53,j.position.set(k+.052*Math.sin(F),mt+.204+H*.39,31.3+.052*Math.cos(F)),t.add(j)}}}if(E===2&&h_(e,m,t),E===1){let b=function(U,F,H,j,J){let q=new Mt(new pe(U,F,j,20),J);q.position.set(M,m+H,Es),t.add(q)},V=function(U,F,H,j,J){let q=new le().makeRotationX(Math.atan2(J-H,j-F));q.scale(new G(1,Math.hypot(j-F,J-H),1)),q.setPosition(U,(F+j)/2,(H+J)/2),N.setMatrixAt(W++,q)};e(-58.09,m+.002,36.435,1.62,.004,.115,10262928);for(let U of[36.374,36.496])e(-58.09,m+.002,U,1.62,.004,.007,5328717);e(Ji,m+1.65,kf,.61,3.3,Ju,10262928);for(let U=1;U<=5;U++)e(Ji,m+U*.6,kf,.62,.011,Ju+.01,7828587);e(Ji,m+.017,kf,.617,.034,Ju+.007,7434087);for(let U of[-.164,.164])e(Ji+U,m+1.65,Wf+.002,.006,3.3,.006,8749430);let M=Ji+.39,A=new Ot({color:11871522});b(.074,.078,.306,.408,A),b(.032,.074,.532,.044,A),b(.078,.078,.329,.214,new Ot({color:14868440})),b(.026,.033,.579,.05,p),e(M,m+.615,Es,.042,.026,.142,3749173),e(Ji+.312,m+.518,Es,.022,.188,.106,5327175),e(Ji+.35,m+.558,Es,.092,.019,.044,5327175),e(M,m+.563,Es+.086,.023,.086,.105,3551797),e(M,m+.361,Es+.116,.022,.374,.024,3551797),e(M,m+.202,Es+.105,.032,.039,.065,9798718),e(Ji+.312,m+.884,Es,.012,.25,.09,11740196);for(let U=0;U<3;U++)e(Ji+.32,m+.823+U*.061,Es,.005,.034,.028,14928830);let P=1.89;e(Ni-.25,m+P/2,$i,.14,P,2.52,4338988);for(let U of[-1.235,-.414,.414,1.235])e(Ni-.096,m+.95,$i+U,.174,1.86,.047,6373680);for(let U=0;U<9;U++)for(let F of[-1,0,1]){let H=$i+F*.832,j=m+.155+U*.202;e(Ni+.012,j,H,.046,.177,.817,[9463625,10055249,8871234][(U+F+1)%3]),e(Ni+.036,j+.082,H,.006,.009,.816,11700843)}e(Ni-.14,m+.034,$i,.36,.068,2.52,4801336),e(Ni-.14,m+P,$i,.36,.045,2.54,7622975),e(Ni-.11,m+1.57,34.76,.25,3.14,.46,10262928),e(Ni+.026,m+.765,34.72,.027,.16,.215,12236446),e(Ni+.043,m+.77,34.72,.008,.045,.178,7043655);for(let U=0;U<32;U++){let F=(U+.5)*.058,H=F<1?.68:.68*Math.sqrt(1-(F-1)**2/.86**2);e(Ni-.61,m+1.89+H/2,32.02+F,.106,H,.058,11184537)}let R=Ni-.35,B=new An({color:12314063}),N=new Ms(new pe(.016,.016,1,8),p,88),W=0;for(let U=0;U<10;U++){let F=U*Math.PI/20,H=(U+1)*Math.PI/20,j=K=>m+2.43+.63*Math.sin(K),J=K=>31.2+.67*(1-Math.cos(K)),q=new Mt(new te(3.22,.021,Math.hypot(j(H)-j(F),J(H)-J(F))+.002),B);q.rotation.x=-Math.atan2(j(H)-j(F),J(H)-J(F)),q.position.set(R-1.61,(j(F)+j(H))/2,(J(F)+J(H))/2),t.add(q);for(let K=0;K<8;K++){let T=R-.45*K;V(T,j(F)-.025,J(F),j(H)-.025,J(H)),U===9&&V(T,j(H)-.025,J(H),j(H)-.025,34.68)}}t.add(N);let k=new Mt(new te(3.22,.02,2.81),B);k.position.set(R-1.61,m+3.06,33.275),t.add(k),e(-59.52,m+.545,31.94,2.04,1.09,.14,10262928),e(-59.52,m+1.104,31.94,2.06,.047,.17,14999768),e(-59.35,m+1.11,36.518,.153,.092,.027,11510666);for(let U of[-.033,.033])e(-59.35+U,m+1.11,36.535,.043,.048,.014,14997177);e(-59.5,m+1.62,36.43,1.2,3.24,.15,10262928),e(-58.98,m+1.62,35.49,.16,3.24,1.82,10262928);for(let U=1;U<=5;U++)e(-59.5,m+U*.58,36.51,1.2,.014,.01,7368038),e(-58.895,m+U*.58,35.5,.01,.014,1.78,7368038);e(-59.16,m+1.35,36.53,.14,.08,.04,13418145),e(-58.87,m+1.98,35.36,.055,.81,.63,14999768),e(-58.838,m+1.98,35.36,.014,.74,.008,7761511);for(let U of[35.3,35.42])e(-58.82,m+1.9,U,.025,.107,.024,6181966);e(-58.85,m+1.64,34.46,.27,3.28,.38,10262928),e(-58.674,m+1.03,34.43,.108,1.66,.34,15130580),e(-58.615,m+1.48,34.43,.016,.012,.34,7629920),e(-58.615,m+1.04,34.43,.016,.132,.21,11946297),e(-58.61,m+.81,34.57,.025,.158,.025,4341561),e(-58.8,m+.24,34.68,.087,.45,.082,11610402),e(-58.8,m+.48,34.68,.075,.035,.12,3617068);for(let U of[34.35,34.51])e(-58.614,m+1.68,U,.026,.084,.078,11348005);e(-58.67,m+1.32,34.668,.14,.09,.017,14141347)}else{e(-59.12,m+.488,33.61,.24,.976,1.9,10262928),e(-58.99,m+.037,33.61,.026,.074,1.9,8486519),e(-59.12,m+.992,33.61,.252,.032,1.9,10262928),e(-58.86,m+.488,32.71,.46,.976,.15,10262928),e(-58.86,m+.992,32.71,.46,.032,.16,10262928),e(-58.82,m+.434,32.138,.24,.868,.993,10262928),e(-58.82,m+.885,32.138,.246,.034,.993,10262928),e(-58.692,m+.035,32.138,.016,.07,.993,8486519),e(-58.665,m+.488,32.603,.07,.976,.064,10262928),e(-58.692,m+.48,32.46,.014,.245,.31,15262941);for(let M of[-1,1]){let A=32.46+M*.071;e(-58.675,m+.516,A,.01,.079,.041,M<0?6511236:11421014),e(-58.675,m+.573,A,.01,.025,.035,11421014),e(-58.675,m+.416,A,.01,.016,.073,11421014);for(let b of[-1,1])for(let P=1;P<=3;P++)e(-58.675,m+.416+b*P*.007,A+M*(.036-P*.009),.01,.014,.012,11421014)}}E===2?e(-59.05,m+1.59,34.97,.22,3.18,.93,10262928):e(-59.75,m+1.59,34.57,1.72,3.18,.16,10262928);let y=E===1?mt-Zn:0;if(e(-59.05,m+1.59-y/2,31.44,.22,3.18+y,.87,14999768),E===1){for(let M=0;M<=8;M++)e(-58.934,m+1.21,31.04+M*.104,.012,3.7,.008,8946038);for(let M=0;M<14;M++)e(-58.934,Zn+.26*M,31.44,.012,.009,.864,8946038)}if(E===1)e(-59.08,m+1.63,34.419,.095,3.26,.095,11284263);else{let M=new Mt(new pe(.051,.051,3.26,16),new Ot({color:11805744}));M.position.set(-58.87,m+1.63,34.48),t.add(M),g([-58.87,m+.14,34.48],[-58.87,m+.14,34.272],.017),g([-58.87,m+.14,34.272],[-58.87,m+.01,34.272],.017);for(let A of[.22,1.19,2.31])e(-58.952,m+A,34.48,.112,.046,.085,10593702)}if(E===2&&e(-56.01,m+1.6,31.8,.34,3.2,.46,10262928),E===2)for(let M of[-.46,.46]){e(-56.04,m+1.19,36.58+M,.11,2.38,.92,14999768);for(let A=0;A<10;A++)e(-56.113,m+1.19,36.58+M+(A-4.5)*.079,.04,2.18,.079,A%2?12110275:13884627);e(-56.14,m+.93,36.58+M,.045,.06,.91,14999768),e(-56.17,m+1.03,36.58+M*.19,.06,.04,.12,10593702)}if(E===1){e(-54.065,m-.105,35.295,3.47,.21,2.55,6645354),e(-54.72,m+3.31,35.47,4.94,.18,2.84,10262928);let M=-55.28;e(-52.33,m+1.62,35.3,.16,3.24,2.54,10262928);for(let[A,b]of[[-57.12,M-.94],[M+.94,-52.25]]){let P=(A+b)/2;e(P,m+1.62,36.57,b-A,3.24,.18,10262928);for(let R=1;R<=5;R++)e(P,m+R*.61,36.476,b-A,.012,.01,7631208)}for(let A=1;A<=5;A++)e(-52.414,m+A*.61,35.3,.01,.012,2.54,7631208);e(M,m+2.81,36.57,1.88,.86,.18,10262928),e(M,m+1.19,36.63,1.88,2.38,.046,7104608);for(let A of[-1,1]){let b=M+A*.465;for(let P of[-1,1])e(b+P*.433,m+1.19,36.54,.062,2.36,.092,14999768);for(let P of[.076,.974,2.312])e(b,m+P,36.54,.84,.11,.084,14999768);for(let P=0;P<24;P++){let R=Math.sin(P*1.81)+.28*Math.cos(P*.69);e(b+(P-11.5)*.0335,m+1.19,36.562+.018*R,.034,2.18,.028,R>.5?11188660:R<-.45?15133665:12833226)}}e(M-.117,m+.974,36.462,.113,.057,.09,9140050),e(M+.108,m+1.298,36.454,.023,.24,.045,10593702),e(M,m+.012,36.441,1.91,.024,.27,10262928),e(-54.04,m+2.26,36.443,.46,.163,.065,4537911),e(-54.04,m+2.26,36.406,.42,.13,.014,14999768),e(-53.02,m+2.24,36.436,.99,.54,.075,14999768);for(let A of[-53.25,-52.79])e(A,m+2.24,36.385,.407,.44,.03,9018518);e(-53.99,m+1.33,36.44,.14,.09,.05,14999768),e(-52.469,m+1.49,35.32,.095,1.12,.89,14999768),e(-52.48,m+1.49,35.32,.11,1.04,.84,9808548),e(-52.72,m+.79,35.32,.62,.15,.8,12693653),e(-52.75,m+.868,35.32,.39,.013,.54,7827296),e(-52.59,m+.95,35.32,.05,.19,.05,10593702),e(-52.65,m+1.04,35.32,.17,.04,.05,10593702),e(-52.56,m+.43,35.32,.07,.66,.07,10593702);for(let A of[35,35.64])e(-52.72,m+.889,A,.62,.059,.15,12693653);e(-52.994,m+.889,35.32,.072,.059,.52,12693653),e(-52.71,m+.96,36.08,.53,.54,.53,10593702),e(-52.984,m+.96,36.08,.03,.37,.45,4802372);for(let A of[-52.94,-52.49])for(let b of[35.86,36.3])e(A,m+.35,b,.045,.7,.045,10593702);e(-52.67,m+.98,34.58,.49,1.96,.53,5789786);for(let A of[1.18,1.61])e(-52.922,m+A,34.58,.01,.28,.21,13486524);for(let A=0;A<5;A++)e(-52.922,m+.22,34.48+A*.05,.012,.145,.018,3223598)}}for(let E of Qu){let{center:m,edge:v,side:S,n:y,low:M,mid:A,landing:b,rise:P,turn:R,court:B}=E,N=B?14999768:10262928,W=m+(B?2:-2),V=-55.8-v;if(B)c(v+V/2,M,m,V,4,pr);else{let U=m-2,F=m+2,H=.54;c(v+V/2,M,(U+vn-H)/2,V,vn-H-U,10262928),c((v-57.12)/2,M,vn-H/2,-57.12-v,H,10262928),c(-56.46,M,vn-H/2,1.32,H,6842740),c((v+gc)/2,M,(vn+F)/2,gc-v,F-vn,10262928);let j=(-55.8-gc)/6,J=(F+.08-vn)/5;e((gc-55.8)/2,M-.112,(vn+F+.08)/2,6*j,.196,5*J,7829890);for(let q=0;q<6;q++)for(let K=0;K<5;K++){let T=[6842740,7434877,7961478,8422028,8882582][K];e(gc+(q+.5)*j,M-.009,vn+(K+.5)*J,j-.005,.018,J-.005,T)}e(-57.4,M+.038,F+.022,3.2,.076,.12,10262928),e(-55.85,M+1.72,F+.03,.12,3.44,.15,10262928)}if(B){c(v+(V+.027)/2,b,m,V-.027,4,fs),e(-57.4,b+us/2,31.01,3.2,us,.02,11120563);for(let U=0;U<8;U++)e(-58.75+U*.34,b+.087,30.9994,.014,.014,.0016,4540491);for(let U of[-1,1]){let F=U===1?-56.27:Ku;if(U>0)e(F+.16,b+.81,31.59,.16,1.62,1.28,14999768),e(-56.073,b+1.32,30.69,.21,2.64,.62,14999768),e(F+.16,b+1.635,31.59,.18,.04,1.28,14999768);else{let q=31.641499999999997,K=q-31;e(-58.82,(b+we)/2,31.77,.24,we-b,1.54,10262928),e(-58.82,we+.434,31+K/2,.24,.868,K,10262928),e(-58.82,we+.885,31+K/2,.246,.034,K,10262928)}let H=31+Vf*he,j=we+.9,J=U<0?.18:.16;if(g([F,j,H],[F,j,H+J]),g([F,j,H+J],[F+U*.128,j,H+J],.021),U<0?(g([F-.106,j,H+J],[F-.084,j,H+J],.044),g([F,j,H+.055],[F,j-.105,H+.055],.014),g([F,j-.105,H+.055],[F-.12,j-.105,H+.055],.014),g([F-.11,j-.105,H+.055],[F-.087,j-.105,H+.055],.038)):(e(F+U*.13,j,H+J,.083,.087,.096,10593702),e(F+U*.16,b+.81,H+J-.032,.16,1.62,.132,10262928)),U>0&&(g([F,b+.9,31],[F+.18,b+.9,31],.021),g([F+.077,b+.9,31],[F+.104,b+.9,31],.046)),U<0){g([F,b+.9,31],[F,b+.9,29.12]);for(let q of[29.24,30.72])g([F,b+.9,q],[F,b+.79,q],.015),g([F,b+.79,q],[F-.15,b+.79,q],.015);e(-58.9,b+1.36,30.05,.44,2.72,1.92,14999768),e(-58.668,b+1.19,30.67,.045,.118,.214,10060907);for(let q of[30.62,30.72])e(-58.641,b+1.19,q,.012,.052,.052,4536624)}for(let q of[.13,.85,1.06]){let K=b+.9+q*us/he;g([F,K,31+q],[F,K-.106,31+q],.015),g([F,K-.106,31+q],[F+U*.119,K-.106,31+q],.015),g([F+U*.064,K-.106,31+q],[F+U*.112,K-.106,31+q],.04)}}for(let U of[M,b]){let F=U===M?Gf:Vf,H=U===M?-57.365:-57.4,j=U===M?2.15:3.2;for(let J=0;J<F;J++){let q=U+(J+1)*us,K=31+he*(J+.5),T=U===b&&J===0?.02:0;c(H,q,K+T/2,j,he-T,U===M?10262928:fs),U===M&&e(H,M-.21+J*us/2,K,j,.42+J*us,he,10262928),e(H,q+.002,K-.11,j-.04,.005,U===M?.014:.032,U===M?8419948:8814193)}if(U===b)for(let J of[Ku,-56.27])x(J,U+us*F/2+.9,31+F*he/2,F*he,F*us,!0,p)}}else c(-57.4,we,35.02+ye/2,3.2,1+ye,6645354),c(-57.4,mt,(36.43+m-2)/2,3.2,m-2-36.43,10262928),e(-57.4,mt-.125,35.475,3.2,.17,1.91,10262928),e(-57.4,mt-.02,35.475,3.2,.04,1.91,6645354),c(-57.4,we,m,3.2,4,6645354);let k=B?0:Yo*P/2;if(B)c((R-64.2)/2,A,m,R+64.2,4,fs);else{let U=(R-64.2)/2,F=R+64.2;for(let H of[-1,1]){let j=m-H*(1+Xr/2);c(U,A+H*k,j,F,2-Xr,10262928),e(U,A+H*k-.011,m-H*(Xr+.011),F,.022,.022,11907237)}for(let H=1;H<Yo;H++){let j=A+k-H*P,J=m-Xr+(H-.5)*he;c(U,j,J,F,he,10262928);for(let q of[.098,.112])e(U,j+.0015,J+q,F,.003,.006,7433832)}e(R+.045,A+.22,m,.09,2*k+.64,2*Xr,10262928)}if(B)e(-61.6,7.21,W,5.2,7.02,.16,N);else{let U=W-.96;e(-58.99,we+1.61,(35.42+U)/2,.14,3.22,U-35.42,10262928);for(let F=0;F<=3;F++)e(-58.99,we+1.61,U+.28*F,.14,3.22,.092,10262928);for(let F=0;F<=11;F++)e(-58.99,we+.04+.28*F,U+.42,.14,.092,.84,10262928);e(-58.99,we+1.61,W-.06,.18,3.22,.16,10262928),c(-59.55,mt,35.52+ye/2,1.1,ye,10262928),e(-62.15,5.25,W,4.1,3.1,.16,N),e(-59.55,6.53,W,1.1,.54,.16,N),e(-60.1,mt+1.55,35+ye/2,.14,3.1,1.04+ye,N),e(-59.52,mt+.185,35.5+ye,1.14,.37,.15,10262928);for(let F of[.45,.68,.91])e(-59.52,mt+F,35.5+ye,1.14,.048,.052,5327172);e(-59.96,mt+.65,35.5+ye,.05,.59,.05,5327172);for(let[F,H,j]of[[.148,W-.006,6710109],[.012,W+.074,13816266]]){for(let J=0;J<=18;J++)e(-64.12+J*.28,8.76,H,.092,3.92,F,j);for(let J=0;J<=14;J++)e(-61.6,6.8+J*.28,H,5.2,.092,F,j)}e(-59.09,8.76,W,.2,3.92,.23,10262928)}if(B){let U=M-y*P;e(-61.6,(M+mt)/2,W,5.2,mt-M,.16,N),e(-64.1,(M+mt)/2,m+1,.2,mt-M,2,N);for(let C=0;C<y;C++){let L=v-(C+.5)*he;e(L,M+C*P/2,m+.05,he,(C+1)*P,.1,10262928)}let F=new Mt(new te(Math.hypot(y*he,y*P),.16,1.99),new Ot({color:14999768}));F.rotation.z=Math.atan2(P,he),F.position.set((R+v)/2,(A+b)/2-.32,m-1),t.add(F);let H=new Mt(new te(Math.hypot(y*he,y*P),.425,.036),F.material);H.rotation.z=F.rotation.z,H.position.set((R+v)/2,(A+b)/2-.153,m-.012),t.add(H),c((R-64.2)/2,U,m-1,R+64.2,2);for(let[C,L]of[[-1.94,.12],[-.36,.72]])e(-64.1,(U+mt)/2,m+C,.2,mt-U,L,N);c(-64.47,U,m-1.3,.94,1.16,10262928);for(let C of[-1.88,-.72])e(-64.5,(U+mt)/2,m+C,.92,mt-U,.091,14999768),e(-64.5,U+1.52,m+C+(C<-1?.05:-.05),.91,.116,.016,11501665);e(-64.93,(U+mt)/2,m-1.3,.1,mt-U,1.16,14011835),e(-64.87,U+1.52,m-1.3,.02,.116,1.12,11501665),e(-64.45,mt-.05,m-1.3,.91,.1,1.16,14999768),e(-63.957,(A+mt)/2,m-1,.12,A-mt,1.97,13158339),e(-63.957,mt+.016,m-1.3,.122,.032,1.16,9604999);let j=new Mt(new te(.115,.045,.88),new An({color:16774849}));j.position.set(-64.27,mt-.131,m-1.3),t.add(j),e(-64.36,U+.035,m-1.3,1,.07,1.07,6710109);for(let C=1;C<12;C++){let L=U+C*.203;if(!(Math.abs(L-U-1.52)<.065)){e(-64.816,L,m-1.3,.01,.007,1.06,11840672);for(let Y of[-1.83,-.77])e(-64.45,L,m+Y,.86,.007,.01,11840672)}}for(let C=-2;C<=2;C++)e(-64.816,U+1.21,m-1.3+C*.204,.01,2.31,.007,11840672);for(let C of[-1,1]){let L=new Mt(new te(Math.hypot(y*he,y*P),.39,.053),new Ot({color:8946811}));L.position.set((R+v)/2,M+C*y*P/2+.068,m+C*1.958),L.rotation.z=-C*Math.atan2(P,he),t.add(L)}e(-63.36,U+.078,27.035,1.28,.156,.094,8946811),e(-59.2,M+.079,30.927,.76,.158,.06,8946811);for(let C of[27.013,30.917])e(v-.12,M+1.36,C,.102,.125,.027,9734520),e(v-.12,M+1.36,C+(C<29?.017:-.017),.04,.067,.016,16184036);e(-63.94,U+1.78,m-.46,.06,.33,.26,9776170),e(-63.902,U+1.78,m-.46,.02,.2,.072,14999768),e(-63.945,U+.9,m-.45,.07,.15,.09,10593702),e(-57.83-Wr/2,M+.08,27.005,2.32+Wr,.16,.046,7828590),g([v,M+.88,27.14],[-58.55,M+.88,27.14]),e(v+Wr/2,M+1.62,31.015,Wr,3.24,.16,14999768),e(v+Wr/2,b+1.43,31.015,Wr,2.86,.16,14999768);for(let C of[M,b])g([v,C+.88,30.86],[-58.84,C+.88,30.86]);for(let C of[27.14,30.86])g([v+.15,M+.88,C],[v+.15,M+.78,C]),g([v+.15,M+.78,C],[v+.15,M+.78,C<29?27:31]);for(let C of[.22,.86,1.58,2.36,2.98]){let L=M+.88-C*P/he;g([v-C,L,27.14],[v-C,L-.095,27.14],.014),g([v-C,L-.095,27.14],[v-C,L-.095,26.99],.014),g([v-C,L-.095,27.014],[v-C,L-.095,26.99],.045)}for(let C of[-58.61,-58.99])g([C,M+.88,27.14],[C,M+.79,27.14],.014),g([C,M+.79,27.14],[C,M+.79,26.99],.014),g([C,M+.79,27.014],[C,M+.79,26.99],.045);e(-61.6,(U+M)/2,26.85,5.2,M-U,.28,N),e(-61.6,(U+M)/2,m-.055,5.2,M-U,.11,10262928);for(let C=0;C<y;C++){let L=v-(C+.5)*he,Y=Hf(1,L,m-1);c(L,Y,m-1,he,2),e(L+.11,Y+.003,m-1,.034,.006,1.96,5790561),d(L,Y,m-.058,M+.88-(C+.5)*P)}for(let C of[.058,1.86])x((v+R)/2,(M+U)/2+.88,m-C,y*he,y*P,!1,C<1?a:p),e((R-63.91)/2,U+.88,m-C,R+63.91,.061,.06,10593702);let J=.105;for(let C of[-1,1])e(v+J/2,M+.88,m+C*.058,J,.078,.082,6831661);f(v+J,M+.88,m,!1),f(R,A+.88,m,!0),e(-63.91,U+.88,m-.35,.06,.06,.61,10593702);for(let[C,L]of[[27.39,.78],[29.97,2.06]])e(-64.1,7.21,C,.2,7.02,L,N),g([-63.91,A+.88,Math.max(27.14,C-L/2+.027)],[-63.91,A+.88,Math.min(30.86,C+L/2-.027)]),e(-63.985,A+.087,C,.04,.174,L,10262928);e(-64.1,(A+mt)/2,28.36,.2,A-mt,1.16,N),e(-64.1,8.96,28.36,.2,3.52,1.16,N),e(-64.69,A+.036,28.36,1.38,.072,1.16,10262928),e(-64.08,A+.051,28.36,.16,.102,1.16,14999768),e(-65.32,A+1.18,28.36,.1,2.36,1.16,13943468);for(let C of[27.81,28.91]){e(-64.67,A+1.18,C,1.32,2.36,.06,15060919);for(let L=1;L<11;L++)e(-64.67,A+L*.21,C+(C<28?.034:-.034),1.3,.005,.01,12760229)}for(let C of[27.753,28.967])g([-63.91,A+.88,C],[-64,A+.88,C]),g([-64,A+.88,C],[-63.975,A+.88,C],.045);for(let C of[-1,1]){let L=m+C*1.86;e((R-64)/2,A+.087,m+C*1.962,R+64,.174,.056,8946811);for(let Y of[-63.68,R-.19])g([Y,A+.88,L],[Y,A+.78,L],.014),g([Y,A+.78,L],[Y,A+.78,L+C*.125],.014),g([Y,A+.78,L+C*.125],[Y,A+.78,L+C*.042],.042)}let q=new te(v-R,.34,.058),K=q.attributes.position;for(let C=0;C<K.count;C++)K.setY(C,K.getY(C)+K.getX(C)*P/he);q.computeVertexNormals();let T=new Mt(q,new Ot({color:7828590}));T.position.set((R+v)/2,(A+b)/2+.004,27.035),t.add(T),e(v+.8,b+.087,27.035,1.6,.174,.058,7828590),e(v+.0135,b-.105,28,.027,.21,2,pr),e(v+.0135,b-.105,30,.027,.21,2,fs),e(-63.998,A+.056,28.36,.04,.112,1.15,7828590),e(-64.061,A+.109,28.36,.154,.014,1.15,15262162);for(let C of[27.17,27.64,29.1,29.89,30.69])g([-63.91,A+.88,C],[-63.91,A+.79,C],.014),g([-63.91,A+.79,C],[-64,A+.79,C],.014),g([-64,A+.79,C],[-63.977,A+.79,C],.048);for(let C of[27.81,28.91])for(let L=1;L<5;L++)e(-64.05-L*.26,A+1.18,C+(C<28?.034:-.034),.005,2.36,.01,12760229);e(-65.246,A+1.18,28.36,.048,2.36,1.08,14402476);for(let C=1;C<11;C++)e(-65.216,A+C*.21,28.36,.016,.008,1.08,10262928);for(let C=-1;C<=1;C++)e(-65.216,A+1.18,28.36+C*.27,.016,2.36,.008,10262928);e(-63.987,A+1.395,29.14,.023,.24,.14,15460828),e(-63.976,A+1.218,29.14,.03,.083,.114,13091770);for(let[C,L]of["abgcd","abged"].entries()){let Y=A+1.45-C*.11;for(let[ut,rt,lt]of[["a",0,1],["b",1,.5],["g",0,0],["c",1,-.5],["d",0,-1],["e",-1,-.5]])L.includes(ut)&&e(-63.97,Y+lt*.046,29.175-rt*.026,.012,rt?.05:.01,rt?.01:.06,3487558);for(let ut of[0,1])e(-63.97,Y+ut*.046,29.094,.012,.01,.049,3487558);e(-63.97,Y,29.117,.012,.1,.01,3487558)}e(-61.45,6.84,26.85,5.5,7.7,.28,N),e(-57.25,8.49,26.85,2.9,4.43,.28,N);let z=new Mt(new pe(.087,.096,.676,16),new Ot({color:11805473}));z.position.set(-63.78,A+.341,30.66),t.add(z),e(-63.78,A+.719,30.66,.076,.096,.075,4340022),e(-63.78,A+.78,30.66,.061,.044,.213,3552054),e(-63.887,A+.803,30.91,.206,.111,.018,9716541),e(-63.887,A+.803,30.895,.159,.052,.014,14800062),g([-63.706,A+.696,30.66],[-63.706,A+.69,30.76],.017),g([-63.706,A+.69,30.76],[-63.706,A+.11,30.76],.017),e(-63.68,A+.369,30.66,.019,.22,.103,15196364)}else{let U=vn-.08,F=36.48,H=(F+U)/2;e(-57.2,mt+1.735,H,.16,3.47,U-F,10262928);for(let C=1;C<7;C++)e(-57.284,mt+C*.47,H,.01,.009,U-F,7960174);for(let C of[37.48,vn-.96]){e(-57.31,mt+.72,C,.065,.21,.49,5592910);let L=new Mt(new te(.016,.15,.44),new An({color:15597554}));L.position.set(-57.35,mt+.72,C),t.add(L),e(-57.363,mt+.72,C,.013,.024,.21,3642995);for(let Y of[-1,1])for(let ut=0;ut<4;ut++)e(-57.363,mt+.72+Y*ut*.012,C-.11+ut*.014,.013,.018,.021,3642995)}e(-56.46,mt+1.735,U-.54,1.32,3.47,.16,10262928);for(let C=1;C<8;C++)e(-57.201,mt+C*.47,vn+.004,.158,.009,.008,7960174);e(-56.08,mt+1.735,m+1.83,.32,3.47,.37,10262928),e(-56.08,mt+.043,m+1.83,.344,.086,.392,9012601),e(-55.812,mt+1.735,vn+.335,.02,3.47,1.47,3748655);for(let C=0;C<8;C++)e(-55.89,mt+1.735,vn-.4+C*.21,.094,3.47,.074,8486260);for(let C=0;C<17;C++)e(-55.89,mt+.04+C*.21,vn+.335,.094,.074,1.47,8486260);e(-58.09,mt+.001,vn-.96,1.62,.002,.008,7761764),e(-58.94,mt+1.45,m+1.88,.18,2.9,.32,10262928),e(-59.04,mt+1.13,m+1.88,.025,.105,.151,12564646);for(let C of[-.033,.033])e(-59.06,mt+1.13,m+1.88+C,.016,.065,.038,7104868);let j=15085880,J=vn-.078;e(ai,mt+.024,J,.31,.036,.36,j),e(ai,mt+.09,J-.15,.31,.135,.022,j);for(let C of[-.144,.144])e(ai+C,mt+.062,J,.022,.08,.31,j);e(ai,mt+.51,J-.135,.037,.91,.035,j),e(ai,mt+.132,J-.122,.066,.178,.047,j),e(ai,mt+.018,J+.176,.313,.012,.021,9057590);for(let C of[-1,1])g([ai+C*.13,mt+.12,J-.13],[ai,mt+.255,J-.135],.012);e(ai,mt+.971,J-.135,.146,.033,.039,j),g([ai+.35,mt+.108,J+.19],[ai+.51,mt+1.31,J-.18],.017),g([ai+.49,mt+1.16,J-.134],[ai+.51,mt+1.31,J-.18],.022),e(ai+.35,mt+.089,J+.19,.29,.062,.075,6840952);for(let C=0;C<11;C++)e(ai+.21+C*.028,mt+.037,J+.19+Math.sin(C)*.035,.025,.065,.128+C%3*.039,8616843);e(-61.6,mt-.19,37.52+ye,5.2,.18,4,6447195),e(-58.96,mt+.185,36.52+ye,.15,.37,2,10262928);for(let C of[.45,.68,.91])e(-58.96,mt+C,36.52+ye,.052,.048,2,5327172);for(let C of[35.55+ye,36.52+ye,37.49+ye])e(-58.96,mt+.65,C,.05,.59,.05,5327172);for(let C of[-1,1]){let Lt=function(it,Q,at,xt){let _t=new te(L,Q,at);_t.applyMatrix4(new le().makeShear(Y/L,0,0,0,0,0));let kt=new Mt(_t,xt);kt.position.set((R+v)/2,ut+Y/2+it,lt),t.add(kt)},L=y*he,Y=C*y*P,ut=A+C*k,rt=new Mt(new te(Math.hypot(L,Y),.21,1.99),new Ot({color:10262928}));rt.rotation.z=Math.atan2(Y,L),rt.position.set((R+v)/2,ut+Y/2-.325,m+C*S),t.add(rt);let lt=m+C*S*.068;Lt(.11,.86,.132,new Ot({color:10262928})),Lt(.552,.025,.135,new Ot({color:11775910}));for(let it of[.64,.78,.92])Lt(it,it===.92?.042:.024,.045,p);for(let it of[0,1/3,2/3,1]){let Q=R+L*it,at=ut+Y*it;e(Q,at+.742,lt,.038,.36,.038,10593702),e(Q,at+.57,lt,.074,.022,.074,10593702)}}let q=y*P,K=new le().makeShear(-P/he,0,0,0,0,0),T=new Mt(new te(y*he,.32,1.99).applyMatrix4(K),new Ot({color:10262928}));T.position.set((v+R)/2,b+q/2-.185,m+1),t.add(T),c((R-64.2)/2,b+q,m,R+64.2,4,10262928);for(let C=0;C<y;C++){let L=v-(C+.5)*he,Y=b+C*P;e(L,Y+.055,m+1,he,.226,1.99,10262928),e(L,Y+P+.002,m+1,.26,.004,1.91,fs)}for(let C of[.64,.78,.92]){let L=new Mt(new te(y*he,.035,.045).applyMatrix4(K),p);L.position.set((R+v)/2,b+q/2+C,m+.068),t.add(L)}for(let C=0;C<=3;C++)e(v-y*he*C/3,b+q*C/3+.46,m+.068,.043,.92,.043,10593702);_(-64.09,m,4,!0),_(-60,39.6+ye,8.2,!1),e(-57.49,we+1.65,37.77+ye/2,.14,3.3,3.48+ye,10262928),e(-57.36,we+1.61,35.94,.4,3.22,.2,10262928),e(-57.29,we+1.61,35.8,.26,3.22,.1,10262928);for(let C=1;C<7;C++)e(-57.563,we+C*.46,37.77+ye/2,.009,.009,3.48+ye,6906709);for(let C of[36.55,37.47]){e(-57.58,we+.99,C,.039,.17,.32,14539208);for(let L of[-.075,0,.075])e(-57.604,we+.99,C+L,.012,.081,.041,5657683)}e(-58.71,we+1.65,39.42+ye,.8,3.3,.19,10262928);let z=m+.17;e(-58.73,we+.91,z,.52,1.74,.4,8751236),e(-58.73,we+.91,z-.211,.49,1.7,.021,7829878),e(-58.73,we+1.49,z-.226,.23,.28,.01,14999768);for(let C of[-.075,.075])for(let L=0;L<6;L++)e(-58.73+C,we+.19+L*.026,z-.226,.095,.014,.01,3619384);for(let C of[-.19,.19])for(let L of[-.15,.15])e(-58.73+C,we+.035,z+L,.062,.07,.06,3289907);e(-58.87,we+.268,m,.26,.536,.164,10262928),e(-58.87,we+.548,m,.26,.024,.165,11775910),e(-58.944,we+1.61,m-2,.224,3.22,.22,10262928),g([-59,we+.88,m-1.86],[-58.79,we+.88,m-1.86]),g([-58.79,we+.88,m-1.86],[-58.79,we+.88,m-1.96]),g([-58.79,we+.88,m-1.96],[-58.86,we+.88,m-1.96]),e(-57.57,we+.043,m-1.36,.02,.086,6.46,5723215),e(-58.906,we+.043,36.56,.028,.086,2.23,5723215),e(-58.57,we+.32,39.15+ye,.19,.64,.19,11741473),e(-58.57,we+.69,39.15+ye,.16,.1,.08,3289907)}for(let U of[-1,1]){let F=m+U*S,H=U*y*P,j=A+U*k;for(let J=0;J<y;J++){let q=v-(J+.5)*he,K=Hf(U===1?2:1,q,F);if(!B&&U===-1?e(q,K-.194,F,he,.388,2,10262928):c(B?q+U*.0045:q,K,F,B?he-.009:he,2,B?fs:10262928),B&&(e(q-U*.138,K-.105,F,.009,.21,2,pr),e(q,K+.002,F,.26,.004,1.92,11249567),e(q-U*.1305,K-.011,F,.023,.021,1.94,9341312)),B)e(q-U*.11,K+.003,F,.034,.006,1.96,7960174);else{e(q-U*.133,K-.01,F,.019,.02,1.96,11907237);for(let T of[.098,.112])e(q-U*T,K+.0015,F,.006,.003,1.96,7433832)}B&&d(q,K,m+U*S*.058,A+H*(1-(J+.5)/y)+.88)}if(B&&U===-1)for(let J of[0,3,6,9]){let q=(J+.5)*he,K=M+.88+q*P/he;e(v-q,K-.095,m+1.914,.035,.038,.14,10593702),e(v-q,K-.046,m+1.86,.036,.12,.035,10593702)}if(B)x((v+R)/2,A+H/2+.88,m+U*S*.058,y*he,H,!1,a);else{let J=m+U*S*1.86,q=U===1?b:M;g([v,q+.88,J],[v,q+.88,U===1?m-1.94:m+2.05]);for(let K of[10,13,16]){let T=U===1?-64.12+K*.28:-64.1+K*8.2/29,z=U===1?m-1.94:m+2.05,C=j+H*(T-R)/(y*he)+.88;g([T,C,J],[T,C-.082,J],.014),g([T,C-.082,J],[T,C-.082,z],.014),g([T,C-.082,z+U*.03],[T,C-.082,z],.04)}}x((v+R)/2,j+H/2+.88,m+U*S*1.86,y*he,H,!1,p),g([-63.91,j+.88,m+U*S*1.86],[R,j+.88,m+U*S*1.86])}if(B)for(let U of[R+.28,R+1.14,R+1.98,v-.39]){let F=A+(U-R)*P/he+.88;g([U,F,27.14],[U,F-.09,27.14],.014),g([U,F-.09,27.14],[U,F-.09,26.99],.014),g([U,F-.09,27.014],[U,F-.09,26.99],.042)}if(!B){let U=Yo*he/2;x(-63.91,A+.88,m,2*U,-2*k,!0,p);for(let H of[-1,1]){let j=m+H*1.86,J=H<0?-63.28:-64.1+3*8.2/29,q=A-H*k+.88;g([-63.91,q,j],[-63.91,q,m+H*U]),g([J,q,j],[J,q-.084,j],.014),g([J,q-.084,j],[J,q-.084,m+H*(H<0?1.94:2.05)],.014)}e(R,A+.42,m,.092,2*k+1,.23,10262928),e(R,A+k+.92,m,.105,.056,.253,5326144),e(R,A-k+.92,m,.105,.056,.253,5326144);for(let H of[.64,.78])e(R,A+k+H,m-.068,.045,.039,.158,10593702),e(R,A-k+H,m+.068,.045,.039,.158,10593702);for(let H of[-1.2,-.2,.2,1.2]){let j=A+.88-k*Math.max(-1,Math.min(1,H/U));g([-63.91,j,m+H],[-63.91,j-.084,m+H],.014),g([-63.91,j-.084,m+H],[-64.07,j-.084,m+H],.014)}let F=5326144;e(v-.035,M+.265,m+.092,.18,.53,.22,10262928),e(v-.035,M+.549,m+.092,.19,.038,.23,11775910),e(v,M+.92,m+.112,.076,.055,.166,F),e(v-.089,M+.92,m+.163,.188,.055,.064,F),e(v-.158,M+.737,m+.163,.051,.37,.052,F),e(v-.158,M+.587,m+.163,.084,.024,.084,F),e(v-.158,M+.54,m+.135,.084,.085,.14,10262928)}for(let[U,F]of[[M,1],[b,-1]]){if(B){if(U===M)continue;for(let H of[.058,.29,.52])d(v+H-.058,U,m+.058,U+.88);e(v+.265,U+.88,m+.058,.55,.078,.082,7816756);continue}if(U===b&&e(-58.97,U+.285,m+1,.12,.57,2,10262928),U!==M){for(let H of[.06,1,1.94])e(v+.018,U+.745,m+H,.042,.36,.042,10593702);for(let H of[.64,.78,.92])e(v+.018,U+H,m+1,.045,H===.92?.042:.024,2.16,10593702)}}}let w=new Ms(h,a,u.length);u.forEach((E,m)=>w.setMatrixAt(m,E)),t.add(w)}function h_(e,t,n){let i=(v,S,y,M,A,b,P)=>e(v,t+S,y,M,A,b,P);for(let v of[-53.48,-49.8]){i(v,1.56,31.78,.61,3.12,.62,10262928),i(v,.088,31.78,.67,.176,.68,8485746);for(let S of[.56,1.28,2,2.72])i(v,S,31.78,.615,.012,.625,7499110);i(v,2.89,33.12,.45,.43,2.96,11315102),i(v,.006,33.2,.48,.012,2.3,12434096)}for(let[v,S,y]of[[-55.81,-53.48-.305,2],[-53.48+.305,-49.8-.305,3]]){let M=(v+S)/2,A=S-v;i(M,.267,31.79,A,.534,.19,10262928),i(M,.54,31.79,A,.037,.224,12434096),i(M,.066,31.895,A,.12,.022,7894125);for(let b of[.635,.817,.999,1.181])i(M,b,31.79,A,b>1.1?.055:.032,.046,6641547);for(let b=0;b<=y;b++)i(v+.04+(A-.08)*b/y,.861,31.79,.044,.67,.047,6641547)}i(-45.77,-.003,34.25,4.74,.006,.22,9538693),i(-51.97,-.036,33.08,7.66,.072,3.06,9538693),i(-56,1.6,36.84,.14,3.2,2.12,12434096),i(-57.22,1.61,35.14,.14,3.22,1.43,12434096);let u=new An({color:16776688});function d(v,S,y){i(v,.81,S,y,1.62,.12,12434096),i(v,2.77,S,y,.86,.12,12434096);let M=new Mt(new te(y,.72,.04),u);M.position.set(v,t+1.98,S+.046),n.add(M);let A=Math.round(y/.19);for(let b=0;b<=A;b++)i(v-y/2+y*b/A,1.98,S-.04,.063,.72,.12,12434096);for(let b of[1.8,1.98,2.16])i(v,b,S-.04,y,.056,.12,12434096)}d(-56.66,35.78,1.26),d(-52.07,37.9,7.86);for(let v of[-55,-52,-49.4])i(v,2.78,36.6,1.42,.08,.18,16776170);i(-55.56,.81,35.31,3.12,.06,.54,9727569);for(let v of[-57.03,-54.1])i(v,.39,35.31,.08,.78,.5,12434096);for(let v=0;v<7;v++)i(-54.6+v*.072,1.01,35.23,.068,.34+v%3*.045,.21,[4806499,10979696,15066073,6387319][v%4]);for(let v of[-56.84,-55.54])i(v,1.17,35.36,.49,.36,.08,3356215),i(v,.93,35.36,.07,.2,.06,3356215),i(v,.854,35.36,.27,.03,.18,3356215);for(let v of[-53.98,-53.72])for(let[S,y,M,A]of[[.224,.434,.032,6382438],[.192,.402,.04,15066073]]){let b=new Mt(new te(S,y,M),new Ot({color:A}));b.position.set(v,t+.212,34.268),b.rotation.x=.265,n.add(b)}for(let[v,S]of[5531237,12629672,6568754,4084309,8550508].entries())i(-55.64+v*.084,.95+v%2*.03,35.15,.076,.21+v%2*.06,.183,S);i(-55.38,.887,35.04,.33,.077,.12,7438968);let f=new Ot({color:13229791,transparent:!0,opacity:.14,roughness:.23,depthWrite:!1});function p(v,S,y){let M=S-v,A=(S+v)/2;i(A,.47,34.43,M,.94,.16,12434096);for(let b of[.09,.51])i(A,b,34.43-.082,M,.009,.01,7499624);for(let b=0;b<y;b++){let P=v+M*(b+.5)/y;if(i(P,2.37,34.43,M/y,.38,.06,9809331),y===8&&(b===3||b===6))continue;let R=new Mt(new te(M/y-.05,.81,.012),f);R.position.set(P,t+1.775,34.43),n.add(R),i(P,1.155,34.43,M/y,.43,.06,12767693),i(P,.999,34.43-.035,M/y,.072,.015,11320507)}i(A,2.88,34.43,M,.64,.16,12434096);for(let b=0;b<=y;b++)i(v+M*b/y,1.75,34.43-.066,.05,1.62,.08,15066073);for(let b of[.94,2.18,2.56])i(A,b,34.43-.07,M,.052,.105,15066073);i(A,.92,34.43-.11,M,.052,.18,15066073);for(let b of[.09,.153])i(A,.959,34.43-b,M,.017,.014,9869975);if(y===8)for(let b of[3,6]){let P=v+M*b/y;i(P+.039,1.56,34.43-.116,.023,1.19,.025,15066073),i(P+.055,1.209,34.43-.14,.026,.163,.025,7633268)}}i(-57.08,1.61,34.43,.42,3.22,.18,12434096);for(let v of[.09,.51,.93,1.35,1.77,2.19,2.61])i(-57.08,v,34.43-.093,.42,.008,.008,7499624);i(-58.09,.008,34.36,1.6,.016,.23,13222578),i(-58.09,.009,34.245,1.6,.018,.014,9931645),p(-56.87,-53.48,8),p(-49.43,-48.14,2),i(-49.615,1.6,34.43,.37,3.2,.18,12434096),i(-49.59,.836,34.326,.32,.143,.032,15130819);for(let v=0;v<4;v++)i(-49.7+v*.07,.836,34.304,.04,.068,.02,5591886);let g=new Mt(new pe(.087,.097,.505,20),new Ot({color:11413545}));g.position.set(-49.39,t+.297,34.2),n.add(g),i(-49.39,.058,34.2,.197,.062,.197,3486769),i(-49.39,.354,34.107,.129,.181,.014,15066073),i(-49.39,.566,34.2,.064,.113,.071,3158832),i(-49.39,.636,34.2,.175,.032,.058,3158832);for(let[v,S]of[[-53.48,-52.16],[-51.08,-49.8]]){i((v+S)/2,2.86,34.43,S-v,.68,.15,12434096);for(let y of[v,S])i(y,1.26,34.43,.065,2.52,.15,15066073);i(v+.23,1.24,34.43,.42,2.48,.065,9809331);for(let y of[.04,.93,2.44])i(v+.23,y,34.43-.05,.45,.07,.06,15066073);i(v+.44,1.24,34.43-.04,.051,2.48,.07,15066073);for(let y of[-.064,.04])i((v+S)/2,.009,34.43+y,S-v,.018,.019,9803924);for(let y of[v+.035,S-.035]){i(y,1.243,34.43+.074,.036,2.486,.057,9869715);for(let M of[.23,1.17,2.23])i(y,M,34.43-.084,.036,.061,.021,6908775)}i(v+.393,1.08,34.43-.085,.032,.263,.038,7764855);for(let y of[.967,1.193])i(v+.393,y,34.43-.052,.035,.032,.069,7764855);i(v+.23,.486,34.43-.04,.391,.807,.021,9549763),i(v+.23,1.683,34.43-.039,.39,1.424,.019,12899798)}i(-50.85,1.71,34.43-.05,.382,.83,.014,16051940),i(-50.85,1.89,34.43-.061,.304,.386,.009,11686736),i(-50.85,1.42,34.43-.061,.302,.078,.009,15052113),i(-51.62,1.61,34.43,1.08,3.22,.17,12434096),i(-51.62,1.14,34.22,.75,1.66,.23,14999243);function x(v,S,y,M,A=!1){let b=new Mt(new pe(M,M,.056,20),new Ot({color:11413545}));b.position.set(v,t+S,y),A?b.rotation.z=-Math.PI/2:b.rotation.x=Math.PI/2,n.add(b)}i(-51.62,1.13,34.098,.7,1.59,.02,8617072),i(-51.62,.963,34.08,.67,1.23,.02,15066073),i(-51.62,1.76,34.08,.67,.31,.02,15654840),x(-51.8,1.74,34.05,.067),x(-51.46,1.74,34.05,.11);let _=new Ot({color:11413545,roughness:.42}),w=new Mt(new pe(.025,.025,1.84,12),_);w.position.set(-51.19,t+2.22,34.21),n.add(w);let E=new Mt(new Xn(.068,.025,10,14,Math.PI/2),_);E.rotation.y=-Math.PI/2,E.rotation.x=Math.PI,E.position.set(-51.19,t+1.3,34.278),n.add(E),i(-51.19,1.232,34.33,.05,.05,.104,11413545);for(let v of[1.48,2.58])i(-51.19,v,34.263,.064,.032,.175,8553597);for(let v of[-51.87,-51.39])i(v,1.26,34.059,.055,.19,.023,8750462);i(-51.62,1.026,34.059,.277,.241,.023,13095381),i(-58.873,1.18,35.275,.137,1.65,1.02,15066073),i(-58.85,1.76,35.99,.15,.58,.4,12103318);for(let v of[-.1,.1])i(-58.765,1.76,35.99+v,.023,.52,.19,15066073);i(-58.857,1.18,35.275,.17,1.65,.71,15066073),i(-58.766,1.58,35.275,.022,.018,.71,7760993);for(let v of[35.12,35.43])x(-58.75,1.76,v,.082,!0);i(-58.87,2.12,34.86,.07,.07,.76,11413545);for(let v of[34.934,35.616])i(-58.764,1.123,v,.026,1.49,.017,8485744);i(-58.746,1.18,35.575,.046,.168,.032,5394765),i(-58.753,1.38,35.275,.016,.139,.4,11413545),i(-58.753,1.092,35.275,.016,.375,.37,13684423);for(let v of[35.17,35.35])for(let S=0;S<4;S++)i(-58.741,1.205-S*.069,v,.012,.023,.125,5789267);for(let v of[.26,1.19,2.31])i(-58.87,v,34.48,.137,.054,.14,6775904);i(-58.87,.66,34.48,.105,.22,.105,15066073);let m=new Mt(new pe(.083,.093,.56,18),g.material);m.position.set(-57.48,t+.32,35.51),n.add(m),i(-57.48,.038,35.51,.19,.076,.19,3290421),i(-57.57,.34,35.51,.012,.19,.082,15066073),i(-57.48,.613,35.51,.05,.068,.051,4210494),i(-57.48,.653,35.51,.15,.08,.06,3552307),i(-52.07,.014,36.2,7.86,.02,3.42,11906716);for(let v of[-53.2,-51.55,-50]){i(v,.74,36.43,1.44,.08,.72,9659720);for(let S of[-.65,.65])i(v+S,.35,36.43,.06,.7,.6,5395542);i(v,1.05,36.53,.65,.44,.065,4212553)}}var Ji,Wf,td,Ni,kf,Ju,Es,mt,we,he,$i,Gf,Vf,us,Zn,up,Ku,jn,ed,nd,ye,vn,gc,ai,dp,pp,Wr,Yo,Xr,Qu,mp,$u,xp=Ie(()=>{qo();hp();In();Ji=-57.25,Wf=34.74,td=33.84,Ni=-60.48,kf=(Wf+td)/2,Ju=Wf-td,Es=kf+.034,mt=3.7,we=7.4,he=.285,$i=33.26,Gf=4,Vf=4,us=mt/22,Zn=mt-Gf*us,up=e=>e===1?Gf:Vf,Ku=-58.59,jn=1.75,ed=(e,t)=>e>=-56.65&&e<-53.9&&t>=26.85&&t<31.06,nd=3.1,ye=nd,vn=38.18+ye,gc=-57.68,ai=-56.53,dp=[-64.2,-55.8,mt-.06,10.72,26.7,39.82+ye],pp=[cp(Zn),[-55.8,-53.9,mt-.044,mt+.039,31.018,32.14],[-55.8,-53.09,mt+.039,mt+1.34,31.485,31.815],[-55.8,-52.16,mt-.044,mt+.039,32.14,34.02],[-55.82,-52.16,mt+.042,mt+.7,33.9,34.03],[-64.2,-59,mt-.32,mt,35.52+ye,39.52+ye],[-55.82,-52.16,3.698,6.99,34.02,36.87],[-78,-64.19,6.89,10.74,31.16,34.54],[-48.14,-43.4,7.395,7.415,34.14,34.36],[-55.8,-48.14,7.399,7.451,31.55,34.61],[-55.81,-48.14,7.45,10.51,33.96,34.65],[-55.81,-48.14,7.41,10.51,34.6,37.94],[-55.81,-49.78,7.399,10.49,31.48,32.15],[-55.81,-48.12,7.46,10.42,30.96,31.52],[-65.04,-64.19,Zn-2.08,mt,27.1,28.36],[-65.4,-64.19,4.81,7.26,27.78,28.94],[-55.81,-47.68,6.46,10.14,24.2,30.97],[-64.2,-59,Zn-2.1,Zn,26.7,29],[-56.14,-53.88,mt-.12,6.48,30.99,32.51],[-49.34,-47.68,Zn+1.04,Zn+3.18,11.2,30.97],[-64.2,-55.8,Zn-.22,mt,26.7,32.15],[-65.15,-64.19,mt,10.68,35.54+ye,40.32+ye],[-64.2,-55.82,mt,10.68,39.8+ye,40.32+ye]],Wr=.58,Yo=4,Xr=(Yo-1)*he/2,Qu=[{court:!0,center:29,side:-1,n:11},{court:!1,center:37.52+ye,side:-1,n:9}].map(e=>{let t=e.court?Zn:mt,n=we-(e.court?Vf*us:0),i=(n-t)/(2*e.n+(e.court?0:Yo)),s=-59-(e.court?Wr:0);return{...e,edge:s,rise:i,low:t,mid:(t+n)/2,landing:n,turn:s-e.n*he}}),mp=e=>Qu[+(e>$i)],$u=(e,t)=>Math.max(0,Math.min(t,Math.ceil(e/he)))});function vp(e,t){if(t<-27.65||t>xc+1.55||Math.abs(e-mr)>4)return 0;for(let n=2;n>=0;n--){let[i,s]=_p(n);if(((e-mr)/i)**2+(Math.max(0,t-xc)/s)**2<=1)return(n+1)*.14}return 0}function Mp(e,t,n,i){let c=(u,d,f,p,g,x,_)=>e(mr+u,d,f,p,g,x,_);function a(u,d,f,p,g){let x=new Mt(u,new Ot({color:g}));return x.position.set(mr+d,f,p),x.castShadow=x.receiveShadow=!0,n.add(x),x}function l(u,d,f,p,g){let x=document.createElement("canvas");x.width=768,x.height=512,g(x.getContext("2d"));let _=new an(x);_.colorSpace=ke,_.anisotropy=4;let w=a(new nn(u,d),0,f,p,16777215);w.material.map=_,w.material.transparent=!0}c(1,.002,-23.45,21.9,.02,2.9,11183516),c(0,5.53,-27.72,21.45,11.1,.15,6841696),c(0,1.76,-27.61,5.94,3.5,.12,3619643);for(let u of[-1,1])c(u*2.55,1.8,-27.1,.72,2.84,1.02,7632500),c(u*2.15,1.8,-26.56,.09,2.84,.1,4539984),c(u*2.88,.54,-25.19,.12,.24,3.17,4539984);c(0,3.05,-26.6,4.35,.34,.23,6580071),c(0,2.78,-27.46,4.24,.08,.15,4539984),c(0,.46,-26.51,4.36,.08,.22,4539984),c(0,.21,-25.625,6.74,.42,4.05,11907495);for(let u=0;u<3;u++){let[d,f]=_p(u),p=new Wn;p.moveTo(-d,0),p.absellipse(0,0,d,f,Math.PI,2*Math.PI,!1),p.closePath();let g=a(new _i(p,{depth:.14,bevelEnabled:!1}),0,.14*u,xc,5724248);g.rotation.x=-Math.PI/2;let x=a(new Bo(p),0,.14*(u+1)+.002,xc,11907495);if(x.rotation.x=-Math.PI/2,u===2){let _=new Wn;_.moveTo(-d,0),_.absellipse(0,0,d,f,Math.PI,2*Math.PI,!1),_.absellipse(0,0,d-.09,f-.09,2*Math.PI,Math.PI,!0),_.closePath(),a(new Bo(_),0,.426,xc,15121250).rotation.x=-Math.PI/2}}for(let u of[-1,1])c(u*3.13,2.32,-25.6,.4,4.64,4.13,11907495),t(mr+u*3.13,-25.6,.4,4.13),c(u*3.18,7.94,-24.42,.37,6.5,.48,12949634);c(0,4.04,-25.6,6.65,1.48,4.16,11907495),c(0,5.89,-25.17,6.17,2.26,.16,14934487),c(0,5.39,-25.06,2.06,1.21,.12,5328978);for(let u of[-1,0,1])c(u,5.39,-24.96,.05,1.22,.04,11907495);c(0,8.65,-24.67,6.17,4.6,.42,4539984),l(6,4.26,8.73,-24.44,u=>{u.fillStyle="#31736d",u.fillRect(0,0,768,512),u.fillStyle="#ecdfbd",u.beginPath(),u.arc(309,171,182,0,Math.PI*2),u.fill(),u.fillStyle="#d6a553";for(let d of["M382 217 Q640 16 768 38 L768 117 Q621 62 382 237","M409 243 Q658 92 768 170 L768 238 Q659 146 409 261","M461 262 Q717 169 755 425 L620 510 L493 510 Q665 393 461 262","M6 141 Q122 260 191 275 Q139 242 175 108 Q195 51 130 50 Q248 -9 237 124 Q228 248 328 198 Q410 75 561 28 Q474 98 437 192 Q370 350 213 299 Q90 271 6 141"]){let f=new Path2D(d);u.fill(f),u.strokeStyle="#f4dfaa",u.lineWidth=5,u.stroke(f)}u.fillStyle="#fff5cd";for(let d=0;d<6;d++)for(let f=0;f<6-d;f++)u.beginPath(),u.arc(320+25*d+19*f,186-20*d+12*f,6,0,7),u.fill()}),l(5.82,1.1,4.08,-23.51,u=>{u.fillStyle="#513820",u.textAlign="center",u.textBaseline="middle",u.scale(1,3.3),u.font="bold 104px serif",u.fillText("\u56DB\u3000\u7DAD\u3000\u6A13",384,80)});for(let[u,d]of[[-6.85,7.1],[7.2,7.8]]){c(u,5.5,-25.12,d,11,.24,14934487);for(let f of[1.8,5.6,9.2]){c(u,f,-24.96,d-.45,1.21,.1,5265499);for(let p=0;p<7;p++)c(u+(p-3)*.95,f,-24.87,.073,1.21,.07,14934487)}}for(let u=0;u<24;u++){let d=3.32+(u+.5)*.278,f=(24-u)*.198;c(d,f-.13,-23.61,.278,.26,1.92,11907495),u%3===0&&c(d,f+.42,-22.72,.046,.89,.046,4539984)}for(let u of[-.36,.24,.52,.85]){let d=a(new te(8.2,u<0?.89:.052,u<0?1.95:.052),6.65,2.47+u,u<0?-23.61:-22.72,u<0?11907495:4539984);d.rotation.z=-Math.atan2(.198,.278)}t(mr+6.7,-23.61,6.76,1.96),c(-1,11.15,-24.45,19.5,1.02,1.26,12884092);for(let u=0;u<32;u++){let d=(u+.5)*.065;c(-1,11.22+d/2,-24.44-u*.2,19.31,d+.4,.2,11975568)}let h=.32;a(new te(19.4,.18,6.8),-1,12.47,-27.6,11975568).rotation.x=h;for(let u=0;u<10;u++)a(new te(1.78,.09,2.85),-9.28+u*1.84,13.02,-28.79,5199474).rotation.x=h}var mr,xc,_p,yp,Sp=Ie(()=>{In();mr=-38.55,xc=-23.6,_p=e=>[3.95-e*.29,1.55-e*.29],yp=[mr-10.4,mr+11.1,-.02,11.19,-27.8,-21.86]});function wp(e,t,n){let o=(l,h,u,d,f,p,g=10262928)=>e(t+l,h,n-u,d,f,p,g);function c(l,h,u){o(l,h,u+.08,.045,.045,.18,11646651),o(l,h-.04,u+.16,.045,.11,.04,11646651),o(l,h+.05,u+.06,.09,.023,.03,11646651)}let a=13549473;for(let l of[2.91,4.57,6.23]){o(l,.31,n-.399,1.63,.55,.038,8550760);for(let h of[-1,1])o(l+h*.81,.32,n-.56,.04,.566,.36,a);for(let h=0;h<=3;h++)o(l,.063+h*.18,n-.56,1.65,.031,.36,a),o(l,.063+h*.18,n-.746,1.65,.026,.016,15655885),h<3&&o(l,.084+h*.18,n-.55,1.56,.009,.31,8878174);for(let h of[-.74,.74])o(l+h,.051,n-.54,.06,.073,.28,5591886)}o(1.49,.91,n-.337,.39,.16,.086,15591642),o(1.72,.91,n-.36,.062,.17,.06,5591886),o(1.89,1.03,.206,2.7,.93,.134),o(1.89,.591,.543,2.65,.076,.55),o(1.89,.636,.54,2.48,.018,.515,4539456),o(1.89,.718,.836,2.7,.32,.087),o(1.89,.88,.836,2.7,.012,.091,12434096),o(1.89,.426,.278,2.42,.054,.053,11646651),o(2.51,.351,.44,.065,.4,.065,11646651),o(1.24,.351,.44,.065,.4,.065,11646651),o(1.89,.085,.539,2.77,.092,.73),o(1.89,.142,.53,2.54,.025,.59,5591886),o(1.89,.34,.23,2.59,.43,.075,4736317);for(let l of[.595,1.89,3.185]){let h=l===1.89;o(l,h?.345:.498,.54,.11,h?.46:.76,.66)}for(let l of[1.06,1.89,2.72])c(l,1.018,.274);for(let[l,h,u,d]of[[1.54,.31,.19,13949400],[1.87,.22,.27,12172206],[2.21,.38,.226,10864075],[2.64,.4,.2,10010058]]){o(l,1.33,.28,h,u,.015,d);for(let f of[-.037,.031])o(l,1.33+f,.29,h*.77,.017,.01,5402247)}for(let[l,h,u,d]of[[.6,.41,.22,3290179],[.6,.565,.17,15593188],[3.18,.46,.236,14204499],[3.18,.61,.196,14506280]])o(l,.878+u/2,h,.084,u,.095,d),o(l+.043,.878+u*.47,h,.006,u*.51,.063,15065039),o(l,.9+u,h,.039,.055,.04,14473425),o(l,.931+u,h+.016,.039,.018,.088,4801866);o(-.79,.65,.17,1.24,1.3,.15),o(-.79,.056,.51,1.3,.112,.79,12434096),o(-.79,.13,.51,1.08,.04,.52,5591886),o(-.79,.305,.784,1.21,.4,.09);for(let l of[-1.35,-.23])o(l,.305,.5,.09,.4,.55);c(-.82,.805,.245);for(let[l,h,u]of[[1.63,3.19,.087],[.42,.06,.112],[1.73,.06,.112],[2.92,.06,.112]])o(-.232,l,.138,u,h,u,15000023);for(let l of[.52,1.17,1.82,2.47])o(.16,l,.09,.686,.012,.696,7499110);o(.16,.095,.09,.699,.128,.704,8420985)}var Tp=Ie(()=>{});function bp(e,t,n){function o(l,h,u,d,f=3.5){e(l,f/2,h,u,f,d,10262928),t(l,h,u,d)}let c=new Ot({color:9944502,transparent:!0,opacity:.27,roughness:.26});function a(l,h,u,d,f,p){let g=new Mt(new te(d,f,p),c);g.position.set(l,h,u),n.add(g)}o(-9.86,41.27,.8,2.24),o(-13.99,42.48,.24,3.36),e(-12,3.41,41.36,4.2,.22,2.66,15526627),e(-12,.04,43.99,4.2,.08,3.1,10262928),o(-10.04,36.1,.68,.78),o(-10.04,40.13,.68,.64),o(-12,34.68,4.2,.16),e(-12,3.43,37.45,4.2,.16,5.55,15526627),e(-12,3.32,37.45,.26,.06,1.6,16776161),o(-10,38.15,.32,3.32,.86),e(-10,2.99,38.15,.32,1,3.32,10262928),e(-9.91,.9,38.15,.78,.09,3.43,15526627),t(-9.91,38.15,.78,3.43);for(let l of[.96,2.04,2.5])e(-9.93,l,38.15,.09,.055,3.34,15526627);for(let l=0;l<=4;l++)e(-9.93,1.73,36.49+.83*l,.085,1.54,.052,15526627);a(-9.94,2.27,38.15,.03,.42,3.32);for(let l of[36.905,39.395])a(-9.94,1.5,l,.03,1.04,.79);for(let[l,h]of[[.48,.96],[2.94,1.12]])e(-12,l,42.34,4.18,h,.21,10262928);for(let l of[-13.76,-10.24])e(l,1.67,42.34,.66,1.42,.21,10262928);for(let l of[-13.43,-12,-10.57])e(l,1.67,42.34,.055,1.42,.13,15526627);a(-12,1.67,42.34,2.86,1.42,.04),e(-12,.95,42.34,2.94,.08,.36,15526627),e(-12,2.02,42.44,2.92,.055,.09,15526627);for(let l of[40.65,41.28,41.91])e(-9.45,1.58,l,.025,.023,.59,8749436);e(-13.72,1.1,37.43,.68,2.2,4.8,8475965);for(let l=0;l<7;l++)e(-13.36,1.06,35.4+l*.67,.04,2.06,.64,11834481),e(-13.32,1,35.6+l*.67,.05,.14,.03,15526627);e(-12,.4,39.2,2.1,.8,.7,8475965),e(-11.4,1.18,39.2,.12,.57,.8,3356472),e(-10.7,.79,38.1,1,.08,3.1,8475965),e(-9.73,1.09,37.17,.29,.27,.42,5614906);for(let l of[37.04,37.28])e(-9.73,1.27,l,.19,.15,.025,5614906);e(-9.49,.5,36.61,.25,.97,.21,12162411);for(let l of[36.69,37.12])e(-9.66,1.78,l,.02,.32,.27,15526627);e(-9.79,2.66,38.15,.09,.43,3.32,10333596);for(let l of[36.5,37.33,38.16,38.99,39.8])e(-9.72,2.66,l,.05,.47,.052,15526627);for(let l of[2.42,2.9])e(-9.72,l,38.15,.05,.05,3.32,15526627);a(-10.49,1.29,35.23,.035,2.58,1.08),e(-11.73,1.42,35.85,2.46,2.84,.08,15000283),e(-11.65,2.88,35.24,1.96,.05,.15,16776933),e(-12.9,1.17,35.24,.12,2.34,1.03,7439488);for(let l of[.85,1.72])e(-12.83,l,35.24,.04,.06,1,15526627);for(let l of[34.71,35.75])e(-10.4,1.3,l,.13,2.6,.08,15526627);e(-10.4,2.16,35.23,.13,.07,1.08,15526627),e(-10.47,3,35.23,.26,.83,1.08,10262928),e(-9.61,1.72,36.38,.085,3.44,.085,10823721),e(-9.91,.51,35.45,.42,1.02,.49,8475965),e(-9.91,1.05,35.45,.55,.065,.57,8475965),t(-9.91,35.45,.55,.57),e(-9.48,.96,35.99,.08,.89,.56,15526627),t(-9.48,35.99,.4,.62);for(let l of[35.7,36.28])e(-9.48,.74,l,.035,1.4,.035,3355443),e(-9.48,.065,l,.4,.07,.04,3355443)}function Ep(e,t,n){let r=new pe(.235,.235,.105,20),o=new pe(.12,.12,.12,16);function c(a,l){for(let h of[r,o]){let u=new Mt(h,new Ot({color:h===r?2697772:10000792}));u.rotation.z=Math.PI/2,u.position.set(a,.31,l),u.castShadow=!0,n.add(u)}}for(let[a,l,h]of[[-11.74,45.44,4345173],[-12.7,45.49,5400455],[-13.7,45.41,15460315],[-15,45.55,13617872]]){t(a,l,.68,1.71);for(let u of[-1,1])c(a,l+u*.58),e(a+u*.26,1.19,l-.56,.02,.29,.025,10000792),e(a+u*.26,1.33,l-.56,.16,.106,.06,2697772);e(a,.42,l,.47,.15,1.26,2697772),e(a,.65,l+.32,.56,.35,.92,h),e(a,.85,l+.29,.55,.11,.87,2697772),e(a,.74,l-.54,.46,.6,.19,h),e(a,1.04,l-.55,.73,.075,.09,2697772),e(a,.69,l+.8,.36,.105,.04,12072489),e(a,.54,l+.82,.29,.15,.025,14539989)}for(let a=0;a<=5;a++)e(-15.58+a*.98,.085,45.67,.027,.01,2.04,15657699);for(let a of[52.41,53.25]){for(let l of[.59,.96])e(-14.46,l,a,8.6,.043,.043,10000792);for(let l=0;l<=5;l++)e(-18.74+1.71*l,.52,a,.046,.91,.046,10000792);t(-14.46,a,8.6,.05)}}var Ap=Ie(()=>{In()});var sd,Cp=Ie(()=>{sd={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var rd,Rp=Ie(()=>{rd=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,338],floors:5},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,344],floors:5},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4}]});function Ip(e,t,n,i,s,r){let{start:o,screenBack:c,wall:a}=Mn,l=c-o,h=(o+c)/2,u=(d,f,p,g,x,_)=>e((d+f)/2,x+_/2,(p+g)/2,f-d,_,g-p,r);u(o,s,t,n,0,7.4),u(o,s,t,n,11.1,i-11.1),u(c,s,t,n,7.4,3.7),u(o,c,t,a,7.4,3.7),e(h,9.36,a+.06,l,1.55,.14,5792354),e(h,9.84,a+.15,l,.057,.08,14209730);for(let d=0;d<=22;d++)e(o+d*l/22,9.36,a+.16,.064,1.58,.09,14209730)}function Lp(e,t,n,i){return e===2&&t>14.3&&t<Mn.screenBack-.32&&n>Mn.wall+.43&&n<Xf(e,i)-.38?n<Xf(e,i)-.9||!Pp.some(s=>Math.abs(t-s)<.72):od(e)&&t>13.34+.32&&t<15.25&&n>=i-.39&&n<Xf(e,i)-.38}function Dp(e,t,n,i,s){if(t===1){e((n+s)/2,1.66,i+.06,s-n,3.32,.21,11380378),e(s-.28,1.21,37.93,.09,2.42,.92,4669237);for(let f of[37.46,38.4])e(s-.33,1.23,f,.085,2.46,.07,13945782);e(s-.36,2.45,37.93,.07,.088,1.02,13945782),e(s-.52,.31,38.63,.35,.62,.38,12960956);for(let f=0;f<5;f++)e(s-.52,.78+f*.065,38.63+.13*Math.sin(f),.16,.19,.21,5732169);return}let a=13.34-n;e(n+a/2,.27,i,a,.54,.18,11380378);for(let f of[.59,.78,.97,1.16])e(n+a/2,f,i,a,.042,.055,9470637);for(let f=0;f<=2;f++)e(n+a*f/2,.85,i,.052,.66,.052,9470637);let l=Xf(t,i),h=t===2?14012882:9470637,u=l-i,d=(i+l)/2;e((13.34+16.8)/2,-.12,d,16.8-13.34,.24,u,5790561),e(13.34,.27,d,.16,.54,u,11380378),e(15.03,.27,l,3.4,.54,.18,11380378);for(let f=0;f<=7;f++)e(13.34,.87,i+u*f/7,.047,.67,.05,h);for(let f=0;f<=4;f++)e(13.34+.84*f,.87,l,.05,.67,.05,h);for(let f of t===2?[.68,.93,1.17]:[.59,.82,1.17])e(13.34,f,d,.05,.045,u,h),e(15.03,f,l,3.4,.045,.05,h);if(t===2){for(let g of[.12,1.02,1.14])e(13.34,.86,l-g,.056,.66,.05,h);e(13.34+.12,.86,l,.05,.66,.054,h);let f=Mn.screenBack-Mn.start,p=Mn.start+f/2;e(p,.008,(Mn.wall+l)/2,f,.016,l-Mn.wall,5790561),e(p,.12,l,f+.15,.24,.18,11380378);for(let g of[.4,.69,.98,1.17])e(p,g,l,f+.15,.042,.05,h);for(let g=0;g<=22;g++)e(Mn.start+g*f/22,.69,l,.05,.99,.05,h);for(let g of Pp){let x=l-.44;for(let _ of[-.38,.38])e(g+_,.09,x,.1,.15,.61,5855571);e(g,.61,x,1.1,.89,.51,15526105),e(g-.1,.6,x+.265,.74,.69,.04,5725537);for(let _=0;_<12;_++)e(g-.1,.29+_*.056,x+.29,.75,.024,.028,12764350);e(g+.42,.89,x+.26,.13,.07,.02,5141140);for(let _ of[-.56,.56]){e(g+_,.61,x,.022,.55,.39,7830392);for(let w=0;w<9;w++)e(g+_,.37+w*.06,x,.028,.022,.39,14013387)}e(g+.45,.31,x-.275,.08,.3,.06,14605257)}e(15.03,-.045,l,3.44,.09,.27,12959145)}e(s,1.65,40.49,.25,3.3,1.52,11380378),e(s-.23,1.03,39.41,.25,1.71,.92,14801604),e(s-.37,1.06,39.41,.025,.02,.87,6905684);for(let f of[39.12,39.7])e(s-.39,1.67,f,.06,.145,.15,10564915);if(t===3){e(12.36,-.33,i+1.28,1.91,.14,2.56,7433834);for(let f=0;f<5;f++)e(12.36,-.25,i+.16+f*.54,1.89,.023,.03,12894911);e(12.36,-.19,i+2.54,1.91,.3,.15,11380378),e(13.81,.41,40.68,.56,.05,1.84,6117977);for(let f of[39.87,41.48])e(13.81,.2,f,.05,.4,.07,6117977);for(let f of[40.22,41.12])e(13.81,.58,f,.47,.31,.78,10047802),e(13.81,.75,f,.4,.035,.7,5456440)}else e(13.78,.42,39.58,.43,.84,.66,12040630),e(13.78,.86,39.58,.44,.055,.69,7830397)}var Mn,Pp,Xf,od,_c=Ie(()=>{Mn={start:16.8,end:26.5,screenBack:39.352,wall:42.36},Pp=[20.15,24.8,32.35,34.52];Xf=(e,t)=>e===2?t+5.1:44.25,od=e=>e===2||e===3});function Np(e,t){function n(i,s,r){let{boundsPx:[o,c,a,l]}=e.find(p=>p.name==="\u5FE0\u5B5D\u6A13\xB7"+i),h=p=>(p-t.originPixel[1])*t.metersPerPixel,u=h(c),d=h(l),f=(a-o)*t.metersPerPixel;return{north:u,south:d,bay:f/Math.round(f/4.9),right:(a-t.originPixel[0])*t.metersPerPixel,walk:s,setback:r,aisle:u+s/2,body:d-u-s-r}}return{west:n("\u897F\u68DF",2.95,0),east:n("\u6771\u68DF",3.15,1.28)}}function Up(e,t,n,i,s=!0){e(t,3.04,i/2,n,.1,i-.02,14999768),s&&e(t-n/2+.16,2.89,i/2,.38,.43,i,11315102),e(t,2.94,i-.14,n,.58,.38,10722448);for(let o of[.48,1.02])e(t,2.58,o,n,.115,.042,6711146);for(let o=0;o<18;o++)e(t+n*((o+.5)/18-.5),2.53,.75,.034,.038,.58,6711146);for(let o of[.59,.72,.86])e(t,2.6,o,n,.057,.064,4473927);e(t,2.62,i-.6,n,.091,.091,9516848);for(let o of[-.27,.27]){for(let c of[.49,1.01,i-.6])e(t+n*o,2.79,c,.024,.47,.024,6711146);e(t+n*o,2.56,i-.6,.056,.026,.18,6711146)}e(t,2.96,1.5,1.24,.08,.19,6711146);for(let o of[1.45,1.55])e(t,2.91,o,1.19,.045,.052,16775912)}function Fp(e,t,n,i,s){let r=-t/2,o=r+Mn.end-Mn.start,c=r+Mn.screenBack-Mn.start,a=14209730,l=9606830,h=5727336;if(n===2){let f=t/2-c,p=c+f/2;e(0,-.16,s/2,t,.32,s,a),e(p,1.84,.04,f,3.4,.08,3750713);for(let g of[c,t/2-.11])e(g,1.85,s/2,.22,3.7,s,a);for(let g of[.28,3.42])e(p,g,s-.16,f,.56,.32,a);for(let g=0;g<=12;g++)e(c+.1+g*(f-.2)/12,1.85,s-.16,.079,2.62,.22,a);for(let g=0;g<=13;g++)e(p,.55+g*.2,s-.16,f,.077,.22,a);for(let g=0;g<=20;g++){let x=o+g*(c-o)/20;e(x,1.85,s+.13,.21,3.7,.8,a),e(x,1.85,s-.49,.19,3.7,.46,11775133)}return}let u=r,d=t;e(u+d/2,1.96,.06,d,1.55,.14,5792354),e(u+d/2,2.44,.15,d,.057,.08,a);for(let f=u;f<t/2;f+=1.04)e(f,1.96,.16,.064,1.58,.09,a);if(!(s<.45)){for(let f of[r+.24,o,c,t/2-.24])e(f,1.85,s/2,.44,3.7,s,a);if(n!==0){if(e(0,-.16,s/2,t,.32,s,a),e(0,.1,s-.09,t,.21,.18,a),n===i-1){e(r+4.85,.23,s-.11,9.7,.46,.22,a);for(let f of[.64,.83,1.04])e(r+4.85,f,s-.11,9.7,.045,.055,l);for(let f=0;f<9;f++)e(r+.2+f*1.16,.73,s-.11,.05,.63,.055,h);e((o+t/2)/2,.53,s-.11,t/2-o,.99,.22,a)}else{for(let f of[.4,.7,1.04])e(u+d/2,f,s-.11,d,.055,.055,l);for(let f=0;f<=24;f++)r+.25+f*(t-.5)/24>=u&&e(r+.25+f*(t-.5)/24,.58,s-.11,.06,1.05,.06,l);for(let f=0;f<21;f++){let p=o+f*(c-o)/20;e(p,1.85,s+.13,.21,3.7,.8,a)}}for(let f of[r+3.35,r+8,c+1.28]){for(let p of[-.34,.34])e(f+p,.085,.66,.11,.17,.56,h);e(f,.55,.66,1.04,.76,.49,16052703),e(f-.09,.55,.915,.68,.61,.035,h);for(let p=0;p<10;p++)e(f-.09,.28+p*.06,.94,.68,.022,.025,13291725);e(f+.39,.72,.92,.12,.055,.025,5339285)}}}}var Op=Ie(()=>{_c()});function Bp(e,t){e(71.5,1,58,19,2,.5,13024426),t(71.5,58,19,.5),e(71.5,2.04,58,19.1,.1,.64,7695970),e(71.5,2.11,58,19.14,.07,.67,13024426);let s=19/7;for(let r=0;r<7;r++){let o=62+(r+.5)*s;e(o,.94,58.26,s-.28,1.41,.04,7695970),e(o,.94,58.29,s-.37,1.32,.04,13024426),e(o,.91,58.32,s-.64,1.03,.04,10985363),e(o,.91,58.35,s-.72,.96,.04,13289926);for(let c of[-1,1])e(o+c*(s/2-.2),1.58,58.34,.26,.26,.12,13024426),e(o+c*(s/2-.37),1.36,58.38,.11,.11,.04,7695970)}for(let r=0;r<58;r++)for(let o=0;o<9;o++){let c=52.25+r*.5,a=58.6+o*.4;e(c,.012,a,.489,.022,.391,(r+o)%2?11893094:12103067)}e(66.5,.032,61.96,29,.085,.12,13024426),e(140,-.02,72,82,.04,20,5592404),e(90,-.026,131,18,.05,100,6579300);for(let r=0;r<10;r++)e(82+r*1.75,.014,60.45,.85,.024,2.8,15065558)}var zp=Ie(()=>{});function kp(e,t,n,i,s,r,o,c){let d=n-18,f=s-d,p=(d+s)/2,g=f/6,x=r+1.18;e(p,7.52,r-.08,f,.24,.22,11774617),e(p,10.62,r-.08,f,.98,.22,11774617);for(let m=0;m<=6;m++){let v=d+.18+m*(f-.36)/6;if(e(v,8.91,r+.59,.36,2.57,1.39,11774617),m===6)break;let S=v+(f-.36)/12;e(S,8.91,r,g-.27,2.59,.08,4605001),e(S,8.91,r+.075,.062,2.56,.08,14737368);for(let y of[8.47,9.31])e(S,y,r+.07,g-.28,.07,.09,14737368)}for(let m of[7.65,8.48,9.31,10.1])e(p,m,r+.76,f,.15,1.52,14209730),e(p,m,r+1.52,f,.1,.07,11905432);e(p,10.87,x-.24,f,1.38,.48,14209730);for(let m of[10.2,11.52])e(p,m,x,f,.105,.18,11774617);t("\u5BB6\u9F4A\u9AD8\u4E2D",p-n+2.28,10.86,x+.055,7.36,1.18,"#342064"),e(p,11.2,(o+x)/2,f,.23,x-o,14209730);let _=i-.05,w=-5.56;e((_+w)/2,12.97,(o+r)/2,w-_,3.74,r-o,11774617),e((_+w)/2,14.62,r,w-_+.16,.34,.54,14209730),e((_+w)/2,14.99,r-.13,w-_,.55,.27,11774617);for(let m of[_+.85,w-.85]){e(m,12.68,r+.03,1.11,1.96,.09,5525072);for(let v=-4;v<=4;v++)e(m+v*.133,12.68,r+.13,.032,1.97,.045,14737368);for(let v of[11.71,12.84,13.13,13.65])e(m,v,r+.13,1.12,.036,.044,14737368);for(let v of[-1,1])for(let S=0;S<=16;S++){let y=Math.PI*S/16;e(m+v*.26+.21*Math.cos(y),13.25+.31*Math.sin(y),r+.15,.05,.072,.041,14737368)}}e((w+s)/2,12.95,o-.15,s-w,3.7,.3,11774617);for(let m of[w,s-.17])e(m,12.95,(o+c)/2,.33,3.7,o-c,11774617);for(let m of[w+1.12,s-1.18]){e(m,12.65,o+.035,1.65,1.65,.09,4548212);for(let v of[-.82,0,.82])e(m+v,12.65,o+.1,.055,1.7,.067,14737368);for(let v of[11.82,13.48])e(m,v,o+.1,1.68,.053,.068,14737368)}for(let[m,v]of[[d+.94,_],[w,s]]){let S=Math.round((v-m)/.47);for(let y=0;y<S;y++)e(m+(y+.5)*(v-m)/S,14.46,o+.83,.145,.23,1.76,14209730);e((m+v)/2,14.71,o+.72,v-m,.18,1.64,14209730)}let E=(w+s)/2;e(E,12.58,o+.33,1.03,.11,.85,11774617),e(E,13,o+.37,.91,.74,.63,14737368);for(let m=0;m<8;m++)e(E-.07,12.75+m*.071,o+.7,.61,.032,.038,7567476)}var ad=Ie(()=>{});function Gp(e,t,n,i,s,r){let o=(i-n)/10,c=[],a=[],l=[];function h(g,x,_,w){for(let[E,m,v]of[g,x,_])c.push(E,m,v),a.push((E-n)*14,m*14),l.push(...new $t(w).toArray())}for(let g of[-1,1]){let x=g>0?r:s;for(let _=0;_<=10;_++){let w=n+_*o;t(w,9.12,x,.09,11.45,.21,4470612);for(let E of[-.058,.058])t(w+E,9.12,x+g*.105,.029,11.45,.047,12699600);if(_!==10){for(let E=1;E<10;E++)t(w+E*o/10,9.1,x,.011,11.21,.012,11184305);for(let E=0;E<3;E++){let m=3.64+3.7*E;for(let b of[0,1.85,3.62])t(w+o/2,m+b,x+g*.1,o,.046,.165,10198953);let v=[w+.08,m,x+g*.14],S=[w+o-.08,m,x+g*.14],y=[S[0],m+3.62,S[2]],M=[v[0],m+3.62,v[2]],A=[(v[0]+S[0])/2,m+1.85,x+g*.4];if(t(w,m+.05,x+g*.22,.085,.13,.47,4866904),g>0){if(_<2)h(v,M,_===0?y:S,12502474),E===1&&h(S,y,_===0?v:M,9608355);else{for(let B=1;B<20;B++)t(w+B*o/20,m+1.81,x+g*.14,.014,3.62,.022,10199203);let b=(B,N)=>[B[0],Math.min(m+3.62,Math.max(m,N)),B[2]],P=4.15+.36*(_-2),R=11.54+.61*(_-2);if(m<R+.61&&m+3.62>P){let B=b(v,P),N=b(S,P+.36),W=b(y,R+.61),V=b(M,R),k=[A[0],(B[1]+N[1]+W[1]+V[1])/4,x+.18];h(B,N,k,10922683),h(V,k,W,11908803),h(B,k,V,9606310),h(N,W,k,10987702)}}continue}_<4||E===0||((_+E)%4===0?(h(v,M,A,13554394),h(A,S,y,11975879)):(_+E)%4!==1&&(h(v,S,A,13027788),h(M,A,y,14737112),h(v,A,M,11712447),h(S,y,A,10594224)))}}}for(let _=0;_<=100;_++)t((n+i)/2,3.5+_*.112,x,i-n,.01,.012,11184305)}let u=new gn;u.setAttribute("position",new se(c,3)),u.setAttribute("uv",new se(a,2)),u.setAttribute("color",new se(l,3)),u.computeVertexNormals();let d=document.createElement("canvas");d.width=d.height=32;let f=d.getContext("2d");f.fillStyle="white",f.fillRect(0,0,32,32),f.beginPath(),f.arc(16,16,11,0,Math.PI*2),f.fillStyle="black",f.fill();let p=new an(d);p.wrapS=p.wrapT=or,e.add(new Mt(u,new Ot({vertexColors:!0,side:ri,alphaMap:p,alphaTest:.56,roughness:.52})))}function Vp(e,t,n){for(let r of[!1,!0]){let o=(p,g,x,_,w,E,m)=>r?e(t+3.78+x,g,n-4.75+p,E,w,_,m):e(t+p,g,n-4.75-x,_,w,E,m),c=r?1.84:0,a=r?3.62:7.64,l=r?13:29,h=(a-1.04)/l,u=3.04/13,d=.078,f=.134;for(let p of[-1,1])o(c+p*(a-.52)/2,9.25,.02,.52,18.5,.45,13223872);for(let p=0;p<5;p++){let g=p*3.7;o(c,g+.11,.025,a,.66,.46,13223872);for(let x=0;x<=13;x++)o(c,g+.44+x*u,-.05,a-.98,d,f,12104874),o(c,g+.44+x*u,.022,a-.98,d,.012,12959927);for(let x=0;x<=l;x++)o(c+(x-l/2)*h,g+1.96,-.05,d,3.04,f,12104874),o(c+(x-l/2)*h,g+1.96,.022,d,3.04,.012,12959927)}o(c,18.36,.02,a,.48,.46,13223872)}e(t+4.05,9.22,n-1.09,.09,18.44,.09,8750721);for(let r=0;r<10;r++)e(t+4,1+r*1.85,n-1.09,.2,.047,.14,6842470);e(t,19.96,n-2.22,7.72,3,5.21,13223872);for(let r=-1;r<=1;r++)e(t+r*2.25,19.89,n-4.86,.5,1.35,.13,5464944);e(t,21.51,n-2.22,7.93,.16,5.4,12959927)}function Hp(e,t,n,i){function c(a,l,h,u,d,f){e(a,l,f,h,u,.08,4675672);for(let p=0;p<=d;p++)e(a-h/2+p*h/d,l,f+.06,.058,u,.085,13290179);for(let p of[-u/2,u/2])e(a,l+p,f+.06,h,.066,.09,13290179)}for(let a=0;a<3;a++){let l=n-3-6*a,h=l-2.69;e(h,3.68,i+1.69,.78,7.36,1.05,11907496),t(h,i+1.69,.78,1.05);for(let u=1;u<12;u++)e(h,.61*u,i+2.22,.78,.014,.01,7960435);if(e(h,6.97,i+1.06,.78,.68,2.19,11907496),e(l,7.2,i+1,6,.24,2.26,15131094),e(l,6.99,i+1.92,6,.61,.58,11907496),e(l,3.46,i+.99,6,.48,2.14,11907496),a===0?(c(l-1.85,1.97,1.44,2.28,2,i+.09),e(l-1.85,2.44,i+.16,1.44,.08,.11,13290179),e(l-1.85,.83,i+.19,1.5,.12,.42,11907496)):(c(l,1.97,5.16,2.28,6,i+.09),e(l,2.44,i+.16,5.22,.08,.11,13290179),e(l,.83,i+.19,5.35,.12,.42,11907496)),a===0){c(l,6.21,5.1,1.05,6,i+.1),e(l,4.69,i+.13,5.21,1.91,.25,11907496),e(l+.6,4.42,i+.56,1.12,.12,.82,5327205),e(l+.6,4.86,i+.54,.96,.75,.63,13290179);for(let u=0;u<8;u++)e(l+.55,4.61+u*.07,i+.87,.66,.029,.035,7501685)}else{c(l,5.21,5.3,2.91,5,i+.09),e(l,3.85,i+1.92,6,.39,.27,11907496);for(let u=0;u<=5;u++)e(l-2.6+1.04*u,4.4,i+1.92,.047,.88,.055,5327205);for(let u=0;u<4;u++)e(l,4.13+u*.22,i+1.92,5.4,.041,.062,5327205);e(l+.76,6.06,i+.54,1.05,.8,.71,13290179);for(let u=0;u<9;u++)e(l+.76,5.8+.064*u,i+.91,.78,.023,.034,6908257)}if(a!==0)for(let u=2;u<5;u++){let d=u*3.7;c(l,d+2,5.27,1.63,6,i+.1),e(l,d+3.42,i+.51,6,.47,1.14,11907496),e(h,d+1.85,i+.35,.63,3.7,.84,11907496),e(l,d+.58,i+.33,5.37,1.16,.69,11907496)}}for(let a of[11.1,14.8])c(n-3,a+2,5.31,1.69,5,i+.09),e(n-3,a+2.41,i+.16,5.31,.06,.09,13290179),e(n-3,a+3.43,i+.39,6,.44,.87,11907496);e(n-.28,3.68,i+1.62,1.26,7.36,1.21,11907496);for(let a=1;a<12;a++)e(n-.28,a*.6,i+2.23,1.26,.012,.015,7565161);e(n-.28,3.39,44.35,1.26,.48,3.22,11907496),t(n-.28,i+1.62,1.26,1.21),e(-8.43,7.21,44.87,4.53,.27,2.99,14538961),e(-8.43,6.97,46.04,4.53,.61,.58,11907496);for(let a of[-10.57,-6.66])e(a,6.97,45,.59,.61,2.64,11907496);e(-8.43,5.25,43.72,3.12,2.96,.19,9799297),c(-8.43,6.92,3.12,.36,4,43.72);for(let a=0;a<16;a++)for(let l=0;l<14;l++){let h=(a*7+l*3)%23<3;e(-9.88+a*.194,3.96+l*.2,43.82,.189,.195,.015,h?11511968:9865606)}for(let a=0;a<4;a++)e(-9.98,4.36+a*.61,44.14,.045,.045,.79,7038821);e(-8.43,3.45,43.92,3.4,.56,.61,11907496)}var Wp=Ie(()=>{In()});function Xp(e,t){e(12.7,9.59,41.94,1.13,19.18,1.28,12038048),t(12.7,41.94,1.13,1.28),e(12.7-.58,9.59,41.94+.46,.044,19.18,.105,9144190);for(let a=1;a<=30;a++)e(12.7-.57,a*.62,41.94,.015,.012,1.27,9867141);e(16.93,9.24,45.13,.44,18.48,2.07,12038048),t(16.93,45.13,.44,2.07);for(let a of[2,3,4,5]){let l=3.7*a;e(16.71,l-.37,45.17,.44,.74,2.09,12038048),e(17.19,l-.38,46.18,1.35,.76,.35,12038048),e(14.98,l-.25,42.09,3.58,.14,4.29,13419958),e(14.98,l-.12,44.27,3.77,.25,.34,12038048),e(13.39,l-.13,42.32,.59,.26,4.19,12038048),e(12.83,l-.38,42.15,1.34,.76,.8,12038048)}for(let a=1;a<=5;a++){let l=a*3.7;if(e(14.1,l-.37,39.55,5.4,.64,.96,12038048),e(12.7,l-.4,40.7,.72,.72,3.08,12038048),e(12.23,l-.4,40.07,2.14,.72,.39,12038048),e(16.38,l-.25,35.62,.86,.49,7.64,12038048),a===1){e(14.77,l-.27,41.1,3.81,.54,2.94,12038048),e(14.77,l-.37,42.4,3.81,.74,.36,12038048),e(14.77,l+.21,42.47,3.8,.42,.18,12038048);for(let h of[.54,.79,1.04])e(14.77,l+h,42.47,3.8,.045,.055,13948110);for(let h=0;h<=5;h++)e(12.92+h*.73,l+.73,42.47,.055,.65,.055,13948110);continue}if(od(a)||e(14.96,l-.12,41.96,3.71,.24,4.86,13419958),e(13.39,l-.39,42.3,.58,.7,4.18,12038048),e(14.98,l-.39,44.18,3.76,.7,.51,12038048),e(15.07,l-.39,41.1,3.41,.69,.32,12038048),a!==5&&a===4){e(16.04,l+1.69,41.01,1.48,3.38,.22,12038048),e(13.39,l+.49,42.3,.24,.98,4.18,12038048),e(14.98,l+.49,44.26,3.76,.98,.24,12038048);continue}}e(13.36,18.54,42.51,.36,.26,3.7,12038048),e(14.98,18.54,44.22,3.45,.26,.28,12038048),e(16.56,3.6,41.53,.42,7.2,3.95,12038048),e(16.56,1.72,44.02,.42,3.44,1.22,12038048),e(16.56,5.45,44.56,.42,3.9,.18,12038048),e(16.56,3.75,44,.42,.62,1.15,12038048),e(16.68,5.61,43.97,.18,3.08,1.09,2565926);for(let a=0;a<=4;a++)e(16.56,5.61,43.47+a*.25,.1,3.12,.114,12038048);for(let a=0;a<=12;a++)e(16.56,4.06+a*.26,43.97,.1,.117,1.1,12038048);e(16.33,1.59,43.91,.09,3.07,1.05,5263183),e(16.24,1.31,43.91,.12,2.48,1,12959409);for(let a=0;a<12;a++)e(16.16,1.32+a*.098,43.91,.062,.043,.95,8749686);for(let a of[43.47,44.36])e(16.15,.73,a,.055,1.03,.04,6776416);e(16.09,2.88,43.35,.28,.26,.36,13419958),e(15.94,2.88,43.35,.04,.16,.21,6776416),e(16.15,1.41,41.98,.15,.88,1.64,8414793),e(16.04,1.41,41.98,.085,.76,1.53,14865327),e(15.9,.15,43.14,.96,.3,2.72,6776416),t(15.9,43.14,.96,2.72),e(16.19,2.91,43.26,.086,1.27,.055,6776416),e(16.19,3.48,42.86,.086,.06,.84,6776416);for(let a of[35.8,37.37,38.94]){e(15.31,.74,a,.73,.064,1.46,13419958);for(let l of[-.27,.27])for(let h of[-.58,.58])e(15.31+l,.37,a+h,.041,.74,.04,6776416);t(15.31,a,.73,1.46)}for(let a=2;a<5;a++){let l=3.7*a;if(a===2){e(16.68,l+1.76,(39.765+Mn.wall)/2,.24,3.52,Mn.wall-39.765,12038048),e(16.53,l+2.17,41.32,.08,1.07,1.78,5792354);for(let u=0;u<4;u++)e(16.46,l+2.17,40.43+u*.59,.054,1.11,.052,13419958);continue}if(e(16.68,l+1.76,42.04,.24,3.52,4.55,12038048),a!==4){e(16.53,l+2.17,41.87,.08,1.07,2.03,5792354);for(let h=0;h<4;h++)e(16.46,l+2.17,40.86+h*.67,.054,1.11,.052,13419958)}}}var qp=Ie(()=>{_c()});function cd(e,t){return e===-2&&t>0?1.91:e===-1&&t<0?.94:e===0&&t>0?.36:0}function qs(e,t,n){let{lower:i,upper:s,mid:r,total:o,rise:c}=jp.get(e),a=t>0?i:s,l=cd(e,t),h=Math.max(0,Math.ceil(a*(n-l)/(ci-l))),u=n<ci?t>0?h:o-h:i+Math.max(0,Math.min(r,Math.ceil(r*(Ln-t)/(2*Ln))));return ln(e)+u*c}function Yf(e,t,n,i){if(i<0)return t===null?null:{deck:t+(n<0?1:0),active:null};if(i>cn-.45||Math.abs(n)>rn+.62||i<ci+.38&&Math.abs(n)<rn-.61)return!1;if(t===null){let s=e-(n<0?1:0);return i>.26||!ld.includes(s)?!1:{deck:e,active:s}}return{deck:e,active:t}}function g_(e,t){let n=new Ot({color:12370885,metalness:.32,roughness:.31});function i(s,r=.032){let o=new No(s.map(([c,a,l])=>new G(Ve+c,a,Zt-l)));t.add(new Mt(new Ur(o,s.length*6,r,8,!1),n))}for(let s of ld){let r=s===-2?fs:10262928,o=s===-2?7498083:7894638,{lower:c,upper:a,mid:l,rise:h}=jp.get(s),u=2*Ln/l,d=(ci+cn)/2;e(-rn,ln(s+1)+.017,-.17,2.02,.02,.34,13881024);for(let f of[1,-1]){let p=f>0?c:a,g=f*rn,x=cd(s,f),_=(ci-x)/p;if(s===-2&&f>0&&e(g,ln(s)-.12,x/2,2.02,.24,x,r),x&&s!==-2&&(e(g,-.096,x/2,2.02,.2,x,r),f<0)){e(g,.006,.66,1.38,.012,.31,12622932);for(let E=-10;E<=10;E++)for(let m=-2;m<=2;m++)e(g+E*.063,.016,.66+m*.058,.027,.009,.027,14202982)}for(let E=0;E<p;E++){let m=x+(E+.5)*_,v=qs(s,g,m);e(g,v-.115,m,2.02,.23,_,r),e(g,v-.004,m-f*(_/2-.035),2,.012,.034,o)}let w=3.73-Ln;e(f*(Ln+w/2),qs(s,g,d)-.115,d,w,.23,cn-ci,r)}for(let f=0;f<l;f++){let p=Ln-(f+.5)*u,g=qs(s,p,d);e(p,g-.115,d,u,.23,cn-ci,r),e(p+u/2-.035,g-.004,d,.034,.012,cn-ci-.02,o)}for(let f of[!0,!1]){let p=f?3.59:1.84,g=f?cn-.23:ci+.13,x=ln(s)+.92,_=ln(s+1)+.92,w=x+c*h,E=_-a*h;for(let m of[1,-1]){let v=m>0?x:_,S=m>0?w:E,y=m>0?c:a,M=cd(s,m),A=(ci-M)/y,b=v+m*h*.25,P=M>.6?[[m*p,b,.36],[m*p,b,.65]]:[],R=f&&s<0,B=s===-2&&(m>0?f:!f),N=B?[[m*p,b-.13,1.22],[m*p,b,1.16]]:[[m*p,b-.14,.31],[m*p,b-.2,.19],[m*p,b-.13,.105],[m*p,b,.14],...P],W=B&&m<0?[[m*p,v-3.5*h,1.28]]:[[m*p,b,Math.max(.18,M)],[m*p,v+m*h,M+A]];if(B&&m<0)for(let V of N)V[1]-=3*h;if(i([...N,...W,[m*p,S-m*h*.5,ci-.18],[m*p,S,ci],...R?[[m*p,S,ci+.32],[m*p,S,g-.12],[m*(p-.12),S,g],[m*(p-.38),S,g],[m*(Ln+.26),S,g],[m*Ln,S,g]]:[[m*p,S-.14,ci+.06]]]),R){for(let V of[ci+.4,g-.25])i([[m*3.73,S-.11,V],[m*p,S-.11,V],[m*p,S,V]],.018);for(let V of s===-2&&m<0?[1.72]:[1.72,2.54,3.23])i([[m*V,S-.12,cn+.04],[m*V,S-.12,g],[m*V,S,g]],.018)}if(s===-2&&m>0)for(let V of[.42,1.38])B&&V<1.1||i([[m*(f?3.73:1.7),v-.11,V],[m*p,v-.11,V],[m*p,v,V]],.018);for(let V=0;V<y;V+=3){let k=M+(V+.5)*A,U=v+m*(V+.5)*h;if(!(B&&k<1.1))if(f&&s>=0&&k>1.22)i([[m*p,qs(s,m*p,k),k],[m*p,U,k]],.021);else{let F=m*(f?3.73:1.7);i([[F,U-.1,k],[m*p,U-.1,k],[m*p,U,k]],.019),e(F,U-.1,k,.048,.086,.086,7435379)}}}f&&s<0?i([[Ln,w,g],[0,(w+E)/2,g],[-Ln,E,g]]):i([[Ln+.08,w-.14,g],[Ln+.08,w,g],[Ln,w,g],[0,(w+E)/2,g],[-Ln,E,g],[-Ln-.08,E,g],[-Ln-.08,E-.14,g]]);for(let m of[-Ln,0,Ln]){let v=(w+E)/2-m*(E-w)/(2*Ln);f&&s>=0?i([[m,qs(s,m,g),g],[m,v,g]],.021):i([[m,v-.1,f?cn+.05:ci-.04],[m,v-.1,g],[m,v,g]],.02)}}}}function x_(e){for(let t of[-2,-1,0,1,2,3,4]){let n=t<0?15131355:10262928,i=ln(t),s=(ln(t+1)??18.5)-i,r=(c,a,l,h,u,d,f)=>e(c,i+a,l,h,u,d,f);r(0,s/2,1.29,3.42,s,2.44,n);for(let c of[-1,1]){if(r(c*.293,1.12,.006,.58,2.24,.09,t<0?3316157:7852517),r(c*.294,1.47,-.043,t<0?.235:.18,t<0?.98:.82,.02,1653054),r(c*.636,1.15,-.005,.08,2.3,.14,7633275),t>=1&&c===1){r(3.78,.34,.68,.16,.68,1.36,n);for(let a=0;a<3;a++)r(3.78,.76+a*.2,.68,.045,.046,1.36,6641547);for(let a=0;a<3;a++)r(3.78,1,.12+a*.58,.05,.65,.05,6641547)}else if(c===1&&t===0)r(3.78,s/2,.61,.15,s,1.22,n);else if(t===0){r(-3.78,s/2,.63,.15,s,1.26,n);let a=cn-1.26,l=a/14,h=.089;r(-3.78,.019,1.26+a/2,.16,.038,a,n);for(let u=0;u<=14;u++){let d=1.26+u*l;r(-3.78,1.85,d,.15,3.7,h,n),r(-3.703,1.85,d,.008,3.7,.009,7433577)}for(let u=0;u<=15;u++){let d=.04+u*.241;r(-3.78,d,1.26+a/2,.15,h,a,n),r(-3.702,d,1.26+a/2,.009,.008,a,7433577)}}else if(t===4){for(let a=0;a<11;a++)r(c*3.78,.14+a*.34,2.39,.15,.11,4.78,n);for(let a=0;a<=14;a++)r(c*3.78,s/2,a*.34,.15,s,.11,n)}else if(t>0){r(c*3.78,s/2,1.49,.12,s,2.98,n);for(let a=0;a<11;a++)r(c*3.78,.14+a*.34,3.87,.15,.11,1.78,12434096);for(let a=0;a<6;a++)r(c*3.78,s/2,3+a*.34,.15,s,.11,12434096)}else r(c*3.78,s/2,2.39,.12,s,4.78,n);(t!==-2||c>0)&&r(c*2.72,s-.22,.09,2.06,.44,.18,n)}if(t===0){for(let c of[-1,1])for(let a of[-1,1]){r(c*rn+a*.97,1.44,.02,.06,2.88,.105,10789019);for(let l=1;l<=4;l++)r(c*rn+a*.986,l*.62,.63,.048,.012,1.22,7630697)}r(3.678,1.28,.46,.055,.17,.13,14735298),r(3.678,1.28,.62,.055,.09,.12,14207401),r(-1.13,1.11,-.085,.54,.53,.08,14149811),r(-1.13,1.11,-.14,.23,.16,.03,5869688)}r(0,2.28,-.005,1.36,.08,.16,7633275),r(.83,1.19,-.025,.14,.65,.12,11646651),r(0,.016,-.067,1.33,.032,.19,7830397);for(let c of[-1,1]){r(c*1.66,s/2,-.037,.11,s,.18,n),r(c*2.72,s-.54,.04,2.01,.2,.35,n);for(let a=0;a<4;a++)r(c*1.16,.68+a*.69,-.004,1,.008,.16,7828846)}for(let c of[1.06,1.17])r(.83,c,-.093,.076,.072,.012,5592914);r(.83,1.28,-.09,.07,.07,.03,15394778),r(t===0||t===4?1.31:-1.04,1.82,-.02,.47,.78,.08,4867447);for(let c=0;c<5;c++)r(t===0||t===4?1.31:-1.04,2.05-c*.1,-.067,.35,.016,.017,13025758);r(.73,1.65,-.01,.26,.34,.09,5329492);let o=["cdefg","bc","abged","abgcd","fgbc","afgcd"][t+1];if(t!==-2)for(let[c,a,l]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["f",-1,.5],["e",-1,-.5]])o.includes(c)&&r(.73+a*.068,1.65+l*.118,-.062,a?.02:.14,a?.12:.02,.012,15658700);if(t<0){for(let c of[-1,1])if(r(c*1.18,1.24,-.104,1,2.48,.045,15131355),!(t===-2&&c===-1)){for(let a of[-.91,.91])r(c*rn+a,1.15,-.04,.09,2.3,.12,3356217);r(c*rn,2.32,-.04,1.91,.09,.12,3356217),r(c*rn,2.49,-.053,.49,.15,.13,14153934)}if(t===-1){r(1.25,1.78,-.14,.47,.265,.04,2703958);for(let[c,a,l,h]of[[1.09,1.78,.021,.19],[1.19,1.78,.02,.16],[1.14,1.865,.105,.02],[1.14,1.78,.105,.02],[1.14,1.695,.105,.02],[1.33,1.78,.023,.19],[1.307,1.857,.045,.018]])r(c,a,-.164,l,h,.012,14872050);r(-1.59,1.58,-.22,.12,.36,.14,10364710),r(-1.59,1.81,-.22,.08,.1,.09,3420725),r(-1.59,1.57,-.295,.102,.16,.018,15262669),r(-1.31,1.13,-.19,.029,.22,.028,5854542),r(-1.31,1.83,-.19,.035,.41,.035,8552052);for(let c=0;c<5;c++)r(-1.31,1.35+c*.038,-.267,.155,.013,.01,6510928);r(0,.008,-.48,1.36,.016,.42,12102290);for(let c=-9;c<=9;c++)for(let a=-2;a<=2;a++)r(c*.066,.019,-.48+a*.071,.025,.008,.025,14011054)}if(t===-2){for(let c of[-1,1])r(c*1.19,1.39,-.245,1,2.78,.26,n);r(0,2.555,-.245,1.4,.51,.26,n),r(-1.37,1.44,-.447,.218,.34,.15,11184289),r(-1.37,2.18,-.415,.03,1.17,.039,7039847),r(-1.37,1.19,-.44,.03,.2,.04,7039847),r(-.96,1.47,-.389,.354,.157,.035,3290428);for(let[c,a]of["abcdefg","abged"].entries())for(let[l,h,u]of[["a",0,1],["g",0,0],["d",0,-1],["b",1,.5],["c",1,-.5],["e",-1,-.5],["f",-1,.5]])a.includes(l)&&r(-1.025+c*.138+h*.039,1.47+u*.056,-.412,h?.012:.084,h?.055:.01,.01,15132381);r(.86,1.36,-.396,.147,.88,.05,4802889),r(.86,1.636,-.43,.11,.026,.03,11872041);for(let c of[1.1,1.22])r(.86,c,-.43,.07,.07,.027,12368568);r(.88,2.03,-.39,.235,.236,.04,3688567),r(0,2.81,-.43,7.59,.065,.066,7500403)}else{r(-1.32,1.43,-.19,.28,.42,.14,13086085),r(-1.48,1.45,-.27,.07,.39,.09,5263697),r(-.87,1.64,-.151,.3,.21,.045,4412263),r(.91,1.42,-.155,.14,.67,.058,7829621);for(let c=0;c<4;c++)r(.91,1.22+.11*c,-.195,.072,.056,.025,c?14539195:13780293)}}if(t===-2){let c=qs(t,-rn,.1)-i-.23;r(-rn,c/2,.1,2.06,c,.18,n)}if(t===4&&(r(-rn,3.27,.08,2.06,.44,.22,n),r(0,3.44,2.38,7.68,.28,4.84,n),r(-1.34,1.39,-.04,.14,.42,.1,15261899),r(-1.34,1.44,-.11,.082,.085,.046,9845040)),t===4)for(let c=0;c<m_;c++)r(rn,.185*c+.0925,.15+c*.3,1.99,.185,.3,12434096),r(rn,.185*(c+1),.035+c*.3,1.99,.013,.042,5723987)}}function Zp(e,t,n){let i=(c,a,l,h,u,d,f)=>e(Ve+c,a,Zt-l,h,u,d,f);g_(i,t),x_(i);let s=n();s.rotation.y=-Math.PI/2,s.position.set(Ve,ln(-2),Zt+6),t.add(s),i(0,-4.65,cn+.11,7.7,3.1,.12,15131355);let r=qs(-2,-rn,cn-.4)+.065;i(-rn,r+.67,cn-.125,1.72,1.34,.06,4213059);for(let c of[-1,0,1])i(-rn+c*.85,r+.67,cn-.16,.043,1.37,.04,12500145),i(-rn,r+.67+c*.67,cn-.16,1.74,.04,.04,12500145);i(-rn,r-.03,cn-.15,1.78,.06,.19,12368560),i(rn,-3.915,cn-.025,1.52,.83,.05,6909808);for(let c of[-.76,0,.76])i(rn+c,-3.915,cn-.064,.038,.85,.05,11250602);i(rn,-4.354,cn-.065,1.62,.058,.148,12500148);let o=ln(-2);i(rn,o+.002,1.42,1.39,.004,.34,Zu);for(let c of[-1,1])i(rn+c*.99,o+.045,.955,.025,.09,1.91,9011319);i(3.57,o+1.1,.53,.055,2.2,1.02,3424067),i(3.49,o+.028,.92,.115,.055,.24,8542539),i(-1.87,ln(-1)+1.1,.53,.055,2.2,1.02,3424067),i(0,-1.55,cn+.11,7.7,3.1,.12,15131355),i(0,-1.4,cn-.045,7.53,3.54,.06,15131355),i(-rn,.008,-.02,1.88,.016,.065,11908786),i(0,18.43,2.38,7.68,.22,4.84,10262928);for(let c=-2;c<4;c++){let a=(ln(c)+ln(c+1))/2;i(0,a+2.25,cn-.18,1.38,.08,.09,16775133);for(let l of[-.54,.54])i(l,a+2.25,cn-.085,.07,.11,.12,8421241)}}function Jp(e,t,n,i,s,r,o,c){let a=t-s/2,l=t+s/2,h=i-o/2,u=i+o/2,d=Math.max(a,Ve-yc),f=Math.min(l,Ve+yc),p=Math.max(h,Zt-cn),g=Math.min(u,Zt);if(d>=f||p>=g)return e(t,n,i,s,r,o,c);a<d&&e((a+d)/2,n,i,d-a,r,o,c),f<l&&e((f+l)/2,n,i,l-f,r,o,c),h<p&&e((d+f)/2,n,(p+h)/2,f-d,r,p-h,c),g<u&&e((d+f)/2,n,(g+u)/2,f-d,r,u-g,c)}var p_,ln,qf,m_,ci,cn,Ln,rn,yc,Yp,ld,jp,Ve,Zt,jf=Ie(()=>{qo();In();p_=[-6.2,-3.1,0,3.7,7.4,11.1,14.8],ln=e=>p_[e+2],qf=e=>e<0?"B"+-e:e+1+"F",m_=10,ci=2.55,cn=4.75,Ln=1.36,rn=2.72,yc=3.76,Yp=cn,ld=[-2,-1,0,1,2,3],jp=new Map(ld.map(e=>{let t=e===-2?2:e===-1?6:7,n=e===-2?7:t,i=e===-2?10:t+1,s=t+n+i;return[e,{lower:t,upper:n,mid:i,total:s,rise:(ln(e+1)-ln(e))/s}]}));Ve=-3.56,Zt=34.8});function $p(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=350;let s=i.getContext("2d");s.fillStyle="#eae7dc",s.fillRect(0,0,1024,350),s.fillStyle="#643862",s.fillRect(0,0,1024,92),s.fillStyle="#fcf7ed",s.font="bold 30px sans-serif",s.fillText("\u570B\u7ACB\u81FA\u5357\u5BB6\u9F4A\u9AD8\u7D1A\u4E2D\u7B49\u5B78\u6821",70,46);for(let c=0;c<11;c++)s.fillRect(24+c*91,72,51,5);s.fillStyle="#76547e",s.font="bold 38px sans-serif",s.fillText("TIMELINE",19,315);for(let c=0;c<9;c++){let a=213+c*89,l=54+c%3*15;s.fillStyle=c%3?"#716f66":"#999486",s.fillRect(a,111,71,l),s.fillStyle="#766e66";for(let h=0;h<5+c%4;h++)s.fillRect(a,125+l+h*10,h===4?39:68,3)}let r=new an(i);r.colorSpace=ke;let o=new Mt(new nn(3.33,1.14),new Ot({map:r}));o.rotation.y=Math.PI,o.position.set(-1.61,t+1.64,n-.119),e.add(o)}var Kp=Ie(()=>{In()});function Qp(e,t){e(-4.7,1.68,t+.12,9.98,3.36,.24,10920344);for(let i of[-7.41,-5.13])e(i,1.65,t-.05,.26,3.3,.34,9867142);for(let i=0;i<27;i++)e(-7.23+i*.074,1.49,t-.057,.075,2.94,.055,i%2?12101274:10061946);for(let i of[-7.25,-6.26,-5.27])e(i,1.5,t-.12,.082,3,.098,13947334);for(let i of[.08,1.13,2.06,2.97])e(-6.26,i,t-.12,2.05,.088,.105,13947334);e(-5.79,1.64,t-.19,.29,.42,.014,14936027),e(-4.17,2.14,t-.03,1.52,1.04,.065,8881532);for(let i of[-4.94,-4.17,-3.4])e(i,2.14,t-.081,.05,1.08,.058,13947334);for(let i of[1.61,2.67])e(-4.17,i,t-.081,1.6,.054,.058,13947334);e(-.24,2.38,t-.05,.83,.76,.08,6517888);for(let i of[-.64,-.24,.16])e(i,2.38,t-.11,.05,.82,.066,13947334);for(let i of[-2.02,-1.69])e(i,2.44,t-.11,.14,.14,.19,13023388);e(-1.84,1.61,t-.07,2.97,1.16,.13,8543813),e(-1.84,1.61,t-.15,2.84,1.03,.036,12626566);for(let i=0;i<7;i++){let s=-3.02+i*.39;e(s,1.62,t-.18,.36,.92,.012,i%2?15460051:13818327),e(s,1.96,t-.19,.31,.13,.01,i%3?11424076:6587767);for(let r=0;r<6;r++)e(s,1.31+r*.1,t-.19,.26,.018,.01,7895928)}for(let i of[-4.01,-3.34]){e(i,.16,t-.39,.65,.068,.63,8948876);for(let s of[-1,1])e(i+s*.27,.08,t-.39,.06,.16,.55,6909549);for(let s=0;s<6;s++)e(i,.2,t-.63+s*.092,.6,.014,.038,5396822)}}function t2(e,t,n,i){let c=-5.56;e(-4.95,.008,38.87,10.46,.016,8.12,5658199);for(let h=0;h<20;h++)e(-4.95,.019,34.92+h*.41,10.46,.005,.012,7960951);for(let h=0;h<25;h++)e(-9.96+h*.41,.019,38.87,.012,.005,8.12,7960951);for(let h of[36.84,39.37,41.78])e(-3.22,3.17,h,1.25,.064,.13,16774364);e(-4.94,3.12,t-.24,10.63,.58,.49,11314843);for(let h of[c,.04,-9.9])e(h,1.7,t-.27,.49,3.4,.53,11314843),e(h,3.18,38.91,.43,.48,7.9,11314843);e(-7.84,.54,t-.14,4.5,1.08,.28,11314843),e(-2.74,.21,t-.14,5.61,.42,.28,11314843);for(let h of[.51,.79,1.11,1.35])e(-2.74,h,t-.14,5.61,.045,.052,6575222);for(let h=0;h<9;h++)e(-5.3+h*.64,.88,t-.14,.039,.93,.045,6575222);e(.17,.52,41.06,.29,1.04,3.82,11314843),e(-8.79,1.67,39.52,.19,3.34,6.22,11314843);let a=new Ot({color:11719897,transparent:!0,opacity:.24,roughness:.12,side:ri,depthWrite:!1}),l=new nn(2.26,2.28);for(let h of[37.74,40.31]){let u=new Mt(l,a);u.rotation.y=Math.PI/2,u.position.set(-7.85,i+1.445,h),n.add(u),e(-8.65,1.44,h,.12,2.33,2.31,5599348);for(let d of[.28,2.61])e(-8.29,d,h,.85,.08,2.37,14539988);for(let d of[-1,1])e(-8.29,1.44,h+d*1.14,.85,2.32,.067,14539988);for(let d=0;d<10;d++)e(-8.24,.41+d%3*.031,h-.95+d*.21,.21,.18,.18,[5728589,10766402,14137186][d%3]);for(let d of[-1,1])e(-8.52,1.36,h+d*.46,.13,1.44,.63,3621707),e(-8.51,2.15,h+d*.46,.14,.18,.36,12105902);e(-7.89,1.44,h,.042,2.31,.041,14539988)}e(-8.79,1.67,36.11,.19,3.34,.62,11314843),e(-8.62,1.17,36.17,.15,.77,.75,14539988),e(-8.53,1.17,36.17,.05,.67,.65,7571081),e(-8.62,1.79,36.03,.15,.52,.36,14737104),e(-8.91,.76,35.89,.1,1.52,.1,10763832);for(let h of[.63,.76])e(-8.91,h,35.89,.18,.08,.18,9580082);for(let h=0;h<6;h++)e(-10.17-h*.84,.05,32.29,.064,.009,1.04,[13873990,10763336,13727825][h%3]);e(-9.02,.59,31.66,2.56,1.18,.17,11314843),e(-9.02,1.2,31.66,2.57,.062,.21,11314843),e(-8.5,.49,36.18,.21,.72,.2,10433588)}var e2=Ie(()=>{ad();In()});function qr(e,t,n,i=0){e(t,i+.14,n,.29,.28,.27,9652021),e(t,i+.27,n,.34,.06,.32,11822156);for(let s=0;s<8;s++)e(t+.12*Math.cos(s*2.4),i+.36+s%3*.067,n+.11*Math.sin(s*2.4),.104,.13+s*.019,.09,s%2?4813891:7508299)}function Yr(e,t,n,i,s,r,o){e(t,r,n,i,.064,s,o);for(let c of[-1,1])for(let a of[-1,1])e(t+c*(i/2-.065),r/2,n+a*(s/2-.065),.039,r,.039,ce)}function Zf(e,t,n,i){Yr(e,t,n,.44,.43,.435,11441780);for(let s of[-1,1])e(t+s*.19,.62,n+i*.2,.024,.52,.025,ce);e(t,.75,n+i*.2,.42,.21,.032,11968380)}function fd(e){return e<=-49?.416:.076}function n2(e,t){for(let a=0;a<121;a++){let l=a<40?.475:.48148148148148145,h=a<40?-68+(a+.5)*l:-49+(a-39.5)*l,u=fd(h);e(h,u/2-.002,50.3,l,u-.004,5.76,12876892);for(let d=0;d<24;d++)e(h-l/2+d%2*l/2,u,47.54+d*.24,.009,.005,.233,12949630);if(a<40?a%3===0:(a-40)%3===0){let d=Math.min(3,(a<40?40:121)-a)*l;for(let f=0;f<=24;f++)e(h+(d-l)/2,u+.001,47.42+f*.24,d,.004,.009,12420457)}}e(-26.8,.064,53.5,33.6,.075,.64,Cn),e(-26.8,.06,55.34,33.6,.1,2.87,6378302),e(-26.8,.11,53.87,33.6,.18,.14,11840931);for(let a=6;a<40;a++){let l=-49.5+a;if(e(l,.105,53.5,.016,.008,.63,ce),a%4===0)for(let h=0;h<12;h++)e(l+h*.036,.109,53.52,.018,.008,.39,ce);for(let h=0;h<3;h++)e(l+h*.32,.22+a%4*.035,56.6,.36,.41,.64,h?4875582:6848071)}e(-54.8,.034,54.33,22.4,.072,2.3,12434096),e(-72.45,.033,55.5,12.9,.072,2.22,12434096),e(-79.63,.033,52.66,1.45,.072,7.88,12434096);function i(a,l,h,u,d){e(a,d/2,l,h,d,u,12434096),e(a,d+.025,l,h+.036,.05,u+.036,11973286),t(a,l,h,u)}e(-48.77,.05,50.39,.46,.06,5.97,12434096),e(-57.5,.211,53,17,.422,.4,Cn),e(-49.1,.211,50.13,.22,.422,5.52,Cn),t(-57.5,53.08,17,.18),t(-49.1,50.13,.2,5.52),i(-57.1,53.045,6.2,.22,1.08),e(-57.1,.56,52.55,6.2,.3,.77,5721151);for(let a=0;a<17;a++){let l=-60+a*.36;e(l,.91+a%3*.045,52.58,.39,.54,.68,a%2?5534524:4547381);for(let h=0;h<3;h++)e(l+.11*Math.sin(a+h),1.19+.12*Math.cos(a*h),52.73+.18*Math.cos(a+h),.14,.17,.13,h===1&&a%3===0?11757962:7508557)}t(-57.1,52.55,6.2,.77),e(-55.4,3.53,49.22,13,.32,5.48,Cn),e(-55.4,3.23,51.72,13,.51,.48,8748918);for(let a of[-49.28,-55.25,-61.42]){e(a,1.75,51.72,.51,3.5,.51,Cn),e(a,3.16,49.07,.51,.46,5.4,Cn);for(let l=1;l<6;l++)e(a,.54*l,51.72,.516,.013,.516,7959919);t(a,51.72,.51,.51)}for(let a of[-52.15,-58.25]){e(a,3.31,49.45,1.22,.085,.23,Le);for(let l of[0,.16])e(a,3.1,51.21+l,5.96,.085,.085,ce)}for(let a of[-53.22,-52.66]){for(let l of[.52,1.09])e(a,l,50.77,.54,.065,.45,7440009);for(let l of[-.23,.23])e(a+l,.8,50.77,.049,.57,.45,5465705);t(a,50.77,.54,.45)}qr(e,-49.66,51.52,.416),qr(e,-54.41,51.82,.416),i(-66.38,53.63,.24,1.2,.96),i(-71.44,54.21,10.36,.22,.31),e(-71.45,.26,53.45,10.34,.26,1.3,5785657);for(let a=0;a<36;a++){let l=-76.44+a*.286;for(let h=0;h<3;h++)e(l,.49+Math.sin(a+h)*.052,53.07+h*.354,.35,.35,.39,[4612163,5466952,6849097][(a+h)%3])}t(-71.45,53.45,10.34,1.3),i(-57.39,55.41,17.1,.19,.42);for(let a=0;a<46;a++)e(-49.04-a*.37,1.22,55.42,.245,1.6,.39,Cn);e(-57.39,.18,55.19,17.1,.038,.04,ce),e(-57.39,.249,55.19,17.1,.034,.037,ce),i(-65.89,56.13,.2,1.6,.92),i(-72.2,56.86,12.7,.22,.4),e(-54.8,.065,56.58,22.4,.12,1.93,6378302);for(let a=0;a<22;a++)e(-65.4+a*.68,.38,56.15,.74,.62,.86,5531978);for(let a=0;a<=28;a++)e(-48.56+a*.176,.99,55.39,.056,1.98,.083,3422525);t(-46.1,55.39,4.96,.09),e(-46.1,1.96,55.39,4.96,.085,.09,3422525),e(-46.1,1.4,55.32,1.74,.22,.038,15449669);for(let a=0;a<7;a++){let l=-17.5-6.55*a;e(l,1.78,46.12,.69,3.56,.85,10262928);for(let u=1;u<7;u++)e(l,.5*u,46.12,.694,.014,.854,8420985);t(l,46.12,.69,.85),e(l-3.275,3.42,45.38,6.55,.39,2.36,Cn);let h=l-3.275;e(h,1.64,44.47,6.55,3.28,.37,Cn),e(h,1.95,44.68,5.82,2.12,.05,6517888);for(let u=0;u<=6;u++)e(h-2.91+u*.97,1.95,44.734,.06,2.18,.066,Le);for(let u of[.86,2.37,3.03])e(h,u,44.735,5.87,.074,.085,Le);if(a===0||a===3||a===5){e(h,1.21,44.8,1.91,2.33,.13,5398106);for(let u=-1;u<=1;u++)e(h+u*.94,1.21,44.89,.066,2.39,.07,Le);for(let u of[-1,1])e(h+u*.1,1.09,44.97,.039,.35,.047,ce)}}let s=new pe(1,1,1,24).rotateX(Math.PI/2);for(let[a,l,h]of[[-20,44.98,2.27],[-30,45.15,.12],[-33.2,45.14,.99],[-34.42,45.14,.99],[-41,45.12,.14],[-42.4,45.12,.14],[-51,45.12,.14],[-52.4,45.12,.14]]){e(a,h+.47,l,1.16,.88,.57,Le),e(a-.1,h+.46,l+.294,.366,.366,.023,ce,s);for(let u=-7;u<=7;u++)e(a-.1,h+.46+u*.046,l+.312,.752,.011,.018,Le);e(a-.1,h+.46,l+.331,.082,.082,.024,Le,s),e(a+.47,h+.68,l+.293,.104,.052,.029,6323351),e(a+.55,h+.91,l-.12,.047,1.02,.049,Le);for(let u of[-1,1])e(a+u*.4,h,l,.075,.094,.77,ce);h<1.8&&t(a,l,1.18,.78)}e(-29,1.12,45.67,.84,2.18,.57,12369336);for(let a=0;a<4;a++)e(-28.62+a*.11,1.02,46.01,.041,1.85,.045,a%2?ce:9982021);let r=new pe(1,1,1,20).rotateZ(Math.PI/2),o=new Ss(1,16,10);for(let a of[-18.5,-19.5,-22,-23,-29.8]){let l=a===-29.8?11743283:a===-22?Le:4277059;for(let h of[46.76,47.94])e(a,.32,h,.154,.241,.241,2368551,r),e(a,.32,h,.166,.148,.148,ce,r);e(a,.41,47.34,.43,.105,1.34,ce),e(a,.61,46.98,.305,.244,.59,l,o),e(a,.81,47.01,.282,.116,.47,3420729,o),e(a,.77,47.8,.247,.411,.18,l,o),e(a,1.12,47.88,.73,.065,.08,ce),e(a,1.1,47.9,.24,.146,.156,l,o),e(a,1.11,48.028,.162,.079,.044,Le,o);for(let h of[-1,1])e(a+h*.32,1.23,47.91,.022,.24,.022,ce),e(a+h*.32,1.35,47.91,.091,.047,.039,ce,o);t(a,47.34,.62,1.7)}let c=new Xn(.33,.024,6,24).rotateY(Math.PI/2);for(let a of[-40,-40.71]){for(let l of[46.84,47.95]){e(a,.43,l,1,1,1,3356213,c);for(let h=0;h<6;h++)e(a,.43,l,.009,.648,.009,ce)[0].makeRotationX(h*Math.PI/6).scale(new G(.009,.648,.009)).setPosition(a,.43,l)}for(let[l,h,u,d]of[[47.14,.43,0,.6],[47.02,.68,-.94,.62],[47.41,.89,0,.64],[47.3,.69,1.22,.63],[47.58,.66,-.91,.61],[47.83,.78,1.24,.75]])e(a,h,l,.035,.035,d,4805462)[0].makeRotationX(u).scale(new G(.035,.035,d)).setPosition(a,h,l);e(a,1.135,47.71,.56,.038,.04,ce),e(a,.99,47.2,.187,.064,.21,ce),t(a,47.4,.58,1.86)}}function i2(e){e(-10.19,1.7,37.69,.22,3.4,5.92,Cn),e(-10.05,1.67,37.52,.06,.95,2.67,14538175),e(-10,1.67,37.52,.052,.85,2.56,10041674);for(let t=0;t<3;t++)e(-9.967,1.48+t*.17,37.52,.012,.033,2.13,15391679);for(let t of[-8.71,-6.66]){Yr(e,t,39.49,.86,1.41,.77,9848658);for(let n of[-.36,.36])e(t+n,.31,39.49,.045,.05,1.31,8799052);Zf(e,t,38.52,-1)}for(let t of[-8.02,-7.42])Yr(e,t,39.49,.51,1.36,.42,4802377);Yr(e,-9.6,38.45,.57,.99,.22,Ki);for(let t of[-9.83,-9.37])e(t,.54,38.92,.044,.72,.04,ce);e(-9.6,.9,38.92,.5,.044,.04,ce);for(let t of[-9.8,-9.4])for(let n of[38.06,38.84])e(t,.085,n,.08,.17,.15,3683895);for(let t=0;t<5;t++)for(let n=0;n<7;n++){let i=-9.73+n*.45,s=.4+t*.48;e(i,s,43.59,.444,.469,.08,8947586);for(let r=0;r<3;r++)e(i,s+.08+r*.034,43.54,.11,.012,.016,ce)}e(-9.93,.88,39.55,.25,1.76,.7,Le);for(let t of[-.16,.16])e(-9.79,1.57,39.55+t,.045,.12,.12,10501697)}function s2(e){for(let[r,o,c]of[[-20.14,-15.3,31.55],[-15.3,-10.304,29.77]]){let a=(r+o)/2,l=39.16-c;e(a,-.098,c+l/2,o-r,.244,l,5790561),e(a,3.39,c+l/2,o-r,.12,l,11183515)}for(let[r,o]of[[-19.98,31.65],[-15.3,29.94],[-10.51,29.94]])e(r,1.67,o,.38,3.34,.37,11183515),e(r,3.1,(39.08+o)/2,.44,.48,39.08-o,Cn);function i(r,o,c,a=!1){let l=(u,d,f,p,g,x)=>a?e(r,d,o+u,g,p,f,x):e(r+u,d,o,f,p,g,x);l(0,.29,c,.58,.15,Cn);for(let u of[.65,.86,1.08])l(0,u,c,.05,.05,5524576);let h=Math.ceil(c/1.05);for(let u=0;u<=h;u++)l(c*(u/h-.5),.83,.046,.62,.05,5524576)}i(-17.72,31.65,4.84),i(-15.3,30.78,1.74,!0),i(-12.802,29.91,4.996);for(let r of[-17.64,-12.94])e(r,3.28,34.88,1.22,.065,.16,16774879),e(r,3.28,r<-15.3?32.38:31.69,1.22,.065,.16,16774879);for(let r=0;r<6;r++)for(let o of[-1,1])for(let c=0;c<14;c++){let a=(c+.5)/14;e(-15.04+(r+a)*.72,.93+o*(a-.5)*.64,29.97,.056,.047,.033,5524576)}e(-15.2,.033,35.66,9.77,.017,.36,12235684);for(let r=0;r<24;r++)e(-19.9+r*.4,.027,r<12?35.28:34.44,.009,.005,r<12?7.38:9.06,7829368);for(let r=0;r<23;r++)e(r<4?-12.81:-15.2,.027,30.04+r*.4,r<4?4.94:9.77,.005,.009,7829368);e(-15,1.67,39.09,10.48,3.34,.14,11183515),e(-15,.075,38.99,10.48,.15,.07,ce),e(-12.49,2.41,38.995,5.1,.79,.055,6386033);for(let r=0;r<9;r++)e(-15+r*.625,2.41,38.95,.044,.84,.05,Le);for(let r of[2.01,2.82])e(-12.5,r,38.95,5.06,.05,.05,Le);for(let r=1;r<=4;r++)e(-15,.49*r,39.01,10.43,.011,.017,8419438);e(-11.4,.25,38.41,.12,.5,.12,ce);for(let r=-7;r<=7;r++)e(-11.4,.56,38.41+r*.04,2*Math.sqrt(.31**2-(r*.04)**2),.042,.041,13479041);e(-20.03,1.67,36.73,.21,3.34,4.86,11183515),e(-19.89,1.69,36.69,.068,1.55,4.21,6056298);for(let r=0;r<=6;r++)e(-19.84,1.69,34.62+r*.69,.06,1.57,.053,Ki);for(let r of[-14.34,-13.91,-13.49,-11.67,-11.21,-10.77,-9.35,-8.93,-8.51,-8.09,-7.68])qr(e,r,30.18);for(let r of[-9.87,-12.34]){for(let o=-8;o<=8;o++)e(r,.76,31.35+o*.065,2*Math.sqrt(.556**2-(o*.065)**2),.048,.066,5796207);e(r,.38,31.35,.094,.76,.094,ce),e(r,.047,31.35,.54,.07,.54,ce);for(let o of[-1,1])Zf(e,r,31.35+o*.73,o)}Yr(e,-17.53,32.36,1.35,.8,.75,13746834);let s=(r,o,c,a,l,h,u)=>e(c,o,r,h,l,a,u);for(let r of[-1,1])Zf(s,32.32,-17.53+r*1.07,r);for(let r of[30.4,30.87,31.34])qr(e,-14.99,r);e(-19.69,.62,31.42,.92,1.24,.17,Cn),e(-19.68,.26,31.81,.84,.52,.1,Cn);for(let r of[-20.04,-19.32])e(r,.26,31.63,.11,.52,.39,Cn);for(let r of[-19.91,-19.69,-19.47])qr(e,r,31.64,.3);e(-19.97,.72,31.92,.033,1.4,.033,10505027),e(-8.78,.48,35.09,1.66,.96,.49,11183515),e(-8.78,.98,35.09,1.76,.07,.55,Ki);for(let r of[-9.59,-7.97])e(r,1.97,35.09,.061,2,.47,Ki);for(let r of[1.52,2.15,2.91])e(-8.78,r,35.09,1.68,.053,.46,Ki);for(let r=0;r<5;r++)e(-9.37+r*.29,1.1,35.16,.23,.15,.22,[Le,Ki,ce][r%3]);e(-7.88,1.77,35.23,.16,.39,.14,11090733);for(let r=0;r<4;r++)e(-7.88,1.64+r*.09,35.23,.19,.035,.17,7219496);e(-9.7,.55,35.1,.17,1.1,.67,11183515),e(-8.66,.77,35.35,.52,.16,.03,Le),e(-8.66,.77,35.37,.23,.05,.018,4489808),e(-9.26,.55,38.52,.61,1.1,.66,Le),e(-9.26,1.14,38.52,.66,.11,.66,ce),e(-9.26,1.24,38.52,.56,.08,.5,Le);for(let r=0;r<3;r++)e(-9.26,.34+r*.22,38.18,.52,.015,.04,ce);for(let r of[-10.69,-12.14]){e(r,.23,38.45,.76,.46,.81,13018998),e(r,.57,38.77,.77,.5,.17,14796184);for(let o of[-1,1])e(r+o*.34,.51,38.44,.094,.24,.67,14796184)}for(let r of[-10.17,-9.84])for(let o of[38.26,38.68])e(r,.38,o,.031,.68,.031,ce);for(let r of[.15,.64])e(-10,r,38.47,.41,.036,.48,ce);Yr(e,-15.04,36.99,1.63,.86,.76,6717294);for(let r of[-15.51,-14.57])Zf(e,r,37.77,1),qr(e,r,37,.8);for(let r=0;r<6;r++){let o=34.98+r*.68;e(-19.72,.48,o,.38,.96,.65,Ki),e(-19.72,1.62,o,.35,1.32,.62,5661794);for(let c of[-1,1])e(-19.51,1.61,o+c*.31,.055,1.37,.045,Ki);e(-19.51,2.28,o,.06,.084,.68,Ki),e(-19.48,1.24,o+.22,.045,.19,.038,Le)}e(-18.83,.35,36.35,.51,.7,1.56,Ki);for(let r=0;r<12;r++){e(-18.51-r*.035,.74+r*.039,36.35,.047,.05,1.72,Ki);for(let o of[35.84,36.35,36.86])e(-18.48-r*.035,.76+r*.039,o,.046,.04,.47,r%4?Le:11182489)}e(-18.81,1.19,36.35,.46,.06,1.79,Ki)}function r2(e){let{west:t,east:n,front:i,back:s}=gr,r=n-t,o=s-i,c=(t+n)/2,a=(i+s)/2,l=11183515,h=9851698,u=12883303,d=5521976;for(let g of[t+.09,n-.09])e(g,1.66,a,.18,3.32,o,l);e(c,3.34,a,r,.15,o,14144713),e(c,.015,a,r,.03,o,11840160);let f=(g,x,_,w,E,m=0,v=.18)=>e(g,x,i+m,_,w,v,E),p=(g,x)=>{let _=(g+x)/2;f(_,1.66,x-g,3.32,l,.09),f(_,.065,x-g,.13,7367009,-.014,.032);for(let w of[.67,1.34,2.01,2.68])f(_,w,x-g,.012,8551796,-.005,.012)};p(t,-6.53),p(-5.35,-4.55),p(-3.44,n);for(let[g,x]of[[-6.53,-5.35],[-4.55,-3.44]]){let _=(g+x)/2,w=x-g;f(_,2.87,w,.9,l,.09);for(let E of[g+.045,x-.045])f(E,1.22,.09,2.44,u,.055,.24);f(_,2.41,w,.1,u,.055,.24),f(_,1.18,w-.18,2.36,h,.14,.058),f(_,1.68,w-.37,1.04,6517888,.104,.026);for(let E of[.17,1.07,2.24])f(_,E,w-.26,.065,u,.093,.034);f(x-.21,1.04,.047,.31,14006407,.042,.09),f(x+.17,2.31,.28,.135,d,-.025,.05)}f(-4.95,1.52,.62,1.19,6315618,-.044,.085),f(-4.95,1.52,.55,1.1,13095621,-.092,.022);for(let g=0;g<10;g++)f(-4.95,1.92-g*.084,.43,.016,7962240,-.106,.01);f(-4.95,.77,.44,.16,11072205,-.063,.09),f(-1.61,1.64,3.33,1.14,Le,-.042,.078),f(-1.61,2.08,3.33,.27,6441306,-.088,.035);for(let g=0;g<8;g++){let x=-3.05+g*.41;f(x,1.72,.22,.33,g%2?9668992:7892581,-.09,.035);for(let _=0;_<4;_++)f(x,1.44-_*.068,.28,.021,ce,-.09,.03)}for(let g=0;g<4;g++){let x=-9.27+g*.68;f(x,1.69,.53,.98,g%2?14408651:13029320,-.09,.032),f(x,2.04,.42,.071,g%2?11095105:5326946,-.113,.015);for(let _=0;_<7;_++)f(x,1.36+_*.084,.39,.016,ce,-.114,.014)}for(let g of[-8.3,-5.03,-1.73])e(g,3.15,37.22,1.18,.06,.14,16775390);for(let g=0;g<3;g++)e(-6.52,3.02,i-.27-g*.086,6.17,.058,.058,ce);f(-7.86,2.83,1.21,.42,Le,-.06,.06);for(let g=0;g<4;g++)e(-8.93,.24+g*.176,38.24,.04,.025,.51,ce);e(-9.23,1.19,38.22,.58,.18,.58,5263440),e(-9.25,1.32,38.22,.49,.08,.45,11053739),e(-9.28,.43,i-.29,.86,.86,.56,h),e(-9.28,.88,i-.29,.86,.04,.56,Le);for(let g=0;g<2;g++){let x=-2.9+g*1.85;f(x,2.57,.14,.19,ce,-.115,.23),f(x,2.5,.12,.04,Le,-.15,.17)}e(-7.82,.86,i-.34,2.14,.075,.62,8797745),e(-7.82,.54,i-.51,2.04,.57,.07,h);for(let g of[-8.82,-6.82])e(g,.42,i-.36,.08,.84,.51,h);for(let g=0;g<4;g++)e(-8.38+g*.36,.99,i-.34,.27,.18,.24,g%2?Le:u)}function o2(e,t,n){let i=n-t;for(let r=0;r<5;r++){let o=t+(r+.5)*i/5;e(o,2.92,33.33,1.32,.08,.12,16775393),e(o,2.87,33.33,1.18,.03,.074,16777196)}for(let r=0;r<66;r++)e(17+r*.34,.036,33.32,.009,.005,2.58,8947330);for(let r=0;r<8;r++)e(28,.036,32.11+r*.34,22.25,.005,.009,8947330);for(let r of[19,25.65,29.4,33.57,38.05]){e(r,.038,33.29,.29,.012,2.54,12563877);for(let o=0;o<3;o++)qr(e,r+.67+o*.38,34.37,.034)}for(let r of[19.38,20.01])e(r,.41,32.41,.58,.77,.54,Le),e(r,.81,32.41,.63,.055,.57,15657438),e(r,.84,32.41,.51,.018,.43,8879477),e(r,.72,32.693,.22,.033,.038,ce);let s=i/Math.round(i/4.9);for(let r of[t+1.35*s,t+3.42*s]){e(r,.81,32.45,1.88,.13,.62,Cn),e(r,.9,32.46,1.69,.05,.44,4671299),e(r,1.08,32.18,1.88,.6,.12,Cn),e(r,.92,32.74,1.88,.19,.085,Cn);for(let o of[-1,1])e(r+o*.89,.68,32.47,.095,1.36,.65,Cn),e(r+o*.44,1.16,32.34,.043,.047,.25,ce),e(r+o*.44,1.12,32.46,.045,.102,.044,ce),e(r+o*.44,1.22,32.29,.13,.035,.035,ce),e(r+o*.44,1.19,32.29,.03,.078,.03,ce);e(r,.23,32.44,.081,.46,.52,Cn),e(r+.39,.18,32.43,.32,.32,.3,10239267),Yr(e,r+1.44,32.45,.83,.53,.69,ce);for(let o=0;o<3;o++)e(r+1.19+o*.18,.85,32.46,.12,.26,.14,[Le,3378313,10900306][o])}}function a2(e,t,n,i,s){let a=s+2.24,l=t*3.7,h=[n,-59.48,-51.08,-48.81,-43.39,-38.22,-33.3,i],u=i-n,d=(n+i)/2;e(d,l-.18,s+1.25,u,.37,2.51,10262928),e(d,l+3.54,s+1.25,u,.32,2.51,12434096);for(let f of h){e(f,l+1.68,a-.19,.49,3.37,.69,10262928),e(f,l+3.18,s+1.09,.49,.41,2.17,10262928);for(let p=1;p<5;p++)e(f,l+p*.704,a-.19,.495,.012,.696,7564901)}for(let f=1;f<h.length;f++){let p=h[f-1]+.245,g=h[f]-.245,x=(p+g)/2,_=g-p,w=t<4&&(f===2||f===3||f===5||t>=2&&f===4);if(t===1&&f===4){e(x,l+.44,s+.16,_,.88,.32,10262928),e(x,l+1.91,s+.09,_,2.06,.17,12041651);for(let S=0;S<=6;S++)e(p+_*S/6,l+1.91,s+.2,.053,2.07,.08,ce);e(x,l+3.15,s+.19,_,.43,.39,10262928),e(x,l+3.36,s+1.21,_,.06,1.63,Le),e(x,l-.14,a,_,.64,.34,10262928);for(let S=0;S<4;S++)e(x,l+.39+S*.232,a,_,.036,.044,9868974);for(let S=0;S<=5;S++)e(p+_*S/5,l+.63,a,.044,.92,.049,9868974);for(let S of[-1,1]){let y=x+S*(_/2-.79);e(y,l+.48,a-.49,.88,.73,.54,15262932),e(y-.095,l+.44,a-.209,.59,.52,.03,ce);for(let M=0;M<=13;M++)e(y-.38+M*.044,l+.44,a-.184,.013,.52,.022,Le);for(let M=0;M<4;M++)e(y-.095,l+.2+M*.16,a-.18,.59,.013,.02,Le);for(let M of[-.3,.3])e(y+M,l+.07,a-.49,.08,.14,.59,ce);e(x+S*1.03,l+3.3,s+1.16,.74,.056,.16,12434096),e(x+S*1.03,l+3.265,s+1.16,.66,.024,.084,Le)}e(p+.29,l+1.47,s+.46,.082,2.68,.084,Le),e(p+.29,l+.18,s+1.02,.082,.082,1.2,Le);continue}e(x,l+1.72,s+.048,_,2.11,.096,6517888);for(let m=0;m<=6;m++)e(p+_*m/6,l+1.72,s+.125,.057,2.12,.059,Le);for(let m of[.68,2.07,2.77])e(x,l+m,s+.13,_,.061,.057,Le);if(e(x,l+3.32,s+1.32,1.27,.062,.19,16315868),w){let m=Math.round(_/.257);for(let v=0;v<=m;v++)e(p+_*v/m,l+1.68,a,.089,3.36,.164,12434096);for(let v=0;v<=13;v++)e(x,l+v*3.36/13,a,_,.09,.164,12434096);continue}e(x,l+.092,a,_,.182,.23,10262928);for(let m of[.38,.64,.9,1.14])e(x,l+m,a,_,.044,.045,6641547);let E=Math.ceil(_/1.26);for(let m=0;m<=E;m++)e(p+m*_/E,l+.65,a,.058,1.02,.059,6641547);if(t===2&&f>=4)for(let m=0;m<Math.floor(_/.15);m++)e(p+.09+m*.15,l+2.33,a,.028,2.01,.21,11646651);if(f>=5&&t<4){e(p+1.09,l+2.35,s+.47,.92,.66,.57,Le);for(let m=0;m<9;m++)e(p+1.06,l+2.12+m*.057,s+.77,.7,.019,.029,ce);for(let m of[-1,1])e(p+1.09+m*.32,l+1.98,s+.45,.052,.072,.83,ce)}}}var Cn,ce,Ki,Le,hd,gr,ud=Ie(()=>{In();Cn=11183515,ce=5198419,Ki=9985593,Le=14867920;hd=40.55;gr={west:-9.78,east:.38,front:39.16,back:44.2}});function c2(e,t){let n=dd,i=Zt,s=5.4;e(n,.13,i,s,.26,.92,2631467);for(let c=0;c<8;c++)e(n,.266,i-.4025+c*.115,s,.012,.109,c%2?5328199:4604736);for(let c=-2;c<=2;c++){let a=n+c*.988;for(let l of[-.25,.25]){e(a+l,.27,i,.14,.018,.22,9868696);for(let h of[-.08,.08])e(a+l,.286,i+h,.024,.018,.024,5723730)}}t(n,i,s,.92);for(let c=0;c<3;c++)e(n,.04+.083*c,i+.461,s,.012,.01,1645345);let r=(s-.46)/5,o=9537460;for(let c=0;c<5;c++){let a=n+(c-2)*r;e(a,.334,i,.63,.1,.47,14859887),e(a,1.56,i-.2,r-.05,1.49,.055,8813740);for(let l of[-1,1])e(a+l*.25,.51,i,.045,.38,.045,7828323)}for(let c=0;c<=5;c++){let a=n+(c-2.5)*r;e(a,1.98,i-.32,.05,3.46,.05,o),e(a,1.53,i+.19,.052,1.58,.05,o);for(let l of[.67,2.29,3.49])e(a,l,i-.065,.05,.05,.57,o)}e(n,2.94,i,.075,1.52,.075,6641547);for(let c of[.67,2.29,3.49])e(n,c,i-.32,s-.4,.052,.052,o);for(let c=0;c<61;c++)e(n+(c-30)*.081,2.06,i-.34,.008,2.79,.009,o);for(let c=0;c<33;c++)e(n,.74+c*.083,i-.34,s-.46,.008,.009,o);e(n,1.52,i+.21,s-.42,1.55,.046,2650456);for(let c of[.74,2.31])e(n,c,i+.24,s-.32,.052,.062,6641547);for(let c=-2;c<=2;c++)e(n+c*1.11,1.52,i+.24,.025,1.56,.04,11178602);for(let c=0;c<4;c++){let a=n+[-1.52,-.34,.48,1.41][c],l=[1.62,1.23,1.28,1.52][c];e(a,l,i+.255,.52,.72,.012,c===1?15257249:14869469);for(let h=0;h<4;h++)e(a,l+.2-h*.092,i+.27,.35,.013,.008,8816770)}}function l2(e,t,n,i){if(Lp(i,e,t,Ze))return!0;if(i===1&&e<pn&&t>hd-.3||i===2&&e>=gr.west-.2&&e<=gr.east+.2&&t>=gr.front-.2||e<pn&&t>=(i>=3?Mc-.83:Ui-.4)||i===4&&e<-7.61&&t>35.57||i===3&&(e<pn&&t>=Ze-.32||e<-6.73&&e>-8&&t>37.63&&t<38.36||e<-7.42&&e>-9.7&&t>35.75&&t<38.4||e>-4.9&&e<-3.6&&t>Ze-1.02||e>=pn&&e<.7&&t>Ze-.32))return!1;if(e>-9.12&&e<pn-.62&&t>Zt+.32&&t<47.8||e>-9.12&&e<(i===4?13.14:14.72)&&t>wi+.34&&t<Ze-.34)return!0;if(i===4){let s=t-Xe;return e>11.74&&e<13.14&&s>-3.83&&s<2.56||e>12&&e<14.81&&s>-3.83&&s<-3.21||e>14.12&&e<14.81&&s>-3.83&&s<2.47?!0:e<-9.05&&e>-69?Math.abs(t-n.west.aisle)<.39:e>-9.12&&e<-8.02&&t>32.63&&t<35.97}if(t>30.56&&e>-9.12&&e<-7.98&&t<47.6)return!0;if(i===3&&e<12.59&&e>kn&&t>36.16&&t<37.04)return!1;if(e>kn+.39&&e<14.72&&t>32.5&&t<Ze-.36)return!0;if(e<=-69||e>=40)return!1;if(i===2){let{north:s,bay:r,right:o}=n.west,c=e-(o-6*r);if((c>-r+.8&&c<-1.63||e>-23.56&&e<-22.4)&&t>=s+.395&&t<s+1.5)return!0;if(c>.22&&c<3.6&&t<s+1.23||c>1.74&&c<7.4&&t>s+1.86||c>-1.63&&c<.22&&t<s+1.24||e<-18.54&&e>-19.9&&t>35.29&&t<37.42||Math.abs(e+15.04)<.9&&t>37.31)return!1;if(e>-19.72&&e<-8.12&&t>(e<-15.2?32.98:32.53)&&t<37.98||e>-14.92&&e<-8.12&&t>30.56&&t<=32.53)return!0}return e<-10.6?Math.abs(t-n.west.aisle)<.44:e<-7.95?t>32.56&&t<33.5:e<kn+.39?!1:e<16.8?t>32.74&&t<34.12:Math.abs(t-n.east.aisle)<.44}function f2(e,t,n){for(let c=1;c<=4;c++){let l=function(d,f,p,g,x,_,w){e(d,a+f,p,g,x,_,w)},a=c*3.7,h=c===1?hd:y_(c),u=t.west.right;if(l((u+pn)/2,-.12,(Zt+h)/2,pn-u,.24,h-Zt,10262928),l((u-7.68)/2,-.12,(33.94+Zt)/2,-7.68-u,.24,Zt-33.94,10262928),l(14.1,-.11,(31.57+Ze)/2,5.4,.22,Ze-31.57,4802896),c===3?v_(l):l(pn,3.02,Xe,.55,.72,As+1.76,10262928),c===4){t2(l,Mc,n,a),l(-3.56,3.35,37.04,8.18,.24,4.41,10262928);for(let d of[-6.55,-2.02])l(d,3.18,37.1,.18,.105,1.34,16775913);l(pn,3.12,Xe,.62,.69,6.06,10262928);for(let d of[wi,Ze])l(.38,1.5,d+(d<Xe?-.68:.64),.55,3,.48,10262928),l(.13,.51,d+(d<Xe?-.92:.92),.33,1.02,1.84,10262928)}{for(let d of[Zt,Ze+.46])l(Si,-.15,d,zn,.26,.12,5720684);for(let d=0;d<=20;d++)l(pn+zn*d/20,-.155,(Zt+Ze+.46)/2,.059,.16,Ze+.46-Zt,5720684);for(let d=0;d<4;d++)l(Si,-.195,wi+.25+d*.59,zn,.19,.08,5720684),l(Si,-.105,Zt+.22+d*.45,zn,.065,.038,8881049);for(let d=1;d<5;d++)l(pn+zn*d/5,-.31,Xe,.15,.16,.15,14867130)}if(c===1){for(let d of[Zt+.06,wi,Ze])l(Si,-.33,d,zn,.24,.066,5720684),l(Si,-.46,d,zn,.034,.21,5720684);for(let d=0;d<=9;d++){let f=vc(d);l(f,-.32,Xe-.73,.11,.24,4.49,5720684),l(f,-.45,Xe-.73,.22,.028,4.49,5720684)}}if(l(Si,-.09,Xe,zn+.08,.18,As+.13,11774617),l(Si,-.19,Xe,zn,.03,As,4274e3),c<=3){let d=(wi+Zt)/2;l(.21,.276,d,.26,.552,wi-Zt,10262928),l(.17,.565,d,.29,.037,wi-Zt,12828854),l(.25,1.56,Zt-.2,.35,3.12,.36,10262928),l(.34,1.53,Ze+.17,.36,3.06,.34,10262928);for(let f=0;f<4;f++)l(.21,.58+f*.18,d,.042,.042,1.93,9536179);for(let f of[Zt+.08,d,wi-.08])l(.21,.82,f,.05,.68,.05,9536179);c===2&&(r2(l),$p(n,a,gr.front));for(let f of[wi,Ze]){if(c===1){for(let x=0;x<=9;x++)l(vc(x),1.96,f,.052,1.74,.054,9536179);for(let x=0;x<84;x++)l(pn+x*zn/84,1.94,f,.009,1.72,.009,5720684);for(let x=0;x<15;x++)l(Si,1.12+x*.113,f,zn,.009,.009,5720684)}let p=f===Ze,g=p?-.075:.075;for(let x=0;x<5;x++)l(Si,.22+x*.225,f,zn,.028,.036,9536179);for(let x=0;x<=9;x++)l(vc(x),.56,f,.038,1.12,.041,9536179);l(Si,.78,f+g,zn,.036,.038,11646651);for(let x=0;x<=9;x++)l(vc(x),.76,f+g/2,.045,.05,.17,11646651);if(p)for(let x=0;x<36;x++)l(Si,.05+x*.019,f+.035,zn,.016,.025,12166857)}for(let f of[pn,kn])l(f,.012,Xe,.115,.024,As,15053881),l(f+.1,.009,Xe,.075,.018,As,4539728)}else{for(let d of[wi,Ze]){for(let p=0;p<=9;p++)l(vc(p),.56,d,.052,1.12,.052,10062522);for(let p of[.12,.43,.76,1.1])l(Si,p,d,zn,.046,.05,10984136);for(let p=0;p<27;p++)l(Si,.14+p*.023,d,zn,.016,.02,10063030);l(Si,.78,d+(d===wi?.07:-.07),zn,.044,.046,11646651);let f=d===wi?-1:1;l(11.46,.52,d+f*.89,.18,1.04,1.8,10262928),f>0&&l(12.58,.52,Xe+2.94,2.26,1.04,.18,10262928),l(-.96,.51,d,2.68,1.02,.15,10262928)}l(pn,.012,Xe,.12,.024,As,15053881),l(12.57,-.11,(Ze+Xe+3)/2,2.34,.22,Xe+3-Ze,10262928),S_(l,10262928),l((u+pn)/2,3.49,(Zt+h)/2,pn-u,.27,h-Zt,10262928)}for(let d of[-9.79,-7.67]){if(c===4)continue;if(d===-7.67&&c===2){for(let g=0;g<5;g++)l(d,.26+g*.22,Zt-2.52,.068,.048,4.94,9536179);for(let g=0;g<5;g++)l(d,.59,Zt-4.95+g*1.2,.064,1.18,.062,9536179);continue}if(d===-7.67){for(let g=0;g<5;g++)l(d,.26+g*.22,(32.55+Zt)/2,.068,.048,Zt-32.55,9536179);for(let g=0;32.58+g*1.15<Zt;g++)l(d,.59,32.58+g*1.15,.064,1.18,.062,9536179);continue}if(c===1||c===2)continue;let f=34.37,p=c===2||c===3?gr.front:h-.14;for(let g=0;g<5;g++)l(d,.26+g*.22,(f+p)/2,.068,.048,p-f,9536179);for(let g=f;g<p;g+=1.16)l(d,.59,g,.064,1.18,.062,9536179)}if(c===2){for(let d=0;d<15;d++)l(-4.62,.007,34.86+d*.29,9.75,.012,.009,7236973);for(let d=0;d<33;d++)l(-9.46+d*.29,.007,37.02,.009,.012,4.28,7236973);l(-4.64,3.33,37,9.62,.22,4.46,13946820);for(let d of[-7.87,-4.31,-.14])l(d,3.07,37,.36,.47,4.36,10262928);l(-7.91,1.71,35.13,.11,3.36,.11,9647412),l(-7.91,3.11,36.88,.11,.11,3.52,9647412)}if(c===1){l(-4.8,.22,h-.08,10.26,.44,.16,10262928);for(let d of[.53,.8,1.08])l(-4.8,d,h-.08,10.26,.045,.052,5720684);for(let d=0;d<=9;d++)l(-9.83+d*1.12,.76,h-.08,.052,.67,.055,5720684);for(let d of[-6.65,-.06])l(d,-.26,(h+Ui)/2,.48,.52,Ui-h,10262928);l(-4.85,-.25,h,10.45,.5,.46,10262928);for(let d=0;d<4;d++)l(-4.9,.06+d*.044,Ui-.26,10.4,.032,.04,5327945)}if(l((u-7.3)/2,-.095,31.92,-7.3-u,.19,4.04,5790561),c!==2){let d=u,f=-7.32,p=(d+f)/2;l(p,.27,29.99,f-d,.54,.2,10262928),l(p,.54,29.99,f-d,.05,.25,14209730);for(let g=0;g<4;g++)l(p,.71+.17*g,29.99,f-d,.046,.055,9536179);for(let g=0;g<=3;g++)l(d+g*(f-d)/3,.89,29.99,.06,.71,.06,9536179);l(d,.27,30.82,.18,.54,1.72,10262928);for(let g=0;g<4;g++)l(d,.71+.17*g,30.82,.055,.046,1.72,9536179);l(d,.89,31.65,.06,.71,.06,9536179)}if(c===2){l(-9.07,3.34,31.92,3.35,.24,4.12,10262928),l(-9.07,.29,29.91,3.35,.58,.15,10262928);for(let d=0;d<3;d++)l(-9.07,.68+d*.21,29.91,3.35,.05,.05,5787989);l(-9.07,3.07,32.1,3.35,.38,.33,10262928)}if(c===1){i2(l);for(let d of[17.6,19,24.6,28.2]){l(d,.24,32.59,.82,.48,.38,11114629);for(let f=0;f<9;f++)l(d+.33*Math.sin(f),.6+.14*Math.cos(f*4),32.59+.16*Math.cos(f),.17,.31,.16,f%2?5534282:6981708)}for(let d=0;d<5;d++)l(18.4+4.73*d,.018,33.59,.18,.027,2.92,12564914)}if(c===2&&s2(l),c===3&&o2(l,16.8,t.east.right),c<4){if(M_(l,c),c===1){l(15.53,1.22,38.85,.18,2.44,1.22,7563363),l(15.42,1.38,38.85,.05,1.66,.98,3691607);for(let d of[38.3,39.4])l(15.37,1.24,d,.065,2.48,.06,11646651);l(15.39,1.32,35.09,.16,1.25,.62,15460315);for(let d of[34.95,35.23])l(15.29,1.74,d,.06,.09,.09,11742763);for(let d of[35.36,38.05]){l(15.05,.29,d,.38,.58,.38,9713971);for(let f=0;f<8;f++)l(15+.18*Math.sin(f),.64+.035*f,d+.19*Math.cos(f),.16,.33,.15,4351284)}for(let d=0;d<15;d++){let f=.042*(d-7);l(12.13+f,.75,32.55,.043,.05,2*Math.sqrt(.118-f*f),5591634)}l(12.13,.37,32.55,.07,.74,.07,11646651);for(let d of[11.67,12.59]){l(d,.45,32.55,.36,.06,.38,5720684);for(let f of[32.4,32.7])l(d,.23,f,.044,.46,.045,11646651)}l(15.54,1.16,37.03,.08,2.29,2.27,11836843);for(let d=0;d<6;d++)for(let f=0;f<6;f++)l(15.47,.22+f*.375,36.08+d*.375,.05,.36,.36,(d+f)%2?15855080:8874375)}else if(c===2){l(13.6,.006,37.94,4.37,.012,2.42,8947584);for(let d=-5;d<=5;d++)l(15.13+d*.06,.73,37.54,.061,.047,2*Math.sqrt(.115-d*d*.0036),4739404);l(15.13,.37,37.54,.06,.72,.06,11646651);for(let d of[37.01,38.11]){l(15.14,.44,d,.48,.056,.41,11371606);for(let f=0;f<5;f++)l(15.34,.69,d-.18+f*.09,.042,.46,.034,11241819);l(15.34,.92,d,.045,.04,.44,11371606);for(let f of[-.17,.17])for(let p of[-.15,.15])l(15.14+f,.22,d+p,.036,.44,.04,11646651)}for(let d of[35,37.32,38.08]){l(15.64,1.23,d,.055,.78,.52,d===37.32?4470833:14670786);for(let f=0;f<6;f++)l(15.6,1.47-f*.095,d,.02,.018,.35,d===37.32?14800826:8483432)}}}for(let d of[-45,-21,21,35]){if(c===3&&d>0||c===2&&d===-45)continue;let f=(d<0?t.west:t.east).north+.17;if(c===1||c===3){l(d-1.14,.2,f,.44,.4,.42,9786937);for(let p=0;p<6;p++)l(d-1.14+Math.sin(p)*.16,.47+p*.043,f+Math.cos(p)*.14,.15,.25,.14,p%2?4616776:6524229)}l(d,.81,f,1.62,.14,.63,10262928),l(d,.89,f,1.45,.035,.46,4936016),l(d,1.1,f-.29,1.62,.54,.1,10262928);for(let p of[-1,1])l(d+p*.73,.4,f,.11,.8,.6,10262928),l(d+p*.4,1.21,f-.15,.043,.045,.26,11646651),l(d+p*.4,1.17,f-.03,.044,.105,.044,11646651);l(d+1.65,.019,f+1.12,.27,.02,2.32,12434096),l(d+2.24,.72,f+2.17,.47,1.16,.19,14012865),l(d+2.24,1.02,f+2.06,.12,.12,.04,11417894)}}}function v_(e){let s=Ze;for(let r of[-1,1]){let o=-3.56+r*1.43;e(o,1.58,34.96,.49,3.16,.46,10065293);for(let c=1;c<=5;c++)e(o,.51*c,35.195,.49,.014,.014,6841438)}e(-3.56,2.71,34.98,2.42,.72,.45,10065293),e(-3.56,.018,34.99,2.54,.025,.39,12235428),e(-4.65,.006,36.98,9.5,.012,4.34,3750720);for(let r=0;r<34;r++)e(-.18-r*.28,.014,36.98,.009,.004,4.34,5592922);for(let r=0;r<16;r++)e(-4.65,.014,Zt+.08+r*.28,9.5,.004,.009,5592922);e(.12,.015,Xe,.5,.025,As,12235428),e(.2,2.81,(Zt+s)/2,.48,1.08,s-Zt+.4,10065293),e(-3.16,3.12,s-.04,6.86,.48,.37,10065293),e(-4.45,3.43,37.01,9.46,.18,4.45,12959925);for(let r of[-6.7,-1.8])e(r,3.09,36.96,.39,.56,4.36,10065293),e(r+1.22,3.26,37.04,1.34,.09,.17,16774881);for(let r=0;r<3;r++)e(-4.08,2.84,s-.45-r*.13,8.51,.072,.072,6711138);Qp(e,s),e(-4.43,.94,s-.43,.45,1.4,.8,11774870),e(-4.19,.94,s-.43,.038,1.26,.72,14011833);for(let r=0;r<3;r++)e(-4.161,1.48,s-.65+r*.2,.039,.075,.075,14034981),e(-4.16,1.15-r*.09,s-.43,.027,.045,.23,7295042);e(-4.46,.57,s-.94,.13,1.14,.13,10761265),e(-4.37,.12,s-.42,.72,.24,.81,4539974),e(-8.04,1.66,37.04,.24,3.32,2.07,10065293);for(let r=0;r<7;r++)for(let o=0;o<9;o++)e(-7.82,.2+.19*o,36.11+.27*r,.25,.18,.258,7695970),e(-7.68,.21+.19*o,36.11+.27*r,.035,.054,.13,13419955);e(-7.79,2.37,37,.1,.96,1.97,10332329),e(-7.46,1.41,38.04,.94,2.82,.1,12243919);for(let r=0;r<7;r++)e(-7.86+r*.13,1.86,37.97,.029,1.84,.045,8948102);e(-7.46,.46,38,.94,.92,.18,10065293),e(-7.44,.96,37.99,1,.068,.25,12235428);for(let r=0;r<4;r++)e(-7.27,1.74+r*.19,37.94,.52,.012,.04,15331822)}function M_(e,t){let r=(kn+15.82)/2,o=15.82-kn;e(15.82,1.7,37,.24,3.4,5.52,11380378),e(kn,2.89,Xe,.56,.86,4.94,11380378),e(r,3.39,36.26,o,.21,6.79,13223096);for(let c of[34.47,36.65,39.31])e(r,3.18,c,o,.37,.27,11380378);e(kn,.27,34.2,.18,.54,5.06,11380378),e(r,.27,31.71,o,.54,.18,11380378),Dp(e,t,kn,Ze,15.82);for(let c=0;c<4;c++)e(kn,.59+c*.18,34.2,.05,.045,5.06,10129075),e(r,.59+c*.18,31.71,o,.045,.045,10129075);for(let c=0;c<=4;c++)e(kn,.86,31.71+c*1.24,.052,.64,.052,10129075),e(kn+c*o/4,.86,31.71,.052,.64,.052,10129075);for(let c of t===2?[35,37.43,39.52]:[35,37.34,39.55])e(15.82-.15,2.36,c,.1,.63,.66,14605004),e(15.82-.22,2.36,c,.06,.54,.55,5792099);if(e(15.57,1.69,38.65,.1,3.38,.095,10303026),t===3){e(11.52,.29,36.06,.24,.58,1.34,11380378);for(let c=0;c<6;c++)e(12.04,.043+c*.082,36.56,.6,.076,.29,12035716);for(let c=0;c<3;c++)e(11.97,.49+c*.094,36.53,.24,.092,.21,10982520);for(let c=0;c<4;c++)e(11.54,.58+.18*c,36.06,.052,.05,1.34,10129075);for(let c=0;c<3;c++){e(11.87,.22,32.13+c*.45,.39,.44,.36,8993329);for(let a=-1;a<=1;a++)e(11.86+.13*a,.57,32.12+c*.45,.17,.31+.08*a,.24,5599300)}for(let c of[12.14,12.48]){e(c,.25,32.04,.27,.5,.28,c>12.3?9253936:6574915),e(c,.89,32.04,.036,1.1,.036,6705977);for(let a=0;a<9;a++)e(c+.13*Math.sin(a*2),.55+a*.112,32.04+.12*Math.cos(a*2),.21,.12,.19,a%2?4611382:6718292)}for(let c of[12.86,13.21,13.54])e(c,.69,32.12,.031,1.32,.03,8615525),e(c,.076,32.12,.29,.15,.14,5852482);for(let c of[12.49,13.61])e(c,.57,32.08,.04,1.14,.05,8948356);e(13.05,1.16,32.08,1.17,.047,.047,8948356);for(let c=0;c<16;c++)e(kn+.28*c,.004,35.47,.009,.007,7.23,6118234);for(let c=0;c<26;c++)e(r,.004,31.94+c*.28,o,.007,.009,6118234);e(kn+.18,.01,Xe,.31,.02,As,12367015),e(15.28,.2,35.86,.52,.4,1.62,9003077);for(let c=0;c<5;c++){let a=[.32,.58,.24,.39,.51][c];e(15.32,a/2,36.87+c*.38,.34,a,.34,c===1?11102292:13946299);for(let l=-1;l<=1;l++)e(15.32+l*.09,a+.12,36.87+c*.38+l*.06,.16,.2+.09*l+.024*c,.13,5337163)}for(let c of[34.1,35.12]){e(15.28,.32,c,.72,.4,.78,12156760),e(15.23,.54,c,.66,.09,.64,12879709);for(let a of[-.26,.26])for(let l of[-.28,.28])e(15.28+a,.07,c+l,.065,.14,.065,7622199);e(15.55,.76,c,.17,.68,.78,11695955);for(let a of[-.37,.37])e(15.25,.61,c+a,.65,.2,.12,11367251)}e(15.14,.29,34.61,.53,.06,.29,9064755),e(15.14,.16,34.61,.06,.32,.06,9064755),e(15.14,.4,34.61,.27,.16,.24,9911094),e(15.41,1.6,32.1,.64,3.2,.69,11380378),e(16.13,.013,33.32,.48,.021,2.84,12169121)}}function S_(e,t){let n=(i,s,r,o,c,a,l=t)=>e(i,s,Xe+r,o,c,a,l);n(11.46,.52,-3.58,.18,1.04,1.38),n(13.32,.52,-4.24,3.9,1.04,.18),n(15.22,1.69,-.64,.2,3.38,7.36),n(14.46,1.69,2.94,1.52,3.38,.2),n(13.7,1.62,.06,.2,3.24,5.88),n(14.46,.006,1.36,1.34,.012,3.12,8947329),n(13.46,3.25,-.44,4.1,.28,7.73),n(14.52,3.92,.1,.19,1.06,6.55);for(let i of[-3.08,3.28])n(15.63,3.92,i,2.26,1.06,.18);for(let i of[1.6,2.61])n(14.97,4.57,i,.055,.32,.055,12499888);n(14.97,4.73,2.1,.055,.055,1.07,12499888);for(let i of[-3.61,-1.95,-.22,1.54])n(11.33,3.18,i,.42,.16,.09,5785717);n(11.29,3.34,-1.05,.19,.08,5.42,13222061),n(13.51,1.37,-.33,.13,.99,2.76,4736587),n(13.43,1.37,-.33,.04,.87,2.64,9341337);for(let i=0;i<12;i++)n(13.4,1.18+.38*(i%2),-1.39+.42*Math.floor(i/2),.02,.31,.22,i%3?14932412:15263974);n(13.37,1.55,1.34,.091,3.1,.091,11156274),n(13.31,1.45,1.34,.11,.05,.11,5392456),n(13.31,.76,1.78,.26,1.32,.66,13682354);for(let i of[1.6,1.94])n(13.16,1.31,i,.05,.1,.1,11286066);for(let i of[-2.07,.18,2.43]){n(13.54,2.19,i,.12,.57,.56,14605004);for(let s=0;s<5;s++)n(13.46,2+s*.09,i,.04,.034,.46,9670276)}}var wi,As,Xe,Ze,pn,kn,Ui,Mc,y_,zn,Si,dd,vc,h2=Ie(()=>{Kp();_c();e2();ud();jf();wi=Zt+1.93,As=2.43,Xe=wi+As/2,Ze=wi+As,pn=.38,kn=11.4,Ui=gr.back,Mc=42.97,y_=e=>e<4?Ui:Mc,zn=kn-pn,Si=(kn+pn)/2,dd=.38+5*9.68/9,vc=e=>pn+e*zn/9});function u2(e,t,n,i,s,r){let l=new Xn(.227,.019,8,32).rotateX(Math.PI/2),h=new te(1.8,1.06,.027),u=new Ot({color:13556701,transparent:!0,opacity:.21,roughness:.21,depthWrite:!1}),d=(p,g,x,_)=>{let w=g.clone().sub(p),E=p.clone().lerp(g,.5),[m]=i(E.x,E.y,E.z,x,w.length(),x,_);m.compose(E,new ii().setFromUnitVectors(new G(0,1,0),w.normalize()),new G(x,p.distanceTo(g),x))};for(let{bx:p,bz:g,dir:x,split:_}of e){let w=(S,y,M)=>new G(p+S,y-n,g+x*M),E=(S,y,M,A,b,P,R)=>i(p+S,y-n,g+x*M,A,b,P,R),m=_?-.43:-.88;E(0,1.84,m,.113,3.68,.113,9607318),_||E(0,1.05,m,.195,2.1,.195,x<0&&p>0?3753296:2185352),s(p,g+x*m,.17,.17);let v=new Mt(h,u);v.position.copy(w(0,3.47,1.18)),r.add(v);for(let[S,y,M,A]of[[1.8,1.06,3.47,.052],[.59,.45,3.285,.038]])for(let b of[-1,1])E(b*S/2,M,1.21,A,y+A,.045,15526882),E(0,M+b*y/2,1.21,S,A,.045,15526882);for(let S of[-1,1])d(w(0,3.59,m),w(S*.78,3.95,1.15),.038,9607318),d(w(0,3.59,m),w(S*.78,2.99,1.15),.029,9607318);d(w(0,2.3,m),w(0,3,1.17),.06,_?9607318:2185352),E(0,3.04,1.27,.145,.045,.16,11815977),i(p,3.05-n,g+x*1.51,1,1,1,13978916,l)}let f=e[0].bx;for(let p of[-1,1])i(f+5*p,1.29-n,t,.085,2.58,.085,2185352),s(f+5*p,t,.09,.09);i(f,2.32-n,t,10,.054,.025,15526882);for(let p=0;p<10;p++)i(f,1.37-n+p*.096,t,9.52,.008,.01,5658966);for(let p=0;p<=95;p++)i(f-4.75+p*.1,1.84-n,t,.008,.94,.01,5658966);s(f,t,9.5,.01)}var d2=Ie(()=>{In()});function p2(e,t,n,i,s,r){let o=document.createElement("canvas");o.width=2048,o.height=256;let c=o.getContext("2d");c.scale(o.width/86.5,o.height/7.9),c.translate(47.5,22),c.fillStyle="#afa18a",c.fillRect(-47.5,-22,86.5,7.9);let a=c.createLinearGradient(-37,0,-27,0);a.addColorStop(0,"#888377"),a.addColorStop(1,"#afa18a"),c.fillStyle=a,c.fillRect(-47.5,-22,20.5,7.9);for(let[b,P,R]of[[-22,1.45,"#978e78"],[-20.55,2.35,"#ab917c"],[-18.2,1.3,"#9c9375"],[-16.9,.6,"#a66555"],[-16.3,1.6,"#9a916f"],[-14.7,.6,"#ae9b87"]])c.fillStyle=R,c.fillRect(-25,b,56,P);for(let b=-44;b<39;b+=2)c.fillStyle="#6a655952",c.fillRect(b,-22,.035,3.8);let l=651,h=()=>(l=l*16807%2147483647)/2147483647;for(let b=0;b<32e3;b++)c.fillStyle=b%2?"#52494125":"#ebe4c827",c.fillRect(h()*86.5-47.5,-22+h()*7.9,.04+h()*.13,.07);for(let b of[-44,-31,-26,-20,-12,0,9,18,26,32]){let P=c.createRadialGradient(b,-22,0,b,-22,4);P.addColorStop(0,"#322c20a1"),P.addColorStop(1,"#322c2000"),c.fillStyle=P,c.fillRect(b-4,-22,8,4)}let u=new an(o);u.colorSpace=ke,u.anisotropy=8;let d=new nn(86.5,7.9).rotateX(-Math.PI/2),f=d.attributes.position;for(let b=0;b<f.count;b++)f.setY(b,t(-3,f.getZ(b)-18.05));d.computeVertexNormals();let p=new Mt(d,new Ot({map:u}));p.position.set(-4.25,.003,-18.05),p.receiveShadow=!0,e.add(p);let g=new nn(2.1,21.3).rotateX(-Math.PI/2),x=g.attributes.position;for(let b=0;b<x.count;b++)x.setY(b,t(-48.55+x.getX(b),-5));g.computeVertexNormals();let _=new Mt(g,new Ot({color:8946551}));_.position.set(-48.55,.003,-3.45),_.receiveShadow=!0,e.add(_);for(let b of[-44,-31,-20,-12,0,9,18,26])for(let P of[-1,1]){let R=new G(b+P*1.58,6.55+Math.sin(b+P),(b<=-31?-17.6:-21.6)+P*.61);s(new G(b===-44?-42.77:b,3.75,b===-44?-16.76:b===-31?-17.9:-22),R,.154),r(R.x,R.y,R.z,1.87)}let w=-31,E=-20.42;for(let b=0;b<24;b++){let P=(b+.5)*Math.PI/24,R=w+2.48*Math.cos(P),B=E+1.58*Math.sin(P),N=.37-t(R,B),[W]=n(R,.37-N/2,B,.39,N,.21,9012603);W.makeRotationY(Math.atan2(-1.58*Math.cos(P),-2.48*Math.sin(P))).scale(new G(.39,N,.21)).setPosition(R,.37-N/2,B),i(R,B,.32,.26)}let m=new Mt(new pe(1,1,.78,40),new Ot({color:5590327}));m.scale.set(2.39,1,1.48),m.position.set(w,-.14,E),m.receiveShadow=!0,e.add(m);for(let b=0;b<8;b++)r(w+1.55*Math.sin(b*2.4),.39,E+.85*Math.cos(b*2.4),.56);i(w,E,4,2.43);let v=-43.83,S=-15.68,y=t(v,S);i(v,S,1.33,1.33),n(v,y+.09,S,1.32,.34,1.32,7433054);let M=new G(v,2.87,S);s(new G(v,y,S),M,.58);for(let b=0;b<14;b++){let P=new G(v+Math.sin(b*2.4)*1.66,5.84+Math.sin(b*1.17)*1.95,S+Math.cos(b*2.4)*1.62);s(M,P,.184),r(P.x,P.y,P.z,1.8,-45.39)}let A=-18.8;for(let b=0;b<9;b++){let P=-18.1+b*1.05,[R]=n(P,t(P,A)+.125,A,1.035,.18,1.75,b%2?5859714:6649495);if(R.makeRotationX(Math.atan(-t(P,-14.1)/7.9)).scale(new G(1.035,.18,1.75)).setPosition(P,t(P,A)+.125,A),b%2)continue;let B=A+(b%4?.94:-.94),N=t(P,B);for(let W of[-1,1])n(P+W*.47,N+.45,B,.04,.9,.04,9930359);n(P,N+.78,B,.98,.53,.05,13935453),i(P,B,1,.08)}i(-13.9,A,9.46,1.75);for(let[b,P,R,B]of[[-26.65,-18.55,4.35,1.68],[-24.43,-18.75,1.47,.84]]){let N=t(b,P);i(b,P,.34,.34);for(let W of[-1,1]){let V=new G(b+W*.34*B,N+R,P+W*.23);s(new G(b,N,P),V,R*.042),r(V.x,V.y,V.z,B)}}}var m2=Ie(()=>{In()});function g2(e,t){for(let r=0;r<48;r++)for(let o=0;o<80;o++){if(r>=10&&o>=10)continue;let c=r===4&&o>=4||o===4&&r>=4;e(-84.8+r*.4,.019,61.8-o*.4,.391,.03,.391,c?14857289:[11891812,11250078,12105128,10314325][(r%4<2?0:2)+(o%4<2?0:1)])}for(let r=0;r<8;r++)e(-86-r*1.55,.012,60.2,.8,.02,2.8,15657432);for(let r of[3.45,7.15]){e(-76,r,48,7.2,.45,13,9604999);for(let o=0;o<3;o++)e(-79.5,r+.55+o*.24,48,.05,.045,13,5395543);for(let o=0;o<9;o++)e(-79.5,r+.6,42+o*1.5,.06,1.12,.06,5395543)}for(let r of[-79.3,-73])for(let o of[42,48,54])e(r,3.6,o,.56,7.2,.56,9604999);t(-76,48,7.2,13);for(let r=0;r<2;r++){let o=1.77+r*3.7;e(-76,o,51.6,6.1,3.3,.2,3750198);for(let c=0;c<=23;c++)e(-79+c*.26,o,51.8,.095,3.3,.18,12434096);for(let c=-6;c<=6;c++)e(-76,o+c*.25,51.82,6.12,.092,.15,12434096)}t(-80.15,41,1.7,11),e(-80,3.55,41,1.8,7.1,11,9604999);for(let[r,o]of[[37.5,3.35],[41.45,3.35],[44.85,1.95]]){e(-81,1.44,r,.22,2.88,o,13948366);for(let c=0;c<25;c++)e(-81.12,.08+c*.11,r,.03,.018,o,9606802);e(-81.04,3,r,.22,.28,o,12434096),e(-80.94,4.53,r,.13,2.44,o,3355960);for(let c=.08;c<o;c+=.115)e(-81.04,4.53,r-o/2+c,.055,2.44,.033,12434096);for(let c of[3.5,4.54,5.62])e(-81.05,c,r,.06,.052,o,12434096)}for(let[r,o,c,a,l]of[[-81,52.25,.36,11.5,19],[-75.33,58,11.34,.36,19]]){e(r,.32,o,c,.64,a,9604999);for(let h=0;h<l;h++){let u=(h+.5)/l-.5;e(r+(c>a?c*u:0),1.28,o+(a>c?a*u:0),.29,1.5,.29,9604999)}}for(let r=0;r<3;r++)e(-75.7+r*1.2,1+r*.14,58,1.2,2+r*.28,.42,9604999);e(-74.5,.45,58.53,3.55,.14,.55,12434096);for(let r of[-75.75,-73.25])e(r,.2,58.53,.4,.4,.48,9604999);t(-74.5,58.53,3.55,.55)}function x2(e){e(-99.2-4,6.2,33,8,12.4,12,15194555),e(-99.2-5,7.7,24,8,15.4,6,13158847);for(let r=0;r<4;r++){let o=r*3.08;e(-99.2+.08,o+.52,33,.18,1.04,11.9,11363156);for(let c of[30.21,35.56]){e(-99.2+.04,o+1.91,c,.14,1.66,4.88,7965328);for(let a=0;a<=6;a++)e(-99.2+.15,o+1.91,c+(a-3)*.81,.075,1.69,.055,15194555);e(-99.2+.16,o+2.29,c,.085,.055,4.89,15194555),e(-99.2+.16,o+1.09,c,.22,.1,4.9,15194555)}e(-99.2+.16,o+2.95,33,.28,.18,12,15194555)}for(let r of[27.38,32.88,38.53])e(-99.2+.26,6.24,r,.36,12.48,.42,15194555);e(-99.2+.12,12.87,33,.23,1.15,11.97,11363156),e(-99.2+.2,13.46,33,.38,.13,12,15194555)}var _2=Ie(()=>{});function y2(){let e=new Bs,t=new te,n=new pe(1,1,1,16),i=new Ss(1,12,8),s=n.clone().rotateX(Math.PI/2),r=new te,o=new te,c=new Map;function a(T,z,C,L,Y,ut,rt,lt=t,Lt=0){lt===t&&[14875108,16775644,16776168,16776931,16382708,16777195].includes(rt)&&(lt=o),lt===t&&[8947587,9472898,6906709,15131355].includes(rt)&&(lt=r);let it=new le().makeRotationZ(Lt).scale(new G(L,Y,ut)).setPosition(T,z,C);c.has(lt)||c.set(lt,[]),c.get(lt).push([it,rt])}let l=8947587,h=15131355,u=10761762,d=6707074,f=4802898,p=13672757,g=4343620,x=9512233,_=58,w=-36,E=_-w,m=(_+w)/2;for(let[T,z]of[[w,-3.73],[-1.71,_]])a(1,-.12,(T+z)/2,20,.24,z-T,l);a(2.5,-.12,-2.72,17,.24,2.02,l),a(-8.455,-.12,-2.72,1.09,.24,2.02,l),a(2.5,6.03,m,17,.23,E,l);for(let[T,z]of[[w,-3.82],[3.82,_]])a(-7.5,6.03,(T+z)/2,3,.23,z-T,l);let v=new Map;function S(T,z,C,L){let Y=T+L;if(!v.has(Y)){let ut=new Wn(z.map(([lt,Lt])=>new vt(lt,Lt))),rt=new _i(ut,{depth:C,bevelSegments:2,bevelSize:.045,bevelThickness:.07,steps:1});rt.translate(0,0,-C/2),L<0&&rt.rotateY(Math.PI),v.set(Y,rt)}return v.get(Y)}for(let T of[-18,-23,-28,-33]){for(let C of[-3.38,3.42,7.31])a(C,2.97,T,.63,5.94,.55,h);a(1,5.71,T,20,.4,.48,h);for(let C of[-5.9,5.45])P(C,T-1.34,C>0?-1:1,C<0?f:h);if(P(5.45,T+1.31,-1,3619906),y([-3.38,0,T+.32],[-3.38,5.58,T+.32],.033,x),a(-3.38,1.38,T+.37,.196,.25,.09,u),a(-3.38,1.41,T+.43,.062,.053,.041,16725538,o),T===-28){for(let C of[-.36,.36])y([C,3.8,T],[C,4.8,T],.015,g);a(0,3.7,T,1.08,.25,.12,14875108)}let z=new yi(16773086,13,8);z.position.set(5,3.98,T),e.add(z)}for(let T=-10;T<51;T+=5)a(7.15,2.62,T,7.65,.4,.56,h),T!==0&&a(-6.18,2.69,T,5.46,.31,.53,h);a(7,2.96,(Jn+xr)/2,8,.28,Jn-xr,l),a((11+Sn)/2,2.96,55.5,11-Sn,.28,5,l),a(-1.5,2.96,0,9,.28,7.64,8750724),a(11,3,m,.16,6,E,h);for(let[T,z]of[[w,-3.82],[3.82,_]])a(-9,3,(T+z)/2,.16,6,z-T,h);a(1,3,w,20,6,.2,h);for(let T of[2.64,5.63]){a(-4.3,T,0,1.1,.08,.22,16776931);let z=new yi(16776436,8,7);z.position.set(-4.3,T-.11,0),e.add(z)}for(let T=0;T<15;T++)a(-5.91+T*.62,3.104,0,.012,.006,7.5,7829369);for(let T=0;T<13;T++)a(-1.5,3.104,-3.7+T*.62,8.97,.006,.012,7829369);for(let T of[-3.81,3.81]){for(let z=0;z<4;z++)a(-1.5,3.34+z*.25,T,9,.05,.05,d);for(let z=0;z<=8;z++)a(-5.94+z*1.11,3.65,T,.058,1.11,.058,d);for(let z of[1.65,4.55])a(-7.5,z,T,3,3,.17,h)}for(let[T,z]of[[xr,-3.81],[3.81,Jn]]){let C=(T+z)/2;for(let L=0;L<4;L++)a(3.08,3.34+L*.25,C,.031,.031,z-T,4603480);for(let L=T;L<z;L+=1.2)for(let Y of[0,.11])a(3.08,3.65,L+Y,.036,1.11,.035,4603480);a(3.08,4.21,C,.058,.057,z-T,4274510),a(3.24,2.71,C,.5,.27,z-T,h)}for(let T=-15;T<=50;T+=5){a(2.5,5.76,T,17,.35,.43,h),T!==0&&a(-7.5,5.76,T,3,.35,.43,h);for(let z of[-3.38,3.42])(z>0||T!==0)&&a(z,1.55,z<0&&T===45?44.03:T,.71,3.1,.57,h),T!==0&&T<=Jn&&a(z,4.56,T,.68,2.93,.56,h),(z>0||T!==0)&&a(z-Math.sign(z)*.38,1.43,z<0&&T===45?44.03:T,.06,.18,.12,u);if(T<Jn&&a(T>=5?9.59:9.98,4.56,T,T>=5?2.82:2,2.92,.48,h),T<=40&&a(7,5.47,T,.23,.06,1.6,16776168),T%10===0&&a(.87,5.46,T,.23,.06,1.6,16776168),T%10===0){let z=new yi(16251135,14,10);z.position.set(3.95,5.38,T),e.add(z)}}a(0,.004,m,3.06,.007,E,11315359);for(let T of[-1.53,1.53])a(T,.011,m,.064,.01,E,13025713);for(let T of[-.85,.85]){a(T,.012,m,.095,.006,E,8552312);for(let z=-14;z<51;z+=3)a(T,.018,z,.25,.009,.15,f)}function y(T,z,C,L){let[Y,ut,rt]=T,[lt,Lt,it]=z.map((at,xt)=>at-T[xt]),Q=Math.hypot(lt,Lt,it);a(Y+lt/2,ut+Lt/2,rt+it/2,C,it?C:Q,it?Q:C,L,it?s:n,lt?Math.PI/2:0)}function M(T,z,C){for(let L=1;L<T.length;L++)y(T[L-1],T[L],z,C),L<T.length-1&&a(...T[L],z*1.12,z*1.12,z*1.12,C,i)}for(let[T,z,C,L]of[[2.06,5.23,.067,x],[2.32,5.19,.047,p],[-1.62,5.35,.029,p]]){y([T,z,w],[T,z,_],C,L);for(let Y=-14;Y<54;Y+=4)y([T,z,Y],[T,5.94,Y],.012,g),a(T,z,Y,C+.018,C+.018,.065,g,s)}for(let T of[-10.34,5.34,15.34]){M([[2.06,5.23,T],[-2.78,5.23,T],[-2.78,4.97,T],[-3.38,4.97,T],[-3.38,0,T]],.044,x);for(let z of[.4,2.28,4.45])a(-3.38,z,T,.064,.06,.064,g,n);a(-3.24,1.51,T,.27,.055,.06,u),a(-3.07,1.51,T,.07,.14,.15,u),a(-3.026,1.51,T,.025,.034,.034,16724002,o)}for(let T of[-8.6,6.44,16.44])M([[-.44,4.96,T],[-2.68,4.96,T],[-2.68,4.54,T],[-8.81,4.54,T],[-8.81,1.14,T],[-8.96,1.14,T]],.031,g),M([[2.32,5.19,T+.15],[2.32,5.04,T+.15],[-1.62,5.04,T+.15],[-1.62,5.35,T+.15]],.026,p),a(-.86,5.04,T+.15,.078,.16,.078,x,n,Math.PI/2);a(0,1.57,w+.14,5.8,3.14,.12,5527381);for(let T of[-2.9,2.9])a(T,2.95,w+.39,.54,5.9,.64,h);for(let T=0;T<18;T++)a(0,.14+T*.17,w+.217,5.28,.025,.045,f);a(0,3.31,w+.29,6.1,.35,.53,h),a(0,3.08,w+.57,1.22,.24,.08,16777194);for(let T of[-10,10,30])a(0,5.12,T,6.9,.29,.47,h),a(0,4.93,T,1,.085,.2,16777195);for(let T of[-6,7])a(T,1.41,_,Math.abs(T)*2-6,2.82,.12,h);a(-4.87,1.42,4.98,2.4,2.84,.53,h),a(-4.57,2.61,3.38,2.86,.42,2.72,h),a(-5.95,1.19,3.24,.08,2.38,2.92,9013889);for(let T of[3.6,4.04])a(-5.87,1.23,T,.1,.28,.17,f),a(-5.85,.56,T,.055,1.12,.054,f);a(-3.91,.145,4.19,.77,.082,.66,2698539);for(let T of[-4.18,-3.64])for(let z of[3.96,4.42])a(T,.071,z,.068,.068,.049,f,s);for(let T of[3.92,4.46])a(-4.24,.52,T,.035,.82,.035,12303801),a(-4.24,.95,T,.048,.06,.052,f);for(let T of[.61,.92])a(-4.24,T,4.19,.033,.033,.56,12106679);for(let T of[3.49,4.15])a(-4.76,.47,T,.3,.94,.3,2106410,n),a(-4.76,.93,T,.324,.08,.324,3421497,n);for(let T of[-4.72,-4.55,-4.41])a(T,.9,3.49,.14,.16,.28,14854697,t,.32);for(let T=0;T<4;T++)a(-4.76,.164+T*.33,2.51,1.19,.321,.82,10987166),a(-4.16,.297+T*.33,2.51,.047,.035,.855,12697528);a(-4.76,1.79,2.51,1.13,.93,.79,11831896),a(-4.185,1.79,2.51,.025,.92,.07,12361850);for(let T=0;T<3;T++)a(-3.84,.038+T*.068,2.46,.51,.066,.51,T===1?u:f);let A=new pe(.052,.185,.72,16);a(-3.84,.56,2.46,1,1,1,15541781,A),a(-3.84,.731,2.46,.096,.088,.096,h,n),a(-5.53,1.4,-4.205,.96,2.8,.88,h);for(let T of[-4.06,-4.34])a(-4.91,.315,T,.107,.62,.107,u,n),a(-4.91,.635,T,.068,.073,.068,f,n),a(-4.91,.7,T,.067,.04,.21,f),a(-4.81,.34,T,.016,.22,.114,15657690);a(-5.028,1.02,-4.2,.04,.39,.14,u);for(let T of[-4.2,5]){let z=T<0?-5.024:-2.995;a(z,1.69,T,.08,.13,.13,u),a(z,1.56,T+.16,.07,.094,.16,11903103)}a(-3.51,1.85,4.69,.37,.49,.04,7511215),a(-2.99,2.61,4.94,.08,.17,.17,f),a(-2.98,2.61,5.16,.09,.13,.12,u);for(let[T,z]of[[w,-3.95],[3.95,_]]){for(let L of[-.55,.55])a(L,4.83,(T+z)/2,.068,.14,z-T,f);for(let L=T+.1;L<z-.05;L+=.42)a(0,4.8,L,1.1,.04,.055,f);for(let L=0;L<6;L++)y([-.49+L*.054,4.86,T],[-.49+L*.054,4.86,z],.024,5398618);y([.33,4.89,T],[.33,4.89,z],.054,x);let C=Math.ceil((z-T)/4);for(let L=0;L<=C;L++){let Y=T+.08+L*(z-T-.16)/C;for(let ut of[-.55,.55])a(ut,5.38,Y,.029,1.1,.029,f);a(0,4.756,Y,1.24,.044,.058,g)}}for(let T of[-3.66,3.66]){a(-1.51,2.62,T,9,.4,.32,h),a(-.12,2.32,T,.73,.19,.13,14875108);for(let z of[-.34,.1])a(z,2.47,T,.022,.18,.023,f)}for(let T of[-1,1]){let z=T*3.28;for(let[L,Y]of[[2.43,.026],[2.62,.016]]){let ut=2.49-(L-2.43)*.23;M([[L,2.24,T*4.26],[L,2.24,z],[L,ut,z],[L,ut,0]],Y,p);for(let rt of[1.02,2.86])y([L,ut,T*rt],[L,2.84,T*rt],.009,g),a(L,ut,T*rt,.041,.041,.043,g,s)}let C=T*4.65;M([[2.43,2.24,T*4.26],[2.43,2.24,C],[3.16,2.24,C],[3.16,.24,C]],.031,p),M([[-2.53,2.4,0],[-2.53,2.4,z],[-2.53,2.24,z],[-2.53,2.24,T*4.28]],.025,p),y([-2.53,2.24,T*4.28],[2.62,2.24,T*4.28],.023,p);for(let L of[-2.53,2.43])a(L,2.24,T*4.28,.055,.055,.088,x,s)}for(let T of[-2,2]){a(0,2.76,T,1.55,.072,.22,h);for(let C of[-.064,.064])a(0,2.694,T+C,.027,1.48,.027,16775644,n,Math.PI/2);let z=new yi(16775658,9,5);z.position.set(0,2.6,T),e.add(z)}for(let T of[-1,1]){let z=-T;a(T*1.57,.026,3.94,.19,.014,1.85,h);for(let C=0;C<10;C++)a(T*1.57,.026,3.94+z*(.92+C*.09),.94-.09*C,.014,.095,h)}a(5.35,4.46,52.95,1.41,2.74,.42,h),a(6.07,4.15,52.95,.048,.16,.31,15794147),a(8.47,4.45,53.14,.52,2.7,.32,h),a(5.11,4.06,53.23,.036,1.92,.036,u,n),a(5.61,5.02,53.23,.036,1,.036,u,n,Math.PI/2),a(6.11,5.29,53.23,.036,.54,.036,u,n),a(6.11,5.56,49.95,.055,.055,6.56,u,s);for(let[T,z]of[[5.11,5.02],[6.11,5.02],[6.11,5.56]])a(T,z,53.23,.049,.049,.049,u,i);for(let T=0;T<4;T++)a(Sn,3.29+T*.23,55.59,.042,.042,4.84,d);for(let T=0;T<5;T++)for(let z of[-.04,.04])a(Sn,3.61,53.26+T*1.16+z,.042,1.02,.043,d);a(Sn,4.2,55.59,.059,.06,4.84,d),a(Sn-.16,3.94,55.59,.089,.089,4.84,16741413,s),a(Sn-.1,5.46,55.61,.21,.79,4.78,h),a(8.58,5.51,55.5,.28,.68,5,h),a(Sn,3.1,55.61,.15,.07,4.75,h),a(8.21,3.56,53.43,.103,.57,.103,u,n),a(8.21,3.84,53.43,.098,.062,.098,u,i),a(8.21,3.93,53.43,.14,.064,.074,f),a(8.28,4.22,53.317,.11,.28,.025,u),a(8.74,4.43,55.5,.22,2.72,5,h);for(let T=50;T<58;T+=2)a(6.93,5.66,T,.18,.07,1.41,16776418);let b=new yi(15332845,6,9);b.position.set(6.94,5.34,56.5),e.add(b);for(let T=-15;T<51;T+=2.5){for(let z of[-6,6])T>=45||z<0&&(Math.abs(T)<5||T===42.5)||(a(z,.017,T,5.3,.02,.065,h),T<50&&(z>0||T>=5||T<=-7.5)&&a(Math.sign(z)*3.45,.017,T+1.25,.058,.02,2.5,h));T<42.5&&Math.abs(T+1.25)>5&&T%10!==0&&P(-6.14,T+1.25,T===7.5?-1:1,Math.abs(T)<10||T%5?h:5724512),T<45&&T%10!==5&&T!==-5&&T!==-2.5&&T!==-7.5&&P(6.24,T+1.25,-1,T===-10||T===0||T%5?h:4737874)}P(6.24,-1.25,-1,h);for(let[T,z]of[[6.45,"abgcd"],[6.05,"abged"]])for(let[C,L,Y]of[["a",-.235,0],["g",0,0],["d",.235,0],["b",-.12,-.13],["c",.12,-.13],["e",.12,.13]])z.includes(C)&&a(-3.751+L,.013,T+Y,Y?.23:.047,.007,Y?.041:.293,12434354);P(-6.14,45.28,1,h),P(-6.14,42.68,1,3487289),a(-6.14,.017,44.03,5.3,.02,.065,h),a(-3.45,.017,45.23,.058,.02,2.4,h),a(-3.45,.017,43.265,.058,.02,1.53,h),a(6,.017,45,5.3,.02,.065,h);function P(T,z,C,L){let Y=(ut,rt,lt,Lt,it,Q,at)=>a(T+C*ut,rt,z+lt,Lt,it,Q,at);a(T,0,z,1,1,1,L,S("base",[[-2.14,.36],[-2.13,.84],[-1.88,1.02],[1.13,.97],[2.02,.83],[2.16,.56],[2.08,.31],[-1.85,.28]],1.69,C)),a(T,0,z,1,1,1,1911086,S("glass",[[-1.98,1.03],[-1.61,1.52],[.37,1.49],[1.22,.954]],1.56,C)),Y(-.63,1.55,0,2.07,.075,1.62,L),Y(2.173,.568,0,.105,.302,1.04,1514526),Y(2.236,.49,0,.028,.15,.41,h),Y(-2.16,.58,0,.046,.16,.46,h),Y(-2.17,.37,0,.05,.11,1.61,f);for(let ut of[-1,1]){Y(2.112,.762,ut*.637,.121,.12,.438,15526355),Y(2.171,.42,ut*.695,.076,.125,.181,f),Y(-2.136,.825,ut*.637,.085,.15,.492,10035497),Y(-.42,1.24,ut*.85,.085,.51,.04,2236967),Y(1.01,1.04,ut*.956,.19,.115,.18,L);for(let rt of[-1.29,.02])Y(rt,.876,ut*.919,.174,.033,.03,10000789);for(let rt of[-1.37,1.35])a(T+C*rt,.32,z+ut*.83,.32,.32,.26,2237222,s),a(T+C*rt,.32,z+ut*.97,.19,.19,.028,9606293,s)}}function R(T,z,C,L,Y){let ut=Y??[3750728,8409676,11974062,4217459][Math.abs(L)%4],rt=(lt,Lt,it,Q,at,xt,_t)=>a(T+C*lt,Lt+3.1,z+it,Q,at,xt,_t);rt(0,.34,0,1.46,.18,.48,f),a(T-C*.39,3.65,z,.55,.23,.31,ut,i),a(T-C*.31,3.85,z,.52,.095,.286,2237223,i),rt(.54,.63,0,.19,.64,.46,ut),rt(.54,1.03,0,.14,.095,.72,f),rt(.65,.95,0,.09,.14,.21,h);for(let lt of[-1,1])rt(.54,1.18,lt*.29,.022,.34,.024,f),a(T+C*.54,4.46,z+lt*.29,.047,.061,.105,2369062,i),a(T+lt*.57,3.36,z,.26,.26,.15,2434858,s);rt(-.919,.61,0,.055,.105,.36,10890793),rt(-.91,.45,0,.032,.14,.27,14079179),L%3&&(a(T-C*.55,4.105,z,.17,.17,.154,[13223606,f,10579328,15062163][Math.abs(L)%4],i),rt(-.41,1.01,0,.042,.098,.235,4408394))}let B=new Set([8,16,17,23,29,30,31,38]);for(let T=-14;T<=Jn;T++)a(9.56,3.114,T,2.6,.016,.045,h),T%5&&T%5!==-1&&T>=-10&&!B.has(T)&&T!==-9&&T!==-8&&R(9.62,T+.5,T%7?1:-1,T),(T>=-10&&T<-4||T>=4&&T<=40)&&(a(4.52,3.114,T,2.4,.016,.045,h),T%5&&T%5!==-1&&T!==32&&T!==31&&R(4.52,T+.5,T%6?-1:1,T+3,T===-9?2049429:void 0));a(8.26,3.113,13,.063,.014,54,h);for(let[T,z]of[[-10,-5],[4,40]])a(5.72,3.113,(T+z)/2,.063,.014,z-T,h);for(let[T,z]of[[Jn,li],[li,jr]]){let C=(T+z)/2,L=z-T;a((11+Sn)/2,2.96,C,11-Sn,.28,L,l),a(Sn+.1,2.68,C,.35,.31,L,h);for(let ut=0;ut<5;ut++)a(Sn,3.29+ut*.225,C,.042,.043,L,d);for(let ut=0;ut<=4;ut++){let rt=T+.16+ut*(L-.32)/4;for(let lt of[-.045,.045])a(Sn,3.64,rt+lt,.039,1.11,.037,d)}let Y=T;a(9.59,4.51,Y,2.82,2.82,.48,h),a(9.59,5.58,C,2.82,.67,L,h),a(Sn+.08,5.63,C,.26,.53,L,h),a(6.77,5.58,Y,3.3,.59,.46,h)}a(Sn+.03,4.5,li,.92,2.8,.54,h);let N=15951385;for(let T of[3.88,5.18]){let z=Sn-.075-(T>4?.23:0);a(z,T,(jr+li)/2,.092,.092,jr-li,N,s),a(z,T/2+1.55,li+.37,.095,T-3.1,.095,N,n),a(z,T,li+.37,.104,.104,.104,N,i);for(let C=0;C<4;C++)a(z,T,li+.74+C*1.65,.106,.106,.046,f,s);a(z,3.55,li+.37,.1,.34,.1,h,n)}a(Sn-.39,5.19,(Jn+li)/2,.087,.087,li-Jn,N,s),a(Sn-.39,5.19,Jn,.087,.087,.087,N,i),a(Sn-1.1,5.19,Jn,.087,1.42,.087,N,n,Math.PI/2),a(4.43,4.5,Jn,2.11,2.79,.48,h),a(5.66,3.42,Jn+.24,.124,.63,.124,u,n),a(5.66,3.78,Jn+.24,.123,.078,.12,f);for(let[T,z,C]of[[Jn+.28,li-.28,6],[li+.28,jr-.28,6]]){let L=(z-T)/C;a(8.26,3.113,(T+z)/2,.062,.014,z-T,h);for(let Y=0;Y<=C;Y++)a(9.56,3.114,T+Y*L,2.6,.016,.045,h),!(Y>=C||Y===0||Y===C-1||T>li&&Y===1)&&R(9.62,T+(Y+.5)*L,1,41+Y,T>li&&Y===2?14083112:void 0)}for(let T of[-10,5,10,15,20,25,30,35]){a(4.37,4.51,T,1.58,2.82,.48,h);for(let z of[-.11,.11])a(5.21,4.49,T+z,.049,2.78,.049,13869631),a(5.25,4.51,T+z,.085,.155,.13,u),a(5.3,4.51,T+z,.021,.073,.073,10364723)}a(4.31,4.5,-5,2.34,2.8,.49,h),a(4.82,4.23,-4.6,.96,1.76,.32,12433836),a(4.82,4.07,-4.426,.915,1.39,.035,14933968),a(4.82,4.964,-4.426,.915,.295,.035,14078662),a(4.43,4.06,-4.39,.037,.13,.025,f);let W=document.createElement("canvas");W.width=384,W.height=512;let V=W.getContext("2d");V.fillStyle="#732523",V.textAlign="center",V.font="bold 87px sans-serif",V.fillText("\u6D88\u9632\u6813",192,104),V.font="bold 46px sans-serif",V.fillText("HYDRANT",192,160),V.strokeStyle="#8d5547",V.lineWidth=4;for(let T=0;T<3;T++){let z=194+T*94;V.strokeRect(48,z,288,94),V.fillText(String(T+1),88,z+65);for(let C=0;C<3;C++)V.fillRect(139,z+24+C*16,148-17*C,5)}let k=new an(W);k.colorSpace=ke;let U=new Mt(new nn(.51,.68),new An({map:k,transparent:!0}));U.position.set(4.82,4.25,-4.404),e.add(U),a(5.05,4.96,-4.388,.096,.096,.047,9771050,s),a(5.05,4.96,-4.355,.039,.039,.028,f,s);let F=new Mt(new Ss(.064,12,8),new An({color:16720181}));F.position.set(4.57,4.96,-4.386),e.add(F);let H=new yi(16717606,.14,.55);H.position.set(4.57,4.96,-4.29),e.add(H);for(let T=0;T<4;T++)for(let z=0;z<5;z++)a(4.77+T*.026,4.91+z*.019,-4.403,.009,.009,.01,f);a(5.38,5.23,-4.65,.037,1.35,.037,u,n),a(5.33,4.57,-4.65,.035,.15,.035,u,n,Math.PI/2),a(5.14,3.3,-4.63,.027,.21,.027,f,n),a(4.93,3.2,-4.63,.029,.47,.029,f,n,Math.PI/2);for(let T of[-.105,.105])a(5.596,3.59,-5+T,.094,.55,.094,u,n),a(5.596,3.86,-5+T,.092,.068,.092,u,i),a(5.596,3.955,-5+T,.16,.043,.048,f),a(5.684,3.62,-5+T,.012,.19,.068,h);a(5.491,4.39,-5,.018,.38,.116,u);let j=new Xn(.326,.019,6,24);function J(T,z,C=4.57,L=1){let Y=[5404011,14402129,4474705,8552075][z%4];function ut(rt,lt,Lt,it,Q,at=.033){a(C+L*(rt+Lt)/2,3.1+L*(lt+it)/2,T,L*Math.hypot(Lt-rt,it-lt),at,at,Q,t,Math.atan2(it-lt,Lt-rt))}for(let rt of[-.54,.54]){a(C+L*rt,3.1+L*.345,T,L,L,L,2368297,j);for(let lt=0;lt<6;lt++)a(C+L*rt,3.1+L*.345,T,L*.63,.007,.007,12041143,t,lt*Math.PI/6)}for(let[rt,lt,Lt,it]of[[-.54,.345,-.18,.79],[-.54,.345,0,.31],[0,.31,-.23,.92],[0,.31,.36,.79],[-.18,.79,.36,.79],[.54,.345,.29,1.05]])ut(rt,lt,Lt,it,Y);a(C-L*.23,3.1+L*.93,T,.24,.07,.16,f),a(C+L*.29,3.1+L*1.05,T,.045,.042,.53,f)}for(let T=0;T<6;T++)J(-13.48+T*.574,T);for(let T=0;T<3;T++)J(-10.58-T*.62,T+1,9.59);J(-12.49,3,9.03,.72);for(let T=0;T<=6;T++)a(4.43,3.114,-13.8+T*.574,2.55,.015,.032,h);a(5.72,3.113,-12.08,.056,.016,3.45,h),a(5.07,4.51,xr,.94,2.82,.55,h),a(9.75,4.51,xr,2.5,2.82,.26,h);for(let[T,z]of[[3.08,4.6],[5.54,8.5]]){for(let C=0;C<5;C++)a((T+z)/2,3.29+C*.22,xr,z-T,.042,.045,d);for(let C=0;C<=2;C++)a(T+(z-T)*C/2,3.65,xr,.048,1.1,.055,d)}a(9.69,4.97,-14.62,2.92,.14,.15,l,t,-.69);for(let T of[5.32,5.45])a(6.95,T,-14.43,7.76,.042,.046,14856783);for(let T=0;T<3;T++)a(8.01+T*.98,3.18,-13.86,.16,.15,1.38,8414278);for(let T=0;T<7;T++)a(9,3.277,-14.43+T*.19,2.29,.07,.142,10518610);for(let T=0;T<4;T++){let z=8.24+T*.51,C=-13.78-T%2*.13;a(z,3.46,C,.56,.28,.88,11971997),a(z,3.685,C,.5,.17,.83,13878960,t,.06-T*.04),T!==0&&(a(z,3.96,C,.49,.38,.58,10845004,t,.13-T*.09),a(z,4.16,C,.06,.019,.58,12755574,t,.13-T*.09))}for(let T of[-10,5,15,25,35])a(5.37,3.43,T,.21,.66,.21,u),a(5.37,3.8,T,.13,.1,.14,f),a(5.18,4.31,T,.022,.44,.15,u),a(3.56,4.54,T+.31,.066,2.84,.066,14726224);for(let T of[5.88,8.05])a(T,5.43,13,.075,.084,55,14200654);for(let T=-12.5;T<50;T+=5){a(7,5.5,T,1.58,.055,.56,16382708);let z=new yi(16776688,10,6);z.position.set(7,5.32,T),e.add(z)}let q=ju(),K=q.onBeforeCompile;q.onBeforeCompile=T=>{K(T),T.vertexShader=`varying vec3 garagePoint;
`+T.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 garagePoint=(instanceMatrix*vec4(position,1.)).xyz;`),T.fragmentShader=`varying vec3 garagePoint;
`+T.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
    diffuseColor.rgb*=1.+3.35*spill;`)};for(let[T,z]of c){let C=new Ms(T,T===r?q:T===o?new An({toneMapped:!1}):new Ot,z.length);z.forEach(([L,Y],ut)=>{C.setMatrixAt(ut,L);let[rt,lt,Lt]=L.elements.slice(12,15),it=T!==r&&Y!==N&&Y!==16741413&&rt>3&&lt>=2.95?Math.max(0,Math.min(1,(Lt-25)/11)):0,Q=lt>=2.95?.94-.52*it:.64,at=T!==r&&lt<2.26&&Math.abs(rt)>3.8&&Math.abs(Lt)>5.2,xt=lt<.05&&Math.abs(rt)<1.7&&L.elements[10]>40,_t=T===o?1.35:xt?.33:at?.21:lt===2.96?.87:Q*(1-.18*Math.abs(rt)/8+.06*Math.cos(Lt*1.25));C.setColorAt(ut,new $t(Y).multiplyScalar(_t))}),C.castShadow=C.receiveShadow=!0,e.add(C)}return e}function v2(e,t,n){if(e===-1&&-t>Jn-.58&&-t<jr+.58){let i=n-6,s=-t;return s>jr-.58?i>6.48&&i<7.76:Math.abs(s-Jn)<.58?i>6.16&&i<7.83:Math.abs(s-li)<.63?i>5.98&&i<7.83:i>Sn+.36&&i<8.02}return e===-1&&t>12.1&&t<=13.1&&n>14.04||e===-1&&t>13.1&&(n>13.51||t>14.16&&n<11.88)||e===-1&&t>4.42&&t<5.58&&n<=12.04?!1:e===-1&&t<-jr-.58&&t>-57.55?n>Sn+6.36&&n<14.19:e===-1&&t<-4.4&&Math.abs(t-5*Math.round(t/5))<.58&&n>=13.83?!1:e===-1?Math.abs(t)<3.39&&n>0&&n<13.65||t>-58.3&&t<-xr-.38&&n>(t<-51?12.44:11.84)&&n<14.26:Math.abs(t)<2.06&&n<.72||t<-1.76&&n<2.78||t<-3.05&&n<3.5?!1:Math.abs(t)<3.39&&n>0&&n<8.54||t>-46.8&&t<34.9&&n>3.5&&n<8.54}var xr,jr,li,Jn,Sn,M2=Ie(()=>{qo();In();xr=-14.79,jr=53,li=46.5,Jn=40,Sn=4.82});function w2(e,t){return e<46||e>48.2?!1:!!(e<46.94&&Zr.some(n=>Math.abs(t-n)<1.39)||e>47.32&&S2.some(n=>Math.abs(t-n)<1.41)||e>47.35&&Math.abs(t-14.2)<.62)}function T2(e,t){let c=(h,u,d,f,p,g,x)=>e(h,t+u,d,f,p,g,x),l=3.5633333333333335;for(let h=0;h<15;h++){let u=-25.45+(h+.5)*l;c(48.18,1.37,u,.18,2.74,l,14933970),c(48,.06,u,.22,.12,l,3683895),c(48.032,1.65,u,.1,1.35,l-.34,5398880),c(47.97,.96,u,.28,.062,l-.34,14933970);for(let f=0;f<5;f++)c(47.96,1.65,u+(f-2)*(l-.34)/4,.065,1.36,.042,12567228);for(let f of[1,2.03,2.31])c(47.95,f,u,.06,.04,l-.34,12567228);for(let f=1;f<=9;f++)c(48.083,.115+f*.086,u,.017,.009,l,7829103);for(let f=-5;f<=5;f++)c(48.081,.51,u+f*.316,.019,.81,.01,7829103);let d=u-l/2;c(47.95,1.37,d,.45,2.74,.39,14933970),c(47.95,.062,d,.47,.124,.41,3683895);for(let f=1;f<=7;f++)c(47.718,.12+f*.35,d,.016,.009,.4,7829103);for(let f=-2;f<=2;f++)c(47.718,1.42,d+f*.074,.016,2.56,.009,7829103);for(let f of[-1,1])for(let p=0;p<6;p++)c(47.76+p*.075,1.42,d+f*.198,.009,2.56,.01,7829103);c(47.08,2.64,d,2.19,.28,.32,14933970),c(47.11,2.74,u,.19,.065,1.12,16776173),(h===2||h===13)&&(c(47.69,.4,d,.12,.56,.16,11482161),c(47.69,.57,d,.13,.13,.17,3683895),c(47.706,1.47,d,.028,.42,.15,11612720))}for(let[h,u]of[[-25.45,Zr[0]-1.06],[Zr[0]+1.06,Zr[1]-1.06],[Zr[1]+1.06,28.1]]){let d=(h+u)/2,f=u-h;c(46.05,.36,d,.16,.72,f,14933970);for(let g=1;g<9;g++)c(46.136,g*.083,d,.015,.008,f,7829103);for(let g=h+.16;g<u;g+=.34)c(46.136,.36,g,.015,.72,.009,7829103);for(let g of[.87,1.17])c(46.05,g,d,.053,.05,f,12567228);let p=Math.ceil(f/1.28);for(let g=0;g<=p;g++)c(46.05,.95,h+g*f/p,.045,.46,.045,12567228)}for(let h of Zr){c(46.1,.625,h,.14,1.25,2.12,10262928),c(46.37,.58,h,.56,.13,2.12,10262928),c(46.37,.65,h,.43,.022,1.89,4868421),c(46.62,.72,h,.1,.29,2.12,10262928);for(let u of[-1,1]){c(46.36,.64,h+u,.63,1.28,.12,10262928);let d=h+u*.54;c(46.19,1.19,d,.037,.23,.037,4610668),c(46.13,1.3,d,.15,.034,.034,12567228),c(46.29,1.09,d,.22,.048,.046,12567228),c(46.4,1.055,d,.045,.089,.045,12567228),c(46.24,1.16,d,.028,.029,.136,5861495),c(46.24,1.126,d,.028,.078,.028,12567228)}c(46.182,1.11,h,.024,.16,.39,6524569)}for(let h of S2){c(47.8,.77,h,.49,.049,2.04,11250080),c(47.8,.706,h,.4,.076,1.97,3683895);for(let u of[-1,1])for(let d of[47.61,47.99])c(d,.35,h+u*.88,.039,.7,.039,3683895)}c(47.81,.46,14.2,.41,.055,.48,10385741),c(48,.73,14.2,.046,.51,.48,10385741);for(let h of[47.65,47.98])for(let u of[14.02,14.38])c(h,.22,u,.033,.44,.033,3683895);c(46.1,2.67,1.33,.25,.2,53.55,14933970);for(let h=-24;h<28;h+=3.56){let u=Zr.find(f=>Math.abs(f-h)<1.15),d=u===void 0?h:u+Math.sign(h-u)*1.18;c(46.12,1.36,d,.112,2.72,.13,14933970)}for(let h=0;h<10;h++)c(46.1,1.96+.063*h,12.57,.142,.041,30.92,12960693)}var Zr,S2,b2=Ie(()=>{Zr=[-5.6,22.65],S2=[-5.6,22.65,28.87]});function pd(e,t){return t>-33.9&&t<-32.38&&e>7.18&&e<12.22?!0:e>7.18&&e<10.44&&t>=-32.38&&t<-30.21}function A2(e,t){let n=(u,d,f,p,g,x,_,w)=>e(u,d+t,f,p,g,x,_,w);n(9.27,-.11,-30.99,4.94,.22,6.62,12433316),n(9.27,2.87,-30.99,4.94,.15,6.62,15394264),n(12.88,.015,Sc,2.28,.03,.14,10857128),n(12.88,2.55,Sc,2.28,.44,.18,15394264),n(12.88,.004,-30.875,2.28,.008,6.39,12433316);for(let u of[11.79,13.96])n(u,1.24,Sc,.1,2.48,.16,3750974);n(14.01,2.46,-31.01,.12,.72,6.72,15394264),n(11.76,2.46,-35.47,.14,.72,2.65,15394264),n(14.01,2.46,-35.47,.14,.72,2.65,15394264),n(12.88,2.53,-27.69,2.3,.54,.18,13748911),n(13.97,1.36,-27.82,.16,2.72,.26,13748911),n(12.88,.012,Sc-.58,2.28,.024,1.01,5460820),n(12.88,.032,Sc,2.26,.035,.115,10857128),n(9.21,.36,-27.77,4.82,.72,.16,13748911),n(9.21,.74,-27.8,4.82,.05,.27,15394264);for(let u=0;u<=6;u++)n(6.83+u*.79,1.73,-27.77,.055,2.08,.1,10857128);for(let u of[1.92,2.66])n(9.21,u,-27.77,4.82,.055,.1,10857128);n(8.95,.76,-28.55,3.36,.075,.76,8477758);for(let u of[7.46,10.44])n(u,.36,-28.55,.065,.72,.59,3750974);for(let u of[7.88,8.95,10.02]){n(u,.45,-29.28,.47,.06,.43,13476683),n(u,.72,-29.49,.47,.45,.055,13476683);for(let d of[-1,1])for(let f of[-1,1])n(u+d*.18,.22,-29.28+f*.17,.032,.44,.032,3750974)}n(9.15,2.74,-31.15,1.36,.08,.21,16775132),n(11.03,.24,-31.04,.86,.48,1.94,8477758),n(11.03,.49,-31.04,.9,.04,1.97,15394264);let a=-32.05,l=4.32,h=l/5;for(let u of[a,a+l])n(11.65,1.36,u,.57,2.72,.11,13748911);for(let u of[.055,2.65])n(11.65,u,a+l/2,.54,.11,l,8477758);for(let u of[-1,1]){let d=new te(1,.046,Math.SQRT2).rotateX(u*Math.PI/4);for(let f=0;f<5;f++)for(let p=0;p<3;p++){if((p+f)%2!==(u>0?0:1))continue;let g=.06+(p+.5)*h,x=a+(f+.5)*h;n(11.64,g,x,.51,h+.03,h+.03,8477758,d),n(11.91,g,x,.032,h+.03,h+.03,15394264,d)}}n(11.94,2.54,-26.56,.48,.51,2.22,13748911),n(12.88,.007,-27.63,2.26,.014,.09,11314839),n(12.71,.375,-25.51,2.8,.75,.18,13748911);for(let u=1;u<9;u++)n(12.71,u*.077,-25.606,2.8,.008,.014,6841947);for(let u=0;u<8;u++)n(11.38+u*.36,.35,-25.606,.009,.7,.014,6841947);for(let u of[11.4,12.78,14.03])n(u,.95,-25.51,.042,.5,.045,10857128);for(let u of[.85,1.19])n(12.66,u,-25.49,2.7,.052,.071,10857128)}var E2,Sc,C2=Ie(()=>{In();E2=[6.8,11.75,12.4,15.24,-34.3,-27.68],Sc=-34.14});function U2(e,t){return pd(e,t)||e>3.95&&e<12.22&&t>-27.14&&t<-25.9?!0:e<12.19&&e>11.74&&t>-32.38&&t<-27.45||t>-26.2&&t<-25.4&&N2.some(n=>Math.abs(e-n)<1.02)||Math.abs(e-D2)<1.32&&t>-26.44&&t<-25.4||w2(e,t)?!1:e>39.42&&e<47.8&&t>32.6&&t<34.18||e>44.18&&e<45.7&&t>28.45&&t<33.36||e>44.18&&e<47.82&&t>28.45&&t<29.59?!0:L2.slice(0,3).some(([n,i,s,r])=>e>n+.32&&e<i-.32&&t>s+.32&&t<r-.32)}function F2(e,t){return pd(e,t)||e>3.95&&e<12.22&&t>-27.14&&t<-25.9?md:e<11.74||t>=R2?0:t<=28.1||e>=46.04?md:e<43.84?0:I2*Math.min(P2,Math.ceil((R2-t)/w_))}function O2(e,t,n=[]){let i=L2.map(([s,r,o,c],a)=>[s,r,11.08,a===4?14.18:15.24,o,c]);i.push(E2,[48.16,48.35,12.45,15.24,-25.45,28.1],...n),i.push([43.9,46.05,13.17,14.92,-24.9,27.8],[48.16,53.2,11.08,14.18,32.28,34.56],[41.2,43.84,12.28,16.6,28.1,29.88],[46.04,48.17,12.42,15.18,30.04,32.28]),jo(e,t,i)}function jo(e,t,n){let i=Math.min(...n.map(r=>r[2])),s=Math.max(...n.map(r=>r[3]));for(let r of t){let o=e.get(r);if(!o)continue;let c=[];for(let a of o){let[l,h]=a,u=l.elements;if(u[1]||u[2]||u[4]||u[6]||u[8]||u[9]||u[13]+u[5]/2<=i||u[13]-u[5]/2>=s){c.push(a);continue}let d=[[u[12]-u[0]/2,u[12]+u[0]/2,u[13]-u[5]/2,u[13]+u[5]/2,u[14]-u[10]/2,u[14]+u[10]/2]],f=d[0];for(let p of n){let g=[];for(let x of d){if([0,2,4].some(w=>x[w]>=p[w+1]||x[w+1]<=p[w])){g.push(x);continue}let _=x.slice();for(let w of[0,2,4]){if(_[w]<p[w]){let E=_.slice();E[w+1]=_[w]=p[w],g.push(E)}if(_[w+1]>p[w+1]){let E=_.slice();E[w]=_[w+1]=p[w+1],g.push(E)}}}d=g}for(let p of d){if(p===f){c.push(a);continue}let[g,x,_,w,E,m]=p;Math.min(x-g,w-_,m-E)>.001&&c.push([new le().makeScale(x-g,w-_,m-E).setPosition((g+x)/2,(_+w)/2,(E+m)/2),h])}}e.set(r,c)}}function B2(e){function i(s,r,o,c,a){e((s+r)/2,a-.11,(o+c)/2,r-s,.22,c-o,9604741),e((s+r)/2,a+2.87,(o+c)/2,r-s,.15,c-o,14209730)}i(11.74,14.02,-52,-27.68,Ti),i(11.74,48.17,-27.68,-25.45,Ti),i(46.04,48.17,-25.45,28.1,Ti),A2(e,Ti),T_(e);for(let[s,r]of[[14,19.82],[21.78,28.9],[32.7,46.05]]){let o=r-s,c=Math.ceil(o/1.14),a=(s+r)/2;for(let l=0;l<=c;l++)e(s+l*o/c,Ti+.965,-25.5,.044,.45,.044,11646651);for(let l of[.86,1.18])e(a,Ti+l,-25.5,o,.052,.062,11646651)}e(30.025,Ti+.37,-25.49,32.05,.74,.17,14209730),e(30.025,Ti+.754,-25.49,32.05,.028,.194,15261899),e(46.05,Ti+.36,-25.2,.16,.72,.55,14209730);for(let s of[.88,1.19])e(46.05,Ti+s,-25.21,.068,.054,.62,11646651);T2(e,Ti);for(let s=-50;s<-34.5;s+=3.45){e(12.88,Ti+2.41,s,1.18,.06,.2,16119015);for(let r of[11.76,14])e(r,Ti+1.28,s,.055,2.56,.12,11646651)}}function T_(e){let t=(c,a,l,h,u,d,f)=>e(c,Ti+a,l,h,u,d,f);for(let c=16;c<46;c+=5.9){t(c,2.63,-26.56,.34,.35,2.24,14933452),t(c,2.52,-27.63,5.9,.58,.16,14933452),t(c,2.61,-25.5,5.9,.4,.18,14933452),t(c,1.35,-27.53,.42,2.7,.26,14933452),t(c,.075,-27.53,.44,.15,.29,4540745);for(let a=1;a<22;a++)t(c,.12*a,-27.391,.42,.007,.013,10065548);t(c+2.9,2.76,-26.55,1.25,.08,.18,16775906)}for(let c=1;c<10;c++)t(30.025,.077*c,-25.582,32.05,.009,.012,10065548);for(let c=0;c<90;c++)t(14+.355*c,.37,-25.582,.009,.74,.012,10065548);for(let c of[.9,2.39])t(30.8,c,-25.52,3.8,.29,.23,14933452);for(let c of[-1,1]){t(30.8+c*1.67,1.65,-25.52,.46,1.24,.23,14933452);for(let a=0;a<16;a++){let h=.32*(a+.5)/16,u=.32-Math.sqrt(.32*.32-h*h);for(let d of[-1,1])t(30.8+c*(1.44-.32+h),1.645+d*(.6-u/2),-25.52,.32/16,u,.23,14933452)}}let o=D2;t(o,.78,-25.86,1.96,.12,.64,10065548),t(o,.85,-25.86,1.73,.035,.48,4540745),t(o,1.03,-25.56,1.96,.53,.13,10065548);for(let c of[-1,1])t(o+c*.94,.65,-25.85,.11,1.3,.66,10065548),t(o+c*.43,1.12,-25.75,.047,.05,.26,11515574),t(o+c*.43,1.08,-25.88,.05,.11,.045,11515574);for(let c of N2){for(let a of[.37,.54,.72])t(c,a,-25.9,1.39,.024,.026,11515574);for(let a of[0,.14,.28])t(c,.37,-25.9+a,1.39,.022,.026,11515574);for(let a of[-.68,0,.68]){t(c+a,.55,-25.9,.028,.38,.027,11515574);for(let l of[.37,.72])t(c+a,l,-25.74,.025,.028,.34,11515574)}if(c===33.6)for(let a=-2;a<=2;a++)t(c+a*.26,.54,-25.74,.235,.3,.23,9849906),t(c+a*.26,.73,-25.74,.24,.16,.21,5268788)}t(48,1.27,-26.55,.12,2.54,2.12,3624018);for(let c of[-27.54,-26.58,-26.49,-25.54])t(47.91,1.25,c,.07,2.5,.064,11515574);for(let c of[.1,1.01,2.46])t(47.91,c,-26.54,.07,.08,2.05,11515574);for(let c of[-26.69,-26.39])t(47.85,1.13,c,.06,.34,.035,4540745)}var R2,P2,w_,I2,md,Ti,L2,D2,N2,z2=Ie(()=>{b2();C2();In();R2=32.28,P2=8,w_=.3,I2=.15,md=(P2+1)*I2,Ti=11.1+md,L2=[[11.74,14.02,-52,-25.45],[11.74,48.17,-27.68,-25.45],[46.04,48.17,-27.68,30.04],[43.84,46.04,28.1,32.6],[39.1,48.17,32.28,34.56]],D2=20.8,N2=[24.4,27.2,33.6,44.65]});function bi(e,t){if(e.lowerRun){let n=e.end-e.lowerRun,i=e.lowerRun*e.lowerGrade;return t>=n?-e.drop+Math.max(0,e.end-t)*e.lowerGrade:-(e.drop-i)*Math.max(0,t-e.start)/(n-e.start)}return-e.drop*Math.max(0,Math.min(1,(t-e.start)/(e.end-e.start)))}function gd(e,t){return Fi.find(n=>e>=n.start&&e<=n.end&&Math.abs(t-n.z)<n.half-.24)}function k2(e,t,n){for(let i of Fi){if(e===i.level&&t<i.end+.15)return t>=i.start-.16&&Math.abs(n-i.z)<i.half-.24;if(e===0){if(t>-84.9&&t<i.start&&Math.abs(n-i.z)<i.half-.24)return!(i.level===-2&&Math.abs(t+81)<.48&&Math.abs(n-i.z)<.37);if(t>=i.start&&t<i.end&&Math.abs(n-i.z)<i.half+.2)return!1}}return e===0&&t>=Fi[0].start-.3&&t<=Fi[0].end+.3&&n>49.11&&n<50.43||e===0&&(t>-76.96&&t<-65.92&&Math.abs(n-54.21)<.45||t>-78.89&&t<-65.51&&Math.abs(n-56.86)<.45||Math.abs(t+65.89)<.44&&n>55.38&&n<57.27||n>49.48&&n<56.55&&t<-80.16&&t>-80.96)?!1:e===0&&t>-80.56&&t<-78.83&&n>47.4&&n<56.64||e===0&&t>-80.56&&t<-66&&n>54.4&&n<56.64?!0:null}function G2(e,t,n){function c(p,g,x,_,w,E,m,v){let S=p.end-p.lowerRun;if(p.lowerRun&&g<S&&S<x){c(p,g,S,_,w,E,m,v),c(p,S,x,_,w,E,m,v);return}let y=bi(p,x)-bi(p,g),M=Math.atan2(y,x-g),A=new Mt(new te(Math.hypot(x-g,y),m,w),new Ot({color:v,roughness:.87}));A.rotation.z=M,A.position.set((g+x)/2+Math.sin(M)*m/2,(bi(p,g)+bi(p,x))/2+E-Math.cos(M)*m/2,_),A.receiveShadow=A.castShadow=!0,e.add(A)}for(let p of Fi){let R=function(L,Y,ut,rt,lt){let Lt=Math.round((Y-L)/.162),it=Math.round((rt-ut)/.162);for(let Q=0;Q<=Lt;Q++)t(L+Q*(Y-L)/Lt,(rt+ut)/2,y-lt,.062,rt-ut,.148,10262928);for(let Q=0;Q<=it;Q++)P(L,Y,ut+Q*(rt-ut)/it,lt,.063,.15)},N=function(L,Y,ut,rt,lt,Lt){let it=new te,Q=it.attributes.position;for(let at=0;at<Q.count;at++){let xt=Q.getX(at)<0?L:Y;Q.setY(at,Q.getY(at)<0?lt(xt):Lt(xt))}it.computeVertexNormals(),t((L+Y)/2,0,ut,Y-L,1,rt,10262928,it)},U=function(L,Y){let ut=Y.clone().sub(L),rt=L.clone().lerp(Y,.5);t(rt.x,rt.y,rt.z,1,ut.length(),1,12007720,V)[0].makeRotationFromQuaternion(new ii().setFromUnitVectors(new G(0,1,0),ut.normalize())).scale(new G(1,L.distanceTo(Y),1)).setPosition(rt)},{start:g,end:x,half:_,z:w,drop:E}=p,m=(g+x)/2,v=x-g,S=p.level===-2;c(p,g,x,w,_*2,0,.16,S?9472898:11183515),t((-82+g)/2,-.07,w,g+82,.14,2*_,10262928);for(let L of[-1,1]){let Y=w+L*(_+.09);if(S&&L===1){let ut=Fi[0].end;t((g+ut)/2,-E/2-.01,Y,ut-g,E+.07,.18,10262928);let rt=new Wn;rt.moveTo(ut,-E-.1);for(let lt of[ut,x-p.lowerRun,x])rt.lineTo(lt,bi(p,lt));rt.lineTo(x,-E-.1),rt.closePath(),t(0,0,Y-.09,1,1,1,10262928,new _i(rt,{depth:.18,bevelEnabled:!1}))}else S&&t(m,-E/2-.01,Y,v,E+.07,.18,10262928);c(p,g,x,w+L*(_-.08),.16,.09,.1,12695978),S&&t(m,1.52,Y,v,3.08,.18,10262928)}t(x-.1,-E+.026,w,.24,.036,2*_,3618873);for(let L=-_+.06;L<_;L+=.047)t(x-.1,-E+.05,w+L,.24,.017,.014,7828323);if(S){for(let Y=x-.51;Y>g+.12;Y-=.42)c(p,Y,Y+.112,w,5.68,.007,.01,5459537);for(let Y=g+.5;Y<Fi[0].end-1.2;Y+=2.4)c(p,Y,Y+1.2,w,.09,.014,.012,15458733);for(let Y of[-1,1])c(p,g,Fi[0].end,w+Y*2.64,.08,.017,.012,15131355);for(let Y=g+3;Y<-44.56;Y+=5){let rt=(Y<Fi[0].end?3.12:-.285)-.145;t(Y,rt,w,.28,.29,5.96,10262928),t(Y,rt-.17,w,.12,.065,1.24,16776423)}let L=new yi(16772828,46,18,1.7);L.position.set(g+10,bi(p,g+10)+2.24,w),e.add(L),t(-70,3.23,w,20,.22,6.02,10262928);continue}let y=w-_,M=-80.78,A=g+4.58,b=A+.19,P=(L,Y,ut,rt,lt,Lt,it=10262928)=>t((L+Y)/2,ut,y-rt,Y-L,lt,Lt,it);P(M,g,.166,.18,.34,.36),P(M,b,.945,.18,.57,.36),R(M,b,.34,.66,.41),R(M,b,1.23,3.21,.15),P(M,b,3.31,.23,.2,.5),P(M,b,1.65,.61,3.35,.08,4736836),P(A-.18,b,.33,.18,.88,.36),P(b,x,1.95,.295,2.82,.33),P(g,b,-1.49,.39,3.32,.16);let B=x-1.14,W=L=>bi(p,L)-.16;N(g,b,y-.12,.24,W,()=>.335),N(b,x,y-.079,.158,W,L=>bi(p,L)+.84),N(b,x,y-.14,.28,L=>bi(p,L)+1.42,()=>.64),N(b,x,y-.33,.08,W,()=>.64);let V=new pe(.068,.068,1,12),k=new G(B,bi(p,B)+1.02,y-.19);U(new G(b,bi(p,b)+1.02,y-.19),k),U(k,k.clone().setZ(y-.39)),t(B,k.y,y-.28,.186,.186,.046,7828323,new pe(.5,.5,1,16).rotateX(Math.PI/2)),t(x-.6,bi(p,x-.6)+1.24,y-.27,.18,.15,.09,15131355),t(M+.11,.77,y+.05,.24,1.54,.12,7828323);let F=y+.015;t(x-.05,.17,w,.46,.56,2.94,10262928),t(x+.12,.461,w,.17,.046,2.95,7828323),n(x-.05,w,.46,2.94);let H=[g+1,x-5.45,x-.18];for(let L of H){t(L,1.68,w+_+.27,.52,3.36,.52,10262928);for(let Y=1;Y<6;Y++)t(L,Y*.565,w+_+.27,.526,.012,.526,7828323);n(L,w+_+.27,.52,.52)}for(let L of[x,x+5.8,x+11.6]){t(L,1.72,F,.55,3.44,.56,10262928),n(L,F,.55,.56),t(L,3.14,w,.54,.43,3.68,10262928);for(let Y=1;Y<6;Y++)t(L,Y*.565,F,.556,.012,.566,7828323)}t(x+5.8,3.44,w,12.14,.22,3.81,10262928),t(x+5.8,3.19,w+_+.22,12.14,.34,.47,10262928);for(let L of[-.29,.29])t(x+5.8,2.87,w+L,12,.077,.045,7828323);for(let L=0;L<47;L++)t(x+L*.255,2.85,w,.035,.048,.6,7828323);for(let L=0;L<4;L++)t(x+5.8,2.94,w-.19+L*.12,12,.058,.073,4802113);for(let L=0;L<3;L++)t(x-3.45,.618+L*.052,y+.017,6.3,.04,.04,7828323);t(x-.37,1.98,y-.038,.043,2.81,.043,7828323);let j=document.createElement("canvas");j.width=192,j.height=512;let J=j.getContext("2d");J.fillStyle="#efce52",J.fillRect(0,0,192,512),J.fillStyle="#953737",J.font="bold 50px sans-serif",J.textAlign="center";for(let[L,Y]of["\u5B78\u7FD2\u751F\u6D3B\u79E9\u5E8F","\u91CD\u8996\u4EA4\u901A\u5B89\u5168"].entries())Array.from(Y).forEach((ut,rt)=>J.fillText(ut,137-L*82,62+rt*57));J.fillStyle="#373239";for(let L of[52,137])J.fillRect(L-16,445,32,30);J.fillRect(48,417,94,22),J.fillRect(43,385,21,45);let q=new an(j);q.colorSpace=ke;let K=new Mt(new nn(.43,1.15),new An({map:q}));K.position.set(x-.283,1.34,F),K.rotation.y=-Math.PI/2,e.add(K);let T=L=>.25-1.66*(L-g)/v;N(g,x,w+_+.085,.17,W,T),N(g,x,w+_+.195,.39,L=>T(L)-.085,L=>T(L)+.02),N(g,x,w+_+.56,.76,L=>T(L)-.48,T),N(g,x,w+_+.97,.15,L=>T(L)-.48,()=>.42);for(let L of H)t(L,T(L)/2,w+_+.27,.52,.6-T(L),.52,10262928);let z=new Za(1,0);for(let L=0;L<54;L++){let Y=g+.31+L*.302;if(!H.some(ut=>Math.abs(ut-Y)<.52)){t(Y,T(Y)+.24,w+_+.56,.36,.48,.52,4677429);for(let ut=0;ut<7;ut++){let rt=L*7+ut;t(Y+.15*Math.cos(rt*3.12),T(Y)+.42+.14*Math.sin(rt*3.7),w+_+.52+.22*Math.cos(rt*2.4),.205,.218,.222,[4349240,5667393,5795902,6520907][rt%4],z)}}}for(let L of[-1,1])t(x,-1.44,w+L*1.31,.46,3.4,.22,10262928);t(x,-.39,w,.52,.44,2.75,11774880),t(x-.28,-.39,w,.07,.39,2.73,7828323);for(let L of[-1,1])t(x-.322,-.39,w+L*1.356,.026,.39,.043,15131355);t(x-.34,-.39,w,.026,.24,.33,15131355);let C=new yi(16774106,8,7,2);C.position.set(x+1.5,-.95,w),e.add(C),t(x+1.4,-.32,w,.22,.08,1.65,16775909),t(x+1,-.14,w,2,.26,2.75,10262928),t(x+1,-1.56,w+1.36,2,3,.18,12502456)}for(let p of[37.62,40.8,43.98,46.24,49.35])t(-81,1.59,p,.45,3.22,p===40.8?.23:.32,10262928),n(-81,p,.45,.26);for(let[p,g]of[[39.22,2.93],[42.38,2.93],[47.8,2.72]]){t(-81,2.69,p,.37,.48,g,12040629),t(-81.22,2.85,p,.07,.21,.36,3354164),t(-81.27,2.85,p,.036,.09,.07,14502215);for(let x=0;x<4;x++)t(-81.22,2.45+x*.057,p,.04,.013,g,7828323)}t(-81,1.5,45.12,.41,3,2.04,10262928),t(-81.23,1.64,45.16,.05,.65,1.16,15131355);let a=document.createElement("canvas");a.width=512,a.height=288;let l=a.getContext("2d");l.fillStyle="#eeeae5",l.fillRect(0,0,512,288),l.textAlign="center",l.fillStyle="#253e65",l.font="bold 83px sans-serif",l.fillText("\u8ECA\u8F1B\u51FA\u5165\u53E3",256,108),l.fillText("\u8ACB\u52FF\u505C\u8ECA",256,210),l.font="41px sans-serif",l.fillText("\u5BB6\u9F4A\u9AD8\u4E2D",394,267);let h=new an(a);h.colorSpace=ke;let u=new Mt(new nn(1.16,.65),new An({map:h}));u.position.set(-81.265,1.64,45.16),u.rotation.y=-Math.PI/2,e.add(u),t(-81.25,1.02,45.15,.08,.33,.16,7828323),t(-81.27,2.27,46.19,.1,.2,.14,12466483),t(-80.62,1.14,49.45,.92,2.28,.09,3422525),t(-80.15,1.13,49.49,.056,2.26,.07,7828323),t(-80.44,1.71,49.51,.31,.18,.02,15131355),t(-72.43,.039,55.51,12.86,.062,2.21,12170409),t(-79.57,.039,52.91,1.92,.062,7.41,12170409),t(-79.48,.073,49.56,1.94,.015,.31,4472632);for(let p=0;p<44;p++)t(-80.41+p*.043,.088,49.56,.018,.019,.3,7828323);for(let p=0;p<33;p++)t(-80.43+p*.445,1.14,56.94,.22,1.54,.23,10262928);t(-79.55,.215,56.86,2.16,.43,.24,10262928),t(-80.62,.225,53.1,.23,.45,7.46,10262928),t(-80.62,1.1,51.2,.24,2.2,3.3,10262928);for(let p=0;p<9;p++)t(-80.62,1.14,52.99+p*.44,.24,1.54,.226,10262928);for(let p of[.18,.257])t(-80.47,p,53.04,.034,.034,7.14,7828323),t(-73.28,p,56.61,14.4,.034,.034,7828323);t(-77.46,1.8,49.32,1.98,.56,.31,10262928);for(let p=0;p<9;p++)t(-78.37+p*.226,2.69,49.32,.071,1.38,.25,10262928);for(let p=0;p<7;p++)t(-77.46,2.08+p*.213,49.32,1.98,.062,.25,10262928);n(-77.48,52.02,1.74,4.38),t(-77.48,.18,52.02,1.74,.36,4.38,10262928);let d=new pe(1,1,1,24);t(-77.62,.404,53.32,.56,.105,.56,9481404,d),t(-77.62,1.69,53.32,.087,2.51,.087,9677232,d),t(-77.62,.74,53.32,.092,.64,.092,8431295,d);let f=d.clone().rotateZ(Math.PI/2);t(-77.62,2.96,53.32,.14,.5,.5,10262928,f),t(-77.54,2.96,53.32,.022,.445,.445,9544613,f),t(-77.38,1.84,51.83,.46,3.68,.49,10262928),t(-77.38,.57,50.46,.45,.35,2.3,10262928);for(let p=0;p<=10;p++)t(-77.38,2.15,49.39+p*.22,.19,2.86,.069,10262928);for(let p=0;p<=13;p++)t(-77.38,.79+p*.215,50.49,.19,.07,2.33,10262928)}var Fi,V2=Ie(()=>{In();Fi=[{level:-1,z:47.8,half:1.35,start:-78.5,end:-61.56,drop:3.1},{level:-2,z:40.8,half:3,start:-79,end:-50.06,drop:6.2,lowerRun:7,lowerGrade:.15}]});function wc(e,t){return!(t>=41.26&&t<=46.31&&e>=-50.13&&e<-48.56)&&Math.abs(e- -46.1)>2.46||t<31.46||t>53.39?null:t>49.4?.07+.32*(53.39-t)/3.99:.39*Math.min(1,(t-31.46)/13.34)}function X2(e,t){return t>=41.26&&t<=46.31&&e>=-46.1-2.46-1.57&&e<-46.1-2.46+.48?t>41.64&&t<45.39&&e>-46.1-2.46-1.19:t<30||t>50.05||Math.abs(e- -46.1)>2.46+.14?null:Math.abs(e- -46.1)<2.46-.48}function Y2(e,t){for(let a=0;a<5;a++){let l=11.2+3.92*a,h=l+3.92/2,u=t(-48.32,l);e(-48.32,(u+2.79)/2,l,.31,2.79-u,.34,10262928),a>=3&&e(-48.32,u+.97,l,.43,1.94,.45,2512957),e(-48.82,2.67,l,1.49,.32,.37,12434096),e(-49.2,1.03,h,.15,3.31,3.92-.15,7960941);for(let d=0;d<25;d++)e(-49.11,-.4+d*.117,h,.046,.039,3.92-.24,11250325);e(-48.9,-.46,h,.81,.63,3.92-.16,12434096),e(-48.78,2.63,h,1.12,.19,3.92,12434096)}e(-48.13,2.8,21,.22,.22,19.6,6576721);let o=(53.39-31.46)/110;for(let a=0;a<110;a++){let l=31.46+(a+.5)*o,h=wc(-46.1,l);e(-46.1,h-.034,l,2*2.46,.068,o+2e-4,l<33?12156521:12434096)}for(let a of[-1,1]){let l=-46.1+a*2.378;if(a>0)e(l,1.65,38.5,.164,3.24,15.6,10262928);else{e(l,1.65,35.98,.164,3.24,10.56,10262928),e(l-1.57,1.65,43.78,.164,3.24,5.04,10262928),e(l-.77,1.65,41.26,1.57,3.24,.16,10262928),e(l-.77,3.31,43.78,1.57,.24,5.04,12434096);for(let h=0;h<26;h++){let u=41.26+(h+.5)*5.05/26;e(l-.77,wc(l-.77,u)-.17,u,1.57,.34,5.05/26+2e-4,12434096)}e(l-.89,.57,46.11,1.28,1.13,.42,10262928);for(let h of[-1.28,-.85,-.46]){e(l+h,1.27,46.11,.29,.27,.29,9983039);for(let u=0;u<7;u++)e(l+h+.09*Math.sin(u*2.4),1.49+u%3*.06,46.11+.09*Math.cos(u*2.4),.115,.16,.104,u%2?4809271:7576642)}}e(l,.59,47.97,.164,1.15,3.92,10262928),e(l,1.19,47.97,.22,.065,3.92,12434096);for(let h of[31,35.98,40.96,46.03])e(l,1.74,h,.39,3.48,.55,10262928)}for(let a of[31,35.98,40.96,46.03])if(e(-46.1,3.11,a,4.92,.4,.55,10262928),a<45)for(let l of[-1,1])e(-46.1+l*.94,3.15,a+2.48,1.27,.076,.21,16775134);e(-46.1,3.31,38.6,4.92,.24,15.4,12236463);for(let a of[45.62,46.17]){e(-46.1,2.69,a,4.77,.065,.05,5658197);for(let l of[-2.29,0,2.29])e(-46.1+l,2.9,a,.043,.39,.04,10262928)}for(let a=-10;a<=10;a++)e(-46.1+a*.235,2.74,45.895,.035,.056,.64,7697265);for(let a=0;a<4;a++)e(-46.1,2.81,45.72+a*.11,4.76,.072,.074,4539209);for(let a of[25.3,26.68]){e(-48.03,.25,a,.09,2.55,1.33,3427408);for(let l of[-.66,.66])e(-47.96,.25,a+l,.055,2.57,.055,13026236);for(let l of[.04,.12,1.51])e(-47.96,l,a,.05,.053,1.34,8301213)}for(let a of[18.9,20.56,22.25])for(let l=0;l<9;l++)e(-47.81,-.91+l*.091,a,.65,.085,1.48,3241824+l%2*528393);let c=-46.1-2.46;e(c+.25,1.57,34.92,.114,3.14,.114,9778731),e(c+.28,1.19,34.27,.25,1.41,.87,14078660);for(let a of[34.05,34.43])e(c+.42,1.72,a,.04,.12,.13,11218468);for(let a of[-1,1])for(let l=1;l<=4;l++)e(-46.1+a*(2.46-.164),l*.64,a<0?35.98:38.5,.016,.014,a<0?10.56:15.52,7761768);for(let a=0;a<103;a++){let l=31.95+a*.175,h=wc(-46.1,l)+.87;e(-46.1+2.46-.4,h,l,.058,.058,.18,7828323),a%5===0&&e(-46.1+2.46-.27,h-.044,l,.28,.05,.05,7828323)}for(let a of[39.66]){e(c+.206,2.18,a,.072,.74,1.59,6517888);for(let l of[1.79,2.57])e(c+.273,l,a,.143,.058,1.7,12434096)}for(let a of[37.8,35.8])e(-46.1-2.46+.21,1.54,a,.06,2.47,1.52,6380885),e(-46.1-2.46+.26,2.14,a,.045,.71,1.32,6517888);e(-46.1-2.46+.32,.67,36.92,.22,.65,.22,11810598),e(-46.1-2.46+.32,1.04,36.92,.13,.1,.11,5198419)}function j2(e,t,n,i){let s=(r,o)=>r>=fi&&r<Ys&&o>=_r&&o<=Jr;return!s(e,t)&&!s(n,i)?null:n<fi?i>_r+.25&&i<Jr-.25:n>Ys-.24||i<_r+.25||i>Jr-.25?!1:s(e,t)||e<fi}function Z2(e,t){if(e>=fi&&e<=Ys&&t>=_r&&t<=Jr)return Jf(e);if(e>=-47.5&&e<fi&&t>=_r&&t<=31.46){let n=(e+47.5)/(fi+47.5),i=(t-_r)/(31.46-_r);return-1.055+1.055*((1-n)*i+n*Math.max(0,(t-Jr)/(31.46-Jr)))}}function J2(e){let n=(i,s,r,o,c)=>{let[a]=e((fi+Ys)/2,Jf((fi+Ys)/2)+r,i,Ys-fi,o,s,c);a.elements[1]=1.12};n(29.49,1.7,-.09,.18,10262928);for(let i of[_r+.05,Jr-.05]){for(let s of[.68,.96])n(i,.046,s,.048,11646651);for(let s=0;s<=14;s++){let r=fi+s*(Ys-fi)/14;e(r,Jf(r)+.49,i,.05,.98,.05,11646651)}}for(let i of[.68,.96])e(Ys,i+.085,29.49,.05,.05,1.65,11646651);e(-36.9,-.56,30.44,15,1.31,.18,10262928);for(let i=0;i<12;i++){let s=fi+.63+i*1.25;e(s,-.52,30.33,1.22,1.17,.04,7828323);for(let r=0;r<15;r++)e(s,-1.04+r*.073,30.302,1.16,.052,.019,11646651);e(s-.61,-.52,30.31,.044,1.17,.046,4605001)}for(let i=0;i<9;i++)e(fi+.6+i*1.65,Jf(fi+.6+i*1.65)+.002,29.49,.012,.006,1.58,6906709);e(-36.9,-.04,30.96,15,.18,1.24,13945785),n(28.69,.08,-.64,1.25,8749949)}var H2,W2,q2,fi,Ys,_r,Jr,Jf,$2=Ie(()=>{H2=[-48.56,-43.64,.004,3.19,30,53.39],W2=[-46.1-2.46-1.57,-46.1-2.46+.04,.004,3.19,41.26,46.31];q2=[-49.29,-47.08,-1.08,2.69,11.15,30.02];fi=-44.4,Ys=-29.4,_r=28.64,Jr=30.34,Jf=e=>-1.035+(e-fi)/(Ys-fi)*1.12});function Qr(e,t,n,i,s,r,o=Kr){Q2.push({k:e,a:t,b:n,c:i,d:s,y:r}),vd.push([(t+n)/2,r-.1,(i+s)/2,n-t,.2,s-i,o])}function xd(e,t,n,i,s,r,o,c,a){let l=i/a,h=s/a,u=i?Math.abs(l):r,d=s?Math.abs(h):r;for(let f=0;f<a;f++){let p=t+l*(f+.5),g=n+h*(f+.5),x=o+(c-o)*(f+1)/a;Qr(e,p-u/2,p+u/2,g-d/2,g+d/2,x,12498347),vd.push([p-l*.39,x+.002,g-h*.39,i?.028:r-.06,.005,s?.028:r-.06,13289147])}}function $f(e,t,n){if(!(t<39||t>51.6||n<21||n>34.56))return Q2.find(i=>i.k===e&&yd(t,n,i.a-1e-7,i.b+1e-7,i.c-1e-7,i.d+1e-7))?.y}function Md(e,t,n,i,s){if(e<0||Math.max(t,i)<38.9||Math.min(n,s)>34.7)return null;let r=$f(e,t,n),o=e;i>39.3&&i<41.1&&(n<32.28&&s>=32.28&&e<4&&o++,n>=32.28&&s<32.28&&e>0&&o--);let c=$f(o,i,s);return c===void 0?r!==void 0&&!(e>0&&e<4&&i<39&&s>32.65&&s<34.17)&&!(e===3&&s<28.1&&i>46.36&&i<47.82)||yd(i,s,39,48.16,28.1,34.56)||e!==3&&yd(i,s,46.04,48.17,21,28.1)?!1:null:r===void 0&&!(e>0&&e<4&&t<39&&s>32.65&&s<34.17)&&!(e===3&&n<28.1&&i>46.36&&i<47.82)||r!==void 0&&Math.abs(r-c)>.205||e===1&&i>47.52&&s>27.89&&s<30.06||s<28.42&&i<46.35||i<39.6&&s<32.62||i>47.8&&s<31||s<28.42&&(i<46.38||s<21.35)||e===4&&i<39.34||s>34.21||s<32.65&&s>=32.28&&(i<39.64||i>40.81&&i<44.16||i>45.73)||s>=29.58&&s<32.28&&(i>40.8&&i<44.15||i>45.73&&i<46.36)||i>41.08&&i<43.12&&s>32&&s<33.05||i>44.15&&i<45.6&&s>33.95||e===2&&i>51.22||e!==2&&i>47.84?!1:o}function em(e){for(let n of vd)e(...n);function t(n,i,s,r,o,c){let a=Math.ceil(Math.hypot(s-n,r-i)/.11);for(let l=0;l<a;l++){let h=(l+.5)/a,u=n+(s-n)*h,d=i+(r-i)*h,f=o+(c-o)*h;for(let p of[.63,.93])e(u,f+p,d,Math.abs(s-n)/a+.05,.064,Math.abs(r-i)/a+.05,$r);l%7===0&&e(u,f+.44,d,.05,1.02,.05,$r)}}for(let n=0;n<4;n++){let i=ln(n),s=i+K2[n],r=s-(n===3?.15:0),o=ln(n+1),c=Math.round((o-r)/.166),a=r+(o-r)*Math.round(c*.55)/c;t(43.84,28.19,41.1,28.19,r,a),t(41.1,28.19,39.39,28.19,a,a),t(39.39,28.19,39.39,29.88,a,a);for(let l of[39.39,41.02])t(l,29.88,l,32.28,a,o);if(t(41.1,29.8,43.84,29.8,a,r),t(43.84,28.19,46.05,28.19,r,r),e(44.94,r+.19,28.18,2.2,.38,.16,Kr),e(42.48,i+2.1,30.01,2.68,4.2,.19,Kr),e(43.76,i+2.1,31.14,.16,4.2,2.28,Kr),e(46.11,i+2.1,31.14,.14,4.2,2.28,hi),e(47.16,i+1.71,32.18,2.13,3.42,.18,hi),n&&t(43.94,29.88,43.94,29.88+_d[n]*.3,r,i),n===3)e(47.12,s+1.36,29.97,2.12,2.72,.12,hi),e(48.1,s+1.36,29.03,.14,2.72,1.92,hi),e(47.11,s+2.8,29.06,2.12,.16,1.94,hi);else{e(47.1,s+2.94,25.53,2.14,.13,9.06,hi),e(47.1,s+1.45,21,2.14,2.9,.1,hi),t(46.14,21,46.14,28.1,s,s);for(let l=0;l<3;l++){let h=22.52+l*3.01;e(48.1,s+1.42,h,.13,2.84,2.99,hi),e(48,s+1.59,h,.07,1.4,2.45,Tc);for(let u of[-1.21,0,1.21])e(47.95,s+1.59,h+u,.07,1.44,.044,$r);e(46.2,s+1.45,h-1.44,.3,2.9,.24,hi)}}if(n===1){e(48,s+1.52,29.03,.28,1.45,1.8,9594954),e(47.84,s+1.52,29.03,.06,1.32,1.68,6510408);for(let l=0;l<6;l++)e(47.78,s+1.32,28.35+l*.26,.1,.36+l%3*.11,.16,13940092)}}for(let n=1;n<=4;n++){let i=ln(n);e(43.6,i+1.6,34.63,9.2,3.2,.15,Kr),e(43.6,i+3.07,33.42,9.2,.13,2.28,hi);for(let s=0;s<30;s++)e(39.1+s*.31,i+.003,33.42,.009,.006,2.27,6711146);for(let s=0;s<7;s++)e(43.6,i+.003,32.47+s*.31,9.2,.006,.008,6711146);e(40.9,i+1.61,34.49,3.58,1.46,.09,Tc);for(let s=0;s<5;s++)e(39.13+s*.89,i+1.61,34.43,.046,1.5,.05,$r);e(40.9,i+.86,34.43,3.6,.08,.26,hi),e(39.45,i+.37,34.37,.18,.65,.18,11807528),e(45.26,i+1.53,34.42,.1,3.06,.1,10628643),e(44.75,i+1.19,34.46,.75,1.07,.16,hi);for(let s of[44.55,44.98])e(s,i+1.53,34.36,.08,.08,.04,11153456);if(e(42.1,i+.85,32.32,.72,1.7,.52,$r),e(42.1,i+1.12,32.6,.57,.7,.05,bc),e(42.1,i+.85,32.68,.52,.05,.22,$r),n===4&&(e(44.65,i+1.55,32.24,7.1,3.1,.15,hi),e(39,i+1.55,33.42,.12,3.1,2.28,hi)),n===1||n===2){for(let s of[-1,0,1])e(40.82+s,i+1.48,34.41,.59,.67,.025,s===1?13879470:13619147);for(let s=0;s<6;s++)e(40.82,i+1.71-s*.072,34.39,.42,.015,.02,Tc)}e(47.83,i+2.65,33.42,.96,.06,.18,16314067),n!==2&&e(48.18,i+1.5,33.42,.12,3,2.28,hi)}for(let n of[32.31,34.53])e(50.7,8.92,n,5.02,3.04,.09,hi);e(50.7,10.43,33.42,5.02,.12,2.28,Kr),e(50.67,7.33,33.42,5,.14,2.28,bc),e(50,8.91,32.39,3.35,1.4,.08,3363397),e(50,8.96,34.44,3.35,1.56,.08,Tc);for(let n=0;n<4;n++)e(48.4+n*1.04,8.96,34.37,.044,1.6,.08,$r);for(let n=0;n<6;n++)e(51.75+n*.26,7.47+n*.16,33.42,.26,.16,2.11,6644324),e(51.64+n*.26,7.555+n*.16,33.42,.04,.01,2.09,12631480);e(53.11,9.35,33.42,.05,1.28,2.04,Tc),e(53.17,8.9,33.42,.09,3,2.24,Kr)}var K2,_d,Q2,vd,Kr,hi,$r,bc,Tc,yd,tm,nm=Ie(()=>{jf();K2=[.42,.68,1.19,1.35],_d=[0,4,7,8],Q2=[],vd=[],Kr=10262928,hi=14209730,$r=11646651,bc=5790561,Tc=4478051,yd=(e,t,n,i,s,r)=>e>=n&&e<=i&&t>=s&&t<=r;for(let e=0;e<=4;e++){let t=ln(e);if(e&&Qr(e,39,48.2,32.28,34.56,t,bc),e===4)break;let n=t+K2[e],i=n-(e===3?.15:0);if(e){let a=29.88+_d[e]*.3;a<32.28&&Qr(e,43.84,46.04,a,32.28,t,bc),xd(e,44.94,a,0,29.88-a,2.2,t,i,_d[e]),e===2&&Qr(e,48.2,51.6,32.28,34.56,t,bc)}Qr(e,43.84,46.04,28.1,29.88,i),Qr(e,46.04,48.17,e===3?28.1:21,30.04,n);let s=ln(e+1),r=Math.round((s-i)/.166),o=Math.round(r*.55),c=i+(s-i)*o/r;xd(e,43.84,28.99,-2.74,0,1.78,i,c,o),Qr(e,39.3,41.1,28.1,29.88,c),xd(e,40.2,29.88,0,2.4,1.8,c,s,r-o)}tm=[[39,48.2,.21,17.7,28.1,34.56],[46.04,48.17,.21,12.42,21,28.1],[48.2,53.2,7.18,10.45,32.28,34.56]]});function im(e,t,n){let i=new Map,s=(r,o,c)=>r*1e4+(o+20)*100+c;for(let r of t)for(let[o]of e.get(r)||[]){let c=o.elements;if(c[1]||c[2]||c[4]||c[6]||c[8]||c[9])continue;let a=Math.abs(c[0])/2+.16,l=Math.abs(c[10])/2+.16,h=Math.abs(c[5])/2,u=Math.max(-20.6,c[12]-a),d=Math.min(18,c[12]+a),f=Math.max(29.9,c[14]-l),p=Math.min(48,c[14]+l);if(u>d||f>p)continue;let g=[u,d,f,p];for(let x=1;x<=4;x++){let _=n(x);if(!(c[13]+h<=_+.23||c[13]-h>=_+1.8))for(let w=Math.floor(u);w<=d;w++)for(let E=Math.floor(f);E<=p;E++){let m=s(x,w,E);i.has(m)||i.set(m,[]),i.get(m).push(g)}}}return(r,o,c)=>{if(o<-20.6||o>18||c<29.9||c>48)return!1;let a=i.get(s(r,Math.floor(o),Math.floor(c)));return!!a&&a.some(([l,h,u,d])=>o>=l&&o<=h&&c>=u&&c<=d)}}var sm=Ie(()=>{});function wn(e,t,n,i,s,r,o=Yt,c=[t+.29,n-.29,i+.29,s-.29]){o&&am.push([t,n,i,s,r,o]),Js(e,...c,r)}function Zs(e,t,n,i,s,r,o,c,a,l){let h=Math.hypot(i,s),u=i/h,d=s/h,f=(_,w)=>Math.min(1,Math.max(0,((_-t)*u+(w-n)*d)/h)),p=(_,w)=>o+(c-o)*(a?Math.min(a,1+Math.floor(f(_,w)*a))/a:f(_,w)),g=Math.abs(d)*(r/2-.27),x=Math.abs(u)*(r/2-.27);Js(e,Math.min(t,t+i)-g,Math.max(t,t+i)+g,Math.min(n,n+s)-x,Math.max(n,n+s)+x,p),cm.push({x:t,z:n,dx:i,dz:s,w:r,a:o,b:c,count:a,c:l,length:h,ex:u,ez:d})}function lm(e){let t=($n[e+1]-$n[e])/25;return[$n[e]+5*t,$n[e]+20*t]}function Sd(e,t,n){for(let i of om)if(e===i.k&&js(t,n,i.l-1e-6,i.r+1e-6,i.n-1e-6,i.s+1e-6))return typeof i.h=="function"?i.h(t,n):i.h}function wd(e,t,n){return Sd(e,t,n)}function Td(e,t,n,i,s){if(e===0&&js(i,s,-48.49,-43.72,56.99,57.57)||e===0&&js(i,s,-81.46,-80.42,45.44,49.31))return!1;if(e<0||e>3)return null;if(js(i,s,-56.65,-52.08,43.75,45)&&js(t,n,-56.66,-52,43.74,45.1)){if(e===0&&t<-53.03&&i>=-53.03)return 1;if(e===1&&t>=-53.03&&i<-53.03&&s>=43.75&&s<=44.99)return 0}if(e===1&&js(i,s,-56.54,-53.03,43.43,45.36))return!1;if(e>0&&i>14.91&&i<16.23&&Math.abs(s+41.2)<.1){if(n<-41.2&&s>=-41.2&&e<3)return e+1;if(n>=-41.2&&s<-41.2&&e>1)return e-1;if(n>=-41.2&&s<-41.2)return!1}let r=Sd(e,t,n),o=Sd(e,i,s);return o!==void 0?e===0&&js(i,s,-50.54,-48.02,45.95,46.96)||e===1&&i>-49.84&&i<-49.3&&s>-9.62&&s<-7.04||e===1&&js(i,s,10.53,11.84,-41.2,-40.32)||e>0&&s>-39.27&&s<-37.8&&(Math.abs(i-14.35)<.34||Math.abs(i-19.24)<.34)||e>0&&js(i,s,14.44,15.17,-38.63,-37.81)||e===1&&(Math.abs(i-1.98)<.51||Math.abs(i-8.69)<.51)&&s>-29.49&&s<-28.46||r!==void 0&&Math.abs(r-o)>.2||e===0&&r===void 0&&i<-49&&s<49||e===1&&i>-49.2&&i<-48.74&&s>30.12&&s<31.32||e===1&&i<-49.12&&i>-49.68&&s>30.12&&s<31.43||e===1&&i>-48.27&&i<-47.64&&s>-11.73&&s<-11.33||e===1&&r===void 0&&i>-49.94&&s>20&&s<31.88?!1:e:r===void 0||e===0&&(n>53||t>-48.4)||e===1&&(t<-49.9&&n>32.7||t<-49.9&&n>18&&n<20||t<-49.7&&n>11.5&&n<12||t<-52&&n>40.65&&n<41.04)||e===3&&(n>-37.75||i>12.07&&i<13.68&&s<=-41.19)?null:!1}function fm(e,t){function n(f,p,g,x,_,w,E=.16){e((f+p)/2,_-E/2,(g+x)/2,p-f,E,x-g,w)}function i(f,p,g,x,_,w,E=Je){e((f+p)/2,_+w/2,(g+x)/2,p-f,w,x-g,E)}function s(f,p,g,x,_,w,E,m){let v=x-f,S=w-g,y=Math.hypot(v,S),[M]=e((f+x)/2,(p+_)/2,(g+w)/2,y,E,E,m),A=new le().makeRotationY(-Math.atan2(S,v)).multiply(new le().makeRotationZ(Math.atan2(_-p,y)));A.scale({x:Math.hypot(y,_-p),y:E,z:E}),M.copy(A.setPosition((f+x)/2,(p+_)/2,(g+w)/2))}function r(f,p,g,x,_,w=_,E=Dt,m=!1){let v=Math.hypot(g-f,x-p),S=Math.ceil(v/(m?.16:1.22));for(let y of[.1,.77,1.03])s(f,_+y,p,g,w+y,x,.047,y>1&&E===Dt?de:E);for(let y=0;y<=S;y++){let M=y/S,A=m&&y%7?.021:.046;e(f+(g-f)*M,_+(w-_)*M+.52,p+(x-p)*M,A,1.04,A,E)}}for(let[f,p,g,x,_,w]of am)if(n(f,p,g,x,_,w),w===Cs){let E=Math.ceil((x-g)/.105);for(let m=0;m<E;m++)e((f+p)/2,_+.002,g+(m+.5)*(x-g)/E,p-f,.004,.007,3681576)}for(let{x:f,z:p,dx:g,dz:x,w:_,a:w,b:E,count:m,c:v,length:S,ex:y,ez:M}of cm){let A=m||Math.ceil(S/.105);for(let b=0;b<A;b++){let P=(b+.5)/A,R=w+(E-w)*(m?(b+1)/A:P),B=m?.21:.135,[N]=e(f+g*P,R-B/2,p+x*P,g?S/A:_,B,g?_:S/A,m?v:[7033158,8412491,7952199][b%3]);m?e(f+g*b/A+y*.024,R+.002,p+x*b/A+M*.024,g?.024:_-.06,.005,g?_-.06:.024,Fe):N.multiply(new le().makeScale(g?.967:1,1,x?.967:1))}for(let b of[-1,1]){let P=f+M*b*(_/2-.067),R=p-y*b*(_/2-.067);if(f===-50.7&&b===-1){let[B]=e(P+g/2,(w+E)/2+.17,R,S,.57,.13,Yt);B.elements[1]=w-E;for(let N of[.56,.75,.93])s(P,w+N,R,P+g,E+N,R,.044,4736325);for(let N=0;N<=4;N++)e(P+g*N/4,w+(E-w)*N/4+.68,R,.047,.55,.047,4736325)}else if(v===Jo||f===-50.7&&b===1||f===-55.34&&b===-1){let B=-M*b*.024,N=y*b*.024;s(P+B,w+.91,R+N,P+g+B,E+.91,R+x+N,.044,de);for(let W=0;W<=Math.ceil(S);W++){let V=W/Math.ceil(S),k=w+(E-w)*V+.86;e(P+g*V,k,R+x*V,g?.036:.16,.09,g?.16:.036,de)}}else r(P,R,P+g,R+x,w,E,m?de:Dt,!m);s(P,w-.06,R,P+g,E-.06,R+x,.14,m?Yt:Fe)}}i(-51.76,-51.63,40.9,45.38,3.7,2.91,Yt),i(-53.03,-51.65,45.27,45.38,3.7,2.91,Yt),n(-56.53,-51.65,43.35,48.17,6.68,Dt),n(3.5,11.74,-27.68,-25.45,$n[3],Yt),n(3.5,11.74,-27.68,-25.45,$n[3]+2.87,Je),i(3.5,11.74,-25.59,-25.44,$n[3],.75),r(3.61,-25.51,11.74,-25.51,$n[3]+.16,$n[3]+.16,de),r(3.62,-27.67,3.62,-25.51,$n[3]);for(let f of[3.65,6.71,10.01])e(f,13.81,-27.54,.25,2.72,.23,Je);for(let f=0;f<44;f++)e(-80.78,.025+f*.049,47.8,.074,.048,2.57,f%2?9673372:10988974);for(let f=0;f<23;f++)e(-81.14,2.15+f*.019,47.8,.06,.016,2.57,8685699);for(let f=0;f<17;f++)e(-80.64,1.12,49.78+f*.19,.19,1.84,.115,7433829);e(-81.01,1.09,46.05,.31,2.18,.86,3490386),e(-60.82,-1.94,46.59,.68,1.26,.24,Dt);for(let f of[-.14,.14])e(-60.82+f,-1.54,46.72,.098,.09,.035,to);for(let f=0;f<5;f++){let p=-65+f*2.68;e(p,.55,54.2,.37,1.09,.38,Yt),e(p+1.31,.44,54.2,2.27,.87,.24,Yt)}for(let f=0;f<16;f++){let p=f*Math.PI/32;e(-49.4+1.96*Math.sin(p),.51,52.34+1.96*Math.cos(p),.24,1,.24,Yt)}let o=new Xn(.305,.028,6,24),c=new Ot({color:2172458});for(let f=0;f<3;f++){let p=-58.8+f*1.52,g=48.84;for(let x of[-.49,.49]){let _=new Mt(o,c);_.position.set(p+x,-2.775,g),t.add(_);for(let w=0;w<4;w++){let E=.29*Math.cos(w*Math.PI/4),m=.29*Math.sin(w*Math.PI/4);s(p+x-E,-2.775-m,g,p+x+E,-2.775+m,g,.01,de)}}for(let x of[-.49,.49])s(p+x,-2.77,g,p+x*.54,-2.25,g,.04,Fe);s(p-.28,-2.28,g,p+.28,-2.28,g,.04,de),s(p-.49,-2.77,g,p,-2.72,g,.03,de),s(p,-2.72,g,p+.28,-2.28,g,.045,de),s(p,-2.72,g,p-.28,-2.28,g,.035,Fe),e(p+.27,-2.24,g,.23,.063,.14,3288876),e(p-.29,-2.24,g,.045,.05,.43,Fe)}e(-60.81,-1.98,46.73,.61,.9,.024,13617849),e(-60.81,-1.56,46.75,.37,.07,.026,to),e(-61.43,-.55,47.8,.48,.48,2.72,Yt);for(let f=0;f<21;f++)e(-48.2+f*.21,1.02,57.26,.158,1.97,.11,3423037);for(let f of[.25,1.68])e(-46.1,f,57.36,4.48,.1,.12,Fe);for(let f=0;f<10;f++)e(-48+f*.42,1.53,57.19,.38,.08,.024,f%2?Fe:14460996);e(-60.5,.071,56.34,27.4,.009,.12,Fe);for(let f=0;f<39;f++)e(-53-f*.57,.075,56.34,.029,.01,.13,de);e(-56,.2,53.42,12,.26,1.45,10508870);for(let f=0;f<31;f++)e(-62+f*.4,.332,53.42,.009,.005,1.45,Je);for(let f=0;f<4;f++)e(-56,.332,52.75+.4*f,12,.005,.01,Je);e(-59.94,-2.75,49.01,.19,.69,.19,to),e(-59.94,-2.38,49.01,.25,.08,.1,Fe),e(-59.94,-2.21,49.15,.35,.19,.04,Dt);for(let f=0;f<5;f++)e(-58.8+f*1.05,-3.087,50.21,.05,.013,2.04,Dt);e(-80.75,1.13,46.05,.07,2.26,.85,3359574),e(-80.7,1.42,46.05,.02,.14,.36,Dt);for(let f=0;f<12;f++)e(-80.79,2.21+f*.021,47.8,.03,.018,2.51,12895935);for(let[f,p,g,x,_,w,E]of[[-50.7,47.22,-3.45,0,1.86,.36,2.364],[-55.34,46.29,0,-1.92,2.36,2.364,3.7]]){let[m]=e(f+g/2,(w+E)/2-.21,p+x/2,Math.abs(g)||_,.17,Math.abs(x)||_,Yt);m.elements[g?1:9]=w-E}for(let f=0;f<4;f++)e(-52.24+f*.095,6.29,42.13,.067,.058,6.22,Fe);for(let f=0;f<25;f++)e(-52.1,6.24,39.14+f*.245,.54,.04,.04,de);e(-51.85,4.98,42.1,.16,1.25,.77,Dt);for(let f of[41.9,42.28])e(-51.94,5.39,f,.035,.11,.11,to);for(let f=0;f<8;f++)e(-56.57,1.28+.27*f,45.13,.13,.068,2.1,Je);for(let f=0;f<9;f++)e(-56.57,2.24,44.06+.27*f,.13,2.02,.07,Je);e(-48.22,1.79,46.55,.4,2.9,.4,Yt),e(-48.55,1.19,46.63,.43,1.67,.44,9339255),e(-48.78,1.58,46.63,.035,.63,.37,4341312),e(-48.8,1.8,46.63,.024,.085,.18,11348261),e(-48.8,1.28,46.63,.13,.048,.32,de);for(let f=0;f<7;f++)e(-50.54+f*.31,.364,47.38,.009,.009,2.79,14992547);for(let f=0;f<9;f++)e(-49.63,.364,46.08+f*.31,2.13,.009,.009,14992547);e(-49.62,1.1,46.32,1.3,.062,.5,9332556);for(let f of[-50.18,-49.06])for(let p of[46.14,46.5])e(f,.73,p,.038,.74,.038,de);e(-49.1,.53,46.35,.44,.34,.38,13406878),i(-50.8,-48.46,45.92,46.02,.36,1.71,Yt),e(-49.63,2.49,45.98,2.35,.82,.05,Zo);for(let f=0;f<5;f++)e(-50.77+f*.57,2.5,46.03,.044,.9,.05,Dt);for(let f of[46.36,46.84])e(-49.56,3.04,f,2.58,.08,.064,de);for(let f=0;f<11;f++)e(-50.76+f*.24,3.05,46.6,.045,.05,.52,de);i(-56.59,-50.69,48.16,48.32,.36,3.04,Yt);for(let f=0;f<=10;f++)e(-56.53+.236*f,4.55,48.17,.078,2.32,.12,Je);for(let f=0;f<=10;f++)e(-55.35,3.4+f*.23,48.17,2.42,.076,.12,Je);e(-55.35,3.38,48.18,2.42,.15,.23,Yt),i(-54.12,-51.64,48.16,48.32,3.4,3.21,Yt),i(-56.53,-54.12,48.16,48.32,5.7,.91,Yt),i(-56.66,-56.53,43.44,48.18,5.7,.91,Yt),i(-51.64,-50.69,48.16,48.32,5.28,1.33,Yt),e(-55.32,2.87,48.11,.74,.13,.1,Dt);for(let f of[-56.06,-54.82])e(f,3.22,48.02,.043,.092,.23,de);i(-54.15,-50.71,43.46,43.58,.27,3.28,Dt),i(-50.83,-50.71,43.58,46.26,.27,3.28,Dt);for(let f=0;f<11;f++){let p=-53.99+f*.284;e(p,.34+f*.079,44.99,.284,.16,2.8,12498347),e(p-.12,.425+f*.079,44.99,.034,.009,2.79,Fe)}for(let f of[44.34,45.44]){e(-50.85,2.29,f,.05,.96,.78,Zo),e(-50.91,2.29,f,.13,.05,.83,Fe);for(let p of[-.4,.4])e(-50.9,2.3,f+p,.11,1,.045,Fe)}for(let f of[43.68,44.04])e(-52.65,1.87,f,3.43,.046,.046,Fe),e(-53.84,2.66,f,.046,1.57,.046,Fe);for(let f=0;f<13;f++)e(-53.96+f*.25,1.87,43.86,.04,.044,.41,de);for(let f=0;f<7;f++)e(-53.84,1.91+f*.23,43.86,.044,.04,.41,de);for(let f=0;f<4;f++)e(-52.45,1.94,43.72+f*.086,3.16,.04,.04,5854798);n(-51.64,-48.05,46.02,48.2,3.63,Dt,.22);let[a]=e(-52.895,4.36,47.22,2.51,.21,1.89,Dt);a.elements[1]=-2.51*(2.364-.36)/3.45,i(-54.15,-51.64,46.21,46.32,3.51,1.86,Dt),i(-51.64,-48.05,46.02,46.14,3.4,1.88,Yt),i(-51.64,-48.05,48.16,48.3,3.4,1.88,Yt),i(-54.15,-51.64,46.32,48.16,5.37,.19,Dt),i(-54.15,-53.01,45.24,45.37,3.5,.53,Yt),e(-50.81,2.94,47.22,.26,.39,1.87,Yt),e(-50.66,2.71,47.22,.08,.1,1.87,de);for(let f=0;f<7;f++)e(-49.95+f*.116,1.152,46.31,.102,.033,.41,f%2?6517888:Je);e(-49.17,1.19,46.31,.29,.13,.32,12542592),i(-56.68,-56.53,43.75,48.19,.34,2.94,Yt);for(let f=0;f<17;f++)e(-56.6,4.5,43.78+.27*f,.14,2.46,.073,Je);for(let f=0;f<10;f++)e(-56.6,3.28+.27*f,45.97,.14,.069,4.41,Je);e(-56.51,3.13,47.13,.04,.38,.31,Dt);for(let f of[-1,1])e(-56.48,3.13+f*.085,47.13,.024,.14,.21,f===1?15051584:to);i(-56.53,-53.05,43.35,43.46,3.7,2.96,Yt),e(-55.35,4.94,43.47,1.16,2.48,.036,9483983);for(let f of[-55.96,-54.74])e(f,4.96,43.52,.075,2.55,.1,Dt);for(let f of[5.87,6.23])e(-55.35,f,43.52,1.22,.07,.1,Dt);for(let f=0;f<14;f++)e(-55.35,4.49+f*.07,43.55,1.1,.062,.07,11823666);e(-54.5,5.32,43.48,.24,.24,.035,3561879),e(-55.29,6.47,44.58,.2,.05,1.3,Dt),n(-51.56,-49.5,36.45,37.54,3.712,12434096),i(-51.56,-49.5,37.43,37.54,3.7,2.94,13882308),e(-50.54,6.37,36.52,1.91,.53,.095,Zo);for(let f of[-51.48,-50.54,-49.6])e(f,5.18,36.49,.067,2.95,.115,Dt);for(let f of[6.07,6.66])e(-50.54,f,36.49,1.98,.055,.12,Dt);for(let f=0;f<15;f++)e(-50.46+.056*f,4.89,36.53,.053,2.31,.092,f%2?Dt:11913150);e(-51.42,4.9,36.95,.068,2.28,.91,12567994),i(-56.53,-54.15,48.03,48.16,2.364,1.03,Yt),s(-56.35,3.26,47.9,-54.2,3.26,47.9,.048,de),s(-56.35,3.26,47.9,-56.35,3.26,46.29,.047,de);for(let f of[46.54,47.61])e(-56.46,3.21,f,.23,.047,.05,de);i(-54.29,-53.03,42.66,43.35,3.7,2.96,Yt),i(-53.07,-53.03,42.52,42.66,3.7,2.96,Yt);for(let f=1;f<6;f++)e(-53.65,3.7+.49*f,42.651,1.23,.014,.018,Fe);e(-53.48,5.1,42.63,.29,.17,.027,Je),e(-52.32,3.52,45.31,1.42,.21,.18,Dt),e(-53.65,3.52,44.34,1.08,.21,.18,Dt),i(-53.09,-52.95,44.35,45.36,3.4,.66,Yt);for(let f of[4.16,4.36,4.58])e(-53.02,f,44.85,.042,.048,1.08,Fe);for(let f of[-52.87,-52.46])e(f,3.3,44.58,.043,.045,1.38,de),e(f,2.6,43.92,.043,1.36,.046,Fe);for(let f=0;f<7;f++)e(-52.66,3.28,43.92+f*.21,.45,.046,.046,Fe),e(-52.66,3.24-f*.205,43.92,.45,.046,.046,de);e(-53.58,6.41,42.61,1.15,.34,.23,Yt),e(-53.21,6.43,41.26,.29,.43,2.9,Yt),e(-53.92,6.56,40.62,1.56,.34,.29,Yt),e(-52.39,6.55,42.76,1.42,.22,.27,Yt);for(let f of[-52.37,-51.84])e(f,6.26,42.07,.05,.12,6.1,Fe);for(let f=0;f<6;f++)e(-52.31+f*.082,6.32,42.07,.045,.061,6.1,3815735);r(-54.1,45.32,-53.03,45.32,3.7),e(-49.51,4.09,30.63,.31,.77,.31,Yt),r(-49.51,30.64,-49.51,31.17,3.7,3.7,de),r(-49.15,30.16,-48.8,30.16,3.7),r(-46.81,30.14,-46.81,32.04,3.7),r(-46.81,32.04,-49.77,32.04,3.7),r(-46.81,18.11,-46.81,19.96,ve),r(-49.14,18.11,-46.81,18.11,ve);for(let f of[20,23.5,27,30])e(-46.91,1.54,f,.21,3.08,.21,Yt);function l(f,p,g,x=!1){let _=(w,E,m,v,S)=>e(f+(x?w:0),g+E,p+(x?0:w),x?m:.1,v,x?.1:m,S);_(0,1.15,1.49,2.3,Zo);for(let w of[-.75,0,.75])_(w,1.16,.13,2.36,de);for(let w of[.12,.96,2.32])e(f,g+w,p,x?1.63:.14,.09,x?.14:1.63,Dt)}l(-51.72,19,ve),e(-51.14,ve+.012,19,.68,.024,1.16,9123130),i(-51.99,-51.84,-14.4,11.2,ve,3.04),n(-52,-49.12,-14.4,11.2,ve+3.17,Je);for(let f=0;f<=6;f++){let p=10.8-f*4;e(-51.68,ve+1.52,p,.48,3.04,.48,Je),e(-50.5,ve+2.91,p,2.72,.28,.4,Dt),f<5&&l(-51.8,p-1.4,ve)}for(let[f,p]of[[-14.4,-11.73],[-7.16,11.21]])i(-49.32,-49.16,f,p,ve,.87),r(-49.22,f,-49.22,p,ve+.24);i(-49.35,-49.14,-6.4,-5.91,ve,3),i(-49.35,-49.14,-3.52,-3.16,ve,3),i(-51.92,-49.16,-14.45,-14.31,ve,.88),e(-50.54,ve+1.89,-14.37,2.76,2.02,.08,11254977);for(let f of[1,2.22,2.87])e(-50.54,ve+f,-14.28,2.76,.062,.06,7685206);for(let f of[-51.75,-50.54,-49.27])e(f,ve+1.92,-14.28,.058,1.94,.06,7685206);i(-49.19,-47.16,-9.53,-7.16,ve,3.12,Fe),e(-49.35,ve+1.18,-8.36,.23,2.36,1.69,de),e(-49.48,ve+1.18,-8.36,.028,2.36,.025,Fe),e(-49.49,ve+1.34,-9.29,.04,.37,.15,de),e(-49.49,ve+1.55,-8.81,.024,.2,.16,Fe);for(let f of[-.1,0,.1])e(-49.51,ve+1.55+f,-8.81,.024,.024,.16,Dt);for(let f of[-1,1])e(-49.51,ve+1.55+.05*f,-8.81+.07*f,.024,.1,.02,Dt);r(-49.19,-9.62,-45.72,-9.62,ve,ve,Dt,!0),r(-49.19,-11.65,-47.76,-11.65,ve,ve,Dt,!0);for(let[f,p,g,x]of[[-45.72,-11.73,-9.6,ve],[-47.74,-22.95,-20.73,ie]])r(f,p,f,g,x);r(-47.76,-22.94,-45.66,-22.94,ie);for(let f of[-11,-16,-21])e(-46.87,1.34,f,.19,2.68,.19,Yt);r(-47.74,-20.74,-47.74,-18.98,ie,ie,Dt,!0);for(let f of[-45.55,-41.3,-37.14,-33,-27.84])e(f,1.31,-20.94,.22,2.71,.22,Yt),e(f,2.56,-21.86,.26,.18,2.23,Yt);for(let f=0;f<9;f++)e(-48.15-f*.311,ve+.13+f*.166,-20.52,.312,.19,1.71,Yt);i(-51.3,-47.81,-21.54,-21.38,ve,3,Dt),i(-51.3,-47.81,-19.65,-19.5,ve,3,Dt);for(let f=0;f<7;f++)e(-47.83,ve+.53,-21.44+f*.29,.032,1.06,.032,de);for(let f of[-22.94,-19.24,-15.5,-11.91])e(-47.91,ve+1.43,f,.27,2.97,.28,Je);for(let f=0;f<4;f++){let p=-46.81+f*2.31;e(p,4.23,-23.44,2.33,2.16,.07,12373965);for(let g of[3.18,4.64,5.31])e(p,g,-23.36,2.37,.066,.071,6832202);e(p-1.14,4.23,-23.34,.055,2.23,.08,6832202)}i(-37.24,-33.95,-24.26,-24.12,ie,3.24,Dt),i(-37.24,-37.09,-24.26,-23,ie,3.24),i(-34.11,-33.95,-24.26,-23,ie,3.24),n(-37.24,-33.95,-24.26,-23,ie+3.38,Je),i(-33.95,-26.54,-23.19,-23.01,ie,3.22,Dt);for(let f of[-36.34,-35.36])e(f,ie+1.13,-24.05,.95,2.26,.078,6707273),e(f,ie+1.48,-24,.76,1.24,.046,5261890),e(f+(f<-36?.36:-.36),ie+1,-23.94,.035,.32,.05,de);e(-35.85,ie+2.88,-22.69,3.14,.84,.12,5085055);for(let f=0;f<18;f++)e(-36.94+f*.126,ie+2.84+.21*Math.sin(f*.34),-22.61,.14,.21,.045,13938012);for(let f of[-36.95,-33.95,-30.95,-27.95])e(f,ie+1.61,-22.91,.35,3.22,.36,12355684);n(-37.14,-26.54,-23.15,-20.7,ie+3.38,Je),r(-37,-20.84,-36.1,-20.84,ie,ie,6634582),r(-34.52,-20.84,-24.35,-20.84,ie,ie,6634582),e(-29.55,ie+.51,-20.857,8.54,.83,.029,9912140);for(let f=0;f<6;f++)e(-31.44+f*.8,ie+.55,-20.88,.63,.16,.022,15119946);r(-24.38,-20.85,-24.38,-24.68,ie,ie,6634582),r(-26.44,-23,-26.44,-29.3,ie,ie,6634582);for(let f=0;f<11;f++){e(-35.31,ie-.24-.18*f,-20.54+f*.28,1.7,.19,.28,Yt);for(let p of[-36.1,-34.52])e(p,ie+.25-.18*f,-20.54+f*.28,.086,.99,.085,6634582)}for(let f of[-36.1,-34.52])s(f,ie+.78,-20.6,f,ie-1.02,-17.7,.069,6634582);n(-26.52,-20.18,-30.67,-29.4,ie,Yt),i(-24.3,-20.18,-30.76,-30.64,ie,3.38,Dt);for(let f of[-29.21,-26.69]){for(let p=0;p<6;p++)e(-24.15+p*.3,ie+.426+(p+1)*.89/6,f,.3,.85,.13,Je);s(-24.3,ie+.97,f,-22.5,Re+.97,f,.105,Je)}for(let f=0;f<153;f++){let p=(f+.5)/153;e(-24.288+27.968*p,ie+.89*p+.008,-25.55,.179,.015,1.74,f%2?Cs:7952712)}r(-24.26,-26.38,3.63,-26.38,ie,Re,Dt,!0),r(3.67,-24.69,5.61,-24.69,Re),r(5.61,-24.69,5.61,-26.53,Re),i(-24.29,-22.49,-29.48,-29.37,ie,3.42),i(-22.5,-5.28,-29.49,-29.38,Re,3.2),i(-.53,11.82,-29.49,-29.38,Re,3.2),n(-26.52,14,-29.48,-26.49,Re+3.25,Dt);for(let[f,p]of[[-22.5,-1.48],[1.31,3.68],[5.68,14]])i(f,p,-26.67,-26.51,Re,.8),r(f,-26.57,p,-26.57,Re+.33);for(let f=0;f<9;f++){let p=-22.25+4*f;f!==5&&e(p,Re+1.52,-29.18,.42,3.04,.36,Je),e(p,Re+2.95,-27.97,.44,.24,2.9,Dt),!(f>=8||f===4||f===5)&&(f%3===0&&l(p+1.14,-29.29,Re,!0),f!==7&&(e(p+2.89,Re+1.68,-29.32,1.78,1.33,.075,Zo),e(p+2.89,Re+.991,-29.21,1.89,.061,.23,Dt)))}i(-20.56,-20.42,-30.76,-29.39,ie,3.42,Je),i(-26.6,-26.48,-30.76,-29.34,ie,3.42,Je),n(-26.51,-20.18,-30.76,-29.4,Re+3.25,Dt),e(2.52,Re+.51,-26.72,1.83,1.02,.24,Yt),e(2.52,Re+1.04,-26.72,1.92,.055,.32,Je),e(3.03,Re+.16,-26.93,.52,.32,.18,10042406);for(let f=0;f<9;f++){let p=-22.25+4*f;if(e(p+1.45,Re+3.034,-27.93,1.38,.055,.2,16775913),f<6||f===7)for(let g=0;g<9;g++)e(p+1.86,Re+.087*(g+1),-26.678,3.68,.006,.012,Fe);f<7&&f!==4&&f!==5&&e(p+2.89,Re+1.68,-29.265,.047,1.33,.056,Dt)}n(-5.28,-.53,-30.45,-29.4,Re,Yt);for(let f of[-5.26,-.58])i(f-.05,f+.05,-34.65,-29.4,2.15,4.73);for(let f=0;f<11;f++)for(let p of[-1,1]){let g=Re+p*.161*(f+1),x=-30.61-f*.306;e(-2.92+p*1.07,g-.095,x,2.06,.19,.307,Yt),e(-2.92+p*.09,g+.41,x,.045,.82,.045,de)}for(let f=0;f<10;f++)e(-5.06,Re+.83+f*.042,-29.55,.14,.028,.079,de);for(let f of[-1,1])s(-2.92+f*.09,Re+.84,-30.46,-2.92+f*.09,Re+.84+f*1.77,-33.84,.06,de);e(-5.03,Re+.5,-29.74,.29,1,.28,to);let h=new Wn;h.moveTo(-1.4,0),h.lineTo(1.4,0),h.lineTo(1.4,3.22),h.lineTo(-1.4,3.22),h.closePath();let u=new Hs;u.absarc(0,1.48,.7,0,Math.PI*2,!0),h.holes.push(u);let d=new Mt(new _i(h,{depth:.26,bevelEnabled:!1,curveSegments:32}),new Ot({color:Dt}));d.position.set(-.085,Re,-26.79),t.add(d);for(let f of[-18,-12,-7,2.7,6.3,10.4])e(f,Re+1.51,-26.73,.33,3.02,.38,Je),e(f,Re+2.94,-27.99,.34,.24,2.77,Dt);for(let f of[1.98,8.69])e(f,Re+.68,-29.05,.56,1.36,.52,de),e(f,Re+.94,-28.78,.36,.42,.032,3691862),e(f,Re+.69,-28.69,.53,.06,.26,Dt);for(let f=1;f<=3;f++){let p=$n[f];if(f!==3){n(6.8,14.13,-37.8,-29.4,p+3.32,Dt),i(6.73,6.84,-37.8,-29.4,p,3.17,Dt),i(13.96,14.11,-37.8,-29.4,p,3.17,f===1?15053606:12147009),i(6.8,11.85,-29.49,-29.39,p,3.12,Dt),i(6.8,11.89,-37.8,-37.7,p,3.11,Dt),e(6.91,p+1.48,-33.42,.07,2.11,6.15,3422007);for(let g=0;g<7;g++)e(6.96,p+1.08+g*.188,-33.62,.015,.014,3.4-g%3*.5,9539196);for(let g=0;g<6;g++)e(11.63,p+1.31,-30.01-g*.63,.42,2.62,.044,11371353);for(let g=0;g<6;g++)e(11.63,p+g*.51,-31.59,.43,.039,3.18,12490092);for(let g=0;g<2;g++){let x=-31.8-4*g;e(9.23,p+.757,x,2.86,.077,.88,Dt);for(let _ of[-1.22,1.22])e(9.23+_,p+.37,x,.062,.74,.71,de);for(let _ of[-1,1])for(let w=0;w<3;w++){let E=8.35+w*.88;e(E,p+.45,x+_*.78,.43,.05,.42,Dt),e(E,p+.68,x+_*.972,.43,.49,.045,[14986055,9874339,13463350][w]);for(let m of[-.17,.17])e(E+m,p+.22,x+_*.78,.03,.44,.33,de)}}for(let g=0;g<3;g++)e(12.96,p+3.1,-30.5-2.69*g,.2,.064,1.47,Dt);e(13.67,p+.79,-36.3,.48,1.58,.76,de),e(13.42,p+.98,-36.3,.05,.5,.52,3752774),e(13.32,p+.76,-36.3,.25,.048,.55,Dt)}n(5.87,27.4,-41.18,-37.81,p+3.34,Dt);for(let[g,x]of[[5.8,9.84],[23.1,27.4]]){i(g,x,-41.31,-41.18,p,3.22),i(g,x,-37.92,-37.81,p,.97,Yt);for(let _ of[g+.65,x-.66])e(_,p+1.67,-41.12,1.16,1.37,.078,Zo)}for(let g of[5.95,27.26])r(g,-41.18,g,-37.85,p);for(let g of[14.35,19.24]){e(g,p+.52,-38.43,.16,1.04,1.16,Yt);for(let x=0;x<14;x++)e(g,p+1.12+x*.138,-38.43,.138,.071,1.15,Fe)}if(i(16.85,23.1,-37.92,-37.81,p,.96,Yt),f>1){n(14.12,16.85,-37.82,-34.04,p,Yt),n(14.12,16.85,-37.82,-34.04,p+3.34,Dt),i(14.12,16.85,-34.14,-34.01,p,.76,Dt);for(let g of[14.18,16.78])i(g-.06,g+.06,-37.81,-34.1,p,3.18,Je);e(15.48,p+1.94,-34.09,2.51,2.31,.07,11847368);for(let g of[14.25,15.48,16.72])e(g,p+1.92,-34.15,.061,2.31,.06,de);e(15.48,p+2.23,-34.16,2.51,.052,.062,Dt),e(15.48,p+.76,-35.46,2.02,.08,.86,Dt);for(let g of[14.67,16.26]){e(g,p+.37,-35.46,.08,.74,.72,Fe),e(g,p+.43,-36.24,.46,.06,.44,12155974),e(g,p+.69,-36.44,.46,.46,.05,12750155);for(let x of[-.18,.18])e(g+x,p+.21,-36.24,.034,.42,.35,Fe)}Js(f,14.93,16.4,-38.21,-36.82,p)}else i(14.12,16.85,-37.92,-37.81,p,.96,Yt);f!==3?i(9.84,14.58,-41.31,-41.18,p,3.35,Dt):(i(9.84,11.75,-41.31,-41.18,p,3.35,Dt),i(14,14.58,-41.31,-41.18,p,3.35,Dt),n(11.74,14.02,-46.6,-41.2,p,12433316),i(11.66,11.76,-46.6,-41.2,p,2.91,Dt),i(13.98,14.1,-46.6,-41.2,p,2.91,Dt),n(11.74,14.02,-46.6,-41.2,p+2.91,Dt)),i(16.52,20.84,-41.31,-41.18,p,3.35,Dt),i(22.78,23.11,-41.31,-41.18,p,3.35,Dt),e(17.6,p+1.16,-41.12,1.41,2.32,.12,de),e(17.6,p+1.16,-41.045,.021,2.32,.035,Fe),e(20.16,p+1.49,-41.074,.86,.52,.043,Dt),e(20.16,p+1.65,-41.048,.65,.087,.02,2834512),e(14.72,p+1.1,-38.17,.42,1.38,.46,to),e(14.72,p+1.48,-38.416,.3,.12,.045,Dt);for(let g=0;g<11;g++)e(17.6,p+1.06+g*.157,-37.84,1.39,.072,.21,Fe);i(9.92,11.89,-37.91,-37.79,p,3.13,Dt),e(17.6,p+1.22,-41.02,.028,2.42,.03,3685186);for(let g of[-1,1])e(17.6+g*.74,p+1.19,-41.01,.091,2.38,.12,10724776),e(20.16+g*.142,p+1.46,-41.045,.24,.16,.022,g===1?10924189:13217157);e(17.6,p+2.34,-41.01,1.55,.12,.12,10331051);for(let g of[1.04,1.16])e(18.45,p+g,-40.99,.07,.07,.06,Fe);for(let g of[11.3,15,19.9])e(g,p+3.135,-39.52,1.21,.062,.19,16775124);if(f===1)for(let g=0;g<4;g++)e(11.18,p+.065+.114*g,-40.74,.86,.091,.41,Fe);f===1&&r(14.6,-41.16,16.51,-41.16,p),f===3&&r(20.84,-41.16,22.77,-41.16,p)}i(14.44,14.58,-45.04,-41.2,$n[1],11.62,Dt),i(22.78,22.9,-45.04,-41.2,$n[1],11.62,Dt),i(16.52,20.84,-42.78,-41.29,$n[1],11.62,Dt),i(14.44,22.9,-45.19,-45.04,$n[1],11.62,Dt);for(let f=1;f<=2;f++){let[p,g]=lm(f);for(let[x,_]of[[21.81,p],[15.55,g]]){e(x,_+1.82,-45.01,1.8,1.52,.032,13164259);for(let w=0;w<10;w++)e(x-.855+w*.19,_+1.82,-44.98,.033,1.53,.038,de)}for(let[x,_,w,E,m]of[[22.69,-42.7,22.69,-44.95,p],[22.69,-44.95,20.84,-44.95,p],[16.52,-44.95,14.67,-44.95,g],[14.67,-44.95,14.67,-42.78,g]]){s(x,m+.91,_,w,m+.91,E,.044,de);for(let v of[.21,.78])e(x+(w-x)*v,m+.86,_+(E-_)*v,x===w?.17:.04,.09,x===w?.04:.17,de)}}n(14.4,22.92,-45.22,-41.18,15.58,Dt),i(14.11,18.2,-32.52,-32.4,3.48,8.88),i(18.09,18.2,-37.81,-32.46,3.48,8.88);for(let f of[3.7,8.08,12.45])for(let p=0;p<4;p++){let g=14.8+p*.91;e(g,f-.49,-33.1,.78,.61,.58,Dt),e(g,f-.48,-33.41,.48,.44,.026,Fe);for(let x=0;x<7;x++)e(g,f-.66+x*.059,-33.43,.45,.016,.019,de);e(g,f-.83,-33.03,.81,.075,.93,de)}}var ve,ie,Re,$n,Yt,Dt,Je,Jo,de,Cs,to,Zo,Fe,rm,om,Js,js,am,cm,hm=Ie(()=>{In();ve=3.7-4*3.7/22,ie=2.79,Re=3.68,$n=[0,3.68,8.065,12.45],Yt=10262928,Dt=15197916,Je=14209730,Jo=6784917,de=11646651,Cs=7491644,to=10433843,Zo=4478051,Fe=6906709,rm=[[-66,-45,.07,3.04,54.45,56.51],[-56.65,-48.04,.32,3.38,45.93,48.86],[-56.65,-51.64,3.37,6.61,43.34,48.3],[-53.03,-51.64,3.37,6.61,40.81,43.35],[-54.29,-53.02,3.68,6.62,42.55,43.35],[-54.15,-50.71,.27,3.47,43.46,46.29],[-56.65,-53.03,.36,3.38,43.35,45.93],[3.5,11.74,12.39,15.19,-27.67,-25.45],[-49.16,-46.25,2.84,6.36,17.9,31.47],[-50.02,-47.85,3.027,5.87,18.04,19.96],[-49.99,-46.35,3.68,6.38,31.02,32.14],[-51.92,-49.05,2.8,6.26,-14.5,11.42],[-49.35,-45.36,2.59,6.17,-23.15,-7.1],[-51.3,-47.78,2.59,6.18,-22.92,-18.6],[-45.36,-23.94,2.56,5.94,-23.2,-20.51],[-26.55,-23.35,2.56,5.94,-29.42,-22.95],[-46.8,-33.94,2.72,6.15,-24.37,-22.89],[-26.52,-20.17,2.76,6.95,-30.76,-29.39],[-24.31,14.1,2.76,6.95,-29.45,-26.5],[-5.28,-.53,2.15,6.89,-34.65,-29.39],[-51.56,-49.5,3.68,6.7,36.45,37.54],[3.65,5.78,3.55,6.95,-27,-24.33],[6.75,14.21,3.48,6.98,-38,-29.4],[6.75,14.21,7.87,11.31,-38,-29.4],[5.8,27.4,3.48,15.62,-46.61,-37.8],[14.1,18.2,3.51,15.62,-37.8,-32.4]],om=[],Js=(e,t,n,i,s,r)=>om.push({k:e,l:t,r:n,n:i,s,h:r}),js=(e,t,n,i,s,r)=>e>=n&&e<=i&&t>=s&&t<=r,am=[];cm=[];wn(0,-65.99,-45.9,54.46,56.49,.07,12156521,[-66.1,-45.95,54.82,56.15]);wn(0,-47.34,-44.96,53.39,56.49,.07,12156521,[-47.05,-45.28,53.32,56.15]);wn(0,-50.7,-48.03,45.97,48.79,.36,12156521,[-50.7,-48.03,46.38,48.38]);Zs(0,-50.7,47.22,-3.45,0,1.86,.36,2.364,12,Yt);wn(0,-56.53,-54.15,46.29,48.15,2.364,Yt,[-56.19,-54.15,46.29,47.83]);Zs(0,-55.34,46.29,0,-1.92,2.36,2.364,3.7,8,Yt);wn(0,-56.53,-53.03,43.43,44.37,3.7,Yt,[-56.19,-53.03,43.75,44.37]);wn(0,-54.16,-53.03,44.37,45.37,3.7,Yt,[-54.16,-53.03,44.37,44.98]);wn(1,-53.03,-51.64,40.81,45.38,3.7,Yt,[-53.03,-51.96,40.84,45.05]);Js(1,-50.94,-50.12,31.46,33.3,3.7);wn(1,-49.22,-46.44,30.14,32.14,3.7,Cs,[-50.64,-46.8,30.14,31.86]);Zs(1,-47.79,30.14,0,-10.18,2.05,3.7,ve,0,Cs);wn(1,-49.34,-46.76,18.04,19.96,ve,Cs,[-50.7,-47.1,18.37,19.96]);wn(1,-51.89,-49.16,-14.4,11.42,ve,16776697,[-51.1,-49.72,-13.94,11.84]);wn(1,-49.16,-45.66,-11.73,-9.56,ve,Cs,[-50.45,-46,-11.73,-9.94]);Zs(1,-46.73,-11.73,0,-9,2.14,ve,ie,0,Cs);wn(1,-47.8,-45.66,-23,-20.73,ie,Cs,[-47.47,-45.66,-22.66,-20.73]);Zs(1,-45.66,-21.86,8.66,0,2.26,ie,ie,0,Cs);wn(1,-37.15,-33.96,-24.16,-23,ie,Yt,[-36.78,-34.42,-23.65,-22.29]);wn(1,-37,-24.3,-23,-20.73,ie,16776697,[-37,-24.64,-22.68,-21.1]);wn(1,-26.5,-24.3,-29.4,-23,ie,16776697,[-26.15,-24.3,-29.05,-22.12]);Js(1,-26.09,-24.65,-30.32,-28.68,ie);Js(1,-24.66,-20.55,-30.32,-29.78,ie);Js(1,-24.32,3.68,-26.08,-24.99,e=>ie+.89*(e+24.288)/27.968);Zs(1,-24.3,-27.95,1.8,0,2.47,ie,Re,6,Yt);wn(1,-22.5,14,-29.4,-26.51,Re,16776697,[-22.5,13.58,-28.82,-27.02]);wn(1,3.68,5.68,-26.51,-24.64,Re,Cs,[3.68,5.36,-27.6,-25]);for(let e of[1,2,3]){let t=$n[e];if(e<3&&(wn(e,6.8,14.13,-37.8,-29.4,t,12433316,[11.94,13.81,-38.2,e===1?-27.73:-29.76]),Js(e,9.3,12.2,-34.9,-33.65,t)),wn(e,5.9,27.3,-41.2,-37.8,t,12433316,[6.23,26.94,-41.2,-38.1]),Js(e,12.05,13.61,-39.2,-37.5,t),e===3)continue;let[n,i]=lm(e);Zs(e,21.81,-41.2,0,-1.5,1.94,t,n,5,Jo),wn(e,20.84,22.78,-45.04,-42.7,n,Jo,[20.84,22.47,-44.7,-42.7]),Zs(e,20.84,-43.91,-4.32,0,2.26,n,i,15,Jo),wn(e,14.58,16.52,-45.04,-42.78,i,Jo,[14.92,16.52,-44.7,-42.78]),Zs(e,15.55,-42.78,0,1.58,1.94,i,$n[e+1],5,Jo)}});function um(e,t,n,i){let s=(m,v,S)=>Math.min(S,Math.max(v,m)),r={x:0,z:4,zoom:1,forward:0,right:0},o=new Map,c=document.querySelector("#pad"),a=c.firstElementChild,l=document.querySelector("#resetView"),h=document.querySelector("#more");function u(m){document.body.classList.toggle("expanded",m),h.setAttribute("aria-expanded",String(m)),h.setAttribute("aria-label",m?"\u6536\u8D77\u5730\u9EDE\u9078\u55AE":"\u5C55\u958B\u5730\u9EDE\u9078\u55AE"),h.textContent=m?"\xD7":"\u2022\u2022\u2022"}h.onclick=()=>{w(),u(!document.body.classList.contains("expanded"))},document.querySelector("footer").addEventListener("click",()=>u(!1)),document.querySelector("select").addEventListener("change",()=>u(!1)),addEventListener("keydown",m=>{m.key==="Escape"&&u(!1)});let d=null,f=()=>Math.max(178/innerWidth,150/Math.max(1,innerHeight-94))/r.zoom;function p(m,v,S,y,M){if(!t().active){M!==1&&(l.hidden=i(M)===1);return}let A=f();r.zoom=s(r.zoom*M,1,16);let b=f(),P=t().tilted?Math.hypot(160,79)/160:1;r.x=s(r.x+(m-innerWidth/2)*A-(S-innerWidth/2)*b,-91,91),r.z=s(r.z+((v-innerHeight/2)*A-(y-innerHeight/2)*b)*P,-74,82),r.zoom===1&&M<1&&(r.x=0,r.z=4)}function g(){let[m,v]=o.values();return v?[(m.x+v.x)/2,(m.y+v.y)/2,Math.max(12,Math.hypot(m.x-v.x,m.y-v.y))]:[m.x,m.y,0]}e.onpointerdown=m=>{m.button!==0||o.size>=2||(u(!1),e.setPointerCapture(m.pointerId),o.set(m.pointerId,{x:m.clientX,y:m.clientY}))},e.onpointermove=m=>{if(!o.has(m.pointerId))return;let[v,S,y]=g();o.set(m.pointerId,{x:m.clientX,y:m.clientY});let[M,A,b]=g();y||t().active?p(v,S,M,A,y?b/y:1):n(M-v,A-S)},e.onpointerup=e.onpointercancel=e.onlostpointercapture=m=>o.delete(m.pointerId),e.addEventListener("wheel",m=>{!t().active||m.ctrlKey||(m.preventDefault(),p(m.clientX,m.clientY,m.clientX,m.clientY,Math.exp(-s(m.deltaY*(m.deltaMode?16:1),-250,250)*.002)))},{passive:!1});function x(){c.classList.remove("held"),d=null,r.right=r.forward=0,a.style.transform=""}function _(m){if(m.pointerId!==d)return;let v=c.getBoundingClientRect(),S=m.clientX-v.left-v.width/2,y=m.clientY-v.top-v.height/2,M=v.width*.33,A=Math.hypot(S,y),b=s((A-5)/(M-5),0,1)/Math.max(A,1);r.forward=-y*b,r.right=S*b,a.style.transform="translate("+S*b*M+"px,"+y*b*M+"px)"}c.onpointerdown=m=>{d===null&&(c.classList.add("held"),d=m.pointerId,c.setPointerCapture(d),_(m))},c.onpointermove=_,c.onpointerup=c.onpointercancel=c.onlostpointercapture=m=>{m.pointerId===d&&x()};function w(){o.clear(),x()}function E(){w(),t().active?(r.x=0,r.z=4,r.zoom=1):(i(0),l.hidden=!0)}return l.onpointerup=m=>{if(m.pointerType!=="touch")return;let v=l.getBoundingClientRect();m.clientX>=v.left&&m.clientX<=v.right&&m.clientY>=v.top&&m.clientY<=v.bottom&&E()},l.onclick=E,addEventListener("blur",w),addEventListener("resize",w),document.addEventListener("visibilitychange",w),{view:r,scale:f,home:E,switchMode(){w(),u(!1),l.textContent=t().active?"\u91CD\u8A2D\u9CE5\u77B0":"\u91CD\u8A2D\u7E2E\u653E",l.hidden=!t().active&&i(1)===1}}}var dm=Ie(()=>{});var V_=Qm(()=>{t0();xp();Sp();Tp();Ap();In();qo();Cp();Rp();_c();Op();zp();ad();Wp();qp();jf();h2();d2();m2();ud();_2();M2();z2();V2();$2();nm();sm();hm();dm();var Qe=new La,Bi=new ni(55,1,.06,600),$s=new Uf({antialias:!0});document.body.append($s.domElement);function Sm(){Bi.fov=innerWidth<innerHeight?69:55,$s.setPixelRatio(Math.min(1.6,devicePixelRatio)),$s.setSize(innerWidth,innerHeight),Bi.aspect=innerWidth/innerHeight,Bi.updateProjectionMatrix()}onresize=Sm;Sm();rp(Qe,$s);var Nn=op(),Ei=new Map,ih=[],Ps=new te;function st(e,t,n,i,s,r,o,c=Ps){c===Ps&&(c=Nn.kind(o,i,s,r,Ps)),Ei.has(c)||Ei.set(c,[]);let a=[new le().makeScale(i,s,r).setPosition(e,t,n),new $t(o)];return Ei.get(c).push(a),a}function Kt(e,t,n,i){ih.push([e,t,n/2+.34,i/2+.34])}var{metersPerPixel:$e,originPixel:[wm,b_]}=sd,Ke=e=>(e-wm)*$e,xn=e=>(e-b_)*$e,Me=11774617,hn=14209730,fn=7828323,Ue=Np(rd,sd),Vn=Ue.west.bay,pm=([e,t,...n])=>[e+Vn,t+Vn,...n],Ld=rd.map(({name:e,boundsPx:t,floors:n})=>[e,...t,n]),ta=15194555,Te=16183519,E_=11032899,so=4548212,A_=2570054;for(let[e,t,n,i,s,r]of Ld){let x=function(v,S,y,M,A,b,P){st(Ke((v+y)/2),f+A,xn((S+M)/2),(y-v)*$e,b,(M-S)*$e,P)},_=function(v,S,y,M,A){let b=Ke((v+y)/2),P=xn((S+M)/2),R=(y-v)*$e,B=(M-S)*$e;for(let N of[-1,1])for(let W of[!1,!0]){let V=W?.31:.19,k=f+.24+(W?A:A/2),U=W?.085:A,F=W?15065038:13025711;st(b+N*R/2,k,P,V,U,B+V,F),st(b,k,P+N*B/2,R,U,V,F)}},E=function(v,S,y,M,A){x(v,S,y,M,.25+A/2,A,13683899),x(v-.7,S-.7,y+.7,M+.7,A+.18,.15,9539204),x(v-1,S-1,y+1,M+1,A+.34,.18,Te);let b=Ke((v+y)/2),P=xn(M)+.04;st(b,f+1.31,P,1.18,2.12,.09,6450025);for(let R=0;R<5;R++)st(b,f+1.68+R*.08,P+.06,.91,.044,.08,10396827)},o=e.startsWith("\u5FE0\u5B5D\u6A13"),c=o?e.endsWith("\u6771\u68DF")?Ue.east:Ue.west:null,a=c===Ue.east?16.8:Ke(t),l=(a+Ke(i))/2,h=Ke(i)-a,u=c?c.body:(s-n)*$e,d=c?c.north+c.walk+u/2:xn((n+s)/2),f=r*3.7;c===Ue.west?(Kt(l-1.9,d,h-3.8,u),Kt(a+h-1.9,(34.6+42.5)/2,3.8,42.5-34.6)):Kt(l,d,h,u),c===Ue.east?Ip(st,d-u/2,d+u/2,f,a+h,Me):c===Ue.west?(st(l,(f+3.7)/2,d,h,f-3.7,u,Me),st(l-1.9,1.85,d,h-3.8,3.7,u,Me)):st(l,f/2,d,h,f,u,o?Me:ta);for(let v=0;v<r;v++){let S=v*3.7;c===Ue.east?st(l+.225,S+3.55,d,h+.45,.32,u+.9,Me):st(l,S+3.55,d,h+.9,.32,u+.9,Te);for(let y of[-1,1])for(let M of[!0,!1]){let R=function(J,q,K,T,z,C,L){let Y=y*((M?h:u)/2+K);st(l+(M?Y:J),S+q,d+(M?J:Y),M?C:T,z,M?T:C,L)};if(c===Ue.east&&M&&y===-1||c===Ue.west&&M&&y===1&&v<=1)continue;let A=M?u:h,b=Math.round(A/4),P=A/b,B=e==="\u96C1\u7FD4\u6A13",N=e==="\u56DB\u7DAD\u6A13",W=e==="\u4FE1\u7FA9\u6A13",V=e==="\u6559\u8CC7\u9928",k=e==="\u79D1\u5BE6\u6A13",U=e==="\u5370\u67D3\u5927\u6A13",F=e==="\u6559\u8CC7\u4E2D\u5FC3";if(M?y<0?B:!o&&!B&&!N&&!F:y<0&&(N||F)){let z=function(C){let L=new Wn,Y=T/2-.19;L.moveTo(-Y,0),L.quadraticCurveTo(0,1.25,Y,0),L.lineTo(Y,.67),L.lineTo(-Y,.67);let ut=new Mt(new _i(L,{depth:.23,bevelEnabled:!1}),new Ot({color:J}));ut.position.set(M?l-h/2-1.03:l+C,S+2.78,M?d+C:d-u/2-.38),M&&(ut.rotation.y=Math.PI/2),ut.castShadow=ut.receiveShadow=!0,Qe.add(ut)},J=B?14013385:N?13546913:F?11184547:k?9673892:13158847,q=k?5661038:N?5323584:14342346;R(0,1.85,.03,A,3.69,.06,N?15920867:J),R(0,3.49,.29,A,.38,.68,N?Te:J);let K=Math.round(A/(N?6:4.25)),T=A/K;for(let C=0;C<K;C++){let L=(C+.5)*T-A/2,Y=L-T/2+.15;if(R(Y,1.85,B?.52:.31,.31,3.7,B?1.1:.67,J),F&&Math.abs(L)<T*.6){for(let lt=1;lt<=3;lt++)R(L,lt,.14,T,.065,.19,J);continue}if(V&&v===2){R(L,1.83,.32,T-.18,3.2,.62,11316900);let lt=new Mt(new $a(1.04,1.15,48),new Ot({color:14803158}));lt.rotation.y=Math.PI/2,lt.position.set(l+h/2+.65,S+1.85,d+L),Qe.add(lt);let Lt=new Mt(new ka(1.05,48),new Ot({color:3752004}));Lt.rotation.copy(lt.rotation),Lt.position.copy(lt.position),Qe.add(Lt);continue}let ut=T*(F?.65:N?.94:.84),rt=N&&v===2?1.05:B&&v>=3?1.23:1.9;R(L,2,.1,ut,rt,.08,C%3===1?6517888:4478051);for(let lt=0;lt<=4;lt++)R(L+ut*(lt/4-.5),2,.17,.058,rt,.07,q);if(R(L,2+rt*.24,.18,ut,.067,.08,q),B&&(R(L,.52,.55,T,1.04,1.12,J),(v===3||v===2&&L<0)&&z(L),v===1||v===2&&L>0))for(let lt=1;lt<4;lt++)R(Y+lt*T/4,1.89,.54,.12,3.12,1.15,J);if(N&&v===1){R(L,.06,1,T,.34,2.2,Te),R(Y,1.85,1.9,.35,3.7,.42,J),R(L,.72,1.96,T-.3,.85,.05,12240325);for(let lt of[.26,1.12,1.31])R(L,lt,2,T,.065,.095,q);for(let lt=0;lt<5;lt++)R(Y+lt*T/5,.76,2,.06,1.12,.09,q);R(L,3.15,1.74,T,.069,.069,10042162)}if(F&&v===0&&Math.abs(L)>T*1.6&&z(L),k)for(let lt=1;lt<=2;lt++)R(Y+lt*T/3,1.85,.46,.135,3.7,.56,q);if(F||B&&v>=3||N&&v===2||k&&C%3===1){let lt=L+ut*.27;R(lt,1.18,.65,.92,.7,.66,Te);for(let Lt=0;Lt<7;Lt++)R(lt,.96+Lt*.073,1,.54,.044,.035,7633017)}}if(F&&v===1){let C=new Fo,L=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([rt,lt])=>new G(l+rt,S+lt,d-u/2-.39));for(let rt=1;rt<4;rt++)C.add(new Uo(L[rt-1],L[rt]));let Y=new Ot({color:14870254});Qe.add(new Mt(new Ur(C,60,.068,8,!0),Y));let ut=new Mt(new Xn(.3,.053,8,24),Y);ut.position.set(l,S+2.46,d-u/2-.39),Qe.add(ut)}if(F)for(let C of[-1,1])for(let L=0;L<11;L++)R(C*(2.24+L*.16),1.85,.67,.069,3.7,.28,6909590);if(U)for(let C=0;C<8;C++)R(0,.1+C*.11,.09,A,.012,.09,9606281);continue}if(o&&y===1&&!M){if(c===Ue.west&&v===0)continue;if(c===Ue.east){Fp(R,h,v,r,c.setback);continue}a2(st,v,a,a+h-18,c.south);continue}let j=e==="\u4EC1\u611B\u6A13";if(M?B&&y===1||j&&y===-1:y===(o||k?-1:1)&&(o||k||N||V||W)){let J=o||k?12104874:B?14800827:W?13880501:14342089,q=o?c.walk:B?1.32:j&&v===3?2.4:j?1.12:1.7,K=Math.round(A/(B?4.3:W?5.6:4.9)),T=A/K;R(0,1.85,.035,A,3.69,.07,J),R(0,3.52,q/2,A,.32,q+.25,J);for(let z=0;z<K;z++){let C=(z+.5)*T-A/2;if(B&&(z<9||v===2&&z<=10)){Qd(R,C,T,v,z);continue}if(W&&(z===3||z===10)){v||Kt(l+C,d+u/2+q+.35,4,.42);let Q=new Wn;if(Q.moveTo(-2,0),Q.lineTo(2,0),Q.lineTo(2,3.7),Q.lineTo(-2,3.7),Q.closePath(),v||z===3){let xt=v?1.9:2.13,_t=new Hs;_t.absarc(0,xt,.42,0,2*Math.PI,!0),Q.holes.push(_t);for(let kt=-3;kt<=3;kt++)R(C+kt*.1,xt,q+.14,.022,.86,.025,3684919)}for(let xt of[-1.94,1.94])R(C+xt,1.85,q+.53,.065,3.7,.062,11577757);z===3&&R(C+2.08,1.85,q+.43,.084,3.7,.09,9127484);let at=new Mt(new _i(Q,{depth:.32,bevelEnabled:!1}),new Ot({color:14801094}));at.position.set(l+C,S,d+u/2+q+.2),at.castShadow=at.receiveShadow=!0,Qe.add(at),R(C,1.85,.18,4.1,3.68,.11,3618866),R(C+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let xt=0;xt<11;xt++)R(C+2.95,.15+xt*.17,1.58-xt*.13,1.82,.17,.16,8094590);for(let xt=0;xt<3;xt++)R(C+2.96,.78+xt*.16,1.85,1.92,.04,.04,12369333);if(v===3){let xt=z===3?-7.25:.28;R(C+xt,4.97,-.88,4.6,2.83,3.9,J),R(C+xt,6.41,-.88,5,.21,4.15,Te);let _t=new Mt(new pe(1.03,1.03,.14,40),new Ot({color:13673555}));_t.rotation.x=Math.PI/2,_t.position.set(l+C+xt+1.09,S+5.23,d+u/2+1.16),Qe.add(_t),R(C,3.7,1.05,4.2,.26,2.55,J)}continue}if(W){v||Kt(l+C-T/2+.16,d+u/2+q-.09,.34,.51);let Q=v?0:1.125,at=3.38-Q;R(C,Q+at/2,.14,T-.1,at,.09,v?7499362:14012867);let xt=C-T/2+.16;R(xt,Q+at/2,q-.09,.38,at,.51,J);let _t=C-T/2+1.03;R(_t,Q+at*.45,.24,1.08,at*.9,.12,3750967),(z!==1||v)&&(R(_t,Q+at*.44,.326,.91,at*.86,.06,8485233),R(_t,Q+at*.65,.373,.72,at*.27,.048,5660253));let kt=C+.6,Bt=T-1.94,oe=v?1.79:1.15,Xt=Q+(v?1.03:.83);R(kt,Xt+oe/2,.265,Bt,oe,.084,4608597);for(let jt=0;jt<=5;jt++)R(kt+Bt*(jt/5-.5),Xt+oe/2,.34,.05,oe,.05,11909295);for(let jt of[0,oe*.74,oe])R(kt,Xt+jt,.34,Bt,.052,.05,14013382);if(R(kt,Xt-.065,.36,Bt+.16,.096,.32,J),R(C,3.24,q-.16,T,.082,.082,v?4933955:8865585),v){R(C,.37,q,T,.74,.2,12829357);for(let jt=0;jt<3;jt++)R(C,.78+jt*.16,q,T,.039,.05,7829613);for(let jt=0;jt<6;jt++)R(C+(jt-2.5)*T/6,.93,q,.038,.37,.05,7829613)}if(v===3)for(let jt of[-1,1])R(C+jt*T/4,3.71,q,T/2,.8,.23,J),R(C+jt*T/4,3.72,q+.12,T/2-.4,.51,.05,11182477),R(C+jt*T/4,3.72,q+.16,T/2-.53,.4,.055,J);continue}if(j){if(R(C,1.65,.12,T,3.24,.1,12433063),R(C,2.54,.31,T-1.35,.065,.074,Te),R(C,1.27,.32,T-1.3,.092,.19,hn),R(C-T*.39,2.17,.37,.64,.73,.055,4675925),R(C-T*.39+.3,1.36,.37,.045,.2,.06,14011840),v)for(let Q=0;Q<5;Q++)R(C+(Q-2)*T/5,1.13,q,.043,.37,.06,fn);R(C,2.05,.2,T-1.42,1.53,.09,4806996);for(let Q=0;Q<5;Q++)R(C+(Q-2)*.79,2.05,.27,.067,1.53,.08,Te);if(R(C-T*.39,1.61,.28,.91,2.95,.13,7297092),R(C-T/2+.16,1.85,q,.35,3.7,.39,J),v){R(C,.49,q,T,.97,.2,J);for(let Q=0;Q<3;Q++)R(C,1+Q*.13,q,T,.04,.05,fn)}if(R(C,3.5,q+.13,T,.39,.16,12236463),R(C,3.28,q+.14,T,.065,.17,7367785),v){R(C,.96,q+.12,T,.095,.13,Te);for(let Q=0;Q<8;Q++)R(C+(Q-3.5)*T/8,.48,q+.105,.015,.89,.018,11578276)}if(v>=2){for(let Q of[-.5,0])R(C+Q*T,2.54,q+.36,.083,1.81,.12,Te);for(let Q=v===3?5:0;Q<16;Q++)R(C,1.74+Q*.107,q+.22,T-.03,.078,.27,15657700);R(C,v===3?2.22:1.69,q+.22,T,.065,.35,Te)}v===3&&(R(C,4.08,q,T,.8,.31,13091770),R(C,4.5,q,T,.09,.45,fn),R(C-T/2,4.09,q+.16,.026,.78,.023,8683901));continue}let L=c===Ue.west&&v===2&&(z===5||z===6);if(o&&(Up(R,C,T,q,!L),!v&&c===Ue.east)){R(C,.94,q,T,4,.24,11183513),R(C,1.64,q+.14,T-.29,1.78,.09,5792871);for(let Q=0;Q<=4;Q++)R(C+(Q/4-.5)*(T-.29),1.64,q+.21,.065,1.8,.07,Te);R(C,1.98,q+.22,T,.066,.06,Te);for(let Q of[-.24,.24]){R(C+Q*T,-.48,q+.17,T*.41,.64,.08,4670269);for(let at=0;at<6;at++)R(C+Q*T,-.73+at*.1,q+.2,T*.41,.045,.08,11182999)}R(C-T/2+.15,1.38,q+.18,.35,4.84,.38,J);continue}let Y=B&&(z===0||z===K-1||z===Math.floor(K/2)),ut=B&&v===2||Y,rt=ut?q:.13;R(C,1.85,rt,T-.1,3.3,.12,ut?J:7565154);let lt=Y?1.7:T-.55,Lt=Y?3.22:ut?1.34:1.85;R(C,1.95,rt+.09,lt,Lt,.07,ut?6452611:3425866);let it=Y?2:ut?6:4;for(let Q=0;Q<=it;Q++)R(C+lt*(Q/it-.5),1.95,rt+.14,.065,Lt,.06,Te);if(R(C,2.32,rt+.15,lt,.065,.06,Te),L||R(C-T/2+.16,1.85,q-.09,o?.68:.34,3.7,o?.69:.51,J),o&&v){let Q=c===Ue.west&&v===2&&z>=6&&z<=8,at=c===Ue.west&&v===1;R(C,L||at?-.0175:.014,q*.53,T,.035,q-.15,at?6645354:L||Q?9538693:v===4&&c===Ue.west?12367790:5790561),R(C,1.44,.24,T-.03,2.86,.06,11315614);let xt=c===Ue.west&&v===2;xt&&z===7&&wp(R,C-T/2,q);let _t=z%2===0&&!(xt&&(z===5||z===6||z===8)),kt=T-(_t?1.38:.36),Bt=C+(_t?.54:0);R(Bt,1.92,.289,kt,1.49,.062,6452611);let oe=Math.round(kt/.75);for(let Xt=0;Xt<=oe;Xt++)R(Bt+kt*(Xt/oe-.5),1.92,.33,.048,1.55,.062,Te);for(let Xt of[1.16,2.32,2.67])R(Bt,Xt,.33,kt+.07,.045,.095,Te);if(_t){let Xt=C-T/2+.59;R(Xt,1.33,.305,1.05,2.66,.08,Te),R(Xt,1.32,.36,.91,2.44,.06,7967128);for(let Z of[.42,1.02,2.22])R(Xt,Z,.4,.94,.065,.04,Te);R(Xt+.36,1.13,.43,.13,.04,.065,fn);let jt=.72;R(Bt,.32,.435,kt*jt,.59,.31,13287326);for(let Z=0;Z<3;Z++)R(Bt,.13+.18*Z,.596,kt*(jt-.03),.137,.015,8484962)}if(Q?(L||R(C-T/2+.16,.036,q/2,.49,.01,q-.24,11973030),R(Bt,1.72,.33,kt,.78,.015,11451325),R(Bt,1.215,.33,kt,.16,.015,9545388)):L||R(C-T/2,at?-.003:.036,q/2,.28,.01,q-.24,at?10262928:11973030),R(C,3.22,q-.11,T,.12,.22,9538693),v===4&&c===Ue.west){R(C,.59,q,T,1.18,.19,J),R(C,1.18,q,T,.062,.24,Me);continue}if(v<=3){if(c===Ue.west&&v===2&&z===K-1)continue;let Xt=.54,jt=6641547;R(C,Xt/2,q,T,Xt,.21,10262928),R(C,Xt,q,T,.05,.25,hn);for(let ze=0;ze<4;ze++)R(C+(ze/4-.5)*T,(1.23+Xt)/2,q,.057,1.23-Xt,.066,jt);let Z=xt?3:4;for(let ze=0;ze<Z;ze++)R(C,1.23-ze*(1.23-Xt)/Z,q,T,ze?.043:.075,ze?.055:.092,jt);continue}}if(!ut&&v){let Q=B||W||V;Q&&R(C,.46,q,T,.92,.19,J);for(let at=Q?3:0;at<=4;at++)R(C,.14+at*.255,q,T,.052,.08,10790558);for(let at=0;at<4;at++)R(C+T*(at/4-.5),.61,q,.049,1.16,.055,8948869)}if(!v&&B){R(C,1.55,q,T-.3,2.93,.09,6774609);for(let Q=0;Q<13;Q++)R(C,.17+Q*.23,q+.07,T,.078,.12,J);for(let Q=0;Q<17;Q++)R(C+T*(Q/17-.5),1.55,q+.07,.068,2.91,.12,J)}}!v&&c===Ue.west?Kt(l-1.9,d-q/2,A-3.8,q+.4):v||Kt(l+(M?y*q/2:0),d+(M?0:y*q/2),M?q+.4:A,M?A:q+.4);continue}R(0,.55,.03,A,.95,.09,E_);for(let J=0;J<b;J++){let q=(J+.5)*P-A/2;R(q,2.05,.06,P-.48,1.97,.12,so),R(q,2.05,.14,.08,2,.07,Te),R(q,2.58,.14,P-.4,.065,.07,Te),R(q-P/2,1.8,.18,.31,3.6,.38,ta),R(q,1.05,.18,P-.35,.15,.4,Te)}}}let p=t===235||t===463,g=t===242?12897460:t===234?9937562:p?10855324:12368561,w=c===Ue.east?wm+a/$e:t;if(x(w-1,n-1,i+1,s+1,.1,.3,g),_(w,n,i,s,p?.52:t===365?.43:.73),t===387&&E(453,66,466,82,2.1),t===235&&E(239,310,263,336,2.65),t===234&&E(239,155,260,170,2.55),t===242&&(x(341,66,364,149,.32,.13,6789515),x(344,80,354,91,.64,.55,13883588),x(344,98,354,108,.64,.55,13883588)),t===234&&x(236,290,282,302,.37,.22,7903370),t===365&&(E(388,96,399,122,1.45),E(526,97,536,127,2.35),x(366,101,385,137,.42,.35,10001301)),t===560&&E(565,130,598,148,2.65),t===562){E(567,155,588,173,2.6),E(566,274,593,292,2.75),x(561,294,600,302,.03,.42,hn);for(let v=1;v<=3;v++){x(562,294,600,301,v*3.7-f,.23,hn);for(let S of[562,599])for(let y of[.95,1.17])x(S,294,S+.24,301,v*3.7-f+y,.06,fn)}}if(t===547){E(552,316,576,341,2.85),x(548,302,599,313,.45,.4,15066068),x(582,321,598,345,.34,.18,8489342),x(601,351,644,363,-f/2,f,12237228),x(600,351,645,364,.1,.3,8885622),_(601,351,644,363,.52),Kt(Ke(622.5),xn(357),43*$e,12*$e),x(601,302,619,351,.31,.09,8426855);for(let v=0;v<4;v++){x(601,362.9,644,363.3,2+3.7*v-f,1.67,so),x(601,363,644,364,3.4+3.7*v-f,.23,hn);for(let S=601;S<644;S+=4)x(S,363,S+.34,363.7,2+3.7*v-f,1.85,Te)}x(601,281,641,301,-f/2,f,11908782),x(600,280,642,301,.1,.3,g),_(601,281,641,301,.62),Kt(Ke(621),xn(291),40*$e,20*$e);for(let v=0;v<4;v++){st(Ke(641),v*3.7+2,xn(291),.14,1.85,6.4,so);for(let S=0;S<8;S++)st(Ke(641)+.1,v*3.7+2,xn(291)+(S-3.5)*.9,.21,2,.09,Te);st(Ke(641),v*3.7+3.48,xn(291),.85,.25,7.5,hn)}}let m={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[477,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[v,S,y,M,A,b]of m[t]||[]){let P=p?1.55:t===234?.98:.5;for(let V=0;V<A;V++){let k=Ke(v+(V+.5)*(y-v)/A);for(let U of[-1,1]){let F=k+U*(y-v)*$e/A*.38;st(F,f+P+.02,xn((M+S)/2),.13,.16,(M-S)*$e-.55,fn);for(let H=0;H<=b;H++)st(F,f+.125+P/2,xn(S+(M-S)*H/b)-.42*(2*H/b-1),.12,P-.25,.12,fn)}}let R=(y-v)*$e/A,B=(M-S)*$e/b,N=Math.ceil(R/1.7),W=Math.ceil(B/2.2);for(let V=0;V<A;V++)for(let k=0;k<b;k++)for(let U=0;U<N;U++)for(let F=0;F<W;F++)st(Ke(v)+(V+(U+.5)/N)*R,f+P+.19,xn(S)+(k+(F+.5)/W)*B,(R-.48)/N-.035,.23,(B-.48)/W-.035,A_)}}var Tm=[[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[e,t,n,i,s]of Tm){let r=(n-e)*$e,o=(i-t)*$e,c=Ke((e+n)/2),a=xn((t+i)/2);st(c,s,a,r,.23,o,s>10?14210505:12106408);for(let l of[-1,1]){if(st(c,s-.16,a+l*o/2,r,.19,.13,fn),s>10)continue;let h=Math.ceil(Math.max(r,o)/5);for(let u=0;u<=h;u++){let d=c+(r>o?u/h-.5:l*.43)*r,f=a+(r>o?l*.43:u/h-.5)*o;st(d,s/2,f,.22,s,.22,Me),Kt(d,f,.22,.22)}}}function Dd(e,t,n,i,s,r,o,c){let[a]=st(0,0,0,Math.hypot(t-e,i-n),r,o,c);a.makeRotationZ(Math.atan2(i-n,t-e)).scale(new G(Math.hypot(t-e,i-n),r,o)).setPosition((e+t)/2,(n+i)/2,s)}var ro=Ke(364),Cc=Ke(440),ea=2.68,sh=3.57,bm=-24.68;Dd(ro,Cc,ea,sh,-25.55,.22,1.82,hn);for(let[e,t,n]of[[-.09,.15,15460055],[.08,.09,5328713],[.24,.04,fn],[.48,.043,fn],[.73,.043,fn],[1.13,.058,Te]])Dd(ro,Cc,ea+e,sh+e,bm,t,.068,n);for(let e=0;e<=20;e++){let t=ro+(Cc-ro)*e/20,n=ea+(sh-ea)*e/20;st(t,n+.6,bm,.048,1.08,.064,Te),e%5===0&&(st(t,n/2,-24.98,.255,n,.26,hn),Kt(t,-24.98,.255,.26),st(t,n-.18,-25.55,.31,.18,1.91,Me))}function C_(e,t){if(e<ro-.2||e>Cc+.2||t<-26.66||t>-24.43)return!1;let n=(e-ro)/(Cc-ro);return ea+(sh-ea)*n-(Math.abs(n*4-Math.round(n*4))<.06?.27:.11)-Fm(e,t)<1.93}function Em(e,t,n,i,s){for(let r=1;r<=s;r++){let o=3.7*r-.15;if(st(e,o,t,n,.3,i,hn),r!==s)for(let c of[-1,1])st(e,o+.57,t+c*i/2,n,.85,.15,ta),st(e,o+1.15,t+c*i/2,n,.055,.065,fn)}for(let r of[-1,1])for(let o of[-1,1]){let c=e+r*(n/2-.16),a=t+o*(i/2-.16);st(c,s*1.85,a,.31,s*3.7,.31,hn),Kt(c,a,.31,.31)}}Em(Ke(580),xn(297.5),37*$e,7*$e,4);Em(Ke(465),xn(92),5.9,1.53,4);st(Ke(465),14.96,xn(92),6.35,.31,2.38,Me);Bp(st,Kt);var ki=Ke(435);function Dn(e,t,n,i,s,r,o){st(ki+e,t,n,i,s,r,o)}function na(e,t,n,i,s,r,o){let c=document.createElement("canvas");c.width=1024,c.height=256,e.length===1&&(c.width=256);let a=c.getContext("2d");a.fillStyle=o,a.font='bold 216px "Kaiti TC",serif',a.textAlign="center",Array.from(e).forEach((u,d)=>a.fillText(u,(d+.5)*c.width/e.length,206));let l=new an(c);l.colorSpace=ke;let h=new Mt(new nn(s,r),new An({map:l,transparent:!0}));h.position.set(ki+t,n,i),Qe.add(h)}var Nc=Ke(644),ia=xn(363),Ad=5397350,Am=14207923;function tn(e,t,n,i,s,r,o){st(Nc+e,t,ia+n,i,s,r,o)}tn(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let e of[-13.1,-3.1]){for(let t=0;t<4;t++){let n=3.7*t+2;tn(e,n,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)tn(e+i*.78,n,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)tn(e,n-.93+i*.16,1.12,5.1,.035,.08,Ad);tn(e,n+.57,1.04,5.1,.065,.1,hn)}for(let t=-2;t<=2;t++)tn(e+t*1.28,7.42,1.08,.15,14.84,.52,Ad)}for(let e of[-15.72,-10.3,-6,-.38])tn(e,7.72,1.04,.53,15.44,.85,9474188);tn(-8.15,7.6,1.01,3.78,15.2,.41,Am);tn(-8,15.21,1.03,16.55,.59,1,10986910);for(let e=0;e<4;e++){let t=Nc-8.15-ki,n=11.1-e*1.85;na("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t+.045,n-.05,ia+1.25,1.42,1.42,"#60482a"),na("\u5BB6\u9F4A\u9AD8\u4E2D"[e],t,n,ia+1.27,1.42,1.42,"#d5ac55")}na("\u25BD",Nc-8.15-ki,13.52,ia+1.26,1.66,1.55,"#886d32");na("Chia Chi",Nc-8.15-ki,12.66,ia+1.28,1.87,.38,"#886d32");Kt(Nc-8,ia+.72,16,1.5);for(let e=0;e<4;e++){let t=2+3.7*e;tn(.19,t,-1.98,.28,2.08,4.46,6583162),tn(.28,t+.51,-1.98,.25,.064,4.52,hn),tn(.17,t+1.49,-1.98,.36,.74,4.54,Am);for(let n=0;n<3;n++)tn(.46,t-.91+n*.15,-1.98,.065,.042,4.45,Ad)}for(let e=0;e<=5;e++)tn(.44,7.56,.29-e*.905,.72,15.12,.17,7830912);tn(.26,15.14,-1.8,1,.58,5.72,10986910);for(let e=0;e<4;e++)tn(-8.15,11.1-e*1.85,1.223,3.62,.022,.016,11838087);for(let e of[-25,-22])tn(e,8.77,-4.85,.48,17.54,.51,Me),tn(e,16.15,-8.3,.44,.46,7.4,Me);for(let e=0;e<30;e++)tn(-23.5,6+e*.36,-4.57,2.66,.13,.37,hn);tn(-23.5,17.03,-4.87,3.45,.44,.52,Me);for(let e=0;e<4;e++){let t=3.7*e;tn(-30.4,t+3.36,-4.09,10.2,.47,1.42,Me),tn(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let n of[-28,-32.5]){tn(n,t+1.3,-3.82,1.08,.73,.55,Te);for(let i=0;i<5;i++)tn(n,t+1.05+i*.12,-3.52,.81,.045,.06,fn)}tn(-30.4,t+2,-4.28,10.1,1.65,.35,so);for(let n=0;n<12;n++)tn(-35+n*.84,t+2,-4.05,.064,1.7,.12,fn)}var fo=Ue.west.right,rh=pn,Uc=rh-fo,Fc=(fo+rh)/2;for(let e of[fo+.14,rh-.44]){if(e<0){st(e,5.53,Ui-.52,.89,3.86,1.18,Me);continue}st(e,3.73,Ui-.52,.89,7.46,1.18,Me),Kt(e,Ui-.52,.89,1.18),st(e,7.65,(Ze+Ui)/2,.54,.6,Ui-Ze,Me)}for(let e of[39.52,41.83,43.87])st(Fc,6.94,e,Uc,.69,.67,Me);for(let e of[fo+.14,-6.65,rh-.44])st(e,6.96,41.61,.76,.65,5.14,Me);st(-6.65,5.4,43.66,.86,3.8,1.15,Me);st(Fc,7.22,41.61,Uc,.13,5.14,14604490);st(Fc,3.5,Ui-.2,Uc,.38,.41,Me);Hp(st,Kt,fo,Ue.west.south);kp(st,na,ki,fo,pn,Ui,Mc,Ze);st(fo+.16,16.53,41.16,.32,3.46,4.54,Me);st(Fc,18.48,41.16,Uc,.18,4.54,hn);st(Fc,18.83,43.23,Uc,.62,.19,Me);st(.23,18.83,41.06,.18,.62,4.38,Me);var R_=3679863;for(let e=0;e<6;e++)st(12.33+e*.13,1.56,40.73,.057,3.12,.15,R_);for(let e=1;e<=3;e++)st(dd,3.7*e+1.84,Zt,.062,3.68,.074,8878752);Gp(Qe,st,pn,kn,Zt,Ze+.46);Xp(st,Kt);st(14.1,18.37,35.66,5.45,.26,7.7,hn);for(let e of[13.18,16.8])st(e,9.18,31.94,.87,18.36,.93,Me),Kt(e,31.94,.87,.93);for(let e=1;e<=5;e++)if(st(14.98,3.7*e-.32,31.94,4.46,.64,.9,Me),e<5){st(14.98,3.7*e+.27,31.89,3.6,.54,.19,Me);for(let t=0;t<4;t++)st(14.98,3.7*e+.58+t*.19,31.89,3.6,.045,.06,7892358)}Zp(st,Qe,y2);var br=(...e)=>Jp(st,...e);Kt(Ve,Zt-2.4,7.6,4.8);Vp(st,Ve,Zt);jo(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],[yp,pm(dp),...pp.map(pm),[-20.14,-9.68,7.4,10.74,31.26,39.16]]);gp((e,...t)=>st(e+Vn,...t),{add(e){e.position.x+=Vn,Qe.add(e)}});f2(st,Ue,Qe);st(13.16,1.65,35.74,.72,3.3,.72,Me);Kt(13.16,35.74,.72,.72);st(14.87,3.28,34.42,4.28,.54,5.35,Me);c2(st,Kt);st(16.68,1.75,36.85,.24,3.5,5.3,Me);for(let e=0;e<6;e++){let t=35.22+e*.66;st(16.15,.47,t,.46,.08,.54,9266506),st(16.4,.74,t,.06,.48,.54,8610377);for(let n of[-.2,.2])for(let i of[-.2,.2])st(16.15+n,.22,t+i,.04,.44,.04,fn)}Kt(16.24,36.9,.75,4.2);st(16.53,1.78,37.1,.05,1.13,4.12,8546131);st(16.49,1.78,37.1,.04,.98,3.99,14206366);var Sr=Ve-.52;for(let e of[.54,Sr])st(e,1.77,40.18,.94,3.54,1.02,Me),Kt(e,40.18,.94,1.02);for(let e=0;e<9;e++)st(Sr+(e-4)*.128,.429,38.53,.123,.058,2.36,6706506);for(let e of[37.4,38.51,39.64]){st(Sr,.39,e,1.18,.065,.066,3486260);for(let t of[-1,1])st(Sr+t*.555,.21,e,.069,.38,.07,3486260)}for(let e of[-1,1]){st(Sr+e*.56,.08,38.51,.065,.07,2.32,3486260);for(let t=0;t<4;t++)st(Sr+e*.475,.75+t*.59,40.18,.013,.012,1.02,6906717)}Kt(Sr,38.53,1.18,2.36);st(Sr-.482,.49,40.19,.14,.69,.21,11350058);br(3.15,.013,37.61,26.9,.014,5.62,12037024);for(let e=-16;e<28;e++)br(e*.6,.022,37.61,.012,.004,5.62,9537662);for(let e=0;e<10;e++)br(3.15,.022,34.9+.6*e,26.9,.004,.012,9537662);st(2.84,.031,48.91,26.32,.014,16.98,10576459);for(let e=0;e<84;e++)st(2.84,.039,40.45+.2*e,26.32,.005,.012,13472375);for(let e=0;e<65;e++)st(-10+e*.4,.039,48.91,.009,.005,16.98,11828068);for(let e of[35.02,37.68,40.18]){st(-4.55,3.04,e,10.9,.5,.38,Me);for(let t of[-7.65,-3.56,-.14])st(t,3.37,e+.86,1.23,.07,.17,16774877)}for(let e of[-9.9,.47])st(e,3.07,37.56,.47,.59,5.91,Me);bp(st,Kt,Qe);Ep(st,Kt,Qe);Dn(0,.036,59.4,18,.024,2.18,9337192);for(let e=-9;e<9;e++){let t=59.4+(e%2?.43:-.43);Dn(e+.5,.054,t,1.16,.012,.17,Te),Dn(e,.054,59.4,.16,.012,1,Te),Dn(e+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let e of[-1,1]){let t=e*10;Dn(t,1.3,58,1.1,2.6,1.15,6512469),Kt(ki+t,58,1.1,1.15),Dn(t,2.97,58,.34,.55,.34,Te),Dn(t,3.3,58,.52,.15,.52,fn);let n=e>0?62-ki-10.5:61,i=e*(10.5+n/2);Dn(i,.42,58,n,.84,.55,Me),Kt(ki+i,58,n,.55);for(let s=0;s<(e>0?106:128);s++)Dn(e*(10.7+s*.47),1.33,58,.2,1.3,.32,hn);Dn(e*13.9,1.57,58,6.3,2,.65,3692886),Dn(e*13.9,2.65,58,6.7,.15,1,fn);for(let s=0;s<6;s++)Dn(e*(11.42+s),1.54,58.34,.83,1.35,.04,Te);for(let s=0;s<40;s++){let r=1.8+1.15*Math.cos(s/39*Math.PI/2)**2;Dn(e*(2.2+s*.18),r/2,58,.032,r,.045,9800040),Dn(e*(2.2+s*.18),r,58,.19,.09,.12,fn)}for(let s of[.2,.62,1.73])Dn(e*5.75,s,58,7.16,.065,.12,fn);Kt(ki+e*5.75,58,7.16,.12),na(e<0?"\u5BB6":"\u9F4A",e*3.4,1.3,58.11,1.43,1.25,"#f3d799")}var oh=7,ah=.14,Rc=.32,sa=.075,Be=ah*oh+sa,wr=28.64,ch=wr+.58,Ai=ch+Rc*oh,Qi=8.2,ra=16.8,oa=(Qi+ra)/2,aa=ra-Qi,Kf=[-52,-47.5,ra,ra+.04,41.9,42,43.5,44],mm=[-22,-14.1,wr,Ai];function Is(e,t){return e>ra&&e<42&&t>=wr&&t<Ai?-Be:-Be*Math.max(0,Math.min(1,(e+52)/4.5,(44-e)/.5,(t+22)/7.9,(Ai-t)/(Ai-wr)))}function lh(e,t,n,i,s,r,o){let c=e-i/2,a=e+i/2,l=n-r/2,h=n+r/2;function u(d,f,p,g){p>d&&g>f&&br((d+p)/2,t,(f+g)/2,p-d,s,g-f,o)}u(c,l,a,Math.min(h,-22)),u(c,Math.max(l,Ai),a,h),u(c,Math.max(l,-22),Math.min(a,-52),Math.min(h,Ai)),u(Math.max(c,44),Math.max(l,-22),a,Math.min(h,Ai))}lh(0,-.15,0,650,.15,650,12569264);lh(0,-.06,0,162,.11,124,13945785);for(let e=-80;e<81;e+=3)lh(e,.002,0,.018,.003,124,10985362);for(let e=-60;e<61;e+=3)lh(0,.002,e,162,.003,.018,10985362);var $o=[];for(let e=0;e<Kf.length-1;e++)for(let t=0;t<3;t++){let n=Kf[e],i=Kf[e+1],s=mm[t],r=mm[t+1];if(t===2&&e===1){let u=function(d,f,p){let g=Is(d,p);$o.push(d,-Be,s,d,g,p,f,-Be,s,f,-Be,s,d,g,p,f,g,p)},c=Qi,a=Ve-yc,l=Ve+yc,h=Zt-Yp;for(let[d,f]of[[n,-44.4],[-44.4,-29.4]])for(let[p,g]of[[s,30.34],[30.34,r]]){let x=(_,w)=>_>n&&w<r?-Be:Is(_,w);$o.push(d,x(d,p),p,d,x(d,g),g,f,x(f,p),p,f,x(f,p),p,d,x(d,g),g,f,x(f,g),g)}u(-29.4,a,r),u(a,l,h),u(l,c,r),$o.push(c,-Be,s,c,-Be,r,i,-Be,r,c,-Be,s,i,-Be,r,i,-Be,s);continue}if(t===2&&e===3){$o.push(n,-Be,s,n,-Be,r,i,-Be,r,n,-Be,s,i,-Be,r,i,-Be,s);continue}let o=[[n,s],[n,r],[i,r],[i,s]];(e===0&&t===2||e===Kf.length-2&&t===0)&&o.push(o.shift());for(let c of[0,1,2,0,2,3]){let[a,l]=o[c];$o.push(a,Is(a,l)-.005,l)}}var Nd=new gn;Nd.setAttribute("position",new se($o,3));Nd.computeVertexNormals();var Cm=new Mt(Nd,new Ot({color:13945785}));Cm.receiveShadow=!0;Qe.add(Cm);Dn(0,.012,56,25,.014,12,12156521);for(let e=-25;e<=25;e++)Dn(e*.5,.022,56,.012,.005,12,hn);for(let e=0;e<24;e++)Dn(0,.023,50+e*.5,25,.005,.012,hn);st(0,-.02,72,162,.04,20,5592404);for(let e=0;e<12;e++)Dn(12,.026,63+e*1.5,5,.01,.66,Te);var Tr=document.createElement("canvas");Tr.width=2048;Tr.height=1024;var ct=Tr.getContext("2d"),Er=91,ha=42.6,ps=-2,vr=7.2,Vi=ha/2,ds=Er/2-Vi,gi=Tr.width/Er,Tn=Tr.height/ha,Pc=6,fh=1.03,Ud=.11,Gi=Ud+Pc*fh+.38,Cd=-46,Rm=41,co=1024+(Cd-ps)*gi,hh=1024+(Rm-ps)*gi,th=13.05,io=7.461,Pm=1.135,Ic=[-8.048,7.352,23.902].map(e=>1024+(e-ps)*gi);function uh(e,t){let n=Vi-t;e.beginPath(),e.moveTo(-ds,-n),e.lineTo(ds,-n),e.arc(ds,0,n,-Math.PI/2,Math.PI/2),e.lineTo(-ds,n),e.arc(-ds,0,n,Math.PI/2,3*Math.PI/2),e.closePath()}function Fd(e,t,n=!0){ct.save(),ct.translate(Tr.width/2,Tr.height/2),ct.scale(gi,Tn),uh(ct,e),ct.fillStyle=ct.strokeStyle=t,ct.lineWidth=.105,n?ct.fill():ct.stroke(),ct.restore()}function Im(e,t){return Math.hypot(Math.max(0,Math.abs(e-1024)/gi-ds),(t-512)/Tn)}ct.save();ct.translate(1024,512);ct.scale(gi,Tn);var Lm=ct.createRadialGradient(-ds,0,Vi,-ds,0,Vi+9);for(let[e,t]of[[0,"#7d815b"],[.12,"#85845e"],[.16,"#817e69"],[.35,"#888377"],[1,"#888377"]])Lm.addColorStop(e,t);ct.fillStyle=Lm;ct.fillRect(-Er/2,-Vi,Vi,Vi);ct.restore();Fd(0,"#ac5050");Fd(Gi,"#918576");ct.fillStyle="#ac5050";ct.fillRect(co,1024-Gi*Tn,hh-co,Gi*Tn);var gm=137;function oo(){return(gm=gm*16807%2147483647)/2147483647}for(let e=0;e<6e4;e++){let t=oo()*2048,n=oo()*1024;Im(t,n)<Vi-Gi&&(ct.fillStyle=e%2?"#b39d84a0":"#70775280",ct.fillRect(t,n,4,3))}ct.save();ct.translate(1024,512);ct.scale(gi,Tn);uh(ct,Gi);ct.clip();for(let e=0;e<410;e++){let t=oo()*78-39,n=oo()*30-15,i=.25+oo()*2.3,s=ct.createRadialGradient(t,n,0,t,n,i);s.addColorStop(0,e%3?"#e3c9ad65":"#62705160"),s.addColorStop(1,"#aa996000"),ct.fillStyle=s,ct.fillRect(t-i,n-i,2*i,2*i)}for(let e=0;e<6;e++)ct.strokeStyle="#65764c26",ct.lineWidth=.4+e*.24,ct.stroke();ct.restore();ct.save();ct.translate(1024,512);ct.scale(gi,Tn);uh(ct,Gi);ct.clip();var Dm=-18.74-ps;ct.fillStyle="#91b689";ct.fillRect(Dm,-Vi,Er,ha);ct.beginPath();ct.rect(Dm,-Vi,Er,ha);ct.clip();for(let[e,t,n]of[[-2.69,12.43,1.3],[14.6,1.12,1.5],[-1.08,6.06,.75],[-10.63,-.23,.64],[3.26,17.41,.82]])for(let i=0;i<11;i++){let s=e-ps+n*Math.sin(5*i)*.72,r=t-vr+n*Math.sin(2*i)*.46,o=n*(.32+.06*(i%5)),c=ct.createRadialGradient(s,r,0,s,r,o);c.addColorStop(0,"#473f4352"),c.addColorStop(1,"#65555400"),ct.fillStyle=c,ct.fillRect(s-o,r-o,2*o,2*o)}ct.restore();ct.strokeStyle="#fbf3da";ct.lineWidth=2;var Nm=[];for(let e of Ic){let t=e===Ic[2];for(let n of[-1,1]){let o=function(l,h,u,d){ct.beginPath(),ct.arc(0,l,h,u,d),ct.stroke()},i=t?512+n*Pm*Tn:512+n*th*Tn,s=t?n:-n;ct.save(),ct.translate(e,i),ct.scale((t?.8:1)*io*gi/170,s);let r=t?210:th*Tn;ct.fillStyle="#b95861",ct.fillRect(-56,0,112,131),ct.strokeRect(-170,0,340,r),ct.strokeRect(-56,0,112,131),o(131,41,0,Math.PI*2),o(36,150,0,Math.PI);for(let l of[-1,1])ct.strokeRect(l*150,0,.5,36);t||(ct.fillRect(-40,r,80,1),o(r,41,Math.PI,Math.PI*2)),ct.restore();let c=ps+(e-1024)*Er/2048,a=vr+(i-512)*ha/1024;Nm.push({bx:c,bz:a,dir:s,split:t})}t||(ct.fillStyle="#b95861",ct.beginPath(),ct.arc(e,512,40,0,Math.PI*2),ct.fill(),ct.beginPath(),ct.moveTo(e-io*gi,512),ct.lineTo(e+io*gi,512),ct.stroke())}ct.save();ct.translate(Ic[0],512);ct.scale(gi,Tn);ct.lineWidth=.052;ct.strokeStyle="#f2db83";ct.strokeRect(-4.5,-8.1,9,16.2);for(let e of[-3,0,3])ct.beginPath(),ct.moveTo(-4.5,e),ct.lineTo(4.5,e),ct.stroke();ct.strokeStyle="#507992";ct.lineWidth=.04;ct.strokeRect(-5.24,-10.74,10.48,21.48);ct.restore();ct.save();var dh=-20.68,ph=20.13;ct.translate(1024+(dh-ps)*gi,512+(ph-vr)*Tn);ct.scale(gi,Tn);ct.beginPath();ct.arc(0,0,1.13,0,2*Math.PI);ct.fillStyle="#817f7b";ct.fill();ct.strokeStyle="#454447";ct.lineWidth=.075;ct.stroke();ct.strokeStyle="#cdc8bf";ct.lineWidth=.026;ct.setLineDash([.12,.18]);ct.beginPath();ct.arc(0,0,.85,0,Math.PI*2);ct.stroke();ct.setLineDash([]);ct.strokeStyle="#eae4d4";ct.lineWidth=.055;ct.beginPath();ct.moveTo(-.97,.56);ct.lineTo(.97,-.56);ct.stroke();ct.restore();for(let e=0;e<95e3;e++){let t=oo()*2048,n=oo()*1024;(Im(t,n)<Vi-.08||t>co&&t<hh&&n>1024-Gi*Tn)&&(ct.fillStyle=e%2?"#ffffff12":"#00000014",ct.fillRect(t,n,2,2))}var bd=Vi-Gi+.18;ct.save();ct.translate(1024,512);ct.scale(gi,Tn);ct.fillStyle="#98948c";for(let e of[-1,1]){for(let t=-ds+1;t<ds;t+=3.1)ct.fillRect(t-.29,e*bd-.13,.58,.26);for(let t=0;t<15;t++){let n=(t+.5)*Math.PI/15-Math.PI/2;ct.save(),ct.translate(e*(ds+Math.cos(n)*bd),Math.sin(n)*bd),ct.rotate(e*n),ct.fillRect(-.13,-.29,.26,.58),ct.fillStyle="#45494a";for(let i=-3;i<=3;i++)ct.fillRect(-.105,i*.074,.21,.042);ct.restore()}}ct.restore();for(let e=0;e<=Pc;e++){let t=Ud+e*fh;Fd(t,"#fff2dc",!1),ct.fillStyle="#fff2dc",ct.fillRect(co,1024-(t+.0525)*Tn,hh-co,.105*Tn)}for(let e of[co+1,hh-4])ct.fillRect(e,1024-(Gi-.38)*Tn,2.5,fh*Pc*Tn);ct.save();ct.textAlign="center";ct.textBaseline="middle";ct.font="bold 17px sans-serif";for(let e=0;e<Pc;e++)ct.save(),ct.translate(co+28,1024-(Ud+(e+.5)*fh)*Tn),ct.rotate(Math.PI/2),ct.fillText(String(Pc-e),0,0),ct.restore();ct.restore();var Od=new an(Tr);Od.colorSpace=ke;Od.anisotropy=8;u2(Nm,vr,Be,st,Kt,Qe);st(dh-.91,.37-Be,ph-1.51,.052,.74,.052,5722186);st(dh-.91,.055-Be,ph-1.51,.27,.1,.27,Te);Kt(dh-.91,ph-1.51,.08,.08);var mh=new Mt(new nn(Er,ha),new Ot({map:Od,alphaTest:.5}));mh.rotation.x=-Math.PI/2;mh.position.set(ps,.018-Be,vr);mh.receiveShadow=!0;Qe.add(mh);var Um=[];function eh(e,t,n,i,s,r){st(e,s/2,t,n,s,i,r),Um.push([e,t,n/2,i/2,s])}Mp(st,Kt,Qe,Is);function Fm(e,t){let n=Z2(e,t);if(n!==void 0)return n;let i=wc(e,t);if(i!==null)return i;let s=vp(e,t);if(s)return s;let r=Is(e,t);if(e>=-68&&e<=-10&&t>=47.42&&t<=53.18)return fd(e);if(e<=-43.6&&e>=-66&&t>53.18&&t<=55.48||e<-66&&e>=-79&&t>=54.39&&t<=56.61||e<-78.9&&e>=-80.35&&t>=48.72&&t<=56.6)return .07;if(r<0)return e>=Qi&&e<=ra&&t>=wr&&t<Ai?-Be+sa+ah*Math.max(0,1+Math.floor((t-ch)/Rc)):r;let o=P_(e,t);for(let[c,a,l,h,u]of Um)Math.abs(e-c)<=l&&Math.abs(t-a)<=h&&(o=Math.max(o,u));return o}st(oa,-Be+.013,wr-.14,aa,.026,.25,fn);for(let e=0;e<86;e++)st(Qi+.05+e*.1,-Be+.028,wr-.14,.042,.008,.19,3422012);st(oa,-Be+sa/2,wr+.29,aa,sa,.58,Me);for(let e=0;e<oh;e++){let t=sa+ah*(e+1),n=ch+(e+.5)*Rc;st(oa,t/2-Be,n,aa,t,Rc,9538693),st(oa,t-Be+.005,n-.13,aa,.011,.045,13420735)}br(6,-.065,(Ai+34.8)/2,21.6,.13,34.8-Ai,11709346);st(7.25,.072,31.34,1.88,.144,.24,10262928);Kt(7.25,31.34,1.88,.24);for(let e=0;e<6;e++)br(6,.003,Ai+e*.6,21.6,.007,.015,8748146);for(let e=0;e<28;e++)br(.45+e*.6,.003,(Ai+34.8)/2,.014,.007,34.8-Ai,8748146);var Om=-10,Bd=Qi-Om,zd=(Om+Qi)/2;br(zd,-Be/2,29.94,Bd,Be,2.6,Me);st(zd,.07,28.95,Bd,.14,.62,11906209);st(Qi-.13,.07,30.13,.26,.14,2.68,Me);for(let e=0;e<5;e++)st(Qi-.016,-.49,29.1+e*.51,.035,1.01,.498,11183254);for(let e=0;e<3;e++)st(Qi-.011,-.23-e*.255,30.07,.04,.012,2.56,8486263);for(let e=0;e<9;e++)st(Qi-.4-e*.18,.076,29.23,.174,.154,.42,11644323);st(oa,.008,Ai+.035,aa,.014,.095,15248677);for(let e=0;e<oh;e++)for(let t of[.03,.065])st(oa,sa+ah*(e+1)-Be+.003,ch+e*Rc+t,aa,.006,.012,7499626);Kt(zd,29.94,Bd,2.6);for(let e=0;e<8;e++)st(Qi-1.18-e*2.08,-.6,28.62,1.34,.2,.045,5715797);var ms=Math.SQRT1_2,Lc=43.25,ca=-24.25,Bm=[];function zm(e,t){return[Lc+(e-t)*ms,ca+(e+t)*ms]}function He(e,t,n,i,s,r,o,c=0){let a=t-s/2,l=t+s/2;if(!c&&l>12.45&&a<15.24){a<12.45&&Qf(e,(a+12.45)/2,n,i,12.45-a,r,o),l>15.24&&Qf(e,(l+15.24)/2,n,i,l-15.24,r,o);let h=Math.max(12.45,a),u=Math.min(15.24,l),d=(-27.68-ca)/ms-n-r/2,f=(-25.45-ca)/ms-n+r/2,p=(46.04-Lc)/ms+n-r/2;for(let[g,x]of[[e-i/2,Math.min(d,e+i/2)],[Math.max(e-i/2,f),Math.min(p,e+i/2)]])x>g&&Qf((g+x)/2,(h+u)/2,n,x-g,u-h,r,o);return}Qf(e,t,n,i,s,r,o,c)}function Qf(e,t,n,i,s,r,o,c=0){let[a,l]=zm(e,n),h=Nn.kind(o,i,s,r,Ps),u=st(a,t,l,i,s,r,o,h);o===gh&&u[1].multiplyScalar(1.65);let d=u[0];d.makeRotationY(-Math.PI/4).multiply(new le().makeRotationX(c)),d.scale(new G(i,s,r)).setPosition(a,t,l)}function km(e,t,n,i){let[s,r]=zm(e,t);ih.push([s,r,n/2+.34,i/2+.34,!0])}function Gm(e,t,n,i,s){He(0,i/2,e,t,i,n,s),Bm.push([e,t/2,n/2,i])}function P_(e,t){let n=(e-Lc+t-ca)*ms,i=(t-ca-e+Lc)*ms,s=0;for(let[r,o,c,a]of Bm)Math.abs(n)<=o&&Math.abs(i-r)<=c&&(s=Math.max(s,a));return s}var gh=16758037,Rd=14539471,lo=9410196;He(0,7.4,-.25,12.6,14.8,.48,14342089);km(0,-.5,12.5,1.16);He(0,2.25,.09,5.1,2.45,.19,gh);He(0,2.03,.205,3.64,1.87,.065,so);for(let e of[-1.8,-.9,0,.9,1.8])He(e,2.04,.262,.052,1.86,.06,Rd);for(let e of[1.2,2.66,2.94])He(0,e,.27,3.65,.05,.06,Te);for(let e of[-1,1])He(e*.11,1.98,.323,.038,.48,.06,fn),He(e*2.53,2.28,.24,.16,2.49,.49,gh),He(e*3.54,2.07,.05,1.22,1.99,.11,5852486),He(e*3.54,2.38,.15,.98,.74,.07,so),He(e*4.34,1.83,.17,.36,3.65,.47,ta);He(0,3.19,.245,5.18,.49,.26,gh);for(let e of[-1,1]){He(e*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)He(e*2.04,1.45+t*.2,.27,.32,.025,.02,Te);He(e*2.92,2.12,.17,.24,.42,.08,9120035),He(e*2.92,2.12,.22,.14,.065,.02,Te)}for(let e=-2;e<=2;e++)He(e*1.83,3.31,1.06,.7,.055,.13,16776163);var xh=document.createElement("canvas");xh.width=1024;xh.height=128;var _h=xh.getContext("2d");_h.fillStyle="#fffce8";_h.font="600 82px Georgia,serif";_h.textAlign="center";_h.fillText("Y O U R   L I B R A R Y",512,92,982);var Vm=new an(xh);Vm.colorSpace=ke;var kd=new Mt(new nn(3.56,.43),new An({map:Vm,transparent:!0}));kd.rotation.y=-Math.PI/4;kd.position.set(Lc-.39*ms,3.2,ca+.39*ms);Qe.add(kd);for(let e=1;e<=4;e++){let t=e*3.7;if(He(0,t-.15,.84,11.8,.3,2.02,ta),He(0,t-.36,1.7,11.85,.13,.22,Me),e===4)break;He(0,t+1.93,.07,8,1.65,.14,so);for(let n=-5;n<=5;n++)He(n*.79,t+1.93,.16,.06,1.68,.06,Te);He(0,t+.44,1.75,10.52,.9,.19,14342089);for(let n=0;n<3;n++)He(0,t+.94+n*.14,1.76,10.5,.04,.052,lo);for(let n=-6;n<=6;n++)He(n*.84,t+1.05,1.76,.046,.46,.06,fn);for(let n of[-1,1])He(n*4.81,t+.47,1.7,.34,.96,.26,hn),He(n*4.33,t-.19,.88,.23,.49,1.82,hn);for(let n of[-3.8,3.8])He(n,t+1.84,.42,.28,3.68,.37,ta)}var Hm=.125,Ec=.33,Gd=1.125;for(let e=0;e<9;e++){let t=(8.5-e)*Ec,n=(e+1)*Hm;eh(8.7,-26.5+t,65.4,Ec+.001,n,9407105),eh(47-t,2.1,Ec+.001,48.2,n,9604741);let i=1.5+t,s=9.7-.82*i;Gm(i,s,Ec+.003,n+.004,11709346),He(0,n+.009,i+.128,s,.011,.044,14538440),st(8.7,n+.005,-26.36+t,65.4,.012,.04,Rd),st(46.86-t,n+.005,2.1,.04,.012,48.2,Rd)}Gm(.75,10.55,1.51,Gd+.004,11709346);eh(10,-27.62,68,2.27,Gd,Me);eh(47.84,1,1.68,51,Gd,Me);for(let e of[-1.55,1.55]){for(let t=0;t<4;t++)He(e,1.57-t*.375,1.45+t*.99,.056,.98,.056,lo);for(let t of[1.45,1.7,1.95])He(e,t-.54,2.93,.057,.057,3.35,lo,Math.atan(Hm/Ec));km(e,2.9,.06,3.1)}for(let e of[21,37.35]){for(let t=0;t<4;t++)st(e,.51+t*.36,-23.61-t*.96,.057,.97,.057,lo);for(let t of[.45,.72,.96]){let[n]=st(e,0,0,.055,.055,3.25,lo);n.makeRotationX(.355).scale(new G(.055,.055,3.25)).setPosition(e,t+.565,-25.07)}Kt(e,-25.07,.06,3.07)}for(let e of[-11,3,17]){for(let t=0;t<4;t++)st(44.12+t*.96,.51+t*.36,e,.057,.97,.057,lo);for(let t of[.45,.72,.96])Dd(44.06,47.1,t,t+1.13,e,.054,.054,lo);Kt(45.58,e,3.08,.06)}var Pd=6768946;for(let e of[39.25,42.5]){st(e,3.08,-12,.19,.26,8.4,Pd);for(let t of[-16,-12,-8])st(e,1.52,t,.17,3.04,.17,Pd),Kt(e,t,.17,.17),st(e,.16,t,.29,.32,.29,fn)}for(let e=0;e<21;e++)st(40.88,3.28,-16.35+e*.435,4.07,.16,.105,7953211);for(let e of[-14,-10]){st(42.12,.47,e,.57,.12,2.84,Pd);for(let t of[-1,1])st(42.12,.21,e+t*1.1,.41,.42,.24,fn);Kt(42.12,e,.57,2.84)}for(let e of[-18,-3.15,16,29])st(e,.55,-24.8,2.5,1.1,1.25,hn),st(e,1.34,-24.8,2.35,.49,1.13,5472821),Kt(e,-24.8,2.5,1.25);var la=31;function _n(){return(la=la*16807%2147483647)/2147483647}var I_=new pe(.69,.72,.065,24),L_=new Xn(.71,.047,6,28).rotateX(Math.PI/2);function yh(e,t){st(e,.023,t,1,1,1,5785401,I_),st(e,.062,t,1,1,1,9932414,L_);for(let n=0;n<5;n++){let i=1.257*n+e;yn(new G(e+.54*Math.sin(i),.05,t+.54*Math.cos(i)),new G(e,.45,t),.2)}}var Ko=[];Ei.set(Nn.sprig,Ko);function xi(e,t,n,i,s=-1/0){for(let r=0;r<9;r++){let o=r*2.4+_n()*.68,c=_n()*1.8-.75,a=.62*i,l=i*(1.15+_n()*.66),h=new le().makeRotationFromEuler(new Xi(-c,o,_n()*3,"YXZ"));h.scale(new G(l,l*.85,1));let u=(Math.abs(h.elements[0])+Math.abs(h.elements[4]))*.5;h.setPosition(Math.max(s+u,e+Math.sin(o)*a),t+c*a*.84,n+Math.cos(o)*a),Ko.push([h,new $t([6389847,9547110,4485714,7968854][r%4]).multiplyScalar(.9+c*.28)])}}function Dc(e,t){let n=4.7+_n()*2.6;Kt(e,t,.5,.5),yh(e,t);let i=new G(e+.26,n*.48,t-.14);yn(new G(e,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,o=s<7?1.6+_n()*.82:_n()*1.12,c=new G(e+o*Math.cos(r),n+_n()*1.4-o*.57,t+o*Math.sin(r)),a=i.clone().lerp(c,.57);a.y-=.48,yn(i,a,.23),yn(a,c,.13),xi(c.x,c.y,c.z,1.32+_n()*.75)}}for(let e=0;e<480;e++)_n();var Ed=new pe(.32,.5,1,8);function yn(e,t,n){let i=t.clone().sub(e),s=new le().compose(e.clone().lerp(t,.5),new ii().setFromUnitVectors(new G(0,1,0),i.clone().normalize()),new G(n,i.length(),n));Ei.has(Ed)||Ei.set(Ed,[]),Ei.get(Ed).push([s,new $t(6837062)])}var D_=la;for(let[e,t]of[...[-3,5,12,19].map(n=>[43,n]),...[-29,-20,-12,0,9,18,26,32].map(n=>[n,n===-29?-18:-22])]){let n=(t===-22?8.8:9.6)+_n()*2.55;Kt(e,t,.62,.62),yh(e,t),yn(new G(e,0,t),new G(e,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+e*.6,r=new G(e+Math.cos(s)*(1.3+_n()*1.6),n+_n()*2.1,t+Math.sin(s)*2.1),o=new G(e+(r.x-e)*.52,6.9+_n(),t+(r.z-t)*.53);yn(new G(e,4+_n()*2,t),o,.31),yn(o,r,.22);let c=r.clone().add(new G(1.48*Math.sin(s),-1.15,-1.48*Math.cos(s)));yn(o,c,.124),xi(c.x,c.y,c.z,t===-22?1.52:1.06),xi(r.x,r.y,r.z,(t===-22?2.26:1.75)+_n()*.68)}}yh(37.6,-13.85);Kt(37.6,-13.85,.42,.42);yn(new G(37.6,0,-13.85),new G(37.7,3.6,-13.85),.31);for(let e=0;e<8;e++){let t=37.7+1.42*Math.cos(e*2.4),n=-13.85+Math.sin(e*2.4)*1.3,i=4.4+_n()*1.55;yn(new G(37.7,2.45,-13.85),new G(t,i,n),.11),xi(t,i,n,1.23)}for(let[e,t,n]of[[-42.77,-16.76,8.6],[-31,-17.9,7.4]]){Dc(e,t);for(let i=0;i<7;i++){let s=i*2.4,r=new G(e+1.52*Math.sin(s),n+Math.sin(3*s),t+1.47*Math.cos(s));yn(new G(e,3,t),r,.21),xi(r.x,r.y,r.z,2.04)}}var nh=-46.38;{Kt(-45.18,17.2,.46,.46),yn(new G(-45.18,Is(-45.18,17.2),17.2),new G(-45.18,4,17.2),.48);for(let n=0;n<12;n++){let i=new G(-45.18+Math.cos(n*2.4)*1.86,5.01+Math.sin(n*1.7),17.2+Math.sin(n*2.4)*1.7);i.x=Math.max(i.x,nh+.16),yn(new G(-45.18,3,17.2),i,.18),xi(i.x,i.y,i.z,2.05,nh)}}{let n=Is(-45.49,22.7);Kt(-45.49,22.7,.42,.42),yn(new G(-45.49,n,22.7),new G(-45.49,2.35,22.7),.32);for(let i=0;i<11;i++){let s=i*2.4,r=new G(-45.49+1.23*Math.cos(s),3.08+Math.sin(i*1.67),22.7+1.6*Math.sin(s));r.x=Math.max(r.x,nh+.16),yn(new G(-45.49,1.12,22.7),r,.115),xi(r.x,r.y,r.z,1.6,nh)}xi(-45.49,n+.72,22.7,.7)}for(let[e,t]of[[29,-15.4],[34.4,-12.5]]){let n=Is(e,t);Kt(e,t,.36,.36),yn(new G(e,n,t),new G(e,n+2.5,t),.28);for(let i=0;i<10;i++){let s=new G(e+1.7*Math.cos(i*2.4),n+2.85+Math.sin(i*1.7)*.63,t+1.67*Math.sin(i*2.4));yn(new G(e,n+1.38,t),s,.098),xi(s.x,s.y,s.z,1.84)}xi(e,n+4.33,t,1.86)}p2(Qe,Is,st,Kt,yn,xi);la=D_;for(let e=0;e<240;e++)_n();var Wm=[[-4.35,8.7],[12.6,15.8]];for(let[e,t]of Wm){if(Kt(74,e,7,t),e>0)for(let n=0;n<3;n++)st(77,8.16,e+(n-1)*5.6,6.2,.16,5.43,14869974);for(let n=0;n<=3;n++){let i=n*2.65;if(st(74,i+.12,e,7.35,.24,t+.25,n===3?9017995:12434353),n!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)st(s,i+1.4,e+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)st(s,i+.4+r*.19,e,.09,.06,t,12174269)}for(let s of[-1,1])st(74,i+.68,e+s*t/2,7,.94,.16,11909295)}}}for(let e=-51;e<50;e+=9)e<-11&&e%3===0&&Math.abs(e+24)>5&&Math.abs(e-39)>5&&Math.abs(e-9)>5&&Dc(73,e),Math.abs(e-5)>6&&e<35&&Dc(-76,e);n2(st,Kt);for(let e=-60;e<60;e+=10)Math.abs(e)>15&&Dc(e,e<=-50?56.49:55);var N_=la;for(let e=-65;e<-14;e+=10){Dc(e,e<-50?56.82:e===-45?57.2:55.3);for(let t=0;t<7;t++)Math.abs(e+t*.84+46.1)>3&&xi(e+t*.84,.64,56.5,.63)}la=N_;g2(st,Kt);x2(st);for(let[e,t]of[[-71.65,58.65],[-81.9,50],[-81.85,38.6]]){yh(e,t),Kt(e,t,.68,.68);let n=new G(e,0,t),i=new G(e-.12,3.4,t);yn(n,i,.95);for(let s=0;s<13;s++){let r=s*2.4,o=Math.cos(r),c=Math.sin(r),a=new G(e+o*2,4.4+_n(),t+c*2),l=new G(e+o*4.3,5.7+_n()*2,t+c*4.3);yn(i,a,.36),yn(a,l,.18),xi(l.x,l.y,l.z,2.45),xi(a.x,a.y+1.6,a.z,2);for(let h=0;h<5;h++){let u=a.clone().lerp(l,h*.08);yn(u,u.clone().add(new G(.07,-.45-_n()*1.92,.04)),.021+_n()*.022)}}}for(let e=0;e<22;e++)st(-84.94,.067,61.5-e,.17,.13,.984,12434096);for(let e=0;e<19;e++)st(-84.5+e,.067,61.94,.984,.13,.17,12434096);var Xm=new pe(.052,.065,3.9,12);st(-81.55,1.95,49.64,1,1,1,7567473,Xm);for(let[e,t,n]of[[.49,.12,9980470],[.439,.14,8756129]]){let i=new pe(e,e,t,40).rotateZ(1.46).rotateY(.4);st(-81.55,3.34,49.64,1,1,1,n,i)}Kt(-81.55,49.64,.14,.14);st(-84.54,1.95,59,1,1,1,8882308,Xm);var U_=new pe(.069,.069,.21,10);for(let e=0;e<9;e++)st(-84.54,.37+e*.21,59,1,1,1,e%2?3420978:15118658,U_);Kt(-84.54,59,.14,.14);for(let e of[-1,1])st(e*90,-.026,0,18,.05,162,6579300),st(e*90,.003,3,.1,.01,154,14993291),st(e*81,1,e<0?-11.25:0,.32,2,e<0?93.5:116,e===1?12365456:11183773),Kt(e*81,0,.32,116);for(let e=-56;e<58&&(st(81.18,1,e,.1,2.1,.3,hn),!(e+4>58));e+=4){for(let t of[.37,1.64])st(81.19,t,e+2,.1,.11,3.42,hn);for(let t of[.3,3.7])st(81.19,1,e+t,.1,1.34,.11,hn)}st(0,-.025,-71,162,.045,18,6513506);st(0,.002,-71,162,.009,.1,14993291);st(-48,1,-59,65,2,.35,11183773);Kt(-48,-59,65,.35);var zt=0,Gn=null,yr=document.querySelector("#routeHint"),Mr=[["\u64CD\u5834\u671D\u5317 \xB7 \u4FE1\u7FA9\u6A13",11,-6,0,.27],["\u64CD\u5834\u671D\u897F \xB7 \u96C1\u7FD4\u6A13",-18,6,Math.PI/2,.16],["\u64CD\u5834\u671D\u6771 \xB7 \u4EC1\u611B\u6A13",4,6,-Math.PI/2,.12],["\u64CD\u5834\u671D\u5357 \xB7 \u5FE0\u5B5D\u6A13\u8207\u53F8\u4EE4\u81FA",6,-4,Math.PI,.16],["\u6C38\u798F\u8DEF \xB7 \u96C1\u7FD4\u6A13",-95,5,-Math.PI/2,.31],["\u4E94\u5983\u8857 \xB7 \u56DB\u7DAD\u6A13",-46,-76,Math.PI,.21],["\u4E94\u5983\u8857 \xB7 \u6559\u8CC7\u4E2D\u5FC3",11,-76,Math.PI,.21],["\u5FE0\u7FA9\u8DEF \xB7 \u6771\u5317\u89D2",96,-27,Math.PI/2,.22],["\u5FE0\u7FA9\u8DEF \xB7 \u4EC1\u611B\u6A13",96,9,Math.PI/2,.16],["\u5FE0\u7FA9\u8DEF \xB7 \u79D1\u5BE6\u6A13",96,39,Math.PI/2,.2],["\u53F8\u4EE4\u81FA \xB7 \u6B63\u9762",7,17,Math.PI-.25,.32],["\u7A7F\u5802 \xB7 \u671D\u64CD\u5834",9.25,44,0,.01],["\u4EC1\u611B\u6A13 \xB7 \u659C\u770B\u8D70\u5ECA",31,18,-.88,.19],["\u6821\u6176\u5F71\u7247 \xB7 \u9AD8\u8655\u4FEF\u770B",40,-21,Math.PI-.55,-.18,14],["\u6821\u9580\u5167 \xB7 \u7A7F\u5802\u5165\u53E3",-2.5,55.8,.02,.2],["\u8DD1\u9053 \xB7 \u53F8\u4EE4\u81FA\u5074\u9762",17,24,1.97,.085],["\u64CD\u5834 \xB7 \u4EC1\u611B\u6A13\u6B63\u9762",16,1,-Math.PI/2,.155],["\u7A7F\u5802 \xB7 \u56DE\u671B\u6821\u9580",5,36,Math.PI,.05],["\u53F8\u4EE4\u81FA \xB7 \u8DD1\u9053\u659C\u770B\u78DA\u5854",10,19,2.28,.19],["\u7A7F\u5802\u4E2D\u592E \xB7 \u671D\u64CD\u5834",ki+2,39,0,-.055],["\u4EC1\u611B\u6A13 \xB7 \u5168\u666F",-6,2,-Math.PI/2,.12,5],["\u5357\u5074\u8DD1\u9053 \xB7 \u4EC1\u611B\u6A13\u8207\u4FE1\u7FA9\u6A13",-10,26,-1.03,.105],["\u6771\u5357\u89D2 \xB7 \u5C4B\u9802\u7FA4",93,66,.78,-.62,52],["\u5FE0\u5B5D\u6A13 \xB7 \u5C4B\u9802\u8207\u5854\u6A13",-16,-5,Math.PI+.38,-.36,36],["\u4FE1\u7FA9\u6A13 \xB7 \u5C4B\u9802",-2,4,-.13,-.43,35],["\u4EC1\u611B\u6A13\u6771\u5074 \xB7 \u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",66,19,-.45,.15],["\u4E94\u5983\u8857\u4E0A\u7A7A \xB7 \u4FE1\u7FA9\u6A13\u8207\u5F8C\u68DF",-10,-78,-2.5,-.59,38],["\u4FE1\u7FA9\u6A13 \xB7 \u897F\u6BB5\u659C\u5ECA",-5.95,-9,0,.18],["\u6771\u5317\u89D2 \xB7 \u8F49\u89D2\u9023\u5ECA",28,-12,-.89,.04,6],["\u6771\u5357\u89D2 \xB7 \u6CBF\u8857\u68DA\u9802",93,73,.77,-.57,27],["\u5065\u5EB7\u8DEF\u53E3 \xB7 \u6771\u5357\u89D2\u6821\u540D",85,70,.65,.45],["\u5065\u5EB7\u8DEF \xB7 \u5FE0\u5B5D\u6A13\u683C\u67F5",10,68,.51,.46],["\u5716\u66F8\u9928 \xB7 \u9EC3\u8272\u5165\u53E3",34.76,-15.76,-Math.PI/4,.135],["\u5716\u66F8\u9928 \xB7 \u968E\u68AF\u5EE3\u5834",34.6,-21.9,-1.54,.04,3.55],["\u5716\u66F8\u9928 \xB7 \u82B1\u67B6\u4E0B",40.74,-9.3,-.15,.09],["\u5716\u66F8\u9928 \xB7 \u56DE\u671B\u64CD\u5834",42.58,-23.58,2.38,-.08],["\u64CD\u5834 \xB7 \u8DD1\u9053\u8207\u7403\u5834",-2,7.72,0,-Math.PI/2,62],["\u5357\u5074\u76F4\u9053 \xB7 \u671D\u897F",36,25,Math.PI/2,-.14,5.8],["\u6771\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",12,-8,-2.32,-.86,28],["\u897F\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",-14,-8,2.32,-.86,28],["\u5065\u5EB7\u8DEF \xB7 \u897F\u5357\u89D2\u77F3\u6905",-72.5,61.65,.87,.08],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u5EAB\u5916\u89C0",-89,46,-1.05,.17],["B1 \xB7 \u6A5F\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-28,13,-1.54,-.15,0,1],["B2 \xB7 \u6C7D\u8ECA\u5340\uFF08\u5C40\u90E8\u793A\u610F\uFF09",-12,6,-1.54,.08,0,2],["\u5065\u5EB7\u8DEF\u5074 \xB7 B1 \u8D70\u4E0A\u56DB\u6A13",2.72,1.45,0,.14,0,1],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u4E09\u6A13\u770B\u64CD\u5834",-28.4,Ue.west.aisle,-.72,-.33,9.05,0,!0],["\u5065\u5EB7\u8DEF\u5074 \xB7 \u56DB\u6A13\u6CBF\u5ECA",-29.5,Ue.west.aisle,-1.39,-.14,12.75,0,!0],["\u4E8C\u6A13 \xB7 \u6D17\u624B\u81FA\u8207\u8D70\u5ECA",-26,Ue.west.aisle,-1.46,-.07,5.35,0,!0],["\u56DB\u6A13 \xB7 \u7D2B\u8272\u9023\u6A4B\u5F80\u96FB\u68AF",10.6,Xe,Math.PI/2,-.08,12.75,0,!0],["\u4E09\u6A13 \xB7 \u96FB\u68AF\u524D\u5E73\u53F0",Ve,Zt+1.9,0,-.2,9.05,0,!0],["\u4E8C\u6A13 \xB7 \u6771\u68DF\u5F80\u64CD\u5834",23,Ue.east.aisle,.56,-.22,5.35,0,!0],["B1 \xB7 \u96FB\u68AF\u8207\u6A13\u68AF\u5165\u53E3",0,4,.065,.03,0,1],["\u56DB\u6A13 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u5F80\u4EC1\u611B\u6A13\uFF08\u8D77\u9EDE\u63A8\u4F30\uFF09",12.78,-35.22,2.94,-.17,14.1,0,!0],["\u56DB\u6A13 \xB7 \u4EC1\u611B\u6A13\u5357\u884C",47.12,-16.4,Math.PI+.28,-.09,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u5357\u77ED\u968E\uFF08\u63A8\u4F30\uFF09",47.12,24.35,Math.PI,-.34,12.75,0,!0],["\u4E00\u6A13 \xB7 \u6821\u9580\u770B\u96FB\u68AF",-3.56,55,0,.06],["\u5FE0\u5B5D\u6A13 \xB7 \u897F\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",-88,52,-1.2,-.46,28],["\u5FE0\u5B5D\u6A13 \xB7 \u6771\u68DF\u6CBF\u8857\u770B\u9032\u6DF1",5,59.6,-.91,-.53,30],["\u5065\u5EB7\u8DEF \xB7 \u6771\u68DF\u8A2D\u5099\u5E73\u53F0",14,56,-.44,.14,10],["\u56DB\u6A13 \xB7 \u5F9E\u96FB\u68AF\u5DE6\u5074\u4E0B\u4E09\u6A13",Ve-2.72,Zt+1.45,0,-.5,12.75,0,!0],["\u7A7F\u5802\u51FA\u53E3 \xB7 \u4E0B\u968E\u5F80\u64CD\u5834",9.25,33.2,0,-.52],["\u56DB\u6A13 \xB7 \u6A4B\u4E0A\u53F3\u770B\u64CD\u5834",7,Xe,.45,-.27,12.75,0,!0],["\u7A7F\u5802 \xB7 \u516C\u544A\u677F\u8207\u6A4B\u53F3\u5074",2.1,32,-2.34,.32],["\u4E00\u6A13 \xB7 B1 \u68AF\u53E3\u770B\u516C\u544A\u677F",-.84,Zt+1.45,-1.02,-.12],["\u7A7F\u5802 \xB7 \u56DE\u770B\u516C\u544A\u677F\u8207\u64CD\u5834",3.89,44.85,-.56,-.16],["\u6821\u9580\u5F80\u5167 \xB7 \u516C\u544A\u677F\u6B63\u9762",5.92,53,0,.035],["\u5F71\u7247\u5C0D\u7167 \xB7 \u7A7F\u5802\u5F80\u516C\u544A\u677F",-.91,Zt+1.44,-1.35,-.14],["\u5F71\u7247\u5C0D\u7167 \xB7 \u4E8C\u6A13\u6A4B\u982D",-2.56,Zt+.65,-1.74,-.27,5.35,0,!0],["\u5F71\u7247\u5C0D\u7167 \xB7 \u56DB\u6A13\u904E\u6A4B",11,Xe,1.47,-.25,12.75,0,!0],["16:27 \xB7 \u8DD1\u9053\u56DE\u671B\u7A7F\u5802",18.55,18.74,2.391,-.02],["16:27 \xB7 \u9EC3\u7DDA\u8207\u516C\u544A\u677F\u80CC\u9762",10.6,29.5,2.4,.12],["16:40 \xB7 \u56DB\u6A13\u904E\u6A4B\u770B\u6771\u68DF",-1,Xe,-1.56,-.08,12.75,0,!0],["04:18 \xB7 \u4E94\u6A13\u9732\u5929\u9023\u6A4B",-3.31,36.88,-1.268,-.17,16.45,0,!0],["04:21 \xB7 \u4E94\u6A13\u96FB\u68AF\u8207\u6A13\u68AF",Ve,37.24,0,-.09,16.45,0,!0],["03:33 \xB7 \u56DB\u6A13\u6709\u9802\u9023\u6A4B",-3.55,36.09,-1.68,-.13,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6771\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",18.2,33.17,-1.49,-.04,12.75,0,!0],["\u56DB\u6A13 \xB7 \u897F\u68DF\u6881\u67F1\u8207\u7DDA\u69FD",-11.3,33.28,1.42,.07,12.75,0,!0],["\u4E09\u6A13 \xB7 \u9023\u6A4B\u92FC\u6881\u8207\u71C8\u5177",3.55,Xe,-1.53,.61,9.05,0,!0],["\u56DB\u6A13 00:03 \xB7 \u68AF\u53E3\u6A6B\u6881\u8207\u77EE\u7246",-4.18,36.46,-1.649,-.172,12.75,0,!0],["\u56DB\u6A13 00:13 \xB7 \u6771\u7AEF\u9580\u6ABB",4.49,38.47,-1.657,-.039,12.75,0,!0],["\u56DB\u6A13 01:44 \xB7 \u56DE\u770B\u96FB\u68AF\u5EF3",4.8,38.32,1.283,-.16,12.75,0,!0],["00:54 \xB7 \u98F2\u6C34\u6A5F\u65C1\u5DE6\u8F49",40.62,33.41,-1.42,-.21,12.75,0,!0],["00:56 \xB7 \u6771\u68DF\u4E0A\u884C\u77ED\u968E",43.48,33.94,-.49,-.17,12.75,0,!0],["01:01 \xB7 \u5E73\u81FA\u53F3\u8F49\u770B\u9AD8\u5DEE",44.97,29.54,-1.12,-.35,12.75,0,!0],["01:05 \xB7 \u4EC1\u611B\u6A13\u6CBF\u5ECA",47.08,27.74,-.04,-.16,12.75,0,!0],["16:23 \xB7 \u6A4B\u5E95\u4EF0\u8996",9.58,31.65,2.56,1.09],["16:27 \xB7 \u96FB\u68AF\u8207\u65B9\u5B54\u7246",-5.36,38.07,-.49,-.1],["16:28 \xB7 \u897F\u68DF\u7D05\u78DA\u8DEF",-16,50.3,1.57,-.15],["16:28 \xB7 B1 \u6A5F\u8ECA\u67F1\u5217",-39,13,-1.57,-.19,0,1],["16:28 \xB7 B2 \u56DE\u671B\u4E0A\u5C64\u8ECA\u4F4D",-9,6,-1.72,.12,0,2],["16:33 \xB7 \u8B66\u885B\u5BA4\u4E0A\u65B9 \xB7 \u4E8C\u6A13\u958B\u653E\u5E73\u53F0",-7.42,36.48,3.02,-.24,5.35,0,!0],["16:33 \xB7 \u4E09\u6A13\u95B1\u5831\u5340",-10.36,36.18,1.65,-.14,9.05,0,!0],["16:33 \xB7 \u4E09\u6A13\u5C55\u677F\u8207\u6A4B\u53E3",-6.13,37.88,-1.58,-.11,9.05,0,!0],["16:40 \xB7 \u6771\u5ECA\u82B1\u76C6\u53CA\u6C34\u69FD",32.25,33.45,-1.58,-.15,12.75,0,!0],["16:40 \xB7 \u8F49\u89D2\u6298\u8FD4",45.58,29.02,2.15,-.19,12.75,0,!0],["02:57 \xB7 B1 \u5DE6\u4E0B\u53F3\u4E0A",-.83,5.3,0,-.07,0,1],["02:59 \xB7 B1 \u770B\u897F\u5074\u4EAE\u53E3",-2.44,5.67,1.57,-.26,0,1],["03:19 \xB7 B2 \u56DE\u770B\u96FB\u68AF",.56,4.76,-.12,-.02,0,2],["03:21 \xB7 B2 \u897F\u5411\u8ECA\u9053",-.44,6,1.55,-.02,0,2],["03:33 \xB7 B2 \u6771\u5411\u8ECA\u9053",4.6,6,-1.69,.12,0,2],["01:27 \xB7 \u6CBF\u570D\u7246\u5F80\u6C38\u798F\u8DEF",-73,55.6,Math.PI/2,-.12],["01:35 \xB7 B1 \u6A5F\u8ECA\u5761\u9053\u5165\u53E3",-79.36,47.8,-Math.PI/2,-.22],["01:40 \xB7 B1 \u6A6B\u5411\u6392\u6C34\u6E9D",-65-Ve,13,-Math.PI/2,-.28,0,1],["01:43 \xB7 B1 \u5DE6\u770B\u6C7D\u8ECA\u9053",-56,13,-.89,-.37,0,1],["\u6C38\u798F\u8DEF \xB7 \u8ECA\u8F1B\u51FA\u5165\u53E3",-89,45,-1.32,.085],["\u6C7D\u8ECA\u5761\u9053 \xB7 \u5F80 B2",-83,42.22,-Math.PI/2,-.17],["B2 \xB7 \u4E0A\u5761\u56DE\u6C38\u798F\u8DEF",-38,7.42,Math.PI/2,.09,0,2],["\u4E09\u6A13 \xB7 \u51FA\u96FB\u68AF\u770B\u623F\u9593",Ve,35.69,3.02,-.11,9.05,0,!0],["02:08 \xB7 \u4E09\u6A13\u623F\u9580\u5F80\u9023\u6A4B",-7.64,37.61,-1.89,-.105,9.05,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u6821\u540D\u8207\u4E0A\u5C64\u7ACB\u9762",-5,72,0,.31],["\u6821\u9580 \xB7 \u4EF0\u770B\u4E09\u6A13\u8207\u6A4B\u982D",6,56,.45,.52],["\u64CD\u5834 \xB7 \u56DE\u770B\u9023\u6A4B\u8207\u65B9\u5B54\u7246",14.7,9.4,2.82,.29],["02:06 \xB7 \u4E09\u6A13\u6AC3\u53F0\u8207\u5F71\u5370\u6A5F",-11.33,36.45,-1.97,-.15,9.05,0,!0],["03:12 \xB7 \u56DB\u6A13\u62C9\u7C3E\u9580\u8207\u9AD8\u7A97",-4.94,35.78,3.14,-.23,12.75,0,!0],["03:55 \xB7 \u4E94\u6A13\u5C55\u793A\u6AC3\u8207\u958B\u653E\u5E73\u53F0",-5.74,35.23,3.1,-.36,16.45,0,!0],["04:15 \xB7 \u4E94\u6A13\u4FEF\u770B\u5065\u5EB7\u8DEF",-4.9,39.65,3.06,-.22,16.45,0,!0],["\u5065\u5EB7\u8DEF \xB7 \u5C0D\u7167\u6821\u9580\u5916\u89C0",.12,77.59,.203,.082],["\u4E94\u6A13 \xB7 \u5C55\u793A\u6AC3\u65C1\u8F49\u5411\u897F\u5ECA",-6.25,35.57,1.87,-.18,16.45,0,!0],["\u6821\u9580 \xB7 \u4EF0\u770B\u6771\u68DF\u8F49\u89D2",0,48,-1.16,.64],["\u6821\u9580 \xB7 \u6771\u68DF\u6A4B\u4E0B",0,48,-1.16,.13],["\u4E8C\u6A13 \xB7 \u6771\u6A4B\u982D\u9580\u53E3",5,37.8,-1.55,-.08,5.35,0,!0],["\u4E09\u6A13 \xB7 \u6771\u6A4B\u982D\u5F80\u6821\u9580",14.55,38.05,3.14,-.24,9.05,0,!0],["\u56DB\u6A13 \xB7 \u6A4B\u53E3\u770B\u8F49\u89D2\u82B1\u76C6",12.06,38.27,-2.21,-.26,12.75,0,!0],["\u56DB\u6A13 \xB7 \u6821\u9580\u5074\u56DE\u770B\u6A4B\u53E3",14.55,42.94,.33,-.22,12.75,0,!0],["\u4E94\u6A13 \xB7 \u9732\u5929\u6A4B\u5F80\u6771\u7AEF",6,37.94,-1.57,-.08,16.45,0,!0],["\u4E94\u6A13 \xB7 \u6771\u7AEF\u77ED\u5E73\u53F0",12.33,39.92,.2,-.22,16.45,0,!0],["\u4E09\u6A13 \xB7 \u62D6\u628A\u69FD\u65C1\u770B\u897F\u5F4E\u9053",Ue.west.right-6*Vn-1.65,32.09,-.46,-.32,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u9762\u5411\u6AC3\u7246\uFF08\u53F3\u767D\u78DA\u68AF\u3001\u5DE6\u65B9\u5B54\u7246\u68AF\uFF09",Vn-55,33.26,1.57,-.12,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u64CD\u5834\u5074\u767D\u78DA\u68AF",Vn-57.44,30,1.57,-.06,5.35,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E09\u6A13\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF",Vn-58.2,36.52+nd,1.57,-.43,9.05,0,!0],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u6728\u5730\u677F\u671B\u767D\u78DA\u901A\u9053",Vn-55.25,33.26,0,-.14,5.35,0,!0],["\u897F\u5F4E\u9053 \xB7 \u56DB\u7DAD\u6A13",-38.55,-8,0,.26],["\u6C38\u798F\u8DEF\u7AEF \xB7 \u4E8C\u6A13\u767D\u78DA\u901A\u9053\u5165\u53E3",Vn-55.36,29.95,0,-.11,5.35,0,!0]],F_=[[-82,-59.8,-.38,3.1,37.8,43.8],[-82,-61.56,-.38,3.12,46.24,49.15],[-78.5,-61.56,-1.92,.55,49.15,50.12],[-80.78,-61.56,-3.11,3.37,45.78,46.47],[-80.6,-78.6,-.01,2.9,49.1,56.6],[-80.6,-66,.01,2.9,54.25,56.65]];O2(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],F_);G2(Qe,st,Kt);jo(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],[H2,W2,q2]);Y2(st,Is);J2(st);jo(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],tm);B2(st);em(st);jo(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],rm);fm(st,Qe);var O_=im(Ei,[Ps,...Array.from(Nn.mats.keys()).filter(e=>e!==Nn.sprig)],ln);for(let e=Ko.length-1;e>=0;e--){let t=Ko[e][0].elements;if(t[12]>11&&t[12]<48&&t[13]>11.7&&t[14]>-28&&t[14]<-25.2){Ko.splice(e,1);continue}t[12]>44&&t[13]>10&&t[14]>-28&&t[14]<29&&t[12]<49&&Ko.splice(e,1)}var B_=Mr.length;Mr.push(["12/18 \xB7 B1 \u5F80\u6C38\u798F\u8DEF\u51FA\u53E3",-53.44,13,1.57,-.13,0,1],["12/18 \xB7 \u4E00\u6A13\u7D05\u78DA\u68AF\u53E3",-46.1,47.22,1.57,-.06],["12/18 \xB7 \u4E8C\u6A13\u6728\u5761\u9053\u5165\u53E3",Vn-55.25,33.26,0,-.27,5.35,0,!0],["12/18 \xB7 \u767D\u78DA\u8D70\u5ECA\u56DE\u671B\u5761\u9053",-50.48,19,-1.65,-.19,5.35,0,!0],["12/18 \xB7 \u96FB\u68AF\u65C1\u6728\u6A4B",-50.49,-6.8,-.27,-.12,5.35,0,!0],["12/18 \xB7 \u56DB\u7DAD\u6A13\u4E8C\u6A13\u5916\u5ECA",-34,-21.8,-1.57,-.07,5.35,0,!0],["12/18 \xB7 \u4FE1\u7FA9\u6A13\u5761\u9053\u8207\u77ED\u968E",-25.3,-26,-1.57,-.1,5.35,0,!0],["12/18 \xB7 \u4E8C\u6A13\u9EC3\u7246\u8207\u683C\u6AC3",12.85,-28.1,0,-.1,5.35,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u4E8C\u6A13\u68AF\u5EF3",20.25,-39.64,-.28,.01,5.35,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u4E09\u6A13",13,-39,3.14,-.11,9.05,0,!0],["12/18 \xB7 \u6559\u8CC7\u4E2D\u5FC3\u56DB\u6A13",13,-39,3.14,-.11,14.1,0,!0]);Mr.push(["\u4E8C\u6A13 \xB7 \u6771\u68DF\u5171\u7528\u68AF",44.94,33.54,0,-.32,5.35,0,!0],["\u4E09\u6A13 \xB7 \u6771\u68DF\u5171\u7528\u68AF",44.94,33.54,0,-.32,9.05,0,!0]);Mr.push(["\u4E00\u6A13 \xB7 \u8DD1\u9053\u65C1\u9577\u5761",-45.24,29.49,-1.57,-.2],["\u4EC1\u611B\u6A13\u4E00\u6A13 \xB7 \u5171\u7528\u68AF",47,29,1.57,-.04],["\u4E94\u6A13 \xB7 \u6771\u68DF\u5171\u7528\u68AF",40.2,33.43,0,-.55,16.45,0,!0]);var Qo=document.querySelector("select");for(let e of[...Mr.keys()].slice(B_).concat([109,110,111,107,108,100,101,102,103,104,105,106,95,96,97,98,99,85,86,87,88,89,90,91,92,93,94,81,82,83,84,78,79,80,74,75,76,77,72,73,66,67,68,44,52,53,54,55,...Mr.keys()]).filter((t,n,i)=>i.indexOf(t)===n))Qo.add(new Option(Mr[e][0],e));Qo.onchange=()=>{let[e,t,n,i,s,r,o=0,c=!1]=Mr[+Qo.value];zt=o?-o:c?Math.round((r-1.65)/3.7):0,Gn=null,Ac=c?0:r||0,be=o?Ve+t:t,Pe=o?Zt+n:n,Rs=i,fa=s,zi&&vh(),Oc.home(),Qo.selectedIndex=0,Qo.blur()};for(let e of[-18,-3.15,16,29])for(let t=-2;t<=2;t++)xi(e+t*.46,1.53,-24.8,.47);Nn.bakeContacts(ih);var qm;for(let[e,t]of Ei){let n=new Ms(e,Nn.mats.get(e)||new Ot,t.length);e===Nn.pane&&(qm=n),t.forEach(([i,s],r)=>{n.setMatrixAt(r,i),n.setColorAt(r,s)}),n.castShadow=n.receiveShadow=!0,Qe.add(n)}Nn.capture($s,Qe,qm,Vn);var Ym=document.querySelector("#mode"),Jt=document.querySelector("#map").getContext("2d"),Ac=0,be=ki,Pe=77,Rs=0,fa=.27,zi=!1,Oi={},eo=new Fr(-1,1,1,-1,.1,500),xm=document.querySelector("#names"),z_=[...Ld.map(([e,t,n,i,s,r])=>[e,Ke((t+i)/2),r*3.7,xn((n+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([e,t,n,i])=>{let s=document.createElement("span");return s.textContent=e,s.className="tag",document.body.append(s),[s,new G(t,n,i)]});xm.onclick=()=>{let e=document.body.classList.toggle("noNames");xm.textContent=e?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var _m=document.querySelector("#angle"),ao=!1;_m.onclick=()=>{ao=!ao,_m.textContent=ao?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function vh(){zi=!zi,Oc.switchMode(),document.body.classList.toggle("air",zi),Ym.textContent=zi?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}Ym.onclick=vh;document.querySelectorAll("footer button:not(#mode)").forEach((e,t)=>e.onclick=()=>{zt=0,Gn=null,Ac=0,[be,Pe,Rs,fa]=[[ki,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][t],zi&&vh(),Oc.home()});onkeydown=e=>{e.target!==Qo&&(Oi[e.code]=!0,e.code==="KeyM"&&!e.repeat&&vh())};onkeyup=e=>Oi[e.code]=!1;onblur=()=>{Oi={}};var Oc=um($s.domElement,()=>({active:zi,tilted:ao}),(e,t)=>{Rs-=e*.005/Bi.zoom,fa=If.clamp(fa-t*.005/Bi.zoom,-1.3,1.3)},e=>(Bi.zoom=If.clamp(Bi.zoom*e,1,4),Bi.updateProjectionMatrix(),Bi.zoom)),no=Oc.view;function k_(e,t){if(zt===0){let a=j2(be,Pe,e,t);if(a!==null)return a}let n=Md(zt,be,Pe,e,t);if(n!==null)return n!==!1;let i=Td(zt,be,Pe,e,t);if(i!==null)return i!==!1;let s=id(zt,be-Vn,Pe,e-Vn,t);if(s!==null)return!!s;let r=e-Ve,o=Zt-t;if(Gn!==null)return!!Yf(zt,Gn,r,o);if(Math.abs(r)<3.82&&o>=0&&o<4.84)return Pe>Zt&&o<.1&&!!Yf(zt,null,r,o);let c=zt===0?X2(e,t):null;if(c!==null)return c;if(zt<=0&&e<-42){let a=gd(e,t);if(a&&(zt===a.level||zt===0&&be<=a.start+.08))return!0;let l=k2(zt,e,t);if(l!==null)return l}return zt<0?v2(zt,r,-o):zt>0&&O_(zt,e,t)||zt===3&&Math.abs(Math.abs(r)-1.43)<.53&&o>-.74&&o<0?!1:zt===3&&U2(e,t)?!0:zt>0?l2(e,t,Ue,zt)||Math.abs(r)<3.45&&o<0&&o>-1.85:Math.abs(r)<3.45&&o<0&&o>-1.85?!0:C_(e,t)?!1:Math.abs(e)<98&&t>-79&&t<81&&!ih.some(([a,l,h,u,d])=>d?Math.abs((e-a+t-l)*ms)<h&&Math.abs((t-l-e+a)*ms)<u:Math.abs(e-a)<h&&Math.abs(t-l)<u)}function ym(e,t){if(!k_(e,t))return;if(zt=Md(zt,be,Pe,e,t)??Td(zt,be,Pe,e,t)??id(zt,be-Vn,Pe,e-Vn,t)??zt,Gn!==null||t<=Zt&&Pe>Zt&&Math.abs(e-Ve)<3.82){let i=Yf(zt,Gn,e-Ve,Zt-t);if(!i)return;zt=i.deck,Gn=i.active}if(Gn===null&&zt<=0){let i=gd(e,t);zt===0&&i&&be<=i.start+.08?zt=i.level:zt<0&&e<Fi[-zt-1].start&&(zt=0)}be=e,Pe=t}function G_(){let e=$f(zt,be,Pe)??wd(zt,be,Pe);if(e!==void 0)return e;let t=be-Vn;if((t<-56||zt===2&&ed(t,Pe)||zt===1&&t<-53.3&&Pe<31.06)&&(zt===1||zt===2))return Hf(zt,t,Pe);if(Gn!==null)return qs(Gn,be-Ve,Zt-Pe);if(zt<0){let n=Fi[-zt-1];if(be<n.end)return bi(n,be)}return zt===3?ln(3)+F2(be,Pe):zt===-2?-6.2:zt===0?Fm(be,Pe):ln(zt)}var vm=performance.now(),Mm;function Id(e){let t=Math.max(0,Math.min(.075,(e-vm)/1e3));vm=e;let n=no.forward+ +!!(Oi.KeyW||Oi.ArrowUp)-+!!(Oi.KeyS||Oi.ArrowDown),i=no.right+ +!!(Oi.KeyD||Oi.ArrowRight)-+!!(Oi.KeyA||Oi.ArrowLeft),s=t*(Oi.ShiftLeft||Oi.ShiftRight?10:4.8)/Math.max(1,Math.hypot(n,i)),r=s*(i*Math.cos(Rs)-n*Math.sin(Rs)),o=s*(-n*Math.cos(Rs)-i*Math.sin(Rs)),c=[zt,Gn,be,Pe,Rs,fa,Ac,zi,ao,no.x,no.z,no.zoom,Bi.zoom,innerWidth,innerHeight].join(",");if((zi||!n&&!i)&&c===Mm){requestAnimationFrame(Id);return}if(Mm=c,zi){let h=Oc.scale(),u=innerWidth*h/2,d=innerHeight*h/2;Object.assign(eo,{left:-u,right:u,top:d,bottom:-d}),eo.position.set(no.x,160,no.z+(ao?79:0)),eo.rotation.set(ao?-Math.atan2(160,79):-Math.PI/2,0,0),eo.updateProjectionMatrix(),eo.updateMatrixWorld();for(let[f,p]of z_){let g=p.clone().project(eo);f.style.left=(1+g.x)*50+"%",f.style.top=(1-g.y)*50+"%"}}else{let h=Math.max(1,Math.ceil(Math.hypot(r,o)/.075));for(let u=0;u<h;u++)ym(be+r/h,Pe),ym(be,Pe+o/h);(n||i)&&(Ac=0),Bi.position.set(be,Ac||1.65+G_(),Pe),Bi.rotation.set(fa,Rs,0,"YXZ")}Jt.setTransform(.9,0,0,.9,104,80),Jt.clearRect(-116,-90,232,180),Jt.fillStyle="#93b89d";for(let[,h,u,d,f]of Ld)Jt.fillRect(Ke(h),xn(u),(d-h)*$e,(f-u)*$e);for(let[h,u,d,f]of Tm)Jt.fillRect(Ke(h),xn(u),(d-h)*$e,(f-u)*$e);Jt.fillRect(68,50.4,9.9,9.7),Jt.fillRect(Ke(465)-3,xn(90),6,1.6),Jt.fillStyle="#ffc447",Jt.beginPath(),Jt.moveTo(39,-28.7),Jt.lineTo(48,-28.7),Jt.lineTo(48,-19.7),Jt.fill(),Jt.fillStyle="#93b89d",Jt.fillRect(Ke(601),xn(281),43*$e,82*$e);for(let[h,u]of Wm)Jt.fillRect(70.5,h-u/2,7,u);Jt.strokeStyle="#eda482",Jt.save(),Jt.translate(ps,vr),Jt.fillStyle=Jt.strokeStyle,Jt.fillRect(Cd-ps,Vi-Gi,Rm-Cd,Gi),Jt.lineWidth=Gi,uh(Jt,Gi/2),Jt.stroke(),Jt.restore(),Jt.strokeStyle="#b7e6cc",Jt.lineWidth=.7;for(let h of Ic){let u=ps+(h-1024)*Er/2048;if(h===Ic[2])for(let d of[-1,1])Jt.strokeRect(u-.8*io,vr+d*Pm,1.6*io,d*210/Tn);else Jt.strokeRect(u-io,vr-th,2*io,2*th)}Jt.fillStyle="white",Jt.textAlign="center",Jt.font="10px sans-serif";for(let[h,u,d]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])Jt.fillText(h,u,d);let a=Math.abs(be-Ve)<5&&Math.abs(Pe-Zt)<6,l=zt===-2?"B2":qf(zt);if(yr.hidden=zi||!a&&zt===0,yr.textContent=Gn!==null?qf(Gn)+" \u2194 "+qf(Gn+1)+"\u3000"+(Pe<Zt-2.93?Math.abs(be-Ve)<1.36?"\u4E2D\u6BB5\u968E\u68AF \xB7 \u5F80\u897F\u4E0A\u6A13\uFF0C\u5F80\u6771\u4E0B\u6A13":be>Ve?"\u5F80\u897F\u8F49\u5F4E\u4E0A\u6A13 \xB7 \u5F80\u5357\u4E0B\u6A13":"\u5F80\u5357\u4E0A\u6A13 \xB7 \u5F80\u6771\u8F49\u5F4E\u4E0B\u6A13":be>Ve?"\u5F80\u5317\u4E0A\u968E":"\u5F80\u5357\u4E0A\u968E"):l+"\u3000"+(a?zt===4?"\u4E94\u6A13 \xB7 \u5DE6\u5074\u4E0B\u6A13":zt===3?"\u53F3\u4E0A\u4E94\u6A13 \xB7 \u5DE6\u4E0B\u4E09\u6A13":zt===-2?"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u5074\u4E0A B1":zt===-1?"\u5DE6\u4E0B B2 \xB7 \u53F3\u4E0A 1F":"\u9762\u5411\u96FB\u68AF\uFF0C\u53F3\u4E0A\u5DE6\u4E0B":zt<0?"\u5730\u4E0B\u505C\u8ECA\u5340":"\u6CBF\u5ECA\u53EF\u8D70\u5F80\u9023\u6A4B"),be-Vn<-56&&(zt===1||zt===2)&&(yr.textContent=(Pe<32.16?"\u64CD\u5834\u5074\u767D\u78DA\u68AF":Pe>34.52?"\u5065\u5EB7\u8DEF\u5074\u65B9\u5B54\u7246\u68AF":"\u6C38\u798F\u8DEF\u7AEF \xB7 \u5F80\u5317\u767D\u78DA\u68AF\uFF0C\u5F80\u5357\u65B9\u5B54\u7246\u68AF")+"\u30002F \u2194 3F \xB7 \u4F4D\u7F6E\u63A8\u4F30"),wd(zt,be,Pe)!==void 0&&(yr.hidden=zi,yr.textContent=(zt===0?"\u897F\u68DF\u4E00\u6A13 \xB7 \u5F80\u897F\u4E0A\u4E8C\u6A13":Pe<-41.19?"\u6559\u8CC7\u4E2D\u5FC3 \xB7 \u5F80\u4E0A\u8D70\u8ACB\u5FAA\u6276\u624B\u8F49\u5F4E":l+" \xB7 "+(Pe>12?"\u6728\u5761\u9053\u8207\u767D\u78DA\u8D70\u5ECA":be<-42?"\u897F\u5074\u9023\u5ECA\u8207\u6728\u6A4B":be<6?"\u56DB\u7DAD\u6A13\u8207\u4FE1\u7FA9\u6A13\u5916\u5ECA":"\u6559\u8CC7\u4E2D\u5FC3"))+" \xB7 \u9AD8\u5DEE\u63A8\u4F30"),zt<0&&Gn===null){let h=Zt+(zt===-1?13:6),u=Fi[-zt-1];be<u.end&&(yr.textContent=l+"\u3000\u5F80\u897F\u4E0A\u5761\u81F3\u6C38\u798F\u8DEF \xB7 \u5F80\u6771\u4E0B\u5761\u81F3\u505C\u8ECA\u5340"),Jt.beginPath(),Jt.moveTo(Ve,Zt),Jt.lineTo(Ve,h),Jt.moveTo(-81,h),Jt.lineTo(Ve+15,h),Jt.strokeStyle="#ffdd74",Jt.lineWidth=2,Jt.stroke()}if(zt===2&&Gn===null&&be>Mn.end&&Pe>Mn.wall&&(yr.textContent=be>Mn.screenBack-2?"3F\u3000\u65B9\u5B54\u7246\u5074 \xB7 \u63A5\u9EDE\u5F85\u78BA\u8A8D\uFF0C\u8ACB\u539F\u8DEF\u6298\u8FD4":"3F\u3000\u5065\u5EB7\u8DEF\u5074 \xB7 \u683C\u67F5\u5F8C\u901A\u884C\u7BC4\u570D\u70BA\u63A8\u4F30"),zt===3&&Gn===null&&Pe<30&&(yr.textContent=Pe>25?"4F\u3000\u6771\u5357\u8F49\u89D2 \xB7 \u9AD8\u5DEE\u63A8\u4F30":be>45?"4F\u3000\u4EC1\u611B\u6A13 \xB7 \u64CD\u5834\u5728\u897F\u5074":Pe<-30?"4F\u3000\u6559\u8CC7\u4E2D\u5FC3\u5F80\u5357 \xB7 \u63A5\u9EDE\u63A8\u4F30":"4F\u3000\u5317\u5074\u9023\u5ECA\u5F80\u6771"),zt===3&&Gn===null){Jt.beginPath();for(let[h,u]of[[Ve,Zt+1.45],[Ve,Xe],[13,Xe],[13,Ue.east.aisle],[44.94,Ue.east.aisle],[44.94,29.37],[47.12,29.37],[47.12,-26.58],[12.88,-26.58],[12.88,-50.58]])Jt.lineTo(h,u);Jt.strokeStyle="#ffdd74",Jt.lineWidth=2.3,Jt.stroke()}Jt.translate(be,Pe),Jt.rotate(-Rs),Jt.beginPath(),Jt.moveTo(0,-8),Jt.lineTo(-5,5),Jt.lineTo(5,5),Jt.closePath(),Jt.fillStyle="#ffda55",Jt.fill(),$s.render(Qe,zi?eo:Bi),$s.shadowMap.autoUpdate&&($s.shadowMap.autoUpdate=!1),requestAnimationFrame(Id)}requestAnimationFrame(Id)});V_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
