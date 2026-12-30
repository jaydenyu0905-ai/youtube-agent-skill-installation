const W=1080,H=1920,c=document.querySelector('canvas'),x=c.getContext('2d');
const cl=v=>Math.max(0,Math.min(1,v)),pr=(t,a,b)=>cl((t-a)/(b-a)),eo=p=>1-Math.pow(1-p,3),io=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const L=90,R=930;
function T(s,X,Y,sz,col,al='left',a=1){x.globalAlpha=a;x.font=`800 ${sz}px B`;x.fillStyle=col;x.textAlign=al;x.fillText(s,X,Y);x.globalAlpha=1}
function head(s,t,col,sz=104){x.font=`800 ${sz}px B`;x.textAlign='left';let ls=[[]];for(const w of s.split(' ')){if(x.measureText([...ls.at(-1),w].join(' ')).width>R-L)ls.push([]);ls.at(-1).push(w)}
 let i=0;ls.forEach((l,j)=>{let X=L;for(const w of l){const p=eo(pr(t,i*.07,i*.07+.3));x.font=`800 ${sz}px B`;const ww=x.measureText(w+' ').width;T(w,X,330+j*sz*1.04+(1-p)*40,sz,col,'left',p);X+=ww;i++}})}
function box(X,Y,w,h,col,r=0){x.fillStyle=col;x.beginPath();x.roundRect(X,Y,w,h,r);x.fill()}
function dot(X,Y,r,col){x.fillStyle=col;x.beginPath();x.arc(X,Y,Math.max(0,r),0,7);x.fill()}
function line(a,b,d,e,w,col){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(a,b);x.lineTo(d,e);x.stroke()}
const n=v=>Math.round(v).toLocaleString('en-US');
function grid(cnt,cols,v,on,off,Y=760,g=14){const s=(R-L-g*(cols-1))/cols;for(let i=0;i<cnt;i++){const X=L+(i%cols)*(s+g),y=Y+Math.floor(i/cols)*(s+g);box(X,y,s,s,off,10);const f=cl(v-i);if(f>0)box(X,y,s*f,s,on,10)}}
// tower comparison: heights as fractions of 700px
function cmp(t,h1,h2,l1,l2,A,B,ink){const p=io(pr(t,.4,1.8)),base=1430;line(L,base,R,base,6,ink);box(170,base-h2,260,h2,B);const h=h1*p;box(590,base-h,260,h,A);
 for(let y=base-14;y>base-h;y-=14)line(590,y,850,y,2,ink+'44');
 T(l2[0],300,base+62,44,ink,'center');T(l2[1],300,base+114,40,ink,'center');T(l1[0],720,base+62,44,ink,'center');T(l1[1],720,base+114,40,ink,'center')}
const ppl=(k)=>[...Array(k)].map((_,i)=>[510+360*Math.cos(i/k*6.2832-1.57),1150+360*Math.sin(i/k*6.2832-1.57)]);
function doors(t,o){const{A,ink,bg}=o;[0,1,2].forEach(i=>{const X=L+i*285,Y=800,w=270,h=520;box(X,Y,w,h,ink,8);
 const op=o.open?.[i]??0;if(op>0){box(X+14,Y+14,w-28,h-14,bg);T(o.in[i],X+w/2,Y+300,58,ink,'center',op)}
 const ww=(w-28)*(1-op*.88);box(X+14,Y+14,ww,h-14,o.pick===i?A:'#ffffff');if(op<.5){T(i+1,X+14+ww/2,Y+260,150,ink,'center');dot(X+w-50,Y+320,12,ink)}
 if(o.lab?.[i])T(o.lab[i],X+w/2,Y+h+75,50,'#FFF6DC','center')})}
