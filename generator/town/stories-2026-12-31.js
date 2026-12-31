const FOLK={gus:{skin:'#E3A07A',body:'#3D5BC4',leg:'#27336B',hat:'top',stache:true,hc:'#6B3E26',pitch:.75},pip:{skin:'#8C5A3C',body:'#F0703A',leg:'#40518A',hair:'puffs',hc:'#241815',pitch:1.5},
 flo:{skin:'#F0BE98',body:'#D8447A',leg:'#4A2B5C',hair:'curl',hc:'#B4552B',pitch:1.25},bo:{skin:'#A56B45',body:'#2E8B6F',leg:'#1F3E46',hat:'cap',hc:'#E0A72E',pitch:.85},
 hush:{skin:'#D99B74',body:'#7A4FB5',leg:'#33264F',hair:'bun',hc:'#5A5F6E',glasses:true,pitch:1.35},lenny:{skin:'#F0BE98',body:'#E2573F',leg:'#2D3E66',hair:'flat',hc:'#3A2A22',stripe:'#FFE3C2',pitch:1},
 mom:{skin:'#F0BE98',body:'#1F8C96',leg:'#3B2F55',hair:'curl',hc:'#3A2A22',pitch:1.3},cat:{kind:'cat',body:'#33303F',belly:'#CFC8D8',pitch:1.6}};
