/* ============ people ============ */
const SK=[['#f7cfa8','#dba27c'],['#edb98d','#c98f66'],['#c98d5e','#a06b43'],['#8a5a3c','#65402a']];
const EY={brown:'#8a4a22',hazel:'#a5852f',lightbrown:'#b8763a',green:'#2f9a57',blue:'#2f86dc',grey:'#7f93a8'};
const HR={black:['#241d2b','#473b52'],brown:['#5b3524','#7f4e33'],blonde:['#d9a441','#f2cc6b'],red:['#a8431f','#d0642f'],grey:['#a9b0bb','#d2d8df'],bald:['#4a3428','#6b4d3a']}; // bald: only used for eyebrows and beard;
const [pT,pG]=mk(80,96);
function person(g,x,y,o){
 const c=pG;c.clearRect(0,0,80,96);c.save();c.translate(38,88);
 const kid=o.age=='kid',old=o.age=='senior',L=kid?9:17+(o.tall||0),TT=kid?12:17,[sk,skd]=SK[o.skin||0],bald=o.hair=='bald',[hr,hh]=HR[bald&&old?'grey':o.hair],top=o.top,td=o.topD,f=o.who=='f';
 const wk=o.walk?Math.sin(o.walk*11):0,hip=o.sit?-15:-L,bob=o.walk?Math.round(Math.abs(wk)):Math.round(Math.sin((o.t||0)*2)*.5+.5),sh=hip-TT-(o.sit?0:bob)+(old?1:0),hy=sh-16;
 const pc=o.pants||'#2f3f66',pd='#22304f';
 const leg=(dx,sw,col)=>{if(o.sit){line(c,dx-1,hip+1,dx+8,hip+1,5,col);line(c,dx+8,hip+2,dx+8,-3,5,col);R(c,dx+6,-3,8,3,'#4a2b22')}else{line(c,dx,hip,dx+sw*4,-3,5,col);R(c,dx+sw*4-2,-3-(sw>0?0:0),8,3,'#4a2b22')}};
 const S0=[1,sh+4],arm=(p,col,dx)=>{let e,h;const w=Math.sin((o.t||0)*9);
  if(p=='write'){e=[5,sh+11];h=[13+w*1.5,sh+12]}else if(p=='reach'){e=[8,sh+3];h=[13,sh-5]}else if(p=='hold'){e=[4,sh+11];h=[12,sh+8]}else if(p=='wave'){e=[8,sh+5];h=[11+w*2,sh-5]}else{e=[0,sh+9];h=[1-wk*3,sh+15]}
  if(kid&&p!='wave'&&p!='reach'){h[1]-=3;e[1]-=2}
  line(c,S0[0]+dx,S0[1],e[0]+dx,e[1],5,col);line(c,e[0]+dx,e[1],h[0]+dx,h[1],4,col);R(c,h[0]+dx-1,h[1]-2,4,4,sk);return h};
 const st=bald?'':o.style;if(st){const n={medium:15,long:25,verylong:37}[st];if(n){R(c,-11,hy+2,8,n,hr);R(c,-10,hy+2+n,6,1,hr)}}else if(f&&!old&&!bald)R(c,-10,hy+2,7,kid?17:24,hr);
 arm(o.arm2||'down',td,-3);
 leg(-3,-wk,pd);leg(2,wk,pc);
 R(c,-7,sh+1,14,TT,top);R(c,-6,sh,12,2,top);R(c,-7,sh+2,3,TT-1,td);
 // clothes: young people and kids get patterned sweaters, middle-aged a cardigan over a shirt, seniors a scarf
 const cr='#fff3dc';if(o.wear=='cardigan'){R(c,0,sh,5,TT-1,cr);R(c,2,sh+4,1,1,td);R(c,2,sh+8,1,1,td);R(c,2,sh+12,1,1,td);R(c,-1,sh,1,TT-1,td);R(c,5,sh,1,TT-1,td)}
 else if(o.pat==1){R(c,-7,sh+6,14,2,cr);R(c,-7,sh+10,14,2,cr)}
 else if(o.pat==2){R(c,1,sh+5,1,1,cr);R(c,0,sh+6,3,1,cr);R(c,-1,sh+7,5,1,cr);R(c,0,sh+8,3,1,cr);R(c,-2,sh+9,7,1,cr);R(c,1,sh+10,1,2,cr)}
 else for(let i=-6;i<7;i+=2){R(c,i,sh+8,1,1,cr);R(c,i+1,sh+9,1,1,cr);R(c,i,sh+10,1,1,cr)}
 R(c,-7,hip-1,14,2,td);if(f&&!o.sit)R(c,-8,hip-1,16,5,td);
 R(c,-3,sh-2,8,3,skd);if(o.wear=='scarf'){R(c,-6,sh-1,13,4,o.scarf);R(c,2,sh+3,4,8,o.scarf);R(c,2,sh+10,4,1,cr);R(c,-6,sh+2,13,1,'#0002')}
 R(c,-8,hy+1,17,13,sk);R(c,-7,hy,15,15,sk);R(c,-8,hy+10,3,4,skd);
 // hair, or a bare head with a little shine
 if(bald){R(c,-8,hy-2,17,4,sk);R(c,-7,hy-4,15,2,sk);R(c,-5,hy-5,11,1,sk);R(c,-8,hy-1,2,9,skd);R(c,-7,hy-3,1,2,skd);R(c,1,hy-3,4,1,'#fff6e8');R(c,5,hy-2,1,1,'#fff6e8');const bw=(HR[o.bc]||[hr])[0];R(c,0,hy+3,3,1,bw);R(c,5,hy+3,3,1,bw)}else if(st=='curly'){ // short curls
  for(const[x,y,q]of[[-6,0,4],[-3,-2,4],[2,-3,4],[6,-1,3],[-8,4,3],[-8,8,3],[-6,3,3],[0,0,3],[5,1,2]])disc(c,x,hy+y,q,hr);
  for(const[x,y]of[[-7,-2],[-4,-4],[1,-5],[5,-3],[-9,3],[-6,1],[-1,-2],[3,-1],[-9,8]]){R(c,x,hy+y,2,1,hh);R(c,x+2,hy+y+1,1,1,hh)}
 }else if(st){R(c,-9,hy-3,18,6,hr);R(c,-8,hy-5,15,3,hr);R(c,-5,hy-4,9,1,hh);R(c,-7,hy-2,4,1,hh);R(c,-1,hy+3,3,2,hr);R(c,4,hy+3,2,1,hr);
  const n={short:8,medium:15,long:23,verylong:35}[st]||8;R(c,-9,hy,5,Math.min(n,14),hr);if(st=='short')R(c,2,hy-6,5,2,hr);else{R(c,-11,hy+3,6,n,hr);R(c,-10,hy+5,1,n-5,hh);R(c,-8,hy+8,1,n-9,hh)}
}else{
 R(c,-9,hy-3,18,6,hr);R(c,-8,hy-5,15,3,hr);R(c,-9,hy,5,f?14:8,hr);R(c,-5,hy-4,9,1,hh);R(c,-7,hy-2,4,1,hh);
 R(c,-1,hy+3,3,2,hr);R(c,4,hy+3,2,1,hr);if(!f)R(c,2,hy-6,5,2,hr);
 if(f&&old)disc(c,-7,hy-6,4,hr);if(f&&kid){R(c,-12,hy-1,4,4,'#d8433b');R(c,-13,hy+3,5,9,hr)}
 if(f&&!old){R(c,-10,hy+4,5,kid?10:20,hr);R(c,-9,hy+6,1,8,hh)}}
 if(o.hat=='cap'){const k='#2b4a78',d='#1c3354',l='#4a70a6';R(c,-9,hy-3,18,5,k);R(c,-8,hy-5,16,2,k);R(c,-6,hy-7,13,2,k);R(c,-9,hy-3,3,5,d);R(c,-5,hy-6,8,1,l);R(c,1,hy-5,1,7,d);R(c,-1,hy-8,3,1,l);R(c,-9,hy+1,18,1,d);R(c,5,hy+1,10,2,d);R(c,5,hy,9,1,l)}
 R(c,-4,hy+7,3,4,sk);R(c,-3,hy+8,1,2,skd);
 const bl=((o.t||0)+(f?1.3:0))%3.4<.12;
 if(o.spec){for(const a of[-2,4]){R(c,a+1,hy+4,4,7,'#4a3140');R(c,a,hy+5,6,5,'#4a3140');R(c,a+1,hy+5,4,5,'#eef8fc')}R(c,-5,hy+6,3,1,'#4a3140')}
 const ey=EY[o.eye];for(const a of o.spec?[1,7]:[1,6]){if(bl)R(c,a,hy+8,o.spec?1:2,1,'#2a2230');else if(o.spec){if(ey){R(c,a-1,hy+6,2,3,ey);R(c,a-1,hy+6,2,1,'#2a2230')}else R(c,a,hy+6,1,3,'#2a2230')}else{R(c,a,hy+6,2,!kid&&/must|goat|beard|trim/.test(o.beard)?3:4,'#2a2230');if(ey)R(c,a,hy+7,2,2,ey);R(c,a,hy+6,1,1,'#fff')}}
 if(old){R(c,0,hy+11,2,1,skd);R(c,6,hy+11,2,1,skd)}
 R(c,-1,hy+11,2,1,'#e58a74');R(c,7,hy+11,2,1,'#e58a74');
 // facial hair: jaw first, then chin, then mustache; the mouth is drawn on top. Kids never get any.
 const bd=kid?'none':o.beard,fh=bd=='mustache'||bd=='goatee'||bd=='beard'||bd=='trim';
 { const[hr,hh]=HR[o.bc]||HR[bald&&old?'grey':o.hair]; // beard color can differ from the hair
 if(bd=='stubble'||bd=='trim'){c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=bd=='trim'?.82:.42;R(c,-5,hy+9,3,4,hr);R(c,-4,hy+12,12,3,hr);R(c,7,hy+11,2,3,hr);R(c,1,hy+10,7,2,hr);c.restore();c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=bd=='trim'?.5:.55;for(let x=-5;x<9;x++)for(let y=9;y<15;y++)if((x+y)%2==0&&(y>11||x<-2||y>9&&x>0))R(c,x,hy+y,1,1,bd=='trim'?hh:hr);c.restore()}
 if(bd=='beard'){R(c,-5,hy+10,3,4,hr);R(c,-4,hy+12,12,3,hr);R(c,-3,hy+14,11,3,hr);R(c,-1,hy+17,8,1,hr);R(c,7,hy+11,2,4,hr);R(c,-2,hy+14,1,2,hh);R(c,1,hy+15,3,1,hh);R(c,5,hy+16,1,1,hh)}
 if(bd=='goatee'){R(c,1,hy+12,1,3,hr);R(c,7,hy+12,1,3,hr);R(c,1,hy+14,7,2,hr);R(c,2,hy+16,5,1,hr);R(c,3,hy+15,2,1,hh)}
 if(fh&&bd!='trim'){R(c,1,hy+10,7,2,hr);if(bd=='mustache'){R(c,0,hy+11,2,2,hr);R(c,7,hy+11,2,2,hr)}R(c,2,hy+10,2,1,hh)}}
 const mc=fh?'#d9695a':'#8c3b30';if(o.happy){R(c,3,hy+12,4,fh?1:2,mc)}else{R(c,3,hy+12,3,1,mc)}
 const h=arm(o.arm||'down',top,0);c.restore();
 const ol=outline(pT,'#1b1420');g.save();g.translate(Math.round(x),Math.round(y));if(o.left)g.scale(-1,1);
 for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(ol,-38+a,-88+b);g.drawImage(pT,-38,-88);g.restore();
 return[x+(o.left?-h[0]:h[0]),y+h[1]]}
