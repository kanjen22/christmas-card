/* ============ skylines ============ */
function landmark(g,k,x,b,h,day){
 const lit=day?'#ffffff':'#ffd166',m=day?'#8aa6bd':'#c9d8e6',d=day?'#6a88a3':'#8ba3bb';
 if(k=='needle'){for(let y=0;y<h*.78;y++){const f=y/(h*.78),w=2+Math.pow(Math.abs(f-.42),1.6)*h*.2;R(g,x-w,b-h*.78+y,Math.max(1,w*.5),1,m);R(g,x+w*.5,b-h*.78+y,Math.max(1,w*.5),1,d);if(w<h*.05+2)R(g,x-w*.5,b-h*.78+y,w,1,m)}
  R(g,x-1,b-h*.78,2,h*.78,d);const s=h/70,y=b-h*.78;R(g,x-6*s,y+4*s,12*s,2*s,d);R(g,x-13*s,y,26*s,3*s,'#fff3dc');R(g,x-10*s,y-3*s,20*s,3*s,lit);R(g,x-13*s,y-5*s,26*s,2*s,m);R(g,x-8*s,y-7*s,16*s,2*s,'#fff3dc');R(g,x-3*s,y-9*s,6*s,2*s,m);R(g,x-.5*s,b-h,Math.max(1,s),h*.13,m);R(g,x-1,b-h-1,2,2,'#ff5a4f')}
 if(k=='t101'){const w=h*.13,c1=day?'#4f9a8f':'#3f8a86',c2=day?'#377a74':'#2b6468';R(g,x-w*1.3,b-h*.2,w*2.6,h*.2,c1);R(g,x+w*.3,b-h*.2,w,h*.2,c2);for(let i=0;i<8;i++){const y=b-h*.2-(i+1)*h*.077;for(let j=0;j<h*.077;j++){const q=w*(1.12-.32*j/(h*.077));R(g,x-q,y+j,q*2,1,j<1?'#ffe9b0':c1);R(g,x+q*.35,y+j,q*.65,1,c2)}if(!day)R(g,x-w*.5,y+h*.035,w*.7,1,lit)}R(g,x-w*.5,b-h*.86,w,h*.05,c1);R(g,x-1,b-h,2,h*.15,m)}
 if(k=='tower'||k=='eiffel'){const a=k=='tower'?'#e0523c':day?'#8a6a4e':'#e0a850',e=k=='tower'?'#fff3dc':a;for(let y=0;y<h;y++){const f=y/h,w=Math.max(1,Math.pow(f,2.1)*h*.24);const c=(Math.floor(f*7)%2)?a:e;R(g,x-w,b-h+y,Math.max(1,w*.45),1,c);R(g,x+w*.55,b-h+y,Math.max(1,w*.45),1,c);if(f<.5||y%6==0&&f<.8)R(g,x-w,b-h+y,w*2,1,c)}R(g,x-h*.06,b-h*.62,h*.12,3,a);R(g,x-h*.13,b-h*.3,h*.26,3,a)}
 if(k=='ben'){const w=h*.09;R(g,x-w,b-h*.75,w*2,h*.75,day?'#c49a5c':'#a97b45');R(g,x+w*.4,b-h*.75,w*.6,h*.75,'#7d5a35');R(g,x-w*1.2,b-h*.78,w*2.4,h*.17,'#c49a5c');disc(g,x,b-h*.69,Math.round(w*.75),'#fff3dc');R(g,x,b-h*.73,1,h*.04,'#1b1420');R(g,x,b-h*.69,w*.5,1,'#1b1420');for(let y=0;y<h*.22;y++)R(g,x-w*(y/(h*.22)),b-h+y,w*2*(y/(h*.22)),1,'#3c5a58')}
 if(k=='gate'){for(const q of[-1,1]){const X=x+q*h*.55;R(g,X-3,b-h*.85,2,h*.85,'#e0523c');R(g,X+2,b-h*.85,2,h*.85,'#b23a30');for(let i=0;i<4;i++)R(g,X-3,b-h*.82+i*h*.16,7,2,'#e0523c')}R(g,x-h*1.5,b-h*.25,h*3,3,'#e0523c');for(let i=-h*1.4;i<h*1.4;i++){const a=i/(h*.55),q=Math.abs(a)<=1?.3+.55*a*a:.85-.6*Math.min(1,(Math.abs(a)-1)*.8);R(g,x+i,b-h*q,1,1,'#e0523c');if(Math.round(i)%5==0)R(g,x+i,b-h*q,1,h*(q-.25),'#b23a3088')}}
 if(k=='liberty'){const c='#7cc4ae',e='#4f9a8f';R(g,x-h*.14,b-h*.3,h*.28,h*.3,'#a08c72');R(g,x-h*.1,b-h*.4,h*.2,h*.1,'#c2ad90');for(let y=0;y<h*.36;y++){const w=h*(.045+.05*y/(h*.36));R(g,x-w,b-h*.76+y,w*2,1,c);R(g,x+w*.2,b-h*.76+y,w*.8,1,e)}disc(g,x,b-h*.8,Math.max(2,Math.round(h*.045)),c);for(let i=-2;i<3;i++)R(g,x+i*2,b-h*.89+Math.abs(i),1,3,c);line(g,x-3,b-h*.72,x-h*.1,b-h*.92,2,c);R(g,x-h*.1-2,b-h*.99,4,4,lit);R(g,x+2,b-h*.68,4,6,e)}
 if(k=='palm')for(const[q,s]of[[-.5,1],[.1,.75],[.62,.9]]){const X=x+q*h,q2=h*s;for(let y=0;y<q2;y++)R(g,X+Math.sin(y/q2*2)*4,b-y,2,1,y%4?'#7a5138':'#9c6d4a');const tx=X+Math.sin(2)*4,ty=b-q2;for(let a=0;a<7;a++){const an=PI+a*PI/6;for(let r=0;r<q2*.3;r++)R(g,tx+Math.cos(an)*r,ty+Math.sin(an)*r*.6+r*r/(q2*.3)*.45,2,2,a%2?'#2f7d5b':'#3f9a6b')}}}
