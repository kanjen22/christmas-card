/* ============ furniture ============ */
const LC=['#ff5a4f','#ffd166','#5fd3ff','#7dff9a','#ff9ff3'];
function tree(g,cx,base,h,t,lit=1,snow=0){const n=h>70?5:4,mh=h*.36,bh=h*.9;R(g,cx-3,base-h*.12,6,h*.12,'#6b4130');
 const half=y=>{const f=y/bh,ti=Math.min(n-1,Math.floor(f*n)),p=f*n-ti;return mh*(ti*.72+p*1.05+.12)/(n*.72+.45)};
 for(let y=0;y<bh;y++){const p=(y/bh*n)%1,q=half(y)+(hash(y*3)>.5?1:0),Y=base-h+y;R(g,cx-q,Y,q*2,1,p<.22?'#174a3a':'#23694c');R(g,cx-q,Y,q*.7,1,p<.22?'#1d5a44':'#2f8259');for(let i=0;i<q*2;i+=3)if(hash(i*5+y*11)>.72)R(g,cx-q+i,Y,1,1,'#43a06c');if(p>.86){R(g,cx-q,Y,q*2,1,snow?'#eaf4fa':'#174a3a')}if(snow&&p>.74&&p<=.86)for(let i=0;i<q*2;i++)if(hash(i+y*9)>.5)R(g,cx-q+i,Y,1,1,'#cfe3f2')}
 let k=0;for(let r=1;r<=n*2;r++){const y0=bh*r/(n*2+.6),q=half(y0)*.86,m=Math.max(2,Math.floor(q/4.2));for(let i=0;i<=m;i++){k++;const f=i/m*2-1,x=cx+f*q+(hash(k)-.5)*3,y=base-h+y0-f*f*3+3;if(1-y0/bh>lit*1.05)continue;const on=(k+Math.floor(t*1.8))%3;const c=LC[k%5];R(g,x,y,2,2,on?c:'#8c6b4a');if(on==1){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.28;R(g,x-1,y-1,4,4,c);R(g,x-2,y,6,2,c);R(g,x,y-2,2,6,c);g.restore()}}}
 const sy=base-h-2,s=h>90?2:1;if(lit>=1){glow(g,cx,sy,h*.13+Math.sin(t*3)*1.5,'#ffd166',.1)}const sc=lit>=1?'#ffe28a':'#9a7f4e';R(g,cx-s,sy-4*s,2*s,8*s,sc);R(g,cx-4*s,sy-s,8*s,2*s,sc);R(g,cx-2*s,sy-2*s,4*s,4*s,lit>=1?'#fff7d6':sc)}
