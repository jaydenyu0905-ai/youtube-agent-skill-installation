// Cartoon town where talking makes people bigger. Stories live in stories/*.js
const c=document.querySelector('canvas'),x=c.getContext('2d'),W=1080,H=1920,GY=1560,TAU=Math.PI*2,RW=30000;
const cl=v=>Math.max(0,Math.min(1,v)),mix=(a,b,p)=>a+(b-a)*p,io=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,eo=p=>1-Math.pow(1-p,3);
const h1=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mc=(a,b,p)=>{a=hex(a);b=hex(b);return'rgb('+a.map((v,i)=>Math.round(mix(v,b[i],p))).join()+')'};
const INK='#1D1A26',PAPER='#FFFAF0';let S,cam,T=0;
const X=v=>540+(v-cam.x)*cam.z,Y=v=>GY-(v-cam.y)*cam.z;
function el(a,b,r,q,col,rot=0){x.fillStyle=col;x.beginPath();x.ellipse(a,b,Math.max(0,r),Math.max(0,q),rot,0,TAU);x.fill()}
function rr(a,b,w,h,r,col){x.fillStyle=col;x.beginPath();x.roundRect(a,b,w,h,r);x.fill()}
function ln(p,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()}
const syl=t=>{const k=Math.floor(t*7),f=t*7-k;return Math.pow(Math.sin(Math.PI*f),.7)*(.45+.55*h1(k))};
// compile shots: persistent actor state, absolute times
function compile(st){const cur={};for(const k in st.cast)cur[k]={x:0,s:1,on:false,mood:'ok',...st.cast[k].at};let t=0;st.shots.forEach(sh=>{sh.t0=t;sh.st={};for(const k in cur){const u=(sh.a||{})[k]||{};const o={...cur[k],say:null,yap:false,mute:false,hold:null,...u};o.s0=Array.isArray(o.s)?o.s[0]:o.s;o.s1=Array.isArray(o.s)?o.s[1]:o.s;o.x0=Array.isArray(o.x)?o.x[0]:o.x;o.x1=Array.isArray(o.x)?o.x[1]:o.x;
  if(o.say||o.yap){o.t0=.35+(o.wait||0);o.t1=o.yap?sh.d-.15:Math.min(sh.d-.3,o.t0+.5+o.say.length*.062)}
  sh.st[k]=o;cur[k]={...cur[k],x:o.x1,s:o.s1,on:o.on,mood:o.mood,y:o.y||0,hat:o.hat??cur[k].hat,wait:0,arms:o.arms??null}}
 t+=sh.d});st.dur=t;return st}
