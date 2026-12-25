/* ============ team card ============ */
// One card for a whole team. Each member is "name;place;lat;lon;code", where the code is one digit per choice below.
const CODE=[['who',['f','m']],['age',['kid','young','mid','senior']],['hair',['black','brown','blonde','red','grey','bald']],['style',['','short','medium','long','verylong','curly']],['beard',['none','mustache','goatee','beard','stubble','trim']],['bc',['','black','brown','blonde','red','grey']],['eye',['dark','brown','hazel','green','blue','grey','lightbrown']],['skin',['0','1','2','3']],['spec',[false,true]]];
const crew=()=>card.team.map((m,i)=>{const[name,place,la,lo,code='']=m.split(';'),o={name,place,la:+la||0,lo:+lo||0};CODE.forEach(([k,v],j)=>o[k]=v[+code[j]||0]);const[top,topD]=TOPS[[1,3,2,5,0,4,6,2,3,5][i%10]];
 return{...o,skin:+o.skin,top,topD,pants:PANTS[i%4],pat:i%3,tall:[1,0,2,-1,1,0,-1,-2,0,-2][i%10],wear:o.age=='mid'?'cardigan':o.age=='senior'?'scarf':'',scarf:TOPS[(i+3)%7][0]}});
let TM=[],PM,UM;
// small views for each window, chosen by place
function miniView(p,i){const[c,g]=mk(44,34),az=/AZ|Arizona|Scottsdale/.test(p),ia=/Iowa/.test(p);
 if(az){dither(g,0,0,44,34,['#3b2f63','#a5527a','#ff9a5c','#ffd08a']);disc(g,33,17,4,'#fff3dc');R(g,0,19,15,9,'#8c3f3a');R(g,3,15,8,5,'#a5503f');R(g,24,21,20,7,'#8c3f3a');R(g,0,27,44,7,'#c97a4b');const x=i%2?28:16;R(g,x,13,3,16,'#2f7d5b');R(g,x-4,17,2,6,'#2f7d5b');R(g,x-4,21,5,2,'#2f7d5b');R(g,x+5,15,2,6,'#23694c');R(g,x+3,19,4,2,'#23694c')}
 else if(ia){dither(g,0,0,44,34,['#14294f','#2f5c86','#7fa3b5']);for(let k=0;k<12;k++)R(g,hash(k)*44,hash(k+9)*16,1,1,'#fff');R(g,0,25,44,9,'#eaf4fa');R(g,8,15,15,11,'#b5383a');for(let j=0;j<6;j++)R(g,7+j*1.3,15-j,17-j*2.6,1,'#fff');R(g,13,19,5,7,'#fff3dc');R(g,29,10,6,16,'#a9b7c3');R(g,29,8,6,3,'#7f93a8');for(let x=0;x<44;x+=4)R(g,x,28,1,4,'#c9b04b')}
 else{const k=/San Fran/.test(p)?'gate':/Los Ang/.test(p)?'palm':'';if(k=='palm'){dither(g,0,0,44,34,['#2b2f63','#b0567a','#ffb07a']);disc(g,31,23,5,'#ffe28a');R(g,0,27,44,7,'#2f5c86');landmark(g,'palm',16+i%3*4,34,24,0)}else if(k){dither(g,0,0,44,34,['#14294f','#3b6888','#d99a7a']);R(g,0,27,44,7,'#1f5f8b');landmark(g,'gate',22,30,22,0)}
  else if(/Oakland/.test(p)){dither(g,0,0,44,34,['#14294f','#3b6888','#d99a7a']);R(g,0,27,44,7,'#1f5f8b');for(const x of[6,24]){line(g,x,28,x+4,10,1,'#fff');line(g,x+10,28,x+6,10,1,'#fff');R(g,x-3,16,18,2,'#dfe8ef');line(g,x+5,9,x+15,15,1,'#dfe8ef')}R(g,2,25,40,3,'#d8433b');R(g,8,23,8,2,'#ffd166');R(g,20,23,8,2,'#5fa8d8')}
  else{dither(g,0,0,44,34,['#14294f','#3b6888','#d99a7a']);R(g,0,26,44,8,'#1f5f8b');for(const x of[11,28]){R(g,x,7,5,20,'#e0b23c');R(g,x+3,7,2,20,'#b38a26');R(g,x-1,6,7,2,'#ffd166')}R(g,0,20,44,2,'#e0b23c');for(let a=0;a<44;a++)R(g,a,10+Math.abs(((a+9)%17)-8)*-.9+8,1,1,'#e0b23c')}}
 return c}
