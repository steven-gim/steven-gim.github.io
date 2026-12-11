import{V as C,l as ve,ag as $,ao as Y,ad as Z,U as me,af as xe,ap as we,a0 as ye,L as D,ae as oe,a as se,am as ge,b as Me,G as ce,e as k,T as be,w as Ae,f as E,I as ue,y as Q,c as Se,d as Le,C as fe,K as Ce,aq as ke,N as Te,ar as Be,M as ne,$ as ie}from"./three.module.DCf94SYc.js";import{roomEnv as He,safeCompileAsync as re,compileAll as le}from"./stage.BKBC1qe_.js";import{clamp01 as st}from"./stage.BKBC1qe_.js";import{m as Pe}from"./BufferGeometryUtils.Bk4PerSk.js";function T(a){const o=new fe().setHex(a,Be);return new C(o.r,o.g,o.b)}const ee=`
vec3 mod289(vec3 x){return x - floor(x*(1.0/289.0))*289.0;}
vec2 mod289(vec2 x){return x - floor(x*(1.0/289.0))*289.0;}
vec3 permute(vec3 x){return mod289(((x*34.0)+1.0)*x);}
float snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187,0.366025403784439,-0.577350269189626,0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m; m = m*m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
float fbm(vec2 p){ float s=0.0, a=0.5; for(int i=0;i<4;i++){ s+=a*snoise(p); p*=2.03; a*=0.5;} return s; }
float hash21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
`,ze=typeof window<"u"?window.matchMedia("(max-width: 860px)"):{matches:!1},Ee=.6,Ue=950;function Ve(a,{fov:o=30,deviceOnTop:r=!0}={}){const u=new se,n=new ge(-1,1,1,-1,1,4e3);n.position.set(0,0,1500);const l=new se,t=new Me(o,.75,.05,300),s=He(a.renderer);l.environment=s,u.environment=s;const h=a.data.tone==="dark"?"dark":"light",i=a.data.side==="right"?"right":"left",e={w:1,h:1,dev:{x:0,y:0,w:1,h:1},lines:[],textLeft:0,textRight:1,textTop:0,gutterX:0,stacked:!1,hasGutter:!1,side:i,mobile:!1,devMirror:i==="right",gap:0},c=[],p=[];let d=null;function v(){e.w=a.size.w,e.h=a.size.h,e.mobile=ze.matches,e.side=e.mobile?"left":i,n.left=-e.w/2,n.right=e.w/2,n.top=e.h/2,n.bottom=-e.h/2,n.updateProjectionMatrix();const f=a.anchor('[data-anchor="device"]')||{x:0,y:0,w:Math.min(300,e.w*.3),h:Math.min(400,e.h)};e.dev={x:Math.round(f.x),y:Math.round(f.y),w:Math.max(1,Math.round(f.w)),h:Math.max(1,Math.round(f.h))},t.aspect=e.dev.w/e.dev.h,t.updateProjectionMatrix();const w=a.anchor(".sci-text");e.textLeft=w?w.x:0,e.textRight=w?w.x+w.w:e.w,e.textTop=w?w.y:0,e.lines=a.anchors("[data-flow]").map(M=>({x:M.x,y:M.y,w:M.w,h:M.h,cy:M.y+M.h/2})),e.stacked=e.dev.y+e.dev.h<=e.textTop+6;const y=e.side==="right";let b;for(e.stacked?(b=e.textLeft,e.gutterX=e.textLeft-Math.min(b*.5,10)):(b=y?e.dev.x-e.textRight:e.textLeft-(e.dev.x+e.dev.w),e.gutterX=y?e.textRight+Math.min(b*.5,16):e.textLeft-Math.min(b*.5,16)),e.gap=b,e.hasGutter=b>=8,e.devMirror=y||e.stacked;c.length<e.lines.length;)c.push(-1),p.push(!1);d&&d()}function m(f,w,y=0){return new C(f-e.w/2,e.h/2-w,y)}const g=new C;function B(f){return g.copy(f).project(t),{x:e.dev.x+(g.x+1)/2*e.dev.w,y:e.dev.y+(1-g.y)/2*e.dev.h}}function H({center:f,size:w,dir:y=new C(.35,.28,1),margin:b=1.06}){d=()=>{const S=Math.max(w.y/2,w.x/2/t.aspect)*b/Math.tan(ne.degToRad(t.fov/2))+w.z/2;t.position.copy(f).addScaledVector(y.clone().normalize(),S),t.lookAt(f),t.updateMatrixWorld()},d()}function j(f,w,{margin:y=1.04,offsetY:b=0}={}){d=()=>{const M=typeof f=="function"?f():f,S=(typeof w=="function"?w():w).clone().normalize(),L=new C;M.forEach(I=>L.add(I)),L.multiplyScalar(1/M.length);let z=0;M.forEach(I=>{z=Math.max(z,I.distanceTo(L))});const U=ne.degToRad(t.fov/2);let F=z/Math.sin(U);const P=L.clone(),O=new C,G=new C,W=new C;for(let I=0;I<6;I++){t.position.copy(P).addScaledVector(S,F),t.lookAt(P),t.updateMatrixWorld(),t.updateProjectionMatrix();let R=1e9,q=-1e9,X=1e9,K=-1e9;for(const pe of M)W.copy(pe).project(t),R=Math.min(R,W.x),q=Math.max(q,W.x),X=Math.min(X,W.y),K=Math.max(K,W.y);const ae=Math.tan(U)*F,de=ae*t.aspect;O.setFromMatrixColumn(t.matrixWorld,0),G.setFromMatrixColumn(t.matrixWorld,1),P.addScaledVector(O,(R+q)/2*de).addScaledVector(G,((X+K)/2+b)*ae),F*=Math.max((q-R)/2,(K-X)/2)*y}t.position.copy(P).addScaledVector(S,F),t.lookAt(P),t.updateMatrixWorld()},d()}function J(f,w){if(!f.active)return;const y=a.viewTop?a.viewTop():a.el.getBoundingClientRect().top,b=a.vh||window.innerHeight;e.lines.forEach((M,S)=>{const L=y+M.cy;c[S]<0&&L<b*.97?(c[S]=w,p[S]=!!f.instant||L<0):c[S]>=0&&!p[S]&&y+M.y+M.h<0&&(p[S]=!0)})}function V(f,w){return c[f]<0?-1:a.reduced||p[f]?999:w-c[f]}function x(f){return c[f]>=0&&(a.reduced||p[f])}let A=-1;function _(f){const w=A<0?.016:Math.min(.25,Math.max(0,f-A));return A=f,w}function N(f,w){const y=e.dev,b=y.x,M=e.h-y.y-y.h,S=w?w.y0:0,L=w?w.y1:e.h,z=e.h-L,U=Math.max(0,L-S);if(f.setViewport(0,0,e.w,e.h),f.setScissor(0,z,e.w,U),f.setScissorTest(!0),f.autoClear=!1,f.clear(!0,!0,!0),U<=0){f.setScissorTest(!1),f.autoClear=!0;return}const F=y.y<L&&y.y+y.h>S,P=()=>{if(!F)return;const O=Math.max(y.y,S),G=Math.min(y.y+y.h,L);f.setViewport(b,M,y.w,y.h),f.setScissor(b,e.h-G,y.w,G-O),f.render(l,t),f.setViewport(0,0,e.w,e.h),f.setScissor(0,z,e.w,U)};r?(f.render(u,n),f.clearDepth(),P()):(P(),f.clearDepth(),f.render(u,n)),f.setScissorTest(!1),f.autoClear=!0}function te(f){le(f,l,t),le(f,u,n)}function he(f){return f.extensions.has("KHR_parallel_shader_compile")?Promise.all([re(f,l,t),re(f,u,n)]):(te(f),Promise.resolve())}return v(),{blockScene:u,blockCam:n,devScene:l,devCam:t,L:e,tone:h,measure:v,px:m,devToPx:B,fitDevice:H,fitPoints:j,updateLines:J,lineSince:V,lineInstant:x,render:N,compile:te,compileAsync:he,env:s,tick:_,get side(){return e.side}}}function _e(a,{exclude:o=[],step:r=3}={}){a.updateMatrixWorld(!0);const u=[],n=new C;return a.traverse(l=>{if(!l.isMesh||l.isInstancedMesh)return;let t=l;for(;t;){if(o.includes(t))return;t=t.parent}const s=l.geometry.attributes.position;if(s)for(let h=0;h<s.count;h+=r)n.fromBufferAttribute(s,h).applyMatrix4(l.matrixWorld),u.push(n.clone())}),u}function Ge(a="light",{color:o=14676469,edge:r=null,min:u=null,opacity:n=1}={}){const l=new Se({color:o,metalness:0,roughness:.04,transparent:!0,opacity:n,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:a==="dark"?1.6:1.25,side:Le,depthWrite:!1}),t=new fe(r??(a==="dark"?12577266:5798540)),s=u??(a==="dark"?.1:.14);return l.onBeforeCompile=h=>{h.uniforms.uEdge={value:t},h.uniforms.uMinA={value:s},h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uEdge; uniform float uMinA;`).replace("#include <opaque_fragment>",`
        vec3 gvd = isOrthographic ? vec3(0.0,0.0,1.0) : normalize(vViewPosition);
        float fres = pow(1.0 - abs(dot(normalize(normal), gvd)), 2.2);
        outgoingLight = mix(outgoingLight, uEdge, fres * 0.55);
        gl_FragColor = vec4(outgoingLight, diffuseColor.a * mix(uMinA, 0.92, fres));
      `)},l.customProgramCacheKey=()=>`glass-${a}-${s}`,l}function We(a="light"){return new Z({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uLen:{value:100},uH:{value:26},uHead:{value:0},uDir:{value:1},uAlpha:{value:1},uSource:{value:0},uDeep:{value:T(a==="dark"?741254:875670)},uMid:{value:T(a==="dark"?1937360:2527446)},uHi:{value:T(a==="dark"?8378879:9428213)},uFoam:{value:T(16055295)},uGlass:{value:T(a==="dark"?10475238:8363952)},uChanA:{value:a==="dark"?.5:.62}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:ee+`
      uniform float uTime, uLen, uH, uHead, uDir, uAlpha, uChanA, uSource;
      uniform vec3 uDeep, uMid, uHi, uFoam, uGlass;
      varying vec2 vUv;
      void main(){
        float s = (uDir > 0.0 ? vUv.x : 1.0 - vUv.x) * uLen;   // 흐름 방향 px
        float y = vUv.y * uH;                                   // 아래에서 px
        float t = uTime;
        float bed = 4.5, wallTop = 21.0;
        // 유리 수로: 바닥 띠 + 희미한 앞벽 + 윗 가장자리
        float floorL = smoothstep(1.6, 2.6, y) * (1.0 - smoothstep(3.9, 4.9, y));
        float floorHi = exp(-pow((y - 4.2) / 0.55, 2.0));
        float wall = step(4.5, y) * (1.0 - smoothstep(wallTop - 0.5, wallTop + 0.5, y));
        float lip = exp(-pow((y - wallTop) / 0.5, 2.0));
        float endFade = smoothstep(0.0, 6.0, s) * smoothstep(0.0, 6.0, uLen - s);
        float chanA = (floorL * 0.7 + wall * 0.06 + lip * 0.4) * endFade * uChanA;
        vec3 chanC = mix(uGlass, vec3(1.0), floorHi * 0.6 + lip * 0.3);

        // 물
        float d = uHead - s;
        float n1 = snoise(vec2(s * 0.022 - t * 1.05, t * 0.18));
        float n2 = snoise(vec2(s * 0.06 - t * 1.9, 7.3 + t * 0.3));
        float surf = 16.6 + 1.6 * n1 + 0.6 * n2;
        float front = clamp(d / 30.0, 0.0, 1.0);
        surf = mix(bed + 2.0, surf, sqrt(front));
        surf += 1.5 * exp(-pow((d - 18.0) / 10.0, 2.0));
        // 시작점 용출(물이 솟아 나오는 곳)
        surf += uSource * 2.0 * exp(-s / 12.0) * (0.7 + 0.3 * sin(t * 4.0 + s * 0.3));
        float inside = smoothstep(surf + 0.6, surf - 0.6, y) * smoothstep(bed - 0.6, bed + 0.4, y) * smoothstep(-1.0, 1.0, d);
        float depth = clamp((surf - y) / max(1.0, surf - bed), 0.0, 1.0);
        // 깊이 그라데이션(수면 밝음 → 바닥 짙음)
        vec3 wc = mix(uHi, uMid, smoothstep(0.0, 0.38, depth));
        wc = mix(wc, uDeep, smoothstep(0.38, 1.0, depth));
        // 굴절 커스틱(완만하고 큼직하게)
        vec2 cp = vec2(s * 0.032 - t * 1.4, y * 0.17 + t * 0.12);
        float c1 = abs(snoise(cp));
        float c2 = abs(snoise(cp * 1.37 + vec2(3.1, -t * 0.2)));
        float caust = pow(1.0 - min(c1, c2), 7.0);
        wc += caust * 0.30 * (1.0 - depth * 0.7);
        // 흐름 결(긴 밝은 줄)
        float streak = smoothstep(0.55, 0.95, snoise(vec2(s * 0.012 - t * 1.5, y * 0.55)));
        wc = mix(wc, uHi, streak * 0.22 * (1.0 - depth * 0.8));
        // 수면 밝은 테 + 반짝임(프레넬)
        float rim = exp(-pow((y - surf + 0.9) / 1.0, 2.0));
        float glint = smoothstep(0.6, 0.97, snoise(vec2(s * 0.04 - t * 2.4, t * 0.4)));
        wc = mix(wc, vec3(1.0), rim * (0.42 + 0.5 * glint));
        // 바닥 쪽 은은한 반사광
        wc += exp(-pow((y - bed - 1.0) / 1.2, 2.0)) * 0.10;
        // 앞머리 거품
        float foamZone = exp(-max(d, 0.0) / 12.0) * step(0.0, d);
        float foamN = smoothstep(0.0, 0.6, fbm(vec2(s * 0.16 - t * 3.0, y * 0.24 + t * 0.7)));
        float foam = clamp(foamZone * foamN, 0.0, 1.0);
        wc = mix(wc, uFoam, foam * 0.9);
        // 드문 기포
        vec2 q = vec2(s - t * 28.0, y);
        vec2 cell = floor(q / vec2(9.0, 4.0));
        float hb = hash21(cell);
        vec2 f = fract(q / vec2(9.0, 4.0)) - 0.5;
        float bub = step(0.975, hb) * smoothstep(0.26, 0.1, length(f * vec2(1.0, 1.8))) * (1.0 - depth * 0.5);
        wc = mix(wc, vec3(0.93, 0.99, 1.0), bub * 0.55);
        float wa = inside * (0.84 + 0.14 * (1.0 - depth)) * endFade;
        vec3 col = mix(chanC, wc, wa);
        float a = max(chanA, wa) * uAlpha;
        gl_FragColor = vec4(col, a);
      }`})}function je(a="light",{deep:o=875670,hi:r=9428213,bubbles:u=!0,dir:n=1}={}){return new Z({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uLen:{value:100},uA:{value:0},uB:{value:0},uSpeed:{value:60},uDir:{value:n},uDeep:{value:T(o)},uHi:{value:T(r)},uBub:{value:u?1:0}},vertexShader:"varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:ee+`
      uniform float uTime, uLen, uA, uB, uSpeed, uBub, uDir; uniform vec3 uDeep, uHi;
      varying vec2 vUv; varying vec3 vN;
      void main(){
        float s = vUv.x * uLen;
        if (s < uA - 0.5 || s > uB + 0.5 || uB - uA < 0.5) discard;
        float lit = clamp(vN.y * 0.5 + 0.5, 0.0, 1.0);
        float side = abs(vN.z);
        vec3 c = mix(uDeep, uHi, lit * 0.8);
        float flow = s - uDir * uTime * uSpeed;
        float st = snoise(vec2(flow * 0.06, vUv.y * 6.283));
        c += smoothstep(0.4, 0.95, st) * 0.22;
        vec2 cell = floor(vec2(flow, vUv.y * 12.0) / vec2(6.0, 1.0));
        float hb = hash21(cell);
        vec2 f = fract(vec2(flow, vUv.y * 12.0) / vec2(6.0, 1.0)) - 0.5;
        c = mix(c, vec3(1.0), uBub * step(0.93, hb) * smoothstep(0.35, 0.15, length(f * vec2(1.0, 0.6))) * 0.8);
        float edge = smoothstep(uA - 0.5, uA + 3.0, s) * smoothstep(uB + 0.5, uB - 3.0, s);
        float a = (0.6 + 0.35 * side) * max(edge, 0.25);
        gl_FragColor = vec4(c, a);
      }`})}function Ne(a="light"){return new Z({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uLen:{value:100},uH:{value:26},uHead:{value:0},uDir:{value:-1},uSpeed:{value:260},uAlpha:{value:1},uOld:{value:0},uLife:{value:0},uShadow:{value:T(a==="dark"?10466252:8885933)},uLight:{value:T(a==="dark"?16777215:16645631)},uDark:{value:a==="dark"?1:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:ee+`
      uniform float uTime, uLen, uH, uHead, uDir, uSpeed, uAlpha, uDark, uOld, uLife; uniform vec3 uShadow, uLight;
      varying vec2 vUv;
      void main(){
        float s = (uDir > 0.0 ? vUv.x : 1.0 - vUv.x) * uLen;   // 비행 방향 px (0 = 시작)
        float y = (vUv.y - 0.5) * uH;                          // 띠 중앙 기준 px
        float d = uHead - s;                                   // 비행기 뒤 거리
        float age;
        if (d < 0.0) { if (uOld < 0.5) discard; age = 8.0; d = 999.0; }   // 이미 그어진 옛 비행운(비행기 앞쪽)
        else age = d / uSpeed;
        float spread = 1.4 + 6.0 * (1.0 - exp(-age * 0.55)) + 0.35 * age;
        spread = min(spread, 9.5);
        float drift = 1.6 * snoise(vec2(s * 0.006, 2.0)) * smoothstep(0.0, 4.0, age);
        float sep = 3.2 * exp(-age * 1.4);
        // 가장자리 몽글몽글(구름 덩어리)
        float lump = fbm(vec2(s * 0.035 + age * 0.1, age * 0.05 + 1.7));
        spread *= 0.82 + 0.36 * lump * smoothstep(0.0, 2.0, age);
        float g1 = exp(-pow((y - drift - sep) / spread, 2.0));
        float g2 = exp(-pow((y - drift + sep) / spread, 2.0));
        float g = max(g1, g2);
        float puff = 0.5 + 0.5 * fbm(vec2(s * 0.05 + age * 0.15, y * 0.2 - age * 0.2));
        float wisp = smoothstep(-0.2, 0.6, fbm(vec2(s * 0.02 - age * 0.05, y * 0.08 + 5.0)));
        float core = exp(-pow(y - drift, 2.0) / (spread * spread * 0.35));
        float fadeAge = mix(1.0, 0.62, smoothstep(0.0, 6.0, age));
        float a = g * puff * mix(0.75, 1.0, wisp) * fadeAge;
        // 수명(uLife>0): 오래된 쪽부터 서서히 옅어지며 사라짐 (꼬리부터 소멸)
        if (uLife > 0.0) {
          float k = smoothstep(uLife * 0.62, uLife, age);
          a *= 1.0 - k;
          a *= 1.0 - k * smoothstep(0.3, 0.9, fbm(vec2(s * 0.03, age * 0.6)));   // 군데군데 먼저 흩어짐
          if (age > uLife) discard;
        }
        a *= smoothstep(0.0, 10.0, d);                           // 엔진 바로 뒤는 투명(응결 지연)
        a *= smoothstep(0.0, 14.0, s) * smoothstep(0.0, 14.0, uLen - s);
        float shade = clamp(0.5 + (y - drift) / (spread * 2.2) + (puff - 0.62) * 0.9, 0.0, 1.0);
        vec3 col = mix(uShadow, uLight, shade);
        col = mix(col, uLight, core * 0.35);
        gl_FragColor = vec4(col, a * uAlpha * (uDark > 0.5 ? 0.85 : 0.9));
      }`})}class Oe{constructor(o,{color:r=16777215,size:u=3,additive:n=!1,soft:l=.5,tone:t="light"}={}){this.max=o,this.pos=new Float32Array(o*3),this.vel=new Float32Array(o*3),this.life=new Float32Array(o),this.ttl=new Float32Array(o),this.size=new Float32Array(o),this.alpha=new Float32Array(o),this.cursor=0;const s=new ve;s.setAttribute("position",new $(this.pos,3).setUsage(Y)),s.setAttribute("aSize",new $(this.size,1).setUsage(Y)),s.setAttribute("aAlpha",new $(this.alpha,1).setUsage(Y));const h=T(r);this.material=new Z({transparent:!0,depthWrite:!1,blending:n?me:xe,uniforms:{uColor:{value:h},uSoft:{value:l},uScale:{value:1}},vertexShader:`attribute float aSize; attribute float aAlpha; varying float vA; uniform float uScale;
        void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale; }`,fragmentShader:`uniform vec3 uColor; uniform float uSoft; varying float vA;
        void main(){ vec2 p = gl_PointCoord - 0.5; float r = length(p); if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.5 * (1.0 - uSoft), r);
          float hi = smoothstep(0.25, 0.0, length(p - vec2(-0.14, -0.14)));
          gl_FragColor = vec4(mix(uColor, vec3(1.0), hi * 0.6), a * vA); }`}),this.points=new we(s,this.material),this.points.frustumCulled=!1,this.geometry=s}spawn(o,r,u,n,l,t,s,h){const i=this.cursor;this.cursor=(this.cursor+1)%this.max,this.pos.set([o,r,u],i*3),this.vel.set([n,l,t],i*3),this.life[i]=s,this.ttl[i]=s,this.size[i]=h,this.alpha[i]=1}update(o,{gravity:r=0,drag:u=0,grow:n=0,fadeIn:l=.1,floorY:t=-1/0}={}){for(let s=0;s<this.max;s++){if(this.life[s]<=0){this.alpha[s]=0;continue}this.life[s]-=o;const h=s*3;if(this.vel[h+1]-=r*o,u){const e=Math.exp(-u*o);this.vel[h]*=e,this.vel[h+1]*=e,this.vel[h+2]*=e}this.pos[h]+=this.vel[h]*o,this.pos[h+1]+=this.vel[h+1]*o,this.pos[h+2]+=this.vel[h+2]*o,this.pos[h+1]<t&&(this.life[s]=0);const i=1-this.life[s]/this.ttl[s];this.alpha[s]=Math.min(1,i/l)*(1-i*i),n&&(this.size[s]+=n*o)}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aAlpha.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}}function Re(a,o,{attachY:r=n=>n.cy,elbow:u=10}={}){const{L:n}=a;if(!n.hasGutter||!n.lines.length)return null;const l=n.side==="right",t=n.gutterX,s=l?n.textRight:n.textLeft,h=[{kind:"out",x:o.x,y:o.y}];n.lines.forEach((x,A)=>h.push({kind:"line",i:A,x:s,y:r(x)})),h.sort((x,A)=>x.y-A.y);const i=h[0],e=h[h.length-1],c=(x,A)=>a.px(x,A,0),p=new ye,d=e.y-i.y,v=Math.max(.5,Math.min(u,Math.abs(t-i.x)-.5,d/2)),m=Math.max(.5,Math.min(u,Math.abs(t-e.x)-.5,d/2)),g=x=>Math.sign(x-t)||1;let B=0;const H=x=>{p.add(x),B+=x.getLength()};if(d<1)H(new D(c(i.x,i.y),c(e.x,e.y)));else{H(new D(c(i.x,i.y),c(t+g(i.x)*v,i.y))),H(new oe(c(t+g(i.x)*v,i.y),c(t,i.y),c(t,i.y+v)));const x=B;H(new D(c(t,i.y+v),c(t,e.y-m))),H(new oe(c(t,e.y-m),c(t,e.y),c(t+g(e.x)*m,e.y))),H(new D(c(t+g(e.x)*m,e.y),c(e.x,e.y))),p.userData={sVert0:x,rTop:v}}const j=B,J=x=>d<1?0:p.userData.sVert0+(x-i.y-v),V={spine:{curve:p,len:j},out:null,lines:[],items:h};return h.forEach(x=>{let A,_=null;if(x===i)A=0;else if(x===e)A=j;else{A=J(x.y);const N=x.kind==="out"?new D(c(x.x,x.y),c(t,x.y)):new D(c(t,x.y),c(x.x,x.y));_={curve:N,len:N.getLength(),joint:c(t,x.y)}}x.kind==="out"?V.out={s:A,branch:_}:V.lines[x.i]={s:A,branch:_,end:x===i?"top":x===e?"bot":null}}),V}class qe{constructor(o,r=Ue){this.net=o,this.speed=r,this.outHead=0,this.A=o?o.out.s:0,this.B=this.A,this.lineHead=o?o.lines.map(()=>0):[]}step(o,r,u,n){const l=this.net;if(!l)return;const t=this.speed*o,s=l.out,h=l.lines.some((d,v)=>u.lineInstant(v));if(!r&&!h||s.branch&&(this.outHead=h?s.branch.len:Math.min(s.branch.len,this.outHead+t),this.outHead<s.branch.len-.5))return;let i=s.s,e=s.s,c=!1,p=!1;l.lines.forEach((d,v)=>{if(u.lineSince(v,n)<0)return;const m=u.lineInstant(v);d.s<i&&(i=d.s,c=c||m),d.s>e&&(e=d.s,p=p||m),m&&d.s<=s.s&&(c=!0),m&&d.s>=s.s&&(p=!0)}),c?this.A=Math.min(this.A,i):this.A>i&&(this.A=Math.max(i,this.A-t)),p?this.B=Math.max(this.B,e):this.B<e&&(this.B=Math.min(e,this.B+t)),l.lines.forEach((d,v)=>{!d.branch||u.lineSince(v,n)<0||this.A<=d.s+.5&&this.B>=d.s-.5&&(this.lineHead[v]=u.lineInstant(v)?d.branch.len:Math.min(d.branch.len,this.lineHead[v]+t))})}fed(o){const r=this.net;if(!r)return!0;const u=r.lines[o];return u.end==="top"?this.A<=.5:u.end==="bot"?this.B>=r.spine.len-.5:this.lineHead[o]>=u.branch.len-.5}fedFlags(){return this.net?this.net.lines.map((o,r)=>this.fed(r)):[]}restoreFed(o){const r=this.net;!r||!o||!o.some(Boolean)||(r.out.branch&&(this.outHead=r.out.branch.len),o.forEach((u,n)=>{const l=r.lines[n];!u||!l||(this.A=Math.min(this.A,l.s),this.B=Math.max(this.B,l.s),l.branch&&(this.lineHead[n]=l.branch.len))}))}}function Xe(a,{r:o=3.4,glass:r,flowFactory:u,jointMat:n=null,group:l}){const t=(c,p)=>{const d=Math.max(12,Math.round(p/4)),v=new k(new ie(c,d,o,14,!1),r),m=u();m.uniforms.uLen.value=p;const g=new k(new ie(c,d,o*.62,10,!1),m);return g.renderOrder=1,v.renderOrder=2,l.add(v,g),m},s={spine:t(a.spine.curve,a.spine.len),out:null,lines:[]};a.out.branch&&(s.out=t(a.out.branch.curve,a.out.branch.len)),a.lines.forEach((c,p)=>{s.lines[p]=c.branch?t(c.branch.curve,c.branch.len):null});const h=n||r,i=new E(o*1.32,o*1.32,o*3.2,16),e=c=>{const p=new k(i,h);p.position.copy(c),p.renderOrder=3,l.add(p)};return a.out.branch&&e(a.out.branch.curve.v2),a.lines.forEach(c=>{c.branch&&e(c.branch.joint)}),s}function Ke(a,o,r){if(!o||!a.net)return;const u=(n,l,t)=>{n&&(n.uniforms.uA.value=l,n.uniforms.uB.value=t,n.uniforms.uTime.value=r)};u(o.spine,a.A,a.B),o.out&&u(o.out,0,a.outHead),o.lines.forEach((n,l)=>u(n,0,a.lineHead[l]))}function $e(a,{exclude:o=[]}={}){a.updateMatrixWorld(!0);const r=new Q().copy(a.matrixWorld).invert(),u=new Map,n=[],l=new Q;if(a.traverse(t=>{if(!t.isMesh||t.isInstancedMesh||Array.isArray(t.material)||!t.visible)return;for(let i=t;i&&i!==a;i=i.parent)if(o.includes(i))return;let s=t.geometry.index?t.geometry.toNonIndexed():t.geometry.clone();s.applyMatrix4(l.multiplyMatrices(r,t.matrixWorld));for(const i of Object.keys(s.attributes))i!=="position"&&i!=="normal"&&i!=="uv"&&s.deleteAttribute(i);s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new $(new Float32Array(s.attributes.position.count*2),2)),s.morphAttributes={};const h=t.material.uuid;u.has(h)||u.set(h,{mat:t.material,list:[],order:t.renderOrder}),u.get(h).list.push(s),n.push(t)}),n.length<2)return a;n.forEach(t=>t.parent.remove(t));for(const{mat:t,list:s,order:h}of u.values()){const i=Pe(s,!1);if(s.forEach(c=>c.dispose()),!i)continue;const e=new k(i,t);e.renderOrder=h,a.add(e)}return a}function Qe(a){a.traverse(o=>{o.geometry&&o.geometry.dispose(),o.material&&(Array.isArray(o.material)?o.material:[o.material]).forEach(r=>r.dispose())})}const Ze=(a=0,o=0,r=0)=>new C(a,o,r);function Je(a,o,r,u,n=10){const l=new C().subVectors(o,a),t=l.length(),s=new k(new E(r,r,t,n),u);return s.position.copy(a).addScaledVector(l,.5),s.quaternion.setFromUnitVectors(new C(0,1,0),l.normalize()),s}function Ye({r:a=1,cogs:o=24,cogLen:r=.14,cogR:u=.035,rim:n=.09,thick:l=.08,spokes:t=4,mat:s,cogMat:h}){const i=new ce,e=new k(new be(a-n*.5,n*.5,8,48),s);e.scale.z=l/n,i.add(e);for(let m=0;m<t;m++){const g=m/t*Math.PI*2,B=new k(new Ae(a*2-n,n*.7,l*.9),s);B.rotation.z=g/2+m*Math.PI/t,m<t/2&&i.add(B)}const c=new k(new E(n*1.1,n*1.1,l*1.6,16),s);c.rotation.x=Math.PI/2,i.add(c);const p=new E(u,u*1.15,r,8);p.rotateX(Math.PI/2),p.translate(0,0,l/2+r/2);const d=new ue(p,h||s,o),v=new Q;for(let m=0;m<o;m++){const g=m/o*Math.PI*2;v.makeTranslation(Math.cos(g)*(a-n*.5),Math.sin(g)*(a-n*.5),0),d.setMatrixAt(m,v)}return i.add(d),i}function et({r:a=.3,staves:o=8,h:r=.22,staveR:u=.03,mat:n,staveMat:l}){const t=new ce,s=new E(a*1.18,a*1.18,r*.12,24),h=new k(s,n);h.position.y=r/2;const i=new k(s,n);i.position.y=-r/2,t.add(h,i);const e=new E(u,u,r,8),c=new ue(e,l||n,o),p=new Q;for(let d=0;d<o;d++){const v=d/o*Math.PI*2;p.makeTranslation(Math.cos(v)*a,0,Math.sin(v)*a),c.setMatrixAt(d,p)}return t.add(c),t}function tt({r:a=1,teeth:o=20,depth:r=.12,toothH:u=.12,holes:n=5,mat:l}){const t=new Ce,s=a-u,h=o*4;for(let e=0;e<=h;e++){const c=e/h*Math.PI*2,p=e%4,d=p===1||p===2?a:s,v=c+(p===1?-.15:p===2?.15:0)*(Math.PI*2/o)*.5,m=Math.cos(v)*d,g=Math.sin(v)*d;e===0?t.moveTo(m,g):t.lineTo(m,g)}if(n>0){const e=s*.32,c=s*.8;for(let p=0;p<n;p++){const d=p/n*Math.PI*2+.22,v=(p+1)/n*Math.PI*2-.22,m=new ke;m.moveTo(Math.cos(d)*e,Math.sin(d)*e),m.absarc(0,0,c,d,v,!1),m.lineTo(Math.cos(v)*e,Math.sin(v)*e),m.absarc(0,0,e,v,d,!0),t.holes.push(m)}}const i=new Te(t,{depth:r,bevelEnabled:!0,bevelThickness:r*.12,bevelSize:r*.1,bevelSegments:1,curveSegments:6});return i.translate(0,0,-r/2),new k(i,l)}export{Ee as FILL_TIME,qe as FlowNet,ee as NOISE,Ue as PIPE_SPEED,Oe as Particles,Ze as V3,Ke as applyFlow,Re as buildNetwork,st as clamp01,_e as collectPoints,Ne as contrailMaterial,Ve as createRig,Qe as disposeTree,Ye as faceGear,Ge as glassMaterial,et as lantern,$e as mergeByMaterial,Xe as networkMeshes,Je as rod,tt as spurGear,T as srgb,je as tubeFlowMaterial,We as waterRibbonMaterial};
