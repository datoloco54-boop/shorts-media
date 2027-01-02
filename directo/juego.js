import * as T from 'three';
import {persona,lolo,cohete,DISFRAZ,une,caja,cil,bola,mat} from './munecos.js?v=16';
import {fiesta} from './fiesta.js';
import {creaPuerta} from './puerta.js?v=20';
import {creaDibuja} from './dibuja.js?v=20';
import {PLANETAS,espacio} from './planetas.js?v=16';
const $=i=>document.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- Ajustes que se pueden tocar
// 45 s para votar: el chat llega con unos 30 s de retraso. En directo se ignoran los 6 primeros, que son votos de la pregunta anterior.
const VOTAR=45, MAXIMO=40, AUSENTE=5;   // segundos de votación, muñecos a la vez, rondas sin escribir antes de irse
const SALE=28,ASIENTOS=8, SUBEN=.85;             // plazas del cohete y parte del público que Lolo deja subir
// Se puede quitar en la pantalla de inicio: con la casilla marcada, estos mensajes no salen (los demás salen tal cual)
const FEAS=/\b(put[ao]s?|hij[oa]s? ?de ?put\w*|hijoput\w*|maric[oó]n\w*|gilipoll\w*|cabron\w*|zorras?|subnormal\w*|sudaca\w*|negrat\w*|nazis?|hitler|viola(r|dor|cion)\w*|pollas?|follar\w*|pendej\w*|nigg\w*|fuck\w*|bitch\w*|porno?\w*|suicid\w*)\b|https?:|www\.|\.(com|net)\b|\d{9}/i;
let filtro=true,modo='cohete';const fea=t=>filtro&&FEAS.test(t);
// ---- Escena
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();const luces=fiesta(S,quieto);
const C=new T.PerspectiveCamera(38,9/16,.1,90);
S.add(new T.HemisphereLight('#fff2ff','#6f6bd8',1.75));
const sol=new T.DirectionalLight('#fff1d0',2.35);sol.position.set(-6,14,9);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
Object.assign(sol.shadow.camera,{left:-7,right:7,top:8,bottom:-8,far:40});sol.shadow.bias=-.0005;sol.shadow.normalBias=.03;S.add(sol);
const pon=(ps,x=0,y=0,z=0)=>{const m=new T.Mesh(une(ps),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;S.add(m);return m};
// piscina
const ag=new T.PlaneGeometry(40,40,60,60).rotateX(-Math.PI/2),agua=new T.Mesh(ag,new T.MeshStandardMaterial({color:'#12c4e8',roughness:.18,metalness:.1,flatShading:true}));
agua.position.y=-1.9;agua.receiveShadow=true;S.add(agua);
const patos=[[-2.6,3.6],[2.4,4.3],[.4,5.6],[-3.4,-1]].map(([x,z],i)=>{const g=pon([[bola(.34),'#ffd21f',0,.12,0,0,0,0,1.1,.75,1.3],[bola(.23),'#ffd21f',0,.52,.2],[caja(.2,.07,.16,.03),'#ff7a1a',0,.48,.44],[bola(.04),'#111',-.1,.58,.38],[bola(.04),'#111',.1,.58,.38]],x,-1.8,z);g.rotation.y=i*1.4;return g});
const nubes=[];for(let i=0;i<7;i++){const x=-9+i*3.1;nubes.push(pon([[bola(1),'#ffffff'],[bola(.75),'#ffffff',1,-.15,0],[bola(.7),'#ffffff',-1,-.2,0]],x,5.5+(i*37%5)*.9,-17-(i%3)*2))}
// plató
pon([[caja(7,.3,1.5,.1),'#ffcf1f',0,-.15,0],[cil(.16,.16,3),'#ffffff',-3,-1.6,0],[cil(.16,.16,3),'#ffffff',3,-1.6,0]],0,.35,-2.75);
pon([[cil(1.25,1.4,2.4,36),'#7c4fdc',0,-1.2,0],[cil(1.32,1.32,.16,36),'#ffffff',0,-.05,0]],0,.6,-4.7);
pon([[new T.TorusGeometry(2.9,.22,12,40,Math.PI),'#ff4d6d'],[new T.TorusGeometry(2.45,.22,12,40,Math.PI),'#ffcf1f'],[new T.TorusGeometry(2,.22,12,40,Math.PI),'#22c3ff']],0,.5,-6);
const plat=[1,0].map(v=>{const g=new T.Group(),c=v?'#18b558':'#ef2f45',cl=v?'#3fdc80':'#ff6275',ps=[[caja(3.25,.34,3.25,.12),c,0,-.17,0]];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)ps.push([caja(.76,.02,.76,.01),cl,-1.14+i*.76,.004,-1.14+j*.76]);
  const m=new T.Mesh(une(ps),mat);m.receiveShadow=m.castShadow=true;m.position.z=1.6;g.add(m);g.position.set(v?-1.75:1.75,0,-1.6);S.add(g);
  g.poste=pon([[cil(.2,.2,2.2),'#ffffff']],v?-1.75:1.75,-1.45,-1.45);return g});
const PL={1:plat[0],0:plat[1]};
// escenario del cohete: una trampilla en el centro y el cohete a la derecha
const TX=-1.2,CX=2.2;{const g=new T.Group(),ps=[[caja(2.7,.34,2.7,.12),'#ff8a1f',0,-.17,0]];for(let i=0;i<6;i++)ps.push([caja(.24,.02,3.1,.01),'#ffcf1f',-1.1+i*.44,.004,0,0,.0]);
  ps.push([cil(.75,.75,.03,36),'#ffffff',0,.012,0]);const m=new T.Mesh(une(ps.map((q,i)=>i&&i<7?[caja(.22,.02,2.66,.01),'#ffcf1f',-1.1+(i-1)*.44,.004,0]:q)),mat);m.receiveShadow=m.castShadow=true;m.position.z=1.35;g.add(m);g.position.set(TX,0,-1.35);S.add(g);g.poste=pon([[cil(.2,.2,2.2),'#ffffff']],TX,-1.45,-1.2);PL[2]=g}
const base0=pon([[cil(1.35,1.5,.3,36),'#5b6178',0,-.15,0],[cil(1.36,1.36,.08,36),'#ffcf1f',0,-.04,0],[cil(.3,.3,2.2),'#ffffff',0,-1.3,0]],CX,0,.1),K=cohete();K.position.set(CX,0,.1);S.add(K);
// hucha de cristal: el nivel de monedas sube por dentro
const HX=-2.05,HU=new T.Group();R.localClippingEnabled=true;const corte=new T.Plane(new T.Vector3(0,-1,0),0),oro=new T.MeshStandardMaterial({color:'#ffc000',roughness:.35,emissive:'#c98200',emissiveIntensity:.55,clippingPlanes:[corte],side:T.DoubleSide});
const cristal=new T.Mesh(new T.SphereGeometry(1.35,48,32),new T.MeshStandardMaterial({color:'#ff5fa8',transparent:true,opacity:.3,roughness:.12,depthWrite:false})),relleno=new T.Mesh(new T.SphereGeometry(1.24,48,32),oro),tapa=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:'#ffd84d',roughness:.35,emissive:'#c98200',emissiveIntensity:.5}));
{const p='#ff6fae',o='#e0508f',ps=[[cil(.42,.46,.34,28).rotateX(Math.PI/2),p,0,-.05,1.36],[bola(.09),o,-.15,-.03,1.53,0,0,0,1,1.4,.5],[bola(.09),o,.15,-.03,1.53,0,0,0,1,1.4,.5],[caja(.62,.07,.2,.03),'#7a2350',0,1.35,0]];for(const q of[-1,1])ps.push([bola(.2),'#ffffff',q*.48,.46,1.12,0,0,0,1,1.2,.5],[bola(.11),'#1b1020',q*.47,.45,1.22,0,0,0,1,1.2,.5],[new T.ConeGeometry(.3,.5,4),p,q*.72,1.2,.35,.3,0,-q*.45],[cil(.24,.27,.6),p,q*.62,-1.25,.6],[cil(.24,.27,.6),p,q*.62,-1.25,-.6]);
  const m=new T.Mesh(une(ps),mat);m.castShadow=true;cristal.castShadow=true;cristal.renderOrder=2;HU.add(m,relleno,tapa,cristal);HU.position.set(1.25,1.55,.2);S.add(HU)}
let lleno=0,llenoV=0,bota=0;
function decorado(){const c=modo=='cohete',h=modo=='hucha',q=modo=='puerta';for(const o of[PL[2],PL[2].poste,base0])o.visible=c||h||q;K.visible=c;HU.visible=h;PL[2].position.x=PL[2].poste.position.x=h?HX:TX;PL[2].scale.setScalar(h?.86:1);base0.position.x=h?1.25:CX;base0.scale.set(h?1.25:1,1,h?1.25:1);for(const v of[0,1])PL[v].visible=PL[v].poste.visible=modo=='dato'}decorado();
const L=lolo();L.scale.setScalar(1.3);L.position.set(0,.65,-4.6);S.add(L);
// salpicaduras y confeti
const NP=700,part=new T.InstancedMesh(new T.BoxGeometry(.11,.11,.11),new T.MeshStandardMaterial({roughness:.6}),NP),P=[],M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),W=new T.Vector3();
part.frustumCulled=false;S.add(part);for(let i=0;i<NP;i++){P.push({t:0});part.setColorAt(i,new T.Color('#fff'))}
let ip=0;function suelta(x,y,z,n,f,cs,vy,g=11){for(let k=0;k<n;k++){const p=P[ip=(ip+1)%NP];Object.assign(p,{x,y,z,vx:(Math.random()-.5)*f,vy:vy*(.5+Math.random()*.6),vz:(Math.random()-.5)*f,t:1.6,g,r:Math.random()*6});part.setColorAt(ip,new T.Color(cs[k%cs.length]))}part.instanceColor.needsUpdate=true}
const YE=200,ESP=espacio(S,YE);let enEsp=0;
const FIESTA=['#ffcf1f','#ff4d6d','#22c3ff','#3fdc80','#ffffff'];
// fuegos artificiales: bolas de color que se abren despacio detrás del escenario, sin fogonazo
function fuegos(n){for(let i=0;i<n;i++)setTimeout(()=>{const x=(Math.random()<.5?-1:1)*(1.5+Math.random()*3),y=3.6+Math.random()*2.6,c=FIESTA[i%4],a=FIESTA[(i+1)%4];for(let k=0;k<46;k++){const u=Math.random()*2-1,f=Math.random()*6.283,s=Math.sqrt(1-u*u),v=3.4+Math.random()*.8,p=P[ip=(ip+1)%NP];Object.assign(p,{x,y,z:-7,vx:s*Math.cos(f)*v,vy:u*v+1,vz:s*Math.sin(f)*v,t:1.6,g:2.2,r:Math.random()*6});part.setColorAt(ip,new T.Color(k%3?c:a))}part.instanceColor.needsUpdate=true;if(ac){nota(180,0,.35,.1,'sine',55);for(let j=0;j<5;j++)nota(900+Math.random()*900,.12+j*.06,.08,.02)}},i*480)}
// ---- Energía: la suben los comentarios del público (nunca la pandilla). Al llenarse hay fiesta y todo el que escribe sube.
const PIDE=[5,7,9,12,15,20];let nivelF=1,energia=0,finF=0,avisaF=0;const enFiesta=()=>performance.now()<finF;
function pintaE(){const e=$('energia'),f=enFiesta();e.classList.toggle('llena',f);e.firstChild.style.transform=`scaleX(${f?1:energia/PIDE[Math.min(nivelF,PIDE.length)-1]})`;const q=PIDE[Math.min(nivelF,PIDE.length)-1]-energia;e.lastChild.textContent=f?modo=='dibuja'?'¡FIESTA! Cada acierto vale doble':'¡FIESTA! Escribe y subes seguro':`Fiesta ${nivelF}: ${q==1?'falta 1 comentario':`faltan ${q} comentarios`}`}
function suma(){if(enFiesta())return;if(++energia>=PIDE[Math.min(nivelF,PIDE.length)-1]){energia=0;nivelF++;finF=performance.now()+20000;avisaF=1;gesto=1;fuegos(7);[523,659,784,1047,1319].forEach((f,i)=>nota(f,i*.1,.25,.1));setTimeout(pintaE,20100)}pintaE()}
// ---- Sonido
let ac,an,volMusica,fuente;const buf={},nivel=new Uint8Array(256);
// Carga: lo que escriba cualquiera y no tenga disfraz cae al escenario en una caja con sus palabras y sube con él
const cargas=[];function carga3(t){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#d99a4e';x.fillRect(0,0,256,256);x.fillStyle='#b97a34';for(const y of[62,128,194])x.fillRect(0,y,256,5);x.strokeStyle='#8a5520';x.lineWidth=20;x.strokeRect(10,10,236,236);x.fillStyle='#fff6df';x.fillRect(22,72,212,112);
  const p=t.split(/\s+/),l=[''];for(const q of p){if((l.at(-1)+' '+q).trim().length>12&&l.at(-1))l.push('');l[l.length-1]=(l.at(-1)+' '+q).trim()}const v=l.slice(0,3);if(l.length>3)v[2]=v[2].slice(0,11)+'…';x.fillStyle='#1c1446';x.textAlign='center';x.textBaseline='middle';const a=v.length==1?64:v.length==2?44:32;x.font=`${a}px Lilita,sans-serif`;v.forEach((q,i)=>x.fillText(q,128,130+(i-(v.length-1)/2)*a*1.02,200));
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;const o=new T.Mesh(caja(1.15,1.15,1.15,.06),new T.MeshStandardMaterial({map:m,roughness:.7}));{const u=o.geometry.attributes.uv,g=o.geometry.attributes.position,n=o.geometry.attributes.normal;for(let i=0;i<u.count;i++)u.setXY(i,Math.abs(n.getX(i))>.7?.5-Math.sign(n.getX(i))*g.getZ(i)/1.15:.5+g.getX(i)/1.15,Math.abs(n.getY(i))>.7?.5-g.getZ(i)/1.15:.5+g.getY(i)/1.15)}
  o.castShadow=true;S.add(o);const z={o,a:[TX+.75,7,.75],b:[TX+.75,.6,.75],k:0,d:.45,cae:1};cargas.push(z);o.position.set(...z.a);return z}
