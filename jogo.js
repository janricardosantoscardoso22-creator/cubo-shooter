
const $=id=>document.getElementById(id);
const R=new THREE.WebGLRenderer({antialias:false,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,1.5));
document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x8fd3ff);S.fog=new THREE.Fog(0x8fd3ff,40,115);
const C=new THREE.PerspectiveCamera(65,1,.1,180);
// o CSS define o tamanho do canvas; aqui só ajustamos a resolução ao tamanho real (evita tela cortada no celular)
let rsW=0,rsH=0;
function rs(){const c=R.domElement,w=c.clientWidth||innerWidth,h=c.clientHeight||innerHeight;if(w===rsW&&h===rsH)return;rsW=w;rsH=h;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()}
function refit(){[0,120,400,1000].forEach(t=>setTimeout(()=>{scrollTo(0,0);document.body.style.transform='translateZ(0)';void document.body.offsetHeight;document.body.style.transform='';rs()},t))}
['resize','orientationchange','pageshow'].forEach(e=>addEventListener(e,refit));
if(window.visualViewport)visualViewport.addEventListener('resize',refit);
document.addEventListener('visibilitychange',refit);setInterval(rs,500);
{const c=document.createElement('style');c.textContent='html,body{position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%}';document.head.appendChild(c)}
rs();refit();
const _M=THREE.Mesh;THREE.Mesh=function(g,m){const o=new _M(g,m);if(m&&m.isMeshLambertMaterial){o.castShadow=true;o.receiveShadow=true}return o};THREE.Mesh.prototype=_M.prototype;
function skyTex(){const c=document.createElement('canvas');c.width=4;c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#2d72d9');gr.addColorStop(.42,'#7cc4f7');gr.addColorStop(.5,'#8fd3ff');gr.addColorStop(1,'#8fd3ff');x.fillStyle=gr;x.fillRect(0,0,4,256);return new THREE.CanvasTexture(c)}
const amb=new THREE.AmbientLight(0xffffff,.25),hemi=new THREE.HemisphereLight(0xbfe6ff,0x5d7f4a,.5);S.add(amb,hemi);
const dl=new THREE.DirectionalLight(0xfff0d0,.85);dl.position.set(14,30,9);S.add(dl,dl.target);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
const sc=dl.shadow.camera;sc.left=sc.bottom=-30;sc.right=sc.top=30;sc.near=1;sc.far=90;dl.shadow.bias=-.0006;dl.shadow.normalBias=.03;
const mfl=new THREE.PointLight(0xffc860,0,9);S.add(mfl);
const sky=new THREE.Mesh(new THREE.SphereGeometry(150,16,10),new THREE.MeshBasicMaterial({map:skyTex(),side:THREE.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-2;S.add(sky);
const SKD=sky.material.map,SKN=skyTexN();let NIGHT=false;const LP=[];
const sun=new THREE.Mesh(new THREE.BoxGeometry(14,14,2),new THREE.MeshBasicMaterial({color:0xfff2a8,fog:false}));sun.position.set(49,105,31);sun.lookAt(0,0,0);sky.add(sun);
const cloudG=new THREE.Group();sky.add(cloudG);
for(let i=0;i<8;i++){const a=Math.random()*6.283,r=95+Math.random()*30,y=35+Math.random()*40,cm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.92,fog:false,depthWrite:false});
[[20,4,9,0,0,0],[12,4,8,7,3.5,2],[10,3,7,-8,2,-2]].forEach(d=>{const m=new THREE.Mesh(new THREE.BoxGeometry(d[0],d[1],d[2]),cm);m.position.set(Math.cos(a)*r+d[3],y+d[4],Math.sin(a)*r+d[5]);m.lookAt(0,y,0);cloudG.add(m)})}
const box=(w,h,d,c)=>new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshLambertMaterial({color:c}));

function ct(b,d,l,o){const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');x.fillStyle=b;x.fillRect(0,0,16,16);
for(let i=0;i<14;i++){x.fillStyle=Math.random()<.5?d:l;x.fillRect(Math.random()*13|0,Math.random()*13|0,3,2)}
x.strokeStyle=o;x.lineWidth=2;x.strokeRect(1,1,14,14);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return new THREE.MeshLambertMaterial({map:t})}
const ML=ct('#43c452','#2a9d3a','#86e68c','#1d5e26'),MT=ct('#8d5a2b','#6b4423','#a8733a','#3b2412'),MW=ct('#a0642f','#7a4a21','#c98a4b','#3b2412'),MC=ct('#4a6b34','#2f4722','#7d9a55','#1b2a12'),MS=ct('#aeb4bd','#7a828d','#d5dae0','#2a2f36'),MD=ct('#4b525c','#343a42','#6a727d','#1a1d22'),MY=ct('#ffcf40','#e0a800','#ffe58a','#6b4e00');
// chão quadriculado
const cv=document.createElement('canvas');cv.width=cv.height=2;const g=cv.getContext('2d');
g.fillStyle='#5cb85c';g.fillRect(0,0,2,2);g.fillStyle='#4aa34a';g.fillRect(0,0,1,1);g.fillRect(1,1,1,1);
function grassTex(){const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#46a22c';x.fillRect(0,0,N,N);
const wrap=fn=>{for(const dx of[-N,0,N])for(const dy of[-N,0,N])fn(dx,dy)};
for(let i=0;i<46;i++){const px=Math.random()*N,py=Math.random()*N,r=40+Math.random()*70,col=Math.random()<.5?'rgba(120,200,60,':'rgba(24,100,28,';
wrap((dx,dy)=>{const gr=x.createRadialGradient(px+dx,py+dy,0,px+dx,py+dy,r);gr.addColorStop(0,col+'.32)');gr.addColorStop(1,col+'0)');x.fillStyle=gr;x.fillRect(px+dx-r,py+dy-r,r*2,r*2)})}
for(let i=0;i<2600;i++){const px=Math.random()*N,py=Math.random()*N,h=5+Math.random()*9,l=Math.random(),sl=(Math.random()-.5)*4;x.strokeStyle=l<.45?'rgba(150,225,70,.55)':(l<.8?'rgba(34,120,30,.5)':'rgba(190,240,100,.5)');x.lineWidth=1.3;
wrap((dx,dy)=>{x.beginPath();x.moveTo(px+dx,py+dy);x.lineTo(px+dx+sl,py+dy-h);x.stroke()})}
for(let i=0;i<14;i++){const px=Math.random()*N,py=Math.random()*N;x.fillStyle='#ffe24a';wrap((dx,dy)=>x.fillRect(px+dx,py+dy,2,2))}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t}
const tx=grassTex();tx.repeat.set(13.5,13.5);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(210,210,105,105),new THREE.MeshLambertMaterial({map:tx}));fl.rotation.x=-Math.PI/2;fl.castShadow=false;S.add(fl);

const MH=ct('#e8c9a0','#d2ad7e','#f6e2c2','#5a3f22'),MR=ct('#d9534f','#b83a36','#ef7d78','#5c1a18');
const RC=[],HS=[[-28,-24],[30,-20],[-34,22],[26,30],[0,-38],[8,40],[-55,-28],[52,8],[-52,40],[52,-48],[6,58],[-30,-52],[24,-56],[60,40],[-62,10],[-48,-97],[-31,-97],[4,-97],[21,-97],[38,-97],[-48,-79],[-31,-79],[4,-79],[21,-79],[38,-79]].map(a=>({x:a[0],z:a[1]}));
const add=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);S.add(o)};
function wall(x,z,w,d){add(w,3.2,d,MH,x,1.6,z);RC.push({x,z,hw:w/2,hd:d/2})}
HS.forEach((h,i)=>h.n=i%3===0?2:1);
function rt(v){const c=document.createElement('canvas');c.width=v?32:64;c.height=v?64:32;const x=c.getContext('2d');x.fillStyle='#3a3f47';x.fillRect(0,0,c.width,c.height);
x.fillStyle='#ffd24a';if(v)x.fillRect(15,8,2,32);else x.fillRect(8,15,32,2);
x.fillStyle='#d9dde3';if(v){x.fillRect(1,0,1,64);x.fillRect(30,0,1,64)}else{x.fillRect(0,1,64,1);x.fillRect(0,30,64,1)}
const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
const tA=rt(0),tB=rt(1);tA.repeat.set(26.25,1);tB.repeat.set(1,26.25);
const rA=new THREE.Mesh(new THREE.PlaneGeometry(210,7,105,2),new THREE.MeshLambertMaterial({map:tA})),rB=new THREE.Mesh(new THREE.PlaneGeometry(7,210,2,105),new THREE.MeshLambertMaterial({map:tB}));
rA.rotation.x=rB.rotation.x=-Math.PI/2;rA.castShadow=rB.castShadow=false;rA.position.set(0,.02,-10);rB.position.set(-14,.03,0);S.add(rA,rB);
function clockMat(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fffbe8';x.fillRect(0,0,64,64);x.strokeStyle='#3b2412';x.lineWidth=4;x.strokeRect(2,2,60,60);x.fillStyle='#3b2412';
for(let i=0;i<12;i++){const a=i/12*6.283;x.fillRect(32+Math.sin(a)*24-1.5,32-Math.cos(a)*24-1.5,3,3)}
const d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)/12*6.283,mi=d.getMinutes()/60*6.283;x.strokeStyle='#222';x.lineWidth=4;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.sin(h)*13,32-Math.cos(h)*13);x.stroke();x.lineWidth=3;x.beginPath();x.moveTo(32,32);x.lineTo(32+Math.sin(mi)*20,32-Math.cos(mi)*20);x.stroke();
const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return new THREE.MeshBasicMaterial({map:t})}
const MSt=ct('#9aa0a8','#7d848d','#c2c7ce','#2a2f36'),MBk=ct('#c97b63','#a8604b','#e39a82','#5c2a1c'),CK=clockMat();
(()=>{const x=-14,z=-10;add(5,2.2,5,MSt,x,1.1,z);add(3.6,9,3.6,MBk,x,6.7,z);add(4.6,4.6,4.6,MSt,x,13.5,z);
[[0,2.32,0],[0,-2.32,Math.PI],[2.32,0,Math.PI/2],[-2.32,0,-Math.PI/2]].forEach(a=>{const f=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),CK);f.position.set(x+a[0],13.5,z+a[1]);f.rotation.y=a[2];S.add(f)});
const rf=new THREE.Mesh(new THREE.ConeGeometry(3.5,3.5,4),MR);rf.position.set(x,17.55,z);rf.rotation.y=Math.PI/4;S.add(rf);add(.25,1.8,.25,MY,x,19.9,z);RC.push({x,z,hw:2.5,hd:2.5,h:40});LP.push([x,14,z])})();
const CM=['#e53935,#c62828,#ff6f60,#4a0f0f','#fdd835,#d4b100,#ffee77,#5c4a00','#4aa3ff,#2f7fd0,#8cc8ff,#10304f','#43a047,#2e7d32,#7fd283,#0f3a12','#fb8c00,#d06f00,#ffb84d,#5c3000'].map(s=>{const a=s.split(',');return ct(a[0],a[1],a[2],a[3])}),MG=ct('#9fd8ff','#7fbbe6','#d4efff','#2a4a63');
const CARS=[];
function mkCar(x,z,v,i){const g=new THREE.Group();CARS.push(g);const q=(w,h,d,m,px,py,pz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(px,py,pz);g.add(o)};
q(4.2,.8,1.9,CM[i%5],0,.7,0);q(2.2,.7,1.7,MG,-.2,1.45,0);[[-1.3,.95],[1.3,.95],[-1.3,-.95],[1.3,-.95]].forEach(a=>q(.8,.8,.3,MD,a[0],.4,a[1]));
g.position.set(x,0,z);g.rotation.y=v?Math.PI/2:0;S.add(g);RC.push({x,z,hw:v?1.05:2.2,hd:v?2.2:1.05,h:1.5})}
[[-48,-7.6,0],[-34,-7.6,0],[14,-12.4,0],[30,-12.4,0],[46,-12.4,0],[-16.4,20,1],[-16.4,36,1],[-16.4,52,1],[-11.6,-30,1],[-11.6,-46,1],[-11.6,-58,1],[-88,-7.6,0],[72,-12.4,0],[-16.4,80,1],[-11.6,-68,1],[-40,-86.6,0],[12,-89.4,0],[30,-86.6,0]].forEach((a,i)=>mkCar(a[0],a[1],a[2],i));
const LM=new THREE.MeshBasicMaterial({color:0xffe9a0});
[[-60,-5.8],[-30,-14.2],[2,-5.8],[38,-14.2],[60,-5.8],[-9.2,26],[-18.8,48],[-9.2,-36],[-18.8,-58],[-90,-5.8],[88,-14.2],[-9.2,82],[-22,-85],[30,-91],[22,77]].forEach(a=>{add(.2,5,.2,MD,a[0],2.5,a[1]);add(.7,.5,.7,LM,a[0],5.2,a[1]);RC.push({x:a[0],z:a[1],hw:.25,hd:.25,h:5});LP.push([a[0],5.2,a[1]])});
function crateMat(){const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.fillStyle='#c48a45';x.fillRect(0,0,32,32);
x.fillStyle='#a86f2f';for(let i=4;i<32;i+=8)x.fillRect(0,i,32,1);
x.strokeStyle='#6b4423';x.lineWidth=3;x.beginPath();x.moveTo(4,4);x.lineTo(28,28);x.moveTo(28,4);x.lineTo(4,28);x.stroke();
x.strokeStyle='#4a2f14';x.lineWidth=4;x.strokeRect(2,2,28,28);
x.fillStyle='#e8d9a0';[[4,4],[26,4],[4,26],[26,26]].forEach(a=>x.fillRect(a[0],a[1],2,2));
const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return new THREE.MeshLambertMaterial({map:t})}
const MCr=crateMat();
for(let i=0;i<22;i++){let x,z,t=0;do{x=(Math.random()-.5)*192;z=(Math.random()-.5)*192;t++}while(t<60&&(Math.hypot(x+88,z-20)<19||(x>-8&&x<52&&z>71)||Math.hypot(x,z)<10||Math.abs(z+10)<6||Math.abs(x+14)<6||RC.some(w=>Math.abs(x-w.x)<w.hw+3&&Math.abs(z-w.z)<w.hd+3)||HS.some(h=>Math.abs(x-h.x)<9&&z>h.z-7&&z<h.z+11)));
add(1.5,1.5,1.5,MCr,x,.75,z);RC.push({x,z,hw:.75,hd:.75,h:1.5})}
HS.forEach(h=>{h.roof=[];h.walls=[];S.children.forEach(o=>{if(!o.isMesh)return;const p=o.position;if(Math.abs(p.x-h.x)<5.6&&Math.abs(p.z-h.z)<5.2){if(p.y>3)h.roof.push(o);else if(Math.abs(p.y-1.6)<.01||Math.abs(p.y-2.8)<.01){o.material=o.material.clone();h.walls.push(o)}}})});
// árvores de cubos
const obs=[];
const LK={x:-88,z:20,r:14},PK={x0:-4,x1:48,z0:74,z1:102};
const zona=(x,z)=>Math.hypot(x-LK.x,z-LK.z)<LK.r+4||(x>PK.x0-2&&x<PK.x1+2&&z>PK.z0-2)||(x>-58&&x<48&&z<-72);
const livre=(x,z)=>!(Math.hypot(x,z)<6||Math.abs(z+10)<6.5||Math.abs(x+14)<6.5||HS.some(h=>Math.abs(x-h.x)<8&&z>h.z-7&&z<h.z+10)||RC.some(w=>Math.abs(x-w.x)<w.hw+2.2&&Math.abs(z-w.z)<w.hd+2.2));
const ARV=[];const tree=(x,z)=>{ARV.push([x,z]);obs.push({x,z,r:1.3})};
for(let i=0,n=0;n<170&&i<4000;i++){const x=(Math.random()-.5)*202,z=(Math.random()-.5)*202;if(livre(x,z)&&!zona(x,z)){tree(x,z);n++}}
// floresta densa a leste
for(let i=0,n=0;n<140&&i<5000;i++){const x=73+Math.random()*29,z=-101+Math.random()*165;if(livre(x,z)&&!ARV.some(t=>Math.hypot(x-t[0],z-t[1])<2.9)){tree(x,z);n++}}
// lago com margem de areia e píer
const disc=(r,c,y,x,z)=>{const o=new THREE.Mesh(new THREE.CircleGeometry(r,32),new THREE.MeshLambertMaterial({color:c}));o.rotation.x=-Math.PI/2;o.position.set(x,y,z);S.add(o)};
disc(LK.r+2.5,0xe6eef7,.04,LK.x,LK.z);disc(LK.r,0x9fd0e6,.06,LK.x,LK.z);disc(LK.r*.6,0xb8e0ee,.07,LK.x,LK.z);
add(11,.16,2.6,MW,LK.x+LK.r-3,.12,LK.z);[[-8,-1.3],[-8,1.3],[-3,-1.3],[-3,1.3]].forEach(a=>add(.3,.9,.3,MT,LK.x+LK.r+a[0],.45,LK.z+a[1]));
// parque: caminhos, fonte, bancos, cerca e árvores
const PM=new THREE.MeshLambertMaterial({color:0xcbb994}),PW=new THREE.MeshLambertMaterial({color:0xbfe6f5}),PS=new THREE.MeshLambertMaterial({color:0x9aa0a8});
add(52,.04,3,PM,22,.04,88);add(3,.05,28,PM,22,.045,88);
add(6,.7,6,PS,22,.35,88);add(5,.1,5,PW,22,.72,88);add(.8,2,.8,PS,22,1.6,88);add(1.6,.25,1.6,PW,22,2.7,88);RC.push({x:22,z:88,hw:3,hd:3,h:.8});
[[12,85],[32,85],[12,91],[32,91]].forEach(a=>{add(2.6,.2,.7,MW,a[0],.55,a[1]);add(2.6,.7,.15,MW,a[0],.95,a[1]+(a[1]<88?-.35:.35));add(2.2,.45,.4,MT,a[0],.23,a[1]);RC.push({x:a[0],z:a[1],hw:1.3,hd:.45,h:.7})});
[[6,74,18],[37,74,18],[6,102,18],[37,102,18]].forEach(([x,z,w])=>{add(w,.2,.15,MW,x,.8,z);for(let i=-w/2;i<=w/2;i+=3)add(.25,1,.25,MT,x+i,.5,z);RC.push({x,z,hw:w/2,hd:.15,h:1})});
[[0,79],[7,80],[1,97],[8,96],[36,80],[44,79],[36,96],[43,97],[46,92]].forEach(a=>tree(a[0],a[1]));
// rua do bairro
add(102,.05,5,new THREE.MeshLambertMaterial({color:0x3a3f47}),-5,.035,-88);for(let x=-53;x<45;x+=6)add(2.5,.06,.2,new THREE.MeshLambertMaterial({color:0xffd24a}),x,.045,-88);
// todas as árvores em 3 lotes (bem mais leve para celular e console)
[[1,3,1,MT,1.5],[3,2,3,ML,3.8],[2,1.4,2,ML,5.3]].forEach(([w,h,d,m,y])=>{const im=new THREE.InstancedMesh(new THREE.BoxGeometry(w,h,d),m,ARV.length),o=new THREE.Object3D();ARV.forEach((t,i)=>{o.position.set(t[0],y,t[1]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;im.castShadow=im.receiveShadow=true;S.add(im)});

// jogador
const P=new THREE.Group(),pos=P.position;
/*HUMAN_CODE*/
const BOTMAT=new THREE.MeshLambertMaterial({vertexColors:true});
function _pCol(g,hex){const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
function _mGeo(gs){const tot=gs.reduce((s,g)=>s+g.attributes.position.count,0),pos=new Float32Array(tot*3),nor=new Float32Array(tot*3),col=new Float32Array(tot*3),idx=[];let off=0;for(const g of gs){const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array;pos.set(p,off*3);nor.set(n,off*3);col.set(c,off*3);if(g.index)for(let i=0;i<g.index.count;i++)idx.push(g.index.array[i]+off);else for(let i=0;i<g.attributes.position.count;i++)idx.push(i+off);off+=g.attributes.position.count}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(pos,3));o.setAttribute('normal',new THREE.BufferAttribute(nor,3));o.setAttribute('color',new THREE.BufferAttribute(col,3));o.setIndex(idx);return o}
const BOTGEO={};
const WP=[[.14,1.42,-.46],[.12,1.48,-.5],[.14,1.42,-.4]],GR=[[0,-.17,.2],[0,-.19,0],[0,-.14,.06]],GL=[[0,-.1,-.2],[-.05,-.21,.01],[0,-.12,-.34]],STANCE=-.3;
// gira um vetor pelo quaternion q=[x,y,z,w]; qDown leva o eixo -Y até a direção d
const qRot=(q,v)=>{const[x,y,z,w]=q,t=[2*(y*v[2]-z*v[1]),2*(z*v[0]-x*v[2]),2*(x*v[1]-y*v[0])];return[v[0]+w*t[0]+y*t[2]-z*t[1],v[1]+w*t[1]+z*t[0]-x*t[2],v[2]+w*t[2]+x*t[1]-y*t[0]]};
const vN=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)};
const qDown=d=>{const w=1-d[1];if(w<1e-6)return[1,0,0,0];const q=[-d[2],0,d[0],w],l=Math.hypot(...q);return q.map(a=>a/l)};
const rX=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return[v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c]},rY=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c]},rZ=(v,a)=>{const c=Math.cos(a),s=Math.sin(a);return[v[0]*c-v[1]*s,v[0]*s+v[1]*c,v[2]]};
// ombro S, mão no alvo T, cotovelo puxado para "pole"
function solveArm(A,S,T,pole){
  const a=A.L1,b=A.L2+.045;let d=T.map((v,i)=>v-S[i]),l=Math.hypot(...d);const n=vN(d),slide=Math.max(0,Math.min(.14,l-(a+b-.01)));
  S=S.map((v,i)=>v+n[i]*slide);l=Math.max(.16,Math.min(a+b-.01,l-slide));
  const k=pole[0]*n[0]+pole[1]*n[1]+pole[2]*n[2],p=vN(pole.map((v,i)=>v-n[i]*k)),c=(a*a+l*l-b*b)/(2*a*l),h=Math.sqrt(Math.max(0,1-c*c));
  const u=n.map((v,i)=>v*c+p[i]*h),f=vN(n.map((v,i)=>v*l-u[i]*a)),q=qDown(u),fl=qRot([-q[0],-q[1],-q[2],q[3]],f);
  A.g.position.set(...S);A.j.quaternion.set(...q);A.e.quaternion.set(...qDown(fl));
}
// ombros acompanham o tronco (posição, inclinação e giro)
function holdArms(arms,py,rx,ry,wpos,wrot,gr,gl){
  [1,-1].forEach((s,i)=>{const sh=rX(rY([s*.315,.63,.01],ry),rx),o=i?gl:gr,g=rZ(o,wrot[2]),t=rX(rY(g,wrot[1]),wrot[0]);
    solveArm(arms[i],[sh[0],sh[1]+py,sh[2]],[t[0]+wpos[0],t[1]+wpos[1],t[2]+wpos[2]],i?[-.6,-1,.1]:[.8,-1,.35])});
}
function botGeos(cMain){
  if(BOTGEO[cMain])return BOTGEO[cMain];
  const H=buildHuman(cMain);
  H.pb.position.y=1.1;H.pb.rotation.y=STANCE;H.ph.position.y=1.9;holdArms(H.parts.arms,1.1,0,STANCE,[0,0,0],[0,0,0],[.14,1.3,-.25],[.14,1.31,-.62]);
  const bake=(roots,rel,skip)=>{const out=[];roots.forEach(root=>{root.updateMatrixWorld(true);const inv=new THREE.Matrix4();if(rel){inv.copy(root.matrixWorld).invert()}
    (function walk(o){if(o===skip)return;if(o.isMesh){const g=o.geometry.clone();g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));out.push(_pCol(g,o.material.color.getHex()))}o.children.forEach(walk)})(root)});return _mGeo(out)};
  return BOTGEO[cMain]={body:bake([H.pb,H.ph,H.aR,H.aL]),legL:bake([H.legL],true,H.parts.L.k),legR:bake([H.legR],true,H.parts.R.k),shinL:bake([H.parts.L.k],true),shinR:bake([H.parts.R.k],true)};
}
// rosto tirado da imagem de referência do personagem
let FACEM=null;
function faceMat(){if(FACEM)return FACEM;const t=new THREE.TextureLoader().load('data:image/jpeg;base64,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');t.anisotropy=8;
  return FACEM=new THREE.MeshLambertMaterial({map:t,color:0x777777,emissive:0x6c6c6c,emissiveMap:t})}
