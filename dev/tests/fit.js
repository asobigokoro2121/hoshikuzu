const {open}=require('./lib');
(async()=>{for(const [w,h] of [[360,600],[375,667],[390,844],[1280,720]]){const {b,p}=await open(process.argv[2],{'hoshikuzu-cu':'3','hoshikuzu-unl':'1'},{width:w,height:h});
 const r=await p.evaluate(()=>{const o=$('ov');return {cls:o.className,sh:o.scrollHeight,ch:o.clientHeight,btn:Math.round($('ovb').getBoundingClientRect().bottom),stage:Math.round($('stage').getBoundingClientRect().bottom)}});
 console.log(w+'x'+h,JSON.stringify(r),'errs',p.errs.length);if(w==360)await p.screenshot({path:process.argv[3]});await b.close()}})();