function sueltaCarga(z){z.a=z.o.position.toArray();z.b=[CX,2.6,.1];z.k=0;z.d=.8;z.fin=1;z.cae=0}
function mueveCargas(dt){for(let i=cargas.length;i--;){const z=cargas[i];if(z.k>=1)continue;z.k=Math.min(1,z.k+dt/z.d);const k=z.cae?z.k*z.k:z.k;z.o.position.set(z.a[0]+(z.b[0]-z.a[0])*k,z.a[1]+(z.b[1]-z.a[1])*k+(z.cae?0:Math.sin(k*Math.PI)*1.8),z.a[2]+(z.b[2]-z.a[2])*k);z.o.rotation.set(0,z.cae?(1-k)*3:k*5,0);if(z.fin)z.o.scale.setScalar(1-k*.75);if(z.k>=1){if(z.cae){nota(120,0,.25,.16,'sine',50);suelta(z.b[0],.2,z.b[2],14,4,['#ffe9c4','#d99a4e'],3)}else{S.remove(z.o);z.o.material.map.dispose();z.o.material.dispose();z.o.geometry.dispose();cargas.splice(i,1)}}}}
let voces,voces2;   // voces.json: cada frase en MP3, en base64
async function carga(id){if(!buf[id])buf[id]=(voces??=fetch(modo=='puerta'?'voces_puerta.json?v=20':modo=='dibuja'?'voces_dibuja.json?v=20':'voces.json?v=16').then(r=>r.json())).then(async v=>v[id]?v:await(voces2??=fetch('voces_dato.json?v=15').then(r=>r.json()))).then(v=>ac.decodeAudioData(Uint8Array.from(atob(v[id]),c=>c.charCodeAt(0)).buffer)).catch(()=>{buf[id]=null});return buf[id]}
async function di(id,tono=1){const b=await carga(id);try{fuente?.stop()}catch{}if(!b)return 2.5;fuente=ac.createBufferSource();fuente.buffer=b;fuente.playbackRate.value=tono;fuente.connect(an);fuente.start();return b.duration}
function nota(f,t=0,d=.12,g=.12,tipo='triangle',f2=f){const o=ac.createOscillator(),a=ac.createGain(),t0=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(f2,t0+d);a.gain.setValueAtTime(g,t0);a.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(a).connect(ac.destination);o.start(t0);o.stop(t0+d)}
function chof(){const n=ac.sampleRate*.35,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=1400;g.gain.value=.22;s.connect(f).connect(g).connect(ac.destination);s.start()}
let paso=0,bombo=0;function base(){if(ac.state!='running'||document.hidden)return;if(paso%4==0){bombo=performance.now();nota(130,0,.16,.2,'sine',42)}if(paso%4==2)nota(6200,0,.035,.012,'square');if(enFiesta()&&paso%2)nota([784,988,1175,988][(paso>>1)%4],0,.11,.018,'square');const e=[0,4,7,12,9,7,4,2][paso%8],r=[196,220,165,175][(paso>>3)%4];nota(r*2**(e/12),0,.18,.022);if(paso%2==0)nota(r/2,0,.22,.05,'sine');paso++}
// ---- Público
const G=new Map();let ronda=0,fase='espera',fin=0,dura=1,act=null,cola=[];
const limpia=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const nombre=n=>{n=String(n).replace(/[\p{C}<>]/gu,'').trim().slice(0,14);return !n||fea(limpia(n))?'Invitado':n};
function rotulo(txt,color='#fff',sub=''){const c=document.createElement('canvas');c.width=320;c.height=72;const x=c.getContext('2d');x.font='44px Lilita,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=11;x.lineJoin='round';x.strokeStyle='#1c1446';if(sub){x.fillStyle=color;x.beginPath();x.roundRect(20,0,280,72,20);x.fill();x.fillStyle='#1c1446';x.font='38px Lilita,sans-serif';x.fillText(txt,160,25,260);x.font='22px Lilita,sans-serif';x.fillText(sub,160,56,260)}else{x.strokeText(txt,160,36,300);x.fillStyle='#fff';x.fillText(txt,160,36,300)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.renderOrder=5;s.scale.set(1.24,.28,1);return s}
function viste(g,d){const v=g.m;g.dis=d;g.m=persona(g.sem,d);if(v){g.m.position.copy(v.position);tira(v)}else g.m.position.set((Math.random()-.5)*5,-2,-4);S.add(g.m)}
function tira(m){S.remove(m);m.traverse(o=>o.geometry?.dispose())}
function fuera(id){const g=G.get(id);quita(g);tira(g.m);S.remove(g.r);g.r.material.map.dispose();g.r.material.dispose();G.delete(id)}
function salta(g,x,y,z,t=.55){g.a=[g.m.position.x,g.m.position.y,g.m.position.z];g.b=[x,y,z];g.k=0;g.d=t}
function coloca(){if(modo!='dato')return cola2();for(const v of[1,0,null]){const l=[...G.values()].filter(g=>g.v===v&&!g.cae),n=l.length;if(!n)continue;
  const col=v===null?Math.max(7,Math.ceil(n/2)):Math.max(2,Math.ceil(Math.sqrt(n))),an=v===null?6.4:2.9,sep=Math.min(v===null?.95:1.15,an/col),filas=Math.ceil(n/col),sz=v===null?.6:Math.min(1,2.8/filas);
  l.forEach((g,i)=>{const f=Math.floor(i/col),enf=Math.min(col,n-f*col),x=(v===null?0:v?-1.75:1.75)+(i%col-(enf-1)/2)*sep,z=(v===null?-2.75:0)+(f-(filas-1)/2)*sz,y=v===null?.35:0;
    g.e=Math.min(1,sep/.78);if(!g.b||Math.hypot(g.b[0]-x,g.b[1]-y,g.b[2]-z)>.02)salta(g,x,y,z)})}
  $('v1').lastChild.textContent=cuenta(1);$('v0').lastChild.textContent=cuenta(0)}
function cola2(){if(modo=='dibuja'||modo=='puerta')return;const l=[...G.values()].filter(g=>g.v===null&&!g.cae).sort((a,b)=>a.orden-b.orden),col=7,sep=.68;
  l.forEach((g,i)=>{const f=Math.floor(i/col),x=.75-(i%col)*sep,z=-2.35-f*.5,y=.35;g.e=.86;if(!g.b||Math.hypot(g.b[0]-x,g.b[1]-y,g.b[2]-z)>.02)salta(g,x,y,z,.4)})}
// ---- Quien escribe se queda en juego: tras su turno, el muñeco espera en un flotador con su nombre y sube de rango cada vez que vuelve.
const RANGOS=['Grumete','Cadete','Piloto','Capitán','Comandante','Leyenda'],NV=new Map(),FLOTA=360000;const rango=n=>RANGOS[Math.min(n,RANGOS.length)-1];
function renombra(g){S.remove(g.r);g.r.material.map.dispose();g.r.material.dispose();const n=NV.get(g.id)||0;g.r=rotulo(n?`${g.n} ★${n}`:g.n,n>2?'#ffe27a':'#fff');S.add(g.r)}
function asciende(g){NV.set(g.id,(NV.get(g.id)||0)+1);renombra(g);tablaN()}
function tablaN(){const l=[...G.values()].filter(g=>NV.get(g.id)>0).sort((a,b)=>NV.get(b.id)-NV.get(a.id)).slice(0,3);$('top').hidden=modo=='dato'||!l.length;$('top').replaceChildren(...l.map(g=>{const p=document.createElement('p'),b=document.createElement('b');b.textContent=g.n;p.append(b,` ${rango(NV.get(g.id))} ★${NV.get(g.id)}`);return p}))}
function aFlota(g,t=.9){const l=[...G.values()].filter(x=>x.v=='flota'),ya=new Set(l.map(x=>x.sitio));if(l.length>=8){const v=l.sort((a,b)=>a.visto-b.visto)[0];ya.delete(v.sitio);fuera(v.id)}let i=0;while(ya.has(i))i++;
  Object.assign(g,{v:'flota',sitio:i,cae:0,dentro:0,feliz:0,e:.92});const m=g.m;m.rotation.set(0,0,0);if(!g.fl||g.fl.parent!==m){g.fl=new T.Mesh(FL[i%FL.length],mat);m.add(g.fl)}if(m.position.y<-1.8)m.position.y=-2.6;const fila=Math.min(2,i>>2);salta(g,[-.62,.62,-1.86,1.86][i%4]*[1,.93,.86][fila],-2.05,(modo=='hucha'?3.2:modo=='puerta'?5.35:3.95)+fila*1.25,t)}
const FL=[['#ff4d6d','#ffffff'],['#ffcf1f','#ff7a1a'],['#22c3ff','#ffffff']].map(([a,b])=>une([[new T.TorusGeometry(.42,.15,10,28).rotateX(Math.PI/2),a,0,.55,0],...[0,1.57,3.14,4.71].map(q=>[bola(.165,10,8),b,.42*Math.cos(q),.55,.42*Math.sin(q)])]));
// ---- Destino: gana el planeta que más gente haya escrito desde el último viaje
const pide1=new Map();let turnoP=0;function destino(){const n={};for(const p of pide1.values())n[p.id]=(n[p.id]||0)+1;return PLANETAS.filter(p=>n[p.id]).sort((a,b)=>n[b.id]-n[a.id])[0]||PLANETAS[[2,1,3,0,5,4,6,7,8][turnoP%9]]}
// ---- Respuestas de Lolo a lo que escriben. si:1 sube, si:0 al agua. El texto y la voz están en cohete.json
const RESP=[['r_sin',/sin cebolla|sin tortilla/,0],['r_con',/con cebolla/,1],['r_playa',/\bplaya/,0],['r_monte',/montan/,1],['r_perros',/perr/,1],['r_gatos',/\bgat[oa]s/,1],['r_mojar',/moja|nadar|\bagua\b/,0],['r_madre',/\b(mama|madre|padre|papa|suegra)\b/,1],['r_yo',/^(yo|me|a mi)([\s!.,]+(yo|me|a mi))*[\s!.]*$/,1],['r_wow',/\b(wow|guau|uala|hala|increible)\b/,1],
  ['r_tierra',/\b(madrid|barcelona|valencia|sevilla|malaga|bilbao|zaragoza|murcia|ceuta|melilla|canarias|galicia|mexico|colombia|bogota|argentina|buenos aires|peru|lima|chile|santiago|ecuador|quito|venezuela|caracas|bolivia|uruguay|paraguay|guatemala|honduras|el salvador|nicaragua|costa rica|panama|cuba|dominicana|puerto rico|espana|usa)\b/,1],['r_ingles',/\b(the|please|thanks|thank|you|go|hello|let me|want)\b/,1],['r_hola',/\b(hola+|buenas|hey|ey|holi)\b/,1],['r_risa',/^(ja|je|ji|ha|jaj|jj|x+d)[jaehix\s!d]*$/,0],['r_duda',/\?\s*$/,0],['r_emoji',/^[^a-z0-9]+$/,1],['r_cosa',/^(un|una|mi|mis|el|la|los|las) \w+/,1]];
// ---- La pandilla de Lolo: personajes del programa, no público. Bailan a su lado, llevan otro rótulo y no cuentan ni votan.
const PANDI=[['Croqueta','croqueta',-3,.2,-4.5],['Robi','robot',-2.05,.5,-5],['Gata Lía','gato',2.25,.5,-5]].map(([n,d,x,y,z],i)=>{pon([[cil(.5,.55,2.6,28),['#ff4d6d','#22c3ff','#3fdc80'][i],0,-1.3,0],[cil(.54,.54,.1,28),'#ffffff',0,-.05,0]],x,y,z);
  return{id:'pandi'+i,n,sem:i*3+2,v:'pandi',racha:0,e:.95,u:0,orden:0,casa:[x,y,z],d0:d}});
function sacaPandi(){for(const g of PANDI){g.r=rotulo(g.n,'#ffcf1f','PANDILLA DE LOLO');S.add(g.r);viste(g,g.d0);G.set(g.id,g);salta(g,...g.casa,.9)}}
function aCasa(g){if(g.dis!=g.d0)viste(g,g.d0);Object.assign(g,{v:'pandi',cae:0,e:.95,feliz:0});g.m.rotation.set(0,0,0);if(g.m.position.y<-1)g.m.position.set(...g.casa).setY(-2);salta(g,...g.casa,.7)}
const cuenta=v=>{const n=[...G.values()].filter(g=>g.v===v).length;return n==1?'1 voto':n+' votos'};
let sucio=false;
let orden=0;
let DJ=null,barraT=null;
function comentario({id,nombre:n,texto,hora}){
  const crudo=String(texto||'').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,' ').trim().slice(0,200),t=limpia(crudo);if(!crudo||fea(t))return;id=String(id||n);n=nombre(n);
  let g=G.get(id);
  if(!g){if(G.size>=MAXIMO+3){const v=[...G].filter(a=>a[1].v===null).sort((a,b)=>a[1].u-b[1].u)[0];if(modo!='dato'||!v||v[1].u>=ronda)return;fuera(v[0])}
    let sem=0;for(const c of id)sem=(sem*31+c.charCodeAt(0))%9973;g={id,n,sem,v:null,racha:0,r:rotulo(n),e:1,orden:orden++};S.add(g.r);if(NV.get(id))renombra(g);viste(g);G.set(id,g);sucio=true;nota(520,0,.1,.05,'sine',880)}
  g.visto=ultHab=performance.now();if(g.v==='flota'&&modo!='dibuja'&&modo!='puerta'){g.v=null;g.orden=orden++;if(g.fl){g.m.remove(g.fl);g.fl=null}sucio=true}
  g.u=ronda;g.texto=crudo;if(modo!='hucha'&&modo!='puerta')suma();suelta(g.m.position.x,Math.max(.6,g.m.position.y+1.4),g.m.position.z,10,3.4,FIESTA,4);
  const d=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t));
  if(modo=='dibuja'||modo=='puerta')return DJ?.mensaje(g,crudo,t,hora);
  if(modo=='hucha'){g.num=numero(t);if(g.v!=='turno'&&!g.cae)globo(g,crudo);return}
  if(modo=='cohete'){const q=g.cola||=[];const p=PLANETAS.find(p=>p.re.test(t));if(p)pide1.set(id,p);q.push({texto:crudo,cosa:d,pl:p,resp:RESP.find(x=>x[1].test(t))});if(q.length>6)q.shift();(g.dichos||=new Set).add(t);if(g.v!=='turno'&&!g.cae)globo(g,crudo);linea(n,crudo);return}
  const voto=/^(1+|v|verdad(ero)?|dato|es (un )?dato|true)(?!\S)/.test(t)?1:/^(2+|m|mentira|falso|es mentira|false)(?!\S)/.test(t)?0:null;
  if(voto!==null&&fase=='vota'&&!(OBS&&fin-performance.now()>(VOTAR-6)*1000)&&g.v!==voto){g.v=voto;sucio=true;nota(voto?660:440,0,.08,.05)}
  if(d&&!g.cae)muta(g,d);
  if(!/^[12]+$/.test(t)&&!g.cae)globo(g,crudo);linea(n,crudo);
}
function muta(g,d){if(d==g.dis)return;viste(g,d);const p=g.m.position;suelta(p.x,p.y+1,p.z,16,4,FIESTA,4);[600,800,1100].forEach((f,i)=>nota(f,i*.06,.1,.07))}
// Globos con el comentario tal cual. Pocos a la vez y sin taparse, para que se puedan leer
const globos=[];
function globo(g,t,s=6){quita(g);const d=document.createElement('div');d.className='globo';d.textContent=t;$('globos').append(d);g.g=d;g.gf=performance.now()+s*1000;globos.push(g);while(globos.length>(modo=='dato'?3:2))quita(globos[0])}
function quita(g){g.g?.remove();g.g=null;const i=globos.indexOf(g);if(i>=0)globos.splice(i,1)}
function mueveGlobos(now){const ya=[];const b=$('marco').clientWidth,h=$('marco').clientHeight;for(const g of[...globos]){if(now>g.gf||!G.has(g.id)){quita(g);continue}const p=g.r.position;V.set(p.x,p.y+.2,p.z).project(C);const w=g.g.offsetWidth/2+6,a=g.g.offsetHeight,x=Math.max(w,Math.min(b-w,(V.x+1)/2*b));let y=(1-V.y)/2*h;for(const q of ya)if(Math.abs(q.x-x)<q.w+w&&y>q.y-q.a&&y-a<q.y)y=q.y-q.a-5;if((modo=='dibuja'||modo=='puerta')&&(g.v=='flota'||g.v=='cola')&&g.k>=1&&y-a<b*1.31){if(ya.length&&globos.length>1&&y<(1-V.y)/2*h-2){quita(g);continue}y=b*1.31+a}ya.push({x,y,w,a});g.g.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`}}
function linea(n,t){const p=document.createElement('p'),b=document.createElement('b');b.textContent=n+' ';p.append(b,t);$('feed').append(p);while($('feed').children.length>3)$('feed').firstChild.remove()}
// ---- Rondas
// Cartel que enseña palabras que hacen algo. Se va turnando para que siempre haya una idea fácil de escribir.
const PRUEBA=['Júpiter','pizza','Saturno','pirata','gato','robot','tortilla','fantasma','Marte','rey','marciano','cactus','astronauta','bruja','payaso','regalo'];
const PIDO=[['taco','Escríbelo y lo eres'],['Saturno','Escríbelo y vamos'],['perro','Escríbelo y lo eres'],['hola','Escríbelo y subes'],['dinosaurio','Escríbelo y lo eres'],['Marte','Escríbelo y vamos'],['superhéroe','Escríbelo y lo eres'],['lo que sea','Escribe en el chat']];
const PIDOD=[['¿qué es?','Escríbelo en el chat'],['«pista»','¿No lo ves? Escribe'],['¿qué es?','Escríbelo en el chat'],['«azul»','Cambia el color'],['¿qué es?','Escríbelo en el chat'],['«comida»','Elige el siguiente']];
function invita(){const e=$('invita');let i=0;const pon=()=>{if(modo=='dibuja')[e.lastChild.textContent,e.firstChild.textContent]=PIDOD[i++%PIDOD.length];else e.lastChild.textContent=modo=='hucha'?`del 1 al ${HMAX}`:`«${PIDO[i++%PIDO.length][0]}»`;if(modo=='cohete')e.firstChild.textContent=PIDO[(i-1)%PIDO.length][1];e.classList.remove('sale');void e.offsetWidth;e.classList.add('sale')};pon();setInterval(pon,5000)}
const espera=s=>new Promise(r=>setTimeout(r,s*1000));
function pinta(c,s,f){$('panel').className='capa '+c;$('sobre').textContent=s;$('frase').textContent=f;$('frase').style.fontSize=f.length>130?'4.3cqw':f.length>70?'5.2cqw':''}
function tabla(){$('rachas').replaceChildren(...[...G.values()].filter(g=>g.racha>1).sort((a,b)=>b.racha-a.racha).slice(0,3).map(g=>{const s=document.createElement('span');s.textContent=`${g.n}: ${g.racha} seguidas`;return s}))}
function baraja(a){a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a}
async function partida(datos){
  pinta('','Escribe en el chat','1 si es un dato, 2 si es mentira');gesto=1;await espera(await di('hola')+.3);
  for(;;){
    if(!cola.length){let ya=[];try{ya=JSON.parse(guarda('dl_dichas')||'[]')}catch{}cola=baraja(datos.filter(d=>!ya.includes(d.id)));if(!cola.length){guarda('dl_dichas','');cola=baraja(datos)}}
    act=cola.pop();try{guarda('dl_dichas',JSON.stringify([...JSON.parse(guarda('dl_dichas')||'[]'),act.id]))}catch{}ronda++;carga(act.id+'_r');
    for(const[id,g]of[...G]){if(g.casa)continue;if(ronda-g.u>AUSENTE)fuera(id);else{g.v=null;if(g.cae){g.cae=0;g.b=null;g.m.rotation.set(0,0,0);g.m.position.set((Math.random()-.5)*5,-1.9,-4)}}}
    fase='vota';$('tiempo').hidden=false;fin=performance.now()+VOTAR*1000;coloca();pinta('vota','ESCRIBE 1 O 2 EN EL CHAT',act.t);
    const h=await di(act.id+'_p');
    if(ronda%4==2&&h<9){await espera(h+.6);di('disfraz')}
    let u=6,dicho=0,mitad=0;while(performance.now()<fin){await espera(.1);const queda=(fin-performance.now())/1000;if(!mitad&&queda<24){mitad=1;gesto=1;di('d_mitad'+ronda%3)}if(!dicho&&queda<11&&queda>6&&![...G.values()].some(g=>g.v!==null)){dicho=1;gesto=1;$('sobre').textContent='¿NADIE SE ATREVE? ESCRIBE 1 O 2';di('d_vota'+ronda%3)}const q=Math.ceil((fin-performance.now())/1000);if(q<u&&q>0&&q<6){u=q;nota(700,0,.09,.12,'square')}}
    fase='tension';$('panel').classList.remove('vota');$('sobre').textContent='¡Tiempo!';await espera(await di('tiempo')+.7);
    for(let i=0;i<7;i++)nota(110+i*9,i*.14,.1,.16,'sawtooth');temblor=1.1;await espera(1.1);
    fase='revela';$('tiempo').hidden=true;const mal=act.v?0:1;abre=mal;
    pinta(act.v?'si':'no',act.v?'¡Es un dato!':'¡Es mentira!',act.e);
    let caen=0;for(const g of G.values()){if(g.v===mal){g.cae=1;g.vy=0;g.racha=0;g.k=1;g.giro=(Math.random()-.5)*7;caen++}else if(g.v===act.v){g.racha++;g.feliz=1}}
    const bien=[...G.values()].some(g=>g.v===act.v);
    if(bien){fuegos(2);suelta(act.v?-1.75:1.75,1.5,0,70,6,FIESTA,7);[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.2,.12))}else if(caen)nota(300,0,.6,.14,'sawtooth',70);
    gesto=1;tabla();await espera(Math.max(4.5,await di(act.id+'_r')+1.6));
    abre=null;for(const g of G.values())g.feliz=0;await espera(.5);
  }}
// ---- El cohete de Lolo: el público escribe lo que quiere y Lolo decide
let rumbo=null;const VOZ={};async function vuelo(J){
  const uno=a=>{const k=Math.floor(Math.random()*J[a].length);return VOZ[a]===k?(VOZ[a]=(k+1)%J[a].length):(VOZ[a]=k)};let ya=0,nViaje=0,ult=null,nOtra=0,bordo=[],no=0,quieto0=performance.now(),seguro=0,turnos=0,ideas=[];
  const toca=g=>!g.cae&&(g.v===null||(g.v=='bordo'&&performance.now()<sale-4000||g.v=='flota')&&g.cola?.length),hay=()=>[...G.values()].some(toca),pausa=async s=>{const f=performance.now()+s*1000;while(performance.now()<f&&!hay())await espera(.1)};
  // quien vuelve a escribir sale del cohete o del agua para su siguiente turno
  const despierta=()=>{for(const g of G.values())if(g.v!==null&&!g.casa&&toca(g)&&!(g.v=='bordo'&&performance.now()>sale-4000)){const i=bordo.indexOf(g);if(i>=0){bordo.splice(i,1);g.dentro=0}if(g.fl){g.m.remove(g.fl);g.fl=null}g.v=null;g.orden=orden++;sucio=true}};
  let sale=performance.now()+SALE*1000,volando=0;const funde=async v=>{$('fundido').classList.toggle('si',v);await espera(.5)};
  const despega=async()=>{const lleno=bordo.length>=ASIENTOS,solo=!bordo.length,iv=nViaje++%3,gata=PANDI[2-iv],p=destino();volando=1;pide1.clear();rumbo=p;carga('v_'+p.id);
      if(solo){salta(gata,CX,1.6,.1,.8);gata.v='demo';pinta('anima','Nadie a bordo',`${['La gata Lía','Robi','Croqueta'][iv]} se va a ${p.n}`)}else pinta('cambia',`¡Rumbo a ${p.n}!`,bordo.length>2?`${bordo[0].n} y ${bordo.length-1} más`:bordo.map(x=>x.n).join(' y '));
      temblor=2.6;const s=await di(solo?'c_vacio'+(iv||''):lleno?'c_lleno':'c_pocos');await espera(solo?Math.max(1,s*.7):s);if(solo)gata.dentro=1;
      temblor=1.5;sube=1;for(let i=0;i<14;i++)nota(70+i*14,i*.16,.25,.14,'sawtooth');await espera(2.1);await funde(true);
      const van=(solo?[gata]:bordo).filter(x=>G.get(x.id)===x),ancho=Math.min(4.4,(van.length-1)*1.4);sube=0;enEsp=1;ESP.entra(p);
      van.forEach((x,i)=>{x.dentro=0;x.v='viaje';x.feliz=1;x.e=van.length>4?.85:1.1;const c=[-ancho/2+(van.length>1?i*ancho/(van.length-1):0)+(van.length<3?.9:0),YE-2+(i%2)*.9,1.2];x.m.position.set(c[0],c[1]-6,c[2]);salta(x,...c,1.1)});
      pinta('si',`¡Hemos llegado a ${p.n}!`,p.d);await funde(false);const v=await di('v_'+p.id);for(let i=0;i<5;i++)setTimeout(()=>{if(enEsp)for(let k=0;k<3;k++)suelta((Math.random()-.5)*7,YE+5+Math.random()*3,-2,7,1.2,['#ffffff','#ffe27a','#9be7ff'],-3,1)},i*1100);const fv=performance.now()+Math.max(5,v+.7)*1000;while(performance.now()<fv){const x=van.find(x=>x.cola?.some(c=>c.cosa&&c.cosa!=x.dis));if(!x){await espera(.15);continue}
        const c=x.cola.find(c=>c.cosa&&c.cosa!=x.dis);x.cola.splice(x.cola.indexOf(c),1);muta(x,c.cosa);x.e=1.1;asciende(x);pinta('cambia',`${x.n}, ¡ahora eres ${J.cosas[c.cosa]}!`,c.texto);await espera(Math.max(2,await di('t_'+c.cosa)+.3))}
      await funde(true);
      enEsp=0;ESP.sale();turnoP++;rumbo=null;for(const x of van)if(G.get(x.id)===x){x.dentro=0;x.m.position.set(CX-1+Math.random()*2,8,1);if(x.casa)aCasa(x);else aFlota(x,2.2)}
      bordo=[];K.position.set(CX,9,.1);baja=1;pinta('','¿A qué planeta vamos ahora?','Escribe su nombre en el chat');sale=performance.now()+SALE*1000;volando=0;marca();await funde(false);await pausa(1.6)};
  // Sin comentarios: Lolo pregunta, reta o enseña un ejemplo con alguien de la pandilla. Para en cuanto alguien escribe.
  const anima=async()=>{
    if(ult&&performance.now()-ult.t<80000&&nOtra<2&&turnos%2){nOtra++;turnos++;gesto=1;pinta('anima',`${ult.n}, ¿y ahora qué?`,`Escribe «${otra(ult)}» o lo que quieras`);await pausa(await di('c_otra')+4);return}
    if(!ideas.length){const e=baraja(J.ejemplos.map((x,i)=>['e'+i,x]));baraja(J.anima.map((x,i)=>['a'+i,x])).forEach((x,i)=>{ideas.push(x);if(e.length)ideas.push(e.pop())})}
    const[id,x]=ideas.shift();gesto=1;turnos++;[660,880].forEach((f,i)=>nota(f,i*.1,.12,.07));
    if(id[0]=='a'){pinta('anima',x.s,x.t);if(x.seguro)seguro=1;await pausa(await di('c_'+id)+(turnos>13?5:3.5));return}
    const g=PANDI[turnos%3];g.v='demo';g.e=1.2;salta(g,TX,0,0,.7);
    pinta('anima',x.s,x.t);const s=await di('c_'+id);await espera(Math.max(.8,s*.6));
    if(x.d)muta(g,x.d);else{temblor=.5;await espera(.4);abre=2;g.cae=1;g.vy=0;g.k=1;g.giro=4;nota(500,0,.5,.12,'sawtooth',90)}
    await pausa(2.2);abre=null;aCasa(g);await pausa(1.2)};
  const PROP=['taco','Saturno','dinosaurio','perro','superhéroe','Neptuno','hamburguesa','montaña','pirata','cerdito','Plutón','fantasma'],hechas=new Map(),otra=g=>{let h=hechas.get(g.id)||0;const x=G.get(g.id);for(let i=0;i<PROP.length;i++,h++){const p=limpia(PROP[h%PROP.length]);if(!x?.dichos?.has(p)&&!DISFRAZ[x?.dis]?.test(p))break}hechas.set(g.id,h+1);return PROP[h%PROP.length]};
  const marca=()=>{const q=Math.max(0,Math.ceil((sale-performance.now())/1000));$('bordo').firstChild.textContent=volando?'¡DESPEGUE!':q?`SALE EN ${Math.floor(q/60)}:${String(q%60).padStart(2,'0')}`:'¡NOS VAMOS!';$('bordo').lastChild.textContent=`${bordo.length} de ${ASIENTOS} · a ${(rumbo||destino()).n}`};marca();setInterval(()=>{marca();for(const g of[...G.values()])if(g.v=='flota'&&performance.now()-g.visto>FLOTA)fuera(g.id)},500);$('tiempo').hidden=true;
  const llama=()=>pinta('','Escribe cualquier cosa en el chat','¡Y te subo al cohete!');llama();gesto=1;await espera(await di('c_hola')+.2);
  for(;;){ronda++;if(avisaF){avisaF=0;if(enFiesta()){pinta('fiesta','¡Lo habéis conseguido!','¡FIESTA! Todo el que escriba, sube');await espera(await di('c_fiesta')+.2)}}
    const q0=performance.now();if(bordo.length>=ASIENTOS||q0>sale&&(!hay()||ya||q0>sale+40000)){ya=0;await despega();quieto0=performance.now();continue}
    despierta();const lista=[...G.values()].filter(g=>g.v===null&&!g.cae).sort((a,b)=>a.orden-b.orden),g=lista[0];
    if(!g){if(performance.now()-quieto0<3000)await pausa(.5);else await anima();continue}
    const it=g.cola?.shift();if(!it){aFlota(g);continue}g.texto=it.texto;g.cosa=it.cosa;g.pl=it.pl;g.resp=it.resp;const mas=()=>g.cola.length&&performance.now()<sale+2000,prisa=lista.length>8||mas()?.6:1;g.v='turno';quita(g);g.e=1.25;salta(g,TX,0,0,.55);sucio=true;nota(440,0,.12,.06,'sine',700);
    const texto=g.texto;pinta('',g.n,texto);await espera((1.3+Math.min(2.2,texto.length*.025))*prisa+.3);
    if(g.cosa&&g.cosa!=g.dis){muta(g,g.cosa);pinta('cambia',`${g.n}, ¡ahora eres ${J.cosas[g.cosa]}!`,texto);await espera(Math.max(1.5,await di('t_'+g.cosa)+.25))}
    let cj=null;if(!(g.cosa)&&!g.pl&&(!g.resp||g.resp[0]=='r_cosa')){g.resp=null;const k=turnos++%3;cj=carga3(texto.slice(0,40));await espera(.5);pinta('cambia',`${g.n} trae al cohete`,texto);temblor=.35;await espera(Math.max(1.6,await di('c_carga'+k)+.15))}
    if(g.pl){pide1.set(g.id,g.pl);pinta('cambia',`${g.n} elige destino`,`¡Quiere ir a ${g.pl.n}!`);await espera(await di('c_destino')+.3)}
    if(mas()&&(cj||g.cosa||g.pl)){if(cj)sueltaCarga(cj);asciende(g);suelta(TX,1.5,0,20,4,FIESTA,5);await espera(.35);g.v=null;g.orden=orden++;quieto0=performance.now();continue}   // tiene más mensajes: pasa al siguiente sin embarcar todavía
    let rp=g.resp;if(rp&&(!rp[2]&&(seguro||enFiesta()||g.pl||no>=1))||g.cosa&&rp&&rp[0]!='r_sin'&&rp[0]!='r_con')rp=null;
    const si=rp?rp[2]:seguro||enFiesta()||g.pl||cj||g.cosa||no>=1||Math.random()<SUBEN;
    seguro=0;if(si){no=0;const k=uno('sube');pinta('si',`${g.n}: ${rp?J.extra[rp[0]]:J.sube[k]}`,texto);g.feliz=1;suelta(TX,1.5,0,34,4,FIESTA,6);[523,784,1047].forEach((f,i)=>nota(f,i*.07,.16,.09));gesto=1;const s=cj||g.cosa?0:await di(rp?rp[0]:'sube'+k);await espera(.55);
      g.feliz=0;g.v='bordo';if(cj)sueltaCarga(cj);salta(g,CX,1.6,.1,.75);bordo.push(g);if(performance.now()>sale+2000)ya=1;await espera(.75);g.dentro=1;sale=Math.min(sale,performance.now()+9000);marca();nota(900,0,.1,.1,'square');bote=1;await espera(Math.max(.3,(s-1.2)*prisa))}
    else{no++;const k=uno('agua');pinta('no',`${g.n}: ${rp?J.extra[rp[0]]:J.agua[k]}`,texto);temblor=.7;const s=await di(rp?rp[0]:'agua'+k);await espera(.7);abre=2;g.cae=1;g.vy=0;g.k=1;g.giro=(Math.random()-.5)*7;nota(500,0,.5,.12,'sawtooth',90);await espera(Math.max(1.5,s-.7)*prisa+.2);abre=null;if(G.get(g.id)===g)aFlota(g);await espera(.3)}
    asciende(g);const nv=NV.get(g.id);if(lista.length<4&&!hay()){pinta('rango',`${g.n}, ya eres ${rango(nv)} ★${nv}`,nv<RANGOS.length?`Escribe «${otra(g)}» y serás ${rango(nv+1)}`:'¡Leyenda del cohete!');nota(660,0,.1,.08);nota(990,.1,.18,.08);await espera(1.9)}
    ult={id:g.id,n:g.n,t:performance.now()};nOtra=0;quieto0=performance.now();
  }}
// ---- La hucha exacta: cada uno echa un número de monedas y hay que llenarla justo. No vale repetir número ni pasarse.
// La pandilla solo echa monedas si no hay nadie escribiendo, como mucho hasta la mitad, y las retira si estorban a un comentario real.
// Quien escribe ve la pantalla con retraso: si su número valía con lo que veía hace un momento, la hucha no revienta.
const RETRASO=60000,CALLA=90000;   // margen para el retraso de YouTube, y silencio del chat antes de que juegue la pandilla
let HMAX=50,meta=100,total=0,ultHab=-1e9;const falta=()=>meta-total,METAS=[100,150,200,300,500,750,1000];
const NUM={un:1,uno:1,una:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7,ocho:8,nueve:9,diez:10,once:11,doce:12,trece:13,catorce:14,quince:15,dieciseis:16,diecisiete:17,dieciocho:18,diecinueve:19,veinte:20,veintiuno:21,veintidos:22,veintitres:23,veinticuatro:24,veinticinco:25,veintiseis:26,veintisiete:27,veintiocho:28,veintinueve:29,treinta:30,cuarenta:40,cincuenta:50,sesenta:60,setenta:70,ochenta:80,noventa:90,cien:100};
function numero(t){const d=t.match(/\d{1,6}/);if(d)return+d[0];const p=t.split(/[^a-z]+/).filter(Boolean);for(let i=0;i<p.length;i++){const n=NUM[p[i]];if(n===undefined||(p[i].startsWith('un')&&p[i].length<4&&p.length>1))continue;return n>=30&&n<100&&p[i+1]=='y'&&NUM[p[i+2]]<10?n+NUM[p[i+2]]:n}return null}
const CM=new T.CylinderGeometry(.42,.42,.1,32),vuelan=[];
function moneda(n,g){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#ffcf1f';x.fillRect(0,0,128,128);x.strokeStyle='#e09a00';x.lineWidth=9;x.beginPath();x.arc(64,64,54,0,7);x.stroke();x.fillStyle='#7a4a00';x.font='64px Lilita,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,64,68,92);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  const lado=new T.MeshStandardMaterial({color:'#e0a010',roughness:.4}),cara=new T.MeshStandardMaterial({map:t,roughness:.4}),m=new T.Mesh(CM,[lado,cara,cara]);m.castShadow=true;S.add(m);const p=g.m.position;vuelan.push({m,k:0,a:[p.x,p.y+1.6,p.z],t})}
async function hucha(J){
  let nivel=0,usados=[],fallos=0,ultPandi=performance.now()-6000,hist=[],ret=null,vi=0,quien=new Map(),habla0=0,nPandi=0,apuro=0,tope=0;
  const voz=async id=>{habla0=performance.now();return di(id)},fijo=()=>{const f=falta();pinta('fijo',`Hucha ${nivel+1}: juntad ${meta} monedas justas`,`${f==1?'Falta':'Faltan'} ${f}`)},
  barra=()=>{const e=$('energia');e.firstChild.style.transform=`scaleX(${Math.min(1,total/meta)})`;e.lastChild.textContent=`${total} de ${meta} monedas`;$('bordo').lastChild.textContent=usados.length?usados.slice(-6).reverse().map(x=>x.n).join(' · '):'ninguno'};
  // lo que se ha visto en pantalla y lo que se recupera si se recarga la página
  const anota=()=>{const t=performance.now();hist.push({t,f:falta()});while(hist.length>1&&hist[1].t<t-2*RETRASO)hist.shift();guarda('dl_hucha',JSON.stringify({t:Date.now(),nivel,total,usados,quien:[...quien.keys()],nv:[...NV]}))},vio=(g,ok)=>{const d=g.visto-RETRASO;return hist.some((x,i)=>(hist[i+1]?.t??1e15)>=d&&ok(x.f))},
  recoge=async cs=>{for(const c of cs){usados.splice(usados.indexOf(c),1);total-=c.n}lleno=Math.min(1,total/meta);nota(700,0,.25,.09,'sine',330);bota=1;barra();fijo();await espera(.5)};
  // Segunda jugada: quien juega recibe una propuesta con su nombre y sube de rango si vuelve a echar. Retos con cuenta atrás cuando el chat calla.
  const prom=new Map(),OFERTA=75000,RETO=60000;let reto=null,viejo=null,nReto=0,retoT=0,of=null;
  const libres=()=>{const l=[],s=new Set([...prom.values()].flatMap(p=>performance.now()-p.t<2*RETRASO?p.ns:[]));for(let i=2;i<=Math.min(HMAX,falta()-1);i++)if(!s.has(i)&&!usados.some(x=>x.n===i))l.push(i);return l},azarDe=l=>l[Math.floor(Math.random()*l.length)],
  sug=()=>falta()<=HMAX?0:azarDe(libres())||0,premio=id=>{const n=(NV.get(id)||0)+1;return n<=RANGOS.length?`subes a ${rango(n)}`:`ganas la ★${n}`},
  ofrece=g=>{const n=sug(),a=prom.get(g.id),t=performance.now();of={id:g.id,t,n,ns:[...(a&&t-a.t<2*RETRASO?a.ns:[]),...(n?[n]:[])],nombre:g.n};prom.delete(g.id);prom.set(g.id,of);if(prom.size>60)prom.delete(prom.keys().next().value);return n},
  RETOS=[()=>{const n=azarDe(libres());return n&&{t:`¡Escribe ${n} y ganas!`,ok:x=>x===n}},()=>{const c=1+Math.floor(Math.random()*9);return{t:`Un número que acabe en ${c}`,ok:x=>x%10===c}},()=>({t:'Un número con dos cifras iguales',ok:x=>x>10&&x%11===0}),()=>({t:`Un número mayor que ${HMAX*.8}`,ok:x=>x>HMAX*.8}),()=>({t:'Tu número de la suerte',ok:()=>true}),()=>({t:'Un número más pequeño que 10',ok:x=>x<10})],
  lanza=()=>{let z=null;if(falta()<=HMAX)z={t:`¿Quién echa ${falta()==1?'la que falta':`las ${falta()} que faltan`}?`,ok:x=>x===falta0};else for(let i=0;i<6&&!z;i++){const c=RETOS[nReto++%RETOS.length]();if(c&&libres().some(c.ok))z=c}if(!z)return;const falta0=falta();reto={...z,ini:performance.now(),fin:performance.now()+RETO,ya:new Set()};
    pinta('anima','¡RETO! Tienes un minuto',reto.t);[523,784,1047].forEach((f,i)=>nota(f,i*.09,.18,.09));suelta(1.25,3,.2,30,6,['#ffcf1f','#ff8fc0','#7ae0ff'],6);gesto=1;if(performance.now()-habla0>4500)voz('h_reto')},
  acabaR=()=>{if(reto){reto.fin=Math.min(reto.fin,performance.now());viejo=reto;reto=null}retoT=performance.now()},
  cumple=(g,n)=>[reto,viejo].find(z=>z&&!z.ya.has(g.id)&&g.visto>=z.ini&&g.visto<z.fin+RETRASO*.75&&z.ok(n)),
  // lo que gana quien acaba de echar su moneda, y la siguiente propuesta
  premia=async(g,n,z,p,pr,otra)=>{if(z){z.ya.add(g.id);D.hu.retos++}if(z||p){asciende(g);const nv=NV.get(g.id);g.feliz=1;pinta('rango',z?`¡${g.n} ha superado el reto!`:otra?`¡${g.n} repite y sube!`:`¡${g.n} se estrena y sube!`,`${rango(nv)} ★${nv}`);[659,880,1175].forEach((f,i)=>nota(f,i*.09,.2,.1));suelta(1.25,3,.2,40,7,['#ffcf1f','#7ae0ff','#ff8fc0'],7);if(performance.now()-habla0>4500)voz('h_sube');await espera(pr?1:2.4);g.feliz=0;if(z===reto&&z)acabaR()}
    const f=falta(),s=ofrece(g);if(!pr&&!hay()){pinta('anima',`${g.n}, ${f==1?'falta':'faltan'} ${f}. ¿Echas otra?`,s?`¡Prueba con el ${s}!`:'¡Puedes clavarla tú!');if(performance.now()-habla0>4500)voz('h_otra');await pausa(3)}};
  const sirve=z=>{for(let i=1;i<=Math.min(HMAX,falta());i++)if(z.ok(i)&&!usados.some(x=>x.n===i&&!x.p))return 1};   // un reto que ya no se puede cumplir se quita
  const pintaR=()=>{if(reto&&total<meta&&!sirve(reto))acabaR();const e=$('reto'),t=performance.now(),hayOf=of&&t-of.t<OFERTA,es=reto&&!(hayOf&&t-of.t<15000),x=falta()>0&&(es||hayOf)&&$('panel').classList.contains('fijo');e.hidden=!x;if(!x)return;let a,b,q,d;
    if(es){a='RETO';b=reto.t;q=reto.fin-t;d=RETO}else{if(of.n&&usados.some(x=>x.n===of.n)||of.n&&of.n>=falta()||!of.n&&falta()>HMAX){of.n=sug();if(of.n)of.ns.push(of.n)}a=`${of.nombre}, otra y ${premio(of.id)}`;b=of.n?`¿Qué tal el ${of.n}?`:`${falta()==1?'Falta 1':`Faltan ${falta()}`}: ¡clávala!`;q=of.t+OFERTA-t;d=OFERTA}
    q=Math.max(0,q);const[h,m,i]=e.children;h.textContent=a;m.textContent=b;i.firstChild.style.transform=`scaleX(${q/d})`;const s=Math.ceil(q/1000);e.classList.toggle('es',!!es);if(es&&s<=5&&s!=e.s&&s>0)nota(880,0,.06,.05);e.s=s};setInterval(pintaR,250);
  const nueva=()=>{acabaR();viejo=null;total=0;usados=[];hist=[];ret=null;quien=new Map();meta=METAS[Math.min(nivel,METAS.length-1)];HMAX=meta<=200?50:100;apuro=0;lleno=0;$('invita').lastChild.textContent=`del 1 al ${HMAX}`;fijo();barra();anota()};
  const hay=()=>[...G.values()].some(g=>g.v===null&&!g.cae),pausa=async s=>{const f=performance.now()+s*1000;while(performance.now()<f&&!hay())await espera(.1)};
  const echa=async(g,n,rapido)=>{moneda(n,g);nota(660,0,.08,.08);await espera(.62);total+=n;usados.push({n,p:!!g.casa});lleno=Math.min(1,total/meta);bota=1;[880,1175].forEach((f,i)=>nota(f,i*.07,.14,.09));suelta(1.25,3.1,.2,8,3,['#ffcf1f','#ffe27a'],3);barra();if(falta()>=0){fijo();anota()}await espera(rapido?.25:.7)};
  const revienta=async(g,n)=>{D.hu.rotas++;pinta('no',`${g.n} ha echado ${n}. ¡Os habéis pasado!`,'¡REVIENTA!');temblor=1.4;const s=await voz('h_revienta');nota(300,0,.7,.14,'sawtooth',60);suelta(1.25,1.8,.2,120,8,['#ffcf1f','#ffc21a','#ffe27a'],8);lleno=0;abre=2;g.cae=1;g.vy=0;g.k=1;g.giro=4;await espera(Math.max(2.4,s));abre=null;if(G.get(g.id)===g)aFlota(g);const rv=g;if(++fallos>1&&nivel){nivel--;fallos=0}nueva();const s2=ofrece(rv);if(!hay()){pinta('anima',`${rv.n}, ¿quieres la revancha?`,`¡Empieza tú con el ${s2}!`);await pausa(3);fijo()}};
  const clavado=async g=>{D.hu.llenas.push(meta);pinta('fiesta',`¡${g.n} lo ha clavado!`,`¡${meta} JUSTAS!`);finF=performance.now()+9000;gesto=1;fuegos(8);for(const x of G.values())if(!x.casa&&!x.cae)x.feliz=1;[523,659,784,1047,1319].forEach((f,i)=>nota(f,i*.1,.25,.1));for(let i=0;i<4;i++)setTimeout(()=>suelta(1.25,3,.2,40,7,['#ffcf1f','#ffe27a','#ff8fc0'],8),i*700);
    const s=await voz('h_clavado');await espera(Math.max(4.2,s+.6));for(const[id]of quien){const x=G.get(id);if(x&&id!=g.id)asciende(x)}asciende(g);const nv=NV.get(g.id);pinta('rango',`${g.n}, ya eres ${rango(nv)} ★${nv}`,quien.size>1?`Suben de rango los ${quien.size} que habéis jugado`:nv<RANGOS.length?`Otra más y serás ${rango(nv+1)}`:'¡Leyenda de la hucha!');await espera(2.6);for(const x of G.values())x.feliz=0;nivel++;fallos=0;nueva();await espera(await voz('h_nueva')*.6)};
  $('bordo').firstChild.textContent='YA DICHOS';$('tiempo').hidden=true;$('invita').firstChild.textContent='Escribe un número';let prev=null;try{prev=JSON.parse(guarda('dl_hucha'));if(Date.now()-prev.t>27e5)prev=null}catch{}
  if(prev){nivel=prev.nivel;for(const[k,v]of prev.nv)NV.set(k,v)}nueva();if(prev&&prev.total<meta){total=prev.total;usados=prev.usados;for(const k of prev.quien)quien.set(k,1);hist=[];lleno=total/meta;fijo();barra();anota()}gesto=1;await voz('h_hola');await pausa(3);
  for(;;){ronda++;if(empezar){empezar=false;if(nivel||total){nivel=0;fallos=0;nueva()}}for(const g of[...G.values()])if(g.v=='flota'&&performance.now()-g.visto>FLOTA)fuera(g.id);
    const lista=[...G.values()].filter(g=>g.v===null&&!g.cae).sort((a,b)=>a.orden-b.orden),g=lista[0],calla=()=>performance.now()-habla0>4500;
    if(g){const pr=lista.length>4,n=g.num;g.v='turno';quita(g);g.e=1.05;salta(g,HX,0,0,pr?.35:.5);sucio=true;await espera(pr?.4:.6);
      const mal=async(a,b,id)=>{pinta('anima',a,b);nota(300,0,.2,.08,'sawtooth',200);if(calla()&&id)voz(id);await espera(pr?1:2.2);aFlota(g);fijo()};
      if(n===null||n===undefined){const s=ofrece(g);await mal(`${g.n}: ${g.texto}`,s?`Ahora un número. ¿El ${s}?`:`¡Falta${falta()==1?'':'n'} ${falta()}! Escribe un número`,'h_texto');continue}
      if(n<1||n>HMAX){await mal(`${g.n}, el ${n} no vale`,`Tiene que ser del 1 al ${HMAX}`,'h_rango');continue}
      const an=prom.get(g.id),p=an&&g.visto-an.t<2*RETRASO?an:null,z=cumple(g,n);let igual=usados.find(x=>x.n===n);if(igual&&!igual.p&&p?.ns.includes(n))igual=null;   // si se lo propuso Lolo, vale aunque otro se adelante
      if(igual&&!igual.p){const s=ofrece(g);await mal(`${g.n}, el ${n} ya está dicho`,s?`¡Prueba con el ${s}!`:`¡Prueba con otro número!`,'h_repe');continue}
      // los reales van primero: la pandilla retira la moneda repetida y, de la última a la primera, las que harían reventar
      if(igual||n>falta()){const quita=igual?[igual]:[],de=usados.filter(x=>x.p&&x!==igual).reverse();let f=falta()+(igual?n:0);while(f<n&&de.length){const c=de.shift();quita.push(c);f+=c.n}
        if(quita.length&&f>=n){pinta('anima',`${g.n} echa ${n}`,'La pandilla le deja sitio');await espera(.8);await recoge(quita)}}
      else if(ret&&n===ret.f&&n<falta()&&g.visto-ret.t<RETRASO){for(const c of ret.cs)if(!usados.some(x=>x.n===c.n)){usados.push(c);total+=c.n}barra()}   // clavó lo que veía antes de que la pandilla recogiera
      ret=null;const otra=quien.has(g.id)||NV.has(g.id);
      if(n>falta()&&vio(g,f=>f>=n)){const f=falta();ofrece(g);await mal(`${g.n}, se te han adelantado con el ${n}`,`Ahora ${f==1?'falta':'faltan'} ${f}. ¡Otra vez!`);continue}
      quien.set(g.id,1);pinta('si',`${g.n} echa`,`+${n}`);await echa(g,n,pr);
      if(falta()<0){await revienta(g,n);continue}if(!falta()){if(z)D.hu.retos++;await clavado(g);ofrece(g);if(G.get(g.id)===g){g.v='turno';aFlota(g)}continue}await premia(g,n,z,p,pr,otra);aFlota(g);fijo();
      if(falta()<=HMAX&&!apuro){apuro=1;if(calla())voz('h_poco')}continue}
    // nadie en la cola: si el chat lleva un rato callado, anima la pandilla; si no, solo Lolo
    const q=performance.now(),solo=q-ultHab>CALLA;
    if(reto&&q>reto.fin){pinta('anima','¡Se acabó el tiempo!','¡Ahora viene otro!');nota(392,0,.2,.08);nota(330,.15,.3,.08);acabaR();await pausa(3);fijo();continue}
    if(!reto&&q-ultHab>25000&&q-retoT>9000&&!(of&&q-of.t<OFERTA)){lanza();if(reto){ultPandi=performance.now();await pausa(4.5);fijo();continue}retoT=q}
    if(q-ultPandi>(solo?9000:15000)){ultPandi=q;const libre=[],p=PANDI[vi%3];if(solo)for(let i=2;i<=Math.min(HMAX,Math.ceil(meta/7));i++)if(!usados.some(x=>x.n===i)&&total+i<=meta*.5&&falta()-i>=HMAX)libre.push(i);
      if(libre.length){vi++;const n=libre[Math.floor(Math.random()*libre.length)];p.v='demo';salta(p,HX,0,0,.7);await espera(.75);if(hay()){aCasa(p);continue}pinta('anima',`${p.n}, de la pandilla, echa`,`+${n}`);if(calla()&&vi%3==1)voz(['h_anima0','h_anima2','h_anima1'][nPandi++%3]);await echa(p,n);aCasa(p);tope=0;continue}
      const cs=usados.filter(x=>x.p);if(solo&&cs.length&&++tope>4){tope=0;const f=falta();pinta('anima','La pandilla recoge sus monedas','¿Quién empieza?');await recoge(cs);anota();ret={t:performance.now(),f,cs};await pausa(2.5);fijo();continue}
      gesto=1;fijo();if(calla())voz([falta()<=HMAX?'h_poco':'h_anima0','h_anima1','h_anima0'][nPandi++%3])}
    await pausa(.5)}}
let sube=0,baja=0,vk=0,bote=0;
// ---- Dibujo
let abre=null,temblor=0,gesto=0,ang={1:0,0:0,2:0},ant=performance.now(),ult=0,tc=0;
function mide(){const b=$('marco').getBoundingClientRect();R.setPixelRatio(Math.min(devicePixelRatio,b.width>700?1:2));R.setSize(b.width,b.height,false)}
addEventListener('resize',mide);mide();
function cuadro(now){
  requestAnimationFrame(cuadro);const dt=Math.min(.05,(now-ant)/1000),t=now/1000;ant=now;
  mueveGlobos(now);if(sucio&&now-ult>160){sucio=false;ult=now;coloca()}
  mueveCargas(dt);tc+=dt;const osc=quieto?0:1,golpe=Math.max(0,1-(now-bombo)/600),fies=enFiesta();luces(t,dt,fies?1:0,golpe*osc);const baila=osc*(ac?.state=='running'?golpe:.5+.5*Math.sin(t*6.8))*(fies?.3:.1);
  if(enEsp){C.position.set(Math.sin(t*.4)*.5*osc,YE+.4,17);C.lookAt(0,YE,0);ESP.cuadro(dt)}else{C.position.set(Math.sin(t*.25)*.35*osc+(temblor>0&&osc?(Math.random()-.5)*.08:0),8.6,16.6);C.lookAt(0,.75,-1.2)}temblor-=dt;
  const w=ag.attributes.position;for(let i=0;i<w.count;i++)w.setY(i,Math.sin(w.getX(i)*1.3+t*1.6)*.07+Math.cos(w.getZ(i)*1.1+t*1.2)*.07);w.needsUpdate=true;
  if(enEsp){K.position.set(-2.5+Math.sin(t*.8)*.15,YE-1.2+Math.sin(t*1.1)*.2,-1.5);K.rotation.z=-.35}else if(K.rotation.z)K.rotation.z=0;
  if(enEsp);else if(sube){vk+=dt*9;K.position.y+=vk*dt;K.position.x=CX+Math.sin(t*40)*.03;for(let i=0;i<3;i++)suelta(CX+(Math.random()-.5)*.6,K.position.y+.1,.1,1,2.5,[['#ffcf1f','#ff7a1a','#ffffff'][i]],-4)}
  else{vk=0;if(baja){K.position.y+=(0-K.position.y)*Math.min(1,dt*4);if(K.position.y<.01){K.position.y=0;baja=0}}K.position.x=CX}
  if(HU.visible){llenoV+=(lleno-llenoV)*Math.min(1,dt*3);bota=Math.max(0,bota-dt*2.2);const e=1+Math.sin(bota*Math.PI)*.09+(temblor>0&&modo=='hucha'?.05+Math.sin(t*22)*.03:0);HU.scale.set(e,2-e+baila*.15,e);HU.rotation.y=-.22+Math.sin(t*.9)*.12;const y=-1.24+2.48*Math.min(.97,llenoV),q=Math.sqrt(Math.max(0,1.24*1.24-y*y));corte.constant=HU.position.y+y*HU.scale.y;relleno.visible=tapa.visible=llenoV>.015;tapa.position.y=y;tapa.scale.set(q,1,q)}
  for(let i=vuelan.length;i--;){const v=vuelan[i];v.k+=dt/.62;const k=Math.min(1,v.k);v.m.position.set(v.a[0]+(1.25-v.a[0])*k,v.a[1]+(3.05-v.a[1])*k+Math.sin(k*Math.PI)*1.5,v.a[2]+(.2-v.a[2])*k);v.m.rotation.set(1.25,0,Math.sin(k*9)*.35);if(k>=1){S.remove(v.m);v.t.dispose();v.m.material.forEach(x=>x.dispose());vuelan.splice(i,1)}}
  bote=Math.max(0,bote-dt*2.5);K.scale.set(1+bote*.09,1-bote*.09,1+bote*.09);
  patos.forEach((p,i)=>{p.position.y=-1.85+Math.sin(t*1.7+i)*.09;p.rotation.y+=dt*.18;p.rotation.z=Math.sin(t*1.4+i)*.07;p.visible=![...G.values()].some(g=>g.v=='flota'&&Math.hypot(g.m.position.x-p.position.x,g.m.position.z-p.position.z)<1.7)});
  nubes.forEach((n,i)=>{n.position.x+=dt*.12;if(n.position.x>12)n.position.x=-12});
  for(const v of[2,1,0]){ang[v]+=((abre===v?1.45:0)-ang[v])*Math.min(1,dt*(abre===v?11:6));PL[v].rotation.x=ang[v]+(temblor>0?Math.sin(t*50)*.012:0)}
  for(const g of G.values()){const m=g.m,p=m.position;let paso=0;m.scale.setScalar(g.dentro?.001:g.v==='bordo'?g.e*Math.max(.25,1-g.k*.75):g.e);if(g.dentro)p.y=K.position.y+3.2;
    if(g.cae){g.vy-=17*dt;if(p.y>-3){p.y+=g.vy*dt;p.z+=dt*1.2;m.rotation.z+=g.giro*dt;m.rotation.x+=dt*2;if(p.y<-1.8&&!g.mojado){g.mojado=1;suelta(p.x,-1.7,p.z,9,3.4,['#ffffff','#9beeff'],5);if(Math.random()<.5)chof()}}m.b.forEach((b,i)=>b.rotation.z=(i?1:-1)*(2.4+Math.sin(t*30)*.4))}
    else{g.mojado=0;if(g.k<1&&g.b){g.k=Math.min(1,g.k+dt/g.d);const k=g.k,q=k*k*(3-2*k),h=Math.hypot(g.b[0]-g.a[0],g.b[2]-g.a[2]);p.set(g.a[0]+(g.b[0]-g.a[0])*q,g.a[1]+(g.b[1]-g.a[1])*q+Math.sin(k*Math.PI)*Math.min(1.5,.12+h*.45),g.a[2]+(g.b[2]-g.a[2])*q);paso=1}
      else if(g.b&&!g.dentro)p.y=g.b[1]+(g.feliz?Math.abs(Math.sin(t*8+g.sem))*.42:baila);
      m.rotation.set(0,Math.sin(t*.9+g.sem)*.18,g.feliz?Math.sin(t*8+g.sem)*.08:0);
      m.b.forEach((b,i)=>{b.rotation.x=paso?(i?-1:1)*Math.sin(t*16)*.9:Math.sin(t*2+g.sem+i)*.08;b.rotation.z=(i?1:-1)*(g.feliz||fies?2.5+Math.sin(t*7+g.sem)*.25:.1+baila*2)});m.p.forEach((b,i)=>b.rotation.x=paso?(i?1:-1)*Math.sin(t*16)*.8:0)}
    g.r.visible=!g.dentro&&!(g.cae&&p.y<-1.4)&&(G.size<=19||g.u===ronda||g.casa);g.r.position.set(p.x,p.y+(g.dis?2.1:1.75)*g.e,p.z);const e=modo!='dato'&&g.v===null?.56:.55+.45*g.e;g.r.scale.set(1.24*e,.28*e,1)}
  let voz=0;if(an){an.getByteTimeDomainData(nivel);for(const x of nivel)voz=Math.max(voz,Math.abs(x-128)/128)}
  L.boca.scale.y+=((.25+Math.min(1.2,voz*2.2))-L.boca.scale.y)*.5;L.position.y=(L.y0??.65)+baila*(L.y0?.5:1.3)+voz*.08;L.rotation.y=Math.sin(t*.8)*.16;L.rotation.z=Math.sin(t*1.6)*.02;gesto=Math.max(0,gesto-dt*.35);
  L.b.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*(.18+Math.max(gesto,fies?.95+Math.sin(t*6)*.15:0)*2.3+voz*.7+baila);b.rotation.x=-voz*.8*(i?1:.5)});
  for(let i=0;i<NP;i++){const p=P[i];if(p.t>0){p.t-=dt;p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;M.compose(V.set(p.x,p.y,p.z),Q.setFromEuler(E.set(p.r+t*5,t*4,p.r)),W.setScalar(Math.min(1,p.t*2)))}else M.makeScale(0,0,0);part.setMatrixAt(i,M)}part.instanceMatrix.needsUpdate=true;
  if(fase!='espera')$('tiempo').firstChild.style.transform=`scaleX(${fase=='vota'?Math.max(0,(fin-now)/(VOTAR*1000)):0})`;
  DJ?.cuadro(now,dt);if(barraT)$('tiempo').firstChild.style.transform=`scaleX(${Math.max(0,Math.min(1,(barraT[0]-now)/barraT[1]))})`;R.render(S,C);
}
requestAnimationFrame(cuadro);
// ---- Ensayo: público inventado. Nunca se mezcla con un chat real.
const BOTS=['Paqui','Iker_07','LolaMix','ElDelQuinto','Croqueta92','Nerea','TitoJuan','Mar','Dani.gg','Sofi','Abuela Pepi','Hugo','Valen','Santi','CamiTv','Bea','Leo','Xavi','Rocío','Tomás'];
const DICEN=['llevo tortilla','huyo de mi jefe 😅','quiero ir en primera','mi ex vive en la Tierra','porque sí','soy pirata','tengo hambre','¡déjame subir!','quiero ver a mi abuela','no tengo wifi en casa','sé pilotar, creo','me da miedo volar','vengo por el fútbol','hoy es mi cumple 🎂','soy un robot','traigo croquetas para todos','quiero ver Marte','mi gato me ha echado','no he hecho los deberes','me lo merezco','Lolo, guapo','ayer soñé con este cohete','soy la reina de mi barrio','siempre es lunes aquí abajo'];
let mudo=false;$('callar').onclick=()=>{mudo=!mudo;$('callar').textContent=mudo?'Que vuelva el público':'Probar sin comentarios'};
function ensayo(){let i=0;const de=a=>a[Math.floor(Math.random()*a.length)];
  const habla=n=>{if(mudo)return;const x=Math.random();comentario({id:'b'+n,nombre:n,texto:modo=='puerta'?(x<.3?'sí':x<.55?'no':de(DICEN)):modo=='dibuja'?(x<.3?DJ.palabra:de(['un gato','pizza','¿un pez?','rojo','hola','ni idea','pista','una casa','un sombrero','comida','un dinosaurio'])):modo=='hucha'?(x<.12?de(DICEN):String(1+Math.floor(Math.random()*Math.min(HMAX,Math.max(4,falta()*1.15))))):modo=='cohete'||x<.18?de(DICEN):x<.6?'1':'2'})};
  for(const n of BOTS.slice(0,4))setTimeout(()=>habla(n),500+i++*700);
  (function sigue(){setTimeout(()=>{const n=de(BOTS);if(modo=='dato'||!G.has('b'+n)&&G.size<9||modo=='hucha'&&G.size<14||(modo=='dibuja'||modo=='puerta')&&Math.random()<.5)habla(n);sigue()},modo!='dato'?1500+Math.random()*2500:350+Math.random()*750)})()}
// ---- Chat real de YouTube, leído desde la propia página (la clave se queda en este navegador)
const API=new URLSearchParams(location.search).get('prueba')&&location.hostname=='localhost'?'http://localhost:9911':'https://www.googleapis.com/youtube/v3',LEER=5;  // cada lectura gasta 5 de las 10.000 unidades diarias: unas 2 h 45 min
async function pide(ruta,p){const r=await fetch(`${API}/${ruta}?${new URLSearchParams(p)}`),j=await r.json();if(!r.ok)throw Object.assign(new Error(j.error?.message||r.status),{motivo:j.error?.errors?.[0]?.reason||''});return j}
const estado=t=>{$('estado').textContent=t;$('estado').hidden=!t};
async function conecta(enlace,key){
  const id=(enlace.match(/(?:v=|live\/|shorts\/|youtu\.be\/|^)([\w-]{11})(?![\w-])/)||[])[1];if(!id)throw new Error('Ese enlace no parece de un vídeo de YouTube.');
  const v=await pide('videos',{part:'liveStreamingDetails',id,key}).catch(e=>{throw new Error(/key/i.test(e.message)?'YouTube no acepta esa clave. Revisa que esté completa y permita YouTube Data API v3.':/quota/i.test(e.motivo)?'Se ha gastado el cupo de lecturas de hoy.':'YouTube no responde. Prueba otra vez.')});
  const chat=v.items?.[0]?.liveStreamingDetails?.activeLiveChatId;if(!chat)throw new Error('Ese directo no tiene el chat abierto. Tiene que estar en marcha y ser público u oculto, no privado.');
  return{chat,key}}
async function escucha({chat,key}){const desde=Date.now();
  for(let pag,falla=0;;){try{const j=await pide('liveChat/messages',{part:'snippet,authorDetails',liveChatId:chat,maxResults:200,key,...(pag&&{pageToken:pag})});pag=j.nextPageToken;falla=0;estado('');
      for(const m of j.items||[])if(m.snippet.displayMessage&&Date.parse(m.snippet.publishedAt)>=desde-5000)comentario({id:'yt:'+m.authorDetails.channelId,nombre:m.authorDetails.displayName.replace(/^@/,''),texto:m.snippet.displayMessage,hora:Date.parse(m.snippet.publishedAt)});
      if(j.offlineAt)return estado('El directo ha terminado');await espera(Math.max(LEER,(j.pollingIntervalMillis||0)/1000))}
    catch(e){if(/quota/i.test(e.motivo))return estado('Se ha gastado el cupo de lecturas de hoy');if(/liveChatEnded|liveChatNotFound/.test(e.motivo))return estado('El chat ha terminado');if(++falla>2)estado('Reconectando con el chat');await espera(Math.min(60,3*2**falla))}}}
// Abierto desde el panel del iPhone: el panel lee el chat con la autorización que ya tiene, sin clave ni enlace
let PANEL='';if(location.hostname=='127.0.0.1'||location.hostname=='localhost'){const q=new URLSearchParams(location.search).get('panel');try{if(q)sessionStorage.dl_panel=q;PANEL=q||sessionStorage.dl_panel||''}catch{PANEL=q||''}if(q)history.replaceState(null,'',location.pathname)}
async function panel(ruta){let r;try{r=await fetch('/api/directo/'+ruta,{headers:{'X-Token':PANEL}})}catch{throw new Error('El panel no responde. Ciérralo y vuelve a abrirlo.')}const j=await r.json();if(!r.ok)throw Object.assign(new Error(j.error=='token'?'El panel se ha reiniciado. Ábrelo otra vez y pulsa «Directo».':j.error),{fin:j.fin||r.status==403});return j}
async function escuchaPanel(recibe=m=>comentario({id:'yt:'+m.id,nombre:m.nombre,texto:m.texto,hora:m.hora}),avisa=estado){const desde=Date.now();for(let pag='',falla=0;;){try{const j=await panel('mensajes?pagina='+encodeURIComponent(pag));pag=j.pagina;falla=0;avisa('');
      for(const m of j.mensajes)if(Date.parse(m.hora)>=desde-5000)recibe({id:m.id,nombre:m.nombre.replace(/^@/,''),texto:m.texto,hora:Date.parse(m.hora)});
      if(j.fin)return avisa('El directo ha terminado');await espera(j.espera)}
    catch(e){if(e.fin)return avisa(e.message);if(++falla>2)avisa('Reconectando con el chat');await espera(Math.min(60,3*2**falla))}}}
// ---- Directo desde el ordenador (OBS). La primera vez, el panel del iPhone pasa a OBS el permiso de YouTube; desde entonces la
// página busca sola el directo en marcha y lee su chat, sin el iPhone. El permiso se guarda solo en el navegador de OBS.
// Los datos van en la propia petición de conexión de PeerJS (metadata), así que llegan aunque la conexión directa no se pueda hacer.
// Cada envío usa claves de un solo uso (ECDH) y el código de diez cifras demuestra a cada uno quién es el otro: el servidor no puede leerlo.
const OBS=new URLSearchParams(location.search).has('obs'),guarda=(k,v)=>{try{if(v!==undefined)localStorage[k]=v;return localStorage[k]||''}catch{return ''}};
const LOCAL=location.hostname=='localhost'||location.hostname=='127.0.0.1',RED=LOCAL&&self.PRUEBA_RED||{},YT=LOCAL&&self.PRUEBA_YT||'',YTAPI=YT?YT+'/':'https://www.googleapis.com/youtube/v3/',YTTOK=YT?YT+'/token':'https://oauth2.googleapis.com/token';
const txt=x=>new TextEncoder().encode(x),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),de64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt()),azar=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');
const peerjs=()=>new Promise((ok,no)=>{if(self.Peer)return ok();const e=document.createElement('script');e.src='lib/peerjs.min.js';e.onload=ok;e.onerror=()=>no(new Error('No se ha podido cargar la conexión. Comprueba internet.'));document.head.append(e)});
async function claves(cod){   // del código salen el nombre para encontrarse y el secreto común; cuesta deducirlo a propósito
  const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:txt('dato-loco-directo-2'),iterations:600000},await crypto.subtle.importKey('raw',txt(cod),'PBKDF2',false,['deriveBits']),384));
  return{id:'dl'+[...b.slice(0,16)].map(x=>x.toString(16).padStart(2,'0')).join(''),s:b.slice(16)}}
const par=()=>crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveBits']),publica=async p=>b64(await crypto.subtle.exportKey('raw',p.publicKey));
async function sesion(p,otra,s,a,b){   // clave común de este envío y firma con la que OBS demuestra que tiene el código
  const z=await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',de64(otra),{name:'ECDH',namedCurve:'P-256'},false,[])},p.privateKey,256),h=await crypto.subtle.importKey('raw',z,'HKDF',false,['deriveBits']);
  const m=new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:s,info:txt(a+'|'+b)},h,512));
  return{k:await crypto.subtle.importKey('raw',m.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),firma:b64(m.slice(32))}}
function buzon(id,token,recibe,cambia){   // se vuelve a conectar solo
  let p,fin=false,t;const otra=()=>{if(fin)return;clearTimeout(t);t=setTimeout(abre,4000)},abre=()=>{const q=p=new Peer(id,{...RED,token});
    q.on('open',()=>cambia('bien'));q.on('connection',c=>{if(!fin&&c.metadata)recibe(c.metadata,c.peer);setTimeout(()=>c.close(),10000)});
    q.on('disconnected',()=>{if(fin||q.destroyed)return;cambia('sin red');q.destroy();otra()});
    q.on('error',e=>{if(fin)return;if(e.type=='unavailable-id')cambia('ocupado');else if(e.type=='peer-unavailable')cambia('nadie');else if(e.type!='webrtc'){cambia(e.type=='browser-incompatible'?'viejo':'sin red');q.destroy();otra()}})};abre();
  return{manda:(dst,metadata)=>{if(!p.open)return;const c=p.connect(dst,{metadata});c?.on('error',()=>{});setTimeout(()=>c?.close(),10000)},cierra:()=>{fin=true;clearTimeout(t);p.destroy()}}}
const LEE=6,CALMA=9,TOPE=9500;  // segundos entre lecturas (más despacio si nadie escribe) y unidades de YouTube al día, de 10.000. Subir vídeos gasta de otro cupo desde junio de 2026: unas 3 h 10 min, o 4 h 30 min con el chat callado
function gasta(n){const hoy=new Date(Date.now()-8*36e5).toISOString().slice(0,10),[d,u]=guarda('dl_cupo').split(' '),t=(d==hoy?+u:0)+n;if(t>TOPE)throw Object.assign(new Error(),{motivo:'quota'});guarda('dl_cupo',hoy+' '+t)}
let tok='',tokFin=0;
async function llave(p){if(tok&&Date.now()<tokFin)return tok;
  const r=await fetch(YTTOK,{method:'POST',body:new URLSearchParams({client_id:p.i,client_secret:p.s,refresh_token:p.r,grant_type:'refresh_token'})}),j=await r.json();
  if(!r.ok)throw Object.assign(new Error(),{motivo:j.error=='invalid_grant'?'permiso':j.error||''});tokFin=Date.now()+(j.expires_in-120)*1000;return tok=j.access_token}
async function yt(p,ruta,q,n){const t=await llave(p);gasta(n);const r=await fetch(YTAPI+ruta+'?'+new URLSearchParams(q),{headers:{Authorization:'Bearer '+t}}),j=await r.json();
  if(r.status==401)tok='';if(!r.ok)throw Object.assign(new Error(),{motivo:j.error?.errors?.[0]?.reason||''});return j}
// Resumen del directo: se guarda solo en el navegador de OBS y sale en pantalla cuando OBS deja de emitir (ya no lo ve el público)
const VACIO=()=>({v:2,ini:Date.now(),t:Date.now(),com:0,gente:{},cosas:{},sin:[],feos:0,hueco:0,huecoM:0,vistas:[],hu:{llenas:[],rotas:0,retos:0}});
let D=(()=>{try{const d=JSON.parse(guarda('dl_resumen'));if(d.v==2&&Date.now()-d.t<6e5)return d}catch{}return VACIO()})(),ultCom=Date.now();
const YO=(()=>{const q=new URLSearchParams(location.hash.slice(1)).get('yo');if(q)guarda('dl_yo',q.toLowerCase().replace(/@/g,''));return(guarda('dl_yo')||'').split(',').filter(Boolean)})(),mia=a=>a.isChatOwner||YO.includes(a.displayName.replace(/^@/,'').toLowerCase());
const guardaD=()=>{D.t=Date.now();guarda('dl_resumen',JSON.stringify(D))},minD=t=>Math.round((t-D.ini)/6e4),mideH=()=>{const h=Date.now()-ultCom;if(h>D.hueco){D.hueco=h;D.huecoM=minD(ultCom)}};
function apunta(id,nombre,texto){const t=limpia(texto),k=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t)),y=Date.now();mideH();ultCom=y;D.com++;const g=D.gente[id]||={n:nombre.slice(0,18),c:0,a:y};g.c++;g.z=y;
  if(fea(t))D.feos++;else if(modo=='cohete'&&k)D.cosas[k]=(D.cosas[k]||0)+1;else if((modo=='cohete'||!/^\D{0,4}\d+\D{0,4}$/.test(t))&&D.sin.length<300)D.sin.push(texto.slice(0,60));guardaD()}
function resumen(){mideH();guardaD();const e=$('resumen'),n=Object.values(D.gente),l=(b,t)=>{const p=document.createElement('p'),q=document.createElement('b');q.textContent=b+': ';p.append(q,t);return p},V=D.vistas,pico=V.reduce((a,b)=>b[1]>a[1]?b:a,[0,0]);
  const h=document.createElement('h2');h.textContent='Resumen del directo';
  // bajones: cuántos había y cuántos quedaban tres minutos después
  const caen=V.map(([m,x])=>[m,x,Math.min(...V.filter(y=>y[0]>=m&&y[0]<=m+3).map(y=>y[1]))]).filter(c=>c[1]-c[2]>1).sort((a,b)=>(b[1]-b[2])-(a[1]-a[2])).reduce((a,c)=>a.length<3&&a.every(x=>Math.abs(x[0]-c[0])>3)?[...a,c]:a,[]).sort((a,b)=>a[0]-b[0]);
  const cada=[];for(let m=0;m<=(V.at(-1)?.[0]||0);m+=5){const x=V.filter(y=>y[0]>=m&&y[0]<m+5);if(x.length)cada.push(`${m}′ ${Math.max(...x.map(y=>y[1]))}`)}
  const c=Object.entries(D.cosas).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`${k} ${v}`).join(', '),g=n.sort((a,b)=>b.c-a.c).slice(0,9).map(x=>{const q=Math.round((x.z-x.a)/6e4);return`${x.n} ${x.c} (min ${minD(x.a)}${q?` al ${minD(x.z)}`:''})`}).join(' · ');
  e.replaceChildren(h,l('Juego',{hucha:'La hucha exacta',cohete:'El cohete de Lolo',dato:'¿Dato o mentira?',dibuja:'¿Qué dibuja Lolo?',puerta:'¿Lo dejas pasar?'}[modo]+`, ${minD(Date.now())} min`),l('Espectadores a la vez',V.length?`máximo ${pico[1]} (min ${pico[0]}), media ${Math.round(V.reduce((a,b)=>a+b[1],0)/V.length)}`:'sin datos'),...(V.length?[l('Máximo cada 5 min',cada.slice(-24).join(' · ')),l('Cuándo se fue la gente',caen.map(x=>`min ${x[0]}, de ${x[1]} a ${x[2]}`).join(' · ')||'sin bajones claros')]:[]),
    l('Comentarios sin contar los tuyos',`${D.com} de ${n.length} ${n.length==1?'persona':'personas'}; ${n.filter(x=>x.c>1).length} repitieron`),l('Rato más largo sin comentarios',`${Math.round(D.hueco/6e4)} min, desde el ${D.huecoM}`),
    ...(modo=='hucha'?[l('Huchas llenas',D.hu.llenas.length+(D.hu.llenas.length?` (de ${D.hu.llenas.slice(-8).join(', ')})`:'')+`. Reventadas: ${D.hu.rotas}. Retos superados: ${D.hu.retos}`)]:modo=='puerta'?[l('Visitas',`${D.di?.visitas||0}. Del chat en la cola: ${D.di?.cola||0}. Votos: ${D.di?.votos||0}, con retraso ${D.di?.tarde||0}. Líos: ${D.di?.lios||0}. Fiestas completas: ${D.di?.fiestas||0}`)]:modo=='dibuja'?[l('Dibujos',`${D.di?.hechos||0}. Aciertos a tiempo: ${D.di?.bien||0}. Aciertos que llegaron con retraso: ${D.di?.tarde||0}`)]:modo=='cohete'?[l('Transformaciones',c||'ninguna')]:[]),
    l('Quién comentó, cuánto y cuándo',g||'nadie'),...(D.feos?[l('Ocultados por el filtro',String(D.feos))]:[]),...(D.sin.length?[l(modo=='cohete'?'Sin transformación':'Otros mensajes',D.sin.slice(modo!='hucha'&&modo!='dato'?-20:-10).join(' · '))]:[]));
  const f=document.createElement('p');f.textContent='Haz una captura y pásasela a Claude. Se quita al volver a emitir o con «Actualizar».';e.append(f);e.hidden=false}
addEventListener('obsStreamingStopped',()=>{if(OBS&&guarda('dl_permiso'))resumen()});
addEventListener('obsStreamingStarted',()=>{directoNuevo();$('resumen').hidden=true;D=VACIO();ultCom=Date.now()});
// Cada directo empieza de cero (hucha pequeña, dibujos de estreno); recargar a mitad del mismo directo conserva la hucha
let empezar=false;function directoNuevo(){guarda('dl_hucha','');empezar=true;DJ?.nuevo()}
async function solo(p){   // busca el directo, lee su chat y, cuando acaba, espera al siguiente
  const desde=Date.now();let chat='',video='',cuenta=0,pag='',falla=0,busca=0,vistos=new Map(),emite=null;const deja=()=>{vistos.set(chat,Date.now());chat=''};
  for(;;)try{
    if(!chat){const j=await yt(p,'liveBroadcasts',{part:'snippet,status',...(busca%2?{mine:true}:{broadcastStatus:'active',broadcastType:'all'}),maxResults:busca%2?25:5},1);
      chat=j.items?.filter(b=>!(busca%2)||/^(live|liveStarting|testing)$/.test(b.status?.lifeCycleStatus)).find(b=>b.snippet.liveChatId&&Date.now()-(vistos.get(b.snippet.liveChatId)||0)>6e4);video=chat?.id||'';if(video){const v=guarda('dl_video');if(v&&v!=video)directoNuevo();guarda('dl_video',video)}chat=chat?.snippet.liveChatId||'';falla=0;pag='';
      if(!chat){try{self.obsstudio?.getStatus?.(x=>emite=x?.streaming)}catch{}estado(emite&&busca>5?'Buscando el chat de tu directo':'');await espera(busca++<120?10:60);continue}
      estado('Chat conectado');setTimeout(()=>{if($('estado').textContent=='Chat conectado')estado('')},4000);busca=0}
    const j=await yt(p,'liveChat/messages',{part:'snippet,authorDetails',liveChatId:chat,maxResults:200,...(pag&&{pageToken:pag})},5);
    if(falla>2)estado('');pag=j.nextPageToken||'';falla=0;
    for(const m of j.items||[])if(m.snippet.displayMessage&&Date.parse(m.snippet.publishedAt)>=desde-5000){if(!mia(m.authorDetails))apunta(m.authorDetails.channelId,m.authorDetails.displayName,m.snippet.displayMessage);comentario({id:'yt:'+m.authorDetails.channelId,nombre:m.authorDetails.displayName.replace(/^@/,''),texto:m.snippet.displayMessage,hora:Date.parse(m.snippet.publishedAt)})}
    if(video&&Date.now()-cuenta>6e4){cuenta=Date.now();yt(p,'videos',{part:'liveStreamingDetails',id:video},1).then(v=>{const n=+v.items?.[0]?.liveStreamingDetails?.concurrentViewers;if(n>=0){D.vistas.push([minD(Date.now()),n]);guardaD()}}).catch(()=>{})}
    if(j.offlineAt)deja()
    await espera(Math.max(performance.now()-ultHab>9e4?CALMA:LEE,(j.pollingIntervalMillis||0)/1000))}
  catch(e){const m=e.motivo||'';
    if(m=='permiso'){guarda('dl_permiso','');tok='';estado('');return empareja()}
    if(/quota/i.test(m)){estado('El chat vuelve mañana');await espera(900);if(guarda('dl_cupo').startsWith(new Date(Date.now()-8*36e5).toISOString().slice(0,10)))continue;estado('');continue}
    if(/liveChatEnded|liveChatNotFound|liveChatDisabled/.test(m)){deja();if(/Disabled/.test(m))estado('El directo tiene el chat desactivado');await espera(LEE);continue}
    if(/liveStreamingNotEnabled/.test(m))estado('El canal no tiene activados los directos');else if(++falla>2)estado('Reconectando con el chat');
    await espera(Math.min(60,3*2**falla))}}
async function empareja(){   // OBS recibe el permiso. El código dura un día y no cambia al recargar
  await peerjs();  const c=$('codigo');c.hidden=false;c.textContent='Preparando el código…';
  for(;;){let[cod,token,dia]=guarda('dl_codigo').split(' ');
    if(!/^\d{10}$/.test(cod)||!token||Date.now()-dia>864e5){cod=[...crypto.getRandomValues(new Uint32Array(10))].map(x=>x%10).join('');token=azar(16);guarda('dl_codigo',`${cod} ${token} ${Date.now()}`)}
    const{id,s}=await claves(cod),yo=await par(),b=await publica(yo),ver=`Código para el iPhone: ${cod.slice(0,3)} ${cod.slice(3,6)} ${cod.slice(6,8)} ${cod.slice(8)}`;
    const v=await new Promise(ok=>{const z=buzon(id,token,async(d,de)=>{try{
          const x=await sesion(yo,d.p,s,d.p,b);if(d.t=='hola')return z.manda(de,{t:'aqui',p:b,f:x.firma});
          const v=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:de64(d.iv)},x.k,de64(d.d))));if(!v.i||!v.s||!v.r)return;
          const t=JSON.stringify({i:v.i,s:v.s,r:v.r});guarda('dl_permiso',t);z.manda(de,{t:guarda('dl_permiso')==t?'ok':'temporal'});setTimeout(()=>z.cierra(),20000);ok(v)}catch{}},
        q=>{if(q=='bien')c.textContent=ver;else if(q=='sin red')c.textContent='Sin conexión para el código. Reintentando…';else if(q=='viejo')c.textContent='Este OBS no permite conectar el iPhone';else if(q=='ocupado'){z.cierra();ok(null)}})});
    guarda('dl_codigo','');if(!v)continue;   // si otro usa ese código, se cambia
    c.textContent='Chat conectado';setTimeout(()=>c.hidden=true,4000);return solo(v)}}
async function ordenador(){let p;try{p=JSON.parse(guarda('dl_permiso'))}catch{}return p?.r?solo(p):empareja()}
let busca=0;
async function iphone(cod){   // el iPhone manda el permiso, una sola vez; sigue probando hasta que OBS contesta o se escribe otro código
  const yo=++busca,di=t=>{if(yo==busca)$('paso').textContent=t};di('Conectando…');await peerjs();
  const v=await panel('permiso'),{id,s}=await claves(cod),mio=await par(),a=await publica(mio);if(yo!=busca)return;let carta=null,nadie=0,red='',ultimo='';
  await new Promise(ok=>{const z=buzon('dl'+azar(16),azar(16),async(d,de)=>{if(de!=id||yo!=busca)return;
        if(d.t=='aqui'){if(ultimo==d.p)return;let x;try{x=await sesion(mio,d.p,s,a,d.p)}catch{return}if(x.firma!=d.f)return;ultimo=d.p;const iv=crypto.getRandomValues(new Uint8Array(12));
          carta={t:'permiso',p:a,iv:b64(iv),d:b64(await crypto.subtle.encrypt({name:'AES-GCM',iv},x.k,txt(JSON.stringify(v))))};di('OBS encontrado. Enviando el permiso…');z.manda(id,carta)}
        else if(carta&&(d.t=='ok'||d.t=='temporal')){acaba();$('pc').hidden=true;$('inicio').classList.add('pasando');di(d.t=='ok'?'Listo. OBS ya lee el chat solo. Puedes cerrar el panel y no lo necesitas en los próximos directos.':'Conectado, pero OBS no ha podido guardar el permiso y lo pedirá otra vez al cerrarse.')}},
      q=>{red=q=='sin red'?q:'';if(q=='bien')toca();if(q=='nadie'&&++nadie>1){carta=null;ultimo='';di('OBS no contesta con ese código. Compara los diez números con los que salen ahora en el juego. Sigo buscando…')}if(red)di('El iPhone no llega a internet para buscar OBS. Si usas una VPN, quítala. Sigo probando…')});
    const toca=()=>{if(yo!=busca)return acaba();if(red)return;if(!nadie&&!carta)di('Buscando OBS…');z.manda(id,carta||{t:'hola',p:a})},cada=setInterval(toca,4000),acaba=()=>{clearInterval(cada);z.cierra();ok()}})}
// Dentro de Claude no se puede llamar a YouTube: ahí solo aparece el ensayo
if(PANEL){$('real').hidden=false;$('real').classList.add('panel');$('enlace').required=$('clave').required=false;$('pc').hidden=false;$('pide').textContent='Con tu directo de YouTube ya en marcha:';$('irreal').textContent='Emitir desde este iPhone'}
else fetch(API+'/videos').then(()=>{$('real').hidden=false},()=>{});
try{$('enlace').value=localStorage.dl_enlace||'';$('clave').value=localStorage.dl_clave||''}catch{}
$('f').onsubmit=e=>{e.preventDefault();const v=$('txt').value.trim();if(v)comentario({id:'yo',nombre:'Tú',texto:v});$('txt').value=''};
$('pc').onsubmit=async e=>{e.preventDefault();const c=$('cod').value.replace(/\D/g,'');$('aviso').textContent='';if(c.length!=10){$('aviso').textContent='El código tiene diez números. Sale en el juego abierto en OBS.';return}
  iphone(c).catch(x=>{busca++;$('paso').textContent='';$('aviso').textContent=x.message})};
async function empieza(real){
  $('ir').disabled=$('irreal').disabled=true;$('aviso').textContent='';
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}   // en iPhone, que suene aunque esté en silencio
  if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=256;an.connect(ac.destination)}ac.resume();filtro=$('filtro').checked;modo=document.querySelector('[name=modo]:checked').value;decorado();document.body.dataset.modo=modo;
  try{let con;if(OBS);else if(real&&PANEL)await panel('conecta');else if(real){const l=$('enlace').value.trim(),k=$('clave').value.trim();con=await conecta(l,k);try{localStorage.dl_enlace=l;localStorage.dl_clave=k}catch{}}
    const datos=await(await fetch(modo=='dato'?'datos.json?v=15':modo=='hucha'?'hucha.json?v=12':modo=='puerta'?'puerta.json?v=20':modo=='dibuja'?'dibuja.json?v=20':'cohete.json?v=16')).json().catch(()=>{throw new Error('No se ha podido cargar el directo. Recarga la página.')});await document.fonts.load('44px Lilita');
    if(real)for(const i of['f','ensayo','feed'])$(i).hidden=true;
    $('inicio').hidden=true;$('juego').hidden=false;sacaPandi();pintaE();invita();setInterval(base,230);
    const luz=()=>navigator.wakeLock?.request('screen').catch(()=>{});luz();document.addEventListener('visibilitychange',()=>{if(!document.hidden){luz();ac.resume()}});
    if(OBS)ordenador().catch(e=>estado(e.message));else if(real&&PANEL)escuchaPanel();else if(real)escucha(con);else ensayo();if(modo=='puerta'){DJ=creaPuerta({T,S,C,L,PANDI,G,$,pinta,nota,di,carga,espera,asciende,NV,aFlota,salta,suelta,fuegos,FIESTA,globo,quita,muta,viste,tira,rotulo,DISFRAZ,guarda,fuera,cuentaD:k=>{(D.di||={})[k]=(D.di[k]||0)+1;guardaD()},esc:{agua,patos,tiembla:s=>temblor=Math.max(temblor,s),abre:v=>abre=v,gesto:()=>gesto=1,cuenta:(f,d)=>{barraT=[f,d]}},pon,caja,cil,baraja,chof,quieto,TX,CX});DJ.juega(datos)}else if(modo=='dibuja'){DJ=creaDibuja({T,S,L,PANDI,G,$,pinta,nota,di,carga,espera,asciende,NV,aFlota,salta,suelta,fuegos,FIESTA,globo,muta,DISFRAZ,guarda,enFiesta,fuera,cuentaD:k=>{(D.di||={})[k]=(D.di[k]||0)+1;guardaD()},gesto:()=>gesto=1,pon,caja,baraja});DJ.juega(datos)}else({cohete:vuelo,hucha,dato:partida})[modo](datos)}
  catch(e){$('ir').disabled=$('irreal').disabled=false;$('aviso').textContent=e.message}}
for(const m of document.querySelectorAll('[name=modo]'))m.onchange=()=>{modo=m.value;decorado()};
$('ir').onclick=()=>empieza(false);$('real').onsubmit=e=>{e.preventDefault();empieza(true)};
// En OBS (?obs) empieza solo. ?obs=dato abre «¿Dato o mentira?». En un navegador normal, el primer clic activa el sonido.
if(OBS){const q=new URLSearchParams(location.search).get('obs');if(/^(dato|hucha|dibuja|puerta)$/.test(q))document.querySelector(`[value=${q}]`).checked=true;addEventListener('pointerdown',()=>ac?.resume());empieza(true)}
