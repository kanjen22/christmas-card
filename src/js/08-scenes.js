/* ============ scenes ============ */
let texts=[];const text=(s,x,y,sz,col,o={})=>texts.push([s,x,y,sz,col,o]);
function clouds(p){if(p<=0)return;for(let i=0;i<34;i++){const side=i%2?1:-1,y=hash(i)*H,r=26+hash(i+2)*24,X=W/2+side*mix(W*.5+70,hash(i+4)*W*.5,ease(p));disc(B,X+2,y+4,Math.round(r),'#cfe3f2');disc(B,X,y,Math.round(r),'#ffffff')}if(p>=1)R(B,0,0,W,H,'#ffffff')}
function bubble(x,y,s){R(B,x-6,y-14,13,12,'#fff');R(B,x-5,y-15,11,14,'#fff');R(B,x-1,y-2,3,3,'#fff');text(s,x+.5,y-4.5,11,'#d8433b',{c:1})}
const barks=()=>!isReply()&&(card.pet=='dog'||card.pet=='hound');
function woof(x,y,t){const w=card.lang=='zh'?26:32,j=Math.floor(t*12)%2;R(B,x-w/2,y-15-j,w,13,'#1b1420');R(B,x-w/2+1,y-14-j,w-2,11,'#fff');R(B,x-w/2+2,y-3-j,5,3,'#1b1420');R(B,x-w/2+3,y-4-j,3,3,'#fff');text(L('WOOF!','汪汪！'),x,y-4.8-j,12,'#d8433b',{c:1})}
function heart(x,y,c='#ff5a6e'){R(B,x-3,y-2,3,3,c);R(B,x+1,y-2,3,3,c);R(B,x-3,y,7,2,c);R(B,x-2,y+2,5,1,c);R(B,x-1,y+3,3,1,c);R(B,x,y+4,1,1,c)}
function zoomAt(z,k,x,y){B.translate(mix(x,W/2,k),mix(y,H/2,k));B.scale(z,z);B.translate(-x,-y)}
const bedroom={dur:27,rate:t=>t<4.6?1.12:t<11.5?1.75:1.38,lines:()=>[[0,isReply()?L(`${hol()?'The holidays':'Christmas'} in ${M.from}. There's a letter to write back.`,`${M.from}的聖誕節。該回信了。`):L(`Christmas Eve ${M.loc?"near":"in"} Seattle. Snow on the Space Needle, a fire in the bedroom.`,`西雅圖${M.loc?'近郊':''}的平安夜。窗外的太空針塔下著雪，房間裡爐火正暖。`)],[4.6,L(`${writer()} ${/ & |＆| and /i.test(writer())?'are':'is'} writing a letter to ${card.name}.`,`${writer()}正在寫信給${card.name}。`)],[11.5,L(hol()?"Signed and sealed. Now, who delivers on a holiday?":"Signed and sealed. Now, who delivers on Christmas Eve?","簽好名，封好信。不過平安夜，誰來送信呢？")],[17,L("Right on time.","來得正是時候。")],[21.5,M.unk?L(`Fly safe! Next stop, ${place()}.`,`一路平安！下一站，${place()}。`):M.km<1?L("Fly safe! It's only a few streets away.","一路平安！就在幾條街外而已。"):L(`Fly safe! ${place()} is ${M.loc?'only ':''}${dist()} away.`,`一路平安！${place()}離這裡${M.loc?'只有':'有'} ${dist()}。`)]],
 draw(t){const cam=Math.round(ease(seg(t,.6,4.4))*130);const zoom=1+ease(seg(t,23.6,26.6))*3.2;
 B.save();if(zoom>1){zoomAt(zoom,(zoom-1)/3.2,218-cam,WY+24)}B.translate(-cam,0);
 const open=ease(seg(t,15,16.4));windowBox(B,WX,WY,WW,WH,rooms.home,open,t,rooms.snow);
 B.save();B.beginPath();B.rect(0,0,WX,H);B.rect(WX+WW,0,300,H);B.rect(WX,0,WW,WY);B.rect(WX,WY+WH,WW,H);B.clip();B.drawImage(rooms.bed,0,0);B.restore();
 // dove outside, leaving
 const leave=seg(t,21.6,25.6);if(leave>0){const p=ease(leave);B.save();B.beginPath();B.rect(WX,WY,WW,WH);B.clip();dove(B,mix(222,206,p),mix(WY+WH-7,52,p)+Math.sin(t*5)*1.5,t,{mail:1,left:1,s:mix(1,.35,p)});B.restore()}
 windowFrame(B,WX,WY,WW,WH,open,t);
 if(open>0)for(let i=0;i<14*open;i++){const q=(t*.35+hash(i))%1;B.globalAlpha=1-q;R(B,WX+10+hash(i+4)*70+Math.sin(t*2+i)*6,WY+40+q*78,1,1,'#fff');B.globalAlpha=1}
 // tree corner
 tree(B,140,162,104,t);gift(B,112,168,18,13,'#5fa8d8','#fff3dc');gift(B,152,170,15,17,'#d8433b','#ffd166');gift(B,133,173,16,10,'#fff3dc','#2f8259');
 // fireplace
 fire(B,386,148,32,34,t);garland(B,354,88,94,t);for(const[x,c]of[[362,'#d8433b'],[434,'#2f8259']]){R(B,x,93,8,3,'#fff');R(B,x,96,8,11,c);R(B,x-3,104,11,6,c);R(B,x-3,107,3,3,'#fff3dc')}
 for(const x of[358,440]){R(B,x,72,4,10,'#fff3dc');R(B,x+1,68+(Math.floor(t*8+x)%2),2,3,'#ffd166')}
 // chair, desk
 const stand=t>12.6;R(B,282,128,3,34,'#6b4130');R(B,281,120,4,20,'#8c5a3a');R(B,281,146,20,4,'#8c5a3a');R(B,297,150,3,13,'#6b4130');
 let hand;const wk=[seg(t,13,14.6)];let px=mix(297,250,wk[0]);const mail=t>11.6&&t<21;
 if(!stand)hand=person(B,294,163,{...sender(),sit:1,t,arm:t<11?'write':'hold',arm2:'hold'});
 R(B,302,131,50,4,'#a8714a');R(B,302,135,50,2,'#6b4130');R(B,305,137,4,28,'#8c5a3a');R(B,344,137,4,28,'#6b4130');R(B,322,137,26,10,'#8c5a3a');R(B,334,141,3,2,'#ffd166');
 R(B,340,113,2,18,'#4a2b22');R(B,333,108,14,7,'#ffd166');R(B,335,106,10,2,'#ffe9b0');glow(B,338,120,20,'#ffb35c',.09);R(B,326,125,6,6,'#d8433b');R(B,332,126,2,3,'#d8433b');if(t%1<.6)R(B,328,121-Math.floor(t*3)%3,1,2,'#fff8');
 if(t<11.6){R(B,308,130,13,2,'#fff3dc');line(B,hand[0]+1,hand[1]-5,hand[0]+3,hand[1]+1,1,'#ffd166')}
 if(stand){const w=wk[0]>0&&wk[0]<1;hand=person(B,px,172,{...sender(),left:1,t,walk:w?t:0,arm:t>14.8&&t<16.6||t>20&&t<21.3?'reach':t>21.4?'wave':'hold',happy:t>17})}
 if(mail){const q=ease(seg(t,20.3,21));B.drawImage(env,Math.round(mix(hand[0]-6,226,q)),Math.round(mix(hand[1]-6,WY+WH-9,q)-Math.sin(q*PI)*5))}
 if(t>11.2&&t<12)for(let i=0;i<8;i++){const a=i*.785,r=(t-11.2)*24;R(B,hand[0]+Math.cos(a)*r,hand[1]+Math.sin(a)*r,2,2,'#ffd166')}
 // dove arrives and lands on the sill
 const ar=ease(seg(t,16.6,19));if(ar>0&&leave<=0){const sit=ar>=1&&t<21.2;const y=mix(44,WY+WH-7,ar);dove(B,mix(192,222,ar),y+(sit?0:Math.sin(t*6)*2),t,{s:mix(.4,1,ar),sit,mail:t>=21});if(t>19.2&&t<21.4)heart(224,96-(t-19.2)*7)}
 glow(B,402,136,64+Math.sin(t*9)*2,'#ff8a3c',.055);glow(B,140,110,60,'#ffd166',.03);
 B.restore();
 // letter close-up
 const le=ease(seg(t,5,5.7))*(1-ease(seg(t,10.6,11.2)));if(le>0){const x=205,y=Math.round(mix(-100,14,le));R(B,x+3,y+3,106,84,'#0006');R(B,x,y,106,84,'#8c5a3a');R(B,x+2,y+2,102,80,'#fff3dc');for(let i=0;i<5;i++)R(B,x+10,y+31+i*9,86,1,'#e6d3ae');text(L(`Dear ${card.name},`,`親愛的${card.name}：`),x+10,y+20,16,'#7a2b2b');
  for(let l=0;l<4;l++){const n=seg(t,6+l*1,7+l*1)*(l==3?50:84);for(let i=0;i<n;i++)if((i+l*5)%13>1)R(B,x+11+i,y+28+l*9+Math.round(Math.sin(i*1.7+l)*1.4),1,1,'#3b4a7a')}
  if(t>9.9){heart(x+90,y+72)}}
 clouds(seg(t,25.6,27))}};