function gift(g,x,y,w,h,a,b){R(g,x,y-h,w,h,a);R(g,x+w-2,y-h,2,h,'#0003');R(g,x+w/2-1,y-h,3,h,b);R(g,x-1,y-h,w+2,3,b);R(g,x+w/2-4,y-h-3,3,3,b);R(g,x+w/2+2,y-h-3,3,3,b)}
function pet(g,k,x,y,t,walk){if(!['dog','cat','hound'].includes(k))return;const[c,q]=petC;q.clearRect(0,0,48,40);q.save();q.translate(26,34);const dog=k=='dog',a=dog?'#c98a4b':'#8d93a3',b=dog?'#9c6433':'#666c7d',w=walk?Math.sin(walk*14)*2:0,tl=Math.sin(t*(dog?12:3))*2;

 if(k=='hound'){const wh='#fbf6ec',sd='#dccfbb',rd='#a9532d',rs='#7f3a1e',fr='#c98a66',tg=Math.sin(t*9)*2;
  for(const[u,s,c]of[[-6,-1,sd],[7,-1,sd],[-3,1,wh],[10,1,wh]]){R(q,u+w*s,-8,2,8,c);R(q,u+w*s,-5,1,1,fr);R(q,u+w*s+1,-3,1,1,fr)}
  line(q,12,-14,16,-20+tg,2,wh);R(q,15,-22+tg,2,2,rd);
  R(q,-7,-15,20,7,wh);R(q,-7,-9,20,1,sd);R(q,-7,-9,6,2,wh);R(q,2,-15,8,4,rd);R(q,3,-11,5,1,rd);R(q,-4,-11,1,1,fr);R(q,-1,-13,1,1,fr);R(q,11,-11,1,1,fr);
  R(q,-10,-18,6,6,wh);R(q,-10,-12,5,2,'#2f7d8c');
  R(q,-15,-23,10,8,wh);R(q,-20,-19,6,4,wh);R(q,-20,-16,6,1,sd);R(q,-21,-19,2,2,'#1b1420');R(q,-10,-23,5,3,rd);R(q,-13,-20,1,2,'#1b1420');R(q,-17,-18,1,1,fr);R(q,-15,-17,1,1,fr);R(q,-16,-16,1,1,fr);R(q,-14,-22,1,1,fr);
  R(q,-9,-22,5,5,rd);R(q,-9,-17,4,5,rd);R(q,-8,-12,2,1,rd);R(q,-5,-21,1,8,rs)}
 else for(const[u,s]of[[-6,1],[-3,-1],[4,-1],[7,1]])R(q,u+w*s,-5,2,5,b);if(k!='hound'){R(q,-7,-11,16,7,a);R(q,-7,-5,16,1,b)}
 if(k=='hound');else if(dog){line(q,9,-10,12,-14+tl,2,a);R(q,-14,-18,9,8,a);R(q,-17,-14,4,4,'#e8c79a');R(q,-17,-14,2,1,'#1b1420');R(q,-7,-18,3,7,b);R(q,-12,-15,1,2,'#1b1420');R(q,-9,-11,4,2,'#d8433b')}
 else{line(q,9,-10,13,-15,2,a);line(q,13,-15,12+tl*.5,-19,2,a);R(q,-14,-18,9,8,a);R(q,-14,-21,2,3,a);R(q,-8,-21,2,3,a);R(q,-12,-15,1,2,'#7dff9a');R(q,-9,-15,1,2,'#7dff9a');R(q,-12,-12,3,1,'#f3a6a0');R(q,-9,-11,4,2,'#d8433b')}
 q.restore();const ol=outline(c,'#1b1420');for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(ol,Math.round(x)-26+u,Math.round(y)-34+v);g.drawImage(c,Math.round(x)-26,Math.round(y)-34)}
