/* 3D: искры над огнём и бургер, который раскрывается по слоям */
(async()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
const fail=()=>{$('#c3d').hidden=true;$('#c3dAlt').hidden=false;$('#embers').hidden=true};
let T,Room;
try{T=await import('three');({RoomEnvironment:Room}=await import('three/addons/environments/RoomEnvironment.js'))}catch(e){return fail()}
const small=innerWidth<760,DPR=Math.min(devicePixelRatio||1,small?1.6:1.8);
const loop=(el,fn)=>{let on=false,id;const go=n=>{if(!on)return;fn(n/1000);id=requestAnimationFrame(go)};new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was)id=requestAnimationFrame(go)}).observe(el)};
const fit=(r,cam,el)=>{const s=()=>{const w=el.clientWidth,h=el.clientHeight;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();el.dispatchEvent(new Event('fit'))};new ResizeObserver(s).observe(el);s()};

/* ---------- Искры ---------- */
if(!calm)try{
const cv=$('#embers'),r=new T.WebGLRenderer({canvas:cv,alpha:true});r.setPixelRatio(DPR);
const sc=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,60);cam.position.z=12;
const N=small?170:340,g=new T.BufferGeometry(),pos=new Float32Array(N*3),rnd=new Float32Array(N*4);
for(let i=0;i<N;i++){pos.set([(Math.random()-.5)*24,0,(Math.random()-.5)*14],i*3);rnd.set([Math.random(),Math.random(),Math.random(),Math.random()],i*4)}
g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('rnd',new T.BufferAttribute(rnd,4));
const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:0},s:{value:DPR}},
vertexShader:`attribute vec4 rnd;uniform float t,s;varying float v;void main(){float k=fract(rnd.x+t*(.035+rnd.y*.07));vec3 p=position;p.y=mix(-8.,9.,k);p.x+=sin(t*(.5+rnd.z)+rnd.w*20.)*(.4+k*1.8)+k*2.5;p.z+=cos(t*.6+rnd.z*20.)*.8;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=s*(14.+rnd.w*40.)/-q.z;v=smoothstep(0.,.1,k)*(1.-smoothstep(.45,1.,k))*(.55+.45*sin(t*(6.+rnd.y*9.)+rnd.x*40.));}`,
fragmentShader:`varying float v;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(vec3(1.,.28,.06),vec3(1.,.85,.5),smoothstep(.3,.0,d)),a*a*v);}`});
const pts=new T.Points(g,m);pts.frustumCulled=false;sc.add(pts);fit(r,cam,cv);
let mx=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5},{passive:true});
loop(cv,t=>{m.uniforms.t.value=t;cam.position.x+=(mx*2.4-cam.position.x)*.04;cam.lookAt(0,0,0);r.render(sc,cam)});
}catch(e){$('#embers').hidden=true}

/* ---------- Бургер ---------- */
try{
const cv=$('#c3d'),r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});r.setPixelRatio(DPR);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.1,60);
const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(new Room(),.04).texture;sc.environmentIntensity=.5;
const key=new T.DirectionalLight('#ffe2c0',3.1);key.position.set(-4,7,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-4,right:4,top:4.5,bottom:-4.5});key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=5;sc.add(key);
const rim=new T.DirectionalLight('#ff5a2a',3.4);rim.position.set(5,1.5,-5);sc.add(rim);

/* шум */
const hs=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)},mx=(a,b,k)=>a+(b-a)*k,sm=k=>k*k*(3-2*k);
const ns=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=sm(x-X),v=sm(y-Y),w=sm(z-Z),q=(a,b,c)=>hs(X+a,Y+b,Z+c);return mx(mx(mx(q(0,0,0),q(1,0,0),u),mx(q(0,1,0),q(1,1,0),u),v),mx(mx(q(0,0,1),q(1,0,1),u),mx(q(0,1,1),q(1,1,1),u),v),w)};
const fb=(x,y,z)=>ns(x,y,z)*.55+ns(x*2.1,y*2.1,z*2.1)*.3+ns(x*4.3,y*4.3,z*4.3)*.15;
const seg=small?110:170,col=c=>new T.Color(c),lerp=(a,b,k)=>a.clone().lerp(b,Math.max(0,Math.min(1,k)));
const paint=(g,fn)=>{const p=g.attributes.position,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)fn(p.getX(i),p.getY(i),p.getZ(i)).toArray(c,i*3);g.setAttribute('color',new T.BufferAttribute(c,3));return g};
const warp=(g,fn)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const q=fn(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,...q)}g.computeVertexNormals();return g};
/* шов тел вращения: одинаковые нормали на первом и последнем меридиане */
const seam=(g,rows)=>{const n=g.attributes.normal,c=n.count/rows;for(let j=0;j<rows;j++){const a=j,b=(c-1)*rows+j,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}return g};
const lathe=(pts,div=70)=>{const c=new T.CatmullRomCurve3(pts.map(([x,y])=>new T.Vector3(x,y,0)),false,'centripetal').getPoints(div).map(p=>new T.Vector2(Math.max(0,p.x),p.y));const g=new T.LatheGeometry(c,seg);g.userData.rows=c.length;return g};
const mesh=(g,o)=>{const m=new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:!!g.attributes.color,...o}));m.castShadow=m.receiveShadow=true;return m};
const grp=(...a)=>{const g=new T.Group();g.add(...a);return g};

