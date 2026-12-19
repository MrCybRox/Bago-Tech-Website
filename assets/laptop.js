/* 3D laptop (three.js) */
(()=>{
const stage=document.querySelector('.stage');if(!stage||!window.THREE)return;
const T=THREE,calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let renderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputEncoding=T.sRGBEncoding;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
stage.insertBefore(renderer.domElement,stage.querySelector('.float'));
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,60);

const cnv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const tex=c=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};

/* studio reflections for the metal */
{const[c,g]=cnv(1024,512);const bg=g.createLinearGradient(0,0,0,512);bg.addColorStop(0,'#8d86c8');bg.addColorStop(.5,'#221a4a');bg.addColorStop(1,'#07051a');g.fillStyle=bg;g.fillRect(0,0,1024,512);
 g.filter='blur(14px)';[['#ffffff',90,60,200,90],['#c084fc',420,120,90,230],['#ec4899',700,170,60,200],['#22d3ee',900,150,50,180],['#ffffff',520,20,260,50]].forEach(([f,x,y,w,h])=>{g.fillStyle=f;g.fillRect(x,y,w,h)});
 const t=tex(c);t.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(t).texture;t.dispose();pm.dispose()}
scene.add(new T.AmbientLight(0xffffff,.25));
[[0xffffff,.9,3,6,5],[0xec4899,1.1,-6,2,-3],[0x22d3ee,.9,6,2,-4]].forEach(([c,i,x,y,z])=>{const l=new T.DirectionalLight(c,i);l.position.set(x,y,z);scene.add(l)});

const shape=(w,d,r)=>{const s=new T.Shape(),x=-w/2,y=-d/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s};
/* rounded slab, centred, thickness along z */
const slab=(w,d,h,r,bev)=>{const g=new T.ExtrudeGeometry(shape(w-bev*2,d-bev*2,r),{depth:h-bev*2,bevelThickness:bev,bevelSize:bev,bevelSegments:5,curveSegments:16});g.translate(0,0,-(h-bev*2)/2);return g};
const flat=(w,d,r,mat,y,z=0)=>{const m=new T.Mesh(new T.ShapeGeometry(shape(w,d,r),12),mat);m.rotation.x=-Math.PI/2;m.position.set(0,y,z);return m};

const alu=new T.MeshStandardMaterial({color:0xb4b2d2,metalness:.95,roughness:.28});
const dark=new T.MeshStandardMaterial({color:0x0c0b18,metalness:.5,roughness:.45});
const keyMat=new T.MeshStandardMaterial({color:0x16142a,metalness:.3,roughness:.55});
const lap=new T.Group();scene.add(lap);

/* base */
const base=new T.Mesh(slab(4,2.75,.13,.16,.035),alu);base.rotation.x=-Math.PI/2;lap.add(base);
const TOP=.066;
lap.add(flat(3.66,1.42,.07,dark,TOP+.001,-.42));
/* backlit keyboard */
const rows=[[1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1.6],[1.5,1,1,1,1,1,1,1,1,1,1,1,1,1.1],[1.8,1,1,1,1,1,1,1,1,1,1,1,1.8],[2.3,1,1,1,1,1,1,1,1,1,1,2.3],[1.2,1.2,1.2,1.3,5.2,1.3,1.2,1,1]];
const glow=new T.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.55});
rows.forEach((row,j)=>{const sum=row.reduce((a,b)=>a+b),u=3.54/sum,h=j?.2:.12;let x=-1.77;const z=-1.04+(j?.17+(j-1)*.222+.0:0);
 row.forEach(k=>{const w=k*u-.035;const gl=flat(w+.018,h+.018,.03,glow,TOP+.003,z);gl.position.x=x+k*u/2;lap.add(gl);
  const key=new T.Mesh(slab(w,h,.04,.025,.008),keyMat);key.rotation.x=-Math.PI/2;key.position.set(x+k*u/2,TOP+.018,z);lap.add(key);x+=k*u})});
/* trackpad + speakers + front notch */
lap.add(flat(1.52,.86,.08,new T.MeshStandardMaterial({color:0x8d8ab4,metalness:.9,roughness:.2}),TOP+.002,.82));
lap.add(flat(1.49,.83,.07,new T.MeshStandardMaterial({color:0xa9a6cc,metalness:.85,roughness:.38}),TOP+.004,.82));
const notch=new T.Mesh(slab(.62,.05,.03,.012,.006),dark);notch.position.set(0,.045,1.362);lap.add(notch);

