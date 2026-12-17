const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- page interactions ---------- */
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
$('#menu').onclick=e=>{const o=$('#links').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
$$('#links a').forEach(a=>a.onclick=()=>$('#links').classList.remove('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.count,t0=performance.now();
 (function f(t){const p=Math.min(Math.max((t-t0)/1400,0),1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+el.dataset.suffix;if(p<1)requestAnimationFrame(f)})(t0)}));
if(!calm)$$('[data-count]').forEach(el=>co.observe(el));
if(!calm&&matchMedia('(hover:hover)').matches)$$('.tilt').forEach(el=>{
 el.onpointermove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*12}deg) rotateX(${-y*12}deg) scale(1.02)`};
 el.onpointerleave=()=>el.style.transform=''});
$$('.flip').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#panel').innerHTML=`<b>${b.dataset.b}</b>${b.dataset.t}`});


if($("#ring")){
const pics=JSON.parse($('#ring').dataset.pics),caps=JSON.parse($('#ring').dataset.caps||'[]');
const ring=$('#ring'),box=$('#ringbox'),N=pics.length,lt=$('#light'),lim=$('#light img'),lcap=$('#lcap'),lcount=$('#lcount');
let cur=0,sx=null,dx=0;
const wrap=d=>((d+N+Math.floor(N/2))%N)-Math.floor(N/2);
const cw=()=>innerWidth<600?200:270;
pics.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',caps[i]||('Photo '+(i+1)));
 b.innerHTML=`<img src="${src}" alt="${(caps[i]||'Gallery photo '+(i+1)).replace(/"/g,'&quot;')}" loading="lazy" draggable="false">`;
 b.onclick=()=>{if(Math.abs(dx)>8)return;if(i===cur)openLB(i);else go(i)};ring.appendChild(b)});
const cap=$('#gcap');
function layout(){const w=cw();ring.style.setProperty('--cw',w+'px');
 [...ring.children].forEach((b,i)=>{const d=wrap(i-cur),a=Math.abs(d);
  b.style.transform=`translateX(${d*w*.58}px) translateZ(${-a*90}px) rotateY(${-d*28}deg) scale(${1-a*.07})`;
  b.style.zIndex=10-a;b.style.opacity=a>2?0:1-a*.22;b.style.pointerEvents=a>2?'none':'auto';b.style.filter=a?'brightness(.75)':'none';b.tabIndex=a?-1:0});
 if(cap)cap.textContent=(cur+1)+' / '+N+(caps[cur]?'  ·  '+caps[cur]:'')}
const go=i=>{cur=(i+N)%N;layout()};
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1);
box.tabIndex=0;box.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
box.addEventListener('pointerdown',e=>{sx=e.clientX;dx=0});
addEventListener('pointermove',e=>{if(sx!==null)dx=e.clientX-sx});
addEventListener('pointerup',()=>{if(sx===null)return;if(dx<-40)go(cur+1);else if(dx>40)go(cur-1);sx=null;setTimeout(()=>dx=0,0)});
addEventListener('resize',layout);layout();
/* lightbox with navigation */
let li=0;
function show(i){li=(i+N)%N;lim.classList.remove('in');lim.src=pics[li];lim.alt=caps[li]||'Gallery photo '+(li+1);lcap.textContent=caps[li]||'';lcount.textContent=(li+1)+' / '+N;lim.onload=()=>lim.classList.add('in');
 [pics[(li+1)%N],pics[(li-1+N)%N]].forEach(s=>{const p=new Image();p.src=s})}
function openLB(i){show(i);lt.showModal()}
$('#lprev').onclick=()=>show(li-1);$('#lnext').onclick=()=>show(li+1);$('#lclose').onclick=()=>lt.close();
lt.addEventListener('close',()=>go(li));
lt.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(li-1);if(e.key==='ArrowRight')show(li+1)});
lt.addEventListener('click',e=>{if(e.target===lt)lt.close()});
let tx=null;lt.addEventListener('pointerdown',e=>tx=e.clientX);
lt.addEventListener('pointerup',e=>{if(tx===null)return;const d=e.clientX-tx;tx=null;if(d<-50)show(li+1);else if(d>50)show(li-1)});
}

function setAmount(v){$('#amt').value=v;$('#amtout').textContent='€'+v;$$('.amounts button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));
 window.buildTower&&buildTower(v)}
if($('#amt')){$$('.amounts button').forEach(b=>b.onclick=()=>setAmount(+b.dataset.v));$('#amt').oninput=e=>setAmount(+e.target.value)}
$$('form[data-netlify]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const out=f.querySelector('output');out.textContent='Sending…';
 try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});
  if(!r.ok)throw 0;f.reset();out.textContent='Asante! We received it.'}
 catch{out.textContent='That did not send. Please email pauline@jengaafrica.nl.'}});

