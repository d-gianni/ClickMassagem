/* CORPO 3D: o visor do boneco. Usa three.min.js (global TRES), musculos.js (textos) e modelo.glb (malhas).
   Só é carregado quando a página #corpo-3d abre. Interface: CORPO3D.abrir(elemento, opções) e CORPO3D.pausar(). */
window.CORPO3D=(()=>{
const T=TRES,BASE=document.currentScript.src.replace(/[^/]*$/,'');
const TODOS=[...MUSCULOS3D.map(m=>({id:m[0],n:m[1],la:m[2],reg:m[3],cam:m[4],pc:m[5].map(p=>p[1]||''),o:m[6],i:m[7],f:m[8],d:m[9],s:m[10]})),
 ...TECIDOS3D.map(m=>({id:m[0],n:m[1],la:m[2],reg:m[3],cam:m[4],pc:m[5].map(p=>p[1]||''),t:m[6],d:m[7],s:m[8]}))];
const POR=Object.fromEntries(TODOS.map(m=>[m.id,m]));
/* grupo de manobras (G, no index.html) quando não é o da região */
const GRUPO={deltoide:'deltoides',supraespinal:'deltoides',infraespinal:'deltoides','redondo-menor':'deltoides','redondo-maior':'deltoides',subescapular:'deltoides','quadrado-lombar':'lombar','multifido-lombar':'lombar','iliocostal-lombar':'lombar','fascia-toracolombar':'lombar'};
const CAMADAS=['','Superficial','Média','Profunda'];
const sem=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
TODOS.forEach(m=>m.q=sem([m.n,m.la,m.s,m.pc.join(' '),REGIOES3D[m.reg].n].join(' ')));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- material: fibras desenhadas no shader, na direção de cada músculo ---------- */
const RUIDO=(()=>{const n=32,d=new Uint8Array(n*n*n);let s=7;for(let i=0;i<d.length;i++){s=(s*16807)%2147483647;d[i]=s&255}
 const t=new T.Data3DTexture(d,n,n,n);t.format=T.RedFormat;t.minFilter=t.magFilter=T.LinearFilter;t.wrapS=t.wrapT=t.wrapR=T.RepeatWrapping;t.unpackAlignment=1;t.needsUpdate=true;return t})();
const FRAG=`
uniform highp sampler3D uRuido;uniform vec3 uFoco,uPlano;uniform float uRaio,uTipo,uPalido,uAceso,uTom;varying vec3 vPos;varying float vTen;
vec3 cFib(vec3 p){
 if(uTipo<.5){vec3 v=p-uFoco;v=normalize(v)*uRaio;float l=length(uPlano);return l>.01?v-uPlano*dot(v,uPlano)/l:v;}
 if(uTipo<1.5){vec2 q=uRaio>.5?p.xz-uFoco.xz:p.xy-uFoco.xy;return vec3(length(q),atan(q.x,q.y)*.004,.3);}
 float a=atan(p.x,p.z);return vec3(p.y+uFoco.x*a*uRaio,length(p.xz)*.35,a*.006);}
`;
function material(tipo,ex,lado){
 const m=new T.MeshStandardMaterial({roughness:tipo==='osso'?.75:.58,metalness:0,side:T.DoubleSide});
 const u={uRuido:{value:RUIDO},uFoco:{value:new T.Vector3(...(ex.f||[0,0,0]))},uPlano:{value:new T.Vector3(...(ex.n||[0,0,0]))},uRaio:{value:ex.r||1},uTipo:{value:ex.k||0},uLado:{value:lado},uPalido:{value:0},uAceso:{value:0},uTom:{value:ex.tom||0}};
 m.userData.u=u;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);
  s.vertexShader='attribute float _tendao;uniform float uLado;varying vec3 vPos;varying float vTen;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vPos=(modelMatrix*vec4(position,1.)).xyz;vPos.x*=uLado;vTen=_tendao;');
  s.fragmentShader=FRAG+s.fragmentShader
  .replace('#include <color_fragment>',tipo==='osso'?`
   float gr=texture(uRuido,vPos*5.).r*.6+texture(uRuido,vPos*16.).r*.4;float altura=gr*.0002;
   vec3 cor=mix(vec3(.80,.66,.46),vec3(.93,.83,.66),gr);cor=mix(cor,vec3(.80,.83,.82),vTen*.8);
   cor=mix(cor,vec3(.90,.85,.77),uPalido*.55);diffuseColor.rgb=cor;`:`
   vec3 cf=cFib(vPos);float nit=1.-smoothstep(.35,1.6,length(fwidth(cf))*950.);
   float f1=texture(uRuido,cf*30.).r,f2=texture(uRuido,cf*9.+.37).r,f3=texture(uRuido,vPos*3.).r;
   float fio=mix(.5,f1,nit)*.5+f2*.5;float altura=((f1-.5)*nit*.00035+(f2-.5)*.0005);
   float te=smoothstep(.22,.78,vTen+(fio-.5)*.55*step(.004,vTen)*step(vTen,.996));
   vec3 mus=mix(vec3(.46,.045,.035),vec3(.86,.25,.18),smoothstep(.18,.85,fio));mus*=1.+uTom+(f3-.5)*.18;
   vec3 ten=mix(vec3(.70,.60,.49),vec3(.95,.90,.82),smoothstep(.15,.8,fio));
   vec3 cor=mix(mus,ten,te);
   float lum=dot(cor,vec3(.3,.59,.11));cor=mix(cor,mix(vec3(.62,.52,.45),vec3(.95,.89,.81),clamp(lum*2.1,0.,1.)),uPalido*.82);
   cor=mix(cor,mix(vec3(.80,.10,.03),vec3(1.,.42,.22),fio)*(1.-te)+ten*vec3(1.,.60,.42)*te,uAceso*.78);diffuseColor.rgb=cor;`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);
    vec3 gr2=sign(de)*(dFdx(altura)*r1+dFdy(altura)*r2);normal=normalize(abs(de)*normal-gr2);}`)
  .replace('#include <opaque_fragment>',`float borda=abs(dot(normalize(normal),normalize(vViewPosition)));outgoingLight*=mix(.42,1.,smoothstep(0.,.5,borda));
   outgoingLight+=uAceso*vec3(.10,.025,.008);
   #include <opaque_fragment>`)};
 m.customProgramCacheKey=()=>tipo;return m}

