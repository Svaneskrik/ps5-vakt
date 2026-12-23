// Lager stemmeklipp med ElevenLabs -> lyd/<hash>.mp3, viktigste setninger først.
// Bruk: node verktoy/lag-lyd.js <stemme-id> [maks tegn] [modell]
// Nøkkel: miljøvariabelen ELEVENLABS_API_KEY (lokalt), ellers legger skyproxyen den på.
const fs=require('fs'),path=require('path');
const [voice,maxArg,model]=process.argv.slice(2);
if(!voice){console.error('Mangler stemme-id');process.exit(1)}
const MAX=+(maxArg||9500),MODEL=model||'eleven_multilingual_v2';
const dir=path.join(__dirname,'..','lyd');fs.mkdirSync(dir,{recursive:true});
const list=JSON.parse(fs.readFileSync(path.join(__dirname,'setninger.json'),'utf8'));
(async()=>{let used=0,made=0;
for(const o of list){
  const f=path.join(dir,o.h+'.mp3');if(fs.existsSync(f))continue;
  if(used+o.n>MAX)break;
  const body={text:o.tale,model_id:MODEL,language_code:'no',voice_settings:{stability:0.5,similarity_boost:0.8,style:0.35,use_speaker_boost:true}};
  let ok=false;
  for(let k=0;k<4&&!ok;k++){
    const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_22050_32`,{method:'POST',headers:{'xi-api-key':process.env.ELEVENLABS_API_KEY||'proxy','content-type':'application/json'},body:JSON.stringify(body)});
    if(r.ok){fs.writeFileSync(f,Buffer.from(await r.arrayBuffer()));ok=true}
    else{const t=await r.text();console.error(r.status,o.s,t.slice(0,200));if(r.status===401||r.status===402||/quota/i.test(t))process.exit(2);await new Promise(z=>setTimeout(z,2000*(k+1)))}
  }
  if(ok){used+=o.n;made++;if(made%25===0)console.log(made,'klipp',used,'tegn')}
}
console.log('ferdig',made,'nye klipp,',used,'tegn');
})();