function stage(canvas,fov){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
 renderer.setPixelRatio(LITE?1:Math.min(devicePixelRatio,2));
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(fov,1,.1,300);
 scene.add(new THREE.HemisphereLight(0xffffff,0x3b1252,.85));
 const sun=new THREE.DirectionalLight(0xfff0e8,.8);sun.position.set(5,8,10);scene.add(sun);
 const s={renderer,scene,camera,visible:false,tick:null};
 const size=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();s.onsize&&s.onsize()};
 new ResizeObserver(size).observe(canvas);size();
 new IntersectionObserver(es=>s.visible=es[0].isIntersecting).observe(canvas);
 let last=performance.now();
 (function loop(t){requestAnimationFrame(loop);const dt=Math.min(Math.max((t-last)/1000,0),.033);last=t;if(s.visible){s.tick&&s.tick(dt,t/1000);renderer.render(scene,camera)}})(last);
 return s}
const mat=c=>new THREE.MeshLambertMaterial({color:c});

function continent(){
 const cv=$('#globe'),s=stage(cv,40);
 const africa=[[-17.4,14.7],[-16.5,19],[-17,21],[-14.5,26],[-9.8,30],[-9.5,32.5],[-5.9,35.8],[-2,35.1],[3,36.8],[10,37.3],[11,33.5],[15,32.4],[19,30.3],[20,32.5],[25,31.7],[32.5,31.2],[33.8,27],[35.5,24],[37.2,21],[39.5,15.5],[43.2,11.8],[45,10.5],[51.3,11.8],[50.8,9],[48,4.5],[42.5,-.5],[40,-3.5],[39,-6.5],[40.5,-10.5],[40.5,-15],[35,-20],[35.5,-24],[32.8,-26],[31,-30],[27,-33.7],[20,-34.8],[18.3,-33.5],[15,-27],[12,-18],[13.8,-11],[12,-6],[9,-1],[9.7,4],[8,4.5],[5,5.5],[1,6],[-4,5.2],[-7.5,4.4],[-13,8.5],[-15,11]];
 const mada=[[49.3,-12],[50.4,-15.5],[47.2,-25],[44,-25],[43.3,-22],[44.2,-16.5]];
 const inside=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[d,e]=p[j];if((b>y)!==(e>y)&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
 const cells=[],colors=[0x9a45c4,0xe0007a,0xe85808,0x00b8ec,0xff8a3d];
 for(let lat=-35;lat<=37;lat+=LITE?2.6:1.8)for(let lon=-18;lon<=52;lon+=LITE?2.6:1.8)if(inside(lon,lat,africa)||inside(lon,lat,mada))
  cells.push({x:(lon-16)*.16,y:(lat-1)*.16,c:colors[Math.abs(Math.floor((lat+lon*.5)/7))%colors.length],
   from:new THREE.Vector3((Math.random()-.5)*40,(Math.random()-.5)*30,(Math.random()-.5)*30),d:Math.random()*.9});
 const group=new THREE.Group();s.scene.add(group);
 const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(.25,.25,.5),mat(0xffffff),cells.length);
 mesh.frustumCulled=false;
 const col=new THREE.Color();cells.forEach((c,i)=>mesh.setColorAt(i,col.setHex(c.c)));group.add(mesh);
 const nx=(36.8-16)*.16,ny=(-1.3-1)*.16;
 const pin=new THREE.Mesh(new THREE.SphereGeometry(.2,24,24),new THREE.MeshBasicMaterial({color:0xffffff}));pin.position.set(nx,ny,1);group.add(pin);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.38,.035,8,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true}));halo.position.copy(pin.position);group.add(halo);
 const n=260,pos=new Float32Array(n*3);for(let i=0;i<n*3;i++)pos[i]=(Math.random()-.5)*30;
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const dust=new THREE.Points(geo,new THREE.PointsMaterial({color:0x00b8ec,size:.07,transparent:true,opacity:.6}));s.scene.add(dust);
 s.onsize=()=>{s.camera.position.z=Math.max(21,17/s.camera.aspect)};s.onsize();
 const o=new THREE.Object3D(),mouse=new THREE.Vector2(9,9),ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,0,1),0),hit=new THREE.Vector3();
 let drag=null,rotY=0,rotX=0,ripples=[],age=calm?9:0,now=0,travel=0;
 const point=e=>{const r=cv.getBoundingClientRect();mouse.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1)};
 const local=()=>{ray.setFromCamera(mouse,s.camera);return ray.ray.intersectPlane(plane,hit)?group.worldToLocal(hit):null};
 cv.onpointerdown=e=>{point(e);drag={x:e.clientX,y:e.clientY};travel=0;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{point(e);if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;travel+=Math.abs(dx)+Math.abs(dy);rotY+=dx*.007;rotX=Math.max(-.7,Math.min(.7,rotX+dy*.005));drag={x:e.clientX,y:e.clientY}}};
 cv.onpointerup=()=>{if(travel<8){const p=local();if(p)ripples.push({x:p.x,y:p.y,t:now})}drag=null};
 cv.onpointercancel=()=>drag=null;cv.onpointerleave=()=>mouse.set(9,9);
 s.tick=(dt,t)=>{now=t;age+=dt;
  if(!drag)rotY*=.985;
  group.rotation.y=rotY+(calm?0:Math.sin(t*.4)*.28);group.rotation.x=rotX;group.updateMatrixWorld();
  const p=mouse.x<5?local():null;ripples=ripples.filter(r=>t-r.t<2.5);
  cells.forEach((c,i)=>{const k=Math.min(Math.max((age-c.d)/1.4,0),1),e=1-Math.pow(1-k,3);
   let z=calm?0:Math.sin(t*1.5+c.x+c.y)*.07;
   if(p){const d=Math.hypot(c.x-p.x,c.y-p.y);if(d<1.6)z+=(1.6-d)*.8}
   ripples.forEach(r=>{const a=t-r.t,d=Math.hypot(c.x-r.x,c.y-r.y)-a*6;if(Math.abs(d)<1)z+=(1-Math.abs(d))*1.4*(1-a/2.5)});
   o.position.set(c.from.x+(c.x-c.from.x)*e,c.from.y+(c.y-c.from.y)*e,c.from.z+(z-c.from.z)*e);
   o.rotation.set((1-e)*4,(1-e)*4,0);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)});
  mesh.instanceMatrix.needsUpdate=true;
  const pulse=(t%1.6)/1.6;halo.scale.setScalar(1+pulse*2);halo.material.opacity=1-pulse;
  if(!calm)dust.rotation.y=t*.02};
}

