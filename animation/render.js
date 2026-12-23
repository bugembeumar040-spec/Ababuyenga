// node render.js <voiceover video/audio> <out.mp4>   |   node render.js --stills <dir> t1 t2 ...
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),http=require('http'),path=require('path'),os=require('os');
const FPS=30,N=Math.min(4,os.cpus().length);
(async()=>{const srv=http.createServer((q,r)=>{const f=path.join(__dirname,path.normalize(decodeURI(q.url.split('?')[0])));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.html')?'text/html':f.endsWith('.js')?'text/javascript':'font/woff2'});r.end(d)})}).listen(0,'127.0.0.1');
 await new Promise(r=>srv.on('listening',r));const url=`http://127.0.0.1:${srv.address().port}/index.html`;
 const open=async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exitCode=1});await p.goto(url);await p.evaluate(()=>boot());return[b,p]};
 const a=process.argv.slice(2);
 if(a[0]==='--stills'){fs.mkdirSync(a[1],{recursive:true});const ts=a.slice(2);await Promise.all([...Array(N)].map(async(_,w)=>{const[b,p]=await open();for(let i=w;i<ts.length;i+=N)fs.writeFileSync(`${a[1]}/${String(i).padStart(2,'0')}.jpg`,Buffer.from(await p.evaluate(t=>shot(t),+ts[i]),'base64'));await b.close()}));srv.close();return}
 const dur=+execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',a[0]]),F=Math.round(dur*FPS),tmp=fs.mkdtempSync(path.join(os.tmpdir(),'anim-'));
 await Promise.all([...Array(N)].map(async(_,w)=>{const s=Math.floor(F*w/N),e=Math.floor(F*(w+1)/N),[b,p]=await open();
  const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-c:v','libx264','-threads','1','-preset','fast','-crf','21','-maxrate','14M','-bufsize','28M','-pix_fmt','yuv420p','-vf','scale=in_range=pc:out_range=tv:out_color_matrix=bt709','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',`${tmp}/${w}.mp4`],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>ff.on('close',c=>c?no(Error('ffmpeg '+c)):ok()));
  for(let i=s;i<e;i++){if(!ff.stdin.write(Buffer.from(await p.evaluate(t=>shot(t),i/FPS),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await done;await b.close();console.log('part',w,'done')}));
 fs.writeFileSync(`${tmp}/l.txt`,[...Array(N)].map((_,w)=>`file '${w}.mp4'`).join('\n'));
 execFileSync('ffmpeg',['-v','error','-y','-f','concat','-i',`${tmp}/l.txt`,'-i',a[0],'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',a[1]],{stdio:'inherit'});fs.rmSync(tmp,{recursive:true});srv.close()})().catch(e=>{console.error(e);process.exit(1)});