const petC=mk(48,40);
function hobby(g,k){
 if(k=='piano'){R(g,238,104,60,58,'#5b3524');R(g,238,104,60,3,'#8c5a3a');R(g,242,110,52,16,'#4a2b22');R(g,232,130,68,6,'#7a4a30');R(g,234,128,62,4,'#fff');for(let i=0;i<15;i++)if(i%7!=2&&i%7!=6)R(g,237+i*4,128,2,2,'#1b1420');R(g,234,136,4,26,'#4a2b22');R(g,296,136,4,26,'#4a2b22');R(g,257,112,20,12,'#fff3dc');for(let i=0;i<3;i++)R(g,259,115+i*3,16,1,'#5f82a3');R(g,266,113,1,10,'#cfae82');R(g,244,97,3,7,'#ffd166');R(g,286,97,3,7,'#ffd166')}
 if(k=='guitar'){R(g,268,128,34,34,'#2a2230');R(g,271,131,28,22,'#5f5668');for(let i=0;i<6;i++)R(g,271,133+i*4,28,1,'#2a2230');for(let i=0;i<4;i++)R(g,273+i*7,156,3,3,'#ffd166');disc(g,250,148,11,'#c9804a');disc(g,250,133,8,'#c9804a');disc(g,250,148,8,'#e0a060');disc(g,250,142,4,'#4a2b22');R(g,249,92,3,46,'#5b3524');R(g,247,86,7,8,'#4a2b22');R(g,245,152,11,2,'#4a2b22');R(g,250,96,1,56,'#fff3dc');R(g,240,160,22,2,'#1b1420')}
 if(k=='paint'){line(g,246,163,262,92,3,'#8c5a3a');line(g,290,163,274,92,3,'#8c5a3a');R(g,242,140,52,3,'#6b4130');R(g,244,98,48,42,'#fff');dither(g,246,100,44,24,['#5fa8d8','#ffd9b0']);disc(g,278,108,4,'#fff3dc');for(let i=0;i<44;i++)R(g,246+i,124-Math.abs(Math.sin(i*.14)*8),1,14+Math.abs(Math.sin(i*.14)*8),'#2f8259');[['#d8433b',250],['#ffd166',256],['#3f86c9',262]].forEach(([c,x])=>R(g,x,138,4,3,c));R(g,300,150,8,12,'#cfe3f2');R(g,302,142,1,9,'#8c5a3a');R(g,305,140,1,11,'#8c5a3a')}
 if(k=='bike'){for(const x of[248,288])for(let a=0;a<70;a++){const q=a/70*2*PI;R(g,x+Math.cos(q)*14,148+Math.sin(q)*14,2,2,'#2a2230');if(a%10==0)line(g,x,148,x+Math.cos(q)*12,148+Math.sin(q)*12,1,'#a9b7c3')}line(g,248,148,260,126,2,'#d8433b');line(g,260,126,282,126,2,'#d8433b');line(g,282,126,268,148,2,'#d8433b');line(g,268,148,248,148,2,'#d8433b');line(g,268,148,258,120,2,'#d8433b');line(g,288,148,280,116,2,'#d8433b');R(g,252,117,12,3,'#4a2b22');R(g,276,114,9,2,'#4a2b22');disc(g,268,148,3,'#8ba0b3')}
 if(k=='game'){R(g,238,146,64,14,'#7a4a30');R(g,238,146,64,2,'#a8714a');R(g,241,160,4,4,'#4a2b22');R(g,295,160,4,4,'#4a2b22');R(g,242,102,56,40,'#1b1420');dither(g,245,105,50,34,['#1b3a68','#5fa8d8']);R(g,245,130,50,9,'#2f8259');R(g,255,121,8,9,'#ffd166');R(g,275,114,14,3,'#c9804a');R(g,267,142,6,4,'#1b1420');R(g,248,150,16,6,'#cfdbe6');R(g,250,152,5,1,'#d8433b');R(g,274,151,14,6,'#2a2230');R(g,276,153,3,1,'#fff');R(g,284,153,2,2,'#d8433b')}
 if(k=='plants'){for(const[x,h,c]of[[244,44,'#2f8259'],[270,62,'#3f9a6b'],[294,34,'#2f7d5b']]){R(g,x-7,150,15,13,'#c9683f');R(g,x-8,148,17,4,'#e0855a');for(let i=0;i<7;i++){const a=-PI*.5+(i-3)*.36;line(g,x,148,x+Math.cos(a)*h*.42,148+Math.sin(a)*h*(1-Math.abs(i-3)*.13),2,c);disc(g,x+Math.cos(a)*h*.42,148+Math.sin(a)*h*(1-Math.abs(i-3)*.13),3,i%2?c:'#5fb884')}}}}
