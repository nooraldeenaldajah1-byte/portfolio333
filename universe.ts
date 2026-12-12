import * as THREE from 'three';
import {RM,lite} from './env';
import {sIndex} from './scroll';

export function createUniverse(canvas:HTMLCanvasElement,opts:{isUnlocked:()=>boolean;onUnlock:()=>void}){
 const ac=new AbortController();let dead=false,raf=0;
 const on=(t:string,f:any,o:any={})=>addEventListener(t,f,{...o,signal:ac.signal});
 const cv=canvas,ren=new THREE.WebGLRenderer({canvas:cv,antialias:!lite&&innerWidth>900,alpha:true,powerPreference:'high-performance'});
 const small=innerWidth<900;ren.setPixelRatio(Math.min(devicePixelRatio,lite?1:small?1.5:1.75));
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x050204,.042);
 const cam=new THREE.PerspectiveCamera(55,1,.1,400);
 const RED=0xff2a3d,GAP=30,sts=[],side=[1,-1,1,0,0,0];
 const mat=(o={})=>new THREE.LineBasicMaterial(Object.assign({color:RED,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false},o));
 const ptm=(s,o={})=>new THREE.PointsMaterial(Object.assign({color:RED,size:s,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,sizeAttenuation:true},o));
 for(let i=0;i<6;i++){const g=new THREE.Group();g.position.z=-i*GAP;scene.add(g);sts.push(g)}
 scene.add(new THREE.AmbientLight(0x552233,.7));
 const key=new THREE.PointLight(0xff3050,1.3,60);scene.add(key);
 const rim=new THREE.DirectionalLight(0xffffff,.5);rim.position.set(-5,4,6);scene.add(rim);
 /* stardust along the whole journey */
 {const n=lite?700:small?1100:2600,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*60;p[i*3+1]=(Math.random()-.5)*34;p[i*3+2]=10-Math.random()*(GAP*6+20)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));scene.add(new THREE.Points(g,ptm(.07,{opacity:.65})))}
 /* ---- 0 WELCOME: GLOBE ---- */
 const globe=new THREE.Group(),R=2.5;sts[0].add(globe);
 const ll=(la,lo,r)=>{const p=(90-la)*Math.PI/180,t=(lo+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(p)*Math.cos(t),r*Math.cos(p),r*Math.sin(p)*Math.sin(t))};
 const LAND=[[[-168,66],[-140,70],[-95,72],[-80,63],[-60,50],[-67,44],[-80,25],[-97,18],[-85,10],[-105,22],[-117,32],[-125,48],[-135,58]],
  [[-80,10],[-60,10],[-35,-6],[-40,-22],[-58,-38],[-68,-55],[-75,-45],[-72,-18],[-81,-5]],
  [[-10,36],[-9,43],[0,50],[10,58],[30,70],[70,73],[110,77],[170,68],[160,55],[140,45],[122,30],[110,20],[100,5],[80,8],[72,20],[57,25],[43,13],[35,30],[28,36],[10,38]],
  [[-17,21],[-5,36],[10,37],[32,31],[43,12],[51,11],[40,-15],[33,-27],[19,-35],[12,-17],[9,4],[-8,5]],
  [[114,-22],[130,-12],[142,-11],[153,-27],[146,-39],[116,-35]],[[-55,60],[-20,70],[-30,83],[-60,80]]];
 const inP=(x,y,v)=>{let c=false;for(let i=0,j=v.length-1;i<v.length;j=i++){if((v[i][1]>y)!=(v[j][1]>y)&&x<(v[j][0]-v[i][0])*(y-v[i][1])/(v[j][1]-v[i][1])+v[i][0])c=!c}return c};
 {const N=lite?6000:small?9000:18000,pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=i*2.399963,la=Math.asin(y)*180/Math.PI,lo=Math.atan2(Math.sin(th)*r,Math.cos(th)*r)*180/Math.PI;
   if(LAND.some(v=>inP(lo,la,v))){const q=ll(la,lo,R);pts.push(q.x,q.y,q.z)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));globe.add(new THREE.Points(g,ptm(.05,{color:0xff3a4c,opacity:1})))}
 globe.add(new THREE.Mesh(new THREE.SphereGeometry(R-.02,48,32),new THREE.MeshPhongMaterial({color:0x14040a,emissive:0x1d0409,shininess:1,specular:0x000000})));
 {const v:number[]=[],seg=64,push=(a:any,b:any)=>v.push(a.x,a.y,a.z,b.x,b.y,b.z);
  for(let la=-60;la<=60;la+=30)for(let k=0;k<seg;k++)push(ll(la,k*360/seg-180,R+.005),ll(la,(k+1)*360/seg-180,R+.005));
  for(let lo=-180;lo<180;lo+=30)for(let k=0;k<seg;k++)push(ll(-90+k*180/seg,lo,R+.005),ll(-90+(k+1)*180/seg,lo,R+.005));
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));globe.add(new THREE.LineSegments(g,mat({opacity:.2})))}
 const atm=new THREE.Mesh(new THREE.SphereGeometry(R*1.09,48,32),new THREE.ShaderMaterial({transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,
  vertexShader:'varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 n;void main(){float a=pow(1.-abs(dot(n,vec3(0,0,1.))),3.);gl_FragColor=vec4(1.,.12,.2,1.)*a*.9;}'}));sts[0].add(atm);
 const C:Record<string,[number,number]>={sf:[37.7,-122.4],ny:[40.7,-74],sp:[-23.5,-46.6],ld:[51.5,-.1],cp:[-33.9,18.4],db:[25.2,55.3],tk:[35.7,139.7],sg:[1.35,103.8],sy:[-33.9,151.2],be:[52.5,13.4],mo:[55.7,37.6],am:[31.95,35.93],ca:[30,31.2]};
 const AR=[['sf','tk'],['ny','ld'],['ld','db'],['db','sg'],['sg','sy'],['be','am'],['am','tk'],['sp','cp'],['ny','sp'],['ca','be'],['mo','sg'],['am','ny'],['cp','db'],['sf','ny']];
 const curves=[];AR.forEach(([a,b])=>{const A=ll(...C[a],R),B=ll(...C[b],R),mid=A.clone().add(B).multiplyScalar(.5),d=A.distanceTo(B);mid.normalize().multiplyScalar(R+d*.32+.15);
  const cv=new THREE.QuadraticBezierCurve3(A,mid,B);curves.push(cv);globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(cv.getPoints(48)),mat({opacity:.55})))});
 {const p=[];Object.values(C).forEach(c=>{const v=ll(...c,R+.02);p.push(v.x,v.y,v.z)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));globe.add(new THREE.Points(g,ptm(.16,{color:0xffffff})))}
 const PN=curves.length*(lite?2:4),pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(PN*3),3));const parts=new THREE.Points(pg,ptm(.11,{color:0xffd0d5}));globe.add(parts);
 const dat=curves.flatMap((c,i)=>Array.from({length:PN/curves.length},(_,k)=>({c,o:k/(PN/curves.length)+i*.13,s:.12+Math.random()*.1})));
 /* ---- 1 IDENTITY: knot + drift ---- */
 const knot=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.TorusKnotGeometry(1.5,.38,lite?90:160,10,2,3)),mat({opacity:.8}));sts[1].add(knot);
 const drift=(()=>{const n=lite?200:500,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*14;p[i*3+1]=(Math.random()-.5)*9;p[i*3+2]=(Math.random()-.5)*8}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.Points(g,ptm(.06,{color:0xffa0aa}));sts[1].add(o);return o})();
 /* ---- 2 SKILLS: CYBER SHIELD ---- */
 const shield=new THREE.Group(),sh=new THREE.Shape();
 sh.moveTo(0,1.6);sh.bezierCurveTo(.5,1.35,1,1.3,1.35,1.35);sh.bezierCurveTo(1.4,.2,1.1,-.8,0,-1.65);sh.bezierCurveTo(-1.1,-.8,-1.4,.2,-1.35,1.35);sh.bezierCurveTo(-1,1.3,-.5,1.35,0,1.6);
 const sg=new THREE.ExtrudeGeometry(sh,{depth:.35,bevelEnabled:true,bevelThickness:.08,bevelSize:.08,bevelSegments:3,curveSegments:24});sg.center();
 const sm=new THREE.MeshStandardMaterial({color:0x1a0a0d,metalness:.9,roughness:.28,emissive:0x2a0309});
 shield.add(new THREE.Mesh(sg,sm));
 const se=new THREE.LineSegments(new THREE.EdgesGeometry(sg,25),mat({opacity:1}));shield.add(se);
 const inner=new THREE.LineSegments(new THREE.EdgesGeometry(sg,25),mat({opacity:.45}));inner.scale.set(.74,.74,1.4);shield.add(inner);
 const lk=new THREE.Group(),lm=new THREE.MeshStandardMaterial({color:0xff2a3d,emissive:0xff1830,emissiveIntensity:.9});
 lk.add(new THREE.Mesh(new THREE.BoxGeometry(.62,.5,.14),lm));const sk=new THREE.Mesh(new THREE.TorusGeometry(.19,.05,8,20,Math.PI),lm);sk.position.y=.25;lk.add(sk);lk.position.set(0,-.05,.3);shield.add(lk);
 const orb=(()=>{const n=lite?250:600,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=Math.random()*6.283,r=2.1+Math.random()*.9;p[i*3]=Math.cos(a)*r;p[i*3+1]=(Math.random()-.5)*3.6;p[i*3+2]=Math.sin(a)*r}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));return new THREE.Points(g,ptm(.06,{color:0xff6b79}))})();
 shield.add(orb);const wave=new THREE.Mesh(new THREE.RingGeometry(.96,1,64),new THREE.MeshBasicMaterial({color:RED,transparent:true,opacity:0,side:2,blending:THREE.AdditiveBlending,depthWrite:false}));shield.add(wave);
 shield.scale.setScalar(1.15);sts[2].add(shield);
 /* ---- 3 PROJECTS: LAB ---- */
 const lab=new THREE.Group(),shapes=[new THREE.IcosahedronGeometry(.9,0),new THREE.BoxGeometry(1.3,1.3,1.3),new THREE.OctahedronGeometry(1),new THREE.TetrahedronGeometry(1.1)];
 shapes.forEach((g,i)=>{const m=new THREE.LineSegments(new THREE.EdgesGeometry(g),mat({opacity:.8}));m.position.set((i-1.5)*3,Math.sin(i*2)*.8,-i%2*1.5);m.userData.s=i;lab.add(m)});
 const grid=new THREE.GridHelper(24,24,0x8a0f1f,0x3a0a12);grid.position.y=-2.6;lab.add(grid);sts[3].add(lab);
 /* ---- 4 YOUTUBE: play + signal ---- */
 const yt=new THREE.Group(),pt=new THREE.Shape();pt.moveTo(-.7,-.9);pt.lineTo(1,0);pt.lineTo(-.7,.9);pt.closePath();
 const play=new THREE.Mesh(new THREE.ExtrudeGeometry(pt,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05}),new THREE.MeshStandardMaterial({color:0x330810,emissive:0xff1830,emissiveIntensity:.55,metalness:.6,roughness:.3}));yt.add(play);
 yt.add(new THREE.Mesh(new THREE.TorusGeometry(2,.02,8,100),new THREE.MeshBasicMaterial({color:RED})));
 const bars=[];for(let i=0;i<28;i++){const a=i/28*6.283,b=new THREE.Mesh(new THREE.BoxGeometry(.09,1,.09),new THREE.MeshBasicMaterial({color:RED,transparent:true,opacity:.8}));b.position.set(Math.cos(a)*2.6,0,Math.sin(a)*2.6);b.rotation.y=-a;yt.add(b);bars.push(b)}
 sts[4].add(yt);
 /* ---- 5 CONTACT: network ---- */
 const net=new THREE.Group(),ico=new THREE.IcosahedronGeometry(2,1);
 net.add(new THREE.LineSegments(new THREE.WireframeGeometry(ico),mat({opacity:.45})));
 net.add(new THREE.Points(ico,ptm(.17,{color:0xffffff})));
 const sat=[];for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.12,12,12),new THREE.MeshBasicMaterial({color:RED}));m.userData.a=i*1.26;net.add(m);sat.push(m)}
 sts[5].add(net);
 /* ---- interaction ---- */
 const mouse={x:0,y:0,sx:0,sy:0},ray=new THREE.Raycaster(),mv=new THREE.Vector2();
 on('pointermove',e=>{mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight*2-1)},{passive:true});
 let act=-1,hov=false,boost=0,gRot=-2.27;
 function hit(e){if(e.target!==cv||Math.abs(sIndex()-2)>.45)return false;mv.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight*2-1));ray.setFromCamera(mv,cam);return ray.intersectObject(shield,true).length>0}
 on('pointermove',e=>{hov=hit(e);document.body.style.cursor=hov?'pointer':''},{passive:true});
 on('click',e=>{if(hit(e))unlock()});
 const flash=document.getElementById('flash')!;
 const unlock=()=>{if(act>=0&&opts.isUnlocked())return;if(act<0)act=0;
  if(!RM)flash.animate([{opacity:0},{opacity:.85,offset:.35},{opacity:0}],{duration:1100,delay:500});
  setTimeout(()=>{if(!opts.isUnlocked())opts.onUnlock()},RM?0:1000)};
 const pulse=()=>{boost=1;if(!RM)flash.animate([{opacity:0},{opacity:.6},{opacity:0}],{duration:900})};
 /* ---- resize / layout ---- */
 let sideX=3.3,ly=0;
 function layout(){const w=innerWidth,h=innerHeight;ren.setSize(w,h,false);cam.aspect=w/h;const portrait=w/h<.9;cam.fov=portrait?70:55;cam.updateProjectionMatrix();
  const rtl=document.documentElement.dir==='rtl'?-1:1;sideX=portrait?0:.2*rtl;ly=0;
  sts.forEach((g,i)=>{g.position.x=0;g.scale.setScalar(portrait?.8:1)})}
 on('resize',layout);layout();
 /* ---- loop ---- */
 const clock=new THREE.Clock();let t=0,tc=0;
 function frame(){if(dead)return;raf=requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05),time=clock.elapsedTime;
  const target=sIndex();tc=RM?target:tc+(target-tc)*(1-Math.exp(-dt*3.2));
  const i=Math.min(5,Math.floor(tc)),f=Math.min(1,tc-i),ef=f*f*(3-2*f);
  const z=-(i+ef)*GAP,swing=Math.sin(ef*Math.PI)*(i%2?-1:1)*4;
  mouse.sx+=(mouse.x-mouse.sx)*.05;mouse.sy+=(mouse.y-mouse.sy)*.05;
  sts.forEach((g,k)=>{g.visible=Math.abs(k-tc)<1.4});const sxs=side[i]*(1-ef)+side[Math.min(5,i+1)]*ef;cam.setViewOffset(innerWidth,innerHeight,-sxs*sideX*innerWidth,innerWidth/innerHeight<.9?innerHeight*.24:0,innerWidth,innerHeight);
  const zoom=act>=0&&act<1?Math.sin(act*Math.PI)*2.5:0;
  cam.position.set(swing+mouse.sx*.7,mouse.sy*.5+ly*.0,z+9-zoom);
  cam.lookAt(swing*.3+mouse.sx*.3,ly+mouse.sy*.2,z-1);cam.rotation.z+=Math.sin(ef*Math.PI)*.06*(i%2?-1:1);
  key.position.set(mouse.sx*6+side[Math.round(tc)]*2,mouse.sy*4+2,z+5);
  const rot=RM?0:dt;
  /* globe */
  gRot+=rot*.15;globe.rotation.y=gRot+mouse.sx*.6+boost*Math.sin(time*8)*.05;globe.rotation.x=.25-mouse.sy*.25;
  const pa=pg.attributes.position.array as any;dat.forEach((d,k)=>{const p=d.c.getPoint((time*d.s+d.o)%1);pa[k*3]=p.x;pa[k*3+1]=p.y;pa[k*3+2]=p.z});pg.attributes.position.needsUpdate=true;
  /* identity */
  knot.rotation.x+=rot*.2;knot.rotation.y+=rot*.3;drift.rotation.y+=rot*.03;
  /* shield */
  const idle=act<0||act>=1;
  if(act>=0&&act<1.2){act+=dt/2.2;const a=Math.min(act,1),e=a*a*(3-2*a);shield.rotation.y=e*Math.PI*2+ mouse.sx*.0;shield.scale.setScalar(1.15*(1+Math.sin(a*Math.PI)*.3));
   wave.material.opacity=1-a;wave.scale.setScalar(1+a*16);se.material.opacity=1;if(a>.5){sm.emissive.setHex(0x80101f);lm.emissiveIntensity=2}if(act>=1.2)act=1.2}
  else{shield.rotation.y+=((mouse.sx*.9+(act>=1?Math.PI*2:0))-shield.rotation.y)*.06;shield.rotation.x+=((-mouse.sy*.4)-shield.rotation.x)*.06;shield.scale.setScalar(1.15+(hov?.06:0)+Math.sin(time*1.6)*.015)}
  if(act>=1.2){shield.rotation.y=Math.PI*2+mouse.sx*.6}
  orb.rotation.y+=rot*(act>=0?1.2:.35);se.material.opacity=.75+Math.sin(time*3)*.25;
  /* lab */
  lab.children.forEach(m=>{if(m.userData.s!==undefined){m.rotation.x+=rot*.4;m.rotation.y+=rot*.5;m.position.y=Math.sin(time+m.userData.s*2)*.5}});lab.rotation.y=mouse.sx*.25;
  /* youtube */
  play.rotation.y=Math.sin(time*.7)*.5+mouse.sx*.4;bars.forEach((b,k)=>{const h=.3+Math.abs(Math.sin(time*2+k*.7))*(RM?.4:1.6);b.scale.y=h;b.position.y=h/2-.2});yt.rotation.y+=rot*.08;
  /* contact */
  net.rotation.y+=rot*.15+mouse.sx*.002;net.rotation.x=mouse.sy*.3;sat.forEach(m=>{const a=m.userData.a+time*.6;m.position.set(Math.cos(a)*3,Math.sin(a*1.3)*1.4,Math.sin(a)*3)});
  boost*=.94;
  ren.render(scene,cam)}
 frame();
 return{layout,unlock,pulse,dispose(){dead=true;cancelAnimationFrame(raf);ac.abort();ren.dispose()}}}
