# 업무흐름도 (Textual BPMN)

## 1. 목적

- 이 문서는 `Contexta`의 상위 업무 흐름과 운영 예외 흐름을 텍스트형 BPMN으로 정리한 기준선이다.
- 코어 범위는 local-first `capture -> store -> query -> report`이며, 비교와 진단은 해석 단계의 지원 흐름으로 포함한다.
- 모델링 단위는 사용자 행동, 시스템 내부 처리, 운영 개입 지점을 함께 보여 주는 상위 프로세스 수준으로 제한한다.

## 2. 모델링 결정

- 하나의 공통 lane 체계를 유지하되, 가독성을 위해 프로세스는 3개로 분리한다.
- 사용자 흐름과 운영자 흐름은 완전히 다른 제품이 아니라 같은 시스템의 정상/예외 경로이므로 같은 문서 안에서 연결해 표현한다.
- 세부 API 호출 순서나 저장 포맷은 이 문서에서 확정하지 않고, [시스템 정의서](#/system-definition)가 담당한다.

## 3. 표기 규칙

- `(Start)` / `(End)` : 시작 이벤트와 종료 이벤트
- `[Task]` : 일반 작업
- `[Subprocess: ...]` : 하위 프로세스 또는 묶음 작업
- `<XOR ...?>` : 배타 게이트웨이
- `<AND ...>` : 병렬 게이트웨이
- `->` : 기본 흐름
- `~>` : 예외 또는 보조 흐름

## 4. 공통 Lane

- `User` : Python API, CLI, notebook, HTML/HTTP surface를 통해 작업을 시작하는 사용자
- `Contexta Surface` : facade, CLI, surface adapter, root config 진입점
- `Contract / Capture` : canonical model, validation, serialization, runtime context, dispatch
- `Store Planes` : metadata, record, artifact plane과 그 저장 경로
- `Interpretation` : query, compare, diagnostics, report, export
- `Operator / Recovery` : integrity, replay, repair, migration, restore, quarantine

## 5. 프로세스 A. 코어 수집 및 저장

### 5.1 의도

- 프로젝트와 run 문맥을 열고 event, metric, span, artifact를 정규 계약으로 저장한다.
- 정상 흐름 중 일부 plane 쓰기가 실패하더라도 손실을 숨기지 않고 degraded marker와 replay 후보로 연결한다.

### 5.2 Textual BPMN

```text
Lane: User | Contexta Surface | Contract / Capture | Store Planes | Operator / Recovery

(Start: 관측 작업 시작)
User: [워크스페이스와 profile 선택]
Contexta Surface: [root config 로드 및 facade/session 열기]
<XOR 설정이 유효한가?>
  Yes ->
    User: [project 선택 또는 초기화]
    Contract / Capture: [StableRef, 시간 필드, schema version 정규화]
    <XOR project/run anchor가 준비되었는가?>
      Yes ->
        User: [run 시작, stage 시작, operation context 진입]
        Contract / Capture: [runtime context 생성 또는 재사용]
        Store Planes: [project/run/stage/operation metadata 기록]
        User: [event/metric/span/artifact 기록 요청]
        Contract / Capture: [canonical object 생성 및 validation 수행]
        <XOR validation 성공인가?>
          Yes ->
            <XOR artifact인가?>
              No ->
                Store Planes: [record plane append]
                Store Planes: [manifest/frontier 갱신 및 파생 index 반영]
                <XOR append가 durable하게 완료되었는가?>
                  Yes ->
                    Contexta Surface: [append receipt 반환]
                    -> (End: record 저장 완료)
                  No ->
                    Operator / Recovery: [outbox 후보 기록]
                    Store Planes: [degraded marker append 시도]
                    Contexta Surface: [qualified success 또는 partial failure 반환]
                    -> (End: 손실을 숨기지 않은 채 종료)
              Yes ->
                Store Planes: [artifact staged ingest 수행]
                Store Planes: [hash/size 계산, binding 기록, verification 수행]
                <AND metadata 연계>
                  Store Planes: [artifact relation 기록]
                  Store Planes: [provenance/evidence link 기록]
                <XOR binding conflict 또는 verification 문제인가?>
                  No ->
                    Contexta Surface: [artifact receipt 반환]
                    -> (End: artifact 저장 완료)
                  Yes ->
                    <XOR 기존 binding과 동일 body의 idempotent 재시도인가?>
                      Yes ->
                        Contexta Surface: [기존 binding receipt 반환]
                        -> (End: 중복 저장 없이 종료)
                      No ->
                        Operator / Recovery: [repair/review 후보 기록]
                        Store Planes: [degraded marker 또는 integrity note 기록]
                        Contexta Surface: [conflict 또는 qualified failure 반환]
                        -> (End: 운영 개입 필요)
          No ->
            Contexta Surface: [validation report 반환]
            -> (End: write rejected)
      No ->
        Contexta Surface: [anchor 생성 실패 또는 설정 오류 반환]
        -> (End: run 시작 실패)
  No ->
    Contexta Surface: [config validation error 반환]
    -> (End: 세션 미개시)
```

## 6. 프로세스 B. 조회, 비교, 진단, 리포트

### 6.1 의도

- 저장된 canonical truth를 query, compare, diagnostics, report로 읽어 사용자 의사결정에 맞는 typed result를 만든다.
- 리포트와 export는 source of truth가 아니라 bounded interpretation artifact로 남아야 한다.

### 6.2 Textual BPMN

```text
Lane: User | Contexta Surface | Store Planes | Interpretation | Operator / Recovery

(Start: 조회 또는 분석 요청)
User: [run, artifact, comparison 대상, time window, filter 선택]
Contexta Surface: [query/compare/report 명령 또는 facade 호출]
<XOR scope가 유효한가?>
  Yes ->
    Interpretation: [query plan 구성]
    Store Planes: [metadata plane 조회]
    Store Planes: [record plane scan 또는 replay]
    Store Planes: [artifact plane handle 조회 또는 explicit verification]
    Interpretation: [run snapshot 또는 artifact origin 구성]
    <XOR 비교가 필요한가?>
      Yes ->
        Interpretation: [compare result 생성]
        Interpretation: [metric/artifact/provenance difference 정리]
      No ->
        Interpretation: [단일 subject 해석 유지]
    <XOR 진단이 필요한가?>
      Yes ->
        Interpretation: [diagnostics result 생성]
        Interpretation: [missing evidence, incomplete stage, degraded condition 식별]
      No ->
        Interpretation: [추가 진단 없이 진행]
    <XOR 리포트 또는 export가 필요한가?>
      Yes ->
        Interpretation: [scope preservation 적용]
        Interpretation: [integrity qualifier와 evidence link 유지]
        Interpretation: [snapshot/comparison/project summary report 생성]
        <XOR export format이 필요한가?>
          Yes ->
            Interpretation: [Markdown/JSON/HTML/CSV export package 생성]
            Store Planes: [report bundle 또는 export package 저장]
            Contexta Surface: [file path 또는 response 반환]
            -> (End: 전달 가능한 결과 생성)
          No ->
            Contexta Surface: [Python object, CLI text/JSON, HTML, notebook view 반환]
            -> (End: 화면 또는 객체 결과 반환)
      No ->
        Contexta Surface: [typed query/compare/diagnostics 결과 반환]
        -> (End: 분석 결과 반환)
  No ->
    Contexta Surface: [invalid scope 또는 unsupported request 반환]
    -> (End: 분석 미수행)
```

## 7. 프로세스 C. 예외, 무결성, 복구

### 7.1 의도

- partial write, corrupted store, drift, orphan, migration, restore 같은 운영 사건을 정식 절차로 다룬다.
- repair는 cleanup이 아니라 계획, 검토, 검증을 수반하는 명시적 운영 작업이어야 한다.

### 7.2 Textual BPMN

```text
Lane: Operator / Recovery | Contexta Surface | Store Planes | Interpretation

(Start: 운영 이상 징후 감지)
Operator / Recovery: [partial write, replay 실패, verify 실패, suspicious drift, restore 요청 감지]
Contexta Surface: [integrity/verify/replay/repair/migration 명령 시작]

<XOR 어떤 종류의 사건인가?>
  Outbox / partial write ->
    Operator / Recovery: [replay 후보 확인]
    Store Planes: [plane별 재전송 또는 재기록]
    <XOR replay가 clean하게 완료되었는가?>
      Yes -> (End: backlog 해소)
      No ->
        Store Planes: [degraded marker 유지]
        Operator / Recovery: [수동 점검 대상으로 승격]
        -> (End: 추후 운영 개입 필요)

  Metadata/Relation integrity ->
    Store Planes: [integrity scan 수행]
    Operator / Recovery: [repair plan 생성]
    <XOR 즉시 repair 가능한가?>
      Yes ->
        Store Planes: [repair 적용]
        Store Planes: [post-repair integrity 재검사]
        -> (End: metadata health 확인)
      No ->
        Operator / Recovery: [review action 남김]
        -> (End: 수동 승인 대기)

  Record corruption ->
    Store Planes: [integrity report 생성]
    <XOR strict replay가 필요한가?>
      Yes ->
        Contexta Surface: [strict replay로 진행]
        <XOR store state가 healthy한가?>
          Yes -> (End: strict replay 허용)
          No ->
            Contexta Surface: [strict replay 중단]
            Operator / Recovery: [repair plan 또는 segment 검토]
            <XOR truncated tail 등 제한적 repair가 가능한가?>
              Yes ->
                Store Planes: [quarantine 후 tail repair]
                Store Planes: [index rebuild 및 재검사]
                -> (End: 기록 평면 복구)
              No ->
                Operator / Recovery: [tolerant replay로 제한 조회]
                -> (End: qualified read only)
      No ->
        Operator / Recovery: [tolerant replay 또는 scan으로 조사]
        -> (End: 제한된 조사 지속)

  Artifact drift / missing / orphan ->
    Store Planes: [inspect_store 및 verify_all 수행]
    Operator / Recovery: [repair plan 생성]
    <XOR issue type은 무엇인가?>
      missing body ->
        Operator / Recovery: [원본 source 재-ingest 가능 여부 판단]
        -> (End: 재반입 또는 수동 복구 필요)
      hash/size drift ->
        Store Planes: [quarantine_bound_artifact 수행]
        Store Planes: [재-ingest 또는 rebind]
        Store Planes: [post-repair verification]
        -> (End: artifact health 확인)
      orphan body ->
        Store Planes: [quarantine_orphan_body 수행]
        -> (End: orphan 정리)

  Migration / restore ->
    Operator / Recovery: [plan 작성]
    Operator / Recovery: [dry-run 실행]
    <XOR 적용 승인 여부?>
      Yes ->
        Store Planes: [migration 또는 restore 적용]
        Store Planes: [plane별 verification 수행]
        Interpretation: [lineage/replay/report regeneration 가능 여부 확인]
        -> (End: 전환/복원 완료)
      No ->
        -> (End: dry-run 결과만 보존)
```

## 8. 흐름 해석 메모

- 정상 사용자 흐름의 중심은 프로세스 A와 B이며, 프로세스 C는 이 둘에서 파생되는 운영 예외를 담당한다.
- `compare`, `diagnostics`, `report`는 별도 저장소 truth를 만들지 않고 interpretation plane의 typed result를 생성한다.
- `strict replay`와 `tolerant replay`는 같은 read가 아니라 서로 다른 신뢰 경계 선택이다.
- `export`는 file generation이 아니라 semantic handoff boundary이므로 scope와 qualifier를 반드시 보존해야 한다.
- `restore`는 파일 복사 완료로 끝나지 않고 plane별 검증과 해석 가능성 확인까지 포함해야 한다.

## 9. 후속 연결

- 요구사항 추적 기준은 [요구사항 정의서](#/srs)를 따른다.
- 용어 정의는 [용어 사전](#/glossary)을 따른다.
- 내부 구조와 plane 책임은 [시스템 정의서](#/system-definition)를 따른다.
