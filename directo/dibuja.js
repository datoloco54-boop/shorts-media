// «¿Qué dibuja Lolo?»: un trazo de luz se completa en unos 40 segundos y el chat adivina qué es.
// El chat llega con retraso: un acierto vale hasta MARGEN después de acabar el dibujo y se ordena por la hora del comentario, no por la de llegada.
import {DIBUJOS} from './dibujos.js?v=18';
const DURA=38,RAPIDO=27,NRAP=6,TRAS=11,FINAL=5.6,MARGEN=30;   // segundos: dibujo, lo que queda desde el primer acierto, celebración y margen del retraso
// casi todo el público entra al principio y se va en 3 o 4 minutos: los primeros dibujos son más rápidos y de los más vistosos
const ESTRENO=['dinosaurio','hamburguesa','pulpo','cohete','elefante','pizza','fantasma','pinguino','volcan','robot','ballena','taco','jirafa','nieve','conejo','guitarra'];
const COLOR={roj:'#ff5a6e',azul:'#6ea2ff',verd:'#5df08a',amarill:'#ffe14d',naranj:'#ffa238',rosa:'#ff8fd0',morad:'#c58bff',lila:'#c58bff',violeta:'#c58bff',blanc:'#ffffff',celeste:'#4de1ff',turquesa:'#4de1ff',marron:'#e0a06a',dorad:'#ffcf1f',fucsia:'#ff4fb0'};
const GRUPO=[['comida',/^(la |una |de )?(comidas?|comer|algo de comer)$/,'Se come'],['un animal',/^(un |de |los )?animal(es)?$/,'Es un animal'],['un viaje',/^(un |de )?(viajes?|transportes?|vehiculos?)$/,'Sirve para viajar'],['el cielo',/^(el |del )?cielo$/,'Mira hacia arriba']];
const limpio=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const lev=(a,b)=>{if(Math.abs(a.length-b.length)>1)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]};
for(const d of DIBUJOS){d.era=/^unas|^unos/.test(d.n)?'Eran':'Era';d.w=d.n.replace(/^(una?|unas|unos|el|la) /,'');d.re=new RegExp(`(?<![a-z])(${d.r})(?![a-z])`);d.l=limpio(d.w)}
// vale con una letra cambiada, pero no con una lista de cosas a ver si suena la flauta
export const acierta=(d,t)=>{const p=t.split(/[^a-z]+/).filter(Boolean);return p.length<9&&(d.re.test(t)||d.l.length>4&&!d.l.includes(' ')&&p.some(x=>x.length>4&&lev(x,d.l)<2))};
// Hoja con el dibujo terminado, relleno y con cara
export function pegatina(d,n=512){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.scale(n/112,n/112);x.translate(6,6);x.lineCap=x.lineJoin='round';const ps=d.t.map(([p,a,f])=>[new Path2D(p),a,f]);
  for(const[p,,f]of ps){x.strokeStyle=x.fillStyle='#fff';x.lineWidth=9;x.stroke(p);if(f)x.fill(p)}
  if(d.f){const p=new Path2D(d.f[0]);x.fillStyle=d.f[1];x.fill(p)}
  for(const[p,a,f]of ps){if(f){x.fillStyle=f;x.fill(p)}x.strokeStyle='#1c1446';x.lineWidth=f?2.2:5.6;x.stroke(p);if(!f){x.strokeStyle=a;x.lineWidth=2.8;x.stroke(p)}}
  const[X,Y,s]=d.k;if(s>.1){for(const q of[-1,1]){x.fillStyle='#fff';x.strokeStyle='#1c1446';x.lineWidth=1;x.beginPath();x.ellipse(X+q*7*s,Y-3*s,4.6*s,5.6*s,0,0,7);x.fill();x.stroke();x.fillStyle='#1c1446';x.beginPath();x.ellipse(X+q*6.4*s,Y-2.4*s,2.5*s,3.3*s,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X+q*6.4*s+1*s,Y-3.8*s,1*s,0,7);x.fill()}
    if(d.boca!==0){x.strokeStyle='#1c1446';x.fillStyle='#e0304f';x.lineWidth=1.2;x.beginPath();x.arc(X,Y+4.5*s,4*s,0,Math.PI);x.closePath();x.fill();x.stroke()}}
  return c}