const pick=o=>Object.fromEntries(Object.entries(o).map(([k,at])=>[k,{...FOLK[k],at}]));
STORIES['yap-town-mayor']={root:55,bpm:118,pal:{sky:'#FFD49A',sun:'#FFF1C4',hill:'#E9B878',ground:'#7DAE5C',path:'#D9B27A',houses:['#F6EBD2','#E98F6B','#8FBFB5','#F2C14E'],roofs:['#A8453A','#5B4A7A','#2F6671']},tower:{x:-560,h:1500},skip:[-2,-1,0,1],
cast:pick({gus:{x:0,on:true},pip:{x:150,s:.35},flo:{x:-330,s:.9},bo:{x:330,s:1}}),shots:[
{d:3.8,cap:'In this town, every word makes you bigger.',cam:{fit:'gus',px:560,max:2.8,dx:0},a:{gus:{s:[1,1.7],yap:true,mood:'happy'}}},
{d:4.4,cap:'Gus never stops talking.',cam:{z:1.05,x:60},a:{gus:{s:[1.7,2.9],say:'And another thing! And ANOTHER thing!'},flo:{on:true,mood:'sad',look:[1,-1]},bo:{on:true,mood:'sad',look:[-1,-1]}}},
{d:4.6,cap:'Pip hasn’t said a word in nine years.',cam:{z:[5,5.6],x:300},a:{gus:{s:2.9},flo:{on:false},bo:{on:false},pip:{on:true,x:300,look:[0,0]}}},
{d:4.6,cap:'And here, the biggest person gets to be mayor.',cam:{z:.95,x:60},a:{gus:{say:'I wrote a short speech!',mood:'happy'},pip:{x:270,look:[-1,-1]},flo:{on:true,mood:'shock',look:[1,-1]},bo:{on:true,x:400,mood:'shock',look:[-1,-1]}}},
{d:4.6,cap:'It was not a short speech.',cam:{fit:'gus',px:640,max:1.05},a:{gus:{s:[2.9,6.5],say:'Point one. My childhood.'}}},
{d:4.6,cap:'By lunch, he’s taller than the clock tower.',cam:{fit:'gus',px:640,dx:-140},a:{gus:{s:[6.5,15],say:'Point nine. Soup.'}}},
{d:4.8,cap:'By dinner, planes have to go around him.',cam:{fit:'gus',px:640},a:{gus:{s:[15,42],say:'Point forty. More soup.'}},over:(l)=>{const a=l*1.5-1,px=540+Math.cos(a)*400,py=1180+Math.sin(a)*70;x.save();x.translate(px,py);x.scale(Math.sin(a)>0?-1:1,1);rr(-42,-9,84,18,9,PAPER);x.fillStyle='#C63D3D';x.beginPath();x.moveTo(-40,-5);x.lineTo(-54,-30);x.lineTo(-26,-7);x.fill();x.beginPath();x.moveTo(10,2);x.lineTo(-16,30);x.lineTo(-8,2);x.fill();x.restore()}},
{d:4.8,cap:'By midnight, his head is in space.',cam:{fit:'gus',px:760},a:{gus:{s:[42,122],yap:true}}},
{d:5.4,quiet:true,cap:'But there’s no air in space. So there’s no sound.',cam:{head:'gus',px:1050,sy:1180,dx:120},a:{gus:{yap:true,mute:true,mood:'shock',look:[1,0]}}},
{d:4.4,cap:'And if nobody hears it, it doesn’t count.',cam:{head:'gus',px:1250,sy:1180,dx:80},a:{gus:{mood:'shock',look:[0,1],arms:'up'}},fx:[['gulp',1.4]]},
{d:4.8,cap:'Gus shrinks all the way back down.',cam:{fit:'gus',px:640,max:3.4},a:{gus:{s:[122,.24],mood:'shock',arms:'up'},pip:{on:false},flo:{on:false},bo:{on:false}},fx:[['fall',.4]]},
{d:4.2,cap:'Now the whole town is looking at Pip.',cam:{z:[1.7,1.9],x:90},a:{gus:{x:-60,mood:'sad',look:[1,-.4],arms:'down'},pip:{on:true,x:90,s:.6,mood:'shock'},flo:{on:true,x:-110,look:[1,0],mood:'happy'},bo:{on:true,x:290,look:[-1,0],mood:'happy'}}},
{d:3.8,cap:'Pip says one word.',cam:{fit:'pip',px:560,max:4},a:{pip:{s:[.6,1.15],say:'Hi.',mood:'happy',wait:.7},gus:{on:false},flo:{on:false},bo:{on:false}},fx:[['ding',1.3]]},
{d:4,cap:'Biggest in town. Pip is mayor!',cam:{z:2,x:90},a:{pip:{hat:'crown',sash:true,mood:'glee',arms:'up'},gus:{on:true,x:-10,mood:'sad',look:[1,-1]},flo:{on:true,s:.8,x:-110,mood:'glee',arms:'up'},bo:{on:true,s:.85,x:285,mood:'glee',arms:'up'}},fx:[['cheer',.3]]},
{d:5,cap:'Then Pip remembered nine years of stuff to say.',cam:{fit:'pip',px:600,max:2.6},a:{pip:{s:[1.15,7],say:'Thanks! So, funny story...',mood:'happy',sash:true},gus:{mood:'shock'},flo:{arms:'up',mood:'shock'},bo:{arms:'up',mood:'shock'}}}]};
STORIES['yap-town-librarian']={root:60,bpm:104,sun:true,pal:{sky:'#C9D8FF',sun:'#FFE48F',hill:'#A6BBEA',ground:'#4F9A83',path:'#E6D3B0',houses:['#FFF3DC','#F29CA3','#F7C65B','#9CCBE8'],roofs:['#6A3E77','#2B5D7D','#C0503F']},tower:{x:0,h:1500},skip:[-1,0,1],
cast:pick({hush:{x:320,s:.9},bo:{x:-200},flo:{x:240},pip:{x:560,s:.6},cat:{x:0,s:.9,y:1500}}),shots:[
{d:3.6,cap:'In this town, talking makes you grow.',cam:{z:1.25,x:590},a:{bo:{on:true,x:440,s:[1,1.8],yap:true,mood:'happy',look:[1,0]},flo:{on:true,x:740,s:[1,2],yap:true,mood:'happy',look:[-1,0]}}},
{d:4.2,cap:'And staying quiet makes you shrink.',cam:{z:2.4,x:420},a:{bo:{on:false},flo:{on:false},hush:{on:true,x:420,s:[1.1,.4],arms:'book',look:[0,1]}},fx:[['fall',.4]]},
{d:4.4,cap:'So Miss Hush, the librarian, is smaller than a teacup.',cam:{z:[8,9],x:420},a:{hush:{s:.2,arms:'book',look:[0,1]}},over:()=>{const a=X(462),b=Y(0),u=cam.z;ln([[a+24*u,b-38*u],[a+38*u,b-34*u],[a+34*u,b-16*u],[a+18*u,b-14*u]],5*u,'#E2573F');x.fillStyle='#E2573F';x.beginPath();x.moveTo(a-26*u,b-50*u);x.lineTo(a+26*u,b-50*u);x.quadraticCurveTo(a+24*u,b,a,b);x.quadraticCurveTo(a-24*u,b,a-26*u,b-50*u);x.fill();el(a,b-50*u,26*u,5*u,'#7A3B22')}},
{d:4.6,cap:'One day, the cat got stuck on the clock tower.',cam:{z:[.95,1.15],x:0,y:[850,930]},a:{hush:{on:false},cat:{on:true,say:'Meow?!',mood:'mad'}}},
{d:4.6,cap:'Bo tried to talk himself up there.',cam:{z:.46,x:-60},a:{cat:{look:[-1,0]},bo:{on:true,x:-420,s:[1,5.6],say:'Here kitty! Kitty kitty kitty!',mood:'happy',look:[1,-1]}}},
{d:4.2,cap:'But he ran out of things to say.',cam:{z:.46,x:-60},a:{bo:{s:[5.6,1.6],mood:'sad',say:null,look:[0,1]}},fx:[['fall',.5]]},
{d:4.4,cap:'So did Flo.',cam:{z:.62,x:140},a:{bo:{mood:'sad'},flo:{on:true,x:420,s:[1,3.2],say:'Nice weather. Um. Clouds.',look:[-1,-1]}}},
{d:4.6,cap:'Then a kid asked Miss Hush a question.',cam:{z:3.9,x:480},a:{bo:{on:false},flo:{on:false},cat:{on:false},pip:{on:true,x:540,s:.6,say:'What are you reading?',look:[-1,1],mood:'happy',bdx:-60},hush:{on:true,x:415,s:.2,arms:'book',look:[1,-1]}}},
{d:3.4,cap:'Nobody had ever asked her that.',cam:{z:[9,11],x:415},a:{pip:{on:false},hush:{arms:'book',mood:'shock',look:[0,0]}},fx:[['ding',.9]]},
{d:4.6,cap:'And she had a LOT to say.',cam:{fit:'hush',px:600,max:9,dx:165},a:{hush:{s:[.2,2.4],say:'OK so there’s this dragon...',mood:'happy',arms:'talk'}}},
{d:4.8,cap:'By chapter two, she could see over the tower.',cam:{fit:'hush',px:660,max:.7,dx:-150},a:{cat:{on:true,look:[1,0],mood:'ok'},hush:{s:[2.4,8.4],say:'...and the dragon is her SISTER!',mood:'happy',arms:'talk'}}},
{d:4.2,cap:'She picked the cat right off the roof.',cam:{z:.43,x:80},a:{hush:{mood:'glee',arms:'out'},cat:{on:false}},over:(l,sh,t)=>{const o={...sh.st.cat,on:true,x0:-300,x1:-300,y:1010,mood:'ok',s0:1.5,s1:1.5};person('cat',{...o,x0:415-98*8.4,x1:415-98*8.4},sh,t)},fx:[['ding',.6]]},
{d:4,cap:'And set it down, safe and sound.',cam:{z:1.45,x:500},a:{hush:{on:false},cat:{on:true,x:500,y:0,s:.9,mood:'ok'},pip:{on:true,x:640,s:.6,mood:'glee',arms:'up'},bo:{on:true,x:330,s:1,mood:'glee',arms:'up'},flo:{on:true,x:770,s:1,mood:'glee',arms:'up'}},fx:[['cheer',.3]]},
{d:3.6,cap:'The cat looked at everyone and said...',cam:{z:[3,4],x:500},a:{cat:{mood:'mad'},bo:{on:false},flo:{on:false},pip:{on:false}}},
{d:5.4,cap:'Uh oh.',cam:{fit:'cat',px:680,max:.7},a:{cat:{s:[.9,9],say:'FINALLY. Let me tell you about MY day.',mood:'mad'},bo:{on:true,x:290,mood:'shock',arms:'up'},flo:{on:true,x:740,mood:'shock',arms:'up'},pip:{on:true,x:840,mood:'shock',arms:'up'}}}]};
const HX=0,HWd=640,HH=470;function cut(front,roofUp,t){const u=cam.z,a=X(HX-HWd/2),b=Y(HH);if(!front){x.fillStyle='#F3D9A6';x.fillRect(a,b,HWd*u,HH*u);x.fillStyle='#E7C586';for(let i=0;i<8;i++)x.fillRect(a+(18+i*80)*u,b,30*u,HH*u);rr(a+70*u,b+90*u,120*u,110*u,8*u,'#3C4B78');rr(a+80*u,b+100*u,100*u,90*u,4*u,'#7FA0D8');rr(a+470*u,b+(HH-150)*u,130*u,150*u,20*u,'#4C8C7D');rr(a+455*u,b+(HH-80)*u,160*u,80*u,20*u,'#5FA593')}
 else{x.fillStyle='#B4483E';x.fillRect(a-22*u,b,26*u,HH*u);x.fillRect(a+HWd*u-4*u,b,26*u,HH*u);x.fillRect(a-22*u,b+(HH-16)*u,(HWd+44)*u,20*u);x.save();x.translate(X(HX),b);if(roofUp){x.translate(0,-roofUp*u);x.rotate(-.16)}x.fillStyle='#8A5AA0';x.beginPath();x.moveTo(-400*u,0);x.lineTo(0,-190*u);x.lineTo(400*u,0);x.closePath();x.fill();x.restore()}}
