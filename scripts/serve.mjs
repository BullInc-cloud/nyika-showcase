import {createServer} from 'node:http';import {readFile,mkdir} from 'node:fs/promises';
await mkdir('/tmp/nyika-browser-check',{recursive:true});
const allowed=JSON.parse(await readFile('capabilities.json')).publicFiles;
export const server=createServer(async(req,res)=>{const name=req.url==='/'?'index.html':req.url.slice(1);if(!allowed.includes(name)){res.writeHead(404);res.end();return}try{res.setHeader('Content-Type',name.endsWith('.mjs')?'text/javascript':name.endsWith('.json')?'application/json':name.endsWith('.png')?'image/png':'text/html');res.end(await readFile('dist/'+name))}catch{res.writeHead(500);res.end()}});
await new Promise(resolve=>server.listen(8766,'127.0.0.1',resolve));