const dist=()=>M.us?Math.round(M.km*.6214).toLocaleString('en-US')+L(' miles',' 英里'):Math.round(M.km).toLocaleString('en-US')+L(' km',' 公里');
const mapS={dur:13.5,lines:()=>[[.8,M.from==place()?L(`Special delivery, right here in ${place()}.`,`特別快遞，就在${place()}！`):L(`Special delivery: ${M.from} to ${place()}.`,`特別快遞：從${M.from}飛往${place()}。`)],[5.5,M.near?L("Not a long trip, so the dove takes the scenic route.","路途不遠，鴿子決定繞點風景路線。"):M.loc?L("Past the lake, over the rooftops and the evening ferry.","飛過湖面、屋頂，還有傍晚的渡輪。"):L("Over mountains, clouds, and a few very confused geese.","飛越高山、雲海，還有幾隻搞不清楚方向的雁鴨。")],[10,L(`${place()}, right on schedule.`,`${place()}，準時抵達！`)]],
 draw(t){const z=t<10.6?mix(6,1,ease(seg(t,.4,3))):mix(1,5,ease(seg(t,11,13.3))),f=t<10.6?M.pa:M.pb;const k=(z-1)/(t<10.6?5:4);
 const p=ease(seg(t,3.2,10)),X=x=>(x-f[0])*z+cl(mix(f[0],W/2,k),W-(W-f[0])*z,f[0]*z),Y=y=>(y-f[1])*z+cl(mix(f[1],H/2,k),H-(H-f[1])*z,f[1]*z);
 R(B,0,0,W,H,'#1f5f8b');B.drawImage(M.mc,X(0),Y(0),W*z,H*z);
 for(let i=0;i<26;i++){const x=hash(i+60)*W,y=hash(i+70)*H,on=Math.floor(t*2+i)%4;if(on<2&&z<1.3)B.drawImage(M.mc,0,0,1,1,0,0,1,1)}
 if(M.loc){const f=.5+.5*Math.sin(t*.35),q=M.at2(mix(47.604,47.62,f),mix(-122.36,-122.49,f)),x=X(q[0]),y=Y(q[1]);R(B,x-6,y,12,3,'#fff');R(B,x-5,y+3,10,1,'#2f7d5b');R(B,x-4,y-2,8,2,'#d9e8f3');R(B,x-1,y-4,2,2,'#2f7d5b');const s=M.at2(47.735,-122.43);if(t>2.6&&t<11&&M.k<1.8){if(card.lang!='zh'){text('Puget',X(s[0]),Y(s[1]),11,'#a9d8ec',{c:1});text('Sound',X(s[0]),Y(s[1])+9,11,'#a9d8ec',{c:1})}}}
 const n=Math.max(12,Math.round(len()/6));for(let i=0;i<n;i++){const q=i/n;if(q>p)break;const[a,b]=M.path(q);R(B,X(a)-1,Y(b),3,3,'#7a1f2466');R(B,X(a)-1,Y(b)-1,3,3,'#d8433b')}
 pin(X(M.pa[0]),Y(M.pa[1]),'#2f8259',0);const arr=t>10?Math.abs(Math.sin((t-10)*6))*5*Math.max(0,1-(t-10)*.7):0;if(!M.unk)pin(X(M.pb[0]),Y(M.pb[1]),'#d8433b',arr);
 if(t>1.6){const same=M.loc||Math.hypot(M.pa[0]-M.pb[0],M.pa[1]-M.pb[1])<30,r=M.pb[0]>=M.pa[0];lab(M.from,X(M.pa[0]),Y(M.pa[1]),same?(r?-1:1):0,0);if(M.from!=place()&&!M.unk)lab(place(),X(M.pb[0]),Y(M.pb[1]),same?(r?1:-1):0,0)}
 const[a,b]=M.path(p),[a2]=M.path(Math.min(1,p+.02)),[a3]=M.path(Math.max(0,p-.02));dove(B,X(a),Y(b)-9+Math.sin(t*6)*1.5,t,{mail:1,left:a2<a3});
 for(let i=0;i<5;i++){const x=((hash(i)*W+t*7*(1+hash(i+3)))%(W+80))-40,y=hash(i+20)*H;B.globalAlpha=.55;disc(B,x,y,7,'#fff');disc(B,x+9,y+2,5,'#fff');disc(B,x-9,y+2,5,'#fff');B.globalAlpha=1}
 snowIn(B,0,0,W,H,t,30);
 if(t>3&&t<11&&M.km>=1){B.save();if(M.loc)B.translate(0,176);const cx=!M.us&&M.pb[0]>M.pa[0]?6:222;R(B,cx,5,92,17,'#0c1b2e');R(B,cx+1,6,90,15,'#fff3dc');const v=M.km*p;const mi=Math.round(v*.6214);const nk=Math.round(v).toLocaleString('en-US');text(M.us?L(mi.toLocaleString('en-US')+(mi==1?' mile':' miles')+' flown',`已飛行 ${mi} 英里`):L(nk+' km flown',`已飛行 ${nk} 公里`),cx+46,17.4+(M.loc?176:0),13,'#7a2b2b',{c:1});B.restore()}
 clouds(Math.max(1-seg(t,0,1.2),seg(t,12.4,13.5)))}};