function tower(){
 const s=stage($('#tower'),40),g=new THREE.Group();s.scene.add(g);
 const geo=new THREE.BoxGeometry(.96,.55,3),colors=[0x8b35b0,0xe0007a,0xe85808,0x00b8ec],blocks=[];
 let layers=0;
 window.buildTower=v=>{const want=Math.max(2,Math.min(18,Math.round(v/7)));
  while(layers<want){for(let i=0;i<3;i++){const m=new THREE.Mesh(geo,mat(colors[layers%colors.length])),odd=layers%2;
    m.position.set(odd?0:(i-1),10+layers*.57+i*.8,odd?(i-1):0);m.rotation.y=odd?Math.PI/2:0;
    m.userData={y:layers*.57,v:0};g.add(m);blocks.push(m)}layers++}
  while(layers>want){for(let i=0;i<3;i++)g.remove(blocks.pop());layers--}};
 const base=new THREE.Mesh(new THREE.CylinderGeometry(3,3.3,.3,40),mat(0x3b1252));base.position.y=-.45;g.add(base);
 s.tick=(dt,t)=>{blocks.forEach(b=>{const u=b.userData;u.v-=30*dt;b.position.y+=u.v*dt;if(b.position.y<u.y){b.position.y=u.y;u.v=u.v<-3?-u.v*.25:0}});
  g.rotation.y=calm?.6:t*.3;const h=layers*.57;s.camera.position.set(0,h*.7+4,11+h*.8);s.camera.lookAt(0,h*.45,0)};
 buildTower(+$('#amt').value);
}