/* ---------- cena ---------- */
let V=null;
function criar(tela){
 const canvas=document.createElement('canvas');canvas.tabIndex=0;canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label','Boneco 3D dos músculos. Use a lista ao lado para escolher um músculo; setas giram o boneco, + e - aproximam e afastam.');
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
 r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.NoToneMapping;tela.prepend(canvas);
 const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,20),raiz=new T.Group();cena.add(raiz);
 cena.add(new T.HemisphereLight(0xfff8ee,0xb58a76,1.2));
 const luz=new T.DirectionalLight(0xfff4e6,2.35),luz2=new T.DirectionalLight(0xffe2d2,.55);cam.add(luz,luz2,luz.target,luz2.target);luz.position.set(-.9,1.1,1);luz2.position.set(1.4,-.3,.6);luz.target.position.set(0,0,-3);luz2.target.position.set(0,0,-3);cena.add(cam);
 const ctl=new T.OrbitControls(cam,canvas);ctl.enableDamping=!RM;ctl.dampingFactor=.09;ctl.minDistance=.28;ctl.maxDistance=6;ctl.zoomToCursor=true;ctl.rotateSpeed=.85;ctl.panSpeed=.8;
 V={canvas,r,cena,cam,raiz,ctl,tela,pecas:[],ossos:[],palp:[],camE:1,camD:1,sel:null,parte:-1,escond:new Set(),so:false,reg:'',vivo:true,pede:0,anim:null,raio:new T.Raycaster(),fant:[]};
 ctl.addEventListener('change',pinta);
 ctl.addEventListener('start',()=>{V.anim=null});
 new ResizeObserver(tamanho).observe(tela);
 let ini=null;
 canvas.addEventListener('pointerdown',e=>{ini=e.isPrimary?[e.clientX,e.clientY,performance.now()]:null;dica(null)});
 canvas.addEventListener('pointerup',e=>{if(!ini)return;const d=Math.hypot(e.clientX-ini[0],e.clientY-ini[1]);const t=performance.now()-ini[2];ini=null;if(d>7||t>600)return;const h=acerta(e);h?escolhe(h.m.id,{parte:h.i,fica:true}):escolhe(null)});
 let ev=null;
 canvas.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||e.buttons)return;if(!ev)requestAnimationFrame(()=>{const x=ev;ev=null;if(x)dica(acerta(x),x)});ev=e});
 canvas.addEventListener('pointerleave',()=>{ev=null;dica(null)});
 canvas.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft')gira(-.35,0);else if(k==='ArrowRight')gira(.35,0);else if(k==='ArrowUp')gira(0,-.25);else if(k==='ArrowDown')gira(0,.25);else if(k==='+'||k==='=')zoom(.75);else if(k==='-')zoom(1.33);else return;e.preventDefault()});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();V.erro&&V.erro()});
}
function tamanho(){const w=V.tela.clientWidth,h=V.tela.clientHeight;if(!w||!h)return;V.r.setPixelRatio(Math.min(devicePixelRatio||1,2));V.r.setSize(w,h,false);V.cam.aspect=w/h;V.cam.updateProjectionMatrix();if(!V.posto){V.posto=true;vista('frente',true)}pinta()}
function pinta(){if(!V.pede&&V.vivo)V.pede=requestAnimationFrame(quadro)}
function quadro(t){V.pede=0;if(!V.vivo||!V.canvas.isConnected)return;
 if(V.anim){const a=V.anim,k=Math.min(1,(t-(a.t0??=t))/a.dur),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  V.ctl.target.lerpVectors(a.alvo0,a.alvo,e);const az=a.az0+a.daz*e,el=a.el0+(a.el-a.el0)*e,d=Math.exp(Math.log(a.d0)*(1-e)+Math.log(a.d)*e);poe(az,el,d);if(k>=1)V.anim=null;pinta()}
 if(V.ctl.update())pinta();V.r.render(V.cena,V.cam)}
