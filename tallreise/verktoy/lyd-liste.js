// Lager lista over alle setninger Tiko kan si -> verktoy/setninger.json
// Bruk: node verktoy/lyd-liste.js   (krever Playwright)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.join(__dirname,'..');
(async()=>{
const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+ROOT+'/index.html');await p.waitForTimeout(500);
const src=fs.readFileSync(ROOT+'/src/game.js','utf8');
const out=await p.evaluate((src)=>{
  const T=window.__tiko,set=new Map();
  const add=(txt,pr)=>T.sentences(txt).forEach(s=>{const k=T.hashS(s);if(!set.has(k)||set.get(k).p>pr)set.set(k,{s:s,p:pr})});
  // 1) literal strings in the source
  const lits=src.match(/'([^'\\\n]|\\.)*'|`[^`$]*`/g)||[];
  lits.forEach(l=>{const t=l.slice(1,-1);if(/^[A-ZÆØÅ][^<>{}=;]*[.!?]$/.test(t)&&/[a-zæøå]{2}/.test(t)&&!/^[A-Z][a-z]+[A-Z]/.test(t))add(t,2)});
  // 2) every task's prompt, both with and without "bare pluss"
  const specs=[];T.ISL.forEach(is=>is.lv.forEach(lv=>lv.forEach(sp=>specs.push(sp))));
  specs.push(['add',7,7,3],['fill',10,6,7],['dbl',6,7],['line',11,13,3,3,'+'],['bro',8,8,5,6],['sub',9,9,4,4],['subX'],['tens','+']);
  [true,false].forEach(pl=>{T.S.opt.plus=pl;specs.forEach(sp=>T.facts(sp).forEach(f=>{
    const t=Object.assign({},f);const minus=f.op==='-';const pr=minus?4:1;
    try{add(T.F[t.fmt].say(t),pr)}catch(e){}
    if(t.fmt==='eat'){t.phase=2;add(T.F.eat.say(t),pr)}
    if(f.fmt==='eat')add(`${f.b} er spist.`,4);
  }))});
  T.S.opt.plus=true;
  // 3) numbers and hint templates
  for(let n=0;n<=20;n++){add(n+'.',1);add(`Start på ${n}.`,1);add(`Du har ${n}.`,2);add(`Tell videre til ${n}.`,2);add(`Fyll opp til ${n}!`,2);add(`Ja, ${n} igjen!`,4);add(`Nam! ${n} til sammen!`,3)}
  for(let n=10;n<=100;n+=10)add(n+'.',2);for(let n=21;n<=40;n++)add(n+'.',3);add('Null.',2);
  for(let n=0;n<=10;n++){add(`Ti og ${n}.`,1);if(n<=5)add(`Fem og ${n}.`,1);add(`Dobbelt av ${n}!`,2);add(`${n} og ${n} er ${2*n}.`,2);add(`${n} og ${10-n} er ti.`,1);add(`Her bor ${n} venner.`,3)}
  for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)add(`${a} og ${b} er ${a+b}`,3);
  for(let n=1;n<=9;n++){add(`Hopp ${n} fram!`,1);add(`Hopp ${n} tilbake!`,4)}
  for(let n=1;n<=40;n++)add(`Det koster ${n} kroner.`,3);
  // 4) animals and islands
  Object.keys(T.S&&window.ART?ART.ANIMALS:{}).forEach(k=>{const a=ART.ANIMALS[k];
    [`${a.def} er sulten!`,`${a.def} er mett og glad!`,`${a.def} er mett.`,`${a.def} flytter inn på engen.`,`${a.def} ga Tiko en gave!`].forEach(x=>add(x,2));add(a.name+'!',3)});
  add('Tiko er sulten!',2);
  (ART.ISLANDS||[]).forEach(is=>add(`Du klarte hele ${is.name}!`,2));
  return [...set.entries()].map(([h,v])=>({h:h,s:v.s,p:v.p}));
},src);
await b.close();
// number words for the speech engine
const W=['null','én','to','tre','fire','fem','seks','sju','åtte','ni','ti','elleve','tolv','tretten','fjorten','femten','seksten','sytten','atten','nitten','tjue'];
const T10={20:'tjue',30:'tretti',40:'førti',50:'femti',60:'seksti',70:'sytti',80:'åtti',90:'nitti',100:'hundre'};
const nw=n=>n<=20?(n===1?'en':W[n]):T10[n]||(T10[n-n%10]+(n%10===1?'en':W[n%10]));
out.forEach(o=>{o.tale=o.s.replace(/\d+/g,d=>nw(+d)).replace(/^en\b/,'Én').replace(/^./,c=>c.toUpperCase());o.n=o.tale.length});
out.sort((a,b)=>a.p-b.p||a.s.localeCompare(b.s,'nb'));
fs.writeFileSync(__dirname+'/setninger.json',JSON.stringify(out,null,1));
const sum=pr=>out.filter(o=>o.p<=pr).reduce((a,o)=>a+o.n,0);
console.log('setninger',out.length,'tegn per prioritet',[1,2,3,4].map(p=>p+':'+out.filter(o=>o.p===p).length+'/'+sum(p)).join('  '));
})();
