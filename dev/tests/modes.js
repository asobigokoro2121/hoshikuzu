// draw every stage in full / FXL / LQ mode and report draw errors: node modes.js FILE  (pictures: modes2.js)
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());let e=0;p.on('pageerror',x=>{e++;console.log('ERR',x.message)});
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(900);
 for(const m of ['full','fxl','lq']){const r=await p.evaluate(m=>{autoQ=()=>{};hurt=()=>{};window.__l=window.__l||loop;loop=()=>{};FXL=m=='full'?0:1;LQ=m=='lq'?1:0;if(typeof fit=='function')fit();const o=[];let n=0;for(const c of [0,1,2,3,4])for(let s=0;s<(c==4?1:7);s++){try{toTitle();setCo(c);setDi(1);setSs(s);window.ovLock=0;act();for(let i=0;i<420;i++){upd(1);dist++;GY+=GSP();if(i%30==0){draw();n++}}}catch(x){o.push(c+'/'+s+' '+x.message)}}return n+' draws, bad: '+(o.join('; ')||'none')},m);console.log(m,r);}
 console.log('errs',e);await b.close()})();