/* lid */
const lid=new T.Group();lid.position.set(0,.09,-1.3);lap.add(lid);
const shell=new T.Mesh(slab(4,2.66,.075,.16,.025),alu);shell.position.y=1.33;lid.add(shell);
const bezel=new T.Mesh(new T.ShapeGeometry(shape(3.92,2.58,.12),16),new T.MeshStandardMaterial({color:0x05040c,metalness:.2,roughness:.2}));bezel.position.set(0,1.33,.039);lid.add(bezel);
const[sc,g]=cnv(1280,820),screenTex=tex(sc);
const screen=new T.Mesh(new T.PlaneGeometry(3.8,2.434),new T.MeshBasicMaterial({map:screenTex,toneMapped:false}));screen.position.set(0,1.335,.041);lid.add(screen);
const lens=new T.Mesh(new T.CircleGeometry(.014,16),new T.MeshBasicMaterial({color:0x2b3a66}));lens.position.set(0,2.585,.042);lid.add(lens);

/* logo on the back of the lid */
const imgF=new Image(),imgM=new Image();
{const bm=new T.Texture(imgM);bm.encoding=T.sRGBEncoding;bm.anisotropy=8;imgM.onload=()=>{bm.needsUpdate=true};
 const m=new T.Mesh(new T.PlaneGeometry(.95,.95),new T.MeshBasicMaterial({map:bm,transparent:true,toneMapped:false}));m.position.set(0,1.33,-.04);m.rotation.y=Math.PI;lid.add(m)}
imgM.src=LOGO_MARK;imgF.src=LOGO_FULL;