function hoops(){
 const cv=$('#court'),s=stage(cv,50),sc=s.scene;
 s.camera.position.set(0,3.4,10.5);s.camera.lookAt(0,2.7,0);
 const add=(g,c,x,y,z)=>{const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);sc.add(m);return m};
 add(new THREE.BoxGeometry(14,.2,18),0x7a2c9e,0,-.1,2);
 add(new THREE.BoxGeometry(.18,3.9,.18),0xd9c6e6,0,1.95,-.75);
 add(new THREE.BoxGeometry(2.4,1.5,.1),0xffffff,0,3.55,-.55);
 add(new THREE.BoxGeometry(.8,.55,.02),0xe0007a,0,3.3,-.49);
 add(new THREE.TorusGeometry(.45,.04,10,40),0xff6a00,0,3.05,0).rotation.x=Math.PI/2;
 const net=add(new THREE.CylinderGeometry(.43,.27,.55,14,3,true),0xffffff,0,2.76,0);net.material.wireframe=true;
 const ball=add(new THREE.SphereGeometry(.24,24,18),0xe8741a,0,1.5,6);
 [0,1,2].forEach(i=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.242,.008,6,40),new THREE.MeshBasicMaterial({color:0x1d0a2b}));if(i===1)r.rotation.x=Math.PI/2;if(i===2)r.rotation.y=Math.PI/2;ball.add(r)});
 const v=new THREE.Vector3(),G=9.8,T=1.15;let flying=false,time=0,scored=false,made=0,shots=0,start=null;
 const say=t=>$('#shotmsg').textContent=t,board=()=>$('#score').textContent=`${made} / ${shots}`;
 function shoot(aim,power){if(flying)return;const p=1+(Math.max(.4,Math.min(1.8,power))-1)*.3;
  v.set(aim,(1.55+.5*G*T*T)/T*p,-6/T*p);flying=true;scored=false;time=0;shots++;board();say('')}
 function reset(){flying=false;ball.position.set(0,1.5,6);if(!scored)say('Close! Try again')}
 cv.onpointerdown=e=>{start={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
 cv.onpointerup=e=>{if(!start)return;const dx=e.clientX-start.x,up=start.y-e.clientY;start=null;if(up<20)return;shoot(dx/cv.clientWidth*4,up/(cv.clientHeight*.35))};
 cv.onpointercancel=()=>start=null;
 cv.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();shoot((Math.random()-.5)*.5,.9+Math.random()*.2)}};
 s.tick=dt=>{if(!flying)return;const n=4,h=dt/n;
  for(let i=0;i<n;i++){const py=ball.position.y;v.y-=G*h;ball.position.addScaledVector(v,h);const b=ball.position;
   const flat=Math.hypot(b.x,b.z)||.001,rim=new THREE.Vector3(b.x/flat*.45,3.05,b.z/flat*.45),d=b.distanceTo(rim);
   if(d<.28){const nm=b.clone().sub(rim).normalize(),dot=v.dot(nm);if(dot<0)v.addScaledVector(nm,-1.6*dot);b.copy(rim).addScaledVector(nm,.28)}
   if(b.z<-.26&&b.z>-.6&&Math.abs(b.x)<1.2&&b.y>2.8&&b.y<4.3&&v.z<0){b.z=-.26;v.z*=-.55}
   if(!scored&&py>=3.05&&b.y<3.05&&Math.hypot(b.x,b.z)<.38){scored=true;made++;board();say('Swish! Hongera!');v.x*=.2;v.z*=.2}
   if(b.y<.24){b.y=.24;v.y=Math.abs(v.y)*.55;v.x*=.8;v.z*=.8}}
  ball.rotation.x-=dt*7;time+=dt;if(time>3)reset()};
}

const LITE=!!(navigator.connection&&navigator.connection.saveData)||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2);

/* ---------- multipage effects ---------- */
const navEl=$('nav'),topBtn=$('#top');
const words=$$('.words');
words.forEach(el=>el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>`<span>${w}</span>`).join(' '));
const pin=$('.pin'),track=$('.track'),bg=$('.article-top .bg');
function onScroll(){
 navEl.classList.toggle('small',scrollY>40);topBtn.classList.toggle('show',scrollY>700);
 words.forEach(el=>{const r=el.getBoundingClientRect(),p=(innerHeight*.9-r.top)/(innerHeight*.5+r.height),s=el.children;
  for(let i=0;i<s.length;i++)s[i].classList.toggle('lit',i<p*s.length)});
 if(pin&&!calm){const r=pin.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(r.height-innerHeight),0),1);
  track.style.transform=`translateX(${-p*Math.max(0,track.scrollWidth-innerWidth)}px)`}
 if(bg&&!calm)bg.style.transform=`translateY(${scrollY*.25}px)`;
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
topBtn.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});

