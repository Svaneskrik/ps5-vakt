/* Tikos tallreise v2 – spillmotor */
(function(){
'use strict';
const $=s=>document.querySelector(s), $$=(s,r)=>Array.prototype.slice.call((r||document).querySelectorAll(s));
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const x=a[i];a[i]=a[j];a[j]=x}return a};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const A=window.ART||{};
const SN=window.SND||{};
function sfx(n,o){try{SN.play&&SN.play(n,o)}catch(e){}}
function music(t){try{SN.music&&SN.music(S.opt.music?t:null)}catch(e){}}
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);

/* ---------- art wrappers (with fallbacks) ---------- */
const FB='<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="#FFB25E" stroke="#D9822B" stroke-width="5"/></svg>';
const animal=k=>{try{return A.animal?A.animal(k):FB}catch(e){return FB}};
const tikoSvg=(m,h)=>{try{return A.tiko?A.tiko(m||'idle',h||null):FB}catch(e){return FB}};
const food=k=>{try{return A.food?A.food(k):FB}catch(e){return FB}};
const prop=(k,o)=>{try{return A.prop?A.prop(k,o||{}):FB}catch(e){return FB}};
const scene=i=>{try{return A.scene?A.scene(i):''}catch(e){return ''}};
const hatSvg=k=>{try{return A.hat?A.hat(k):FB}catch(e){return FB}};
const IFB={hjem:'<path d="M8 24 24 10l16 14v14H30V28h-12v10H8z" fill="#22304A"/>',lyd:'<path d="M8 18h8l10-8v28l-10-8H8z" fill="#22304A"/><path d="M32 16q6 8 0 16" stroke="#2D9CEB" stroke-width="4" fill="none" stroke-linecap="round"/>',tannhjul:'<circle cx="24" cy="24" r="12" fill="none" stroke="#22304A" stroke-width="7" stroke-dasharray="6 3"/>',spill:'<path d="M14 8 40 24 14 40z" fill="#fff"/>',kart:'<path d="M6 10l12-4 12 4 12-4v32l-12 4-12-4-12 4z" fill="#22304A"/>',eng:'<circle cx="24" cy="20" r="10" fill="#FF7A6B"/><rect x="22" y="26" width="4" height="16" fill="#2FBF71"/>',kjokken:'<path d="M8 22h32v14a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#22304A"/>',stjerne:'<path d="M24 4l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 18l14-1z" fill="#FFC83D"/>',hake:'<path d="M10 25l9 9 19-20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',pil:'<path d="M10 24h26M26 12l12 12-12 12" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>',minus:'<path d="M12 24h24" stroke="#22304A" stroke-width="7" stroke-linecap="round"/>',pluss:'<path d="M12 24h24M24 12v24" stroke="#22304A" stroke-width="7" stroke-linecap="round"/>',lukk:'<path d="M14 14l20 20M34 14 14 34" stroke="#22304A" stroke-width="6" stroke-linecap="round"/>',hand:'<circle cx="24" cy="24" r="14" fill="#fff" stroke="#22304A" stroke-width="3"/>',maane:'<path d="M30 6a18 18 0 1 0 12 30A15 15 0 0 1 30 6z" fill="#FFC83D"/>'};
const icon=k=>{try{if(A.icon){const s=A.icon(k);if(s)return s}}catch(e){}return '<svg viewBox="0 0 48 48">'+(IFB[k]||IFB.stjerne)+'</svg>'};
const LOCK='<svg viewBox="0 0 48 48"><path d="M15 22v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#5B6782" stroke-width="5"/><rect x="9" y="21" width="30" height="22" rx="7" fill="#fff" stroke="#5B6782" stroke-width="4"/><circle cx="24" cy="31" r="3.5" fill="#5B6782"/></svg>';
const moon='<svg viewBox="0 0 48 48">'+IFB.maane+'</svg>';
const starSvg=on=>{try{if(A.prop)return A.prop('stjerne',{on:on})}catch(e){}return '<svg viewBox="0 0 48 48"><path d="M24 4l6 13 14 1-11 9 4 14-13-8-13 8 4-14L4 18l14-1z" fill="'+(on?'#FFC83D':'#D6DEEC')+'"/></svg>'};
const ISF=[{name:'Skogen',sky:'#BDE8FF',c1:'#3AA75F',c2:'#257A42',c3:'#E6F6EA'},{name:'Stranda',sky:'#AEE3FF',c1:'#1F8FD6',c2:'#156AA3',c3:'#E0F1FD'},{name:'Fjellet',sky:'#CFE6FF',c1:'#6C5CE0',c2:'#4C3EB0',c3:'#ECE9FD'},{name:'Elva',sky:'#C6F0EC',c1:'#11998E',c2:'#0B6E66',c3:'#DDF6F3'},{name:'Gården',sky:'#FFE8C2',c1:'#E86A1C',c2:'#B44F10',c3:'#FFF0E2'},{name:'Grotta',sky:'#3B2F5C',c1:'#B0479B',c2:'#7E2F6F',c3:'#F6E6F3'},{name:'Torget',sky:'#FFE3E0',c1:'#D9465A',c2:'#A42F40',c3:'#FDE7EA'},{name:'Rommet',sky:'#2A2F6E',c1:'#5B4CE0',c2:'#3E31A8',c3:'#E9E6FD'}];
const ISM=i=>Object.assign({},ISF[i],(A.ISLANDS&&A.ISLANDS[i])||{});
const AN=k=>(A.ANIMALS&&A.ANIMALS[k])||{name:k,def:k};
const FN=k=>((A.FOODS&&A.FOODS[k])||{name:k}).name;
function theme(i){const m=typeof i==='number'?ISM(i):ISM(0),st=document.documentElement.style;st.setProperty('--c1',m.c1);st.setProperty('--c2',m.c2);st.setProperty('--c3',m.c3)}

/* ---------- content ---------- */
// guest: [animal, [foodA, foodB]]
const ISL=[
 {g:[['ekorn',['notte','jordbaer']],['pinnsvin',['eple','sopp']],['ugle',['blabaer','kirsebaer']],['bjorn',['honning','blabaer']]],
  lv:[[['add',5,8,2]],[['add',6,10,2],['cnt',5,9,2]],[['add',6,10,2,1]],[['add',6,10,2],['cnt',5,9,3],['add',7,10,3,1]]]},
 {g:[['krabbe',['reke','kjeks']],['maake',['fisk','brod']],['sel',['fisk','reke']],['hval',['fisk','iskrem']]],
  lv:[[['fill',10,3,8]],[['fill',10,1,9],['ten',1,9]],[['fillN',6,9]],[['fill',10,1,9],['ten',2,8],['fillN',5,9],['add',7,10,2]]]},
 {g:[['geit',['gulrot','kloever']],['sau',['kloever','eple']],['rein',['gulrot','mais']],['isbjorn',['fisk','iskrem']]],
  lv:[[['dbl',2,5]],[['dbl',4,10]],[['ndbl',3,8],['dbl',5,10]],[['dbl',2,10],['ndbl',3,9],['fill',10,1,9]]]},
 {g:[['frosk',['blabaer','kjeks']],['and',['brod','mais']],['bever',['eple','paere']],['elg',['eple','gulrot']]],
  lv:[[['line',4,14,2,4,'+']],[['line',3,15,2,5,'+']],[['line',6,18,1,4,'-']],[['line',3,15,2,5,'+'],['line',6,18,1,4,'-'],['dbl',4,9]]]},
 {g:[['hone',['mais','brod']],['gris',['eple','smultring']],['ku',['kloever','gulrot']],['hest',['gulrot','eple']]],
  lv:[[['bro',8,9,3,7]],[['bro',6,9,4,9]],[['bro',5,9,5,9],['three']],[['bro',5,9,3,9],['three'],['ndbl',5,9],['line',8,16,2,5,'+']]]},
 {g:[['mus',['ost','kjeks']],['flaggermus',['banan','kirsebaer']],['grevling',['sopp','jordbaer']],['drage',['pizza','vannmelon']]],
  lv:[[['sub',6,10,2,5]],[['subT']],[['subX']],[['sub',6,10,2,6],['subT'],['subX'],['ten',1,9]]]},
 {g:[['katt',['fisk','ost']],['hund',['kjeks','smultring']],['kanin',['gulrot','kloever']],['elefant',['banan','vannmelon']]],
  lv:[[['pay',6,15]],[['tens','+'],['tens','-']],[['pay',11,20],['tu']],[['pay',8,20],['tens','+'],['tu'],['bro',6,9,4,9]]]},
 {g:[['romvesen',['stjernebaer','smultring']],['robot',['batteri','stjernebaer']],['enhjorning',['muffin','jordbaer']],['maanemonster',['pizza','muffin']]],
  lv:[[['bro',5,9,4,9],['subX']],[['three'],['tens','+'],['ndbl',4,9]],[['subX'],['tu'],['pay',12,20],['line',9,19,3,6,'-']],[['bro',4,9,4,9],['subX'],['three'],['tens','-'],['tu'],['pay',10,20]]]}
];
const NI=ISL.length;
const ALLFOOD=['notte','jordbaer','eple','sopp','blabaer','kirsebaer','honning','reke','kjeks','fisk','brod','iskrem','gulrot','kloever','mais','paere','smultring','ost','banan','pizza','vannmelon','stjernebaer','batteri','muffin'];
const HATS_ALL=()=>Object.keys(A.HATS||{nisselue:1,krone:1,caps:1,blomst:1,pirat:1,trollmann:1,romhjelm:1,cowboy:1});