const size=(o,sh,t)=>{const l=t-sh.t0,p=o.s0===o.s1?1:o.t1?cl((l-o.t0)/(o.t1-o.t0)):cl((l-.4)/(sh.d-1));return o.s0*Math.pow(o.s1/o.s0,io(p))};
const talking=(o,sh,t)=>{const l=t-sh.t0;return(o.say||o.yap)&&l>o.t0&&l<o.t1};
function person(k,o,sh,t){const C=S.cast[k];let s=size(o,sh,t);const tk=talking(o,sh,t),a=tk?syl(t):0,l=t-sh.t0;const xx=mix(o.x0,o.x1,io(cl(l/(sh.d*.7))));const walk=o.x0!==o.x1&&l<sh.d*.7;
 const u=s*cam.z,ph=h1(k.length+k.charCodeAt(0))*6,bob=walk?Math.abs(Math.sin(t*9))*6:Math.sin(t*2.3+ph)*1.5;const px=X(xx),py=Y((o.y||0)-(o.y?0:xx*xx/(2*RW)));
 if(py-260*u>H+50||py<-50||u*200<3)return;x.save();x.translate(px,py);x.scale(u*(1+a*.02),u*(1+a*.035));if(o.shake)x.translate(Math.sin(t*50)*2.4,0);
 if(C.kind==='cat'){cat(C,o,t,a,tk);x.restore();return}
 const step=walk?Math.sin(t*9)*12:0;ln([[-20,-44],[-22+step,-6]],20,C.leg);ln([[20,-44],[22-step,-6]],20,C.leg);el(-27+step,-6,17,9,INK);el(27-step,-6,17,9,INK);
 x.translate(0,-bob);
 const arm=(d)=>{let hx,hy;const m=o.arms||(tk?'talk':'down');if(m==='up'){hx=70;hy=-190+Math.sin(t*9+d)*8}else if(m==='talk'){hx=76+8*Math.sin(t*8+d*2);hy=-112-26*Math.sin(t*6.3+d)}else if(m==='phone'&&d>0){hx=54;hy=-146}else if(m==='book'){hx=24;hy=-88}else if(m==='out'){hx=98;hy=-118}else{hx=58;hy=-62+Math.sin(t*2+d)*3}
  ln([[d*38,-112],[d*(m==='book'?56:Math.max(56,hx*.85)),(-112+hy)/2+8],[d*hx,hy]],17,C.body);el(d*hx,hy,11,11,C.skin);if(m==='phone'&&d>0)rr(46,-172,17,42,5,INK)};
 if(o.arms!=='book'){arm(-1);arm(1)}
 rr(-46,-132,92,98,42,C.body);if(C.belt)rr(-46,-68,92,11,3,C.belt);if(C.stripe)for(const q of[-108,-84,-60])rr(-45,q,90,9,4,C.stripe);
 if(o.sash){ln([[-34,-122],[36,-48]],15,'#F4B92E')}
 if(o.arms==='book'){arm(-1);arm(1);x.fillStyle='#C63D3D';x.fillRect(-40,-114,80,50);x.fillStyle=PAPER;x.fillRect(-35,-110,33,42);x.fillRect(2,-110,33,42)}
 const hy=-158;hair(C,0,hy);el(0,hy,45,45,C.skin);hair(C,1,hy);
 const lk=o.look||[0,0];if(o.glasses||C.glasses)for(const d of[-1,1]){el(d*18,hy-4,20,20,INK);el(d*18,hy-4,15,15,'#F3D3BC')}
 const bl=(t+ph)%3.4<.11;for(const d of[-1,1]){if(bl||o.mood==='glee')ln([[d*18-9,hy-2],[d*18,hy-(o.mood==='glee'?11:2)],[d*18+9,hy-2]],5,INK);else{const er=o.mood==='shock'?16:13;el(d*18,hy-4,er,er,'#fff');el(d*18+lk[0]*6,hy-4+lk[1]*6,o.mood==='shock'?5:6.5,o.mood==='shock'?5:6.5,INK)}
  if(o.mood==='mad')ln([[d*29,hy-27],[d*9,hy-19]],5.5,INK);if(o.mood==='sad')ln([[d*29,hy-20],[d*10,hy-27]],5,INK)}
 const my=hy+20;if(tk){el(0,my+3,10+a*8,3+a*15,'#6E1423');if(a>.45)el(0,my+8+a*5,7+a*3,a*5,'#E8697A')}else if(o.mood==='shock')el(0,my+4,8,10,'#6E1423');else if(o.mood==='happy'||o.mood==='glee'){x.fillStyle='#6E1423';x.beginPath();x.moveTo(-17,my-4);x.quadraticCurveTo(0,my+26,17,my-4);x.fill()}else if(o.mood==='sad'||o.mood==='mad')ln([[-12,my+7],[0,my+1],[12,my+7]],5,INK);else ln([[-9,my+2],[9,my+2]],5,INK);
 const hat=o.hat||C.hat;if(hat==='crown'){x.fillStyle='#F4B92E';x.beginPath();[[-32,-38],[-36,-74],[-17,-56],[0,-82],[17,-56],[36,-74],[32,-38]].forEach((p,i)=>i?x.lineTo(p[0],hy+p[1]):x.moveTo(p[0],hy+p[1]));x.fill()}
 if(hat==='top'){rr(-46,hy-44,92,11,5,'#4A3F63');rr(-29,hy-94,58,54,5,'#4A3F63');x.fillStyle='#C63D3D';x.fillRect(-29,hy-54,58,10)}
 if(hat==='cap'){x.fillStyle=C.hc;x.beginPath();x.arc(0,hy-10,46,Math.PI,0);x.fill();rr(4,hy-17,64,11,5,C.hc)}
 x.restore();
 if(tk&&!o.mute&&!(o.say&&o.say.length<6)){for(let i=0;i<6;i++){const f=((t*1.1+i/6)%1),n=Math.floor(t*1.1+i/6)*7+i,d=h1(n)>.5?1:-1;const sz=26*Math.min(3,Math.max(1,u*1.0));x.globalAlpha=(1-f)*.85;x.font=`800 ${sz}px B`;x.textAlign='center';x.fillStyle=S.sp>.25||S.night?PAPER:C.body;x.fillText(['yap','bla','yap','and'][Math.floor(h1(n+3)*4)],px+d*(60*u+f*150),py-(150+f*70)*u-f*40-h1(n+5)*50*u);x.globalAlpha=1}}}