$$('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch{b.textContent='Select and copy'}setTimeout(()=>b.textContent='Copy',1800)});

$$('[data-filter]').forEach(b=>b.onclick=()=>{$$('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x===b));
 $$('[data-topic]').forEach(t=>t.hidden=b.dataset.filter!=='all'&&t.dataset.topic!==b.dataset.filter)});

/* support basket */
const packs=$$('.pack');
function basket(){const on=packs.filter(p=>p.getAttribute('aria-pressed')==='true').map(p=>p.dataset.name);
 $('#chosen').textContent=on.length?on.join(', '):'Tap the cards to choose what you want to support';
 $('#enquire').href='mailto:pauline@jengaafrica.nl?subject='+encodeURIComponent('I would like to help')+'&body='+encodeURIComponent('Hello Jenga Africa,\n\nI am interested in: '+(on.join(', ')||'supporting your work')+'.\nPlease send me the details.\n');
 window.setGifts&&setGifts(on.length)}
packs.forEach(p=>p.onclick=()=>{p.setAttribute('aria-pressed',p.getAttribute('aria-pressed')!=='true');basket()});

/* ---------- extra 3D scenes ---------- */
const BRAND=[0x8b46ad,0xe0007a,0x6b2a8c,0xa468c4,0x7d3a9e];
function dragger(cv,onTap){const st={x:0,y:0,drag:null,moved:0};
 cv.onpointerdown=e=>{st.drag={x:e.clientX,y:e.clientY};st.moved=0;cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!st.drag)return;const dx=e.clientX-st.drag.x,dy=e.clientY-st.drag.y;st.moved+=Math.abs(dx)+Math.abs(dy);st.y+=dx*.008;st.x=Math.max(-.8,Math.min(.8,st.x+dy*.005));st.drag={x:e.clientX,y:e.clientY}};
 cv.onpointerup=e=>{if(st.moved<8&&onTap)onTap(e);st.drag=null};cv.onpointercancel=()=>st.drag=null;return st}

/* programmes: orbiting nodes, tap one to jump to it */
function orbit(){const cv=$('#orbit'),s=stage(cv,45),g=new THREE.Group();s.scene.add(g);
 s.camera.position.set(0,3,13);s.camera.lookAt(0,0,0);s.onsize=()=>s.camera.position.z=Math.max(13,13/s.camera.aspect);s.onsize();
 g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.7,1),new THREE.MeshPhongMaterial({color:0x612080,flatShading:true})));
 const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,1),new THREE.MeshBasicMaterial({color:0xb98ad6,wireframe:true,transparent:true,opacity:.35}));g.add(wire);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(4.6,.025,8,120),new THREE.MeshBasicMaterial({color:0xe0007a}));rim.rotation.x=Math.PI/2;g.add(rim);
 const ids=$$('.layer').map(l=>l.id),nodes=ids.map((id,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.85,.85,.85),mat(BRAND[i%5])),a=i/ids.length*Math.PI*2;
  m.position.set(Math.cos(a)*4.6,0,Math.sin(a)*4.6);m.userData.id=id;g.add(m);return m});
 const ray=new THREE.Raycaster(),v=new THREE.Vector2();
 const st=dragger(cv,e=>{const r=cv.getBoundingClientRect();v.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v,s.camera);
  const h=ray.intersectObjects(nodes)[0];if(h)document.getElementById(h.object.userData.id).scrollIntoView()});
 s.tick=(dt,t)=>{g.rotation.y=st.y+(calm?0:t*.25);g.rotation.x=st.x;wire.rotation.y=-t*.2;nodes.forEach((n,i)=>{n.rotation.x=n.rotation.y=t*.6+i;n.position.y=calm?0:Math.sin(t*1.5+i)*.35})}}

/* about: globe with a bridge from the Netherlands to Kenya */
function bridge(){const cv=$('#bridge'),s=stage(cv,40),g=new THREE.Group();s.scene.add(g);
 s.camera.position.z=13;s.onsize=()=>s.camera.position.z=Math.max(13,12/s.camera.aspect);s.onsize();
 const at=(lat,lon,r)=>{const a=lat*Math.PI/180,o=lon*Math.PI/180;return new THREE.Vector3(r*Math.cos(a)*Math.sin(o),r*Math.sin(a),r*Math.cos(a)*Math.cos(o))};
 g.add(new THREE.Mesh(new THREE.SphereGeometry(3.7,48,48),mat(0x3b1252)));
 const dots=[];for(let i=0;i<1400;i++){const y=1-i/699.5,r=Math.sqrt(1-y*y),a=i*2.39996;dots.push(Math.cos(a)*r*3.74,y*3.74,Math.sin(a)*r*3.74)}
 const dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.Float32BufferAttribute(dots,3));g.add(new THREE.Points(dg,new THREE.PointsMaterial({color:0x9a45c4,size:.06})));
 const A=at(51.8,4.4,3.75),B=at(-1.3,36.8,3.75),pts=[];
 for(let i=0;i<=80;i++){const k=i/80;pts.push(A.clone().lerp(B,k).normalize().multiplyScalar(3.75+Math.sin(k*Math.PI)*1.2))}
 const curve=new THREE.CatmullRomCurve3(pts);
 g.add(new THREE.Mesh(new THREE.TubeGeometry(curve,80,.05,8),new THREE.MeshBasicMaterial({color:0xe0007a})));
 [[A,0xb98ad6],[B,0xe0007a]].forEach(([p,c])=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.2,20,20),new THREE.MeshBasicMaterial({color:c}));m.position.copy(p);g.add(m)});
 const traveller=new THREE.Mesh(new THREE.SphereGeometry(.14,16,16),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(traveller);
 const st=dragger(cv);
 s.tick=(dt,t)=>{g.rotation.y=-.36+st.y+(calm?0:Math.sin(t*.3)*.35);g.rotation.x=.42+st.x;traveller.position.copy(curve.getPoint((t*.25)%1))}}

