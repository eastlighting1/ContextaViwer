# 테스트 케이스 (Implementation Step)

> 작성일: 2026-06-27  
> 대상 테스트: TST-001 ~ TST-029 (단위 19 · 인터페이스 5 · 복구 2 · E2E 1)  
> 관련 문서: [테스트 시나리오](test-scenarios.md) · [테스트 리포트](test-reports.md)

---

## 단위 테스트

---

### TC-001-01 유효한 StableRef 파싱

**시나리오 참조:** S001-01

#### (1) 비고

`StableRef.parse()`가 정상적인 ref 문자열을 받아 각 필드를 올바르게 분리하는지 검증한다. 스택 전반의 엔티티 식별자 파싱이 올바르지 않으면 모든 조회·비교 기능이 연쇄적으로 오동작할 수 있으므로 가장 기초적인 계약을 확인한다.

#### (2) 사전 조건

- `contexta` 패키지가 로컬 편집 가능(`pip install -e`) 설치된 상태
- Python 3.11 이상 가상환경 활성화

#### (3) 테스트 수행 절차

1. `StableRef.parse("ml/run/abc-123")` 호출
2. 반환 객체의 타입이 `StableRef`인지 확인
3. `ref.namespace == "ml"` 확인
4. `ref.kind == "run"` 확인
5. `ref.id == "abc-123"` 확인

#### (4) 기대 결과

- 예외 없이 `StableRef` 인스턴스 반환
- 각 필드(namespace, kind, id)가 파싱 입력과 정확히 일치

---

### TC-001-02 StableRef stringify 라운드트립

**시나리오 참조:** S001-02

#### (1) 비고

파싱 후 문자열화가 원본을 복원하는지 확인한다. 직렬화·저장·로드 과정에서 ref가 변형되면 데이터 일관성이 깨진다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 원본 문자열 `original = "ml/run/abc-123"` 정의
2. `ref = StableRef.parse(original)` 호출
3. `result = str(ref)` 또는 `ref.stringify()` 호출
4. `result == original` 비교

#### (4) 기대 결과

- `result`가 `original`과 동일한 문자열

---

### TC-001-03 잘못된 형식 StableRef 파싱

**시나리오 참조:** S001-03, S001-04

#### (1) 비고

잘못된 입력에 대한 명확한 오류 발생을 확인한다. 파싱 실패가 조용히 None을 반환하면 하류에서 AttributeError가 발생할 위험이 있다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 잘못된 입력 목록 정의: `["", "noSlash", "only/one", None]`
2. 각 입력에 대해 `StableRef.parse(input)` 호출
3. 각 호출이 `ValueError` 또는 `RefParseError` 발생하는지 확인
4. 오류 메시지에 입력값 또는 위치 정보가 포함되는지 확인

#### (4) 기대 결과

- 모든 잘못된 입력에 대해 예외 발생
- 예외 메시지에 구체적인 실패 원인 포함

---

### TC-002-01 Project 모델 생성

**시나리오 참조:** S002-01

#### (1) 비고

도메인 계층 구조의 루트 엔티티인 `Project` 모델이 필수 필드만으로 생성되는지 확인한다. `ref` 자동 생성 여부도 함께 검증한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `Project(name="my-project")` 호출
2. 반환 객체 타입이 `Project`인지 확인
3. `project.ref`가 `StableRef` 타입인지 확인
4. `project.name == "my-project"` 확인

#### (4) 기대 결과

- `Project` 인스턴스 반환
- `ref` 필드 자동 생성 (None이 아님)

---

### TC-002-02 컨텍스트 계층 참조 검증

**시나리오 참조:** S002-02 ~ S002-04

#### (1) 비고

Run → Project, Stage → Run, Operation → Stage 계층 참조가 올바르게 설정되는지 확인한다. 계층 무결성이 깨지면 쿼리·lineage 기능이 오동작한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `project = Project(name="p")` 생성
2. `run = Run(name="r", project_ref=project.ref)` 생성
3. `stage = Stage(name="s", run_ref=run.ref)` 생성
4. `op = Operation(name="o", stage_ref=stage.ref)` 생성
5. `op.stage_ref == stage.ref` 확인
6. `stage.run_ref == run.ref` 확인

#### (4) 기대 결과

- 모든 계층 참조가 올바른 `StableRef`를 포함
- 부모 ref가 자식 모델에 정확히 저장됨

---

### TC-002-03 필수 필드 누락 시 ValidationError

**시나리오 참조:** S002-05

#### (1) 비고

Pydantic 모델의 필드 검증이 실제로 동작하는지 확인한다. 필드 누락이 조용히 무시되면 런타임 오류가 예측 불가능하게 발생한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `Project()` (name 누락) 호출
2. `ValidationError` 발생 여부 확인
3. 오류 내용에 누락 필드명 포함 여부 확인