function hair(C,front,hy){if(C.hair==='bun'){if(!front){el(0,hy-52,19,19,C.hc);el(0,hy-6,50,48,C.hc)}else{x.fillStyle=C.hc;x.beginPath();x.arc(0,hy-6,47,Math.PI*1.04,-.04*Math.PI);x.quadraticCurveTo(0,hy-40,-46,hy-8);x.fill()}}
 if(C.hair==='puffs'){if(!front){el(-42,hy-30,23,23,C.hc);el(42,hy-30,23,23,C.hc)}else{x.fillStyle=C.hc;x.beginPath();x.arc(0,hy-5,46,Math.PI*1.06,-.06*Math.PI);x.quadraticCurveTo(0,hy-36,-44,hy-12);x.fill()}}
 if(C.hair==='curl'&&!front)for(let i=0;i<9;i++){const a=Math.PI*(1-.08+i*.145);el(Math.cos(a)*42,hy+Math.sin(a)*40-4,19,19,C.hc)}
 if(C.hair==='curl'&&front)for(let i=0;i<5;i++)el(-28+i*14,hy-37+Math.abs(i-2)*3,13,12,C.hc);
 if(C.hair==='flat'&&front){x.fillStyle=C.hc;x.beginPath();x.moveTo(-45,hy-8);x.quadraticCurveTo(-48,hy-60,8,hy-56);x.quadraticCurveTo(52,hy-52,45,hy-8);x.quadraticCurveTo(28,hy-34,-45,hy-8);x.fill()}
 if(C.stache&&front){x.fillStyle=C.hc;x.beginPath();x.ellipse(-12,hy+13,15,7,.25,0,TAU);x.ellipse(12,hy+13,15,7,-.25,0,TAU);x.fill()}}
