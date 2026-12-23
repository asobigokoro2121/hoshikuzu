// ground map chunks alone, rendered in node: node gmap.js OUT.png "22:0,1,4 23:0,1 ..."   (prints the time per chunk)
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'..');const src=fs.readFileSync(D+'/bgl.js','utf8')+fs.readFileSync(D+'/gmap.js','utf8')+';return[BGL,GMAP]';const[BGL,GMAP]=new Function(src)();const L=BGL(),M=GMAP(L.u);
const F=[];for(const q of(process.argv[3]||'22:0,1,2,3 23:0,1,2,3 24:0,1,2,3 25:0,1,2,3 27:0,1,2,3').split(' ')){const[th,cs]=q.split(':');const R=[];for(const c of cs.split(',').map(Number).reverse()){const t0=Date.now();const g=M.job('g'+th+'_'+c);let r;do{r=g.next()}while(!r.done);const v=r.value;console.log(th,c,Date.now()-t0+'ms','items',v.it.length);R.push(v)}
 const w=R[0].w,h=R[0].h-2,b=Buffer.concat([Buffer.from(`P7\nWIDTH ${w}\nHEIGHT ${h*R.length}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`),...R.map(v=>Buffer.from(v.d.buffer,0,w*h*4))]);const f=`/tmp/w/gm_${th}.bin`;fs.writeFileSync(f,Buffer.concat(R.map(v=>Buffer.from(v.d.buffer,0,w*h*4))));F.push([f,w,h*R.length])}
fs.writeFileSync('/tmp/w/gm.json',JSON.stringify(F));require('child_process').execSync(`python3 -c "
import json
from PIL import Image
F=json.load(open('/tmp/w/gm.json'));I=[Image.frombytes('RGBA',(w,h),open(f,'rb').read()).convert('RGB') for f,w,h in F]
o=Image.new('RGB',(sum(i.width+8 for i in I),max(i.height for i in I)));x=0
for i in I:o.paste(i,(x,0));x+=i.width+8
o.save('${process.argv[2]}')"`);
