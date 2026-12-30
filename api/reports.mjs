import {createHash} from 'node:crypto';
import {validReport} from '../assets/report-data.mjs';

// A private Redis REST inbox. Reject duplicates and expire unreviewed submissions after 30 days.
async function store(key, value) {
  const {KV_REST_API_URL:url, KV_REST_API_TOKEN:token} = process.env;
  if (!url?.startsWith('https://') || !token) throw Error();
  const res = await fetch(url, {
    method:'POST', headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
    body:JSON.stringify(['SET',key,value,'EX',2592000,'NX']), signal:AbortSignal.timeout(5000)
  });
  if (!res.ok) throw Error();
  const {result,error} = await res.json();
  if (error || (result !== 'OK' && result !== null)) throw Error();
  return result === 'OK';
}

export async function receive(req,res,save) {
  const end = status => {res.statusCode = status; res.end();};
  if (req.method !== 'POST') return end(405);
  if (req.headers['content-type']?.split(';')[0] !== 'application/json') return end(415);
  if (req.headers['sec-fetch-site'] === 'cross-site') return end(403);
  let report;
  try {
    if (req.body !== undefined) report = req.body;
    else {
      let body = '';
      req.setEncoding('utf8');
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 4096) return end(413);
      }
      report = JSON.parse(body);
    }
    if (!validReport(report)) return end(400);
  } catch { return end(400); }
  const value = JSON.stringify(report);
  if (Buffer.byteLength(value)>4096) return end(413);
  const key = 'fixearly:pending:'+createHash('sha256').update(report.reportId ?? value).digest('hex');
  try { end(await save(key,value) ? 201 : 204); } catch { end(503); }
}
export default (req,res) => receive(req,res,store);
