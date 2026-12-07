# 오탐 카탈로그

이 도구가 **실제로 밟은 오탐**의 정본이다. [PATTERNS.md](./PATTERNS.md)가 "무엇을 잡나"라면
여기는 **"무엇을 잡으면 안 되나"**다. 둘은 같은 무게다 — 가드가 패턴의 절반이라는 말은
[LOOP.md](./LOOP.md)에 적혀 있는데, 정작 가드 목록은 엔진 주석에 흩어져 있었다.
흩어진 지식은 다음 사람이 같은 오탐을 다시 밟는다.

## 규칙

1. **오탐은 기억이 아니라 코드로 남긴다.** 계열마다 `FP:<id>` 태그를 엔진 주석에 박는다.
   `npm test` 가 이 표와 엔진 태그가 1:1인지 확인한다 — 가드를 지우면 테스트가 깨진다.
2. **증거를 같이 적는다.** "그럴 것 같다"는 가드를 넣지 않는다. 어느 저장소 어느 파일에서
   밟았는지 적을 수 없으면 아직 오탐 계열이 아니라 가설이다.
3. **가드는 미탐을 산다.** 오탐 0을 위해 미탐을 받아들인 자리는 그렇게 적는다.
   숨기면 나중에 "왜 이건 안 잡히지"로 되돌아온다.
4. **픽스처가 있으면 계열이 닫힌다.** 픽스처 없는 가드는 리팩터 한 번에 조용히 죽는다.

## 계열

