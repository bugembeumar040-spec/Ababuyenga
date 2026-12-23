const sky=(g,a,b,n=5000)=>{fill(g,rect(...FULL),a);dots(g,FULL,b,n,1.5,4,(u,v)=>1-v)};
function cloud(g,x,y,s,c=C.cream,d=C.mint2){g.save();g.translate(x,y);g.scale(s,s);const p='M-230,60C-300,60 -300,-20 -215,-22C-215,-100 -105,-120 -70,-62C-40,-150 95,-140 105,-50C160,-95 240,-50 218,5C290,8 280,60 225,60Z';S(g,p,c,[-300,-150,600,215],T.shadeB(d,900));
 clip(g,p,()=>{g.fillStyle=d;for(let r=0;r<4;r++)for(let i=0;i<46;i++){g.beginPath();g.arc(-280+i*12+R(-2,2),0+r*17+Math.sin(i*.3+r)*4,2.4,0,7);if(R()<.75)g.fill()}});g.restore()}
function palm(g,x,y,s,h=420){g.save();g.translate(x,y);g.scale(s,s);S(g,`M-16,0C-8,${-h/2} -14,${-h+40} -8,${-h}H12C10,${-h+40} 16,${-h/2} 20,0Z`,C.woodD,[-20,-h,44,h],T.da(C.ink,60,12,20,0,.3,3),T.shadeR(C.ink,300));g.translate(2,-h);for(let i=0;i<11;i++){g.save();g.rotate(-Math.PI*1.12+i*Math.PI*1.24/10);S(g,'M0,-6C70,-50 170,-46 225,36C150,4 70,2 0,8Z',i%2?C.dg:C.green2,[0,-60,230,100],T.da(i%2?C.green:C.mint2,26,14,30,.9,.2,3));g.restore()}g.restore()}
function bush(g,x,y,r,c=C.green2,d=C.mint2){S(g,ell(x,y,r,r*.86),c,[x-r,y-r,2*r,2*r],T.st(d,r*3,2,4,(u,v)=>1-v),T.shadeB(C.deep,r*7))}
const grass=(g,y,c=C.green)=>S(g,rect(-B,y,W+2*B,H+B-y),c,[-B,y,W+2*B,H+B-y],T.da(C.dg,1500,14,34,-1.57,.25,5),T.da('#CFE0BE',900,12,26,-1.57,.25,4));
function bird(g,x,y,s,f,c=C.white){g.save();g.translate(x,y);g.scale(s,s);const wing=(k,c,dx)=>{g.save();g.translate(dx,-6);g.scale(1,k);S(g,'M-34,0C-60,-50 -70,-110 -46,-176C-20,-150 -8,-130 0,-104C14,-70 30,-30 34,0Z',c,[-70,-176,110,176],T.da(C.mint2,34,16,34,-1.9,.2,4));g.restore()};
 wing(f*.85,C.paper2,16);S(g,'M-66,4C-30,-26 26,-32 52,-20C66,-22 76,-14 78,-6L98,0L77,6C50,30 -20,34 -66,12L-124,30L-108,8L-126,-14Z',c,[-126,-32,226,66],T.shadeB(C.grey,420));fill(g,poly([[77,-8],[99,0],[77,6]]),C.terra);fill(g,ell(64,-8,3.5),C.ink);wing(f,c,-6);g.restore()}
const birds=(list,c)=>(g,t)=>{const T1=q(t);list.forEach(([x,y,s,vx,vy,ph])=>{srand(5);bird(g,x+vx*t,y+vy*t,s,Math.sin(T1*11+ph)*.9+.1,c)})};
function tree(g,x,y,len,a,w,dp,tips){const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;const b=R(-.12,.12);line(g,`M${x},${y}Q${(x+x2)/2+b*len},${(y+y2)/2+b*len} ${x2},${y2}`,C.ink,w);if(w>7)line(g,`M${x-w*.22},${y}Q${(x+x2)/2+b*len-w*.22},${(y+y2)/2+b*len} ${x2-w*.15},${y2}`,'#5c4632',w*.3);if(dp<=2)tips.push([x2,y2]);if(!dp)return;const n=dp>4?2:R()<.35?3:2;for(let i=0;i<n;i++)tree(g,x2,y2,len*R(.68,.86),a+(i-(n-1)/2)*R(.55,.85)+R(-.14,.14),w*.66,dp-1,tips)}
function man(g){ // seated from behind, hands handled as separate layers
 S(g,'M250,1560C130,1590 60,1690 130,1740C300,1800 780,1800 950,1740C1020,1690 950,1590 830,1560Z',C.ink,[60,1540,960,260],T.st('#4a4a42',900,1.5,3),T.da('#3a3a34',60,60,140,.1,.3,4));
 S(g,'M455,700H625V860H455Z',C.skin,[455,700,170,160],T.shadeR(C.skinD,700));
 S(g,'M330,1640C300,1400 268,1180 262,990C264,880 400,842 470,816C510,846 570,846 610,816C680,842 816,880 818,990C812,1180 780,1400 750,1640C640,1690 440,1690 330,1640Z',C.green,[250,800,580,890],T.knit,T.shadeR(C.deep,3600),T.da(C.dg,30,60,120,1.6,.2,4));
 line(g,'M466,822C508,860 572,860 614,822',C.dg,13);
 S(g,'M442,560C438,452 500,420 540,420C580,420 642,452 638,560C636,640 616,740 540,744C464,740 444,640 442,560Z',C.skin,[440,420,200,330],T.shadeR(C.skinD,900));
 S(g,ell(436,612,17,36),C.skin,[418,574,36,76],T.shadeB(C.skinD,120));S(g,ell(644,612,17,36),C.skinD);
 S(g,'M436,590C420,430 500,398 540,398C580,398 660,430 644,590C638,650 616,690 600,692C560,672 520,672 480,692C464,690 442,650 436,590Z',C.ink,[420,395,240,300],T.st('#4d4d45',700,1.2,2.4))}
function armL(g){S(g,'M330,900C250,930 190,1090 150,1270C130,1350 190,1400 240,1340C300,1270 360,1190 380,1100Z',C.green2,[130,890,260,490],T.knit);
 S(g,'M150,1300C120,1180 108,1060 112,960L208,944C214,1060 236,1180 262,1290C244,1380 170,1380 150,1300Z',C.green,[100,940,170,430],T.knit,T.shadeR(C.deep,700));
 S(g,'M104,968L214,948L210,912L108,930Z',C.cream,[100,910,116,60],T.da(C.paper2,30,20,30,1.5,.1,3));
 S(g,'M112,930C92,850 96,770 108,700C112,680 128,682 128,704C126,660 132,626 144,622C160,618 160,650 158,690C162,650 172,624 184,628C198,632 192,670 190,706C200,690 214,694 212,716C214,800 212,860 208,914Z',C.skin,[90,615,130,320],T.shadeR(C.skinD,800));
 line(g,'M129,704L130,780M158,690L158,776M190,706L186,780',C.skinD,4)}