function buildTeam(){TM=crew();const tp=origin();
 rooms.tw=skyline('t101',W,H,0,0);PM=buildMap(['California',36.8,-121,'',''],tp);UM=buildMap(['x',41.6,-93.6,'','u'],CITIES.find(c=>c[0]=='Sacramento, CA'),[-330,130,1500]);
 TM.forEach((p,i)=>{p.view=miniView(p.place,i);const same=TM.filter(q=>q.place==p.place),j=same.indexOf(p);const[x,y]=UM.proj(p.la,p.lo);p.x=x+(j-(same.length-1)/2)*7;p.y=y+(j%2)*2;p.first=j==0;p.same=same});
 // terrace
 const[c,g]=mk(W,H);for(let y=150,k=0;y<H;k++){const h=7+k*2;R(g,0,y,W,h,k%2?'#a8573f':'#b5624a');for(let x=(k%2)*14;x<W;x+=28)R(g,x,y,1,h,'#7d3d2f');R(g,0,y,W,1,'#c97a5f');y+=h}
 R(g,0,116,W,4,'#e6d3ae');R(g,0,120,W,1,'#a98a60');for(let x=4;x<W;x+=12){R(g,x,121,3,27,'#d9c39a');R(g,x+2,121,1,27,'#a98a60')}R(g,0,146,W,4,'#c9b090');
 for(const[x,h]of[[16,30],[300,36]]){R(g,x-9,148,19,16,'#3a6f9e');R(g,x-10,146,21,4,'#5fa8d8');for(let i=0;i<9;i++){const a=-PI/2+(i-4)*.33;line(g,x,147,x+Math.cos(a)*h*.6,147+Math.sin(a)*h,2,i%2?'#2f8259':'#3f9a6b')}}
 rooms.terrace=c}
const flock=(i,t)=>[Math.sin(t*6+i*1.3)*1.5];
const bulbs=t=>{for(let x=0;x<W;x+=1){const y=10+Math.sin((x%80)/80*PI)*13;R(B,x,y,1,1,'#2a2230');if(x%16==8){const c=LC[(x/16|0)%5];R(B,x-1,y+1,3,4,Math.floor(t*1.6+x)%4?c:'#8c6b4a');glow(B,x,y+3,6,c,.09)}}};
const tTitle={dur:1e9,lines:()=>[[0,L(`${TM.length} letters are on their way to ${card.name}. Turn the sound on for this one.`,`${TM.length}封信正飛往${card.name}。記得打開聲音喔！`)]],
 draw(t){B.drawImage(rooms.tw,0,0);for(let i=0;i<9;i++){const q=(t*(5+hash(i)*4)+hash(i+3)*230)%230;lantern(hash(i+8)*W+Math.sin(t*.5+i)*7,205-q,.55+hash(i+5)*.4)}
 const y=112+Math.sin(t*2)*3;for(const[dx,dy,c]of[[14,-12,'#e6cfa0'],[7,-6,'#f3e2bd'],[0,0,'#fff3dc']]){const x=176+dx,Y=y+dy;R(B,x+2,Y-26,98,60,'#0004');R(B,x,Y-30,96,60,c);R(B,x,Y+28,96,2,'#cfae82');for(let i=0;i<30;i++){R(B,x+i*1.6,Y-30+i,2,1,'#cfae82');R(B,x+94-i*1.6,Y-30+i,2,1,'#cfae82')}}
 disc(B,224,y,9,'#2f7d8c');disc(B,224,y,7,'#23606c');heart(224,y-1,'#fff3dc');text(L(`For ${card.name}`,`給${card.name}`),224,y+24,16,'#23606c',{c:1,mx:350});
 for(const[x,Y,d]of[[292,62,0],[262,52,.3],[162,70,.6]])dove(B,x,Y+Math.sin(t*3+d*9)*2,t*.7+d,{left:x>200});text(L('Holiday dove mail','佳節飛鴿傳書'),W/2,34,40,'#fff3dc',{c:1,sh:'#23606c'})}};