#### (4) 기대 결과

- `pydantic.ValidationError` 발생
- 오류 세부 내용에 `name` 필드 언급

---

### TC-003-01 MetricRecord value_type 필드 검증

**시나리오 참조:** S003-02

#### (1) 비고

`value_type` 필드는 메트릭의 해석 방식을 결정하는 필수 필드다. 이전에 이 필드 누락으로 result 속성 이름 문제가 발생한 이력이 있으므로 반드시 검증한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `value_type` 포함 MetricRecord 생성: `MetricRecord(name="loss", value=0.5, value_type="float")`
2. `record.value_type == "float"` 확인
3. `value_type` 누락 MetricRecord 생성 시도
4. `ValidationError` 발생 확인

#### (4) 기대 결과

- `value_type` 포함 시 정상 생성
- `value_type` 누락 시 `ValidationError` 발생

---

### TC-003-02 DegradedRecord 원본 보존

**시나리오 참조:** S003-04

#### (1) 비고

파싱 불가한 레코드를 `DegradedRecord`로 폴백 처리하는 경우, 원본 페이로드를 손실 없이 보존해야 이후 재처리가 가능하다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 원본 payload 정의: `raw = b'{"broken": true, "extra": 99}'`
2. `DegradedRecord(raw_payload=raw, reason="parse_error")` 생성
3. `record.raw_payload == raw` 확인
4. `record.reason` 필드 존재 및 값 확인

#### (4) 기대 결과

- `raw_payload`가 입력 bytes와 동일하게 보존됨
- `reason` 필드에 실패 사유 포함

---

### TC-004-01 ArtifactManifest 생성 및 필드 확인

**시나리오 참조:** S004-01

#### (1) 비고

아티팩트 무결성 검증의 기반이 되는 `digest`와 `size_bytes` 필드가 존재하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `ArtifactManifest(key="model.pkl", digest="sha256:abc", size_bytes=1024)` 생성
2. `manifest.digest` 필드 존재 및 값 확인
3. `manifest.size_bytes == 1024` 확인
4. `manifest.key == "model.pkl"` 확인

#### (4) 기대 결과

- 인스턴스 정상 생성
- 모든 필드 값 입력 그대로 보존

---

### TC-004-02 LineageEdge 연결 검증

**시나리오 참조:** S004-02

#### (1) 비고

LineageEdge의 source_ref → target_ref 방향성이 올바르게 설정되어야 lineage 그래프 순회가 정확하다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `src = StableRef.parse("ml/artifact/src-001")` 생성
2. `tgt = StableRef.parse("ml/artifact/tgt-001")` 생성
3. `edge = LineageEdge(source_ref=src, target_ref=tgt, edge_type="derived_from")` 생성
4. `edge.source_ref == src` 및 `edge.target_ref == tgt` 확인

#### (4) 기대 결과

- `LineageEdge` 인스턴스 정상 생성
- source/target ref 정확히 설정됨

---

### TC-005-01 Validator 성공 케이스

**시나리오 참조:** S005-01

#### (1) 비고

유효한 입력에 대해 validator가 예외 없이 통과하는지 확인한다. 과도하게 엄격한 validator는 정상 데이터를 거부하는 문제를 일으킨다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 유효한 ref 문자열 목록 준비: `["ml/run/abc", "exp/stage/xyz-123"]`
2. 각 항목에 대해 `validate_ref(s)` 호출
3. 모든 호출에서 예외가 발생하지 않음을 확인
4. 반환값이 True 또는 입력값인지 확인

#### (4) 기대 결과

- 모든 유효 입력에 대해 예외 없음
- 반환값 존재 (True 또는 입력 ref)

---

### TC-005-02 Validator 실패 케이스

**시나리오 참조:** S005-02 ~ S005-05

#### (1) 비고

무효한 입력에 대해 validator가 명확한 오류를 반환하는지 확인한다. 조용한 실패는 잘못된 데이터가 스토어에 기록되는 원인이 된다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 무효 입력 목록 정의: `["", "bad", None, 123]`
2. 각 입력에 대해 `validate_ref(input)` 호출
3. 각 호출이 `ValidationError` 발생하는지 확인
4. 오류 메시지에 필드명 또는 실패 이유 포함 확인

#### (4) 기대 결과

- 모든 무효 입력에 대해 `ValidationError` 발생
- 오류 메시지에 식별 가능한 실패 원인 포함

---

### TC-006-01 MetricRecord 직렬화 라운드트립

**시나리오 참조:** S006-01, S006-02

#### (1) 비고

