const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn}=require('child_process');
const here=__dirname,out=process.argv[2],FPS=30,N=4;
(async()=>{const b=await chromium.launch(),font=fs.readFileSync(path.join(here,'../../generator/f.woff2')).toString('base64'),cfg=fs.readFileSync(path.join(here,'config.json'),'utf8');
const pages=await Promise.all([...Array(N)].map(async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.setContent(`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${font});font-weight:800}</style><canvas width=1080 height=1920></canvas>`);await p.evaluate(c=>{window.CFG=c;return document.fonts.load('800 50px B')},JSON.parse(cfg));await p.addScriptTag({path:path.join(here,'scene.js')});return p}));
const total=Math.round(await pages[0].evaluate(()=>window.DUR)*FPS);
const o=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-i',process.argv[3],'-c:v','libx264','-crf','18','-preset','fast','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',out],{stdio:['pipe',1,2]});
for(let i=0;i<total;i+=N){const fr=await Promise.all(pages.map((p,k)=>i+k<total?p.evaluate(t=>frame(t),(i+k)/FPS):null));for(const s of fr)if(s&&!o.stdin.write(Buffer.from(s,'base64')))await new Promise(r=>o.stdin.once('drain',r))}
o.stdin.end();await new Promise(r=>o.on('close',r));await b.close()})()