const len=()=>{let s=0,o=M.path(0);for(let i=1;i<=30;i++){const q=M.path(i/30);s+=Math.hypot(q[0]-o[0],q[1]-o[1]);o=q}return s};
function pin(x,y,c,u){R(B,x-3,y,7,2,'#0005');const Y=y-u;disc(B,x,Y-9,5,'#fff');disc(B,x,Y-9,4,c);R(B,x-1,Y-5,3,5,c);R(B,x-1,Y-10,3,3,'#fff')}
function lab(s,x,y,side){const w=[...s].reduce((a,c)=>a+(c>'\u2e80'?10.2:4.7),8);let X=side<0?x-w-7:side>0?x+8:x-w/2;const Y=side?y-13:y+4;X=cl(X,2,W-w-2);R(B,X,Y,w,13,'#0c1b2e');text(s,X+w/2,Y+9.8,12,'#fff3dc',{c:1})}
const FX=70,FY=26;
const arrive={dur:15,lines:()=>{const d=city()[4].includes('d');const air=card.spot=='airport';return[[.6,air?L(`${place()} Airport, late tonight. One arrival is right on time...`,`${place()}機場，夜深了。有一位旅客準時抵達……`):L(`${place()}, ${hol()?'the same evening':d?'Christmas morning':'Christmas Eve'}. A tap at the window...`,`${place()}，${d?'聖誕節早晨':'平安夜'}。窗邊傳來輕輕的敲擊聲……`)],[5.2,card.two?L('"A letter? For us?"','「有信？給我們的嗎？」'):L('"A letter? For me?"','「有信？給我的嗎？」')],[9.6,L(`${card.name} ${card.two?'open':'opens'} it carefully.`,`${card.name}小心翼翼地打開信。`)]]},
 draw(t){const F=friend(),day=city()[4].includes('d'),zo=1+ease(seg(t,12.4,14.6))*1.6;
 const w=seg(t,3.2,5);const px=mix(232,168,w);
 B.save();if(zo>1)zoomAt(zo,(zo-1)/1.6,px+(card.two?6:-6),128)
 const air=card.spot=='airport';if(air){B.drawImage(rooms.air,0,0);airGlass(t)}else windowBox(B,FX,FY,110,92,rooms.dv,1,t,rooms.cabin||city()[4].includes('s'));
 const inn=ease(seg(t,.7,2.6));
 if(!air){B.save();B.beginPath();B.rect(0,0,FX,H);B.rect(FX+110,0,W,H);B.rect(FX,0,110,FY);B.rect(FX,FY+92,110,H);B.clip();B.drawImage(rooms.fr,0,0);B.restore();
 windowFrame(B,FX,FY,110,92,1,t);if(rooms.cabin&&(card.hobby||'none')=='none'){fire(B,254,135,30,24,t);glow(B,269,124,44+Math.sin(t*9)*2,'#ff8a3c',.06)}if(rooms.cabin)garland(B,FX-14,FY-13,138,t)}
 else{const z=zo,k=(zo-1)/1.6,fx=px+(card.two?6:-6),bx=x=>(x-fx)*z+mix(fx,W/2,k),by=y=>(y-128)*z+mix(128,H/2,k);text(L('DEPARTURES','出境航班'),bx(275),by(26.5),11*z,'#fff3dc',{c:1});for(let i=0;i<4;i++)text(L('DELAYED','延誤'),bx(293),by(36.5+i*9),9*z,'#ff8a3c',{c:1})}
 dove(B,mix(40,138,inn)+(inn<.35?0:0),mix(30,FY+85,inn)+(inn<1?Math.sin(t*6)*2:0),t,{mail:t<5.3,sit:inn>=1,s:mix(.5,1,inn)});
 tree(B,36,164,92,t+2);gift(B,14,170,16,12,'#ffd166','#d8433b');gift(B,48,172,14,15,'#2f8259','#fff3dc');
 const mv=w>0&&w<1;if(card.two)person(B,px+25,172,{...friend('2'),left:1,t:t+.7,walk:mv?t+.2:0,arm:t>9.8?'hold':t>6&&t<8.4?'wave':'down',happy:t>5.9});
 if(!isReply()){const bx=px+(card.two?48:26),bk=barks()&&(t>2.3&&t<2.95||t>3.15&&t<3.8);pet(B,card.pet,bx,182-(bk?Math.abs(Math.sin((t-2.3)*14))*3:0),t,mv?t:0);if(bk)woof(Math.min(bx+2,302),156,t)}
 const op=t>9.6,hs=person(B,px,174,{...F,left:1,t,walk:w>0&&w<1?t:0,arm:t>5.2&&t<5.9?'reach':t>5.9?'hold':'down',arm2:t>5.9?'hold':'down',happy:t>5.9});
 const hy=174-(F.age=='kid'?46:60);
 if(t>2.6&&t<3.8){bubble(px,hy-1,'!');if(card.two)bubble(px+25,172-(card.age2=='kid'?47:61),'!')}
 if(t>=5.3){const q=ease(seg(t,5.3,6)),x=mix(147,hs[0],q),y=mix(FY+86,hs[1],q);if(!op)B.drawImage(env,Math.round(x-7),Math.round(y-6));else{const u=ease(seg(t,9.6,10.8));glow(B,x,y-6,10+u*26,'#ffd166',.12*u+.03);R(B,x-7,y-3,14,8,'#cfae82');R(B,x-6,y-3-u*9,12,10,'#fffdf4');for(let i=0;i<3;i++)R(B,x-4,y-1-u*9+i*2,8,1,'#c9a0a0');B.drawImage(env,0,2,12,6,Math.round(x-7),Math.round(y),14,6);
  for(let i=0;i<26;i++){const q=((t-9.6)*.5+hash(i))%1;if(t-9.6<hash(i)*.8)continue;const an=-PI/2+(hash(i+9)-.5)*2.4,r=q*62;B.globalAlpha=1-q;R(B,x+Math.cos(an)*r,y-6+Math.sin(an)*r,2,2,LC[i%5]);B.globalAlpha=1}}}
 if(t>6.2&&t<8.6){heart(px-2,hy-(t-6.2)*5);heart(px+9,hy+3-(t-6.2)*4,'#ffd166')}
 if(day)glow(B,125,150,60,'#ffd9a0',.05);else glow(B,36,110,55,'#ffd166',.04);
 B.restore();
 const wh=seg(t,13.4,14.9);if(wh>0){B.globalAlpha=Math.floor(wh*6)/6;R(B,0,0,W,H,'#fff7d6');B.globalAlpha=1}
 clouds(1-seg(t,0,1.1))}};