/* get involved: a shape drops in for each thing you pick */
function gifts(){const cv=$('#gifts'),s=stage(cv,45),g=new THREE.Group();s.scene.add(g);
 s.camera.position.set(0,5,13);s.camera.lookAt(0,1,0);
 const geos=[new THREE.BoxGeometry(1.2,1.2,1.2),new THREE.SphereGeometry(.75,24,24),new THREE.ConeGeometry(.75,1.4,24),new THREE.TorusGeometry(.55,.27,16,40),new THREE.OctahedronGeometry(.9)];
 const items=[];let count=0;
 const add=()=>{const i=items.length,m=new THREE.Mesh(geos[i%5],mat(BRAND[i%5])),a=i*2.4,r=1+(i%4)*.8;
  m.position.set(Math.cos(a)*r,9,Math.sin(a)*r);m.userData={v:0,y:.7};g.add(m);items.push(m)};
 window.setGifts=n=>{count=n;const want=n+5;while(items.length<want)add();while(items.length>want)g.remove(items.pop())};
 setGifts(count);
 const floor=new THREE.Mesh(new THREE.CylinderGeometry(4.6,5,.3,48),mat(0x3b1252));floor.position.y=-.2;g.add(floor);
 const st=dragger(cv);
 s.tick=(dt,t)=>{items.forEach((m,i)=>{const u=m.userData;u.v-=22*dt;m.position.y+=u.v*dt;if(m.position.y<u.y){m.position.y=u.y;u.v=u.v<-2?-u.v*.45:0}m.rotation.y+=dt*(.4+i*.03)});g.rotation.y=st.y+(calm?0:t*.15)}}

/* news: drifting story cards */
function pages3d(){const cv=$('#papers'),s=stage(cv,45),g=new THREE.Group();s.scene.add(g);s.camera.position.z=13;
 const cards=[];for(let i=0;i<14;i++){const c=new THREE.Group(),w=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.2,.08),mat(0xffffff)),h=new THREE.Mesh(new THREE.BoxGeometry(1.45,.9,.1),mat(BRAND[i%5]));h.position.y=.5;c.add(w,h);
  for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.BoxGeometry(1.4,.09,.1),mat(0xd9c6e6));l.position.y=-.2-j*.28;c.add(l)}
  const a=i/14*Math.PI*2;c.position.set(Math.cos(a)*4.4,(i%5-2)*1.1,Math.sin(a)*4.4);c.rotation.y=-a+Math.PI/2;g.add(c);cards.push(c)}
 const st=dragger(cv);
 s.tick=(dt,t)=>{g.rotation.y=st.y+(calm?0:t*.2);g.rotation.x=st.x;cards.forEach((c,i)=>c.position.y=(i%5-2)*1.1+(calm?0:Math.sin(t+i)*.25))}}

function flat(el){const fb=document.createElement('div');fb.id=el.id;fb.className=el.className+' flat3d';fb.setAttribute('role','img');fb.setAttribute('aria-label',el.getAttribute('aria-label')||'');fb.innerHTML='<img src="assets/logo.png" alt="">';el.replaceWith(fb)}

/* urban cycling: a spinning bicycle wheel. Drag to turn it, tap to speed it up */
function wheel(){const cv=$('#wheel'),s=stage(cv,40),g=new THREE.Group();s.scene.add(g);
 s.camera.position.z=11;s.onsize=()=>s.camera.position.z=Math.max(11,10/s.camera.aspect);s.onsize();
 const spin=new THREE.Group();g.add(spin);
 spin.add(new THREE.Mesh(new THREE.TorusGeometry(3.4,.3,16,LITE?48:96),mat(0x2a1a38)));
 const rim=new THREE.Mesh(new THREE.TorusGeometry(3.08,.07,10,LITE?48:96),mat(0xe0007a));spin.add(rim);
 const hub=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.6,24),mat(0xb98ad6));hub.rotation.x=Math.PI/2;spin.add(hub);
 const sm=new THREE.MeshBasicMaterial({color:0xd9c6e6}),sg=new THREE.CylinderGeometry(.018,.018,3.0,6);
 for(let i=0;i<32;i++){const a=i/32*Math.PI*2,m=new THREE.Mesh(sg,sm);m.position.set(Math.cos(a)*1.55,Math.sin(a)*1.55,i%2?.12:-.12);m.rotation.z=a-Math.PI/2;spin.add(m)}
 const knob=new THREE.BoxGeometry(.2,.12,.34),km=mat(0x6b2a8c);
 for(let i=0;i<(LITE?24:48);i++){const a=i/(LITE?24:48)*Math.PI*2,m=new THREE.Mesh(knob,km);m.position.set(Math.cos(a)*3.7,Math.sin(a)*3.7,0);m.rotation.z=a;spin.add(m)}
 [0,1,2,3].forEach(i=>{const a=i*Math.PI/2,m=new THREE.Mesh(new THREE.SphereGeometry(.13,12,12),new THREE.MeshBasicMaterial({color:i?0xffffff:0xff8a3d}));m.position.set(Math.cos(a)*3.1,Math.sin(a)*3.1,.12);spin.add(m)});
 g.rotation.set(.25,.55,0);let speed=.7;
 const st=dragger(cv,()=>speed+=3.5);
 s.tick=(dt,t)=>{speed+=(.7-speed)*Math.min(dt*1.1,1);spin.rotation.z-=(calm?.2:speed)*dt;g.rotation.y=.55+st.y;g.rotation.x=.25+st.x}}