/* fact candidate lists per spec */
function plusSp(sp){
  if(!(S&&S.opt&&S.opt.plus))return sp;
  const t=sp[0];
  if(t==='sub')return ['add',sp[1],sp[2],sp[3]];
  if(t==='subT')return ['line',10,16,1,3,'+'];
  if(t==='subX')return ['bro',5,9,4,9];
  if(t==='ten')return ['fill',10,1,9];
  if(t==='line'&&sp[5]==='-')return ['line',Math.max(3,sp[1]-6),Math.min(16,sp[2]-3),sp[3],sp[4],'+'];
  if(t==='tens'&&sp[1]==='-')return ['tens','+'];
  return sp;
}
function facts(sp){
  sp=plusSp(sp);
  const t=sp[0],r=[];
  const P=(a,b,op,fmt,x)=>r.push(Object.assign({a:a,b:b,op:op,fmt:fmt},x||{}));
  if(t==='add'){const [_,lo,hi,m]=sp;for(let a=m;a<=10;a++)for(let b=m;b<=10;b++)if(a+b>=lo&&a+b<=hi)P(a,b,'+','add')}
  else if(t==='cnt'){const [_,lo,hi,bm]=sp;for(let a=lo;a<=hi;a++)for(let b=1;b<=bm;b++)if(a+b<=10)P(a,b,'+','add')}
  else if(t==='fill'){const [_,T,lo,hi]=sp;for(let a=lo;a<=hi;a++)P(a,T-a,'+','fill',{T:T})}
  else if(t==='fillN'){const [_,lo,hi]=sp;for(let T=lo;T<=hi;T++)for(let a=2;a<=T-2;a++)P(a,T-a,'+','fill',{T:T})}
  else if(t==='ten'){const [_,lo,hi]=sp;for(let b=lo;b<=hi;b++)P(10,b,'-','eat')}
  else if(t==='dbl'){const [_,lo,hi]=sp;for(let a=lo;a<=hi;a++)P(a,a,'+','add')}
  else if(t==='ndbl'){const [_,lo,hi]=sp;for(let a=lo;a<=hi;a++){P(a,a+1,'+','add');if(a>3)P(a,a-1,'+','add')}}
  else if(t==='line'){const [_,lo,hi,bl,bh,op]=sp;for(let a=lo;a<=hi;a++)for(let b=bl;b<=bh;b++){const c=op==='+'?a+b:a-b;if(c>=0&&c<=20)P(a,b,op,'line')}}
  else if(t==='bro'){const [_,al,ah,bl,bh]=sp;for(let a=al;a<=ah;a++)for(let b=bl;b<=bh;b++)if(a+b>10&&a+b<=18)P(a,b,'+','add')}
  else if(t==='three'){for(let a=2;a<=8;a++)for(let b=2;b<=8;b++){const c=10-a;if(c>=2&&c<=8&&a+b+c<=18&&b!==c)P(a,b,'+','three',{c:c})}}
  else if(t==='sub'){const [_,al,ah,bl,bh]=sp;for(let a=al;a<=ah;a++)for(let b=bl;b<=bh;b++)if(a-b>=1)P(a,b,'-','eat')}
  else if(t==='subT'){for(let a=12;a<=19;a++)for(let b=1;b<=a-11;b++)P(a,b,'-','eat')}
  else if(t==='subX'){for(let a=11;a<=18;a++)for(let b=2;b<=9;b++)if(a-b<10&&a-b>=2)P(a,b,'-','eat')}
  else if(t==='pay'){const [_,lo,hi]=sp;for(let p=lo;p<=hi;p++)P(p,0,'kr','pay')}
  else if(t==='tens'){const op=sp[1];for(let a=1;a<=5;a++)for(let b=1;b<=4;b++){if(op==='+'&&a+b<=9)P(a*10,b*10,'+','tens');if(op==='-'&&a>b)P(a*10,b*10,'-','tens')}}
  else if(t==='tu'){for(let a=1;a<=4;a++)for(let u=0;u<=5;u++)for(let b=1;b<=4;b++)if(u+b<=9&&(u>0||b>2))P(a*10+u,b,'+','tens',{tu:1})}
  r.forEach(f=>{f.ans=f.fmt==='fill'?f.b:f.op==='+'?f.a+f.b+(f.c||0):f.op==='-'?f.a-f.b:f.a;f.k=f.fmt==='fill'?f.a+'+?='+f.T:f.op==='kr'?'kr'+f.a:f.a+f.op+f.b+(f.c?'+'+f.c:'');f.fam=t;f.minRep=sp[0]==='add'&&sp[4]?1:0});
  return r;
}

/* ---------- state ---------- */
const KEY='tiko-tallreise-v2';
let MEM=null;
function blank(){return {v:2,lv:{},unl:0,free:0,placed:false,eng:[],hats:[],hat:null,facts:{},rep:{},hist:{},seen:{},days:0,lastDay:0,newFlower:false,gifts:0,done:0,opt:{sfx:true,music:true,voice:true,trip:3,plus:true,vname:''},sess:{n:0,t:0}}}
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){d=MEM}const b=blank();if(!d||d.v!==2)return b;const o=Object.assign(b,d);o.opt=Object.assign(blank().opt,d.opt||{});o.sess=Object.assign({n:0,t:0},d.sess||{});return o}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){MEM=JSON.parse(JSON.stringify(S))}}
let S=load();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ---------- speech ---------- */
const TTS='speechSynthesis' in window;let VOS=[];
let VO=null,spkT=0;
function pickVoice(){try{const vs=speechSynthesis.getVoices()||[];const nb=vs.filter(v=>/^(nb|no|nn)/i.test(v.lang));VOS=nb;const ch=S&&S.opt&&S.opt.vname&&nb.find(v=>v.name===S.opt.vname);VO=ch||nb.find(v=>/premium|enhanced|forbedret/i.test(v.name))||nb.find(v=>/nora/i.test(v.name))||nb[0]||null}catch(e){}}
if(TTS){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}let n=0;const iv=setInterval(()=>{pickVoice();if(VO||++n>12)clearInterval(iv)},250)}
/* --- stemme: ferdige lydklipp (lyd/<hash>.mp3) med iPad-stemmen som reserve --- */
const CLIPS=new Set(window.TALE_KLIPP||[]);
const sentences=t=>(String(t).match(/[^.!?]+[.!?]*/g)||[]).map(x=>x.trim()).filter(Boolean);
const normS=x=>x.toLowerCase().replace(/\s+/g,' ').trim();
function hashS(x){let h=0x811c9dc5;const u=unescape(encodeURIComponent(normS(x)));for(let i=0;i<u.length;i++){h^=u.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return ('0000000'+h.toString(16)).slice(-8)}
let VX=null,vxGen=0,vxSrc=null,vxQ=Promise.resolve();const VBUF={};
function vxCtx(){if(!VX){const AC=window.AudioContext||window.webkitAudioContext;if(AC)try{VX=new AC()}catch(e){}}if(VX&&VX.state==='suspended')try{VX.resume()}catch(e){}return VX}
function clipBuf(h){
  if(VBUF[h])return VBUF[h];
  const c=vxCtx();if(!c)return Promise.reject();
  VBUF[h]=fetch('lyd/'+h+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((ok,no)=>c.decodeAudioData(ab,ok,no)));
  VBUF[h].catch(()=>{delete VBUF[h]});return VBUF[h];
}
function ttsSay(t,queue){
  if(!TTS)return;
  try{
    if(!queue)speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(t);u.lang='nb-NO';if(VO)u.voice=VO;u.rate=.92;u.pitch=1.08;
    const end=()=>{clearTimeout(spkT);spkT=setTimeout(()=>{try{SN.duck&&SN.duck(false)}catch(e){}},250)};
    u.onstart=()=>{clearTimeout(spkT);try{SN.duck&&SN.duck(true)}catch(e){}};u.onend=end;u.onerror=end;
    clearTimeout(spkT);spkT=setTimeout(end,600+t.split(' ').length*450);
    speechSynthesis.speak(u);
  }catch(e){}
}
function stopClips(){vxGen++;try{vxSrc&&vxSrc.stop()}catch(e){}vxSrc=null;vxQ=Promise.resolve()}
function say(t,queue){
  if(!S.opt.voice||!t)return;
  const ss=sentences(t),hs=ss.map(hashS);
  if(!CLIPS.size||!hs.every(h=>CLIPS.has(h))||!vxCtx())return ttsSay(t,queue);
  if(!queue){stopClips();if(TTS)try{speechSynthesis.cancel()}catch(e){}}
  const g=vxGen;const bufs=hs.map(clipBuf);
  let fell=false;const fb=()=>{if(fell||g!==vxGen)return;fell=true;stopClips();ttsSay(t,queue)};
  const tmo=setTimeout(()=>{if(!started)fb()},2500);let started=false;
  bufs.forEach(b=>b.catch(fb));
  vxQ=vxQ.then(()=>hs.reduce((pr,h,ix)=>pr.then(()=>bufs[ix]).then(buf=>new Promise(done=>{
    if(g!==vxGen||fell)return done();
    started=true;clearTimeout(tmo);
    const c=vxCtx(),src=c.createBufferSource();src.buffer=buf;src.connect(c.destination);vxSrc=src;
    try{SN.duck&&SN.duck(true)}catch(e){}
    src.onended=()=>{clearTimeout(spkT);spkT=setTimeout(()=>{try{SN.duck&&SN.duck(false)}catch(e){}},300);setTimeout(done,110)};
    src.start(0);
  })),Promise.resolve())).catch(()=>{});
}
function prefetchClips(){if(!CLIPS.size||!('caches' in window))return;const list=[...CLIPS];let i=0;const nx=()=>{if(i>=list.length)return;const h=list[i++];fetch('lyd/'+h+'.mp3').catch(()=>{}).then(()=>setTimeout(nx,30))};setTimeout(nx,4000)}
function hush(){stopClips();if(TTS)try{speechSynthesis.cancel()}catch(e){}}

/* ---------- screens ---------- */
let CUR='';
function show(id){$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));CUR=id;gpRefresh()}
function setBg(el,i){el.innerHTML=scene(i);const sv=el.querySelector('svg');if(sv)sv.setAttribute('preserveAspectRatio','xMidYMax slice')}
function chw(el,svg,cls){el.className='chw'+(cls?' '+cls:'');el.innerHTML=svg;el.style.setProperty('--d',(-Math.random()*4).toFixed(2)+'s');return el}
function cls(el,c,ms){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c);if(ms)setTimeout(()=>el.classList.remove(c),ms)}

/* ---------- fx ---------- */
function rect(el){return el.getBoundingClientRect()}
function mouthPt(el){const r=rect(el);return {x:r.left+r.width*.5,y:r.top+r.height*.48}}
function flyEl(svg,from,to,o){
  o=o||{};const d=o.dur||560,sz=o.size||Math.max(30,from.width);
  const f=document.createElement('div');f.className='fly';f.innerHTML=svg;f.style.width=sz+'px';f.style.height=sz+'px';document.body.appendChild(f);
  const x0=from.left+from.width/2-sz/2,y0=from.top+from.height/2-sz/2,x1=to.x-sz/2,y1=to.y-sz/2,mx=(x0+x1)/2,my=Math.min(y0,y1)-(o.arc==null?120:o.arc);
  const s1=o.s1==null?.45:o.s1;
  if(RM||!f.animate){f.remove();return Promise.resolve()}
  const an=f.animate([{transform:`translate(${x0}px,${y0}px) scale(1)`},{transform:`translate(${mx}px,${my}px) scale(1.1)`,offset:.45},{transform:`translate(${x1}px,${y1}px) scale(${s1})`}],{duration:d,easing:'cubic-bezier(.45,.05,.55,.95)',delay:o.delay||0,fill:'both'});
  return new Promise(r=>{an.onfinish=()=>{f.remove();r()};setTimeout(()=>{f.remove();r()},d+(o.delay||0)+400)});
}
function confetti(n,x,y){
  if(RM)return;const fx=$('#fx'),cols=['#FFC83D','#FF7A6B','#2FBF71','#2D9CEB','#C04FE0','#FF9FC6'];
  x=x==null?innerWidth/2:x;y=y==null?innerHeight*.4:y;
  for(let i=0;i<n;i++){const c=document.createElement('i');c.className='cf';c.style.background=pick(cols);fx.appendChild(c);
    const a=Math.random()*Math.PI*2,v=120+Math.random()*320,dx=Math.cos(a)*v,dy=Math.sin(a)*v-200;
    const an=c.animate([{transform:`translate(${x}px,${y}px) rotate(0)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy+420}px) rotate(${R(-720,720)}deg)`,opacity:0}],{duration:1300+Math.random()*700,easing:'cubic-bezier(.2,.6,.4,1)'});an.onfinish=()=>c.remove()}
}
function hearts(el,n){
  if(RM)return;const r=rect(el),fx=$('#fx');
  for(let i=0;i<(n||4);i++){const h=document.createElement('div');h.className='heart';h.innerHTML='<svg viewBox="0 0 48 48"><path d="M24 42S6 30 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 13-18 25-18 25z" fill="#FF6F91" stroke="#D94870" stroke-width="3"/></svg>';fx.appendChild(h);
    const x=r.left+r.width*(.3+Math.random()*.4),y=r.top+r.height*.3;
    const an=h.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:0},{transform:`translate(${x+R(-30,30)}px,${y-60}px) scale(1)`,opacity:1,offset:.3},{transform:`translate(${x+R(-60,60)}px,${y-180}px) scale(.8)`,opacity:0}],{duration:1400,delay:i*140,easing:'ease-out',fill:'both'});an.onfinish=()=>h.remove()}
}
function demoHand(target,taps){
  if(!target||RM)return;const r=rect(target),h=document.createElement('div');h.className='fly';h.style.width='96px';h.style.height='96px';h.innerHTML=icon('hand');document.body.appendChild(h);
  const x=r.left+r.width*.55-20,y=r.top+r.height*.55-10,k=[{transform:`translate(${innerWidth*.6}px,${innerHeight+40}px)`,opacity:0},{transform:`translate(${x}px,${y}px)`,opacity:1,offset:.35}];
  const n=taps||2;for(let i=0;i<n;i++){const o=.35+(.55/n)*(i+.5);k.push({transform:`translate(${x}px,${y}px) scale(.82)`,opacity:1,offset:o});k.push({transform:`translate(${x}px,${y}px) scale(1)`,opacity:1,offset:Math.min(.9,o+.55/n/2)})}
  k.push({transform:`translate(${x}px,${y+30}px)`,opacity:0});
  const an=h.animate(k,{duration:2200+n*300,easing:'ease-in-out',fill:'both'});an.onfinish=()=>h.remove();
}

