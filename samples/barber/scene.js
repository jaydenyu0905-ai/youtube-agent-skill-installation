const c=document.querySelector('canvas'),x=c.getContext('2d'),W=1080,H=1920,TAU=Math.PI*2,D=Math.PI/180;
const cl=v=>Math.max(0,Math.min(1,v)),pr=(t,a,b)=>cl((t-a)/(b-a)),eo=p=>1-Math.pow(1-p,3),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,mix=(a,b,p)=>a+(b-a)*p;
const INK='#16211F',BG='#BFDDD2',RED='#CC2F2A',BLUE='#1F4696',PAPER='#FFF9EC',SKIN='#B97A52',SK2='#A0633E',HAIR=['#2A1B16','#38251D','#1F1410'];
const DUR=22.4,CX=540,CY=1090,RX=196,RY=250;
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const locks=[];for(let i=0;i<130;i++){const a=-196+212*i/129;locks.push({k:'top',a,r:rnd(),q:rnd()-.5,c:i%3})}
for(let i=0;i<34;i++){const u=-1+2*i/33;locks.push({k:'fringe',u,a:-90+80*u,r:rnd(),q:rnd()-.5,c:i%3})}
for(let i=0;i<64;i++){const a=18+144*i/63;locks.push({k:'beard',a,r:rnd(),q:rnd()-.5,c:i%3})}
const C0=11.5,C1=15.8,sweep=t=>-200+370*io(pr(t,C0,C1)*.98+.01),cutT=[];
locks.forEach(l=>{for(let t=C0;t<=C1+.02;t+=.02)if(sweep(t)>=l.a||t>=C1){l.t=t;break}});
const grow=t=>t<2.4?0:t<4.8?mix(0,.13,eo(pr(t,2.4,3.4))):t<7.2?mix(.13,.55,eo(pr(t,4.8,5.8))):mix(.55,1,eo(pr(t,7.2,8.4)));
function stroke(x0,y0,mx,my,x1,y1,w,col){x.strokeStyle=col;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.quadraticCurveTo(mx,my,x1,y1);x.stroke()}
function lock(l,g,t){const sway=Math.sin(t*2.4+l.r*6)*5*g;let bx,by,len,dx,dy,w;
 if(l.k==='top'){const a=l.a*D,s=Math.pow(Math.abs(Math.cos(a)),2.2);bx=CX+(RX-8)*Math.cos(a);by=CY-20+(RY-12)*Math.sin(a);len=mix(48*(1-s)+3,70+150*l.r*(.6+.4*(1-s))+30,g);const gr=g*(.35+.9*s);dx=Math.cos(a)+l.q*.5*g;dy=Math.sin(a)*(1-gr*.7)+gr*.8;w=mix(s>.5?13:26,34,g)}
 else if(l.k==='fringe'){bx=CX+l.u*165;by=CY-178+Math.abs(l.u)*46;len=g*(95+70*l.r);dx=l.u*.25+l.q*.4;dy=1;w=30;if(g<.12)return}
 else{const a=l.a*D;bx=CX+(RX-20)*Math.cos(a);by=CY+(RY-16)*Math.sin(a);len=g*(60+80*l.r);dx=Math.cos(a)*.5+l.q*.4;dy=.9;w=mix(8,30,g);if(g<.05)return}
 const n=Math.hypot(dx,dy)||1;dx/=n;dy/=n;stroke(bx,by,bx+dx*len*.6+l.q*24*g,by+dy*len*.5,bx+dx*len+sway,by+dy*len+g*16,w,HAIR[l.c])}
