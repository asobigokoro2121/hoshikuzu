// ===== graphics v3: glow cache, lit nebulae, fireball explosions, plasma shots, bloom, metallic hulls =====
var FXL=0,ROLL=0;                         // FXL=1: light effects (set automatically on slow devices)
const hq=()=>!LQ&&!FXL;
const mkC=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const SPR={};function spr(key,w,h,fn){let s=SPR[key];if(!s){const c=mkC(w*3,h*3),g=c.getContext('2d');g.setTransform(3,0,0,3,w*1.5,h*1.5);fn(g);s=SPR[key]={c,w,h}}return s}
function sprD(s,x,y,k=1){cx.drawImage(s.c,x-s.w*k/2,y-s.h*k/2,s.w*k,s.h*k)}
const HXC={};function hexC(s){if(HXC[s]!==undefined)return HXC[s];let r=null;if(typeof s=='string'&&s[0]=='#'){if(s.length==7)r=[1,3,5].map(i=>parseInt(s.substr(i,2),16));else if(s.length==4)r=[1,2,3].map(i=>parseInt(s[i]+s[i],16))}return HXC[s]=r}
// ---- cached soft light (was a new gradient on every call) ----
const GLC=new Map();
glow=function(x,y,r,c,a){if(SIL||LQ&&r>=100||!(r>0)||!(a>0))return;const q=v=>Math.min(255,Math.max(0,Math.round(v/8)*8)),k=q(c[0])*65536+q(c[1])*256+q(c[2]);let s=GLC.get(k);
  if(!s){s=mkC(64,64);const g=s.getContext('2d'),gr=g.createRadialGradient(32,32,0,32,32,32);for(const[o,v]of[[0,1],[.12,.84],[.3,.52],[.5,.26],[.72,.08],[1,0]])gr.addColorStop(o,rgb(c.map(q),v));g.fillStyle=gr;g.fillRect(0,0,64,64);GLC.set(k,s);if(GLC.size>220)GLC.delete(GLC.keys().next().value)}
  const o=cx.globalCompositeOperation,ga=cx.globalAlpha;cx.globalCompositeOperation='lighter';cx.globalAlpha=ga*Math.min(1,a);cx.drawImage(s,x-r,y-r,r*2,r*2);cx.globalCompositeOperation=o;cx.globalAlpha=ga};
// ---- metal hull: key light from above, coloured rim light from the stage below ----
let RIM=[150,180,255];
hull=function(pts,a,b,e,w,sz=50){
  const A=hexC(a),B=hexC(b);cx.lineJoin='round';
  if(!w){cx.save();cx.translate(0,Math.min(5,2+sz*.05));poly(pts);cx.fillStyle='rgba(0,0,14,.32)';cx.fill();cx.restore()}
  poly(pts);let g=cx.createLinearGradient(0,-sz,0,sz);
  if(A&&B){g.addColorStop(0,rgb(mx(A,[255,255,255],.24)));g.addColorStop(.24,a);g.addColorStop(.5,rgb(mx(A,B,.55)));g.addColorStop(.8,b);g.addColorStop(1,rgb(mx(B,RIM,.38)))}else{g.addColorStop(0,a);g.addColorStop(1,b)}
  cx.fillStyle=w?'#fff':g;cx.fill();
  if(!w){cx.save();cx.clip();
    const s=cx.createLinearGradient(-sz,-sz*.7,sz*.55,sz*.75);s.addColorStop(0,'rgba(255,255,255,.2)');s.addColorStop(.3,'rgba(255,255,255,.03)');s.addColorStop(.4,'rgba(255,255,255,.26)');s.addColorStop(.47,'rgba(255,255,255,.05)');s.addColorStop(.6,'rgba(0,0,20,0)');s.addColorStop(1,'rgba(0,0,20,.3)');cx.fillStyle=s;cx.fillRect(-sz*3,-sz*3,sz*6,sz*6);
    cx.lineWidth=3;cx.translate(0,1.8);poly(pts);cx.strokeStyle='rgba(255,255,255,.5)';cx.stroke();cx.translate(0,-3.6);poly(pts);cx.strokeStyle='rgba(0,0,12,.42)';cx.stroke();cx.translate(0,1);cx.lineWidth=1.6;poly(pts);cx.strokeStyle=rgb(RIM,.42);cx.stroke();cx.restore();poly(pts)}
  cx.lineWidth=3;cx.strokeStyle='#080512';cx.stroke();const ga=cx.globalAlpha;cx.globalAlpha=ga*(w?1:.78);cx.lineWidth=.9;cx.strokeStyle=w?'#fff':e;cx.stroke();cx.globalAlpha=ga};
// ---- engine flame: tapered plasma instead of a flat triangle ----
flame=function(x,y,w,l,c,dir=-1){const L=l*(1.15+R()*.45),y2=y+dir*L,ww=w*1.15;glow(x,y+dir*l*.45,w*3.2,c,.75);
  const p=(k,m)=>{cx.beginPath();cx.moveTo(x-ww*k,y);cx.bezierCurveTo(x-ww*k*1.25,y+dir*L*m*.4,x-ww*k*.3,y+dir*L*m*.75,x,y+dir*L*m);cx.bezierCurveTo(x+ww*k*.3,y+dir*L*m*.75,x+ww*k*1.25,y+dir*L*m*.4,x+ww*k,y);cx.closePath()};
  const g=cx.createLinearGradient(0,y,0,y2);g.addColorStop(0,rgb(mx(c,[255,255,255],.45),SIL?1:.95));g.addColorStop(.45,rgb(c,.85));g.addColorStop(1,rgb(c,0));cx.fillStyle=g;p(1,1);cx.fill();
  cx.fillStyle='rgba(255,255,255,.92)';p(.5,.48);cx.fill()};

// ---- background worker: hi-res lit nebulae and the explosion frames are built a few ms per frame ----
const PRM=(()=>{const r=gRng(9187),p=new Uint8Array(256).map((_,i)=>i);for(let i=255;i>0;i--){const j=r()*(i+1)|0,q=p[i];p[i]=p[j];p[j]=q}return p})(),PRV=new Float32Array(256).map((_,i)=>PRM[i]/255);
function nv(x,y,px,py,s){let xi=Math.floor(x),yi=Math.floor(y);const u=x-xi,v=y-yi,U=u*u*(3-2*u),V=v*v*(3-2*v);xi=((xi%px)+px)%px;yi=((yi%py)+py)%py;const x1=xi+1==px?0:xi+1,y1=yi+1==py?0:yi+1,a=PRM[(yi+s)&255],b=PRM[(y1+s)&255],A=PRV[PRM[(xi+a)&255]],B=PRV[PRM[(x1+a)&255]],C2=PRV[PRM[(xi+b)&255]],D2=PRV[PRM[(x1+b)&255]];return A+(B-A)*U+(C2-A)*V+(A-B-C2+D2)*U*V}
function nf(x,y,px,py,s,o){let r=0,am=.5,n=0;for(let i=0;i<o;i++){r+=am*nv(x,y,px,py,s+i*37);n+=am;am*=.5;x*=2;y*=2;px*=2;py*=2}return r/n}
const NW=240,NH=720;
nebJob=function(i){const c=mkC(NW,NH),g=c.getContext('2d');return{i,c,g,im:null,y:0}};
function nebLine(j,y){const T=TH[j.i],s=j.i*53+7,D8=j.im.data,n0=T.n[0],n1=T.n[1],Y=y/60;
  for(let x=0;x<NW;x++){const X=x/60,q1=nf(X,Y,4,12,s,3),q2=nf(X+1.7,Y+5.3,4,12,s+9,3),wx=X+q1*2.1,wy=Y+q2*2.1,d=nf(wx,wy,4,12,s+50,5),d2=nf(wx-.09,wy-.13,4,12,s+50,3),
      lit=cl((d-d2)*3.2,-.6,.9),dn=sm(.4,.74,d),r1=1-Math.abs(2*nv(X*2+q2*2.4,Y*2+q1*2.4,8,24,s+81)-1),fil=Math.pow(Math.max(0,r1),9)*sm(.34,.6,d)*.55,
      du=sm(.54,.74,nf(X+q2*1.2+2.1,Y+q1*1.2+3.7,4,12,s+140,4))*.62,m=sm(.32,.68,q2),o=(y*NW+x)*4;
    const L=.78+lit*.75,w=Math.max(0,dn-.5)*.55+Math.max(0,lit)*.28+fil*.6;let a=Math.min(1,dn*.62+fil*.5);const A=1-(1-a)*(1-du*.6),k=a*(1-du*.75)/Math.max(.001,A);
    for(let c=0;c<3;c++){const b=n0[c]+(n1[c]-n0[c])*m;D8[o+c]=Math.max(0,Math.min(255,(b*L+(255-b*L)*w)*k+(c==2?8:0)*(1-k)))}D8[o+3]=A*255}}
