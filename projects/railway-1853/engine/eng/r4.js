// node r4.js still <part> <g> [names|all] [fracs]  |  node r4.js run <part>     (workers share the job list through lock folders)
const http=require('http'),fs=require('fs'),path=require('path');const {chromium}=(()=>{for(const m of ['playwright','/opt/npm-tools/node_modules/playwright'])try{return require(m)}catch(e){}throw Error('install playwright')})();
process.chdir(__dirname);const [,,mode,part,g0,a1,a2]=process.argv,ROOT=path.join(__dirname,'..');const MIME={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2','.ttf':'font/ttf','.json':'application/json'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
srv.listen(0,async()=>{const br=await chromium.launch({args:['--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--use-angle=swiftshader']});
for(const g of mode==='still'?[g0]:['panel','full','wide']){const p=await br.newPage();p.on('pageerror',e=>console.log('ERROR',g,e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&console.log('C',m.text().slice(0,300)));
await p.goto(`http://127.0.0.1:${srv.address().port}/eng/web/index.html?story=../nb${part}.js&g=${g}`);await p.waitForFunction('window.ready',null,{timeout:90000});
const T=await p.evaluate('window.shotTimes');const shot=t=>p.evaluate(f=>{renderFrame(f);return grab(.93)},t*30).then(d=>Buffer.from(d.split(',')[1],'base64'));
if(mode==='still'){fs.mkdirSync('st',{recursive:true});const fr=(a2||'0.5').split(',').map(Number);for(const [n,t0,t1] of T){if(a1&&a1!=='all'&&!a1.split(',').includes(n))continue;for(const u of fr)fs.writeFileSync(`st/${n}_${String(Math.round(u*100)).padStart(2,'0')}.jpg`,await shot(Math.min(t1-1e-3,t0+(t1-t0)*u)))}}
else{const z=Date.now();let c=0;for(const [n,t0,t1] of T){const D=`fr${part}/${n}`;fs.mkdirSync(`fr${part}`,{recursive:true});try{fs.mkdirSync(D)}catch(e){continue}const N=Math.ceil((t1-t0)*30)+1;for(let k=0;k<N;k++){fs.writeFileSync(`${D}/${String(k).padStart(4,'0')}.jpg`,await shot(Math.min(t0+k/30+1e-3,t1-1e-3)));c++}fs.writeFileSync(`${D}/done`,String(N));console.log(n,N,c,((Date.now()-z)/1000).toFixed(0)+'s')}}
await p.close()}
console.log('ALLDONE');await br.close();srv.close()});
