// real-loop screenshots in full / FXL / LQ mode: node modes2.js FILE OUTPREFIX
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const m of ['full','fxl','lq'])for(const c of [0,1]){const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});let e=0;p.on('pageerror',x=>{e++;console.log('ERR',x.message)});await p.route(/^https?:/,r=>r.abort());
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(700);
 await p.evaluate(([m,c])=>{autoQ=()=>{};hurt=()=>{};FXL=m=='full'?0:1;LQ=m=='lq'?1:0;fit();toTitle();setCo(c);setDi(1);setSs(c?2:0);window.ovLock=0;act();for(let i=0;i<700;i++){upd(1);dist++;GY+=GSP()}},[m,c]);
 await p.waitForTimeout(2500);
 const r=await p.evaluate(()=>{const d=cx.getImageData(0,0,cv.width,cv.height).data;let s=0;for(let i=0;i<d.length;i+=400)s+=d[i]+d[i+1]+d[i+2];return {st,w:cv.width,h:cv.height,mean:+(s/(d.length/400)/3).toFixed(1),FXL,LQ}});
 console.log(m,c,JSON.stringify(r),'errs',e);await p.screenshot({path:process.argv[3]+m+c+'.png'});await p.close()}
 await b.close()})();