| id | 축 | 무엇을 잘못 잡았나 | 어디서 밟았나 | 가드 | 픽스처 |
|---|---|---|---|---|---|
| `io-name-collision` | 루프 안 파일읽기 | 이름만 보고 유저 함수로 해석 — `x.get()`·`x.find()` 같은 빌트인 호출을 "리더 함수 호출"로 셌다 | 코퍼스 스캔에서 **834곳** | 빌트인 메서드명 제외 + 리더 해석을 파일 스코프로 한정 → 834 → 36 | `io-in-loop.ts` |
| `exported-name-escapes-file` | 쓰기만 하는 컬렉션 | `export const allNativeEvents = new Set()` — 이 파일엔 `.add` 뿐이고 읽는 쪽이 다른 모듈에 있다 | react `DOMPluginEventSystem`·`ReactDOMEventHandle` 가 읽는다 | export 된 이름은 통째로 제외 | `write-only-collection.ts` |
| `write-return-value-is-read` | 쓰기만 하는 컬렉션 | `if (skipExit.delete(node)) return` — `delete` 는 있었는지를 돌려주고 그 불리언이 곧 조회다 | tailwind | 값이 버려지는 호출(`ExpressionStatement`)일 때만 쓰기로 센다 | `write-only-collection.ts` |
| `same-name-twice` | 쓰기만 하는 컬렉션 | 다른 스코프의 동명 변수를 한 덩어리로 봤다 | 코퍼스 검증 | 같은 이름이 두 번 선언되면 그 이름은 통째로 포기(미탐을 산다) | `write-only-collection.ts` |
| `write-only-read-commented-out` | 쓰기만 하는 컬렉션 | 읽는 코드를 주석으로 꺼 둔 자리 — 지우자는 PR 은 다시 켤 계획으로 닫힌다 | react devtools `fiber/renderer.js:792` `hideElementsWithPaths` (`/* DISABLED: …/pull/28417 */`, 10-09) | 같은 파일 주석 안에 `이름.size/has/get/forEach…`·`of 이름` 이 있으면 제외 | `write-only-collection.ts` |
| `write-only-gc-retention` | 쓰기만 하는 컬렉션 | 객체가 수거되지 않게 참조만 들고 있는 보관용 Set — 읽지 않는 게 정상이다(Electron `Notification` 은 참조를 잃으면 수거돼 클릭 핸들러가 사라진다) | cindy `desktop/src/main/notificationService.ts:101` `liveNotifications` · oh-my-pi `coding-agent/src/exec/bash-executor.ts:208` `retainedShells` (10-10 사냥터) | 이름이 retain·alive·live*·hold·pinned 류면 제외 | `write-only-collection.ts` |
| `awaited-custom-foreach` | forEach 안 await | `await x.forEach(async …)` 는 프라미스를 돌려주는 자체 forEach 라 기다린다 | crawlee `dataset.ts:572` `Dataset.forEach` (10-07) | forEach 호출 자체가 `await` 되면 제외 | `await-in-foreach.ts` |
| `floating-other-class-member` | floating promise | `this.x()` 의 x 를 같은 파일 다른 클래스의 async x 로 오인 | mastra `agent-controller/session.ts:831` `SessionThread.set` (10-08) | 감싸는 클래스가 x 를 직접 선언했으면 그 선언의 async 여부로 판정 | `floating-promise.ts` |
| `floating-benign-callee` | floating promise | 버려도 잃는 게 없는 async 함수 — 자기 본문에 await 가 없거나 본문 전체가 catch 있는 try 하나 | slidev `saveSnapshot` · Trilium `openInWindowCommand` · serverless `#streamContainerLogs` · kilocode `optimizeTable` (10-08) | 같은 이름의 선언이 전부 무해하면 제외 | `floating-promise.ts` |
| `discard-needs-pure-method` | 버린 반환값 | 이름이 같은 제자리 변경 — DOM `normalize()`, `location`/`router` 의 `replace`, 같은 파일이 선언한 자체 메서드 | pdf.js `formcalc_parser.js:361` `AstIdentifier.toLowerCase` · FastGPT `router.replace` (10-08) | 순수 메서드 목록만 보고, 같은 파일이 같은 이름을 선언했거나 이동 객체면 제외 | `discarded-pure-call.ts` |
| `replace-as-iterator` | 버린 반환값 | 둘째 인자가 함수인 `replace` 는 매치를 모으는 순회 관용구다 | pdf.js `scripting_api/util.js:351` (10-08) | 둘째 인자가 함수면 제외 | `discarded-pure-call.ts` |
| `replace-non-string-arg` | 버린 반환값 | 둘째 인자가 객체·배열 리터럴인 `replace` 는 String#replace 가 아니다 | bokeh `ui/dialog.ts:127` `InlineStyleSheet.replace(":host", {…})` (10-08) | 둘째 인자가 객체·배열 리터럴이면 제외 | `discarded-pure-call.ts` |
| `replace-needs-two-args` | 버린 반환값 | 인자 1개 `replace` 는 NodePath·location·router 의 제자리 교체·이동이다 | carbon `upgrade/transforms/icons-react-size-prop.js:43` (10-08) | String#replace 는 늘 인자 2개 — 2개일 때만 본다 | `discarded-pure-call.ts` |
| `discard-receiver-passed-along` | 버린 반환값 | 수신자를 인자 안에서 다시 넘기면 호출된 쪽이 수신자에 직접 push 한다 — 버린 concat 은 군더더기 | semi-design `cascader/item.tsx:384` (10-08) | 인자 안에 수신자 이름이 다시 나오면 제외 | `discarded-pure-call.ts` |
| `discard-receiver-not-string` | 버린 반환값 | 같은 함수가 수신자에 문자열·배열에 없는 멤버를 쓰면 자체 객체의 제자리 변경 메서드다 | compromise `verbs/api/conjugate/toFuture.js:48` · super-productivity `tasks/short-syntax.ts:607` (10-09, 7건) · Babylon `Culling/Octrees/octree.ts:93` `this._selectionContent` (속성 체인 수신자) | 함수 안에서 수신자.X 의 X 가 String·Array 프로토타입에 없으면 제외 — 수신자가 `this.a`·`a.b` 체인이어도 같은 텍스트로 비교 | `discarded-pure-call.ts` |
| `return-in-try-retry-recursion` | try 안 await 없는 return | 자기 자신을 다시 부르는 재시도는 불린 쪽이 같은 try/catch 로 거절을 처리한다 | lexical `dependency-check/check.mjs:183` `return fetchPackument(name, attempt + 1)` · fastify · formbricks · directus · react-router · payload (12-07, 6건) | 불린 이름(this. 뗀)이 감싼 함수 이름과 같으면 제외 | `return-in-try.ts` |
| `trim-with-args` | 버린 반환값 | String#trim 계열은 인자가 없다 — 인자 있는 `.trim(n)` 은 자체 컬렉션의 제자리 축소다 | cesium `Cesium3DTilesetBaseTraversal.js:63` `traversal.stack.trim(traversal.stackMaximumLength)` (11-25, 4건) | trim·trimStart·trimEnd·toLowerCase·toUpperCase 에 인자가 있으면 제외 | `discarded-pure-call.ts` |
| `discard-receiver-constructed` | 버린 반환값 | 같은 파일에서 `new Foo()` 로 만든 이름은 문자열이 아니다 | cesium `Cesium3DTileset.js:3682` `tileset._backfaceCommands.trim()` · `:3910` `this._cache.trim()` (11-25, 2건) | 파일 안 `x = new Foo()` 대입·선언의 마지막 이름과 수신자의 마지막 이름이 같으면 제외 — 같은 이름의 진짜 문자열 변수를 놓칠 수 있다 | `discarded-pure-call.ts` |
| `index-bang-startswith` | 위치를 진리값으로 | `!s.indexOf(x)` 는 "맨 앞에 있다"(startsWith) 관용구고, `!!(name && name.indexOf(P))` 는 -1·양수를 일부러 참으로 쓴다 | echarts `util/model.ts:579` `isNameSpecified` (주석으로 의도를 밝힘, 10-10 원형) | 괄호·`&&`·`||` 만 타고 올라가 조건(if·while·삼항·술어 콜백 본문)에 닿을 때만 잡는다 — `!`·대입·반환·비교는 값 자리 | `index-of-as-bool.ts` |
| `index-repo-startswith-style` | 위치를 진리값으로 | 위치를 "0번 자리" 의미로 쓰는 저장소에서 `if (s.indexOf('curl '))` 는 "curl 로 시작하지 않으면"이라는 의도다 | whistle `lib/util/index.js:1266` · `parse-curl.js:70,84` · `plugins.js:363` · `log.js:258` (10-10 사냥터) — 저장소에 `!x.indexOf(` 17회, 진짜 버그가 나온 Ghost·vscode·nx·angular·n8n 은 0회 | 분석한 파일 전체에서 `!x.indexOf(` 가 3번 이상이면 이 축을 끈다(그 저장소의 진짜 버그는 미탐으로 산다) | `index-of-as-bool-style.ts` |
| `predicate-result-discarded` | return 없는 콜백 | 결과를 버리는 `filter`·`some` 은 forEach 대용이다 — 콜백이 값을 안 돌려줘도 동작이 같다 | medusa `dal/mikro-orm/mikro-orm-repository.ts:375`(forEach 화살표 식 본문) · cypress `config/src/browser.ts:205` (10-10 원형) | 호출이 문장(`ExpressionStatement`)·`void`·forEach 화살표 식 본문이면 제외 · 동기 `map` 은 `Promise.all` 류의 인자일 때만 | `callback-no-return.ts` |
| `map-sync-tail` | return 없는 콜백 | `Promise.all(xs.map(x => { …; this.crons.push(c) }))` — 동기 등록만 하는 map 은 기다릴 게 처음부터 없다 | payload `packages/payload/src/index.ts:864` cron 등록 (10-10 코퍼스) | 마지막 문장이 push·set·add·log 류 동기 호출이면 제외 | `callback-no-return.ts` |
| `self-compare-nan-idiom` | 같은 식 두 번 비교 | `x !== x` 는 NaN 검사 관용구다 | vue `runtime-core/src/vnode.ts:498` `vnode.key !== vnode.key` · mobx `utils/eq.ts:59` `+a !== +a` (10-10 원형) | `!==`·`!=` 는 비교 집합에서 뺀다. 맨 이름의 `x === x`·`x >= x` 도 "NaN 아님" 관용구라 뺀다(lodash `value === value`·node `comparisons.js`·svelte `equality.js`·vega `extentIndex.ts:31` `b >= b`). `x - x` 는 비교로 보지 않는다(fingerprintjs `architecture.ts:13` 이 Infinity 로 NaN 을 만든다) — 속성 `this.x === this.x` 만 본다(미탐을 산다: typescript `schema.ts` 의 `field.type !== field.type`) | `self-compare.ts` |
| `self-compare-render-idiom` | 같은 식 두 번 비교 | `label && label`·JSX `{option.icon && option.icon}` 은 렌더 관용구거나 무해한 중복이다 | payload·next.js 예제 템플릿 `components/Link/index.tsx` 수십 곳 · Ghost `shade/filters.tsx` (10-10 원형) | `&&`·`||` 중복은 맨 이름 하나이거나 JSX 식 자식이면 뺀다 | `self-compare.ts` |
| `self-compare-flow-generic` | 같은 식 두 번 비교 | Flow 파일을 JS 로 읽으면 `Array<Array<T>>` 가 `Array < Array` 비교로 깨진다 | react `react-server/src/ReactFizzServer.js:398` (10-10 코퍼스) | 파일 머리 2000자 안에 `@flow` 가 있으면 이 축은 건너뛴다 | `self-compare.ts` |
| `self-compare-call-constant` | 같은 식 두 번 비교 | 테스트가 `equal(NaN, NaN)`·`equals(undefined, undefined)` 처럼 상수를 일부러 같은 값과 비교하고, `timingSafeEqual(b, b)` 는 길이가 다를 때 하는 더미 비교다 | deno `assert/equal_test.ts:23` · Cesium `core/Specs/Matrix4Spec.js:2662` · super-productivity `electron/local-rest-api.ts:305` · twinny `gateway/server.ts:181` (10-10 사냥터 172곳) | 비교 함수 호출은 인자가 `Math`·`Number` 가 아닌 속성 접근일 때만 · `timingSafeEqual` 은 제외 | `self-compare.ts` |
| `magic-string-file` | 버린 반환값 | magic-string 의 `replace`·`trim` 은 제자리 변경이다 | rollup `Module.ts:831` · storybook `strip-story-hmr-boundaries.ts:25` (10-08) | magic-string 을 import 하는 파일은 이 축에서 제외 | — |
| `regex-exec-walk` | 전역 정규식 상태 | `while ((m = re.exec(s)) !== null)` 는 `/g` 의 정석 순회 관용구다 | twenty (거기선 `lastIndex = 0` 리셋까지 하고 있었다) | `.exec()` 는 이 축에서 제외 | `stateful-regex.ts` |
| `regex-created-in-loop` | 전역 정규식 상태 | 루프 안에서 만든 정규식은 매 회 새 객체라 `lastIndex` 가 샐 수 없다 | 코퍼스 검증 | 루프 안 선언은 제외 | `stateful-regex.ts` |
| `regex-lastindex-reset` | 전역 정규식 상태 | 저자가 `RE.lastIndex = 0` 으로 이미 막아둔 자리를 버그로 잡았다 | nx `update-jest-preset-angular-setup.ts:43·61` — 그 저장소 후보 **2건이 전부 오탐** | `<이름>.lastIndex` 를 파일에서 쓰거나 읽으면 그 이름 제외 — 읽기는 Babylon `spriteManager.ts:435` 에서 추가(10-07) | `stateful-regex.ts` |
| `regex-match-resets` | 전역 정규식 상태 | 같은 반복 앞쪽의 `str.match(RE)` 가 `/g` 의 `lastIndex` 를 0 으로 되돌려 `test()` 가 매번 깨끗하다 | compromise `05-parens-merge.js:16` (10-07) | 같은 루프 본문에서 `test()` 보다 앞선 `match`·`replace`·`replaceAll(RE, …)` 가 있으면 제외 | `stateful-regex.ts` |
| `for-in-needs-array-evidence` | 배열에 for...in | 객체에 쓰는 `for...in` 은 정상인데 같이 잡았다 | 코퍼스 검증 | 배열이라는 증거(리터럴·`map`·`filter`·`split`)가 있는 변수만 | `for-in-array.ts` |
| `for-in-name-collision` | 배열에 for...in | 증거를 파일 스코프로 모으는 탓에, 다른 함수에서 같은 이름이 배열로 선언돼 있으면 객체를 도는 정상 `for...in` 까지 끌려왔다 | mongoose `schema.js:2396`(객체 인덱스 스펙) 이 `schema.js:1005` 의 동명 배열 때문에 잡혔다 — 그 저장소 후보 2건 중 1건 | 같은 이름이 파일에서 두 번 이상 선언되면(파라미터 포함) 포기한다 — `same-name-twice` 와 같은 정책이고 미탐을 산다 | `for-in-array.ts` |
| `throw-path-runs-once` | O(n²) 배열 조회 | 반복대상과 같은 배열을 스캔해 '같이 자람'으로 떴지만, 그 스캔은 throw 하는 블록 안의 오류 메시지 조립이었다 — 실패할 때 한 번 돈다 | jest `jest-config/src/index.ts:283·285` (`ensureNoDuplicateConfigs`) — 그 저장소 `[같이자람]` 2건이 전부 이것. webpack `ExportsInfo.js:707` 도 호출자 쪽에서 같은 이유였다(파일 밖이라 이 가드로는 못 잡는다) | 수신자에서 루프까지 올라가며 `throw` 문을 가진 블록이 있으면 `throw-path` 컷 + coGrows 해제 | `quadratic-co-growth.ts` |
| `quad-loop-header-once` | O(n²) 배열 조회 | for-of 반복 대상 식·for 초기화식 안의 스캔은 루프 진입 때 한 번 평가된다 | elysia `src/index.ts:8039` `for (const type of types.some(…) ? […] : types)` (10-11, 74곳 표본 53개 손검증) | for-of/for-in 의 `expression` 과 for 의 `initializer` 는 바깥 루프 문맥으로 걷는다 | `quadratic-gates.ts` |
| `quad-object-values-enum` | O(n²) 배열 조회 | `Object.values(Enum)` 바깥은 enum·상수 객체의 고정 목록이다 — 루트가 `Object` 라 데이터로 봤다 | immich `repositories/integrity.repository.ts:50` `Object.values(IntegrityReport).map(… counts.find …)` (10-11) | `Object.values/keys/entries(X)` 에서 X 가 대문자 시작이거나 모듈 상수면 `const-outer` 컷 | `quadratic-gates.ts` |
| `quad-string-slice-name` | O(n²) 배열 조회 | `slice`·`concat` 은 문자열에도 있어, 문자열 slice 로 만든 이름 하나가 파일 전체의 같은 이름을 배열로 만들었다 | webpack `lib/css/syntax-parser.js:15273` `text.indexOf("*/", i + 2)` (2609행 `const text = store.input.slice(…)`) (10-11) | 이 둘만으로 얻은 배열 증거는 같은 파일에 같은 이름의 배열 아닌 선언이 있으면 버린다 | `quadratic-gates.ts` |
| `retry-loop-no-condition` | 순차 I/O (N+1) | 조건 없는 `for (let attempt = 0; ; attempt++)` 는 라벨이 비어 재시도 의도 규칙을 못 탔다 | vscode `agentHost/node/codex/codexProviderConfiguration.ts:42` (10-11, 순차 I/O 표본 34개 손검증) | for 의 조건이 없으면 초기화식(let/const 제거)을 라벨로 쓴다 | `n-plus-one.ts` |
| `serial-in-transaction` | 순차 I/O (독립 순차 await) | 인자에 `transaction`·`lock` 옵션을 넘기는 연속 조회는 한 커넥션을 공유해 병렬로 펴도 줄 서서 돈다 | outline `routes/api/subscriptions/subscriptions.ts:184` — 코드 주석이 그렇게 밝힌다 (10-11) | 구간 안 호출 하나라도 객체 인자에 `transaction`/`lock` 속성이 있으면 구간을 버린다 | `serial-await.ts` |
| `async-cond-name-kind` | 조건 자리의 async 호출 | 맨 이름 호출 `isEngineValid(…)` 은 import 한 동기 함수였는데, 같은 파일의 같은 이름 async **메서드**와 맞춰 잡혔다 | vscode `extensionManagement/common/extensionGalleryService.ts:1953` · `userDataSync/common/settingsSync.ts:271` `isEmpty(…)` (10-15 원형) | 맨 이름은 함수 선언·변수에만, `this.x()` 는 메서드에만 맞춘다 | `async-in-condition.ts` |
| `fill-domain-api` | 공유 참조 fill | `page.fill(selector, {...})` 처럼 도메인 API 의 `.fill()` 을 `Array.prototype.fill` 로 봤다 | playwright **3곳** | 수신자가 '배열을 만드는 표현'일 때만 | `shared-ref-fill.ts` |
| `map-is-not-a-loop` | 루프 안 new RegExp | 모듈 로드 시 1회 도는 `CACHED = entries.map(... new RegExp ...)` 를 재컴파일로 봤다 | 코퍼스 검증 | 진짜 반복문(`for`/`while`) 안에서만 | `regex-in-loop.ts` |
| `derived-copy` | 루프 안 인덱스 재구축 | `new Set(x).add(y)` 는 재구축이 아니라 '수정한 파생 복사본'이다 | 코퍼스 검증 | 생성 직후 체이닝된 수정은 제외 | `loop-invariant-index.ts` |
| `loop-var-argument` | 루프 안 인덱스 재구축 | 인자가 루프 변수를 참조하면 매 회 값이 달라 호이스팅 자체가 불가능하다 | 코퍼스 검증 | 루프 변수를 참조하면 제외 | `loop-invariant-index.ts` |
| `reassigned-in-loop` | 루프 안 인덱스 재구축 | 루프 **밖**에서 선언됐다는 이유로 '불변'으로 봤는데, 루프 안에서 다시 대입되고 있었다 | mongoose `getModelsMapForPopulate.js:151` — `modelNames = res.modelNames` 바로 뒤의 `new Set(modelNames)` | 루프 본문에서 대입되는 이름(`=`·복합대입·`++`)이 인자에 있으면 제외 | `loop-invariant-index.ts` |
| `per-iteration-state` | 루프 안 인덱스 재구축 | 결과가 객체 프로퍼티·배열 원소·인자로 빠져나가는데 호이스팅하라고 했다 — 그러면 모든 반복이 같은 인스턴스를 공유한다 | mongoose `getModelsMapForPopulate.js:675·676` — `localField: new Set([data.localField])` | 결과가 리터럴 프로퍼티·원소·호출 인자로 escape 하면 제외 | `loop-invariant-index.ts` |
| `loop-header-runs-once` | 루프 안 인덱스 재구축 · 루프 안 정규식 생성 | 루프 **헤더**를 본문으로 셌다 — `for (const x of new Map(fields))` 의 Map 은 반복마다가 아니라 한 번 만들어진다 | mongoose `model.js:2000` · nx 후보 **4건이 전부** 이 형태였다(`daemon-environment.ts:396·461` · `escape-dollar-sign-env-variables.ts:48` · `pruned-output.ts:745`) — `for (const x of new Set(xs))` 는 중복 제거 후 순회하는 관용구다 | for-of·for-in 의 순회 대상과 for 의 초기화·조건·증감은 바깥 루프 문맥으로 본다 | `loop-invariant-index.ts` |
| `floating-needs-async-context` | floating promise | async 컨텍스트 밖에서는 `await` 를 붙일 수 없어 기계적 수정이 아니다 | 코퍼스 검증 | async 함수 안에서만 | `floating-promise.ts` |
| `floating-method-vs-bare-call` | floating promise | 메서드·클래스 필드는 맨 이름으로 호출될 수 없다. `async onError() { onError(e) }` 안의 호출은 구조분해한 옵션 콜백이다 | supabase studio mutation 템플릿 285곳 (2026-10-01) | 맨 이름 호출은 함수 선언·변수 대입 함수와만, `this.x()` 는 메서드·필드와만 맞춘다 | `floating-promise.ts` |
| `promise-all-batching` | 루프 안 DB/HTTP (N+1) | `Promise.all(items.map(async …))` 는 병렬 배칭인데 순차 N+1 로 봤다 | 코퍼스 스캔 | 루프 안에서 **직접 await** 하는 호출만 센다 — 중첩 함수 경계와 `inCombinator` 가 **각각 독립으로** 막는다(하나만 빼면 안 뚫린다) | `n-plus-one.ts` |
| `intentional-sequential-loop` | 루프 안 DB/HTTP (N+1) | 청크·재시도·페이지네이션 루프를 N+1 로 봤다 — 그건 메모리·레이트리밋 때문에 일부러 줄 세운 것이라 `Promise.all` 로 펴면 의미가 바뀐다 | 픽스처를 쓰다 발견했다(2026-09-10): 배칭 케이스를 `for (const chunk of chunks)` 로 썼더니 배칭 가드가 아니라 이 규칙에 먼저 걸려 있었다 | 루프 라벨이 `chunks?`·`batches?`·`retries`·`attempt`·`page`·`cursor`·`hasMore` 등이면 루프를 통째로 건너뛴다 | `n-plus-one.ts` |
| `minified-bundle` | 전 축 | 저장소에 커밋된 벤더 번들·시드 에셋이 git 추적 대상이라 모든 필터를 통과했다 | `for...in` **129곳** 오탐 + 점수 왜곡(twenty 78 B → 86 A, maxCog 356 → 97, 중복 15.7% → 9.5%) | 파일명 관례 + "한 줄이 비정상적으로 길다"로 전역 제외 | selftest `커밋된 벤더 번들은 제외된다` |
| `non-production-file` | 전 축 · 데드코드 | knip 이 `.test-d.ts`·`benchmarks/` 를 "미사용"으로 보고했다 | 데드 **181곳**(파일 수보다 많았다) | 비-프로덕션 파일을 모든 축에서 일관 제외 + 분석 대상과 교집합만 집계 | selftest `테스트 파일은 프로덕션에서 빠진다` |
| `capitalized-specs-dir` | 전 축 | 대문자 `Specs/` 테스트 디렉터리가 제품 코드로 읽혔다 | cesium `packages/engine/Specs/Core/getImageFromTypedArraySpec.js:4` 공유 참조 fill (11-25, 2건) | 비-프로덕션 디렉터리에 `Specs?`·`specs?` 추가 | selftest `대문자 Specs/ 테스트 디렉터리는 제외된다` |
| `retroactive-author-association` | (측정 자체) | "그 저장소에 처음 내는 사람의 수락률"을 GitHub `author_association` 으로 재려 했다 | PR 이 머지되면 저자가 **소급해서** CONTRIBUTOR 가 된다 — 우리 머지 4건(outline#13117 · nocodb#14309 · vite#23114 · ghost#29831)도 낼 때는 NONE 이었는데 지금은 전부 CONTRIBUTOR 로 조회된다 (2026-08-11) | 그 계산을 걷어냈다. "NONE 이면서 머지됨"은 구조적으로 0 이라 cal.com 0/43 같은 가짜 0% 가 나온다 | 해당 없음 — 이 계열은 가드가 아니라 **걷어낸 계산**이라 고정할 코드가 없다 |
| `path-scope-outside-root` | (측정 자체) | 제외 규칙이 절대경로에 물려, 측정 대상 **바깥** 디렉터리 이름이 판정을 뒤집었다 | `/private/tmp` 아래 클론한 storybook — 1559개가 전부 제외되고 **"SSS 100점"** 이 나왔다 (2026-08-10) | 판정을 `--dir` 기준 상대경로로. 0개면 채점 대신 실패 | selftest `제외 규칙 경로 범위` |

## 가드로 못 막아서 **축을 폐기한 것**

오탐이 늘 가드로 끝나지는 않는다. 정적으로 안전하게 가를 수 없으면 축을 버리는 게 맞다.
버린 이유를 남기지 않으면 다음 사람이 같은 축을 다시 만든다.

| 폐기된 축 | 왜 | 증거 |
|---|---|---|
| 가짜 조인 | `for a { for b { if (b.k === a.scalar) } }` 를 조인으로 봤는데, 안쪽이 *탐색*이 아니라 이미 필터된 배열 순회였다. 가드가 어렵고 실적 0 | 다만 이 오탐이 진짜 패턴(`filter` 그룹핑)을 찾아줬다 |
| 변수 담은 async map | `const xs = arr.map(async …); await Promise.all(xs)` 에서 앞줄만 보고 "미대기"로 판정. 데이터플로우 없이 `Promise.all(변수)` 를 못 본다 | vite·n8n·angular **3/3 오탐** |
| renderGates | 오탐이 아니라 **한 번도 발동하지 않았다**. 존경받는 OSS 14종에서 0회 — 죽은 축은 공짜 점수를 준다 | 점수에서 제외 |

## 가드가 아직 없는 것 — 손검증으로만 거른다

정적으로 못 가르는 자리다. 여기 적힌 건 **⑥ 손 검증 단계에서 반드시 확인한다.**

| 계열 | 무엇 | 증거 |
|---|---|---|
| 재시도 루프 | 락 획득 재시도처럼 "순차가 의도"인 루프 안 `execute` | immich `execute` 4곳 중 **3곳이 오탐** |
| 트랜잭션 내부 | 같은 트랜잭션에서 순서가 보장돼야 하는 순차 await | 코퍼스 스캔 |
| 단일 커넥션 | `Promise.all` 로 감싸도 드라이버가 큐잉해 왕복이 안 준다 | typeorm `query()` — QueryRunner 가 커넥션 하나로 보낸다 |
| 유한 n | 패턴은 맞지만 n 이 설정·필드 목록(보통 5개) | 스프레드 누적 축 전체가 T3 로 내려간 이유 |
| 위에서 길이를 막아둔 루프 | 루프 자체는 N+1 모양인데, **몇 줄 위에 길이 가드가 있다** | ghost `member-repository.js:453` — `products.length > 1` 이면 던지므로 n≤1 (2026-08-11) |
| iteration 별 오류 격리 | 루프 안 try/catch 로 한 건 실패를 나머지와 분리한다. 배치로 묶으면 그 의미가 사라진다 | ghost `member-repository.js:1479·1518` (2026-08-11) |
| 의도된 fire-and-forget | 호출 체인 자체가 await 없이 설계됐다 | astro `childrenConnectedCallback()` 도 await 없이 불린다 (2026-08-10) |
| 동작이 바뀌는 await | await 를 붙이면 바깥 `catch` 의 의미가 달라진다 | rollup `watch.ts:98` (2026-08-10) |

## 왜 이 표가 강제되나

`tools/check-false-positives.py` 가 `npm test` 에서 돈다. 확인하는 것:

- 표의 `id` 하나하나가 엔진에 `[FP:<id>]` 태그로 **정확히 한 번** 있는지
- 엔진의 `[FP:...]` 태그 중 표에 없는 게 있는지 (가드만 넣고 기록을 안 한 경우)
- 표가 가리키는 픽스처 파일이 실제로 있는지

가드를 지우면 테스트가 깨지고, 기록 없이 가드를 넣어도 깨진다. 오탐 지식이 사람 기억이
아니라 저장소에 남게 하는 게 목적이다.
