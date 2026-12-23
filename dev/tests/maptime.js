// when the ground chunks are ready in real play: node maptime.js FILE [throttle] [noworker]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('hoshikuzu-cu2','4'));if(process.argv[4])await p.addInitScript(()=>{window.Worker=function(){throw new Error('x')}});
const k=+process.argv[3]||1;if(k>1){const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:k})}
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.evaluate(()=>{setCo(0);autoQ=()=>{};hurt=()=>{}});
for(let i=0;i<40;i++){await p.waitForTimeout(400);const r=await p.evaluate(()=>[Math.round(performance.now()),Object.keys(GNC).join(),Object.keys(BKA).length]);if(r[1].split(',').length>=4||i==39){console.log('title ready',r.join(' | '));break}}
await p.evaluate(()=>{window.ovLock=0;act();window.MISS={};window.TOT=0;const g0=gChunk;gChunk=(th,c)=>{const e=g0(th,c);TOT++;if(GNT.has(th)&&!GNC['g'+th+'_'+c])MISS[th]=(MISS[th]||0)+1;return e}});
for(const s of[0,1,2,3,4,5]){await p.evaluate(s=>{if(s){stg=s;thB=22+s;tk=0}},s);await p.waitForTimeout(3500);console.log('stage',s+1,await p.evaluate(()=>{const r=JSON.stringify(MISS)+' of '+TOT+' GY '+Math.round(GY)+' kept '+Object.keys(GNC).length+' '+thA+'>'+thB;MISS={};TOT=0;return r}))}
await b.close()})();