function buildHuman(cMain){
  const low=cMain!==undefined,N=low?10:24;
  const M=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.65,metalness:.05},o));
  const tex=fn=>{const c=document.createElement('canvas');c.width=c.height=256;fn(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t};
  const cloth=()=>low?{}:{map:tex(x=>{const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#fff');g.addColorStop(1,'#d2d2d2');x.fillStyle=g;x.fillRect(0,0,256,256);
    x.lineCap='round';for(let i=0;i<46;i++){const px=(i*97)%256,py=(i*61)%256,w=14+i%5*7;x.strokeStyle=i%3?'rgba(0,0,0,.07)':'rgba(255,255,255,.3)';x.lineWidth=2+i%4;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px+w/2,py+8,px+w,py-3);x.stroke()}
    x.setLineDash([4,4]);x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=1.5;[64,192].forEach(u=>{x.beginPath();x.moveTo(u,0);x.lineTo(u,256);x.stroke()})})};
  const mBlu=M(low?cMain:0x3173c4,cloth()),mChr=M(0x3c424c,cloth()),mDrk=M(0x222428),mPnt=M(0x3a404a,cloth()),mSkn=M(0xd9966f),mHar=M(0x3d2a20),mStp=M(0x2e2d2b),mPad=M(0x5c5f64),mBoot=M(0x45403b),mLine=M(0x2f6fbe),mMet=M(0x7c8086,{metalness:.6,roughness:.3}),mLip=M(0xb8705f),mWht=M(0xf1ebe4),mEye=M(0x4a2e1c),mShd=M(0xcf8c68);
  const extra=[],PI=Math.PI,TAU=PI*2;
  const nrm=v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l,v[2]/l]},sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const se=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e);
  // malha a partir de uma grade de pontos g[anel][volta]; normais suaves, recorte opcional
  const grid=(par,mat,g,uv,keep,ex)=>{
    const R=g.length,C=g[0].length,closed=Math.hypot(...sub(g[R>>1][0],g[R>>1][C-1]))<1e-6,P=[],Nn=[],U=[],I=[];
    for(let i=0;i<R;i++)for(let j=0;j<C;j++){
      const l=j?j-1:closed?C-2:0,r=j<C-1?j+1:closed?1:j;
      let n=crs(sub(g[i][r],g[i][l]),sub(g[Math.min(R-1,i+1)][j],g[Math.max(0,i-1)][j]));
      P.push(...g[i][j]);Nn.push(...nrm(n));U.push(...(uv?uv(i,j):[j/(C-1),i/(R-1)]));
    }
    for(let i=0;i<R-1;i++)for(let j=0;j<C-1;j++){if(keep&&!keep(i+.5,j+.5))continue;const a=i*C+j,b=a+1,c=a+C,d=c+1;I.push(a,b,c,b,d,c)}
    const q=new THREE.BufferGeometry();
    q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));q.setIndex(I);
    const m=new THREE.Mesh(q,mat);par.add(m);if(ex)extra.push(m);return m;
  };
  // tubo orgânico: anéis [x,y,z,raioLado,raioFrente,raioTrás]; e<1 deixa a seção mais cheia
  const rings=(rs,n=N,e=.92)=>rs.map((r,i)=>{
    const D=nrm(sub(rs[Math.min(rs.length-1,i+1)],rs[Math.max(0,i-1)])),ref=Math.abs(D[2])>.8?[0,1,0]:[0,0,1],k=ref[0]*D[0]+ref[1]*D[1]+ref[2]*D[2];
    const W=nrm([ref[0]-k*D[0],ref[1]-k*D[1],ref[2]-k*D[2]]),S=crs(D,W),out=[];
    for(let j=0;j<=n;j++){const a=j/n*TAU,s=se(Math.sin(a),e)*r[3],c=Math.cos(a),f=se(c,e)*(c<0?r[4]:r[5]??r[4]);out.push([r[0]+S[0]*s+W[0]*f,r[1]+S[1]*s+W[1]*f,r[2]+S[2]*s+W[2]*f])}
    return out});
  const tube=(par,mat,rs,ex,n,e)=>grid(par,mat,rings(rs,n||N,e),0,0,ex);
  // superfície de anéis verticais [y,rx,rzFrente,rzTrás,cz,cx]
  const at=(T,y)=>{let i=1;while(i<T.length-1&&y>T[i][0])i++;const a=T[i-1],b=T[i],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));return a.map((v,k)=>v+(b[k]-v)*t)};
  const pt=(T,a,y,off=0,e=.85)=>{const r=at(T,y),c=Math.cos(a);const x=(r[5]||0)+se(Math.sin(a),e)*(r[1]+off);let z=(r[4]||0)+se(c,e)*((c<0?r[2]:r[3])+off);if(T.mus)z-=T.mus(x,y,c);return[x,y,z]};
  const ys=(y0,y1,n)=>Array.from({length:n+1},(_,i)=>y0+(y1-y0)*i/n);
  const skin=(par,mat,T,y0,y1,o={})=>{const n=o.n||N,Y=ys(y0,y1,o.rows||(low?8:20)),a0=o.a0??0,a1=o.a1??TAU;
    return grid(par,mat,Y.map(y=>ys(a0,a1,n).map(a=>pt(T,a,y,o.off||0,o.e))),o.uv,o.keep&&((i,j)=>o.keep(a0+(a1-a0)*j/n,y0+(y1-y0)*i/(Y.length-1))),o.ex)};
  // faixa chata sobre a superfície: pontos [ângulo,y]
  const rib=(par,mat,T,pts,w,off=.012,ex=1)=>{const g=[];pts.slice(1).forEach((q,k)=>{const p=pts[k],m=low?3:8;for(let s=k?1:0;s<=m;s++){const t=s/m,a=p[0]+(q[0]-p[0])*t,y=p[1]+(q[1]-p[1])*t,
      A=pt(T,p[0],p[1],off),B=pt(T,q[0],q[1],off),P0=pt(T,a,y,off),d=nrm(sub(B,A)),nn=nrm([P0[0],0,P0[2]-(at(T,y)[4]||0)]),side=nrm(crs(d,nn));
      g.push([-.5,.5].map(u=>[P0[0]+side[0]*w*u,P0[1]+side[1]*w*u,P0[2]+side[2]*w*u]))}});
    return grid(par,mat,g,0,0,ex)};
  // ---- tronco: ombros largos, peito cheio, cintura fina ----
  const pb=new THREE.Group();
  const TT=[[.1,.195,.138,.138,0],[.2,.188,.132,.132,0],[.34,.228,.16,.15,0],[.48,.295,.2,.17,-.006],[.6,.355,.205,.18,0],[.68,.372,.175,.172,.006],[.74,.315,.138,.148,.012],[.775,.18,.112,.118,.015],[.8,.09,.085,.09,.015]];
  TT.mus=(x,y,c)=>c<0?.024*Math.exp(-(((Math.abs(x)-.12)/.09)**2)-(((y-.56)/.075)**2))-.007*Math.exp(-((x/.022)**2))*(y<.5?1:0):-.012*Math.exp(-((x/.03)**2));
  const side=(a,y)=>{const w=Math.abs(Math.sin(a));if(Math.cos(a)>0)return w>(y<.3?.5:y<.6?.5+(y-.3)*1.25:.88);return w>.76&&y<.56||(y>.69&&w>.62)||(y>.56&&y<.72&&w>.76+(y-.56)*1.2)};
  const trk=skin(pb,mBlu,TT,.1,.82,{n:low?N:44,rows:low?8:36,keep:low?0:(a,y)=>!side(a,y)});
  const sid=skin(pb,mChr,TT,.1,.82,{n:low?N:44,rows:low?8:36,off:low?-.004:0,keep:side});
  // alças do peitoral e das costas
  const stp=rib(pb,mStp,TT,[[PI+.9,.73],[PI+.5,.64],[PI,.53],[PI-.55,.4],[PI-1.25,.27]],.07,.014,0);
  rib(pb,mStp,TT,[[PI-.9,.73],[PI-.5,.64],[PI,.53],[PI+.55,.4],[PI+1.25,.27]],.07,.018);
  rib(pb,mStp,TT,[[.85,.73],[.4,.62],[0,.52],[-.5,.4],[-1.25,.27]],.085);
  rib(pb,mMet,TT,[[PI+.16,.56],[PI-.16,.5]],.07,.032);
  rib(pb,mMet,TT,[[PI,.16],[PI,.74]],.012,.008);
  rib(pb,mDrk,TT,[[PI+.27,.575],[PI-.27,.485]],.095,.026);
  rib(pb,mPad,TT,[[PI+.15,.553],[PI-.15,.507]],.05,.036);
  [-1,1].forEach(k=>{rib(pb,mDrk,TT,[[PI+k*.2,.78],[PI+k*.22,.68],[PI+k*.19,.58]],.015,.03);
    rib(pb,mDrk,TT,[[PI+k*1.0,.77],[PI+k*.85,.69]],.1,.022)});
  if(!low){[-.085,.085].forEach(d=>rib(pb,mStp,TT,[[PI+d,.55],[PI+d,.51]],.02,.044));
    rib(pb,mDrk,TT,[[PI+.05,.543],[PI-.05,.517]],.022,.045);
    tube(pb,mChr,[[-.15,.8,.1,.03,.04],[-.11,.72,.2,.055,.05],[0,.66,.235,.07,.055],[.11,.72,.2,.055,.05],[.15,.8,.1,.03,.04]],1,12);
    [-1,1].forEach(k=>tube(pb,mStp,[[k*.12,.19,.15,.02,.02],[k*.12,.16,.17,.065,.04],[k*.12,.06,.17,.062,.038],[k*.12,.03,.155,.02,.015]],1,12,.6))}
  // capuz e gola
  const hod=tube(pb,mChr,[[0,.73,.02,.17,.14,.15],[0,.8,.025,.135,.12,.14],[0,.845,.025,.105,.098,.11]],0);
  tube(pb,mChr,[[0,.81,.11,.1,.06],[0,.78,.165,.2,.075],[0,.69,.2,.19,.09],[0,.59,.19,.13,.065],[0,.51,.17,.02,.015]],1);
  // cinto, quadril e bolsas
  const HP=[[-.14,.07,.08,.09,0],[-.08,.19,.125,.14,0],[.02,.235,.145,.165,0],[.12,.22,.15,.15,0],[.17,.215,.145,.145,0]];
  skin(pb,mPnt,HP,-.14,.12,{ex:1,rows:5});
  const blt=skin(pb,mStp,HP,.11,.18,{off:.012,rows:2});
  rib(pb,mMet,HP,[[PI-.24,.145],[PI+.24,.145]],.062,.026);
  rib(pb,mDrk,HP,[[PI-.11,.145],[PI+.11,.145]],.036,.034);
  [-1,1].forEach(k=>rib(pb,mStp,HP,[[k*.22,.055],[k*.82,.055]],.022,.008));
  [-1,1].forEach(k=>tube(pb,mStp,[[k*.245,.17,-.02,.03,.05],[k*.262,.13,-.02,.052,.075],[k*.262,.01,-.02,.05,.072],[k*.255,-.02,-.02,.02,.03]],1,low?6:12,.6));
  // ---- cabeça: crânio, maxilar e queixo (origem em y=1.9) ----
  const ph=new THREE.Group();
  const HD=[[-.042,.018,.018,.0,-.102],[-.03,.052,.042,.045,-.08],[0,.102,.09,.082,-.05],[.05,.138,.138,.12,-.02],[.11,.146,.152,.15,0],[.17,.154,.156,.165,.004],[.24,.155,.152,.168,.008],[.3,.14,.135,.152,.01],[.345,.105,.098,.115,.012],[.375,.05,.045,.055,.012],[.385,.001,.001,.001,.012]];
  const gs=(v,c,w)=>Math.exp(-(((v-c)/w)**2));
  const bump=(x,y)=>.042*gs(x,0,.024)*(y<.095?gs(y,.095,.022):gs(y,.095,.07))-.018*gs(Math.abs(x),.062,.034)*gs(y,.163,.026)+.012*gs(y,.2,.022)*gs(x,0,.12)+.008*gs(x,0,.05)*gs(y,.005,.025);
  const front=(x,y,lift=0)=>{const r=at(HD,y),s=Math.min(.98,Math.abs(x)/r[1]),c=Math.pow(Math.max(0,1-Math.pow(s,2/.9)),.45);return[x,y,r[4]-r[2]*c-bump(x,y)-lift]};
  const hg=ys(-.05,.385,low?12:44).map(y=>ys(0,TAU,low?12:48).map(a=>{const p=pt(HD,a,y,0,.9);if(Math.cos(a)<0)p[2]-=bump(p[0],y)*Math.min(1,-Math.cos(a)*1.6);return p}));
  const hd=grid(ph,mSkn,hg,(i,j)=>[.25+j/(hg[0].length-1),1-Math.acos(Math.max(-1,Math.min(1,(-.05+.435*i/(hg.length-1)-.165)/.22)))/PI]);
  tube(ph,mSkn,[[0,-.22,.03,.13,.115],[0,-.09,.022,.103,.096],[0,.03,.018,.092,.09]],0);
  // detalhes do rosto aplicados sobre a pele: contorno (x,y) → remendo curvo
  const face=[],dec=(mat,cx,cy,w,hT,hB,lift,tilt=0)=>{const n=low?3:8,g=ys(0,1,low?2:4).map(v=>ys(1,-1,n).map(u=>{const k=Math.sqrt(Math.max(0,1-u*u*.93)),x=cx+u*w,y=cy+u*tilt+(-hB+(hT+hB)*v)*k;return front(x,y,lift)}));const m=grid(ph,mat,g,0,0,1);face.push(m);return m};
  [-1,1].forEach(k=>{const x=k*.062;
    dec(mShd,x,.17,.042,.022,.017,.0015);
    dec(mWht,x,.162,.03,.0115,.009,.004);
    dec(mEye,x-k*.002,.162,.0112,.0105,.009,.006);
    dec(mDrk,x-k*.002,.162,.005,.005,.005,.0075);
    if(!low){dec(mWht,x-.006,.166,.0024,.0024,.0024,.009);
      dec(mHar,x,.1725,.033,.005,-.001,.008,k*.001);dec(mShd,x,.152,.028,.001,.002,.006)}
    dec(mHar,k*.066,.198,.046,.015,.005,.008,k*.008);
    if(!low)dec(mShd,k*.017,.092,.008,.006,.006,.003);
    tube(ph,mSkn,[[k*.148,.1,.012,.008,.012],[k*.162,.13,.02,.014,.026],[k*.168,.175,.024,.016,.03],[k*.158,.198,.022,.006,.014]],1,low?6:10);
  });
  dec(mShd,0,.076,.02,.004,.004,.002);
  dec(mLip,0,.053,.04,.0085,.001,.004,0);dec(mLip,0,.042,.033,.001,.01,.0035);
  dec(mEye,0,.0475,.042,.0016,.0016,.006);
  // cabelo: laterais curtas, linha frontal e topete penteado em mechas
  const line=a=>{const f=-Math.cos(a);return f>.75?.285:f>.45?.285-(.75-f)*.3:f>-.1?.13+f*.2:f>-.6?.11:.08};
  const HR=[[.06,.15,.15,.14,0],...HD.slice(4,7),[.3,.152,.148,.164,.01],[.355,.125,.122,.132,.012],[.4,.075,.08,.08,.0],[.418,.001,.001,.001,0]];
  const mFade=low?mHar:M(0x3d2a20,{transparent:true,alphaMap:tex(x=>{const g=x.createLinearGradient(0,256,0,0);g.addColorStop(0,'#555');g.addColorStop(.45,'#fff');x.fillStyle=g;x.fillRect(0,0,256,256)})});
  const hr=grid(ph,mFade,ys(0,1,low?6:16).map(t=>ys(0,TAU,low?12:48).map(a=>pt(HR,a,line(a)+(.418-line(a))*t,.008,.9))));
  const locks=[],lock=(x,y,z,dx,dy,dz,r)=>locks.push(tube(ph,mHar,[[x,y,z,r*.7,r*.6],[x+dx*.3,y+dy*.75,z+dz*.2,r,r*.85],[x+dx*.7,y+dy,z+dz*.62,r*.8,r*.65],[x+dx,y+dy*.55,z+dz,.004,.004]],1,low?5:8));
  (low?[[-.06,.04],[0,.05],[.06,.042]]:[[-.095,.034],[-.062,.04],[-.028,.046],[.008,.05],[.045,.048],[.08,.042],[.105,.03]]).forEach(([x,r],i)=>lock(x-.02,.284+(i%2)*.006,-.135+Math.abs(x)*.25,.085,.09+r*.6,.15,r*.95));
  if(!low)[-.09,-.055,-.02,.015].forEach((x,i)=>lock(x,.29+i*.004,-.142,.085,.115-i*.008,.075,.03));
  if(!low)[[-.07,.355,-.03],[0,.375,-.02],[.065,.36,-.035],[-.035,.36,.05],[.04,.365,.045]].forEach(([x,y,z])=>lock(x-.02,y,z,.07,.04,.1,.03));
  let brd=null;const spc=[];
  if(!low){
    brd=grid(ph,M(0xa8a29a),ys(0,1,10).map(t=>ys(PI-1.5,PI+1.5,36).map(a=>{const top=.083+Math.max(0,Math.abs(a-PI)-.65)*.075,y=-.04+(top+.04)*t,p=pt(HD,a,y,.008,.9);p[2]-=bump(p[0],y);return p})),0,
      (i,j)=>{const a=PI-1.5+3*j/36,y=-.04+.123*i/10;return!(Math.abs(a-PI)<.3&&y>.03&&y<.066)});
    const mG=M(0x8d8d92),wire=pts=>spc.push(tube(ph,mG,pts.map(p=>[p[0],p[1],p[2],.0045,.0045]),0,6,1));
    const z=front(.062,.163,.022)[2];
    [-1,1].forEach(k=>{const c=(u,v)=>[k*.062+u*.042,.163+v*.027,z];
      [[c(-1,1),c(1,1)],[c(1,1),c(1,-1)],[c(1,-1),c(-1,-1)],[c(-1,-1),c(-1,1)]].forEach(wire);
      wire([[k*.104,.175,z],[k*.158,.178,-.07],[k*.166,.165,.02]])});
    wire([[-.02,.172,z],[0,.18,z-.008],[.02,.172,z]]);
    brd.visible=false;spc.forEach(o=>o.visible=false);
  }
  ph.scale.set(.74,.82,.82);
  if(!low){
    const q=hd.geometry.attributes.position,u=hd.geometry.attributes.uv;
    for(let i=0;i<q.count;i++){if(q.getZ(i)<.02)u.setXY(i,.5-q.getX(i)/.332,(q.getY(i)+.05)/.435);else u.setXY(i,.02,.02)}
    hd.material=faceMat();face.forEach(o=>o.visible=false);
    // topete volumoso penteado para o lado e cordões do capuz
    lock(-.085,.325,-.115,.18,.075,.02,.058);lock(-.07,.355,-.055,.2,.065,.035,.055);lock(-.03,.31,-.14,.155,.085,.035,.042);
    [-1,1].forEach(k=>tube(pb,mDrk,[[k*.048,.79,-.175,.008,.008],[k*.055,.69,-.21,.008,.008],[k*.052,.6,-.218,.013,.013]],0,6));
  }
  // ---- pernas: calça cargo folgada e coturno (quadril em 0, joelho em -.48) ----
  const mkLeg=s=>{
    const g=new THREE.Group(),k=new THREE.Group();k.position.y=-.48;g.add(k);
    const TH=[[-.5,.092,.097,.097,0,s*.02],[-.42,.098,.105,.105,0,s*.018],[-.28,.115,.118,.125,0,s*.008],[-.13,.13,.13,.145,0,-s*.004],[-.02,.13,.13,.155,.01,-s*.015],[.05,.09,.1,.12,.01,-s*.03]];
    TH.forEach(t=>{t[1]*=.9;t[2]*=.9;t[3]*=.9});
    const th=skin(g,mPnt,TH,-.5,.05,{rows:low?5:12});
    const kn=tube(k,mPnt,[[s*.02,.05,0,.091,.095],[s*.02,0,-.004,.096,.102],[s*.022,-.05,0,.09,.095]],0);
    const SH=[[-.31,.082,.086,.09,.008,s*.028],[-.27,.112,.11,.122,.008,s*.028],[-.22,.09,.094,.11,.006,s*.027],[-.15,.103,.096,.13,.008,s*.025],[-.05,.092,.092,.102,0,s*.022],[.01,.09,.092,.094,0,s*.02]];
    const sh=skin(k,mPnt,SH,-.31,.01,{rows:low?5:14});
    // joelheira, correias, bolso cargo e friso azul
    skin(k,mPad,SH,-.11,.04,{off:.032,a0:PI-.95,a1:PI+.95,rows:low?3:8,n:low?4:14,ex:1,keep:(a,y)=>{const u=Math.abs(a-PI)/.95,v=Math.abs(y+.035)/.078;return u<1&&v<1&&u*.6+v<1.3}});
    if(!low){skin(k,mPad,SH,-.085,.015,{off:.047,a0:PI-.55,a1:PI+.55,rows:4,n:10,ex:1});
      [-.11,.035].forEach(y=>rib(k,mDrk,SH,[[-.7,y],[.7,y]],.02,.02));
      rib(g,mStp,TH,[[s*PI/2-.7,-.14],[s*PI/2+.7,-.14]],.045,.045)}
    [-.085,.015].forEach(y=>skin(k,mStp,SH,y-.015,y+.015,{off:.012,rows:1,ex:1}));
    if(s>0){[-.2,-.29].forEach(y=>skin(g,mStp,TH,y-.024,y+.024,{off:.013,rows:1,ex:1}));
      rib(g,mStp,TH,[[PI-.15,.03],[PI-.55,-.08],[PI-1,-.19]],.045,.018);
      [-.2,-.29].forEach(y=>rib(g,mMet,TH,[[PI-.62,y],[PI-.82,y]],.034,.022));}
    skin(g,mChr,TH,-.34,-.13,{off:.036,a0:s*PI/2-.75,a1:s*PI/2+.75,rows:3,n:6,ex:1});
    rib(g,mLine,TH,[[PI-s*.5,-.02],[PI-s*.95,-.2],[PI-s*.55,-.44]],.012,.006);
    // coturno: cano, peito do pé arredondado, sola e cadarço
    const bx=s*.028,n=low?8:18;
    const bt=tube(k,mBoot,[[bx,-.265,.008,.098,.102],[bx,-.29,.008,.093,.097],[bx,-.38,.008,.083,.088],[bx,-.45,.012,.092,.1],[bx,-.5,.012,.09,.09]],0,n);
    tube(k,mBoot,[[bx,-.45,.09,.07,.055],[bx,-.446,.04,.098,.065],[bx,-.448,-.06,.096,.062],[bx,-.466,-.14,.092,.048],[bx,-.478,-.19,.06,.03],[bx,-.482,-.205,.005,.005]],0,n,.8);
    tube(k,mDrk,[[bx,-.505,.11,.01,.01],[bx,-.502,.095,.085,.018],[bx,-.502,.02,.108,.02],[bx,-.502,-.14,.104,.02],[bx,-.502,-.2,.075,.018],[bx,-.502,-.222,.01,.01]],0,n,.7);
    if(!low){[-.29,-.325,-.36,-.395,-.43].forEach(y=>[1,-1].forEach(d=>tube(k,mDrk,[[bx-.045,y-d*.016,-.082,.009,.009],[bx,y,-.099,.009,.009],[bx+.045,y+d*.016,-.082,.009,.009]],1,6)));
      [-.17,-.11,-.05,.01,.07].forEach(z=>tube(k,mDrk,[[bx-.115,-.517,z,.012,.014],[bx,-.517,z,.012,.014],[bx+.115,-.517,z,.012,.014]],1,6))}
    return{g,k,th,kn,sh,bt};
  };
  const L=mkLeg(-1),R=mkLeg(1),sleeves=[];
  // ---- braços: deltoide, bíceps, antebraço e mão com luva sem dedos ----
  const lerp=(a,b,t,r,r2)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,r,r2||r];
  const ball=(par,mat,r,x,y,z,ex)=>tube(par,mat,[-1,-.8,-.4,0,.4,.8,1].map(t=>{const q=Math.max(.004,r*Math.sqrt(1-t*t));return[x,y+t*r,z,q,q]}),ex,low?8:16,1);
  const L1=.38,L2=.32;
  const mkArm=s=>{
    const g=new THREE.Group(),j=new THREE.Group(),e=new THREE.Group();g.add(j);e.position.set(0,-L1,0);j.add(e);
    const at1=(t,r,r2)=>[0,-t*L1,0,r,r2||r],at2=(t,r,r2)=>[0,-t*L2,0,r,r2||r];
    const sl=tube(j,mBlu,[at1(-.19,.004),at1(-.14,.072),at1(0,.11,.112),at1(.2,.108,.106),at1(.4,.098),at1(.56,.092)],0);
    sleeves.push(sl);
    tube(j,mChr,[[s*.05,.02,0,.02,.03],[s*.062,-.03,0,.058,.075],[s*.052,-.2*L1-.02,0,.055,.07],[s*.045,-.5*L1,0,.052,.06]],1,8);
    tube(j,mChr,[at1(.47,.092),at1(.49,.113),at1(.53,.115),at1(.55,.102),at1(.57,.11),at1(.62,.108),at1(.64,.086)],1);
    tube(j,mSkn,[at1(.55,.084),at1(.66,.091,.099),at1(.76,.09,.096),at1(.86,.076,.08),at1(.95,.067),at1(1,.065)],0);
    ball(e,mSkn,.067,0,0,0);
    const ar=tube(e,mSkn,[at2(0,.066),at2(.1,.076),at2(.24,.084,.088),at2(.42,.076,.078),at2(.62,.061),at2(.82,.047),at2(1,.042)],0);
    tube(e,mStp,[at2(.72,.052),at2(.74,.059),at2(.9,.052),at2(.92,.045)],1);
    const P=(t,u,v)=>[-s*u,-L2-t,v];
    const gl=tube(e,mDrk,[[...P(-.04,0,0),.043,.043],[...P(0,0,0),.038,.062],[...P(.055,.004,0),.036,.064],[...P(.075,.008,0),.022,.05]],0,low?7:14,.75);
    if(!low){tube(e,mStp,[[...P(-.005,.034,-.04),.012,.012],[...P(.025,.044,0),.018,.02],[...P(-.005,.034,.04),.012,.012]],0,8);
      [-.045,-.015,.015,.045].forEach(v=>{
        tube(e,mDrk,[[...P(.06,0,v),.017,.015],[...P(.095,.018,v),.016,.014],[...P(.1,.042,v),.014,.013]],0,7);
        tube(e,mSkn,[[...P(.099,.038,v),.012,.012],[...P(.09,.064,v),.011,.011],[...P(.07,.07,v),.003,.003]],0,7)});
      tube(e,mDrk,[[...P(-.005,.018,-.05),.022,.022],[...P(.035,.045,-.066),.018,.018],[...P(.058,.064,-.056),.012,.012]],0,7)}
    return{g,j,e,sl,ar,gl,L1,L2};
  };
  const AR=mkArm(1),AL=mkArm(-1);
  // esferas nas articulações: não abrem quando a perna dobra
  [L,R].forEach((q,i)=>{const s=i?1:-1;ball(q.g,mPnt,.11,-s*.008,-.01,.008);ball(q.k,mPnt,.104,s*.021,0,.001)});
  const eyL=new THREE.Group(),eyR=new THREE.Group();ph.add(eyL,eyR);
  return{pb,ph,eyL,eyR,legL:L.g,legR:R.g,aR:AR.g,aL:AL.g,parts:{arms:[AR,AL],trk,sid,hod,stp,blt,hd,hr,L,R,AR,AL,extra,sleeves,locks,brd,spc,face},mats:{mBlu,mChr,mDrk,mPnt,mSkn,mHar,mStp}};
}
const LOOK=[null,
  {sk:0xf2b28c,sh:0xd99a73,hair:0x6b5a4a,jeans:0x1f3558,shoe:0x15151a,shirt:'#e41b1b',sleeve:0xe41b1b,bald:1,beard:1,tattoo:1},
  {sk:0xf5b58f,sh:0xdd9c78,hair:0x9a9a9a,jeans:0x1f3558,shoe:0x1a1b3a,shirt:'#1a1a1d',sleeve:0x1a1a1d,stripes:1,specs:1}];
function shirtTex(L){
  const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');
  const R=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h)},P=(pts,col)=>{x.fillStyle=col;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.fill()};
  R(0,0,512,256,L.shirt);
  if(L.stripes)for(let i=0;i<512;i+=64){R(i,0,24,256,'#4fa3dc');R(i+24,0,6,256,'#fff');R(i+58,0,6,256,'#fff')}
  P([[216,0],[296,0],[256,70]],'#fff');P([[228,0],[284,0],[256,50]],'#'+L.sk.toString(16));
  x.fillStyle='#fff';x.beginPath();x.arc(302,80,17,0,7);x.fill();x.fillStyle=L.stripes?'#1a1a1d':'#e41b1b';x.beginPath();x.arc(302,80,11,0,7);x.fill();
  // número nas costas (a emenda da textura fica no meio das costas)
  x.font='900 86px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';
  [0,512].forEach(cx=>{if(L.stripes)R(cx-58,50,116,104,'#1a1a1d');x.fillStyle='#fff';x.fillText('10',cx,104)});
  const t=new THREE.CanvasTexture(c);t.anisotropy=4;return new THREE.MeshLambertMaterial({map:t});
}
function tattooMat(L){
  const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#'+L.sk.toString(16);x.fillRect(0,0,64,64);x.fillStyle='rgba(55,60,70,.7)';
  for(let i=0;i<70;i++)x.fillRect((i*23)%61,10+(i*37)%44,3+i%4,3+i%3);
  return new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c)});
}
function applySkin(i){
  const p=HM.parts,m=HM.mats,roots=[HM.pb,HM.ph,HM.legL,HM.legR,HM.aR,HM.aL];
  // volta tudo ao personagem padrão antes de aplicar a skin
  roots.forEach(g=>g.traverse(o=>{if(!o.isMesh)return;const u=o.userData;if(!u.m0){u.m0=o.material;u.v0=o.visible}o.material=u.m0;o.visible=u.v0}));
  if(!i)return;
  p.face.forEach(o=>o.visible=true);
  const L=LOOK[i],M=c=>new THREE.MeshLambertMaterial({color:c});
  if(!L.mat)L.mat={sk:M(L.sk),sh:M(L.sh),hair:M(L.hair),jeans:M(L.jeans),shoe:M(L.shoe),sleeve:M(L.sleeve),shirt:shirtTex(L),tat:L.tattoo?tattooMat(L):null};
  const T=L.mat,hex=o=>o.userData.m0.color.getHex();
  roots.forEach(g=>g.traverse(o=>{if(!o.isMesh)return;const h=hex(o);
    if(h===0xd9966f)o.material=T.sk;else if(h===0xcf8c68)o.material=T.sh;else if(h===0x3d2a20)o.material=T.hair;
    else if(h===0x3a404a)o.material=T.jeans;else if(h===0x45403b)o.material=T.shoe}));
  // tira o equipamento tático (alças, capuz, joelheiras, bolsos), mantendo o corpo
  [HM.pb,HM.legL,HM.legR].forEach(g=>g.traverse(o=>{if(!o.isMesh||o===p.trk||o===p.sid||o===p.blt)return;
    const h=hex(o),gear=[0x2e2d2b,0x3c424c,0x5c5f64,0x7c8086,0x2f6fbe];if(g===HM.pb)gear.push(0x222428);
    if(gear.includes(h))o.visible=false}));
  p.hod.visible=false;p.trk.material=p.sid.material=T.shirt;
  // braços: manga curta, sem braçadeira e sem luvas
  p.sleeves.forEach(o=>o.material=T.sleeve);
  [p.AR,p.AL].forEach(A=>{
    A.j.children.forEach(o=>{if(o.isMesh&&hex(o)===0x3c424c)o.visible=false});
    A.e.traverse(o=>{if(!o.isMesh)return;const h=hex(o);if(h===0x222428||h===0x2e2d2b)o.material=T.sk})});
  if(T.tat)p.AL.ar.material=T.tat;
  p.hd.material=T.sk;
  if(L.bald){p.hr.visible=false;p.locks.forEach(o=>o.visible=false)}
  p.brd.visible=!!L.beard;p.spc.forEach(o=>o.visible=!!L.specs);
}

const HM=buildHuman(),pb=HM.pb;pb.position.y=1.1;
const ph=HM.ph;ph.position.y=1.9;
const eyL=HM.eyL,eyR=HM.eyR;
const legL=HM.legL,legR=HM.legR;

legL.position.set(-.17,1,0);legR.position.set(.17,1,0);
const rifleG=new THREE.Group();
[[.14,.24,.36,0x6b4423,0,-.03,.38],[.16,.2,.6,0x2b2b2b,0,0,-.05],[.12,.22,.14,0x555555,0,-.2,-.05],[.1,.18,.1,0x2b2b2b,0,-.18,.2],[.07,.07,.5,0x444444,0,.02,-.55],[.1,.1,.1,0x111111,0,.02,-.82],[.06,.08,.25,0x111111,0,.14,-.05]].forEach(a=>{const m=box(a[0],a[1],a[2],a[3]);m.position.set(a[4],a[5],a[6]);rifleG.add(m)});
const mf=new THREE.Sprite(new THREE.SpriteMaterial({map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,225,110,.95)');gr.addColorStop(.6,'rgba(255,150,40,.45)');gr.addColorStop(1,'rgba(255,120,20,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);x.fillStyle='rgba(255,245,200,.95)';x.beginPath();x.moveTo(32,0);x.lineTo(37,27);x.lineTo(64,32);x.lineTo(37,37);x.lineTo(32,64);x.lineTo(27,37);x.lineTo(0,32);x.lineTo(27,27);x.closePath();x.fill();return new THREE.CanvasTexture(c)})(),blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));mf.scale.set(1.3,1.3,1);mf.position.set(0,.02,-.95);mf.visible=false;rifleG.add(mf);
rifleG.position.set(...WP[0]);
rifleG.children.forEach((m,i)=>{if(m!==mf)m.material=i===0?MW:(i>=4&&i<6?MS:MC)});
function mkW(parts){const g=new THREE.Group();parts.forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[0],a[1],a[2]),a[3]);m.position.set(a[4],a[5],a[6]);g.add(m)});g.position.set(...WP[0]);g.visible=false;P.add(g);return g}
const pistolG=mkW([[.1,.12,.5,MS,0,.04,-.2],[.1,.08,.4,MD,0,-.04,-.12],[.1,.26,.12,MW,0,-.2,0],[.04,.05,.05,MD,0,.12,0],[.06,.06,.1,MD,0,.04,-.5]]);
const shotG=mkW([[.14,.26,.4,MW,0,-.03,.4],[.15,.2,.4,MD,0,0,0],[.09,.09,1,MS,0,.04,-.6],[.07,.07,.8,MS,0,-.07,-.5],[.16,.14,.3,MW,0,-.07,-.55],[.1,.1,.08,MD,0,.04,-1.12]]);
const aR=HM.aR;aR.position.set(.5,1.22,-.05);
const aL=HM.aL;aL.position.set(-.43,1.2,0);
P.add(pb,ph,legL,legR,rifleG,aR,aL);S.add(P);

let yaw=0,pitch=.1,vy=0,wt=0,sx=0,sy=0,fire=false,jr=false,cd=0,spT=0,hit=0;
let st={hp:100,score:0,wave:1,kills:0,run:false};
const E=[],B=[],PT=[],K={};
let ch=0,crouch=false,relT=0,mfT=0,mfN=0,cur=0,shT=0,bnd=0,sh=0,nearC=null,nearL=null,chT=18,tm;
const W=[{n:'rifle',mag:30,a:30,r:90,rr:150,rate:.17,rl:1.6,pl:1,g:rifleG,own:1,mz:-.95},{n:'pistol',mag:12,a:12,r:36,rr:96,rate:.28,rl:1.1,pl:1,g:pistolG,own:0,mz:-.55},{n:'shotgun',mag:6,a:6,r:12,rr:30,rate:.85,rl:2.2,pl:6,g:shotG,own:0,mz:-1.15}];
const CH=[],BOTS=[];
[9,12,8].forEach((d,i)=>W[i].dmg=d);
W.forEach(w=>{w.b={mag:w.mag,rate:w.rate,rl:w.rl,dmg:w.dmg};w.rar=0});
const WB=W.map(w=>({n:w.n,mag:w.mag,rate:w.rate,rl:w.rl,pl:w.pl,dmg:w.dmg,mz:w.mz}));
const bub=new THREE.Mesh(new THREE.SphereGeometry(1.5,8,6),new THREE.MeshBasicMaterial({color:0x4aa3ff,transparent:true,opacity:.3,depthWrite:false}));bub.visible=false;S.add(bub);