/* live screen: services + campaign growth */
const SV=SITE.services.map(s=>s.name),LAB=SV.map(n=>n.replace('Social media management','Social media').replace('Brand identity','Branding'));
const box=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
const text=(s,x,y,size,f='#fff',al='left',wt=700)=>{g.font=`${wt} ${size}px Sora,system-ui,sans-serif`;g.fillStyle=f;g.textAlign=al;g.fillText(s,x,y)};
const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const PK='#f472b6',CY='#22d3ee',VI='#a855f7',GD='#fbbf24',W='rgba(255,255,255,.2)';
/* one small picture per service, drawn in a 458 x 225 area */
const VIS=[
 t=>{const on=Math.floor(t/260)%28;for(let i=0;i<28;i++){const x=(i%7)*66,y=(i/7|0)*58;box(x,y,56,46,10,i===on?PK:[3,10,17,22].includes(i)?CY:W)}},
 t=>{box(169,0,120,225,22,'#06051a');box(177,10,104,205,16,'#5b21b6');dot(229,100,32,'#fff');g.fillStyle='#5b21b6';g.beginPath();g.moveTo(221,85);g.lineTo(245,100);g.lineTo(221,115);g.fill();box(185,168,70,9,4,'#fff');box(185,186,46,9,4,CY);
  for(let k=0;k<3;k++){const p=((t/900+k/3)%1);g.globalAlpha*=1-p;text('♥',300+Math.sin(p*7+k)*12,190-p*150,26,PK,'center');g.globalAlpha/=Math.max(1-p,.01)}
  box(10,70,130,42,21,'rgba(255,255,255,.14)');text('12K views',75,98,19,'#fff','center');box(318,100,130,42,21,'rgba(255,255,255,.14)');text('+3K likes',383,128,19,'#fff','center')},
 t=>{box(105,0,248,225,18,'#fff');box(117,14,224,98,10,PK);dot(132,128,11,'#4c1fd6');box(152,122,90,9,4,'#c9c5e8');box(117,146,150,9,4,'#c9c5e8');box(117,170,224,40,12,'#4c1fd6');text('Learn more',229,197,19,'#fff','center');
  const s=1+.12*Math.sin(t/260);g.save();g.translate(380,60);g.scale(s,s);dot(0,0,24,'#1877f2');text('👍',0,9,24,'#fff','center');g.restore();box(20,100,100,40,20,'rgba(255,255,255,.14)');text('1.8K',70,127,19,'#fff','center')},
 t=>{box(0,6,458,56,28,'#fff');dot(36,34,10,'rgba(0,0,0,0)');g.strokeStyle='#4c1fd6';g.lineWidth=4;g.beginPath();g.arc(34,32,9,0,7);g.moveTo(41,39);g.lineTo(49,47);g.stroke();text('best shop near me',68,43,21,'#342b66','left',600);
  box(0,84,458,141,18,'rgba(255,255,255,.12)');box(20,102,50,26,8,GD);text('Ad',45,121,16,'#3b2c00','center');box(84,106,230,16,6,'#fff');box(20,144,390,9,4,W);box(20,164,340,9,4,W);box(20,190,100,26,13,CY);text('Call now',70,209,15,'#07203a','center');
  g.globalAlpha*=.6+.4*Math.sin(t/300);box(380,98,58,30,15,PK);text('#1',409,120,19,'#fff','center')},
 t=>{box(95,35,268,160,26,'#1d1a44');box(150,12,80,34,10,'#1d1a44');dot(229,115,58,'#0b0924');dot(229,115,42,'#312e81');dot(229,115,24,'#22d3ee');dot(218,104,8,'#fff');dot(325,66,9,(Math.floor(t/500)%2)?'#ff4f6a':'rgba(255,79,106,.25)');text('REC',300,72,15,'#fff','right');
  box(18,150,120,42,21,'rgba(255,255,255,.14)');text('Reels',78,178,19,'#fff','center');box(320,140,120,42,21,'rgba(255,255,255,.14)');text('Photos',380,168,19,'#fff','center')},
 t=>{box(100,0,258,225,16,'#fff');box(122,22,150,16,6,'#4c1fd6');const n=Math.floor(t/120)%40;[0,1,2,3,4,5].forEach(i=>box(122,58+i*26,[214,200,214,120,206,170][i]*Math.min(1,Math.max(0,(n-i*5)/6)),8,4,i===3?PK:'#c9c5e8'));const x=122+((n%30)/30)*200;dot(x,70,0,'#000');box(300,150,100,12,6,GD)},
 t=>{const img=imgM;if(img.complete&&img.naturalWidth)g.drawImage(img,129,0,200,200);[['#2a9bd0'],['#e8661e'],['#7c3aed'],['#ec4899'],['#22d3ee']].forEach((c,i)=>dot(153+i*38,214,13,c[0]))},
 t=>{box(15,0,428,225,16,'#0b0924');g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;g.stroke();[0,1,2].forEach(i=>dot(36+i*20,24,6,['#ff6b81',GD,'#46d39a'][i]));box(15,44,428,2,0,'rgba(255,255,255,.15)');
  const n=Math.floor(t/140);[[40,60,CY],[70,110,PK],[70,150,VI],[40,90,'#fff'],[70,130,CY],[70,70,PK],[40,100,'#fff']].forEach(([x,w,c],i)=>{const k=Math.min(1,Math.max(0,(n%14-i)/2));box(34+x,62+i*22,w*k+1,10,5,c)});box(300,66,118,120,12,'rgba(255,255,255,.1)');text('</>',359,140,34,CY,'center')},
 t=>{box(60,70,150,150,20,'#fff');g.strokeStyle='#fff';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(98,90);g.arcTo(98,20,135,20,37);g.arcTo(172,20,172,90,37);g.lineTo(172,90);g.stroke();g.strokeStyle='#0f766e';g.lineWidth=12;g.beginPath();g.moveTo(98,150);g.lineTo(115,167);g.lineTo(150,126);g.stroke();
  [0,1].forEach(i=>{box(250+i*100,30+((i?6:0)),88,90,14,'#fff');box(258+i*100,38+(i?6:0),72,44,8,i?PK:CY);box(258+i*100,92+(i?6:0),48,8,4,'#c9c5e8')});const s=1+.15*Math.sin(t/300);g.save();g.translate(400,175);g.scale(s,s);dot(0,0,26,'#ec4899');text('3',0,9,24,'#fff','center');g.restore();box(250,150,110,40,20,'#0f766e');text('Buy now',305,177,18,'#fff','center')}
];
function paint(t){
 const bg=g.createLinearGradient(0,0,1280,820);bg.addColorStop(0,'#241066');bg.addColorStop(.55,'#0b0824');bg.addColorStop(1,'#4a0f5e');g.fillStyle=bg;g.fillRect(0,0,1280,820);
 if(imgF.complete&&imgF.naturalWidth){const h=62,w=h*imgF.naturalWidth/imgF.naturalHeight;g.drawImage(imgF,60,34,w,h)}
 box(920,48,300,46,23,'rgba(255,255,255,.1)');text(SITE.tagline,1070,79,22,'#d9cfff','center',600);
 text('We help your brand',60,196,56);const gr=g.createLinearGradient(60,0,640,0);gr.addColorStop(0,'#c084fc');gr.addColorStop(.6,'#f472b6');gr.addColorStop(1,'#22d3ee');text('get noticed.',60,262,64,gr,'left',800);
 const n=SV.length,cur=Math.floor(t/2600)%n;let x=60,y=300;
 LAB.forEach((s,i)=>{g.font='600 21px Sora,system-ui,sans-serif';const w=g.measureText(s).width+38;if(x+w>650){x=60;y+=52}
  if(i===cur){const ag=g.createLinearGradient(x,0,x+w,0);ag.addColorStop(0,'#6d28d9');ag.addColorStop(1,'#db2777');box(x,y,w,41,20,ag)}else box(x,y,w,41,20,'rgba(255,255,255,.11)');
  text(s,x+19,y+28,21,i===cur?'#fff':'#cbbff5','left',i===cur?700:600);x+=w+10});
 box(700,130,520,330,28,'rgba(255,255,255,.09)');text(SV[cur],732,182,30);
 const ph=(t%2600)/2600,fade=Math.min(1,ph*6)*Math.min(1,(1-ph)*6);g.save();g.translate(732,206+(1-Math.min(1,ph*6))*16);g.globalAlpha=fade;(VIS[cur]||VIS[0])(t);g.restore();g.globalAlpha=1;
 box(60,488,1160,282,26,'rgba(255,255,255,.07)');text('Campaign growth',92,544,28,'#c9bfff','left',600);box(1040,508,150,44,22,'rgba(34,211,238,.2)');text('+248%',1115,539,26,'#67e8f9','center',800);
 const line=k=>735-k*10+Math.sin(k*.9+t/700)*16-Math.sin(k*.35)*14;
 const fill=g.createLinearGradient(0,570,0,760);fill.addColorStop(0,'rgba(236,72,153,.5)');fill.addColorStop(1,'rgba(236,72,153,0)');
 const p=new Path2D();for(let k=0;k<=12;k++)p[k?'lineTo':'moveTo'](100+k*90,line(k));
 g.beginPath();for(let k=0;k<=12;k++)g.lineTo(100+k*90,line(k));g.lineTo(1180,760);g.lineTo(100,760);g.fillStyle=fill;g.fill();g.strokeStyle='#f472b6';g.lineWidth=7;g.lineJoin='round';g.lineCap='round';g.stroke(p);
 screenTex.needsUpdate=true}

