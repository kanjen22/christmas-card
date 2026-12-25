/* ============ pixel helpers ============ */
const $=i=>document.getElementById(i), W=320,H=200,S=4,PI=Math.PI;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:false});g.imageSmoothingEnabled=false;return[c,g]};
const T=$('cv').getContext('2d');T.imageSmoothingEnabled=false;
const [buf,B]=mk(W,H);
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const hash=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, seg=(t,a,b)=>cl((t-a)/(b-a)), ease=p=>p*p*(3-2*p), mix=(a,b,p)=>a+(b-a)*p;
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function dither(g,x,y,w,h,cols){const n=cols.length-1;for(let j=0;j<h;j++){const f=j/h*n,i=Math.floor(f),r=f-i;R(g,x,y+j,w,1,cols[i]);g.fillStyle=cols[i+1];for(let k=0;k<w;k++)if(BAY[(j&3)*4+(k&3)]/16<r-.03)g.fillRect(x+k,y+j,1,1)}}
function disc(g,cx,cy,r,c){g.fillStyle=c;for(let y=-r;y<=r;y++){const w=Math.floor(Math.sqrt(r*r-y*y+r*.6));g.fillRect(Math.round(cx)-w,Math.round(cy)+y,w*2+1,1)}}
function line(g,x0,y0,x1,y1,w,c){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(g,mix(x0,x1,i/n)-w/2,mix(y0,y1,i/n)-w/2,w,w,c)}
function glow(g,x,y,r,c,a){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;for(const k of[1,.72,.45])disc(g,x,y,Math.round(r*k),c);g.restore()}
function sprite(rows,pal){const w=Math.max(...rows.map(r=>r.length)),[c,g]=mk(w,rows.length);rows.forEach((r,y)=>[...r].forEach((k,x)=>pal[k]&&R(g,x,y,1,1,pal[k])));return c}
function outline(src,col){const[c,g]=mk(src.width,src.height);g.drawImage(src,0,0);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);return c}