function poe(az,el,d){const c=Math.cos(el);V.cam.position.set(V.ctl.target.x+Math.sin(az)*c*d,V.ctl.target.y+Math.sin(el)*d,V.ctl.target.z+Math.cos(az)*c*d)}
function agora(){const v=V.cam.position.clone().sub(V.ctl.target),d=v.length()||1;return{az:Math.atan2(v.x,v.z),el:Math.asin(v.y/d),d}}
function voa(alvo,az,el,d,ja){const a=agora();let daz=(az-a.az)%(2*Math.PI);if(daz>Math.PI)daz-=2*Math.PI;if(daz<-Math.PI)daz+=2*Math.PI;d=Math.max(V.ctl.minDistance,Math.min(V.ctl.maxDistance,d));
 if(ja||RM){V.anim=null;V.ctl.target.copy(alvo);poe(az,el,d);V.ctl.update();pinta();return}
 V.anim={alvo0:V.ctl.target.clone(),alvo:alvo.clone(),az0:a.az,daz,el0:a.el,el,d0:a.d,d,dur:750};pinta()}
const cabe=(h,w)=>{const t=Math.tan(V.cam.fov*Math.PI/360);return Math.max(h/2/t,w/2/t/V.cam.aspect)};
const VISTAS={frente:0,esquerda:Math.PI/2,costas:Math.PI,direita:-Math.PI/2};
function vista(v,ja){voa(new T.Vector3(0,.845,0),VISTAS[v],.02,cabe(1.80,.86)+.12,ja)}
function gira(x,y){const a=agora();voa(V.ctl.target.clone(),a.az+x,Math.max(-1.5,Math.min(1.5,a.el+y)),a.d)}
function zoom(k){const a=agora();voa(V.ctl.target.clone(),a.az,a.el,a.d*k)}

/* toque rápido: cada malha é dividida em blocos de triângulos, e só os blocos no caminho do raio são testados */
const BLOCO=384;
function toque(raio,sai){
 const g=this.geometry,n=g.index.count;
 if(!g.userData.blocos){const A=g.attributes.position,b=[],v=new T.Vector3();for(let s=0;s<n;s+=BLOCO){const c=new T.Box3(),e=Math.min(n,s+BLOCO);for(let i=s;i<e;i++)c.expandByPoint(v.fromBufferAttribute(A,g.index.getX(i)));b.push([s,e-s,c.getBoundingSphere(new T.Sphere())])}g.userData.blocos=b}
 const inv=new T.Matrix4().copy(this.matrixWorld).invert(),r=raio.ray.clone().applyMatrix4(inv);
 for(const[s,c,e]of g.userData.blocos)if(r.intersectsSphere(e)){g.setDrawRange(s,c);T.Mesh.prototype.raycast.call(this,raio,sai)}
 g.setDrawRange(0,Infinity)}

/* ---------- modelo ---------- */
function monta(g){
 const nos=[];g.scene.updateMatrixWorld(true);g.scene.traverse(o=>{if(o.isMesh)nos.push(o)});
 const vez={};
 for(const o of nos){let e=o;while(!e.userData||e.userData.l===undefined)e=e.parent;const nome=e.name,ex=e.userData,[id,i]=nome.split('__');
  const M=o.matrixWorld.clone();
  if(id!=='osso'){vez[id]??=((Object.keys(vez).length*37)%11-5)/11;ex.tom=vez[id]*.16}
  for(const lado of ex.l?[1,-1]:[1]){
   const m=new T.Mesh(o.geometry,material(id==='osso'?'osso':'musculo',ex,lado));m.matrixAutoUpdate=false;m.raycast=toque;
   m.matrix.copy(M);if(lado<0)m.matrix.premultiply(new T.Matrix4().makeScale(-1,1,1));
   V.raiz.add(m);if(id==='osso')V.ossos.push(m);else V.pecas.push({m:POR[id],i:+i,lado:ex.l?lado:0,o:m})}}
 /* globos oculares e pálpebras, posicionados pelos músculos do olho (não vêm no modelo) */
 const olho=(x,y,z,g,c,gira=0)=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:gira?.6:.25,side:T.DoubleSide}));m.position.set(x,y,z);m.rotation.x=gira;V.raiz.add(m);if(gira){m.userData.lado=Math.sign(x);V.palp.push(m)}else V.ossos.push(m)};
 const bola=(r,...a)=>new T.SphereGeometry(r,32,20,...a);
 for(const s of[1,-1]){const x=s*.0308,y=1.5925,z=.0672;olho(x,y,z,bola(.0114),0xf4efe8);olho(x,y,z+.0052,bola(.0068),0x6b7f86);olho(x,y,z+.0088,bola(.0037),0x1d1a1a);
  olho(x,y,z,bola(.0123,0,6.2832,0,1.16),0xc25a48,.18);olho(x,y,z,bola(.0123,0,6.2832,0,1.10),0xc25a48,Math.PI-.12)}
 V.raiz.updateMatrixWorld(true);aplica()}