모델 → JSON → 모델 변환이 손실 없는지 확인한다. 직렬화 손실은 분석 결과 오차로 이어진다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `original = MetricRecord(name="accuracy", value=0.95, value_type="float")` 생성
2. `json_str = original.model_dump_json()` 호출
3. `restored = MetricRecord.model_validate_json(json_str)` 호출
4. `restored == original` 확인

#### (4) 기대 결과

- 복원된 모델이 원본과 동등

---

### TC-006-02 전방 호환성 역직렬화

**시나리오 참조:** S006-03

#### (1) 비고

미래 버전에서 추가된 필드를 포함한 JSON을 현재 버전이 역직렬화할 때 예외 없이 무시하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 미지의 필드 포함 JSON 준비: `{"name":"loss","value":0.1,"value_type":"float","future_field":"x"}`
2. `MetricRecord.model_validate_json(json_str)` 호출
3. 예외 없이 인스턴스 생성 확인
4. 기존 필드는 올바르게 파싱됨을 확인

#### (4) 기대 결과

- 예외 없이 `MetricRecord` 인스턴스 반환
- 알려진 필드 값 정확히 파싱됨

---

### TC-007-01 RuntimeSession 진입 및 종료

**시나리오 참조:** S007-01

#### (1) 비고

RuntimeSession이 컨텍스트 매니저로 올바르게 동작하는지 확인한다. 종료 후 리소스 누수가 없어야 한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- `tmp_path` 픽스처 사용

#### (3) 테스트 수행 절차

1. `session = RuntimeSession(root=tmp_path)` 생성
2. `with session as ctx:` 진입
3. `ctx` 객체가 None이 아님을 확인
4. with 블록 정상 종료 후 세션 상태 확인
5. 종료 후 임시 리소스 정리 여부 확인

#### (4) 기대 결과

- with 블록 진입/종료 모두 예외 없음
- `ctx` 객체가 활성 상태에서 속성 접근 가능

---

### TC-007-02 중첩 범위 컨텍스트 전파

**시나리오 참조:** S007-03, S007-04

#### (1) 비고

RunScope → StageScope → OperationScope 3단 중첩 시 각 범위가 부모 ref를 올바르게 참조하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- `tmp_path` 픽스처 사용

#### (3) 테스트 수행 절차

1. `with RuntimeSession(root=tmp_path) as session:`
2. `with session.run("my-run") as run_ctx:`
3. `with run_ctx.stage("train") as stage_ctx:`
4. `with stage_ctx.operation("forward") as op_ctx:`
5. `op_ctx.stage_ref == stage_ctx.ref` 확인
6. `stage_ctx.run_ref == run_ctx.ref` 확인

#### (4) 기대 결과

- 각 중첩 범위가 부모 ref를 포함
- 범위 종료 순서가 역순(LIFO)임을 확인

---

### TC-007-03 예외 발생 시 범위 안전 종료

**시나리오 참조:** S007-05

#### (1) 비고

with 블록 내 예외가 발생해도 범위가 안전하게 정리되어야 한다. 범위 누수는 후속 테스트를 오염시킨다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. `with RuntimeSession(...) as session:`
2. `with session.run("r") as run_ctx:`
3. 블록 내부에서 `raise ValueError("test error")`
4. `pytest.raises(ValueError)` 컨텍스트로 캡처
5. 범위 정리 여부 확인 (teardown 메서드 호출 여부 mock으로 확인)

#### (4) 기대 결과

- `ValueError` 재발생
- 범위 teardown 호출됨 (리소스 정리 완료)

---

### TC-008-01 event() 단일 캡처

**시나리오 참조:** S008-01

#### (1) 비고

가장 기본적인 capture API인 `event()` 단일 호출이 스토어에 레코드를 기록하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 활성 RunScope 내에서 실행

#### (3) 테스트 수행 절차

1. RuntimeSession + RunScope 진입
2. `event("model.loaded", payload={"path": "/tmp/m.pkl"})` 호출
3. 스토어에서 해당 run_ref의 레코드 scan
4. EventRecord 1건 존재 확인
5. `record.name == "model.loaded"` 확인

#### (4) 기대 결과

- 스토어에 EventRecord 1건 기록
- 이벤트 이름 및 페이로드 보존

---

### TC-008-02 metric() value_type 포함 캡처

**시나리오 참조:** S008-03

#### (1) 비고

`value_type` 필드가 metric 캡처 시 올바르게 저장되는지 확인한다. 이 필드는 interpretation 모듈의 분석 함수가 값을 해석하는 기반이다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 활성 OperationScope 내에서 실행

#### (3) 테스트 수행 절차

