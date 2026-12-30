import * as T from 'three';
import {persona,lolo,cohete,DISFRAZ,une,caja,cil,bola,mat} from './munecos.js';
const $=i=>document.getElementById(i),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- Ajustes que se pueden tocar
const VOTAR=20, MAXIMO=40, AUSENTE=5;   // segundos de votación, muñecos a la vez, rondas sin escribir antes de irse
const ASIENTOS=8, SUBEN=.62;             // plazas del cohete y parte del público que Lolo deja subir
// Se puede quitar en la pantalla de inicio: con la casilla marcada, estos mensajes no salen (los demás salen tal cual)
const FEAS=/\b(put[ao]s?|hij[oa]s? ?de ?put\w*|hijoput\w*|maric[oó]n\w*|gilipoll\w*|cabron\w*|zorras?|subnormal\w*|sudaca\w*|negrat\w*|nazis?|hitler|viola(r|dor|cion)\w*|pollas?|follar\w*|pendej\w*|nigg\w*|fuck\w*|bitch\w*|porno?\w*|suicid\w*)\b|https?:|www\.|\.(com|net)\b|\d{9}/i;
let filtro=true,modo='cohete';const fea=t=>filtro&&FEAS.test(t);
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
  g.poste=pon([[cil(.2,.2,2.2),'#ffffff']],v?-1.75:1.75,-1.45,-1.45);return g});
const PL={1:plat[0],0:plat[1]};
// escenario del cohete: una trampilla en el centro y el cohete a la derecha
const TX=-1.2,CX=2.2;{const g=new T.Group(),ps=[[caja(2.7,.34,2.7,.12),'#ff8a1f',0,-.17,0]];for(let i=0;i<6;i++)ps.push([caja(.24,.02,3.1,.01),'#ffcf1f',-1.1+i*.44,.004,0,0,.0]);
  ps.push([cil(.75,.75,.03,36),'#ffffff',0,.012,0]);const m=new T.Mesh(une(ps.map((q,i)=>i&&i<7?[caja(.22,.02,2.66,.01),'#ffcf1f',-1.1+(i-1)*.44,.004,0]:q)),mat);m.receiveShadow=m.castShadow=true;m.position.z=1.35;g.add(m);g.position.set(TX,0,-1.35);S.add(g);g.poste=pon([[cil(.2,.2,2.2),'#ffffff']],TX,-1.45,-1.2);PL[2]=g}