/* ---------- tray helpers ---------- */
const it=(k,c)=>`<div class="it${c?' '+c:''}" data-k="${k}">${food(k)}</div>`;
function trayHTML(groups,nf){
  // groups: array of arrays of food keys per frame
  let h='<div class="tray" id="tray">';
  for(let f=0;f<nf;f++){const g=groups[f]||[];h+=`<div class="frame" data-f="${f}">`;for(let c=0;c<10;c++)h+=`<div class="cell" data-i="${f*10+c}">${g[c]?it(g[c]):''}</div>`;h+='</div>'}
  return h+'</div>';
}
function fillOrder(arr,nf){const g=[];for(let f=0;f<nf;f++)g.push(arr.slice(f*10,f*10+10));return g}
function cells(){return $$('#board .cell')}
function frames(){return $$('#board .frame')}
function items(){return $$('#board .it:not(.gone)')}
function fitBoard(root){
  const b=root||$('#board'),c=b.firstElementChild;if(!c)return;
  const W=b.clientWidth-8,H=b.clientHeight-8;if(W<40||H<40)return;
  const modes=c.classList.contains('tray')?['','stack']:[''];let best={cs:0,m:''};
  modes.forEach(m=>{
    c.classList.toggle('stack',m==='stack');let lo=18,hi=110;
    for(let i=0;i<9;i++){const mid=(lo+hi)/2;b.style.setProperty('--cs',mid+'px');const r=c.getBoundingClientRect();const extra=c.classList.contains('tray')?mid*.6:0;if(r.width<=W&&r.height+extra<=H)lo=mid;else hi=mid}
    if(lo>best.cs)best={cs:lo,m:m};
  });
  c.classList.toggle('stack',best.m==='stack');b.style.setProperty('--cs',Math.floor(best.cs)+'px');
}
function flip(moves){ // moves: [{el,to:cellEl}]
  const first=moves.map(m=>rect(m.el));
  moves.forEach(m=>m.to.appendChild(m.el));
  moves.forEach((m,i)=>{const l=rect(m.el),f=first[i];if(m.el.animate&&!RM)m.el.animate([{transform:`translate(${f.left-l.left}px,${f.top-l.top}px)`},{transform:'none'}],{duration:520,delay:i*110,easing:'cubic-bezier(.34,1.3,.64,1)',fill:'backwards'})});
  return moves.length*110+520;
}
function label(fr,txt){if(!fr)return;let l=fr.querySelector('.flabel');if(!l){l=document.createElement('div');l.className='flabel';fr.appendChild(l)}l.textContent=txt}
function lidHTML(){return `<div class="lid" id="lid">${prop('lokk').replace('<svg','<svg preserveAspectRatio="none"')}</div>`}

/* ---------- level state ---------- */
let L=null;
function later(fn,ms){const id=L&&L.tid;const h=setTimeout(()=>{if(L&&L.tid===id)fn()},ms);if(L)L.tm.push(h);return h}
function clearTm(){if(L){L.tm.forEach(clearTimeout);L.tm=[]}}
function done(i,j){return !!S.lv[i+'-'+j]}
function playable(i,j){if(i<S.free)return true;if(i>S.unl)return false;return j===0||done(i,j-1)}
function curLevel(){for(let j=0;j<4;j++)if(playable(S.unl,j)&&!done(S.unl,j))return [S.unl,j];for(let i=0;i<NI;i++)for(let j=0;j<4;j++)if(playable(i,j)&&!done(i,j))return [i,j];return [Math.min(S.unl,NI-1),3]}

function chooseFact(list){
  const d=today(),rec=L.recent;
  let c=list.filter(f=>rec.indexOf(f.k)<0);if(!c.length)c=list;
  const w=c.map(f=>{const s=S.facts[f.k];if(!s)return 3;return ([5,4,3,2,1.2,.6][s.b]||1)*(s.due<=d?2:1)});
  let tot=w.reduce((a,b)=>a+b,0),x=Math.random()*tot;
  for(let i=0;i<c.length;i++){x-=w[i];if(x<=0)return c[i]}
  return c[c.length-1];
}
function makeTask(sp,review){
  const list=facts(sp);const f=Object.assign({},chooseFact(list));
  f.rep=Math.max(f.minRep||0,S.rep[f.fam]||0);f.review=!!review;
  f.miss=0;f.first=true;f.hint=0;f.peek=false;
  return f;
}
function startLevel(i,j,mode){
  hush();clearTm();
  const plc=mode==='placement';
  const G=plc?['tiko',['eple','jordbaer']]:ISL[i].g[j];
  L={i:i,j:j,boss:j===3,plc:plc,guest:G[0],foods:G[1],n:plc?8:(j===3?8:6),k:-1,ok:0,tid:0,tm:[],recent:[],req:[],extra:0,t:null,busy:false,wrongT:[],res:[]};
  if(plc)L.pl=[['add',7,7,3],['fill',10,6,7],['dbl',6,7],['line',11,13,3,3,'+'],['bro',8,8,5,6],['sub',9,9,4,4],['subX'],['tens','+']].map((sp,ix)=>({sp:sp,isl:ix}));
  theme(plc?0:i);setBg($('#pBg'),plc?'eng':i);
  const g=$('#guest');chw(g,L.guest==='tiko'?tikoSvg('idle',S.hat):animal(L.guest),'pop');
  $('#pHome').innerHTML=icon('kart');$('#pSpk').innerHTML=icon('lyd');$('#prog').innerHTML=Array.from({length:L.n},()=>'<i></i>').join('');
  $('#helper').innerHTML=tikoSvg('think',S.hat);$('#helper').className='helper';
  show('playS');music(plc?'menu':i);
  const nm=L.guest==='tiko'?'Tiko':AN(L.guest).def;
  L.intro=plc?'Hei! Jeg heter Tiko, og jeg er sulten. Vis meg hva du kan!':`${nm} er sulten!`;
  setTimeout(()=>nextTask(),plc?400:250);
}
function specFor(k){
  if(L.plc)return L.pl[k].sp;
  const lv=ISL[L.i].lv[L.j];
  if(k===3&&!L.boss){ // spaced review slot
    const prev=[];for(let i=0;i<L.i;i++)ISL[i].lv[2].forEach(s=>prev.push(s));
    if(prev.length)return {sp:pick(prev),review:true};
  }
  if(L.boss&&(k===2||k===6)&&L.i>0){const prev=[];for(let i=0;i<L.i;i++)prev.push(pick(ISL[i].lv[3]));return {sp:pick(prev),review:true}}
  return lv[k%lv.length];
}
function nextTask(){
  clearTm();L.k++;L.busy=false;
  if(L.plc&&L.pl.slice(0,L.k).filter(p=>!p.ok).length>=2)return finishLevel();
  if(L.k>=L.n)return finishLevel();
  L.tid++;
  let t;
  if(L.req.length&&L.req[0].at<=L.k&&!L.plc){const r=L.req.shift();t=Object.assign({},r.t,{miss:0,first:true,hint:0,peek:false,re:true})}
  else{let s=specFor(L.k);let rev=false;if(s&&s.sp){rev=s.review;s=s.sp}t=makeTask(s,rev);if(L.plc)t.rep=0}
  L.t=t;L.recent.push(t.k);if(L.recent.length>4)L.recent.shift();
  $$('#prog i').forEach((e,ix)=>e.classList.toggle('c',ix===L.k));
  $('#helper').classList.remove('on');
  const g=$('#guest');g.className='chw';
  F[t.fmt].render(t);
  requestAnimationFrame(()=>{fitBoard();F[t.fmt].after&&F[t.fmt].after(t)});
  t.t0=performance.now()+900;
  const intro=L.k===0?L.intro+' ':'';
  say(intro+F[t.fmt].say(t));
  // first-time demo of a new interaction
  if(!S.seen[t.fmt]&&F[t.fmt].demo){S.seen[t.fmt]=1;save();later(()=>F[t.fmt].demo(t),1600)}
}
function repeat(){if(L&&L.t){say(F[L.t.fmt].say(L.t));cls($('#guest'),'is-hop',650)}}

/* ---------- order bubble & options ---------- */
function orderHTML(parts){setTimeout(()=>{const o=$('#order');if(o)o.classList.toggle('long',o.textContent.length>8)},0);
  return parts.map(p=>{
    if(p==='+'||p==='-'||p==='='||p==='−')return `<span class="op">${p==='-'?'−':p}</span>`;
    if(p==='kr')return '<span class="kr">kr</span>';
    if(p.q)return `<span class="q" id="q">?</span>`;
    return `<span class="n">${p.f?food(p.f):''}<span>${p.n}</span></span>`;
  }).join('');
}
function distract(t){
  const ans=t.ans,max=t.fmt==='tens'?99:20,out=[],seen={};seen[ans]=1;
  const add=v=>{if(v>0&&v<=max&&!seen[v]){seen[v]=1;out.push(v)}};
  const tensOnly=t.fmt==='tens'&&!t.tu,near=tensOnly?shuf([ans+10,ans-10]):shuf([ans+1,ans-1]);add(near[0]);
  if(t.fmt==='fill'||t.miss){add(t.T||t.a)}
  if(t.op==='+'){
    if(t.fmt==='tens'){if(t.tu){add(t.a+t.b*10);add(ans+10);add(ans-1)}else{add(ans/10);add(ans+10);add(ans-10)}}
    else{if(t.a+t.b>10&&t.a<10&&t.b<10){add(10+Math.max(t.a,t.b));add(ans-10)}if(t.c)add(t.a+t.b);add(Math.abs(t.a-t.b))}
  } else if(t.op==='-'){
    if(t.fmt==='tens'){add(ans+10);add(t.a+t.b);add(ans/10)}
    else{if(t.a>10&&t.a-t.b<10)add(10+Math.abs((t.a-10)-t.b));add(t.a+t.b>20?ans+2:t.a+t.b);add(t.b)}
  }
  add(near[1]);if(tensOnly){add(ans+20);add(ans-20)}else{add(ans+2);add(ans-2);add(ans+3)}
  return shuf([ans].concat(out.slice(0,3)));
}
function optsHTML(t){return distract(t).map(v=>`<button class="opt" data-v="${v}">${v}</button>`).join('')}
function setOpts(t){const a=$('#ans');a.innerHTML=optsHTML(t);a.onclick=e=>{const b=e.target.closest('.opt');if(b)answer(+b.dataset.v,b)}}
function qFill(v){const q=$('#q');if(q){q.textContent=v;q.classList.add('f')}}