function cat(C,o,t,a,tk){const w=Math.sin(t*4)*14;ln([[38,-30],[72,-46],[70+w*.5,-96]],13,C.body);el(0,-42,45,42,C.body);el(-20,-7,14,8,C.body);el(20,-7,14,8,C.body);el(0,-34,24,27,C.belly);x.fillStyle=C.body;for(const d of[-1,1]){x.beginPath();x.moveTo(d*38,-112);x.lineTo(d*40,-158);x.lineTo(d*8,-136);x.fill()}el(0,-104,43,37,C.body);for(const d of[-1,1]){if(o.mood==='mad')ln([[d*28,-123],[d*8,-116]],5,INK);el(d*17,-108,11,o.mood==='mad'?8:11,'#F6E27A');el(d*17+(o.look?.[0]||0)*4,-108,4,o.mood==='mad'?7:9,INK);ln([[d*24,-92],[d*60,-97]],2.5,PAPER);ln([[d*24,-87],[d*58,-83]],2.5,PAPER)}el(0,-95,5,4,'#E8697A');if(tk)el(0,-82,5+a*8,2+a*12,'#6E1423');else ln([[-9,-86],[0,-82],[9,-86]],4,INK)}
function house(hx,w,h,col,roof,i){const y0=-hx*hx/(2*RW),a=X(hx-w/2),b=Y(y0+h),u=cam.z;if(a>W+50||a+w*u<-50||w*u<1.5)return;x.fillStyle=col;x.fillRect(a,b,w*u,h*u+3);x.fillStyle=roof;x.beginPath();x.moveTo(a-22*u,b);x.lineTo(a+w*u/2,b-110*u);x.lineTo(a+(w+22)*u,b);x.fill();if(w*u<12)return;const lit=S.night?'#FFD978':'#FFF3C9';rr(a+w*u*.5-24*u,b+(h-92)*u,48*u,92*u,8*u,roof);for(const d of[.2,.8]){rr(a+w*u*d-22*u,b+34*u,44*u,46*u,6*u,lit);x.fillStyle=col;x.fillRect(a+w*u*d-2.5*u,b+34*u,5*u,46*u)}}
function tower(tx,h){const u=cam.z,a=X(tx-105),b=Y(h);x.fillStyle='#B4583F';x.fillRect(a,b,210*u,h*u);x.fillStyle='#8F4431';x.fillRect(a-16*u,b,242*u,26*u);x.fillRect(a-10*u,b+280*u,230*u,18*u);x.fillStyle='#8F4431';for(let i=0;i<4;i++)rr(a+85*u,b+(360+i*260)*u,40*u,90*u,20*u,'#8F4431');el(a+105*u,b+150*u,80*u,80*u,PAPER);ln([[a+105*u,b+150*u],[a+105*u,b+95*u]],9*u,INK);ln([[a+105*u,b+150*u],[a+(105+34)*u,b+(150+18)*u]],9*u,INK)}
function backdrop(t){const alt=cam.y+(GY-700)/cam.z,sp=cl((alt-5000)/14000),P=S.pal;S.sp=sp;x.fillStyle=sp<.45?mc(P.sky,'#C9586F',sp/.45):mc('#C9586F','#12122B',cl((sp-.45)/.4));x.fillRect(0,0,W,H);
 if(sp>.3||S.night){x.globalAlpha=S.night?.8:cl((sp-.3)*2);for(let i=0;i<90;i++)el(h1(i)*W,h1(i+200)*1500,1.4+h1(i+77)*2.6,1.4+h1(i+77)*2.6,'#FFF6D8');x.globalAlpha=1}
 const mx=X(8200),my=Y(23500);el(mx,my,2300*cam.z,2300*cam.z,'#EDE8D2');el(mx-700*cam.z,my-500*cam.z,480*cam.z,480*cam.z,'#D6CFB4');el(mx+600*cam.z,my+600*cam.z,650*cam.z,650*cam.z,'#D6CFB4');
 if(cam.z>.08&&S.sun!==false)el(860,640,86,86,P.sun);
 // hills with light parallax
 if(cam.z>.05)for(let i=-5;i<6;i++){const hx=i*900-cam.x*.35,r=(520+h1(i+30)*260),px=540+(hx)*cam.z*.8;el(px,Y(0)+60*cam.z,r*cam.z,(300+h1(i+9)*260)*cam.z,P.hill)}
 if(S.behind)S.behind(t);
 for(let i=0;i<16;i++){const cy=1500+h1(i+5)*4200,cx=((h1(i)*16000+t*70)%16000)-8000,a=X(cx),b=Y(cy),u=cam.z*(1.4+h1(i+2)*1.6);if(b<470&&cam.z>.12)continue;x.globalAlpha=.92;el(a,b,170*u,56*u,'#fff');el(a-70*u,b-36*u,75*u,60*u,'#fff');el(a+45*u,b-48*u,90*u,72*u,'#fff');x.globalAlpha=1}
 // ground is a planet
 const R=RW*cam.z;if(R>60000){x.fillStyle=P.ground;x.fillRect(0,Y(0),W,H)}else el(X(0),Y(-RW),R,R,P.ground);
 const HC=P.houses;for(let i=-9;i<=9;i++){if(S.skip&&S.skip.includes(i))continue;house(i*340+120,210+h1(i+40)*50,210+h1(i+60)*130,HC[(i+90)%HC.length],P.roofs[(i+90)%P.roofs.length],i)}
 if(S.tower)tower(S.tower.x,S.tower.h);
 const u=cam.z;if(u>.12){x.fillStyle=P.path;x.fillRect(0,Y(0)+Math.max(6,16*u),W,Math.max(10,54*u))}}