const bun=(pts,top)=>{const g=warp(lathe(pts),(x,y,z)=>{const k=1+(fb(x*1.3+5,y*1.3,z*1.3)-.5)*.045;return[x*k,y*k,z*k]});seam(g,g.userData.rows);
const A=col('#9a4a17'),B=col('#d68a3c'),C=col('#f2d6a0');
return paint(g,(x,y,z)=>{const n=fb(x*3,y*3,z*3);return top?lerp(lerp(C,B,(y-.02)/.16),A,(y-.2+n*.22)/.5):lerp(lerp(B,A,(.2-y)/.3+n*.25),C,(y-.27)/.07)})};
const crust={roughness:.42,clearcoat:.45,clearcoatRoughness:.38,sheen:.3,sheenColor:col('#ffb46a')};

const topBun=()=>{const g=bun([[0,.0],[.6,.0],[1.16,.0],[1.31,.1],[1.31,.27],[1.16,.53],[.82,.74],[.42,.845],[0,.87]],true),b=mesh(g,crust);
const n=190,s=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshPhysicalMaterial({color:'#f6e3b6',roughness:.45,clearcoat:.3}),n),o=new T.Object3D(),p=g.attributes.position,q=g.attributes.normal,rows=g.userData.rows,cols=p.count/rows;let i=0,tr=0;const used=[];
while(i<n&&tr++<9000){const row=Math.floor(rows*(.56+Math.pow(Math.random(),.62)*.43)),k=Math.floor(Math.random()*(cols-1))*rows+row;if(k>=p.count||p.getY(k)<.34)continue;const v=new T.Vector3().fromBufferAttribute(p,k);if(used.some(u=>u.distanceTo(v)<.085))continue;used.push(v);
const d=new T.Vector3().fromBufferAttribute(q,k);o.position.copy(v).addScaledVector(d,.008);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);o.rotateY(Math.random()*6.28);o.scale.set(.028,.016,.046);o.updateMatrix();s.setMatrixAt(i++,o.matrix)}
s.count=i;s.castShadow=true;return grp(b,s)};
const botBun=()=>grp(mesh(bun([[0,0],[.7,0],[1.12,.02],[1.27,.12],[1.27,.25],[1.2,.335],[.8,.345],[0,.345]],false),crust));
const patty=sd=>{const g=warp(lathe([[0,0],[.8,0],[1.2,.03],[1.33,.15],[1.2,.29],[.8,.32],[0,.32]],90),(x,y,z)=>{const r=Math.hypot(x,z),n=fb(x*4+sd,y*4,z*4)-.5,m=fb(x*10+sd,y*10,z*10)-.5,k=1+(n*.15+m*.06)*Math.min(1,r*1.1);return[x*k,y+(n*.11+m*.06)*(y>.16?1:-.6),z*k]});seam(g,g.userData.rows);
const A=col('#1c0b06'),B=col('#6a3219'),C=col('#9c5529');return grp(mesh(paint(g,(x,y,z)=>{const n=fb(x*7+sd,y*7,z*7);return lerp(lerp(A,B,(n-.28)*2.5),C,(n-.62)*3)}),{roughness:.55,clearcoat:.35,clearcoatRoughness:.5}))};
const cheese=(rot,sd)=>{const g=warp(new T.BoxGeometry(2.5,.065,2.5,56,2,56),(x,y,z)=>{const r=Math.hypot(x,z),d=Math.max(0,r-1.2),w=Math.sin(Math.atan2(z,x)*5+sd)*.03;return[x*(1-d*.2),y-Math.pow(d,1.15)*(1.02+w*3)+(fb(x*2+sd,0,z*2)-.5)*.04,z*(1-d*.2)]});const m=mesh(g,{color:'#f08406',roughness:.36,clearcoat:.5,clearcoatRoughness:.3,emissive:col('#7a3000'),emissiveIntensity:.18});m.rotation.y=rot;return grp(m)};
const lettuce=sd=>{const R=small?26:36,A=seg*2,g=new T.PlaneGeometry(1,1,A,R),p=g.attributes.position,c=new Float32Array(p.count*3),a=col('#d7e59a'),b=col('#3f8f2b'),d=col('#7fbf43');
for(let j=0;j<=R;j++)for(let i=0;i<=A;i++){const k=j*(A+1)+i,f=j/R,th=i/A*6.28318,e=1.42+.14*Math.sin(th*3+sd)+.07*Math.sin(th*7+sd*2),r=f*e,u=Math.pow(f,3.2);p.setXYZ(k,Math.cos(th)*r,u*(.15*Math.sin(th*13+sd+f*2)+.09*Math.sin(th*29+sd*3)+.04*Math.sin(th*47))-u*.1+(fb(Math.cos(th)*r*4,sd,Math.sin(th)*r*4)-.5)*.07,Math.sin(th)*r);lerp(lerp(a,d,f*1.5-.35),b,Math.pow(f,5)*.9+(ns(th*9,f*6,sd)-.5)*.3).toArray(c,k*3)}
g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();return grp(mesh(g,{side:T.DoubleSide,roughness:.42,clearcoat:.35,sheen:.2}))};
const disc=(draw)=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.translate(256,256);draw(x);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const slice=(tex,side,R,h,o)=>{const m=new T.Mesh(new T.CylinderGeometry(R,R*.985,h,64),[new T.MeshPhysicalMaterial({color:side,roughness:.25,clearcoat:.7}),...[0,1].map(()=>new T.MeshPhysicalMaterial({map:tex,roughness:.22,clearcoat:.8,clearcoatRoughness:.2}))]);m.castShadow=m.receiveShadow=true;m.position.set(...o);return m};
const tomTex=disc(x=>{x.fillStyle='#b3200f';x.fillRect(-256,-256,512,512);x.fillStyle='#e0402a';x.beginPath();x.arc(0,0,238,0,7);x.fill();for(let i=0;i<7;i++){x.save();x.rotate(i*6.283/7);const g=x.createRadialGradient(0,-140,8,0,-140,80);g.addColorStop(0,'#f59a4a');g.addColorStop(1,'#c22c17');x.fillStyle=g;x.beginPath();x.ellipse(0,-140,52,68,0,0,7);x.fill();x.fillStyle='#f7dc9a';for(let k=0;k<9;k++){x.save();x.translate((Math.random()-.5)*66,-140+(Math.random()-.5)*96);x.rotate(Math.random()*6);x.beginPath();x.ellipse(0,0,5,9,0,0,7);x.fill();x.restore()}x.restore()}x.fillStyle='#f0745a';x.beginPath();x.arc(0,0,44,0,7);x.fill()});
const pikTex=disc(x=>{x.fillStyle='#4c6b1d';x.fillRect(-256,-256,512,512);const g=x.createRadialGradient(0,0,20,0,0,236);g.addColorStop(0,'#c9cf72');g.addColorStop(1,'#93a63c');x.fillStyle=g;x.beginPath();x.arc(0,0,232,0,7);x.fill();x.fillStyle='#e6e3a4';for(let i=0;i<30;i++){const a=i*.209*6,d=70+Math.random()*70;x.save();x.rotate(a);x.translate(0,-d);x.beginPath();x.ellipse(0,0,8,18,0,0,7);x.fill();x.restore()}});
const tomato=()=>{const a=slice(tomTex,'#a81c0d',.72,.12,[-.52,.06,.2]),b=slice(tomTex,'#a81c0d',.7,.12,[.55,.08,.32]),c=slice(tomTex,'#a81c0d',.7,.12,[.06,.15,-.58]);a.rotation.y=1;c.rotation.set(-.07,2,0);b.rotation.z=.05;return grp(a,b,c)};
const pickles=()=>grp(...[[-.6,.42],[.15,.72],[.72,.1],[.35,-.58],[-.42,-.5],[.02,.02]].map(([x,z],i)=>{const m=slice(pikTex,'#46611a',.36,.07,[x,.04+(i%2)*.035,z]);m.rotation.set((i%3-1)*.07,i,(i%2-.5)*.1);return m}));
const onion=()=>grp(...[[-.35,.2,.78],[.4,.32,.66],[.1,-.45,.7],[-.3,.16,.5],[.42,.3,.4],[.08,-.42,.44]].map(([x,z,R],i)=>{const m=mesh(new T.TorusGeometry(R,.055,12,80),{color:i%3===1?'#f2dff0':'#b65a97',roughness:.2,clearcoat:.9,transmission:0,emissive:col('#4a1238'),emissiveIntensity:.12});m.rotation.x=Math.PI/2+(i%3-1)*.05;m.scale.z=1.25;m.position.set(x,.06+(i%2)*.05,z);return m}));

