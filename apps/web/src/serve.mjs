import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../dist/',import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml'};
const headers={'Content-Security-Policy':"default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Permissions-Policy':'camera=(), microphone=(), geolocation=()','Cache-Control':'no-cache'};
const port=Number(process.env.PORT||8080);
createServer(async(req,res)=>{try{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{...headers,Allow:'GET, HEAD'});return res.end();}const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);let file=resolve(root,`.${pathname}`);if(file!==resolve(root)&&!file.startsWith(resolve(root)+sep)){res.writeHead(400,headers);return res.end();}let status=200;try{if((await stat(file)).isDirectory())file=resolve(file,'index.html');await stat(file);}catch{file=resolve(root,'404.html');status=404;}const body=await readFile(file);res.writeHead(status,{...headers,'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':body.length});res.end(req.method==='HEAD'?undefined:body);}catch{res.writeHead(400,headers);res.end();}}).listen(port,'0.0.0.0',()=>console.log(`Noverlap preview on http://localhost:${port}`));
