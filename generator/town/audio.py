# python3 audio.py info.json out.wav : original music, babble voices and sound effects
import json,sys,wave,numpy as np
I=json.load(open(sys.argv[1]));sr=44100;D=I['dur'];N=int(D*sr);voice=np.zeros(N+sr*3);mus=np.zeros(N+sr*3);rng=np.random.default_rng(int(I['root']))
def add(b,t,s,g):
    i=int(t*sr)
    if 0<=i<N:s=s[:len(b)-i];b[i:i+len(s)]+=g*s
U=lambda d:np.arange(int(d*sr))/sr
hz=lambda m:440*2**((m-69)/12)
V=[(730,1090),(530,1840),(390,1990),(570,840),(440,1020),(300,870)]
def syll(f0,d,v,end=1.):
    u=U(d);f=f0*(1+.12*np.sin(np.pi*u/d))*np.linspace(1,end,len(u));ph=2*np.pi*np.cumsum(f)/sr;o=np.zeros(len(u))
    for k in range(1,28):
        h=k*f0
        if h>4200:break
        o+=np.sin(k*ph)*(np.exp(-((h-v[0])/160)**2)+.55*np.exp(-((h-v[1])/220)**2)+.1/k)
    e=np.minimum(1,u*70)*np.minimum(1,(d-u)*35);return o*e/(abs(o).max()+1e-6)
def babble(t0,t1,s0,s1,p):
    k=int(np.ceil(t0*7))
    while k/7<t1-.08:
        q=(k/7-t0)/max(.1,t1-t0);s=s0*(s1/s0)**np.clip(q,0,1);f=np.clip(250*p*max(s,.2)**-.3,62,640)*rng.uniform(.88,1.16)
        if rng.random()>.1:add(voice,k/7,syll(f,.125,V[rng.integers(6)],rng.uniform(.88,1.1)),.34)
        k+=1
for k in I['talk']:
    if not k['mute']:babble(k['t0'],k['t1'],k['s0'],k['s1'],k['p'])
def bell(m,d,k):
    u=U(d);f=hz(m);return(np.sin(2*np.pi*f*u)+.4*np.sin(2*np.pi*3.01*f*u)*np.exp(-u*12))*np.exp(-u*k)
for n,t in I['fx']:
    if n=='ding':[add(voice,t+i*.09,bell(I['root']+24+j,.9,5),.2) for i,j in enumerate((0,4,7,12))]
    if n=='cheer':
        [add(voice,t+i*.1,bell(I['root']+12+j,.7,5),.17) for i,j in enumerate((0,4,7,12,16,12,19))]
        for i in range(60):add(voice,t+rng.uniform(0,1.8),rng.standard_normal(900)*np.exp(-np.arange(900)/170),.07)
    if n=='bonk':u=U(.5);add(voice,t,np.sin(2*np.pi*(190*u-90*u*u))*np.exp(-u*11)+.4*np.sin(2*np.pi*610*u)*np.exp(-u*30),.6)
    if n=='gulp':u=U(.3);add(voice,t,np.sin(2*np.pi*(150*u+500*u*u))*np.sin(np.pi*u/.3),.35)
    if n=='fall':u=U(2.2);add(voice,t,np.sin(2*np.pi*np.cumsum(900*np.exp(-u*1.05)*(1+.02*np.sin(2*np.pi*7*u)))/sr)*np.sin(np.pi*u/2.2)**.6,.13)
    if n=='purr':u=U(3.6);add(voice,t,rng.standard_normal(len(u))*.15*(1+np.sin(2*np.pi*24*u))*np.sin(np.pi*u/3.6)+.5*np.sin(2*np.pi*52*u)*(1+np.sin(2*np.pi*24*u))*np.sin(np.pi*u/3.6),.3)
    if n=='quake':u=U(3.4);r=np.convolve(rng.standard_normal(len(u)),np.ones(260)/16,'same');add(voice,t,r*np.sin(np.pi*u/3.4),.35)
    if n=='mom':babble(t,t+4.2,9,9,2.4)
    if n=='kiwi':babble(t,t+1.6,5,5,2)
    if n=='momtalk':babble(t,t+2.2,20,20,1.5)
b=60/I['bpm'];prog=[(0,4,7),(-3,0,4),(5,9,12),(7,11,14)];i=0;R=I['root']
while i*b/2<D:
    t=i*b/2;c=prog[(i//8)%4]
    if i%2==0:
        u=U(.32);add(mus,t,np.sin(2*np.pi*hz(R-12+(c[0] if i%4==0 else c[2]-12))*u)*np.exp(-u*8)*np.minimum(1,u*200),.34)
    else:
        for n in c:u=U(.16);add(mus,t,(np.sin(2*np.pi*hz(R+12+n)*u)+.3*np.sin(4*np.pi*hz(R+12+n)*u))*np.exp(-u*20)*np.minimum(1,u*300),.09)
    if (i//16)%2 and i%2==0:add(mus,t+(.0),bell(R+24+c[(i//2)%3],.4,9),.05)
    add(mus,t,rng.standard_normal(1300)*np.exp(-np.arange(1300)/(190 if i%2 else 90)),.03);i+=1
g=np.ones(len(mus))
for a,z in I['quiet']:g[int(a*sr):int(z*sr)]=0
g=np.convolve(g,np.ones(2600)/2600,'same');env=np.convolve(abs(voice),np.ones(6000)/6000,'same');mus*=g*(1-.5*np.clip(env*9,0,1))
o=(voice+mus*.8)[:N];o[-int(.5*sr):]*=np.linspace(1,0,int(.5*sr));o=np.tanh(o/np.percentile(abs(o),99.7)*.75)*.8
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