let lan=[],finBG;
function buildFin(){const[c,g]=mk(W,H);dither(g,0,0,W,150,['#0a1734','#10294f','#174a6b','#2a7384']);for(let i=0;i<120;i++)R(g,hash(i)*W,hash(i+77)*110,1,1,i%4?'#9fc3d8':'#fff');finBG=c}
const[fl,FG]=mk(W,H);
function buildLand(){const g=FG;for(let x=0;x<W;x++){const y=118+Math.abs(((x*1.1+20)%90)-45)*.62+hash(x)*2;R(g,x,y,1,90,'#24506b');R(g,x,y,1,7+hash(x+9)*5,'#cfe3f2')}
 for(let x=0;x<W;x++){const y=146+Math.sin(x*.022+1)*8;R(g,x,y,1,60,'#b9d6e6')}
 for(const[x,y,c]of[[16,152,'#b5383a'],[48,150,'#c9804a'],[252,146,'#3a6f9e'],[286,150,'#b5383a']]){R(g,x,y-14,22,14,c);R(g,x+17,y-14,5,14,'#0003');for(let j=0;j<9;j++)R(g,x-3+j*1.2,y-14-j,28-j*2.4,1,'#fff');R(g,x+15,y-26,4,7,'#6b4130');R(g,x+3,y-10,5,5,'#ffd166');R(g,x+12,y-10,5,5,'#ffd166');R(g,x+8,y-6,4,6,'#4a2b22')}
 for(const[x,y,h]of[[4,160,26],[80,154,22],[242,152,20],[312,158,28]]){for(let j=0;j<h;j++){const q=(j/h*3%1*.5+j/h)*h*.28;R(g,x-q,y-h+j,q*2+1,1,j%Math.round(h/3)<2?'#eaf4fa':'#1d5a44')}}
 for(let x=0;x<W;x++){const y=166+Math.cos(x*.02+3)*-5;R(g,x,y,1,40,'#eaf4fa');R(g,x,y+16+Math.sin(x*.05)*3,1,30,'#d3e6f0')}
 // snowman
 disc(g,276,178,9,'#ffffff');disc(g,276,164,6,'#ffffff');R(g,280,174,4,9,'#cfe3f2');R(g,271,155,11,3,'#1b1420');R(g,273,149,7,6,'#1b1420');R(g,273,163,1,2,'#1b1420');R(g,277,163,1,2,'#1b1420');R(g,269,165,4,2,'#ff9f43');R(g,270,169,12,3,'#d8433b')}
