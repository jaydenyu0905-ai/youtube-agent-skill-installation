import numpy as np,wave,sys
sr=44100;D=22.4;N=int(D*sr);a=np.zeros(N+sr*2);rng=np.random.default_rng(3);b=60/96
def add(t,s,g):
    i=int(t*sr)
    if 0<=i<N:s=s[:len(a)-i];a[i:i+len(s)]+=g*s
def tone(f,d,k):
    u=np.arange(int(d*sr))/sr;return (np.sin(2*np.pi*f*u)+.35*np.sin(4*np.pi*f*u)+.12*np.sin(6*np.pi*f*u))*np.exp(-u*k)*np.minimum(1,u*200)
hz=lambda m:440*2**((m-69)/12)
ch=[[50,53,57,60],[55,59,62,65],[48,52,55,59],[57,60,64,67]]
for i in range(int(D/(b/2))+1):
    t=i*b/2+(b*.08 if i%2 else 0);c=ch[(i//8)%4]
    if i%8 in(0,3,6):
        for n in c:add(t,tone(hz(n+12),.9,4),.07)
    if i%4 in(0,3):add(t,tone(hz(c[0]-12),.5,5),.28)
    if i%4==0:
        u=np.arange(int(.25*sr))/sr;add(t,np.sin(2*np.pi*(46*u+8*(1-np.exp(-u*30))))*np.exp(-u*13),.5)
    if i%4==2:add(t,rng.standard_normal(6000)*np.exp(-np.arange(6000)/1300),.1)
    add(t,np.diff(rng.standard_normal(1801))*np.exp(-np.arange(1800)/260),.03)
u=np.arange(int(4.3*sr))/sr;z=sum(np.sin(2*np.pi*120*k*u)/k for k in range(1,12))*(1+.15*np.sin(2*np.pi*3*u));add(11.5,z*np.minimum(1,u*8)*np.minimum(1,(u[-1]-u)*8),.055)
for t in(9.95,18.25):
    u=np.arange(int(.8*sr))/sr;add(t,np.cumsum(rng.standard_normal(len(u)))*.02*np.sin(np.pi*u/.8)**2,.25)
a=a[:N];a[-sr:]*=np.linspace(1,0,sr);a*=.7/abs(a).max()
w=wave.open(sys.argv[1],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((a*32767).astype('<i2').tobytes())
