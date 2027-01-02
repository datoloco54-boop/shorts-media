// «¿Lo dejas pasar?»: llega alguien sospechoso a la puerta de la fiesta de Lolo, el chat escribe sí o no y pasa algo gordo.
// El chat llega con retraso: un voto cuenta para quien se veía en pantalla al escribirlo. Si llega tarde da su ★ igual y, si Lolo
// había decidido solo, le hace cambiar de opinión. Un voto nunca quita nada.
import {persona} from './munecos.js?v=16';
const DURA=19,RAPIDO=16,NRAP=6,TRAS=9,META=6,LIOS=3,VE=8000,MARGEN=35000;   // VE: nadie puede haber visto a alguien antes de ese tiempo
const SI=/^(s+i+p?|yes|ye+s|ok(ey)?|pas[ae]n?|adentro|dentro|claro( que si)?|dale|venga|entra|que pase|dejal[oa]|1)(?![a-z0-9])|^[👍✅💚]/u,NO=/^(n+o+p?|fuera|ni loc[oa]|al agua|agua|nunca|jamas|que no|2)(?![a-z0-9])|^[👎❌🚫]/u,NOVOTO=/^no (se|lo se|entiendo|funciona|va|veo|oigo|hay|me|puedo|tengo)\b/;
export const voto=t=>NOVOTO.test(t)?null:SI.test(t)?1:NO.test(t)?0:null;
export function creaPuerta({T,S,C,L,PANDI,G,$,pinta,nota,di,carga,espera,asciende,NV,aFlota,salta,suelta,fuegos,FIESTA,globo,quita,muta,viste,tira,rotulo,DISFRAZ,guarda,fuera,cuentaD,esc,pon,caja,cil,baraja,chof,quieto,TX,CX}){
  const ahora=()=>performance.now();
  // ---- La puerta: marco de luces, rótulo y dos hojas que se abren
  const P=new T.Group(),M=(g,c,e=0)=>new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.5,emissive:c,emissiveIntensity:e}));P.position.set(CX-.05,0,-.35);S.add(P);
  {const arco=(r,c,z)=>{const m=M(new T.TorusGeometry(r,.1,10,32,Math.PI),c,.55);m.position.set(0,1.75,z);P.add(m);for(const s of[-1,1]){const q=M(cil(.1,.1,1.75),c,.55);q.position.set(s*r,.875,z);P.add(q)}};arco(1.22,'#ffcf1f',.05);arco(1.02,'#ff3d8b',.1);
    const f=new T.Mesh(new T.ShapeGeometry((()=>{const h=new T.Shape();h.moveTo(-1,0);h.lineTo(1,0);h.lineTo(1,1.75);h.absarc(0,1.75,1,0,Math.PI);h.lineTo(-1,0);return h})(),24),new T.MeshBasicMaterial({color:'#ffe9a3',side:T.DoubleSide}));f.position.z=-.12;P.add(f)}
  const hojas=[-1,1].map(s=>{const g=new T.Group(),h=new T.Shape();h.moveTo(0,0);h.lineTo(-s*.96,0);h.lineTo(-s*.96,2.7);h.lineTo(0,1.75);const e=new T.Shape();e.moveTo(0,0);e.lineTo(-s*.95,0);e.lineTo(-s*.95,2.68);for(let i=0;i<=8;i++){const x=.95*i/8;e.lineTo(-s*(.95-x),1.75+Math.sqrt(Math.max(0,.9-x*x)))}const m=new T.Mesh(new T.ExtrudeGeometry(e,{depth:.08,bevelEnabled:false}),new T.MeshStandardMaterial({color:'#6a2be0',roughness:.45,side:T.DoubleSide}));m.castShadow=true;g.add(m);const b=M(new T.SphereGeometry(.09,14,10),'#ffcf1f',.3);b.position.set(-s*.8,1.15,.14);g.add(b);for(const y of[.55,1.6]){const q=M(caja(.5,.6,.05,.04),'#8d55ff');q.position.set(-s*.45,y,.1);g.add(q)}g.position.set(s*.98,0,0);P.add(g);return g});
  {const c=document.createElement('canvas');c.width=512;c.height=150;const x=c.getContext('2d');x.fillStyle='#ff3d8b';x.beginPath();x.roundRect(6,6,500,138,40);x.fill();x.lineWidth=10;x.strokeStyle='#ffe27a';x.stroke();x.fillStyle='#fff';x.font='92px Lilita,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('FIESTA',256,80);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(2.1,.62),new T.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,3.1,.2);P.add(m);P.letrero=m}
  // ---- La cola: quien escribe se pone en la pasarela, con su nombre y su número, y llega a la puerta por orden
  const SITIOS=5,PZ=3.95,PY=-1.5,pasarela=pon([[caja(6.6,.26,1.25,.1),'#ffcf1f',0,-.13,0],[caja(6.64,.1,1.29,.04),'#ff3d8b',0,-.3,0],...[-2.7,-.9,.9,2.7].map(x=>[cil(.1,.1,1.2),'#ffffff',x,-.8,0]),...Array.from({length:SITIOS},(_,i)=>[cil(.4,.4,.03,28),'#ffffff',-2.24+i*1.12,.01,.1])],0,PY,PZ);
  const suelta1=g=>{if(g.fl){g.m.remove(g.fl);g.fl=null}};
  function rotula(g,t){if(g.rt===g.r&&g.tx===t)return;S.remove(g.r);g.r.material.map.dispose();g.r.material.dispose();const n=NV.get(g.id)||0;g.r=rotulo(t+(n&&!/º/.test(t)?` ★${n}`:''));g.rt=g.r;g.tx=t;S.add(g.r)}
  function ordena(){cola.forEach((q,i)=>{const g=G.get(q.id);if(!g||g.cae||!(g.v=='flota'||g.v=='cola'))return;if(i<SITIOS){if(g.v!='cola'||g.pc!=i){suelta1(g);g.v='cola';g.pc=i;g.e=.84;salta(g,-2.24+i*1.12,PY,PZ+.1,g.b?.5:.9)}}else if(g.v!='flota')aFlota(g);rotula(g,`${i+1}º ${g.n}`)});
    $('lema').textContent=cola.length>1?`${cola.length} en la cola. Escribe y te pones`:'Escribe lo que quieras y entras tú'}
  const flotando=g=>{g.pc=-1;aFlota(g);rotula(g,g.n)};
  esc.patos.forEach((p,i)=>{if(p.position.z>2)p.position.x=99});let hoja=0,abierta=0;
  // ---- Efectos
  const volando=[];let nivelAgua=0,metaAgua=0,giro=0,flota=0,metaFlota=0,crece=null;const agua=esc.agua;
  const lanza=(d,x,y,z,vx,vy,vz,e=.7,g=11)=>{const m=persona(Math.floor(Math.random()*99),d);m.scale.setScalar(e);m.position.set(x,y,z);S.add(m);volando.push({m,vx,vy,vz,g,r:Math.random()*6-3,q:Math.random()*6-3,t:0})};
  const invitados=()=>[...G.values()].filter(g=>g.v=='inv'),todos=()=>[...PANDI,...invitados()];
  const FX={
    confeti(){fuegos(6);for(let i=0;i<5;i++)setTimeout(()=>suelta(-.5,4,-1,50,9,FIESTA,7),i*500)},
    lluvia(g,x){for(let i=0;i<22;i++)setTimeout(()=>lanza(x||'croqueta',(Math.random()-.5)*6.5,8+Math.random(),-1+Math.random()*4,0,0,0,.55+Math.random()*.3,5),i*150)},
    nieva(){for(let i=0;i<24;i++)setTimeout(()=>{for(let k=0;k<4;k++)suelta((Math.random()-.5)*8,7.5,-2+Math.random()*5,5,1.5,['#ffffff','#dff4ff'],-2,2.2)},i*190)},
    clones(g,x){for(let i=0;i<24;i++)setTimeout(()=>{lanza(x,CX,1,.4,-1-Math.random()*5,5+Math.random()*4,1+Math.random()*3.4,.5+Math.random()*.3);if(i%3==0)nota(500+Math.random()*500,0,.1,.08,'square')},i*130)},
    terremoto(){esc.tiembla(3.4);for(let i=0;i<9;i++)setTimeout(()=>{nota(80+Math.random()*50,0,.3,.17,'sawtooth',45);suelta((Math.random()-.5)*6,2,-1,16,6,FIESTA,6)},i*340)},
    explota(g){esc.tiembla(1.6);nota(200,0,.9,.22,'sawtooth',35);for(let i=0;i<3;i++)suelta(g.m.position.x,1.6,-1.5,90,13,['#fff6df','#ff8fd0','#ffcf1f'],9);for(const q of todos())if(q!=g){q.feliz=1;salta(q,...q.b||q.casa,1.2)}},
    inunda(g,x){metaAgua=2.1;agua.material.color.set(x=='barro'?'#8a5a34':'#12c4e8');for(let i=0;i<7;i++)setTimeout(chof,i*350);setTimeout(()=>metaAgua=0,3900);setTimeout(()=>agua.material.color.set('#12c4e8'),6500)},
    convierte(g,x){for(const q of todos())if(q!=g){viste(q,x);suelta(q.m.position.x,q.m.position.y+1,q.m.position.z,14,4,['#9b6bff','#5df08a','#ffffff'],5)}[300,420,600,840].forEach((f,i)=>nota(f,i*.09,.2,.1,'sine',f*1.4));setTimeout(()=>{for(const p of PANDI)viste(p,p.d0)},6500)},
    gira(){if(!quieto&&cola.length<4)giro=1e-6;else FX.confeti();[440,550,660,880].forEach((f,i)=>nota(f,i*.14,.2,.09))},
    vuelan(){metaFlota=1;for(let i=0;i<6;i++)nota(300+i*90,i*.12,.3,.07,'sine',500+i*120);setTimeout(()=>metaFlota=0,4200)},
    gigante(g){crece={g,t:0};esc.tiembla(3.6);for(let i=0;i<8;i++)setTimeout(()=>nota(90,0,.3,.18,'sine',45),i*420)},
    apagon(){const f=$('fundido');f.style.transition='opacity .6s';f.style.opacity=.82;nota(400,0,1,.14,'sawtooth',40);setTimeout(()=>{f.style.opacity='';setTimeout(()=>f.style.transition='',700)},3000)}};
  // ---- Partida
  let J,act=null,ant=null,fase='',fin=0,num=0,lios=0,ultVoz='',finHabla=0,minLag=1/0,hasta=0,nPan=0,ultTuyo=-1e9;const avisos=[],cola=[];
  const uni=a=>{let k;do k=a[Math.floor(Math.random()*a.length)];while(k==ultVoz&&a.length>1);return ultVoz=k};
  const habla=async(id,ya,tono=1)=>{if(!id)return 0;if(!ya&&ahora()<finHabla+400)return 0;finHabla=ahora()+2000;const s=await di(id,tono);finHabla=ahora()+s/tono*1000;return s/tono};
  const dice=async(id,tono)=>{const s=await habla(id,1,tono);await espera(s);return s};   // habla y espera a que acabe
  const TONO=[1.32,.8,1.5,.7,1.2,1.42,.88],tono=g=>TONO[g.id.charCodeAt(0)%7];
  const caras=()=>{const a=[...act?.votos.values()||[]],s=a.filter(x=>x.v).length,n=a.length-s;$('v1').lastChild.textContent=`pasa · ${s==1?'1 voto':s+' votos'}`;$('v0').lastChild.textContent=`al agua · ${n==1?'1 voto':n+' votos'}`;return[s,n]};
  const marca=()=>{const n=invitados().length,e=$('energia');e.firstChild.style.transform=`scaleX(${Math.min(1,n/META)})`;e.lastChild.textContent=`Fiesta ${n} de ${META}  ·  Líos ${'●'.repeat(lios)}${'○'.repeat(LIOS-lios)}`};
  const base=()=>pinta(act.tuyo?'rango':'',act.etapa?'FÍJATE BIEN':act.tuyo?`${act.n} quiere entrar`:`${act.n} dice`,act.etapa?act['p'+act.etapa]:`«${act.dice}»`);
  const muestra=()=>{const x=avisos.shift();if(!x)return false;pinta(x.c,x.a,x.b);hasta=ahora()+(avisos.length?Math.min(x.s,1.8):x.s)*1000;if(x.v)habla(x.v);return true};
  const avisa=(c,a,b,s=2.4,v='')=>{avisos.push({c,a,b,s,v});while(avisos.length>4)avisos.shift();if(fase=='vota'&&!hasta&&!act?.tuyo)muestra()};
  const estrella=g=>{asciende(g);g.feliz=1;setTimeout(()=>g.feliz=0,3500);suelta(g.m.position.x,g.m.position.y+1.2,g.m.position.z,24,4,FIESTA,5);return`★${NV.get(g.id)}`};
  const sitio=i=>[[-.95,-1.8,-.1,-2.65,.7,-1.4,-.5,-2.2][i%8],.35,i>4?-3.05:-2.5];
  const quitaG=g=>{if(G.get(g.id)===g)fuera(g.id)};
  function crea(d,n,sub){const g={id:'per'+num+Math.random(),n,sem:Math.floor(Math.random()*99),v:'turno',racha:0,e:1.45,u:0,orden:0,visto:ahora(),per:1};g.r=rotulo(n.replace(/^(una?|el|la) /i,'').replace(/^./,c=>c.toUpperCase()),'#8dffb0',sub);S.add(g.r);viste(g,d);g.m.position.set(-5.4,.3,1.2);G.set(g.id,g);return g}
  // el chat: votos, y cualquier otra cosa pone a esa persona en la cola con lo que ha escrito
  function mensaje(g,crudo,t,hora){const llega=ahora();let edad=0;if(hora){const l=Date.now()-hora;minLag=Math.min(minLag,l);edad=Math.max(0,Math.min(6e4,l-(minLag<0||minLag>2e4?minLag-2000:0)))}const cuando=llega-edad,v=voto(t);
    const nueva=!g.b;if(nueva)g.m.position.set(3.5,-2.6,7.5);
    if(v===null){const d=Object.keys(DISFRAZ).find(k=>DISFRAZ[k].test(t));if(g.v!='turno')globo(g,crudo);const q=cola.find(x=>x.id==g.id);if(q){q.dice=crudo;q.t=t;q.d=d||q.d}else cola.push({id:g.id,nom:g.n,dice:crudo,t,d});cuentaD('cola');if(d&&d!=g.dis){const f=g.fl;muta(g,d);if(f)g.fl=null}
      if(nueva&&!g.cae&&g.v!='cola')g.v='flota';ordena();if(g.v=='flota'&&!g.fl&&!g.cae)aFlota(g);const pos=cola.findIndex(x=>x.id==g.id)+1;avisa('rango',`${g.n}, ${pos==1?'¡te toca ya!':`hay ${pos-1} delante de ti`}`,crudo.length>50?crudo.slice(0,48)+'…':crudo,1.8);
      if(act&&!act.tuyo&&fase=='vota')fin=Math.min(fin,llega+(act.votos.size?5000:3500));return}
    if(nueva&&!g.cae)aFlota(g);
    if(g.v=='flota')globo(g,v?'SÍ':'NO',5);nota(v?700:420,0,.1,.08);cuentaD('votos');
    // ¿a quién estaba viendo? Si el de ahora acababa de llegar, el voto es para el anterior
    const a=act&&fase=='vota'&&cuando>act.ini+VE?act:ant&&cuando-ant.fin<MARGEN&&(!act||fase!='vota'||cuando<act.ini+VE)?ant:act;if(!a)return;
    const nuevo=!a.votos.has(g.id);a.votos.set(g.id,{v,n:g.n});
    if(a===act&&fase=='vota'){caras();if(nuevo){const[s,n]=caras();if(s+n==1)fin=Math.min(fin,Math.max(llega+TRAS*1000,act.ini+12000));avisa(v?'si':'no',`${g.n} dice`,v?'¡SÍ, QUE PASE!':'¡NO, AL AGUA!',1.8)}return}
    if(!nuevo||a.tuyo&&a.pid==g.id)return;
    // voto con retraso sobre alguien ya resuelto
    cuentaD('tarde');const bien=a.tuyo?v==1:v==a.ok;
    if(a.solo&&v!=a.dec&&!a.vuelta&&(v||!a.tuyo)){a.vuelta=1;pend={a,v,n:g.n,g};return}
    if(bien)avisa('rango',`¡${g.n} tenía razón! ${estrella(g)}`,`Dijo ${v?'sí':'no'} a ${min(a.n)}`,2.6,'q_razon');else avisa('anima',`${g.n} también dijo ${v?'sí':'no'}`,`a ${min(a.n)}. ¡Ups!`,2)}
  const min=n=>n.replace(/^(Una?|El|La) /,c=>c.toLowerCase());
  let pend=null,repite=[];
  const sig=()=>{while(cola.length){const q=cola.shift(),g=G.get(q.id);if(g&&/^(flota|cola|inv)$/.test(g.v)&&!g.cae){g.pc=-1;rotula(g,g.n);g.v='turno';ordena();return{tuyo:g,q}}}
    if(!repite.length){let ya=[];try{ya=JSON.parse(guarda('dl_puerta')||'[]')}catch{}const l=baraja(J.gente);repite=[...l.filter(x=>!ya.includes(x.id)),...l.filter(x=>ya.includes(x.id))]}
    // que no salgan tres seguidos iguales
    let i=repite.findIndex(x=>!(racha.length>1&&racha.every(r=>r==x.ok)));if(i<0)i=0;const p=repite.splice(i,1)[0];racha.push(p.ok);if(racha.length>2)racha.shift();try{guarda('dl_puerta',JSON.stringify([...JSON.parse(guarda('dl_puerta')||'[]').filter(x=>x!=p.id),p.id].slice(-16)))}catch{}return{p}};
  const racha=[];
  async function entra(g,a){abierta=1;habla('q_pasa',1);nota(500,0,.3,.1,'sine',900);await espera(.35);salta(g,P.position.x,0,.3,.6);await espera(.62);salta(g,P.position.x,0,-.9,.3);await espera(.3);const n=invitados().length;g.v='inv';g.e=.86;g.mudo=!a.tuyo;if(a.tuyo)g.v='inv';if(!a.tuyo&&g.r)g.r.visible=false;g.casa2=sitio(n);salta(g,...g.casa2,.9);setTimeout(()=>abierta=0,700);await espera(.45)}
  async function cae(g){esc.abre(2);g.cae=1;g.vy=0;g.k=1;g.giro=(Math.random()-.5)*7;quita(g);nota(500,0,.5,.13,'sawtooth',90);await espera(1);esc.abre(null)}
  async function todosAlAgua(){esc.tiembla(2.6);pinta('no','¡TRES LÍOS!','¡Se acabó la fiesta!');const s=habla('q_lio3',1);await espera(.9);for(const g of invitados()){g.cae=1;g.vy=5+Math.random()*4;g.k=1;g.giro=(Math.random()-.5)*9;nota(500,0,.5,.07,'sawtooth',90)}suelta(-1,1,-2,120,10,FIESTA,9);await espera(Math.max(2.6,await s-.9));for(const g of invitados()){if(g.per)quitaG(g);else flotando(g)}ordena();lios=0;marca();await espera(.5)}
  async function fiestaLlena(){cuentaD('fiestas');pinta('fiesta','¡FIESTA COMPLETA!','¡La mejor del mundo!');const s=habla('q_lleno',1);FX.confeti();for(const g of todos())g.feliz=1;for(const g of G.values())if(g.v=='flota'){g.feliz=1;if(act.votos.has(g.id)||ant?.votos.has(g.id))estrella(g)}await espera(1.6);FX.gira();await espera(4.2);await s;for(const g of G.values())g.feliz=0;for(const g of invitados()){if(g.per){lanza(g.dis,...g.m.position.toArray(),(Math.random()-.5)*5,8,2,.86);quitaG(g)}else flotando(g)}ordena();lios=0;marca();await espera(.8)}
  async function efecto(a,g,si){const s=!si&&a.tuyo?0:habla(a.tuyo?(si?a.vsi:a.vno):`g_${a.id}_${si?'si':'no'}`,1);if(si){if(a.tuyo||a.ok)nota(660,0,.15,.1),nota(990,.1,.25,.1);else nota(200,0,.5,.14,'sawtooth',90);FX[a.fx](g,a.x);for(const q of todos())q.feliz=1}const voz=await s;await espera(Math.max(voz+.2,(si?4.4:2)*(cola.length>3?.55:cola.length?.8:1)));for(const q of todos())q.feliz=0}
  // un voto tardío le da la vuelta a lo que Lolo decidió solo
  async function cambia({a,v,n,g:quien}){pinta('cambia',`${n} dice que ${v?'sí':'no'}`,'¡Lolo cambia de opinión!');await dice('q_cambio');a.dec=v;let g=a.g&&G.get(a.g.id)===a.g?a.g:null;const bien=a.tuyo?v:v==a.ok;
    if(v){if(!g){g=crea(a.d,a.n,'PERSONAJE');g.m.position.set(TX,-2,2.5)}g.cae=0;g.e=1.2;if(g.fl){g.m.remove(g.fl);g.fl=null}g.v='turno';await entra(g,a);a.g=g;pinta(bien?'si':'no',`${a.n} vuelve y pasa`,a.si);await efecto(a,g,1);if(!bien)lios++}
    else if(g){g.v='turno';g.mudo=0;g.cae=1;g.vy=8;g.k=1;g.giro=6;pinta(bien?'si':'no',`${a.n}, al agua`,a.no);nota(500,0,.6,.13,'sawtooth',80);await efecto(a,g,0);if(!bien||!lios);else if(!a.ok)lios--;if(a.tuyo){flotando(g);ordena()}else quitaG(g)}
    invitados().forEach((x,i)=>{x.casa2=sitio(i);salta(x,...x.casa2,.5)});marca();if(G.has(quien.id)&&bien)pinta('rango',`¡Bien visto, ${n}! ${estrella(quien)}`,a.tuyo?'¡Gracias por defenderle!':v?'Había que dejarle pasar':'Había que pararle'),await espera(1.8);if(lios>=LIOS)await todosAlAgua()}
  async function juega(j){J=j;$('tiempo').hidden=false;$('v1').firstChild.textContent='Escribe SÍ';$('v0').firstChild.textContent='Escribe NO';marca();gestoL();
    try{const k=JSON.parse(guarda('dl_portero')||'{}');if(Date.now()-k.t<27e5)for(const[i,v]of k.nv)NV.set(i,v)}catch{}
    setInterval(()=>{if(NV.size)guarda('dl_portero',JSON.stringify({t:Date.now(),nv:[...NV].slice(-80)}));for(const g of[...G.values()])if(g.v=='flota'&&ahora()-g.visto>36e4)fuera(g.id)},5000);
    for(;;){if(pend){const x=pend;pend=null;await cambia(x)}
      const{p,tuyo,q}=sig();num++;cuentaD('visitas');let g;
      if(tuyo){g=tuyo;const rs=J.resp.find(x=>new RegExp(x[1],'u').test(q.t)),si=rs?rs[2]:Math.random()<.72?1:0,ki=Math.floor(Math.random()*5),fx=rs?.[4]||['confeti','gira','vuelan','lluvia','clones'][num%5];
        act={id:'tu',pid:g.id,tuyo:1,n:g.n,d:g.dis,dice:q.dice.length>90?q.dice.slice(0,88)+'…':q.dice,ok:1,quiere:si,vsi:rs&&si?'t_'+rs[0]:'s_'+ki,vno:rs&&!si?'t_'+rs[0]:'n_'+ki,si:rs&&si?rs[3]:J.rsi[ki],no:rs&&!si?rs[3]:J.rno[ki],fx,x:rs?.[5]||g.dis||'croqueta'};carga(act.vsi);carga(act.vno);suelta1(g);g.v='turno';g.e=1.45}
      else{g=crea(p.d,p.n,'PERSONAJE');act={...p}}
      const dura=(tuyo?(cola.length>5?3.2:cola.length>2?4.5:7.5):num<=NRAP?RAPIDO:DURA)*1000;Object.assign(act,{g,votos:new Map,etapa:0,ini:ahora()});fin=act.ini+dura;fase='vota';hasta=0;esc.cuenta(fin,dura);salta(g,TX,0,0,tuyo?.9:1.1);caras();base();gestoL();const[i1,i2]=tuyo?[.99,1]:[.3,.6];
      if(!tuyo)for(const k of['dice','p1','p2','si','no'])carga(`g_${act.id}_${k}`);
      (async()=>{const a=act;await dice(num==1?'q_hola':tuyo&&cola.length>1?'':tuyo?uni(['q_tu0','q_tu1']):uni(['q_va0','q_va1','q_va2','q_va3']));if(!tuyo&&act==a&&fase=='vota'){await habla(`g_${a.id}_dice`,1,tono(a))}})();
      let u=6,pan=ahora()+5000,ultP=0;
      while(ahora()<fin){await espera(.1);const t=ahora(),k=(t-act.ini)/dura,q=(fin-t)/1000;esc.cuenta(fin,dura);if((hasta&&t>hasta||!hasta&&avisos.length&&!tuyo)&&(tuyo||!muestra())){hasta=0;base()}
        const et=k>i2?2:k>i1?1:0;if(et>act.etapa&&!tuyo){act.etapa=et;esc.tiembla(.5);nota(240,0,.25,.1,'triangle',180);nota(180,.2,.35,.1,'triangle',130);hasta=0;base();habla(`g_${act.id}_p${et}`)}
        const c=Math.ceil(q);if(c<u&&c>0&&c<6){if(u==6)habla('q_fin');u=c;nota(700,0,.09,.11,'square')}
        if(!act.votos.size&&t>pan&&!hasta&&q>6&&!tuyo){pan=t+8500;const i=nPan++%3,x=PANDI[i],f=J.pandi[i];x.feliz=1;setTimeout(()=>x.feliz=0,2400);if(nPan%4==0&&num>1){avisa('anima','¿Quieres entrar tú?','Escribe lo que quieras',2.6);habla('q_pide')}else avisa('anima',`${x.n}, de la pandilla`,f[Math.floor(Math.random()*f.length)],2.2)}}
      // decisión
      fase='decide';avisos.length=0;let[s,n]=caras(),dec,por;const sinV=!(s+n);if(s!=n){dec=s>n?1:0;por=`${Math.max(s,n)} de ${s+n} ${s+n==1?'voto':'votos'}`}else dec=tuyo?act.quiere:Math.random()<.74?1:0;act.solo=sinV;
      pinta('anima',sinV?(tuyo?`${act.n}: ${act.dice}`:'Nadie dice nada…'):s==n?'¡Empate! Decide Lolo':`El chat dice ${dec?'SÍ':'NO'}, ${por}`,'¿Pasa… o al agua?');if(s==n&&!(sinV&&tuyo))habla(sinV?'q_solo':'q_empate',1);esc.tiembla(1.3);for(let i=0;i<8;i++)nota(120+i*12,i*.15,.1,.15,'sawtooth');await espera(s==n&&!tuyo?1.9:1.3);act.dec=dec;act.fin=ahora();const a=act;ant=a;
      if(dec){await entra(g,a);pinta(a.ok?'si':'no',tuyo?`${a.n} está dentro`:`${a.n} ya está dentro`,a.si);if(!a.ok){lios++;cuentaD('lios')}marca();await efecto(a,g,1)}
      else{const h=tuyo?0:habla('q_fuera',1);if(tuyo)habla(a.vno,1);pinta(a.ok&&!tuyo?'no':'si',`${a.n}, ¡al agua!`,'¡CHOF!');await cae(g);await espera(Math.max(0,await h-1));pinta(a.ok&&!tuyo?'no':'si',`${a.n}, al agua`,a.no);await efecto(a,g,0);if(tuyo){if(G.get(g.id)===g){flotando(g);ordena()}}else quitaG(g)}
      // ★ para quien acertó
      if(tuyo&&G.get(g.id)===g)asciende(g);ordena();const ok=[...a.votos].filter(([id,x])=>x.v==a.ok&&G.has(id)&&!(tuyo&&id==a.pid));if(ok.length&&cola.length<4){for(const[id]of ok)estrella(G.get(id));pinta('rango',ok.length==1?`¡Bien visto, ${ok[0][1].n}!`:`¡Bien visto! Aciertan ${ok.length}`,ok.length==1?`Llevas ★${NV.get(ok[0][0])}`:ok.slice(0,2).map(x=>x[1].n).join(', ')+(ok.length>2?'…':''));await espera(1.7)}
      if(lios>=LIOS)await todosAlAgua();else if(invitados().length>=META)await fiestaLlena()}}
  const gestoL=()=>esc.gesto();
  return{juega,mensaje,nuevo(){num=0;lios=0},get votable(){return fase=='vota'},
    cuadro(now,dt){hoja+=((abierta?1.9:0)-hoja)*Math.min(1,dt*7);hojas[0].rotation.y=-hoja;hojas[1].rotation.y=hoja;P.letrero.scale.setScalar(1+Math.sin(now/420)*.035);
      nivelAgua+=(metaAgua-nivelAgua)*Math.min(1,dt*1.8);agua.position.y=-1.9+nivelAgua;pasarela.position.y=PY+nivelAgua;flota+=(metaFlota-flota)*Math.min(1,dt*2);
      let i=0;for(const g of G.values()){const p=g.m.position;i++;if((g.v=='flota'||g.v=='cola')&&!g.cae&&nivelAgua>.02){p.y+=nivelAgua;g.r.position.y+=nivelAgua}if(flota>.01&&(g.v=='inv'||g.v=='pandi')&&!g.cae){const y=flota*(1.7+Math.sin(now/500+i)*.5);p.y+=y;g.r.position.y+=y;g.m.rotation.z+=Math.sin(now/600+i)*.5*flota}if(g.mudo)g.r.visible=false}
      if(flota>.01)L.position.y+=flota*1.1;
      if(crece){crece.t+=dt;const k=crece.t/4.2;if(k>=1||G.get(crece.g.id)!==crece.g)crece=null;else{const e=1+Math.sin(Math.min(1,k*1.15)*Math.PI)*2.1;crece.g.m.scale.multiplyScalar(Math.max(1,e))}}
      if(giro){giro+=dt/2.8;if(giro>=1)giro=0;else C.rotateZ(giro*giro*(3-2*giro)*Math.PI*2)}
      for(let i=volando.length;i--;){const v=volando[i],p=v.m.position;v.t+=dt;v.vy-=v.g*dt;p.x+=v.vx*dt;p.y+=v.vy*dt;p.z+=v.vz*dt;v.m.rotation.x+=v.q*dt;v.m.rotation.z+=v.r*dt;if(p.y<-2||v.t>6){if(p.y<-2&&v.t<6){suelta(p.x,-1.7,p.z,6,3,['#ffffff','#9beeff'],4);if(Math.random()<.2)chof()}tira(v.m);volando.splice(i,1)}}}}}