const roof={dur:18,rate:()=>1.12,lines:()=>[[0,L(`A rooftop in Taipei. ${TM.length} letters to write.`,`台北的屋頂上。有${TM.length}封信要寫。`)],[4.6,L(`One for everyone on ${card.name}.`,`${card.name}每人一封。`)],[8.2,L("That's a lot of mail for one dove...","一隻鴿子可送不完⋯".replace('⋯','……'))],[10.6,L("...so it brought the whole flock.","所以牠把整群都找來了。")],[14.6,L("Fly safe, everyone!","大家一路平安！")]],
 draw(t){const z=1+ease(seg(t,15.8,17.8))*1.4;B.save();if(z>1)zoomAt(z,(z-1)/1.4,170,50);B.drawImage(rooms.tw,0,-34);
 for(let i=0;i<7;i++){const q=(t*(4+hash(i)*4)+hash(i+3)*150)%150;lantern(hash(i+8)*W+Math.sin(t*.5+i)*7,130-q,.4+hash(i+5)*.35)}
 B.drawImage(rooms.terrace,0,0);const n=TM.length,wr=t<9,stand=t>11.6;
 // the flock lands on the railing, collects the mail, and leaves together
 for(let i=0;i<n;i++){const a=ease(seg(t,8.6+i*.22,10+i*.22)),g=seg(t,14.4+i*.09,17+i*.09);if(!a)continue;const X=14+i*19,Y=108;if(g>0){const p=g*g;dove(B,mix(X,250+i*9,p),mix(Y,-26,ease(g))+flock(i,t)[0],t+i*.13,{mail:1})}else dove(B,mix(-30-i*8,X,a),mix(20+i*3,Y,a)+(a<1?flock(i,t)[0]:0),t+i*.2,{sit:a>=1,mail:t>12.6+i*.12})}
 // table, tea, letters
 R(B,214,148,3,18,'#4a2b22');R(B,210,146,22,4,'#8c5a3a');R(B,229,150,3,16,'#4a2b22');let hand;
 if(!stand)hand=person(B,222,166,{...ME,sit:1,t,arm:wr?'write':'hold',arm2:'hold'});
 R(B,230,134,58,4,'#a8714a');R(B,230,138,58,2,'#6b4130');R(B,234,140,4,28,'#8c5a3a');R(B,280,140,4,28,'#6b4130');
 const made=Math.min(n,Math.floor(seg(t,1,8.6)*n+.01)),left=t<12.6?made:Math.max(0,n-Math.floor((t-12.6)/.12)-1);for(let i=0;i<left;i++)B.drawImage(env,0,0,12,8,254+(i%2),130-i*3,12,8);
 R(B,274,121,8,13,'#e8c79a');R(B,274,128,8,6,'#b98a5c');for(const[x,y]of[[275,131],[278,132],[280,130]])R(B,x,y,2,2,'#2a1a14');R(B,273,119,10,2,'#fff');R(B,278,111,2,9,'#d8433b');
 R(B,290,126,1,1,'#fff');if(wr){R(B,236,133,13,2,'#fff3dc');line(B,hand[0]+1,hand[1]-5,hand[0]+3,hand[1]+1,1,'#ffd166')}
 if(stand){const w=seg(t,11.6,12.8);person(B,mix(226,206,w),178,{...ME,left:1,t,walk:w>0&&w<1?t:0,arm:t>14?'wave':'down',arm2:'down',happy:1})}
 bulbs(t);glow(B,259,132,34,'#ffb35c',.05);B.restore();
 clouds(seg(t,16.7,18))}};
