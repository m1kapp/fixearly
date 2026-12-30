# fixearly

**npx 한 줄로 JS·TS 코드의 버그 줄을 찾는다.** 규칙들은 node·react·angular 같은 남의 저장소에
PR 로 내서 머지된 것들이다. 정적 분석 · 100% 로컬 · LLM 0 · 점수·등급 없음. ([랜딩](https://fixearly.m1k.app))

```bash
npx fixearly --dir=src
```

```
  30개 파일 · 코드 9,631줄

  고칠 줄 13개 — 바로 볼 것 1 · 맥락 확인 8 · 참고 4
  지난 실행 대비: 신규 13 · 유지 0 · 해소 0
    [100] return 없는 콜백 · lib/aws/route53.js:82
      → 콜백이 값을 돌려주게 고치고 결과(찾은 원소·기다린 작업)가 바뀌는 입력을 재현
    [80] 독립 await 직렬화 · lib/aws/alb.js:297
      → 호출 간 데이터 의존성과 동시 실패 정책을 확인
```

(serverless 엔진에 돌린 실제 출력. 맨 위 1건은 [PR 로 냈다](https://github.com/serverless/serverless/pull/13947).)

- **바로 볼 것** — 정적 증거만으로 버그일 가능성이 높은 정확성 규칙. 고쳐서 재현 테스트로 확인하면 된다.
- **맥락 확인** — 성능 후보(O(n²)·순차 await 등). 실제 n 과 호출 간 의존성을 봐야 고칠 가치가 정해진다.
- **참고** — 빈 catch 처럼 대개 의도적인 것.

다시 돌리면 직전 실행과 비교해 **신규·유지·해소**를 센다(`.fixearly-sweep.json`). 해소는 직전 검사에서 보이던 후보가 사라졌다는 뜻이다. 파일 삭제나 검사 범위 변경으로도 사라질 수 있다.

## 사내 개선 사례 공유

재검사 결과에 표시된 공유 명령 한 줄로 검토를 요청할 수 있다. 일반 검사와 미리보기는 제보를 보내지 않는다.

### Claude Code · Codex 지침

아래 문단을 프로젝트의 CLAUDE.md 또는 AGENTS.md에 넣는다. [홈페이지](https://fixearly.m1k.app/#community)에서도 복사할 수 있다.

> 수정 전후에 같은 폴더와 옵션으로 fixearly를 실행하고 테스트한다. 재검사 출력의 npx fixearly --share=… --id=… 명령에서 직접 해결한 항목만 남긴다. 이동·삭제로 사라진 항목은 빼고, 남은 게 없으면 중단한다.
>
> npx fixearly --share-help로 옵션을 확인한다. 팀이 명시한 업종은 --industry, 수정한 패키지의 의존성과 확장자로 확인한 스택은 --stack에 넣는다. 실제 검증 방법은 --verify, 같은 조건에서 측정한 전후 수치는 --metric에 넣는다. 모르는 값은 생략하고 회사명·경로·코드·고객 정보는 넣지 않는다.
>
> 먼저 --dry-run으로 확인한다. 팀이 해당 정보의 외부 공유와 검토 후 공개를 허용한 경우에만 --dry-run을 빼고 한 번 실행한다. 재시도에는 같은 ID를 쓴다.

예시 수치로 미리보기만 실행한다.

```sh
npx fixearly --share=quadratic:1 --industry=saas --stack=ts-node --verify=benchmark --metric=duration:519.51:6.41:ms --dry-run
```

업종과 스택은 미리 정한 분류만 받는다. 검증 방법은 수정 전 실패·후 통과한 재현 테스트(test), 벤치마크(benchmark), 운영 지표(production) 중에서 고른다. 수치는 지표명, 수정 전, 수정 후, 단위 순서다. 예를 들어 `--metric=queries:10:1:count`는 쿼리가 10회에서 1회로 줄었다는 뜻이다. 수치가 없으면 생략한다.

공유 명령은 규칙별 건수, 임의 접수 ID, 공개 동의와 지정한 선택 정보만 전송한다. 접속 기록은 호스팅 서비스에 남을 수 있다. 검토 후 승인한 사례만 홈페이지에 공개한다.

### 운영 및 검토

`npm run dev`로 로컬에서 실행하면 테스트 접수는 홈 디렉터리의 `.fixearly/pending/`에만 저장된다. 로컬 파일은 테스트 후 직접 삭제한다.
운영 서버는 Redis REST 저장소의 `KV_REST_API_URL`, `KV_REST_API_TOKEN`을 운영 환경에만 설정한다. 미설정 시 비공개 요청은 503으로 거절한다. 저장소는 다른 프로젝트와 함께 쓰며 키는 `fixearly:pending:` 접두사로 구분한다. POST /api/reports 는 호스팅 방화벽에서 IP당 10분에 5회로 제한한다.
`fixearly:pending:*` 항목은 30일 뒤 만료되며 같은 접수 ID는 최초 내용만 저장한다. 검토할 값 하나를 JSON으로 내보내 `node tools/report-draft.mjs < report.json`으로 카드 초안을 만든다.
내용과 공개 동의를 확인한 뒤 승인한 초안만 `thanks.json`의 reports에 추가하고 `python3 tools/update-impact-cards.py`로 반영한다. 검토가 끝난 원본은 보관함에서 지운다. 숫자 issue는 공개 GitHub 이슈, 문자열 issue는 비공개 접수의 중복 방지용 ID다. OSS 머지 수에는 합산하지 않는다.

## 규칙 25종

**정확성 12** — `버려진 Promise` · `forEach 안 await` · `공유 참조 fill` · `숫자 sort 비교자 누락` · `전역 정규식 상태` ·
`버린 반환값` · `위치를 진리값으로(indexOf)` · `return 없는 콜백` · `같은 식 두 번 비교` · `조건 자리의 async 호출` · `finally 가 삼킨 throw` · `try 안 await 없는 return`
**성능 10** — `O(n²) 배열 조회` · `루프 안 N+1` · `독립 await 직렬화` · `루프 안 파일 읽기` · `루프 불변 인덱스` · `스프레드 누적` · `루프 안 정규식` · `깊은 비교 집합 연산` · `순환 의존` · `렌더 인질`
**위생 3** — `빈 catch` · `배열에 for...in` · `쓰기만 하는 컬렉션`

규칙마다 고치기 전·후 예시와 그 규칙으로 머지된 PR 은 [랜딩](https://fixearly.m1k.app/#axes)에 있다.

## 규칙은 이렇게 검증한다

1. **남이 이미 고친 걸 읽는다** — 머지된 PR 을 긁어 형태로 묶는다 ([tools/MINING.md](./tools/MINING.md)).
2. **남의 코드에 걸어본다** — 규칙 후보를 오픈소스 74곳(`tools/corpus-repos.json`)에 걸고, 걸린 자리를 손으로 연다.
   오탐이 많으면 떨어뜨린다 (`tools/measure-diagnostic.sh`).
3. **직접 PR 로 낸다** — 남의 저장소 메인테이너가 머지하거나 거절한다. 거절도 사유째 공개한다
   ([IMPACT.md](./IMPACT.md) · [PR-QUEUE.md](./PR-QUEUE.md)).
4. **오탐은 가드로 굳힌다** — [FALSE-POSITIVES.md](./FALSE-POSITIVES.md) 의 계열마다 엔진 가드와 픽스처가 `npm test` 로 묶여 있다.

## 사용법

```bash
npx fixearly --dir=src                 # 고칠 줄 상위 20개
npx fixearly --dir=src --all           # 전부
npx fixearly --dir=src --deps          # 락파일 취약점 · 중단 선언된 의존 (OSV.dev · npm registry, 네트워크 필요)
npx fixearly --dir=. --exclude=apps/devtools   # 모노레포에서 산출물 아닌 패키지 제외
npx fixearly --dir=src --mine          # O(n²) 후보 전체 덤프 (손검증용)
```

git 추적 파일만 읽고, 테스트·벤치·스토리·벤더·생성·미니파이 파일은 알아서 뺀다.
결과는 `public/fixearly.json`(`--out` 으로 변경)에도 떨어진다.

`--deps` 는 **고쳐진 버전이 나온 취약점**과 **저자가 중단 선언한 직접 의존**을 본다. 권고 버전이
배포 런타임(Dockerfile `FROM node:*` · `.nvmrc` · `engines`)에서 도는지도 같이 확인한다.

## 한계

JS·TS 전용이다(`.ts .tsx .js .jsx .mjs .cjs`, TypeScript 컴파일러 API 로 파싱). 설계·테스트·문서·보안은 재지 않는다.
성능 후보는 실행 시점의 n 을 모르므로 "맥락 확인"으로만 낸다.

## 라이선스

MIT
