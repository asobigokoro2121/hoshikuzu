// ===== screen side of the ground maps: asks the worker for chunks ahead of time and keeps the ones in use =====
const GNC={},GNQ={},GNP=[],GNT=new Set([22,23,24,25,26,27]);let GMM=null;
let GWK=null;
// the maps have a worker of their own, so the parts of enemies are never kept waiting
function gnWorker(){const src='const BGL='+BGL.toString()+',GMAP='+GMAP.toString()+`,GM=GMAP(BGL().u),Q=[];let g=null,k='';
onmessage=e=>{const m=e.data;for(const j of m){const i=Q.indexOf(j);if(i>=0)Q.splice(i,1)}Q.unshift(...m.filter(j=>j!=k));if(!g)step()};
function step(){if(!g){k=Q.shift()||'';if(!k)return;g=GM.job(k)}const e=Date.now()+25;let r;do{r=g.next()}while(!r.done&&Date.now()<e);if(r.done){g=null;const v=r.value;postMessage({k,w:v.w,h:v.h,d:v.d.buffer,it:v.it},[v.d.buffer]);k=''}setTimeout(step,0)}`;
  const w=new Worker(URL.createObjectURL(new Blob([src],{type:'text/javascript'})));w.onmessage=e=>{const m=e.data;GNP.push({k:m.k,it:m.it,im:new ImageData(new Uint8ClampedArray(m.d),m.w,m.h)})};
  w.onerror=()=>{GWK=0;for(const k in GNQ)delete GNQ[k]};return w}
function gnReq(L){if(GWK===null){try{GWK=gnWorker()}catch(e){GWK=0}}const n=L.filter(k=>!GNC[k]&&(GWK?GNQ[k]!=2:!GNQ[k]));if(!n.length)return;
  if(GWK){for(const k of n)GNQ[k]=1;GWK.postMessage(n)}else{if(!BLL)BLL=BGL();if(!GMM)GMM=GMAP(BLL.u);for(const k of n){GNQ[k]=1;NJ.push({gen:GMM.job(k),k,i:0})}}}
{const g0=gChunk;gChunk=function(th,ci){if(GNT.has(th)&&th!=26){const k='g'+th+'_'+ci,e=GNC[k];if(e){e.us=SCI;return e}if(!GNQ[k])gnReq([k])}return g0(th,ci)}}
const gnKeys=(th,a,b)=>{const L=[];if(GNT.has(th))for(let c=a;c<=b;c++)L.push('g'+th+'_'+c);return L};
function gnPump(){const m=GNP.shift();if(m){delete GNQ[m.k];const c=mkC(m.im.width,m.im.height);c.getContext('2d').putImageData(m.im,0,0);GNC[m.k]={cv:c,it:m.it,us:SCI,k:0}}
  if(SCI%12)return;let L=[];
  if(st=='title'){if(co==0)L=gnKeys(Math.min(28,22+(ss||0)),-1,3)}
  else if(thB>=22){const a=Math.floor((GY-12)/GCH),b=Math.floor((GY+H+24)/GCH);L=gnKeys(thB,a,b+1);if(thA!=thB)L=L.concat(gnKeys(thA,a,b));if(thB<27&&(fo.some(f=>f.k=='b')||stT>2600))L=L.concat(gnKeys(thB+1,a,b+1))}
  if(GWK===0&&L.length)for(let i=NJ.length-1;i>=0;i--){const j=NJ[i];if(j.k&&j.k[0]=='g'&&!L.includes(j.k)){NJ.splice(i,1);delete GNQ[j.k]}}
  if(L.length){gnReq(L);for(const k of L)if(GNC[k])GNC[k].us=SCI}
  const K=Object.keys(GNC);if(K.length>9)K.sort((x,y)=>GNC[x].us-GNC[y].us).slice(0,K.length-9).forEach(k=>{if(SCI-GNC[k].us>60)delete GNC[k]})}
{const d0=bgDraw;bgDraw=function(){d0();gnPump()}}
// mountain tops over the sea of cloud
function gnPeaks(al){for(let c=Math.floor((GY-12)/GCH);c<=Math.floor((GY+H+24)/GCH);c++){const e=GNC['g26_'+c];if(!e)continue;e.us=SCI;e.k=Math.min(1,e.k+.04);cx.globalAlpha=al*e.k;cx.drawImage(e.cv,-12,H-((c+1)*GCH-GY),W+24,GCH+.6)}}
