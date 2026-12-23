// Textured-gouache illustration engine: flat lineless shapes, even hand-placed dashes, airbrushed light, real parallax camera.
const W=1080,H=1920;
const C={ // midnight indigo + saffron + rose clay + plum + ivory; green/teal are reserved for life
 white:'#FCF5E6',cream:'#F5E9D2',paper:'#E2D2B8',paper2:'#B9A68F',ash:'#A99FA9',mist:'#B7C6E4',mint:'#B7C6E4',
 ind:'#2B3D7C',ind2:'#1B2A5C',ind3:'#40589C',indL:'#8FA3D4',night:'#121C45',night2:'#263874',slate:'#6079A6',slateD:'#36456F',deep:'#111A40',ink:'#151932',black:'#0A0E22',
 plum:'#5C3560',plumD:'#3A2146',plumL:'#93688F',rose:'#DDA294',terra:'#C97264',terraD:'#99495A',brown:'#54293C',
 gold:'#EFB348',amber:'#FBD88F',ochre:'#CF883A',sand:'#E7C99C',sandD:'#BC8C66',wood:'#B07F58',woodD:'#69413A',sky:'#F1C79B',sky2:'#C98C86',
 leaf:'#9CC77C',green:'#3F8A66',green2:'#23695C',dg:'#124650',grey:'#A99FA9',olive:'#8E9A55'};
let seed=1;const srand=s=>seed=((s*7919+17)%2147483646)+1;
const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=(seed-1)/2147483646;return b===undefined?r*a:a+r*(b-a)};
const pick=a=>a[Math.floor(R(a.length-1e-6))];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,u)=>a+(b-a)*u;
const eo=x=>1-Math.pow(1-cl(x),3),ss=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)},back=x=>{x=cl(x);return 1+2.0*Math.pow(x-1,3)+1.0*Math.pow(x-1,2)};
// acted motion: eased keys with holds [[t,v],...]; dr = slow organic drift that never visibly loops
const act=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0])return mix(k[i-1][1],k[i][1],ss((t-k[i-1][0])/(k[i][0]-k[i-1][0])));return k[k.length-1][1]};
const dr=(t,s=0,f=1)=>.55*Math.sin(t*f*.9+s*2.1)+.3*Math.sin(t*f*1.43+s*4.7)+.15*Math.sin(t*f*2.3+s);