/* ---------- lid ---------- */
function lidDown(){const tr=$('#tray');if(!tr||$('#lid'))return;tr.insertAdjacentHTML('beforeend',lidHTML());tr.classList.add('covered');const l=$('#lid');l.classList.add('up');void l.offsetWidth;l.classList.remove('up');sfx('lid');l.onclick=()=>{if(L.busy)return;L.t.peek=true;lidUp();later(lidDownAgain,1700)}}
function lidDownAgain(){const l=$('#lid');if(l&&L.t&&!L.busy&&L.t.hint<2){l.classList.remove('up');$('#tray').classList.add('covered');sfx('lid')}}
function lidUp(){const l=$('#lid');if(l&&!l.classList.contains('up')){l.classList.add('up');const tr=$('#tray');tr&&tr.classList.remove('covered');sfx('lid')}}

/* ---------- formats ---------- */
const F={};
const GD=()=>L.guest==='tiko'?'Tiko':AN(L.guest).def;
const W2=t=>t.op==='+'?'pluss':'minus';
F.add={
  say:t=>`${t.a} pluss ${t.b}.`,
  render(t){
    const [A1,B1]=L.foods;
    $('#order').innerHTML=orderHTML([{n:t.a,f:A1},'+',{n:t.b,f:B1},'=',{q:1}]);
    $('#board').innerHTML=trayHTML([Array(t.a).fill(A1),Array(t.b).fill(B1)],2);
    setOpts(t);
    if(t.rep===1)later(lidDown,3200);else if(t.rep>=2)later(lidDown,1700);
  },
  hint(t){
    lidUp();const fr=frames(),[A1,B1]=L.foods;
    if(t.a+t.b>10){
      const bi=t.a>=t.b?0:1,si=1-bi,big=Math.max(t.a,t.b),need=10-big,fs=$$('.it',fr[si]),moves=[];
      fs.slice(0,need).forEach((el,ix)=>moves.push({el:el,to:fr[bi].children[big+ix]}));
      fs.slice(need).forEach((el,ix)=>moves.push({el:el,to:fr[si].children[ix]}));
      say(`${big} og ${need} er ti. Fyll opp tieren!`);fr[bi].classList.add('hl');
      later(()=>{const ms=flip(moves);sfx('whoosh');later(()=>{label(fr[bi],'10');label(fr[si],String(t.ans-10));say(`Ti og ${t.ans-10}.`,true);sfx('hint')},ms)},1400);
    } else if(t.a===t.b){fr.forEach(f=>f.classList.add('hl'));say(`Dobbelt av ${t.a}!`);sfx('hint')}
    else if(Math.abs(t.a-t.b)===1){const m=Math.min(t.a,t.b);say(`${m} og ${m} er ${2*m}. Og én til!`);fr[t.a>t.b?0:1].classList.add('hl');sfx('hint')}
    else countOn(t.a>=t.b?0:1,t.a>=t.b?t.a:t.b);
  }
};
function countOn(bigIx,big){
  const fr=frames();fr[bigIx].classList.add('hl');label(fr[bigIx],String(big));
  say(`Start på ${big}. Tell videre!`);sfx('hint');
  const rest=$$('.it',fr[1-bigIx]);
  rest.forEach((el,ix)=>later(()=>{cls(el,'pulse');sfx('count',{n:big+ix+1});say(String(big+ix+1),true)},1700+ix*750));
}
F.three={
  say:t=>`${t.a} pluss ${t.b} pluss ${t.c}.`,
  render(t){
    const [A1,B1]=L.foods;const C1=pick(ALLFOOD.filter(k=>k!==A1&&k!==B1));t.f3=C1;
    $('#order').innerHTML=orderHTML([{n:t.a,f:A1},'+',{n:t.b,f:B1},'+',{n:t.c,f:C1},'=',{q:1}]);
    $('#board').innerHTML=trayHTML([Array(t.a).fill(A1),Array(t.b).fill(B1),Array(t.c).fill(C1)],3);
    setOpts(t);if(t.rep>=1)later(lidDown,3500);
  },
  hint(t){lidUp();const fr=frames();fr[0].classList.add('hl');fr[2].classList.add('hl');say(`Finn tiervennene! ${t.a} og ${t.c} er ti.`);sfx('hint');
    later(()=>{const moves=$$('.it',fr[2]).map((el,ix)=>({el:el,to:fr[0].children[t.a+ix]}));const ms=flip(moves);sfx('whoosh');later(()=>{label(fr[0],'10');label(fr[1],String(t.b));say(`Ti og ${t.b}.`,true)},ms)},2200)}
};
F.fill={
  say:t=>t.T===10?`Du har ${t.a}. Fyll opp til ti!`:`Du har ${t.a}. Fyll opp til ${t.T}!`,
  render(t){
    const [A1,B1]=L.foods;t.placed=0;
    $('#order').innerHTML=orderHTML([{n:t.a,f:A1},'+',{q:1},'=',{n:t.T}]);
    if(t.rep>=2){$('#board').innerHTML=trayHTML([Array(t.a).fill(A1)],1);setOpts(t);later(lidDown,1500);t.pickMode=true;return}
    $('#board').innerHTML=trayHTML([Array(t.a).fill(A1)],1);
    if(t.T<10)cells().forEach((c,ix)=>{if(ix>=t.T)c.classList.add('off')});
    const a=$('#ans');
    a.innerHTML=`<button class="bag" id="bag" aria-label="Legg til">${food(B1)}<b>+</b></button><button class="bag sm" id="unbag" aria-label="Ta bort">${icon('minus')}</button><button class="big ok" id="chk" aria-label="Ferdig">${icon('hake')}</button>`;
    a.onclick=e=>{
      if(L.busy)return;const id=(e.target.closest('button')||{}).id;
      if(id==='bag')fillAdd(t);else if(id==='unbag')fillRemove(t);else if(id==='chk')answer(t.placed,$('#chk'));
    };
    $('#board').onclick=e=>{const el=e.target.closest('.it.b');if(el&&!L.busy){fillRemove(t,el)}};
    if(t.rep===1)later(lidDown,2600);
  },
  demo(){demoHand($('#bag'),2)},
  hint(t){
    if(t.pickMode){lidUp();countOnEmpty(t);return}
    lidUp();
    if(t.T===10)countOnEmpty(t);
    else{say(`Du har ${t.a}. Tell videre til ${t.T}.`);sfx('hint');for(let n=t.a+1;n<=t.T;n++)later(()=>{cls($('#bag'),'pulse');sfx('count',{n:n});say(String(n),true)},1900+(n-t.a-1)*750)}
  },
  show(t){if(t.pickMode){const o=$(`.opt[data-v="${t.ans}"]`);o&&o.classList.add('glow');return}
    while(t.placed>t.ans)fillRemove(t);let k=0;while(t.placed<t.ans){later(()=>fillAdd(t),k*300);k++;t.placed++}t.placed-=k;later(()=>{$('#chk').classList.add('glow');say('Trykk på haken!')},k*300+300)}
};
function countOnEmpty(t){
  const cs=cells().slice(t.a+t.placed,t.T);say(t.T===10?'Hvor mange tomme ruter?':`Tell videre til ${t.T}.`);sfx('hint');
  cs.forEach((c,ix)=>later(()=>{c.animate&&c.animate([{transform:'scale(1)'},{transform:'scale(1.15)',background:'#FFE38A'},{transform:'scale(1)'}],{duration:600});sfx('count',{n:ix+1});say(String(ix+1),true)},1600+ix*700));
}
function fillAdd(t){
  const cs=cells().filter(c=>!c.classList.contains('off')),n=t.a+t.placed;if(n>=cs.length){cls($('#bag'),'no');sfx('try');return}
  const B1=L.foods[1],c=cs[n];c.innerHTML=it(B1,'b new');t.placed++;sfx('place',{n:n+1});
  const bag=$('#bag');if(bag&&!$('#lid'))flyEl(food(B1),rect(bag),{x:rect(c).left+rect(c).width/2,y:rect(c).top+rect(c).height/2},{dur:300,arc:40,s1:1,size:rect(c).width}).then(()=>{});
}
function fillRemove(t,el){
  const bs=$$('#board .it.b');if(!bs.length)return;const x=el||bs[bs.length-1];
  // keep fill order: remove the last one
  const last=bs[bs.length-1];last.remove();t.placed--;sfx('pop');
}
F.eat={
  say:t=>t.phase===2?'Hvor mange er igjen?':`${t.a} minus ${t.b}. Gi bort ${t.b}!`,
  render(t){
    const [A1]=L.foods;t.phase=1;t.eaten=0;const nf=t.a>10?2:1;
    $('#order').innerHTML=orderHTML([{n:t.a,f:A1},'-',{n:t.b},'=',{q:1}]);
    $('#board').innerHTML=trayHTML(fillOrder(Array(t.a).fill(A1),nf),nf);
    $('#ans').innerHTML='';$('#ans').onclick=null;
    if(t.rep>=2){t.auto=true;later(()=>{lidDown();later(()=>eatAuto(t),900)},1300);return}
    $('#board').onclick=e=>{if(!L.busy&&t.phase===1&&e.target.closest('.tray'))eatOne(t)};
    $('#guest').onclick=()=>{if(!L.busy&&t.phase===1)eatOne(t)};
  },
  demo(){const it0=items();demoHand(it0[it0.length-1],2)},
  hint(t){
    lidUp();const r=t.ans,fr=frames();sfx('hint');
    if(r>10){label(fr[0],'10');label(fr[1],String(r-10));say(`Ti og ${r-10}.`)}
    else if(r>5){fr[0].classList.add('hl');say(`Fem og ${r-5}.`)}
    else{const its=items();say('Tell dem!');its.forEach((el,ix)=>later(()=>{cls(el,'pulse');sfx('count',{n:ix+1});say(String(ix+1),true)},1200+ix*700))}
  }
};
function eatOne(t){
  if(t.eaten>=t.b){cls($('#guest'),'is-shake',600);sfx('try');say('Nei takk, nå er jeg mett!');return}
  const its=items();const el=its[its.length-1];if(!el)return;
  t.eaten++;const n=t.eaten;el.classList.add('gone');
  const g=$('#guest');g.classList.add('is-open');sfx('whoosh');
  flyEl(food(L.foods[0]),rect(el),mouthPt(g),{dur:460}).then(()=>{sfx('chomp');cls(g,'is-chomp',460);showCnt(n)});
  setTimeout(()=>el.parentNode&&el.remove(),300);
  if(t.eaten===t.b){t.phase=2;later(()=>{g.classList.remove('is-open');sfx('yum');if(t.rep>=1)lidDown();later(()=>{setOpts(t);say('Hvor mange er igjen?');t.t0=performance.now()},t.rep>=1?700:200)},900)}
}
function eatAuto(t){
  const g=$('#guest');g.classList.add('is-open');const its=items().slice(-t.b);
  its.forEach((el,ix)=>later(()=>{el.classList.add('gone');const r=rect($('#lid')||el);flyEl(food(L.foods[0]),{left:r.left+r.width*.4,top:r.top+r.height*.3,width:50,height:50},mouthPt(g),{dur:420}).then(()=>{sfx('chomp');cls(g,'is-chomp',400);showCnt(ix+1)});setTimeout(()=>el.remove(),300)},ix*260));
  later(()=>{g.classList.remove('is-open');t.phase=2;t.eaten=t.b;setOpts(t);say(`${t.b} er spist. Hvor mange er igjen?`);t.t0=performance.now()},t.b*260+700);
}
function showCnt(n){const ga=$('.gA');const o=ga.querySelector('.cnt');if(o)o.remove();const c=document.createElement('div');c.className='cnt';c.textContent=n;ga.appendChild(c);setTimeout(()=>c.remove(),900)}
F.line={
  say:t=>`Start på ${t.a}. Hopp ${t.b} ${t.op==='+'?'fram':'tilbake'}!`,
  render(t){
    const b=$('#board');const W=b.clientWidth||800;
    let lo=0,hi=20;if(W/21<60){let N=clamp(Math.floor(W/58),t.b+3,11)-1;const mn=Math.min(t.a,t.ans),mx=Math.max(t.a,t.ans);lo=clamp(mn-Math.floor((N-(mx-mn))/2),0,20-N);hi=lo+N}
    t.lo=lo;t.hi=hi;
    $('#order').innerHTML=orderHTML([{n:t.a},t.op,{n:t.b},'=',{q:1}]);
    let h='<div class="line" id="line"><div class="stones">';
    for(let v=lo;v<=hi;v++){const showN=t.rep<2||v%5===0||v===t.a;h+=`<button class="stone${v%10===0?' ten':''}" data-v="${v}">${prop('stein')}<span>${showN?v:''}</span></button>`}
    h+='</div><div class="hopper" id="hop"><div class="chw"></div></div></div>';
    b.innerHTML=h;
    const sw=Math.min(96,Math.floor((W-10)/(hi-lo+1)));b.style.setProperty('--sw',sw+'px');
    chw($('#hop .chw'),L.guest==='tiko'?tikoSvg('happy',S.hat):animal(L.guest));
    $('#ans').innerHTML='';$('#ans').onclick=null;
    b.onclick=e=>{const s=e.target.closest('.stone');if(s&&!L.busy)lineTap(t,+s.dataset.v)};
  },
  after(t){placeHop(t.a,true)},
  demo(t){demoHand($(`.stone[data-v="${clamp(t.a+(t.op==='+'?1:-1),t.lo,t.hi)}"]`),1)},
  hint(t){
    const dir=t.op==='+'?1:-1;let p=t.a;const cross=(t.a<10&&t.ans>10)||(t.a>10&&t.ans<10);
    say(`Start på ${t.a}.`+(cross?' Hopp først til ti!':''));sfx('hint');
    for(let k=1;k<=t.b;k++){const from=p,to=p+dir;p=to;later(()=>{arc(from,to,k);sfx('hop',{n:k});say(String(to),true)},1400+k*800)}
  },
  show(t){const s=$(`.stone[data-v="${t.ans}"]`);s&&s.classList.add('glow')}
};
function stoneEl(v){return $(`.stone[data-v="${v}"]`)}
function placeHop(v,instant){const s=stoneEl(v),h=$('#hop');if(!s||!h)return;const x=s.offsetLeft+s.offsetWidth/2+s.parentNode.offsetLeft;if(instant){h.style.transition='none';h.style.left=x+'px';void h.offsetWidth;h.style.transition=''}else h.style.left=x+'px'}
function arc(from,to,n){const a=stoneEl(from),b=stoneEl(to);if(!a||!b)return;const ln=$('#line'),st=a.parentNode;
  const x1=a.offsetLeft+st.offsetLeft+a.offsetWidth/2,x2=b.offsetLeft+st.offsetLeft+b.offsetWidth/2,w=Math.abs(x2-x1);
  const el=document.createElement('div');el.className='arc';el.style.left=Math.min(x1,x2)+'px';el.style.width=w+'px';el.style.height=w*.6+'px';el.style.bottom=(st.offsetTop>0?ln.clientHeight-st.offsetTop-6:0)+'px';el.innerHTML=`<b>${n}</b>`;
  el.style.top=(st.offsetTop-w*.6+4)+'px';el.style.bottom='';ln.appendChild(el)}