const ME={who:'m',age:'young',hair:'black',skin:0,spec:true,top:'#2f7d5b',topD:'#1f5b45'};
// Each friend keeps the same outfit every time, picked from their name and city, so nobody needs a new link for it.
const TOPS=[['#d8433b','#a52e33'],['#3f7fb5','#2c5d8a'],['#d99a2b','#ad7419'],['#8a4a7d','#65345c'],['#d9693b','#ab4c27'],['#3d8f96','#2a6b72'],['#9c3f4f','#742b3a']],PANTS=['#43506b','#4a4038','#3d4a3f','#5a4650'];
const look=n=>({who:card['who'+n],age:card['age'+n],hair:card['hair'+n],skin:+card['skin'+n]||0,beard:card['beard'+n],style:card['style'+n],hat:card['hat'+n],bc:card['bc'+n],eye:card['eye'+n],spec:card['spec'+n]});
const outfit=(who,city,n)=>{let h=7;for(const c of who+city)h=(h*31+c.codePointAt(0))%9973;h+=n=='2'||n=='3'?3:0;const[top,topD]=TOPS[h%7],age=card['age'+n];return{top,topD,pants:PANTS[h%4],pat:h%3,tall:h%5-2,wear:age=='mid'?'cardigan':age=='senior'?'scarf':'',scarf:TOPS[(h+3)%7][0]}};
// card.g=='to' marks a reply: the friend writes, and the sender's own character receives it
const isReply=()=>card.g=='to';
const friend=(n='')=>isReply()?ME:({...look(n),...outfit(card.name,card.city,n)});
const partner=()=>isReply()&&card.two0?({...look('3'),...outfit(card.from,card.src||'','3')}):null; // a couple writes back together
const sender=()=>isReply()?({...look('0'),...outfit(card.from,card.src||'','0')}):ME;