nebRows=function(j){const e=performance.now()+(st=='play'?1.6:6);
  if(j.fb!=null)return fbStep(j,e);if(j.pl)return plStep(j,e);if(j.i>21)return 1;if(!j.im)j.im=j.g.createImageData(NW,NH);
  do{nebLine(j,j.y);j.y++}while(j.y<NH&&performance.now()<e);
  if(j.y>=NH){j.g.putImageData(j.im,0,0);j.im=null;j.c.old=NEB[j.i];j.c.fa=0;NEB[j.i]=j.c;return 1}return 0};
nebPrio=function(){NJ.sort((a,b)=>(a.fb==null)-(b.fb==null)||(THC(a.i)!=co)-(THC(b.i)!=co)||a.i-b.i)};
nebWrap=function(c,o){const h=1080,k=c.height/h;for(const y0 of[o-h,o]){const a=Math.max(0,y0),e=Math.min(H,y0+h);if(e>a)cx.drawImage(c,0,(a-y0)*k,c.width,(e-a)*k,0,a,W,e-a)}};
nebDraw=function(i,al){const c=NEB[i];if(!c||al<=0)return;if(c.old){c.fa=(c.fa||0)+.02;if(c.fa>=1)c.old=null}const f=c.old!==undefined&&c.fa!=null?Math.min(1,c.fa):1;
  const one=(c,al)=>{cx.save();cx.globalAlpha=al*.95;nebWrap(c,(dist*.12)%1080);cx.globalAlpha=al*.34;cx.translate(W,0);cx.scale(-1,1);nebWrap(c,(dist*.28+400)%1080);cx.restore()};if(c.old&&f<1)one(c.old,al*(1-f));one(c,al*f)};
// distant star field, two depths
const STF=[0,1].map(k=>{const c=mkC(W*1.6,H*1.6),g=c.getContext('2d'),r=gRng(77+k);g.scale(1.6,1.6);for(let i=0;i<(k?170:420);i++){const x=r()*W,y=4+r()*(H-8),z=k?.45+r()*.6:.25+r()*.45,q=r(),cc=q<.18?'255,214,176':q<.42?'176,206,255':'240,244,255';g.fillStyle=`rgba(${cc},${(k?.55:.3)+r()*.4})`;g.beginPath();g.arc(x,y,z,0,TAU);g.fill();if(k&&r()<.09){const gr=g.createRadialGradient(x,y,0,x,y,5);gr.addColorStop(0,`rgba(${cc},.5)`);gr.addColorStop(1,`rgba(${cc},0)`);g.fillStyle=gr;g.fillRect(x-5,y-5,10,10)}}return c});
function bgStar(){if(!hq())return;for(const[c,v]of[[STF[0],.05],[STF[1],.1]]){const o=(dist*v)%H;cx.drawImage(c,0,o,W,H);cx.drawImage(c,0,o-H,W,H)}}
function bgLight(k){if(LQ)return;const A=TH[thA],B=TH[thB],a=mx(A.n[0],B.n[0],k),b=mx(A.n[1],B.n[1],k);RIM=mx(b,[255,255,255],.25);glow(W*.12+Math.sin(dist/900)*40,H*.18,250,b,.2);glow(W*.92+Math.sin(dist/700+2)*40,H*.8,270,a,.24)}
function starP(s,a){const q=spr('st'+s.c.join(),8,8,g=>{const r=g.createRadialGradient(0,0,0,0,0,4);r.addColorStop(0,'#fff');r.addColorStop(.22,rgb(s.c,.95));r.addColorStop(.5,rgb(s.c,.22));r.addColorStop(1,rgb(s.c,0));g.fillStyle=r;g.fillRect(-4,-4,8,8)});const ga=cx.globalAlpha;cx.globalAlpha=ga*a;sprD(q,s.x+s.r/2,s.y+s.r/2,s.r*.62);cx.globalAlpha=ga}

// ---- planets: textured, lit spheres with an atmosphere and layered rings ----
const PLC={};
function plStep(j,e){const S=j.S;if(!j.im)j.im=new ImageData(S,S);const D8=j.im.data,b=j.base,wt2=[255,255,255],lt=mx(b,wt2,.34),dk=mx(b,[24,8,34],.52),sp=j.kind=='gas'?mx(b,[255,120,80],.5):mx(b,wt2,.7),sd=j.sd;
  do{const y=j.y,v=((y+.5)/S*2-1)*1.12;for(let x=0;x<S;x++){const u=((x+.5)/S*2-1)*1.12,r2=u*u+v*v,o=(y*S+x)*4,r=Math.sqrt(r2);if(r>1.12)continue;
      if(r>1){const a=Math.pow(1-(r-1)/.12,2)*cl(.55-(u+v)*.55,0,1);const c=mx(b,wt2,.45);D8[o]=c[0];D8[o+1]=c[1];D8[o+2]=c[2];D8[o+3]=a*150;continue}
      const nz=Math.sqrt(1-r2),ct=Math.cos(-.3),sn=Math.sin(-.3),U=u*ct-v*sn,V=u*sn+v*ct,lon=Math.atan2(U,nz),lat=Math.asin(cl(V,-1,1));let c,bump=0;
      if(j.kind=='gas'){const w=nf(lon*1.6+20,lat*3+20,64,64,sd,4),q=lat*5.2+(w-.5)*1.5,bd=nf(9,q*1.6+40,64,128,sd+7,3),f=nf(lon*3+20+w*1.4,lat*14+40,64,128,sd+3,4),m=cl((bd-.5)*2.6+.5+(f-.5)*.7,0,1);c=mx(dk,lt,m);const d=Math.hypot((lon-.35)/.34,(lat-.3)/.15);if(d<1)c=mx(c,sp,(1-d)*.95)}
      else if(j.kind=='rock'){const w=nf(lon*2+20,lat*2+20,64,64,sd,5),w2=nf(lon*2+20.05,lat*2+20.06,64,64,sd,5);bump=(w-w2)*9;c=mx(dk,lt,sm(.28,.72,w));for(const k of j.cr){const d=Math.hypot(lon-k[0],(lat-k[1]))/k[2];if(d<1.25){if(d<1){c=mx(c,dk,.55*(1-d*.5));bump+=((lon-k[0])+(lat-k[1]))/k[2]*.9*d}else{c=mx(c,lt,.6*(1.25-d)*4);bump-=((lon-k[0])+(lat-k[1]))/k[2]*.5}}}}
      else{const w=nf(lon*2+20,lat*2+20,64,64,sd,4),rg=1-Math.abs(2*nf(lon*2.4+30+w,lat*2.4+30+w,64,64,sd+5,3)-1);c=mx(mx(b,[20,60,110],.35),mx(b,wt2,.55),sm(.3,.7,w));c=mx(c,wt2,Math.pow(rg,9)*.8);if(Math.abs(lat)>1.05+w*.3-.15)c=mx(c,wt2,.8)}
      const l=cl((-u*.56-v*.58+nz*.6)*1.12+bump,0,1.25),fr=Math.pow(1-nz,2.6),nt=[8,8,26],k=sm(0,.85,l);
      for(let i=0;i<3;i++)D8[o+i]=Math.min(255,nt[i]*(1-k)+c[i]*k*(.46+.36*l)+(b[i]*.6+90)*fr*k*.6);D8[o+3]=255*sm(1,.985,r)}
    j.y++}while(j.y<S&&performance.now()<e);
  if(j.y>=S){const c=mkC(S,S);c.getContext('2d').putImageData(j.im,0,0);PLC[j.key]=c;j.im=null;return 1}return 0}
{const p0=planet;planet=function(x,y,r,base,kind,ring){if(y<-r*2.5||y>H+r*2.5)return;const key=[r,base,kind].join(),c=PLC[key];
  if(!c||c===1){if(!c){PLC[key]=1;const S=Math.round(r*2*1.12*1.7),g=gRng(r*31+base[0]),j={pl:1,i:Math.min(21,thB),key,S,base,kind,y:0,sd:base[0]%97,cr:Array.from({length:16},()=>[(g()-.5)*2.4,(g()-.5)*2.2,.05+g()*g()*.24])};NJ.splice(Math.min(1,NJ.length),0,j)}return p0(x,y,r,base,kind,ring)}
  const rg=(a0,a1)=>{cx.save();cx.translate(x,y);cx.rotate(-.35);for(let i=0;i<15;i++){const k=1.32+i*.044,a=hsh(i,5,3);if(i==8||i==9)continue;cx.lineWidth=r*.036;cx.strokeStyle=rgb(mx(ring,base,hsh(i,9,3)*.5),.1+a*.3);cx.beginPath();cx.ellipse(0,0,r*k,r*k*.24,0,a0,a1);cx.stroke()}cx.restore()};
  glow(x,y,r*1.6,base,.2);if(ring)rg(Math.PI,TAU);const q=r*1.12;cx.drawImage(c,x-q,y-q,q*2,q*2);if(ring){cx.save();cx.translate(x,y);cx.rotate(-.35);cx.beginPath();cx.restore();rg(0,Math.PI)}}}