1. RuntimeSession + RunScope + StageScope + OperationScope 진입
2. `metric("loss", value=0.25, value_type="float")` 호출
3. 스토어에서 MetricRecord 조회
4. `record.value == 0.25` 및 `record.value_type == "float"` 확인

#### (4) 기대 결과

- MetricRecord 1건 기록
- `value_type` 필드가 "float"로 보존

---

### TC-008-03 emit_events() 배치 캡처

**시나리오 참조:** S008-02

#### (1) 비고

배치 API가 개별 API와 동일한 결과를 더 효율적으로 달성하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 활성 RunScope

#### (3) 테스트 수행 절차

1. 이벤트 목록 5건 준비
2. `emit_events([e1, e2, e3, e4, e5])` 호출
3. 스토어 scan으로 기록된 레코드 수 확인
4. 5건 모두 기록됨을 확인

#### (4) 기대 결과

- 5건의 EventRecord 모두 스토어에 기록
- 순서 보존

---

### TC-009-01 span() 정상 사용

**시나리오 참조:** S009-01

#### (1) 비고

span 컨텍스트 매니저가 시작·종료 시각을 자동 기록하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 활성 OperationScope

#### (3) 테스트 수행 절차

1. `t_before = now()`
2. `with span("training_loop"):` 진입
3. `time.sleep(0.01)` (최소 지연)
4. with 블록 종료
5. 스토어에서 SpanRecord 조회
6. `record.start >= t_before`, `record.end > record.start` 확인

#### (4) 기대 결과

- SpanRecord 1건 기록
- `start < end`, duration > 0

---

### TC-009-02 register_artifact() 파일 등록

**시나리오 참조:** S009-04

#### (1) 비고

파일을 아티팩트 스토어에 등록하고 manifest를 반환하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 활성 RunScope, 테스트용 임시 파일 존재

#### (3) 테스트 수행 절차

1. `tmp_file`에 임의 bytes 작성
2. `manifest = register_artifact("model", path=tmp_file)` 호출
3. `manifest` 타입이 `ArtifactManifest`인지 확인
4. `manifest.digest` 존재 확인
5. artifact plane에서 해당 key로 파일 조회

#### (4) 기대 결과

- `ArtifactManifest` 반환
- artifact plane에 파일 저장됨

---

### TC-010-01 메타데이터 CRUD 기본 흐름

**시나리오 참조:** S010-01 ~ S010-03

#### (1) 비고

메타데이터 리포지터리의 기본 저장/조회 흐름이 정상 동작하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 임시 SQLite DB 사용

#### (3) 테스트 수행 절차

1. `repo = MetadataRepository(db_path=tmp_path/"meta.db")` 생성
2. `project = Project(name="test-proj")` 저장: `repo.save_project(project)`
3. `found = repo.get_project(project.ref)` 조회
4. `found.name == "test-proj"` 확인
5. `run = Run(name="r1", project_ref=project.ref)` 저장
6. `runs = repo.list_runs(project_ref=project.ref)` 조회
7. `len(runs) == 1` 확인

#### (4) 기대 결과

- 저장 후 동일 ref로 조회 시 동일 레코드 반환
- project_ref 필터 조회 정상 동작

---

### TC-010-02 존재하지 않는 ref 조회

**시나리오 참조:** S010-07

#### (1) 비고

없는 ref 조회 시 None 반환 또는 예외가 일관되게 발생하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 빈 repo 초기화
2. `repo.get_project(StableRef.parse("ml/project/nonexistent"))` 호출
3. 반환값이 None이거나 `NotFoundError` 발생인지 확인

#### (4) 기대 결과

- None 반환 또는 `NotFoundError` (일관된 동작)
- 예외 없이 프로그램 크래시 없음

---

### TC-011-01 손상된 DB 무결성 스캔

**시나리오 참조:** S011-02, S011-03

#### (1) 비고

의도적으로 결함을 삽입한 DB에서 무결성 스캔이 문제를 탐지하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 고아 레코드가 포함된 테스트 DB 준비

#### (3) 테스트 수행 절차

1. 정상 DB 구성 후 run 레코드의 project_ref를 존재하지 않는 ref로 변조
2. `scan_result = repo.integrity_scan()` 호출
3. `scan_result.issues` 목록에 해당 run이 포함됨 확인
4. `issue.type == "orphan_run"` 확인

#### (4) 기대 결과

- 고아 run이 결함 목록에 포함됨
- 정상 레코드는 결함 목록에 없음

---

### TC-011-02 migration runner v1 → v2

**시나리오 참조:** S011-05

#### (1) 비고

구 스키마 데이터를 현재 스키마로 마이그레이션하면서 데이터 손실이 없는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- v1 스키마 테스트 DB 파일 준비

