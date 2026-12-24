import{r as i,j as l}from"./index-D2Gn9CCB.js";import{C,u as S,V as M,b as A,B as b,h as z,p as B,N as T,A as j,i as h,c as y}from"./react-three-fiber.esm-GVcibdIY.js";import{g as F}from"./SEO-DSYGSneK.js";import"./main-BCfvLfXQ.js";import"./utils-DaMzLNJ-.js";import"./clsx-B-dksMZM.js";import"./refresh-cw-CfJezstB.js";import"./message-circle-BTVpqkF-.js";import"./systemsData-xcaF0r_a.js";import"./globe-C0lPD1AO.js";import"./check-Ds4jyWaO.js";const E=`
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
`;function V({lite:e,light:s,onReady:o}){const t=i.useRef(!1),{viewport:p,camera:m}=S(),w=p.getCurrentViewport(m,new M(0,0,0)).width/2,r=Math.round(A.clamp(w*2.2,3.5,13)*2)/2,f=i.useMemo(()=>{const a=e?44:96,c=e?22:34,u=new Float32Array(a*c*3);let v=0;for(let d=0;d<c;d++)for(let g=0;g<a;g++)u[v++]=-r+2*r*g/(a-1),u[v++]=0,u[v++]=-9+11*d/(c-1);const x=new b;return x.setAttribute("position",new z(u,3)),x},[e,r]),n=i.useMemo(()=>new B({vertexShader:E,fragmentShader:P,transparent:!0,depthWrite:!1,blending:s?T:j,uniforms:{uTime:{value:0},uSize:{value:e?6:5},uSpan:{value:r},uColorA:{value:new h("#3b7bf6")},uColorB:{value:new h("#13b4d4")}}}),[e,r,s]);return i.useEffect(()=>()=>{f.dispose(),n.dispose()},[f,n]),y(({clock:a})=>{n.uniforms.uTime.value=a.getElapsedTime(),t.current||(t.current=!0,o==null||o())}),l.jsx("points",{geometry:f,material:n,position:[0,-1.4,0]})}function K({lite:e=!1,light:s=!1,onReady:o}){const t=i.useRef(null),p=F(t);return l.jsx("div",{ref:t,className:"absolute inset-0",children:l.jsx(C,{frameloop:p?"always":"never",dpr:[1,1.5],gl:{antialias:!1,alpha:!0,powerPreference:"low-power"},camera:{position:[0,1.6,6],fov:50,near:.1,far:40},onCreated:({camera:m})=>m.lookAt(0,-.6,-2),style:{pointerEvents:"none"},children:l.jsx(V,{lite:e,light:s,onReady:o})})})}export{K as default};
