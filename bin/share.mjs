import {randomUUID} from 'node:crypto';
import {parseArgs} from 'node:util';
import {fields, metrics, validReport} from '../assets/report-data.mjs';

export const usage = [
  'npx fixearly --share=규칙ID:건수[,규칙ID:건수] [--id=UUID] [--dry-run]',
  ...Object.entries(fields).map(([k,v]) => '--'+k+'='+Object.keys(v).join('|')),
  '--metric=지표:수정전:수정후:단위 (검증 방법 필수)',
  ...Object.entries(metrics).map(([k,v]) => k+' '+v.slice(1).join('|'))
].join('\n');

export function shareReport(args) {
  const axes = {};
  const options = Object.fromEntries(['share','id','metric',...Object.keys(fields)].map(k=>[k,{type:'string'}]));
  options['dry-run'] = {type:'boolean'};
  const {values,tokens} = parseArgs({args,options,tokens:true});
  if (!values.share || tokens.length !== Object.keys(values).length) throw Error(usage);
  for (const entry of values.share.split(',')) {
    const match = /^([A-Za-z]+):([1-9]\d{0,4})$/.exec(entry);
    if (!match || Object.hasOwn(axes, match[1])) throw Error(usage);
    axes[match[1]] = Number(match[2]);
  }
  const report = {axes, consent:true, reportId:values.id ?? randomUUID()};
  for (const [field, choices] of Object.entries(fields)) {
    if (values[field] === undefined) continue;
    if (!Object.hasOwn(choices,values[field])) throw Error(usage);
    report[field] = choices[values[field]];
  }
  if (values.metric !== undefined) {
    const parts = /^([a-z]+):(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):([a-zA-Z%]+)$/.exec(values.metric);
    if (!parts) throw Error(usage);
    const [,metric,before,after,unit] = parts;
    Object.assign(report,{metric,before:Number(before),after:Number(after),unit});
  }
  if (!validReport(report)) throw Error('규칙·접수 ID·검증 방법과 측정 단위를 확인하세요.\n'+usage);
  return report;
}

export async function sendReport(args) {
  const report = shareReport(args);
  console.log('공유 내용:', JSON.stringify(report));
  if (args.includes('--dry-run')) return console.log('미리보기 · 전송하지 않았습니다.');
  const res = await fetch('https://fixearly.m1k.app/api/reports', {
    method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(report),
    redirect:'error', signal:AbortSignal.timeout(10000)
  }).catch(() => null);
  if (res?.status === 204) return console.log('이미 접수된 ID입니다. 최초 내용을 유지했습니다.');
  if (res?.status !== 201) throw Error('접수 미확인 · 재시도 시 같은 --id='+report.reportId+' 옵션을 사용하세요.');
  console.log('검토 요청 접수 완료 · 아직 공개되지 않았습니다.');
}