const V={
'1-billion-seconds':{bg:'#F6C945',ink:'#1B1A17',s:[
 [3.2,'How long is a million seconds?',(t,k)=>{T(n(1e6*eo(pr(t,.5,2.6))),L,1100,190,k)}],
 [3.8,'About eleven and a half days.',(t,k)=>grid(12,4,11.574*io(pr(t,.4,2.4)),'#D4381F','#1B1A1722')],
 [3.2,'Now guess a billion seconds.',(t,k)=>{T(n(1e9*eo(pr(t,.4,2.4))),L,1100,122,k)}],
 [4.6,'Almost 32 years.',(t,k)=>{grid(32,6,31.69*io(pr(t,.3,2.6)),'#D4381F','#1B1A1722',620);T('1 square = 1 year',L,1530,46,k)}],
 [5.6,'A trillion seconds is about 31,700 years.',(t,k)=>{const p=io(pr(t,.5,2.4));box(L,1000,840*p,190,'#D4381F');T('31,700 years',L,975,52,k,'left',p);const q=eo(pr(t,2.7,3.3));if(q){box(L,1230,840*5.4/31.7*q,190,k);T('All of written history:',L,1490,52,k,'left',q);T('about 5,400 years',L,1548,52,k,'left',q)}}],
 [4,'A billion seconds ago, it was 1995.',(t,k)=>{T(String(Math.round(2026-31*io(pr(t,.4,2.2)))),L,1160,325,'#D4381F')}]]},
'2-fold-paper-to-moon':{bg:'#BFE3EA',ink:'#14213D',s:[
 [3.6,'Fold a sheet of paper in half 42 times.',(t,k)=>{const f=Math.min(5,Math.floor(t/.5)),w=[760,380][f%2?1:0],a=[[700,500],[500,350],[350,250],[250,175],[175,125],[125,88]][f];box(510-a[0]/2,1120-a[1]/2,a[0],a[1],'#fff');line(510,1120-a[1]/2,510,1120+a[1]/2,3,k+'55')}],
 [4,'10 folds: as thick as your hand is wide.',(t,k)=>cmp(t,600,520,['10 folds','10 cm'],['A hand','about 9 cm'],'#fff','#E4572E',k)],
 [4,'20 folds: taller than the Statue of Liberty.',(t,k)=>cmp(t,620,550,['20 folds','105 m'],['Liberty','93 m'],'#fff','#3E8E7E',k)],
 [4,'27 folds: higher than Mount Everest.',(t,k)=>{cmp(t,660,0,['27 folds','13.4 km'],['Everest','8.8 km'],'#fff','#0000',k);x.fillStyle='#5C6B8A';x.beginPath();x.moveTo(110,1427);x.lineTo(300,1427-435);x.lineTo(500,1427);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(256,1093);x.lineTo(300,992);x.lineTo(346,1093);x.fill()}],
 [4.8,'42 folds: past the Moon.',(t,k)=>{const p=io(pr(t,.4,2.8)),Y=1450-820*p;dot(510,1700,260,'#2E6FBB');dot(300,1450-717,60,'#fff');box(480,Y,60,1450-Y,'#fff');T('Moon',300,850,46,k,'center');T(n(439805*p)+' km',580,Math.max(Y+50,700),54,k)}],
 [4,'In real life, almost nobody gets past 12.',(t,k)=>T('12',L,1200,480,'#E4572E','left',eo(pr(t,.6,1.1)))]]},
'3-speed-of-light':{bg:'#101418',ink:'#F3F0E6',s:[
 [3,'This is the real speed of light.',(t,k)=>{const p=(t+.5)%1.28/1.28,X=300+480*0,Y=1480-905*p;dot(300,1480,15,'#4FA3FF');dot(300,575,4.1,'#ddd');line(300,1480,300,Y,5,'#FFD23F');dot(300,Y,11,'#FFD23F');T('Earth',350,1495,46,k);T('Moon',350,590,46,k)}],
 [5,'Earth to Moon, in real time.',(t,k)=>{const Y0=1480,Y1=575,p=pr(t,1.4,2.68);dot(300,Y0,15,'#4FA3FF');dot(300,Y1,4.1,'#ddd');T('Earth',350,Y0+15,46,k);T('Moon',350,Y1+15,46,k);if(p>0){line(300,Y0,300,Y0+(Y1-Y0)*p,5,'#FFD23F');dot(300,Y0+(Y1-Y0)*p,11,'#FFD23F')}T((1.28*p).toFixed(2)+' s',480,1060,150,'#FFD23F');T('Sizes and distance to scale',480,1125,32,k)}],
 [4,'Sun to Earth takes 8 minutes 20 seconds.',(t,k)=>{dot(150,1100,130,'#FFD23F');dot(900,1100,12,'#4FA3FF');T('Sun',150,1300,46,k,'center');T('Earth',890,1300,46,k,'center')}],
 [5.6,'In this whole video, light gets only this far.',(t,k)=>{const p=io(pr(t,.8,3));line(L,1100,R,1100,6,k+'55');line(L,1100,L+840*.052*p,1100,26,'#FFD23F');T('Sun',L,1030,46,k);T('Earth',R,1030,46,k,'right');T('5%',L,1290,170,'#FFD23F','left',p)}],
 [4,'The nearest star? Over 4 years.',(t,k)=>{for(let i=0;i<60;i++)dot((i*397)%1080,650+(i*631)%900,2+i%3,k+(i%2?'88':'ff'));dot(510,1080,26+3*Math.sin(t*5),'#FF8A5B');T('Proxima Centauri',510,1180,50,k,'center')}],
 [4.4,'You never see a star as it is right now.',(t,k)=>{dot(510,1100,26+3*Math.sin(t*5),'#FF8A5B');T('Only as it was.',510,1290,80,'#FFD23F','center',eo(pr(t,1.4,1.9)))}]]},
'4-birthday-problem':{bg:'#F2B5C4',ink:'#3A0F2B',s:[
 [4,'How many people until two share a birthday?',(t,k)=>ppl(Math.max(1,Math.floor(1+22*pr(t,.5,3)))).forEach(p=>dot(...p,24,k))],
 [4,'For a 50% chance, you need just 23.',(t,k)=>{ppl(23).forEach((p,i)=>dot(...p,24,i==4||i==15?'#D7263D':k));T('23',510,1245,290,'#D7263D','center',eo(pr(t,.6,1)))}],
 [5.4,'Because you compare every pair.',(t,k)=>{const P=ppl(23);let q=0,m=253*io(pr(t,.4,3.4));for(let i=0;i<23;i++)for(let j=i+1;j<23;j++)if(q++<m)line(...P[i],...P[j],2,'#D7263D99');P.forEach(p=>dot(...p,24,k));T(n(m)+' pairs',510,1610,84,k,'center')}],
 [4,'With 50 people: 97%.',(t,k)=>{grid(100,10,97*io(pr(t,.3,1.8)),'#D7263D','#3A0F2B22',640)}],
 [4,'With 70 people: 99.9%.',(t,k)=>{grid(100,10,99.9*io(pr(t,.3,1.8)),'#D7263D','#3A0F2B22',640)}],
 [3.4,'How many people were in your class?',(t,k)=>ppl(30).forEach((p,i)=>dot(p[0],p[1]+10*Math.sin(t*5+i),24,i%15==4?'#D7263D':k))]]},
'5-three-doors':{bg:'#2F6B4F',ink:'#0E1F17',hc:'#FFF6DC',s:[
 [3.8,'One door hides a car. Two hide goats.',(t,k)=>doors(t,{A:'#FFC53A',ink:k,bg:'#FFF6DC'})],
 [3,'You pick door 1.',(t,k)=>doors(t,{A:'#FFC53A',ink:k,bg:'#FFF6DC',pick:t>.5?0:-1,lab:[t>.5?'You':'']})],
 [4.2,'The host knows, and always opens a goat.',(t,k)=>doors(t,{A:'#FFC53A',ink:k,bg:'#FFF6DC',pick:0,lab:['You'],open:[0,0,io(pr(t,1,1.8))],in:['','','GOAT']})],
 [4,'Stay with door 1, or switch to door 2?',(t,k)=>doors(t,{A:'#FFC53A',ink:k,bg:'#FFF6DC',pick:Math.floor(t/.5)%2,lab:['Stay?','Switch?'],open:[0,0,1],in:['','','GOAT']})],
 [5,'Switching wins twice as often.',(t,k)=>{const p=io(pr(t,.4,1.8)),h='#FFF6DC';T('Stay',L,800,60,h);box(L,830,280*p,170,h);T('1 in 3',L+20,942,72,k,'left',p);T('Switch',L,1130,60,h);box(L,1160,560*p,170,'#FFC53A');T('2 in 3',L+20,1272,72,k,'left',p)}],
 [5,'Your first pick is wrong 2 times out of 3.',(t,k)=>{doors(t,{A:'#FFC53A',ink:k,bg:'#FFF6DC',pick:t>1.2?1:0,open:[0,io(pr(t,1.9,2.6)),1],in:['','CAR','GOAT'],lab:['','Switch']})}]]}};
window.info=()=>Object.entries(V).map(([k,v])=>[k,v.s.reduce((a,s)=>a+s[0],0)]);
window.frame=(k,t)=>{const v=V[k];x.fillStyle=v.bg;x.fillRect(0,0,W,H);let a=0;for(const s of v.s){if(t<a+s[0]||s===v.s.at(-1)){s[2](t-a,v.ink);head(s[1],t-a+(a?0:.6),v.hc||v.ink);break}a+=s[0]}return c.toDataURL('image/jpeg',.93).slice(23)};
