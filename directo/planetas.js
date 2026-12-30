// Los viajes: cada planeta con su dibujo y su dato. El público lo elige escribiendo su nombre.
import * as T from 'three';
export const PLANETAS=[
 {id:'luna',n:'la Luna',re:/\bluna\b|\bmoon\b/,d:'Aquí pesas seis veces menos',c:['#d9d9e3','#b4b4c4','#8f8fa3'],t:'crater'},
 {id:'marte',n:'Marte',re:/\bmarte\b|\bmars\b/,d:'Aquí las puestas de sol son azules',c:['#e2683c','#c24d28','#f09a63'],t:'crater'},
 {id:'jupiter',n:'Júpiter',re:/jupiter/,d:'Aquí dentro cabrían 1.300 Tierras',c:['#f1d9b5','#c98a55','#e8b98a','#a8623c'],t:'banda',m:'#c8432a'},
 {id:'saturno',n:'Saturno',re:/saturn/,d:'Pesa tan poco para su tamaño que flotaría en el agua',c:['#f3dca2','#dcb974','#f8ebc5'],t:'banda',a:1},
 {id:'venus',n:'Venus',re:/venus/,d:'Aquí un día dura más que un año',c:['#f6d27a','#e9a94c','#fbe6ad'],t:'banda'},
 {id:'neptuno',n:'Neptuno',re:/neptun/,d:'Aquí soplan vientos de 2.000 kilómetros por hora',c:['#3b6cf0','#2a4fd0','#6fa0ff'],t:'banda',m:'#1d348f'},
 {id:'pluton',n:'Plutón',re:/pluton|\bpluto\b/,d:'Tiene una mancha con forma de corazón',c:['#cdae8c','#a88462','#e2cbb0'],t:'crater',h:1},
 {id:'urano',n:'Urano',re:/\buran/,d:'Es el planeta que gira tumbado',c:['#9fe8e6','#7fd4d6','#c2f4f0'],t:'banda',g:1.5},
 {id:'mercurio',n:'Mercurio',re:/mercuri/,d:'Aquí un año dura 88 días',c:['#a99f97','#857b75','#c9c0b8'],t:'crater'}];
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const azar=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
function piel(p){return p.piel??=lienzo(1024,512,x=>{const r=azar(p.id.length*977+7);x.fillStyle=p.c[0];x.fillRect(0,0,1024,512);
  if(p.t=='banda'){for(let y=0,i=0;y<512;i++){const h=16+r()*40;x.fillStyle=p.c[i%p.c.length];x.beginPath();x.moveTo(0,y);for(let k=0;k<=1024;k+=32)x.lineTo(k,y+Math.sin(k/1024*Math.PI*8+i)*5);x.lineTo(1024,y+h+8);x.lineTo(0,y+h+8);x.fill();y+=h}if(p.m){x.fillStyle=p.m;for(const o of[250,762]){x.beginPath();x.ellipse(o,320,62,34,0,0,7);x.fill()}}}
  else{for(let i=0;i<90;i++){const a=8+r()*r()*70,u=r()*1024,v=r()*512;for(const o of[-1024,0,1024]){x.fillStyle=p.c[1+i%2];x.globalAlpha=.7;x.beginPath();x.arc(u+o,v,a,0,7);x.fill()}}x.globalAlpha=1;if(p.h){x.fillStyle='#fff3e0';for(const o of[250,762]){x.beginPath();x.moveTo(o,360);x.bezierCurveTo(o-150,270,o-80,170,o,230);x.bezierCurveTo(o+80,170,o+150,270,o,360);x.fill()}}}})}
export function espacio(S,Y){   // escena aparte, muy por encima del plató
  const noche=lienzo(4,512,x=>{const g=x.createLinearGradient(0,0,0,512);[[0,'#090528'],[.6,'#24106b'],[1,'#4a1c96']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,4,512)});
  const gr=new T.Group();gr.position.y=Y;gr.visible=false;S.add(gr);const r=azar(42),v=[];for(let i=0;i<420;i++)v.push((r()-.5)*44,(r()-.5)*52,-16-r()*8);
  const e=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(v,3)),new T.PointsMaterial({color:'#fff',size:.16,fog:false}));gr.add(e);
  const bola=new T.Mesh(new T.SphereGeometry(3.3,56,36),new T.MeshStandardMaterial({map:noche,roughness:.85,fog:false}));bola.position.set(.7,3.1,-6);gr.add(bola);
  const aro=new T.Mesh(new T.RingGeometry(4,6.2,72),new T.MeshBasicMaterial({color:'#e9cf94',side:T.DoubleSide,transparent:true,opacity:.85,fog:false}));aro.rotation.set(1.25,.25,0);bola.add(aro);let dia=null;
  return{entra(p){dia=S.background;S.background=noche;gr.visible=true;bola.material.map=piel(p);bola.rotation.set(.15,2.2,p.g||.15);aro.visible=!!p.a;bola.scale.setScalar(p.a?.72:p.id=='jupiter'?1.18:1)},sale(){S.background=dia;gr.visible=false},cuadro(dt){bola.rotateY(dt*.16);e.position.x=(e.position.x+dt*.12)%2}}}