#### (3) 테스트 수행 절차

1. v1 스키마 DB 파일 복사
2. `MigrationRunner(db_path).run()` 호출
3. 마이그레이션 후 DB 스키마 버전 확인
4. 기존 데이터 레코드 수 동일함 확인
5. 새 필드 기본값 적용 여부 확인

#### (4) 기대 결과

- 스키마 버전 v2로 업그레이드됨
- 기존 데이터 레코드 수 보존

---

### TC-012-01 append() 및 scan() 기본 흐름

**시나리오 참조:** S012-01, S012-03

#### (1) 비고

레코드 스토어의 가장 핵심 기능인 쓰기/읽기 흐름이 정상 동작하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 임시 파일 스토어

#### (3) 테스트 수행 절차

1. `store = RecordStore(path=tmp_path)` 초기화
2. `record = EventRecord(name="e1", ...)` 생성
3. `offset = store.append(record)` 호출
4. `offset` 값 확인 (양수)
5. `records = store.scan()` 호출
6. `len(records) == 1` 및 `records[0] == record` 확인

#### (4) 기대 결과

- append 후 offset 반환
- scan 시 동일 레코드 반환

---

### TC-012-02 replay() 부분 재생

**시나리오 참조:** S012-05

#### (1) 비고

지정 offset 이후 레코드만 재생되는지 확인한다. 복구 시나리오에서 중단 지점부터 재처리할 때 사용된다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 레코드 5건 append, 각 offset 기록
2. 3번째 레코드 offset 저장
3. `store.replay(from_offset=offset_3)` 호출
4. 반환 레코드 수가 3건(3, 4, 5번째)임을 확인

#### (4) 기대 결과

- 지정 offset 이후 레코드만 반환
- 순서 보존

---

### TC-013-01 레코드 스토어 무결성 검사 및 rebuild

**시나리오 참조:** S013-02, S013-04

#### (1) 비고

손상된 레코드 스토어에서 무결성 검사 후 rebuild로 정상 레코드만 복원하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 의도적으로 체크섬을 변조한 테스트 파일

#### (3) 테스트 수행 절차

1. 정상 레코드 5건 기록
2. 파일에서 임의 레코드의 체크섬 변조
3. `result = store.integrity_check()` 호출
4. 손상 레코드 식별됨 확인
5. `store.rebuild(output_path=tmp_path/"rebuilt")` 호출
6. rebuilt 스토어 레코드 수 = 정상 레코드 수 확인

#### (4) 기대 결과

- 무결성 검사에서 손상 레코드 탐지
- rebuild 스토어에는 정상 레코드만 포함

---

### TC-014-01 artifact put() 및 get() 라운드트립

**시나리오 참조:** S014-01, S014-03

#### (1) 비고

아티팩트의 저장/조회 라운드트립이 bytes 수준에서 동일한지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 임시 파일 시스템

#### (3) 테스트 수행 절차

1. `content = b"test-model-bytes-12345"`
2. `manifest = store.put("model.pkl", data=content)` 호출
3. `manifest.digest` 존재 확인
4. `retrieved = store.get("model.pkl")` 호출
5. `retrieved == content` 확인

#### (4) 기대 결과

- put/get 라운드트립에서 bytes 동일
- digest가 SHA256 형식

---

### TC-014-02 artifact list() 조회

**시나리오 참조:** S014-06

#### (1) 비고

저장된 아티팩트 목록이 list()로 모두 반환되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 아티팩트 3건 put()
2. `artifacts = store.list()` 호출
3. `len(artifacts) == 3` 확인
4. 각 항목이 `ArtifactManifest` 타입인지 확인

#### (4) 기대 결과

- 3건 모두 목록에 포함
- 각 항목이 manifest 타입

---

### TC-015-01 artifact verify() 정상/손상 파일

**시나리오 참조:** S015-01, S015-02

#### (1) 비고

저장 후 파일이 변조된 경우 verify()가 탐지하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 파일 put() 후 manifest 저장
2. `store.verify("model.pkl")` → True 확인 (정상)
3. 스토어 내부 파일 bytes 변조
4. `store.verify("model.pkl")` → False 또는 예외 확인

#### (4) 기대 결과

- 정상 파일: verify() 통과
- 손상 파일: verify() 실패 (digest 불일치)

---

### TC-015-02 export/import 라운드트립

**시나리오 참조:** S015-04, S015-05

#### (1) 비고

export 번들을 새 스토어에 import 후 모든 아티팩트가 복원되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 아티팩트 2건 put()
2. `bundle_path = store.export(tmp_path/"bundle.zip")` 호출
3. `new_store = ArtifactStore(tmp_path/"new")` 초기화
4. `new_store.import_bundle(bundle_path)` 호출
5. `new_store.list()` 결과가 원본 목록과 동일한지 확인