function pine(g,x,b,h,a,c,snow){R(g,x-1,b-h*.12,2,h*.12,'#4a3022');for(let j=0;j<h*.9;j++){const p=(j/(h*.9)*5)%1,q=(j/(h*.9)*.62+p*.3)*h*.27;R(g,x-q,b-h+j,q*2+1,1,p>.8&&snow?'#dcebf3':a);R(g,x+q*.2,b-h+j,q*.8+1,1,p>.8&&snow?'#b4cddc':c)}}
// what a cabin window looks out on: snowy peaks, a moon and layers of evergreens
function forest(w,h,day){const[c,g]=mk(w,h);dither(g,0,0,w,h,day?['#5fa8d8','#8fc6e4','#e6f1f5']:['#0f1f45','#1b3a68','#3b6888','#7fa3b5']);
 if(!day)for(let i=0;i<34;i++)R(g,hash(i)*w,hash(i+99)*h*.5,1,1,i%3?'#cfe3f2':'#ffffff');disc(g,w*.2,h*.2,6,'#fff3dc');if(!day){disc(g,w*.2+3,h*.2-2,5,'#14294f')}
 for(let x=0;x<w;x++){const y=h*.3+Math.abs(((x*1.3+14)%46)-23)*.95+Math.sin(x*.5)*1.5;R(g,x,y,1,h,'#4a6f8c');R(g,x,y,1,9+hash(x)*6,'#e6f1f7');if((x*1.3+14)%46>23)R(g,x,y+2,1,7,'#a9c3d6')}
 for(let i=0;i<17;i++)pine(g,i*7+hash(i)*4,h*.8,h*(.26+hash(i+4)*.14),'#2c5a63','#22474f',0);
 for(let x=0;x<w;x++)R(g,x,h*.8+Math.sin(x*.07)*2,1,h,'#c3d9e6');
 for(let i=0;i<9;i++)pine(g,i*14+hash(i+20)*6-2,h*.9,h*(.4+hash(i+24)*.16),'#1f6048','#174a3a',1);
 for(let x=0;x<w;x++)R(g,x,h*.9+Math.sin(x*.09+2)*1.6,1,h,'#eaf4fa');for(const x of[-1,w*.86])pine(g,x+3,h*1.02,h*.72,'#2a7355','#1b5641',1);return c}
function skyline(k,w,h,day,snow){const[c,g]=mk(w,h);
 dither(g,0,0,w,h,day?['#5fa8d8','#8fc6e4','#ffd9b0','#ffc59a']:['#0f1f45','#1b3a68','#2f5c86','#5a7fa0']);
 if(!day){for(let i=0;i<w*h/260;i++)R(g,hash(i)*w,hash(i+99)*h*.55,1,1,i%3?'#cfe3f2':'#ffffff')}else disc(g,w*.8,h*.3,Math.round(h*.07),'#fff3dc');
 if(k=='needle'){const mx=w*.78,mb=h*.8;for(let y=0;y<h*.42;y++){const q=y*1.35+hash(y)*3;R(g,mx-q,mb-h*.42+y,q*2,1,y<h*.2?'#c6d8e6':'#5f82a3');if(y<h*.2)R(g,mx+q*.2,mb-h*.42+y,q*.8,1,'#8fb0c8')}}
 for(let L=0;L<2;L++){let x=-4;let i=L*50+k.length*7;const col=day?['#9dbccf','#6f94ad'][L]:['#2a4a70','#172c4c'][L];
  while(x<w){const bw=h*(.09+hash(i)*.09),bh=h*(L?.12+hash(i+7)*.2:.2+hash(i+7)*.26),y=h-bh;const near=k&&L&&Math.abs(x+bw/2-w*.42)<h*.14;const yy=near?h-h*.1:y;R(g,x,yy,bw,h,col);R(g,x+bw-2,yy,2,h,day?'#5b7f99':'#0f2039');if(snow)R(g,x,yy-1,bw,2,'#eaf4fa');
   for(let a=yy+4;a<h-1;a+=4)for(let b2=x+2;b2<x+bw-4;b2+=4)if(hash(a*31+b2*7+i)>(day?.4:.52))R(g,b2,a,2,2,day?'#d8ecf5':hash(a+b2)>.3?'#ffd166':'#ffb35c');x+=bw+(L?hash(i+3)*h*.06:0);i++}
  if(!L&&k)landmark(g,k,w*.42,h,h*(w>200?.68:.88),day)}
 return c}