const waves=(g,y,c,d,n,sd)=>{srand(sd);let p=`M${-B},${y}`;for(let x=-B;x<W+B;x+=155)p+=`q38,-34 77,-6t78,6`;p+=`V${H+B}H${-B}Z`;S(g,p,c,[-B,y-40,W+2*B,H+B-y+40],T.da(d,n,20,70,0,.06,4),T.st(d,n*1.3,1.4,3))};
const sway=(ax,sp,ph=0,ay=0)=>t=>({x:Math.sin(t*sp+ph)*ax,y:Math.cos(t*sp*1.1+ph)*ay});
const scene=(end,cam,make)=>D.push({end,cam,make:()=>{LAY=[];make((p,fn,a,sd)=>LAY.push(depth(p,L(fn,a,sd))),(p,d)=>LAY.push(depth(p,dyn(d))));return LAY}});let LAY;
const rays=(g,x,y,n,o,c,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.globalAlpha*=o;g.fillStyle=c;for(let i=0;i<n;i++){g.rotate(6.2832/n);g.beginPath();g.moveTo(0,0);g.lineTo(2400,-110);g.lineTo(2400,110);g.fill()}g.restore()};

// 1 three arches
scene(3.16,[1,1.09],(L,Y)=>{
 L(.4,g=>{sky(g,C.mint,C.mint2);cloud(g,240,250,1);cloud(g,860,400,.8)});
 L(1,g=>{srand(9);
  S(g,'M-80,560H60V500H200V560H340V500H470V430C470,370 540,330 540,300C540,330 610,370 610,430V500H740V560H880V500H1020V560H1160V1470H-80Z',C.terra,[-80,300,1240,1180],T.st(C.terraD,16000,1.4,3.4),T.st('#E79573',3500,1.4,3),T.da(C.terraD,150,40,70,0,.03,4));
  [60,398,736].forEach((x,i)=>{const w=284,y=690,h=780;S(g,arch(x-22,y-34,w+44,h+34),C.paper,[x-22,y-34,w+44,h+40],T.st(C.grey,2200,1.4,3));const a=arch(x,y,w,h);clip(g,a,()=>{
   if(i==0){fill(g,a,'#EBC79B');S(g,ell(x+200,y+190,44),C.terra);S(g,`M${x-10},${y+560}q90,-90 170,-20t150,-20V1500H${x-10}Z`,C.sand,[x,y+480,w,320],T.st(C.woodD,2400,1.4,3));srand(12);tree(g,x+130,y+640,130,-1.55,24,5,[])}
   if(i==1){fill(g,a,C.night);dots(g,[x,y,w,400],C.white,90,1.5,4);S(g,ell(x+142,y+230,52),C.cream);S(g,ell(x+164,y+216,46),C.night);for(let k=0;k<5;k++){waves(g,y+430+k*70,[C.dg,C.green2,C.dg,C.deep,C.dg][k],C.mint2,260,k+3)}}
   if(i==2){fill(g,a,C.paper);dashes(g,[x,y,w,h],C.wood,500,12,20,1.57,.1,3);S(g,arch(x+52,y+240,180,430),C.dg,[x+52,y+240,180,430],T.st(C.green,1800,1.5,3));line(g,`M${x+142},${y}V${y+330}`,C.ink,4);S(g,ell(x+142,y+370,34,44),C.gold);S(g,rect(x,y+670,w,120),C.green,[x,y+670,w,120],T.knit)}})})});
 L(1.15,g=>{grass(g,1460);S(g,'M420,1460H660L900,2010H180Z',C.paper,[180,1460,720,560],T.st(C.grey,2600,3,9),T.st(C.white,800,3,8));bush(g,30,1480,120);bush(g,1050,1480,130,C.dg)});
});
// 2 sky opens
scene(6.76,[1.02,1.12],(L,Y)=>{
 L(.3,g=>sky(g,C.mint,C.mint2,9000));Y(.3,(g,t)=>rays(g,540,640,14,.34,C.cream,t*.05));
 L(.35,g=>{S(g,ell(540,640,170),C.cream,[370,470,340,340],T.st(C.gold,1500,1.5,3,(u,v)=>v))});
 L(.6,g=>{cloud(g,180,560,1.3);cloud(g,930,700,1.2)},(t,u)=>({x:-t*9}));L(.8,g=>{cloud(g,860,1130,1.7);cloud(g,120,1190,1.5)},t=>({x:t*12}));
 Y(1,birds([[600,1090,1.5,52,-34,0],[90,900,1.05,56,-30,2],[190,1240,1.15,58,-34,4]]));
 L(1.2,g=>{cloud(g,240,1660,2.1,C.white);cloud(g,900,1740,2.2,C.cream);cloud(g,540,1900,2.4,C.white)},t=>({x:-t*16}));
});
// 3 room of the long trial: empty mat
scene(10.66,[1,1.09,0,-14],(L,Y)=>{
 L(1,g=>{S(g,rect(...FULL),C.grey,FULL,T.st('#8d998b',12000,1.5,4),T.st(C.paper,5000,1.5,3));S(g,rect(-B,1240,1240,800),C.wood,[-B,1240,1240,800],T.gr(C.woodD,17,5,3),T.shadeB(C.woodD,5000));fill(g,rect(-B,1226,1240,18),C.woodD);
  S(g,arch(120,360,380,620),C.paper,[120,360,380,620],T.st(C.paper2,1600,1.5,3));const a=arch(160,420,300,520);clip(g,a,()=>{fill(g,a,'#EBC79B');S(g,ell(330,620,52),C.terra);S(g,'M150,800q90,-90 180,-20t150,-20V960H150Z',C.terraD,[150,700,320,260],T.st(C.terra,900,2,4))});line(g,'M310,430V940M160,700H460',C.woodD,14)});
 L(1,g=>{fill(g,'M700,1240L1100,1240L900,1980L330,1980Z','rgba(243,220,170,.42)')},t=>({x:-t*16}));
 L(1.05,g=>{ // stick, jug
  line(g,'M900,1300L812,640C800,570 880,540 906,600',C.woodD,22);
  S(g,'M150,1180C90,1230 88,1360 160,1392H260C332,1360 330,1230 270,1180V1140H284V1116H136V1140H150Z',C.terra,[88,1110,244,290],T.st(C.terraD,1300,1.5,3.4),T.shadeR(C.skinD,1500));line(g,'M112,1262H308M108,1290H312',C.cream,6)});
 L(1.1,g=>{S(g,'M180,1540L830,1440L1010,1650L300,1800Z',C.sand,[180,1430,840,380],T.da(C.woodD,900,20,34,-.16,.05,4),T.da(C.woodD,500,16,24,.95,.05,3));
  S(g,'M690,1440C740,1390 880,1400 910,1452C930,1510 900,1540 840,1550C760,1560 690,1520 690,1440Z',C.cream,[680,1390,250,170],T.st(C.paper2,900,1.5,3),T.shadeB(C.grey,900));
  for(let i=0;i<4;i++){const y=1640-i*34,c=[C.dg,C.green,C.green2,C.green][i];S(g,`M330,${y}L640,${y-58}Q668,${y-56} 664,${y-24}L660,${y-14}L348,${y+44}Q316,${y+40} 330,${y}Z`,c,[316,y-60,352,106],T.knit)}S(g,poly([[338,1532],[640,1478],[560,1420],[290,1466]]),C.green,[290,1420,350,112],T.knit);line(g,'M326,1500L600,1450',C.cream,8);line(g,'M312,1484L582,1436',C.gold,5)});

 Y(1.2,(g,t)=>{srand(3);g.fillStyle='#F7E9C6';for(let i=0;i<34;i++){const x=R(380,960)+Math.sin(q(t)+i)*14,y=(R(500,1700)-t*R(14,40));g.globalAlpha=R(.3,.9);g.beginPath();g.arc(x,y,R(2,5),0,7);g.fill()}});
});
// 4/5 withered tree, then the same frame alive
function treeScene(end,cam,alive){scene(end,cam,(L,Y)=>{const tips=[];
 L(.4,g=>{sky(g,alive?C.mint:'#E9BE8F',alive?C.mint2:C.terra,7000);S(g,ell(800,430,120),alive?C.cream:C.terra,[680,310,240,240],T.st(alive?C.gold:C.terraD,900,1.5,3,(u,v)=>v));if(alive){cloud(g,250,330,1.1);cloud(g,820,640,.8)}});
 L(.6,g=>{S(g,'M-80,1180C160,1010 340,1090 520,1150C720,1040 960,1010 1160,1130V1500H-80Z',alive?C.mint2:C.terra,[-80,1010,1240,490],T.st(alive?C.green:C.terraD,9000,1.5,4,(u,v)=>v))});
 L(1,g=>{if(alive)grass(g,1290);else{S(g,rect(-B,1290,1240,720),C.sand,[-B,1290,1240,720],T.st(C.woodD,7000,1.4,3.4),T.shadeB(C.terraD,5000));for(let i=0;i<42;i++){const x=R(-60,1120),y=R(1330,1980);line(g,`M${x},${y}l${R(30,80)},${R(-16,16)}l${R(10,50)},${R(10,40)}m-40,-24l${R(-10,30)},${R(20,50)}`,C.woodD,4)}}});
 L(1,g=>{srand(41);S(g,'M440,1420C500,1370 506,1300 509,1200H581C583,1300 600,1380 670,1430C620,1410 590,1420 560,1440C520,1420 480,1410 440,1420Z',C.ink);tree(g,545,1230,215,-1.6,74,7,tips)});
 if(alive){srand(8);const lv=tips.filter(()=>R()<.8).map(p=>[...p,R(26,52),R(0,.9),R()<.5?C.green:R()<.5?C.green2:'#5DA35F']);const sp=lv.map(([x,y,r,d,c])=>{const k=new OffscreenCanvas(130,130),h=k.getContext('2d');h.translate(65,65);bush(h,0,0,r,c,'#CFE0BE');return[k,x,y,d]});
  Y(1,(g,t)=>{sp.forEach(([k,x,y,d])=>{const s=back((q(t)+.15-d)/.45);if(q(t)+.15<d)return;g.drawImage(k,x-65*s+Math.sin(q(t)*2+x)*3,y-65*s,130*s,130*s)})});
  L(1,g=>{S(g,'M250,1640C290,1540 480,1560 560,1540C700,1520 900,1560 920,1650C930,1760 700,1800 560,1790C400,1800 230,1750 250,1640Z',C.paper,[230,1520,710,290],T.st(C.grey,1500,3,8));S(g,'M290,1645C330,1570 500,1590 570,1570C690,1555 860,1590 880,1655C880,1740 690,1765 560,1757C420,1765 280,1730 290,1645Z','#7FBFB0',[290,1560,600,210],T.da(C.cream,120,30,80,0,.05,4))});
  Y(1,(g,t)=>{const k=q(t);for(let i=0;i<3;i++){const r=((k*.55+i/3)%1);g.globalAlpha=1-r;g.strokeStyle=C.white;g.lineWidth=6;g.beginPath();g.ellipse(580,1655,40+r*210,12+r*66,0,0,7);g.stroke()}g.globalAlpha=1;g.fillStyle=C.white;for(let i=0;i<18;i++){const a=(k*1.3+i/18)%1,d=(i%6-2.5)*26;g.beginPath();g.ellipse(580+d*a*1.4,1650-Math.sin(a*3.14)*(150-Math.abs(d)),7,11,0,0,7);g.fill()}});
 }else Y(1.1,(g,t)=>{srand(6);for(let i=0;i<9;i++){const x0=R(260,900),y0=R(560,1000),v=R(110,190),k=q(t+R(0,2)),y=y0+v*k;if(y>1650)continue;g.save();g.translate(x0+Math.sin(k*2.4+i)*50,y);g.rotate(Math.sin(k*3+i));fill(g,'M-20,0C-8,-13 10,-13 22,0C10,13 -8,13 -20,0Z',i%2?C.terraD:C.woodD);g.restore()}});
})}
treeScene(15.05,[1,1.08],0);treeScene(18.33,[1.08,1.14],1);
// 6 night sea
const stars=(g,n,h=1000)=>{dots(g,[-B,-B,1240,h],C.cream,n,1.3,4);for(let i=0;i<9;i++){const x=R(60,1020),y=R(100,h*.7);line(g,`M${x-11},${y}h22M${x},${y-11}v22`,C.cream,3)}};
scene(21.42,[1,1.09],(L,Y)=>{
 L(.3,g=>{sky(g,C.night,C.deep,9000);stars(g,330);S(g,ell(730,470,130),C.cream,[600,340,260,260],T.st(C.gold,700,1.5,3));fill(g,ell(786,436,118),C.night)});
 L(.5,g=>{cloud(g,190,640,1,'#24483d',C.deep);cloud(g,960,760,.9,'#24483d',C.deep)},t=>({x:t*10}));
 L(.6,g=>waves(g,1010,C.dg,C.mint2,380,3),sway(14,1.1));
 L(.7,g=>{S(g,'M250,960H470C450,1030 430,1046 400,1050H310C280,1046 262,1020 250,960Z',C.woodD,[250,960,220,90],T.gr(C.ink,14,3,3));line(g,'M360,960V740',C.ink,9);S(g,'M372,748C450,800 470,860 462,930H372Z',C.cream,[370,748,100,185],T.shadeR(C.grey,500));S(g,'M348,790C300,830 286,880 290,930H348Z',C.paper)},t=>{const k=q(t);return{r:Math.sin(k*1.7)*.06,y:Math.sin(k*2.1)*9,px:360,py:1050}});
 L(.8,g=>waves(g,1080,C.green2,C.mint2,360,5),sway(22,1.2,2,5));L(1,g=>waves(g,1240,C.dg,C.mint,330,7),sway(28,1.05,4,8));L(1.15,g=>waves(g,1430,'#123526',C.mint2,300,9),sway(34,1.15,1,10));L(1.3,g=>waves(g,1640,C.deep,C.green,300,11),sway(40,1,3,12));
});
// 7 the deep
const whale=g=>{S(g,'M130,1010C150,820 380,740 600,790C760,826 850,900 930,930C940,960 900,990 860,985C740,1090 560,1170 380,1150C230,1140 130,1100 130,1010Z','#0B2219',[120,760,820,400],T.st('#2b5a46',2800,1.5,4,(u,v)=>1-v),T.shadeB('#04100b',2000));
 clip(g,P('M130,1040C260,1070 420,1070 560,1050C540,1140 460,1160 380,1150C230,1140 130,1100 130,1040Z'),()=>{fill(g,rect(120,1000,460,170),'#8FB3A0');for(let i=0;i<9;i++)line(g,`M130,${1056+i*13}C280,${1086+i*13} 440,${1086+i*13} 580,${1052+i*12}`,'#0B2219',4)});
 fill(g,ell(262,992,11),C.cream);S(g,'M430,1090C470,1180 540,1260 610,1280C610,1210 580,1130 530,1070Z','#0B2219',[430,1070,180,210],T.st('#2b5a46',500,1.5,3))};