function fr(){return{f:new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),r:new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw))}}
function aimT(f){const{r}=fr(),cp=Math.cos(pitch);return new THREE.Vector3(pos.x+r.x*.8+f.x*cp*30,pos.y+1.7-.5*ch+Math.sin(pitch)*30,pos.z+r.z*.8+f.z*cp*30)}
function chao(x,z,y){for(const h of HS){if(h.n<2)continue;const a=x-h.x,b=z-h.z;if(Math.abs(a)>6.8||Math.abs(b)>5.8)continue;if(a<-4.85&&b>=-3&&b<=2){const t=(2-b)/5*3.2;return y>=t-.7?t:0}return y>=2.6?3.2:0}return 0}
function push(p,rad){p.x=Math.max(-104,Math.min(104,p.x));p.z=Math.max(-104,Math.min(104,p.z));
for(const w of RC){const py=p.y||0;if(w.y0!==undefined&&(py>=w.h-.1||py<w.y0-1.6))continue;const cx=Math.max(w.x-w.hw,Math.min(p.x,w.x+w.hw)),cz=Math.max(w.z-w.hd,Math.min(p.z,w.z+w.hd)),dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);if(d<rad){if(d>.001){p.x=cx+dx/d*rad;p.z=cz+dz/d*rad}else p.x+=rad}}
for(const o of obs){const dx=p.x-o.x,dz=p.z-o.z,d=Math.hypot(dx,dz)||.01;if(d<o.r+rad){p.x=o.x+dx/d*(o.r+rad);p.z=o.z+dz/d*(o.r+rad)}}}

const bg=new THREE.BoxGeometry(.18,.18,.5),bm=new THREE.MeshBasicMaterial({color:0xffe14d});
const pg=new THREE.BoxGeometry(.25,.25,.25),pm=new THREE.MeshLambertMaterial({color:0x4caf50});
function shoot(w){const{f,r}=fr();const L=.35-w.mz;
const mz=new THREE.Vector3(pos.x+f.x*L+r.x*.16,pos.y+1.42-.45*ch,pos.z+f.z*L+r.z*.16);mf.visible=true;mfN=2;mf.material.rotation=Math.random()*1.5;mfl.position.copy(mz);mfl.intensity=2.2;if(segW(pos.x,pos.z,mz.x,mz.z,.1,1.3))return;
for(let k=0;k<w.pl;k++){const dir=aimT(f).sub(mz).normalize();
if(w.pl>1){dir.x+=(Math.random()-.5)*.22;dir.y+=(Math.random()-.5)*.14;dir.z+=(Math.random()-.5)*.22;dir.normalize()}
const m=tracer(false,w.pl>1);m.position.copy(mz);m.lookAt(mz.clone().add(dir));S.add(m);
B.push({m,v:dir.multiplyScalar(w.pl>1?32:40),t:w.pl>1?.55:1.5,o:null,dmg:w.dmg})}}
function spawn(){const a=Math.random()*6.283,m=new THREE.Group();
const b=box(.9,1.2,.5,0x4caf50);b.position.y=1;
const h=box(.7,.7,.7,0x2e7d32);h.position.y=1.95;
const a1=box(.25,.25,.9,0x4caf50);a1.position.set(-.6,1.3,-.5);const a2=a1.clone();a2.position.x=.6;
const l1=box(.3,.5,.3,0x1b5e20);l1.position.set(-.22,.25,0);const l2=l1.clone();l2.position.x=.22;
m.add(b,h,a1,a2,l1,l2);m.position.set(Math.cos(a)*28,0,Math.sin(a)*28);S.add(m);
E.push({m,hp:2+(st.wave/3|0),cd:0})}
function kill(j){const q=E[j].m.position;
for(let i=0;i<8;i++){const m=new THREE.Mesh(pg,pm);m.position.set(q.x,q.y+1,q.z);S.add(m);
PT.push({m,v:new THREE.Vector3((Math.random()-.5)*6,Math.random()*5+2,(Math.random()-.5)*6),t:.7})}
S.remove(E[j].m);E.splice(j,1);st.score+=10;st.kills++;mis('kill',cur);W.forEach(w=>{if(w.own)w.r=Math.min(w.rr,w.r+(w.n==='rifle'?6:w.n==='pistol'?3:1))});st.wave=1+(st.kills/8|0)}

function reset(){mis('partida');fechaPortas();BOTS.forEach(b=>{S.remove(b.m);if(b.bm)S.remove(b.bm)});BOTS.length=0;rmClr();setNight(Math.random()<.4);SV.matches++;svSave();E.length=0;B.forEach(b=>S.remove(b.m));B.length=0;
pos.set(0,0,0);yaw=0;pitch=.1;vy=0;spT=0;cd=0;ch=0;crouch=false;relT=0;$('crouch').classList.remove('on');run=false;stm=100;SPR=false;$('run').classList.remove('on');W[0].a=30;W[0].r=90;W[1].own=0;W[1].a=12;W[1].r=36;W[2].own=0;W[2].a=6;W[2].r=12;W.forEach(w=>{w.rar=0;applyRar(w)});bnd=0;sh=0;shT=0;selW(0);CH.forEach(c=>{S.remove(c.m);if(c.it)S.remove(c.it)});CH.length=0;LT.forEach(l=>S.remove(l.m));LT.length=0;HS.forEach(h=>mkChest(h.x,h.z));for(let i=0;i<(MODE==='duo'?22:15);i++)mkChest();chT=6;
st={hp:100,score:0,wave:1,kills:0,run:true};$('msg').style.display='none';$('win').style.display='none';$('ov').style.display='none';P.visible=true;P.scale.set(1,1,1);beam.visible=false;dT=0;mkBots()}
$('go').onclick=()=>reset();$('go2').onclick=()=>again('go2','ws');$('go3').onclick=()=>again('go3','os2');$('lb2').onclick=toLobby;$('lb3').onclick=toLobby;