function lineTap(t,v){
  if(v===t.a){cls($('#hop .chw'),'is-hop',600);return}
  L.busy=true;const dir=v>t.a?1:-1,steps=Math.abs(v-t.a),hop=$('#hop .chw');let p=t.a;
  for(let k=1;k<=steps;k++)later(()=>{p+=dir;placeHop(p);cls(hop,'is-hop',300);sfx('hop',{n:k})},k*240);
  later(()=>{
    if(v===t.ans){L.busy=false;answer(v,stoneEl(v))}
    else{later(()=>{placeHop(t.a);sfx('whoosh');later(()=>{L.busy=false;answer(v,stoneEl(v))},300)},350)}
  },steps*240+260);
}
F.pay={
  say:t=>`Det koster ${t.a} kroner. Betal!`,
  render(t){
    t.ware=L.foods[0];t.sum=0;t.coins=[];
    $('#order').innerHTML=orderHTML([{n:t.a,f:t.ware},'kr']);
    $('#board').innerHTML=`<div class="shop"><div class="ware feedme">${food(t.ware)}<div class="price">${t.a} kr</div></div><div class="purse" id="purse"></div></div>`;
    const cv=t.a>=20?[20,10,5,1]:[10,5,1];
    $('#ans').innerHTML=cv.map(v=>`<button class="mnt c${v}" data-c="${v}" aria-label="${v} kroner">${prop('mynt'+v)}</button>`).join('')+`<button class="big ok" id="chk" aria-label="Betal">${icon('hake')}</button>`;
    $('#ans').onclick=e=>{if(L.busy)return;const c=e.target.closest('.mnt'),k=e.target.closest('#chk');if(c)payAdd(t,+c.dataset.c,c);else if(k)answer(t.sum,k)};
    $('#board').onclick=e=>{const c=e.target.closest('#purse .mnt');if(c&&!L.busy){const v=+c.dataset.c;t.sum-=v;c.remove();paySum(t);sfx('pop');say(t.sum?String(t.sum):'null')}};
  },
  demo(){demoHand($('.mnt.c10')||$('.mnt'),1)},
  hint(t){const rem=t.a-t.sum,cv=[20,10,5,1].filter(v=>v<=rem&&$(`#ans .mnt.c${v}`));say(rem>0?'Start med den største mynten som passer!':'Det er for mye. Ta bort en mynt.');sfx('hint');if(cv[0])$(`#ans .mnt.c${cv[0]}`).classList.add('glow')},
  show(t){$$('#purse .mnt').forEach(c=>c.remove());t.sum=0;let r=t.a,k=0;[20,10,5,1].forEach(v=>{const btn=$(`#ans .mnt.c${v}`);if(!btn)return;while(r>=v){r-=v;const vv=v;later(()=>payAdd(t,vv,btn),k*450);k++}});later(()=>{$('#chk').classList.add('glow')},k*450+200)}
};
function paySum(t){let e=$('#psum');if(!e){$('#purse').insertAdjacentHTML('afterend','<div class="psum" id="psum"></div>');e=$('#psum')}e.textContent=t.sum?t.sum+' kr':'';e.classList.toggle('over',t.sum>t.a)}
function payAdd(t,v,btn){
  $$('#ans .mnt').forEach(c=>c.classList.remove('glow'));
  if(t.sum+v>t.a+20){sfx('try');return}
  t.sum+=v;paySum(t);const p=$('#purse');p.insertAdjacentHTML('beforeend',`<div class="mnt c${v}" data-c="${v}">${prop('mynt'+v)}</div>`);
  const c=p.lastElementChild;sfx('coin');say(String(t.sum));
  if(btn&&c.animate&&!RM){const a=rect(btn),b=rect(c);c.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px) scale(1.2)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.34,1.3,.64,1)'})}
}
F.tens={
  say:t=>`${t.a} ${W2(t)} ${t.b}.`,
  render(t){
    const [A1,B1]=L.foods;const crates=(n,f,x)=>Array.from({length:n},(_, i)=>`<div class="crate${x&&i>=n-x?' out':''}">${prop('kasse',{food:f})}</div>`).join('');
    const loose=(n,f)=>n?`<div class="loose">${Array.from({length:n},()=>`<div>${food(f)}</div>`).join('')}</div>`:'';
    $('#order').innerHTML=orderHTML([{n:t.a,f:A1},t.op,{n:t.b,f:B1},'=',{q:1}]);
    let h='<div class="grp" id="grp">';
    if(t.tu){h+=`<div class="tug"><div class="crates">${crates(Math.floor(t.a/10),A1)}</div>${loose(t.a%10,A1)}</div><span class="opx">+</span><div class="tug">${loose(t.b,B1)}</div>`}
    else if(t.op==='+'){h+=`<div class="crates">${crates(t.a/10,A1)}</div><span class="opx">+</span><div class="crates">${crates(t.b/10,B1)}</div>`}
    else{h+=`<div class="crates">${crates(t.a/10,A1,t.b/10)}</div>`}
    $('#board').innerHTML=h+'</div>';
    $$('#board .crate.out').forEach(c=>{c.style.opacity='.28';c.style.filter='grayscale(1)'});
    setOpts(t);
  },
  hint(t){
    const cr=$$('#board .crate:not(.out)');say(t.tu?'Tell tierne først, så enerne!':'Tell tierne!');sfx('hint');
    cr.forEach((c,ix)=>later(()=>{c.animate&&c.animate([{transform:'scale(1)'},{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:500});sfx('count',{n:ix+1});say(String((ix+1)*10),true)},1500+ix*800));
  }
};
F.add.show=F.three.show=F.eat.show=F.tens.show=t=>{const o=$(`.opt[data-v="${t.ans}"]`);o&&o.classList.add('glow')};

/* ---------- answering ---------- */
const PRAISE=['Ja!','Riktig!','Supert!','Nam nam!','Helt riktig!','Så bra!'];
function praise(t,fast){
  if(t.fmt==='fill'&&t.T===10)return pick(['Tiervenner!','Ja! Tieren er full.']);
  if(t.fmt==='add'&&t.a+t.b>10&&t.hint)return 'Tieren hjalp deg!';
  if(t.fmt==='add'&&t.a===t.b)return pick(['Dobbelt! Riktig!','Ja, dobbelt!']);
  if(t.fmt==='pay')return 'Riktig beløp!';
  if(t.fmt==='eat')return pick([`Ja, ${t.ans} igjen!`,'Riktig!']);
  if(fast&&t.first)return pick(['Du så det med en gang!','Lynrask!','Ja!']);
  if(!t.first)return pick(['Du ga deg ikke! Riktig!','Ja! Du klarte det.']);
  return pick(PRAISE);
}
function answer(v,el){
  const t=L.t;if(!t||L.busy)return;
  const rt=performance.now()-t.t0;
  if(v===t.ans)return good(t,el,rt);
  // wrong
  t.miss++;t.first=false;
  const now=performance.now();L.wrongT.push(now);L.wrongT=L.wrongT.filter(x=>now-x<2600);
  if(el&&el.classList.contains('opt'))cls(el,'no',460);
  sfx('try');cls($('#guest'),'is-shake',560);
  const guess=L.wrongT.length>=3||(rt<0&&t.miss===1&&L.wrongT.length>=2);
  if(guess){return dizzy(t)}
  if(t.miss===1){
    let m=pick(['Nesten! Prøv igjen.','Hmm, prøv en gang til.']);
    if(Math.abs(v-t.ans)===1)m='Nesten! Bare én unna.';
    else if(t.fmt==='fill'&&v>t.ans)m='For mange! Ta bort noen.';
    else if(t.fmt==='fill')m='Litt flere!';
    else if(t.fmt==='pay')m=v>t.a?'For mye penger!':'Litt mer!';
    say(m);
  } else if(t.miss===2){doHint(t)}
  else{doShow(t);return}
  if(0){t.hint=3;F[t.fmt].show&&F[t.fmt].show(t);if(t.fmt!=='fill'&&t.fmt!=='pay')say('Prøv den som lyser!')}
}
function doHint(t){if(t.hinted)return doShow(t);t.hinted=true;t.hint=2;showHelper();F[t.fmt].hint(t)}
function doShow(t){if(t.shown)return;t.shown=true;t.hint=3;F[t.fmt].show&&F[t.fmt].show(t);if(t.fmt!=='fill'&&t.fmt!=='pay')say('Prøv den som lyser!',true)}
function dizzy(t){
  L.busy=true;L.wrongT=[];sfx('dizzy');showHelper('think');
  say('Oi, Tiko blir svimmel! Vi tar det rolig og tenker sammen.');
  $$('#ans button').forEach(b=>b.classList.add('dim'));
  later(()=>{$$('#ans button').forEach(b=>b.classList.remove('dim'));L.busy=false;t.miss=Math.max(t.miss,2);doHint(t)},3200);
}
function showHelper(m){const h=$('#helper');h.innerHTML=tikoSvg(m||'think',S.hat);h.classList.add('on')}
function record(t,ok1,rt){
  const f=S.facts[t.k]||(S.facts[t.k]={b:0,due:0,n:0,ok:0,st:0});
  f.n++;
  if(ok1){f.ok++;if(rt<4500&&!t.peek){f.st++;if(f.st>=2||(f.b===0&&rt<3000)){f.b=Math.min(5,f.b+1);f.st=0}}}
  else{f.b=Math.min(f.b,1);f.st=0}
  f.due=today()+[0,1,2,4,8,16][f.b];
  const h=S.hist[t.fam]||(S.hist[t.fam]=[]);h.push(ok1?1:0);if(h.length>6)h.shift();
  let r=S.rep[t.fam]||0;
  if(h.length>=5&&h.slice(-5).every(x=>x)){r=Math.min(2,r+1);S.hist[t.fam]=[]}
  else if(h.length>=2&&!h[h.length-1]&&!h[h.length-2]){r=Math.max(0,r-1);S.hist[t.fam]=[]}
  S.rep[t.fam]=r;
}
function good(t,el,rt){
  L.busy=true;clearTm();hush();
  const ok1=t.first&&t.hint===0;
  if(el&&el.classList.contains('opt')){$$('#ans .opt').forEach(o=>{if(o!==el)o.classList.add('dim')});el.classList.add('yes')}
  qFill(t.ans);lidUp();
  sfx(ok1?'great':'ok');
  if(!L.plc)record(t,ok1,rt);
  if(!ok1&&!L.plc&&!t.re&&L.extra<2){L.req.push({at:L.k+2,t:t});L.extra++;L.n++;$('#prog').insertAdjacentHTML('beforeend','<i></i>')}
  L.res.push({ok:ok1,isl:t.isl});
  if(L.plc&&L.pl)L.pl[L.k].ok=ok1;
  if(ok1)L.ok++;
  say(praise(t,rt<3000));
  // feed
  const g=$('#guest');
  setTimeout(()=>{if(!L||L.t!==t)return;
    let els=$$('#board .it:not(.gone)');
    if(t.fmt==='pay')els=$$('#board .feedme');
    if(t.fmt==='tens')els=$$('#board .crate:not(.out), #board .loose>div');
    if(t.fmt==='line'){const s=stoneEl(t.ans);if(s){s.insertAdjacentHTML('beforeend',`<div class="it new" style="top:-60%">${food(L.foods[0])}</div>`);els=[s.lastElementChild]}}
    feed(els).then(()=>{if(!L||L.t!==t)return;
      g.classList.remove('is-open');
      const dot=$$('#prog i')[L.k];if(dot){dot.classList.add('d');dot.innerHTML=food(L.foods[L.k%2])}
      if(Math.random()<.18){cls(g,'is-full',1400);setTimeout(()=>sfx('burp'),300)}else{cls(g,'is-happy',1000);cls(g,'is-hop',650)}
      try{SN.intensity&&SN.intensity(Math.min(2,Math.floor(L.ok/3)))}catch(e){}
      setTimeout(()=>{if(L&&L.t===t)nextTask()},1200);
    });
  },600);
}
function feed(els){
  const g=$('#guest');if(!els.length)return Promise.resolve();
  g.classList.add('is-open');
  const n=els.length,st=Math.min(110,900/n);let last=0;const ps=[];
  els.forEach((el,ix)=>{
    const r=rect(el),svg=el.innerHTML;
    ps.push(new Promise(res=>setTimeout(()=>{el.style.opacity='0';sfx(ix===0?'whoosh':'');flyEl(svg,r,mouthPt(g),{dur:520,size:Math.min(90,Math.max(36,r.width))}).then(()=>{const now=Date.now();if(now-last>150){sfx('chomp');cls(g,'is-chomp',420);last=now}res()})},ix*st)));
  });
  return Promise.all(ps).then(()=>new Promise(r=>setTimeout(r,250)));
}

/* ---------- finish ---------- */
function finishLevel(){
  const l=L;L.busy=true;clearTm();
  if(l.plc)return finishPlacement();
  const ratio=l.ok/l.n,stars=ratio>=.8?3:ratio>=.5?2:1;
  const key=l.i+'-'+l.j,prev=S.lv[key]||0;S.lv[key]=Math.max(prev,stars);
  let newAnimal=false;if(S.eng.indexOf(l.guest)<0){S.eng.push(l.guest);newAnimal=true}
  if(l.boss&&S.unl<=l.i&&l.i<NI-1)S.unl=l.i+1;
  S.done++;
  // surprise gift: not announced in advance
  let gift=null;const left=HATS_ALL().filter(h=>S.hats.indexOf(h)<0);
  if(left.length&&(l.boss||(S.done%3===2&&Math.random()<.85))){gift=left[0]==='nisselue'?left[0]:pick(left);S.hats.push(gift);if(!S.hat)S.hat=gift}
  const now=Date.now();if(now-S.sess.t>45*6e4)S.sess.n=0;S.sess.n++;S.sess.t=now;
  save();
  theme(l.i);setBg($('#dBg'),l.i);
  const d=$('#dCh');chw(d,animal(l.guest),'pop is-dance');
  const nm=AN(l.guest).def;
  $('#dT').textContent=l.boss?`Du klarte ${ISM(l.i).name}!`:`${nm} er mett!`;
  $('#dSt').innerHTML=[1,2,3].map(()=>`<span>${starSvg(true)}</span>`).join('');
  $$('#dSt span').forEach((s,ix)=>{if(ix>=stars)s.innerHTML=starSvg(false);setTimeout(()=>{s.classList.add('on');if(ix<stars)sfx('star',{n:ix+1})},700+ix*450)});
  $('#dGift').innerHTML=gift?`<div class="gift" style="animation-delay:2.2s"><div class="hatI">${hatSvg(gift)}</div><span>En gave til Tiko!</span></div>`:'';
  const tripDone=S.opt.trip>0&&S.sess.n>=S.opt.trip;
  $('#dMap').innerHTML=icon('kart');
  $('#dNext').innerHTML=tripDone?moon:icon('spill');$('#dNext').dataset.mode=tripDone?'kveld':'next';
  show('doneS');sfx(l.boss?'fanfare':'win');music(null);
  confetti(l.boss?90:40);if(l.boss)setTimeout(()=>confetti(60,innerWidth*.25,innerHeight*.3),900);
  const tripLine=tripDone?' Nå er Tiko trøtt etter turen.':'';
  let line=l.boss?`Hurra! Du klarte hele ${ISM(l.i).name}! ${nm} er mett.`:`${nm} er mett og glad!`;
  if(newAnimal)line+=` ${nm} flytter inn på engen.`;
  if(gift)setTimeout(()=>{say(`Se! ${nm} ga Tiko en gave!`,true);sfx('unlock')},2400);
  say(line+tripLine);
}
function nextFrom(i,j){if(j<3&&playable(i,j+1))return [i,j+1];if(i+1<NI&&playable(i+1,0))return [i+1,0];return null}
function finishPlacement(){
  let U=L.pl.findIndex(p=>!p.ok);if(U<0)U=NI-1;U=clamp(U,0,NI-1);
  S.placed=true;S.free=Math.max(S.free,U);S.unl=Math.max(S.unl,U);save();
  L=null;goMap(U>0?`Så flink du er! Vi starter på ${ISM(U).name}. Trykk på det som hopper!`:'Så flink du er! Nå reiser vi. Trykk på det som hopper!');
}

/* ---------- map ---------- */
const NP=[[18,74],[40,50],[63,70],[84,44]];
function renderMap(){
  const m=$('#map');let h='';
  const [ci,cj]=curLevel();
  for(let i=0;i<NI;i++){
    const ism=ISM(i),lock=i>S.unl&&i>=S.free;const mir=i%2===1;
    let nodes='',pts=[];
    for(let j=0;j<4;j++){
      const p=NP[j],x=mir?100-p[0]:p[0],y=p[1];pts.push([x,y]);
      const pl=playable(i,j),st=S.lv[i+'-'+j]||0,cur=i===ci&&j===cj;
      nodes+=`<button class="node${j===3?' boss':''}${pl?'':' lk'}${cur?' cur':''}" data-i="${i}" data-j="${j}" style="left:${x}%;top:${y}%;--c1:${ism.c1};--c2:${ism.c2}" aria-label="${ism.name} brett ${j+1}"><div class="pv chw">${animal(ISL[i].g[j][0])}</div>${pl?'':`<div class="lkI">${LOCK}</div>`}${st?`<div class="sts">${[1,2,3].map(s=>starSvg(s<=st)).join('')}</div>`:''}</button>`;
    }
    const path='M'+pts.map(p=>p[0]*12+' '+p[1]*5).join(' L');
    const got=[0,1,2,3].reduce((a,j)=>a+(S.lv[i+'-'+j]||0),0);
    h+=`<div class="band${lock?' lock':''}" data-i="${i}" style="--c1:${ism.c1};--c2:${ism.c2};background:${ism.sky}"><div class="bgs">${scene(i)}</div><svg class="trail" viewBox="0 0 1200 500" preserveAspectRatio="none"><path d="${path}" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26" opacity=".9"/></svg><div class="iname">${ism.name}<i>${starSvg(true)}${got}/12</i></div>${nodes}${i===ci?`<div class="mtk chw" style="left:${(mir?100-NP[cj][0]:NP[cj][0])}%;top:${NP[cj][1]}%">${tikoSvg('happy',S.hat)}</div>`:''}</div>`;
  }
  m.innerHTML=h;
  $$('#map .bgs svg').forEach(s=>s.setAttribute('preserveAspectRatio','xMidYMax slice'));
  const tot=Object.keys(S.lv).reduce((a,k)=>a+S.lv[k],0);
  $('#starCount').innerHTML=starSvg(true)+tot;
  $('#engB').innerHTML=icon('eng');$('#engB').classList.toggle('dot',!!S.newFlower);
  $('#kitB').innerHTML=icon('kjokken');$('#kitB').style.display=S.done>0?'':'none';
  $('#gear').innerHTML=icon('tannhjul');
  requestAnimationFrame(()=>{const b=$(`.band[data-i="${ci}"]`);if(b)m.scrollTop=Math.max(0,b.offsetTop-40)});
}
function goMap(msg){
  hush();clearTm();L=null;theme(0);renderMap();show('mapS');music('menu');
  const now=Date.now();if(now-S.sess.t>45*6e4){S.sess.n=0}
  if(msg)setTimeout(()=>say(msg),300);
}
function newDay(){const d=today();if(S.lastDay!==d){if(S.lastDay)S.newFlower=true;S.days++;S.lastDay=d;S.sess.n=0;save();return S.days>1}return false}

/* ---------- kveld (goodbye) ---------- */
function goKveld(){hush();L=null;setBg($('#kBg'),'kveld');chw($('#kTk'),tikoSvg('sleep',S.hat),'is-sleep');$('#kEng').innerHTML=icon('eng');show('kveldS');music('kveld');sfx('yawn');setTimeout(()=>say('Nå har vi vært på en lang tur. Tiko er trøtt. Dyrene sover på engen. Vi ses i morgen!'),600)}

/* ---------- eng (meadow) ---------- */
function goEng(){
  hush();L=null;theme(0);setBg($('#eBg'),'eng');$('#eHome').innerHTML=icon('hjem');
  const f=$('#field');let h='';
  const fl=Math.min(S.days,48);
  for(let k=0;k<fl;k++){const x=(k*37.7+11)%96+1,y=((k*61.3)%30)+3,isNew=S.newFlower&&k===fl-1;h+=`<div class="fl${isNew?' new':''}" style="left:${x}%;bottom:${y}%;width:${clamp(4+((k*13)%3),3,7)}vmin;z-index:${100-Math.round(y)}">${prop('blomst',{v:k%8})}</div>`}
  const n=S.eng.length,per=n>18?8:n>8?6:5;
  S.eng.forEach((k,ix)=>{const row=Math.floor(ix/per),col=ix%per,cols=Math.min(per,n-row*per);
    const x=58+(col-(cols-1)/2)*(76/per)+(row%2?3:0),y=4+row*9,sc=1-row*.13;
    const wv=clamp(Math.min(innerWidth*.86/per,innerHeight*.22)*sc,60,190);h+=`<div class="chw an" data-k="${k}" style="left:${x}%;bottom:${y}%;width:${wv}px;margin-left:-${wv/2}px;z-index:${200-row*10};--d:${(-Math.random()*4).toFixed(2)}s">${animal(k)}</div>`});
  h+=`<div class="chw tk" id="eTk" style="left:6%;bottom:4%;width:clamp(110px,17vmin,170px);z-index:300">${tikoSvg('happy',S.hat)}</div>`;
  f.innerHTML=h;
  $('#eMsg').innerHTML=n?'':`<div class="emsg">Her flytter dyrene du mater inn!</div>`;
  $('#hatBox').innerHTML='';
  show('engS');music('eng');
  if(S.newFlower){setTimeout(()=>{sfx('flower');say('Se! En ny blomst har vokst på engen.')},700);S.newFlower=false;save()}
  else if(n)setTimeout(()=>say(n===1?'Her bor vennen din. Klapp den!':`Her bor ${n} venner. Klapp dem!`),500);
  else setTimeout(()=>say('Her flytter dyrene du mater inn.'),500);
}
function engTap(e){
  const a=e.target.closest('.an');
  if(a){cls(a,'is-tickle',800);sfx(Math.random()<.5?'giggle':'purr');hearts(a,3);if(Math.random()<.4)say(AN(a.dataset.k).name+'!');return}
  if(e.target.closest('#eTk')){const tk=$('#eTk');cls(tk,'is-tickle',800);sfx('giggle');
    if(!S.hats.length){say('Hihi! Det kiler!');return}
    const hb=$('#hatBox');if(hb.innerHTML){hb.innerHTML='';return}
    hb.innerHTML=`<div class="hats">${['_'].concat(S.hats).map(k=>`<button data-h="${k}" class="${(S.hat||'_')===k?'on':''}" aria-label="${k}">${k==='_'?icon('lukk'):hatSvg(k)}</button>`).join('')}</div>`;say('Velg en hatt til Tiko!');gpRefresh();return}
  const hb=e.target.closest('[data-h]');if(hb){const k=hb.dataset.h;S.hat=k==='_'?null:k;save();sfx('pop');chw($('#eTk'),tikoSvg('happy',S.hat),'is-hop');$('#eTk').style.cssText='left:6%;bottom:4%;width:clamp(110px,17vmin,170px);z-index:300;position:absolute';$$('.hats button').forEach(b=>b.classList.toggle('on',b===hb))}
}

/* ---------- kitchen (free play) ---------- */
let K=null;
function goKit(){
  hush();L=null;theme(0);setBg($('#kiBg'),'eng');
  const pairs=[];for(let i=0;i<=Math.min(S.unl,NI-1);i++)ISL[i].g.forEach(g=>pairs.push(g[1]));
  K={a:0,b:0,fi:0,pairs:pairs.length?pairs:[['eple','jordbaer']],guest:S.eng.length?S.eng[S.eng.length-1]:'tiko'};
  $('#kiHome').innerHTML=icon('hjem');
  chw($('#kCh'),K.guest==='tiko'?tikoSvg('happy',S.hat):animal(K.guest),'pop');
  kitRender();show('kitS');music('eng');
  setTimeout(()=>say('Lekekjøkkenet! Legg mat på brettet.'),400);
}
function kitFoods(){return K.pairs[K.fi%K.pairs.length]}
function kitRender(){
  const [A1,B1]=kitFoods();
  $('#kiFood').innerHTML=food(A1);
  $('#kBoard').innerHTML=trayHTML([Array(K.a).fill(A1),Array(K.b).fill(B1)],2);
  $('#kSum').innerHTML=`<span>${K.a}</span><span class="op" style="color:var(--soft)">+</span><span>${K.b}</span><span class="op" style="color:var(--soft)">=</span><span style="color:var(--ok2)">${K.a+K.b}</span>`;
  $('#kAns').innerHTML=`<div class="kctl"><button class="bag sm" data-k="a-">${icon('minus')}</button><button class="bag" data-k="a+">${food(A1)}<b>+</b></button></div><button class="big ok" data-k="eat" aria-label="Gi mat">${icon('hake')}</button><div class="kctl"><button class="bag" data-k="b+">${food(B1)}<b>+</b></button><button class="bag sm" data-k="b-">${icon('minus')}</button></div>`;
  requestAnimationFrame(()=>fitBoard($('#kBoard')));
  gpRefresh();
}
let kitSay=0;
function kitTap(e){
  const b=e.target.closest('[data-k]');if(!b||K.busy)return;const k=b.dataset.k;
  if(k==='a+'&&K.a<10){K.a++;sfx('place',{n:K.a})}else if(k==='b+'&&K.b<10){K.b++;sfx('place',{n:K.a+K.b})}
  else if(k==='a-'&&K.a>0){K.a--;sfx('pop')}else if(k==='b-'&&K.b>0){K.b--;sfx('pop')}
  else if(k==='eat'){return kitEat()}else{sfx('try');return}
  kitRender();clearTimeout(kitSay);kitSay=setTimeout(()=>say(`${K.a} og ${K.b} er ${K.a+K.b}`),650);
}
function kitEat(){
  const s=K.a+K.b;if(!s){say('Legg mat på brettet først!');return}
  K.busy=true;const g=$('#kCh'),els=$$('#kBoard .it');g.classList.add('is-open');const st=Math.min(110,900/els.length);let last=0;
  els.forEach((el,ix)=>setTimeout(()=>{const r=rect(el);el.style.opacity=0;flyEl(el.innerHTML,r,mouthPt(g),{size:Math.max(36,r.width)}).then(()=>{if(Date.now()-last>150){sfx('chomp');cls(g,'is-chomp',420);last=Date.now()}})},ix*st));
  setTimeout(()=>{g.classList.remove('is-open');cls(g,'is-happy',1200);if(Math.random()<.3)sfx('burp');say(`Nam! ${s} til sammen!`);K.a=0;K.b=0;K.busy=false;kitRender()},els.length*st+900);
}

/* ---------- parent corner ---------- */
const SKN={add:'Pluss til 10',cnt:'Telle videre',fill:'Tiervenner',fillN:'Dele tall',ten:'Ti minus',dbl:'Dobling',ndbl:'Nesten dobbelt',line:'Tallinja',bro:'Tierovergang',three:'Tre tall',sub:'Minus til 10',subT:'Minus i tenårene',subX:'Minus over tieren',pay:'Penger',tens:'Hele tiere',tu:'Tiere og enere'};
function famStats(){
  const owner={},out={};Object.keys(SKN).forEach(f=>{out[f]={n:0,m:0}});
  ISL.forEach(is=>is.lv.forEach(lv=>lv.forEach(sp=>facts(sp).forEach(x=>{if(!owner[x.k])owner[x.k]=sp[0]}))));
  Object.keys(owner).forEach(k=>{const s=S.facts[k];if(!s)return;const f=out[owner[k]];f.n++;if(s.b>=3)f.m++});
  return out;
}
function renderPar(){
  const p=$('#parP'),o=S.opt,st=famStats();
  const tg=(k,on,l)=>`<div class="row"><span>${l}</span><button class="tg${on?' on':''}" data-o="${k}" aria-label="${l}"></button></div>`;
  let grid='<div class="grid"><div></div>';for(let b=1;b<=10;b++)grid+=`<div><b>${b}</b></div>`;
  for(let a=1;a<=10;a++){grid+=`<div><b>${a}</b></div>`;for(let b=1;b<=10;b++){const s=S.facts[a+'+'+b];const c=!s?'#F1F4F8':s.b>=3?'#2FBF71':s.b>=1?'#BDEBCF':'#FFD8D2';grid+=`<div style="background:${c}" title="${a}+${b}">${s?a+b:''}</div>`}}
  grid+='</div>';
  p.innerHTML=`<h3>Foreldrehjørnet</h3>
  ${tg('sfx',o.sfx,'Lydeffekter')}${tg('music',o.music,'Musikk')}${tg('voice',o.voice,'Opplesing (norsk stemme)')}${tg('plus',o.plus,'Bare pluss (ingen minus)')}${VOS.length>1?`<div class="row"><span>Stemme</span><div class="seg">${VOS.map((v,ix)=>`<button class="${VO===v?'on':''}" data-vi="${ix}">${v.name.replace(/\s*\(.*?\)/,'')}${/enhanced|forbedret|premium/i.test(v.name)?' ★':''}</button>`).join('')}</div></div>`:''}
  <div class="row"><span>Lengde på en tur (brett før Tiko blir trøtt)</span><div class="seg">${[2,3,4,0].map(v=>`<button data-trip="${v}" class="${o.trip===v?'on':''}">${v||'∞'}</button>`).join('')}</div></div>
  <div class="row"><span>Åpne øyer (hopp over det barnet kan)</span><div class="seg">${ISF.map((x,i)=>`<button data-isl="${i}" class="${S.unl===i?'on':''}">${i+1}</button>`).join('')}</div></div>
  <h4>Hva kan barnet?</h4>
  <div class="skl">${Object.keys(SKN).filter(f=>st[f].n>0).map(f=>`<span>${SKN[f]}</span><div class="bar"><i style="width:${Math.round(100*st[f].m/Math.max(1,st[f].n))}%"></i></div><span>${st[f].m}/${st[f].n}</span>`).join('')||'<span>Ingen data ennå.</span>'}</div>
  <h4>Plusstabellen</h4>${grid}
  <p class="note">Grønn = sitter (svart riktig og raskt flere dager). Lys grønn = øves. Rosa = trenger mer øving. Tall som øves kommer tilbake etter 1, 2, 4, 8 og 16 dager (spredt repetisjon).</p>
  <h4>Tips for å spille sammen</h4>
  <p class="note">Spør: «Hvordan fant du det ut?» · «Vis med fingrene!» · «Hvilke tall er tiervenner?» Ros innsatsen, ikke at barnet er «smart».</p>
  <p class="note">Ingen reklame, kjøp, lenker, tidtaking, liv eller sporing. Alt lagres bare på denne enheten.<br>Norsk stemme på iPad: Innstillinger › Tilgjengelighet › Opplest innhold › Stemmer › Norsk. Lydløs-bryteren kan dempe lyden.<br>Del › Legg til på Hjem-skjerm gir fullskjerm. PS5- eller Xbox-kontroller fungerer også (koble til med Bluetooth).</p>
  <div class="row" style="border:0"><button class="danger" id="oReset">Nullstill alt</button><button class="big w" id="oClose" style="height:64px;font-size:26px">Lukk</button></div>`;
}
function parTap(e){
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.vi!=null){const v=VOS[+b.dataset.vi];if(v){S.opt.vname=v.name;VO=v;save();say('Hei! Jeg er Tiko. Fem pluss tre er åtte.')}return renderPar()}
  if(b.dataset.o){const k=b.dataset.o;S.opt[k]=!S.opt[k];if(k==='voice'&&!S.opt.voice)hush();try{SN.set&&SN.set({sfx:S.opt.sfx,music:S.opt.music})}catch(e){}if(k==='music')music(S.opt.music?'menu':null);save();return renderPar()}
  if(b.dataset.trip!=null){S.opt.trip=+b.dataset.trip;save();return renderPar()}
  if(b.dataset.isl!=null){const i=+b.dataset.isl;S.unl=Math.max(S.unl,i);S.free=Math.max(S.free,i);S.placed=true;save();return renderPar()}
  if(b.id==='oReset'){if(b.classList.contains('arm')){const o=S.opt;S=blank();S.opt=o;save();$('#par').classList.remove('on');return goTitle()}b.classList.add('arm');b.textContent='Trykk igjen for å slette';return}
  if(b.id==='oClose'){$('#par').classList.remove('on');renderMap();gpRefresh()}
}

