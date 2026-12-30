import * as T from 'three';
import {persona,lolo,DISFRAZ,une,caja,cil,bola,mat} from './munecos.js';
const $=i=>document.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- Ajustes que se pueden tocar
const VOTAR=20, MAXIMO=40, AUSENTE=5;   // segundos de votación, muñecos a la vez, rondas sin escribir antes de irse
const FEAS=/put[ao]|mierd|coñ|gilip|cabr[oó]n|maric|zorr|subnormal|retras|nazi|hitler|violad|polla|follar|verga|pendej|nigg|fuck|bitch|porn|sexo?\b|matar|suicid|https?:|www\.|\.com/i;
// ---- Escena
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color('#4fb7ff');S.fog=new T.Fog('#4fb7ff',26,60);
const C=new T.PerspectiveCamera(38,9/16,.1,90);
S.add(new T.HemisphereLight('#ffffff','#5b8fd0',2));
const sol=new T.DirectionalLight('#fff1d0',2.6);sol.position.set(-6,14,9);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);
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
  pon([[cil(.2,.2,2.2),'#ffffff']],v?-1.75:1.75,-1.45,-1.45);return g});
const PL={1:plat[0],0:plat[1]};
const L=lolo();L.scale.setScalar(1.3);L.position.set(0,.65,-4.6);S.add(L);
// salpicaduras y confeti
const NP=260,part=new T.InstancedMesh(new T.BoxGeometry(.11,.11,.11),new T.MeshStandardMaterial({roughness:.6}),NP),P=[],M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),W=new T.Vector3();
part.frustumCulled=false;S.add(part);for(let i=0;i<NP;i++){P.push({t:0});part.setColorAt(i,new T.Color('#fff'))}
let ip=0;function suelta(x,y,z,n,f,cs,vy){for(let k=0;k<n;k++){const p=P[ip=(ip+1)%NP];Object.assign(p,{x,y,z,vx:(Math.random()-.5)*f,vy:vy*(.5+Math.random()*.6),vz:(Math.random()-.5)*f,t:1.6,r:Math.random()*6});part.setColorAt(ip,new T.Color(cs[k%cs.length]))}part.instanceColor.needsUpdate=true}
const FIESTA=['#ffcf1f','#ff4d6d','#22c3ff','#3fdc80','#ffffff'];
// ---- Sonido
let ac,an,volMusica,fuente;const buf={},nivel=new Uint8Array(256);
let voces;   // voces.json: cada frase en MP3, en base64
async function carga(id){if(!buf[id])buf[id]=(voces??=fetch('voces.json').then(r=>r.json())).then(v=>ac.decodeAudioData(Uint8Array.from(atob(v[id]),c=>c.charCodeAt(0)).buffer)).catch(()=>{buf[id]=null});return buf[id]}
async function di(id){const b=await carga(id);try{fuente?.stop()}catch{}if(!b)return 2.5;fuente=ac.createBufferSource();fuente.buffer=b;fuente.connect(an);fuente.start();return b.duration}
function nota(f,t=0,d=.12,g=.12,tipo='triangle',f2=f){const o=ac.createOscillator(),a=ac.createGain(),t0=ac.currentTime+t;o.type=tipo;o.frequency.setValueAtTime(f,t0);o.frequency.exponentialRampToValueAtTime(f2,t0+d);a.gain.setValueAtTime(g,t0);a.gain.exponentialRampToValueAtTime(.001,t0+d);o.connect(a).connect(ac.destination);o.start(t0);o.stop(t0+d)}
function chof(){const n=ac.sampleRate*.35,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.value=1400;g.gain.value=.22;s.connect(f).connect(g).connect(ac.destination);s.start()}
let paso=0;function base(){if(ac.state!='running'||document.hidden)return;const e=[0,4,7,12,9,7,4,2][paso%8],r=[196,220,165,175][(paso>>3)%4];nota(r*2**(e/12),0,.18,.022);if(paso%2==0)nota(r/2,0,.22,.05,'sine');paso++}
// ---- Público
const G=new Map();let ronda=0,fase='espera',fin=0,dura=1,act=null,cola=[];
const limpia=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const nombre=n=>{n=String(n).replace(/[\p{C}<>]/gu,'').trim().slice(0,14);return !n||FEAS.test(limpia(n))?'Invitado':n};
function rotulo(txt){const c=document.createElement('canvas');c.width=320;c.height=72;const x=c.getContext('2d');x.font='44px Lilita,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=11;x.lineJoin='round';x.strokeStyle='#1c1446';x.strokeText(txt,160,36,300);x.fillStyle='#fff';x.fillText(txt,160,36,300);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.renderOrder=5;s.scale.set(1.24,.28,1);return s}
function viste(g,d){const v=g.m;g.dis=d;g.m=persona(g.sem,d);if(v){g.m.position.copy(v.position);tira(v)}else g.m.position.set((Math.random()-.5)*5,-2,-4);S.add(g.m)}
function tira(m){S.remove(m);m.traverse(o=>o.geometry?.dispose())}
function fuera(id){const g=G.get(id);tira(g.m);S.remove(g.r);g.r.material.map.dispose();g.r.material.dispose();G.delete(id)}
function salta(g,x,y,z,t=.55){g.a=[g.m.position.x,g.m.position.y,g.m.position.z];g.b=[x,y,z];g.k=0;g.d=t}
function coloca(){for(const v of[1,0,null]){const l=[...G.values()].filter(g=>g.v===v&&!g.cae),n=l.length;if(!n)continue;
  const col=v===null?Math.max(7,Math.ceil(n/2)):Math.max(2,Math.ceil(Math.sqrt(n))),an=v===null?6.4:2.9,sep=Math.min(v===null?.95:1.15,an/col),filas=Math.ceil(n/col),sz=v===null?.6:Math.min(1,2.8/filas);
  l.forEach((g,i)=>{const f=Math.floor(i/col),enf=Math.min(col,n-f*col),x=(v===null?0:v?-1.75:1.75)+(i%col-(enf-1)/2)*sep,z=(v===null?-2.75:0)+(f-(filas-1)/2)*sz,y=v===null?.35:0;
    g.e=Math.min(1,sep/.78);if(!g.b||Math.hypot(g.b[0]-x,g.b[1]-y,g.b[2]-z)>.02)salta(g,x,y,z)})}
  $('v1').lastChild.textContent=cuenta(1);$('v0').lastChild.textContent=cuenta(0)}
const cuenta=v=>{const n=[...G.values()].filter(g=>g.v===v).length;return n==1?'1 voto':n+' votos'};
let sucio=false;
function comentario({id,nombre:n,texto}){
  const t=limpia(String(texto||'')).slice(0,80);if(!t)return;id=String(id||n);n=nombre(n);
  let g=G.get(id);
  if(!g){if(G.size>=MAXIMO){const v=[...G].sort((a,b)=>a[1].u-b[1].u)[0];if(v[1].u>=ronda)return;fuera(v[0])}
    let sem=0;for(const c of id)sem=(sem*31+c.charCodeAt(0))%9973;g={n,sem,v:null,racha:0,r:rotulo(n),e:1};S.add(g.r);viste(g);G.set(id,g);sucio=true;nota(520,0,.1,.05,'sine',880)}
  g.u=ronda;
  const voto=/^(1+|v|verdad(ero)?|dato|es (un )?dato|true)(?!\S)/.test(t)?1:/^(2+|m|mentira|falso|es mentira|false)(?!\S)/.test(t)?0:null;
  if(voto!==null&&fase=='vota'&&g.v!==voto){g.v=voto;sucio=true;nota(voto?660:440,0,.08,.05)}
  const d=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t));if(d&&d!=g.dis&&!g.cae){viste(g,d);suelta(g.m.position.x,g.m.position.y+1,g.m.position.z,10,3,FIESTA,3)}
  // En pantalla solo salen votos y disfraces, nunca el texto libre del chat
  if(voto!==null||d)linea(n,voto!==null?(voto?'1, dato':'2, mentira'):d);
}
function linea(n,t){const p=document.createElement('p'),b=document.createElement('b');b.textContent=n+' ';p.append(b,t);$('feed').append(p);while($('feed').children.length>3)$('feed').firstChild.remove()}
// ---- Rondas
const espera=s=>new Promise(r=>setTimeout(r,s*1000));
function pinta(c,s,f){$('panel').className='capa '+c;$('sobre').textContent=s;$('frase').textContent=f}
function tabla(){$('rachas').replaceChildren(...[...G.values()].filter(g=>g.racha>1).sort((a,b)=>b.racha-a.racha).slice(0,3).map(g=>{const s=document.createElement('span');s.textContent=`${g.n}: ${g.racha} seguidas`;return s}))}
function baraja(a){a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a}
async function partida(datos){
  pinta('','Escribe en el chat','1 si es un dato, 2 si es mentira');gesto=1;await espera(await di('hola')+.3);
  for(;;){
    if(!cola.length)cola=baraja(datos);
    act=cola.pop();ronda++;carga(act.id+'_r');
    for(const[id,g]of[...G]){if(ronda-g.u>AUSENTE)fuera(id);else{g.v=null;if(g.cae){g.cae=0;g.b=null;g.m.rotation.set(0,0,0);g.m.position.set((Math.random()-.5)*5,-1.9,-4)}}}
    fase='vota';$('tiempo').hidden=false;fin=performance.now()+VOTAR*1000;coloca();pinta('','Escribe 1 o 2 en el chat',act.t);
    const h=await di(act.id+'_p');
    if(ronda%4==2&&h<9){await espera(h+.6);di('disfraz')}
    let u=6;while(performance.now()<fin){await espera(.1);const q=Math.ceil((fin-performance.now())/1000);if(q<u&&q>0&&q<6){u=q;nota(700,0,.09,.12,'square')}}
    fase='tension';$('sobre').textContent='¡Tiempo!';await espera(await di('tiempo')+.7);
    for(let i=0;i<7;i++)nota(110+i*9,i*.14,.1,.16,'sawtooth');temblor=1.1;await espera(1.1);
    fase='revela';$('tiempo').hidden=true;const mal=act.v?0:1;abre=mal;
    pinta(act.v?'si':'no',act.v?'¡Es un dato!':'¡Es mentira!',act.e);
    let caen=0;for(const g of G.values()){if(g.v===mal){g.cae=1;g.vy=0;g.racha=0;g.k=1;g.giro=(Math.random()-.5)*7;caen++}else if(g.v===act.v){g.racha++;g.feliz=1}}
    const bien=[...G.values()].some(g=>g.v===act.v);
    if(bien){suelta(act.v?-1.75:1.75,1.5,0,70,6,FIESTA,7);[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.2,.12))}else if(caen)nota(300,0,.6,.14,'sawtooth',70);
    gesto=1;tabla();await espera(Math.max(4.5,await di(act.id+'_r')+1.6));
    abre=null;for(const g of G.values())g.feliz=0;await espera(.5);
  }}