const visivel=p=>{if(V.sel&&p.m===V.sel)return true;if(V.so)return false;if(V.escond.has(p.m.id))return false;const c=p.lado<0?V.camD:p.lado>0?V.camE:Math.max(V.camE,V.camD);/* o assoalho pélvico só aparece com a camada superficial aberta */if(p.m.reg==='pelve'&&c<2&&V.reg!=='pelve')return false;return p.m.cam>=c};
function aplica(){
 for(const f of V.fant)V.raiz.remove(f);V.fant=[];
 for(const p of V.pecas){p.o.visible=visivel(p);const u=p.o.material.userData.u,on=V.sel?p.m===V.sel&&(V.parte<0||p.i===V.parte):V.reg?p.m.reg===V.reg:false,alvo=!!(V.sel||V.reg);
  u.uAceso.value=on&&V.sel?1:0;u.uPalido.value=alvo&&!on?1:0;
  if(V.sel&&on){const f=new T.Mesh(p.o.geometry,FANT);f.matrixAutoUpdate=false;f.matrix.copy(p.o.matrix);f.renderOrder=5;V.raiz.add(f);V.fant.push(f)}}
 for(const o of V.ossos)if(o.material.userData.u)o.material.userData.u.uPalido.value=V.sel||V.reg?1:0;
 /* as pálpebras acompanham o orbicular do olho */
 for(const o of V.palp){const p=V.pecas.find(p=>p.m.id==='orbicular-olho'&&p.lado===o.userData.lado);o.visible=p.o.visible;o.material.color.set(p.o.material.userData.u.uPalido.value?0xe0c5b6:0xc25a48)}
 V.raiz.updateMatrixWorld(true);pinta()}
/* o músculo escolhido aparece como sombra terracota mesmo atrás de outros */
const FANT=new T.MeshStandardMaterial({color:0xea6a3c,transparent:true,opacity:.34,depthWrite:false,roughness:1});FANT.depthFunc=T.GreaterDepth??6;
function acerta(e){const b=V.canvas.getBoundingClientRect(),p=new T.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2);V.raio.setFromCamera(p,V.cam);
 const h=V.raio.intersectObjects([...V.pecas.filter(x=>x.o.visible).map(x=>x.o),...V.ossos],false)[0];return h?V.pecas.find(x=>x.o===h.object)||null:null}
function dica(h,e){const d=V.dica;if(!d)return;V.canvas.style.cursor=h?'pointer':'grab';if(!h||!e){d.hidden=true;return}
 const pt=h.m.pc[h.i];d.innerHTML='<b></b><span></span>';d.firstChild.textContent=h.m.n;d.lastChild.textContent=pt||'';d.hidden=false;
 const b=V.tela.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;d.style.left=Math.max(8,Math.min(b.width-d.offsetWidth-8,x+14))+'px';d.style.top=Math.max(8,Math.min(b.height-d.offsetHeight-8,y+16))+'px'}

/* ---------- escolha e enquadramento ---------- */
/* de que lado olhar cada músculo: [giro, altura] em radianos, 0 = de frente, 1.57 = lado esquerdo, 3.14 = de costas.
   Calculado antes, para o navegador não ter de procurar a cada escolha */