// ---------- paths with automatic bounding boxes
const SVG=document.createElementNS('http://www.w3.org/2000/svg','svg'),SP=document.createElementNS('http://www.w3.org/2000/svg','path');SVG.style.cssText='position:absolute;width:0;height:0';SVG.append(SP);
const box=(p,x,y,w,h)=>(p.bb=[x-2,y-2,w+4,h+4],p);
const P=s=>{if(s instanceof Path2D)return s;const p=new Path2D(s);if(!SVG.isConnected)document.documentElement.append(SVG);SP.setAttribute('d',s);const b=SP.getBBox();return box(p,b.x,b.y,b.width,b.height)};
const rect=(x,y,w,h,r=0)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return box(p,x,y,w,h)};
const ell=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);const m=r?Math.max(a,b):0;return box(p,x-(m||a),y-(m||b),2*(m||a),2*(m||b))};
const poly=a=>P('M'+a.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join('L')+'Z');
const spline=(pts,close)=>{const n=pts.length,g=i=>close?pts[(i+n)%n]:pts[cl(i,0,n-1)];let d=`M${pts[0]}`;for(let i=0;i<(close?n:n-1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)},${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)},${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0].toFixed(1)},${c[1].toFixed(1)}`}return d+(close?'Z':'')};
const arch=(x,y,w,h)=>P(`M${x},${y+h}V${y+w*.62}C${x},${y+w*.28} ${x+w*.3},${y+w*.16} ${x+w/2},${y}C${x+w*.7},${y+w*.16} ${x+w},${y+w*.28} ${x+w},${y+w*.62}V${y+h}Z`);
const FULL=[0,0,W,H]; // extent of the layer being painted; set by L()
const fill=(g,p,c)=>{g.fillStyle=c;g.fill(P(p))};
const line=(g,p,c,w=4)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(P(p))};
const clip=(g,p,f)=>{g.save();g.clip(P(p));f(g);g.restore()};
// A(shape): fill + textures clipped inside it
const A=(g,p,c,...tx)=>{p=P(p);if(c)fill(g,p,c);if(tx.length){g.save();g.clip(p);tx.forEach(t=>t(g,p.bb,p));g.restore()}return p};
const at=(g,x,y,s,r,f)=>{const o=g.free;g.free=1;g.save();g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(...s);else g.scale(s,s);f(g);g.restore();g.free=o};
const mirror=(g,f)=>{f(g,0);at(g,W,0,[-1,1],0,g=>f(g,1))};

// ---------- even hand-placed marks (jittered rows, never random noise)
// o: gx,gy spacing; l length; w width; a angle (number or fn(x,y)); wt(u,v) density; sc(v) perspective scale
function field(g,[x,y,w,h],col,o={}){const{gx=16,gy=18,l=9,w:lw=3,a=Math.PI/2,j=.18,wt,sc}=o;const X1=g.free?x+w:Math.min(x+w,FULL[0]+FULL[2]+20),Y1=g.free?y+h:Math.min(y+h,FULL[1]+FULL[3]+20),y0=y;g.strokeStyle=col;g.lineCap='round';g.lineWidth=lw;if(!sc)g.beginPath();
 for(let Y=y,r=0;Y<Y1;r++){const v=(Y-y0)/h,k=sc?sc(v):1;if(sc){g.lineWidth=lw*k;g.beginPath()}for(let X=x+(r%2)*gx*k/2;X<X1;X+=gx*k){const px=X+R(-.34,.34)*gx*k,py=Y+R(-.36,.36)*gy*k,q=R(),L=l*k*R(.6,1.3),d=(typeof a==='function'?a(px,py):a)+R(-j,j);if(wt&&q>wt((px-x)/w,(py-y0)/h))continue;const c=Math.cos(d)*L/2,s=Math.sin(d)*L/2;g.moveTo(px-c,py-s);g.lineTo(px+c,py+s)}if(sc)g.stroke();Y+=gy*k}if(!sc)g.stroke()}
function pebbles(g,[x,y,w,h],col,gap=11,r=3.4,wt){g.fillStyle=col;g.beginPath();let k=0;for(let Y=y;Y<y+h;Y+=gap*.86,k++)for(let X=x+(k%2)*gap/2;X<x+w;X+=gap){const a=X+R(-.24,.24)*gap,b=Y+R(-.24,.24)*gap,s=r*R(.75,1.2),z=R();if(wt&&z>wt((a-x)/w,(b-y)/h))continue;g.moveTo(a+s,b);g.ellipse(a,b,s,s*R(.62,.95),R(3),0,7)}g.fill()}
function squig(g,[x,y,w,h],col,gap=13,lw=3){g.strokeStyle=col;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.beginPath();let k=0;for(let Y=y;Y<y+h;Y+=gap*.9,k++)for(let X=x+(k%2)*gap/2;X<x+w;X+=gap){let a=X+R(-3,3),b=Y+R(-3,3),d=R(6.28);g.moveTo(a,b);for(let i=0;i<3;i++){d+=R(-1.3,1.3);a+=Math.cos(d)*gap*.42;b+=Math.sin(d)*gap*.42;g.lineTo(a,b)}}g.stroke()}
// flowing broken wood grain
function grain(g,[x,y,w,h],col,gap=9,lw=2.4,amp=9,L=60){g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';g.beginPath();const f=R(6);for(let Y=y-amp;Y<y+h+amp;Y+=gap)for(let X=x-R(L);X<x+w;){const l=L*R(.35,1.3),o=X=>Y+Math.sin(X*.007+f+Y*.004)*amp+Math.sin(X*.021+Y*.02)*amp*.3;g.moveTo(X,o(X));g.quadraticCurveTo(X+l/2,o(X+l/2)+R(-1.5,1.5),X+l,o(X+l));X+=l+L*R(.12,.4)}g.stroke()}

// ---------- light: airbrushed gradients dissolved into fine grain
const NS=512;let NZ;
function noiseInit(){const k=seed;srand(5);const a=Float32Array.from({length:NS*NS},()=>R()),b=new Float32Array(NS*NS),h=new Uint32Array(4098);for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){let v=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)v+=a[((y+j)&511)*NS+((x+i)&511)]*(i?1:2.6)*(j?1:2.6);v/=21.16;b[y*NS+x]=v;h[1+(v*4096|0)]++}for(let i=1;i<4098;i++)h[i]+=h[i-1];NZ=b.map(v=>h[v*4096|0]/(NS*NS));seed=k}
const rgba=(h,a)=>h[0]!=='#'?h:`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
function grainy(g,[x,y,w,h],paint,p,o=1,sf=.55){if(!NZ)noiseInit();const m=60,x1=Math.min(x+w,FULL[0]+FULL[2]+m),y1=Math.min(y+h,FULL[1]+FULL[3]+m);
 if(!g.free){x=Math.max(x,FULL[0]-m);y=Math.max(y,FULL[1]-m)}x=Math.floor(x);y=Math.floor(y);w=Math.ceil((g.free?x+w:x1)-x);h=Math.ceil((g.free?y+h:y1)-y);if(w<1||h<1)return;
 const c=new OffscreenCanvas(w,h),k=c.getContext('2d',{willReadFrequently:true});k.translate(-x,-y);paint(k);const im=k.getImageData(0,0,w,h),d=im.data,ox=R(NS)|0,oy=R(NS)|0;
 for(let j=0;j<h;j++)for(let i=0,q=j*w*4+3,r=((j+oy)&511)*NS;i<w;i++,q+=4){const a=d[q]/255;if(a){const v=a+(.5-NZ[r+((i+ox)&511)])*sf*Math.min(1,a*4,(1-a)*4);d[q]=v<=0?0:v>=1?255:v*255}}
 k.putImageData(im,0,0);g.save();if(p)g.clip(P(p));g.globalAlpha*=o;g.drawImage(c,x,y);g.restore()}
