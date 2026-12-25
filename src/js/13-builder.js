/* ============ builder ============ */
const LK=['who','age','hair','skin','beard','eye','spec','style','bc','hat'],XK=['style','bc','hol','team','g','src','ll','ll0','two0',...LK.map(k=>k+'0'),...LK.map(k=>k+'3')];
const FI=['name','city','who','age','hair','skin','beard','hat','eye','from','lang','spot','pet','hobby','house','msg','who2','age2','hair2','skin2','beard2','hat2','eye2'],CH=['spec','two','spec2'];
const rules=()=>{for(const n of['','2'])$('beard'+n).disabled=$('age'+n).value=='kid';$('second').hidden=!$('two').checked};
for(const[l,f]of[['United States',c=>/[ul]/.test(c[4])||c[0]=='Honolulu, HI'],['Worldwide',c=>!/[ul]/.test(c[4])&&c[0]!='Honolulu, HI']]){const g=document.createElement('optgroup');g.label=l;CITIES.filter(f).forEach(c=>g.append(new Option(c[0],c[0])));$('city').append(g)}
const fill=()=>{FI.forEach(k=>$(k).value=card[k]);CH.forEach(k=>$(k).checked=!!card[k]);rules()},read=()=>{FI.forEach(k=>card[k]=$(k).value.trim());CH.forEach(k=>card[k]=$(k).checked);card.name=card.name||'Friend';card.from=card.from||'Kevin'};
SAMPLES.forEach(s=>{const b=document.createElement('button');b.type='button';b.textContent=`${s.name}, ${s.city.split(',')[0]}`;b.onclick=()=>{card={...s};fill();play()};$('pre').append(b)});
function play(){before=null;$('unsee').hidden=true;audio();if(ready)buildAll();go(1);document.querySelector('.game').scrollIntoView({behavior:'smooth',block:'start'})}
for(const k of['age','age2','two'])$(k).addEventListener('change',rules);
$('f').onsubmit=e=>{e.preventDefault();for(const k of XK)delete card[k];read();play()};
const enc=o=>btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),dec=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
// A friend's card lives entirely in the link after "#c=", so nothing about them is stored on the site.
// Chat apps stop underlining a link at characters like "-" or "=", which cuts the letter off.
// So links now hold only letters and digits: "z" is the escape for the two base64 symbols (z0 = z, z1 = -, z2 = _).
// The older "#c=" and "#card-" links still open.
const plain=t=>t.replace(/z/g,'z0').replace(/-/g,'z1').replace(/_/g,'z2'),unplain=t=>t.replace(/z([012])/g,(m,k)=>'z-_'[k]);
const packed=()=>{const h=location.hash,a=/^#dove([A-Za-z0-9]+)/.exec(h),b=/^#(?:c=|c%3D|card-)([\w-]+)/i.exec(h);return a?unplain(a[1]):b?b[1]:''};let broken=/^#(c|dove)/.test(location.hash);
const applyCard=d=>{for(const k of[...FI,...CH,...XK])if(k in d&&k!='team')card[k]=/^spec|^two|^hol/.test(k)?!!d[k]:String(d[k]).slice(0,600);for(const n of['','2',...('who0'in d?['0']:[]),...(d.two0?['3']:[])]){if(!SK[+card['skin'+n]])card['skin'+n]='0';if(!HR[card['hair'+n]])card['hair'+n]='black'}if(Array.isArray(d.team))card.team=d.team.slice(0,12).map(x=>String(x).slice(0,80));document.body.classList.add('card')};
if(packed())try{applyCard(dec(packed()));broken=false}catch(e){broken=true}
const showCut=()=>{document.body.classList.add('card');$('cut').hidden=false};if(broken)showCut();
// Short links: "?c=KEY" opens cards/<id>.txt, which is encrypted. The key is only in the link, so the public file can't be read without it.
const shortKey=(/[?&]c=([A-Za-z0-9]{12,40})(?:&|$)/.exec(location.search)||[])[1];if(shortKey&&!packed())document.body.classList.add('card');
async function openShort(k){const sha=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),id=[...await sha('id:'+k)].slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('');
 const q=await fetch(location.pathname.replace(/(holiday\/)?(index\.html)?$/,'')+'cards/'+id+'.txt');if(!q.ok)throw 0;const raw=Uint8Array.from(atob((await q.text()).trim()),c=>c.charCodeAt(0));
 const key=await crypto.subtle.importKey('raw',await sha('key:'+k),'AES-GCM',false,['decrypt']);applyCard(JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},key,raw.slice(12)))))}
// Pasting another friend's link into the same tab only changes the part after #, so load that card.
addEventListener('hashchange',()=>{if(packed())location.reload()});
const solo=window.top===window;$('copy').hidden=!solo;
// a one-person link leaves the second person out, to stay short
const slim=c=>Object.fromEntries(Object.entries(c).filter(([k])=>c.two||!/2$|^two$/.test(k)));
$('copy').onclick=async()=>{read();const u=location.href.split('#')[0]+'#dove'+plain(enc(slim(card)));try{await navigator.clipboard.writeText(u);$('note').textContent=`Link for ${card.name} copied.`}catch(e){$('note').textContent=u}};