function snowIn(g,x,y,w,h,t,n,sp=1){for(let i=0;i<n;i++){const v=9+hash(i)*14,X=((hash(i+5)*w+t*(3+hash(i)*5)*sp+Math.sin(t+i)*3)%w+w)%w,Y=(hash(i+9)*h+t*v*sp)%h;const s=hash(i+3)>.75?2:1;R(g,x+X,y+Y,s,s,s>1?'#ffffff':'#d9e8f3')}}
function windowBox(g,x,y,w,h,view,open,t,snow){ // glass area x,y,w,h
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.drawImage(view,x,y);if(snow)snowIn(g,x,y,w,h,t,46);g.restore()}
function windowFrame(g,x,y,w,h,open,t){const F='#f0dfc0',D='#b99a72',mid=Math.round(h/2);
 const lift=Math.round(open*(mid-6)),sy=y+mid-lift; // lower sash slides up
 g.globalAlpha=.13;R(g,x,y,w,mid,'#bfe3f5');R(g,x,sy,w,mid,'#bfe3f5');g.globalAlpha=1;
 g.fillStyle='#ffffff22';for(let i=0;i<18;i++){g.fillRect(x+12+i,y+22-i,6,1)}
 R(g,x+w/2-1,y,2,mid,F);R(g,x,y+mid-2,w,3,D);
 R(g,x,sy,w,3,F);R(g,x,sy+mid-4,w,4,F);R(g,x,sy+mid,w,1,D);R(g,x+w/2-1,sy,2,mid,F);R(g,x,sy,2,mid,F);R(g,x+w-2,sy,2,mid,F);
 R(g,x-5,y-5,w+10,5,F);R(g,x-5,y,5,h,F);R(g,x+w,y,5,h,D);R(g,x-9,y+h,w+18,5,F);R(g,x-9,y+h+5,w+18,2,D);R(g,x-5,y-5,w+10,1,'#fff7e6');
 R(g,x-20,y-12,w+40,3,'#8c5a3a');
 for(const q of[0,1]){for(let j=0;j<h+18;j++){const bl=open*Math.sin(t*4+j*.09)*(j/h)*4,ww=17-(j>h*.55&&j<h*.7?3:0);const X=q?x+w+2-(bl>0?bl:0):x-19+(bl>0?bl:0);R(g,X,y-9+j,ww,1,'#b5383a');for(let i=2;i<ww;i+=5)R(g,X+i,y-9+j,2,1,'#8c2a33')}}}
function garland(g,x,y,w,t){for(let i=0;i<w;i++){const d=Math.sin(((i/w*3)%1)*PI)*6;R(g,x+i,y+d,1,4,i%3?'#2f8259':'#1d5a44');if(i%9==4)R(g,x+i,y+d+2,2,2,(Math.floor(t*2)+i)%2?LC[i%5]:'#8c6b4a')}}
function fire(g,x,b,w,h,t){const q=Math.floor(t*10);for(const[c,s]of[['#d8433b',1],['#ff8a3c',.74],['#ffd166',.46],['#fff3dc',.2]])for(let i=0;i<w;i+=2){const f=1-Math.abs(i/w*2-1),z=(.5+hash(i*3+q)*.5+Math.sin(t*7+i)*.12)*f*h*s;R(g,x+i,b-z,2,z,c)}
 R(g,x-2,b-3,w+4,4,'#5b3524');R(g,x+3,b-6,w-6,3,'#7a4a30')}
let rooms={};
function roomBase(w,wall,stripe,low){const[c,g]=mk(w,H);R(g,0,0,w,150,wall);for(let x=0;x<w;x+=16)R(g,x,0,8,150,stripe);R(g,0,0,w,5,'#e6d3ae');R(g,0,5,w,2,'#a98a60');R(g,0,122,w,28,low);R(g,0,120,w,3,'#e6d3ae');for(let x=0;x<w;x+=22){R(g,x,126,1,20,'#0003');R(g,x+2,127,17,1,'#fff2')}R(g,0,147,w,4,'#e6d3ae');
 for(let r=0,y=151;y<H;r++){const hh=8+r*2;R(g,0,y,w,hh,r%2?'#8a5638':'#945e3d');R(g,0,y,w,1,'#6b4130');for(let x=(r*37)%70;x<w;x+=70)R(g,x,y,1,hh,'#6b4130');for(let i=0;i<w/14;i++)R(g,hash(i+r*40)*w,y+2+hash(i*3+r)*(hh-3),8,1,'#7d4c31');y+=hh}return[c,g]}
