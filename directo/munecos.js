// Muñecos de bloques: cada persona es una malla de cuerpo + brazos y piernas, con colores por vértice.
import * as T from 'three';
import {RoundedBoxGeometry as RB} from './lib/RoundedBoxGeometry.js';
export const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.5});
const col=new T.Color();
export const caja=(w,h,d,r=.05)=>new RB(w,h,d,3,Math.min(r,w/2.1,h/2.1,d/2.1));
export const bola=(r,a=18,b=12)=>new T.SphereGeometry(r,a,b);
export const cil=(a,b,h,n=20)=>new T.CylinderGeometry(a,b,h,n);
// piezas: [geometría, color, x,y,z, rx,ry,rz, sx,sy,sz]
export function une(ps){
  const P=[],N=[],C=[];
  for(const [g,c,x=0,y=0,z=0,a=0,b=0,e=0,sx=1,sy=1,sz=1] of ps){
    const q=(g.index?g.toNonIndexed():g.clone());
    q.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(a,b,e)),new T.Vector3(sx,sy,sz)));
    const p=q.attributes.position.array,n=q.attributes.normal.array;col.set(c);
    for(let i=0;i<p.length;i++){P.push(p[i]);N.push(n[i])}
    for(let i=0;i<p.length;i+=3)C.push(col.r,col.g,col.b);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));
  return g;
}
const ROPA=['#ff5a3c','#ffb400','#19b36b','#1497e8','#e83e8c','#00b5ad','#f77f00','#3f5bff'],PIEL=['#ffd3ad','#e8a878','#b97747','#7d4a2b'],PELO=['#2b1a14','#5a3218','#c9862b','#d9482b','#151515'],PANT=['#26315f','#3b3b46','#5b3d2a','#1f5a86'];
export const DISFRAZ={astronauta:/astronaut/,pirata:/pirata/,rey:/\b(rey|reina|princesa|principe|vip|rico|rica|millonari[oa]|dinero)\b/,gallina:/gallin|pollo/,bruja:/\bbruj/,chef:/\b(chef|cociner)/,robot:/robot/,payaso:/payas/,piloto:/pilot/,fantasma:/fantasm|\bmied/,
  // propio, no copia a nadie: enmascarado de lucha libre para quien pide héroes o personajes de dibujos
  luchador:/goku|vegeta|dragon ?ball|naruto|luffy|saiya|\banime|super ?heroe|heroe|spider|batman|superman|hulk|\bninja|luchador|sonic\b|mario\b|pikachu|pokemon/,
  // cosas: el muñeco entero se convierte en el objeto
  taco:/\btacos?\b|\btaquitos?\b|burrito|nachos|quesadilla/,hamburguesa:/hamburgues|burger|big ?mac/,cerdo:/\bcerd|cochin|\bpuerc|marran|chanch|gorrin|\bbacon/,perro:/\bperr[oa]s?\b|perrit|\bguau\b|cachorr|\bdog/,montana:/montan|\bmonte\b|volcan|everest|\bcerro/,dinosaurio:/dinosaur|\bdino\b|t ?rex|dragon/,
  maleta:/malet|vacacion|viaj|\bjefe|\blunes\b|trabaj|curro|\bhuy|escap/,corazon:/corazon|\bamor|enamor|novi[oa]|\bex\b|\bbeso/,croqueta:/croquet|abuel|tortilla|jamon/,pizza:/pizz|hambre|\bcomer|\bcena/,balon:/balon|futbol|\bgol\b|messi|cristiano|madrid|\bbarca|\bbetis|\batleti/,cactus:/cactus|desierto|\bplanta/,movil:/\bmovil|telefono|tiktok|youtube|iphone|android|\bwifi/,regalo:/regal|cumple|navidad|reyes magos/,marciano:/marcian|extraterr|\balien|\bovni|\bmarte\b/,gato:/\bgat[oa]|michi|\bmiau/};