//
const SB={},REV={},GN={rifle:.6,pistol:.8,shotgun:1};
function loadSnd(){for(const k in SND){SB[k]=[];SND[k].forEach(b=>{const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);AC.decodeAudioData(u.buffer,buf=>SB[k].push(buf),()=>{})})}
const n=Math.floor(AC.sampleRate*.5),ir=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)}
REV.c=AC.createConvolver();REV.c.buffer=ir;REV.c.connect(OUT)}
function playB(n,v){const L=SB[n],s=AC.createBufferSource();s.buffer=L[Math.floor(Math.random()*L.length)];s.playbackRate.value=.97+Math.random()*.06;
const g=AC.createGain();g.gain.value=v*GN[n]*(.92+Math.random()*.16);s.connect(g);
let d=g;if(v<.6){const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=900+v*9000;g.connect(f);d=f}
d.connect(OUT);const w=AC.createGain();w.gain.value=.12+(1-v)*.22;d.connect(w);w.connect(REV.c);s.start()}
let AC=null,NB=null,OUT=null;
function aud(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate,b=AC.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NB=b;const c=AC.createDynamicsCompressor();OUT=AC.createGain();OUT.gain.value=.55;OUT.connect(c);c.connect(AC.destination);loadSnd();applyCfg()}catch(e){AC=null}}if(AC&&AC.state==='suspended')AC.resume()}
function nz(t,dur,f0,f1,q,vol,type){const s=AC.createBufferSource();s.buffer=NB;const f=AC.createBiquadFilter();f.type=type||'lowpass';f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);f.Q.value=q||1;
const g=AC.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(OUT);s.start(t,Math.random()*.3);s.stop(t+dur+.05)}
function tn(t,dur,f0,f1,vol,type){const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(OUT);o.start(t);o.stop(t+dur+.05)}
function sfx(n,v){if(!AC||v<.04)return;if(SB[n]&&SB[n].length){playB(n,v);return}if(n==='rifle')return;const t=AC.currentTime;
if(n==='rifle'){nz(t,.09,6500,900,.8,.8*v,'lowpass');tn(t,.12,170,45,.9*v,'sine');nz(t,.22,1400,200,.5,.3*v,'lowpass')}
else if(n==='pistol'){nz(t,.06,8000,1800,1.2,.7*v,'bandpass');tn(t,.09,300,80,.7*v,'triangle');nz(t,.14,2600,400,.5,.22*v,'lowpass')}
else if(n==='shotgun'){nz(t,.35,4000,120,.7,1.1*v,'lowpass');tn(t,.32,120,30,1.1*v,'sine');nz(t,.6,1000,90,.4,.4*v,'lowpass');nz(t+.42,.04,3200,1200,4,.35*v,'bandpass');nz(t+.55,.05,2600,900,4,.35*v,'bandpass')}
else if(n==='bandage'){for(let i=0;i<4;i++)nz(t+i*.07,.06,3000+i*600,6000,.8,.3,'highpass');tn(t+.34,.18,660,880,.16,'sine');tn(t+.46,.22,880,1320,.14,'sine')}
else if(n==='shield'){tn(t,.55,200,900,.3,'sine');tn(t+.08,.4,420,1500,.14,'triangle');nz(t+.05,.5,3000,9000,1,.14,'highpass');tn(t+.5,.35,1100,1100,.08,'sine')}
else if(n==='tele'){tn(t,1.1,180,1800,.28,'sine');tn(t+.05,1,360,3200,.12,'triangle');nz(t,1.2,2000,9000,1.5,.16,'highpass');for(let i=0;i<5;i++)tn(t+.9+i*.06,.12,1400+i*350,2800+i*500,.07,'sine');tn(t+1.15,.35,900,120,.22,'sine')}}
(function(){let p=0;const f=$('lfill'),t=$('ltxt'),bar=$('lbar'),b=$('lgo');
const iv=setInterval(()=>{p=Math.min(100,p+Math.random()*9+3);f.style.width=p+'%';
if(p>=100){clearInterval(iv);setTimeout(()=>{bar.style.display='none';t.style.display='none';b.style.display='block'},300)}},130)})();
let MODE='solo',mmT=null,LB=false,run=false,stm=100,SPR=false;
const LS=new THREE.Scene();LS.add(new THREE.AmbientLight(0xffffff,.85));const ld=new THREE.DirectionalLight(0xffffff,.7);ld.position.set(2,4,4);LS.add(ld);const rm=new THREE.DirectionalLight(0x7fa8ff,.9);rm.position.set(-3,3,-4);LS.add(rm);const sh2=new THREE.Mesh(new THREE.CircleGeometry(.85,16),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35,depthWrite:false}));sh2.rotation.x=-Math.PI/2;sh2.position.y=.01;LS.add(sh2);
function clr(){P.visible=true;BOTS.forEach(b=>{S.remove(b.m);if(b.bm)S.remove(b.bm)});BOTS.length=0;B.forEach(b=>S.remove(b.m));B.length=0;CH.forEach(c=>{S.remove(c.m);if(c.it)S.remove(c.it)});CH.length=0;LT.forEach(l=>S.remove(l.m));LT.length=0;PT.forEach(p=>S.remove(p.m));PT.length=0;
pos.set(0,0,0);yaw=0;pitch=.1;vy=0;ch=0;crouch=false;relT=0;shT=0;mfT=0;$('crouch').classList.remove('on');run=false;stm=100;SPR=false;$('run').classList.remove('on');P.visible=true;P.scale.set(1,1,1);P.rotation.set(0,0,0);beam.visible=false;bub.visible=false;selW(0);lobReset();W.forEach((w,i)=>{w.g.rotation.set(0,0,0);w.g.position.set(...WP[i])});mf.visible=false}
function toLobby(){clr();rmClr();MMX=false;$('mmx').style.display='none';$('linfo').style.display='none';AIML=null;S.remove(P);LS.add(P);P.rotation.set(0,Math.PI-.5,0);C.fov=65;C.updateProjectionMatrix();st={hp:100,score:0,wave:1,kills:0,run:false};LB=true;document.body.classList.add('inlobby');['win','ov','act'].forEach(i=>$(i).style.display='none');$('lobby').style.display='block';$('tbj').onclick();selMode(MODE)}
function selMode(m){if(mmT)return;MODE=m;$('msolo').classList.toggle('on',m==='solo');$('mduo').classList.toggle('on',m==='duo');$('lst').textContent=m==='duo'?'Dupla: você e um bot, 20 jogadores':'Solo: 25 jogadores'}
function startMatch(){LS.remove(P);S.add(P);lobReset();LB=false;document.body.classList.remove('inlobby');$('lobby').style.display='none';$('lplay').textContent='JOGAR';$('lplay').classList.remove('cx');reset()}
$('msolo').onclick=()=>selMode('solo');$('mduo').onclick=()=>selMode('duo');
$('lplay').onclick=()=>{aud();if(mmT){clearInterval(mmT);mmT=null;$('lplay').textContent='JOGAR';$('lplay').classList.remove('cx');selMode(MODE);return}
const tot=MODE==='duo'?20:25,wait=4000+Math.random()*6000,t0=performance.now();$('lplay').textContent='CANCELAR';$('lplay').classList.add('cx');
mmT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/wait);$('lst').textContent='Procurando partida… '+Math.max(1,Math.floor(k*tot))+'/'+tot;if(k>=1){clearInterval(mmT);mmT=null;startMatch()}},200)};
$('lgo').onclick=()=>{aud();$('load').style.display='none';toLobby()};
const CFG=Object.assign({vol:1,sen:1,hs:1,ho:1,mm:1,cr:1,sh:1,fps:60,med:0},(()=>{try{return JSON.parse(localStorage.getItem('cubo_cfg'))||{}}catch(e){return{}}})());
function svCfg(){try{localStorage.setItem('cubo_cfg',JSON.stringify(CFG))}catch(e){}}
function applyCfg(){const r=document.documentElement.style;r.setProperty('--hs',CFG.hs);r.setProperty('--ho',CFG.ho);document.body.classList.toggle('nomm',!CFG.mm);document.body.classList.toggle('nocr',!CFG.cr);dl.castShadow=!!CFG.sh;if(OUT)OUT.gain.value=.55*CFG.vol}
function bindS(id,key){const e=$(id),v=$(id+'v');e.value=Math.round(CFG[key]*100);v.textContent=e.value+'%';e.addEventListener('input',()=>{CFG[key]=e.value/100;v.textContent=e.value+'%';applyCfg();svCfg()})}
[['cvol','vol'],['csen','sen'],['chs','hs'],['cho','ho']].forEach(a=>bindS(a[0],a[1]));
$('cvol').addEventListener('change',()=>{aud();sfx('pistol',1)});
function bindT(id,key,txt){const e=$(id),f=()=>{e.textContent=txt+': '+(CFG[key]?'LIGADO':'DESLIGADO');e.classList.toggle('on',!!CFG[key])};f();e.onclick=()=>{CFG[key]=CFG[key]?0:1;f();applyCfg();svCfg()}}
bindT('cmm','mm','Minimapa');bindT('ccr','cr','Mira');bindT('csh','sh','Sombras');
// limite de quadros: só muda a frequência do desenho, nunca os gráficos
function fpsBtns(){[30,60].forEach(v=>{const b=$('f'+v);if(b)b.classList.toggle('on',CFG.fps===v)})}
[30,60].forEach(v=>{if($('f'+v))$('f'+v).onclick=()=>{CFG.fps=v;fpsBtns();svCfg()}});fpsBtns();
const PN={tbj:'',tbe:'pst',tbl:'plj',tba:'par',tbk:'pco',tbc:'cfg'};
function lt(id){for(const k in PN){$(k).classList.toggle('on',k===id);if(PN[k])$(PN[k]).style.display=k===id?'flex':'none'}$('lmenu').style.display=id==='tbj'?'':'none';const cs=id==='tbk'||id==='tbl';CTD=id==='tbl'?3.32:3;CTY=id==='tbl'?.59:1.42;CTX=cs?.46*CTD*Math.tan(C.fov*Math.PI/360)*C.aspect:0;document.body.classList.toggle('cosm',cs);$('cn').textContent=SV.coins;if(id==='tbe')rStats();if(id==='tba')rArms();if(id==='tbk')cosDraw();shopOpen(id==='tbl')}
for(const k in PN)$(k).onclick=()=>lt(k);
$('cback').onclick=()=>$('tbj').onclick();
$('run').addEventListener('pointerdown',()=>{if(!st.run||st.dead)return;if(!run&&stm<10)return;if(!run&&crouch)tc();run=!run;$('run').classList.toggle('on',run)});
function shadowUpd(){const T=st.dead&&st.spec?st.spec.m.position:pos,x=Math.round(T.x/2)*2,z=Math.round(T.z/2)*2;dl.target.position.set(x,0,z);dl.position.set(x+14,30,z+9)}
const LA={k:'',t:0,d:1,nx:1.5,last:0};
var AN={run:0,air:0,aim:0,land:0,was:0};
function animPlayer(dt,l,rn){
  const k=r=>Math.min(1,dt*r),P2=HM.parts,air=pos.y-chao(pos.x,pos.z,pos.y)>.06?1:0,cw=W[cur];
  if(AN.was&&!air)AN.land=1;AN.was=air;AN.land=Math.max(0,AN.land-dt*5);
  AN.run+=((rn?1:0)-AN.run)*k(8);AN.air+=(air-AN.air)*k(14);
  AN.aim+=((!st.dead&&(fire||K.f||cd>-.5)?1:0)-AN.aim)*k(12);
  const mv=Math.min(1,l),g=mv*(1-AN.air),R=AN.run,c=Math.min(1,ch+Math.sin(AN.land*Math.PI)*.3),sn=Math.sin(wt),cs=Math.cos(wt);
  // direção real do movimento (frente/lado), troca de arma e giro da câmera
const A=AN,dx=pos.x-(A.px??pos.x),dz=pos.z-(A.pz??pos.z);A.px=pos.x;A.pz=pos.z;
const iv=dt>0&&Math.hypot(dx,dz)<1?1/(dt*7):0,vf=-(dx*Math.sin(yaw)+dz*Math.cos(yaw))*iv,vs=(dx*Math.cos(yaw)-dz*Math.sin(yaw))*iv;
A.vf=(A.vf||0)+(vf-(A.vf||0))*k(10);A.vs=(A.vs||0)+(vs-(A.vs||0))*k(10);
if(A.arma!==cur){A.arma=cur;A.troca=1}A.troca=Math.max(0,(A.troca||0)-dt*3.5);
const gy=Math.max(-1,Math.min(1,(yaw-(A.yaw??yaw))/Math.max(dt,.001)*.12));A.yaw=yaw;A.gy=(A.gy||0)+(gy-(A.gy||0))*k(9);
const re=A.vf<-.15?-1:1,ql=Math.max(-.8,Math.min(.8,Math.atan2(A.vs,Math.abs(A.vf)+.05)))*g*re,resp=Math.sin(performance.now()*.0018)*(1-g);
const amp=(.55+.4*R)*(1-.55*ch)*g,up=Math.max(-1,Math.min(1,vy/9))*.5+.5;
  const bob=Math.abs(cs)*(.04+.05*R)*g+Math.sin(performance.now()*.0022)*.008*(1-g),oy=bob-.45*c;
  [[legL,P2.L.k,1],[legR,P2.R.k,-1]].forEach(([leg,knee,d])=>{
    let h=sn*d*re*amp+1.1*c,n=-(Math.max(0,cs*d)*(.8+.8*R)*g+1.98*c);
    const jh=d>0?.25+.7*up:.1+.15*up,jn=d>0?-(.35+1.1*up):-(.3+.45*up);
    h+=(jh-h)*AN.air;n+=(jn-n)*AN.air;
    leg.rotation.order='YXZ';leg.rotation.set(h,-ql*(1-AN.air),0);knee.rotation.x=n;leg.position.y=1-.45*c;
  });
  const lean=-(.2*R*g+.22*ch+.05*g),tw=sn*.1*g*(1-AN.aim);
  const free=1-AN.aim,yb=STANCE+tw*.4,rx=lean+pitch*.15*AN.aim;
  pb.position.set(0,1.1+oy,0);pb.rotation.set(rx,yb,0);
  ph.position.set(0,1.9+oy,Math.sin(lean)*.6);ph.rotation.set(pitch*.55+resp*.02,-tw*.3+A.gy*.25,A.vs*.04);
  const kick=cd>0&&!st.dead&&relT<=0?Math.min(1,cd/cw.rate):0,wg=cw.g;
  // arma baixa e em diagonal fora da mira; sobe ao atirar
  wg.position.y+=oy+.09*AN.aim-.05*free-.04*R*free*g+pitch*.12*AN.aim;wg.position.z+=kick*.07+Math.sin(lean)*.5;
  wg.rotation.x+=kick*.06-(.2+.14*R*g)*free;wg.rotation.y+=(.18+sn*.06*g)*free;
  const tr=Math.sin(A.troca*Math.PI*.5);wg.position.y-=tr*.45;wg.position.x+=sn*.02*g*free-A.gy*.05;wg.rotation.x-=tr*.9-resp*.02;wg.rotation.z+=A.gy*.15+A.vs*.08;
if(relT>0){wg.rotation.z+=Math.sin(Math.min(1,relT/cw.rl)*Math.PI)*.6;wg.rotation.x+=.15}
const gl=GL[cur].slice();if(relT>0){const q=Math.abs(Math.sin(relT*7));gl[1]-=.2*q;gl[2]+=.16*q}
  holdArms(P2.arms,1.1+oy,rx,yb,wg.position.toArray(),[wg.rotation.x,wg.rotation.y,wg.rotation.z],GR[cur],gl);
}
function lobReset(){LA.k='';LA.nx=1.5;pb.scale.y=1;ph.position.y=1.9;ph.rotation.set(0,0,0);aR.position.y=1.22;aL.position.y=1.2;legL.rotation.set(0,0,0);legR.rotation.set(0,0,0);legL.position.y=legR.position.y=1;const q=HM.parts;q.L.k.rotation.x=q.R.k.rotation.x=0;pb.position.set(0,1.1,0);pb.rotation.set(0,0,0);ph.position.z=0;pb.rotation.y=STANCE;{const w=W[cur].g;w.position.set(...WP[cur]);w.rotation.set(-.2,.18,0);holdArms(q.arms,1.1,0,STANCE,w.position.toArray(),[-.2,.18,0],GR[cur],GL[cur])}AN.run=AN.air=AN.aim=AN.land=AN.was=0;pos.y=0}
function lobAnim(n){const dt=Math.min(.05,Math.max(0,(n-LA.last)/1000));LA.last=n;const tt=n/1000;
let hy=0,hx=0,by=0,lift=0,roll=0,tilt=0,hop=0;LA.nx-=dt;
if(!LA.k&&LA.nx<=0){const D={look:3.6,weapon:3.4,turn:3.6,hop:1.4,aim:2.8},ks=Object.keys(D);LA.k=ks[Math.floor(Math.random()*ks.length)];LA.t=0;LA.d=D[LA.k]}
if(LA.k){LA.t+=dt;const u=Math.min(1,LA.t/LA.d),b=Math.sin(Math.PI*u),s=Math.min(1,b*3);
if(LA.k==='look')hy=Math.sin(u*Math.PI*2)*.9*s;
else if(LA.k==='weapon'){const q=Math.min(1,b*2.4);hy=-.75*q;hx=-.4*q;lift=.1*q;tilt=.15*q;roll=.5*Math.sin(u*Math.PI*3)*q}
else if(LA.k==='turn'){by=.5*Math.sin(u*Math.PI*2)*s;hy=-by*.9}
else if(LA.k==='hop')hop=Math.abs(Math.sin(u*Math.PI*2))*.15;
else{tilt=.28*Math.min(1,b*2.5);hy=.2*Math.sin(u*Math.PI);hx=.08*b}
if(u>=1){LA.k='';LA.nx=1.2+Math.random()*2.2}}
const br=Math.sin(tt*2.2)*.012;
pb.scale.y=1+br;ph.position.y=1.9+br*1.5;ph.rotation.set(hx,hy,0);
P.rotation.y=Math.PI-.5+by;pos.y=hop;
legL.rotation.x=Math.sin(tt*.7)*.03;legR.rotation.x=-legL.rotation.x;
const wq=W[cur].g;wq.position.set(WP[cur][0],WP[cur][1]+lift+br,WP[cur][2]);wq.rotation.set(tilt-.2,.18,roll);pb.rotation.y=STANCE;holdArms(HM.parts.arms,1.1,0,STANCE,wq.position.toArray(),[tilt-.2,.18,roll],GR[cur],GL[cur])}
let MMX=false,rmT=null;
let CAMX=0,CTX=0,AIML=null,CAMD=3,CAMY=1.42,CTD=3,CTY=1.42,SHP=0,HIN=-1;
const RAR=[{n:'Comum',c:'#9aa0a6',h:0x9aa0a6,d:1,f:1,m:1,r:1},{n:'Rara',c:'#3ddc57',h:0x3ddc57,d:1.12,f:.94,m:1.1,r:.94},{n:'Épica',c:'#a855f7',h:0xa855f7,d:1.25,f:.88,m:1.2,r:.88},{n:'Mítica',c:'#ef4444',h:0xef4444,d:1.4,f:.82,m:1.3,r:.82},{n:'Lendária',c:'#fbbf24',h:0xfbbf24,d:1.6,f:.75,m:1.45,r:.75}],WN=['Fuzil','Pistola','Escopeta'],LN=['Pistola','Escopeta','Bandagem','Bolha de escudo','Fuzil'],LV=['0 0 32 12','0 0 32 12','0 0 12 12','0 0 12 12','0 0 32 12'];
function ICKf(){return[IC[1],IC[2],IC[3],IC[4],IC[0]]}
function applyRar(w){const q=RAR[w.rar];w.mag=Math.round(w.b.mag*q.m);w.rate=w.b.rate*q.f;w.rl=w.b.rl*q.r;w.dmg=w.b.dmg*q.d}
function rollR(k){if(k===2||k===3)return 0;const u=Math.random();return u<.45?0:u<.73?1:u<.89?2:u<.97?3:4}
function rollK(){const u=Math.random();return u<.2?0:u<.38?1:u<.58?4:u<.8?2:3}
function giveLoot(k,r){if(k===2||k===3){giveLootOld(k);return}mis('rar',r||0);
const wi=k===4?0:(k===0?1:2),w=W[wi],ad=wi===0?30:(wi===1?24:8);r=r||0;
if(!w.own){w.own=1;w.rar=r;applyRar(w);w.a=w.mag;w.r=wi===1?36:12;toast(RAR[r].n+': '+WN[wi])}
else if(r>w.rar){w.rar=r;applyRar(w);w.a=w.mag;w.r=Math.min(w.rr,w.r+ad);toast('Melhorou: '+WN[wi]+' '+RAR[r].n)}
else{w.r=Math.min(w.rr,w.r+ad);toast('Munição: '+WN[wi])}}
const SV=Object.assign({wins:0,deaths:0,kills:0,matches:0,winSolo:0,winDuo:0,coins:0,skin:0,shots:{}},(()=>{for(const k of['cubo_sv','cubo_sv_bkp'])try{const v=JSON.parse(localStorage.getItem(k));if(v){localStorage.setItem('cubo_sv_bkp',JSON.stringify(v));return v}}catch(e){}return{}})());
SV.shots=Object.assign({rifle:0,pistol:0,shotgun:0,sniper:0,grenade:0,snow:0,rocket:0},SV.shots);
function svSave(){try{localStorage.setItem('cubo_sv',JSON.stringify(SV))}catch(e){}}
addEventListener('pagehide',svSave);
function TX(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');fn(x,(a,b,cw,ch,col)=>{x.fillStyle=col;x.fillRect(a*4,b*4,cw*4,ch*4)});return c}
function armSet(L,s,sl,tr,sk,tat){const th=6,col=p=>p<s-1?sl:(p===s-1?tr:sk);
const lg=(h,bf)=>TX(h?L*4:th*4,h?th*4:L*4,(x,R)=>{for(let k=0;k<L;k++){const p=bf?k:L-1-k;for(let j=0;j<th;j++){let c=col(p);if(tat&&p>s+1&&p<L-2&&(p+j)%3===0)c='#4d4d52';if(h)R(k,j,1,1,c);else R(j,k,1,1,c)}}});
return[lg(1,1),lg(1,0),lg(0,0),lg(0,1),TX(24,24,(x,R)=>R(0,0,6,6,sl)),TX(24,24,(x,R)=>{R(0,0,6,6,sk);R(0,0,6,1,'#c98a63')})]}
function legSet(jn,jn2,sj){const sd=TX(36,84,(x,R)=>{R(0,0,9,21,jn);R(4,0,1,18,jn2);R(0,18,9,3,sj)});return[sd,sd,TX(36,36,(x,R)=>R(0,0,9,9,jn)),TX(36,36,(x,R)=>R(0,0,9,9,sj)),sd,sd]}
function skin1(){const k={sk:'#f2b28c',sh:'#d99a73',bd:'#a8a29a',rd:'#e41b1b',wh:'#fff',jn:'#1f3558',jn2:'#172945',sj:'#15151a'};
const hf=TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(2,11,2,4,k.bd);R(20,11,2,4,k.bd);R(4,14,16,1,k.bd);R(2,15,20,9,k.bd);R(5,7,5,1,'#6b5a4a');R(14,7,5,1,'#6b5a4a');R(6,9,4,2,'#fff');R(7,9,2,2,'#5a3a22');R(14,9,4,2,'#fff');R(15,9,2,2,'#5a3a22');R(11,11,2,4,k.sh);R(8,15,8,2,'#8a7d70');R(8,17,8,3,'#7a3a35');R(9,17,6,2,'#fff')});
const hb=TX(96,96,(x,R)=>R(0,0,24,24,k.sk)),ht=TX(96,96,(x,R)=>R(0,0,24,24,k.sk)),hd=TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(0,12,24,12,k.bd)});
const hs=m=>TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(10,9,4,5,k.sh);R(m?0:16,15,8,9,k.bd)});
const bf=TX(96,120,(x,R)=>{R(0,0,24,30,k.rd);for(let y=0;y<8;y++){R(4+y,y,2,1,k.wh);R(18-y,y,2,1,k.wh);if(y<6)R(6+y,y,12-2*y,1,k.sk)}R(0,2,4,1,k.wh);R(0,4,4,1,k.wh);R(20,2,4,1,k.wh);R(20,4,4,1,k.wh);R(15,10,6,6,k.wh);R(16,11,4,4,k.rd);R(17,12,2,2,k.wh)});
const bb=TX(96,120,(x,R)=>{R(0,0,24,30,k.rd);R(4,0,16,1,k.wh);R(0,2,4,1,k.wh);R(0,4,4,1,k.wh);R(20,2,4,1,k.wh);R(20,4,4,1,k.wh);R(8,8,2,11,k.wh);R(7,9,1,2,k.wh);R(12,8,6,11,k.wh);R(14,10,2,7,k.rd)});
const bs=TX(60,120,(x,R)=>{R(0,0,15,30,k.rd);R(0,2,15,1,k.wh);R(0,4,15,1,k.wh)}),bt=TX(96,60,(x,R)=>R(0,0,24,15,k.rd)),bm=TX(96,60,(x,R)=>R(0,0,24,15,k.jn));
return{ph:[hs(0),hs(1),ht,hd,hb,hf],pb:[bs,bs,bt,bm,bb,bf],lg:legSet(k.jn,k.jn2,k.sj),ar:armSet(18,8,k.rd,k.wh,k.sk,0),al:armSet(21,3,k.rd,k.wh,k.sk,1)}}
function skin2(){const k={sk:'#f5b58f',sh:'#dd9c78',hr:'#9a9a9a',hr2:'#7f7f7f',gl:'#8d8d92',bl:'#4fa3dc',kk:'#1a1a1d',wh:'#fff',jn:'#1f3558',jn2:'#172945',sj:'#1a1b3a'};
const hf=TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(0,0,24,5,k.hr);R(0,5,3,5,k.hr);R(21,5,3,5,k.hr);R(5,7,5,1,k.hr2);R(14,7,5,1,k.hr2);R(4,8,7,1,k.gl);R(4,12,7,1,k.gl);R(4,8,1,5,k.gl);R(10,8,1,5,k.gl);R(13,8,7,1,k.gl);R(13,12,7,1,k.gl);R(13,8,1,5,k.gl);R(19,8,1,5,k.gl);R(11,9,2,1,k.gl);R(6,9,3,3,'#fff');R(7,10,2,2,'#4a3a30');R(15,9,3,3,'#fff');R(16,10,2,2,'#4a3a30');R(11,12,2,3,k.sh);R(8,17,1,1,'#c4786f');R(9,18,6,1,'#c4786f');R(15,17,1,1,'#c4786f')});
const hb=TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(0,0,24,15,k.hr);R(0,13,2,2,k.sk);R(22,13,2,2,k.sk)}),ht=TX(96,96,(x,R)=>R(0,0,24,24,k.hr)),hd=TX(96,96,(x,R)=>R(0,0,24,24,k.sk));
const hs=m=>TX(96,96,(x,R)=>{R(0,0,24,24,k.sk);R(0,0,24,9,k.hr);R(m?16:0,9,8,6,k.hr);R(10,9,4,5,k.sh)});
const sp=(R,W,H)=>{for(let c=0;c<W;c++){const m=c%8;R(c,0,1,H,m<3?k.bl:(m===3||m===7?k.wh:k.kk))}};
const bf=TX(96,120,(x,R)=>{sp(R,24,30);for(let y=0;y<8;y++){R(4+y,y,2,1,k.wh);R(18-y,y,2,1,k.wh);if(y<6)R(6+y,y,12-2*y,1,k.sk)}R(15,10,5,5,k.kk);R(16,11,3,3,k.wh);R(17,12,1,1,k.bl)});
const bb=TX(96,120,(x,R)=>{sp(R,24,30);R(4,0,16,1,k.wh);R(7,7,4,13,k.kk);R(11,7,8,13,k.kk);R(8,8,2,11,k.wh);R(7,9,1,2,k.wh);R(12,8,6,11,k.wh);R(14,10,2,7,k.kk)});
const bs=TX(60,120,(x,R)=>sp(R,15,30)),bt=TX(96,60,(x,R)=>R(0,0,24,15,k.bl)),bm=TX(96,60,(x,R)=>R(0,0,24,15,k.jn));
return{ph:[hs(0),hs(1),ht,hd,hb,hf],pb:[bs,bs,bt,bm,bb,bf],lg:legSet(k.jn,k.jn2,k.sj),ar:armSet(18,6,k.kk,k.wh,k.sk,0),al:armSet(21,3,k.kk,k.wh,k.sk,0)}}
const SKC={};function SKA(i){return SKC[i]||(SKC[i]=i===1?skin1():skin2())}
let ICR=null;
// copia só o desenho (sem userData, que o clone() do Three tentaria converter em texto)
function copia(o){const n=o.isMesh?new THREE.Mesh(o.geometry,o.material):new THREE.Group();n.position.copy(o.position);n.quaternion.copy(o.quaternion);n.scale.copy(o.scale);n.visible=o.visible;o.children.forEach(f=>n.add(copia(f)));return n}
// ícone de qualquer item = o próprio modelo 3D em miniatura (vale para os próximos itens também)
function skinIcon(i){const c=document.createElement('canvas');c.width=144;c.height=168;
try{if(!ICR){ICR=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ICR.setSize(144,168,false)}
const cena=new THREE.Scene(),obj=new THREE.Group(),luz=new THREE.DirectionalLight(0xffffff,.65);luz.position.set(-2,3,-4);cena.add(new THREE.HemisphereLight(0xffffff,0x667088,.75),luz,obj);
if(SKM[i]&&SKM[i].wrap){const m=copia(W[0].g.children.find(o=>o!==mf));m.traverse(o=>{if(o.isMesh)o.material=matWrap()});m.rotation.x=.75;obj.add(m)}
else if(SKM[i]&&SKM[i].gorro){const g=copia(GORRO);g.visible=true;g.position.set(0,0,0);obj.add(g)}
else{const antes=GORRO.visible;gorroVis(false);applySkin(i);[HM.pb,HM.ph,HM.legL,HM.legR,HM.aR,HM.aL].forEach(p=>obj.add(copia(p)));applySkin(SHP&&!SKM[SHP].gorro&&!SKM[SHP].wrap?SHP:SV.skin);gorroVis(antes)}
obj.updateMatrixWorld(true);const cx=new THREE.Box3(),um=new THREE.Box3();
obj.traverseVisible(o=>{if(o.isMesh){o.geometry.computeBoundingBox();cx.union(um.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld))}});
const m=cx.getCenter(new THREE.Vector3()),t=cx.getSize(new THREE.Vector3()),r=Math.max(t.y/2,t.x/2*168/144)*1.08,cam=new THREE.OrthographicCamera(-r*144/168,r*144/168,r,-r,.1,50);
if(SKM[i]&&SKM[i].wrap)cam.position.set(m.x+6,m.y,m.z);else cam.position.set(m.x-2,m.y+(SKM[i]&&SKM[i].gorro?1.6:.6),m.z-6);cam.lookAt(m);ICR.render(cena,cam);c.getContext('2d').drawImage(ICR.domElement,0,0)}catch(e){console.warn('icone',e)}
return c}
const DEFM={};
function applySkinOld(i){const L=[['h',ph],['b',pb],['l',legL],['r',legR],['a',aR],['c',aL]];if(!DEFM.h)L.forEach(a=>DEFM[a[0]]=a[1].material);
if(!i){L.forEach(a=>a[1].material=DEFM[a[0]]);eyL.visible=eyR.visible=true;return}
const S=SKA(i),mm=cv=>cv.map(c=>{const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;return new THREE.MeshLambertMaterial({map:t})});
if(!S.mat)S.mat={h:mm(S.ph),b:mm(S.pb),l:mm(S.lg),a:mm(S.ar),c:mm(S.al)};
ph.material=S.mat.h;pb.material=S.mat.b;legL.material=legR.material=S.mat.l;aR.material=S.mat.a;aL.material=S.mat.c;eyL.visible=eyR.visible=false}
const SKM=[null,{n:'Baldasso',d:'Tua piscina tá cheia de ratos…',p:1000},{n:'Farid',d:'Eu não vou aguentar, eu não vou aguentar, eu não vou aguentar',p:1000},{n:'Gorro de Natal',d:'Dingle Bell, Dingle bell, Dingle Dingle Bell me apresento sou…',p:300,gorro:1},{n:'Envelopamento Natalino',d:'O Natal nunca foi tão explosivo, Boas festas',p:150,wrap:1}];
let SHB=false;
function showShop(k){const e=$('shi');if(!k){e.innerHTML=`<div id='shh'>Toque em um item para visualizar</div>`;return}const m=SKM[k];e.innerHTML=`<div id='shn'>${m.n}</div><div id='shd'>${m.d}</div>`}
function buildShop(){$('plj').innerHTML=`<div id='shi'></div><div id='shb'><div class='pt'>LOJA</div><div id='shg'></div></div>`;const gg=$('shg');for(let k=1;k<SKM.length;k++){const d=document.createElement('div');d.className='it';d.innerHTML=`<div class='sq'></div><div class='itn'>${SKM[k].n}</div><button class='buy'></button>`;d.firstChild.appendChild(skinIcon(k));d.firstChild.onclick=()=>pickSkin(k);d.querySelector('.buy').onclick=()=>comprar(k);gg.appendChild(d)}shopBtns()}
function pickSkin(k){SHP=k;const g=SKM[k].gorro,v=SKM[k].wrap;applySkin(g||v?SV.skin:k);gorroVis(g||SV.hat);aplicaWrap(v||SV.wrap);P.visible=true;sh2.visible=true;Array.from($('shg').children).forEach((d,j)=>d.firstChild.classList.toggle('sel',j===k-1));showShop(k)}
function shopOpen(on){if(on){if(!SHB){buildShop();SHB=true}SHP=0;applySkin(0);gorroVis(false);aplicaWrap(false);P.visible=false;sh2.visible=false;showShop(0);shopBtns();Array.from($('shg').children).forEach(d=>d.firstChild.classList.remove('sel'))}else{SHP=0;applySkin(SV.skin);gorroVis(SV.hat);aplicaWrap(SV.wrap);P.visible=true;sh2.visible=true}}
function segT(x0,z0,x1,z1,e,y){let best=1;for(const w of RC){if(y>(w.h||3.2)||y<(w.y0||0))continue;let t0=0,t1=1;const dx=x1-x0,dz=z1-z0;
for(const a of [[x0,dx,w.x,w.hw+e],[z0,dz,w.z,w.hd+e]]){const lo=a[2]-a[3],hi=a[2]+a[3];
if(Math.abs(a[1])<1e-9){if(a[0]<lo||a[0]>hi){t0=2;break}}
else{let u=(lo-a[0])/a[1],v=(hi-a[0])/a[1];if(u>v){const s=u;u=v;v=s}t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)break}}
if(t0<=t1&&t0<best&&t0>=0)best=t0}return best}
const _v=new THREE.Vector3();
function setHouse(i,on){const h=HS[i];h.roof.forEach(o=>o.visible=!on);h.walls.forEach(o=>{const m=o.material;m.transparent=on;m.opacity=on?.28:1;m.depthWrite=!on})}
function houseFade(){}
const HALO=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.4,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const BMt=[];
function beamMat(r){if(!BMt[r]){const c=document.createElement('canvas');c.width=4;c.height=64;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(255,255,255,.9)');x.fillStyle=gr;x.fillRect(0,0,4,64);BMt[r]=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),color:RAR[r].h,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})}return BMt[r]}
function addAura(o,r){const m=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,2.6,10,1,true),beamMat(r));m.position.y=.7;o.add(m);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:HALO,color:RAR[r].h,blending:THREE.AdditiveBlending,transparent:true,opacity:.8,depthWrite:false}));s.scale.set(2.4,2.4,1);s.position.y=-.5;o.add(s)}
function lootM(k,r){const o=new THREE.Group();let g;
if(k===4){g=new THREE.Group();[[.14,.24,.36,MW,0,-.03,.38],[.16,.2,.6,MC,0,0,-.05],[.12,.22,.14,MC,0,-.2,-.05],[.1,.18,.1,MC,0,-.18,.2],[.07,.07,.5,MS,0,.02,-.55],[.1,.1,.1,MD,0,.02,-.82],[.06,.08,.25,MS,0,.14,-.05]].forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[0],a[1],a[2]),a[3]);m.position.set(a[4],a[5],a[6]+.15);g.add(m)});g.scale.setScalar(1.2)}
else g=lootM0(k);o.add(g);if(k===0||k===1||k===4)addAura(o,r||0);return o}
const _d=new THREE.Vector3();
function showInfo(l){const e=$('linfo');if(!l){e.style.display='none';return}
const wp=l.k<2||l.k>=4,q=RAR[l.r||0],w=W[{0:1,1:2,4:0,5:3,6:4,7:5,8:6}[l.k]||0];
e.style.display='flex';e.style.borderColor=wp?q.c:'#fff';
e.innerHTML=`<svg viewBox='${LV[l.k]}' width='${wp?44:24}' height='${wp?17:24}' shape-rendering='crispEdges'>${ICKf()[l.k]}</svg><div style='display:flex;flex-direction:column;gap:1px'><b style='font-size:12px'>${LN[l.k]}</b>`+(wp?`<span style='color:${q.c};font-size:10px;font-weight:800'>${q.n}</span><span style='font-size:9px;opacity:.85'>Dano ${Math.round(w.b.dmg*q.d)}${w.pl>1?'×'+w.pl:''} · Pente ${Math.round(w.b.mag*q.m)}</span>`:`<span style='font-size:9px;opacity:.85'>${l.k===2?'Cura 35 de vida':'Escudo por 8 segundos'}</span>`)+`</div>`}
function aimInfo(){let best=null,bd=1.3;if(!st.dead&&st.run&&LT.length){C.getWorldDirection(_d);for(const l of LT){const vx=l.x-C.position.x,vy=.8-C.position.y,vz=l.z-C.position.z,t=vx*_d.x+vy*_d.y+vz*_d.z;if(t<1||t>26)continue;const pd=Math.hypot(vx-_d.x*t,vy-_d.y*t,vz-_d.z*t);if(pd<bd&&Math.hypot(l.x-pos.x,l.z-pos.z)<5.5){bd=pd;best=l}}}
if(best!==AIML){AIML=best;showInfo(best)}if(best){const v=_v.set(best.x,.9,best.z).project(C),sx=(v.x*.5+.5)*innerWidth,sy=(-v.y*.5+.5)*innerHeight,e=$('linfo'),w=e.offsetWidth||150,rt=sx+34+w<innerWidth;e.style.left=(rt?sx+34:sx-34)+'px';e.style.top=sy+'px';e.style.transform=rt?'translateY(-50%)':'translate(-100%,-50%)'}}
function rStats(){const wn={rifle:'Fuzil',pistol:'Pistola',shotgun:'Escopeta',sniper:'Precisão',grenade:'Granada',snow:'Lança-neve',rocket:'Foguetes'},ix={rifle:0,pistol:1,shotgun:2,sniper:3,grenade:4,snow:5,rocket:6},bw=Object.entries(SV.shots).sort((a,b)=>b[1]-a[1])[0],has=bw&&bw[1]>0;
const L=[['Partidas jogadas',SV.matches],['Vitórias',SV.wins],['Mortes',SV.deaths],['Eliminações',SV.kills],['Vitórias solo',SV.winSolo],['Vitórias dupla',SV.winDuo]];
$('sg').innerHTML=L.map(a=>`<div class='sc'><span>${a[0]}</span><b>${a[1]}</b></div>`).join('')+`<div class='sc' style='grid-column:span 2'><span>Arma mais usada</span><b>${has?`<svg viewBox='0 0 32 12' width='42' height='16' shape-rendering='crispEdges'>${ICW[ix[bw[0]]]||''}</svg>${wn[bw[0]]}`:'—'}</b></div>`}
function rArms(){const ic=W.map((w,i)=>ICW[i]||IC[i]);$('ag').innerHTML=W.map((w,i)=>`<div class='ac'><div class='ah'><svg viewBox='0 0 32 12' width='46' height='17' shape-rendering='crispEdges'>${ic[i]}</svg><b>${WN[i]}</b></div><div class='ar hd'><span></span><span>Dano</span><span>Tiros/s</span><span>Pente</span><span>Rec.</span></div>`+RAR.map(q=>`<div class='ar'><span style='color:${q.c};font-weight:800'>${q.n}</span><span>${Math.round(w.b.dmg*q.d)}${w.pl>1?'×'+w.pl:''}</span><span>${(1/(w.b.rate*q.f)).toFixed(1)}</span><span>${Math.round(w.b.mag*q.m)}</span><span>${(w.b.rl*q.r).toFixed(1)}s</span></div>`).join('')+`</div>`).join('')}
const TG=new THREE.BoxGeometry(.05,.05,1.7),TO=new THREE.BoxGeometry(.16,.16,2.1),TC=new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),
TY=new THREE.MeshBasicMaterial({color:0xffc440,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
TR=new THREE.MeshBasicMaterial({color:0xff7a30,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
function tracer(bot,pel){const g=new THREE.Group(),a=new THREE.Mesh(TG,TC),b=new THREE.Mesh(TO,bot?TR:TY);a.position.z=b.position.z=-1;g.add(a,b);g.userData.mx=pel?.6:1;if(pel)g.scale.x=g.scale.y=.6;g.scale.z=.25;return g}
const SG=new THREE.BoxGeometry(.1,.1,.1),SM=[0xffe27a,0xffffff,0xffb347].map(c=>new THREE.MeshBasicMaterial({color:c,fog:false}));
function sparks(x,y,z){const n=4+(Math.random()*2|0);for(let i=0;i<n;i++){const m=new THREE.Mesh(SG,SM[i%3]);m.position.set(x,y,z);S.add(m);PT.push({m,v:new THREE.Vector3((Math.random()-.5)*7,2+Math.random()*4,(Math.random()-.5)*7),t:.28,k:.28})}}
function skyTexN(){const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#02030c');gr.addColorStop(.42,'#0a1230');gr.addColorStop(.5,'#0b1233');gr.addColorStop(1,'#0b1233');x.fillStyle=gr;x.fillRect(0,0,512,256);
for(let i=0;i<260;i++){const px=Math.random()*512,py=Math.random()*118,b=Math.random();x.fillStyle='rgba(255,255,'+(220+Math.random()*35|0)+','+(.35+b*.65)+')';x.fillRect(px,py,b>.85?2:1,b>.85?2:1)}
return new THREE.CanvasTexture(c)}
function setNight(on){NIGHT=on;const fc=on?0x0b1233:0x8fd3ff;S.fog.color.setHex(fc);S.background.setHex(fc);sky.material.map=on?SKN:SKD;
amb.intensity=on?.2:.25;hemi.color.setHex(on?0x4a5a9a:0xbfe6ff);hemi.groundColor.setHex(on?0x232c48:0x5d7f4a);hemi.intensity=on?.45:.5;
dl.color.setHex(on?0x8fa8ff:0xfff0d0);dl.intensity=on?.5:.85;sun.material.color.setHex(on?0xdfe8ff:0xfff2a8);
cloudG.children.forEach(m=>m.material.color.setHex(on?0x445588:0xffffff));HL.forEach(s=>s.visible=on)}
const LL=[0,1,2].map(()=>{const l=new THREE.PointLight(0xffd890,0,22,2);S.add(l);return l});
function lampUpd(){if(!NIGHT){LL.forEach(l=>l.intensity=0);return}const T=st.dead&&st.spec?st.spec.m.position:pos,d=LP.map((p,i)=>[(p[0]-T.x)*(p[0]-T.x)+(p[2]-T.z)*(p[2]-T.z),i]).sort((a,b)=>a[0]-b[0]);
LL.forEach((l,i)=>{const p=LP[d[i][1]];l.position.set(p[0],p[1],p[2]);l.intensity=Math.max(0,1.6*(1-Math.sqrt(d[i][0])/45))})}
const HL=[];(function(){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,235,170,.9)');gr.addColorStop(.35,'rgba(255,210,120,.35)');gr.addColorStop(1,'rgba(255,200,100,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);const t=new THREE.CanvasTexture(c);
LP.forEach(p=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false})),big=p[1]>10;s.position.set(p[0],p[1],p[2]);s.scale.set(big?12:6,big?12:6,1);s.visible=false;S.add(s);HL.push(s)})})();
function rmClr(){if(rmT){clearInterval(rmT);rmT=null}['go2','go3'].forEach(i=>{$(i).textContent='JOGAR NOVAMENTE';$(i).classList.remove('cx')});$('ws').textContent='';$('os2').textContent=''}
function again(bid,sid){const b=$(bid),s=$(sid);if(rmT){rmClr();return}
const tot=MODE==='duo'?20:25,wait=4000+Math.random()*6000,t0=performance.now();b.textContent='CANCELAR';b.classList.add('cx');
rmT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/wait);s.textContent='Procurando partida… '+Math.max(1,Math.floor(k*tot))+'/'+tot;if(k>=1){reset()}},200)}
function kmsg(){const e=$('kmsg');e.style.opacity=1;clearTimeout(kmsg.t);kmsg.t=setTimeout(()=>{e.style.opacity=0},1300)}
function dropLoot(x,z,k,r){r=r===undefined?rollR(k):r;const m=lootM(k,r);m.position.set(x,.6,z);S.add(m);LT.push({m,k,r,x,z,t:0})}
function dropBot(t,q){const ks=[];if(t.has[2])ks.push(1);if(Math.random()<.45)ks.push(4);const r=Math.random();ks.push(r<.4?2:(r<.7?3:0));if(Math.random()<.5)ks.push(Math.random()<.5?2:3);
if(t.esp&&t.eq>0)ks.push(t.esp+2);ks.forEach((k,i)=>{const a=i/ks.length*6.283+Math.random(),x=q.x+Math.cos(a)*1.3,z=q.z+Math.sin(a)*1.3;dropLoot(x,z,k)})}
$('mm').addEventListener('pointerdown',e=>{e.stopPropagation();MMX=true;$('mmx').style.display='block'});
$('mmx').addEventListener('pointerdown',()=>{MMX=false;$('mmx').style.display='none'});
const mxg=$('mmx').getContext('2d');
function mmZonas(g,X,Z,k){g.fillStyle='#6ebb45';g.fillRect(X(PK.x0),Z(PK.z0),52*k,28*k);g.fillStyle='#cbb994';g.fillRect(X(-4),Z(86.5),52*k,3*k);g.fillRect(X(20.5),Z(74),3*k,28*k);
g.fillStyle='#d9c08a';g.beginPath();g.arc(X(LK.x),Z(LK.z),(LK.r+2.5)*k,0,7);g.fill();g.fillStyle='#2f9fd0';g.beginPath();g.arc(X(LK.x),Z(LK.z),LK.r*k,0,7);g.fill();g.fillStyle='#6b7079';g.fillRect(X(-56),Z(-90.5),102*k,5*k)}
function mmFull(){const N=420,k=N/210,X=x=>(x+105)*k,Z=z=>(z+105)*k;
mxg.fillStyle='#5faa3a';mxg.fillRect(0,0,N,N);mmZonas(mxg,X,Z,k);
mxg.fillStyle='#6b7079';mxg.fillRect(0,Z(-13.5),N,7*k);mxg.fillRect(X(-17.5),0,7*k,N);
mxg.fillStyle='#c97b63';for(const h of HS)mxg.fillRect(X(h.x-7),Z(h.z-6),14*k,12*k);
mxg.fillStyle='#9aa0a8';mxg.fillRect(X(-16.5),Z(-12.5),5*k,5*k);
mxg.fillStyle='#8a6a45';for(const w of RC)if(w.h===1.5)mxg.fillRect(X(w.x-w.hw),Z(w.z-w.hd),w.hw*2*k,w.hd*2*k);
mxg.fillStyle='#1f6b2c';for(const o of obs)mxg.fillRect(X(o.x)-2.5,Z(o.z)-2.5,5,5);
mxg.fillStyle='#ffd24a';for(const c of CH)if(!c.open)mxg.fillRect(X(c.m.position.x)-3.5,Z(c.m.position.z)-3.5,7,7);
mxg.fillStyle='#7b2fbf';for(const l of LT)mxg.fillRect(X(l.x)-3,Z(l.z)-3,6,6);
mxg.fillStyle='#d32f2f';for(const b of BOTS)if(!b.dead&&!b.tm)mxg.fillRect(X(b.m.position.x)-4,Z(b.m.position.z)-4,8,8);
if(!st.dead){const cx=X(pos.x),cz=Z(pos.z),fx=-Math.sin(yaw),fz=-Math.cos(yaw);mxg.fillStyle='#0b5fd6';mxg.strokeStyle='#fff';mxg.lineWidth=2;mxg.beginPath();mxg.moveTo(cx+fx*13,cz+fz*13);mxg.lineTo(cx-fz*8-fx*7,cz+fx*8-fz*7);mxg.lineTo(cx+fz*8-fx*7,cz-fx*8-fz*7);mxg.closePath();mxg.fill();mxg.stroke()}
mxg.fillStyle='#fff';mxg.font='bold 13px system-ui,sans-serif';mxg.fillText('Toque para fechar',8,N-8)}
applyCfg();
function lootM0(k){const g=new THREE.Group(),mk=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o)};
if(k===0){mk(.1,.12,.5,MS,0,.04,.05);mk(.1,.08,.4,MD,0,-.04,.13);mk(.1,.26,.12,MW,0,-.2,.25);mk(.04,.05,.05,MD,0,.12,.25);mk(.06,.06,.1,MD,0,.04,-.25);g.scale.setScalar(1.5)}
else if(k===1){mk(.14,.26,.4,MW,0,-.03,.68);mk(.15,.2,.4,MD,0,0,.28);mk(.09,.09,1,MS,0,.04,-.32);mk(.07,.07,.8,MS,0,-.07,-.22);mk(.16,.14,.3,MW,0,-.07,-.27);mk(.1,.1,.08,MD,0,.04,-.84);g.scale.setScalar(1.1)}
else if(k===2){const R=new THREE.MeshLambertMaterial({color:0xe53935});mk(.55,.34,.3,new THREE.MeshLambertMaterial({color:0xf5f5f5}),0,0,0);mk(.12,.26,.32,R,0,0,0);mk(.26,.12,.32,R,0,0,0)}
else{g.add(new THREE.Mesh(new THREE.SphereGeometry(.42,8,6),new THREE.MeshBasicMaterial({color:0x4aa3ff,transparent:true,opacity:.5,depthWrite:false})));mk(.2,.2,.2,new THREE.MeshBasicMaterial({color:0xffffff}),0,0,0)}
return g}
const NG=210,nav=new Uint8Array(NG*NG),gS=new Float32Array(NG*NG),pv=new Int32Array(NG*NG),cl2=new Uint8Array(NG*NG);
function navInit(){for(let i=0;i<NG;i++)for(let j=0;j<NG;j++){const x=i-104.5,z=j-104.5;let bl=0;
for(const w of RC)if(!(w.y0>1)&&Math.abs(x-w.x)<w.hw+.45&&Math.abs(z-w.z)<w.hd+.5){bl=1;break}
if(!bl)for(const o of obs)if(Math.hypot(x-o.x,z-o.z)<o.r+.5){bl=1;break}
nav[i*NG+j]=bl}}
const cc=v=>Math.max(0,Math.min(NG-1,Math.floor(v+105)));
function freeC(i,j){if(!nav[i*NG+j])return i*NG+j;for(let r=1;r<8;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const x=i+a,y=j+b;if(x>=0&&y>=0&&x<NG&&y<NG&&!nav[x*NG+y])return x*NG+y}return -1}
function findPath(x0,z0,x1,z1){const s=freeC(cc(x0),cc(z0)),g=freeC(cc(x1),cc(z1));if(s<0||g<0)return null;
if(s===g)return[[x1,z1]];
gS.fill(1e9);cl2.fill(0);gS[s]=0;pv[s]=-1;const gi=g/NG|0,gj=g%NG,H=[[0,s]];let n=0;
while(H.length&&n++<12000){const k=H.pop()[1];if(k===g)break;if(cl2[k])continue;cl2[k]=1;const i=k/NG|0,j=k%NG;
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){if(!a&&!b)continue;const x=i+a,y=j+b;if(x<0||y<0||x>=NG||y>=NG)continue;const m=x*NG+y;if(nav[m]||cl2[m])continue;
if(a&&b&&(nav[(i+a)*NG+j]||nav[i*NG+y]))continue;
const c=gS[k]+(a&&b?1.414:1);if(c<gS[m]){gS[m]=c;pv[m]=k;const f=c+Math.hypot(x-gi,y-gj);let lo=0,hi=H.length;while(lo<hi){const md=(lo+hi)>>1;if(H[md][0]>f)lo=md+1;else hi=md}H.splice(lo,0,[f,m])}}}
if(gS[g]>=1e9)return null;
const p=[];for(let k=g;k>=0;k=pv[k])p.push([(k/NG|0)-104.5,k%NG-104.5]);p.reverse();p.push([x1,z1]);return p}
function segB(x0,z0,x1,z1){if(segW(x0,z0,x1,z1,.5,1))return true;const dx=x1-x0,dz=z1-z0,l2=dx*dx+dz*dz||1;
for(const o of obs){const t=Math.max(0,Math.min(1,((o.x-x0)*dx+(o.z-z0)*dz)/l2));if(Math.hypot(x0+dx*t-o.x,z0+dz*t-o.z)<o.r+.55)return true}return false}
function steer(b,gx,gz,dt){const q=b.m.position;b.pt=(b.pt||0)-dt;
if(!segB(q.x,q.z,gx,gz)){b.path=null;return[gx,gz]}
if(!b.path||b.pt<=0||Math.hypot(gx-b.pg[0],gz-b.pg[1])>4){b.path=findPath(q.x,q.z,gx,gz);b.pi=1;b.pg=[gx,gz];b.pt=.7+Math.random()*.5}
if(!b.path)return[gx,gz];
while(b.pi<b.path.length-1&&Math.hypot(b.path[b.pi][0]-q.x,b.path[b.pi][1]-q.z)<1.1)b.pi++;
while(b.pi<b.path.length-1&&!segB(q.x,q.z,b.path[b.pi+1][0],b.path[b.pi+1][1]))b.pi++;
return b.path[Math.min(b.pi,b.path.length-1)]}
navInit();
function botDie(b,dt){b.da+=dt;const k=Math.min(1,b.da/1.2),q=b.m.position;
if(b.da<1.2){b.m.scale.set(1-k*.85,1+k*2.5,1-k*.85);if(Math.random()<.7){const m=new THREE.Mesh(pg,pmB);m.position.set(q.x+(Math.random()-.5)*.9,.3,q.z+(Math.random()-.5)*.9);S.add(m);PT.push({m,v:new THREE.Vector3(0,9+Math.random()*3,0),t:.9})}}
const s=b.da<1.2?1:Math.max(0,1-(b.da-1.2)/.4);b.bm.scale.set(s,1,s);b.bm.material.opacity=.3+.35*Math.abs(Math.sin(b.da*14))*s;
if(b.da>=1.6){S.remove(b.m);S.remove(b.bm);b.da=-1}}
function segW(x0,z0,x1,z1,e=.1,y=0){for(const w of RC){if(y>(w.h||3.2)||y<(w.y0||0))continue;let t0=0,t1=1;const dx=x1-x0,dz=z1-z0;
for(const a of [[x0,dx,w.x,w.hw+e],[z0,dz,w.z,w.hd+e]]){const lo=a[2]-a[3],hi=a[2]+a[3];
if(Math.abs(a[1])<1e-9){if(a[0]<lo||a[0]>hi){t0=2;break}}
else{let u=(lo-a[0])/a[1],v=(hi-a[0])/a[1];if(u>v){const s=u;u=v;v=s}t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)break}}
if(t0<=t1&&t0<=1)return true}return false}
function actDo(){if(nearD&&!nearL&&!nearC){if(st.run&&!st.dead){if(!nearD.ab)mis('porta');(nearD.ab?fechaPorta:abrePorta)(nearD)}nearD=null;return}if(nearL){giveLoot(nearL.k,nearL.r);S.remove(nearL.m);LT.splice(LT.indexOf(nearL),1);nearL=null}else if(nearC&&!nearC.open){openChest(nearC);mis('bau')}}
const mmg=$('mm').getContext('2d');
function mmDraw(){const N=100,R2=32,k=N/(R2*2),T=st.dead&&st.spec?st.spec.m.position:pos,X=x=>(x-T.x+R2)*k,Z=z=>(z-T.z+R2)*k;
mmg.fillStyle='#5faa3a';mmg.fillRect(0,0,N,N);mmZonas(mmg,X,Z,k);
mmg.fillStyle='#6b7079';mmg.fillRect(X(-105),Z(-13.5),210*k,7*k);mmg.fillRect(X(-17.5),Z(-105),7*k,210*k);mmg.fillStyle='#9aa0a8';mmg.fillRect(X(-16.5),Z(-12.5),5*k,5*k);
mmg.fillStyle='#c97b63';for(const h of HS)mmg.fillRect(X(h.x-7),Z(h.z-6),14*k,12*k);
mmg.fillStyle='#1f6b2c';for(const o of obs)mmg.fillRect(X(o.x)-1.5,Z(o.z)-1.5,3,3);
mmg.fillStyle='#ffd24a';for(const c of CH)if(!c.open)mmg.fillRect(X(c.m.position.x)-2,Z(c.m.position.z)-2,4,4);
mmg.fillStyle='#7b2fbf';for(const l of LT)mmg.fillRect(X(l.x)-1.5,Z(l.z)-1.5,3,3);
mmg.fillStyle='#d32f2f';for(const b of BOTS)if(!b.dead&&!b.tm)mmg.fillRect(X(b.m.position.x)-2,Z(b.m.position.z)-2,4,4);
if(!st.dead){const cx=X(pos.x),cz=Z(pos.z),fx=-Math.sin(yaw),fz=-Math.cos(yaw);mmg.fillStyle='#0b5fd6';mmg.beginPath();mmg.moveTo(cx+fx*6,cz+fz*6);mmg.lineTo(cx-fz*3.5-fx*3,cz+fx*3.5-fz*3);mmg.lineTo(cx+fz*3.5-fx*3,cz-fx*3.5-fz*3);mmg.closePath();mmg.fill()}}
const beam=new THREE.Mesh(new THREE.BoxGeometry(1.2,14,1.2),new THREE.MeshBasicMaterial({color:0x7fdcff,transparent:true,opacity:.55,depthWrite:false}));beam.visible=false;S.add(beam);
const pmB=new THREE.MeshBasicMaterial({color:0x9be8ff});let dT=0;
function specBot(){if(!st.spec||st.spec.dead)st.spec=BOTS.find(b=>!b.dead&&!b.tm)||BOTS.find(b=>!b.dead)||null;return st.spec}
function die(){st.dead=1;dT=0;sfx('tele',1);SV.deaths++;svSave();const al=BOTS.find(b=>!b.dead&&!b.tm);st.spec=al||st.by||null;$('ov').style.display='flex';
if(al){$('ob').textContent='VOCÊ FOI ELIMINADO';$('ot').textContent='Abates '+st.kills;$('os').textContent='Assistindo sua dupla';toast('Você foi eliminado. Sua dupla continua!')}else chkTeam()}
function chkTeam(){if(!st.dead||st.win||st.out)return;if(BOTS.some(x=>!x.dead&&!x.tm))return;st.out=1;st.spec=st.by&&!st.by.dead?st.by:null;st.place=new Set(BOTS.filter(x=>!x.dead).map(x=>x.tm)).size+1;$('ob').textContent=MODE==='duo'?'DUPLA ELIMINADA':'ELIMINADO';$('ot').textContent='Colocação #'+st.place+' de '+(MODE==='duo'?10:25)+' | Abates '+st.kills;$('os').textContent='Assistindo quem te eliminou';$('ov').style.display='flex'}
function deathAnim(dt){if(st.frz>0)st.frz-=dt;mfl.intensity*=Math.max(0,1-dt*25);
if(!st.dead){beam.visible=false;return}
dT+=dt;const k=Math.min(1,dT/1.2);
if(dT<1.2){P.scale.set(1-k*.85,1+k*2.5,1-k*.85);if(Math.random()<.7){const m=new THREE.Mesh(pg,pmB);m.position.set(pos.x+(Math.random()-.5)*.9,.3,pos.z+(Math.random()-.5)*.9);S.add(m);PT.push({m,v:new THREE.Vector3(0,9+Math.random()*3,0),t:.9})}}else P.visible=false;
beam.visible=dT<1.6;beam.position.set(pos.x,7,pos.z);const s=dT<1.2?1:Math.max(0,1-(dT-1.2)/.4);beam.scale.set(s,1,s);beam.material.opacity=.3+.35*Math.abs(Math.sin(dT*14))*s;
const sb=specBot();if(sb){let d=sb.m.rotation.y-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=d*Math.min(1,dt*3);pitch+=(.2-pitch)*Math.min(1,dt*3)}}
const bm2=new THREE.MeshBasicMaterial({color:0xff6a3d});
function mkBots(){const cols=[0xe53935,0xfb8c00,0xfdd835,0x8e24aa,0x00acc1,0xec407a,0x6d4c41,0x43a047,0x9e9e9e];
const duo=MODE==='duo',N=duo?19:24;for(let i=0;i<N;i++){const al=duo&&i===0,tmx=al?0:(duo?((i-1)>>1)+1:i+1),a=al?0:i/N*6.283+.3,m=new THREE.Group();
const BG=botGeos(al?0x8ec5ff:cols[(tmx-1)%cols.length]);const b=new THREE.Mesh(BG.body,BOTMAT);const h=new THREE.Group();
const l1=new THREE.Mesh(BG.legL,BOTMAT);l1.position.set(-.17,1,0);const l2=new THREE.Mesh(BG.legR,BOTMAT);l2.position.set(.17,1,0);
const gs=[[.12,.14,.9,MC],[.1,.12,.4,MS],[.12,.12,1.1,MD]].map((g,k)=>{const x=new THREE.Mesh(new THREE.BoxGeometry(g[0],g[1],g[2]),g[3]);x.position.set(.14,1.36,-.56);x.visible=k===0;m.add(x);return x});
const k1=new THREE.Mesh(BG.shinL,BOTMAT),k2=new THREE.Mesh(BG.shinR,BOTMAT);k1.position.y=k2.position.y=-.48;l1.add(k1);l2.add(k2);
const bb=new THREE.Mesh(bub.geometry,bub.material);bb.position.y=1.1;bb.visible=false;m.add(b,h,l1,l2,bb);if(al){const mk=new THREE.Mesh(new THREE.BoxGeometry(.25,.25,.25),new THREE.MeshBasicMaterial({color:0x7fdcff}));mk.position.y=2.7;mk.rotation.set(.6,.78,0);m.add(mk)}
m.position.set(al?3:Math.cos(a)*88,0,al?0:Math.sin(a)*88);push(m.position,.5);S.add(m);
BOTS.push({m,gs,bb,l1,l2,k1,k2,body:b,mv:0,hp:100,wi:0,has:[1,0,0],a:30,rl:0,cd:Math.random(),shT:0,tgt:null,ch:null,tt:0,wp:null,sd:Math.random()<.5?1:-1,wt:0,dead:0,tm:tmx})}}
function botOpen(c,b){c.open=1;c.t=0;const k=Math.random()*4|0;
if(k===1)b.has[2]=1;else if(k===0)b.hp=Math.min(100,b.hp+10);else if(k===2)b.hp=Math.min(100,b.hp+35);else b.shT=8;
if(!(b.esp&&b.eq>0)&&Math.random()<.35){b.esp=3+(Math.random()*4|0);b.eq=[4,2,6,2][b.esp-3]}
const it=new THREE.Mesh(new THREE.BoxGeometry(.45,.45,.45),new THREE.MeshBasicMaterial({color:[0xb0b5bd,0xa0642f,0xffffff,0x4aa3ff][k]}));it.position.set(c.m.position.x,1.3,c.m.position.z);S.add(it);c.it=it}
function botShoot(b,tp,w){const q=b.m.position,yw=b.m.rotation.y,mz=new THREE.Vector3(q.x-Math.sin(yw)*1.1,1.3,q.z-Math.cos(yw)*1.1);if(segW(q.x,q.z,mz.x,mz.z,.1,1.3))return;
for(let k=0;k<w.pl;k++){const dir=new THREE.Vector3(tp.x-mz.x,(tp.y||0)+1.1-mz.y,tp.z-mz.z).normalize();
const sp=w.pl>1?.2:.07;dir.x+=(Math.random()-.5)*sp;dir.y+=(Math.random()-.5)*sp*.6;dir.z+=(Math.random()-.5)*sp;dir.normalize();
const m=tracer(true,w.pl>1);m.position.copy(mz);m.lookAt(mz.clone().add(dir));S.add(m);
B.push({m,v:dir.multiplyScalar(w.pl>1?32:40),t:w.pl>1?.55:1.5,o:b,dmg:w.dmg})}}
function win(){if(st.win)return;st.win=1;mis('win',MODE==='duo'?1:0);SV.wins++;if(MODE==='duo')SV.winDuo++;else SV.winSolo++;svSave();st.frz=1.2;vy=9;sx=sy=0;$('ov').style.display='none';$('wk').textContent=(MODE==='duo'?'Dupla campeã | ':'')+'Abates: '+st.kills;$('win').style.display='flex'}
function killBot(t,by){t.dead=1;const q=t.m.position;q.y=0;if(!t.tm&&MODE==='duo')toast('Sua dupla foi eliminada');
for(let i=0;i<10;i++){const m=new THREE.Mesh(pg,pmB);m.position.set(q.x,q.y+1,q.z);S.add(m);PT.push({m,v:new THREE.Vector3((Math.random()-.5)*6,Math.random()*5+2,(Math.random()-.5)*6),t:.7})}
sfx('tele',Math.max(0,1-Math.hypot(q.x-pos.x,q.z-pos.z)/50));t.da=0;t.bm=new THREE.Mesh(beam.geometry,new THREE.MeshBasicMaterial({color:0x7fdcff,transparent:true,opacity:.55,depthWrite:false}));t.bm.position.set(q.x,7,q.z);S.add(t.bm);dropBot(t,q);
if(!by){kmsg();mis('kill',cur);SV.kills++;svSave();st.score+=10;st.kills++;W.forEach(w=>{if(w.own)w.r=Math.min(w.rr,w.r+(w.n==='rifle'?10:w.n==='pistol'?4:2))})}
if(!BOTS.some(x=>!x.dead&&x.tm)&&(!st.dead||BOTS.some(x=>!x.dead&&!x.tm)))win();else chkTeam()}
function hitB(b,p){
if(b.o&&b.o.tm&&st.run&&!st.dead&&Math.abs(p.x-pos.x)<.55&&Math.abs(p.z-pos.z)<.55&&p.y>pos.y&&p.y<pos.y+2.1){if(shT<=0){st.hp-=b.dmg;hit=.5;st.by=b.o}return true}
for(const t of BOTS){if(t.dead||t===b.o||t.tm===(b.o?b.o.tm:0))continue;const q=t.m.position;
if(Math.abs(p.x-q.x)<.55&&Math.abs(p.z-q.z)<.55&&p.y<2.2){if(t.shT<=0){t.hp-=b.dmg;if(t.hp<=0)killBot(t,b.o)}return true}}
return false}
var tiroBot=()=>{};
// decide o estilo de combate e procura itens novos no chão
function botPensa(b,dt,aim,dtp){const q=b.m.position;b.te=(b.te||0)-dt;
if(b.te<=0){b.te=.9+Math.random()*1.8;b.estilo=Math.random()*4|0;if(aim&&dtp<16&&Math.random()<.22)b.pulo=.55}
b.alvoL=null;if(b.esp&&b.eq>0)return;let md=14;for(const l of LT){if(l.k<5)continue;const d=Math.hypot(l.x-q.x,l.z-q.z);
if(d<1.3){b.esp=l.k-2;b.eq=[4,2,6,2][l.k-5];S.remove(l.m);LT.splice(LT.indexOf(l),1);return}if(d<md){md=d;b.alvoL=l}}}
function botsUpd(dt){for(const b of BOTS){if(b.dead){if(b.da>=0)botDie(b,dt);continue}const q=b.m.position;
b.shT-=dt;b.bb.visible=b.shT>0;b.cd-=dt;b.tt-=dt;b.blT-=dt;
if(b.rl>0){b.rl-=dt;if(b.rl<=0)b.a=WB[b.wi].mag}
if(b.tt<=0){b.tt=.5+Math.random()*.4;let best=null,bd=30;
const dp=Math.hypot(pos.x-q.x,pos.z-q.z);if(dp<bd&&!st.dead&&b.tm){best='p';bd=dp}
for(const x of BOTS){if(x.dead||x===b||x.tm===b.tm)continue;const d=Math.hypot(x.m.position.x-q.x,x.m.position.z-q.z);if(d<bd){bd=d;best=x}}
b.tgt=best;let bc=null,c2=99;for(const c of CH){if(c.open||(c===b.bl&&b.blT>0)||(!b.tm&&!st.dead&&Math.hypot(c.m.position.x-pos.x,c.m.position.z-pos.z)>22))continue;const d=Math.hypot(c.m.position.x-q.x,c.m.position.z-q.z);if(d<c2){c2=d;bc=c}}b.ch=bc}
if(b.ch&&b.ch.open)b.ch=null;
const tp=b.tgt==='p'?(st.dead?null:pos):(b.tgt&&!b.tgt.dead?b.tgt.m.position:null);
const dtp=tp?Math.hypot(tp.x-q.x,tp.z-q.z):99,cds=b.ch?Math.hypot(b.ch.m.position.x-q.x,b.ch.m.position.z-q.z):99;
let gx,gz,aim=null;
if(tp&&(dtp<8||cds>14)){aim=tp;const id=b.has[2]?5:11;
if(dtp>id+2){gx=tp.x;gz=tp.z}else if(dtp<id-2){gx=2*q.x-tp.x;gz=2*q.z-tp.z}else{gx=q.x-(tp.z-q.z)*b.sd;gz=q.z+(tp.x-q.x)*b.sd}}
else if(b.ch){gx=b.ch.m.position.x;gz=b.ch.m.position.z;if(cds<1.8)botOpen(b.ch,b)}
else if(!b.tm&&!st.dead){const dpp=Math.hypot(pos.x-q.x,pos.z-q.z);if(dpp>6){gx=pos.x;gz=pos.z}else{gx=q.x+.05;gz=q.z}}
else{b.wpT=(b.wpT||0)-dt;if(!b.wp||b.wpT<0||Math.hypot(b.wp.x-q.x,b.wp.z-q.z)<2.5){b.wp={x:(Math.random()-.5)*196,z:(Math.random()-.5)*196};b.wpT=9}gx=b.wp.x;gz=b.wp.z}
if(Math.random()<dt*.4)b.sd*=-1;
botPensa(b,dt,aim,dtp);
if(aim){const dx=(aim.x-q.x)/(dtp||1),dz=(aim.z-q.z)/(dtp||1);
if(b.hp<35){gx=q.x-dx*9+dz*4*b.sd;gz=q.z-dz*9-dx*4*b.sd}
else if(b.estilo===1){gx=q.x+dx*5+dz*3*Math.sin(b.wt*.35);gz=q.z+dz*5-dx*3*Math.sin(b.wt*.35)}
else if(b.estilo===2){gx=q.x+.02;gz=q.z}
else if(b.estilo===3){gx=q.x+dz*5*b.sd-dx*2;gz=q.z-dx*5*b.sd-dz*2}}
else if(b.alvoL){gx=b.alvoL.x;gz=b.alvoL.z}
const wp2=steer(b,gx,gz,dt);
let mx=wp2[0]-q.x,mz=wp2[1]-q.z,md=Math.hypot(mx,mz)||1;
if(b.esc>0){b.esc-=dt;mx=Math.cos(b.ea);mz=Math.sin(b.ea);md=1}
const vb=b.hp<35||b.estilo===1?5:b.estilo===2?0:4.2;
if(md>.3&&vb){const ox2=q.x,oz2=q.z;q.x+=mx/md*vb*dt;q.z+=mz/md*vb*dt;push(q,.45);
b.sk=Math.max(0,(b.sk||0)+(Math.hypot(q.x-ox2,q.z-oz2)<vb*dt*.35?dt:-2*dt));
if(b.sk>.7){b.sk=0;b.esc=.7;b.path=null;b.ea=Math.atan2(mz,mx)+(Math.random()<.5?1:-1)*(1.2+Math.random()*.8);b.ns=(b.ns||0)+1;if(b.ns>=2){b.ns=0;if(b.ch){b.bl=b.ch;b.blT=20;b.ch=null}b.wp=null}}}
const fx=(aim?aim.x:wp2[0])-q.x,fz=(aim?aim.z:wp2[1])-q.z;b.m.rotation.y=Math.atan2(-fx,-fz);
b.mv+=((md>.3&&vb?1:0)-b.mv)*Math.min(1,dt*8);b.wt+=dt*11*b.mv;const bs=Math.sin(b.wt),bc2=Math.cos(b.wt),bo=Math.abs(bc2)*.06*b.mv;
b.l1.rotation.x=bs*.75*b.mv;b.l2.rotation.x=-b.l1.rotation.x;b.k1.rotation.x=-Math.max(0,bc2)*1.2*b.mv;b.k2.rotation.x=-Math.max(0,-bc2)*1.2*b.mv;
b.body.rotation.x=-.09*b.mv;b.body.position.set(0,bo,.09*b.mv);b.l1.position.y=b.l2.position.y=1+bo*.4;
{const lado=md>.3&&vb?Math.sin(Math.atan2(-mx,-mz)-b.m.rotation.y)*b.mv:0;
b.l1.rotation.order=b.l2.rotation.order='YXZ';b.l1.rotation.y=b.l2.rotation.y=Math.max(-.6,Math.min(.6,lado*.6));
q.y=b.pulo>0?Math.max(0,Math.sin((1-(b.pulo-=dt)/.55)*Math.PI))*.6:0}
const bk=aim&&b.cd>0?Math.min(1,b.cd*3):0;b.gs[b.wi].position.set(.14,1.36+bo,-.56+bk*.08);
if(aim){let nw=b.has[2]&&dtp<10?2:0;if(b.esp&&b.eq>0&&(b.esp===3?dtp>11:dtp>6&&dtp<19))nw=b.esp;if(nw!==b.wi){b.wi=nw;b.a=WB[nw].mag;b.rl=0;b.gs.forEach((g,i)=>g.visible=i===nw)}
const w=WB[b.wi];if(b.rl<=0&&b.cd<=0&&dtp<(nw===2?11:nw===3?34:24)&&!segW(q.x,q.z,aim.x,aim.z,.1,1.3)){if(b.wi>2){tiroBot(b,aim,w,b.wi);b.eq--}else botShoot(b,aim,w);sfx(w.n,Math.max(0,1-Math.hypot(q.x-pos.x,q.z-pos.z)/45)*.8);b.cd=w.rate*(b.wi>2?2.4:1.8)+Math.random()*.25;b.a--;if(b.a<=0)b.rl=w.rl}}}}
function startReload(){const w=W[cur];if(st.run&&relT<=0&&w.a<w.mag&&w.r>0)relT=w.rl}
function selW(i){cur=i;relT=0;W.forEach((w,j)=>w.g.visible=j===i);W[i].g.add(mf);mf.position.set(0,.02,W[i].mz)}
function toast(t){const e=$('toast');e.textContent=t;e.style.opacity=1;clearTimeout(tm);tm=setTimeout(()=>e.style.opacity=0,1600)}
function useSlot(i){if(!st.run||st.dead)return;const k=MAPA[i];
if(typeof k==='number'){if(W[k]&&W[k].own&&k!==cur)selW(k)}
else if(k==='b'){if(bnd>0&&st.hp<100){bnd--;st.hp=Math.min(100,st.hp+35);toast('Bandagem usada');sfx('bandage',1)}}
else if(k==='s'){if(sh>0&&shT<=0){sh--;shT=8;toast('Escudo ativo');sfx('shield',1)}}}
function mkChest(x0,z0){let x=x0,z=z0,ok=x0!==undefined;if(!ok)do{x=(Math.random()-.5)*196;z=(Math.random()-.5)*196;ok=Math.hypot(x-pos.x,z-pos.z)>6&&obs.every(o=>Math.hypot(x-o.x,z-o.z)>o.r+1.6)&&RC.every(w=>Math.abs(x-w.x)>w.hw+1.2||Math.abs(z-w.z)>w.hd+1.2)}while(!ok);
const m=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(1.2,.7,.8),MW);b.position.y=.35;
const lid=new THREE.Group();lid.position.set(0,.7,-.4);
const lm=new THREE.Mesh(new THREE.BoxGeometry(1.2,.35,.8),MT);lm.position.set(0,.175,.4);
const cl=new THREE.Mesh(new THREE.BoxGeometry(.2,.3,.1),MY);cl.position.set(0,0,.8);
lid.add(lm,cl);m.add(b,lid);m.position.set(x,0,z);m.rotation.y=Math.random()*6.28;S.add(m);CH.push({m,lid,open:0,t:0,it:null})}
const LC=[0xb0b5bd,0xa0642f,0xffffff,0x4aa3ff],LT=[];
function openChest(c){c.open=1;c.t=0;const k=rollK(),r=rollR(k),m=lootM(k,r),a=c.m.rotation.y;
const x=c.m.position.x+Math.sin(a)*1.3,z=c.m.position.z+Math.cos(a)*1.3;m.position.set(x,.5,z);S.add(m);LT.push({m,k,r,x,z,t:0})}
function giveLootOld(k){
if(k===0){const w=W[1];if(w.own)w.r=Math.min(w.rr,w.r+24);else{w.own=1;w.a=12;w.r=36}toast('Baú: Pistola')}
else if(k===1){const w=W[2];if(w.own)w.r=Math.min(w.rr,w.r+8);else{w.own=1;w.a=6;w.r=12}toast('Baú: Escopeta')}
else if(k===2){bnd=Math.min(9,bnd+1);toast('Baú: Bandagem')}
else{sh=Math.min(9,sh+1);toast('Baú: Bolha de escudo')}
}
const IC=[$('ri').innerHTML,
`<rect x='6' y='2' width='17' height='4' fill='#b0b5bd'/><rect x='6' y='2' width='17' height='1' fill='#d5d9df'/><rect x='8' y='6' width='4' height='6' fill='#a0642f'/><rect x='12' y='6' width='4' height='1' fill='#8a8f98'/><rect x='23' y='3' width='2' height='2' fill='#5a5f67'/>`,
`<rect x='0' y='4' width='7' height='5' fill='#a0642f'/><rect x='7' y='4' width='8' height='3' fill='#8a8f98'/><rect x='15' y='3' width='15' height='2' fill='#b0b5bd'/><rect x='15' y='6' width='13' height='2' fill='#8a8f98'/><rect x='17' y='6' width='6' height='3' fill='#c78a4a'/><rect x='30' y='3' width='2' height='2' fill='#5a5f67'/>`,
`<rect x='1' y='3' width='10' height='6' fill='#f2f2f2'/><rect x='5' y='4' width='2' height='4' fill='#e53935'/><rect x='4' y='5' width='4' height='2' fill='#e53935'/>`,
`<circle cx='6' cy='6' r='5' fill='#4aa3ff' fill-opacity='.5' stroke='#bfe3ff' stroke-width='1'/><rect x='3' y='3' width='2' height='2' fill='#fff'/>`,null];
const MAPA=[];
const SL=[];for(let i=0;i<6;i++){const d=document.createElement('div');d.className='sl';
d.addEventListener('pointerdown',e=>{e.stopPropagation();useSlot(i)});$('slots').appendChild(d);SL.push(d)}
const tem=i=>{const k=MAPA[i];return k==='b'?bnd>0:k==='s'?sh>0:!!(W[k]&&W[k].own)};
const temItem=k=>k==='b'?bnd>0:k==='s'?sh>0:!!(W[k]&&W[k].own);
function syncInv(){for(let i=0;i<6;i++)if(MAPA[i]!==undefined&&!temItem(MAPA[i]))MAPA[i]=undefined;
[0,1,2,3,4,5,6,'b','s'].forEach(k=>{if(temItem(k)&&!MAPA.includes(k))for(let i=0;i<6;i++)if(MAPA[i]===undefined){MAPA[i]=k;break}})}
function updSlots(){syncInv();SL.forEach((d,i)=>{const k=MAPA[i],ic=k===undefined?'':k==='b'?IC[3]:k==='s'?IC[4]:ICW[k]||IC[k]||'';
if(d.dataset.k!==String(k)){d.dataset.k=String(k);d.innerHTML=`<svg viewBox='${typeof k==='string'?'0 0 12 12':'0 0 32 12'}'>${ic}</svg><i></i>`}
const o=tem(i),arma=typeof k==='number';d.classList.toggle('own',o);d.classList.toggle('sel',k===cur);const n=d.querySelector('i');if(n)n.textContent=k==='b'?bnd||'':k==='s'?sh||'':k===4&&o?W[4].a+W[4].r:'';d.style.borderColor=arma&&o?RAR[W[k].rar].c:''})}

