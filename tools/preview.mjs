import {createServer} from 'node:http';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {homedir} from 'node:os';
import {join} from 'node:path';
import {receive} from '../api/reports.mjs';

const inbox = join(homedir(), '.fixearly', 'pending');
async function save(key,value) {
  await mkdir(inbox,{recursive:true,mode:0o700});
  try {
    await writeFile(join(inbox,key.split(':').pop()+'.json'),value,{mode:0o600,flag:'wx'});
    return true;
  } catch (error) {
    if (error.code === 'EEXIST') return false;
    throw error;
  }
}
const mime = {html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',png:'image/png',svg:'image/svg+xml',jpg:'image/jpeg',woff2:'font/woff2'};
const port = Number(process.env.PORT || 4173);
createServer(async (req,res)=>{
  const path = new URL(req.url,'http://localhost').pathname;
  if (path==='/api/reports') return receive(req,res,save);
  const file = path==='/' ? 'index.html' : path.slice(1);
  if (/^(index\.html|favicon\.svg|og\.png|loop\.jpg|assets\/[\w-]+\.(css|js|mjs|png|svg|woff2|txt))$/.test(file)) {
    try {
      const body = await readFile(new URL('../'+file,import.meta.url));
      res.writeHead(200,{'Content-Type':(mime[file.split('.').pop()] || 'text/plain')+'; charset=utf-8'});
      return res.end(body);
    } catch {}
  }
  res.writeHead(404).end();
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'/#community'));