#### (4) 기대 결과

- import 후 아티팩트 수 동일
- 각 아티팩트 verify() 통과

---

### TC-016-01 list_runs() 필터 및 정렬

**시나리오 참조:** S016-01 ~ S016-03

#### (1) 비고

list_runs()의 필터·정렬이 올바르게 동작하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 2개 project에 각 3건 run 저장된 테스트 DB

#### (3) 테스트 수행 절차

1. `ctx = contexta.open(store_path=tmp_path)` 초기화
2. `all_runs = ctx.list_runs()` → 6건 확인
3. `filtered = ctx.list_runs(project_ref=proj_a.ref)` → 3건 확인
4. `sorted_runs = ctx.list_runs(sort="created_at", order="desc")` 호출
5. 반환 목록이 최신 순인지 확인

#### (4) 기대 결과

- 전체 조회: 6건
- project 필터: 3건
- 정렬: 최신 순 내림차순

---

### TC-016-02 compare() 두 run 비교

**시나리오 참조:** S016-05

#### (1) 비고

두 run의 메트릭 차이가 정확히 계산되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 각기 다른 loss 값을 가진 2개 run

#### (3) 테스트 수행 절차

1. run_a: loss=0.5, run_b: loss=0.3 저장
2. `result = ctx.compare(run_a.ref, run_b.ref)` 호출
3. `result.delta["loss"]` 값 확인 (-0.2 또는 절대값 0.2)
4. 결과에 두 run의 ref 포함 여부 확인

#### (4) 기대 결과

- delta["loss"] = run_b.loss - run_a.loss = -0.2
- 두 run ref 모두 결과에 포함

---

### TC-017-01 lineage() DAG 반환

**시나리오 참조:** S017-03, S017-04

#### (1) 비고

계보 그래프가 완전한 노드·엣지 구조로 반환되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- raw → processed → model 계보가 저장된 DB

#### (3) 테스트 수행 절차

1. 3단 계보(raw → processed → model) 저장
2. `graph = ctx.lineage(artifact_ref=model.ref)` 호출
3. `len(graph.nodes) == 3` 확인
4. `len(graph.edges) == 2` 확인
5. 엣지 방향성(raw→processed→model) 확인

#### (4) 기대 결과

- nodes: 3개, edges: 2개
- 엣지 방향이 입력 순서와 일치

---

### TC-017-02 env_diff() 환경 비교

**시나리오 참조:** S017-06

#### (1) 비고

두 런의 패키지 버전 차이가 정확히 반환되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 서로 다른 패키지 버전 환경 스냅샷을 가진 2개 run

#### (3) 테스트 수행 절차

1. run_a: numpy==1.24.0, run_b: numpy==1.26.0 환경 저장
2. `diff = ctx.env_diff(run_a.ref, run_b.ref)` 호출
3. `diff.changed` 목록에 numpy 포함 확인
4. numpy의 a_version="1.24.0", b_version="1.26.0" 확인

#### (4) 기대 결과

- diff.changed에 numpy 포함
- 버전 값 정확히 반영

---

### TC-018-01 trend() 상승/하강 추세

**시나리오 참조:** S018-01, S018-02

#### (1) 비고

단조 증가/감소 데이터에서 trend()가 올바른 방향을 반환하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 10개 런의 시계열 메트릭 데이터

#### (3) 테스트 수행 절차

1. 단조 증가 loss 시계열 10건 저장 (0.9 → 0.1)
2. `trend_result = ctx.trend(metric="loss")` 호출
3. `trend_result.direction == "decreasing"` 확인
4. 단조 증가 accuracy 시계열 저장 (0.5 → 0.95)
5. `ctx.trend(metric="accuracy").direction == "increasing"` 확인

#### (4) 기대 결과

- loss: direction="decreasing"
- accuracy: direction="increasing"

---

### TC-018-02 anomaly() 이상 탐지

**시나리오 참조:** S018-07

#### (1) 비고

정상 범위를 벗어난 스파이크가 anomaly()에 의해 탐지되는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- baseline 설정된 상태

#### (3) 테스트 수행 절차

1. 정상 loss 값 0.3 ± 0.05로 10건 저장
2. `ctx.baseline(metric="loss")` 설정
3. loss=2.5인 이상 run 추가
4. `anomalies = ctx.anomaly(metric="loss")` 호출
5. 이상 run이 anomalies 목록에 포함됨 확인

#### (4) 기대 결과

- 이상 run이 anomalies에 포함
- severity 필드 존재

---

### TC-019-01 report builder 및 HTML/CSV 생성

