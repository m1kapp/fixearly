export const rules = {
  quadratic: ["O(n²) 배열 조회", "Quadratic lookup"],
  serialAwait: ["독립 await 직렬화", "Serial await"],
  nplusOne: ["루프 안 N+1", "N+1 query"],
  io: ["루프 안 파일 읽기", "File read in loop"],
  renderGates: ["렌더 인질", "Render gate"],
  coupling: ["순환 의존", "Import cycle"],
  awaitInForEach: ["forEach 안 await", "Await in forEach"],
  statefulRegex: ["전역 정규식 상태", "Stateful regex"],
  discardedPureCall: ["버린 반환값", "Discarded result"],
  sharedRefFill: ["공유 참조 fill", "Shared fill reference"],
  deepEqualSetOp: ["깊은 비교 집합 연산", "Deep equality"],
  numericSortNoComparator: ["숫자 sort 비교자 누락", "Numeric sort"],
  writeOnlyCollection: ["쓰기만 하는 컬렉션", "Write-only collection"],
  indexOfAsBool: ["위치를 진리값으로", "Index as boolean"],
  callbackNoReturn: ["return 없는 콜백", "Missing callback return"],
  asyncInCondition: ["조건 자리의 async 호출", "Async condition"],
  returnInTry: ["try 안 await 없는 return", "Missing await in try"],
  finallySwallow: ["finally 가 삼킨 throw", "Throw swallowed by finally"],
  selfCompare: ["같은 식 두 번 비교", "Self comparison"],
  forInArray: ["배열 for...in", "Array for-in"],
  loopInvariantIndex: ["루프 불변 인덱스", "Loop-invariant index"],
  spreadAccumulator: ["스프레드 누적 O(n²)", "Spread accumulator"],
  regexInLoop: ["루프 안 정규식 생성", "Regex in loop"],
  floatingPromise: ["버려진 Promise", "Floating promise"],
  emptyCatch: ["빈 catch", "Empty catch"],
};
export const fields = {
  industry: {saas:'B2B SaaS',commerce:'커머스',fintech:'핀테크',games:'게임',media:'미디어·콘텐츠',education:'공공·교육',devtools:'개발 도구',health:'헬스케어',other:'기타'},
  stack: {ts:'TypeScript',js:'JavaScript','ts-node':'TypeScript · Node','ts-react':'TypeScript · React','js-node':'JavaScript · Node','js-react':'JavaScript · React','ts-next':'TypeScript · Next.js','js-next':'JavaScript · Next.js','ts-vue':'TypeScript · Vue','js-vue':'JavaScript · Vue',other:'기타'},
  verify: {test:'재현 테스트',benchmark:'벤치마크',production:'운영 지표',none:'없음'}
};
export const metrics = {
  latency:['응답 시간','ms','s'], duration:['실행 시간','ms','s'],
  memory:['메모리 사용량','MB'], errors:['오류율','%'], queries:['쿼리 수','count']
};

export function validReport(r) {
  if (!r || r.consent !== true || !r.axes || Array.isArray(r.axes) || typeof r.axes !== 'object') return false;
  if (!Object.keys(r.axes).length || !Object.entries(r.axes).every(([id,n]) =>
    Object.hasOwn(rules,id) && Number.isSafeInteger(n) && n > 0 && n <= 99999)) return false;
  const keys = ['axes','consent'];
  if (Object.hasOwn(r, 'reportId')) {
    if (typeof r.reportId !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(r.reportId)) return false;
    keys.push('reportId');
  }
  for (const [key,options] of Object.entries(fields)) {
    if (!Object.hasOwn(r,key)) continue;
    if (!Object.values(options).includes(r[key])) return false;
    keys.push(key);
  }
  if (Object.hasOwn(r,'metric')) {
    if (!r.verify || r.verify === fields.verify.none || typeof r.metric !== 'string' ||
        !Object.hasOwn(metrics,r.metric) || !metrics[r.metric].slice(1).includes(r.unit)) return false;
    keys.push('metric','unit');
    for (const k of ['before','after']) {
      if (!Number.isFinite(r[k]) || r[k] < 0 || r[k] > 1e12) return false;
      if (r.unit === '%' && r[k] > 100 || r.unit === 'count' && !Number.isInteger(r[k])) return false;
      keys.push(k);
    }
  }
  return Object.keys(r).every(k => keys.includes(k));
}