for(const [id,f] of [['globe',continent],['tower',tower],['court',hoops],['orbit',orbit],['bridge',bridge],['gifts',gifts],['papers',pages3d],['wheel',wheel]]){
 const el=document.getElementById(id);if(!el)continue;
 const run=()=>{try{if(!window.THREE)throw 0;f()}catch(e){flat(el)}};
 if('IntersectionObserver' in window)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();run()}},{rootMargin:'300px'}).observe(el);else run()}
if($('#amt'))setAmount(50);
document.querySelectorAll('.more').forEach(m=>m.addEventListener('click',()=>{const c=m.closest('.packcard'),o=!c.classList.contains('open');c.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.firstChild.nodeValue=o?'Show less':'How it helps'}));

/* ========== polish layer ========== */
(()=>{
const FLAIR=false; /* set true to bring back cursor spotlight, magnetic buttons, bead burst and the section tower */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;

/* headline build-up */
if(!calm){const h=$('main h1');if(h){let i=0;h.setAttribute('aria-label',h.textContent);
 const walk=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===1)return walk(c);if(c.nodeType!==3)return;
  const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w.trim())return f.append(w);
   const s=document.createElement('span');s.className='build-word';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i++);s.textContent=w;
   s.style.color='inherit';f.append(s)});c.replaceWith(f)});
 walk(h)}}

/* hero photo parallax */
const photo=$('.story img');
if(photo&&fine&&!calm)addEventListener('pointermove',e=>{photo.style.setProperty('--px',(.5-e.clientX/innerWidth)*18+'px');photo.style.setProperty('--py',(.5-e.clientY/innerHeight)*12+'px')},{passive:true});

if(fine&&FLAIR){
 /* spotlight */
 $$('.tile,.layer,.moment,.copyrow,blockquote').forEach(el=>{el.classList.add('glow');el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',e.clientX-r.left+'px');el.style.setProperty('--my',e.clientY-r.top+'px')})});
 /* magnetic buttons */
 if(!calm)$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--bx',(e.clientX-r.left-r.width/2)*.18+'px');b.style.setProperty('--by',(e.clientY-r.top-r.height/2)*.25+'px')});
  b.addEventListener('pointerleave',()=>{b.style.removeProperty('--bx');b.style.removeProperty('--by')})});
}

/* bead burst on donate buttons */
const colours=['#612080','#d60073','#e85808','#00b8ec'];
if(FLAIR&&!calm)document.addEventListener('click',e=>{const a=e.target.closest('a[href="donate.html"],a[href*="mollie"]');if(!a||!e.clientX)return;
 for(let i=0;i<22;i++){const d=document.createElement('i'),an=i/22*6.283,r=60+Math.random()*80;d.className='bead';
  d.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;background:${colours[i%4]}`;document.body.append(d);
  d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(an)*r}px,${Math.sin(an)*r+50}px) scale(.3)`,opacity:0}],{duration:750,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>d.remove()}});

/* scroll tower */
const secs=$$('main section');
if(FLAIR&&secs.length>2){const n=document.createElement('div');n.id='stacker';n.setAttribute('role','navigation');n.setAttribute('aria-label','Page sections');
 secs.forEach((s,i)=>{const b=document.createElement('button'),h=s.querySelector('h1,h2');const name=h?(h.getAttribute('aria-label')||h.textContent):'Section '+(i+1);
  b.title=name;b.setAttribute('aria-label',name);b.style.setProperty('--b',colours[i%4]);b.onclick=()=>s.scrollIntoView();n.append(b)});
 document.body.append(n);
 const light=()=>secs.forEach((s,i)=>n.children[i].classList.toggle('on',s.getBoundingClientRect().top<innerHeight*.6));
 addEventListener('scroll',light,{passive:true});light()}
})();

/* ---- program chips on the Programs page filter the projects ---- */
$$('[data-goto-filter]').forEach(a=>a.addEventListener('click',()=>{const b=$(`[data-filter="${a.dataset.gotoFilter}"]`);b&&b.click()}));

