// Textured-gouache illustration engine: flat lineless shapes + stipple, animated as layered cut-outs.
const W=1080,H=1920,B=80; // B = bleed around the frame so camera moves never show an edge
const C={mint:'#9CCBB3',mint2:'#7FB49A',cream:'#EFEBDC',paper:'#D9D5C3',paper2:'#C2BFAC',leaf:'#7DB667',amber:'#F4CF86',dusk:'#E9BE8F',green:'#2F7A43',green2:'#22603A',dg:'#17402B',deep:'#0D281E',
 terra:'#D2714E',terraD:'#A84F34',skin:'#A8583C',skinD:'#843F2A',ink:'#1A1B18',wood:'#B98A58',woodD:'#8A6038',grey:'#A9B3A6',gold:'#E8B95A',night:'#143129',sand:'#DDBB88',white:'#F8F6EC'};
let Lc=1,seed=1;const srand=s=>seed=s;const R=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=(seed-1)/2147483646;return b===undefined?r*a:a+r*(b-a)};
const SVG=document.createElementNS('http://www.w3.org/2000/svg','svg'),SP=document.createElementNS('http://www.w3.org/2000/svg','path');SVG.style.cssText='position:absolute;width:0;height:0';SVG.append(SP);
const box=(p,x,y,w,h)=>(p.bb=[x-2,y-2,w+4,h+4],p);
const P=s=>{if(s instanceof Path2D)return s;const p=new Path2D(s);if(!SVG.isConnected)document.documentElement.append(SVG);SP.setAttribute('d',s);const b=SP.getBBox();return box(p,b.x,b.y,b.width,b.height)};
const rect=(x,y,w,h,r=0)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return box(p,x,y,w,h)};
const ell=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);const m=r?Math.max(a,b):0;return box(p,x-(m||a),y-(m||b),2*(m||a),2*(m||b))};
const poly=a=>P('M'+a.map(p=>p.join()).join('L')+'Z');
const arch=(x,y,w,h)=>P(`M${x},${y+h}V${y+w*.62}C${x},${y+w*.28} ${x+w*.3},${y+w*.16} ${x+w/2},${y}C${x+w*.7},${y+w*.16} ${x+w},${y+w*.28} ${x+w},${y+w*.62}V${y+h}Z`);
const FULL=[-B,-B,W+2*B,H+2*B];
function clip(g,p,f){g.save();g.clip(P(p));f(g);g.restore()}
// scatter organic specks; w(u,v) in 0..1 is a density map, giving gouache-style shading made only of dots
function dots(g,[x,y,w,h],col,n,r0=1.2,r1=3,wt){g.fillStyle=col;g.beginPath();for(let i=0;i<n;i++){const u=R(),v=R(),k=R();if(wt&&k>wt(u,v))continue;const X=x+u*w,Y=y+v*h,r=R(r0,r1);g.moveTo(X+r,Y);g.ellipse(X,Y,r,r*R(.55,1),R(3),0,7)}g.fill()}
function dashes(g,[x,y,w,h],col,n,l0,l1,ang=Math.PI/2,j=.2,lw=4,wt){g.strokeStyle=col;g.lineCap='round';g.lineWidth=lw;g.beginPath();for(let i=0;i<n;i++){const u=R(),v=R(),k=R();if(wt&&k>wt(u,v))continue;const X=x+u*w,Y=y+v*h,l=R(l0,l1),a=ang+R(-j,j);g.moveTo(X,Y);g.lineTo(X+Math.cos(a)*l,Y+Math.sin(a)*l)}g.stroke()}
function grain(g,[x,y,w,h],col,step,amp,lw=2){g.strokeStyle=col;g.lineWidth=lw;for(let Y=y;Y<y+h;Y+=step*R(.6,1.4)){let X=x;g.beginPath();g.moveTo(X,Y);const f=R(6);while(X<x+w){X+=26;const o=Y+Math.sin(X*.011+f)*amp;R()<.86?g.lineTo(X,o):g.moveTo(X,o)}g.stroke()}}
const fill=(g,p,c)=>{g.fillStyle=c;g.fill(P(p))};
const line=(g,p,c,w=4)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(P(p))};
// shape + inner texture in one go
function S(g,p,c,bb,...tx){p=P(p);fill(g,p,c);if(bb)clip(g,p,()=>tx.forEach(t=>t(g,bb,p)))}
const A=(g,p,c,...tx)=>{p=P(p);S(g,p,c,p.bb,...tx);return p};
// ---- light: airbrushed gradients dissolved into grain, so every shadow and glow stays gouache ----
const NS=512;let NZ;function noiseInit(){srand(5);const a=Float32Array.from({length:NS*NS},()=>R()),b=new Float32Array(NS*NS),h=new Uint32Array(4097);for(let y=0;y<NS;y++)for(let x=0;x<NS;x++){let v=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)v+=a[((y+j)&511)*NS+((x+i)&511)]*(i?1:2)*(j?1:2);b[y*NS+x]=v/16;h[1+(v/16*4096|0)]++}for(let i=1;i<4097;i++)h[i]+=h[i-1];NZ=b.map(v=>h[v*4096|0]/(NS*NS))}
const rgba=(h,a)=>h[0]!=='#'?h:`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
function grainy(g,[x,y,w,h],paint,p,o=1,sf=2){if(!NZ){const k=seed;noiseInit();seed=k}const x1=Math.min(x+w,W+400),y1=Math.min(y+h,H+400);x=Math.floor(x);y=Math.floor(y);w=Math.ceil(x1-x);h=Math.ceil(y1-y);if(w<1||h<1)return;const c=new OffscreenCanvas(w,h),k=c.getContext('2d',{willReadFrequently:true});k.translate(-x,-y);paint(k);const im=k.getImageData(0,0,w,h),d=im.data,ox=R(NS)|0,oy=R(NS)|0;
 for(let j=0;j<h;j++)for(let i=0,q=j*w*4+3,r=((j+oy)&511)*NS;i<w;i++,q+=4){const a=d[q]/255;if(a){const v=(a-NZ[r+((i+ox)&511)])*sf+a;d[q]=v<=0?0:v>=1?255:v*255}}
 k.putImageData(im,0,0);g.save();if(p)g.clip(P(p));g.globalAlpha*=o;g.drawImage(c,x,y);g.restore()}
const lin=(g,bb,c,[x0,y0,x1,y1],a0,a1,p,o)=>grainy(g,bb,k=>{const G=k.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,rgba(c,a0));G.addColorStop(1,rgba(c,a1));k.fillStyle=G;k.fillRect(...bb)},p,o);
const rad=(g,x,y,r,c,a0=1,a1=0,o=1,p,ry=1,fall=.5)=>grainy(g,[x-r,y-r*ry,2*r,2*r*ry],k=>{k.translate(x,y);k.scale(1,ry);const G=k.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,rgba(c,a0));G.addColorStop(fall,rgba(c,a1+(a0-a1)*.35));G.addColorStop(1,rgba(c,a1));k.fillStyle=G;k.fillRect(-r,-r,2*r,2*r)},p,o);
// soft cast shadow of a path, optionally only falling on another path
const cast=(g,p,dx,dy,bl=14,a=.5,c='#0b1f16',on)=>{p=P(p);const[x,y,w,h]=p.bb,m=bl*3;grainy(g,[x+dx-m,y+dy-m,w+2*m,h+2*m],k=>{k.filter=`blur(${bl}px)`;k.translate(dx,dy);k.fillStyle=rgba(c,a);k.fill(p)},on,1,1.2)};
// smooth (ungrained) radial glow for per-frame use
const glow=(g,x,y,r,c,a,ry=1)=>{g.save();g.translate(x,y);g.scale(1,ry);const G=g.createRadialGradient(0,0,0,0,0,r);G.addColorStop(0,rgba(c,a));G.addColorStop(.45,rgba(c,a*.42));G.addColorStop(1,rgba(c,0));g.fillStyle=G;g.fillRect(-r,-r,2*r,2*r);g.restore()};
const T={
 // u,v relative linear shade
 lin:(c,[x0,y0,x1,y1],a0=0,a1=.8,o=1)=>(g,[x,y,w,h],p)=>lin(g,[x,y,w,h],c,[x+x0*w,y+y0*h,x+x1*w,y+y1*h],a0,a1,null,o),
 rad:(c,x,y,r,a=.8,o=1,ry=1)=>g=>rad(g,x,y,r,c,a,0,o,null,ry),
 // shading that follows the silhouette: the part of the shape NOT covered by itself shifted by dx,dy
 form:(c,dx,dy,bl=18,a=.85,o=1)=>(g,bb,p)=>grainy(g,bb,k=>{k.filter=`blur(${bl}px)`;k.fillStyle=rgba(c,a);k.fillRect(bb[0]-400,bb[1]-400,bb[2]+800,bb[3]+800);k.globalCompositeOperation='destination-out';k.translate(dx,dy);k.fillStyle='#000';k.fill(p)},null,o),
 wool:(l=C.leaf,d=C.dg,k=1)=>(g,bb)=>{const n=bb[2]*bb[3]*k;dashes(g,bb,d,n/75,2,6,0,3.2,3);dashes(g,bb,l,n/85,2,6,0,3.2,2.4)},
 brick:(c,h=26,w=62)=>(g,[x,y,W,H])=>{g.strokeStyle=c;g.lineWidth=2.5;g.beginPath();for(let j=0,Y=y;Y<y+H;Y+=h,j++){g.moveTo(x,Y);g.lineTo(x+W,Y);for(let X=x+(j%2)*w/2;X<x+W;X+=w)if(R()<.8){g.moveTo(X,Y);g.lineTo(X,Y+h)}}g.globalAlpha=.4;g.stroke();g.globalAlpha=1},
 st:(c,n,a,b,w)=>(g,bb)=>dots(g,bb,c,n,a,b,w), da:(...a)=>(g,bb)=>dashes(g,bb,...a), gr:(...a)=>(g,bb)=>grain(g,bb,...a),
 knit:(g,bb)=>{const n=bb[2]*bb[3]/70;dots(g,bb,'rgba(10,35,20,.55)',n,2,4.5);dots(g,bb,'rgba(120,175,110,.5)',n*.5,1.5,3)},
 shadeR:(c,n)=>(g,bb)=>dots(g,bb,c,n,1.3,3.2,(u)=>Math.pow(u,2.2)), shadeL:(c,n)=>(g,bb)=>dots(g,bb,c,n,1.3,3.2,(u)=>Math.pow(1-u,2.2)),
 shadeB:(c,n)=>(g,bb)=>dots(g,bb,c,n,1.3,3.4,(u,v)=>Math.pow(v,1.8)), shadeT:(c,n)=>(g,bb)=>dots(g,bb,c,n,1.3,3.4,(u,v)=>Math.pow(1-v,1.8)) };
const D=[];// scenes
function L(fn,a,sd){const c=new OffscreenCanvas(W+2*B,H+2*B),g=c.getContext('2d');g.translate(B,B);srand(sd||(Lc=Lc*977%99991+31));fn(g);return{c,a}}
const dyn=(d)=>({d});
const q=(t,f=12)=>Math.floor(t*f+1e-6)/f; // character animation is held on 12fps; camera stays smooth
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-Math.pow(1-cl(x),3),back=x=>{x=cl(x);return 1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2)};
const mirror=(g,f)=>{f(g);g.save();g.translate(W,0);g.scale(-1,1);f(g);g.restore()};
function drawLayer(g,l,t,u){g.save();if(l.d){l.d(g,t,u)}else{const m=l.a?l.a(t,u):{};const px=m.px??W/2,py=m.py??H/2;if(m.gco)g.globalCompositeOperation=m.gco;g.globalAlpha=m.o??1;g.translate(px+(m.x||0),py+(m.y||0));g.rotate(m.r||0);g.scale((m.s??1)*(m.sx??1),(m.s??1)*(m.sy??1));g.drawImage(l.c,-px-B,-py-B)}g.restore()}
let GR;function grainTex(){GR=new OffscreenCanvas(W,H);const g=GR.getContext('2d'),d=g.createImageData(W,H);srand(77);for(let i=0;i<d.data.length;i+=4){const v=R()<.5?0:255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=R(0,17)}g.putImageData(d,0,0);g.globalAlpha=.09;dots(g,[0,0,W,H],'#3a3120',9000,.7,1.7);dots(g,[0,0,W,H],'#fff',6000,.7,1.6);g.globalAlpha=1;const v=g.createRadialGradient(W/2,H*.47,W*.62,W/2,H*.47,H*.66);v.addColorStop(0,'rgba(8,24,17,0)');v.addColorStop(1,'rgba(8,24,17,.34)');g.fillStyle=v;g.fillRect(0,0,W,H)}
function badge(g,txt,y,font,col,h,rtl){g.font=font;g.textAlign='center';g.textBaseline='alphabetic';g.direction=rtl?'rtl':'ltr';const w=g.measureText(txt).width+44;g.fillStyle='rgba(14,14,13,.92)';g.fillRect(W/2-w/2,y,w,h);g.fillStyle=col;g.fillText(txt,W/2,y+h*(rtl?.62:.7))}
function captions(g,t){const c=CAPS.find(c=>t>=c[0]&&t<c[1]);if(!c)return;const[,,txt,ref]=c;if(ref){badge(g,txt,1322,'70px AmiriQ',C.white,150,1);badge(g,ref,1480,'italic 600 32px InterC','#F1D278',56)}else{const ls=txt.split('|');ls.forEach((s,i)=>badge(g,s,1400+i*76-(ls.length-1)*38,'600 46px InterC',C.white,70))}}
function title(g,t){const o=1-cl((t-2.75)/.3);if(o<=0)return;g.save();g.globalAlpha=o;const G=g.createLinearGradient(0,0,0,1000);G.addColorStop(0,'rgba(9,30,21,.93)');G.addColorStop(.5,'rgba(9,30,21,.80)');G.addColorStop(1,'rgba(9,30,21,0)');g.fillStyle=G;g.fillRect(0,0,W,1000);g.fillStyle='#fff';g.textAlign='center';g.font='700 134px Josefin';g.letterSpacing='-3px';g.fillText('THREE DUAS.',W/2,330);g.fillText('ONE ANSWER.',W/2,462);g.fillStyle=C.gold;g.fillRect(160,506,760,5);g.fillStyle='#fff';g.letterSpacing='1px';g.font='600 48px Josefin';g.fillText('SURAH AL-ANBIYA 21:83–90',W/2,574);g.restore()}
let cur=-1,LY;const cv=document.createElement('canvas');cv.width=W;cv.height=H;document.body.append(cv);const G=cv.getContext('2d');
function frame(t){let i=D.findIndex(s=>t<s.end);if(i<0)i=D.length-1;const s=D[i],st=i?D[i-1].end:0;if(cur!==i){cur=i;LY=s.make()}
 const lt=t-st,u=lt/(s.end-st),[z0,z1,x0=0,x1=0,y0=0,y1=0]=s.cam,k=z0+(z1-z0)*u;
 G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.fillStyle='#000';G.fillRect(0,0,W,H);
 for(const l of LY){const p=l.p??1,kk=1+(k-1)*p;G.save();G.translate(W/2+(x0+(x1-x0)*u)*p,H/2+(y0+(y1-y0)*u)*p);G.scale(kk,kk);G.translate(-W/2,-H/2);drawLayer(G,l,lt,u);G.restore()}
 G.drawImage(GR,0,0);if(i===0)title(G,t);captions(G,t)}
const depth=(p,l)=>(l.p=p,l);
async function boot(){for(const[n,f,o]of[['InterC','inter-latin-600-normal',{}],['InterC','inter-latin-600-italic',{style:'italic'}],['Josefin','josefin-sans-latin-700-normal',{weight:'700'}],['Josefin','josefin-sans-latin-600-normal',{weight:'600'}],['AmiriQ','amiri-quran-arabic-400-normal',{}]]){const x=new FontFace(n,`url(fonts/${f}.woff2)`,o);await x.load();document.fonts.add(x)}grainTex()}
function shot(t){frame(t);return cv.toDataURL('image/jpeg',.94).slice(23)}
