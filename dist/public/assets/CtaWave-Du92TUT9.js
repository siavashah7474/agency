import{r as i,j as l}from"./createLucideIcon-BWp_EVTC.js";import{aB as C,u as S,V as M,v as z,at as A,B,S as b,C as h,aE as T,az as j,a as y}from"./react-three-fiber.esm-DTVdXeVT.js";import{h as F}from"./gate-DRt8i8tj.js";import"./main-Cu-rpVdZ.js";import"./utils-DOFzTCuF.js";import"./clsx-B-dksMZM.js";import"./refresh-cw-BzbSqdAE.js";import"./useDigital-G2ENnZ1Z.js";import"./message-square-ChL6KUEG.js";import"./message-circle-BiB1na5V.js";import"./chevron-down-CoXLYu-S.js";import"./search-BekGbWpD.js";import"./check-BOiPq5k7.js";const E=`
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
`,P=`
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
`;function V({lite:e,light:s,onReady:o}){const t=i.useRef(!1),{viewport:p,camera:m}=S(),w=p.getCurrentViewport(m,new M(0,0,0)).width/2,a=Math.round(z.clamp(w*2.2,3.5,13)*2)/2,f=i.useMemo(()=>{const r=e?44:96,c=e?22:34,u=new Float32Array(r*c*3);let v=0;for(let d=0;d<c;d++)for(let x=0;x<r;x++)u[v++]=-a+2*a*x/(r-1),u[v++]=0,u[v++]=-9+11*d/(c-1);const g=new A;return g.setAttribute("position",new B(u,3)),g},[e,a]),n=i.useMemo(()=>new b({vertexShader:E,fragmentShader:P,transparent:!0,depthWrite:!1,blending:s?T:j,uniforms:{uTime:{value:0},uSize:{value:e?6:5},uSpan:{value:a},uColorA:{value:new h("#3b7bf6")},uColorB:{value:new h("#13b4d4")}}}),[e,a,s]);return i.useEffect(()=>()=>{f.dispose(),n.dispose()},[f,n]),y(({clock:r})=>{n.uniforms.uTime.value=r.getElapsedTime(),t.current||(t.current=!0,o==null||o())}),l.jsx("points",{geometry:f,material:n,position:[0,-1.4,0]})}function O({lite:e=!1,light:s=!1,onReady:o}){const t=i.useRef(null),p=F(t);return l.jsx("div",{ref:t,className:"absolute inset-0",children:l.jsx(C,{frameloop:p?"always":"never",dpr:[1,1.5],gl:{antialias:!1,alpha:!0,powerPreference:"low-power"},camera:{position:[0,1.6,6],fov:50,near:.1,far:40},onCreated:({camera:m})=>m.lookAt(0,-.6,-2),style:{pointerEvents:"none"},children:l.jsx(V,{lite:e,light:s,onReady:o})})})}export{O as default};
