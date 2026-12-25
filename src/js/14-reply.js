/* ============ reply ============ */
// Swaps the two sides of the card: the friend becomes the writer, and the letter flies back to where it came from.
function replyCard(){if(card.team){const p=crew()[+$('rwho').value||0],c={name:writer(),from:p.name,hol:true,lang:card.lang,msg:$('rmsg').value.trim(),g:'to',city:origin()[0],src:p.place,ll0:p.la+','+p.lo};LK.forEach(k=>c[k+'0']=p[k]);return c}
 const h=replyBase();if(card.hol)h.hol=true;return h}
function replyBase(){const c={name:isReply()?card.from:writer(),from:card.name,lang:card.lang,msg:$('rmsg').value.trim()};
 if(isReply()){c.city=card.src;if(card.ll0)c.ll=card.ll0;LK.forEach(k=>c[k]=card[k+'0']);if(card.two0){c.two=true;LK.forEach(k=>c[k+'2']=card[k+'3'])}}
 else{c.g='to';c.city=origin()[0];c.src=card.city;if(card.ll)c.ll0=card.ll;LK.forEach(k=>c[k+'0']=card[k]);if(card.two){c.two0=true;LK.forEach(k=>c[k+'3']=card[k+'2'])}}
 return c}
const rwords=()=>{const n=isReply()?card.from:writer();$('rlab').textContent=L(`Write back to ${n}`,`回信給${n}`);$('rsend').textContent=L('Copy the link','複製連結');$('rshare').textContent=L('Share','分享');$('rshare').hidden=!(navigator.share&&solo);$('rsee').textContent=before?L('Back to my letter','回到我的信'):L('See it first','先看看');$('rnote').textContent='';$('rwho').hidden=!card.team;if(card.team&&!$('rwho').options.length)crew().forEach((p,i)=>$('rwho').append(new Option(L(`I'm ${p.name}`,`我是${p.name}`),i)))};
$('reply').onclick=()=>{$('back').hidden=false;$('reply').hidden=true;rwords();if(!$('back').hidden)$('rmsg').focus()};
$('rmsg').oninput=()=>$('rnote').textContent='';
const needWords=()=>{if($('rmsg').value.trim())return false;$('rnote').textContent=L('Write a few words first.','先寫幾句話吧。');$('rmsg').focus();return true};
$('rsee').onclick=()=>{if(before){card=before;before=null}else{if(needWords())return;const c=replyCard();before=card;card={...SAMPLES[0],...c}}audio();buildAll();go(before?1:4);$('unsee').hidden=!before};
$('unsee').onclick=()=>{card=before||card;before=null;$('unsee').hidden=true;buildAll();go(4);$('back').hidden=false;$('reply').hidden=true;rwords()};
const replyLink=()=>{if(needWords())return;if(!solo){$('rnote').textContent=L('Reply links work on the live site. Here you can preview it.','回信連結在正式網站上才能使用，這裡可以先預覽。');return}
 const c=replyCard();return{name:c.name,url:location.origin+location.pathname+'#dove'+plain(enc(c))}};
$('rsend').onclick=async()=>{const l=replyLink();if(!l)return;try{await navigator.clipboard.writeText(l.url);$('rnote').textContent=L(`Copied. Now paste it in a message to ${l.name}.`,`已複製，貼到訊息裡傳給${l.name}吧。`)}catch(e){$('rnote').textContent=l.url}};
$('rshare').onclick=async()=>{const l=replyLink();if(l)try{await navigator.share({text:l.url})}catch(e){}};
// keep an unsent reply if the page is closed
const DK=()=>'dove-reply:'+card.name+':'+card.from,draft=()=>{try{$('rmsg').value=localStorage.getItem(DK())||''}catch(e){}};draft();
$('rmsg').addEventListener('input',()=>{try{localStorage.setItem(DK(),$('rmsg').value)}catch(e){}});
const hot=window.claude?.hot;hot?.snapshot?.(()=>{const c={...card};FI.forEach(k=>c[k]=$(k).value);CH.forEach(k=>c[k]=$(k).checked);return{card:c}});
fill();
const boot=async d=>{if(shortKey&&!packed())try{await openShort(shortKey);fill();draft()}catch(e){showCut();return}
 if(d?.card){card={...SAMPLES[0],...d.card};fill();if(!card.name)card.name='Friend'}
 try{await Promise.race([Promise.all([document.fonts.load('40px "Jersey 10"'),document.fonts.load('40px "Dove Pixel TC"','聖')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 [wm,um,pm]=await Promise.all([load(WORLD_PNG),load(US_PNG),load(PS_PNG)]);buildFin();buildLand();buildAll();ready=true;go(sc)};
if(hot?.ready)hot.ready(boot);else boot({});
requestAnimationFrame(loop);
window.dovemail={person,seek(s,t){go(s);st=t;shown='';const h=window.__hold;frame(0);typed=1e4;frame(0)},set(c){card={...card,...c};fill();buildAll()},albers};
