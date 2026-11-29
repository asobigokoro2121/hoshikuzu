// UI screenshots: title, play HUD, pause, result, zukan, options, achievements
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const out=process.argv[3];
 for(const [w,h,tag] of [[390,844,'p'],[1280,800,'d']]){
  const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:tag=='p'?2:1});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{localStorage.setItem('hoshikuzu-cu','3');localStorage.setItem('hoshikuzu-unl','1')});
  await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(900);
  await p.screenshot({path:`${out}_${tag}_title.png`});
  await p.evaluate(()=>{window.ovLock=0;act()});await p.waitForTimeout(1600);await p.screenshot({path:`${out}_${tag}_play.png`});
  await p.evaluate(()=>{pause&&pause()});await p.waitForTimeout(400);await p.screenshot({path:`${out}_${tag}_pause.png`});
  await p.evaluate(()=>{st='play';$('ov').hidden=true;over(1)});await p.waitForTimeout(900);await p.screenshot({path:`${out}_${tag}_result.png`});
  await p.evaluate(()=>{toTitle();zkOpen()});await p.waitForTimeout(600);await p.screenshot({path:`${out}_${tag}_zk.png`});
  await p.evaluate(()=>{zkClose();$('ob')&&$('ob').click()});await p.waitForTimeout(400);await p.screenshot({path:`${out}_${tag}_opt.png`});
  await p.evaluate(()=>{for(const e of document.querySelectorAll('.pnl'))e.hidden=true;$('ab')&&$('ab').click()});await p.waitForTimeout(400);await p.screenshot({path:`${out}_${tag}_ach.png`});
  await p.close()}
 await b.close()})();