// ---- explosions: noise-based fireballs in four colours ----
const FBN=18,FBS=88,FB=[];
const RMP=[[[34,30,40],[96,26,22],[238,84,22],[255,186,62],[255,250,226]],[[26,36,58],[22,70,140],[64,164,255],[170,232,255],[250,255,255]],[[34,26,56],[92,30,142],[196,84,255],[244,176,255],[255,250,255]],[[22,42,36],[18,104,70],[62,222,130],[196,255,176],[252,255,244]]];
function rampOf(c){if(co==0)return 0;const h=hexC(c);if(!h)return 0;const[r,g,b]=h;if(Math.max(r,g,b)-Math.min(r,g,b)<40)return b>r+8?1:0;if(b>=r&&b>=g)return r>g+12?2:1;if(g>r&&g>=b)return 3;if(r>=g&&b>g+30)return 2;return 0}
function fbStep(j,e){if(!j.ims)j.ims=RMP.map(()=>new ImageData(FBN*FBS,FBS));
  do{const f=j.fb/FBS|0,y=j.fb%FBS,p=(f+.5)/FBN,Rr=.3+.62*(1-Math.pow(1-p,2.6)),v=(y+.5)/FBS*2-1,z=f*.16;
    for(let x=0;x<FBS;x++){const u=(x+.5)/FBS*2-1,r=Math.hypot(u,v),o=(y*FBN*FBS+f*FBS+x)*4;if(r>1){continue}
      const n=nf(u*2.4+9,v*2.4+z+9,64,64,11,4),n2=nf(u*4+20-z,v*4+20+z*.5,64,64,63,3),rr=r+(n-.5)*.75,d=sm(Rr,Rr*.62,rr)*sm(1,.86,r);if(d<=0)continue;
      const h=cl(Math.pow(1-p,.9)*1.75*(1-rr/Rr*.62)+(n2-.5)*.75-.1,0,1),al=d*(1-sm(p*1.35-.5,p*1.35-.18,n2*.9+.05)*sm(.25,.6,p))*(1-sm(.72,1,p));
      const hs2=h*3.999,i=hs2|0,w=hs2-i;for(let q=0;q<4;q++){const A=RMP[q][i],B=RMP[q][i+1],D8=j.ims[q].data;for(let c=0;c<3;c++)D8[o+c]=A[c]+(B[c]-A[c])*w;D8[o+3]=al*255*(h<.2?.55+h*2:1)}}
    j.fb++}while(j.fb<FBN*FBS&&performance.now()<e);
  if(j.fb>=FBN*FBS){j.ims.forEach((m,q)=>{const c=mkC(FBN*FBS,FBS);c.getContext('2d').putImageData(m,0,0);FB[q]=c});j.ims=null;return 1}return 0}