/* снизу вверх: [слой, высота в сборе, подпись] */
const LS=[[botBun(),0],[lettuce(1),.43,'sal'],[tomato(),.5,'tom'],[patty(3),.7],[cheese(.3,1),1.07],[onion(),1.1,'onion'],[patty(11),1.21,'beef'],[cheese(1.05,4),1.58,'ched'],[pickles(),1.62,'pick'],[topBun(),1.7,'bun']];
const B=new T.Group(),P=new T.Group();LS.forEach(([g])=>B.add(g));P.add(B);sc.add(P);
const shadow=new T.Mesh(new T.PlaneGeometry(7,7),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{a:{value:.6}},vertexShader:'varying vec2 u;void main(){u=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float a;void main(){gl_FragColor=vec4(0.,0.,0.,a*smoothstep(.36,.06,length(u)));}'}));shadow.rotation.x=-Math.PI/2;P.add(shadow);

const ul=$('#labels'),labs=LS.map(([,,k],i)=>k?{i,k}:null).filter(Boolean).reverse();
labs.forEach((l,n)=>{l.el=document.createElement('li');ul.append(l.el)});
const name=L=>labs.forEach(l=>{l.el.textContent=LAYERS[l.k][L]});name(+$('#lang').value);addEventListener('lang',e=>name(e.detail));