function cabeza(p,piel,pelo,y=1.24){
  p.push([caja(.5,.48,.46,.12),piel,0,y,0]);
  for(const s of[-1,1])p.push([bola(.055,12,8),'#ffffff',s*.11,y+.03,.225,0,0,0,1,1.15,.4],[bola(.034,10,8),'#1b1020',s*.11,y+.025,.247,0,0,0,1,1.15,.4]);
  p.push([caja(.15,.035,.03,.012),'#7a2a2a',0,y-.12,.226]);
  if(pelo)p.push([caja(.54,.17,.5,.07),pelo,0,y+.2,-.02],[caja(.54,.3,.14,.06),pelo,0,y+.1,-.2]);
}
function rostro(p,y,z,e=1){for(const s of[-1,1])p.push([bola(.1*e,16,10),'#ffffff',s*.15*e,y,z,0,0,0,1,1.2,.45],[bola(.055*e,12,8),'#1b1020',s*.14*e,y-.01,z+.035,0,0,0,1,1.2,.5]);p.push([bola(.07*e,12,8),'#7a1f2a',0,y-.21*e,z,0,0,0,1.2,.7,.4])}
const disco=(r,g)=>cil(r,r,g,28).rotateX(Math.PI/2);
const COSAS={
  maleta(p){p.push([caja(.8,.95,.42,.12),'#ff4fa0',0,.95,0],[caja(.06,.18,.08,.03),'#8a8fa3',-.17,1.5,0],[caja(.06,.18,.08,.03),'#8a8fa3',.17,1.5,0],[caja(.42,.07,.1,.03),'#4a4f63',0,1.6,0]);for(const x of[-.27,.27])p.push([caja(.05,.96,.44,.02),'#d92f80',x,.95,0]);rostro(p,1.06,.22);return['#ff4fa0',.46]},
  pizza(p){p.push([disco(.55,.16),'#d98a3a',0,1.02,0],[disco(.48,.2),'#ffd24a',0,1.02,.005]);for(const[x,y]of[[-.3,.25],[.3,.22],[-.33,-.12],[.33,-.15],[0,.36],[0,-.36]])p.push([disco(.085,.03),'#d8362a',x,1.02+y,.115]);rostro(p,1.06,.12);return['#d98a3a',.6]},
  balon(p){p.push([bola(.5,28,20),'#ffffff',0,1,0]);for(const[a,b]of[[0,1.5],[1.05,.2],[-1.05,.2],[.6,-.95],[-.6,-.95],[2.2,.3],[-2.2,.3]])p.push([bola(.15,8,6),'#1b1b26',.44*Math.sin(a)*Math.cos(b),1+.44*Math.sin(b),.44*Math.cos(a)*Math.cos(b)]);rostro(p,1.06,.49,.95);return['#ffffff',.52]},
  corazon(p){const h=new T.Shape();h.moveTo(0,-.55);h.bezierCurveTo(-.95,.1,-.55,.65,0,.25);h.bezierCurveTo(.55,.65,.95,.1,0,-.55);p.push([new T.ExtrudeGeometry(h,{depth:.2,bevelSize:.07,bevelThickness:.07,bevelSegments:4,curveSegments:14}),'#ff2b55',0,1.05,-.1]);rostro(p,1.1,.18);return['#ff2b55',.56]},
  croqueta(p){p.push([new T.CapsuleGeometry(.36,.55,8,24),'#c9822e',0,1,0]);for(let i=0;i<46;i++){const a=i*2.4,y=-.55+1.1*i/45;p.push([caja(.07,.05,.06,.015),i%2?'#e3a34c':'#a8641d',.36*Math.cos(a)*(Math.abs(y)>.4?.8:1),1+y,.36*Math.sin(a)*(Math.abs(y)>.4?.8:1),a,a])}rostro(p,1.12,.34);return['#c9822e',.4]},
  cactus(p){p.push([new T.CapsuleGeometry(.3,.6,8,20),'#2faa4f',0,1.05,0]);for(let i=0;i<10;i++){const a=i*.628;p.push([caja(.03,.8,.03,.01),'#1f8a3c',.3*Math.cos(a),1.05,.3*Math.sin(a)])}p.push([bola(.13),'#ff5fa8',.08,1.68,0],[bola(.1),'#ffd21f',.08,1.76,.02]);rostro(p,1.2,.29);return['#2faa4f',.38]},
  movil(p){p.push([caja(.68,1.15,.15,.07),'#20222e',0,1.05,0],[caja(.58,.98,.03,.01),'#35c6ff',0,1.05,.075],[caja(.2,.04,.03,.01),'#20222e',0,1.5,.09]);rostro(p,1.14,.1);return['#20222e',.42]},
  regalo(p){p.push([caja(.82,.75,.7,.05),'#ff3b4e',0,.88,0],[caja(.9,.18,.78,.05),'#ff5a6a',0,1.3,0],[caja(.16,.98,.8,.02),'#ffd21f',0,.9,-.02],[new T.TorusGeometry(.13,.05,8,18),'#ffd21f',-.14,1.48,0,0,0,.5],[new T.TorusGeometry(.13,.05,8,18),'#ffd21f',.14,1.48,0,0,0,-.5]);rostro(p,.98,.39);return['#ff3b4e',.47]},
  marciano(p){p.push([caja(.42,.5,.28,.12),'#7a49e0',0,.72,0],[bola(.36,24,18),'#5fd84a',0,1.3,0,0,0,0,1.15,1,.95]);for(const s of[-1,1])p.push([cil(.018,.018,.28),'#5fd84a',s*.16,1.72,0,0,0,-s*.3],[bola(.06),'#ffd21f',s*.2,1.87,0]);p.push([bola(.17,20,14),'#ffffff',0,1.36,.28,0,0,0,1,1,.6],[bola(.09,14,10),'#1b1020',0,1.36,.37,0,0,0,1,1,.5],[bola(.08),'#7a1f2a',0,1.12,.3,0,0,0,1.5,.5,.4]);return['#5fd84a',.3]},
  gato(p){p.push([caja(.46,.5,.32,.12),'#ff9a3d',0,.74,0],[caja(.62,.5,.48,.16),'#ff9a3d',0,1.25,0],[bola(.12),'#ffe3c2',0,1.15,.22,0,0,0,1.4,.8,.6],[bola(.035),'#e0506a',0,1.2,.3]);for(const s of[-1,1]){p.push([new T.ConeGeometry(.12,.24,4),'#ff9a3d',s*.2,1.58,0,0,.78],[bola(.055,12,8),'#1b1020',s*.14,1.31,.235,0,0,0,1,1.3,.5]);for(const y of[1.12,1.18])p.push([caja(.2,.012,.012,.004),'#ffffff',s*.3,y,.25,0,0,s*.12])}for(const x of[-.12,0,.12])p.push([caja(.05,.15,.05,.02),'#d96f14',x,1.46,.16]);p.push([new T.TorusGeometry(.24,.06,8,16,2.6),'#ff9a3d',.12,.72,-.3,0,1.57]);return['#ff9a3d',.33]}
};
const pata=(p,c,s)=>p.push([caja(.46,.5,.32,.12),c,0,.74,0],[caja(.62,.5,.48,.16),c,0,1.25,0]),ojos=(p,y,z,d=.14)=>{for(const s of[-1,1])p.push([bola(.055,12,8),'#1b1020',s*d,y,z,0,0,0,1,1.3,.5],[bola(.018,8,6),'#ffffff',s*d+.015,y+.025,z+.03])};
Object.assign(COSAS,{
  taco(p){const h=new T.Shape();h.absarc(0,0,.62,0,Math.PI);h.lineTo(-.62,0);const g=()=>new T.ExtrudeGeometry(h,{depth:.07,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:22});p.push([g(),'#f2b53c',0,.78,.14,.1],[g(),'#dd9a25',0,.78,-.24,-.1]);for(let i=0;i<13;i++){const a=.15+i*.237,x=.58*Math.cos(a),y=.8+.6*Math.sin(a);p.push([bola(.11,10,8),['#4fc04a','#e5372f','#8a4a22','#ffe06a'][i%4],x,y,0,0,0,a])}rostro(p,1.06,.27);p.forEach(q=>q[3]-=.2);return['#dd9a25',.6]},
  hamburguesa(p){p.push([bola(.55,28,16),'#e0963a',0,1.15,0,0,0,0,1,.8,1],[cil(.57,.57,.1,28),'#4fc04a',0,1.07,0],[cil(.56,.56,.15,28),'#7a3d1c',0,.95,0],[caja(.86,.04,.86,.02),'#ffd21f',0,1.04,0,0,.78],[cil(.55,.48,.22,28),'#e0963a',0,.78,0]);for(let i=0;i<14;i++){const a=i*2.4,q=.12+.025*i;p.push([bola(.028,6,5),'#fff1c9',q*Math.cos(a),1.16+.44*Math.sqrt(Math.max(0,1-(q/.55)**2)),q*Math.sin(a)])}rostro(p,1.3,.46,.85);p.forEach(q=>q[3]-=.2);return['#e0963a',.58]},
  cerdo(p){pata(p,'#ff9fb8');p.push([cil(.15,.15,.12,20),'#ff7d9d',0,1.18,.28,1.57],[bola(.035),'#9c3350',-.055,1.18,.35],[bola(.035),'#9c3350',.055,1.18,.35],[new T.TorusGeometry(.09,.03,8,16),'#ff7d9d',0,.72,-.22]);for(const s of[-1,1])p.push([new T.ConeGeometry(.12,.2,4),'#ff7d9d',s*.22,1.55,.04,.5,.78,-s*.25]);ojos(p,1.36,.235,.17);return['#ff9fb8',.33]},
  perro(p){pata(p,'#b9773a');p.push([bola(.17),'#ffe3c2',0,1.13,.24,0,0,0,1.15,.85,.8],[bola(.065),'#1b1020',0,1.2,.38],[caja(.1,.13,.04,.02),'#ff6b86',0,.99,.34],[caja(.5,.08,.36,.03),'#e5372f',0,.98,0],[bola(.055),'#ffd21f',0,.93,.19],[caja(.08,.34,.08,.03),'#b9773a',0,.8,-.26,-.6]);for(const s of[-1,1])p.push([caja(.15,.42,.24,.06),'#7a4a20',s*.37,1.27,0,0,0,s*.16]);ojos(p,1.34,.235);return['#b9773a',.33]},
  montana(p){p.push([new T.ConeGeometry(.72,1.35,7),'#6f7d92',0,1.05,0],[new T.ConeGeometry(.335,.63,7),'#ffffff',0,1.43,0],[new T.ConeGeometry(.42,.7,6),'#5b677a',.42,.74,-.1],[new T.ConeGeometry(.38,.6,6),'#5b677a',-.44,.7,-.08]);for(const[x,z]of[[-.5,.36],[.5,.34],[.24,.52]])p.push([new T.ConeGeometry(.11,.28,8),'#2faa4f',x,.6,z]);rostro(p,.98,.44,.9);return['#6f7d92',.6]},
  dinosaurio(p){pata(p,'#3fbf5a');p.push([caja(.46,.26,.34,.1),'#3fbf5a',0,1.14,.3],[caja(.3,.36,.06,.03),'#d8f5a8',0,.72,.15],[new T.ConeGeometry(.16,.6,10),'#3fbf5a',0,.62,-.38,-1.9]);for(let i=0;i<4;i++)p.push([new T.ConeGeometry(.085,.2,4),'#ff8a1f',0,[1.58,1.46,1.0,.78][i],[-.02,-.24,-.2,-.24][i],[0,-.9,-1.4,-1.5][i]]);for(const x of[-.16,-.05,.06,.17])p.push([new T.ConeGeometry(.03,.07,4),'#ffffff',x,1.0,.45,Math.PI]);ojos(p,1.4,.235,.17);return['#3fbf5a',.33]}
});
export function persona(sem,dis){
  if(COSAS[dis]){const p=[],[c,ancho]=COSAS[dis](p),G=monta(une(p),c,'#ffffff',c);G.b.forEach((a,i)=>a.position.x=(i?1:-1)*ancho);return G}
  const r=k=>{const x=Math.sin(sem*12.9898+k*78.233)*43758.5453;return x-Math.floor(x)},de=(a,k)=>a[Math.floor(r(k)*a.length)];
  let ropa=de(ROPA,1),piel=de(PIEL,2),pelo=de(PELO,3),pant=de(PANT,4),mano=piel;const p=[],y=1.24;
  if(dis=='luchador'){ropa='#12b5a5';pant='#5a2fc2';piel='#5a2fc2';pelo=0;mano='#ffcf1f'}
  if(dis=='astronauta'){ropa=pant=mano='#f4f6fb'}
  if(dis=='gallina'){ropa='#fffaf0';pant='#ff9d1c';piel='#fffaf0';pelo=0;mano='#fffaf0'}
  if(dis=='robot'){ropa='#8fa3b5';piel='#b9c7d3';pant=mano='#5e7182';pelo=0}
  if(dis=='fantasma'){ropa=pant=piel=mano='#ffffff';pelo=0}
  if(dis=='chef')ropa='#ffffff';if(dis=='bruja'){ropa='#2a2238';piel='#9ccb5a'}if(dis=='piloto'){ropa='#1d2b5c';pant='#1d2b5c'}if(dis=='rey')ropa='#c81e3a';if(dis=='pirata')ropa='#e9e4d8';
  p.push([caja(.5,.52,.3,.08),ropa,0,.74,0]);cabeza(p,piel,pelo);
  if(dis=='pirata')p.push([caja(.64,.12,.56,.05),'#17141f',0,y+.27,0],[caja(.6,.26,.12,.05),'#17141f',0,y+.36,.2],[bola(.06),'#ffffff',0,y+.38,.26,0,0,0,1,1,.5],[caja(.15,.14,.04,.03),'#17141f',.11,y+.03,.25],[caja(.52,.08,.32,.03),'#c22a2a',0,.55,0]);
  if(dis=='rey'){p.push([cil(.25,.23,.16),'#ffc71f',0,y+.36,0]);for(let i=0;i<6;i++)p.push([new T.ConeGeometry(.07,.16,8),'#ffc71f',.2*Math.cos(i*1.047),y+.5,.2*Math.sin(i*1.047)]);p.push([caja(.62,.8,.08,.04),'#8e1230',0,.66,-.2],[caja(.6,.1,.4,.05),'#ffffff',0,1,0])}
  if(dis=='astronauta')p.push([new T.TorusGeometry(.31,.06,10,28),'#ff7a1a',0,y,.13],[bola(.36,20,14),'#f4f6fb',0,y+.02,-.13],[caja(.4,.5,.2,.06),'#c9d2e0',0,.78,-.24],[caja(.2,.12,.03,.01),'#1497e8',0,.82,.16]);
  if(dis=='gallina')p.push([new T.ConeGeometry(.07,.2,10),'#ff9d1c',0,y-.05,.31,1.57],...[-.1,0,.1].map((z,i)=>[bola(.085),'#e5252f',0,y+[.27,.32,.27][i],z]),[bola(.05),'#e5252f',0,y-.19,.24],[bola(.2),'#fffaf0',0,.8,-.26,.6,0,0,1,1.3,.7]);
  if(dis=='bruja')p.push([cil(.44,.44,.04,28),'#2a2238',0,y+.25,0],[new T.ConeGeometry(.25,.62,20),'#2a2238',0,y+.56,0],[cil(.26,.27,.09),'#ff8a1f',0,y+.31,0]);
  if(dis=='chef')p.push([cil(.25,.23,.22),'#ffffff',0,y+.34,0],[bola(.3),'#ffffff',0,y+.53,0,0,0,0,1,.6,1],[caja(.2,.1,.05,.03),'#ef2f45',0,.99,.15]);
  if(dis=='luchador'){p.push([caja(.6,.86,.06,.03),'#ff4d8d',0,.62,-.2],[caja(.54,.12,.34,.04),'#ffcf1f',0,.56,0],[disco(.12,.06),'#ff4d8d',0,.57,.17],[caja(.2,.1,.03,.02),'#ffd3ad',0,y-.12,.235],[bola(.06),'#ffcf1f',0,y+.17,.22]);for(const s of[-1,1])p.push([disco(.1,.02),'#12b5a5',s*.11,y+.03,.222],[new T.ConeGeometry(.08,.22,8),'#ffcf1f',s*.2,y+.32,0,0,0,-s*.35],[bola(.05,12,8),'#ffffff',s*.11,y+.03,.24,0,0,0,1,1.15,.5],[bola(.03,10,8),'#1b1020',s*.11,y+.025,.265,0,0,0,1,1.15,.4])}
  if(dis=='robot')p.push([cil(.02,.02,.2),'#5e7182',0,y+.33,0],[bola(.06),'#ff2f45',0,y+.45,0],[caja(.26,.2,.04,.02),'#17e0c0',0,.78,.15]);
  if(dis=='payaso'){p.push([bola(.075),'#ff2030',0,y-.03,.27]);for(const s of[-1,1])for(const h of[0,.14])p.push([bola(.15),'#ff6a00',s*.3,y+.05+h,-.03]);p.push([bola(.09),'#ffe13a',0,.75,.14],[caja(.34,.12,.1,.05),'#28c3ff',0,1,.16])}
  if(dis=='piloto')p.push([cil(.32,.27,.14),'#f6f8ff',0,y+.33,0],[cil(.28,.28,.08),'#1d2b5c',0,y+.24,0],[caja(.36,.03,.18,.012),'#111111',0,y+.21,.29,.25],[caja(.08,.26,.03,.01),'#ffc71f',0,.8,.15]);
  if(dis=='fantasma')p.push([cil(.3,.44,.92,24),'#ffffff',0,.62,0],[bola(.3),'#ffffff',0,y+.08,-.02],[bola(.05,12,8),'#101020',-.11,y+.03,.25],[bola(.05,12,8),'#101020',.11,y+.03,.25]);
  return monta(une(p),ropa,mano,pant);
}
function monta(cuerpo,manga,mano,pant,zap='#ffffff'){
  const G=new T.Group(),m=g=>{const x=new T.Mesh(g,mat);x.castShadow=true;return x};
  G.add(m(cuerpo));const br=une([[caja(.16,.42,.2,.06),manga,0,-.17,0],[caja(.15,.13,.18,.05),mano,0,-.42,0]]),pi=une([[caja(.21,.44,.24,.05),pant,0,-.2,0],[caja(.22,.12,.32,.05),zap,0,-.43,.03]]);
  G.b=[-1,1].map(s=>{const a=m(br);a.position.set(s*.34,.94,0);G.add(a);return a});
  G.p=[-1,1].map(s=>{const a=m(pi);a.position.set(s*.13,.49,0);G.add(a);return a});
  return G;
}
export function lolo(){
  const p=[[caja(.6,.62,.38,.14),'#7c4fdc',0,.8,0],[new T.TorusGeometry(.19,.075,10,24),'#6a40c8',0,1.1,0,1.57],[caja(.34,.17,.05,.03),'#6a40c8',0,.67,.185]];
  p.push([bola(.36,28,20),'#f0bd8e',0,1.45,0,0,0,0,1,1,.95]);
  for(const s of[-1,1])p.push([bola(.085),'#ffffff',s*.14,1.47,.3,0,0,0,1,1.2,.5],[bola(.05),'#1b1020',s*.14,1.465,.34,0,0,0,1,1.2,.5],[caja(.15,.035,.04,.015),'#4a2a1c',s*.14,1.6,.315,0,0,s*-.12]);
  p.push([bola(.045),'#e3a573',0,1.39,.355],[cil(.375,.375,.13,28),'#eab414',0,1.65,0],[bola(.36,24,12),'#ffcd28',0,1.67,0,0,0,0,1,.85,1],[bola(.1),'#ffffff',0,2.02,0]);
  const G=monta(une(p),'#7c4fdc','#f0bd8e','#2c3250');
  G.b.forEach((a,i)=>a.position.x=(i?1:-1)*.4);
  const b=new T.Mesh(une([[bola(.075,16,10),'#7a1f2a']]),mat);b.position.set(0,1.29,.315);b.scale.set(1,.2,.4);G.add(b);G.boca=b;
  return G;
}

export function cohete(){
  const p=[[cil(.72,.86,2.1,32),'#ffffff',0,1.6,0],[new T.ConeGeometry(.72,1.15,32),'#ff3b4e',0,3.22,0],[bola(.09),'#ffd21f',0,3.82,0],[cil(.88,.88,.2,32),'#ff3b4e',0,.62,0],[cil(.5,.66,.34,24),'#5b6178',0,.38,0],[cil(.745,.745,.14,32),'#ffd21f',0,2.5,0]];
  for(let i=0;i<3;i++){const a=i*2.094+.52;p.push([caja(.62,1,.14,.05),'#ff3b4e',.98*Math.cos(a),.72,.98*Math.sin(a),0,-a])}
  for(const[x,y]of[[-.36,2.08],[.36,2.08],[0,1.35]]){const z=Math.sqrt(.62-x*x);p.push([new T.TorusGeometry(.21,.055,10,24),'#ffd21f',x,y,z,0,x*1.4],[disco(.2,.05),'#35c6ff',x,y,z-.01,0,x*1.4])}
  const m=new T.Mesh(une(p),mat);m.castShadow=true;return m;
}
