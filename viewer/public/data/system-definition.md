# 시스템 정의서

## 1. 문서 목적

본 문서는 단일 통합 라이브러리 `Contexta`의 시스템 경계, 내부 구조, 데이터 소유권, 핵심 상호작용, 운영 정책을 정의한다.

이 문서는 기존 `Spine`, `Scribe`, `Ledger`, `Stream`, `Vault`, `Prism`를 독립 제품으로 설명하지 않는다. 대신 하나의 제품 안에 여섯 역할이 어떤 내부 계층과 plane으로 흡수되는지를 설명한다.

본 문서는 다음 관련 산출물과 정렬된다.

- [요구사항 정의서](#/srs)
- [용어 사전](#/glossary)
- [업무 흐름도](#/business-flow)

## 2. 범위와 비범위

### 2.1 범위

본 문서는 다음 범위를 다룬다.

- `Contexta`의 논리적 시스템 구조
- 내부 모듈과 plane의 책임 경계
- `metadata and relation`, `record`, `artifact`의 truth ownership
- write path, read path, recovery path
- Python API, CLI, embedded HTTP, notebook/html surface의 시스템적 위치
- workspace, store layout, migration, backup/restore, retention, redaction 같은 운영 정책

### 2.2 비범위

본 문서는 다음 항목을 상세 설계 수준으로 다루지 않는다.

- 함수 단위 API 시그니처
- 클래스 수준 구현 상세
- CI 파이프라인 YAML 상세
- 외부 SaaS 운영 플랫폼 구축
- 다중 테넌트 서버 운영 아키텍처

## 3. 시스템 정체성

`Contexta`는 하나의 Python 라이브러리 제품이다. 사용자는 이 제품을 설치해:

- 실행 문맥을 열고
- event, metric, span, artifact를 수집하고
- metadata, record, artifact를 저장하고
- lineage, compare, diagnostics, report를 해석하며
- replay, repair, migration, export, restore를 수행할 수 있어야 한다.

코어 완료 기준은 local-first `capture -> store -> query -> report` 루프가 embedded HTTP, notebook/html, legacy compatibility, 외부 adapter 없이도 완결되는 것이다.

`trend`, `anomaly`, `alert rule evaluation` 같은 고급 분석은 제품 범위에는 남아 있지만 시스템 코어 기준선에서는 선택 확장으로 취급한다.

이 제품은 “하나의 라이브러리”로 보이지만 내부적으로는 아래 세 가지를 명확히 유지한다.

- `contract`: 의미와 식별자 규약
- `plane`: metadata and relation / record / artifact의 truth ownership
- `boundary plane`: Python API / CLI / embedded HTTP / notebook / HTML / adapter / bridge / plugin / compatibility alias
- `surface`: boundary plane 안에서 사용자 또는 외부 시스템과 만나는 구체적 entrypoint

## 4. 핵심 설계 원칙

### 4.1 self-implementation first

- 코어 observability 모델, canonical schema, truth ownership, 해석 semantics는 제품 내부에서 먼저 정의되고 구현되어야 한다.
- 외부 도구는 core path의 대체물이 아니라 선택적 boundary capability다.

### 4.2 vendor-neutral interoperability

- 외부 시스템과의 연결은 가능해야 하지만 내부 타입과 저장 구조는 특정 벤더의 객체 모델을 기준으로 삼지 않는다.
- import/export/bridge 경로는 guest representation과 mapping policy를 통해 canonical core에 연결한다.

### 4.3 단일 제품, 다중 내부 책임

- 외부 공개 계약은 `Contexta` 하나로 통일한다.
- 내부에서는 역할 분리와 모듈 경계를 유지한다.

### 4.4 local-first and offline-capable

- 코어 기능은 외부 서비스 없이 로컬 프로세스와 로컬 저장소만으로 동작해야 한다.
- 선택적 surface나 adapter가 있어도 제품 정체성은 embedded library다.
- core loop는 embedded HTTP, notebook/html, compatibility alias, 외부 adapter가 없어도 성립해야 한다.

### 4.5 schema-first and reproducibility-first

- 기록과 저장은 자유로운 임시 형식이 아니라 schema와 relation vocabulary를 우선해야 한다.
- compare, lineage, report, restore는 과거 상태의 재구성을 목표로 설계되어야 한다.

### 4.6 contract first

- 모든 데이터는 StableRef, schema version, time semantics, completeness semantics를 먼저 통과한다.
- store별 표현은 canonical contract에서 파생된다.

### 4.7 truth ownership 고정

- `metadata and relation`의 구조적 진실은 metadata plane이 가진다.
- `record`의 append-only 진실은 record plane이 가진다.
- `artifact body`의 파일 진실은 artifact plane이 가진다.
- interpretation은 저장 truth를 새로 소유하지 않고 조합해서 읽는다.

### 4.8 boundary plane 분리

- Python API, CLI, embedded HTTP, notebook/html, adapter, bridge, plugin은 모두 boundary plane으로 본다.
- boundary plane은 core truth plane을 우회해 shadow schema를 만들거나 semantic drift를 만들어서는 안 된다.

### 4.9 honest degradation

- partial failure, sampled data, imported-loss, replay gap, verification pending을 숨기지 않는다.
- 결측과 저하를 정상 상태 모델의 일부로 표현한다.

## 5. 외부 참여자와 실행 모드

### 5.1 외부 참여자

- Python Application
- Training / Evaluation Pipeline
- CLI User
- Notebook User
- Operator / Maintainer
- External Tool / Legacy Data Source

### 5.2 실행 모드

| 실행 모드 | 설명 | 비고 |
| --- | --- | --- |
| Embedded Python | 애플리케이션 프로세스 안에서 facade를 직접 호출 | 기본 모드 |
| CLI | `contexta ...` 명령으로 운영/분석 수행 | facade 위에 얇게 구성 |
| Embedded HTTP | local-only JSON/UI surface | 선택 기능 |
| Notebook / HTML | 결과를 렌더링하고 공유하는 표현 계층 | 해석 결과 소비 |
| Compatibility | 기존 import path, 과거 export, historical fixture 읽기 | 점진적 제거 대상 |

## 6. 전체 시스템 구조

```mermaid
flowchart LR
	subgraph caller["Callers"]
		app["Python Application"]
		cli["CLI User"]
		nb["Notebook / HTML Consumer"]
		op["Operator"]
		ext["External Tool / Legacy Source"]
	end

	subgraph product["Unified Library: Contexta"]
		facade["Unified Facade"]
		config["Root Config / Profiles"]
		compat["Compatibility Layer"]

		subgraph core["Internal Core"]
			contract["Contract & Identity"]
			capture["Capture & Runtime"]
			meta["Metadata & Relation Plane"]
			record["Record Plane"]
			artifact["Artifact Plane"]
			interpret["Interpretation Plane"]
			recovery["Recovery"]
		end
	end

	subgraph workspace["Workspace (.contexta/)"]
		meta_store[".contexta/metadata/"]
		record_store[".contexta/records/"]
		artifact_store[".contexta/artifacts/"]
		report_store[".contexta/reports/"]
		export_store[".contexta/exports/"]
		cache_store[".contexta/cache/"]
	end

	app --> facade
	cli --> facade
	nb --> facade
	op --> facade
	ext --> compat

	facade --> config
	facade --> contract
	facade --> capture
	facade --> interpret

	compat --> contract
	compat --> recovery

	contract --> meta
	contract --> record
	contract --> artifact

	capture --> meta
	capture --> record
	capture --> artifact

	interpret --> meta
	interpret --> record
	interpret --> artifact

	recovery --> meta
	recovery --> record
	recovery --> artifact

	meta --> meta_store
	record --> record_store
	artifact --> artifact_store
	interpret --> report_store
	recovery --> export_store
	recovery --> cache_store
```

### 6.1 구조 해설

- `Unified Facade`는 외부 호출자의 단일 진입점이다.
- `Root Config / Profiles`는 workspace 경로, policy, surface enable 여부를 검증한다.
- `Contract & Identity`는 ref, schema, time, completeness 의미를 강제한다.
- `Capture & Runtime`은 run/stage/operation 문맥과 write intent를 관리한다.
- `Boundary and Interoperability` concern은 facade, compat, surfaces에 걸쳐 존재하며 guest representation과 mapping policy를 관리한다.
- `Metadata & Relation Plane`은 project, run, stage, relation, provenance를 저장한다.
- `Record Plane`은 event, metric, span, degraded marker를 append 저장한다.
- `Artifact Plane`은 manifest, binding, body, verification 상태를 저장한다.
- `Interpretation Plane`은 세 plane을 읽어 query, lineage, compare, diagnostics, report를 생성하고, trend/alert 계열은 선택 확장으로 둔다.
- `Recovery`는 replay, repair, migration, import/export, restore를 다루며, 물리적 backup은 workspace 운영 절차로 취급한다.

## 7. 목표 패키지 구조

아래 그림은 `src/contexta/`의 시스템 수준 상위 요약이다.

```mermaid
flowchart TB
	subgraph package["src/contexta"]
		root["__init__.py"]
		api["api/"]
		common["common/"]
		config["config/"]
		compat["compat/"]

		subgraph contract["contract/"]
			contract_models["models / validation / serialization / compat"]
		end

		subgraph runtime["runtime/"]
			runtime_mod["session / scopes"]
		end

		subgraph capture["capture/"]
			capture_api["events / metrics / traces / artifacts / dispatch / sinks"]
		end

		subgraph store["store/"]
			meta["metadata/"]
			records["records/"]
			artifacts["artifacts/"]
		end

		subgraph interp["interpretation/"]
			query["query / compare / diagnostics / lineage / reports / optional trend / anomaly / alert"]
		end

		subgraph recovery["recovery/"]
			recovery_mod["replay / repair / migration / restore / workspace ops"]
		end

		subgraph surfaces["surfaces/"]
			cli["cli/"]
			http["http/"]
			notebook["notebook/"]
			html["html/"]
			export["export/"]
		end
	end
```

### 7.1 모듈별 책임

| 모듈 | 책임 | 비고 |
| --- | --- | --- |
| `api/` | 최상위 facade와 공개 진입점 | 외부 사용자의 첫 접점 |
| `common/` | 공통 error/result/time/I/O helper | 의미 규칙을 소유하지 않는 shared helper |
| `config/` | 루트 설정, profile, path resolution | 단일 설정 진입점 |
| `contract/` | canonical model, validation, serialization, compatibility read | 시스템 언어 |
| `runtime/` | session, scope stack, current context state | `capture`와 `api`가 공유하는 내부 kernel |
| `capture/` | emission service, sink dispatch, artifact registration | write path 중심 |
| `store/metadata/` | project/run/stage/relation/provenance 저장 | Ledger 역할 흡수 |
| `store/records/` | append, scan, replay, integrity, retention | Stream 역할 흡수 |
| `store/artifacts/` | ingest, bind, verify, export, import, retention | Vault 역할 흡수 |
| `interpretation/` | query, compare, diagnostics, lineage, report, 선택적 trend/alert 평가 | Prism 역할 흡수 |
| `recovery/` | outbox, replay, repair, migration, restore, workspace recovery ops | 운영/복구 계층 |
| `compat/` | legacy alias, historical fixture, import bridge | 호환성 계층 |
| `surfaces/` | CLI, HTTP, HTML, notebook, export delivery surface | 코어와 분리 |

### 7.2 기존 6개 역할의 흡수 원칙과 금지 경계

| 기존 역할 | 통합 후 위치 | 유지해야 할 책임 | 허용하지 않는 일 |
| --- | --- | --- | --- |
| `Spine` | `contract/` | canonical schema, StableRef, relation vocabulary, compatibility read | 저장, 렌더링, 운영 policy 소유 |
| `Scribe` | `capture/` | context 유지, structured capture, dispatch, degraded emission | metadata/record/artifact truth 직접 소유 |
| `Ledger` | `store/metadata/` | project/run/stage/relation/provenance truth | append-heavy record history 저장 |
| `Stream` | `store/records/` | append, replay, integrity, retention | lineage/provenance truth 소유 |
| `Vault` | `store/artifacts/` | manifest binding, body, verification, export/import | path를 identity처럼 사용 |
| `Prism` | `interpretation/` | query, compare, lineage, diagnostics, report | shadow schema를 source of truth로 채택 |

위 표는 기존 스택 개요 문서의 “하지 말아야 할 일”을 통합 제품 구조에 그대로 내려놓은 기준이다.

## 8. 데이터 소유권과 저장 구조

### 8.1 truth plane 정의

| Plane | 주요 객체 | 진실 소유권 | 핵심 동작 |
| --- | --- | --- | --- |
| Metadata and Relation | project, run, stage, relation, provenance, environment | 구조적/관계적 진실 | register, relate, audit, repair |
| Record | event, metric, span, degraded marker | append-only 관측 진실 | append, scan, replay, summarize |
| Artifact | manifest, binding, body, verification, export package | 파일/본문 진실 | ingest, bind, verify, export, import |

### 8.2 plane별 저장 특성

| Plane | 저장 특성 | 조회 특성 | 복구 특성 |
| --- | --- | --- | --- |
| Metadata | upsert + integrity check | anchor, lineage, provenance lookup | repair, migration |
| Record | append-only + index | scan, replay, projection input | replay, rebuild-index |
| Artifact | staged ingest + binding | byte read, chunk read, verify | quarantine, rebind, reimport |

### 8.3 workspace 기본 경로

| 경로 | 용도 |
| --- | --- |
| `.contexta/metadata/` | metadata and relation store |
| `.contexta/records/` | append record store |
| `.contexta/artifacts/` | artifact body, binding, staging |
| `.contexta/reports/` | generated report document and bundle |
| `.contexta/exports/` | export package, debug bundle |
| `.contexta/cache/` | projection, temporary state, derived cache |

공식 기본 workspace root는 `.contexta/`로 둔다. 과거 `.mlobs/` 레이아웃은 migration 또는 compatibility read 대상 legacy layout으로만 취급한다.

## 9. 핵심 상호작용

각 plane 사이의 허용 direct call, 금지 shortcut, handoff 형식은 아래와 같다.

### 9.1 write path

```mermaid
sequenceDiagram
	participant Caller
	participant Facade
	participant Contract
	participant Capture
	participant Meta
	participant Record
	participant Artifact

	Caller->>Facade: open config / session
	Facade->>Contract: validate config, normalize refs
	Facade->>Capture: create or reuse runtime context
	Capture->>Meta: write project/run/stage/operation metadata
	Caller->>Facade: event / metric / span / artifact
	Facade->>Contract: build canonical object
	Facade->>Capture: dispatch write intent
	alt record
		Capture->>Record: append canonical record
	else artifact
		Capture->>Artifact: staged ingest / bind / verify
		Capture->>Meta: produced_by / generated_from / used_in / provenance
	end
```

### 9.2 read path

- facade 또는 surface는 interpretation plane에 질의를 보낸다.
- interpretation은 metadata, record, artifact plane을 함께 읽는다.
- interpretation 결과는 run snapshot, lineage traversal, run comparison, diagnostics, report document 같은 typed result가 된다.
- 결과는 Python object, CLI text/JSON, HTML, notebook widget, embedded HTTP response로 렌더링될 수 있다.

### 9.3 recovery path

- sink dispatch 실패 또는 partial write가 발생하면 recovery 계층이 replay 후보를 기록한다.
- integrity 손상은 plane별 repair plan으로 계산한다.
- migration은 항상 dry-run 계획을 먼저 만들고, 그 다음 실제 적용 여부를 결정한다.
- restore는 workspace 단위가 아니라 plane별 검증을 포함해야 한다.

## 10. 공개 surface의 시스템적 위치

### 10.1 Python API

- 가장 중요한 공개 surface다.
- facade는 capture, query, compare, report 같은 상위 작업을 제공한다.
- low-level store와 plane API는 고급 사용자를 위한 하위 surface다.

### 10.2 CLI

- 운영과 진단, batch 사용성에 초점을 둔다.
- scan, replay, verify, repair, compare, report 같은 operator command를 노출한다.
- CLI는 코어 의미 체계를 바꾸지 않고 facade 또는 plane API를 얇게 감싼다.

### 10.3 Embedded HTTP

- 선택 기능이다.
- 기본적으로 local-only bind를 전제로 한다.
- JSON API와 HTML UI는 interpretation 결과를 다른 방식으로 렌더링한 surface다.
- 원격 다중 사용자 서비스 운영 아키텍처는 본 시스템의 core scope가 아니다.

### 10.4 Notebook / HTML

- notebook과 HTML은 새로운 business logic를 갖지 않는다.
- interpretation 결과를 설명 가능하게 보여 주는 표현 계층이다.
- report bundle은 표현 결과를 artifact로 다시 고정하는 경로가 된다.

### 10.5 Compatibility Surface

- `spine.*`, `scribe.*`, `ledger.*`, `stream.*`, `vault.*`, `prism.*` alias는 compatibility surface에만 존재한다.
- canonical truth와 공개 문서는 `contexta.*` 기준으로 작성한다.
- compatibility surface와 adapter/bridge는 모두 boundary plane이지만 canonical truth를 새로 정의할 권한은 없다.

## 11. 운영 정책

### 11.1 identity와 시간 의미

- 모든 ref는 canonical StableRef로 정규화한다.
- `started_at`, `ended_at`, `observed_at`, `recorded_at`, `captured_at`, `imported_at`를 구분한다.
- plane마다 “시간상 진실”이 다를 수 있으므로 질의 시 어떤 시간을 기준으로 쓰는지 명시해야 한다.

### 11.2 completeness와 degraded semantics

- `missing`, `pending`, `degraded`, `sampled`, `imported-loss`, `verification-pending`을 구분한다.
- absence를 success로 오해하지 않도록 completeness note와 degraded marker를 함께 사용한다.

### 11.3 보안과 redaction

- 민감정보는 기본 저장 전에 redaction policy를 통과할 수 있어야 한다.
- export package, debug bundle, report bundle에는 동일한 sanitization 규칙을 적용한다.
- embedded HTTP는 기본적으로 localhost만 허용한다.

### 11.4 성능과 동시성

- record plane은 streaming scan/replay를 기본으로 한다.
- artifact plane은 staged ingest와 chunk I/O를 지원한다.
- 동일 workspace에 대한 다중 writer 정책은 명시적 lock 또는 안전한 실패로 정의한다.

### 11.5 retention, backup, restore

- metadata, record, artifact는 서로 다른 retention 정책을 가진다.
- backup은 물리 경로 기준의 workspace 운영 절차로 수행할 수 있지만, semantic source of truth를 대체하지는 않는다.
- restore 검증은 반드시 plane 기준으로 해야 한다.
- restore 후 lineage, replay, artifact binding, report regeneration이 가능한지 확인해야 한다.

### 11.6 migration과 compatibility

- migration은 항상 `plan -> dry-run -> apply -> verify` 순서를 따른다.
- compatibility read는 의미 보존을 우선하며, 손실이 있으면 note로 드러낸다.
- deprecated surface는 compatibility alias로만 유지한다.
- import/export round-trip, lossy mapping, guest representation 보존 여부는 mapping policy로 명시한다.

## 12. 비기능 요구 관점 요약

| 축 | 시스템 정의 관점의 결론 |
| --- | --- |
| 일관성 | canonical contract와 truth ownership을 기준으로 유지한다. |
| 복구 가능성 | replay, repair, migration, restore를 제품 core의 일부로 본다. |
| 성능 | local-first, streaming, staged I/O, 선택적 projection을 우선한다. |
| 보안 | local-only 기본 자세와 redaction/export sanitization을 우선한다. |
| 호환성 | alias와 historical fixture를 통한 점진적 전환을 전제로 한다. |
| 사용성 | facade, CLI, HTML, notebook, HTTP가 같은 semantic contract를 공유한다. |

## 13. 범위 밖이지만 고려해야 할 것

- 원격 멀티테넌트 운영 플랫폼
- 중앙 인증 서버와 권한 체계
- 외부 분산 DB 클러스터 운영
- SaaS 대시보드 제품화
- 임의의 third-party alert delivery 보장

이 항목들은 완전히 무관한 것이 아니라, 현재 시스템 정의의 핵심 범위를 넘어선 확장 축이다.

## 14. 후속 문서 연결

- [요구사항 정의서](#/srs)는 “무엇을 제공해야 하는가”를 정의한다.
- [업무 흐름도(BPMN)](#/business-flow)는 “어떤 흐름으로 동작하는가”를 정의한다.
- [WBS](#/wbs)는 “어떤 순서와 단위로 구현할 것인가”를 정의한다.

본 문서는 아래 판단의 기준이 된다.

- 새로운 기능이 어느 plane에 속하는가
- 어떤 surface가 facade에 올라가고 어떤 surface가 low-level에 남는가
- 어떤 데이터가 metadata/record/artifact 중 어디에 저장되는가
- 어떤 실패가 replay 대상이고 어떤 실패가 repair 또는 migration 대상인가