function buildBedroom(){const[c,g]=roomBase(450,'#2c5566','#315d6f','#3a6b7a');
 // rug
 for(let y=0;y<26;y++){const q=70*Math.sqrt(1-Math.pow((y-13)/13.5,2));R(g,255-q,166+y,q*2,1,y%6<2?'#fff3dc':'#b5383a')}
 // bed
 R(g,0,92,8,72,'#6b4130');R(g,0,92,8,3,'#8c5a3a');R(g,96,120,7,46,'#6b4130');R(g,96,120,7,3,'#8c5a3a');R(g,4,150,96,12,'#5b3524');R(g,6,128,92,12,'#eaf4fa');R(g,8,118,30,13,'#ffffff');R(g,8,128,30,3,'#cfe3f2');R(g,34,124,64,32,'#b5383a');for(let x=36;x<98;x+=10)R(g,x,124,4,32,'#c94b45');for(let y=130;y<156;y+=9)R(g,34,y,64,2,'#fff3dc');R(g,34,122,64,4,'#fff3dc');
 // wall frames and string lights shelf
 R(g,30,34,44,32,'#8c5a3a');dither(g,33,37,38,26,['#ffb35c','#e0785a','#5f82a3']);for(let y=0;y<14;y++)R(g,52-y,49+y,y*2,1,y<5?'#fff':'#41637f');
 R(g,84,78,22,3,'#8c5a3a');R(g,86,66,4,12,'#5fa8d8');R(g,90,64,4,14,'#ffd166');R(g,94,67,3,11,'#7dc49a');R(g,97,65,5,13,'#d8433b');
 // chimney
 R(g,360,7,84,143,'#8c4a3a');for(let y=7,r=0;y<150;y+=6,r++)for(let x=360-(r%2)*6;x<444;x+=12){const a=Math.max(360,x),b=Math.min(444,x+11);if(b>a)R(g,a,y,b-a,5,hash(x+y*3)>.6?'#a85c47':hash(x+y)>.5?'#9a5340':'#8f4b3b')}
 R(g,376,100,52,50,'#1b1420');R(g,372,96,60,5,'#c9b090');R(g,372,96,5,54,'#c9b090');R(g,427,96,5,54,'#a98f70');R(g,352,82,98,7,'#6b4130');R(g,352,82,98,2,'#9c6d4a');R(g,356,89,90,2,'#4a2b22');R(g,366,150,72,8,'#7b6a62');R(g,366,150,72,2,'#a39086');
 // wreath
 for(let a=0;a<40;a++){const an=a/40*2*PI;R(g,402+Math.cos(an)*13-2,48+Math.sin(an)*13-2,5,5,a%2?'#2f8259':'#1d5a44')}for(let a=0;a<8;a++)R(g,402+Math.cos(a*.785)*13,48+Math.sin(a*.785)*13,2,2,'#ff5a4f');R(g,396,58,5,5,'#d8433b');R(g,403,58,5,5,'#d8433b');R(g,400,59,4,4,'#a52e33');
 rooms.bed=c}
