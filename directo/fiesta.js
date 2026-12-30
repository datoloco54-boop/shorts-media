// Luces y ambiente. Todo se mueve despacio y sin destellos: ninguna luz cambia más de una vez por segundo (personas fotosensibles).
import * as T from 'three';
const TINTAS=['#ff3d8b','#22c3ff','#ffcf1f','#3fdc80','#a35bff'];
const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
export function fiesta(S,quieto){
  S.background=lienzo(4,512,x=>{const g=x.createLinearGradient(0,0,0,512);[[0,'#2b1a86'],[.35,'#6a2fc4'],[.6,'#e0559f'],[.78,'#ff9a5c'],[1,'#ffc46b']].forEach(a=>g.addColorStop(...a));x.fillStyle=g;x.fillRect(0,0,4,512)});
  S.fog=new T.Fog('#c0509f',30,75);
  // focos que barren el cielo
  const cono=new T.CylinderGeometry(1.5,.12,15,24,1,true).translate(0,7.5,0),n=cono.attributes.position,c=new Float32Array(n.count*3);
  for(let i=0;i<n.count;i++)c.fill(Math.pow(1-n.getY(i)/15,1.4),i*3,i*3+3);cono.setAttribute('color',new T.BufferAttribute(c,3));
  const focos=[-5.2,-3.4,-.2,3.1,5].map((x,i)=>{const m=new T.Mesh(cono,new T.MeshBasicMaterial({color:TINTAS[i],vertexColors:true,transparent:true,opacity:.34,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.position.set(x,-1.7,-8.5);S.add(m);return m});
  // manchas de luz en el agua
  const halo=lienzo(128,128,x=>{const g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,128,128)}),plano=new T.PlaneGeometry(6,6).rotateX(-Math.PI/2);
  const manchas=TINTAS.map(q=>{const m=new T.Mesh(plano,new T.MeshBasicMaterial({map:halo,color:q,transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.position.y=-1.7;S.add(m);return m});
  // bombillas: arco, pedestal de Lolo y borde del plató
  const sitios=[];for(let i=0;i<=26;i++){const a=Math.PI*i/26;sitios.push([3.28*Math.cos(a),.5+3.28*Math.sin(a),-5.8])}
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;sitios.push([1.4*Math.cos(a),.5,-4.7+1.4*Math.sin(a)])}for(let i=0;i<19;i++)sitios.push([-3.4+i*.378,.18,-1.97]);
  const bom=new T.InstancedMesh(new T.SphereGeometry(.1,12,8),new T.MeshBasicMaterial({toneMapped:false}),sitios.length),M=new T.Matrix4(),q=new T.Color(),cl=TINTAS.map(x=>new T.Color(x));sitios.forEach((p,i)=>bom.setMatrixAt(i,M.makeTranslation(...p)));bom.frustumCulled=false;S.add(bom);
  // globos de feria que suben
  const NG=12,gl=new T.InstancedMesh(new T.SphereGeometry(.36,18,14).scale(1,1.2,1),new T.MeshStandardMaterial({roughness:.25}),NG),G=[];gl.frustumCulled=false;S.add(gl);
  for(let i=0;i<NG;i++){G.push({x:(i%2?1:-1)*(3.4+(i*37%10)*.35),y:-2+i*1.1,z:-9+(i*53%7)*.7,v:.35+(i*29%5)*.07});gl.setColorAt(i,cl[i%5])}
  let e=0;
  return(t,dt,fuerza,golpe)=>{   // fuerza: 0 normal, 1 fiesta; golpe: 1 al dar el bombo y baja hasta 0
    e+=(fuerza-e)*Math.min(1,dt*1.5);const v=quieto?.15:1;
    focos.forEach((f,i)=>{f.rotation.z=Math.sin(t*(.35+.05*i+e*.25)*v+i*1.7)*(.42+e*.12);f.rotation.x=.12+Math.sin(t*.3*v+i)*.1;f.material.opacity=.26+e*.2+golpe*.05;f.scale.x=f.scale.z=1+e*.5});
    manchas.forEach((m,i)=>{const a=t*.25*v+i*1.257;m.position.x=Math.cos(a)*4.4;m.position.z=1.5+Math.sin(a*1.3)*4;m.material.opacity=.4+e*.3});
    for(let i=0;i<sitios.length;i++){const w=.5+.5*Math.sin(t*3*v-i*.45);q.copy(cl[(i+Math.floor(e*2))%5]).lerp(cl[2],e*.3).multiplyScalar(.45+w*.95);bom.setColorAt(i,q)}bom.instanceColor.needsUpdate=true;
    G.forEach((b,i)=>{b.y+=b.v*dt*(1+e*2);if(b.y>11)b.y=-3;gl.setMatrixAt(i,M.makeTranslation(b.x+Math.sin(t*.7+i)*.25,b.y,b.z))});gl.instanceMatrix.needsUpdate=true;
  }}