function upd(dt){
const{f,r}=fr();
let ix=sx+(K.d?1:0)-(K.a?1:0),iy=sy+(K.w?1:0)-(K.s?1:0);if(st.dead||st.frz>0)ix=iy=0;
const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
const rn=run&&!crouch&&l>.1&&stm>0&&!st.dead;stm=Math.max(0,Math.min(100,stm+(rn?-22:16)*dt));if(run&&stm<=0){run=false;$('run').classList.remove('on')}SPR=rn;const spd=7*(1-.45*ch)*(rn?1.5:1);pos.x+=(r.x*ix+f.x*iy)*spd*dt;pos.z+=(r.z*ix+f.z*iy)*spd*dt;push(pos,.5);
const piso=chao(pos.x,pos.z,pos.y);if((jr||K[' '])&&pos.y<=piso+.02&&!crouch&&!st.dead)vy=9;jr=false;
vy-=25*dt;pos.y+=vy*dt;{const f=chao(pos.x,pos.z,pos.y);if(pos.y<f||(vy<=0&&pos.y-f<.4)){pos.y=f;vy=0}}
wt+=dt*12*Math.min(1,l)*(rn?1.5:1);
P.rotation.y=yaw;ch+=((crouch?1:0)-ch)*Math.min(1,dt*12);const cw=W[cur],pr=relT>0?1-relT/cw.rl:0,bp=Math.sin(pr*Math.PI),wg2=cw.g;
wg2.rotation.set(pitch*.6,0,0);wg2.position.set(...WP[cur]);
if(relT>0){if(cw.n==='rifle')wg2.rotation.x-=bp*.8;else if(cw.n==='pistol'){wg2.rotation.z=bp*1.2;wg2.rotation.x+=bp*.3}else{wg2.rotation.x+=bp*.7;wg2.position.z+=Math.sin(pr*Math.PI*6)*.1}}
animPlayer(dt,l,rn);
shT-=dt;bub.visible=shT>0&&(shT>1.5||Math.sin(shT*20)>0);bub.position.set(pos.x,pos.y+1.1,pos.z);deathAnim(dt);if(mfN>0){mfN--;if(mfN<=0)mf.visible=false}
cd-=dt;
if(relT>0){relT-=dt;if(relT<=0){const w=W[cur],n=Math.min(w.mag-w.a,w.r);w.a+=n;w.r-=n}}
else if((fire||K.f)&&cd<=0&&!st.dead){const w=W[cur];if(w.a>0){shoot(w);sfx(w.n==='sniper'||w.n==='rocket'?'shotgun':w.n,1);SV.shots[w.n]++;w.a--;cd=w.rate;if(w.a===0)startReload()}else startReload()}
let nc=null;for(const c of CH){const q=c.m.position;if(!st.dead&&!c.open&&Math.hypot(pos.x-q.x,pos.z-q.z)<2.4)nc=c;
if(c.open){c.t+=dt;c.lid.rotation.x=-Math.min(1.2,c.t*4);if(c.it){c.it.position.y=1.3+Math.min(c.t,1)*.9;c.it.rotation.y+=dt*4;if(c.t>1.3){S.remove(c.it);c.it=null}}if(c.t>3){S.remove(c.m);c.dead=1}}}
for(let i=CH.length-1;i>=0;i--)if(CH[i].dead)CH.splice(i,1);
let nl=null,nd=2.4;for(const l of LT){l.t+=dt;l.m.position.y=.6+Math.sin(l.t*3)*.1;l.m.rotation.y+=dt*3;const d=Math.hypot(pos.x-l.x,pos.z-l.z);if(!st.dead&&d<nd){nd=d;nl=l}if(l.t>90)l.gone=1}
for(let i=LT.length-1;i>=0;i--)if(LT[i].gone){S.remove(LT[i].m);LT.splice(i,1)}
nearL=nl;nearC=nl?null:nc;updPortas(dt);if(nl||nc)nearD=null;$('act').textContent=nl?'PEGAR':nearD&&!nc&&nearD.ab?'FECHAR':'ABRIR';$('act').style.display=(nl||nc||nearD)?'flex':'none';
chT-=dt;if(chT<=0&&CH.length<(MODE==='duo'?48:40)){mkChest();chT=6}
botsUpd(dt);
for(let i=B.length-1;i>=0;i--){const b=B[i],p=b.m.position,ox=p.x,oz=p.z;p.addScaledVector(b.v,dt);b.t-=dt;const mxl=b.m.userData.mx||1;if(b.m.scale.z<mxl)b.m.scale.z=Math.min(mxl,b.m.scale.z+dt*16);
let dead=b.t<=0||p.y<0;
for(const o of obs)if(p.y<4.5&&Math.hypot(p.x-o.x,p.z-o.z)<1.1)dead=true;
if(segW(ox,oz,p.x,p.z,.1,p.y))dead=true;
if(!dead)dead=hitB(b,p);
if(dead){if(b.t>0)sparks((ox+p.x)/2,Math.max(.1,p.y),(oz+p.z)/2);S.remove(b.m);B.splice(i,1)}}
for(const e of E){const q=e.m.position,dx=pos.x-q.x,dz=pos.z-q.z,d=Math.hypot(dx,dz)||1,sp=Math.min(5,2.2+st.wave*.25);
if(d>1){q.x+=dx/d*sp*dt;q.z+=dz/d*sp*dt;push(q,.45)}
e.m.rotation.y=Math.atan2(-dx,-dz);e.cd-=dt;
if(d<1.2&&pos.y<1.5&&e.cd<=0){if(shT<=0){st.hp-=10;hit=.5}e.cd=.7}}
for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.v.y-=15*dt;p.m.position.addScaledVector(p.v,dt);p.t-=dt;if(p.k)p.m.scale.setScalar(Math.max(.05,p.t/p.k));
if(p.t<=0||p.m.position.y<0){S.remove(p.m);PT.splice(i,1)}}
if(st.hp<=0&&!st.dead&&!st.win)die();
const cw2=W[cur];$('am').textContent=relT>0?'Recarregando':(cw2.a===0&&cw2.r===0?'Sem munição':cw2.a+' / '+cw2.r);$('am').style.color=cw2.a<=Math.ceil(cw2.mag/6)?'#ff6b6b':'#fff';updSlots();$('runb').style.width=stm+'%';
$('hp').style.width=Math.max(0,st.hp)+'%';
$('sc').textContent='Vivos '+((st.dead?0:1)+BOTS.filter(b=>!b.dead).length)+' | Abates '+st.kills}