function ell(X,Y,a,b,col){x.fillStyle=col;x.beginPath();x.ellipse(X,Y,a,b,0,0,TAU);x.fill()}
function rr(X,Y,w,h,r,col){x.fillStyle=col;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()}
function man(t,o){const g=o.g;const G=l=>o.cut&&t>=l.t?0:g;
 x.save();x.translate(0,Math.sin(t*2.2)*5);
 // shoulders and neck
 x.fillStyle=o.cape?PAPER:RED;x.beginPath();x.moveTo(CX-90,CY+285);x.quadraticCurveTo(CX-400,CY+330,CX-440,H+30);x.lineTo(CX+440,H+30);x.quadraticCurveTo(CX+400,CY+330,CX+90,CY+285);x.fill();
 if(o.cape){x.save();x.clip();for(let i=-5;i<6;i++){x.strokeStyle=BLUE;x.lineWidth=9;x.beginPath();x.moveTo(CX+i*34,CY+270);x.lineTo(CX+i*100,H+40);x.stroke()}x.restore()}
 rr(CX-84,CY+150,168,190,60,SK2);if(o.cape)rr(CX-104,CY+300,208,40,20,BLUE);
 ell(CX-RX-4,CY+16,34,54,SK2);ell(CX+RX+4,CY+16,34,54,SK2);
 // hair behind and skull
 locks.filter(l=>l.k==='top'&&!(o.hat>.6&&l.a>-158&&l.a<-22)).forEach(l=>lock(l,G(l),t));ell(CX,CY,RX,RY,SKIN);
 x.save();x.beginPath();x.ellipse(CX,CY,RX+2,RY+2,0,0,TAU);x.clip();x.fillStyle=HAIR[0];x.beginPath();x.moveTo(CX-260,CY-300);x.lineTo(CX+260,CY-300);x.lineTo(CX+RX+5,CY-20);x.lineTo(CX+168,CY-20);x.quadraticCurveTo(CX+172,CY-140,CX+128,CY-160);x.lineTo(CX-128,CY-160);x.quadraticCurveTo(CX-172,CY-140,CX-168,CY-20);x.lineTo(CX-RX-5,CY-20);x.fill();x.restore();
 // face
 const blink=(t%2.9)<.12&&o.mood!=='wink',ey=CY-14;for(const s of[-1,1]){const X=CX+s*78;if(blink||(o.mood==='wink'&&s>0)){stroke(X-30,ey+4,X,ey-16,X+30,ey+4,11,INK)}else{ell(X,ey,33,o.mood==='bad'?24:32,'#fff');ell(X+(o.look||0)*12,ey+3,15,16,INK)}
  const by=ey-62,k=o.mood==='bad'?-16:o.mood==='ok'?2:8;stroke(X-38*s,by+(-k),X,by-10,X+38*s,by+k,15,HAIR[0])}
 stroke(CX-4,CY+10,CX+34,CY+72,CX-8,CY+76,10,SK2);
 locks.filter(l=>l.k==='beard').forEach(l=>lock(l,G(l),t));
 const my=CY+140;if(o.mood==='bad')stroke(CX-52,my+16,CX,my-18,CX+52,my+16,13,g>.5&&!o.cutDone?'#E9B08E':INK);else if(o.mood==='ok')stroke(CX-46,my,CX,my+4,CX+46,my,12,g>.4?'#E9B08E':INK);else{x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=9;x.beginPath();x.moveTo(CX-68,my-12);x.quadraticCurveTo(CX,my+4,CX+68,my-12);x.quadraticCurveTo(CX,my+86,CX-68,my-12);x.closePath();x.fill();x.stroke()}
 if(!o.hat)locks.filter(l=>l.k==='fringe').forEach(l=>lock(l,G(l),t));
 if(o.hat){const p=eo(o.hat),y=-620*(1-p);x.save();x.translate(0,y);x.fillStyle=BLUE;x.beginPath();x.moveTo(CX-226,CY-108);x.bezierCurveTo(CX-226,CY-400,CX+226,CY-400,CX+226,CY-108);x.closePath();x.fill();rr(CX-250,CY-136,500,70,35,PAPER);ell(CX,CY-326,24,16,PAPER);x.restore()}
 x.restore();
 if(o.cut){for(const l of locks){const d=t-l.t;if(d<0||d>1.3||g<.3)continue;const a=l.a*D,X=CX+(RX+40)*Math.cos(a)+l.q*170*d,Y=CY+(RY+30)*Math.sin(a)+1500*d*d-120*d;x.save();x.translate(X,Y);x.rotate(l.q*9*d);stroke(-34,0,0,14,34,0,24,HAIR[l.c]);x.restore()}
  if(t>C0-.5&&t<C1+.5){const a=sweep(t)*D,off=1-eo(pr(t,C0-.5,C0))+eo(pr(t,C1,C1+.45)),j=t>C0&&t<C1?Math.sin(t*190)*3:0,X=CX+(RX+22+off*560)*Math.cos(a)+j,Y=CY+(RY+22+off*560)*Math.sin(a);x.save();x.translate(X,Y);x.rotate(a+Math.PI/2);x.fillStyle='#D7DDE0';for(let i=0;i<8;i++)x.fillRect(-56+i*15,-14,9,30);rr(-66,-52,132,46,8,'#8D989C');rr(-60,-300,120,256,34,INK);rr(-14,-210,28,70,14,RED);x.restore()}}}
