/* ============ map ============ */
let wm,um,pm,M;
const load=s=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{const[c,g]=mk(i.width,i.height);g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height).data,o=new Uint8Array(i.width*i.height);for(let k=0;k<o.length;k++)o[k]=d[k*4]>200?2:d[k*4]>60?1:0;r({w:i.width,h:i.height,d:o})};i.onerror=j;i.src=s});
function albers(lat,lon){const r=PI/180,n=(Math.sin(29.5*r)+Math.sin(45.5*r))/2,C=Math.cos(29.5*r)**2+2*n*Math.sin(29.5*r),raw=(x,y)=>{const q=Math.sqrt(C-2*n*Math.sin(y))/n;return[q*Math.sin(x*n),-q*Math.cos(x*n)]},p=raw((lon+96)*r,lat*r),o=raw(-.6*r,38.7*r);return[2*(487.5+1300*(p[0]-o[0])),2*(305-1300*(p[1]-o[1]))]}
const miniNeedle=sprite(['.....r.....','.....g.....','.....g.....','...ggggg...','.ggggggggg.','.gyyyyyyyg.','..gggggggg.','....g.g....','....g.g....','....g.g....','....ggg....','....ggg....','....g.g....','....g.g....','...g...g...','...g...g...','...g...g...','..gg...gg..'],{r:'#d8433b',g:'#3f6488',y:'#ffc14a'});
// Puget Sound raster: 1000 px per degree of latitude, top left at 48.10, -123.05
const puget=(la,lo)=>[(lo+123.05)*1000*Math.cos(47.6*PI/180),(48.1-la)*1000];
function buildMap(c=city(),HOME=origin(),view){const unk=c[4]=='?'||HOME[4]=='?',inUS=q=>/[ul]/.test(q[4]),loc=!unk&&c[4].includes('l')&&HOME[4].includes('l'),us=!unk&&!loc&&inUS(c)&&inUS(HOME);let a,b,vx,vy,vw,src=loc?pm:us?um:wm;
 if(loc){a=puget(HOME[1],HOME[2]);b=puget(c[1],c[2]);vw=Math.min(1005,Math.max(470,Math.abs(a[0]-b[0])*2,Math.abs(a[1]-b[1])*2.15));vx=cl((a[0]+b[0])/2-vw/2-vw*.04,0,1010-vw);vy=cl((a[1]+b[1])/2-vw/3.2,0,1049-vw/1.6)}else
 if(us){a=albers(HOME[1],HOME[2]);b=albers(c[1],c[2]);const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<420){vw=Math.max(330,d*2.4);vx=(a[0]+b[0])/2-vw/2;vy=(a[1]+b[1])/2-vw/3.2;vx=Math.max(vx,-40);vy=Math.max(vy,-60)}else{vw=2040;vx=-45;vy=-55}}
 else{const p=(la,lo)=>[(lo+180)*4,(90-la)*4];a=p(HOME[1],HOME[2]);b=p(c[1],c[2]);if(b[0]-a[0]>720)b[0]-=1440;if(a[0]-b[0]>720)b[0]+=1440;vw=Math.max(260,Math.abs(a[0]-b[0])*1.4,Math.abs(a[1]-b[1])*2.6);vw=Math.min(vw,1100);vx=(a[0]+b[0])/2-vw/2;vy=cl((a[1]+b[1])/2-vw/3.2-vw*.03,10,Math.max(10,640-vw/1.6))}
 if(view)[vx,vy,vw]=view;
 const k=vw/W,land=new Uint8Array(W*H);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let L=0,E=0,n=0;const st=Math.max(1,Math.floor(k/3));for(let j=0;j<Math.max(1,k);j+=st)for(let i=0;i<Math.max(1,k);i+=st){let X=Math.floor(vx+x*k+i),Y=Math.floor(vy+y*k+j);if(!us&&!loc)X=((X%1440)+1440)%1440;n++;if(X<0||Y<0||X>=src.w||Y>=src.h||view&&X<640&&Y>925)continue;const v=src.d[Y*src.w+X];if(v)L++;if(v==1)E++}land[y*W+x]=L/n>=.5?(E/n>.17?2:1):0}
 const[mc,g]=mk(W,H);dither(g,0,0,W,H,['#17466f','#1f5f8b','#23709b']);const at=(x,y)=>land[cl(y,0,H-1)*W+cl(x,0,W-1)];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=at(x,y);if(v){R(g,x,y,1,1,v==2?'#9cc0bd':!at(x-1,y)||!at(x,y-1)?'#ffffff':hash(x*3.1+y*17.7)>.93?'#cfe3dc':'#e6f1ea');if(!at(x,y+1)){R(g,x,y+1,1,2,'#7fa7b0');R(g,x,y+3,1,1,'#123a5e')}}else if(at(x+1,y)||at(x-1,y)||at(x,y-1))R(g,x,y,1,1,'#3f93b8')}
 const pa=[(a[0]-vx)/k,(a[1]-vy)/k],pb=[(b[0]-vx)/k,(b[1]-vy)/k];
 for(let i=0;i<900;i++){const x=Math.floor(hash(i)*W),y=Math.floor(hash(i+400)*H);let ok=1;for(const[q,r]of[[-5,0],[5,0],[0,-7],[0,2],[-4,-5],[4,-5]])if(at(x+q,y+r)!=1)ok=0;if(!ok||Math.hypot(x-pa[0],y-pa[1])<14||Math.hypot(x-pb[0],y-pb[1])<14)continue;if(hash(i+800)>(us?.42:.3))continue;
  const mt=loc?(vx+x*k>760&&hash(i+50)>.4):us&&vw>1500?(x>50&&x<128?hash(i+50)>.3:x>228&&hash(i+50)>.8):hash(i+50)>.6;
  if(mt){for(let j=0;j<8;j++)R(g,x-j,y-7+j,j*2+1,1,'#41637f');for(let j=0;j<7;j++){R(g,x-j,y-6+j,j*2+1,1,j<2?'#ffffff':'#7f9db0');R(g,x+1,y-6+j,j,1,j<2?'#a9c3d2':'#5f7f95')}}else{R(g,x,y-1,1,2,'#6b4130');for(let j=0;j<6;j++){const q=[0,1,1,2,1,3][j];R(g,x-q,y-7+j,q*2+1,1,j%3==2?'#2f8259':'#23694c')}R(g,x,y-7,1,1,'#fff')}
  for(let q=-6;q<7;q++)for(let r=-7;r<2;r++)if(at(x+q,y+r)==1)land[(y+r)*W+x+q]=3}
 const d=Math.hypot(pa[0]-pb[0],pa[1]-pb[1]),near=!unk&&d<46;
 const path=p=>{if(unk)return[pa[0]+p*230,pa[1]-Math.sin(p*2.6)*46];if(near){const an=p*2*PI,sp=Math.sin(an/2);return[mix(pa[0],pb[0],p)+Math.sin(an)*62,mix(pa[1],pb[1],p)-sp*sp*62+Math.sin(an*2)*10]}
  const cx=(pa[0]+pb[0])/2-(loc?d*.2:0),cy=loc?(pa[1]+pb[1])/2:Math.max(us?12:16,Math.min(pa[1],pb[1])-d*.22),q=1-p;return[q*q*pa[0]+2*q*p*cx+p*p*pb[0],q*q*pa[1]+2*q*p*cy+p*p*pb[1]]};
 const r=PI/180,hv=Math.sin((c[1]-HOME[1])*r/2)**2+Math.cos(c[1]*r)*Math.cos(HOME[1]*r)*Math.sin((c[2]-HOME[2])*r/2)**2,km=12742*Math.asin(Math.sqrt(hv));
 const at2=(la,lo)=>{const q=puget(la,lo);return[(q[0]-vx)/k,(q[1]-vy)/k]};if(loc){const q=at2(47.62,-122.355);g.drawImage(miniNeedle,Math.round(q[0])-6,Math.round(q[1])-21)}
 const proj=(la,lo)=>{const q=loc?puget(la,lo):us?albers(la,lo):[(lo+180)*4,(90-la)*4];return[(q[0]-vx)/k,(q[1]-vy)/k]};
 return{proj,mc,pa,pb,path,near,km,unk,us:us||loc||[c,HOME].some(q=>q[0]=='Honolulu, HI')&&[c,HOME].some(inUS),loc,k,get from(){return short(HOME)},at2}}

