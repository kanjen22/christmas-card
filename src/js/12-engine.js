/* ============ engine ============ */
let before=null,sc=0,st=0,last=0,ready=false,shown='',full='',typed=0;
function go(i){SC=card.team?SCT:SC1;$('start').textContent=L('Open the letter','打開信件');sndLabel();sc=i;st=0;shown='';lan=[];$('start').hidden=i!=0;$('skip').textContent=i==4?L('Play again','再看一次'):L('Skip scene','跳過');$('skip').hidden=i==0;$('reply').hidden=i!=4||!!before;$('unsee').textContent=L('Back to my letter','回到我的信');$('reply').textContent=L('Send a dove back','回一封信');if(i!=4)$('back').hidden=true;if(i>0&&ac)music(hol()?(i==4?'j':'a'):i==4?'w':'s')}
function frame(dt){const p=st;st+=dt*(SC[sc].rate?.(st)||1);let s=SC[sc];if(ac)for(const[a,b,k]of card.team?CUET:CUE)if(a==sc&&p<b&&st>=b&&(k!='woof'||barks()))sfx[k]();if(st>=s.dur&&sc<4){go(sc+1);s=SC[sc]}
 let L='';for(const[a,b]of s.lines())if(st>=a)L=b;if(L!=shown){shown=L;full=L;typed=sc==0?L.length:0}
 if(typed<full.length||$('say').textContent!=full){typed=Math.min(full.length,typed+dt*(sc==4?46:38));$('say').textContent=full.slice(0,Math.floor(typed))}
 render()}
function render(){texts=[];B.setTransform(1,0,0,1,0,0);B.globalAlpha=1;SC[sc].draw(st);T.imageSmoothingEnabled=false;T.drawImage(buf,0,0,W*S,H*S);
 for(const[s,x,y,z,c,o]of texts){let q=z*S*(/[\u2e80-\u9fff]/.test(s)?.84:1);T.font=`${q}px "Jersey 10","Dove Pixel TC","Noto Sans TC","PingFang TC","Microsoft JhengHei",monospace`;const m=T.measureText(s).width,mx=o.mx||(o.c?W*S*.94:340);if(m>mx)T.font=T.font.replace(q+'px',q*mx/m+'px');T.textAlign=o.c?'center':'left';if(o.sh){T.fillStyle=o.sh;T.fillText(s,x*S,y*S+6)}T.fillStyle=c;T.fillText(s,x*S,y*S)}}
function loop(n){const dt=Math.min(.1,(n-last)/1000);last=n;if(ready&&!window.__hold)frame(dt);requestAnimationFrame(loop)}
$('start').onclick=()=>{audio();go(1)};
$('skip').onclick=()=>{audio();go(sc==4?1:sc+1)};
// The label always says what pressing the button will do. The first press starts the music, it never mutes it.
const VOL=1.3,sndLabel=()=>$('snd').textContent=!ac?L('Play music','播放音樂'):on?L('Mute','靜音'):L('Unmute','取消靜音');
$('snd').onclick=()=>{if(!ac){audio();music(hol()?(sc==4?'j':'a'):sc==4?'w':'s')}else{on=!on;mast.gain.value=on?VOL:0;audio()}sndLabel()};
$('cv').onclick=e=>{if(sc!=4)return;const r=$('cv').getBoundingClientRect();lan.push({x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H,t:st})};