// lit smoke puff, tinted
const PUF={};function puff3(c){if(PUF[c])return PUF[c];const h=hexC(c);if(!h)return PUF[c]=soft(c);const S=56,k=mkC(S,S),g=k.getContext('2d'),im=g.createImageData(S,S);for(let y=0;y<S;y++)for(let x=0;x<S;x++){const u=(x+.5)/S*2-1,v=(y+.5)/S*2-1,r=Math.hypot(u,v),n=nf(u*2+7,v*2+7,64,64,29,4),a=sm(1,.25,r+(n-.5)*.9),l=.72+(n-.5)*1.1-v*.28-u*.12,o=(y*S+x)*4;for(let i=0;i<3;i++)im.data[o+i]=Math.max(0,Math.min(255,h[i]*l*1.25));im.data[o+3]=a*sm(1,.8,r)*235}g.putImageData(im,0,0);return PUF[c]=k}
explode=function(x,y,s,c){A.px=x;A.pt=t;const rp=rampOf(c),few=LQ||pt.length>420,e=['#ffd27a','#bfeaff','#f0b8ff','#c8ffb8'][rp];
  pt.push({x,y,vx:0,vy:0,l:9,m:9,k:'f',sz:s*2.7});
  if(!few){pt.push({x,y,vx:0,vy:0,l:16,m:16,k:'f',sz:Math.min(190,s*7),a:.34,fc:RMP[rp][2]});if(s>=9)pt.push({x,y,vx:0,vy:0,l:20,m:20,k:'w',sz:s*2.9+8,fc:RMP[rp][3]})}
  pt.push({x,y,vx:0,vy:.15,l:28+Math.min(18,s*.5),m:28+Math.min(18,s*.5),k:'x',rp,sz:s*2+5,rt:R()*TAU});
  if(!few)for(let i=0;i<Math.min(6,s/7|0);i++){const a=R()*TAU,d=s*(.45+R()*.7),l=24+R()*10;pt.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:Math.cos(a)*.3,vy:Math.sin(a)*.3,l,m:l,k:'x',rp,sz:s*(.75+R()*.6)+3,rt:R()*TAU,dl:2+i*2.6+R()*3})}
  const n=Math.min(few?8:22,7+s*.8);for(let i=0;i<n;i++){const a=R()*TAU,v=1.6+R()*5,l=14+R()*18;pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,k:'s',c:R()<.45?c:e,sz:1+R()*1.2,dg:.91})}
  for(let i=0;i<Math.min(few?2:7,2+s/6);i++){const a=R()*TAU,v=.3+R()*.9,l=36+R()*30;pt.push({x:x+Math.cos(a)*s*.35,y:y+Math.sin(a)*s*.35,vx:Math.cos(a)*v,vy:Math.sin(a)*v+.35,l,m:l,k:'m',c:rp==0?'#5a5058':'#4a4a6a',sz:s*.42+3,dg:.95,dl:4})}
  for(let i=0;i<Math.min(few?2:8,2+s/5);i++){const a=R()*TAU,v=1+R()*3.2,l=28+R()*24;pt.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,k:'d',c,sz:2.6+R()*3.4,dg:.97,gv:.03,rt:R()*TAU,sh:R()})}};
{const b0=boom;boom=function(x,y,c,n){b0(x,y,c,n);if(n<=5&&!LQ)pt.push({x,y,vx:0,vy:0,l:5,m:5,k:'h',sz:9+R()*5,rt:R()*TAU,fc:hexC(c)||[255,255,255]})}}
ptUpd=function(dt){for(const q of pt){if(q.dl>0){q.dl-=dt;continue}if(q.dg){const d=Math.pow(q.dg,dt);q.vx*=d;q.vy*=d}if(q.gv)q.vy+=q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.l-=dt}
  if(st=='play'&&!LQ&&pt.length<380)for(const f of fo){if(f.k!='b'&&f.k!='z'||f.y<20)continue;const p=f.hp/f.mh,lim=f.k=='b'?.5:.45;if(p>lim&&!(f.dy>0))continue;     // damaged bosses burn and trail smoke
    if(R()<(f.dy>0?.3:.03+.09*(1-p/lim))*dt){const a=R()*TAU,d=f.r*(.2+R()*.7),x=f.x+Math.cos(a)*d,y=f.y+Math.sin(a)*d*.8,rp=co==0?0:rampOf(rgbH(BCOL[f.bt]||MC[f.st]||[255,150,60]));pt.push({x,y,vx:0,vy:-.3,l:24,m:24,k:'x',rp:R()<.6?0:rp,sz:6+R()*8,rt:R()*TAU});
      for(let i=0;i<2;i++)pt.push({x,y,vx:(R()-.5)*.5,vy:-.5-R()*.7,l:44,m:44,k:'m',c:'#3c3844',sz:4+R()*4,dg:.985,dl:3+i*5});if(R()<.5)for(let i=0;i<4;i++)pt.push({x,y,vx:(R()-.5)*4,vy:(R()-.5)*4,l:16,m:16,k:'s',c:'#ffd27a',sz:1.2,dg:.93})}}};
const rgbH=c=>'#'+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const shockS=c=>spr('sw'+c.join(),64,64,g=>{const r=g.createRadialGradient(0,0,16,0,0,32);r.addColorStop(0,rgb(c,0));r.addColorStop(.62,rgb(c,.16));r.addColorStop(.84,rgb(mx(c,[255,255,255],.5),.8));r.addColorStop(.9,'rgba(255,255,255,.95)');r.addColorStop(1,rgb(c,0));g.fillStyle=r;g.beginPath();g.arc(0,0,32,0,TAU);g.fill()});
const hitS=c=>spr('ht'+c.join(),32,32,g=>{g.globalCompositeOperation='lighter';for(let i=0;i<4;i++){g.rotate(Math.PI/4);const L=i%2?9:16,r=g.createLinearGradient(-L,0,L,0);r.addColorStop(0,rgb(c,0));r.addColorStop(.5,'#fff');r.addColorStop(1,rgb(c,0));g.fillStyle=r;g.beginPath();g.moveTo(-L,0);g.lineTo(0,-1.7);g.lineTo(L,0);g.lineTo(0,1.7);g.fill()}});
function fxParts(){
  for(const p of pt){if(p.dl>0)continue;const a=p.l/p.m;
    if(p.k=='m'){cx.globalAlpha=Math.min(1,a*1.3)*.62*Math.min(1,(1-a)*6+.2);const r2=p.sz*(1.2+(1-a)*2.1),q=puff3(p.c);cx.save();cx.translate(p.x,p.y);cx.rotate((p.m*7.3)%TAU+(1-a)*.6);cx.drawImage(q,-r2,-r2,r2*2,r2*2);cx.restore()}
    else if(p.k=='d'){cx.globalAlpha=Math.min(1,a*2.2);cx.save();cx.translate(p.x,p.y);cx.rotate(p.rt+p.l*.25);const z=p.sz,k=Math.abs(Math.cos(p.l*.3+(p.sh||0)*6));cx.scale(1,.35+.65*k);cx.beginPath();cx.moveTo(-z*.6,-z*.3);cx.lineTo(z*.25,-z*.5);cx.lineTo(z*.6,z*.1);cx.lineTo(-z*.2,z*.45);cx.closePath();cx.fillStyle=a>.7?'#fff1c8':p.c;cx.fill();cx.lineWidth=.8;cx.strokeStyle='rgba(8,5,18,.85)';cx.stroke();cx.restore()}}
  cx.globalAlpha=1;
  for(const p of pt)if(p.k=='x'&&!(p.dl>0)){const q=FB[p.rp],a=p.l/p.m;if(q){const i=Math.min(FBN-1,(1-a)*FBN|0);cx.save();cx.translate(p.x,p.y);cx.rotate(p.rt);cx.drawImage(q,i*FBS,0,FBS,FBS,-p.sz,-p.sz,p.sz*2,p.sz*2);cx.restore()}else glow(p.x,p.y,p.sz,RMP[p.rp][2],a)}
  cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
  for(const p of pt){if(p.dl>0)continue;const a=p.l/p.m;
    if(p.k=='s'){cx.globalAlpha=a*a*.6;cx.strokeStyle=p.c;cx.lineWidth=p.sz*2*a+.3;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*2.8,p.y-p.vy*2.8);cx.stroke();cx.globalAlpha=a;cx.strokeStyle=a>.5?'#fff':p.c;cx.lineWidth=p.sz*.75*a+.25;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*1.3,p.y-p.vy*1.3);cx.stroke()}
    else if(p.k=='f'){cx.globalAlpha=1;glow(p.x,p.y,p.sz*(1.25-a*.25),p.fc||[255,246,220],a*(p.a||1))}
    else if(p.k=='w'){cx.globalAlpha=a*a*a*.85;sprD(shockS(p.fc),p.x,p.y,p.sz/32*(1-Math.pow(a,2.2))+.05)}
    else if(p.k=='h'){cx.globalAlpha=a;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rt);sprD(hitS(p.fc),0,0,p.sz/12);cx.restore()}}
  cx.restore();cx.globalAlpha=1}
function fxTxt(){for(const p of pt){if(p.k||p.dl>0)continue;cx.globalAlpha=p.l/p.m;
    if(p.ring){const r=p.ring*(1+(1-p.l/p.m)*1.3);cx.strokeStyle=p.c;cx.globalAlpha*=.35;cx.lineWidth=(p.lw||2)*2.6;cx.beginPath();cx.arc(p.x,p.y,r,0,TAU);cx.stroke();cx.globalAlpha=p.l/p.m;cx.lineWidth=(p.lw||2)*(p.l/p.m*.7+.3);cx.stroke()}
    else if(p.txt){cx.globalAlpha=Math.min(1,p.l/p.m*2);cx.font=p.fs+'px DotGothic16,sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round';cx.lineWidth=3.4;cx.strokeStyle='rgba(6,8,26,.9)';cx.strokeText(p.txt,p.x,p.y);cx.fillStyle=p.c;cx.fillText(p.txt,p.x,p.y)}
    else{const z=p.sz||3;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,z/2,0,TAU);cx.fill()}}cx.globalAlpha=1}