// Adds "Dear ..." and "Merry Christmas!" only when the message does not already have its own greeting or wish.
const hol=()=>card.hol||card.team; // "Happy Holidays" cards
const letter=()=>{const m=card.msg.trim(),own=/^(dear\b.*|[^\n]{1,30}[:：])\s*(\n|$)/i.test(m),wish=(hol()?/happy (holiday|new year)|佳節|新年/i:/merry (christmas|xmas)|聖誕|圣诞/i).test(m);return(own?'':L(`Dear ${card.name.replace(/^the /i,'')},`,`親愛的${card.name}：`)+'\n')+m+(wish?'\n\n':'\n\n'+(hol()?L('Happy Holidays!','佳節愉快！'):L('Merry Christmas!','聖誕快樂！'))+'\n')+card.from};
const finale={dur:1e9,lines:()=>[[0,letter()]],
 draw(t){B.drawImage(finBG,0,0);
 for(let i=0;i<14;i++)if(Math.floor(t*3+i*1.7)%5==0){const x=hash(i+33)*W|0,y=hash(i+44)*80|0;R(B,x-1,y,3,1,'#fff');R(B,x,y-1,1,3,'#fff')}
 B.save();B.globalCompositeOperation='lighter';for(const[c,y0,a,s]of[['#2fd39a',58,20,.7],['#3fb7e0',42,16,-.5],['#c65fb0',30,12,.4]])for(let x=0;x<W;x+=2){const y=y0+Math.sin(x*.021+t*s)*a+Math.sin(x*.05-t*s*.7)*6,h=20+Math.sin(x*.09+t)*9;for(let k=0;k<4;k++){B.globalAlpha=.05+k*.035;R(B,x,y-h+k*h/3.4,2,h/3,c)}}B.restore();
 const lanN=Math.min(16,t*1.3);for(let i=0;i<lanN;i++){const v=7+hash(i)*6,q=(t*v+hash(i+3)*230)%230,x=hash(i+8)*W+Math.sin(t*.5+i)*8;lantern(x,160-q,.6+hash(i+5)*.4)}
 lan=lan.filter(l=>t-l.t<14&&t>=l.t);for(const l of lan)lantern(l.x+Math.sin(t+l.x)*5,l.y-(t-l.t)*16,1);
 B.drawImage(fl,0,0);
 const lit=seg(t,.8,4);tree(B,160,176,116,t,lit,1);glow(B,160,120,Math.round(70*lit),'#ffd166',.03);
 gift(B,128,180,18,13,'#5fa8d8','#fff3dc');gift(B,176,181,16,17,'#d8433b','#ffd166');gift(B,148,184,17,10,'#ffd166','#2f8259');
 const pal=partner();if(pal)person(B,70,186,{...pal,t:t+.8,arm:(t+2)%6<3.4?'wave':'down',happy:1});person(B,98,188,{...sender(),t,arm:t%6<3.4?'wave':'down',happy:1});if(card.two)person(B,240,186,{...friend('2'),t:t+1.1,left:1,arm:(t+3)%6<3.4?'wave':'down',happy:1});person(B,card.two?212:222,188,{...friend(),t:t+.5,left:1,arm:(t+1.5)%6<3.4?'wave':'down',happy:1});
 if(!isReply())pet(B,card.pet,card.two?190:250,card.two?195:192,t);
 const a=t*.55;dove(B,160+Math.cos(a)*120,70+Math.sin(a*2)*18,t,{left:Math.sin(a)>0});
 snowIn(B,0,0,W,H,t,90);
 const u=ease(seg(t,1.2,2.6));if(u>0)text(hol()?L('Happy Holidays','佳節愉快'):L('Merry Christmas','聖誕快樂'),W/2,mix(-10,38,u),46,'#fff3dc',{c:1,sh:'#a52e33'});
 const wh=1-seg(t,0,1.2);if(wh>0){B.globalAlpha=Math.ceil(wh*6)/6;R(B,0,0,W,H,'#fff7d6');B.globalAlpha=1}}};