const WX=182,WY=30,WW=92,WH=90;
// airport terminal: a wall of glass over a snowy runway, a departures board and gate seats
const AX=8,AY=20,AW=218,AH=98;
function jet(g,x,y,c){R(g,x+6,y,62,13,'#e9f1f7');R(g,x+2,y+3,4,8,'#e9f1f7');R(g,x,y+5,2,5,'#cfdde8');R(g,x+68,y+2,8,7,'#e9f1f7');R(g,x+6,y+10,62,3,'#a9bfd0');for(let i=0;i<11;i++)R(g,x+16+i*4,y+4,2,2,'#ffd166');R(g,x+4,y+3,5,3,'#24364f');for(let j=0;j<15;j++)R(g,x+66+j*.6,y-j,11-j*.25,1,c);R(g,x+6,y-1,60,1,'#fff');for(let j=0;j<7;j++)R(g,x+30+j*2,y+9+j,17-j,1,'#8ba3bb');R(g,x+28,y+14,11,5,'#5f82a3');R(g,x+28,y+14,2,5,'#24364f');for(const q of[12,42,48])R(g,x+q,y+17,4,4,'#1b1420')}
function buildAirport(){const[c,g]=mk(W,H);R(g,0,0,W,152,'#40566b');R(g,0,0,W,8,'#d9e2ea');R(g,0,8,W,3,'#8ba0b3');for(let x=6;x<W;x+=40)R(g,x,2,24,3,'#fff7d6');
 dither(g,AX,AY,AW,AH,['#0f1f45','#1b3a68','#2f5c86','#5a7fa0']);for(let i=0;i<AW;i++){const y=AY+58-Math.abs(Math.sin(i*.031)*9)-hash(i)*2;R(g,AX+i,y,1,24,'#23405f')}
 R(g,AX+150,AY+22,7,46,'#8ba3bb');R(g,AX+155,AY+22,2,46,'#5f82a3');R(g,AX+143,AY+12,21,11,'#c9d8e6');R(g,AX+145,AY+14,17,6,'#ffd166');R(g,AX+142,AY+10,23,2,'#fff');R(g,AX+153,AY+2,1,8,'#c9d8e6');
 R(g,AX,AY+68,AW,AH-68,'#d9e8f3');R(g,AX,AY+76,AW,12,'#8fa6ba');for(let x=0;x<AW-8;x+=18)R(g,AX+x,AY+81,9,1,'#fff');for(let x=4;x<AW;x+=22)R(g,AX+x,AY+89,2,2,x%44<22?'#5fd3ff':'#ffd166');
 jet(g,AX+74,AY+58,'#2f7d5b');
 for(const x of[AX-4,AX+AW])R(g,x,AY-4,4,AH+8,'#d9e2ea');R(g,AX-4,AY-4,AW+8,4,'#d9e2ea');R(g,AX-6,AY+AH,AW+12,5,'#d9e2ea');R(g,AX-6,AY+AH+5,AW+12,2,'#8ba0b3');
 R(g,0,125,W,27,'#33475a');R(g,0,149,W,3,'#8ba0b3');
 for(let y=152,k=0;y<H;k++){const h=8+k*2;R(g,0,y,W,h,k%2?'#8796a4':'#92a1ae');for(let x=(k%2)*20;x<W;x+=40)R(g,x,y,1,h,'#76869a');R(g,0,y,W,1,'#a9b7c3');y+=h}
 R(g,236,16,78,52,'#0c1524');R(g,234,14,82,2,'#8ba0b3');R(g,234,68,82,2,'#8ba0b3');R(g,272,8,2,6,'#8ba0b3');for(let i=0;i<4;i++){R(g,241,32+i*9,12,3,'#ffd166');R(g,256,32+i*9,9+hash(i)*5,3,'#cfe3f2')}
 for(let i=0;i<3;i++){const x=242+i*24;R(g,x,112,21,22,'#2f5c86');R(g,x+2,113,17,2,'#4a86b8');R(g,x-1,136,23,6,'#3a6f9e');R(g,x+18,112,3,22,'#26496c')}R(g,238,142,78,3,'#1b2a3a');for(const x of[248,300])R(g,x,145,4,17,'#1b2a3a');
 R(g,285,146,20,27,'#d8433b');R(g,300,146,5,27,'#a52e33');R(g,291,136,8,2,'#1b1420');R(g,291,136,1,10,'#1b1420');R(g,298,136,1,10,'#1b1420');for(const x of[289,295])R(g,x,149,1,21,'#a52e33');R(g,287,173,3,3,'#1b1420');R(g,300,173,3,3,'#1b1420');
 return c}