const VISTA={'frontal':[0.52,0.03],'occipital':[2.09,0.03],'temporoparietal':[1.05,0.03],'auricular-ant':[1.05,0.03],'auricular-sup':[1.05,0.03],'auricular-post':[1.05,0.03],'temporal':[1.05,0.03],'masseter':[1.57,0.03],'pterigoideo-lat':[1.3,0.03],'pterigoideo-med':[1.3,0.03],'orbicular-olho':[0.52,0.03],'corrugador':[0.52,0.03],'procero':[0,0.03],'nasal':[1.05,0.03],'abaixador-septo':[0,0.03],'levantador-labio-asa':[1.05,0.03],'levantador-labio':[0,0.03],'levantador-angulo':[0.52,0.03],'zigomatico-maior':[0.52,0.03],'zigomatico-menor':[0.52,0.03],'risorio':[0.52,0.03],'bucinador':[1.05,0.03],'orbicular-boca':[0,0.03],'abaixador-angulo':[0.52,0.03],'abaixador-labio':[0.52,0.03],'mentual':[0,0.03],'levantador-palpebra':[0.75,0.45],'reto-sup':[0.75,0.45],'reto-inf':[0.75,-0.35],'reto-med':[0.75,0.45],'reto-lat':[0.75,0.45],'obliquo-sup-olho':[0.75,0.45],'obliquo-inf-olho':[0.75,-0.35],'genioglosso':[0.52,0.03],'hioglosso':[2.09,0.03],'palatofaringeo':[0,0.03],'estilofaringeo':[1.57,0.03],'constritor-sup':[2.09,0.03],'constritor-med':[1.57,0.03],'constritor-inf':[1.05,0.03],'cricotireoideo':[0.52,0.03],'cricoarit-post':[0,0.03],'cricoarit-lat':[0,0.03],'tireoarit':[5.76,0.03],'aritenoideo-transv':[0,0.03],'aritenoideo-obl':[5.76,0.03],'platisma':[0.5,-0.6],'ecm':[1.05,0.03],'digastrico':[0.5,-0.6],'estilo-hioideo':[0.5,-0.6],'milo-hioideo':[0.5,-0.6],'genio-hioideo':[-0.5,-0.6],'esterno-hioideo':[5.76,0.03],'omo-hioideo':[0.52,0.03],'esternotireoideo':[0,0.03],'tireo-hioideo':[0.52,0.03],'escaleno-ant':[1.05,0.03],'escaleno-med':[1.57,0.03],'escaleno-post':[1.05,0.03],'longo-pescoco':[0.52,0.03],'longo-cabeca':[1.57,0.03],'reto-ant-cabeca':[0,0.03],'reto-lat-cabeca':[1.05,0.03],'esplenio-cabeca':[2.62,0.03],'esplenio-pescoco':[0,0.03],'semiespinal-cabeca':[2.62,0.03],'semiespinal-pescoco':[0,0.03],'longuissimo-cabeca':[2.62,0.03],'longuissimo-pescoco':[1.05,0.03],'iliocostal-pescoco':[1.57,0.03],'multifido-pescoco':[2.09,0.03],'reto-post-maior':[1.05,0.03],'reto-post-menor':[3.14,0.03],'obliquo-inf-cabeca':[2.62,0.03],'obliquo-sup-cabeca':[1.57,0.03],'trapezio':[3.14,0.03],'levantador-escapula':[2.09,0.03],'deltoide':[0.52,0.03],'supraespinal':[2.62,0.03],'infraespinal':[2.62,0.03],'redondo-menor':[2.09,0.03],'redondo-maior':[2.62,0.03],'subescapular':[0,0.03],'peitoral-maior':[0.52,0.03],'peitoral-menor':[0,0.03],'subclavio':[0.52,0.03],'serratil-ant':[0,0.03],'intercostais-ext':[0,0.03],'intercostais-int':[0.52,0.03],'intercostais-intimos':[0,0.03],'transverso-torax':[0,0.03],'diafragma':[0,0.03],'biceps':[0,0.03],'braquial':[0,0.03],'coracobraquial':[0,0.03],'triceps':[3.67,0.03],'anconeo':[3.67,0.03],'braquiorradial':[5.76,0.03],'pronador-redondo':[0,0.03],'flexor-radial-carpo':[0,0.03],'palmar-longo':[0,0.03],'flexor-ulnar-carpo':[0,0.03],'flexor-sup-dedos':[0,0.03],'flexor-prof-dedos':[0.52,0.03],'flexor-longo-polegar':[0.52,0.03],'pronador-quadrado':[0,0.03],'ext-radial-longo':[2.09,0.03],'ext-radial-curto':[2.09,0.03],'ext-dedos':[3.67,0.03],'ext-dedo-min':[3.67,0.03],'ext-ulnar-carpo':[3.67,0.03],'supinador':[1.05,0.03],'abd-longo-polegar':[2.09,0.03],'ext-curto-polegar':[3.14,0.03],'ext-longo-polegar':[2.62,0.03],'ext-indicador':[2.09,0.03],'abd-curto-polegar':[0,0.03],'flexor-curto-polegar':[0,0.03],'oponente-polegar':[0,0.03],'adutor-polegar':[0,0.03],'abd-min-mao':[3.67,0.03],'flexor-min-mao':[5.24,0.03],'oponente-min-mao':[5.24,0.03],'lumbricais-mao':[2.09,0.03],'interosseos-palm':[0,0.03],'interosseos-dorsais-mao':[3.14,0.03],'reto-abdome':[0,0.03],'piramidal':[0.52,0.03],'obliquo-ext':[0,0.03],'obliquo-int':[0,0.03],'transverso-abdome':[0.52,0.03],'quadrado-lombar':[3.14,0.03],'latissimo':[2.62,0.03],'romboide-maior':[3.67,0.03],'romboide-menor':[3.14,0.03],'serratil-post-sup':[3.14,0.03],'serratil-post-inf':[2.62,0.03],'iliocostal-torax':[3.14,0.03],'iliocostal-lombar':[3.14,0.03],'longuissimo-torax':[3.67,0.03],'espinal-torax':[2.62,0.03],'espinal-pescoco':[3.14,0.03],'semiespinal-torax':[2.62,0.03],'multifido-torax':[3.14,0.03],'multifido-lombar':[3.14,0.03],'rotadores':[3.14,0.03],'interespinais-pescoco':[3.14,0.03],'interespinais-torax':[3.14,0.03],'interespinais-lombo':[3.14,0.03],'intertransversarios':[3.14,0.03],'levantadores-costelas':[3.14,0.03],'pubococcigeo':[0,0.03],'iliococcigeo':[5.76,0.03],'puboanal':[0,-1.3],'isquiococcigeo':[0,0.03],'esfincter-anal':[3.14,-1.1],'gluteo-max':[3.14,0.03],'gluteo-med':[3.14,0.03],'gluteo-min':[2.62,0.03],'tfl':[0.52,0.03],'piriforme':[2.62,0.03],'obturador-int':[3.14,0.03],'obturador-ext':[3.14,0.03],'gemeo-sup':[3.14,0.03],'gemeo-inf':[3.14,0.03],'quadrado-femoral':[3.14,0.03],'psoas-maior':[0.52,0.03],'iliaco':[0,0.03],'reto-femoral':[0.52,0.03],'vasto-lateral':[1.05,0.03],'vasto-medial':[5.76,0.03],'vasto-intermedio':[0.52,0.03],'sartorio':[5.76,0.03],'pectineo':[0,0.03],'adutor-longo':[5.24,0.03],'adutor-curto':[0.52,0.03],'adutor-magno':[2.62,0.03],'gracil':[5.76,0.03],'biceps-femoral':[2.62,0.03],'semitendineo':[4.19,0.03],'semimembranaceo':[3.67,0.03],'tibial-ant':[0,0.03],'ext-longo-dedos-pe':[1.05,0.03],'ext-longo-halux':[1.57,0.03],'fibular-terceiro':[2.09,0.03],'fibular-longo':[0.52,0.03],'fibular-curto':[1.05,0.03],'gastrocnemio':[3.14,0.03],'soleo':[3.67,0.03],'plantar':[3.67,0.03],'popliteo':[3.67,0.03],'tibial-post':[3.67,0.03],'flexor-longo-dedos-pe':[3.14,0.03],'flexor-longo-halux':[3.67,0.03],'ext-curto-dedos-pe':[1.57,0.03],'ext-curto-halux':[0,1],'abd-halux':[0,-1.2],'flexor-curto-dedos-pe':[0,-1.2],'abd-min-pe':[0,-1.2],'quadrado-plantar':[0,-1.2],'lumbricais-pe':[0,-1.2],'flexor-curto-halux':[5.24,0.03],'adutor-halux':[0,-1.2],'flexor-min-pe':[0,-1.2],'oponente-min-pe':[0,-1.2],'interosseos-plant':[0,-1.2],'interosseos-dorsais-pe':[1.57,0.03],'galea':[0.5,0.8],'aponeurose-palmar':[5.76,0.03],'retinaculo-flexor-punho':[1.05,0.03],'retinaculo-ext-punho':[3.14,0.03],'linha-alba':[5.76,0.03],'ligamento-inguinal':[0,0.03],'fascia-toracolombar':[3.14,0.03],'trato-iliotibial':[2.09,0.03],'tendao-calcaneo':[2.62,0.03],'retinaculo-ext-pe':[0.52,0.03],'retinaculo-flexor-pe':[4.19,0.03],'aponeurose-plantar':[0,-1.2]};
function caixa(ps){const b=new T.Box3();for(const p of ps)b.expandByObject(p.o);return b}
function enquadra(ps,az,el){const b=caixa(ps),t=b.getSize(new T.Vector3()),w=Math.hypot(t.x,t.z);voa(b.getCenter(new T.Vector3()),az,el,Math.max(.42,cabe(t.y*1.5+.06,w*1.4+.06)+w/2))}
function escolhe(id,op={}){
 const m=id?POR[id]:null;V.sel=m||null;V.parte=m&&op.parte>=0&&op.soParte?op.parte:-1;if(!m)V.so=false;
 if(m){V.reg='';V.escond.delete(id);if(!op.fica){V.camE=V.camD=m.cam;}}
 aplica();
 if(m&&!op.fica){let ps=V.pecas.filter(p=>p.m===m&&(V.parte<0||p.i===V.parte));if(ps.some(p=>p.lado>0)){const b=caixa(ps),x=b.max.x;/* músculos longe do centro: mostra um lado só */
   const e=ps.filter(p=>p.lado>0),be=caixa(e);if(be.min.x>.02||(be.max.x-be.min.x)<.09&&/rosto|olhos|pescoco/.test(m.reg)===false)ps=e}enquadra(ps,...(VISTA[m.id]||[0,.03]))}
 V.muda&&V.muda()}