/* ---- interactive story film ---- */
(()=>{const f=$('#film');if(!f)return;
const slides=JSON.parse(f.dataset.slides),n=slides.length,D=5.5,q=s=>f.querySelector(s),
 stage=q('.film-stage'),cap=q('.film-cap'),bar=q('.film-bar'),time=q('.film-time'),pbtn=q('.film-play'),big=q('.film-big'),mute=q('.film-mute'),fs=q('.film-fs'),vid=q('video');
let mode='film',total=n*D,t=0,playing=false,last=0,user=false,idx=-1,segs=[];
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b),fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const cur=()=>mode==='video'?vid.currentTime:t, dur=()=>mode==='video'?(vid.duration||0):total;
const atEnd=()=>mode==='video'?vid.ended:t>=total-.05;
function build(){bar.innerHTML='';segs=[];for(let i=0;i<(mode==='film'?n:1);i++){const s=document.createElement('i');s.innerHTML='<b></b>';bar.append(s);segs.push(s.firstChild)}
 if(mode==='film'){stage.style.background='';stage.innerHTML=slides.map(s=>`<div class="film-slide" style="background-image:url('${s.pic}')"></div>`).join('')}else stage.remove()}
function draw(){const T=cur(),d=dur();
 if(mode==='film'){slides.forEach((s,i)=>{const el=stage.children[i],l=T-i*D,p=clamp((l+.8)/(D+.8),0,1);
   el.style.opacity=l>D?0:clamp((l+.8)/.8,0,1);el.style.zIndex=i;
   el.style.transform=calm?'':`scale(${1.04+.1*p}) translate(${(i%2?1:-1)*(p-.5)*3}%,${(i%3-1)*(p-.5)*2}%)`});
  const k=Math.min(Math.floor(T/D),n-1);if(k!==idx){idx=k;cap.textContent=slides[k].t;cap.classList.remove('swap');void cap.offsetWidth;cap.classList.add('swap')}
  segs.forEach((b,i)=>b.style.transform=`scaleX(${clamp((T-i*D)/D,0,1)})`)}
 else segs[0].style.transform=`scaleX(${d?T/d:0})`;
 time.textContent=fmt(T)+' / '+fmt(d)}
function ui(){pbtn.textContent=playing?'❚❚':'▶';pbtn.setAttribute('aria-label',playing?'Pause':'Play');big.setAttribute('aria-label',atEnd()?'Replay story film':'Play story film');f.classList.toggle('playing',playing)}
function tick(now){if(!playing||mode!=='film')return;t=Math.min(t+(now-last)/1000,total);last=now;draw();if(t>=total){playing=false;ui();return}requestAnimationFrame(tick)}
function play(){if(playing)return;playing=true;
 if(mode==='film'){if(atEnd())t=0;last=performance.now();requestAnimationFrame(tick)}else{if(atEnd())vid.currentTime=0;vid.play().catch(()=>{playing=false;ui()})}ui()}
function pause(){if(!playing)return;playing=false;if(mode==='video')vid.pause();ui()}
const toggle=()=>{if(playing){user=true;pause()}else{user=false;play()}};
function seek(e){const r=bar.getBoundingClientRect(),x=clamp((e.clientX-r.left)/r.width,0,1);if(mode==='film')t=x*total;else if(vid.duration)vid.currentTime=x*vid.duration;draw();ui()}
function jump(s){if(mode==='film')t=clamp(t+s,0,total);else vid.currentTime=clamp(vid.currentTime+s,0,vid.duration||0);draw();ui()}
function start(){build();draw();ui();
 stage&&(stage.onclick=toggle);vid.onclick=toggle;big.onclick=toggle;pbtn.onclick=toggle;
 let sk=false;bar.onpointerdown=e=>{sk=true;bar.setPointerCapture(e.pointerId);seek(e)};bar.onpointermove=e=>{if(sk)seek(e)};bar.onpointerup=bar.onpointercancel=()=>sk=false;
 f.addEventListener('keydown',e=>{if(e.target!==f)return;
  if(e.key===' '||e.key==='k'){e.preventDefault();toggle()}else if(e.key==='ArrowRight'){e.preventDefault();jump(5)}else if(e.key==='ArrowLeft'){e.preventDefault();jump(-5)}else if(e.key==='f')fs.click()});
 if(f.requestFullscreen)fs.onclick=()=>document.fullscreenElement?document.exitFullscreen():f.requestFullscreen();else fs.hidden=true;
 if(mode==='video'){vid.addEventListener('timeupdate',draw);vid.addEventListener('loadedmetadata',draw);vid.addEventListener('ended',()=>{playing=false;ui()});mute.hidden=false;mute.onclick=()=>{vid.muted=!vid.muted;mute.textContent=vid.muted?'🔇':'🔊';mute.setAttribute('aria-label',vid.muted?'Unmute':'Mute')}}
 new IntersectionObserver(es=>{if(es[0].isIntersecting){if(!calm&&!user&&!atEnd())play()}else pause()},{threshold:.6}).observe(f)}
/* use a real video if one has been added as assets/jenga-story.mp4, otherwise play the photo film */
fetch(vid.querySelector('source').getAttribute('src'),{method:'HEAD'}).then(r=>{if(r.ok&&/video/.test(r.headers.get('content-type')||'')){mode='video';vid.hidden=false;vid.load()}}).catch(()=>{}).finally(start);
})();