const base0=pon([[cil(1.35,1.5,.3,36),'#5b6178',0,-.15,0],[cil(1.36,1.36,.08,36),'#ffcf1f',0,-.04,0],[cil(.3,.3,2.2),'#ffffff',0,-1.3,0]],CX,0,.1),K=cohete();K.position.set(CX,0,.1);S.add(K);
function decorado(){const c=modo=='cohete';for(const o of[PL[2],PL[2].poste,base0,K])o.visible=c;for(const v of[0,1])PL[v].visible=PL[v].poste.visible=!c}decorado();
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
const nombre=n=>{n=String(n).replace(/[\p{C}<>]/gu,'').trim().slice(0,14);return !n||fea(limpia(n))?'Invitado':n};
function rotulo(txt){const c=document.createElement('canvas');c.width=320;c.height=72;const x=c.getContext('2d');x.font='44px Lilita,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=11;x.lineJoin='round';x.strokeStyle='#1c1446';x.strokeText(txt,160,36,300);x.fillStyle='#fff';x.fillText(txt,160,36,300);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const s=new T.Sprite(new T.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.renderOrder=5;s.scale.set(1.24,.28,1);return s}
function viste(g,d){const v=g.m;g.dis=d;g.m=persona(g.sem,d);if(v){g.m.position.copy(v.position);tira(v)}else g.m.position.set((Math.random()-.5)*5,-2,-4);S.add(g.m)}
function tira(m){S.remove(m);m.traverse(o=>o.geometry?.dispose())}
function fuera(id){const g=G.get(id);quita(g);tira(g.m);S.remove(g.r);g.r.material.map.dispose();g.r.material.dispose();G.delete(id)}
function salta(g,x,y,z,t=.55){g.a=[g.m.position.x,g.m.position.y,g.m.position.z];g.b=[x,y,z];g.k=0;g.d=t}
function coloca(){if(modo=='cohete')return cola2();for(const v of[1,0,null]){const l=[...G.values()].filter(g=>g.v===v&&!g.cae),n=l.length;if(!n)continue;
  const col=v===null?Math.max(7,Math.ceil(n/2)):Math.max(2,Math.ceil(Math.sqrt(n))),an=v===null?6.4:2.9,sep=Math.min(v===null?.95:1.15,an/col),filas=Math.ceil(n/col),sz=v===null?.6:Math.min(1,2.8/filas);
  l.forEach((g,i)=>{const f=Math.floor(i/col),enf=Math.min(col,n-f*col),x=(v===null?0:v?-1.75:1.75)+(i%col-(enf-1)/2)*sep,z=(v===null?-2.75:0)+(f-(filas-1)/2)*sz,y=v===null?.35:0;
    g.e=Math.min(1,sep/.78);if(!g.b||Math.hypot(g.b[0]-x,g.b[1]-y,g.b[2]-z)>.02)salta(g,x,y,z)})}
  $('v1').lastChild.textContent=cuenta(1);$('v0').lastChild.textContent=cuenta(0)}
function cola2(){const l=[...G.values()].filter(g=>g.v===null&&!g.cae).sort((a,b)=>a.orden-b.orden),col=7,sep=.68;
  l.forEach((g,i)=>{const f=Math.floor(i/col),x=.75-(i%col)*sep,z=-2.35-f*.5,y=.35;g.e=.86;if(!g.b||Math.hypot(g.b[0]-x,g.b[1]-y,g.b[2]-z)>.02)salta(g,x,y,z,.4)})}
const cuenta=v=>{const n=[...G.values()].filter(g=>g.v===v).length;return n==1?'1 voto':n+' votos'};
let sucio=false;
let orden=0;
function comentario({id,nombre:n,texto}){
  const crudo=String(texto||'').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,' ').trim().slice(0,200),t=limpia(crudo);if(!crudo||fea(t))return;id=String(id||n);n=nombre(n);
  let g=G.get(id);
  if(!g){if(G.size>=MAXIMO){const v=[...G].filter(a=>a[1].v===null).sort((a,b)=>a[1].u-b[1].u)[0];if(modo=='cohete'||!v||v[1].u>=ronda)return;fuera(v[0])}
    let sem=0;for(const c of id)sem=(sem*31+c.charCodeAt(0))%9973;g={id,n,sem,v:null,racha:0,r:rotulo(n),e:1,orden:orden++};S.add(g.r);viste(g);G.set(id,g);sucio=true;nota(520,0,.1,.05,'sine',880)}
  g.u=ronda;g.texto=crudo;
  const d=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t));
  if(modo=='cohete'){g.cosa=d;if(g.v!=='turno'&&!g.cae)globo(g,crudo);linea(n,crudo);return}
  const voto=/^(1+|v|verdad(ero)?|dato|es (un )?dato|true)(?!\S)/.test(t)?1:/^(2+|m|mentira|falso|es mentira|false)(?!\S)/.test(t)?0:null;
  if(voto!==null&&fase=='vota'&&g.v!==voto){g.v=voto;sucio=true;nota(voto?660:440,0,.08,.05)}
  if(d&&!g.cae)muta(g,d);
  if(!/^[12]+$/.test(t)&&!g.cae)globo(g,crudo);linea(n,crudo);
}
function muta(g,d){if(d==g.dis)return;viste(g,d);const p=g.m.position;suelta(p.x,p.y+1,p.z,16,4,FIESTA,4);[600,800,1100].forEach((f,i)=>nota(f,i*.06,.1,.07))}
// Globos con el comentario tal cual. Pocos a la vez y sin taparse, para que se puedan leer
const globos=[];
function globo(g,t,s=6){quita(g);const d=document.createElement('div');d.className='globo';d.textContent=t;$('globos').append(d);g.g=d;g.gf=performance.now()+s*1000;globos.push(g);while(globos.length>(modo=='cohete'?2:3))quita(globos[0])}
function quita(g){g.g?.remove();g.g=null;const i=globos.indexOf(g);if(i>=0)globos.splice(i,1)}
function mueveGlobos(now){const ya=[];const b=$('marco').clientWidth,h=$('marco').clientHeight;for(const g of[...globos]){if(now>g.gf||!G.has(g.id)){quita(g);continue}const p=g.r.position;V.set(p.x,p.y+.2,p.z).project(C);const w=g.g.offsetWidth/2+6,a=g.g.offsetHeight,x=Math.max(w,Math.min(b-w,(V.x+1)/2*b));let y=(1-V.y)/2*h;for(const q of ya)if(Math.abs(q.x-x)<q.w+w&&y>q.y-q.a&&y-a<q.y)y=q.y-q.a-5;ya.push({x,y,w,a});g.g.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`}}
function linea(n,t){const p=document.createElement('p'),b=document.createElement('b');b.textContent=n+' ';p.append(b,t);$('feed').append(p);while($('feed').children.length>3)$('feed').firstChild.remove()}
// ---- Rondas
const espera=s=>new Promise(r=>setTimeout(r,s*1000));
function pinta(c,s,f){$('panel').className='capa '+c;$('sobre').textContent=s;$('frase').textContent=f;$('frase').style.fontSize=f.length>130?'4.3cqw':f.length>70?'5.2cqw':''}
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
    let u=6,dicho=0;while(performance.now()<fin){await espera(.1);const queda=(fin-performance.now())/1000;if(!dicho&&queda<11&&queda>6&&![...G.values()].some(g=>g.v!==null)){dicho=1;gesto=1;$('sobre').textContent='¿Nadie se atreve? Escribe 1 o 2';di('d_vota'+ronda%3)}const q=Math.ceil((fin-performance.now())/1000);if(q<u&&q>0&&q<6){u=q;nota(700,0,.09,.12,'square')}}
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
// ---- El cohete de Lolo: el público escribe lo que quiere y Lolo decide
const VOZ={};async function vuelo(J){
  const uno=a=>{const k=Math.floor(Math.random()*J[a].length);return VOZ[a]===k?(VOZ[a]=(k+1)%J[a].length):(VOZ[a]=k)};let bordo=[],no=0,quieto0=performance.now(),seguro=0,turnos=0,ideas=[];
  const hay=()=>[...G.values()].some(g=>g.v===null&&!g.cae),pausa=async s=>{const f=performance.now()+s*1000;while(performance.now()<f&&!hay())await espera(.1)};
  const despega=async voz=>{pinta('cambia','¡Despegue!',bordo.map(x=>x.n).join(', '));temblor=2.6;await espera(await di(voz));
      temblor=1.5;sube=1;for(let i=0;i<14;i++)nota(70+i*14,i*.16,.25,.14,'sawtooth');await espera(3.4);for(const x of bordo)if(G.get(x.id)===x)fuera(x.id);bordo=[];marca();sube=0;K.position.y=9;baja=1;await espera(1.6)};
  // Sin comentarios: Lolo pregunta, reta o enseña un ejemplo con un muñeco rotulado como «Ejemplo». Para en cuanto alguien escribe.
  const anima=async()=>{
    if(bordo.length&&performance.now()-quieto0>45000){await despega('c_pocos');quieto0=performance.now();return}
    if(!ideas.length){const e=baraja(J.ejemplos.map((x,i)=>['e'+i,x]));baraja(J.anima.map((x,i)=>['a'+i,x])).forEach((x,i)=>{ideas.push(x);if(i%3==1&&e.length)ideas.push(e.pop())})}
    const[id,x]=ideas.shift();gesto=1;turnos++;[660,880].forEach((f,i)=>nota(f,i*.1,.12,.07));
    if(id[0]=='a'){pinta('anima',x.s,x.t);if(x.seguro)seguro=1;await pausa(await di('c_'+id)+(turnos>13?9:4.5));return}
    const g={id:'ejemplo',n:'Ejemplo',sem:turnos,v:'demo',racha:0,r:rotulo('Ejemplo'),e:1.25,u:ronda,orden:0};S.add(g.r);viste(g);G.set(g.id,g);salta(g,TX,0,0,.55);
    pinta('anima',x.s,x.t);const s=await di('c_'+id);await espera(Math.max(.8,s*.6));
    if(x.d)muta(g,x.d);else{temblor=.5;await espera(.4);abre=2;g.cae=1;g.vy=0;g.k=1;g.giro=4;nota(500,0,.5,.12,'sawtooth',90)}
    await pausa(2.6);abre=null;if(G.get(g.id)===g)fuera(g.id);await pausa(3)};
  const marca=()=>$('bordo').lastChild.textContent=`${bordo.length} de ${ASIENTOS}`;marca();$('tiempo').hidden=true;
  const llama=()=>pinta('','Escribe lo que quieras en el chat','¿Por qué quieres subir al cohete?');llama();gesto=1;await espera(await di('c_hola')+.2);
  for(;;){ronda++;
    const lista=[...G.values()].filter(g=>g.v===null&&!g.cae).sort((a,b)=>a.orden-b.orden),g=lista[0];
    if(!g){if(performance.now()-quieto0<3000)await pausa(.5);else await anima();continue}
    const prisa=lista.length>8?.6:1;g.v='turno';quita(g);g.e=1.25;salta(g,TX,0,0,.55);sucio=true;nota(440,0,.12,.06,'sine',700);
    const texto=g.texto;pinta('',g.n,texto);await espera((1.3+Math.min(2.2,texto.length*.025))*prisa+.3);
    if(g.cosa&&g.cosa!=g.dis){muta(g,g.cosa);pinta('cambia',`¡Ahora eres ${J.cosas[g.cosa]}!`,texto);await espera(Math.max(1.5,await di('t_'+g.cosa)+.25))}
    const si=seguro||no>=2||Math.random()<(g.dis?.8:SUBEN);
    seguro=0;if(si){no=0;const k=uno('sube');pinta('si',J.sube[k],texto);g.feliz=1;suelta(TX,1.5,0,34,4,FIESTA,6);[523,784,1047].forEach((f,i)=>nota(f,i*.07,.16,.09));gesto=1;const s=await di('sube'+k);await espera(.55);
      g.feliz=0;g.v='bordo';salta(g,CX,1.6,.1,.75);bordo.push(g);await espera(.75);g.dentro=1;marca();nota(900,0,.1,.1,'square');bote=1;await espera(Math.max(.3,(s-1.2)*prisa))}
    else{no++;const k=uno('agua');pinta('no',J.agua[k],texto);temblor=.7;const s=await di('agua'+k);await espera(.7);abre=2;g.cae=1;g.vy=0;g.k=1;g.giro=(Math.random()-.5)*7;nota(500,0,.5,.12,'sawtooth',90);await espera(Math.max(1.5,s-.7)*prisa+.2);abre=null;if(G.get(g.id)===g)fuera(g.id);await espera(.3)}
    if(bordo.length>=ASIENTOS)await despega('c_lleno');
    quieto0=performance.now();
  }}
let sube=0,baja=0,vk=0,bote=0;
// ---- Dibujo
let abre=null,temblor=0,gesto=0,ang={1:0,0:0,2:0},ant=performance.now(),ult=0,tc=0;
function mide(){const b=$('marco').getBoundingClientRect();R.setPixelRatio(Math.min(devicePixelRatio,b.width>700?1:2));R.setSize(b.width,b.height,false)}
addEventListener('resize',mide);mide();
function cuadro(now){
  requestAnimationFrame(cuadro);const dt=Math.min(.05,(now-ant)/1000),t=now/1000;ant=now;
  mueveGlobos(now);if(sucio&&now-ult>160){sucio=false;ult=now;coloca()}
  tc+=dt;const osc=quieto?0:1;
  C.position.set(Math.sin(t*.25)*.35*osc+(temblor>0&&osc?(Math.random()-.5)*.08:0),8.6,16.6);C.lookAt(0,.75,-1.2);temblor-=dt;
  const w=ag.attributes.position;for(let i=0;i<w.count;i++)w.setY(i,Math.sin(w.getX(i)*1.3+t*1.6)*.07+Math.cos(w.getZ(i)*1.1+t*1.2)*.07);w.needsUpdate=true;
  if(sube){vk+=dt*9;K.position.y+=vk*dt;K.position.x=CX+Math.sin(t*40)*.03;for(let i=0;i<3;i++)suelta(CX+(Math.random()-.5)*.6,K.position.y+.1,.1,1,2.5,[['#ffcf1f','#ff7a1a','#ffffff'][i]],-4)}
  else{vk=0;if(baja){K.position.y+=(0-K.position.y)*Math.min(1,dt*4);if(K.position.y<.01){K.position.y=0;baja=0}}K.position.x=CX}
  bote=Math.max(0,bote-dt*2.5);K.scale.set(1+bote*.09,1-bote*.09,1+bote*.09);
  patos.forEach((p,i)=>{p.position.y=-1.85+Math.sin(t*1.7+i)*.09;p.rotation.y+=dt*.18;p.rotation.z=Math.sin(t*1.4+i)*.07});
  nubes.forEach((n,i)=>{n.position.x+=dt*.12;if(n.position.x>12)n.position.x=-12});
  for(const v of[2,1,0]){ang[v]+=((abre===v?1.45:0)-ang[v])*Math.min(1,dt*(abre===v?11:6));PL[v].rotation.x=ang[v]+(temblor>0?Math.sin(t*50)*.012:0)}
  for(const g of G.values()){const m=g.m,p=m.position;let paso=0;m.scale.setScalar(g.dentro?.001:g.v==='bordo'?g.e*Math.max(.25,1-g.k*.75):g.e);if(g.dentro)p.y=K.position.y+3.2;
    if(g.cae){g.vy-=17*dt;if(p.y>-3){p.y+=g.vy*dt;p.z+=dt*1.2;m.rotation.z+=g.giro*dt;m.rotation.x+=dt*2;if(p.y<-1.8&&!g.mojado){g.mojado=1;suelta(p.x,-1.7,p.z,9,3.4,['#ffffff','#9beeff'],5);if(Math.random()<.5)chof()}}m.b.forEach((b,i)=>b.rotation.z=(i?1:-1)*(2.4+Math.sin(t*30)*.4))}
    else{g.mojado=0;if(g.k<1&&g.b){g.k=Math.min(1,g.k+dt/g.d);const k=g.k,q=k*k*(3-2*k),h=Math.hypot(g.b[0]-g.a[0],g.b[2]-g.a[2]);p.set(g.a[0]+(g.b[0]-g.a[0])*q,g.a[1]+(g.b[1]-g.a[1])*q+Math.sin(k*Math.PI)*Math.min(1.5,.12+h*.45),g.a[2]+(g.b[2]-g.a[2])*q);paso=1}
      else if(g.b&&!g.dentro)p.y=g.b[1]+(g.feliz?Math.abs(Math.sin(t*8+g.sem))*.42:0);
      m.rotation.set(0,Math.sin(t*.9+g.sem)*.18,g.feliz?Math.sin(t*8+g.sem)*.08:0);
      m.b.forEach((b,i)=>{b.rotation.x=paso?(i?-1:1)*Math.sin(t*16)*.9:Math.sin(t*2+g.sem+i)*.08;b.rotation.z=(i?1:-1)*(g.feliz?2.7:.1)});m.p.forEach((b,i)=>b.rotation.x=paso?(i?1:-1)*Math.sin(t*16)*.8:0)}
    g.r.visible=!g.dentro&&!(g.cae&&p.y<-1.4)&&(G.size<=16||g.u===ronda);g.r.position.set(p.x,p.y+(g.dis?2.1:1.75)*g.e,p.z);const e=modo=='cohete'&&g.v===null?.56:.55+.45*g.e;g.r.scale.set(1.24*e,.28*e,1)}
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
const DICEN=['llevo tortilla','huyo de mi jefe 😅','quiero ir en primera','mi ex vive en la Tierra','porque sí','soy pirata','tengo hambre','¡déjame subir!','quiero ver a mi abuela','no tengo wifi en casa','sé pilotar, creo','me da miedo volar','vengo por el fútbol','hoy es mi cumple 🎂','soy un robot','traigo croquetas para todos','quiero ver Marte','mi gato me ha echado','no he hecho los deberes','me lo merezco','Lolo, guapo','ayer soñé con este cohete','soy la reina de mi barrio','siempre es lunes aquí abajo'];
let mudo=false;$('callar').onclick=()=>{mudo=!mudo;$('callar').textContent=mudo?'Que vuelva el público':'Probar sin comentarios'};
function ensayo(){let i=0;const de=a=>a[Math.floor(Math.random()*a.length)];
  const habla=n=>{if(mudo)return;const x=Math.random();comentario({id:'b'+n,nombre:n,texto:modo=='cohete'||x<.18?de(DICEN):x<.6?'1':'2'})};
  for(const n of BOTS.slice(0,4))setTimeout(()=>habla(n),500+i++*700);
  (function sigue(){setTimeout(()=>{const n=de(BOTS);if(modo!='cohete'||!G.has('b'+n)&&G.size<9)habla(n);sigue()},modo=='cohete'?1500+Math.random()*2500:350+Math.random()*750)})()}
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
// Abierto desde el panel del iPhone: el panel lee el chat con la autorización que ya tiene, sin clave ni enlace
let PANEL='';if(location.hostname=='127.0.0.1'||location.hostname=='localhost'){const q=new URLSearchParams(location.search).get('panel');try{if(q)sessionStorage.dl_panel=q;PANEL=q||sessionStorage.dl_panel||''}catch{PANEL=q||''}if(q)history.replaceState(null,'',location.pathname)}
async function panel(ruta){let r;try{r=await fetch('/api/directo/'+ruta,{headers:{'X-Token':PANEL}})}catch{throw new Error('El panel no responde. Ciérralo y vuelve a abrirlo.')}const j=await r.json();if(!r.ok)throw Object.assign(new Error(j.error=='token'?'El panel se ha reiniciado. Ábrelo otra vez y pulsa «Directo».':j.error),{fin:j.fin||r.status==403});return j}
async function escuchaPanel(recibe=m=>comentario({id:'yt:'+m.id,nombre:m.nombre,texto:m.texto}),avisa=estado){const desde=Date.now();for(let pag='',falla=0;;){try{const j=await panel('mensajes?pagina='+encodeURIComponent(pag));pag=j.pagina;falla=0;avisa('');
      for(const m of j.mensajes)if(Date.parse(m.hora)>=desde-5000)recibe({id:m.id,nombre:m.nombre.replace(/^@/,''),texto:m.texto});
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
const LEE=6,TOPE=7000;  // segundos entre lecturas y unidades de YouTube al día (de 10.000; el resto queda para subir vídeos): unas 2 h 20 min
function gasta(n){const hoy=new Date(Date.now()-8*36e5).toISOString().slice(0,10),[d,u]=guarda('dl_cupo').split(' '),t=(d==hoy?+u:0)+n;if(t>TOPE)throw Object.assign(new Error(),{motivo:'quota'});guarda('dl_cupo',hoy+' '+t)}
let tok='',tokFin=0;
async function llave(p){if(tok&&Date.now()<tokFin)return tok;
  const r=await fetch(YTTOK,{method:'POST',body:new URLSearchParams({client_id:p.i,client_secret:p.s,refresh_token:p.r,grant_type:'refresh_token'})}),j=await r.json();
  if(!r.ok)throw Object.assign(new Error(),{motivo:j.error=='invalid_grant'?'permiso':j.error||''});tokFin=Date.now()+(j.expires_in-120)*1000;return tok=j.access_token}
async function yt(p,ruta,q,n){const t=await llave(p);gasta(n);const r=await fetch(YTAPI+ruta+'?'+new URLSearchParams(q),{headers:{Authorization:'Bearer '+t}}),j=await r.json();
  if(r.status==401)tok='';if(!r.ok)throw Object.assign(new Error(),{motivo:j.error?.errors?.[0]?.reason||''});return j}
async function solo(p){   // busca el directo, lee su chat y, cuando acaba, espera al siguiente
  const desde=Date.now();let chat='',pag='',falla=0,busca=0,vistos=new Map(),emite=null;const deja=()=>{vistos.set(chat,Date.now());chat=''};
  for(;;)try{
    if(!chat){const j=await yt(p,'liveBroadcasts',{part:'snippet,status',...(busca%2?{mine:true}:{broadcastStatus:'active',broadcastType:'all'}),maxResults:busca%2?25:5},1);
      chat=j.items?.filter(b=>!(busca%2)||/^(live|liveStarting|testing)$/.test(b.status?.lifeCycleStatus)).map(b=>b.snippet.liveChatId).find(c=>c&&Date.now()-(vistos.get(c)||0)>6e4)||'';falla=0;pag='';
      if(!chat){try{self.obsstudio?.getStatus?.(x=>emite=x?.streaming)}catch{}estado(emite&&busca>5?'Buscando el chat de tu directo':'');await espera(busca++<120?10:60);continue}
      estado('Chat conectado');setTimeout(()=>{if($('estado').textContent=='Chat conectado')estado('')},4000);busca=0}
    const j=await yt(p,'liveChat/messages',{part:'snippet,authorDetails',liveChatId:chat,maxResults:200,...(pag&&{pageToken:pag})},5);
    if(falla>2)estado('');pag=j.nextPageToken||'';falla=0;
    for(const m of j.items||[])if(m.snippet.displayMessage&&Date.parse(m.snippet.publishedAt)>=desde-5000)comentario({id:'yt:'+m.authorDetails.channelId,nombre:m.authorDetails.displayName.replace(/^@/,''),texto:m.snippet.displayMessage});
    if(j.offlineAt)deja()
    await espera(Math.max(LEE,(j.pollingIntervalMillis||0)/1000))}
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
    const datos=await(await fetch(modo=='cohete'?'cohete.json':'datos.json')).json().catch(()=>{throw new Error('No se ha podido cargar el directo. Recarga la página.')});await document.fonts.load('44px Lilita');
    if(real)for(const i of['f','ensayo','feed'])$(i).hidden=true;
    $('inicio').hidden=true;$('juego').hidden=false;setInterval(base,230);
    const luz=()=>navigator.wakeLock?.request('screen').catch(()=>{});luz();document.addEventListener('visibilitychange',()=>{if(!document.hidden){luz();ac.resume()}});
    if(OBS)ordenador().catch(e=>estado(e.message));else if(real&&PANEL)escuchaPanel();else if(real)escucha(con);else ensayo();(modo=='cohete'?vuelo:partida)(datos)}
  catch(e){$('ir').disabled=$('irreal').disabled=false;$('aviso').textContent=e.message}}
for(const m of document.querySelectorAll('[name=modo]'))m.onchange=()=>{modo=m.value;decorado()};
$('ir').onclick=()=>empieza(false);$('real').onsubmit=e=>{e.preventDefault();empieza(true)};
// En OBS (?obs) empieza solo. ?obs=dato abre «¿Dato o mentira?». En un navegador normal, el primer clic activa el sonido.
if(OBS){if(new URLSearchParams(location.search).get('obs')=='dato')document.querySelector('[value=dato]').checked=true;addEventListener('pointerdown',()=>ac?.resume());empieza(true)}