function regiao(r){V.reg=r;/* abre as camadas até a primeira que tem músculos da região */V.camE=V.camD=r?Math.min(...TODOS.filter(m=>m.reg===r).map(m=>m.cam)):1;V.sel=null;V.parte=-1;V.so=false;aplica();if(r){const ps=V.pecas.filter(p=>p.m.reg===r),vis=ps.filter(p=>p.o.visible);let u=(vis.length?vis:ps);if(/braco|mao|ombros|coxa|canela|pantur|^pe$/.test(r)&&r!=='ombros')u=u.filter(p=>p.lado>=0);
  const pref={costas:[Math.PI,.03],gluteos:[Math.PI,.03],coxat:[Math.PI,.03],panturrilha:[Math.PI,.03],ombros:[Math.PI*.85,.15],torax:[0,.03],abdomen:[0,.03],coxaf:[.2,.03],coxai:[0,.03],canela:[.5,.03],rosto:[.45,.03],braco:[.3,.03],antebraco:[.1,.03],mao:[0,.03],pe:[.5,.5],pescoco:[.5,.03],pelve:[0,-.9],olhos:[.75,.4],garganta:[1.1,.03]}[r]||[0,.03];enquadra(u,...pref)}else vista('frente');V.muda&&V.muda()}

/* ---------- página ---------- */
const I=d=>`<svg viewBox="0 0 26 26" aria-hidden="true"><path d="${d}"/></svg>`;
function abrir(el,op){
 el.innerHTML=`<div class="c3">
  <div class="c3v">
   <div class="c3t"><p class="c3c" role="status">Carregando o boneco…</p><div class="c3d" hidden></div>
    <div class="c3z"><button type="button" data-z=".72" aria-label="Aproximar">${I('M13 5v16M5 13h16')}</button><button type="button" data-z="1.38" aria-label="Afastar">${I('M5 13h16')}</button><button type="button" data-r aria-label="Voltar ao corpo inteiro">${I('M6 9a8.5 8.5 0 1 1-1.4 6M6 3.5V9h5.5')}</button></div>
    <div class="c3m" hidden></div></div>
   <div class="c3b"><div class="c3l"><span class="c3k" id="c3vis">Ver de</span><div class="c3g" role="group" aria-labelledby="c3vis">${[['frente','Frente'],['costas','Costas'],['esquerda','Esquerda'],['direita','Direita']].map(([a,b])=>`<button type="button" data-v="${a}">${b}</button>`).join('')}</div></div>
    <div class="c3l"><span class="c3k" id="c3cam">Camada dos músculos</span><div class="c3g" role="group" aria-labelledby="c3cam">${['Superficial','Média','Profunda','Ossos'].map((n,i)=>`<button type="button" data-c="${i+1}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
    <label class="c3x"><input type="checkbox" data-meio> Mudar só o lado direito do corpo, para comparar</label></div></div>
  </div>
  <div class="c3p" aria-live="polite"></div></div>`;
 const tela=el.querySelector('.c3t'),pan=el.querySelector('.c3p'),mini=el.querySelector('.c3m'),meio=el.querySelector('[data-meio]');let busca='';
 const falha=t=>{const c=el.querySelector('.c3c');c.hidden=false;c.innerHTML=t};
 const lista=()=>{const q=sem(busca.trim()).split(/\s+/).filter(Boolean);
  const L=TODOS.filter(m=>(!V||!V.reg||m.reg===V.reg)&&q.every(w=>m.q.includes(w)));
  const gr={};for(const m of L)(gr[m.reg]??=[]).push(m);
  return Object.keys(REGIOES3D).filter(r=>gr[r]).map(r=>`<h3>${REGIOES3D[r].n}</h3><ul>${gr[r].sort((a,b)=>a.cam-b.cam).map(m=>`<li><button type="button" data-id="${m.id}"><span>${m.n}</span><small>${m.t?'Tecido':CAMADAS[m.cam]}</small></button></li>`).join('')}</ul>`).join('')||'<p class="c3n">Nenhum músculo com esse nome.</p>'};
 const painel=()=>{const m=V&&V.sel;
  el.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===(V?V.camD:1)));
  mini.hidden=!m;if(m)mini.innerHTML=`<b>${m.n}</b><button type="button" data-ver>Ver detalhes</button>`;
  history.replaceState(null,'','#corpo-3d'+(m?'-'+m.id:''));document.title=(m?m.n+' · ':'')+'Corpo 3D · Click Massagem';
  if(!m){if(!pan.querySelector('.c3s')){pan.innerHTML=`<div class="c3s"><label><span class="c3k">Buscar músculo</span><input type="search" autocomplete="off" placeholder="Ex.: trapézio, panturrilha"></label>
    <label><span class="c3k">Região</span><select><option value="">Corpo inteiro</option>${Object.entries(REGIOES3D).map(([k,r])=>`<option value="${k}">${r.n}</option>`).join('')}</select></label></div><p class="c3h">Toque em um músculo no boneco ou escolha na lista. Arraste para girar; use a roda do mouse ou dois dedos para aproximar.</p><div class="c3i" tabindex="-1"></div>`;pan.querySelector('input').value=busca}
   if(V)pan.querySelector('select').value=V.reg;pan.querySelector('.c3i').innerHTML=lista();return}
  const R=REGIOES3D[m.reg],g=GRUPO[m.id]||R.g;
  pan.innerHTML=`<div class="c3f"><button type="button" class="c3a" data-lista>← Todos os músculos</button>
   <div class="kick">${R.n}</div><h2 tabindex="-1">${m.n}</h2><p class="c3la" lang="la">${m.la}</p>
   <p class="c3ca">${m.t?'Tecido de ligação (fáscia ou tendão)':'Camada '+CAMADAS[m.cam].toLowerCase()}</p>
   ${m.pc.length>1?`<div class="c3pt" role="group" aria-label="Partes do músculo"><button type="button" data-pt="-1" aria-pressed="${V.parte<0}">Inteiro</button>${m.pc.map((p,i)=>`<button type="button" data-pt="${i}" aria-pressed="${V.parte===i}">${p}</button>`).join('')}</div>`:''}
   ${m.t?`<p>${m.t}</p>`:`<dl><dt>Origem</dt><dd>${m.o}</dd><dt>Inserção</dt><dd>${m.i}</dd><dt>Função</dt><dd>${m.f}</dd></dl>`}
   <div class="c3ms"><h3>Na massagem</h3><p>${m.d||'Não é trabalhado diretamente na massagem.'}</p></div>
   <div class="c3ac"><button type="button" class="btn" data-so aria-pressed="${V.so}">${V.so?'Mostrar os outros':'Ver só este'}</button><button type="button" class="btn" data-esc>Esconder e ver embaixo</button></div>
   ${m.d&&g&&op.grupos[g]?`<a class="mmgo" href="#grupo-${g}">Ver as manobras de ${op.grupos[g].toLowerCase()} →</a>`:''}</div>`};
 const refaz=()=>{const b=el.querySelector('.c3o');if(b)b.remove();if(V.escond.size){const n=V.escond.size;const x=document.createElement('button');x.type='button';x.className='c3o';x.textContent=`Mostrar ${n} escondido${n>1?'s':''}`;x.onclick=()=>{V.escond.clear();aplica();refaz()};tela.append(x)}};
 const muda=()=>{meio.checked=V.camE!==V.camD;painel();refaz()};
 painel();
 pan.addEventListener('input',e=>{if(e.target.matches('input')){busca=e.target.value;pan.querySelector('.c3i').innerHTML=lista()}});
 pan.addEventListener('change',e=>{if(e.target.matches('select')&&V&&V.pronto)regiao(e.target.value)});
 pan.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!V||!V.pronto)return;
  if(b.dataset.id){escolhe(b.dataset.id);pan.querySelector('h2').focus({preventScroll:true});if(matchMedia('(max-width:900px)').matches)tela.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}
  else if('lista' in b.dataset)escolhe(null);
  else if(b.dataset.pt){const i=+b.dataset.pt;escolhe(V.sel.id,{parte:i,soParte:i>=0,fica:true});pan.querySelector(`[data-pt="${i}"]`).focus({preventScroll:true})}
  else if('so' in b.dataset){V.so=!V.so;aplica();muda();pan.querySelector('[data-so]').focus({preventScroll:true})}
  else if('esc' in b.dataset){V.escond.add(V.sel.id);escolhe(null)}});
 el.querySelector('.c3v').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!V||!V.pronto)return;
  if(b.dataset.v)vista(b.dataset.v);else if(b.dataset.z)zoom(+b.dataset.z);
  else if('r' in b.dataset){V.escond.clear();V.camE=V.camD=1;meio.checked=false;V.reg='';escolhe(null);vista('frente')}
  else if(b.dataset.c){V.camD=+b.dataset.c;if(!meio.checked)V.camE=V.camD;if(V.sel&&V.sel.cam<V.camD||V.so)V.sel=null,V.so=false;aplica();muda()}
  else if('ver' in b.dataset)pan.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
 meio.addEventListener('change',()=>{if(!V)return;V.camE=meio.checked?1:V.camD;if(meio.checked&&V.camD===1)V.camD=2;aplica();muda()});
 const comeca=()=>{V.tela=tela;V.dica=el.querySelector('.c3d');V.muda=muda;V.vivo=true;el.querySelector('.c3c').hidden=true;V.pronto=true;meio.checked=V.camE!==V.camD;tamanho();if(op.sel&&POR[op.sel]){V.camE=V.camD=1;escolhe(op.sel)}else{V.sel=null;V.so=false;aplica();muda()}};
 if(V&&V.pronto){tela.prepend(V.canvas);new ResizeObserver(tamanho).observe(tela);comeca();return}
 if(V){V.r.dispose();V=null}
 try{criar(tela)}catch(e){falha('Este navegador não conseguiu abrir o 3D. Você pode ver os músculos no <a href="#mapa">Mapa Muscular</a>.');return}
 V.dica=el.querySelector('.c3d');V.erro=()=>falha('O 3D parou. Recarregue a página para voltar.');
 const v=V,car=new T.GLTFLoader();car.setMeshoptDecoder(T.MeshoptDecoder);
 car.load(BASE+'modelo.glb?v='+op.versao,g=>{if(V!==v)return;monta(g);comeca()},p=>{const c=el.querySelector('.c3c');if(c&&p.total)c.textContent=`Carregando o boneco… ${Math.min(99,p.loaded/p.total*100|0)}%`},
  ()=>{V=null;falha(location.protocol==='file:'?'O boneco 3D só abre pelo site publicado ou por um servidor local (veja o README).':'Não foi possível carregar o boneco. Verifique a internet e recarregue a página.')});
}
function pausar(){if(V){V.vivo=false;V.muda=null;cancelAnimationFrame(V.pede);V.pede=0;V.anim=null}}
return{abrir,pausar,get v(){return V}}
})();
