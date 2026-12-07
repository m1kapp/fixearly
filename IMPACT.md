# fixearly — 실전 성과 (impact log)

fixearly가 **실제 오픈소스에서 찾아낸 이슈**와 그 결과. 점수판이 아니라 **증거**다 —
"점수"가 등급만 매기는 게 아니라, 진짜 고칠 것을 파일:줄 단위로 짚는다는 증명.

> **fixearly 임팩트 점수: 63**
> 머지된 PR 1개 = **+1점**. (draft·open = 0, 닫힘 = 0)
> _(fixearly가 실제로 고쳐 머지된 것의 누적 — 대상 repo의 점수와는 별개 지표.)_
>
> _(자동 생성 — `node bin/impact.mjs`. GitHub PR 상태 기준.)_

| 발견 | repo | 유형 | PR | 상태 | 점수 |
|------|------|------|----|------|------|
| `deleteBulkMetadata N+1` | [immich · 121k★](https://github.com/immich-app/immich) | N+1 (루프 안 순차 DELETE, item당 왕복 1회) | [#30163](https://github.com/immich-app/immich/pull/30163) | ❌ closed | — |
| `sync-agent findOne N+1` | [novu · 40.5k★](https://github.com/novuhq/novu) | N+1 (for 루프 안 findOne, 소스 통합당 쿼리 1회) | [#12074](https://github.com/novuhq/novu/pull/12074) | ❌ closed | — |
| `booking member diff O(n²)` | [cal.com · 50.6k★](https://github.com/calcom/cal.diy) | O(n²) 배열 조회 (루프 안 .some() 선형스캔 4회 → Set) | [#29828](https://github.com/calcom/cal.diy/pull/29828) | ❌ closed | — |
| `view-widget-upsert O(n²)` | [twenty · 62k★](https://github.com/twentyhq/twenty) | O(n²) 배열 조회 (4개 루프서 .find() 키조회 → Map) | [#23231](https://github.com/twentyhq/twenty/pull/23231) | ❌ closed | — |
| `nested relations hydration O(n²)` | [twenty · 62k★](https://github.com/twentyhq/twenty) | O(n²) 그룹핑/조회 (부모 레코드마다 관계행 전수 스캔 → Map) | [#23232](https://github.com/twentyhq/twenty/pull/23232) | ❌ closed | — |
| `lucky-user set rebuild in loop` | [cal.com · 50.6k★](https://github.com/calcom/cal.diy) | 루프 불변 인덱스 재구축 (while마다 new Set 재구축 → 호이스팅) | [#29832](https://github.com/calcom/cal.diy/pull/29832) | ❌ closed | — |
| `dataloader doc placement O(n²)` | [payload · 46.2k★](https://github.com/payloadcms/payload) | O(n²) (배치당 keys.findIndex 전체 스캔 — Map으로 O(1)) | [#17469](https://github.com/payloadcms/payload/pull/17469) | ❌ closed | — |
| `translations batch match O(n²)` | [medusa · 37.7k★](https://github.com/medusajs/medusa) | O(n²) (batch당 filter+some 전체 스캔 — Set으로 O(1)) | [#16188](https://github.com/medusajs/medusa/pull/16188) | ✅ merged | +1 |
| `markdown import merge O(n²)` | [outline · 41.5k★](https://github.com/outline/outline) | O(n²) (형제 out.find title 스캔 — Map으로 O(1)) | [#13117](https://github.com/outline/outline/pull/13117) | ✅ merged | +1 |
| `doc-metadata localization O(n²)` | [strapi · 73.7k★](https://github.com/strapi/strapi) | O(n²) (localization별 versions.find — 복합키 Map으로 O(1)) | [#27125](https://github.com/strapi/strapi/pull/27125) | ❌ closed | — |
| `try/catch 안 릴리즈 정리를 await 안 함` | [strapi · 73.7k★](https://github.com/strapi/strapi) | 버려진 Promise (try/catch 로 감싼 async 호출에 await 가 없어 catch 가 안 돈다 — 로그 대신 unhandled rejection) | [#27893](https://github.com/strapi/strapi/pull/27893) | ✅ merged | +1 |
| `parse-fields dedup O(n²)` | [directus · 38.9k★](https://github.com/directus/directus) | O(n²) (nested-field 중복제거 find 스캔 — Set으로 O(1)) | [#27978](https://github.com/directus/directus/pull/27978) | ❌ closed | — |
| `resource-mapper schema validation O(n²)` | [n8n · 213.4k★](https://github.com/n8n-io/n8n) | O(n²) (value별 schema.find — id Map으로 O(1)) | [#34899](https://github.com/n8n-io/n8n/pull/34899) | ✅ merged | +1 |
| `user field validation O(n²)` | [nocodb · 65.7k★](https://github.com/nocodb/nocodb) | O(n²) (value별 baseUsers.find ×4 — id·email Map으로 O(1)) | [#14309](https://github.com/nocodb/nocodb/pull/14309) | ✅ merged | +1 |
| `ExternalRequest field lookup O(n²)` | [budibase · 28.5k★](https://github.com/Budibase/budibase) | O(n²) (행 필드별 fieldNames.find — Set으로 O(1)) | [#19320](https://github.com/Budibase/budibase/pull/19320) | ❌ closed | — |
| `static formula 갱신 enriched row 조회 O(n²)` | [budibase · 28.5k★](https://github.com/Budibase/budibase) | O(n²) (행마다 enrichedRows.find — id Map으로 O(1), 100건에서 5,050→100) | [#19555](https://github.com/Budibase/budibase/pull/19555) | ❌ closed | — |
| `cart variant lookup O(n²)` | [medusa · 37.7k★](https://github.com/medusajs/medusa) | O(n²) 배열 조회 (장바구니 아이템마다 variants 선형 스캔 → Map) | [#16233](https://github.com/medusajs/medusa/pull/16233) | ✅ merged | +1 |
| `eval dataset item 반복 조회` | [langfuse · 38.3k★](https://github.com/langfuse/langfuse) | 중복 쿼리 (변수마다 동일 WHERE 로 같은 행 재조회 → 컬럼 합쳐 1회) | [#15585](https://github.com/langfuse/langfuse/pull/15585) | ❌ closed | — |
| `in-depth analytics 순차 await` | [typebot · 10.7k★](https://github.com/baptisteArno/typebot.io) | 독립 순차 await (독립 groupBy 3개 직렬 → Promise.all, 합→최댓값) | [#2572](https://github.com/baptisteArno/typebot.io/pull/2572) | ✅ merged | +1 |
| `loadTables 카탈로그 전량 재스캔` | [typeorm · 36.7k★](https://github.com/typeorm/typeorm) | O(n²) (테이블마다 columns·constraints·fks·indices 전량 스캔 — Map 그룹핑으로 O(1)) | [#12746](https://github.com/typeorm/typeorm/pull/12746) | ❌ closed | — |
| `growth stats 집계 3회 직렬` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | 독립 순차 await (postId 하나로만 매개되는 집계 3개 직렬 → Promise.all, 합→최댓값) | [#29704](https://github.com/TryGhost/Ghost/pull/29704) | ✅ merged | +1 |
| `pure CSS 청크 선형 조회` | [vite · 84.5k★](https://github.com/vitejs/vite) | O(n²) (청크 x import 마다 pureCssChunkNames 전량 스캔 — Set으로 O(1)) | [#23114](https://github.com/vitejs/vite/pull/23114) | ✅ merged | +1 |
| `resize 핸들러 안 미사용 Map` | [excalidraw · 137k★](https://github.com/excalidraw/excalidraw) | 쓰기만 하는 컬렉션 (포인터 이동마다 채우고 아무도 안 읽음 — 삭제) | [#11805](https://github.com/excalidraw/excalidraw/pull/11805) | ❌ closed | — |
| `member 통계 안 미사용 Map` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | 쓰기만 하는 컬렉션 (날짜별 Map 을 채우고 아무도 안 읽음 — 삭제) | [#29831](https://github.com/TryGhost/Ghost/pull/29831) | ✅ merged | +1 |
| `invalidate() 안 미사용 Set` | [storybook · 91.9k★](https://github.com/storybookjs/storybook) | 쓰기만 하는 컬렉션 (파일 변경마다 채우고 아무도 안 읽음 — 소비자는 2022-11 에 이미 삭제됨) | [#35829](https://github.com/storybookjs/storybook/pull/35829) | ❌ closed | — |
| `스택 트레이스 절반 유실` | [astro · 64.6k★](https://github.com/withastro/astro) | 전역 정규식 상태 (/g 정규식을 filter 안에서 .test() — lastIndex 가 새어 프레임이 하나 걸러 사라진다) | [#17665](https://github.com/withastro/astro/pull/17665) | ❌ closed | — |
| `graph 명령 안 미사용 Map` | [nx · 29.5k★](https://github.com/nrwl/nx) | 쓰기만 하는 컬렉션 (선언과 .clear() 만 남았다 — 읽기·쓰기는 #32418 에서 사라졌다) | [#36633](https://github.com/nrwl/nx/pull/36633) | ❌ closed | — |
| `페이지 monitor 검증 뒤 중복 조회` | [openstatus · 9.3k★](https://github.com/openstatusHQ/openstatus) | N+1 (페이지 생성·수정에서 일괄 검증한 monitor를 루프마다 재조회 — Map 재사용) | [#2583](https://github.com/openstatusHQ/openstatus/pull/2583) | ✅ merged | +1 |
| `Hono 보안 패치 · 의존성 점검` | [openstatus · 9.3k★](https://github.com/openstatusHQ/openstatus) | 보안 점검 (취약 Hono 직접·전이 의존성 업데이트) | [#2620](https://github.com/openstatusHQ/openstatus/pull/2620) | ❌ closed | — |
| `청크 렌더 안 미사용 Map` | [rollup · 26.3k★](https://github.com/rollup/rollup) | 쓰기만 하는 컬렉션 (비어 있지 않은 렌더 모듈마다 .set(), 읽기 없음 — 삭제) | [#6482](https://github.com/rollup/rollup/pull/6482) | ✅ merged | +1 |
| `watch 재실행 결과를 안 기다림` | [rollup · 26.3k★](https://github.com/rollup/rollup) | 버려진 Promise (재실행을 await 하지 않아 리스너 실패가 catch 를 지나쳐 ERROR·END 이벤트가 사라진다) | [#6506](https://github.com/rollup/rollup/pull/6506) | ✅ merged | +1 |
| `의존성 분할 안 미사용 Set` | [pnpm · 37.2k★](https://github.com/pnpm/pnpm) | 쓰기만 하는 컬렉션 (함수 호출마다 Set 생성, 링크 의존성마다 .add(), 읽기 없음 — 삭제) | [#14032](https://github.com/pnpm/pnpm/pull/14032) | ✅ merged | +1 |
| `bulkSave 오류 문서 반복 매칭` | [mongoose · 27.4k★](https://github.com/Automattic/mongoose) | O(n²) 배열 조회 (문서마다 writeErrors.find 전체 스캔 → 실패 id Set으로 O(1)) | [#16474](https://github.com/Automattic/mongoose/pull/16474) | ✅ merged | +1 |
| `credential 삭제 완료 전 명령 종료` | [n8n · 213.4k★](https://github.com/n8n-io/n8n) | 버려진 Promise (forEach(async) 결과를 기다리지 않아 성공 로그·명령 종료가 삭제보다 먼저 발생 → Promise.all) | [#37047](https://github.com/n8n-io/n8n/pull/37047) | ❌ closed | — |
| `credential 삭제 완료 전 명령 종료` | [n8n · 213.4k★](https://github.com/n8n-io/n8n) | 버려진 Promise (forEach(async) 결과를 기다리지 않아 성공 로그·명령 종료가 삭제보다 먼저 발생 → Promise.all) | [#40103](https://github.com/n8n-io/n8n/pull/40103) | ✅ merged | +1 |
| `post relation 연결 반복 조회` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | O(n²) (relation마다 전체 posts.find → id Map으로 O(1), 100건에서 id 조회 5,050→100) | [#30284](https://github.com/TryGhost/Ghost/pull/30284) | ❌ closed | — |
| `툴 피커 안 미사용 Map` | [vscode · 195.8k★](https://github.com/microsoft/vscode) | 쓰기만 하는 컬렉션 (MCP 툴마다 .set(), 읽기 없음 — #249448 이후 15개월째 · 삭제) | [#334230](https://github.com/microsoft/vscode/pull/334230) | ❌ closed | — |
| `no-duplicate-case 이전 case 재스캔` | [eslint · 27.7k★](https://github.com/eslint/eslint) | O(n²) (case 마다 이전 case 전량 비교, 비교마다 토큰 전수 — 토큰 키 Set 으로 O(n)) | [#21317](https://github.com/eslint/eslint/pull/21317) | ❌ closed | — |
| `템플릿 파이프라인의 쓰기만 하는 컬렉션` | [angular · 101.8k★](https://github.com/angular/angular) | 쓰기만 하는 컬렉션 (allocateSlots 의 slotMap, generateTemporaries 의 released — 채우기만 하고 읽지 않음, slotMap 은 주석이 '다음 순회에서 쓴다'고 잘못 설명) | [#70690](https://github.com/angular/angular/pull/70690) | ✅ merged | +1 |
| `빌드에서 쓰기만 하는 페이지 입력 집합` | [astro · 64.6k★](https://github.com/withastro/astro) | 쓰기만 하는 컬렉션 (viteBuild 가 pageInput 을 채우기만 하고 읽지 않는다 — 소비자 ssrBuild 인자가 #14306 Environment API 에서 사라졌다) | [#17987](https://github.com/withastro/astro/pull/17987) | ✅ merged | +1 |
| `signal 입력 마이그레이션의 쓰기만 하는 Set` | [angular · 101.8k★](https://github.com/angular/angular) | 쓰기만 하는 컬렉션 (filterInputsViaConfig 의 skippedInputs 는 추가만 하고 읽지 않음 — 기존 markFieldIncompatible 는 그대로 유지) | [#70977](https://github.com/angular/angular/pull/70977) | ✅ merged | +1 |
| `::ng-deep 감지 정규식 lastIndex 누수` | [angular · 101.8k★](https://github.com/angular/angular) | 전역 정규식 상태 (/g 정규식을 .test() 해 lastIndex 가 다음 규칙·스타일시트로 새어 ::ng-deep 를 놓침 → 비전역 사본) | [#71119](https://github.com/angular/angular/pull/71119) | ✅ merged | +1 |
| `React 컴파일러 패스의 쓰기만 하는 컬렉션` | [react · 252.5k★](https://github.com/facebook/react) | 쓰기만 하는 컬렉션 (propagateNonNull 의 terminalPreds Set · alignReactiveScopesToBlockScopesHIR 의 placeScopes Map — 기록만 하고 읽지 않음) | [#37698](https://github.com/react/react/pull/37698) | ❌ closed | — |
| `React 컴파일러 패스의 쓰기만 하는 컬렉션` | [react · 252.5k★](https://github.com/facebook/react) | 쓰기만 하는 컬렉션 (propagateNonNull 의 terminalPreds Set · alignReactiveScopesToBlockScopesHIR 의 placeScopes Map — 기록만 하고 읽지 않음) | [#37699](https://github.com/react/react/pull/37699) | ✅ merged | +1 |
| `댓글 신고 이메일의 조회 3회 직렬` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | 독립 순차 await (신고 API 가 기다리는 post·member·owner 조회 3개를 병렬 시작) | [#31019](https://github.com/TryGhost/Ghost/pull/31019) | ✅ merged | +1 |
| `sitemap 청크 URL 분류 O(n²)` | [astro · 64.6k★](https://github.com/withastro/astro) | O(n²) (청크별 배열 복사와 URL 포함 검사 → Set) | [#18149](https://github.com/withastro/astro/pull/18149) | ✅ merged | +1 |
| `Vite 입력 CSS 의존성 기록 경합` | [tailwindcss · 99.2k★](https://github.com/tailwindlabs/tailwindcss) | 버려진 Promise (입력 CSS 파일 시각 기록을 기다리지 않아 재빌드 누락) | [#20525](https://github.com/tailwindlabs/tailwindcss/pull/20525) | ✅ merged | +1 |
| `ES 청크 재내보내기 이름 반복 검색` | [rollup · 26.3k★](https://github.com/rollup/rollup) | O(n²) 배열 조회 (재내보내기마다 렌더된 export 배열 탐색 → Set) | [#6534](https://github.com/rollup/rollup/pull/6534) | ✅ merged | +1 |
| `알림 목록의 모니터 관계 반복 검색` | [openstatus · 9.3k★](https://github.com/openstatusHQ/openstatus) | O(n²) 배열 조회 (알림마다 전체 모니터 관계 재검색 → Map 그룹화) | [#2780](https://github.com/openstatusHQ/openstatus/pull/2780) | ❌ closed | — |
| `히트맵 버킷 증분의 쓰기만 하는 Map` | [grafana · 78.5k★](https://github.com/grafana/grafana) | 쓰기만 하는 컬렉션 (uPlot 에서 옮겨온 fixedDec — 채우기만 하고 읽지 않는다) | [#133985](https://github.com/grafana/grafana/pull/133985) | ❌ closed | — |
| `M:N 역방향 populate 가 부모마다 자식 전체를 다시 훑음` | [mikro-orm · 9.3k★](https://github.com/mikro-orm/mikro-orm) | O(n²) 배열 조회 (부모 × 자식 filter — 한 번 훑어 Map 으로 묶으면 O(n+m)) | [#8391](https://github.com/mikro-orm/mikro-orm/pull/8391) | ✅ merged | +1 |
| `읽지 않는 Set 이 리팩터 뒤에 남음` | [orval · 6.7k★](https://github.com/orval-labs/orval) | 쓰기만 하는 컬렉션 (add 만 하고 읽는 곳 0 — has() 를 쓰던 코드가 find() 로 바뀐 뒤 남은 흔적) | [#4254](https://github.com/orval-labs/orval/pull/4254) | ✅ merged | +1 |
| `M:N 소유 측 populate 가 부모마다 자식 전체를 다시 훑고 indexOf 로 정렬` | [mikro-orm · 9.3k★](https://github.com/mikro-orm/mikro-orm) | O(n²) 배열 조회 (부모 × 자식 filter + indexOf 정렬 — 자식 위치를 Map 으로 한 번 색인) | [#8392](https://github.com/mikro-orm/mikro-orm/pull/8392) | ✅ merged | +1 |
| `upsertMany 재조회 행을 엔티티마다 전부 비교` | [mikro-orm · 9.3k★](https://github.com/mikro-orm/mikro-orm) | O(n²) 배열 조회 (배치 × 재조회 행 comparator.matching — 엄격 비교 키 값으로 행을 한 번 묶어 같은 묶음만 비교) | [#8393](https://github.com/mikro-orm/mikro-orm/pull/8393) | ✅ merged | +1 |
| `표현식 unique·차집합이 원시값 배열도 깊은 비교로 이중 순회` | [n8n · 213.4k★](https://github.com/n8n-io/n8n) | O(n²) 배열 조회 (lodash isEqual 쌍 비교 — 원시값만 있으면 Set 이 같은 답을 낸다) | [#40311](https://github.com/n8n-io/n8n/pull/40311) | ⚪ awaiting review | — |
| `채우기만 하고 읽지 않는 Map` | [Babylon.js · 26.6k★](https://github.com/BabylonJS/Babylon.js) | 쓰기만 하는 컬렉션 (set 만 하고 읽는 곳 0 — DFS 는 연결점의 소유 블록을 직접 따라간다) | [#18980](https://github.com/BabylonJS/Babylon.js/pull/18980) | ✅ merged | +1 |
| `채우기만 하고 읽지 않는 Map 3개` | [cherry-studio · 54.2k★](https://github.com/CherryHQ/cherry-studio) | 쓰기만 하는 컬렉션 (set 만 하고 읽는 곳 0 — 생긴 뒤 한 번도 읽힌 적 없다) | [#21363](https://github.com/CherryHQ/cherry-studio/pull/21363) | ✅ merged | +1 |
| `검증 에러가 dev 서버를 죽임` | [react-router · 56.7k★](https://github.com/remix-run/react-router) | 버려진 Promise (throw 하는 async 검증을 await 없이 불러 unhandled rejection 으로 프로세스 종료) | [#15591](https://github.com/remix-run/react-router/pull/15591) | ✅ merged | +1 |
| `리팩터 뒤 남은 조상 Set` | [pdf.js · 54.3k★](https://github.com/mozilla/pdf.js) | 쓰기만 하는 컬렉션 (2021 usehref 리팩터로 소비자 둘이 ancestors 로 바뀐 뒤 남은 Set) | [#22102](https://github.com/mozilla/pdf.js/pull/22102) | ❌ closed | — |
| `중복 검사 Set 을 안 읽어 codemod 가 중복 이름을 만듦` | [turborepo · 31.4k★](https://github.com/vercel/turborepo) | 쓰기만 하는 컬렉션 (2026-03 리팩터가 has() 검사를 지워 채우기만 하는 Set 이 남았고, 그 결과 중복 이름을 생성) | [#14433](https://github.com/vercel/turborepo/pull/14433) | ✅ merged | +1 |
| `cose 레이아웃이 간선마다 노드 전체를 훑음` | [cytoscape.js · 11.3k★](https://github.com/cytoscape/cytoscape.js) | O(n²) 배열 조회 (간선마다 nodes.some 두 번 — hasElementWithId 로 O(1), 3000노드 519→11ms) | [#3527](https://github.com/cytoscape/cytoscape.js/pull/3527) | ✅ merged | +1 |
| `백업 복원이 복사가 끝나기 전에 앱을 재시작` | [insomnia · 40.2k★](https://github.com/Kong/insomnia) | forEach 안 await (forEach(async copyFile) 뒤 곧바로 app.exit() — 복원이 안 되거나 일부만 된다) | [#10575](https://github.com/Kong/insomnia/pull/10575) | ⚪ awaiting review | — |
| `불리언 라벨 저장을 기다리지 않음` | [Trilium · 39.3k★](https://github.com/TriliumNext/Trilium) | 버려진 Promise (async setBooleanWithInheritance 가 setLabel 을 await 안 함 — 보드가 기다려도 저장 전에 넘어가고 실패는 사라진다) | [#11949](https://github.com/TriliumNext/Trilium/pull/11949) | ✅ merged | +1 |
| `실패 테스트 재실행이 추출 테스트마다 전부 다시 직렬화` | [promptfoo · 28.1k★](https://github.com/promptfoo/promptfoo) | O(n²) 배열 조회 (extractedTests.some(JSON.stringify(...)) — 미매칭 결과 5,000건에서 4.2초 → 21ms) | [#11464](https://github.com/promptfoo/promptfoo/pull/11464) | ✅ merged | +1 |
| `모델 변경 후 QA 재학습이 옛 모델로 돈다` | [FastGPT · 30.2k★](https://github.com/labring/FastGPT) | 버려진 Promise (updateTraining 을 await 없이 트랜잭션 커밋 전에 호출 — 워커가 옛 에이전트 모델로 작업을 집고 실패는 사라진다) | [#7918](https://github.com/labring/FastGPT/pull/7918) | ❌ closed | — |
| `SCAM 변환이 spec 의 declarations 를 못 지운다` | [nx · 29.5k★](https://github.com/nrwl/nx) | 버린 반환값 (spec.replace(/declarations: \[.+/, '') 결과를 대입 안 함 — standalone 컴포넌트가 declarations 에 남아 테스트가 깨진다) | [#37332](https://github.com/nrwl/nx/pull/37332) | ❌ closed | — |
| `설정 검색이 중첩 속성을 못 찾는다` | [jupyterlab · 15.4k★](https://github.com/jupyterlab/jupyterlab) | 버린 반환값 (acc.concat(재귀 결과) 를 대입 안 함 — 객체 설정 안의 속성 이름·제목이 검색에서 빠진다) | [#20008](https://github.com/jupyterlab/jupyterlab/pull/20008) | ✅ merged | +1 |
| `clang-query 도구 옵션이 compile_flags.txt 에 안 들어간다` | [compiler-explorer · 19.2k★](https://github.com/compiler-explorer/compiler-explorer) | 버린 반환값 (compileFlags.concat(this.tool.options) 결과를 대입 안 함 — TS 전환 때 push 가 concat 으로 바뀐 회귀) | [#9241](https://github.com/compiler-explorer/compiler-explorer/pull/9241) | ✅ merged | +1 |
| `RAG 색인 상태 Map 쓰기만 함` | [readest · 27.1k★](https://github.com/readest/readest) | 쓰기만 하는 컬렉션 (ragService 의 indexingStates Map · IndexingState 객체 — 기록만 하고 읽지 않음) | [#6687](https://github.com/readest/readest/pull/6687) | ✅ merged | +1 |
| `PKI 동기화 3곳의 외부 ID Map 쓰기만 함` | [infisical · 32.9k★](https://github.com/Infisical/infisical) | 쓰기만 하는 컬렉션 (ACM·Secrets Manager·Azure Key Vault 동기화의 syncRecordsByExternalId — 채우기만 하고 읽지 않음, Chef 만 씀) | [#8536](https://github.com/Infisical/infisical/pull/8536) | ⚪ awaiting review | — |
| `채우기만 하고 읽지 않는 Map 3개` | [super-productivity · 24.4k★](https://github.com/super-productivity/super-productivity) | 쓰기만 하는 컬렉션 (op-log 검증 projectTaskMap · sync-md mdById · doc-mode lastWrittenTitles — 주석은 echo 판별용이라는데 읽는 곳 0) | [#10607](https://github.com/super-productivity/super-productivity/pull/10607) | ✅ merged | +1 |
| `보내는 쪽이 사라진 구독 스트림` | [cline · 72.1k★](https://github.com/cline/cline) | 쓰기만 하는 컬렉션 (activeRelinquishControlSubscriptions — 유일한 송신 함수가 지워져 add/delete 만 남음 · 웹뷰 콜백도 못 울림) | [#14974](https://github.com/cline/cline/pull/14974) | ✅ merged | +1 |
| `인스펙터 v2 애니메이션 창이 자식 애니메이션을 버림` | [Babylon.js · 26.6k★](https://github.com/BabylonJS/Babylon.js) | 버린 반환값 (animations.concat(자식 애니메이션) 를 대입 안 함 — 자식에만 애니메이션이 있으면 'No Animations') | [#18990](https://github.com/BabylonJS/Babylon.js/pull/18990) | ✅ merged | +1 |
| `output 마이그레이션 ID 의 .d.ts 정규화 결과를 버림` | [angular · 101.8k★](https://github.com/angular/angular) | 버린 반환값 (id.replace(/\.d\.ts$/, '.ts') 결과 미대입 — 형제 마이그레이션 둘은 대입) | [#71267](https://github.com/angular/angular/pull/71267) | ✅ merged | +1 |
| `댓글 스레드 그래프의 깊이 Map 쓰기만 함` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | 쓰기만 하는 컬렉션 (buildThreadGraph 의 depthById — 깊이는 reply.depth 로 이미 읽힌다) | [#31677](https://github.com/TryGhost/Ghost/pull/31677) | ✅ merged | +1 |
| `ER 다이어그램·dagre 그래프의 쓰기만 하는 Map` | [mermaid · 91.4k★](https://github.com/mermaid-js/mermaid) | 쓰기만 하는 컬렉션 (ErDB.getData 의 subGraphDB — flowDb 에서 복사, parentDB 만 읽힘 · mermaid-graphlib 의 parents — set·clear 만) | [#8413](https://github.com/mermaid-js/mermaid/pull/8413) | ⚪ awaiting review | — |
| `AI 마크다운 diff 의 쓰기만 하는 Set` | [affine · 82.6k★](https://github.com/toeverything/AFFiNE) | 쓰기만 하는 컬렉션 (diffBlockLists 의 handledOld — 삭제 판정은 newMap.has 로 이미 한다) | [#15692](https://github.com/toeverything/AFFiNE/pull/15692) | ❌ closed | — |
| `키맵 검색에서 연속 키 사이 공백이 사라짐` | [opensumi · 3.7k★](https://github.com/opensumi/core) | 버린 반환값 (searchKeybindings 의 chordRenderedResult.concat — 결과를 버리고, 인덱스는 spaceIndexArr[-1] 로 NaN, 끝에 join('+') 로 덮어씀) | [#4776](https://github.com/opensumi/core/pull/4776) | ⚪ awaiting review | — |
| `v26 설정 이전에서 flame·claw 키 이름 변경이 버려짐` | [burn-my-windows · 3.1k★](https://github.com/Schneegans/Burn-My-Windows) | 버린 반환값 (fromVersion26 의 r.replace('flame-','fire-') · r.replace('claw-','trex-') — 대입 안 해서 사용자 설정이 옛 키로 남아 무시됨) | [#583](https://github.com/Schneegans/Burn-My-Windows/pull/583) | ✅ merged | +1 |
| `손글씨 획 생성기의 쓰기만 하는 Map·Set` | [tegaki · 3.4k★](https://github.com/gkurt/tegaki) | 쓰기만 하는 컬렉션 (partitionFaces 의 twinOf · assembleStrokes 의 consumedEnd — 걷기는 outgoing·consumedSeg 로 한다) | [#77](https://github.com/gkurt/tegaki/pull/77) | ✅ merged | +1 |
| `원격 확장 초기화가 설치를 안 기다리고 pre-release 를 엉뚱한 확장에서 가져옴` | [vscode · 195.8k★](https://github.com/microsoft/vscode) | return 없는 콜백 (Promise.allSettled 안 동기 map 이 installInServer 를 안 돌려줌) · 같은 파일의 find 가 가려진 e 를 자기 자신과 비교 | [#340771](https://github.com/microsoft/vscode/pull/340771) | 🟢 reviewing | — |
| `jdbc: 접두사를 떼는 줄이 아무것도 안 함` | [nocodb · 65.7k★](https://github.com/nocodb/nocodb) | 버린 반환값 (jdbcToXcConfig·jdbcToXcUrl 의 url.replace(/^jdbc:/, '') — jdbc:mysql://… 가 driver jdbc·host mysql 로 파싱됨) | [#14812](https://github.com/nocodb/nocodb/pull/14812) | 🟢 reviewing | — |
| `모델 정보 창의 Base Model 행이 파일이 없으면 사라짐` | [rgthree-comfy · 3.7k★](https://github.com/rgthree/rgthree-comfy) | 같은 식 두 번 비교 (dialog_info 의 !info.baseModelFile && !info.baseModelFile — baseModel 이었어야) | [#790](https://github.com/rgthree/rgthree-comfy/pull/790) | ⚪ awaiting review | — |
| `Route53 기존 레코드를 못 찾고 매번 CREATE 를 보냄` | [serverless · 46.9k★](https://github.com/serverless/serverless) | return 없는 콜백 (createRecordIfNotExists 의 ResourceRecordSets.find — 블록 본문이 값을 안 돌려줘 existingRecord 가 늘 undefined) | [#13947](https://github.com/serverless/serverless/pull/13947) | ⚪ awaiting review | — |
| `벤치마크가 잘못된 type 을 받아도 실패하지 않고 엉뚱한 값을 잼` | [Node.js · 123.6k★](https://github.com/nodejs/node) | 버린 반환값 (fs·webstorage 벤치마크 21곳 default 분기의 new Error('Invalid type') — throw 가 빠져 아무 일도 안 함) | [#66647](https://github.com/nodejs/node/pull/66647) | ✅ merged | +1 |
| `임시 변수 읽기가 무엇과도 같다고 답함` | [angular · 101.8k★](https://github.com/angular/angular) | 같은 식 두 번 비교 (ReadTemporaryExpr.isEquivalent 가 인자를 안 받고 this.xref === this.xref 를 비교 — 다른 임시 변수·NULL 리터럴과도 참) | [#71350](https://github.com/angular/angular/pull/71350) | ❌ closed | — |
| `gh 가 없어도 릴리즈 스크립트가 attestation 검증을 실행함` | [react · 252.5k★](https://github.com/facebook/react) | 조건 자리의 async 호출 (executableIsAvailable('gh') 를 await 없이 if 에 — Promise 라 늘 참) | [#37855](https://github.com/react/react/pull/37855) | ✅ merged | +1 |
| `index.html 이 없는 경로에서도 browserHistoryRoot 를 추측해 딥링크가 '/' 로` | [framework7 · 18.8k★](https://github.com/framework7io/framework7) | 위치를 진리값으로 (pathname.indexOf('index.html') 를 그대로 조건에 — 없으면 -1 이라 참) | [#4405](https://github.com/framework7io/framework7/pull/4405) | ✅ merged | +1 |
| `ICU 를 한 번 잡은 뒤 다음 속성 번역의 ICU 를 놓침` | [angular · 101.8k★](https://github.com/angular/angular) | 전역 정규식 상태 (/gi 정규식을 .test() 로만 써 lastIndex 가 남음 — 매치 뒤 throw 라 리셋 안 됨) | [#71389](https://github.com/angular/angular/pull/71389) | ✅ merged | +1 |
| `outline 설정을 바꿔도 캐시된 매크로 인자가 안 붙음` | [LaTeX-Workshop · 12.4k★](https://github.com/James-Yu/LaTeX-Workshop) | forEach 안 await (forEach(async) 뒤 곧바로 reconstruct() — 게다가 워커는 구조적 복제본만 바꿔 캐시 AST 엔 인자가 안 남는다) | [#5007](https://github.com/James-Yu/LaTeX-Workshop/pull/5007) | ✅ merged | +1 |
| `끝만 다른 미리 불러온 구간을 중복으로 보고 건너뜀` | [SponsorBlock · 14.3k★](https://github.com/ajayyy/SponsorBlock) | 같은 식 두 번 비교 (checkForPreloadedSegment 가 s.segment[1] === s.segment[1] 로 끝 시간을 자기와 비교 — 시작만 같으면 중복으로 보고 버린다) | [#2572](https://github.com/ajayyy/SponsorBlock/pull/2572) | ✅ merged | +1 |
| `개발·테스트에서 다시 던지려던 delta 후처리 에러가 사라짐` | [excalidraw · 137k★](https://github.com/excalidraw/excalidraw) | finally 가 삼킨 throw (catch 가 dev·test 면 다시 던지는데 finally 의 return 이 진행 중 예외를 덮어써 로그만 남는다 — 3곳) | [#12359](https://github.com/excalidraw/excalidraw/pull/12359) | ⚪ awaiting review | — |
| `range 슬라이더가 끝값이 숫자가 아니어도 통과시킴` | [semi-design · 10.5k★](https://github.com/DouyinFE/semi-design) | 같은 식 두 번 비교 (valueFormatIsCorrect 가 typeof value[0] 를 두 번 검사 — [30, undefined] 가 currentValue 로 들어간다) | [#3428](https://github.com/DouyinFE/semi-design/pull/3428) | ✅ merged | +1 |
| `비동기 onNewMessage·onNewToolCall 훅을 기다리지 않음` | [ag-ui · 22.7k★](https://github.com/ag-ui-protocol/ag-ui) | return 없는 콜백 (Promise.all 안 블록 본문 map 이 훅의 promise 를 안 돌려줌 — 4곳, 거부되면 unhandled rejection) | [#3118](https://github.com/ag-ui-protocol/ag-ui/pull/3118) | ✅ merged | +1 |
| `Google Workspace 첫해 할인 안내가 4년째 안 뜸` | [wp-calypso · 12.6k★](https://github.com/Automattic/wp-calypso) | 같은 식 두 번 비교 (item_original_subtotal_integer < item_original_subtotal_integer — 2021 리팩터가 할인가 자리를 원가로 바꿔 늘 거짓) | [#115382](https://github.com/Automattic/wp-calypso/pull/115382) | ✅ merged | +1 |
| `번역 옵션 변수 검사가 첫 옵션에서 멈춤` | [wp-calypso · 12.6k★](https://github.com/Automattic/wp-calypso) | return 없는 콜백 (validateOptions 의 properties.every 콜백이 값을 안 돌려줘 첫 속성 뒤 멈춤 — 두 번째 옵션의 변수는 안 잡힌다) | [#115386](https://github.com/Automattic/wp-calypso/pull/115386) | ⚪ awaiting review | — |
| `Windows 함수 이름이 필터에서 사라짐` | [compiler-explorer · 19.2k★](https://github.com/compiler-explorer/compiler-explorer) | 정규식 문자 집합 누락 (global·weak 선언에서 @ 문자가 빠져 장식된 함수 이름을 잘라 읽음) | [#9461](https://github.com/compiler-explorer/compiler-explorer/pull/9461) | ✅ merged | +1 |
| `동사 정규화가 선택한 단어 대신 문장 전체를 반환` | [compromise · 12.2k★](https://github.com/spencermountain/compromise) | 변경 후 참조 무효화 (동사 교체로 단어 ID가 사라져 선택 범위를 문장 전체로 잘못 복구) | [#1258](https://github.com/spencermountain/compromise/pull/1258) | ✅ merged | +1 |
| `결합 문자가 단어 끝에서 잘려 나감` | [compromise · 12.2k★](https://github.com/spencermountain/compromise) | 정규식 문자 집합 누락 (단어 끝 결합 문자를 구두점으로 잘라 원래 글자를 훼손) | [#1260](https://github.com/spencermountain/compromise/pull/1260) | ✅ merged | +1 |
| `재사용 Zod 스키마의 기본값 타입이 넓어짐` | [orval · 6.7k★](https://github.com/orval-labs/orval) | 문맥 타입 소실 (참조 스키마 기본값을 별도 상수로 빼 튜플·열거형 타입이 넓어짐) | [#4441](https://github.com/orval-labs/orval/pull/4441) | ✅ merged | +1 |
| `인용문 텍스트 출력에서 양 끝 따옴표가 잘림` | [compromise · 12.2k★](https://github.com/spencermountain/compromise) | 선택 범위 구두점 제거 (인용문이 공용 텍스트 정리 규칙을 따라 양 끝 따옴표까지 제거) | [#1262](https://github.com/spencermountain/compromise/pull/1262) | ✅ merged | +1 |
| `늦은 번역 응답이 입력창 포커스를 빼앗음` | [kiss-translator · 13.7k★](https://github.com/fishjar/kiss-translator) | 비동기 결과의 대상 검증 누락 (응답 대기 중 이동한 포커스를 원래 입력창으로 되돌려 기존 내용을 덮음) | [#1281](https://github.com/fishjar/kiss-translator/pull/1281) | ✅ merged | +1 |
| `입력 중 Alt+B가 숨긴 플로팅 버튼을 호출` | [kiss-translator · 13.7k★](https://github.com/fishjar/kiss-translator) | 편집 중 단축키 충돌 (고정 Alt+B가 입력 영역에서도 임시 버튼을 호출) | [#1287](https://github.com/fishjar/kiss-translator/pull/1287) | ✅ merged | +1 |
| `SPIR-V LLVM IR 창이 항상 에러` | [compiler-explorer · 19.2k★](https://github.com/compiler-explorer/compiler-explorer) | 버린 반환값 (concat('-S') 결과를 버림 — 같은 함수가 공유 옵션 배열을 제자리 변경해 동시에 도는 IR 생성이 -emit-llvm-bc 를 물려받음) | [#9609](https://github.com/compiler-explorer/compiler-explorer/pull/9609) | ✅ merged | +1 |
| `Stripe 구독 누락이 고객 누락으로 표시됨` | [ghost · 56k★](https://github.com/TryGhost/Ghost) | 위치를 진리값으로 (indexOf('customer') 가 -1 일 때도 참이라 엉뚱한 오류에 고객 누락 라벨) | [#33132](https://github.com/TryGhost/Ghost/pull/33132) | ⚪ awaiting review | — |
| `이미 있는 파일 여러 개를 드롭하면 마지막 것만 덮어씀` | [compiler-explorer · 19.2k★](https://github.com/compiler-explorer/compiler-explorer) | forEach 안 await (forEach(async) 로 덮어쓰기 확인창을 한꺼번에 띄움 — 모달 하나를 공유해 앞의 질문 핸들러가 교체되고 그 Promise 는 영영 안 끝나 파일이 조용히 빠진다) | [#9909](https://github.com/compiler-explorer/compiler-explorer/pull/9909) | ⚪ awaiting review | — |
| `RN 저장 파일 목록이 항상 비어 있음` | [taro · 37.8k★](https://github.com/NervJS/taro) | forEach 안 await (forEach(async getInfoAsync) 뒤 곧바로 res.fileList 반환 — 게다가 조건이 isDirectory 라 파일이 아니라 폴더만 남겼다) | [#19758](https://github.com/NervJS/taro/pull/19758) | ⚪ awaiting review | — |
| `네트워크 실패 시 데이터 매니저 API 호출이 오류 결과 대신 거절됨` | [label-studio · 28.8k★](https://github.com/HumanSignal/label-studio) | try 안 await 없는 return (return doFetch() 를 await 없이 반환해 fetch 거절이 catch 의 generateException 을 건너뛴다) | [#10098](https://github.com/HumanSignal/label-studio/pull/10098) | ⚪ awaiting review | — |

## 규칙

- fixearly가 찾은 이슈로 낸 PR만 기록한다.
- **손 검증 필수** — 정적 분석은 후보만 뽑는다. 오탐 PR은 툴 신뢰를 깎으므로 금지.
- **머지되면 +1.** 닫히면 0. 정직하게.

## 어떻게 찾았나

```bash
npx fixearly --dir=src
```

규칙이 후보를 파일:줄로 뱉는다. 나머지는 사람의 검증.
