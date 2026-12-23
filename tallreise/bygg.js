// Inline local css/js into one index.html
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'src'),out=process.argv[2]||path.join(__dirname,'index.html');
let h=fs.readFileSync(path.join(src,'index.html'),'utf8');
h=h.replace(/<link rel="stylesheet" href="([^"]+\.css)">/g,(m,f)=>'<style>\n'+fs.readFileSync(path.join(src,f),'utf8')+'\n</style>');
h=h.replace(/<script src="([^"]+\.js)"><\/script>/g,(m,f)=>'<script>\n'+fs.readFileSync(path.join(src,f),'utf8').replace(/<\/script/gi,'<\\/script')+'\n</script>');
fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,h);
console.log('wrote',out,(h.length/1024).toFixed(0)+' KB');