**시나리오 참조:** S019-01 ~ S019-05

#### (1) 비고

분석 결과가 보고서 → HTML → CSV로 변환되는 전체 파이프라인이 동작하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 분석 결과 객체 존재

#### (3) 테스트 수행 절차

1. `builder = ReportBuilder(run_ref=run.ref)` 초기화
2. `report = builder.build()` 호출 → 섹션 확인
3. `html = report.render_html()` 호출
4. `"<html"` in html 확인
5. `csv_str = report.export_csv()` 호출
6. 첫 줄이 헤더 행인지 확인

#### (4) 기대 결과

- report: summary, metrics 섹션 포함
- html: 유효한 HTML 문자열
- csv: 헤더 + 데이터 행

---

## 인터페이스 테스트

---

### TC-020-01 Python Facade smoke test

**시나리오 참조:** S020-01 ~ S020-06

#### (1) 비고

Public API 전체가 호출 가능한지 smoke test로 확인한다. 내부 구현 변경으로 public method 시그니처가 깨지는 경우를 조기에 탐지한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 임시 디렉터리 기반 스토어

#### (3) 테스트 수행 절차

1. `facade = MLObservability(root=tmp_path)` 초기화
2. `with facade.start_run("smoke-run") as run:` 진입
3. `facade.event("test", payload={})` 호출
4. `facade.metric("val", value=1.0, value_type="float")` 호출
5. `runs = facade.list_runs()` 호출
6. `report = facade.get_report(run.ref)` 호출
7. 각 호출에서 예외 없음 확인

#### (4) 기대 결과

- 모든 public method 호출 성공
- 예외 없음, 반환 타입 올바름

---

### TC-021-01 CLI runs list 명령

**시나리오 참조:** S021-01, S021-02

#### (1) 비고

CLI의 runs list 명령이 올바른 exit code와 출력을 내는지 확인한다.

#### (2) 사전 조건

- CLI 엔트리포인트 설치 완료
- run 2건 저장된 테스트 스토어

#### (3) 테스트 수행 절차

1. `result = subprocess.run(["mlo", "runs", "list", "--root", str(tmp_path)], capture_output=True)`
2. `result.returncode == 0` 확인
3. stdout에 run 이름 포함 여부 확인
4. `["mlo", "runs", "list", "--format", "json", ...]` 실행
5. stdout이 유효한 JSON인지 확인

#### (4) 기대 결과

- exit code 0
- 기본 출력: table 형식
- --format json: 유효한 JSON 배열

---

### TC-021-02 CLI 잘못된 run_ref 처리

**시나리오 참조:** S021-07

#### (1) 비고

존재하지 않는 run_ref 입력 시 CLI가 1 exit code와 오류 메시지를 출력하는지 확인한다.

#### (2) 사전 조건

- CLI 엔트리포인트 설치 완료
- 빈 테스트 스토어

#### (3) 테스트 수행 절차

1. `result = subprocess.run(["mlo", "compare", "ml/run/nonexistent", "ml/run/also-none", ...], capture_output=True)`
2. `result.returncode != 0` 확인
3. stderr에 오류 메시지 포함 확인

#### (4) 기대 결과

- exit code 1 (또는 비0)
- stderr에 "not found" 또는 유사 메시지

---

### TC-022-01 CLI backup/restore 흐름

**시나리오 참조:** S022-04, S022-05

#### (1) 비고

CLI를 통한 backup/restore가 데이터를 완전히 보존하는지 확인한다.

#### (2) 사전 조건

- CLI 엔트리포인트 설치 완료
- run 2건, 아티팩트 1건 저장된 스토어

#### (3) 테스트 수행 절차

1. `mlo backup create --root <src> --output <backup_path>` 실행
2. exit code 0, 백업 파일 생성 확인
3. `mlo restore --backup <backup_path> --root <dst>` 실행
4. exit code 0 확인
5. `mlo runs list --root <dst>` 실행 → 원본과 동일한 목록 확인

#### (4) 기대 결과

- backup/restore 모두 exit 0
- 복원 후 run 목록 일치

---

### TC-023-01 HTTP JSON 엔드포인트 기본 동작

**시나리오 참조:** S023-01 ~ S023-05

#### (1) 비고

REST API의 상태 코드와 응답 형식이 계약을 준수하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 + embedded HTTP surface 활성화
- httpx TestClient

#### (3) 테스트 수행 절차

1. TestClient로 `GET /runs` 요청
2. 응답 status_code == 200, Content-Type: application/json 확인
3. `GET /runs/{invalid_id}` 요청
4. status_code == 404 확인
5. `POST /runs` 유효 JSON 페이로드 전송
6. status_code == 201 확인