const tMap={dur:19,lines:()=>[[.8,L(`Taipei to the US. One very long flight.`,`從台北飛往美國，好長的一段路。`)],[4.6,L("Across the whole Pacific, with no snacks on board.","橫越整個太平洋，而且沒有機上餐點。")],[9.2,L("Land! Time to split up.","看到陸地了！分頭行動！")],[16.4,L(`All ${TM.length} delivered.`,`${TM.length}封信，全部送達！`)]],
 draw(t){const n=TM.length;if(t<8.6){const z=mix(5,1,ease(seg(t,.3,2.4))),f=PM.pa,k=(z-1)/4,X=x=>(x-f[0])*z+cl(mix(f[0],W/2,k),W-(W-f[0])*z,f[0]*z),Y=y=>(y-f[1])*z+cl(mix(f[1],H/2,k),H-(H-f[1])*z,f[1]*z);R(B,0,0,W,H,'#1f5f8b');B.drawImage(PM.mc,X(0),Y(0),W*z,H*z);
  const p=ease(seg(t,2,8.4))*.97,m=60;for(let i=0;i<m;i++){const q=i/m;if(q>p)break;const[a,b]=PM.path(q);R(B,X(a)-1,Y(b),3,3,'#7a1f2466');R(B,X(a)-1,Y(b)-1,3,3,'#d8433b')}
  pin(X(PM.pa[0]),Y(PM.pa[1]),'#2f8259',0);if(t>1.6)lab(L('Taipei','台北'),X(PM.pa[0]),Y(PM.pa[1]),0);
  // V formation
  const[a,b]=PM.path(p),[a2,b2]=PM.path(Math.min(1,p+.03)),an=Math.atan2(b2-b,a2-a)||0,gr=.35+.65*seg(t,2,3.6);for(let i=n-1;i>=0;i--){const row=Math.ceil(i/2),sd=i%2?1:-1,bx=-row*13*gr,by=sd*row*9*gr;dove(B,X(a)+bx*Math.cos(an)-by*Math.sin(an),Y(b)-8+bx*Math.sin(an)+by*Math.cos(an)+flock(i,t)[0],t+i*.11,{mail:1,s:.72})}
  if(t>2.6){R(B,6,5,92,17,'#0c1b2e');R(B,7,6,90,15,'#fff3dc');text(L(`${Math.round(PM.km*.6214*p).toLocaleString('en-US')} miles flown`,`已飛行 ${Math.round(PM.km*p).toLocaleString('en-US')} 公里`),52,17.4,13,'#23606c',{c:1})}
  for(let i=0;i<5;i++){const x=((hash(i)*W+t*7*(1+hash(i+3)))%(W+80))-40,y=hash(i+20)*H;B.globalAlpha=.5;disc(B,x,y,7,'#fff');disc(B,x+9,y+2,5,'#fff');disc(B,x-9,y+2,5,'#fff');B.globalAlpha=1}
  clouds(Math.max(1-seg(t,0,1),seg(t,7.6,8.6)));return}
 B.drawImage(UM.mc,0,0);const order=[...TM].sort((a,b)=>a.x-b.x),S0=[-20,70];
 const at=(p,q)=>{const mx=(S0[0]+p.x)/2,my=Math.min(S0[1],p.y)-26-(p.x*.08);const u=1-q;return[u*u*S0[0]+2*u*q*mx+q*q*p.x,u*u*S0[1]+2*u*q*my+q*q*p.y]};
 const pr=order.map((p,i)=>ease(seg(t,9.4+i*.42,12+i*.42+p.x*.004)));
 order.forEach((p,i)=>{const m=Math.max(10,Math.round(p.x/7));for(let j=0;j<m;j++){const q=j/m;if(q>pr[i])break;const[a,b]=at(p,q);R(B,a-1,b-1,2,2,TOPS[i%7][0])}});
 order.forEach((p,i)=>{if(t>9.2)pin(p.x,p.y,TOPS[i%7][0],pr[i]>=1?Math.max(0,3-Math.abs((t-12-i*.42)*8-3)):0)});
 // place labels: coast cities sit over the ocean, the rest beside their pins
 const boxes=[];TM.filter(p=>p.first).sort((a,b)=>a.y-b.y).forEach(p=>{const done=p.same.every(q=>pr[order.indexOf(q)]>=1);if(!done)return;const town=p.place.split(',')[0],nm=p.same.map(q=>q.name).join(', '),w=Math.max(town.length*4.3,nm.length*4.1)+9,sea=/San Fran|Oakland|Los Ang/.test(p.place);let x=sea?p.x-w-(p.same.length*4+5):p.x>W*.75?p.x-w/2:p.x+(p.same.length*4+5),y=p.x>W*.75?p.y+4:p.y-14;x=cl(x,2,W-w-2);if(sea&&p.same.length>1){x=Math.max(2,p.x-w*.62);y=p.y+4}for(const b of boxes)if(x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+23&&y+23>b[1])y=b[1]+24;boxes.push([x,y,w]);R(B,x,y,w,22,'#0c1b2e');text(town,x+w/2,y+9,10,'#b9cfdc',{c:1});text(nm,x+w/2,y+18.5,11,'#fff3dc',{c:1})});
 order.forEach((p,i)=>{if(pr[i]>=1||t<9)return;const[a,b]=at(p,pr[i]);dove(B,a,b-8+flock(i,t)[0],t+i*.13,{mail:1,s:.8})});snowIn(B,0,0,W,H,t,20);
 clouds(Math.max(1-seg(t,8.6,9.6),seg(t,17.8,19)))}};