export function creaDibuja({T,S,L,PANDI,G,$,pinta,nota,di,carga,espera,asciende,NV,aFlota,salta,suelta,fuegos,FIESTA,globo,muta,DISFRAZ,guarda,enFiesta,fuera,cuentaD,gesto,pon,caja,baraja}){
  // ---- Colocación por lugar en pantalla (cqw): la cámara casi no se mueve
  const cam=new T.PerspectiveCamera(38,9/16,.1,90),tan=Math.tan(19*Math.PI/180),en=(x,y,D)=>new T.Vector3((x/50-1)*tan*9/16*D,(1-y/88.89)*tan*D,-D).applyMatrix4(cam.matrixWorld),uno=D=>tan*D/88.89;
  cam.position.set(0,8.6,16.6);cam.lookAt(0,.75,-1.2);cam.updateMatrixWorld();
  const AN=92,AL=58,E=12,DB=14.4,hoja=document.createElement('canvas');hoja.width=AN*E;hoja.height=AL*E;const h=hoja.getContext('2d'),tex=new T.CanvasTexture(hoja);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const piz=new T.Group(),marco=new T.Mesh(caja((AN+1.6)*uno(DB),(AL+1.6)*uno(DB),.25,.1),new T.MeshStandardMaterial({color:'#ffcf1f',roughness:.5})),cara=new T.Mesh(new T.PlaneGeometry(AN*uno(DB),AL*uno(DB)),new T.MeshBasicMaterial({map:tex,toneMapped:false}));cara.position.z=.14;piz.add(marco,cara);piz.position.copy(en(50,68,DB));piz.quaternion.copy(cam.quaternion);S.add(piz);
  const DP=13,pie=en(50,112,DP);pon([[caja(95*uno(DP),.3,1.1,.1),'#ffcf1f',0,-.15,0]],pie.x,pie.y,pie.z).castShadow=false;
  PANDI.forEach((g,i)=>{const p=en([13,33,53][i],110.5,DP);g.casa=[p.x,pie.y,p.z];g.e=.53;salta(g,...g.casa,.9)});
  {const p=en(83,111,DP-.3);L.scale.setScalar(.78);L.position.set(p.x,pie.y,p.z);L.y0=pie.y}
  // ---- Trazo de luz
  const SX=6,SY=1.6,LADO=46*E/100;   // esquina del dibujo en la hoja (cqw) y píxeles por unidad
  const tinta=document.createElement('canvas');tinta.width=tinta.height=46*E;const ti=tinta.getContext('2d'),svg=document.createElementNS('http://www.w3.org/2000/svg','path');
  let act=null,ant=null,piezas=[],total=1,av=0,hechas=0,tinte='',vivo=null,tPinta=0,mini=null;
  function trocea(d){piezas=[];d.t.forEach(([p,a],i)=>{for(const s of p.split(/(?=M)/)){svg.setAttribute('d',s);const l=svg.getTotalLength(),n=l>55?Math.ceil(l/38):1;for(let k=0;k<n;k++)piezas.push({p:new Path2D(s),a,o:i+(n>1||p.length>60?Math.random()*1.15:.6),de:l*k/n,l:l/n+(n>1?.6:0),el:s})}});piezas.sort((a,b)=>a.o-b.o);total=0;for(const q of piezas){q.ini=total;q.w=q.l+9;total+=q.w}av=hechas=0;tinte='';ti.clearRect(0,0,tinta.width,tinta.height)}
  function traza(x,q,l){const a=tinte||q.a;x.lineCap=x.lineJoin='round';x.setLineDash([Math.max(.01,l),1e4]);x.lineDashOffset=-q.de;x.strokeStyle=a;for(const[w,o]of[[9,.13],[5.6,.25],[2.7,1]]){x.globalAlpha=o;x.lineWidth=w;x.stroke(q.p)}x.strokeStyle='#fff';x.globalAlpha=.75;x.lineWidth=.9;x.stroke(q.p);x.globalAlpha=1;x.setLineDash([])}
  const unidad=(x,f)=>{x.save();x.scale(LADO,LADO);f();x.restore()};
  const fijaTinta=de=>unidad(ti,()=>{for(let i=de;i<hechas;i++)traza(ti,piezas[i],piezas[i].l)});
  const ESTR=[...Array(46)].map(()=>[Math.random()*AN*E,Math.random()*AL*E,1+Math.random()*2.2,Math.random()*6]);
  function punta(q,l){svg.setAttribute('d',q.el);const p=svg.getPointAtLength(q.de+l);return[p.x,p.y]}
  function pintaHoja(t){const g=h.createLinearGradient(0,0,0,AL*E);g.addColorStop(0,'#1b1152');g.addColorStop(1,'#2c1a78');h.fillStyle=g;h.fillRect(0,0,AN*E,AL*E);for(const[x,y,r,f]of ESTR){h.globalAlpha=.25+.25*Math.sin(t*1.5+f);h.fillStyle='#bfc8ff';h.beginPath();h.arc(x,y,r,0,7);h.fill()}h.globalAlpha=1;
    const X=SX*E,Y=SY*E;
    if(act&&!vivo){const n=av*total;let q;while((q=piezas[hechas])&&n>=q.ini+q.w){hechas++;fijaTinta(hechas-1)}h.drawImage(tinta,X,Y);if(q){const v=Math.max(0,Math.min(9,n-q.ini)),l=Math.max(0,n-q.ini-9),ant=piezas[hechas-1];h.save();h.translate(X,Y);h.scale(LADO,LADO);if(l>0)traza(h,q,l);
          const b=punta(q,l),a=ant?punta(ant,ant.l):b,k=v/9,px=a[0]+(b[0]-a[0])*k,py=a[1]+(b[1]-a[1])*k-Math.sin(k*Math.PI)*4,c=tinte||q.a;const z=h.createRadialGradient(px,py,0,px,py,9);z.addColorStop(0,'#ffffff');z.addColorStop(.25,c);z.addColorStop(1,c+'00');h.globalAlpha=.85;h.fillStyle=z;h.beginPath();h.arc(px,py,9+Math.sin(t*9),0,7);h.fill();h.globalAlpha=1;
          h.translate(px,py);h.rotate(.62+Math.sin(t*11)*.06);h.fillStyle='#fff3d6';h.beginPath();h.moveTo(0,0);h.lineTo(3,-6);h.lineTo(-3,-6);h.fill();h.fillStyle=c;h.beginPath();h.moveTo(0,0);h.lineTo(1.2,-2.4);h.lineTo(-1.2,-2.4);h.fill();h.fillStyle='#ffcf1f';h.fillRect(-3,-23,6,17);h.fillStyle='#ff8fd0';h.fillRect(-3,-26,6,3.4);h.restore()}}
    // columna de la derecha: lo último que se ha dibujado, firmado por quien lo acertó
    const cx=75*E;h.textAlign='center';h.textBaseline='middle';const txt=(s,y,z,c)=>{h.font=`${z*E}px Lilita,sans-serif`;h.fillStyle=c;h.fillText(s,cx,y*E,31*E)};
    if(mini){txt('ANTES',4,3,'#a9a2e6');h.drawImage(mini.c,cx-8*E,5.4*E,16*E,16*E);txt(mini.d.w.toUpperCase(),23.6,3.6,'#ffe27a');const a=mini.ok;if(a.length){txt(a.length>1?'Lo acertaron':'Lo acertó',27.8,2.8,'#a9a2e6');a.slice(0,3).forEach((o,i)=>txt(a.length>3&&i==2?`y ${a.length-2} más`:o.n,31.4+i*3.6,3.3,'#8dffb0'))}else{txt('¿Lo habías',28,2.9,'#a9a2e6');txt('escrito? ¡Cuenta!',31.4,2.9,'#a9a2e6')}}
    else{txt('Aquí saldrá',13,3.2,'#a9a2e6');txt('tu nombre',17,3.8,'#ffe27a');txt('si lo aciertas',21,3.2,'#a9a2e6')}
    tex.needsUpdate=true}
  // ---- El dibujo cobra vida: pegatina con grosor que sale de la hoja
  const geo=new T.PlaneGeometry(1,1),A0=en(4+SX+23,39+SY+23,DB-.2),A1=en(4+75,39+13.4,DB-.15);
  function aviva(d){const c=pegatina(d),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const o=new T.Group(),f=new T.MeshBasicMaterial({map:t,alphaTest:.5,toneMapped:false,side:T.DoubleSide}),b=new T.MeshBasicMaterial({map:t,alphaTest:.5,color:'#7d6fd6',side:T.DoubleSide});for(let i=0;i<9;i++){const m=new T.Mesh(geo,i?b:f);m.position.z=-i*.022;o.add(m)}o.quaternion.copy(cam.quaternion);S.add(o);vivo={o,t0:performance.now(),d,c,lib(){S.remove(o);t.dispose();f.dispose();b.dispose()}}}
  function mueveVivo(now){if(!vivo)return;const s=(now-vivo.t0)/1000,{o,d}=vivo,r=new T.Euler(0,0,0);let x=0,y=0,sx=1,sy=1;const k=Math.min(1,s/.55),z=k<1?1+.35*Math.sin(k*Math.PI):1,fin=Math.max(0,Math.min(1,(s-FINAL+.6)/.6));
    if(d.m=='bota'){const q=Math.abs(Math.sin(s*5));y=q*.45;sy=.9+q*.16;sx=1.1-q*.12;r.y=Math.sin(s*2.4)*.5}else if(d.m=='anda'){x=Math.sin(s*1.7)*.55;y=Math.abs(Math.sin(s*9))*.1;r.z=Math.sin(s*9)*.06;r.y=Math.cos(s*1.7)*.45}else if(d.m=='nada'){x=Math.sin(s*1.9)*.5;y=Math.sin(s*3.8)*.2;r.z=Math.sin(s*3.8)*.13;r.y=Math.cos(s*1.9)*.5}else if(d.m=='vuela'){x=Math.sin(s*2.1)*.5;y=.2+Math.sin(s*4.2)*.28;r.z=-Math.cos(s*2.1)*.2;r.y=Math.sin(s*2.1)*.4}else if(d.m=='rueda'){x=Math.sin(s*2)*.5;r.z=-Math.sin(s*2)*1.6}else{r.y=Math.sin(s*2.2)*.95;y=Math.sin(s*3)*.12}
    const v=A0.clone().lerp(A1,fin),n=new T.Vector3(x*(1-fin),y*(1-fin),.9*k*(1-fin)).applyQuaternion(cam.quaternion);o.position.copy(v).add(n);const e=(50+(16-50)*fin)*uno(DB)*z;o.scale.set(e*sx,e*sy,e);r.x*=1-fin;r.y*=1-fin;r.z*=1-fin;o.quaternion.copy(cam.quaternion).multiply(new T.Quaternion().setFromEuler(r))}
  // ---- Partida
  let fase='',ini=0,fin=0,nivel=0,tPista=0,hasta=0,ultCom=-1e9,finHabla=0,num=0,pedido=null,nNo=0,ultVoz='',J,minLag=Infinity;const viejos=[];
  const ahora=()=>performance.now(),uni=a=>{let k;do k=a[Math.floor(Math.random()*a.length)];while(k==ultVoz&&a.length>1);return ultVoz=k};
  const habla=async(id,ya)=>{if(!ya&&ahora()<finHabla+700)return 0;finHabla=ahora()+2500;const s=await di(id);finHabla=ahora()+s*1000;return s};
  const letras=d=>[...d.w.toUpperCase()].map((c,i)=>c==' '?'\u2003':i==0||nivel>2&&(i%2==0)?c:'_').join('\u2009');
  const base=()=>pinta('',nivel>1?`${act.p}. ¿Qué es?`:nivel?'PISTA. ¿Qué dibuja Lolo?':'¿QUÉ DIBUJA LOLO?',nivel>1?letras(act.d):nivel?act.p:'Escríbelo en el chat');
  // el chat llega a tandas cada 6 segundos: los avisos hacen cola para que se lea el de cada uno, con los aciertos delante
  const avisos=[];let pone=null;
  const muestra=()=>{pone=avisos.shift();if(!pone)return false;pinta(pone.c,pone.a,pone.b);const s=avisos.length?Math.min(pone.s,pone.pr?2.2:1.7):pone.s;hasta=ahora()+s*1000;if(pone.v)habla(pone.v);if(pone.no)nota(300,0,.18,.07,'sawtooth',210);return true};
  const avisa=(c,a,b,s=2.6,v='',pr=0,no=0)=>{const x={c,a,b,s,v,pr,no};if(pr){let i=0;while(avisos[i]?.pr)i++;avisos.splice(i,0,x)}else avisos.push(x);while(avisos.length>5){const i=avisos.findIndex(q=>!q.pr);avisos.splice(i<0?0:i,1)}if(fase=='dibuja'&&(!hasta||pr&&!pone?.pr))muestra()};
  const lista=a=>{const n=a.map(o=>o.n);return n.length>3?`${n.slice(0,2).join(', ')} y ${n.length-2} más`:n.length>1?n.slice(0,-1).join(', ')+' y '+n.at(-1):n[0]};
  const sube=g=>{asciende(g);if(enFiesta())asciende(g);g.feliz=1;setTimeout(()=>g.feliz=0,4500);suelta(g.m.position.x,g.m.position.y+1,g.m.position.z,36,5,FIESTA,6);[659,880,1175].forEach((f,i)=>nota(f,i*.09,.2,.1));return`★${NV.get(g.id)}`};
  const apunta=(r,g,t)=>{r.ok.push({id:g.id,n:g.n,t});r.ok.sort((a,b)=>a.t-b.t)};
  const revelado=()=>pinta('si',act.ok.length?`Lo ${act.ok.length>1?'sabían':'sabía'} ${lista(act.ok)}`:'Si lo habías escrito, ¡tu acierto cuenta!',`¡${act.d.era} ${act.d.n}!`);
  function pistaMas(){if(fase!='dibuja'||nivel>2)return false;nivel++;tPista=ahora();act.p=act.d.p;if(ahora()>hasta)base();$('panel').classList.remove('pum');nota(780,0,.1,.08);nota(1040,.1,.14,.08);return true}
  function mensaje(g,crudo,t,hora){const llega=ahora();ultCom=llega;let edad=0;if(hora){const l=Date.now()-hora;minLag=Math.min(minLag,l);edad=Math.max(0,Math.min(6e4,l-(minLag<0||minLag>2e4?minLag-2000:0)))}const cuando=llega-edad;
    if(g.v!='flota'){if(!g.b)g.m.position.set(Math.random()*2-1,-2.6,8);aFlota(g)}if(!act)return globo(g,crudo);
    const bien=r=>{if(r.ok.some(o=>o.id==g.id))return 0;apunta(r,g,cuando);cuentaD(r==act&&fase=='dibuja'?'bien':'tarde');return sube(g)},k=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t));
    if(acierta(act.d,t)){if(fase=='dibuja'){globo(g,'¡Correcto! 🤫');const era=act.ok.length,s=bien(act);if(!s)return avisa('si',`${g.n}, tú ya lo sabes`,'¡No lo digas!',2);fin=Math.min(fin,llega+TRAS*1000);if(act.ok[0].id==g.id||!era)avisa('si',`¡${g.n} lo sabe! ${s}`,era?'¡Lo escribió antes que nadie!':'¿Y tú? ¡Corre, que se acaba!',3.4,uni(['p_si0','p_si1','p_si2']),1);else avisa('si',`¡${g.n} también lo sabe! ${s}`,'¿Alguien más?',3,'',1);gesto()}else{globo(g,crudo);if(bien(act))revelado()}return}
    globo(g,crudo);
    const v=viejos.find(r=>acierta(r.d,t)&&llega-r.fin<12e4);if(v){if(cuando-v.fin<MARGEN*1000){const s=bien(v);if(s){const pri=v.ok.length>1&&v.ok[0].id==g.id;avisa('rango',`¡${g.n} ${v.ok.length==1?'lo acertó':pri?'lo escribió primero':'también lo acertó'}! ${s}`,`${v.d.era} ${v.d.n}`,3.4,'p_tarde',1)}}else if(!v.ok.some(o=>o.id==g.id))avisa('anima',`Sí, ${g.n}, ${v.d.era.toLowerCase()} ${v.d.n}`,'¡A por este, que ya hay otro!');return}
    if(k&&k!=g.dis)muta(g,k),aFlota(g,.3);
    const c=Object.keys(COLOR).find(c=>new RegExp(`(?<![a-z])${c}`).test(t));if(c&&t.split(' ').length<5){tinte=COLOR[c];ti.clearRect(0,0,tinta.width,tinta.height);fijaTinta(0);avisa('cambia',`${g.n} cambia el color`,crudo,2.6,'p_color');return}
    if(/^(una |otra |dame |pide )*(pistas?|ayuda|no se)\b/.test(t)){if(llega-tPista>5000&&pistaMas())avisa('anima',`Pista para ${g.n}`,nivel>1?letras(act.d):act.p,3);else avisa('anima',`${g.n} pide una pista`,nivel>2?'¡Ya no hay más!':'¡Ahora mismo viene otra!');return}
    const gr=GRUPO.find(x=>x[1].test(t));if(gr){pedido=gr;avisa('cambia',`${g.n} elige el siguiente`,`¡Será sobre ${gr[0]}!`,2.6,'p_cat');return}
    if(/^(hola+|buenas|hey|ey|holi)\b/.test(t)){avisa('anima',`¡Hola, ${g.n}!`,'¿Tú qué crees que es?',2.6,'p_hey');return}
    avisa('no',`${g.n}: ${['¡No es eso!','¡Casi, casi no!','¡Sigue mirando!','¡Prueba otra vez!'][nNo++%4]}`,crudo.length>60?crudo.slice(0,58)+'…':crudo,2.8,uni(['p_no0','p_no1','p_no2','p_no3','p_no4']),0,1)}
  const sig=()=>{let ya=[];try{ya=JSON.parse(guarda('dl_dibujos')||'[]')}catch{}let l=DIBUJOS.filter(d=>!ya.includes(d.id));if(pedido){const m=DIBUJOS.filter(d=>d.p==pedido[2]),a=m.filter(d=>!ya.includes(d.id));l=a.length?a:m.filter(d=>!ya.slice(-6).includes(d.id));pedido=null}else if(l.length){const o=l.filter(d=>d.p!=act?.d.p);if(o.length)l=o;const e=num<NRAP?l.filter(d=>ESTRENO.includes(d.id)):[];if(e.length)l=e}else{ya=ya.slice(-20);l=DIBUJOS.filter(d=>!ya.includes(d.id))}
    const d=l[Math.floor(Math.random()*l.length)];guarda('dl_dibujos',JSON.stringify([...ya.filter(x=>x!=d.id),d.id].slice(-55)));return d};
  const reloj=()=>{const q=Math.max(0,Math.ceil((fin-ahora())/1000)),b=$('bordo');b.firstChild.textContent=fase=='dibuja'?`${act?.ok.length?'¡CORRE!':'QUEDAN'} 0:${String(q).padStart(2,'0')}`:'¡TIEMPO!';b.lastChild.textContent=`Dibujo ${num}`};
  async function juega(j){J=j;try{for(const[k,v]of JSON.parse(guarda('dl_aciertos')||'{}').nv||[])if(Date.now()-JSON.parse(guarda('dl_aciertos')).t<27e5)NV.set(k,v)}catch{}
    $('tiempo').hidden=true;let solo=0,nSolo=0,nP=0,avF=0;setInterval(()=>{if(NV.size)guarda('dl_aciertos',JSON.stringify({t:Date.now(),nv:[...NV].slice(-80)}));for(const g of[...G.values()])if(g.v=='flota'&&ahora()-g.visto>36e4)fuera(g.id)},5000);
    for(;;){const d=sig();num++;cuentaD('hechos');act={d,ok:[],p:d.p};carga('a_'+d.id);trocea(d);nivel=0;fase='dibuja';ini=ahora();const dura=num<=NRAP?RAPIDO:DURA;fin=ini+dura*1000;if(num==1)av=.12;tPista=ini;solo=ini+(num>1?5000:0);hasta=0;pone=null;base();reloj();habla(num>1?uni(['p_va0','p_va1','p_va2','p_va3']):'p_hola',1);gesto();let u=6,ult=ini;
      while(ahora()<fin){await espera(.1);const t=ahora(),dt=t-ult,q=(fin-t)/1000;ult=t;av=Math.min(1,av+(1-av)*dt/Math.max(300,fin-t-900));if((hasta&&t>hasta||!hasta&&avisos.length)&&!muestra()){hasta=0;pone=null;base()}reloj();
        if(!enFiesta())avF=0;else if(!avF){avF=1;avisa('fiesta','¡FIESTA! Lo habéis conseguido','Cada acierto vale doble',3.4)}
        if(!act.ok.length&&nivel<(q<dura*.2?3:q<dura*.42?2:q<dura*.68?1:0)){const n=nivel;if(pistaMas()){if(n<2)habla(n?'p_letras':'p_pista')}}
        const c=Math.ceil(q);if(c<u&&c>0&&c<6){if(u==6)habla('p_fin');u=c;nota(700,0,.09,.1,'square')}
        if(t-ultCom>11000&&t-solo>8000&&q>7&&!hasta){solo=t;const s=nSolo++;if(s%2){habla('p_solo'+(s>>1)%5);gesto();const r=(s>>1)%5;if(r==2)avisa('anima','Escribe un color','¡y pinto con él!',3);if(r==3)avisa('anima','Croqueta, de la pandilla, dice','¡Es una croqueta!',3)}else{const i=nP++%3,g=PANDI[i],f=J.pandi[i];g.feliz=1;setTimeout(()=>g.feliz=0,2600);nota(520,0,.1,.06,'sine',700);avisa('anima',`${g.n}, de la pandilla, dice`,f[Math.floor(Math.random()*f.length)],2.8)}}}
      av=1;fase='final';act.fin=ahora();reloj();aviva(d);revelado();gesto();temblorcito();const s=habla('a_'+d.id,1);fuegos(act.ok.length?5:2);[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.22,.11));suelta(A0.x,A0.y,A0.z+1,act.ok.length?90:40,7,FIESTA,6);for(const g of PANDI)g.feliz=1;
      await espera(FINAL);await s;for(const g of PANDI)g.feliz=0;vivo.lib();mini={c:vivo.c,d,ok:act.ok};vivo=null;viejos.unshift(act);viejos.length=Math.min(viejos.length,3)}}
  const temblorcito=()=>nota(90,0,.4,.16,'sine',45);
  let par=0;
  return{juega,mensaje,nuevo(){num=0;viejos.length=0},cuadro(now){mueveVivo(now);if(++par%2)pintaHoja(now/1000)},get palabra(){return act?.d.w||''}}}