function head(s,t0,t,col=INK,sz=112){x.font=`800 ${sz}px B`;x.textAlign='left';const lines=s.split('\n');let i=0;lines.forEach((L,j)=>{let X=90;for(const w of L.split(' ')){const p=eo(pr(t,t0+i*.07,t0+i*.07+.28));x.globalAlpha=p;x.fillStyle=col;x.fillText(w,X,340+j*sz*1.05+(1-p)*40);X+=x.measureText(w+' ').width;i++}});x.globalAlpha=1}
function stripes(off,h0,h1,X0,X1,w=150){x.save();x.beginPath();x.rect(X0,h0,X1-X0,h1-h0);x.clip();x.fillStyle=PAPER;x.fillRect(X0,h0,X1-X0,h1-h0);const s=X1-X0;const C=[RED,PAPER,BLUE,PAPER];const per=w*4;for(let y=h0-s-per*2+((off%per)+per)%per,i=0;y<h1+per;y+=w,i++){x.fillStyle=C[i%4];x.beginPath();x.moveTo(X0,y+s*.6);x.lineTo(X1,y);x.lineTo(X1,y+w);x.lineTo(X0,y+w+s*.6);x.fill()}x.restore()}
function wipe(t,T){const p=pr(t,T-.45,T+.45);if(p<=0||p>=1)return;const y=mix(H,-H,io(p));stripes(t*500,Math.max(0,y),Math.min(H,y+H),0,W,170)}
window.frame=t=>{const K=window.CFG;x.fillStyle=BG;x.fillRect(0,0,W,H);
 if(t<10.4){const g=grow(t);man(t,{g,mood:t<2.4?'happy':t<4.8?'ok':t<7.2?'ok':'bad',look:t>7.2?Math.sin(t*2.6):t>2.4&&t<4.8?-.7:0,hat:t>=5.2&&t<7.2?pr(t,5.2,5.7):0});
  if(t<2.4)head('Day 1.\nFresh cut.',-.6,t);else if(t<4.8)head('Week 2.\nStill okay.',2.4,t);else if(t<7.2)head('Week 4.\nNow a hat guy.',4.8,t);else head('Week 6.\nWe need to talk.',7.2,t)}
 else if(t<16.1){man(t,{g:1,cut:true,cape:true,mood:t<12.6?'bad':t<14.5?'ok':'happy',look:t<C1?Math.cos(sweep(t)*D):0});head('Sit down.\nWe’ve got you.',10.7,t)}
 else if(t<18.7){man(t,{g:0,mood:t>17&&t<17.8?'wink':'happy'});head('Day 1 again.',16.15,t);}
 else{x.fillStyle=INK;x.fillRect(0,0,W,H);rr(420,300,240,70,24,'#D7DDE0');stripes(t*170,370,980,440,640,90);rr(420,980,240,70,24,'#D7DDE0');
  let sz=128;x.textAlign='center';do{x.font=`800 ${sz}px B`;sz-=4}while(x.measureText(K.shop).width>860);const p=eo(pr(t,19,19.5));x.globalAlpha=p;x.fillStyle=PAPER;x.fillText(K.shop,540,1240);x.globalAlpha=eo(pr(t,19.4,19.9));x.font='800 66px B';x.fillStyle='#F2B63C';x.fillText(K.line1,540,1360);x.globalAlpha=eo(pr(t,19.7,20.2));x.font='800 46px B';x.fillStyle=PAPER;x.fillText(K.line2,540,1450);x.globalAlpha=1}
 wipe(t,10.4);wipe(t,18.7);return c.toDataURL('image/jpeg',.93).slice(23)};
window.DUR=DUR;