const inH=r=>({under:(l,sh,t)=>cut(false,0,t),over:(l,sh,t)=>cut(true,typeof r==='function'?r(l,sh,t):r,t)});
const roofOn=(l,sh,t)=>Math.max(0,size(sh.st.lenny,sh,t)*207-HH+20);
STORIES['yap-town-quick-call']={root:53,bpm:110,night:true,sun:false,pal:{sky:'#2B2E63',sun:'#fff',hill:'#3B3F7D',ground:'#3E7F6B',path:'#6B8F7A',houses:['#D98C6A','#8C7BC4','#5FA8A0','#E0B45A'],roofs:['#5A2E4F','#27466B','#8A3B3B']},skip:[-2,-1,0,1],
behind:null,cast:pick({lenny:{x:0,on:true,arms:'phone'},bo:{x:-520},flo:{x:500},pip:{x:300,s:.6},mom:{x:0,s:30}}),shots:[
{d:4,cap:'Lenny is stuck in his house. He only wanted a quick call.',cam:{z:.98},a:{lenny:{s:3.4,arms:'phone',mood:'shock',look:[1,0],shake:true}},...inH(roofOn),fx:[['gulp',.5]]},
{d:4.4,cap:'In his town, every word makes you bigger.',cam:{z:1.4,x:0},a:{lenny:{s:[1,1.25],say:'Hi Mom! Quick call!',arms:'phone',mood:'happy'}},...inH(0)},
{d:4.4,cap:'He told her about the bus.',cam:{z:1.3},a:{lenny:{s:[1.25,1.65],say:'It was SO late, Mom.',arms:'phone',mood:'mad'}},...inH(0)},
{d:4.4,cap:'Then he told her about his sandwich.',cam:{z:1.2},a:{lenny:{s:[1.65,2.15],say:'First, the bread...',arms:'phone',mood:'happy'}},...inH(0)},
{d:4,cap:'Bonk. That’s the ceiling.',cam:{z:1.2},a:{lenny:{s:[2.15,2.3],arms:'phone',mood:'shock',look:[0,-1]}},...inH(l=>l>1.1?14*Math.abs(Math.sin((l-1.1)*8))*Math.exp(-(l-1.1)*3):0),fx:[['bonk',1.1]]},
{d:4.6,cap:'Did he hang up? He did not.',cam:{z:.95},a:{lenny:{s:[2.3,3.4],say:'Anyway! The cheese...',arms:'phone',mood:'happy'}},...inH(roofOn)},
{d:4.4,cap:'Now he can’t get out.',cam:{z:.95},a:{lenny:{arms:'phone',mood:'shock',look:[0,1],shake:true}},...inH(roofOn),fx:[['gulp',.8]]},
{d:4.4,cap:'The neighbors pushed. Nothing.',cam:{z:.88},a:{lenny:{arms:'phone',mood:'sad'},bo:{on:true,x:-400,arms:'out',mood:'mad',shake:true,look:[1,0]},flo:{on:true,x:400,arms:'out',mood:'mad',shake:true,look:[-1,0]}},...inH(roofOn)},
{d:4.8,cap:'Then a kid told him the secret.',cam:{z:2.3,x:430},a:{lenny:{arms:'phone',mood:'sad'},bo:{on:false},flo:{on:false},pip:{on:true,x:450,s:.8,say:'You only shrink when you LISTEN.',look:[-1,-1],mood:'happy'}},...inH(roofOn)},
{d:4.4,cap:'So Lenny tried something new.',cam:{z:.95},a:{pip:{on:false},lenny:{say:'How was YOUR day, Mom?',arms:'phone',mood:'ok'}},...inH(roofOn),fx:[['ding',2.6]]},
{d:5.2,cap:'And for once, he just listened.',cam:{z:[.95,1.3]},a:{lenny:{s:[3.4,1],arms:'phone',mood:'happy'}},...inH(roofOn),fx:[['fall',.5],['mom',.4]]},
{d:4,cap:'He was free!',cam:{z:1.5,x:470},a:{lenny:{x:[380,540],s:1,arms:'phone',mood:'glee'}},under:(l,sh,t)=>cut(false,0,t),over:(l,sh,t)=>cut(true,0,t),fx:[['cheer',.3]]},
{d:4.4,cap:'But hang on. Mom talks way more than he does.',cam:{z:[1.9,2.3],x:540},a:{lenny:{x:540,arms:'phone',mood:'shock',say:'Mom... how big are YOU?',wait:.6}}},
{d:4.6,quake:true,cap:'She was calling from the next town over.',cam:{z:.2,x:540},a:{lenny:{arms:'phone',mood:'shock',say:null}},under:(l,sh,t)=>{const p=io(cl((l-.5)/2.6));sh.momy=-3600*(1-p)-1500},fx:[['quake',.2]]},
{d:5.2,cap:'Go call your mom.',cam:{z:.2,x:540},a:{lenny:{arms:'up',mood:'shock',say:null}},fx:[['cheer',3.6]]}]};
// Mom rises behind the town in the last two shots
{const Q=STORIES['yap-town-quick-call'];Q.behind=t=>{const sh=S.shots.findLast(s=>t>=s.t0-1e-6),i=S.shots.indexOf(sh);if(i<13)return;const l=t-sh.t0,y=i===13?mix(-6400,-2700,io(cl((l-.6)/2.8))):-2700;person('mom',{...sh.st.mom,on:true,x0:540,x1:540,s0:29,s1:29,y,mood:'happy',arms:i===14?'talk':'down',look:[0,1],say:i===14?'x':null,t0:.4,t1:3.2,mute:true},{...sh},t)};
 Q.shots[14].over=(l,sh,t)=>{const o={x0:540,x1:540,s0:29,s1:29,y:-2700,say:'You never call!',t0:.35,t1:2.6};bubble('mom',o,sh,t)};Q.shots[14].fx.push(['momtalk',.35])}