#### (4) 기대 결과

- GET /runs: 200, JSON 배열
- GET /runs/{invalid}: 404, 오류 JSON
- POST /runs: 201, 생성된 run

---

### TC-024-01 HTTP UI 라우트 응답

**시나리오 참조:** S024-01 ~ S024-03

#### (1) 비고

UI 라우트가 올바른 HTML을 반환하고 오류 상황에서 HTML 오류 블록을 내는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 + embedded HTTP surface 활성화
- httpx TestClient

#### (3) 테스트 수행 절차

1. `GET /` 요청 → status 200, response body에 `<html` 포함 확인
2. `GET /runs` UI 페이지 → 200, 테이블 요소 존재 확인
3. `GET /runs/nonexistent` → 404, HTML 오류 블록 포함 확인

#### (4) 기대 결과

- 정상 라우트: 200, 유효한 HTML
- 404 라우트: 오류 HTML 블록 포함

---

## 복구 테스트

---

### TC-025-01 dispatcher 실패 후 replay 복구

**시나리오 참조:** S025-02 ~ S025-04

#### (1) 비고

dispatcher가 실패한 상황에서 replay()가 미처리 레코드를 스토어에 기록하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- dispatcher 실패 주입 픽스처

#### (3) 테스트 수행 절차

1. outbox에 레코드 3건 작성
2. dispatcher 실패 주입 (side_effect=Exception)
3. dispatch 시도 → 레코드 outbox 잔류 확인
4. `replay()` 호출
5. 스토어에 3건 기록됨 확인
6. outbox 비어있음 확인

#### (4) 기대 결과

- replay 후 스토어에 3건 기록
- outbox 비어있음

---

### TC-025-02 replay 멱등성

**시나리오 참조:** S025-05

#### (1) 비고

replay()를 2회 실행해도 레코드가 중복 저장되지 않는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료

#### (3) 테스트 수행 절차

1. 정상 레코드 2건 outbox 작성
2. `replay()` 1회 실행
3. `replay()` 2회 실행
4. 스토어 scan() 결과 레코드 수 확인

#### (4) 기대 결과

- 스토어에 2건만 기록 (중복 없음)

---

### TC-026-01 backup 생성 및 restore 전체 흐름

**시나리오 참조:** S026-01 ~ S026-05

#### (1) 비고

backup → restore 전체 흐름이 데이터를 완전히 보존하고 무결성 검사를 통과하는지 확인한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- run 3건, 아티팩트 2건 저장된 스토어

#### (3) 테스트 수행 절차

1. `bundle = BackupManager.create(store_path=src, output=tmp/"backup.zip")` 실행
2. bundle 파일 크기 > 0 확인
3. `BackupManager.restore(bundle, target=tmp/"restored")` 실행
4. 복원된 스토어에서 run 목록 조회 → 3건 확인
5. `integrity_scan()` 실행 → 오류 없음 확인

#### (4) 기대 결과

- backup 번들 생성 성공
- restore 후 run 3건, 아티팩트 2건 복원
- integrity scan 통과

---

## E2E 테스트

---

### TC-029-01 capture to report 전체 시나리오

**시나리오 참조:** S029-01 ~ S029-08

#### (1) 비고

ML Observability 스택의 전체 워크플로를 단일 테스트로 검증한다. 모든 라이브러리가 실제 워크플로에서 통합 동작하는지 확인하며, 개별 단위 테스트에서 확인할 수 없는 라이브러리 간 연동 결함을 탐지한다.

#### (2) 사전 조건

- `contexta` 패키지 설치 완료
- 쓰기 가능한 임시 디렉터리
- 테스트 완료 시간 30초 이내 기대

#### (3) 테스트 수행 절차

1. `RuntimeSession(root=tmp_path)` + `RunScope("e2e-run")` 진입
2. `StageScope("preprocessing")` 진입 → `event("data.loaded")` 캡처
3. `OperationScope("normalize")` 진입 → `metric("mean", value=0.5, value_type="float")` 캡처
4. `with span("forward_pass"):` → 내부 연산 후 종료
5. 임시 파일 생성 후 `register_artifact("model", path=...)` 호출
6. 모든 범위 종료 (LIFO)
7. `contexta.open(root=tmp_path).get_report(run_ref)` 호출 → HTML + CSV 번들 생성

#### (4) 기대 결과

- 모든 캡처 API 호출 예외 없음
- 스토어에 EventRecord 1건, MetricRecord 1건, SpanRecord 1건 기록됨
- ArtifactManifest 반환, artifact plane에 파일 저장됨
- 보고서 번들 생성 성공, 캡처한 metric 값이 보고서에 반영됨
- 전체 수행 시간 30초 이내