var treme=0;
function cam(){const{f,r}=fr();
const cp=Math.cos(pitch),sp=Math.sin(pitch),T=st.dead&&specBot()?st.spec.m.position:pos;
{const casa=HS.find(h=>Math.abs(T.x-h.x)<6.8&&Math.abs(T.z-h.z)<5.8),agora=performance.now(),dc=Math.min(.05,(agora-camT)/1000),dist=camD+=((casa?2.4:3.8)-camD)*Math.min(1,(camT=agora,dc)*7),om=camO+=((casa?.45:.8)-camO)*Math.min(1,dc*7),hx=T.x,hz=T.z,hy=T.y+1.7-.5*ch,dx=T.x+r.x*om-f.x*cp*dist,dz=T.z+r.z*om-f.z*cp*dist;let dy=Math.max(T.y+.5,hy-sp*dist);if(casa)dy=Math.min(dy,T.y<1.6?2.9:casa.n*3.2-.25);
let k=segT(hx,hz,dx,dz,.22,hy);k=k<1?Math.max(0,k*.94):1;k=camK=k<camK?k:camK+(k-camK)*Math.min(1,dc*5);C.position.set(hx+(dx-hx)*k,hy+(dy-hy)*k,hz+(dz-hz)*k);if(treme>.005){C.position.x+=(Math.random()-.5)*treme;C.position.y+=(Math.random()-.5)*treme;treme*=.86}if(!st.dead)P.visible=Math.hypot(C.position.x-hx,C.position.z-hz)>.7}
C.lookAt(T.x+r.x*.8+f.x*cp*30,T.y+1.7-.5*ch+sp*30,T.z+r.z*.8+f.z*cp*30)}

let last=performance.now();
let prox=0;
var sombraPar=false;
function loop(n){requestAnimationFrame(loop);
const passo=1000/(CFG.fps===30?30:60);if(n<prox-3)return;prox+=passo;if(prox<n)prox=n+passo;
const t0=performance.now(),intervalo=n-last;
const dt=Math.min(.05,(n-last)/1000);last=n;
if(st.run){giro(dt);upd(dt)}else pyaw=ppit=0;
hit=Math.max(0,hit-dt*2);$('hurt').style.opacity=hit;
if(LB){const kk=Math.min(1,dt*6);CAMX+=(CTX-CAMX)*kk;CAMY+=(CTY-CAMY)*kk;CAMD+=(CTD-CAMD)*kk;C.position.set(CAMX,CAMY,CAMD);C.lookAt(CAMX,CAMY,0);lobAnim(n)}else{cam();const tf=document.body.classList.contains('mirando')?26:SPR?72:65;if(Math.abs(C.fov-tf)>.05){C.fov+=(tf-C.fov)*Math.min(1,dt*6);C.updateProjectionMatrix()}sky.position.copy(C.position);cloudG.rotation.y+=dt*.004;shadowUpd();lampUpd();aimInfo();houseFade()}const t1=performance.now();R.shadowMap.autoUpdate=false;sombraPar=!sombraPar;R.shadowMap.needsUpdate=LB||CFG.fps===30||sombraPar;R.info.autoReset=false;R.info.reset();R.render(LB?LS:S,C);const t2=performance.now();mmDraw();medir(intervalo,t1-t0,t2-t1,performance.now()-t2);if(MMX)mmFull()}
requestAnimationFrame(loop);

// controles de toque
const stick=$('stick'),knob=$('knob');let sid=null;
function sm(e){const b=stick.getBoundingClientRect();let dx=e.clientX-(b.left+48),dy=e.clientY-(b.top+48);
const d=Math.hypot(dx,dy);if(d>40){dx=dx/d*40;dy=dy/d*40}
knob.style.transform='translate('+dx+'px,'+dy+'px)';sx=dx/40;sy=-dy/40}
stick.addEventListener('pointerdown',e=>{sid=e.pointerId;stick.setPointerCapture(sid);sm(e)});
stick.addEventListener('pointermove',e=>{if(e.pointerId===sid)sm(e)});
const se=e=>{if(e.pointerId===sid){sid=null;sx=sy=0;knob.style.transform=''}};
stick.addEventListener('pointerup',se);stick.addEventListener('pointercancel',se);
let pyaw=0,ppit=0,camK=1,camD=3.8,camO=.8,camT=0;
function giro(dt){const k=1-Math.exp(-dt*28),a=pyaw*k,b=ppit*k;pyaw-=a;ppit-=b;yaw+=a;pitch=Math.max(-.7,Math.min(.3,pitch+b));if(st.dead)pyaw=ppit=0}
const lk=$('look');let lid=null,lx=0,ly=0;
lk.addEventListener('pointerdown',e=>{lid=e.pointerId;lk.setPointerCapture(lid);lx=e.clientX;ly=e.clientY});
lk.addEventListener('pointermove',e=>{if(e.pointerId!==lid||st.dead)return;
pyaw-=(e.clientX-lx)*.006*CFG.sen;ppit-=(e.clientY-ly)*.004*CFG.sen;lx=e.clientX;ly=e.clientY});
const le=e=>{if(e.pointerId===lid)lid=null};
lk.addEventListener('pointerup',le);lk.addEventListener('pointercancel',le);
const fb=$('fire');
fb.addEventListener('pointerdown',e=>{fb.setPointerCapture(e.pointerId);fire=true});
fb.addEventListener('pointerup',()=>fire=false);fb.addEventListener('pointercancel',()=>fire=false);
$('jump').addEventListener('pointerdown',()=>jr=true);
function tc(){crouch=!crouch;$('crouch').classList.toggle('on',crouch);if(crouch){run=false;$('run').classList.remove('on')}}
$('crouch').addEventListener('pointerdown',tc);
$('rel').addEventListener('pointerdown',startReload);
$('act').addEventListener('pointerdown',actDo);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();K[k]=true;if(k==='r')startReload();if(k==='c'&&!e.repeat)tc();if(k==='e')actDo();if(k>='1'&&k<='5')useSlot(+k-1)});
addEventListener('keyup',e=>K[e.key.toLowerCase()]=false);
addEventListener('contextmenu',e=>e.preventDefault());

/* ===== CONTROLE DE CONSOLE (Gamepad API) ===== */
(()=>{
const css=document.createElement('style');
css.textContent=`body.pad #stick,body.pad #look,body.pad #jump,body.pad #crouch,body.pad #rel,body.pad #fire,body.pad #run:not(.on){display:none!important}
body.pad #run,body.pad #act{pointer-events:none}
body.pad #act::before{content:'X · ';white-space:pre}
body.pad .gpf{outline:3px solid #ffd24a!important;outline-offset:2px;filter:brightness(1.25)}`;
document.head.appendChild(css);
const bc=document.body.classList;
let on=false,prev=[],foc=null,sel=0,last=performance.now(),navT=0,navD='',firing=false,moving=false;
const dz=v=>Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82;
const shown=e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden';
const press=id=>$(id).dispatchEvent(new Event('pointerdown'));
const release=()=>{if(firing){fire=false;firing=false}if(moving){sx=sy=0;moving=false}};
const setFoc=e=>{if(foc&&foc!==e)foc.classList.remove('gpf');foc=e;if(e){e.classList.add('gpf');e.scrollIntoView({block:'nearest',inline:'nearest'})}};
const items=root=>[...root.querySelectorAll('button,input,.sk,.ls')].filter(e=>!e.disabled&&shown(e));
function move(list,d){
  if(!list.includes(foc)){setFoc(list[0]);return}
  if(foc.type==='range'&&(d==='l'||d==='r')){const s=(foc.max-foc.min)/20;foc.value=+foc.value+(d==='r'?s:-s);foc.dispatchEvent(new Event('input',{bubbles:true}));foc.dispatchEvent(new Event('change',{bubbles:true}));return}
  const c=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]},[x,y]=c(foc);
  let best=null,bs=1e9;
  for(const e of list){if(e===foc)continue;const[a,b]=c(e),dx=a-x,dy=b-y,f=d==='r'?dx:d==='l'?-dx:d==='d'?dy:-dy,s=Math.abs(d==='l'||d==='r'?dy:dx);if(f<4)continue;const sc=f+s*2.5;if(sc<bs){bs=sc;best=e}}
  if(best)setFoc(best);
}
const has=i=>tem(i);
function cycle(d){for(let n=1;n<=6;n++){const i=((sel+d*n)%6+6)%6;if(has(i)){sel=i;if(typeof MAPA[i]==='number')useSlot(i);return}}}
function poll(now){
  requestAnimationFrame(poll);
  const dt=Math.min(.05,(now-last)/1000);last=now;
  const gp=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected);
  if(!gp){if(on){release();on=false;bc.remove('pad');setFoc(null)}prev=[];return}
  const b=gp.buttons.map(x=>x.value>.35||x.pressed),ax=gp.axes.map(dz),old=prev,hit=i=>b[i]&&!old[i];
  if(!on){if(!b.some(Boolean)&&!ax.some(Boolean))return;on=true;bc.add('pad');release()}
  prev=b;
  const lx=ax[0]||(b[15]?1:b[14]?-1:0),ly=ax[1]||(b[13]?1:b[12]?-1:0);
  const load=$('load'),lobby=bc.contains('inlobby'),panel=['win','ov','msg'].map($).find(shown);
  const inLoad=shown(load),game=st.run&&!lobby&&!inLoad;
  if(game){
    if(!moving&&(lx||ly))moving=true;
    if(moving){sx=lx;sy=-ly;if(!lx&&!ly)moving=false}
    if(!st.dead){yaw-=(ax[2]||0)*2.8*CFG.sen*dt;pitch=Math.max(-.7,Math.min(.3,pitch-(ax[3]||0)*1.8*CFG.sen*dt))}
    if(hit(8)){MMX=!MMX;$('mmx').style.display=MMX?'block':'none'}
  }else release();
  if(game&&!panel){
    setFoc(null);
    if(hit(0))jr=true;
    if(hit(2)){if(nearL||nearC||nearD)actDo();else startReload()}
    if(hit(10))press('run');
    if(hit(11))press('crouch');
    if(hit(4))cycle(-1);
    if(hit(5))cycle(1);
    if(sel<3)sel=cur;else if(!has(sel))sel=cur;
    if(sel>2){
      if(hit(7)){useSlot(sel);if(!has(sel))sel=cur}
      if(firing){fire=false;firing=false}
    }else if(b[7]){fire=true;firing=true}else if(firing){fire=false;firing=false}
    SL.forEach((d,i)=>d.classList.toggle('sel',i===sel));
    return;
  }
  if(firing){fire=false;firing=false}
  // menus: lobby, carregamento, vitória e derrota
  const root=inLoad?load:panel||(lobby?document.body:null);
  if(!root){setFoc(null);return}
  const list=items(root);
  if(lobby&&!inLoad&&(hit(4)||hit(5))){
    const ids=['tbj','tbe','tbl','tba','tbk','tbc'].sort((p,q)=>$(p).compareDocumentPosition($(q))&4?-1:1);
    const i=Math.max(0,ids.findIndex(id=>$(id).classList.contains('on'))),id=ids[(i+(hit(5)?1:-1)+ids.length)%ids.length];
    lt(id);setFoc($(id));return;
  }
  if(!list.includes(foc))setFoc(list.find(e=>['lgo','lplay','go2','go3'].includes(e.id))||list[0]||null);
  // em vitória/derrota o analógico anda; a escolha do botão fica no direcional e LB/RB
  const nx=panel?(b[15]||hit(5)?1:b[14]||hit(4)?-1:0):lx,ny=panel?(b[13]?1:b[12]?-1:0):ly;
  const d=Math.abs(nx)>.5?(nx>0?'r':'l'):Math.abs(ny)>.5?(ny>0?'d':'u'):'';
  if(d&&(d!==navD||now>navT)){move(list,d);navT=now+(d!==navD?380:160)}
  navD=d;
  if(hit(0)&&foc&&foc.type!=='range'){aud();foc.click()}
}
requestAnimationFrame(poll);
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&on){release();on=false;bc.remove('pad');setFoc(null)}},true);
addEventListener('keydown',e=>{if(/^Gamepad/.test(e.key))e.preventDefault()});
if('gamepadInputEmulation'in navigator)navigator.gamepadInputEmulation='gamepad';
})();

/* ===== XBOX: aviso para sair do modo cursor ===== */
(()=>{
const css=document.createElement('style');
css.textContent=`body.pad,body.pad *{cursor:none!important}
#xbx{position:fixed;left:50%;top:8px;transform:translateX(-50%);z-index:60;width:max-content;max-width:92vw;background:#0b1430ee;border:2px solid #ffd24a;border-radius:12px;padding:10px 16px;color:#fff;text-align:center;font:700 16px sans-serif}
#xbx button{display:block;margin:8px auto 0;padding:8px 18px;border:0;border-radius:8px;background:#ffd24a;color:#1a1300;font-weight:900;font-size:15px}`;
document.head.appendChild(css);
if(!/Xbox/i.test(navigator.userAgent))return;
const box=document.createElement('div');box.id='xbx';
box.innerHTML='<div>1. Clique no botão abaixo com o cursor<br>2. Segure ☰ Menu e escolha “Usar controles do jogo”</div><button>TELA CHEIA E SOM</button>';
document.body.appendChild(box);
box.querySelector('button').onclick=()=>{aud();const p=document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(()=>{})};
// some assim que o analógico chega ao jogo (modo de controle do jogo ativo)
const t=setInterval(()=>{const g=[...(navigator.getGamepads?navigator.getGamepads():[])].find(g=>g&&g.connected);
if(g&&g.axes.some(v=>Math.abs(v)>.5)){box.remove();clearInterval(t)}},100);
})();

/* ===== ESTABILIDADE DE VÍDEO (console) ===== */
// libera da memória de vídeo as geometrias de objetos que já saíram do jogo (baús, itens, partidas antigas)
let GEOS=new Set();
setInterval(()=>{const now=new Set(),f=o=>{if(o.geometry)now.add(o.geometry)};S.traverse(f);LS.traverse(f);GEOS.forEach(g=>{if(!now.has(g))g.dispose()});GEOS=now},5000);
const matsUpd=()=>[S,LS].forEach(sc=>sc.traverse(o=>{[].concat(o.material||[]).forEach(m=>{m.needsUpdate=true;if(m.map)m.map.needsUpdate=true})}));
let lite=false;
function liteMode(){if(lite)return;lite=true;R.setPixelRatio(1);rsW=0;rs();R.shadowMap.enabled=false;dl.castShadow=false;matsUpd()}
if(/Xbox|PlayStation/i.test(navigator.userAgent))liteMode();
addEventListener('gamepadconnected',()=>{if(!navigator.maxTouchPoints)liteMode()});
// se o navegador perder o vídeo (clarão branco), reconstrói tudo sem sombras em vez de ficar preto
R.domElement.addEventListener('webglcontextlost',e=>e.preventDefault());
R.domElement.addEventListener('webglcontextrestored',()=>setTimeout(()=>{if(dl.shadow.map){dl.shadow.map.dispose();dl.shadow.map=null}lite=false;liteMode();toast('Vídeo recuperado')},0));

const PORTAS=[];let nearD=null;
function somP(a,b,d){if(AC)tn(AC.currentTime,d,a,b,.12,'triangle')}
function abrePorta(p){if(p.ab)return;p.ab=true;p.t=0;p.de=p.piv.rotation.y;p.col.x=1e5;if(Math.hypot(pos.x-p.x,pos.z-p.z)<14)somP(190,90,.35)}
function fechaPorta(p){if(Math.abs(pos.x-p.x)<1.6&&Math.abs(pos.z-p.z)<.65)return;p.ab=false;p.t=0;p.de=p.piv.rotation.y;p.col.x=p.x;somP(120,200,.25)}
function fechaPortas(){PORTAS.forEach(p=>{p.ab=false;p.t=1;p.de=undefined;p.col.x=p.x;p.piv.rotation.y=0})}
function updPortas(dt){nearD=null;let md=2.4;for(const p of PORTAS){
if(p.t<1&&p.de!==undefined){p.t=Math.min(1,p.t+dt*(p.ab?1.8:2.2));const k=p.t-1;
if(p.ab)p.piv.rotation.y=p.de+(1.75-p.de)*(1+2.2*k*k*k+1.2*k*k);
else{p.piv.rotation.y=p.t<.7?p.de*(1-(p.t/.7)**3):.14*Math.sin((p.t-.7)/.3*Math.PI);if(p.t===1)somP(90,45,.18)}}
if(!p.ab&&(BOTS.some(b=>!b.dead&&Math.hypot(b.m.position.x-p.x,b.m.position.z-p.z)<2)||E.some(e=>Math.hypot(e.m.position.x-p.x,e.m.position.z-p.z)<2))){abrePorta(p);continue}
const d=Math.hypot(pos.x-p.x,pos.z-p.z);if(!st.dead&&pos.y<1&&d<md){md=d;nearD=p}}}
const NATAL=true; // false = sem neve e luzes
/* ===== VISUAL DESENHADO (pintado à mão) ===== */
(()=>{
const rnd=(a,b)=>a+Math.random()*(b-a),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const L=(c,o)=>new THREE.MeshLambertMaterial({color:c,...o});
const linha=(x,a,b,c,d,cor,l)=>{x.strokeStyle=cor;x.lineWidth=l;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+c)/2+rnd(-4,4),(b+d)/2+rnd(-4,4),c,d);x.stroke()};
const pinta=(t,w,h,base,fn)=>{const c=t.image;c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,w,h);fn(x,w,h);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=4;t.needsUpdate=true};
const manchas=(x,w,h,n,cores,a,b)=>{for(let i=0;i<n;i++){x.fillStyle=cores[i%cores.length];x.beginPath();x.ellipse(rnd(0,w),rnd(0,h),rnd(a,b),rnd(a,b)/2,rnd(-.6,.6),0,7);x.fill()}};
const tabuas=(n,escuro)=>(x,w,h)=>{manchas(x,w,h,50,['rgba(255,255,255,.12)','rgba(0,0,0,.07)'],8,30);for(let i=0;i<n;i++){const y=(i+1)*h/n-3;linha(x,0,y,w,y+rnd(-2,2),escuro,4);linha(x,0,y+4,w,y+4,'rgba(255,255,255,.55)',2);for(let k=0;k<2;k++){const p=rnd(0,w);linha(x,p,y-rnd(5,12),p+rnd(15,40),y-8,'rgba(0,0,0,.22)',1.5)}}};
pinta(MH.map,256,256,'#eeeeee',tabuas(10,'rgba(40,50,70,.5)'));
pinta(MW.map,256,256,'#a8703c',tabuas(6,'#4a2c14'));
pinta(MT.map,128,256,'#8a6138',(x,w,h)=>{for(let i=0;i<40;i++){const p=rnd(0,w),y=rnd(0,h);linha(x,p,y,p+rnd(-8,8),y+rnd(30,90),i%3?'#57381c':'#bd9055',rnd(2,6))}});
const pedra=(t,base,junta)=>pinta(t,256,256,base,(x,w,h)=>{manchas(x,w,h,60,['rgba(255,255,255,.14)','rgba(0,0,0,.1)'],8,28);for(let y=0;y<h;y+=42){linha(x,0,y,w,y,junta,3);for(let p=(y/42%2)*40;p<w;p+=80)linha(x,p,y,p,y+42,junta,3)}});
pedra(MSt.map,'#a9adb3','#565c66');pedra(MBk.map,'#c4785c','#6b3323');
// céu com nuvens rosadas
pinta(SKD,1024,512,'#9fdcf5',(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h/2);g.addColorStop(0,'#1f6fc4');g.addColorStop(.6,'#35b0e4');g.addColorStop(1,'#a9e4f4');x.fillStyle=g;x.fillRect(0,0,w,h/2);
for(let i=0;i<22;i++){const cx=rnd(0,w),cy=rnd(40,215);for(let k=0;k<26;k++){x.fillStyle=['rgba(226,150,226,.22)','rgba(244,190,238,.25)','rgba(184,130,220,.18)'][k%3];for(const d of[-w,0,w]){x.beginPath();x.ellipse(cx+d+rnd(-90,90),cy+rnd(-12,12),rnd(20,70),rnd(5,15),-.1,0,7);x.fill()}}}});
SKD.minFilter=THREE.LinearFilter;cloudG.visible=sun.visible=false;S.fog.near=55;
// rua rachada e calçadas
[rA,rB].forEach((r,v)=>pinta(r.material.map,256,256,'#6d6a78',(x,w,h)=>{manchas(x,w,h,500,['#7b7886','#615e6c','#85828f'],1,5);for(let i=0;i<9;i++){let a=rnd(0,w),b=rnd(0,h);for(let k=0;k<5;k++){const c=a+rnd(-22,22),d=b+rnd(-22,22);linha(x,a,b,c,d,'#34323d',2);a=c;b=d}}}));
const calc=(v)=>{const t=new THREE.CanvasTexture(document.createElement('canvas'));pinta(t,256,128,'#d6d2c8',(x,w,h)=>{manchas(x,w,h,200,['#e6e2d8','#c4c0b8'],2,8);x.strokeStyle='#77736d';x.lineWidth=5;x.strokeRect(0,0,w,h);linha(x,128,0,128,h,'#77736d',4)});t.wrapS=t.wrapT=THREE.RepeatWrapping;if(v){t.center.set(.5,.5);t.rotation=Math.PI/2;t.repeat.set(52,1)}else t.repeat.set(52,1);
[-4.4,4.4].forEach(d=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(210,1.8),L(0xffffff,{map:t}));m.rotation.x=-Math.PI/2;if(v){m.rotation.z=Math.PI/2;m.position.set(-14+d,.012,0)}else m.position.set(0,.014,-10+d);S.add(m)})};
calc(0);calc(1);
// lago de verão
const troca={0xe6eef7:0xd9c08a,0x9fd0e6:0x2f9fd0,0xb8e0ee:0x55c0e0};
if(!NATAL)S.children.forEach(o=>{const c=o.material&&o.material.color;if(c&&troca[c.getHex()]!==undefined)c.setHex(troca[c.getHex()])});
// junta várias geometrias em uma
const junta=lista=>{const p=[],n=[],u=[];lista.forEach(g=>{const q=g.index?g.toNonIndexed():g;p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array);u.push(...q.attributes.uv.array)});const r=new THREE.BufferGeometry();[['position',p,3],['normal',n,3],['uv',u,2]].forEach(([k,a,s])=>r.setAttribute(k,new THREE.Float32BufferAttribute(a,s)));return r};
// copa fofa: bolas irregulares de folhas
const bola=(r,cx,cy,cz)=>{const g=new THREE.IcosahedronGeometry(r,2),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const v=V(p.getX(i),p.getY(i),p.getZ(i)).normalize(),k=1+.13*Math.sin(v.x*9)*Math.sin(v.y*8)*Math.sin(v.z*9)+.07*Math.sin(v.x*17+v.y*13);n.setXYZ(i,v.x,v.y,v.z);p.setXYZ(i,cx+v.x*r*k,cy+v.y*r*k*.8,cz+v.z*r*k)}return g};
const folhas=(base,cores)=>{const t=new THREE.CanvasTexture(document.createElement('canvas'));pinta(t,256,256,base,(x,w,h)=>manchas(x,w,h,650,cores,5,13));t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return L(0xffffff,{map:t})};
const tronco=junta([new THREE.CylinderGeometry(.24,.48,3.4,8).translate(0,1.7,0),new THREE.CylinderGeometry(.1,.2,1.8,6).rotateZ(.7).translate(-.5,3.1,0),new THREE.CylinderGeometry(.1,.2,1.8,6).rotateZ(-.7).translate(.5,3.2,0)]);
const copa=junta([bola(1.6,0,4.5,0),bola(1.05,-1.05,3.9,.2),bola(1.05,1.1,4,-.2),bola(1,.1,3.9,1),bola(1,-.1,4.1,-1),bola(.95,.2,5.5,.1)]);
const pinho=junta([0,1,2,3].map(i=>new THREE.ConeGeometry(1.75-i*.33,1.9,11,1,true).rotateY(i).translate(0,2.7+i*.95,0)));
S.children.filter(o=>o.isInstancedMesh&&(o.material===MT||o.material===ML)).forEach(o=>S.remove(o));
const lote=(geo,mat,lista,sombra=true)=>{const im=new THREE.InstancedMesh(geo,mat,lista.length),o=new THREE.Object3D();lista.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.y=i*2.4;o.scale.setScalar(.9+(i*7%10)/45);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;im.castShadow=im.receiveShadow=sombra;S.add(im);return im};
const eh=i=>i%3===2,redondas=ARV.filter((a,i)=>!eh(i)),pinheiros=ARV.filter((a,i)=>eh(i));
lote(tronco,MT,ARV);
lote(copa,folhas('#4f9a22',['#3c7d1c','#76bb2a','#a6d63a','#2f6a1c']),redondas);
const mp=folhas('#1f5c3a',['#174a30','#2f7a48','#4a9455']);mp.side=THREE.DoubleSide;lote(pinho,mp,pinheiros);
// arbustos floridos e tufos de grama
const livre=(x,z)=>Math.abs(z+10)>5.6&&Math.abs(x+14)>5.6&&Math.hypot(x-LK.x,z-LK.z)>LK.r+3&&!HS.some(h=>Math.abs(x-h.x)<7.2&&Math.abs(z-h.z)<6.2);
const arb=[];HS.forEach(h=>[-5.4,5.4].forEach(d=>arb.push([h.x+d,h.z+6.8])));
lote(junta([bola(.55,0,.4,0),bola(.38,.45,.3,.1)]),folhas('#4f9a22',['#3c7d1c','#76bb2a','#a6d63a']),arb);
const flor=[];for(let i=0;i<8;i++){const a=i*2.4;flor.push(new THREE.IcosahedronGeometry(.09,0).translate(Math.cos(a)*.45,.55+(i%3)*.11,Math.sin(a)*.45))}
lote(junta(flor),L(0xff8fc0),arb,false);
const tc=new THREE.CanvasTexture(document.createElement('canvas'));pinta(tc,64,64,'rgba(0,0,0,0)',x=>{for(let i=0;i<14;i++){const p=rnd(14,50);linha(x,p,64,p+rnd(-16,16),rnd(6,34),['#4c9a24','#74bd2e','#9bd13c'][i%3],3)}});
const tufos=[];while(tufos.length<1400){const x=rnd(-100,100),z=rnd(-100,100);if(livre(x,z))tufos.push([x,z])}
const cruz=junta([0,1].map(i=>new THREE.PlaneGeometry(.8,.55).translate(0,.27,0).rotateY(i*1.571)));
lote(cruz,L(0xffffff,{map:tc,alphaTest:.4,side:THREE.DoubleSide}),tufos,false);
// demais elementos no mesmo traço
const risca=(t,base,esc)=>pinta(t,256,256,base,(x,w,h)=>{manchas(x,w,h,70,['rgba(255,255,255,.14)','rgba(0,0,0,.09)'],8,30);for(let i=0;i<14;i++){const a=rnd(0,w),b=rnd(0,h);linha(x,a,b,a+rnd(25,80),b+rnd(-6,6),esc,2.5)}});
risca(MY.map,'#f2bd35','#8a6200');risca(MS.map,'#aab1bb','#5b626d');risca(MD.map,'#4d535d','#22252b');risca(MC.map,'#4f7438','#27401a');risca(ML.map,'#4f9a22','#2f6a1c');
pinta(MCr.map,256,256,'#b9803f',(x,w,h)=>{tabuas(5,'#5a3616')(x,w,h);x.strokeStyle='#4a2c12';x.lineWidth=18;x.strokeRect(9,9,w-18,h-18);linha(x,18,18,238,238,'#5a3616',16)});
const macio=(w,h,d)=>{const g=new THREE.BoxGeometry(w,h,d,4,4,4),p=g.attributes.position,r=Math.min(w,h,d)*.18,m=[w/2-r,h/2-r,d/2-r];for(let i=0;i<p.count;i++){const v=[p.getX(i),p.getY(i),p.getZ(i)],c=v.map((a,k)=>Math.max(-m[k],Math.min(m[k],a))),q=V(v[0]-c[0],v[1]-c[1],v[2]-c[2]).normalize().multiplyScalar(r);p.setXYZ(i,c[0]+q.x,c[1]+q.y,c[2]+q.z)}g.computeVertexNormals();return g};
const paredes=new Set();HS.forEach(h=>h.walls.concat(h.roof).forEach(o=>paredes.add(o)));
S.children.slice().forEach(o=>{if(!o.isMesh||o.isInstancedMesh||o.geometry.type!=='BoxGeometry'||paredes.has(o))return;const{width:w,height:h,depth:d}=o.geometry.parameters,c=(r1,r2,a,n)=>new THREE.CylinderGeometry(r1,r2,a,n);
if(w===.2&&h===5)o.geometry=c(.08,.17,5,8);else if(w===.7&&h===.5){o.geometry=c(.4,.26,.55,6);const t=new THREE.Mesh(new THREE.ConeGeometry(.55,.4,6),MD);t.position.copy(o.position);t.position.y+=.47;S.add(t)}
else if(w===.25&&h===1)o.geometry=c(.1,.15,1.1,7);else if(o.position.x===22&&o.position.z===88&&h>=.1&&w>.5)o.geometry=c(w/2,w/2*1.06,h,20);
else if(Math.max(w,h,d)<=11&&Math.min(w,h,d)>=.14)o.geometry=macio(w,h,d)});
// cerca de ripas pontudas no parque
const ripa=junta([new THREE.BoxGeometry(.22,.8,.08).translate(0,.4,0),new THREE.ConeGeometry(.155,.22,4).rotateY(.785).scale(1,1,.5).translate(0,.91,0)]),ripas=[];
[[6,74],[37,74],[6,102],[37,102]].forEach(([x,z])=>{for(let i=-9;i<=9;i+=.55)ripas.push([x+i,z])});
const ri=new THREE.InstancedMesh(ripa,L(0xf1ede2),ripas.length),ob=new THREE.Object3D();ripas.forEach((p,i)=>{ob.position.set(p[0],0,p[1]);ob.rotation.z=rnd(-.06,.06);ob.updateMatrix();ri.setMatrixAt(i,ob.matrix)});ri.frustumCulled=false;S.add(ri);
// neve nas copas, pinheiros e arbustos (segue o formato das folhas)
if(NATAL){
S.children.filter(o=>o.isInstancedMesh&&(o.geometry===copa||o.geometry===pinho)).forEach(o=>S.remove(o));
const galho=new THREE.CanvasTexture(document.createElement('canvas'));pinta(galho,256,128,'rgba(0,0,0,0)',x=>{const ag=(cor,n,c,l,sobe)=>{for(let i=0;i<n;i++){const u=rnd(0,235),a=(1-u/256)*c;linha(x,u,64+sobe,u+rnd(12,30),64+sobe+rnd(-a,a),cor,l)}};linha(x,0,64,240,64,'#4a3324',8);ag('#1e4a34',260,62,9,0);ag('#3d7a4a',170,54,6,0);ag('#c9dcf0',80,36,8,-3);ag('#ffffff',90,28,7,-4)});
const gm=L(0xffffff,{map:galho,alphaTest:.35,side:THREE.DoubleSide,emissive:0x333c48});
const pino=(niv,larg,base)=>{const l=[];for(let i=0;i<niv;i++){const t=i/niv,R=larg*(1-t*.82),y=base+i*(6.6-base)/niv;for(let k=0;k<9;k++){const g=new THREE.PlaneGeometry(R,R*.85,3,1).rotateX(-Math.PI/2).translate(R/2,0,0),p=g.attributes.position,n=g.attributes.normal;for(let j=0;j<p.count;j++){const d=p.getX(j)/R;p.setY(j,y+R*.22*(1-d)-d*d*R*.22);n.setXYZ(j,0,1,0)}l.push(g.rotateY(k*.698+i*.4))}}l.push(new THREE.PlaneGeometry(1.1,.6).rotateZ(1.571).translate(0,6.8,0),new THREE.PlaneGeometry(1.1,.6).rotateZ(1.571).rotateY(1.571).translate(0,6.8,0));return junta(l)};
// neve que acompanha o formato das folhas
const nv=new THREE.CanvasTexture(document.createElement('canvas'));pinta(nv,256,256,'#eef4fc',(x,w,h)=>manchas(x,w,h,260,['#ffffff','#d5e3f5','#f8fbff'],5,16));
const neve=L(0xffffff,{map:nv,side:THREE.DoubleSide});
const topo=(r,x,y,z)=>{const g=bola(r*1.035,0,0,0),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,P=[],N=[],U=[];for(let i=0;i<p.count;i+=3){const ny=(n.getY(i)+n.getY(i+1)+n.getY(i+2))/3;if(ny<.3+.18*Math.sin(n.getX(i)*11)*Math.sin(n.getZ(i)*13))continue;for(let k=i;k<i+3;k++){P.push(p.getX(k)+x,p.getY(k)+y,p.getZ(k)+z);N.push(n.getX(k),n.getY(k),n.getZ(k));U.push(u.getX(k),u.getY(k))}}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));q.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return q};
// 4 tipos de árvore: pinheiro cheio, pinheiro alto, pinheiro baixo e largo, árvore de copa nevada
S.children.filter(o=>o.isInstancedMesh&&o.geometry===tronco).forEach(o=>S.remove(o));
const tipo=k=>ARV.filter((a,i)=>(i*7+(i>>2))%4===k);
const fino=new THREE.CylinderGeometry(.08,.34,5.6,7).translate(0,2.8,0);
lote(fino,MT,[0,1,2].flatMap(tipo));
lote(pino(9,2.3,1.5),gm,tipo(0));lote(pino(12,1.6,1.3),gm,tipo(1));lote(pino(6,2.8,1.9),gm,tipo(2));
const frondosa=tipo(3);lote(tronco,MT,frondosa);
lote(copa,folhas('#2f6646',['#24533a','#3f7d52','#7fa890','#cfe0ee']),frondosa);
lote(junta([topo(1.6,0,4.5,0),topo(1.05,-1.05,3.9,.2),topo(1.05,1.1,4,-.2),topo(1,.1,3.9,1),topo(1,-.1,4.1,-1),topo(.95,.2,5.5,.1)]),neve,frondosa,false);
lote(junta([topo(.55,0,.4,0),topo(.38,.45,.3,.1)]),neve,arb,false);
S.children.forEach(o=>{if(o.material&&o.material.map===tc)o.material.color.setHex(0xe4eefc)})}
// casas grandes, com cômodos, móveis e algumas com 2 andares
const tel=new THREE.CanvasTexture(document.createElement('canvas'));pinta(tel,256,256,'#ffffff',(x,w,h)=>{for(let y=0;y<h;y+=32){linha(x,0,y,w,y,'rgba(30,20,20,.65)',5);for(let p=(y/32%2)*20;p<w;p+=40)linha(x,p,y,p+rnd(-3,3),y+32,'rgba(30,20,20,.45)',3)}});tel.wrapS=tel.wrapT=THREE.RepeatWrapping;tel.repeat.set(.4,.4);
const M={},m=(c,map)=>M[c+(map?map.uuid:'')]||(M[c+(map?map.uuid:'')]=L(c,{map:map||null,emissive:new THREE.Color(c).multiplyScalar(.2)}));
HS.forEach((h,i)=>{
const par=m([0x8fd0ee,0xf2dc8a,0xbfe0a8,0xf0b59c,0xe9e4d6][i%5],MH.map),dentro=m([0xf3e3c6,0xdcebd6,0xe6dcf0][i%3]),escuro=m(0x3b4048),branco=m(0xf1ede2),mad=m(0xffffff,MW.map),vidro=m(0x6fb7e0),alto=h.n*3.2;
const cx=(w,ht,d,mt,x,y,z,r=.04)=>{const o=new THREE.Mesh(r?macio(w,ht,d):new THREE.BoxGeometry(w,ht,d),mt);o.position.set(h.x+x,y,h.z+z);o.castShadow=o.receiveShadow=true;o.userData.casa=i;S.add(o);return o};
const col=(x,z,w,d,y0,y1)=>RC.push({x:h.x+x,z:h.z+z,hw:w/2,hd:d/2,y0,h:y1});
// parede: x1,x2 ou z1,z2 com colisão
const pw=(x,z,w,d,y0,y1,mt=par)=>{cx(w,y1-y0,d,mt,x,(y0+y1)/2,z,0);col(x,z,w,d,y0,y1)};
pw(0,-5.8,13.9,.3,0,alto);pw(-6.8,0,.3,11.6,0,alto);pw(6.8,0,.3,11.6,0,alto);
pw(-4,5.8,5.6,.3,0,alto);pw(4,5.8,5.6,.3,0,alto);cx(2.4,alto-2.4,.3,par,0,(alto+2.4)/2,5.8,0);col(0,5.8,2.4,.3,2.45,alto);
cx(13.4,.06,11.4,mad,0,.02,0,0);
// cômodos do térreo: sala na frente, cozinha e quarto atrás
const ini=h.n>1?-4.9:-6.65;
[[ini,-3.6],[-1.8,2.2],[4,6.65]].forEach(([a,b])=>pw((a+b)/2,-1,b-a,.2,0,3.14,dentro));pw(.5,-3.4,.2,4.8,0,3.14,dentro);
const movel=(w,ht,d,c,x,z,y=0,solido=true)=>{cx(w,ht,d,m(c),x,y+ht/2,z);if(solido)col(x,z,w,d,y,y+Math.min(ht,1.2))};
const tapete=(w,d,c,x,z,y=0)=>cx(w,.03,d,m(c),x,y+.07,z,0);
const quadro=(x,y,z,c)=>{cx(1.1,.8,.06,escuro,x,y,z);cx(.9,.6,.09,m(c),x,y,z)};
const cama=(x,z,y,c)=>{movel(2,.5,2.6,0x7a4e2c,x,z,y);cx(1.9,.2,1.8,m(c),x,y+.62,z+.3);cx(1.4,.2,.5,branco,x,y+.64,z-.9);cx(2.1,1.1,.14,mad,x,y+.55,z-1.34)};
const planta=(x,z,y=0)=>{movel(.45,.45,.45,0xb8603c,x,z,y,false);const o=new THREE.Mesh(bola(.45,h.x+x,y+.85,h.z+z),m(0x4f9a22));o.userData.casa=i;S.add(o)};
// sala
tapete(3.6,2.6,0xb8434f,3.6,2.6);movel(1,.55,2.8,0x3f7fa8,5.9,2.6);cx(.3,.7,2.8,m(0x35698c),h.n?6.4:6.4,.85,2.6);movel(.9,.45,1.5,0x8a5a32,3.8,2.6);
movel(.5,.6,2,0x4a3526,1.7,2.6,0,false);cx(.1,.9,1.6,escuro,1.7,1.15,2.6);planta(6.1,5.1);quadro(3.8,2,5.6,0xf2a65a);
movel(1.5,.8,1.5,0xa9713f,-3,2.6);[-4.1,-1.9].forEach(x=>movel(.6,.5,.6,0x6e4423,x,2.6,0,false));
// cozinha
movel(3.6,.95,.8,0xe8e2d4,-2.4,-5.2);cx(3.7,.1,.9,escuro,-2.4,1,-5.2);movel(.9,2,.8,0xdfe6ee,.0,-5.2);cx(3.2,.7,.45,mad,-2.6,2.2,-5.4);
// quarto
cama(3,-4.2,0,0x4a78c8);movel(1.3,2.2,.7,0x8a5a32,5.9,-5.25);tapete(2,1.6,0xe6c25a,3,-2);quadro(.66,1.9,-3.4,0x6fbf73);
if(h.n>1){
 // escada, piso de cima (com vão) e guarda-corpo
 for(let k=0;k<12;k++){const t=(k+1)*3.2/12;cx(1.75,t,5/12,mad,-5.77,t/2,2-(k+.5)*5/12,0)}
 col(-5.77,-3.05,1.8,.1,0,1.9);
 cx(11.6,.16,11.4,mad,.9,3.12,0,0);cx(1.85,.16,2.7,mad,-5.77,3.12,-4.35,0);cx(1.85,.16,3.7,mad,-5.77,3.12,3.85,0);
 cx(.12,.9,5,escuro,-4.85,3.7,-.5);col(-4.85,-.5,.12,5,0,6.4);cx(1.75,.9,.12,escuro,-5.77,3.7,2.05);col(-5.77,2.05,1.75,.12,3,6.4);
 [[-4.8,-1],[1,3.4],[5.2,6.65]].forEach(([a,b])=>pw((a+b)/2,0,b-a,.2,3.2,6.3,dentro));pw(.5,-2.9,.2,5.8,3.2,6.3,dentro);
 cama(-2,-4.2,3.2,0xc85a9a);cama(4,-4.2,3.2,0x4fa56a);movel(1.3,1.9,.6,0x8a5a32,6,-.7,3.2);
 tapete(4,3,0x5a6fb0,2,3,3.2);movel(2.8,.55,1,0xd9822b,3,4.9,3.2);movel(2.4,1.8,.5,0x8a5a32,-2,5.3,3.2);planta(6,5,3.2);quadro(-2,5,-5.6,0xf2dc8a);
}
// janelas visíveis dos dois lados
const janela=(x,y,z,ry)=>{const g=new THREE.Group(),p=(w,ht,d,mt,px,py)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,ht,d),mt);o.position.set(px,py,0);g.add(o)};
p(1.3,1.3,.36,escuro,0,0);p(1.06,1.06,.4,vidro,0,0);p(1.06,.08,.44,branco,0,0);p(.08,1.06,.44,branco,0,0);[-.9,.9].forEach(a=>p(.42,1.34,.38,escuro,a,0));p(1.5,.14,.5,branco,0,-.72);
g.position.set(h.x+x,y,h.z+z);g.rotation.y=ry;g.userData.casa=i;S.add(g)};
for(let a=0;a<h.n;a++){const y=1.75+a*3.2;[-4,4].forEach(x=>{janela(x,y,5.8,0);janela(x,y,-5.8,0)});[-6.8,6.8].forEach(x=>[-3.2,3.2].forEach(z=>janela(x,y,z,1.571)));if(a)janela(0,y,5.8,0)}
// teto e telhado
cx(13.8,.14,11.8,branco,0,alto+.02,0,0);
const tri=new THREE.Shape([new THREE.Vector2(-6.9,0),new THREE.Vector2(6.9,0),new THREE.Vector2(0,2.8)]),o=new THREE.Mesh(new THREE.ExtrudeGeometry(tri,{depth:11.8,bevelEnabled:false}),par);o.position.set(h.x,alto,h.z-5.9);o.userData.casa=i;S.add(o);
const inc=Math.atan2(2.8,6.9),telha=L([0x6c6670,0x9a5a46,0x55606e][i%3],{map:tel});
[-1,1].forEach(k=>{cx(7.9,.22,12.6,telha,k*3.55,alto+1.48,0,0).rotation.z=-k*inc;[-6.2,6.2].forEach(z=>{cx(7.95,.3,.18,escuro,k*3.55,alto+1.46,z,0).rotation.z=-k*inc});if(NATAL)cx(7.6,.12,12.2,m(0xf0f6ff),k*3.45,alto+1.69,0,0).rotation.z=-k*inc});
[-1.2,1.2].forEach(x=>cx(.26,2.44,.5,escuro,x,1.22,5.8));cx(2.9,.22,.55,escuro,0,2.47,5.8);
[-6.8,6.8].forEach(x=>[-5.8,5.8].forEach(z=>cx(.4,alto,.4,branco,x,alto/2,z)));
{const piv=new THREE.Group(),cor=m([0xffffff,0xd9b08c,0xb9d0e8][i%3],MW.map);piv.position.set(h.x-1.06,0,h.z+5.8);S.add(piv);
const p=(w,ht,d,mt,px,py,pz)=>{const o=new THREE.Mesh(macio(w,ht,d),mt);o.position.set(px,py,pz);piv.add(o)};
p(2.1,2.34,.14,cor,1.06,1.18,0);[-.09,.09].forEach(z=>{[.55,1.65].forEach(y=>p(1.5,.82,.07,cor,1.06,y,z));[.1,1.1,2.22].forEach(y=>p(2,.12,.08,escuro,1.06,y,z));p(.14,.14,.14,MY,1.85,1.1,z*1.5)});
if(NATAL){const g=new THREE.Mesh(new THREE.TorusGeometry(.3,.09,8,18),m(0x2f7a3a));g.position.set(1.06,1.75,.19);piv.add(g);p(.22,.14,.08,m(0xd8323c),1.06,1.45,.27)}
const c={x:h.x,z:h.z+5.8,hw:1.1,hd:.14,y0:0,h:2.45};RC.push(c);PORTAS.push({x:h.x,z:h.z+5.8,piv,col:c,t:0,ab:false})}});
// junta as peças paradas de cada casa por material
S.updateMatrixWorld(true);
HS.forEach((h,i)=>{const porMat=new Map();S.children.filter(o=>o.userData.casa===i).forEach(r=>{r.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.clone().applyMatrix4(o.matrixWorld);(porMat.get(o.material)||porMat.set(o.material,[]).get(o.material)).push(g)});S.remove(r)});
porMat.forEach((l,mt)=>{const o=new THREE.Mesh(junta(l),mt);o.castShadow=o.receiveShadow=true;S.add(o)})});
// carros arredondados
const perfil=pts=>{const s=new THREE.Shape();s.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)s.lineTo(pts[i],pts[i+1]);return s};
const ext=(pts,d,m)=>new THREE.Mesh(new THREE.ExtrudeGeometry(perfil(pts),{depth:d,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2}).translate(0,0,-d/2),m);
const roda=new THREE.CylinderGeometry(.44,.44,.32,14).rotateX(1.571),aro=new THREE.CylinderGeometry(.2,.2,.35,8).rotateX(1.571);
const pneu=L(0x24232a),metal=L(0xc9ccd4),vid=L(0x7fb6d8);
CARS.forEach((g,i)=>{while(g.children.length)g.remove(g.children[0]);const m=L([0x2b3f8c,0xc0392b,0x3fa9a0,0x4f8f3a,0xd9822b][i%5]);
g.add(ext([-2,.45,2,.45,2.05,.8,1.8,1,.7,1.08,-1.95,1.1,-2.05,.75],1.7,m),ext([-1.3,1.15,.75,1.15,.15,1.75,-.9,1.75],1.55,vid),ext([-1.05,1.78,.25,1.78,.05,1.88,-.85,1.88],1.55,m));
[[-1.3,.92],[1.3,.92],[-1.3,-.92],[1.3,-.92]].forEach(([x,z])=>[[roda,pneu],[aro,metal]].forEach(([q,k])=>{const o=new THREE.Mesh(q,k);o.position.set(x,.44,z);g.add(o)}));
[-.6,.6].forEach(z=>{const f=new THREE.Mesh(new THREE.SphereGeometry(.14,8,6),metal);f.position.set(2.1,.78,z);g.add(f)})});
})();

