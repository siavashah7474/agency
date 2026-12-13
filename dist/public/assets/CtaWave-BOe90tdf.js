import{r as s,j as u}from"./createLucideIcon-BOM4cWAz.js";import{aB as w,u as C,V as S,v as M,at as b,B as z,S as A,C as g,az as B,a as T}from"./react-three-fiber.esm-DDJW3gWd.js";import{b as j}from"./gate-ByRXoSNX.js";import"./main-g7HPmIhu.js";import"./utils-DNDtYgFu.js";import"./refresh-cw-BQmzHODa.js";import"./systemsData-DtQCP6rG.js";import"./check-BgTzK0ky.js";const y=`
  uniform float uTime;
  uniform float uSize;
  uniform float uSpan;
  varying float vFade;
  varying float vMix;
  void main() {
    vec3 p = position;
    p.y += sin(p.x * 0.35 + uTime * 0.45) * 0.42
         + sin(p.z * 0.6 + uTime * 0.32) * 0.3
         + sin((p.x + p.z) * 0.18 + uTime * 0.2) * 0.35;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (10.0 / -mv.z);
    // fade toward the far edge and the sides
    vFade = smoothstep(-9.0, -3.0, p.z) * (1.0 - smoothstep(uSpan * 0.7, uSpan, abs(p.x)));
    vMix = (p.x + uSpan) / (2.0 * uSpan);
  }
`,F=`
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vFade;
  varying float vMix;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d) * vFade * 0.9;
    gl_FragColor = vec4(mix(uColorA, uColorB, vMix), a);
  }
`;function E({lite:e,onReady:o}){const t=s.useRef(!1),{viewport:l,camera:p}=C(),h=l.getCurrentViewport(p,new S(0,0,0)).width/2,a=Math.round(M.clamp(h*2.2,3.5,13)*2)/2,f=s.useMemo(()=>{const r=e?44:96,m=e?22:34,n=new Float32Array(r*m*3);let c=0;for(let v=0;v<m;v++)for(let d=0;d<r;d++)n[c++]=-a+2*a*d/(r-1),n[c++]=0,n[c++]=-9+11*v/(m-1);const x=new b;return x.setAttribute("position",new z(n,3)),x},[e,a]),i=s.useMemo(()=>new A({vertexShader:y,fragmentShader:F,transparent:!0,depthWrite:!1,blending:B,uniforms:{uTime:{value:0},uSize:{value:e?6:5},uSpan:{value:a},uColorA:{value:new g("#3b7bf6")},uColorB:{value:new g("#13b4d4")}}}),[e,a]);return s.useEffect(()=>()=>{f.dispose(),i.dispose()},[f,i]),T(({clock:r})=>{i.uniforms.uTime.value=r.getElapsedTime(),t.current||(t.current=!0,o==null||o())}),u.jsx("points",{geometry:f,material:i,position:[0,-1.4,0]})}function q({lite:e=!1,onReady:o}){const t=s.useRef(null),l=j(t);return u.jsx("div",{ref:t,className:"absolute inset-0",children:u.jsx(w,{frameloop:l?"always":"never",dpr:[1,1.5],gl:{antialias:!1,alpha:!0,powerPreference:"low-power"},camera:{position:[0,1.6,6],fov:50,near:.1,far:40},onCreated:({camera:p})=>p.lookAt(0,-.6,-2),style:{pointerEvents:"none"},children:u.jsx(E,{lite:e,onReady:o})})})}export{q as default};