function airGlass(t){snowIn(B,AX,AY,AW,AH,t,80);if(t%1.4<.25){R(B,AX+153,AY+1,2,2,'#ff5a4f');glow(B,AX+154,AY+2,6,'#ff5a4f',.15)}if((t+.6)%1.4<.2)glow(B,AX+154,AY+44,5,'#ff5a4f',.2);
 for(const x of[72,145])R(B,AX+x,AY,3,AH,'#d9e2ea');B.globalAlpha=.1;for(let j=0;j<AH;j++)R(B,AX+20+(AH-j)*.4,AY+j,16,1,'#fff');B.globalAlpha=1}
function buildAll(){const c=city();buildBedroom();const o=origin(),ol=isReply()?o[3]:'needle',os=!isReply()||o[4].includes('s');rooms.snow=os;rooms.home=skyline(ol,WW,WH,0,os);rooms.title=skyline(ol,W,H,0,os);
 const day=c[4].includes('d');const cabin=card.house=='cabin'&&!isReply();rooms.cabin=cabin;rooms.dv=cabin?forest(110,92,day):skyline(c[3],110,92,day,c[4].includes('s'));
 const[f,g]=roomBase(W,...(day?['#d7a25f','#dfac6b','#b9804a']:['#6b3f4e','#74475a','#573241']));

 if(cabin){for(let y=7,k=0;y<148;y+=12,k++){R(g,0,y,W,12,'#9a6238');R(g,0,y,W,3,'#b87a48');R(g,0,y+9,W,2,'#7d4b2a');R(g,0,y+11,W,1,'#4a2c1a');for(let i=0;i<16;i++)R(g,hash(i+k*31)*W,y+4+hash(i*3+k)*4,10+hash(i+k)*16,1,'#8a5430');for(let i=0;i<3;i++){const x=hash(i*7+k*13)*W;R(g,x,y+5,4,2,'#6b3f22')}}
  R(g,0,0,W,8,'#6b4130');R(g,0,7,W,2,'#4a2c1a');for(let x=10;x<W;x+=62){R(g,x,0,12,12,'#7d4b2a');R(g,x,0,3,12,'#9a6238')}R(g,0,147,W,4,'#5b3524')}
 for(let y=0;y<24;y++){const q=88*Math.sqrt(1-Math.pow((y-12)/12.5,2));R(g,170-q,168+y,q*2,1,y%6<2?'#fff3dc':'#2f7d8c')}
 if(!cabin){R(g,246,60,56,3,'#8c5a3a');[['#5fa8d8',12],['#ffd166',15],['#d8433b',11],['#7dc49a',14],['#fff3dc',12]].forEach(([k,h],i)=>R(g,249+i*5,60-h,4,h,k));disc(g,288,54,5,'#2f8259');R(g,284,54,9,6,'#c9683f');}
 // armchair, or something they love
 if(card.hobby&&card.hobby!='none'&&!isReply())hobby(g,card.hobby);else if(cabin){ // wood stove and firewood, with dried lavender hanging beside it
  R(g,216,46,34,2,'#5b3524');for(const[x,n]of[[224,0],[241,9]]){R(g,x,47,1,7,'#cfae82');for(let i=-3;i<4;i++){const h=20+(i*i%3)*2;line(g,x,56,x+i*1.7,56+h*.55,1,i%2?'#6f8f5a':'#557544');for(let j=0;j<9;j++)R(g,x+i*(1.7+j*.09)-(j%2),56+h*.55+j*1.4,2,2,['#8a6fc9','#a98be0','#6f55ad'][(i+j+n+9)%3])}R(g,x-3,54,7,3,'#d8433b');R(g,x-1,53,3,5,'#a52e33')}
  R(g,264,9,9,90,'#2a2a33');R(g,264,9,2,90,'#4a4a57');R(g,236,152,66,8,'#7b6a62');R(g,236,152,66,2,'#a39086');R(g,242,98,54,50,'#2f2f39');R(g,242,98,54,4,'#4d4d5b');R(g,239,95,60,4,'#1f1f27');R(g,249,108,40,28,'#120d14');R(g,246,105,46,3,'#4d4d5b');R(g,246,136,46,3,'#4d4d5b');R(g,246,148,5,6,'#1f1f27');R(g,287,148,5,6,'#1f1f27');R(g,279,88,10,7,'#5fa8d8');R(g,289,89,3,2,'#5fa8d8');R(g,281,86,6,2,'#3a6f9e');
  for(let a=0;a<4;a++)for(let i=0;i<3-(a>>1);i++){disc(g,303+i*6+(a>>1)*3,162-a*6,3,'#8c5a3a');disc(g,303+i*6+(a>>1)*3,162-a*6,2,'#e0b484');R(g,303+i*6+(a>>1)*3,162-a*6,1,1,'#a8714a')}}else{R(g,240,104,52,46,'#2f5c86');R(g,244,100,44,8,'#3a6f9e');R(g,236,122,12,38,'#3a6f9e');R(g,284,122,12,38,'#26496c');R(g,246,136,40,12,'#4a86b8');R(g,240,160,5,5,'#4a2b22');R(g,287,160,5,5,'#4a2b22');}
 rooms.fr=f;rooms.air=buildAirport();M=buildMap();if(card.team)buildTeam()}