/* ===== ATUALIZAÇÃO DE NATAL ===== */
(()=>{
if(!NATAL)return;
const lam=c=>new THREE.MeshLambertMaterial({color:c}),NEVE=lam(0xe6eef8),rnd=(a,b)=>a+Math.random()*(b-a);
const bx=(par,w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);par.add(o);return o};
const lote=(geo,mat,lista)=>{const im=new THREE.InstancedMesh(geo,mat,lista.length),o=new THREE.Object3D();lista.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.frustumCulled=false;S.add(im);return im};
// chão e estradas: pinta a neve por cima das texturas
const pinta=(t,fn)=>{const c=t.image,x=c.getContext('2d');fn(x,c.width,c.height);t.needsUpdate=true};
const flocos=(x,w,h,n,cor,r)=>{x.fillStyle=cor;for(let i=0;i<n;i++)x.fillRect(Math.random()*w|0,Math.random()*h|0,1+Math.random()*r|0,1+Math.random()*r|0)};
pinta(tx,(x,w,h)=>{x.fillStyle='#dce6f2';x.fillRect(0,0,w,h);flocos(x,w,h,2600,'#eef4fb',6);flocos(x,w,h,1400,'#c9d6e8',4);flocos(x,w,h,300,'#ffffff',3)});
[[rA,0],[rB,1]].forEach(([r,v])=>pinta(r.material.map,(x,w,h)=>{x.fillStyle='rgba(225,235,248,.35)';x.fillRect(0,0,w,h);x.fillStyle='#e8f0fa';if(v){x.fillRect(0,0,4,h);x.fillRect(w-4,0,4,h)}else{x.fillRect(0,0,w,4);x.fillRect(0,h-4,w,4)}flocos(x,w,h,70,'#eef4fb',3)}));
// neve acumulada: árvores, telhados, torre, carros, caixotes, bancos, cercas e rua
bx(S,5.1,.16,5.1,NEVE,-14,2.28,-10);bx(S,4.75,.2,4.75,NEVE,-14,15.88,-10);
const capa=new THREE.Mesh(new THREE.ConeGeometry(1.8,1.7,4),NEVE);capa.position.set(-14,18.55,-10);capa.rotation.y=Math.PI/4;S.add(capa);
CARS.forEach(g=>{bx(g,1.2,.1,1.6,NEVE,-.4,1.96,0);bx(g,.9,.08,1.6,NEVE,1.4,1.17,0);bx(g,.55,.08,1.6,NEVE,-1.65,1.22,0)});
RC.forEach(w=>{if(w.h===1.5||w.h===1||w.h===.7)bx(S,w.hw*2+.06,.1,w.hd*2+.06,NEVE,w.x,w.h===1?1.04:w.h===.7?.72:1.55,w.z)});
for(let x=-53;x<45;x+=3.5){bx(S,rnd(1.5,3),.05,.6,NEVE,x,.08,-85.8);bx(S,rnd(1.5,3),.05,.6,NEVE,x+1.5,.08,-90.2)}
// rachaduras no lago congelado
const risco=lam(0xeef8ff);
for(let i=0;i<22;i++){const a=rnd(0,6.28),r=rnd(0,LK.r-3),o=bx(S,rnd(1.5,5),.01,.07,risco,LK.x+Math.cos(a)*r,.085,LK.z+Math.sin(a)*r);o.rotation.y=rnd(0,3.14)}
// bonecos de neve (com colisão)
const preto=lam(0x1d1d22),nariz=lam(0xf57c22),pano=[0xd32f2f,0x2e7d32,0x1565c0].map(lam);
[[-7,5],[9,-4],[20,81],[38,93],[4,80],[-22,-20],[36,-14],[-44,14],[18,34],[-68,32],[-76,2],[-22,-84],[13,-90],[48,20],[80,-20],[-40,66],[60,-60],[-8,58]].forEach(([x,z],i)=>{
  if(RC.some(w=>Math.abs(x-w.x)<w.hw+.7&&Math.abs(z-w.z)<w.hd+.7)||obs.some(o=>Math.hypot(x-o.x,z-o.z)<o.r+.5))return;
  const g=new THREE.Group(),bola=(r,y)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),NEVE);o.position.y=y;g.add(o)};
  bola(.62,.55);bola(.44,1.35);bola(.3,1.95);
  [-.1,.1].forEach(e=>bx(g,.07,.07,.05,preto,e,2.03,.28));bx(g,.08,.08,.32,nariz,0,1.95,.42);
  [1.5,1.3,.75].forEach(y=>bx(g,.08,.08,.06,preto,0,y,y>1?.43:.6));
  bx(g,.56,.13,.56,pano[i%3],0,1.69,0);bx(g,.14,.4,.08,pano[i%3],.18,1.47,.36);
  bx(g,.56,.06,.56,preto,0,2.2,0);bx(g,.34,.34,.34,preto,0,2.4,0);
  [-1,1].forEach(d=>{bx(g,.7,.06,.06,preto,d*.66,1.5,0).rotation.z=d*.5});
  g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);S.add(g);RC.push({x,z,hw:.55,hd:.55,h:2.5})});
// ===== luzes de Natal =====
const CORES=[0xffd27a,0xff4438,0x3ddc6a,0xffe2a8,0x6fc3ff],LZ=CORES.map(()=>[]),POCA=CORES.map(()=>[]);let n=0;
const luz=(x,y,z)=>LZ[n++%5].push([x,y,z]);
const FIOS=[],fio=(a,b,passo=.75)=>{const c=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.round(c/passo)),vaos=Math.max(1,Math.round(c/2.4));let ant=a;for(let i=1;i<=n;i++){const t=i/n,p=a.map((v,k)=>v+(b[k]-v)*t);p[1]-=Math.abs(Math.sin(t*vaos*Math.PI))*Math.min(.22,c*.05);FIOS.push(...ant,...p);luz(p[0],p[1]-.07,p[2]);ant=p}};
const aro=(x,y,z,hw,hd,passo)=>{const c=[[x-hw,y,z-hd],[x+hw,y,z-hd],[x+hw,y,z+hd],[x-hw,y,z+hd]];c.forEach((p,i)=>fio(p,c[(i+1)%4],passo))};
HS.forEach((h,i)=>{const y=h.n*3.2;aro(h.x,y-.02,h.z,7.08,6.08,.45);for(let x=-6.6;x<=6.6;x+=.55){const c=2+Math.round(Math.abs(Math.sin(x*5+i))*3);for(let k=1;k<=c;k++)luz(h.x+x,y-.25-k*.16,h.z+6.12)}
fio([h.x-1.25,2.55,h.z+6.12],[h.x+1.25,2.55,h.z+6.12],.25);POCA[i%5].push([h.x,.09,h.z+7.5])});
ARV.forEach(([x,z],i)=>{const parque=x>-6&&x<50&&z>72;if(!parque&&i%3)return;
  for(let k=0;k<42;k++){const t=k/42,a=k*.62,r=2.15*(1-t*.8);luz(x+Math.cos(a)*r,1.9+t*4.8,z+Math.sin(a)*r)}
  POCA[i%5].push([x,.09,z])});
CARS.forEach(g=>{g.updateMatrixWorld(true);const c=[[-1.32,1.96,-.9],[.92,1.96,-.9],[.92,1.96,.9],[-1.32,1.96,.9]].map(p=>g.localToWorld(new THREE.Vector3(...p)).toArray());c.forEach((p,i)=>fio(p,c[(i+1)%4],.45))});
[[2.35,2.62],[11.15,1.9],[15.95,2.42]].forEach(([y,r])=>aro(-14,y,-10,r,r,.45));
[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>{fio([-14+a*1.85,2.4,-10+b*1.85],[-14+a*1.85,11,-10+b*1.85],.5);fio([-14+a*2.35,11.3,-10+b*2.35],[-14+a*2.35,15.8,-10+b*2.35],.5);fio([-14+a*2.45,16,-10+b*2.45],[-14,19.4,-10],.45)});
for(let i=0;i<5;i++)POCA[i].push([-14+Math.cos(i*1.257)*4.5,.1,-10+Math.sin(i*1.257)*4.5]);
const brilho=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const pontos=(lista,mat)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(lista.flat(),3));const m=new THREE.Points(q,mat);S.add(m);return m};
const aditivo={map:brilho,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};
const G=CORES.map((cor,i)=>{const bulbo=new THREE.MeshBasicMaterial({color:cor});lote(new THREE.BoxGeometry(.14,.14,.14),bulbo,LZ[i]);
  const halo=new THREE.PointsMaterial({...aditivo,color:cor,size:.9});pontos(LZ[i],halo);
  const chao=new THREE.MeshBasicMaterial({...aditivo,color:cor,opacity:.45}),pg=new THREE.PlaneGeometry(7,7);pg.rotateX(-Math.PI/2);
  return{cor,bulbo,halo,chao,poca:lote(pg,chao,POCA[i])}});
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(FIOS,3));S.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x1f3a2a})))}
pontos([[-14,20.9,-10]],new THREE.PointsMaterial({...aditivo,color:0xffe066,size:4}));
// ===== neve caindo (só durante a partida) =====
const N=/Xbox|PlayStation/i.test(navigator.userAgent)?700:1500,FL=new Float32Array(N*3),VE=Array.from({length:N},()=>rnd(1.2,2.8)),BASE=Array.from({length:N},()=>[rnd(0,50),rnd(0,18),rnd(0,50)]);
const ng=new THREE.BufferGeometry();ng.setAttribute('position',new THREE.BufferAttribute(FL,3));
const neve=new THREE.Points(ng,new THREE.PointsMaterial({map:brilho,color:0xffffff,size:.17,transparent:true,depthWrite:false}));neve.frustumCulled=false;S.add(neve);
const volta=(v,c)=>c+((((v-c+25)%50)+50)%50)-25;
let ant=performance.now();
(function anima(t){requestAnimationFrame(anima);const dt=Math.min(.05,Math.max(0,(t-ant)/1000));ant=t;
  G.forEach((g,i)=>{const p=.72+.28*Math.sin(t*.004+i*1.9);g.bulbo.color.setHex(g.cor).multiplyScalar(.55+.6*p);g.halo.opacity=(NIGHT?1:.3)*p;g.halo.size=NIGHT?.75:.4;g.chao.opacity=.5*p;g.poca.visible=NIGHT});
  neve.visible=!!st.run&&!document.body.classList.contains('inlobby');if(!neve.visible)return;
  const c=C.position,perto=HS.filter(h=>Math.abs(h.x-c.x)<32&&Math.abs(h.z-c.z)<32);
  for(let i=0;i<N;i++){const b=BASE[i];b[1]-=VE[i]*dt;if(b[1]<0)b[1]+=18;b[0]+=Math.sin(t*.001+i)*.35*dt;
    const x=volta(b[0],c.x),z=volta(b[2],c.z),dentro=perto.some(h=>b[1]<h.n*3.2+2&&Math.abs(x-h.x)<7&&Math.abs(z-h.z)<6);
    FL[i*3]=x;FL[i*3+1]=dentro?-9:b[1];FL[i*3+2]=z}
  ng.attributes.position.needsUpdate=true})(ant);
})();

/* ===== MISSÕES E LOJA ===== */
// [evento, meta, recompensa em RC, texto, filtro]
const MISSOES=[
['kill',3,50,'Elimine 3 inimigos'],['kill',8,120,'Elimine 8 inimigos'],['kill',15,220,'Elimine 15 inimigos'],
['kill',4,90,'Elimine 4 com o fuzil',v=>v===0],['kill',3,100,'Elimine 3 com a pistola',v=>v===1],['kill',2,100,'Elimine 2 com a escopeta',v=>v===2],
['rar',1,60,'Ache uma arma Rara ou melhor',v=>v>=1],['rar',1,110,'Ache uma arma Épica ou melhor',v=>v>=2],['rar',1,180,'Ache uma arma Mítica ou melhor',v=>v>=3],
['bau',3,60,'Abra 3 baús'],['bau',8,130,'Abra 8 baús'],['porta',5,50,'Abra 5 portas'],
['partida',3,60,'Jogue 3 partidas'],['tempo',300,100,'Jogue por 5 minutos'],['win',1,250,'Vença uma partida'],['win',1,300,'Vença em dupla',v=>v===1]];
const sorteia=fora=>{const l=MISSOES.map((_,i)=>i).filter(i=>!fora.includes(i));return{i:l[Math.random()*l.length|0],p:0}};
if(!Array.isArray(SV.mis))SV.mis=[];
SV.mis=SV.mis.filter(m=>MISSOES[m.i]);
while(SV.mis.length<10)SV.mis.push(sorteia(SV.mis.map(m=>m.i)));
SV.own=SV.own||{};svSave();
const avisos=[];let avisando=false;
function avisa(t){avisos.push(t);if(avisando)return;avisando=true;const prox=()=>{const e=$('mok'),x=avisos.shift();if(!e||!x){avisando=false;return}e.textContent=x;e.style.opacity=1;sfx('tele',1);setTimeout(()=>{e.style.opacity=0;setTimeout(prox,350)},2400)};prox()}
function misHTML(m,cheio){const[ev,meta,rc,txt]=MISSOES[m.i],p=Math.min(meta,Math.floor(m.p)),q=ev==='tempo'?`${p/60|0} de ${meta/60} min`:`${p} de ${meta}`;
return`<div class='mi'><div class='mt'><span>${txt}</span><b>+${rc} RC</b></div><div class='mbar'><i style='width:${p/meta*100}%'></i></div>${cheio?`<div class='mn'>Progresso: ${q}</div>`:''}</div>`}
function misDraw(){if(!$('misl'))return;$('misl').innerHTML=SV.mis.slice(0,3).map(m=>misHTML(m)).join('');$('mgrid').innerHTML=SV.mis.map(m=>misHTML(m,1)).join('');$('cn').textContent=SV.coins}
function mis(ev,v,qtd=1){let mudou=false,feita=false;SV.mis.forEach((m,k)=>{const[e,meta,rc,txt,f]=MISSOES[m.i];if(e!==ev||(f&&!f(v)))return;m.p+=qtd;mudou=true;
if(m.p>=meta){feita=true;SV.coins+=rc;avisa(`Missão concluída: ${txt}  +${rc} RC`);SV.mis[k]=sorteia(SV.mis.map(x=>x.i))}});
if(!mudou)return;
if(ev!=='tempo'||feita||Date.now()-misGravou>=15000){svSave();misGravou=Date.now()}
if(document.body.classList.contains('inlobby'))misDraw();else misSuja=true}
var misGravou=0,misSuja=false;
new MutationObserver(()=>{if(misSuja&&document.body.classList.contains('inlobby')){misSuja=false;misDraw()}}).observe(document.body,{attributes:true,attributeFilter:['class']});
// ao sair ou minimizar, grava o que faltava
['visibilitychange','pagehide'].forEach(n=>addEventListener(n,()=>svSave()));
// tempo jogado (só com a partida rodando e o jogador vivo)
setInterval(()=>{if(st.run&&!st.dead&&!document.hidden&&!document.body.classList.contains('inlobby')){mis('tempo',0,1)}},1000);
function shopBtns(){if(!$('shg'))return;Array.from($('shg').children).forEach((d,j)=>{const k=j+1,b=d.querySelector('.buy'),tem=SV.own[k],p=SKM[k].p;b.textContent=tem?'ADQUIRIDO ✓':`COMPRAR · ${p} RC`;b.disabled=!!tem;b.className='buy'+(tem?' on':SV.coins<p?' no':'')})}
function comprar(k){if(SV.own[k])return;const p=SKM[k].p;if(SV.coins<p){avisa(`Faltam ${p-SV.coins} RC`);return}SV.coins-=p;SV.own[k]=1;svSave();avisa(`${SKM[k].n} comprado! Está em Cosméticos`);$('cn').textContent=SV.coins;shopBtns();cosDraw()}
// ---- aba Cosméticos: slot 1 = padrão, depois um slot por item comprado
let cosSel=0;
const usando=k=>!k?!SV.skin:SKM[k].gorro?!!SV.hat:SKM[k].wrap?!!SV.wrap:SV.skin===k;
function cosDraw(){const slots=$('cog').children,meus=[0,...SKM.map((_,k)=>k).filter(k=>k&&SV.own[k])];if(!meus.includes(cosSel))cosSel=0;
Array.from(slots).forEach((d,n)=>{const k=meus[n];d.innerHTML='';{if(k!==undefined){const c=skinIcon(k);c.style.width='100%';c.style.height='100%';c.style.objectFit='contain';d.appendChild(c)}}d.classList.toggle('on',k===cosSel);d.onclick=k===undefined?null:()=>{cosSel=k;cosDraw()}});
$('con').textContent=(cosSel?SKM[cosSel].n:'Padrão')+(usando(cosSel)?' • Equipado':'');
const b=$('ceq');if(!b)return;b.textContent=usando(cosSel)?'DESEQUIPAR':'EQUIPAR';b.style.display=!cosSel&&usando(0)?'none':'';
b.onclick=()=>{if(!cosSel)SV.skin=0;else if(SKM[cosSel].gorro)SV.hat=SV.hat?0:1;else if(SKM[cosSel].wrap)SV.wrap=SV.wrap?0:1;else SV.skin=SV.skin===cosSel?0:cosSel;svSave();applySkin(SV.skin);gorroVis(SV.hat);aplicaWrap(SV.wrap);cosDraw()}}
// ---- modelo 3D do gorro, preso à cabeça
const GORRO=new THREE.Group();{const M=c=>new THREE.MeshLambertMaterial({color:c}),v=M(0xd8262f),br=M(0xffffff),peca=(g,m,x,y,z,rz=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.rotation.z=rz;o.castShadow=true;GORRO.add(o);return o},cil=(a,b,c)=>new THREE.CylinderGeometry(a,b,c,20);
const ab=peca(new THREE.TorusGeometry(.188,.036,10,32),br,0,.262,.01);ab.rotation.x=Math.PI/2;ab.scale.y=1.08;
peca(new THREE.LatheGeometry([[.188,.255],[.187,.31],[.173,.37],[.14,.425],[.095,.465],[.05,.488],[.001,.495]].map(p=>new THREE.Vector2(...p)),32),v,0,0,.01).scale.z=1.08;
{const cur=new THREE.CatmullRomCurve3([[0,.45,.01],[.035,.535,.01],[.115,.565,.01],[.205,.525,.01]].map(p=>new THREE.Vector3(...p))),g=new THREE.TubeGeometry(cur,20,1,20),p=g.attributes.position,q=new THREE.Vector3();
for(let i=0;i<=20;i++){const c=cur.getPointAt(i/20),r=.1-.072*(i/20);for(let j=0;j<=20;j++){const k=i*21+j;q.fromBufferAttribute(p,k).sub(c).multiplyScalar(r).add(c);p.setXYZ(k,q.x,q.y,q.z)}}
g.computeVertexNormals();peca(g,v,0,0,0)}
peca(new THREE.SphereGeometry(.055,12,10),br,.215,.53,.01)}
ph.add(GORRO);
function gorroVis(on){GORRO.visible=!!on;HM.parts.locks.forEach(o=>o.scale.setScalar(on?0:1))}
if($('mism')){$('mism').onclick=()=>{misDraw();$('mall').style.display='flex'};$('mfe').onclick=()=>$('mall').style.display='none'}
applySkin(SV.skin);gorroVis(SV.hat);misDraw();cosDraw();