const WALL=[['#d7a25f','#c48f4e'],['#5b8f8a','#4c7d79'],['#a8615a','#96534d'],['#5f7fa3','#516f91'],['#c9896b','#b7785b'],['#7f9a5f','#708a52'],['#8a6a94','#795b83'],['#d0a94f','#bd9741'],['#4f8aa3','#437990'],['#b8736f','#a5635f']];
const tGrid={dur:13,lines:()=>[[.5,L(`${TM.length} windows, ${TM.length} deliveries.`,`${TM.length}扇窗，${TM.length}份驚喜。`)],[4.6,L(`"Wait, is this from ${writer()}?"`,`「咦，這是${writer()}寄來的？」`)],[7.4,L("Everyone opens theirs together.","大家一起打開信。")]],
 draw(t){const n=TM.length,cols=Math.ceil(n/2),cw=W/cols,ch=100;R(B,0,0,W,H,'#0c1b2e');
 TM.forEach((p,i)=>{const x=Math.round(i%cols*cw),y=Math.floor(i/cols)*ch,w=Math.round(cw),o=i*.13,[c1,c2]=WALL[i%10];B.save();B.beginPath();B.rect(x+1,y+1,w-2,ch-2);B.clip();
  R(B,x,y,w,ch,c1);for(let a=0;a<w;a+=8)R(B,x+a,y,4,ch,c2);R(B,x,y+74,w,3,'#f3e2bd');R(B,x,y+77,w,26,'#8a5638');R(B,x,y+84,w,1,'#6b4130');
  R(B,x+3,y+5,48,38,'#f0dfc0');B.drawImage(p.view,x+5,y+7);if(/Iowa/.test(p.place))snowIn(B,x+5,y+7,44,34,t+i,14);R(B,x+26,y+7,2,34,'#f0dfc0');R(B,x+2,y+42,50,3,'#fff7e6');
  for(let a=0;a<w;a++){const Y=y+2+Math.sin(((a%16)/16)*PI)*3;if(a%8==4)R(B,x+a,Y,2,2,Math.floor(t*2+a+i)%3?LC[(a/8|0)%5]:'#8c6b4a')}
  const a=ease(seg(t,1.2+o,3+o)),got=t>4.2+o,op=ease(seg(t,7.6,8.4)),hs=person(B,x+42,y+92+(p.tall<0?0:1),{...p,left:1,t:t+i*.4,arm:got?'hold':'down',arm2:got?'hold':'down',happy:got});
  if(t>2.6+o&&t<3.8+o){R(B,x+53,y+20,8,10,'#fff');R(B,x+54,y+30,2,2,'#fff');text('!',x+57,y+28.5,11,'#d8433b',{c:1})}
  if(a>0)dove(B,mix(x-14,x+16,a),mix(y+14,y+39,a)+(a<1?flock(i,t)[0]:0),t+i*.17,{mail:!got,sit:a>=1,s:mix(.6,.85,a)});
  if(got){const q=ease(seg(t,4.2+o,4.8+o)),ex=mix(x+20,hs[0],q),ey=mix(y+40,hs[1],q);if(op<=0)B.drawImage(env,Math.round(ex-7),Math.round(ey-5));else{glow(B,ex,ey-4,6+op*16,'#ffd166',.12);R(B,ex-6,ey-3-op*8,12,10,'#fffdf4');for(let k=0;k<3;k++)R(B,ex-4,ey-1-op*8+k*2,8,1,'#8fb0b8');B.drawImage(env,0,2,12,6,Math.round(ex-7),Math.round(ey),14,6);for(let k=0;k<9;k++){const u=((t-7.6)*.6+hash(k+i))%1,an=-PI/2+(hash(k+i*3)-.5)*2.4;B.globalAlpha=1-u;R(B,ex+Math.cos(an)*u*36,ey-5+Math.sin(an)*u*36,2,2,LC[k%5]);B.globalAlpha=1}}}
  R(B,x+1,y+88,w-2,11,'#0c1b2ecc');text(p.name,x+w/2,y+96.6,11.5,'#fff3dc',{c:1,mx:w*S-14});B.restore()});
 const wh=seg(t,11.8,12.9);if(wh>0){B.globalAlpha=Math.floor(wh*6)/6;R(B,0,0,W,H,'#fff7d6');B.globalAlpha=1}clouds(1-seg(t,0,1))}};