// ---- Dibujo
let abre=null,temblor=0,gesto=0,ang={1:0,0:0},ant=performance.now(),ult=0,tc=0;
function mide(){const b=$('marco').getBoundingClientRect();R.setPixelRatio(Math.min(devicePixelRatio,b.width>700?1:2));R.setSize(b.width,b.height,false)}
addEventListener('resize',mide);mide();
function cuadro(now){
  requestAnimationFrame(cuadro);const dt=Math.min(.05,(now-ant)/1000),t=now/1000;ant=now;
  if(sucio&&now-ult>160){sucio=false;ult=now;coloca()}
  tc+=dt;const osc=quieto?0:1;
  C.position.set(Math.sin(t*.25)*.35*osc+(temblor>0&&osc?(Math.random()-.5)*.08:0),8.6,16.6);C.lookAt(0,.75,-1.2);temblor-=dt;
  const w=ag.attributes.position;for(let i=0;i<w.count;i++)w.setY(i,Math.sin(w.getX(i)*1.3+t*1.6)*.07+Math.cos(w.getZ(i)*1.1+t*1.2)*.07);w.needsUpdate=true;
  patos.forEach((p,i)=>{p.position.y=-1.85+Math.sin(t*1.7+i)*.09;p.rotation.y+=dt*.18;p.rotation.z=Math.sin(t*1.4+i)*.07});
  nubes.forEach((n,i)=>{n.position.x+=dt*.12;if(n.position.x>12)n.position.x=-12});
  for(const v of[1,0]){ang[v]+=((abre===v?1.45:0)-ang[v])*Math.min(1,dt*(abre===v?11:6));PL[v].rotation.x=ang[v]+(temblor>0?Math.sin(t*50)*.012:0)}
  for(const g of G.values()){const m=g.m,p=m.position;let paso=0;m.scale.setScalar(g.e);
    if(g.cae){g.vy-=17*dt;if(p.y>-3){p.y+=g.vy*dt;p.z+=dt*1.2;m.rotation.z+=g.giro*dt;m.rotation.x+=dt*2;if(p.y<-1.8&&!g.mojado){g.mojado=1;suelta(p.x,-1.7,p.z,9,3.4,['#ffffff','#9beeff'],5);if(Math.random()<.5)chof()}}m.b.forEach((b,i)=>b.rotation.z=(i?1:-1)*(2.4+Math.sin(t*30)*.4))}
    else{g.mojado=0;if(g.k<1&&g.b){g.k=Math.min(1,g.k+dt/g.d);const k=g.k,q=k*k*(3-2*k),h=Math.hypot(g.b[0]-g.a[0],g.b[2]-g.a[2]);p.set(g.a[0]+(g.b[0]-g.a[0])*q,g.a[1]+(g.b[1]-g.a[1])*q+Math.sin(k*Math.PI)*Math.min(1.5,.12+h*.45),g.a[2]+(g.b[2]-g.a[2])*q);paso=1}
      else if(g.b)p.y=g.b[1]+(g.feliz?Math.abs(Math.sin(t*8+g.sem))*.42:0);
      m.rotation.set(0,Math.sin(t*.9+g.sem)*.18,g.feliz?Math.sin(t*8+g.sem)*.08:0);
      m.b.forEach((b,i)=>{b.rotation.x=paso?(i?-1:1)*Math.sin(t*16)*.9:Math.sin(t*2+g.sem+i)*.08;b.rotation.z=(i?1:-1)*(g.feliz?2.7:.1)});m.p.forEach((b,i)=>b.rotation.x=paso?(i?1:-1)*Math.sin(t*16)*.8:0)}
    g.r.visible=!(g.cae&&p.y<-1.4)&&(G.size<=16||g.u===ronda);g.r.position.set(p.x,p.y+(g.dis?2.05:1.75)*g.e,p.z);const e=.55+.45*g.e;g.r.scale.set(1.24*e,.28*e,1)}
  let voz=0;if(an){an.getByteTimeDomainData(nivel);for(const x of nivel)voz=Math.max(voz,Math.abs(x-128)/128)}
  L.boca.scale.y+=((.25+Math.min(1.2,voz*2.2))-L.boca.scale.y)*.5;L.position.y=.65+Math.abs(Math.sin(t*3))*.03+voz*.08;L.rotation.y=Math.sin(t*.8)*.16;L.rotation.z=Math.sin(t*1.6)*.02;gesto=Math.max(0,gesto-dt*.35);
  L.b.forEach((b,i)=>{const s=i?1:-1;b.rotation.z=s*(.18+gesto*2.3+voz*.7);b.rotation.x=-voz*.8*(i?1:.5)});
  for(let i=0;i<NP;i++){const p=P[i];if(p.t>0){p.t-=dt;p.vy-=11*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;M.compose(V.set(p.x,p.y,p.z),Q.setFromEuler(E.set(p.r+t*5,t*4,p.r)),W.setScalar(Math.min(1,p.t*2)))}else M.makeScale(0,0,0);part.setMatrixAt(i,M)}part.instanceMatrix.needsUpdate=true;
  if(fase!='espera')$('tiempo').firstChild.style.transform=`scaleX(${fase=='vota'?Math.max(0,(fin-now)/(VOTAR*1000)):0})`;
  R.render(S,C);
}
requestAnimationFrame(cuadro);
// ---- Ensayo: público inventado. Nunca se mezcla con un chat real.
const BOTS=['Paqui','Iker_07','LolaMix','ElDelQuinto','Croqueta92','Nerea','TitoJuan','Mar','Dani.gg','Sofi','Abuela Pepi','Hugo','Valen','Santi','CamiTv','Bea','Leo','Xavi','Rocío','Tomás'];
function ensayo(){let i=0;for(const n of BOTS.slice(0,6))setTimeout(()=>comentario({id:'b'+n,nombre:n,texto:'hola'}),i++*350);
  (function sigue(){setTimeout(()=>{const n=BOTS[Math.floor(Math.random()*BOTS.length)],x=Math.random();comentario({id:'b'+n,nombre:n,texto:x<.13?Object.keys(DISFRAZ)[Math.floor(Math.random()*10)]:x<.58?'1':'2'});sigue()},350+Math.random()*750)})()}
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
      for(const m of j.items||[])if(m.snippet.displayMessage&&Date.parse(m.snippet.publishedAt)>=desde-5000)comentario({id:'yt:'+m.authorDetails.channelId,nombre:m.authorDetails.displayName.replace(/^@/,''),texto:m.snippet.displayMessage});
      if(j.offlineAt)return estado('El directo ha terminado');await espera(Math.max(LEER,(j.pollingIntervalMillis||0)/1000))}
    catch(e){if(/quota/i.test(e.motivo))return estado('Se ha gastado el cupo de lecturas de hoy');if(/liveChatEnded|liveChatNotFound/.test(e.motivo))return estado('El chat ha terminado');if(++falla>2)estado('Reconectando con el chat');await espera(Math.min(60,3*2**falla))}}}
