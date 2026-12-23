// close-up of every enemy bullet kind (two frames) and the player's shots: node shotzoom.js FILE OUT.png
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:3});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https?:/,r=>r.abort());
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(900);const cv=await p.$('#cv'),out=process.argv[3];
await p.evaluate(()=>{autoQ=()=>{};LQ=0;hurt=()=>{};let n=0;while(NJ.length&&n++<9000)if(nebRows(NJ[0],12))NJ.shift();setCo(1);setDi(1);window.ovLock=0;act();loop=()=>{};msg='';mt=0;fo=[];eb=[];bl=[];pt=[];RN=n=>{for(let i=0;i<n;i++)upd(1)};RN(20)});
const set=th=>p.evaluate(th=>{thA=thB=th;tk=1;eb=[];fo=[];pt=[];bl=[];msg='';mt=0;const L=[0,1,2,3,4,5,6,60,7,8,9,10,11,12,13,14,15];L.forEach((ty,i)=>{const x=30+(i%6)*60,y=130+Math.floor(i/6)*62,a=1.2;const q={x:x-Math.cos(a)*50,y:y-Math.sin(a)*50,vx:Math.cos(a)*2,vy:Math.sin(a)*2,ty:ty==60?6:ty,dl:ty==60?9:0,c:[190,140,255],mhp:3,hp2:3,fu:99};eb.push(q)});window.SV=[0,1,2,3,4].map(i=>({x:40+i*70,y:350}))},th);
const F=[];for(const th of[0,22,16]){await set(th);for(let k=0;k<60;k++){await p.evaluate(()=>{t++;draw()});await p.waitForTimeout(8)}
 await p.evaluate(()=>{for(let k=0;k<25;k++){t++;for(const q of eb){q.x+=q.vx;q.y+=q.vy}draw()}});
 await p.evaluate(()=>{bl=[];const mk=(x,o)=>bl.push({x,y:360,vx:0,vy:-11,...o});wt=0;mk(30,{});mk(60,{vx:3});mk(110,{L:1});mk(124,{L:1});mk(170,{M:1,vx:0});mk(200,{M:1,vx:6,vy:-7,tr:Array.from({length:18},(_,i)=>i%2?360+(18-i)*3.4:200-(18-i)*3)});ship.x=ship.tx=-900;draw()});
 const f=`/tmp/w/sz_${th}.png`;F.push(f);const bb=await cv.boundingBox();await p.screenshot({path:f,clip:{x:bb.x,y:bb.y+90,width:bb.width,height:bb.height*.55}})}
await b.close();require('child_process').execSync(`python3 /tmp/w/sheet.py ${out} 3 .62 ${F.join(' ')}`)})();