function wrap(s,sz,mw){x.font=`800 ${sz}px B`;const L=[''];for(const w of s.split(' ')){const q=(L.at(-1)?L.at(-1)+' ':'')+w;if(x.measureText(q).width>mw&&L.at(-1))L.push(w);else L[L.length-1]=q}return L}
function caption(sh,t){if(!sh.cap)return;const l=t-sh.t0+(sh.t0?0:.7),sz=80,L=wrap(sh.cap,sz,850);x.textAlign='left';const col=S.sp>.22||S.night?PAPER:INK;let i=0;L.forEach((q,j)=>{let a=90;for(const w of q.split(' ')){const p=eo(cl((l-i*.055)/.22));x.globalAlpha=p;x.font=`800 ${sz}px B`;x.fillStyle=col;x.fillText(w,a,300+j*88+(1-p)*26);a+=x.measureText(w+' ').width;i++}});x.globalAlpha=1}
function bubble(k,o,sh,t){const l=t-sh.t0;if(!o.say||l<o.t0-.1)return;const C=S.cast[k],s=size(o,sh,t),sz=54,L=wrap(o.say,sz,600),n=Math.floor(o.say.length*cl((l-o.t0)/(o.t1-o.t0-.3)));const w=Math.max(...L.map(q=>x.measureText(q).width))+76,h=L.length*62+48;const xx=mix(o.x0,o.x1,io(cl(l/(sh.d*.7)))),hx=X(xx),top=Y((o.y||0)+(C.kind==='cat'?165:(o.hat||C.hat)==='top'?262:222)*s);const bx=Math.max(60,Math.min(960-w,hx-w/2+(o.bdx||0))),by=Math.max(590,Math.min(1500,top-h-46))+(o.bdy||0),p=eo(cl((l-o.t0+.1)/.2));x.save();x.translate(hx,by+h);x.scale(p,p);x.translate(-hx,-by-h);const tx=Math.max(bx+50,Math.min(bx+w-50,hx));x.fillStyle=PAPER;x.beginPath();x.moveTo(tx-24,by+h-4);x.lineTo(tx+24,by+h-4);x.lineTo(Math.max(tx-60,Math.min(tx+60,hx)),by+h+34);x.fill();rr(bx,by,w,h,34,PAPER);x.textAlign='left';x.fillStyle=INK;x.font=`800 ${sz}px B`;let q=0;L.forEach((r,i)=>{const m=r.slice(0,Math.max(0,n-q));x.fillText(m,bx+38,by+66+i*62);q+=r.length+1});x.restore()}
function setcam(sh,t){const l=t-sh.t0,p=io(cl(l/sh.d)),k=sh.cam||{};let z,cx=0,cy=0;const v=q=>Array.isArray(q)?mix(q[0],q[1],p):q;
 if(k.fit){const o=sh.st[k.fit],s=size(o,sh,t);z=Math.min(k.max||2.4,(k.px||620)/(200*s));cx=mix(o.x0,o.x1,io(cl(l/(sh.d*.7))))+(k.dx||0)/z}
 else if(k.head){const o=sh.st[k.head],s=size(o,sh,t);z=(k.px||1500)/(200*s);cx=o.x0+(k.dx||0)/z;cy=(o.y||0)+160*s-(GY-(k.sy||1150))/z}
 else{z=Array.isArray(k.z)?k.z[0]*Math.pow(k.z[1]/k.z[0],p):k.z||1;cx=v(k.x)||0;cy=v(k.y)||0}
 z*=1+.025*p;if(sh.quake){cx+=Math.sin(t*47)*9/z;cy+=Math.sin(t*39)*9/z}cam={x:cx,y:cy,z}}
window.load=n=>{S=compile(STORIES[n]);return{dur:S.dur,talk:S.shots.flatMap(sh=>Object.entries(sh.st).filter(([k,o])=>o.on&&o.t1&&(o.say||o.yap)).map(([k,o])=>({t0:sh.t0+o.t0,t1:sh.t0+o.t1,s0:o.s0,s1:o.s1,p:S.cast[k].pitch||1,mute:!!o.mute}))),quiet:S.shots.filter(s=>s.quiet).map(s=>[s.t0,s.t0+s.d]),cuts:S.shots.map(s=>s.t0),fx:S.shots.flatMap(s=>(s.fx||[]).map(f=>[f[0],s.t0+f[1]])),root:S.root,bpm:S.bpm}};
window.frame=t=>{T=t;const sh=S.shots.findLast(s=>t>=s.t0-1e-6)||S.shots[0];setcam(sh,t);backdrop(t);if(sh.under)sh.under(t-sh.t0,sh,t);const A=Object.entries(sh.st).filter(([k,o])=>o.on).sort((a,b)=>b[1].s1-a[1].s1);for(const[k,o]of A)if(!o.front)person(k,o,sh,t);if(sh.over)sh.over(t-sh.t0,sh,t);for(const[k,o]of A)if(o.front)person(k,o,sh,t);for(const[k,o]of A)bubble(k,o,sh,t);caption(sh,t);return c.toDataURL('image/jpeg',.92).slice(23)};
window.STORIES={};