/* size, spin, drag */
const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);cam.aspect=w/h;
 const tan=Math.tan(cam.fov*Math.PI/360),dist=Math.max(9,2.75/(tan*cam.aspect));
 cam.position.set(0,1+dist*.3,dist*.955);cam.lookAt(0,.95,0);cam.updateProjectionMatrix()};
new ResizeObserver(()=>{fit();renderer.render(scene,cam)}).observe(stage);
let a=-.42,v=0,drag=false,x=0,seen=true,last=0,lastPaint=-999,start=0;
stage.addEventListener('pointerdown',e=>{drag=true;x=e.clientX;v=0;stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-x)*.008;a+=d;v=Math.max(-.07,Math.min(.07,d));x=e.clientX});
['pointerup','pointercancel'].forEach(n=>stage.addEventListener(n,()=>drag=false));
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(stage);
function frame(t){
 requestAnimationFrame(frame);if(!seen){last=t;return}
 start=start||t;const dt=Math.min(t-(last||t),50)/16.7;last=t;
 const open=calm?1:1-Math.pow(1-Math.min((t-start)/1800,1),3);
 lid.rotation.x=Math.PI/2-open*(Math.PI/2+.2);
 if(!drag&&!calm){a+=((Math.cos(a)>.6?.0028:.016)+v)*dt;v*=Math.pow(.93,dt)}
 lap.rotation.y=a;lap.position.y=calm?0:Math.sin(t/1100)*.06;
 if(t-lastPaint>(calm?2200:66)){paint(t);lastPaint=t}
 renderer.render(scene,cam)}
paint(0);requestAnimationFrame(frame);
})();
