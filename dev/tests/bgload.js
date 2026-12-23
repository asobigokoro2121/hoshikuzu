// how soon each background is ready in real play (CPU throttled), with and without a Worker: node bgload.js FILE
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const nw of [0,1]){const p=await b.newPage({viewport:{width:420,height:760}});let e=0;p.on('pageerror',x=>{e++;console.log('ERR',x.message)});await p.route(/^https?:/,r=>r.abort());if(nw)await p.addInitScript(()=>{window.Worker=function(){throw new Error('no worker')}});
  const cd=await p.context().newCDPSession(p);await cd.send('Emulation.setCPUThrottlingRate',{rate:nw?1:4});
  await p.addInitScript(()=>{localStorage.setItem('hoshikuzu-cu','4');localStorage.setItem('hoshikuzu-unl','1')});await p.goto('file://'+path.resolve(process.argv[2]));
  const r=await p.evaluate(async()=>{autoQ=()=>{};hurt=()=>{};const o=[],W8=ms=>new Promise(r=>setTimeout(r,ms));const rd=i=>bgKeys(i).every(k=>SRF[k]);const t0=performance.now();while(!rd(TT(co))&&performance.now()-t0<30000)await W8(30);o.push('title '+(performance.now()|0)+'ms worker '+!!WK);
   for(const[c,s]of[[1,1],[2,0],[0,0]]){toTitle();setCo(c);setSs(s);await W8(700);window.ovLock=0;act();await W8(60);const a=performance.now();while(!rd(thB)&&performance.now()-a<40000)await W8(30);const x=performance.now()-a|0;const a2=performance.now();while(!rd(thB+1)&&performance.now()-a2<60000)await W8(30);o.push(`co${c}s${s} th${thB} ${x}ms, next stage +${performance.now()-a2|0}ms`)}return o.join(' | ')});console.log(nw?'no worker':'worker',r,'errs',e);await p.close()}
 await b.close()})();