// Dentro de Claude no se puede llamar a YouTube: ahí solo aparece el ensayo
fetch(API+'/videos').then(()=>{$('real').hidden=false},()=>{});
try{$('enlace').value=localStorage.dl_enlace||'';$('clave').value=localStorage.dl_clave||''}catch{}
$('f').onsubmit=e=>{e.preventDefault();const v=$('txt').value.trim();if(v)comentario({id:'yo',nombre:'Tú',texto:v});$('txt').value=''};
async function empieza(real){
  $('ir').disabled=$('irreal').disabled=true;$('aviso').textContent='';
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}   // en iPhone, que suene aunque esté en silencio
  if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=256;an.connect(ac.destination)}ac.resume();
  try{let con;if(real){const l=$('enlace').value.trim(),k=$('clave').value.trim();con=await conecta(l,k);try{localStorage.dl_enlace=l;localStorage.dl_clave=k}catch{}}
    const datos=await(await fetch('datos.json')).json().catch(()=>{throw new Error('No se han podido cargar las preguntas. Recarga la página.')});await document.fonts.load('44px Lilita');
    if(real)for(const i of['f','ensayo','feed'])$(i).hidden=true;
    $('inicio').hidden=true;$('juego').hidden=false;setInterval(base,230);
    const luz=()=>navigator.wakeLock?.request('screen').catch(()=>{});luz();document.addEventListener('visibilitychange',()=>{if(!document.hidden){luz();ac.resume()}});
    if(real)escucha(con);else ensayo();partida(datos)}
  catch(e){$('ir').disabled=$('irreal').disabled=false;$('aviso').textContent=e.message}}
$('ir').onclick=()=>empieza(false);$('real').onsubmit=e=>{e.preventDefault();empieza(true)};