let wide=true,Z=15.5;const place=()=>{wide=cv.clientWidth>=760;const a=cv.clientWidth/cv.clientHeight;Z=wide?15:Math.max(17,10.6/a);P.position.x=wide?Math.min(1.1,a*.6):0;labs.forEach((l,n)=>{l.left=!wide&&n%2===1})};
cv.addEventListener('fit',place);fit(r,cam,cv);place();
let spin=0,vs=0,drag=null,e=0;
cv.addEventListener('pointerdown',x=>{drag=x.clientX;cv.setPointerCapture(x.pointerId);cv.style.cursor='grabbing'});
cv.addEventListener('pointermove',x=>{if(drag!==null){vs=(x.clientX-drag)*.008;spin+=vs;drag=x.clientX}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{drag=null;cv.style.cursor=''});
const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},v=new T.Vector3(),sec=$('#burger');
const frame=t=>{
const R=sec.getBoundingClientRect(),p=calm?.5:Math.max(0,Math.min(1,-R.top/(R.height-innerHeight||1)));
const goal=calm?1:ss(.1,.42,p)*(1-ss(.8,.97,p));e+=(goal-e)*(calm?1:.12);
if(drag===null){vs*=.94;spin+=vs+(calm?0:.0022)}
B.rotation.y=spin+p*3.4;P.rotation.x=.06+e*.05;P.rotation.z=(1-e)*-.04;
const gap=wide?.4:.43;
LS.forEach(([g,y],i)=>{const float=calm?0:Math.sin(t*1.1+i*.9)*.022*e;g.position.y=y-1.25+e*(i-4.5)*gap+float;g.rotation.y=e*Math.sin(i*1.7)*.5});
shadow.position.y=-1.27-e*4.5*gap;shadow.material.uniforms.a.value=.62-e*.35;
const z=Z+e*(wide?4.6:5.4);cam.position.set(0,z*.135,z);cam.lookAt(0,e*(wide?-.12:.05),0);
r.render(sc,cam);
const W=cv.clientWidth,H=cv.clientHeight;
labs.forEach((l,n)=>{const g=LS[l.i][0],o=ss(.35+n*.06,.62+n*.06,e),side=l.left?-1:1;v.set(0,l.k==='bun'?.4:.1,0).add(g.position).applyMatrix4(P.matrixWorld);v.x+=side*(wide?1.7:1.4);v.project(cam);const x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*H;
l.el.className=l.left?'l':'';l.el.style.opacity=o;
const w=l.el.offsetWidth;let X=l.left?x-w:x;X=Math.max(8,Math.min(W-w-8,X+(1-o)*24*side));l.el.style.transform=`translate(${X}px,${y-14}px)`})};
loop(cv,frame);
}catch(x){console.error(x);fail()}
})();