// local-coordinate drawing (inside at()) must not be clamped to the layer extent
const lin=(g,bb,c,[x0,y0,x1,y1],a0,a1,p)=>grainy(g,bb,k=>{const G=k.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,rgba(c,a0));G.addColorStop(1,rgba(c,a1));k.fillStyle=G;k.fillRect(...bb)},p);
const rad=(g,x,y,r,c,a=1,ry=1,p)=>grainy(g,[x-r,y-r*ry,2*r,2*r*ry],k=>{k.translate(x,y);k.scale(1,ry);const G=k.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,rgba(c,a));G.addColorStop(.5,rgba(c,a*.4));G.addColorStop(1,rgba(c,0));k.fillStyle=G;k.fillRect(-r,-r,2*r,2*r)},p);
const cast=(g,p,dx,dy,bl=12,a=.45,c='#0c1234',on)=>{p=P(p);const[x,y,w,h]=p.bb,m=bl*3;grainy(g,[x+dx-m,y+dy-m,w+2*m,h+2*m],k=>{k.filter=`blur(${bl}px)`;k.translate(dx,dy);k.fillStyle=rgba(c,a);k.fill(p)},on,1,.6)};
const soft=(g,p,c,a,bl=10)=>{p=P(p);const[x,y,w,h]=p.bb,m=bl*3;grainy(g,[x-m,y-m,w+2*m,h+2*m],k=>{k.filter=`blur(${bl}px)`;k.fillStyle=rgba(c,a);k.fill(p)},null,1,.6)};
const glow=(g,x,y,r,c,a,ry=1)=>{g.save();g.translate(x,y);g.scale(1,ry);const G=g.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,rgba(c,a));G.addColorStop(.4,rgba(c,a*.45));G.addColorStop(.7,rgba(c,a*.13));G.addColorStop(1,rgba(c,0));g.fillStyle=G;g.fillRect(-r,-r,2*r,2*r);g.restore()};
const T={
 lin:(c,[x0,y0,x1,y1],a0=0,a1=.8)=>(g,[x,y,w,h])=>lin(g,[x,y,w,h],c,[x+x0*w,y+y0*h,x+x1*w,y+y1*h],a0,a1),
 rad:(c,x,y,r,a=.8,ry=1)=>g=>rad(g,x,y,r,c,a,ry),
 // form shading that follows the silhouette: the part not covered by the shape shifted by dx,dy
 form:(c,dx,dy,bl=16,a=.8)=>(g,bb,p)=>grainy(g,bb,k=>{k.filter=`blur(${bl}px)`;k.fillStyle=rgba(c,a);k.fillRect(bb[0]-300,bb[1]-300,bb[2]+600,bb[3]+600);k.globalCompositeOperation='destination-out';k.translate(dx,dy);k.fillStyle='#000';k.fill(p)}),
 mott:(c,a=.16)=>(g,bb)=>{grainy(g,bb,k=>{k.fillStyle=rgba(c,a);k.fillRect(...bb)},null,1,.8);const n=Math.min(26,bb[2]*bb[3]/9e4);for(let i=0;i<n;i++)rad(g,bb[0]+R(bb[2]),bb[1]+R(bb[3]),R(140,330),c,a*.8)},
 fibre:(c,k=1)=>(g,bb)=>field(g,bb,c,{gx:34/k,gy:30/k,l:9,w:1.6,j:3}),
 field:(c,o)=>(g,bb)=>field(g,bb,c,o), peb:(...a)=>(g,bb)=>pebbles(g,bb,...a), squig:(...a)=>(g,bb)=>squig(g,bb,...a), grain:(...a)=>(g,bb)=>grain(g,bb,...a),
 knit:(l=C.leaf,d=C.deep,gap=11,r=3.3)=>(g,bb)=>{pebbles(g,bb,d,gap,r*1.25);pebbles(g,bb,l,gap,r)},
 brick:(c,h=24,w=58)=>(g,[x,y,W,H])=>{g.save();g.globalAlpha*=.42;g.strokeStyle=c;g.lineWidth=2.2;g.lineCap='round';g.beginPath();for(let j=0,Y=y;Y<y+H;Y+=h,j++)for(let X=x+(j%2)*w/2-w;X<x+W;X+=w){if(R()<.8){g.moveTo(X+5,Y+R(-1,1));g.lineTo(X+w-6,Y+R(-1,1))}if(R()<.7){g.moveTo(X,Y+5);g.lineTo(X,Y+h-5)}}g.stroke();g.restore()},
 rib:(c,gap=9,w=3,a=0)=>(g,[x,y,W,H])=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let X=x-Math.abs(a)*H;X<x+W+Math.abs(a)*H;X+=gap){g.moveTo(X,y);g.lineTo(X+a*H+R(-1,1),y+H)}g.stroke()},
};
// ---------- layers & camera
let LAY,CAMS,LSEED;const D=[];
const camE=u=>.3*u+.7*(u*u*(3-2*u)); // eased start/end, never quite still
function camAt(k,u){let i=0;while(i<k.length-2&&u>k[i+1][0])i++;const a=k[i],b=k[i+1],v=k.length>2?ss((u-a[0])/(b[0]-a[0]))*.7+.3*cl((u-a[0])/(b[0]-a[0])):camE(cl((u-a[0])/(b[0]-a[0])));return[1,2,3,4].map(n=>mix(a[n]??(n==1?1:0),b[n]??(n==1?1:0),v))}
const xf=(p,[k,x,y,r])=>({kk:1+(k-1)*p,x:x*p,y:y*p,r});
let PADX=0;function extent(p,keys){let a=1e9,b=1e9,c=-1e9,d=-1e9,m=1;for(let i=0;i<=30;i++){const{kk,x,y,r}=xf(p,camAt(keys,i/30)),s=Math.abs(Math.sin(r)),q=Math.cos(r),hw=(W/2*q+H/2*s)/kk,hh=(H/2*q+W/2*s)/kk;a=Math.min(a,W/2+x-hw);c=Math.max(c,W/2+x+hw);b=Math.min(b,H/2+y-hh);d=Math.max(d,H/2+y+hh);m=Math.max(m,kk)}const M=56,N=M+PADX;return[Math.floor(a-N),Math.floor(b-M),Math.ceil(c-a+2*N),Math.ceil(d-b+2*M),Math.min(m,1.6)]}
function raster(p,fn,sd){const e=extent(p,CAMS);FULL.splice(0,4,...e.slice(0,4));const s=e[4],c=new OffscreenCanvas(Math.ceil(e[2]*s),Math.ceil(e[3]*s)),g=c.getContext('2d');g.scale(s,s);g.translate(-e[0],-e[1]);srand(sd);fn(g);return{c,e:e.slice(0,4)}}
// scene(end, camera keys [[u,zoom,x,y,roll],...], make(L,Y)); parallax p: <1 far, 1 subject, >1 foreground
const scene=(end,keys,make)=>{const id=D.length+1;D.push({end,keys,make:()=>{LAY=[];CAMS=keys;let n=0;make((p,fn,a,sd)=>{n++;PADX=0;if(a)for(let q=0;q<=6;q+=.25)PADX=Math.max(PADX,Math.abs(a(q,q/6).x||0));PADX=Math.min(170,PADX);LAY.push({p,a,...raster(p,fn,sd||id*131+n*7)})},(p,d)=>LAY.push({p,d}));return LAY}})};
// small pre-rendered cut-out, origin at (ox,oy)
function sprite(w,h,ox,oy,fn,sd=1,res=1){const c=new OffscreenCanvas(w*res,h*res),g=c.getContext('2d'),f=[...FULL];FULL.splice(0,4,-ox,-oy,w,h);g.scale(res,res);g.translate(ox,oy);g.free=1;srand(sd);fn(g);FULL.splice(0,4,...f);return{c,w,h,ox,oy}}
const put=(g,s,x,y,r=0,k=1,ky=k)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(k,ky);g.drawImage(s.c,-s.ox,-s.oy,s.w,s.h);g.restore()};
function drawLayer(g,l,t,u){if(l.d)return l.d(g,t,u);const m=l.a?l.a(t,u):{},px=m.px??W/2,py=m.py??H/2;if(m.gco)g.globalCompositeOperation=m.gco;g.globalAlpha=m.o??1;g.translate(px+(m.x||0),py+(m.y||0));if(m.r)g.rotate(m.r);if(m.k)g.transform(1,0,m.k,1,0,0);g.scale((m.s??1)*(m.sx??1),(m.s??1)*(m.sy??1));g.drawImage(l.c,l.e[0]-px,l.e[1]-py,l.e[2],l.e[3])}
// ---------- finish: paper grain + vignette, captions, title
let GR;function grainTex(){GR=new OffscreenCanvas(W,H);const g=GR.getContext('2d'),d=g.createImageData(W,H);srand(77);for(let i=0;i<d.data.length;i+=4){const v=R()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=R(0,15)}g.putImageData(d,0,0);const v=g.createRadialGradient(W/2,H*.46,W*.6,W/2,H*.46,H*.68);v.addColorStop(0,'rgba(12,14,44,0)');v.addColorStop(1,'rgba(12,14,44,.36)');g.fillStyle=v;g.fillRect(0,0,W,H)}
function badge(g,txt,y,font,col,h,pad,base){g.font=font;g.textAlign='center';g.textBaseline='alphabetic';g.letterSpacing='0px';const w=g.measureText(txt).width+pad*2;g.fillStyle='#050807';g.fillRect(Math.round(W/2-w/2),y,Math.round(w),h);g.fillStyle=col;g.fillText(txt,W/2,y+h*base)}
function captions(g,t){const c=CAPS.find(c=>t>=c[0]&&t<c[1]);if(!c)return;const[,,txt,ref]=c;if(ref){g.direction='rtl';badge(g,txt,1318,'72px AmiriQ','#fff',142,26,.62);g.direction='ltr';badge(g,ref,1472,'italic 400 36px RobotoC','#F0DF4E',56,16,.71)}else{g.direction='ltr';const ls=txt.split('|');ls.forEach((s,i)=>badge(g,s,1370+i*82-(ls.length-1)*41,'400 49px RobotoC','#fff',74,18,.69))}}
function title(g,t){const o=1-ss((t-1.85)/.55);if(o<=0)return;g.save();g.globalAlpha=o;g.fillStyle=C.white;g.textAlign='center';g.direction='ltr';g.shadowColor='rgba(8,10,36,.75)';g.shadowBlur=26;g.font='700 130px Josefin';g.letterSpacing='-3px';g.fillText('THREE DUAS.',W/2,262);g.fillText('ONE ANSWER.',W/2,386);g.shadowBlur=0;g.fillStyle=C.gold;g.fillRect(150,424,780,5);g.shadowBlur=16;g.fillStyle=C.white;g.letterSpacing='1px';g.font='600 50px Josefin';g.fillText('SURAH AL-ANBIYA 21:83–90',W/2,490);g.restore()}
let cur=-1,LY;const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);const G=cv.getContext('2d');
function frame(t){let i=D.findIndex(s=>t<s.end);if(i<0)i=D.length-1;const s=D[i],st=i?D[i-1].end:0;if(cur!==i){cur=i;LY=s.make()}
 const lt=t-st,u=cl(lt/(s.end-st)),cam=camAt(s.keys,u);
 G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.fillStyle='#0d1435';G.fillRect(0,0,W,H);G.imageSmoothingQuality='medium';
 for(const l of LY){const{kk,x,y,r}=xf(l.p,cam);G.save();G.translate(W/2,H/2);if(r)G.rotate(r);G.scale(kk,kk);G.translate(-W/2-x,-H/2-y);drawLayer(G,l,lt,u);G.restore()}
 G.drawImage(GR,0,0);if(i===0)title(G,t);captions(G,t)}
async function boot(){for(const[n,f,o]of[['RobotoC','roboto-latin-400-normal',{}],['RobotoC','roboto-latin-400-italic',{style:'italic'}],['Josefin','josefin-sans-latin-700-normal',{weight:'700'}],['Josefin','josefin-sans-latin-600-normal',{weight:'600'}],['AmiriQ','amiri-quran-arabic-400-normal',{}]]){const x=new FontFace(n,`url(fonts/${f}.woff2)`,o);await x.load();document.fonts.add(x)}grainTex()}
function shot(t){frame(t);return cv.toDataURL('image/jpeg',.94).slice(23)}