const tail=g=>S(g,'M880,900C930,900 960,880 990,820C1040,800 1090,830 1110,870C1070,880 1040,910 1020,945C1050,960 1080,990 1085,1030C1040,1035 990,1010 970,985C940,1000 900,1000 870,990Z','#0B2219',[870,810,240,220],T.st('#2b5a46',700,1.5,3));
scene(27.06,[1.02,1.15],(L,Y)=>{
 L(.3,g=>{fill(g,rect(...FULL),'#1D5142');[['#174536',560],['#113729',980],['#0B271C',1420]].forEach(([c,y])=>S(g,`M-80,${y}q160,-50 310,0t310,0t310,0t310,0V2000H-80Z`,c,[-80,y-50,1240,2050-y],T.st('#2a6650',2600,1.5,4,(u,v)=>1-v)))});
 Y(.4,(g,t)=>{g.globalAlpha=.16+.03*Math.sin(t*1.5);g.fillStyle=C.mint;g.beginPath();g.moveTo(430,-90);g.lineTo(700,-90);g.lineTo(900+Math.sin(t*.6)*30,1500);g.lineTo(140,1500);g.fill();g.globalAlpha*=1.1;g.beginPath();g.moveTo(520,-90);g.lineTo(620,-90);g.lineTo(700,1400);g.lineTo(350,1400);g.fill()});
 const bob=t=>({x:30-t*13,y:Math.sin(q(t)*1.3)*16-60});
 L(.9,tail,t=>{const b=bob(t);return{...b,r:Math.sin(q(t)*2)*.12,px:890,py:945}});L(.9,whale,bob);
 Y(1.1,(g,t)=>{srand(4);for(let i=0;i<30;i++){const x=R(60,1020),v=R(50,130),y=1950-((R(0,1900)+v*q(t))%1950),r=R(4,17);g.globalAlpha=.65;g.strokeStyle=C.mint;g.lineWidth=3.5;g.beginPath();g.arc(x+Math.sin(q(t)*2+i)*9,y,r,0,7);g.stroke()}});
 L(1.3,g=>{for(let i=0;i<15;i++){const x=i<8?-60+i*36:720+i*32,h=R(260,560);S(g,`M${x},2000C${x-50},${1900-h/3} ${x+60},${1900-h*.7} ${x+8},${1900-h}C${x+90},${1900-h*.6} ${x+4},${1900-h/3} ${x+40},2000Z`,i%2?C.dg:'#0a2a1c',[x-50,1900-h,150,h+100],T.st(C.green,260,1.5,3))}},t=>({r:Math.sin(q(t)*1.2)*.012,py:1950}));
});
// 8 shore, gourd plant
scene(29.52,[1,1.07],(L,Y)=>{
 L(.3,g=>{sky(g,C.mint,C.mint2);});Y(.3,(g,t)=>rays(g,540,860,16,.3,C.cream,t*.08));L(.35,g=>{S(g,ell(540,860,150),C.cream,[390,710,300,300],T.st(C.gold,1300,1.5,3,(u,v)=>v));cloud(g,190,420,1.1);cloud(g,900,560,1)});
 L(.6,g=>waves(g,900,'#4F9C86',C.cream,520,3),sway(16,1.2));L(.8,g=>waves(g,1060,'#6DB39C',C.white,300,5),sway(24,1.3,2,6));
 L(1,g=>{S(g,'M-80,1270C200,1190 420,1260 640,1220C840,1180 1000,1200 1160,1240V2010H-80Z',C.sand,[-80,1180,1240,830],T.st(C.woodD,6500,1.4,3.2),T.st(C.white,2600,1.4,3));line(g,'M-80,1268C200,1188 420,1258 640,1218C840,1178 1000,1198 1160,1238',C.white,18)});
 Y(1.1,(g,t)=>{const k=eo((q(t)+.35)/1.3);const pts=[[250,1690,1.1,-.4],[400,1570,1.25,-1.1],[560,1500,1.4,-1.7],[700,1590,1.25,-.5],[850,1500,1.2,-1],[330,1420,1,-1.9],[930,1690,1.1,.2],[640,1380,1.05,-1.5],[480,1720,1.2,.4]];
  g.save();g.setLineDash([1900*k,3000]);line(g,'M160,1780C300,1500 420,1740 540,1560S760,1420 700,1640S900,1700 960,1480M400,1600C380,1500 300,1460 330,1400M560,1540C560,1440 620,1420 640,1370',C.dg,17);g.restore();
  pts.forEach(([x,y,s,a],i)=>{const m=back(k*2-i*.1);if(k*2<i*.1)return;g.save();g.translate(x,y);g.rotate(a+1.57+Math.sin(q(t)*2+i)*.04);g.scale(s*m,s*m);srand(20+i);S(g,'M0,20C-60,40 -120,0 -104,-56C-130,-110 -60,-150 -30,-120C-10,-160 40,-150 42,-116C90,-140 124,-80 100,-46C112,10 50,36 0,20Z',i%2?C.green:C.green2,[-125,-155,250,195],T.st('#8CC58A',240,2,4),T.shadeB(C.deep,300));line(g,'M0,14V-110M0,-20L-66,-66M0,-20L64,-64',C.mint,5);g.restore()});
  [[470,1650],[790,1640]].forEach(([x,y],i)=>{const m=back(k*2-1.1);if(k*2<1.1)return;g.save();g.translate(x,y);g.scale(m,m);srand(60+i);S(g,'M-10,-60C-44,-52 -46,-14 -34,4C-90,24 -92,112 0,114C92,112 90,24 34,4C46,-14 44,-52 10,-60Z',C.gold,[-92,-60,184,176],T.st(C.wood,400,1.5,3),T.shadeR(C.woodD,520));line(g,'M0,-58C0,-76 10,-84 22,-88',C.dg,9);g.restore()})});
});
// 9 mihrab
const dashWall=g=>S(g,rect(...FULL),C.paper,FULL,T.da('#6e7a68',2600,12,26,1.57,.16,4),T.st(C.paper2,4000,1.5,3));
function rug(g,x,y,w,h,k=.24){const p=poly([[x+w*k*.5,y],[x+w-w*k*.5,y],[x+w,y+h],[x,y+h]]);S(g,p,C.green,[x,y,w,h],T.knit);clip(g,p,()=>{line(g,poly([[x+w*k*.5+36,y+26],[x+w-w*k*.5-36,y+26],[x+w-44,y+h-34],[x+44,y+h-34]]),C.cream,9);for(let i=0;i<40;i++){const u=i/39;for(const s of[0,1]){const X=x+(s?w-22:22)+(s?-1:1)*w*k*.5*(1-u);S(g,poly([[X,y+u*h-9],[X+9,y+u*h],[X,y+u*h+9],[X-9,y+u*h]]),C.gold)}}})}
scene(33.02,[1,1.12],(L,Y)=>{
 L(.9,g=>{dashWall(g);S(g,rect(200,250,680,1130),C.terra,[200,250,680,1130],T.st(C.terraD,6000,1.4,3.2));for(let i=0;i<17;i++)for(const[x,y]of[[220+i*40,270],[220+i*40,1355]])S(g,poly([[x,y-15],[x+15,y],[x,y+15],[x-15,y]]),C.cream);for(let i=0;i<27;i++)for(const x of[220,860])S(g,poly([[x,295+i*40],[x+15,310+i*40],[x,325+i*40],[x-15,310+i*40]]),C.cream);
  S(g,arch(270,330,540,1050),C.cream,[270,330,540,1050],T.st(C.wood,3500,1.4,3));S(g,arch(312,392,456,988),C.dg,[312,392,456,988],T.st(C.green,7000,1.5,3.6),T.shadeR(C.deep,4000));S(g,arch(372,520,336,860),C.deep,[372,520,336,860],T.st(C.green2,3000,1.5,3))});
 Y(.95,(g,t)=>{const k=1+Math.sin(q(t)*5)*.03;for(const[r,o]of[[330,.10],[230,.13],[140,.2]]){g.globalAlpha=o;fill(g,ell(540,850,r*k),C.gold)}});
 L(.95,g=>{line(g,'M540,392V760M540,740L492,800M540,740L588,800',C.gold,5);S(g,'M484,800H596C584,830 588,846 606,880C606,930 570,950 540,950C510,950 474,930 474,880C492,846 496,830 484,800Z',C.gold,[470,800,140,150],T.st(C.white,500,1.5,3.5),T.shadeR(C.woodD,350));fill(g,ell(540,884,22,34),C.white)},t=>({r:Math.sin(q(t)*1.6)*.045,px:540,py:392}));
 L(1.1,g=>{S(g,rect(-B,1380,1240,640),'#B9B5A0',[-B,1380,1240,640],T.st(C.cream,2600,3,9),T.st('#7f8a78',2400,2,6));rug(g,250,1410,580,560)});
});
// 10 empty cradle by the window
scene(38.88,[1.02,1.13,10,-10],(L,Y)=>{
 L(.8,g=>{S(g,rect(...FULL),'#2B5546',FULL,T.st('#1d3f33',13000,1.5,4),T.st('#4b7a66',3000,1.4,3));S(g,arch(320,220,560,800),C.woodD,[320,220,560,800],T.gr(C.ink,18,3,3));const a=arch(362,280,476,716);clip(g,a,()=>{fill(g,a,C.night);dots(g,[362,280,476,716],C.cream,110,1.5,4);S(g,ell(650,520,86),C.cream,[560,430,180,180],T.st(C.gold,400,1.5,3));S(g,'M350,900q120,-90 240,-20t260,-30V1000H350Z',C.deep)});line(g,'M600,290V990M362,690H838',C.woodD,16);S(g,rect(290,1000,620,34),C.wood,[290,1000,620,34],T.gr(C.woodD,9,2,3));
  S(g,rect(-B,1330,1240,700),'#5d4a35',[-B,1330,1240,700],T.gr('#3c2f22',22,5,4),T.shadeB('#1f1811',5000))});
 L(.85,g=>{fill(g,'M430,1330H800L760,1960H200Z','rgba(200,225,200,.20)')},t=>({o:.9+.1*Math.sin(t)}));
 L(1,g=>{fill(g,ell(540,1700,330,38),'rgba(10,15,10,.4)')});
 L(1,g=>{S(g,'M700,1230C720,1130 850,1130 860,1250L840,1420H690Z',C.wood,[690,1140,180,290],T.gr(C.woodD,14,4,3));
  S(g,'M290,1470C330,1400 420,1430 480,1395C560,1370 700,1380 790,1430L770,1520H310Z',C.cream,[280,1370,520,160],T.st(C.grey,1300,1.5,3));
  S(g,'M240,1420L840,1420L780,1620H300Z',C.wood,[240,1420,600,200],T.gr(C.woodD,14,4,3),T.shadeR(C.woodD,1300));for(let i=0;i<8;i++)line(g,`M${300+i*68},1450L${322+i*62},1596`,C.woodD,10);fill(g,rect(226,1404,630,26,13),C.woodD);line(g,'M250,1640C370,1730 710,1730 830,1640',C.woodD,28)},t=>({r:Math.sin(q(t)*1.9)*.05,px:540,py:1690}));
});
// 11/12 empty nest -> answered
function nestScene(end,cam,alive){scene(end,cam,(L,Y)=>{
 L(.3,g=>{sky(g,alive?C.mint:'#A9B3A6',alive?C.mint2:'#87938a',9000);if(alive){cloud(g,240,380,1.2);cloud(g,880,560,1)}else{cloud(g,240,420,1.3,'#C9CCBF','#87938a');cloud(g,880,640,1.1,'#C9CCBF','#87938a')}},t=>({x:-t*8}));
 L(1,g=>{const br='M-90,1330C160,1240 420,1290 640,1220C800,1170 960,1190 1170,1090L1170,1160C980,1250 820,1230 670,1290C440,1370 180,1330 -90,1440Z';S(g,br,alive?C.woodD:'#6d6153',[-90,1080,1260,370],T.da(C.ink,260,20,50,-.12,.2,4),T.st(C.paper,900,1.5,4),T.shadeB(C.ink,2200));line(g,'M200,1290C240,1160 170,1060 210,930M206,1090C260,1040 290,1010 300,960M860,1200C850,1080 930,1000 910,860M900,1010C960,960 980,930 1010,900M340,1330C360,1430 330,1500 370,1590M760,1270C790,1380 850,1430 850,1530',alive?C.woodD:'#6d6153',18)});
 if(alive)L(1,g=>{for(const[x,y]of[[455,1090],[548,1064],[640,1094]]){S(g,ell(x,y,48,56),C.sand,[x-50,y-58,100,116],T.st(C.woodD,260,1.4,3));fill(g,ell(x-14,y-12,6),C.ink);fill(g,ell(x+16,y-12,6),C.ink);fill(g,poly([[x-15,y+4],[x+17,y+4],[x+1,y-26-8]]),C.terra)}},t=>({y:Math.abs(Math.sin(q(t)*6))*-14}));
 L(1,g=>{S(g,'M340,1110C380,1150 720,1150 760,1110C760,1230 680,1290 550,1290C420,1290 340,1230 340,1110Z',C.woodD,[330,1100,440,200],T.da(C.ink,330,40,90,.2,.5,4),T.da(C.sand,300,40,90,-.2,.5,4));for(let i=0;i<26;i++){const x=R(340,740);line(g,`M${x},${R(1108,1140)}q${R(10,40)},${R(-24,10)} ${R(40,90)},${R(-10,16)}`,i%2?C.wood:C.sand,6)}});
 if(alive){const pts=[];srand(31);for(const[x,y]of[[210,930],[300,960],[206,1090],[910,860],[1010,900],[905,1010],[370,1590],[850,1530],[800,1390],[350,1470],[60,1320],[1040,1150]])for(let i=0;i<5;i++)pts.push([x+R(-70,70),y+R(-60,60),R(6),R(.7,1.25),R(0,.7),i<3]);
  Y(1.05,(g,t)=>{pts.forEach(([x,y,a,s,d,leaf],i)=>{const m=back((q(t)+.2-d)/.4);if(q(t)+.2<d)return;g.save();g.translate(x,y);g.rotate(a+Math.sin(q(t)*2+i)*.05);g.scale(s*m,s*m);if(leaf){fill(g,'M0,0C20,-38 60,-40 92,0C60,26 20,24 0,0Z',i%2?C.green:C.green2);line(g,'M6,0H74',C.mint,3)}else{for(let k=0;k<5;k++){g.rotate(1.2566);fill(g,ell(0,-20,13,19),C.white)}fill(g,ell(0,0,9),C.terra)}g.restore()})});
  L(1,g=>{S(g,'M700,1000C690,900 770,830 850,850C880,800 960,800 975,860L1020,880L975,896C980,1000 900,1080 800,1080L650,1180L668,1120Z',C.green,[640,800,390,390],T.knit,T.shadeR(C.deep,1000));S(g,'M730,1010C760,930 850,930 880,980C850,1050 780,1070 700,1100Z',C.dg,[700,920,190,190],T.da(C.mint2,60,20,40,2.6,.2,4));fill(g,poly([[968,858],[1034,880],[968,900]]),C.gold);fill(g,ell(934,860,8),C.cream);line(g,'M810,1080V1160M850,1070V1150',C.terra,8)},t=>({r:Math.sin(q(t)*2.6)*.03,x:-50,y:24,px:830,py:1150}))}
 else Y(1.1,(g,t)=>{srand(6);for(let i=0;i<4;i++){const k=q(t+R(0,2.5));g.save();g.translate(R(200,900)-k*60,R(700,1100)+k*110);g.rotate(Math.sin(k*3+i));fill(g,'M-20,0C-8,-13 10,-13 22,0C10,13 -8,13 -20,0Z','#7a6a58');g.restore()}});
})}
nestScene(43.7,[1.02,1.12],0);nestScene(46.42,[1.12,1.05],1);
// 13 desk, high angle
scene(48.62,[1,1.07],(L,Y)=>{
 L(1,g=>{S(g,rect(...FULL),'#A7A98F',FULL,T.st('#8b8f76',9000,1.5,3.5));S(g,rect(-B,930,1240,1100),C.wood,[-B,930,1240,1100],T.gr(C.woodD,15,5,3),T.st(C.woodD,3500,1.4,3));
  S(g,'M-80,190C60,220 130,330 120,440C90,520 0,540 -80,540Z',C.dg);
  [[-60,1120,240,60,C.green2],[-40,1180,230,50,C.cream],[-60,1230,250,70,C.terra],[-50,1300,250,56,C.dg]].forEach(([x,y,w,h,c])=>S(g,rect(x,y,w,h,6),c,[x,y,w,h],T.st(C.ink,120,1.4,3)));
  S(g,poly([[-30,1590],[230,1540],[300,1850],[20,1930]]),C.cream,[-40,1530,350,410],T.da(C.ink,150,20,60,-.2,.03,4))});
 L(1,g=>{S(g,'M150,1230C110,900 160,640 330,540C430,480 660,470 780,530C960,620 1010,900 960,1230C800,1330 330,1330 150,1230Z',C.green,[110,470,900,840],T.knit,T.shadeR(C.deep,5000),T.shadeB(C.deep,2500));S(g,'M470,620C500,900 520,1000 560,1130L700,1130C730,960 720,760 690,620Z',C.cream,[470,620,260,510],T.da(C.paper2,280,40,60,1.57,.04,4))});
 const nod=t=>({r:Math.sin(q(t)*1.4)*.022,y:Math.sin(q(t)*1.4)*5,px:600,py:760});
 L(1,g=>{S(g,'M452,560C440,740 500,900 610,906C720,900 760,740 745,560Z',C.skin,[440,560,310,350],T.shadeR(C.skinD,2600));S(g,ell(446,650,22,48),C.skin,[424,602,44,96],T.st(C.skinD,120,1.3,3));
  S(g,'M430,610C400,400 480,300 610,300C740,300 810,410 775,610C740,720 650,790 580,770C500,750 470,690 460,640L456,700C440,700 432,660 430,610Z',C.ink,[400,300,400,490],T.st('#4d4d45',1500,1.3,2.6))},nod);
 L(1,g=>{S(g,'M960,1130C1000,960 940,880 890,820L780,880C800,980 800,1080 830,1190Z',C.green2,[770,810,230,380],T.knit);S(g,'M868,880C880,800 820,700 770,650C740,630 720,650 740,690C700,660 680,690 712,730C680,716 672,750 706,780C720,850 760,900 790,930Z',C.skin,[670,630,215,310],T.shadeR(C.skinD,1300));line(g,'M740,690L784,752M712,730L760,782',C.skinD,5)},nod);
 L(1,g=>{S(g,poly([[270,1290],[600,1220],[660,1690],[350,1780]]),C.ink);S(g,poly([[260,1270],[560,1210],[640,1650],[350,1740]]),C.cream,[260,1200,390,550],T.st(C.paper2,900,1.4,3));S(g,poly([[560,1210],[850,1190],[950,1620],[640,1650]]),C.white,[560,1180,400,480],T.st(C.paper2,900,1.4,3));for(let i=0;i<9;i++){line(g,`M${628+i*7},${1270+i*36}l${R(80,110)},-7m24,-2l${R(50,90)},-6`,C.ink,6)}for(let i=0;i<22;i++)line(g,`M${548+i*3.7},${1216+i*20}q14,-14 26,4`,C.ink,5)});
 Y(1,(g,t)=>{const k=q(t),n=(k+.6)*2.2;for(let i=0;i<8;i++){const f=cl(n-i);if(f>0)line(g,`M${330+i*9},${1330+i*44}l${170*f},${-26*f}`,C.ink,6)}const row=Math.min(7,Math.floor(n)),f=cl(n-row);g.save();g.translate(330+row*9+170*f-420,1330+row*44-26*f-1400+Math.sin(k*30)*4);srand(7);
  S(g,'M150,1160C190,1270 230,1370 300,1470L390,1420C360,1300 340,1200 330,1120Z',C.green,[150,1120,250,350],T.st(C.dg,900,2,4),T.st('#78AF6E',350,1.5,3));S(g,'M292,1476L394,1414C440,1420 490,1440 500,1480C480,1540 400,1570 340,1540Z',C.skin,[290,1410,215,150],T.shadeB(C.skinD,600));line(g,'M418,1398L500,1240',C.ink,17);line(g,'M400,1450L452,1444M410,1486L470,1470',C.skinD,5);g.restore()});
 L(1.15,g=>{S(g,ell(900,1790,120,60),C.paper);S(g,'M810,1660H990V1760C980,1810 820,1810 810,1760Z',C.terra,[810,1660,180,150],T.shadeR(C.terraD,900));S(g,ell(900,1660,90,32),C.cream);S(g,ell(900,1664,74,23),'#4a2d1c')});
});
// 14 dua from behind
scene(51.74,[1,1.1],(L,Y)=>{
 L(.8,g=>{S(g,rect(...FULL),'#C9CBB8',FULL,T.st('#a9ad98',9000,1.5,3.5));S(g,arch(700,240,270,560),C.wood,[700,240,270,560],T.gr(C.woodD,16,4,3));const a=arch(734,290,202,474);clip(g,a,()=>{fill(g,a,C.mint);cloud(g,840,520,.4);bush(g,770,760,80);bush(g,900,770,90,C.dg)});S(g,rect(90,420,250,24),C.woodD);[[110,C.green2,150],[150,C.terra,170],[192,C.dg,140],[232,C.gold,160],[274,C.green,150]].forEach(([x,c,h])=>S(g,rect(x,420-h,36,h,4),c,[x,420-h,36,h],T.st(C.ink,80,1.3,2.6)))});
 L(1,g=>{S(g,rect(-B,1240,1240,800),C.cream,[-B,1240,1240,800],T.st('#8d9a80',2900,3,9),T.st(C.paper2,3000,3,8));rug(g,70,1270,940,760,.3)});
 const br=t=>({sy:1+Math.sin(q(t)*2)*.006,py:1700});
 L(1.05,man,br);L(1.05,g=>mirror(g,armL),t=>({y:Math.sin(q(t)*2)*8-4}));
});
// 15 cupped hands under the night sky
scene(53.84,[1,1.1],(L,Y)=>{
 L(.3,g=>{sky(g,C.night,C.deep,9000);stars(g,600,1700);clip(g,P('M-80,1100C300,900 600,500 1160,100V700C700,900 400,1300 -80,1600Z'),()=>dots(g,FULL,'#7FB49A',5200,1.2,3.4))});
 Y(.5,(g,t)=>{for(const[r,o]of[[520,.08],[360,.12],[210,.2]]){g.globalAlpha=o;fill(g,ell(540,1120,r+Math.sin(q(t)*3)*8),C.gold)}g.globalAlpha=1;srand(15);for(let i=0;i<22;i++){const k=(q(t)*.5+R())%1,x0=R(-100,1180),x=x0+(540-x0)*k,y=-60+1190*k*k;g.globalAlpha=cl(k*4)*(1-k*.4);const s=R(9,20);g.save();g.translate(x,y);g.rotate(k*3);fill(g,`M0,${-s}Q${s*.16},${-s*.16} ${s},0Q${s*.16},${s*.16} 0,${s}Q${-s*.16},${s*.16} ${-s},0Q${-s*.16},${-s*.16} 0,${-s}Z`,C.gold);g.restore()}});
 L(1.1,g=>mirror(g,g=>{S(g,'M-40,2010L80,1640L380,1760L330,2010Z',C.green,[-40,1630,430,380],T.knit);S(g,'M66,1650L390,1776L410,1730L84,1600Z',C.cream,[60,1600,350,180],T.da(C.paper2,90,30,44,1.9,.05,4));
  S(g,'M92,1604C100,1440 130,1330 200,1230C214,1200 246,1206 240,1240L226,1290C270,1200 300,1150 326,1156C352,1164 330,1210 312,1264C350,1180 380,1136 404,1146C428,1158 402,1220 386,1276C420,1210 446,1180 466,1192C486,1206 462,1270 450,1310C500,1360 536,1420 538,1500C530,1620 470,1700 400,1740Z',C.skin,[90,1150,450,600],T.shadeB(C.skinD,3800),T.st('#C77856',900,1.4,3));line(g,'M226,1290L206,1360M312,1264L284,1350M386,1276L356,1370M250,1500C330,1440 430,1440 520,1490M300,1600C330,1530 420,1500 500,1540',C.skinD,6)}),t=>({y:Math.sin(q(t)*2.4)*8}));
});
// 16 congregation
scene(58.5,[1,1.12],(L,Y)=>{
 L(.7,g=>{dashWall(g);S(g,arch(350,200,380,700),C.cream,[350,200,380,700],T.st(C.wood,2500,1.4,3));S(g,arch(386,256,308,644),C.green2,[386,256,308,644],T.st(C.mint2,2600,1.5,3.4),T.shadeR(C.deep,2600));for(const x of[70,800]){S(g,arch(x,330,210,430),C.wood);S(g,arch(x+18,356,174,390),C.mint,[x+18,356,174,390],T.st(C.cream,700,2,4));line(g,`M${x+105},360V746M${x+18},560H${x+192}`,C.wood,10)}
  S(g,rect(-B,890,1240,1200),C.green,[-B,890,1240,1200],T.knit)});
 const cs=[C.white,C.green,C.terra,C.cream,C.green2,C.grey,'#5DA35F'];
 const row=(y,s,n,off,sd)=>g=>{srand(sd);for(let i=0;i<n;i++){const x=off+i*(1240/n)*1;g.save();g.translate(x,y+R(-12,12));g.scale(s,s);const c=cs[Math.floor(R(0,6.99))];
   S(g,'M-150,420C-160,200 -140,110 -60,80H60C140,110 160,200 150,420Z',c,[-160,80,320,340],T.st(c===C.white||c===C.cream?C.grey:C.deep,1100,1.8,3.8),T.shadeR(C.deep,500));S(g,rect(-34,20,68,80),C.skin,[-34,20,68,80],T.shadeR(C.skinD,150));S(g,ell(0,-30,66,82),[C.skin,C.skinD,'#C77856'][Math.floor(R(0,2.99))]);S(g,ell(0,-40,68,72),C.ink);
   if(R()<.75)S(g,'M-72,-46C-76,-124 -40,-136 0,-136C40,-136 76,-124 72,-46C30,-32 -30,-32 -72,-46Z',C.cream,[-76,-140,152,110],T.st('#5f6b5a',210,2,3.6));g.restore()}};
 [[1010,.55,8,30],[1160,.72,6,80],[1350,.92,5,20],[1590,1.2,4,130],[1860,1.5,3,60]].forEach(([y,s,n,o],i)=>L(.8+i*.14,row(y,s,n,o,50+i),t=>({y:Math.sin(q(t)*1.5+i)*4})));
});
// 17 Quran on its stand
scene(61.17,[1,1.1],(L,Y)=>{
 L(.7,g=>{S(g,rect(...FULL),C.mint2,FULL,T.da(C.green2,1500,10,22,1.57,.2,4),T.st(C.mint,4000,1.5,3.5))});Y(.7,(g,t)=>rays(g,540,960,16,.24,C.cream,t*.07));
 L(1,g=>{S(g,rect(-B,1420,1240,620),C.green,[-B,1420,1240,620],T.knit);fill(g,ell(540,1690,380,46),'rgba(8,25,15,.5)');
  S(g,'M250,1140L330,1120L770,1660L690,1690Z',C.woodD,[250,1110,520,580],T.gr(C.ink,16,4,3));S(g,'M830,1140L750,1120L310,1660L390,1690Z',C.wood,[310,1110,520,580],T.gr(C.woodD,16,4,3));
  mirror(g,g=>{S(g,'M540,1190L130,1050L160,770L540,900Z',C.dg);S(g,'M540,1160C440,1090 300,1060 160,1030L186,740C320,760 460,800 540,870Z',C.white,[150,730,400,440],T.st(C.paper2,1200,1.3,3),T.shadeR(C.paper2,1600));line(g,'M204,772C330,792 450,824 520,882L520,1118C430,1064 310,1034 184,1008Z',C.green,7);for(let i=0;i<7;i++)line(g,`M${226-i*2},${812+i*30}C330,${830+i*30} 430,${858+i*30} 500,${900+i*28}`,i==3?C.terra:C.ink,6)});line(g,'M540,872V1180',C.wood,7)});
 Y(1.1,(g,t)=>{srand(3);g.fillStyle=C.white;for(let i=0;i<40;i++){const k=(q(t)*.25+R())%1;g.globalAlpha=(1-k)*.9;g.beginPath();g.arc(R(200,880),1000-k*800,R(3,7),0,7);g.fill()}});
});
// 18 storm parts
scene(65.8,[1.02,1.12],(L,Y)=>{
 L(.3,g=>{sky(g,C.mint,C.cream,9000)});Y(.3,(g,t)=>rays(g,540,640,18,.5,C.cream,t*.05));L(.35,g=>S(g,ell(540,640,160),C.white,[380,480,320,320],T.st(C.gold,1300,1.5,3,(u,v)=>v)));
 const dk=['#22463B','#2D5647','#1A392F'];
 [-1,1].forEach(s=>L(.7,g=>{srand(s+9);for(let i=0;i<9;i++)cloud(g,540+s*(150+(i%3)*190),170+Math.floor(i/3)*300+(i%3)*60,1.45,dk[i%3],C.deep)},t=>({x:s*(-60+430*eo((t-.3)/4.2))})));
 Y(.8,(g,t)=>{const k=q(t),o=1-cl(k/2.6);if(!o)return;g.globalAlpha=o*.8;srand(2);g.strokeStyle=C.mint;g.lineWidth=4;g.beginPath();for(let i=0;i<120;i++){const x=R(-50,1130),y=(R(0,1900)+k*1500)%1500-100;g.moveTo(x,y);g.lineTo(x-14,y+60)}g.stroke()});
 L(.7,g=>waves(g,1080,'#4F9C86',C.cream,460,3),sway(16,1.1));
 L(.85,g=>{S(g,'M390,1110H690C664,1206 640,1226 600,1230H480C440,1226 412,1190 390,1110Z',C.woodD,[390,1110,300,120],T.gr(C.ink,16,3,3));line(g,'M540,1110V800',C.ink,11);S(g,'M556,812C664,880 690,970 680,1076H556Z',C.white,[556,812,134,266],T.shadeR(C.grey,800));S(g,'M524,870C460,920 436,1000 440,1076H524Z',C.terra,[436,870,90,206],T.st(C.terraD,500,1.5,3))},t=>{const k=q(t),a=1.6-cl(t/3);return{r:Math.sin(k*1.7)*.06*a,y:Math.sin(k*2.1)*10*a,px:540,py:1220}});
 L(1,g=>waves(g,1210,'#3B8470',C.cream,360,5),sway(24,1.2,2,6));L(1.2,g=>waves(g,1430,C.green2,C.mint,330,7),sway(30,1.05,4,8));L(1.35,g=>waves(g,1660,C.dg,C.mint2,300,9),sway(36,1.1,1,10));
});
// 19 walking to the mosque
scene(71.7,[1,1.16],(L,Y)=>{
 L(.3,g=>{sky(g,C.mint,C.mint2);cloud(g,170,360,1.1);cloud(g,920,300,1.2);cloud(g,860,600,.7)});Y(.4,birds([[90,560,.5,42,-14,0],[10,640,.4,44,-12,2],[-60,520,.42,46,-10,4]]));
 L(.6,g=>{mirror(g,g=>{S(g,rect(150,520,74,600),C.white,[150,520,74,600],T.st(C.grey,900,1.4,3));fill(g,rect(134,700,106,20),C.paper2);S(g,'M146,520C146,470 187,460 187,400C187,460 228,470 228,520Z',C.green2)});
  S(g,rect(260,800,560,330),C.white,[260,800,560,330],T.st(C.grey,3500,1.4,3),T.shadeR(C.grey,1500));S(g,'M330,800C300,640 460,600 540,500C620,600 780,640 750,800Z',C.green,[310,500,460,300],T.st(C.mint,1500,1.6,3.4),T.shadeR(C.deep,2200));line(g,'M540,505V440',C.gold,8);S(g,ell(540,430,22),C.gold);S(g,ell(550,424,18),C.mint);fill(g,rect(250,790,580,24),C.paper2);
  S(g,arch(460,860,160,270),C.dg,[460,860,160,270],T.st(C.green,700,1.5,3));mirror(g,g=>{S(g,arch(300,900,100,170),C.mint2);line(g,'M350,910V1070M300,1000H400',C.white,7)})});
 L(.8,g=>{grass(g,1110);S(g,'M470,1110H610L900,2010H180Z',C.paper,[180,1110,720,900],T.st(C.grey,2600,3,10),T.st(C.white,900,3,9));mirror(g,g=>{for(let i=0;i<5;i++)bush(g,430-i*62-i*i*8,1150+i*i*34+i*26,34+i*14,i%2?C.dg:C.green2)})});
 L(.95,g=>mirror(g,g=>{palm(g,330,1190,.62);palm(g,190,1370,.95)}),t=>({r:Math.sin(q(t)*1.2)*.004,py:1500}));L(1.25,g=>mirror(g,g=>palm(g,-10,1820,1.55,560)),t=>({r:Math.sin(q(t)*1.1+1)*.005,py:1900}));
 Y(.9,(g,t)=>{const k=q(t),w=k*5.4,s=1.02-.022*t;g.translate(540,1330-10*t);g.scale(s,s);g.translate(0,-Math.abs(Math.sin(w))*9);g.rotate(Math.sin(w)*.012);srand(4);fill(g,ell(0,214,96,16),'rgba(20,40,25,.35)');
  for(const e of[-1,1]){const l=Math.max(0,Math.sin(w)*e)*24;S(g,rect(e*30-23,120-l,46,84,8),C.ink);fill(g,ell(e*30,206-l,27,12),C.woodD)}
  for(const e of[-1,1]){g.save();g.translate(e*78,-120);g.rotate(-e*.10+Math.sin(w)*.12);S(g,'M-24,0C-30,80 -26,130 -20,170H20C26,130 30,80 24,0Z',C.paper,[-30,0,60,170],T.st(C.grey,170,1.4,2.8));S(g,ell(0,184,17,22),C.skin);g.restore()}
  S(g,'M-84,-128C-60,-160 60,-160 84,-128C92,-20 92,80 88,160C40,172 -40,172 -88,160C-92,80 -92,-20 -84,-128Z',C.white,[-92,-160,184,332],T.st(C.grey,800,1.4,2.8),T.shadeR('#8d9a8a',900));
  S(g,rect(-24,-186,48,46),C.skin);S(g,ell(0,-224,47,56),C.skin,[-47,-280,94,112],T.shadeR(C.skinD,300));S(g,ell(0,-234,49,48),C.ink);S(g,'M-52,-234C-54,-290 -28,-298 0,-298C28,-298 54,-290 52,-234C20,-224 -20,-224 -52,-234Z',C.cream,[-54,-300,108,76],T.st('#5f6b5a',130,1.6,2.8))});
});
