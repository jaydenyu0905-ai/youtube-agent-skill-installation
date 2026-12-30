import numpy as np,json,wave
sr=44100
for v,(k,d) in enumerate(json.load(open('info.json'))):
    N=int(d*sr);a=np.zeros(N+sr*2);root=[57,60,50,62,55][v];bpm=[112,120,92,116,104][v];b=60/bpm;rng=np.random.default_rng(v)
    ch=[[0,3,7,10],[-4,0,3,7],[3,7,10,14],[-2,2,5,10]]
    def add(t,s,g):
        i=int(t*sr);s=s[:max(0,len(a)-i)];a[i:i+len(s)]+=g*s
    for i in range(int(d/(b/2))+1):
        t=i*b/2;c=ch[(i//8)%4];f=440*2**((root+c[[0,2,1,3,2,1,3,2][i%8]]+12-69)/12);u=np.arange(int(.5*sr))/sr
        add(t,(np.sin(2*np.pi*f*u)+.3*np.sin(4*np.pi*f*u))*np.exp(-u*8)*np.minimum(1,u*300),.16)
        if i%2==0:
            u=np.arange(int(.25*sr))/sr;add(t,np.sin(2*np.pi*(48*u+9*(1-np.exp(-u*30))))*np.exp(-u*14),.42)
        else: add(t,rng.standard_normal(2200)*np.exp(-np.arange(2200)/350),.035)
        if i%8==0:
            u=np.arange(int(4*b*sr))/sr;f=440*2**((root+c[0]-12-69)/12);add(t,np.sin(2*np.pi*f*u)*np.minimum(1,u*20)*np.minimum(1,(u[-1]-u)*20),.16)
    a=a[:N];a[-sr//2:]*=np.linspace(1,0,sr//2);a*=.7/abs(a).max()
    w=wave.open(k+'.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((a*32767).astype('<i2').tobytes())
