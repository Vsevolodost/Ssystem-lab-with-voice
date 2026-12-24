const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const files=['index.html','course.html','Roadmap-SA.html','study.css','study-features.css','study-app.js','study-data.js','study-enrichment.js','study-explanations.js','study-quizzes.js','roadmap-index.js','study-learning.js','study-theme.js','study-tools-data.js','study-module-checks.js','study-simulations.js','study-workshops.js','study-workshop-ui.js','study-cases-sa.js','study-cases-systems.js','study-cases-ai.js','study-applied.js','study-artifacts.js','study-diagrams.js','study-dashboard.js','v2/index.html','v2/styles.css','v2/unified.css','v2/app.js','v2/roadmap-data.js','v2/roadmap-extension.js','v2/unified-data.js','v2/kb-source.js','v2/kb-profession.js','v2/kb-requirements.js','v2/kb-doc.js','v2/kb-db.js','v2/kb-api.js','v2/kb-security.js','v2/kb-arch.js','v2/kb-ai.js','v2/kb-core.js','assets/dashboard-4k.webp','assets/dashboard-1920.webp','assets/dashboard-mobile.webp'];
const pages=new Map(files.map(file=>['/'+file,file]));pages.set('/','index.html');
http.createServer(async(request,response)=>{
 const pathname=new URL(request.url,'http://localhost').pathname,file=pages.get(pathname);
 if(!file||!['GET','HEAD'].includes(request.method)){response.writeHead(404).end();return;}
 try{const data=await fs.readFile(path.join(__dirname,file));const type=file.endsWith('.webp')?'image/webp':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html';response.writeHead(200,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff'});response.end(request.method==='HEAD'?undefined:data);}catch{response.writeHead(500).end();}
}).listen(Number(process.env.SYSTEM_LAB_PORT||8000),'127.0.0.1',()=>console.log('System Lab: http://127.0.0.1:'+(process.env.SYSTEM_LAB_PORT||8000)+'/'));