// every caption in both languages: L(english, chinese)
const L=(en,zh)=>card.lang=='zh'?zh:en;
const ZH={Seattle:'西雅圖',Bothell:'博賽爾',Bellevue:'貝爾維尤',Redmond:'雷德蒙德',Tacoma:'塔科馬',Portland:'波特蘭','San Francisco':'舊金山','San Jose':'聖荷西','Los Angeles':'洛杉磯',Irvine:'爾灣','San Diego':'聖地牙哥','Las Vegas':'拉斯維加斯',Phoenix:'鳳凰城',Denver:'丹佛',Austin:'奧斯汀',Dallas:'達拉斯',Houston:'休士頓',Chicago:'芝加哥',Atlanta:'亞特蘭大',Miami:'邁阿密','Washington, DC':'華盛頓特區',Philadelphia:'費城','New York':'紐約',Boston:'波士頓',Honolulu:'檀香山',Taipei:'台北',Taoyuan:'桃園',Hsinchu:'新竹',Taichung:'台中',Tainan:'台南',Kaohsiung:'高雄',Tokyo:'東京',Osaka:'大阪',Seoul:'首爾','Hong Kong':'香港',Shanghai:'上海',Beijing:'北京',Singapore:'新加坡',Bangkok:'曼谷',Vancouver:'溫哥華',Toronto:'多倫多',London:'倫敦',Paris:'巴黎',Amsterdam:'阿姆斯特丹',Berlin:'柏林',Sydney:'雪梨',Melbourne:'墨爾本'};
const town=s=>L(s,ZH[s]||s);
const writer=()=>card.from.replace(/\s*(敬上|敬啟|上|筆)$/,'')||card.from; // "兒子康任 上" signs the letter, "兒子康任" writes it
// A place can be one from the list, any town with "lat,lon" in the link, or just a name (then the map makes no claim about where it is).
function resolve(name,ll){const known=CITIES.find(c=>c[0]==name);if(known)return known;const m=/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/.exec(ll||'');
 if(m&&Math.abs(m[1])<=70&&Math.abs(m[2])<=180){const la=+m[1],lo=+m[2],near=la>47.1&&la<48.05&&lo>-122.9&&lo<-121.6,us=/, [A-Z]{2}$/.test(name)&&la>24.4&&la<49.4&&lo>-125&&lo<-66.8;return[name,la,lo,'',(near?'l':us?'u':'')+(lo>-30?'d':'')+(la>38?'s':'')]}
 return[name||'somewhere special',HOME[1],HOME[2],'','?']}
const city=()=>resolve(card.city,card.ll),origin=()=>card.team?CITIES.find(c=>c[0]=='Taipei, Taiwan'):isReply()?resolve(card.src,card.ll0):city()[4].includes('l')?NEAR:HOME;
const short=c=>town(c[0]=='Washington, DC'?c[0]:c[0].split(',')[0]),place=()=>short(city());