// ---- player shots ----
const boltS=(c,f=0)=>spr('bo'+c.join()+f,24,62,g=>{g.translate(0,1);const h=g.createRadialGradient(0,-3,0,0,-3,11);h.addColorStop(0,rgb(c,.75));h.addColorStop(.4,rgb(c,.28));h.addColorStop(1,rgb(c,0));g.save();g.scale(1,2.3);g.fillStyle=h;g.fillRect(-12,-13,24,26);g.restore();
  const W=[255,255,255],P=(w,a,s,b)=>{g.beginPath();g.moveTo(0,a);g.bezierCurveTo(w*.5,a+4,w,a+8,w,s);g.quadraticCurveTo(w*.6,b-7,0,b);g.quadraticCurveTo(-w*.6,b-7,-w,s);g.bezierCurveTo(-w,a+8,-w*.5,a+4,0,a);g.closePath()};
  // the wake: two strands winding round each other
  g.globalCompositeOperation='lighter';for(const q of[0,Math.PI])for(let i=0;i<30;i++){const y=-9+i*.95,u=Math.pow(1-i/30,1.3)*Math.min(1,i/7);g.fillStyle=rgb(mx(c,W,.4),.42*u);g.beginPath();g.arc(Math.sin(i*.3+q+f*TAU/4)*(4.5-i*.12),y,.95*u+.2,0,TAU);g.fill()}g.globalCompositeOperation='source-over';
  let b=g.createLinearGradient(0,-19,0,23);b.addColorStop(0,rgb(mx(c,W,.6)));b.addColorStop(.42,rgb(c));b.addColorStop(1,rgb(mx(c,[255,80,40],.5),0));g.fillStyle=b;P(3.8,-19,-8,24);g.fill();
  b=g.createLinearGradient(0,-17,0,8);b.addColorStop(0,'#fff');b.addColorStop(.65,'#fff');b.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=b;P(1.8,-17,-8,13);g.fill()});
const laserS=(c,f=0)=>spr('la'+c.join()+f,26,60,g=>{const W=[255,255,255],h=g.createLinearGradient(-13,0,13,0);h.addColorStop(0,rgb(c,0));h.addColorStop(.26,rgb(c,.16));h.addColorStop(.36,rgb(c,.5));h.addColorStop(.38,rgb(mx(c,W,.5),.95));h.addColorStop(.42,rgb(c,.8));h.addColorStop(.47,'#fff');h.addColorStop(.53,'#fff');h.addColorStop(.58,rgb(c,.8));h.addColorStop(.62,rgb(mx(c,W,.5),.95));h.addColorStop(.64,rgb(c,.5));h.addColorStop(.74,rgb(c,.16));h.addColorStop(1,rgb(c,0));g.fillStyle=h;g.fillRect(-13,-30,26,60);
  g.globalCompositeOperation='lighter';for(const q of[0,Math.PI]){g.beginPath();for(let y=-30;y<=30;y+=1.5){const x=Math.sin(y*.17+q+f*TAU/4)*4.2;y>-30?g.lineTo(x,y):g.moveTo(x,y)}g.lineWidth=2.6;g.strokeStyle=rgb(c,.4);g.stroke();g.lineWidth=1;g.strokeStyle=rgb(mx(c,W,.7),.95);g.stroke()}
  g.globalCompositeOperation='destination-in';const v=g.createLinearGradient(0,-30,0,30);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(.16,'#000');v.addColorStop(.72,'#000');v.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=v;g.fillRect(-13,-30,26,60)});
const missS=()=>spr('mi',20,30,g=>{g.lineJoin='round';const f=(p,s,l)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(l){g.lineWidth=1.8;g.strokeStyle='#221006';g.stroke()}g.fillStyle=s;g.fill()};
  f([[-2,2],[-7.4,8],[-7,11],[-2,8.6]],'#ff9a4a',1);f([[2,2],[7.4,8],[7,11],[2,8.6]],'#c2500e',1);f([[-2.2,-4],[-4.6,-1.4],[-2.2,-1]],'#ff9a4a',1);f([[2.2,-4],[4.6,-1.4],[2.2,-1]],'#c2500e',1);
  const B=()=>{g.beginPath();g.moveTo(0,-13);g.quadraticCurveTo(2.8,-8.6,2.8,-4.6);g.lineTo(2.8,8);g.lineTo(-2.8,8);g.lineTo(-2.8,-4.6);g.quadraticCurveTo(-2.8,-8.6,0,-13);g.closePath()};B();g.lineWidth=1.8;g.strokeStyle='#221006';g.stroke();const b=g.createLinearGradient(-2.8,0,2.8,0);b.addColorStop(0,'#d8dce4');b.addColorStop(.3,'#ffffff');b.addColorStop(.62,'#ffe6c4');b.addColorStop(1,'#8a6240');g.fillStyle=b;g.fill();
  g.save();B();g.clip();const n=g.createLinearGradient(-2.8,0,2.8,0);n.addColorStop(0,'#ff8a4a');n.addColorStop(.35,'#ffb07a');n.addColorStop(1,'#b8300c');g.fillStyle=n;g.fillRect(-3,-14,6,7.4);g.fillStyle='#3a2a20';g.fillRect(-3,-6.6,6,.8);g.fillStyle='#ffd166';g.fillRect(-3,-1.4,6,1.8);g.fillStyle='rgba(50,34,24,.75)';g.fillRect(-3,3.4,6,.7);g.fillRect(-3,6.6,6,1.6);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(-1.5,-10,.9,16);g.restore();f([[0,1.6],[.8,10.6],[0,11.6],[-.8,10.6]],'#ffc48a')});
function fxShots(){const wc=WCA[wt],fr=Math.floor(t/3)&3,B=boltS(wc,fr),La=laserS(WCA[1],fr);
  for(const b of bl){if(b.CB){cx.save();cx.globalCompositeOperation='lighter';cbD(b);cx.restore();continue}
    if(b.L){sprD(La,b.x,b.y)}
    else if(b.M){if(b.tr){const T=b.tr,n=T.length;cx.save();cx.lineCap='round';cx.globalCompositeOperation='lighter';for(let i=2;i<n;i+=2){const a=i/n;cx.strokeStyle=`rgba(255,${120+100*a|0},${60+110*a|0},${a*a*.55})`;cx.lineWidth=1+a*3.4;cx.beginPath();cx.moveTo(T[i-2],T[i-1]);cx.lineTo(T[i],T[i+1]);cx.stroke()}cx.restore()}
      cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx)+Math.PI/2);glow(0,9,8,[255,170,80],.9);sprD(missS(),0,0);cx.restore()}
    else if(b.vx){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vx,11));sprD(B,0,2);cx.restore()}else sprD(B,b.x,b.y+2)}}

// ---- enemy bullets: glossy orbs with a clear dark edge ----
const orbS=(k,c,r,dk)=>spr('eo'+k,r*5,r*5,g=>{const G=g.createRadialGradient(0,0,r*.6,0,0,r*2.4);G.addColorStop(0,rgb(c,.55));G.addColorStop(1,rgb(c,0));g.fillStyle=G;g.fillRect(-r*2.5,-r*2.5,r*5,r*5);
  g.fillStyle=dk||rgb(mx(c,[10,0,20],.82));g.beginPath();g.arc(0,0,r*1.14,0,TAU);g.fill();const b=g.createRadialGradient(-r*.3,-r*.35,0,0,0,r);b.addColorStop(0,rgb(mx(c,[255,255,255],.55)));b.addColorStop(.55,rgb(c));b.addColorStop(1,rgb(mx(c,[30,0,40],.3)));g.fillStyle=b;g.beginPath();g.arc(0,0,r,0,TAU);g.fill();
  g.lineWidth=r*.17;g.strokeStyle='rgba(255,255,255,.95)';g.beginPath();g.arc(0,0,r*.93,0,TAU);g.stroke();const w=g.createRadialGradient(0,0,0,0,0,r*.55);w.addColorStop(0,'#fff');w.addColorStop(.6,'rgba(255,255,255,.95)');w.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=w;g.beginPath();g.arc(0,0,r*.55,0,TAU);g.fill()});
