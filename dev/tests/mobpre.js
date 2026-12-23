// how long the common-enemy parts take to prepare, and how much picture memory they use: node mobpre.js FILE [cpu throttle]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https?:/,r=>r.abort());
const k=+process.argv[3]||1;if(k>1){const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:k})}
await p.goto('file://'+require('path').resolve(process.argv[2]));for(let i=0;i<40;i++){await p.waitForTimeout(500);const r=await p.evaluate(()=>({t:Math.round(performance.now()),left:MBQ.L.length,q:Object.keys(SCS).length,parts:Object.values(SCP).filter(e=>e.c).length,mob:Object.values(SCP).filter(e=>e.c&&e.T==-9).length,mobMpx:(Object.values(SCP).filter(e=>e.c&&e.T==-9).reduce((s,e)=>s+e.c.width*e.c.height,0)/1e6).toFixed(2),Mpx:(scPX/1e6).toFixed(2),b:Object.keys(BKA).length,e:MBQ.e}));if(i%3==0||(!r.left&&!r.q))console.log(JSON.stringify(r));if(!r.left&&!r.q&&r.b>9)break}
await b.close()})();