/* ---------- title ---------- */
function goTitle(){
  hush();L=null;theme(0);setBg($('#tBg'),'eng');
  chw($('#tTk'),tikoSvg('happy',S.hat),'tk pop');
  const cols=['#FF7A6B','#FFB020','#3AA75F','#2D9CEB','#7A6CF0','#C04FE0','#FF7A6B','#FFB020','#3AA75F'];
  $('#logoB').innerHTML='tallreise'.split('').map((c,i)=>`<span style="--lc:${cols[i]};animation-delay:${i*.12}s">${c}</span>`).join('');
  $('#start').innerHTML=icon('spill');
  show('titleS');
}

/* ---------- input plumbing ---------- */
function hold(el,ms,cb){
  let t=null;const stop=()=>{clearTimeout(t);t=null;el.classList.remove('hold')};
  el.addEventListener('pointerdown',e=>{e.preventDefault();el.classList.add('hold');t=setTimeout(()=>{stop();cb()},ms)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>el.addEventListener(ev,stop));
}
let unlocked=false;
function unlock(){if(unlocked)return;unlocked=true;try{const c=vxCtx();if(c){const b=c.createBuffer(1,1,22050),sr=c.createBufferSource();sr.buffer=b;sr.connect(c.destination);sr.start(0)}}catch(e){}prefetchClips();try{SN.unlock&&SN.unlock();SN.set&&SN.set({sfx:S.opt.sfx,music:S.opt.music})}catch(e){}if(TTS)try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}

/* ---------- game controller + keyboard ---------- */
let gpFocus=null,gpOn=false,gpPrev={},gpT=0;
function focusables(){
  const root=$('#par.on')||$('.scr.on');if(!root)return [];
  return $$('button,.lid',root).filter(b=>{if(b.disabled)return false;const r=b.getBoundingClientRect();return r.width>8&&r.height>8&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(b).visibility!=='hidden'&&b.closest('.scr,.modal')&&!b.closest('.lid.up')&&!(b.classList.contains('lid')&&b.classList.contains('up'))});
}
function gpSet(el){if(gpFocus)gpFocus.classList.remove('gpf');gpFocus=el;if(el){el.classList.add('gpf');if(el.scrollIntoView&&CUR==='mapS')el.scrollIntoView({block:'nearest',behavior:'smooth'})}}
function gpRefresh(){if(!gpOn)return;setTimeout(()=>{const f=focusables();if(!gpFocus||f.indexOf(gpFocus)<0){gpSet($('#par.on button')||$('.scr.on .node.cur')||$('.scr.on #start')||$('.scr.on .opt')||$('.scr.on #bag')||$('.scr.on .stone')||$('.scr.on .mnt')||$('.scr.on #dNext')||f[0]||null)}},60)}
function gpMove(dx,dy){
  const f=focusables();if(!f.length)return;if(!gpFocus||f.indexOf(gpFocus)<0){gpRefresh();return}
  const r=rect(gpFocus),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bd=1e9;
  f.forEach(el=>{if(el===gpFocus)return;const q=rect(el),x=q.left+q.width/2-cx,y=q.top+q.height/2-cy;const along=x*dx+y*dy;if(along<=4)return;const perp=Math.abs(x*dy-y*dx);const d=along+perp*2.2;if(d<bd){bd=d;best=el}});
  if(best){gpSet(best);sfx('tap')}
}
function gpPress(){if(gpFocus){unlock();gpFocus.click();cls(gpFocus,'gpp',200);gpRefresh()}}
function gpBack(){
  if($('#par.on')){$('#par').classList.remove('on');return}
  const m={playS:'#pHome',engS:'#eHome',kitS:'#kiHome',doneS:'#dMap'}[CUR];if(m)$(m).click();
}
function gpLoop(){
  const pads=navigator.getGamepads?navigator.getGamepads():[];let any=false;
  for(const p of pads){if(!p)continue;any=true;
    const b=i=>p.buttons[i]&&p.buttons[i].pressed;const ax=p.axes||[];
    const st={a:b(0),bk:b(1),y:b(3),u:b(12)||ax[1]<-.6,d:b(13)||ax[1]>.6,l:b(14)||ax[0]<-.6,r:b(15)||ax[0]>.6,opt:b(9)};
    const now=performance.now();
    ['u','d','l','r'].forEach(k=>{if(st[k]&&(!gpPrev[k]||now-gpT>380)){gpT=now;if(!gpOn){gpOn=true;gpRefresh()}gpMove(k==='l'?-1:k==='r'?1:0,k==='u'?-1:k==='d'?1:0)}});
    if(st.a&&!gpPrev.a){if(!gpOn){gpOn=true;gpRefresh()}else gpPress()}
    if(st.bk&&!gpPrev.bk)gpBack();
    if(st.y&&!gpPrev.y)repeat();
    gpPrev=st;
  }
  if(any)requestAnimationFrame(gpLoop);else gpPrev={};
}
window.addEventListener('gamepadconnected',()=>{gpOn=true;gpRefresh();requestAnimationFrame(gpLoop)});
document.addEventListener('keydown',e=>{
  const k=e.key;const map={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
  if(map[k]){e.preventDefault();if(!gpOn){gpOn=true;gpRefresh();return}gpMove(map[k][0],map[k][1])}
  else if(k==='Enter'||k===' '){if(gpOn&&gpFocus){e.preventDefault();gpPress()}}
  else if(k==='Escape')gpBack();
  else if(/^[0-9]$/.test(k)&&CUR==='playS'){const o=$(`#ans .opt[data-v="${k}"]`);if(o)o.click()}
});
document.addEventListener('pointerdown',()=>{if(gpOn&&gpFocus){gpFocus.classList.remove('gpf')}gpOn=false;gpFocus=null},true);

/* ---------- boot ---------- */
function boot(){
  const isNew=newDay();
  document.addEventListener('click',e=>{
    const id=(e.target.closest('button')||{}).id;
    if(id)sfx('tap');
    if(id==='start'){unlock();if(!S.placed)return startLevel(0,0,'placement');return goMap(isNew&&S.days>1?'God morgen! Det har vokst en ny blomst på engen.':'')}
    if(id==='pHome'){const b=$('#pHome');if(L&&L.k>0&&!b.classList.contains('arm')){b.classList.add('arm');cls(b,'is-shake');say('Trykk en gang til for å gå til kartet.');setTimeout(()=>b.classList.remove('arm'),3000);return}b.classList.remove('arm');return goMap()}
    if(id==='pSpk')return repeat();
    if(id==='engB'||id==='kEng')return goEng();
    if(id==='kitB')return goKit();
    if(id==='eHome'||id==='kiHome'||id==='dMap')return goMap();
    if(id==='dNext'){if(e.target.closest('#dNext').dataset.mode==='kveld')return goKveld();const l=L;const n=l&&nextFrom(l.i,l.j);if(n)return startLevel(n[0],n[1]);return goMap()}
    const nd=e.target.closest('.node');
    if(nd&&CUR==='mapS'){const i=+nd.dataset.i,j=+nd.dataset.j;unlock();if(!playable(i,j)){nd.animate&&nd.animate([{transform:'translateX(0)'},{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'translateX(0)'}],{duration:400});sfx('try');say('Den er ikke åpen ennå.');return}if(S.opt.trip>0&&S.sess.n>=S.opt.trip&&Date.now()-S.sess.t<45*6e4)return goKveld();return startLevel(i,j)}
    if(CUR==='engS')return engTap(e);
    if(id==='kiFood'&&K){K.fi++;sfx('pop');return kitRender()}
    if(CUR==='kitS')return kitTap(e);
  });
  $('#guest').addEventListener('click',()=>{if(L&&L.t&&L.t.fmt!=='eat'){cls($('#guest'),'is-tickle',800);sfx('giggle')}});
  $('#par').addEventListener('click',parTap);
  hold($('#gear'),1600,()=>{renderPar();$('#par').classList.add('on');gpRefresh()});
  hold($('#kGo'),1600,()=>{S.sess.n=0;save();say('Da reiser vi videre!');goMap()});
  document.addEventListener('gesturestart',e=>e.preventDefault());
  document.addEventListener('dblclick',e=>e.preventDefault());
  window.addEventListener('resize',()=>{if(CUR==='playS')fitBoard();if(CUR==='kitS')fitBoard($('#kBoard'))});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()});
  goTitle();
  try{if('serviceWorker' in navigator&&location.protocol==='https:'&&window.top===window&&!/claude/.test(location.host))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
// test hook
window.__tiko={say:say,F:F,PRAISE:PRAISE,hashS:hashS,sentences:sentences,ISL:ISL,AN:AN,ISM:ISM,get S(){return S},get L(){return L},startLevel:startLevel,goMap:goMap,goEng:goEng,goKit:goKit,goKveld:goKveld,answer:v=>answer(v,$(`.opt[data-v="${v}"]`)),facts:facts,save:save,reset:()=>{S=blank();save()}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