const diaS=(k,c)=>spr('ed'+k,26,26,g=>{const G=g.createRadialGradient(0,0,2,0,0,12);G.addColorStop(0,rgb(c,.6));G.addColorStop(1,rgb(c,0));g.fillStyle=G;g.fillRect(-13,-13,26,26);const P=s=>{g.beginPath();g.moveTo(0,-6.6*s);g.lineTo(4.8*s,0);g.lineTo(0,6.6*s);g.lineTo(-4.8*s,0);g.closePath()};g.lineJoin='round';P(1);g.lineWidth=2.6;g.strokeStyle=rgb(mx(c,[10,0,20],.82));g.stroke();g.fillStyle=rgb(c);g.fill();g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.moveTo(0,-6.2);g.lineTo(4.5,0);g.lineTo(0,0);g.closePath();g.fill();g.fillStyle='rgba(0,0,20,.2)';g.beginPath();g.moveTo(0,6.2);g.lineTo(-4.5,0);g.lineTo(0,0);g.closePath();g.fill();P(1);g.lineWidth=1;g.strokeStyle='#fff';g.stroke();P(.36);g.fillStyle='#fff';g.fill()});
function fxEB(){ebBack();const bp=1+Math.sin(t/4)*.07;for(const q of eb){
    if(q.ty==1){cx.save();cx.translate(q.x,q.y);cx.rotate(Math.atan2(q.vy,q.vx));glow(0,0,14,[255,46,78],.7);cx.lineJoin='round';poly([[11,0],[0,3.8],[-11,0],[0,-3.8]]);cx.lineWidth=2.8;cx.strokeStyle='#2a0410';cx.stroke();cx.fillStyle='#ff2e4e';cx.fill();cx.lineWidth=1;cx.strokeStyle='#fff';cx.stroke();cx.fillStyle='#fff';poly([[7,0],[0,1.4],[-7,0],[0,-1.4]]);cx.fill();cx.restore()}
    else if(q.ty==2)sprD(orbS('2'+q.c.map(v=>v>>4).join(),q.c,5.8),q.x,q.y,bp);
    else if(q.ty==5)sprD(orbS('5',[110,240,90],5),q.x,q.y,bp);
    else if(q.ty>=6)ebD(q,bp);
    else if(q.ty>=3){const k=q.ty==3?0:1;cx.save();cx.translate(q.x,q.y);cx.rotate(t/6);sprD(diaS(k,[[255,196,70],[120,205,255]][k]),0,0);cx.restore()}
    else sprD(orbS('0',[255,40,126],4.8),q.x,q.y,bp)}}

// ---- presence behind bosses ----
const rayS=c=>spr('ry'+c.join(),120,120,g=>{const r=gRng(31);g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){g.save();g.rotate(i/22*TAU+r()*.2);const L=34+r()*26,w=1.5+r()*5,q=g.createLinearGradient(8,0,L,0);q.addColorStop(0,rgb(c,.5));q.addColorStop(1,rgb(c,0));g.fillStyle=q;g.beginPath();g.moveTo(6,0);g.lineTo(L,-w);g.lineTo(L,w);g.fill();g.restore()}});
const shdS=()=>spr('shd',64,64,g=>{const r=g.createRadialGradient(0,0,0,0,0,32);r.addColorStop(0,'rgba(2,2,14,.75)');r.addColorStop(.55,'rgba(2,2,14,.42)');r.addColorStop(1,'rgba(2,2,14,0)');g.fillStyle=r;g.fillRect(-32,-32,64,64)});
function fxAura(){if(LQ||SIL)return;for(const f of fo){const b=f.k=='b';if(!b&&f.k!='z'||f.gh)continue;const gnd=thB>=22&&thB<27,c=(b?BCOL[f.bt]:MC[f.st])||[150,220,255],r=f.r;
    sprD(shdS(),f.x+(gnd?14:0),f.y+(gnd?18:6),r*(gnd?.062:.085));
    if(!gnd&&hq()){const s=rayS(c.map(v=>v&248));cx.save();cx.globalCompositeOperation='lighter';cx.translate(f.x,f.y);cx.globalAlpha=b?.3:.17;cx.rotate(t/260);sprD(s,0,0,r/21);cx.rotate(-t/110);cx.globalAlpha*=.6;sprD(s,0,0,r/26);cx.restore()}}}

// ---- bloom: bright parts of the frame bleed light (drawn before enemy bullets so they stay crisp) ----
const BLM=[];
function fxBloom(){if(!hq()||SIL)return;const w=cv.width,h=cv.height;if(!w||cx.canvas!=cv)return;
  [4,8,16,32].forEach((d,i)=>{const a=Math.max(2,Math.round(w/d)),b=Math.max(2,Math.round(h/d));let q=BLM[i];if(!q||q.width!=a||q.height!=b){q=BLM[i]=mkC(a,b);q.g=q.getContext('2d')}q.g.globalAlpha=1;q.g.globalCompositeOperation='copy';q.g.drawImage(i?BLM[i-1]:cv,0,0,a,b);if(!i){q.g.globalCompositeOperation='multiply';q.g.drawImage(q,0,0);q.g.drawImage(q,0,0)}});
  // merge the blurred levels upward while they are tiny, then add them to the frame in one pass
  for(let i=3;i>1;i--){const q=BLM[i-1],g=q.g,m=BLM[i],px=q.width/m.width*.5;g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(m,-px,-px*.6,q.width,q.height);g.drawImage(m,px,px*.6,q.width,q.height)}
  const k={26:.4,22:.75,23:.75,24:.7,25:.8}[thB]||(thB>=7&&thB<14?.55:1);cx.save();cx.setTransform(1,0,0,1,0,0);cx.globalCompositeOperation='lighter';cx.globalAlpha=.28*k;cx.drawImage(BLM[1],0,0,w,h);cx.restore()}

// ---- sea of clouds / stratosphere: noise-lit chunks (seamless along the scroll) ----
function gNoise(ci,fn){const q=2,w=(W+24)/q,h=GCH/q+2,im=new ImageData(w,h),D8=im.data,top=(ci+1)*GCH,o=[0,0,0];for(let y=0;y<h;y++)for(let x=0;x<w;x++){fn((x+.5)*q-12,top-(y-.5)*q,o);const k=(y*w+x)*4;D8[k]=o[0];D8[k+1]=o[1];D8[k+2]=o[2];D8[k+3]=255}
  const c=mkC(w,h);c.getContext('2d').putImageData(im,0,0);cx.imageSmoothingQuality='high';cx.drawImage(c,-12,-q,W+24,h*q)}