/* ===== CÓDIGO DO PROGRESSO ===== */
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
// lê o código mesmo com espaços, quebras de linha, texto em volta ou dois códigos colados juntos
function lerCodigo(txt){const limpo=String(txt).replace(/[^A-Za-z0-9+\/=]/g,'');
// todo código começa igual; tenta cada início, do último para o primeiro
const partes=[];for(let i=limpo.indexOf('JTdCJTIy');i>=0;i=limpo.indexOf('JTdCJTIy',i+1))partes.unshift(limpo.slice(i));
for(const c of[...partes,limpo])try{const d=JSON.parse(decodeURIComponent(atob(c)));if(d&&typeof d.coins==='number')return d}catch(e){}
return null}
const gerarCodigo=()=>btoa(encodeURIComponent(JSON.stringify(SV)));
if($('cbk')){let certeza=null;const t=$('bkt');
t.placeholder='Para restaurar, toque em COLAR';t.onfocus=()=>setTimeout(()=>t.select(),0);
$('cbk').onclick=()=>{t.value='';certeza=null;$('bkr').textContent='RESTAURAR';$('bkp').style.display='flex'};
$('bkf').onclick=()=>$('bkp').style.display='none';
$('bkc').onclick=()=>{const c=gerarCodigo();t.value=c;const manual=()=>{t.focus();t.select();avisa(document.execCommand('copy')?'Código copiado!':'Segure o campo e toque em Copiar')};
navigator.clipboard?navigator.clipboard.writeText(c).then(()=>avisa('Código copiado! Guarde em um lugar seguro'),manual):manual()};
$('bkr').onclick=()=>{const d=lerCodigo(t.value);
if(!d){avisa(t.value.trim()?'Código incompleto ou inválido':'Cole o código primeiro');return}
if(certeza!==t.value){certeza=t.value;const itens=Object.keys(d.own||{}).length;$('bkr').textContent='CONFIRMAR';avisa(`Achei: ${d.coins} RC e ${itens} ${itens===1?'item':'itens'}. Toque em CONFIRMAR`);return}
Object.assign(SV,d);svSave();
if(!lerCodigo(gerarCodigo())||localStorage.getItem('cubo_sv')!==JSON.stringify(SV)){avisa('O navegador não deixou salvar (modo privado?)');return}
try{sessionStorage.setItem('cubo_ok','1')}catch(e){}location.reload()}}

/* ===== ARMAS DESENHADAS, NOVOS ITENS E MIRA ===== */
var ICW=[];
(()=>{
const L=c=>new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(.18)}),traco=new THREE.LineBasicMaterial({color:0x17110c});
const areia=L(0xc4ad7c),aco=L(0x5d626b),preto=L(0x33353d),mad=L(0x9a5f2e),verde=L(0x5f7d3a),neve=L(0xf2f7ff),azul=L(0x4aa3e0),verm=L(0xc23b32);
const MODC=[];
// monta cada arma uma vez só; as cópias dividem a mesma geometria
function modelo(id){return(MODC[id]||(MODC[id]=agrupa(monta(id)))).clone()}
function agrupa(g){const porMat=new Map(),linhas=[];
g.children.forEach(o=>{o.updateMatrix();const q=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();q.applyMatrix4(o.matrix);(porMat.get(o.material)||porMat.set(o.material,[]).get(o.material)).push(q);
o.children.forEach(l=>linhas.push(l.geometry.clone().applyMatrix4(o.matrix)))});
const junta=(lista,nomes)=>{const r=new THREE.BufferGeometry();nomes.forEach(([n,t])=>{const a=[];lista.forEach(q=>{const v=q.attributes[n].array;for(let i=0;i<v.length;i++)a.push(v[i])});r.setAttribute(n,new THREE.Float32BufferAttribute(a,t))});return r};
const out=new THREE.Group();porMat.forEach((l,m)=>out.add(new THREE.Mesh(junta(l,[['position',3],['normal',3],['uv',2]]),m)));
out.add(new THREE.LineSegments(junta(linhas,[['position',3]]),traco));return out}
function monta(id){const g=new THREE.Group();
const put=(geo,m,x,y,z)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,35),traco));g.add(o);return o};
// perfil lateral: pontos [frente, altura]
const P=(pts,esp,m)=>{const s=new THREE.Shape(pts.map(p=>new THREE.Vector2(p[0],p[1])));return put(new THREE.ExtrudeGeometry(s,{depth:esp,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).translate(0,0,-esp/2).rotateY(Math.PI/2),m,0,0,0)};
const C=(r,len,frente,y,m,r2=r)=>put(new THREE.CylinderGeometry(r2,r,len,10).rotateX(-Math.PI/2),m,0,y,-frente);
const punho=(f,m)=>P([[f-.05,-.06],[f+.06,-.06],[f+.01,-.25],[f-.09,-.24]],.07,m);
if(id===0){P([[-.22,.08],[.52,.08],[.58,.02],[.52,-.07],[.1,-.08],[-.22,-.06]],.13,areia);P([[-.2,.05],[-.2,-.05],[-.36,-.12],[-.5,-.13],[-.5,.04]],.09,areia);P([[-.5,.06],[-.46,.06],[-.46,-.15],[-.5,-.15]],.11,preto);
P([[-.18,.09],[.46,.09],[.46,.12],[-.18,.12]],.07,preto);for(let i=0;i<8;i++)P([[-.14+i*.075,.12],[-.11+i*.075,.12],[-.11+i*.075,.14],[-.14+i*.075,.14]],.08,preto);
P([[.14,-.07],[.27,-.07],[.33,-.3],[.21,-.32]],.075,preto);punho(-.11,preto);C(.032,.36,.74,.02,aco);C(.05,.09,.93,.02,preto);P([[.46,.09],[.54,.09],[.5,.19],[.46,.19]],.04,preto)}
else if(id===1){P([[-.14,.09],[.3,.09],[.32,.05],[.3,0],[-.14,0]],.09,aco);P([[-.14,0],[.22,0],[.2,-.05],[-.1,-.06]],.08,preto);punho(-.07,mad);C(.026,.14,.37,.05,preto);P([[.02,-.06],[.09,-.06],[.07,-.11],[.01,-.11]],.02,preto);P([[-.12,.09],[-.08,.09],[-.08,.12],[-.12,.12]],.05,preto)}
else if(id===2){P([[-.14,.08],[.2,.08],[.2,-.08],[-.14,-.07]],.13,preto);P([[-.14,.05],[-.14,-.06],[-.3,-.15],[-.52,-.18],[-.52,0],[-.3,.04]],.1,mad);C(.048,.8,.6,.045,aco);C(.035,.66,.53,-.05,preto);C(.075,.3,.54,-.05,mad);C(.06,.05,1.02,.045,preto);punho(-.08,mad)}
else if(id===3){P([[-.2,.07],[.42,.07],[.46,-.05],[-.2,-.07]],.11,verde);P([[-.2,.05],[-.3,.03],[-.56,.07],[-.6,-.16],[-.45,-.16],[-.2,-.06]],.09,verde);C(.028,.75,.82,.02,aco);C(.048,.14,1.23,.02,preto);
C(.05,.36,.08,.17,preto);C(.072,.08,.29,.17,preto);C(.065,.07,-.13,.17,preto);C(.055,.01,.335,.17,azul);[0,.16].forEach(f=>P([[f,.07],[f+.04,.07],[f+.04,.13],[f,.13]],.04,aco));punho(-.1,preto);P([[.08,-.06],[.19,-.06],[.19,-.18],[.08,-.18]],.07,preto)}
else if(id===4){put(new THREE.IcosahedronGeometry(.11,1),verde,0,-.05,-.02).scale.y=1.2;C(.001,.001,0,0,verde);put(new THREE.CylinderGeometry(.04,.05,.06,8),aco,0,.1,-.02);P([[-.02,.12],[.1,.1],[.13,-.02],[.11,-.02],[.08,.09],[-.02,.1]],.03,areia);put(new THREE.TorusGeometry(.035,.009,6,12),areia,.05,.13,0)}
else if(id===5){C(.11,.55,.18,.03,azul);C(.13,.08,.48,.03,neve);C(.12,.07,-.1,.03,neve);put(new THREE.IcosahedronGeometry(.09,1),neve,0,.03,-.53);P([[-.1,-.04],[-.4,-.1],[-.42,.04],[-.1,.08]],.08,preto);punho(-.06,preto);punho(.24,verm);put(new THREE.SphereGeometry(.11,12,8),neve,0,.2,-.05)}
else{C(.105,.95,.15,.05,verde);C(.135,.1,.65,.05,preto);C(.13,.14,-.38,.05,preto,.1);C(.075,.16,.76,.05,verm);C(.075,.12,.9,.05,aco,.005);P([[.06,.15],[.2,.15],[.2,.23],[.06,.23]],.04,preto);punho(-.06,preto);punho(.3,preto)}
return g}
// armas novas
const novas=[['sniper',5,20,40,1.3,2.4,45,-1.3,0,[0,-.17,.12],[0,-.08,-.25]],['grenade',1,1,6,.9,.5,70,-.2,0,[0,-.08,.02],[-.1,-.12,-.05]],['snow',6,18,30,.7,2,26,-.55,1,[0,-.17,.08],[0,-.17,-.26]],['rocket',1,3,8,1,2.2,110,-.95,4,[0,-.17,.08],[0,-.17,-.32]]];
novas.forEach(([n,mag,r,rr,rate,rl,dmg,mz,rar,gr,gl],k)=>{const g=new THREE.Group();g.visible=false;P.add(g);const w={n,id:k+3,mag,a:mag,r,rr,rate,rl,pl:1,g,own:0,mz,dmg,rar,b:{mag,rate,rl,dmg},r0:r};applyRar(w);w.a=w.mag;W.push(w);WB.push({n,mag,rate,rl,pl:1,dmg,mz});WP.push(k===3?[.16,1.5,-.3]:[.14,1.42,-.44]);GR.push(gr);GL.push(gl)});
W.forEach((w,i)=>{w.g.children.filter(o=>o!==mf).forEach(o=>w.g.remove(o));w.g.add(modelo(i))});
// arma dos bots com o mesmo traço
const mk0=mkBots;mkBots=function(){mk0();const vazio=new THREE.BoxGeometry(0,0,0);BOTS.forEach(b=>{for(let k=3;k<7;k++){const x=new THREE.Mesh(vazio,preto);x.position.set(.14,1.36,-.56);x.visible=false;b.m.add(x);b.gs.push(x)}b.gs.forEach((x,k)=>{x.geometry=vazio;const m=modelo(k);m.position.z=.2;x.add(m)})})};
// loot
const WI={0:1,1:2,4:0,5:3,6:4,7:5,8:6};
const lm0=lootM;lootM=function(k,r){if(k===2||k===3)return lm0(k,r);const o=new THREE.Group(),m=modelo(WI[k]);m.scale.setScalar(k===6?2.4:1.25);o.add(m);addAura(o,r||0);return o};
const rr0=rollR;rollR=k=>k===6?0:k===7?1:k===8?4:rr0(k);
rollK=()=>{let u=Math.random();for(const[k,p]of[[0,.15],[1,.13],[4,.18],[2,.16],[3,.13],[5,.09],[6,.08],[7,.05],[8,.03]])if((u-=p)<0)return k;return 4};
const ITEM={0:1,1:2,2:'b',3:'s',4:0,5:3,6:4,7:5,8:6},KIND=[4,0,1,5,6,7,8];
function largar(novo){syncInv();if(MAPA.includes(novo)||MAPA.filter(x=>x!==undefined).length<6)return;const i=cur,w=W[i],vaga=MAPA.indexOf(i);if(!w.own||vaga<0)return;
const x=pos.x+Math.sin(yaw)*1.4,z=pos.z+Math.cos(yaw)*1.4;dropLoot(x,z,KIND[i],w.rar);LT[LT.length-1].mun=[w.a,w.r];w.own=0;MAPA[vaga]=typeof novo==='number'?novo:undefined;
if(typeof novo!=='number'){const n=W.findIndex(q=>q.own);if(n>=0)selW(n)}toast('Largou: '+WN[i])}
const gl0=giveLoot;giveLoot=function(k,r){const novo=ITEM[k],cheio=!MAPA.includes(novo);largar(novo);if(cheio&&typeof novo==='number'&&!W[cur].own)setTimeout(()=>{if(W[novo].own)selW(novo)},0);
const mun=nearL&&nearL.mun,novaArma=typeof novo==='number'&&!W[novo].own;if(mun&&novaArma){setTimeout(()=>{if(W[novo].own){W[novo].a=mun[0];W[novo].r=mun[1]}},0)}if(k<5){gl0(k,r);return}const i=WI[k],w=W[i];r=r||0;mis('rar',r);
if(!w.own){w.own=1;w.rar=r;applyRar(w);w.a=w.mag;w.r=w.r0}else{if(r>w.rar){w.rar=r;applyRar(w);w.a=w.mag}w.r=Math.min(w.rr,w.r+(k===6?2:w.r0))}toast(RAR[r].n+': '+WN[i])};
// ícones: o próprio modelo visto de lado
const nomes=['Arma de precisão','Granada','Lança-neve','Lança-foguetes'];WN.push(...nomes);
try{const ic=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});ic.setSize(192,72,false);
ICW=[0,1,2,3,4,5,6].map(i=>{const cena=new THREE.Scene(),m=modelo(i),luz=new THREE.DirectionalLight(0xffffff,.7);luz.position.set(3,4,1);cena.add(m,luz,new THREE.HemisphereLight(0xffffff,0x777788,.7));m.updateMatrixWorld(true);
const bx=new THREE.Box3().setFromObject(m),c=bx.getCenter(new THREE.Vector3()),t=bx.getSize(new THREE.Vector3()),h=Math.max(t.y/2,t.z*3/16)*1.05,cam=new THREE.OrthographicCamera(-h*8/3,h*8/3,h,-h,.1,20);cam.position.set(5,c.y,c.z);cam.lookAt(c);ic.render(cena,cam);return `<image href='${ic.domElement.toDataURL()}' width='32' height='12'/>`});
ic.dispose();if(ic.forceContextLoss)ic.forceContextLoss()}catch(e){console.warn('icones',e)}
[0,1,2].forEach(i=>{if(ICW[i])IC[i]=ICW[i]});
const ik0=ICKf;ICKf=()=>[...ik0(),ICW[3],ICW[4],ICW[5],ICW[6]];LN.push(...nomes);LV.push(...nomes.map(()=>'0 0 32 12'));
// projéteis com explosão
const X=[],FX=[],bola1=new THREE.SphereGeometry(1,12,8);
const s0=shoot;shoot=function(w){if(!(w.id>=4)){s0(w);if(w.id===3&&B.length){B[B.length-1].v.multiplyScalar(2.2);clarao(mfl.position,0xffe08a);som(420,45,.45,'sawtooth');treme=Math.max(treme,.12)}return}
const{f,r}=fr(),mz=new THREE.Vector3(pos.x+f.x*.7+r.x*.16,pos.y+1.42-.45*ch,pos.z+f.z*.7+r.z*.16);if(segW(pos.x,pos.z,mz.x,mz.z,.1,1.3))return;
const v=aimT(f).sub(mz).normalize().multiplyScalar(w.id===4?16:w.id===5?26:30);if(w.id===4)v.y+=4;
const m=w.id===4?modelo(4):new THREE.Mesh(bola1,w.id===5?neve:preto);if(w.id!==4)m.scale.setScalar(w.id===5?.16:.13);m.position.copy(mz);S.add(m);X.push({m,v,id:w.id,dmg:w.dmg,t:w.id===4?1.8:3});clarao(mz,w.id===5?0xbfe6ff:0xffb040);som(w.id===6?160:w.id===5?700:300,50,w.id===6?.5:.2,w.id===6?'sawtooth':'triangle');treme=Math.max(treme,w.id===6?.18:.05)};
tiroBot=(b,alvo,w,id)=>{const q=b.m.position,mz=new THREE.Vector3(q.x,1.4,q.z),v=new THREE.Vector3(alvo.x-q.x,0,alvo.z-q.z),d=v.length();v.normalize();
if(id===3){const m=tracer(true,false);m.position.copy(mz);m.lookAt(mz.clone().add(v));S.add(m);B.push({m,v:v.multiplyScalar(70),t:1,o:b,dmg:28});clarao(mz,0xffe08a);return}
const vel=id===4?14:id===5?22:24;v.multiplyScalar(vel);v.y=id===4?Math.min(7,9*d/vel):id===5?3*d/vel-.3*vel/22:-.2;
const m=id===4?modelo(4):new THREE.Mesh(bola1,id===5?neve:preto);if(id!==4)m.scale.setScalar(id===5?.16:.13);m.position.copy(mz);S.add(m);X.push({m,v,id,dmg:w.dmg*.55,o:b,t:id===4?1.8:3});clarao(mz,id===5?0xbfe6ff:0xffb040)};
function boom(e){const p=e.m.position,raio=e.id===6?5:e.id===4?4.2:1.8;S.remove(e.m);
const gelo=e.id===5,dist=Math.hypot(p.x-pos.x,p.z-pos.z);particula(p,gelo?0xeaf6ff:0xff9a2a,raio*.3,raio,0,.35);particula(p,gelo?0xffffff:0xffe27a,raio*.15,raio*.5,0,.2);
for(let i=0;i<(gelo?14:10);i++)particula(p,gelo?0xffffff:i%2?0x55504c:0xff6a1a,gelo?.1:.3,gelo?.06:i%2?.8:.1,9,gelo?.5:.8,true);
clarao(p,gelo?0xbfe6ff:0xff8a20);som(gelo?900:110,30,gelo?.18:.6,gelo?'triangle':'sawtooth');if(!gelo)treme=Math.max(treme,.45*Math.max(0,1-dist/22));sparks(p.x,p.y,p.z);
if(e.o&&e.o.tm&&!st.dead&&dist<raio&&Math.abs(p.y-pos.y-1)<raio){if(shT<=0){st.hp-=Math.round(e.dmg*(1-.5*dist/raio));hit=.6;st.by=e.o}}sfx('shotgun',Math.max(0,1-Math.hypot(p.x-pos.x,p.z-pos.z)/50));
BOTS.forEach(b=>{if(b.dead||b===e.o)return;const q=b.m.position,d=Math.hypot(q.x-p.x,q.z-p.z);if(d<raio&&Math.abs(p.y-1.2)<raio&&!segW(p.x,p.z,q.x,q.z,.05,1.2))hitB({o:e.o||null,dmg:Math.round(e.dmg*(1-.5*d/raio))},new THREE.Vector3(q.x,1.2,q.z))})}
// partículas, clarão e som
const som=(a,b,d,t)=>{if(AC)tn(AC.currentTime,d,a,b,.22,t)},luzX=new THREE.PointLight(0xffaa44,0,14,2);S.add(luzX);
function clarao(p,cor){luzX.color.setHex(cor);luzX.position.copy(p);luzX.intensity=3}
function particula(p,cor,de,ate,grav,dur,voa){const o=new THREE.Mesh(bola1,new THREE.MeshBasicMaterial({color:cor,transparent:true,depthWrite:false}));o.position.copy(p);o.scale.setScalar(de);S.add(o);
FX.push({o,t:0,de,ate,grav,dur,v:voa?new THREE.Vector3((Math.random()-.5)*8,Math.random()*6,(Math.random()-.5)*8):null})}
// mira
let mirando=false;const bm=$('mira');
const mira=v=>{mirando=v;document.body.classList.toggle('mirando',v)};
if(bm)bm.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();mira(!mirando)});
const u0=upd;upd=function(dt){u0(dt);
const pode=cur===3&&!st.dead&&st.run;if(bm)bm.style.display=pode?'flex':'none';if(!pode&&mirando)mira(false);
if(mirando){pyaw*=.45;ppit*=.45}
const g=W[4];if(g.own&&!g.a&&!g.r){g.own=0;if(cur===4){const n=W.findIndex(q=>q.own);if(n>=0)selW(n)}}
for(let i=X.length-1;i>=0;i--){const e=X[i],p=e.m.position,ox=p.x,oz=p.z;e.t-=dt;e.v.y-=(e.id===4?18:e.id===5?6:0)*dt;p.addScaledVector(e.v,dt);let fim=e.t<=0;
const chaoY=chao(p.x,p.z,p.y+.3)+.12,parede=segW(ox,oz,p.x,p.z,.1,p.y);
if(e.id===4){e.m.rotation.x+=dt*9;if(parede){p.x=ox;p.z=oz;e.v.x*=-.4;e.v.z*=-.4}if(p.y<chaoY){p.y=chaoY;e.v.y=Math.abs(e.v.y)*.35;e.v.x*=.7;e.v.z*=.7}}
else{e.fu=(e.fu||0)-dt;if(e.fu<0){e.fu=.035;particula(p,e.id===6?0x9a948e:0xffffff,.08,e.id===6?.4:.18,0,.45)}}
if(e.id!==4)fim=fim||parede||p.y<chaoY||(e.o&&e.o.tm&&!st.dead&&Math.hypot(p.x-pos.x,p.z-pos.z)<.7)||obs.some(o=>p.y<4.5&&Math.hypot(p.x-o.x,p.z-o.z)<o.r)||BOTS.some(b=>!b.dead&&b!==e.o&&b.tm!==(e.o?e.o.tm:0)&&p.y<2.3&&Math.hypot(p.x-b.m.position.x,p.z-b.m.position.z)<.7);
if(fim){boom(e);X.splice(i,1)}}
luzX.intensity*=Math.max(0,1-dt*14);
for(let i=FX.length-1;i>=0;i--){const e=FX[i];e.t+=dt;const k=e.t/e.dur;e.o.scale.setScalar(e.de+(e.ate-e.de)*Math.min(1,k*1.6));if(e.v){e.v.y-=e.grav*dt;e.o.position.addScaledVector(e.v,dt)}e.o.material.opacity=Math.max(0,.8*(1-k));if(k>=1){S.remove(e.o);e.o.material.dispose();FX.splice(i,1)}}};
const rs0=reset;reset=function(){rs0();MAPA.length=0;W[0].own=1;treme=0;W.slice(3).forEach(w=>{w.own=0;w.rar=WB.length&&w.n==='snow'?1:w.n==='rocket'?4:0;applyRar(w);w.a=w.mag;w.r=w.r0});X.forEach(e=>S.remove(e.m));X.length=0;mira(false)};
})();

{const g=PORTAS.map(p=>[p.col,p.col.x]);g.forEach(([c])=>c.x=1e5);navInit();g.forEach(([c,x])=>c.x=x)}

/* ===== ENVELOPAMENTO DE NATAL ===== */
var WRAPM=null;
function matWrap(){if(WRAPM)return WRAPM;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
x.fillStyle='#c8202c';x.fillRect(0,0,256,256);
x.save();x.rotate(-Math.PI/4);for(let i=-384;i<384;i+=64){x.fillStyle='#f6f1e4';x.fillRect(i,-384,12,768);x.fillStyle='#1f7a45';x.fillRect(i+18,-384,20,768)}x.restore();
const flor=(a,b,r)=>{x.strokeStyle='#fff';x.lineWidth=4;x.lineCap='round';for(let k=0;k<3;k++){const q=k*Math.PI/3,dx=Math.cos(q)*r,dy=Math.sin(q)*r;x.beginPath();x.moveTo(a-dx,b-dy);x.lineTo(a+dx,b+dy);x.stroke()}};
for(let i=0;i<4;i++)for(let j=0;j<4;j++){const a=i*64+(j%2)*32+16,b=j*64+20;if((i+j)%2)flor(a,b,14);else{x.fillStyle='#ffd24a';x.beginPath();x.arc(a,b,8,0,7);x.fill()}}
const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.5,2.5);
return WRAPM=new THREE.MeshLambertMaterial({map:t,emissive:0x2a1010})}
// troca só o material das armas do jogador (o contorno desenhado continua)
function aplicaWrap(on){W.forEach(w=>w.g.traverse(o=>{if(!o.isMesh||o===mf)return;if(!o.userData.arma)o.userData.arma=o.material;o.material=on?matWrap():o.userData.arma}))}
aplicaWrap(SV.wrap);

/* ===== VEGETAÇÃO EM SETORES: a câmera e a sombra pulam o que está fora de vista ===== */
{const CEL=70,m4=new THREE.Matrix4(),v=new THREE.Vector3();
S.children.filter(o=>o.isInstancedMesh&&(o.material.isMeshLambertMaterial||(o.material.isMeshBasicMaterial&&o.geometry.type==='BoxGeometry'))).forEach(im=>{
const geo=im.geometry;if(!geo.boundingSphere)geo.computeBoundingSphere();
const setores=new Map();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m4);v.setFromMatrixPosition(m4);const c=Math.floor(v.x/CEL)+','+Math.floor(v.z/CEL);(setores.get(c)||setores.set(c,[]).get(c)).push(i)}
setores.forEach(ids=>{const g=new THREE.BufferGeometry();g.setIndex(geo.index);for(const n in geo.attributes)g.setAttribute(n,geo.attributes[n]);
const parte=new THREE.InstancedMesh(g,im.material,ids.length),caixa=new THREE.Box3();let folga=0;
ids.forEach((i,k)=>{im.getMatrixAt(i,m4);parte.setMatrixAt(k,m4);const centro=geo.boundingSphere.center.clone().applyMatrix4(m4);caixa.expandByPoint(centro);folga=Math.max(folga,geo.boundingSphere.radius*m4.getMaxScaleOnAxis())});
g.boundingSphere=caixa.getBoundingSphere(new THREE.Sphere());g.boundingSphere.radius+=folga;
parte.castShadow=im.castShadow;parte.receiveShadow=im.receiveShadow;S.add(parte)});
S.remove(im)})}

/* ===== MEDIDOR DE DESEMPENHO ===== */
var MED={n:0,t:0,pior:0,log:0,des:0,mapa:0};
function medir(intervalo,log,des,mapa){const el=$('med');if(!el||!CFG.med||intervalo>1000)return;
MED.n++;MED.t+=intervalo;MED.pior=Math.max(MED.pior,intervalo);MED.log+=log;MED.des+=des;MED.mapa+=mapa;MED.ord=(MED.ord||0)+R.info.render.calls;MED.tri=(MED.tri||0)+R.info.render.triangles;
if(MED.t<500)return;const m=v=>(v/MED.n).toFixed(1),c=R.domElement;
el.textContent=`FPS ${Math.round(MED.n*1000/MED.t)} · pior quadro ${Math.round(MED.pior)} ms\nLógica ${m(MED.log)} ms · Desenho ${m(MED.des)} ms · Mapa ${m(MED.mapa)} ms\nOrdens ${Math.round(MED.ord/MED.n)} · Triângulos ${Math.round(MED.tri/MED.n/1000)} mil\nTela ${c.width}×${c.height} · ${st.run&&!document.body.classList.contains('inlobby')?'partida':'lobby'}`;
MED={n:0,t:0,pior:0,log:0,des:0,mapa:0}}
function medBtn(){const b=$('bmed');if(b){b.textContent=CFG.med?'MEDIDOR: LIGADO':'MEDIDOR: DESLIGADO';b.classList.toggle('on',!!CFG.med)}if($('med'))$('med').style.display=CFG.med?'block':'none'}
if($('bmed'))$('bmed').onclick=()=>{CFG.med=CFG.med?0:1;svCfg();medBtn()};medBtn();

/* ===== ITENS LIBERADOS (todos os disponíveis hoje, uma única vez) ===== */
if(!SV.brinde1){SV.own=SV.own||{};for(let k=1;k<SKM.length;k++)SV.own[k]=1;SV.brinde1=1;svSave();cosDraw();shopBtns()}
try{if(sessionStorage.getItem('cubo_ok')){sessionStorage.removeItem('cubo_ok');setTimeout(()=>avisa(`Progresso restaurado: ${SV.coins} RC`),800)}}catch(e){}
