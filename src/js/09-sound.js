/* ============ sound ============ */
let ac,mast,tune=null,ti=0,tn=0,beat=0,on=true;
const N={C:0,D:2,E:4,F:5,f:6,G:7,A:9,B:11},fq=s=>s=='-'?0:440*2**((N[s[0]]+12*(+s[1]-4)-9)/12);
const p1='G4 1.5 A4 .5 G4 1 E4 3 ',SN=(p1+p1+'D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 '+('A4 2 A4 1 C5 1.5 B4 .5 A4 1 '+p1).repeat(2)+'D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 6').split(' ');
const WW2=('D4 1 G4 1 G4 .5 A4 .5 G4 .5 f4 .5 E4 1 E4 1 E4 1 A4 1 A4 .5 B4 .5 A4 .5 G4 .5 f4 1 D4 1 D4 1 B4 1 B4 .5 C5 .5 B4 .5 A4 .5 G4 1 E4 1 D4 .5 D4 .5 E4 1 A4 1 f4 1 G4 2 D4 1 G4 1 G4 1 G4 1 f4 2 f4 1 G4 1 f4 1 E4 1 D4 2 A4 1 B4 1 A4 1 G4 1 D5 1 D4 1 D4 .5 D4 .5 E4 1 A4 1 f4 1 G4 2').split(' ');
const TU={s:{n:SN,b:.62,ba:'C3 C3 C3 C3 G2 G2 C3 C3 F2 F2 C3 C3 F2 F2 C3 C3 G2 G2 C3 C3 C3 G2 C3 C3'.split(' '),pk:0},w:{n:WW2,b:.4,ba:'G2 C3 A2 D3 B2 E3 C3 G2 G2 D3 C3 D3 G2 G2 C3 G2'.split(' '),pk:1}};
function note(f,t,d,v,ty){if(!f)return;const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mast);o.start(t);o.stop(t+d+.05)}
function music(k){if(tune==k||!ac)return;tune=k;ti=0;beat=0;tn=ac.currentTime+.15}
function tick(){if(!ac||!tune||ac.state!='running')return;const u=TU[tune];if(tn<ac.currentTime-.5)tn=ac.currentTime+.1;while(tn<ac.currentTime+.3){if(ti>=u.n.length){ti=0;beat=0;tn+=u.b*2}const d=+u.n[ti+1],f=fq(u.n[ti]);note(f,tn,d*u.b+.7,.13,'triangle');note(f*2,tn,d*u.b*.7+.3,.03,'square');
 for(let b=beat;b<beat+d-.01;b+=.5){const q=b-u.pk;if(q>=0&&q%3==0){const r=fq(u.ba[(q/3)%u.ba.length]);note(r,tn+(b-beat)*u.b,1.2,.12,'triangle')}else if(q>=0&&q%1==0){const r=fq(u.ba[Math.floor(q/3)%u.ba.length]);note(r*(q%3==1?3:4),tn+(b-beat)*u.b,.5,.035,'triangle')}}
 beat+=d;tn+=d*u.b;ti+=2}}
const sfx={woof:()=>{for(const[d,f,g]of[[0,330,150],[.02,220,95]]){const t=ac.currentTime+d,o=ac.createOscillator(),v=ac.createGain(),q=ac.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(g,t+.16);q.type='lowpass';q.frequency.value=900;v.gain.setValueAtTime(.001,t);v.gain.linearRampToValueAtTime(.16,t+.02);v.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(q).connect(v).connect(mast);o.start(t);o.stop(t+.25)}},land:()=>[900,1200].forEach((f,i)=>note(f,ac.currentTime+i*.09,.15,.07,'square')),open:()=>[523,659,784,1047,1319].forEach((f,i)=>note(f,ac.currentTime+i*.08,.6,.08,'square')),win:()=>[180,220,260].forEach((f,i)=>note(f,ac.currentTime+i*.12,.15,.08,'sawtooth'))};
const CUE=[[3,2.3,'woof'],[3,3.15,'woof'],[1,15,'win'],[1,19,'land'],[2,10,'land'],[3,2.6,'land'],[3,9.6,'open'],[4,1.2,'open']];
function audio(){if(!ac){try{if(navigator.audioSession)navigator.audioSession.type='playback';ac=new(window.AudioContext||window.webkitAudioContext)();mast=ac.createGain();mast.gain.value=VOL;mast.connect(ac.destination);setInterval(tick,90);sndLabel()}catch(e){return}}ac.resume&&ac.resume().catch(()=>{})}
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});