const PXW=64,PYW=4096;
function mix3(o,a,b,k){for(let i=0;i<3;i++)o[i]=a[i]+(b[i]-a[i])*k}
function nbl(x,y,s,o){let r=0,am=.5,n=0,px=PXW,py=PYW;for(let i=0;i<o;i++){r+=am*Math.abs(2*nv(x,y,px,py,s+i*37)-1);n+=am;am*=.52;x*=2;y*=2;px*=2;py*=2}return r/n}
GGEN[4]=function(ci,r){const a=[],b=[],c=[],PK=[];for(const d of[-1,0,1]){const q=gRng((ci+d)*331+17);if(q()<.62)PK.push([40+q()*(W-80),(ci+d+.15+q()*.7)*GCH,34+q()*22])}
  const hgt=(x,wy,k)=>{const dx=x-k[0],dy=(wy-k[1])*1.15,r=Math.hypot(dx,dy)/k[2];if(r>1.25)return-1;const n=1-Math.abs(2*nf(x/26+9,wy/26,PXW,PYW,91,3)-1);return 1-r+(n-.62)*.75*Math.min(1,r*2.2)};
  const den=(x,wy,o)=>{const X=x/82+9,Y=wy/82,w=nf(X,Y,PXW,PYW,3,2),ux=X+w*.7,uy=Y+w*.55;return nf(ux*.8,uy*.8,PXW,PYW,21,3)*.62+nbl(ux*1.5,uy*1.5,33,o)*.62};
  gNoise(ci,(x,wy,o)=>{const d=den(x,wy,5),d2=den(x-7,wy+10,4),lit=cl((d-d2)*2.7+.46+(d-.55)*.7,0,1),cv2=sm(.42,.55,d);
    const g=nf(x/40+9,wy/40,PXW,PYW,40,4);mix3(a,[28,54,84],[60,92,100],sm(.35,.65,g));mix3(b,[86,102,150],[226,232,244],lit);const sh=sm(.34,.46,d)*(1-cv2)*.4;for(let i=0;i<3;i++)a[i]*=1-sh;mix3(o,a,b,cv2*.97);
    for(const k of PK){const h=hgt(x,wy,k);if(h<=.06)continue;const e=1.6,l=cl(.5+(h-hgt(x-e,wy+e*1.3,k))*5.4,.06,1),sn=sm(.42,.56,h+(g-.5)*.35);mix3(c,[54,56,72],[158,160,174],l);mix3(b,[140,164,208],[248,251,255],l);mix3(c,c,b,sn);const v=sm(.06,.24,h+(d-.55)*.5);mix3(o,o,c,v)}});
  for(let i=0;i<3;i++)gIt({k:'s',x:r()*W,y:r()*GCH,p:r()*99,per:40+r()*30})};
GGEN[5]=GGEN[6]=function(ci){const a=[],b=[],CY=[];for(const d of[-1,0,1,2]){const q=gRng((ci+d)*877+5);if(q()<.4)CY.push([50+q()*(W-100),(ci+d+.2+q()*.6)*GCH,34+q()*26])}
  gNoise(ci,(x,wy,o)=>{let sw=0,X0=x,Y0=wy;for(const[cx2,cy,R1]of CY){const dx=X0-cx2,dy=Y0-cy,r2=(dx*dx+dy*dy)/(R1*R1);if(r2<9){const e=Math.exp(-r2*.75),an=e*4.6,c=Math.cos(an),s=Math.sin(an);X0=cx2+dx*c-dy*s;Y0=cy+dx*s+dy*c;sw=Math.max(sw,e*(1-Math.exp(-r2*60)))}}
    const L=nf(x/120+9,wy/120,PXW,PYW,61,5),t2=nf(x/40+9,wy/40,PXW,PYW,66,3),ld=sm(.53,.57,L);mix3(a,[8,30,68],[18,66,112],sm(.3,.56,L));if(ld>0){mix3(b,[36,72,48],[124,108,72],sm(.35,.7,t2));const e=.75+(L-.5)*1.6;mix3(o,a,[b[0]*e,b[1]*e,b[2]*e],ld);a[0]=o[0];a[1]=o[1];a[2]=o[2]}
    const wx=nf(X0/90+9,Y0/90,PXW,PYW,71,3),c1=nf(X0/52+9+wx*2.2,Y0/30+wx*2.2,PXW,PYW,75,5),c2=nf(X0/52+8.93+wx*2.2,Y0/30+.12+wx*2.2,PXW,PYW,75,4),cd=cl(sm(.52,.78,c1)*.8+sw*sm(.3,.6,c1)*.85,0,.9),li=cl(.72+(c1-c2)*3,.45,1);
    mix3(o,a,[206*li,220*li,240*li],cd);const hz=.12;o[0]=o[0]*(1-hz)+30*hz;o[1]=o[1]*(1-hz)+70*hz;o[2]=o[2]*(1-hz)+140*hz})};

