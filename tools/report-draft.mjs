// Preview only. Never add an unreviewed report to the public registry.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {rules, metrics, validReport} from '../assets/report-data.mjs';
const data = JSON.parse(readFileSync(0, 'utf8'));
if (!validReport(data)) throw Error('제보 형식 또는 공개 동의를 확인하세요.');
const {axes,industry='미기재',stack='',verify='없음',unit='—',before,after} = data;
console.log(JSON.stringify({
  issue: 'private-'+createHash('sha256').update(data.reportId ?? JSON.stringify(data)).digest('hex').slice(0,16),
  industry, stack, verify,
  at:new Date().toISOString().slice(0,10),
  axes:Object.entries(axes).map(([id,n])=>[rules[id][0],n]),
  headline:unit==='—' ? null : {name:metrics[data.metric][0], before:before+unit, after:after+unit}
},null,2));