const FW=['#ffd166','#ff6b6b','#5fd3ff','#7dff9a','#ff9ff3','#ffffff'];
const tFin={dur:1e9,lines:()=>[[0,letter()]],
 draw(t){B.drawImage(rooms.tw,0,-30);
 // fireworks around the tower
 for(let k=0;k<6;k++){const T0=t*.42+k*.37,cyc=Math.floor(T0),u=T0-cyc,s=cyc*7+k*13,x=[34,286,86,238,190,60][k]+hash(s)*24-12,y=68+hash(s+1)*26,c=FW[Math.floor(hash(s+2)*6)],c2=FW[Math.floor(hash(s+5)*6)],rad=26+hash(s+3)*16;if(t<.8)continue;
  if(u<.22){R(B,x,mix(150,y,ease(u/.22)),2,5,'#ffe9b0')}else{const q=(u-.22)/.78,e=1-(1-q)**3;if(q<.12)glow(B,x,y,Math.round(rad*.9),c,.16);for(let i=0;i<28;i++){const a=i/28*2*PI,w=[1,.66,.34][i%3],col=i%3==1?c2:c;for(let tr=0;tr<4;tr++){const ee=Math.max(0,e-tr*.07);B.globalAlpha=Math.max(0,(1-q*q)*(1-tr*.24));const z=tr?1:2;R(B,x+Math.cos(a)*rad*ee*w,y+Math.sin(a)*rad*ee*w+q*q*12,z,z,col)}}B.globalAlpha=1}}
 B.save();B.globalCompositeOperation='lighter';
 // sparks from the tower itself
 for(let i=0;i<40;i++){const q=(t*.7+hash(i))%1,sd=i%2?1:-1;B.globalAlpha=(1-q)*.8;R(B,134+sd*q*(20+hash(i+4)*26),hash(i+7)*90+36+q*q*22,1,2,i%3?'#ffd166':'#fff')}B.restore();B.globalAlpha=1;
 for(let i=0;i<8;i++){const q=(t*(5+hash(i)*4)+hash(i+3)*170)%170;lantern(hash(i+18)*W+Math.sin(t*.5+i)*7,150-q,.5+hash(i+5)*.4)}
 lan=lan.filter(l=>t-l.t<14&&t>=l.t);for(const l of lan)lantern(l.x+Math.sin(t+l.x)*5,l.y-(t-l.t)*16,1);
 B.drawImage(rooms.terrace,0,0);
 // everyone, with the writer in the middle
 const all=[...TM];all.splice(Math.floor(all.length/2),0,{...ME,name:writer(),tall:0});const m=all.length,gap=Math.min(34,296/(m-1)),x0=W/2-gap*(m-1)/2,spot=all.map((p,i)=>[p,x0+i*gap,i]);
 for(const row of[0,1])for(const[p,x,i]of spot)if(i%2==row)person(B,x,row?192:182,{...p,t:t+i*.37,left:x>W/2+2,arm:(t+i*.8)%5<2.4?'wave':'down',happy:1});
 for(let i=0;i<5;i++)dove(B,28+i*62+(i>2?8:0),108,t*.5+i,{sit:(t+i*1.7)%6>1,left:i%2});
 bulbs(t);const u=ease(seg(t,1.2,2.6));if(u>0)text(L('Happy Holidays','佳節愉快'),W/2,mix(-10,50,u),46,'#fff3dc',{c:1,sh:'#23606c'});
 const wh=1-seg(t,0,1.2);if(wh>0){B.globalAlpha=Math.ceil(wh*6)/6;R(B,0,0,W,H,'#fff7d6');B.globalAlpha=1}}};
const SCT=[tTitle,roof,tMap,tGrid,tFin];