// ---- player ships ----
{const d0=shipD;shipD=function(){const h=ship.hi,n=h?h.length:0,v=n>7?(ship.x-h[n-8])/3:0;ROLL+=(cl(v*.16,-1,1)-ROLL)*.2;SHR=1;try{d0()}finally{SHR=0}}}
var SHR=0;
const TRM=['#ffd9b0','#c4f4ff','#c8ffd4','#fff0b8'];
shipArt=function(ty,wc,plv){
  const A=SHA[ty],tr=TRM[ty],ro=SHR?ROLL:0;cx.save();
  if(ty==3){const hu=(t*4)%360;cx.save();cx.globalCompositeOperation='lighter';const g=cx.createRadialGradient(0,2,8,0,2,32);g.addColorStop(0,`hsla(${hu},100%,70%,0)`);g.addColorStop(1,`hsla(${hu},100%,70%,.36)`);cx.fillStyle=g;cx.beginPath();cx.arc(0,2,32,0,TAU);cx.fill();cx.rotate(t/40);cx.strokeStyle=`hsla(${(hu+120)%360},100%,75%,.7)`;cx.lineWidth=1.5;for(let i=0;i<3;i++){cx.beginPath();cx.arc(0,2,30,i*TAU/3,i*TAU/3+1.2);cx.stroke()}cx.restore()}
  if(ro)cx.transform(1-.2*Math.abs(ro),ro*.07,ro*.05,1,0,0);
  for(const q of A.en){const s=ty==0&&q==0;flame(q,13,s?2.6:3.6,s?13:19,A.fc,1);cx.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<2;i++){const y=18+i*5+Math.sin(t*.9+i)*.6;cx.beginPath();cx.ellipse(q,y,(s?1.1:1.6)-i*.4,1.1,0,0,TAU);cx.fill()}}
  if(plv>=4){cx.save();cx.rotate(t/30);cx.setLineDash([5,7]);cx.strokeStyle=rgb(wc,.55);cx.lineWidth=1.6;cx.beginPath();cx.arc(0,2,29,0,TAU);cx.stroke();cx.restore()}
  for(const s of[-1,1]){cx.save();cx.scale(s,1);const w=A.w,[px,py]=ctr(w);
    if(plv>=3){cx.fillStyle='#d8dce6';poly([[w[1][0]-7,w[1][1]-2],[w[1][0]-5.6,w[1][1]-6],[w[1][0]-4.2,w[1][1]-2],[w[1][0]-4.2,w[1][1]+7],[w[1][0]-7,w[1][1]+7]]);cx.fill();cx.lineWidth=.8;cx.strokeStyle='#14101c';cx.stroke();cx.fillStyle='#ff5d4a';cx.fillRect(w[1][0]-7,w[1][1]-1,2.8,1.4)}
    hull(w,A.wc[0],A.wc[1],tr,0,20);
    const I=w.map(([x,y])=>[px+(x-px)*.58,py+(y-py)*.58]);poly(I);const g=cx.createLinearGradient(0,py-9,0,py+9);g.addColorStop(0,'rgba(255,255,255,.34)');g.addColorStop(.5,'rgba(255,255,255,.04)');g.addColorStop(1,'rgba(0,0,20,.36)');cx.fillStyle=g;cx.fill();cx.lineWidth=.7;cx.strokeStyle='rgba(8,5,20,.6)';cx.stroke();
    cx.strokeStyle='rgba(8,5,20,.55)';cx.lineWidth=.7;cx.beginPath();cx.moveTo(w[0][0]+2,w[0][1]+4);cx.lineTo(w[3][0],w[3][1]-2);cx.moveTo(w[1][0]-1,w[1][1]+2);cx.lineTo(w[4][0]+3,w[4][1]-1);cx.stroke();
    cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle=rgb(wc,.35);cx.lineWidth=3.4;cx.beginPath();cx.moveTo(w[0][0]+3,w[0][1]+8);cx.lineTo(w[2][0]-4,w[2][1]-5);cx.stroke();cx.restore();cx.strokeStyle=rgb(wc);cx.lineWidth=1.2;cx.beginPath();cx.moveTo(w[0][0]+3,w[0][1]+8);cx.lineTo(w[2][0]-4,w[2][1]-5);cx.stroke();
    if(ty==0||ty==3){hull([[10,-13],[12.5,-15],[15,-13],[15,6],[13.5,9],[10,7]],ty==3?'#fff1c0':'#8a90a4',ty==3?'#6a4a08':'#1c1f2c','#dfe4f0',0,11);cx.fillStyle='#0c0a14';cx.fillRect(11.4,-18,2.3,5);cx.fillStyle=rgb(wc);cx.fillRect(11.4,-18,2.3,1.6);cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(10.4,-7,4.2,1);cx.fillRect(10.4,-3,4.2,1)}
    if(plv>=2){const gx=w[1][0]-2;cx.fillStyle='#11162a';rrp(gx-2,w[1][1]-8,4,13,1);cx.fill();cx.lineWidth=.7;cx.strokeStyle='rgba(220,230,255,.6)';cx.stroke();cx.fillStyle=rgb(wc);cx.fillRect(gx-1,w[1][1]-11,2,4)}
    if(ty==2||ty==3){glow(w[2][0]-2,w[2][1]-2,9,A.fc,.8);cx.fillStyle='#effff4';cx.beginPath();cx.arc(w[2][0]-2,w[2][1]-2,2.2,0,TAU);cx.fill()}
    else{const on=Math.floor(t/12)%2,c=s<0?[255,80,100]:[90,255,160];if(on)glow(w[2][0]-1,w[2][1]-1,7,c,.8);cx.fillStyle=on?'#fff':rgb(c);cx.beginPath();cx.arc(w[2][0]-1.2,w[2][1]-1.4,1.3,0,TAU);cx.fill()}
    cx.restore()}
  for(const q of A.en){cx.fillStyle='#14111c';rrp(q-3.4,8.5,6.8,5,1.4);cx.fill();cx.lineWidth=.8;cx.strokeStyle='rgba(220,226,240,.65)';cx.stroke();cx.fillStyle=rgb(mx(A.fc,[255,255,255],.5));cx.fillRect(q-2.2,12,4.4,1.4)}
  hull(sym(A.b),A.bc[0],A.bc[1],tr,0,24);
  {const y0=A.b[0][1],bw=A.b[2][0];cx.fillStyle='rgba(255,255,255,.42)';poly([[-.9,y0+4],[0,y0+1],[-.2,12],[-1.6,12]]);cx.fill();cx.strokeStyle='rgba(8,5,20,.5)';cx.lineWidth=.7;cx.beginPath();for(const y of[3,9]){cx.moveTo(-bw+1,y);cx.lineTo(bw-1,y)}for(const s of[-1,1]){cx.moveTo(s*bw*.5,3);cx.lineTo(s*bw*.62,12)}cx.stroke();
    cx.fillStyle=A.wc[1];poly([[0,y0+1.5],[1.7,y0+6],[-1.7,y0+6]]);cx.fill()}
  const cy2=ty==1?-9:-6,cw=ty==2?4.2:3.5;cx.beginPath();cx.ellipse(0,cy2,cw+1,8,0,0,TAU);cx.fillStyle='#0c0a16';cx.fill();
  const cg=cx.createLinearGradient(-cw,cy2-7,cw,cy2+7);cg.addColorStop(0,'#fff');cg.addColorStop(.28,A.cp[0]);cg.addColorStop(.62,A.cp[1]);cg.addColorStop(1,rgb(mx(hexC(A.cp[1])||[20,20,60],[0,0,20],.6)));cx.fillStyle=cg;cx.beginPath();cx.ellipse(0,cy2,cw,7,0,0,TAU);cx.fill();
  cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(-cw*.38,cy2-2.6,cw*.22,2.6,.18,0,TAU);cx.fill();cx.strokeStyle='rgba(8,5,20,.55)';cx.lineWidth=.8;cx.beginPath();cx.moveTo(-cw,cy2+1);cx.quadraticCurveTo(0,cy2+2.6,cw,cy2+1);cx.stroke();
  glow(0,9,6,wc,.7);cx.fillStyle=rgb(mx(wc,[255,255,255],.4));cx.fillRect(-1,6,2,6);cx.restore()};

// ---- boss gauge ----
function hpBar(x0,y0,w,p,gh){const h=8,P=(a,b,g)=>poly([[a+g,y0-g],[b+g*.4,y0-g],[b-4-g*.4,y0+h+g],[a-4-g*.4,y0+h+g]].map(([x,y])=>[x+4*(1-0),y]));
  const box2=(a,b,e)=>poly([[a+4-e,y0-e],[b+4+e,y0-e],[b+e,y0+h+e],[a-e,y0+h+e]]);box2(x0,x0+w,3);cx.fillStyle='rgba(4,6,24,.82)';cx.fill();cx.lineWidth=1;cx.strokeStyle='rgba(255,170,186,.75)';cx.stroke();
  if(gh>p){box2(x0,x0+w*gh,0);cx.fillStyle='rgba(255,255,255,.85)';cx.fill()}
  if(p>0){box2(x0,x0+w*p,0);const g=cx.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'#ff1f56');g.addColorStop(.55,'#ff6a4a');g.addColorStop(1,'#ffc45c');cx.fillStyle=g;cx.fill();cx.save();cx.clip();const v=cx.createLinearGradient(0,y0,0,y0+h);v.addColorStop(0,'rgba(255,255,255,.62)');v.addColorStop(.42,'rgba(255,255,255,.1)');v.addColorStop(.5,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(60,0,20,.42)');cx.fillStyle=v;cx.fillRect(x0-4,y0,w+12,h);
    cx.strokeStyle='rgba(40,0,16,.3)';cx.lineWidth=1;cx.beginPath();for(let x=x0+8;x<x0+w;x+=8){cx.moveTo(x+4,y0);cx.lineTo(x,y0+h)}cx.stroke();const s=((t*2.2)%(w+160))-60;const q=cx.createLinearGradient(x0+s-20,0,x0+s+20,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=q;cx.fillRect(x0+s-20,y0,40,h);cx.restore();glow(x0+w*p+2,y0+h/2,11,[255,180,120],.75)}
  cx.fillStyle='rgba(255,240,244,.9)';for(const q of[1/3,2/3]){const x=x0+w*q;poly([[x+5,y0-3],[x+7,y0-3],[x+1,y0+h+3],[x-1,y0+h+3]]);cx.fill()}}

// ---- automatic quality: first drop bloom and rays, only then the resolution ----
{const a0=autoQ;autoQ=function(raw){if(LQ||FXL)return a0(raw);if(st!='play'||!(raw>0)||raw>120)return;fqA+=(raw-fqA)*.05;if(fqA>21.5){lqT+=raw;if(lqT>1800){FXL=1;lqT=0;fqA=16.7}}else lqT=Math.max(0,lqT-raw)}}
// restart the background worker with the new jobs
NJ.length=0;NJ.push({i:0,fb:0});for(let i=0;i<Math.min(22,TH.length);i++)NJ.push(nebJob(i));nebPrio();
