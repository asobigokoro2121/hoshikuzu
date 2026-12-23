// render background tiles without a browser: node bgl_view.js OUTDIR key,key,...   (raw RGBA + size in name)
const fs=require('fs'),path=require('path');const BGL=new Function(fs.readFileSync(path.join(__dirname,'../bgl.js'),'utf8')+';return BGL')();const L=BGL();
const N={0:[[90,60,200],[40,120,220]],1:[[220,70,120],[255,150,60]],4:[[150,80,255],[255,120,60]],21:[[200,170,255],[255,180,150]]};
for(const k of process.argv[3].split(',')){const t=Date.now(),g=L.job(k,...(N[k.slice(1)]||[[200,80,90],[255,180,90]]));let r;do{r=g.next()}while(!r.done);const v=r.value;fs.writeFileSync(`${process.argv[2]}/${k}_${v.w}x${v.h}.raw`,Buffer.from(v.d.buffer));console.log(k,Date.now()-t,'ms')}
