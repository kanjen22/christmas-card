/* ============ dove and envelope ============ */
const DP={w:'#ffffff',g:'#b7cbe0',s:'#d9e5f1',k:'#1b1420',o:'#ff9f43',r:'#d8433b'};
const bodyS=sprite(['............rr......','...........rrrr.....','..........wwwwww....','............wwww....','............wwkwoo..','ss.........wwwwwo...','.sss..wwwwwwwwww....','..sswwwwwwwwwwww....','...swwwwwwwwwww.....','.....gwwwwwwwg......','.......ggggg........'],DP);
const wings=[['.ww......','.wwww....','..wwwww..','..wwwwws.','...wwwws.','....wwws.','....wws..'],['.........','.........','.........','.wwwww...','..wwwwws.','...sssss.','.........'],['.........','.........','.........','.........','...wwwww.','..wwwwws.','.wwwwss..','.wwss....','.ws......']].map(r=>sprite(r,DP));
const env=sprite(['eeeeeeeeeeee','eceeeeeeeece','eeceeeeeecee','eeecerreceee','eeeerrrreeee','eeeeerreeeee','eeeeeeeeeeee','dddddddddddd'],{e:'#fff3dc',c:'#cfae82',r:'#d8433b',d:'#cfae82'});
const [dT,dG]=mk(40,36);
function dove(g,x,y,t,o={}){dG.clearRect(0,0,40,36);const f=o.sit?1:[0,1,2,1][Math.floor(t*9)%4];dG.drawImage(bodyS,8,10);dG.drawImage(wings[f],12,f==0?9:f==1?13:14);if(o.mail)dG.drawImage(env,22,16);
 const ol=outline(dT,'#24364f');g.save();g.translate(Math.round(x),Math.round(y));const s=o.s||1;g.scale(o.left?-s:s,s);for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])g.drawImage(ol,-20+a,-18+b);g.drawImage(dT,-20,-18);g.restore()}