function lantern(x,y,s){const w=Math.round(9*s),h=Math.round(12*s);glow(B,x,y,Math.round(w*1.3),'#ff8a3c',.1);R(B,x-w/2,y-h/2,w,h,'#ffb35c');R(B,x-w/2+1,y-h/2-1,w-2,1,'#e0785a');R(B,x-w/2+1,y,w-2,h/2-1,'#ffe28a');R(B,x-w/2+1,y+h/2,w-2,1,'#b5542f')}
const title={dur:1e9,lines:()=>[[0,L(`A letter is on its way to ${card.name} in ${place()}. Turn the sound on for this one.`,`一封給${card.name}的信，正飛往${place()}。記得打開聲音喔！`)]],
 draw(t){B.drawImage(rooms.title,0,0);snowIn(B,0,0,W,H,t,110);const y=100+Math.sin(t*2)*3;B.save();B.translate(12,0);R(B,162,y-26,98,62,'#0005');R(B,160,y-30,96,60,'#fff3dc');for(let i=0;i<30;i++){R(B,160+i*1.6,y-30+i,2,1,'#cfae82');R(B,254-i*1.6,y-30+i,2,1,'#cfae82')}R(B,160,y+28,96,2,'#cfae82');disc(B,208,y,9,'#d8433b');disc(B,208,y,7,'#b5383a');heart(208,y-1,'#fff3dc');text(L(`For ${card.name}`,`給${card.name}`),220,y+24,16,'#7a2b2b',{c:1,mx:340});dove(B,276,y-26,t*.6,{left:1});B.restore();text(hol()?L('Holiday dove mail','佳節飛鴿傳書'):L('Christmas dove mail','聖誕飛鴿傳書'),W/2,34,38,'#fff3dc',{c:1,sh:'#a52e33'})}};
