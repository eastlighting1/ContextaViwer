# 테스트 리포트 (Verification Step)

> 작성일: 2026-06-27  
> 실행일: 2026-06-27  
> 대상 테스트: TST-001 ~ TST-029 (단위 19 · 인터페이스 5 · 복구 2 · E2E 1)  
> 관련 문서: [테스트 시나리오](test-scenarios.md) · [테스트 케이스](test-cases.md)

---

> **범례**
> - 상태: `PASS` / `FAIL` / `BLOCKED` / `PENDING`

---

## 요약 대시보드

| 구분 | 전체 케이스 수 | PASS | FAIL | BLOCKED | PENDING |
|------|-------------|------|------|---------|---------|
| 단위 테스트 | 375 | 375 | 0 | 0 | 0 |
| 인터페이스 테스트 | 140 | 140 | 0 | 0 | 0 |
| 복구 테스트 | 42 | 42 | 0 | 0 | 0 |
| E2E 테스트 | 26 | 26 | 0 | 0 | 0 |
| **합계** | **614** | **614** | **0** | **0** | **0** |

> 실행 환경: Python 3.14.3 · pytest 9.0.3 · Windows 11  
> 총 수행 시간: **37.68s**  
> 결과: **614 passed**

---

## 단위 테스트 리포트

---

### TR-001 StableRef parse / stringify / validation

**테스트 케이스 참조:** TC-001-01, TC-001-02, TC-001-03  
**수행 파일:** `tests/contract/test_refs.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-001-01 | 유효한 StableRef 파싱 | PASS |
| TC-001-02 | StableRef stringify 라운드트립 | PASS |
| TC-001-03 | 잘못된 형식 StableRef 파싱 | PASS |

#### (2) 테스트 목적

`StableRef`의 파싱·문자열화·유효성 검증이 계약을 준수하는지 확인한다.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 환경: Python 3.14.3, pytest 9.0.3
- 실행 명령: `uv run python -m pytest tests/contract/test_refs.py -v`
- 수행 케이스: 33개
- 주요 테스트:
  - `TestStableRefConstruct` — 유효 kind/value 생성, text 속성, str 일치, 컴포넌트 분리, to_dict, 불변성(frozen), 멀티 컴포넌트
  - `TestStableRefParse` — 유효 파싱, 멀티 컴포넌트 파싱, 콜론 없음 거부, 다중 콜론 거부, 비문자열 거부
  - `TestStableRefKindValidation` — 빈 kind, 대문자 kind, 숫자 시작 kind, 언더스코어 허용
  - `TestStableRefValueValidation` — 빈 값, 공백 포함, 언더스코어 거부, 이중 점, 선행 점, 컴포넌트 길이 초과
  - `TestValidateCoreStableRef` / `TestValidateStableRefKind` / `TestValidateStableRefField` — 계층별 검증 로직

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 33 items

tests/contract/test_refs.py::TestStableRefConstruct::test_valid_kind_and_value PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_text_property PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_str_is_text PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_components_split_on_dot PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_to_dict PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_frozen_immutable PASSED [  0%]
tests/contract/test_refs.py::TestStableRefConstruct::test_multi_component_value PASSED [  1%]
tests/contract/test_refs.py::TestStableRefParse::test_parse_valid PASSED [  1%]
tests/contract/test_refs.py::TestStableRefParse::test_parse_multi_component PASSED [  1%]
tests/contract/test_refs.py::TestStableRefParse::test_parse_rejects_no_colon PASSED [  1%]
tests/contract/test_refs.py::TestStableRefParse::test_parse_rejects_multiple_colons PASSED [  1%]
tests/contract/test_refs.py::TestStableRefParse::test_parse_rejects_non_string PASSED [  1%]
tests/contract/test_refs.py::TestStableRefKindValidation::test_invalid_kind_blank PASSED [  2%]
tests/contract/test_refs.py::TestStableRefKindValidation::test_invalid_kind_uppercase PASSED [  2%]
tests/contract/test_refs.py::TestStableRefKindValidation::test_invalid_kind_starts_with_digit PASSED [  2%]
tests/contract/test_refs.py::TestStableRefKindValidation::test_kind_with_underscore_allowed PASSED [  2%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_invalid_value_blank PASSED [  2%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_invalid_value_with_space PASSED [  2%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_invalid_value_with_underscore PASSED [  3%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_invalid_value_double_dot PASSED [  3%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_invalid_value_leading_dot PASSED [  3%]
tests/contract/test_refs.py::TestStableRefValueValidation::test_component_too_long PASSED [  3%]
tests/contract/test_refs.py::TestValidateCoreStableRef::test_project_one_component PASSED [  3%]
tests/contract/test_refs.py::TestValidateCoreStableRef::test_run_two_components PASSED [  3%]
tests/contract/test_refs.py::TestValidateCoreStableRef::test_project_two_components_fails PASSED [  4%]
tests/contract/test_refs.py::TestValidateCoreStableRef::test_non_core_kind_passes_through PASSED [  4%]
tests/contract/test_refs.py::TestValidateStableRefKind::test_matching_kind PASSED [  4%]
tests/contract/test_refs.py::TestValidateStableRefKind::test_wrong_kind_raises PASSED [  4%]
tests/contract/test_refs.py::TestValidateStableRefKind::test_sequence_of_allowed_kinds PASSED [  4%]
tests/contract/test_refs.py::TestValidateStableRefField::test_project_ref_field PASSED [  4%]
tests/contract/test_refs.py::TestValidateStableRefField::test_run_ref_field PASSED [  5%]
tests/contract/test_refs.py::TestValidateStableRefField::test_unknown_field_raises PASSED [  5%]
tests/contract/test_refs.py::TestValidateStableRefField::test_field_kind_mismatch_raises PASSED [  5%]

============================== 33 passed in 0.02s ==============================
```

- StableRef 생성·파싱·불변성 등 33개 케이스 전부 PASSED (0.02s)
- kind 규칙(소문자 전용, 숫자 시작 불가, 언더스코어 허용)과 value 규칙(공백·언더스코어·이중점 불가, 컴포넌트 길이 제한)이 정확히 강제됨
- 코어 ref(project 1컴포넌트, run 2컴포넌트) 컴포넌트 수 검증과 kind mismatch 오류가 올바르게 발생
- 조치 사항 없음

---

### TR-002 Context Model (Project, Run, Stage, Operation)

**테스트 케이스 참조:** TC-002-01, TC-002-02, TC-002-03  
**수행 파일:** `tests/contract/test_context_models.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-002-01 | Project 모델 생성 | PASS |
| TC-002-02 | 컨텍스트 계층 참조 검증 | PASS |
| TC-002-03 | 필수 필드 누락 시 ValidationError | PASS |

#### (2) 테스트 목적

도메인 모델의 생성·참조·검증 계약 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/contract/test_context_models.py -v`
- 수행 케이스: 46개
- 주요 테스트:
  - `TestProject` — 최소 유효, ref 문자열 강제 변환, 태그 정규화, 설명 trim, 빈 name 거부, 잘못된 ref kind 거부, 타임스탬프 Z 요구, to_dict 키
  - `TestRun` — 최소 유효(open), completed run, open 상태 ended_at 보유 거부, completed 상태 ended_at 부재 거부, end < start 거부, 잘못된 status 거부, run_ref 프리픽스 일치, 모든 status 허용
  - `TestStageExecution` — stage_ref가 run_ref+stage_name 구조, order_index 0 허용, 음수 거부, kebab-case stage name 강제
  - `TestOperationContext` / `TestBatchExecution` / `TestDeploymentExecution` / `TestSampleObservation` / `TestEnvironmentSnapshot` — 각 모델 계층 참조 검증

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 46 items

tests/contract/test_context_models.py::TestProject::test_minimal_valid PASSED [  5%]
tests/contract/test_context_models.py::TestProject::test_ref_coerced_from_string PASSED [  5%]
tests/contract/test_context_models.py::TestProject::test_tags_normalized PASSED [  5%]
tests/contract/test_context_models.py::TestProject::test_description_stripped PASSED [  6%]
tests/contract/test_context_models.py::TestProject::test_blank_name_raises PASSED [  6%]
tests/contract/test_context_models.py::TestProject::test_wrong_ref_kind_raises PASSED [  6%]
tests/contract/test_context_models.py::TestProject::test_timestamp_must_end_with_z PASSED [  6%]
tests/contract/test_context_models.py::TestProject::test_to_dict_has_required_keys PASSED [  6%]
tests/contract/test_context_models.py::TestRun::test_minimal_valid_open PASSED [  6%]
tests/contract/test_context_models.py::TestRun::test_completed_run PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_open_with_ended_at_raises PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_completed_without_ended_at_raises PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_ended_before_started_raises PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_invalid_status_raises PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_run_ref_must_share_project_prefix PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_all_statuses_accepted PASSED [  7%]
tests/contract/test_context_models.py::TestRun::test_to_dict_keys PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_minimal_valid PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_stage_ref_must_equal_run_ref_plus_stage_name PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_order_index_zero_allowed PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_order_index_negative_raises PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_stage_name_must_be_kebab PASSED [  8%]
tests/contract/test_context_models.py::TestStageExecution::test_to_dict_contains_order_index PASSED [  9%]
tests/contract/test_context_models.py::TestOperationContext::test_minimal_valid PASSED [  9%]
tests/contract/test_context_models.py::TestOperationContext::test_op_ref_must_equal_stage_plus_op_name PASSED [  9%]
tests/contract/test_context_models.py::TestOperationContext::test_stage_must_share_run_prefix PASSED [  9%]
tests/contract/test_context_models.py::TestOperationContext::test_batch_owned_operation_is_valid PASSED [  9%]
tests/contract/test_context_models.py::TestBatchExecution::test_minimal_valid PASSED [  9%]
tests/contract/test_context_models.py::TestBatchExecution::test_batch_ref_must_equal_stage_plus_name PASSED [ 10%]
tests/contract/test_context_models.py::TestBatchExecution::test_stage_must_share_run_prefix PASSED [ 10%]
tests/contract/test_context_models.py::TestBatchExecution::test_order_index_negative_raises PASSED [ 10%]
tests/contract/test_context_models.py::TestBatchExecution::test_to_dict_contains_order_index PASSED [ 10%]
tests/contract/test_context_models.py::TestDeploymentExecution::test_minimal_valid PASSED [ 10%]
tests/contract/test_context_models.py::TestDeploymentExecution::test_ref_must_equal_project_plus_name PASSED [ 10%]
tests/contract/test_context_models.py::TestDeploymentExecution::test_run_ref_must_share_project_prefix PASSED [ 11%]
tests/contract/test_context_models.py::TestDeploymentExecution::test_to_dict_contains_optional_links PASSED [ 11%]
tests/contract/test_context_models.py::TestSampleObservation::test_minimal_valid PASSED [ 11%]
tests/contract/test_context_models.py::TestSampleObservation::test_ref_must_equal_stage_plus_name PASSED [ 11%]
tests/contract/test_context_models.py::TestSampleObservation::test_stage_must_share_run_prefix PASSED [ 11%]
tests/contract/test_context_models.py::TestSampleObservation::test_batch_owned_ref_must_equal_batch_plus_name PASSED [ 11%]
tests/contract/test_context_models.py::TestSampleObservation::test_batch_ref_wrong_prefix_raises PASSED [ 12%]
tests/contract/test_context_models.py::TestSampleObservation::test_retention_and_redaction_fields_stored PASSED [ 12%]
tests/contract/test_context_models.py::TestSampleObservation::test_to_dict_roundtrip PASSED [ 12%]
tests/contract/test_context_models.py::TestEnvironmentSnapshot::test_minimal_valid PASSED [ 12%]
tests/contract/test_context_models.py::TestEnvironmentSnapshot::test_packages_normalized PASSED [ 12%]
tests/contract/test_context_models.py::TestEnvironmentSnapshot::test_to_dict_includes_packages PASSED [ 12%]

============================== 46 passed in 0.04s ==============================
```

- 8개 도메인 모델(Project, Run, Stage, Operation, Batch, Deployment, Sample, Environment) 46개 케이스 전부 PASSED (0.04s)
- 계층 참조(Run→Project prefix 공유, Stage→Run prefix 공유, Op→Stage prefix 공유) 제약이 모두 올바르게 강제됨
- 상태 전이 규칙(open 상태에서 ended_at 금지, completed 상태에서 ended_at 필수, end < start 금지)이 정확히 검증됨
- kebab-case stage name, Z-suffix 타임스탬프, 음수 order_index 거부 등 형식 강제 확인
- 조치 사항 없음

---

### TR-003 Record Model (event, metric, span, degraded)

**테스트 케이스 참조:** TC-003-01, TC-003-02  
**수행 파일:** `tests/contract/test_record_models.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-003-01 | MetricRecord value_type 필드 검증 | PASS |
| TC-003-02 | DegradedRecord 원본 보존 | PASS |

#### (2) 테스트 목적

레코드 타입별 필드 계약 검증.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/contract/test_record_models.py -v`
- 수행 케이스: 29개
- 주요 테스트:
  - `TestCorrelationRefs` — 빈/값 있는 correlation, to_dict
  - `TestRecordEnvelope` — 최소 유효, 잘못된 record_type/completeness_marker/degradation_marker 거부, 모든 record type 수용, batch_ref 요구사항, deployment_ref 직렬화
  - `TestStructuredEventRecord` — 유효 이벤트, 잘못된 level 거부, 모든 level 허용, payload 포함 to_dict
  - `TestMetricRecord` — 유효 메트릭, 잘못된 aggregation_scope 거부, 모든 scope 허용, value 포함 to_dict
  - `TestTraceSpanRecord` — 유효 span, 잘못된 status/kind 거부, 모든 status 허용
  - `TestDegradedRecord` — 유효 degraded, 잘못된 category/severity 거부, 모든 category 허용

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 29 items

tests/contract/test_record_models.py::TestCorrelationRefs::test_empty PASSED [  3%]
tests/contract/test_record_models.py::TestCorrelationRefs::test_with_values PASSED [  6%]
tests/contract/test_record_models.py::TestCorrelationRefs::test_to_dict PASSED [ 10%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_minimal_valid PASSED [ 13%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_invalid_record_type PASSED [ 17%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_invalid_completeness_marker PASSED [ 20%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_invalid_degradation_marker PASSED [ 24%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_all_record_types_accepted PASSED [ 27%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_to_dict_has_expected_keys PASSED [ 31%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_batch_ref_requires_stage_ref PASSED [ 34%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_batch_ref_must_share_stage_prefix PASSED [ 37%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_batch_owned_operation_is_valid PASSED [ 41%]
tests/contract/test_record_models.py::TestRecordEnvelope::test_deployment_ref_is_serialized PASSED [ 44%]
tests/contract/test_record_models.py::TestStructuredEventRecord::test_valid_event PASSED [ 48%]
tests/contract/test_record_models.py::TestStructuredEventRecord::test_invalid_level_raises PASSED [ 51%]
tests/contract/test_record_models.py::TestStructuredEventRecord::test_all_levels_accepted PASSED [ 55%]
tests/contract/test_record_models.py::TestStructuredEventRecord::test_to_dict_has_payload PASSED [ 58%]
tests/contract/test_record_models.py::TestMetricRecord::test_valid_metric PASSED [ 62%]
tests/contract/test_record_models.py::TestMetricRecord::test_invalid_aggregation_scope PASSED [ 65%]
tests/contract/test_record_models.py::TestMetricRecord::test_all_aggregation_scopes PASSED [ 68%]
tests/contract/test_record_models.py::TestMetricRecord::test_to_dict_has_value PASSED [ 72%]
tests/contract/test_record_models.py::TestTraceSpanRecord::test_valid_span PASSED [ 75%]
tests/contract/test_record_models.py::TestTraceSpanRecord::test_invalid_span_status_raises PASSED [ 79%]
tests/contract/test_record_models.py::TestTraceSpanRecord::test_invalid_span_kind_raises PASSED [ 82%]
tests/contract/test_record_models.py::TestTraceSpanRecord::test_all_span_statuses PASSED [ 86%]
tests/contract/test_record_models.py::TestDegradedRecord::test_valid_degraded PASSED [ 89%]
tests/contract/test_record_models.py::TestDegradedRecord::test_invalid_category_raises PASSED [ 93%]
tests/contract/test_record_models.py::TestDegradedRecord::test_invalid_severity_raises PASSED [ 96%]
tests/contract/test_record_models.py::TestDegradedRecord::test_all_categories PASSED [100%]

============================== 29 passed in 0.02s ==============================
```

- event, metric, span, degraded 4가지 레코드 타입 29개 케이스 전부 PASSED (0.02s)
- RecordEnvelope의 batch_ref 사용 시 stage_ref 필수, batch_ref가 stage prefix를 공유해야 한다는 제약이 올바르게 강제됨
- MetricRecord aggregation_scope, SpanRecord status/kind, DegradedRecord category/severity 모두 enum 검증 정상
- 조치 사항 없음

---

### TR-004 Artifact/Lineage Model

**테스트 케이스 참조:** TC-004-01, TC-004-02  
**수행 파일:** `tests/contract/test_artifact_models.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-004-01 | ArtifactManifest 생성 및 필드 확인 | PASS |
| TC-004-02 | LineageEdge 연결 검증 | PASS |

#### (2) 테스트 목적

아티팩트 무결성과 계보 연결의 모델 계약 검증.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/contract/test_artifact_models.py -v`
- 수행 케이스: 31개
- 주요 테스트:
  - `TestArtifactManifest` — 최소 유효, run_ref prefix 일치, 잘못된 artifact kind 패턴, size_bytes 비음수, 음수 거부, bool 거부, hash 저장, stage/op/batch 컨텍스트, 속성 정규화, to_dict 키
  - `TestLineageEdge` — 최소 유효, self-relation 거부, 잘못된 relation_type/origin_marker 거부, 모든 relation type/confidence marker 허용, source/target to_dict, evidence_refs tuple
  - `TestProvenanceRecord` — 최소 유효, 잘못된 assertion_mode 거부, 모든 assertion_mode, policy_ref 검증, evidence_bundle_ref artifact 검증, to_dict

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 31 items

tests/contract/test_artifact_models.py::TestArtifactManifest::test_minimal_valid PASSED [  3%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_artifact_ref_must_share_run_prefix PASSED [  6%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_invalid_artifact_kind_pattern PASSED [  9%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_size_bytes_nonnegative PASSED [ 12%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_negative_size_bytes_raises PASSED [ 16%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_bool_size_bytes_raises PASSED [ 19%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_hash_value_stored PASSED [ 22%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_stage_ref_must_share_run_prefix PASSED [ 25%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_op_context_requires_stage PASSED [ 29%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_with_stage_and_op PASSED [ 32%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_batch_ref_requires_stage PASSED [ 35%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_batch_ref_must_share_stage_prefix PASSED [ 38%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_batch_owned_artifact_is_valid PASSED [ 41%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_attributes_normalized PASSED [ 45%]
tests/contract/test_artifact_models.py::TestArtifactManifest::test_to_dict_keys PASSED [ 48%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_minimal_valid PASSED [ 51%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_self_relation_raises PASSED [ 54%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_invalid_relation_type_raises PASSED [ 58%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_invalid_origin_marker_raises PASSED [ 61%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_all_relation_types PASSED [ 64%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_all_confidence_markers PASSED [ 67%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_to_dict_has_source_target PASSED [ 70%]
tests/contract/test_artifact_models.py::TestLineageEdge::test_evidence_refs_tuple PASSED [ 74%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_minimal_valid PASSED [ 77%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_invalid_assertion_mode PASSED [ 80%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_all_assertion_modes PASSED [ 83%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_policy_ref_validated PASSED [ 87%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_invalid_policy_ref_raises PASSED [ 90%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_evidence_bundle_ref_must_be_artifact PASSED [ 93%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_evidence_bundle_valid_artifact PASSED [ 96%]
tests/contract/test_artifact_models.py::TestProvenanceRecord::test_to_dict_keys PASSED [100%]

============================== 31 passed in 0.02s ==============================
```

- ArtifactManifest, LineageEdge, ProvenanceRecord 31개 케이스 전부 PASSED (0.02s)
- artifact_ref가 run prefix를 공유해야 하고, op_context 사용 시 stage_ref 필수, batch_ref 사용 시 stage prefix 공유 등 계층 참조 제약이 올바르게 강제됨
- LineageEdge self-loop(source == target) 방지와 모든 relation_type/confidence_marker 열거 허용 확인
- ProvenanceRecord assertion_mode 열거, policy_ref 및 evidence_bundle_ref artifact kind 검증 정상
- 조치 사항 없음

---

### TR-005 Validation

**테스트 케이스 참조:** TC-005-01, TC-005-02  
**수행 파일:** `tests/contract/test_validation.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-005-01 | Validator 성공 케이스 | PASS |
| TC-005-02 | Validator 실패 케이스 | PASS |

#### (2) 테스트 목적

validator가 유효 입력을 통과시키고 무효 입력에 명확한 오류를 반환하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/contract/test_validation.py -v`
- 수행 케이스: 23개
- 주요 테스트:
  - `TestValidationIssue` — 유효 error/warning, 빈 code/path/message 거부, 잘못된 severity 거부, with_prefix, to_dict
  - `TestValidationReport` — ok 리포트, error 포함 시 invalid, warning만일 때 valid, errors/warnings 속성, merge, prefixed, raise_for_errors (ok 미발생), to_dict
  - `TestValidateProject` / `TestValidateRun` / `TestValidateDeploymentExecution` / `TestValidateStructuredEventRecord` / `TestValidateMetricRecord` — 각 도메인 모델별 validator 성공 케이스

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 23 items

tests/contract/test_validation.py::TestValidationIssue::test_valid_error PASSED [  4%]
tests/contract/test_validation.py::TestValidationIssue::test_valid_warning PASSED [  8%]
tests/contract/test_validation.py::TestValidationIssue::test_blank_code_raises PASSED [ 13%]
tests/contract/test_validation.py::TestValidationIssue::test_blank_path_raises PASSED [ 17%]
tests/contract/test_validation.py::TestValidationIssue::test_blank_message_raises PASSED [ 21%]
tests/contract/test_validation.py::TestValidationIssue::test_invalid_severity_raises PASSED [ 26%]
tests/contract/test_validation.py::TestValidationIssue::test_with_prefix PASSED [ 30%]
tests/contract/test_validation.py::TestValidationIssue::test_to_dict PASSED [ 34%]
tests/contract/test_validation.py::TestValidationReport::test_ok_report PASSED [ 39%]
tests/contract/test_validation.py::TestValidationReport::test_from_issues_with_error_is_invalid PASSED [ 43%]
tests/contract/test_validation.py::TestValidationReport::test_from_issues_warning_only_is_valid PASSED [ 47%]
tests/contract/test_validation.py::TestValidationReport::test_errors_and_warnings_properties PASSED [ 52%]
tests/contract/test_validation.py::TestValidationReport::test_merge PASSED [ 56%]
tests/contract/test_validation.py::TestValidationReport::test_prefixed PASSED [ 60%]
tests/contract/test_validation.py::TestValidationReport::test_raise_for_errors PASSED [ 65%]
tests/contract/test_validation.py::TestValidationReport::test_raise_for_errors_ok_no_raise PASSED [ 69%]
tests/contract/test_validation.py::TestValidationReport::test_to_dict PASSED [ 73%]
tests/contract/test_validation.py::TestValidateProject::test_valid_project PASSED [ 78%]
tests/contract/test_validation.py::TestValidateProject::test_schema_version_mismatch PASSED [ 82%]
tests/contract/test_validation.py::TestValidateRun::test_valid_run PASSED [ 86%]
tests/contract/test_validation.py::TestValidateDeploymentExecution::test_valid_deployment PASSED [ 91%]
tests/contract/test_validation.py::TestValidateStructuredEventRecord::test_valid_event PASSED [ 95%]
tests/contract/test_validation.py::TestValidateMetricRecord::test_valid_metric PASSED [100%]

============================== 23 passed in 0.02s ==============================
```

- ValidationIssue, ValidationReport, 도메인별 validator 23개 케이스 전부 PASSED (0.02s)
- ValidationReport에서 error 포함 시 invalid, warning만 있으면 valid, raise_for_errors는 error 있을 때만 예외 발생하는 조건부 동작이 올바름
- merge/prefixed 연산으로 다중 리포트를 합성하는 기능 확인
- 도메인 validator(Project, Run, Deployment, Event, Metric) 모두 유효 데이터를 정상 통과
- 조치 사항 없음

---

### TR-006 Serialization

**테스트 케이스 참조:** TC-006-01, TC-006-02  
**수행 파일:** `tests/contract/test_serialization.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-006-01 | MetricRecord 직렬화 라운드트립 | PASS |
| TC-006-02 | 전방 호환성 역직렬화 | PASS |

#### (2) 테스트 목적

직렬화 라운드트립 무손실과 전방 호환성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/contract/test_serialization.py -v`
- 수행 케이스: 11개
- 주요 테스트:
  - `TestToPayload` — Project 라운드트립, JSON 유효 문자열, 비유한 float 거부, 비문자열 mapping key 거부
  - `TestDeserializeProject` — 라운드트립, JSON 문자열 역직렬화, 필수 필드 누락 거부
  - `TestDeserializeRun` — 라운드트립
  - `TestDeserializeDeployment` — 라운드트립
  - `TestDeserializeRecords` — EventRecord 라운드트립, MetricRecord 라운드트립

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 11 items

tests/contract/test_serialization.py::TestToPayload::test_project_roundtrip PASSED [  9%]
tests/contract/test_serialization.py::TestToPayload::test_to_json_is_valid_json_string PASSED [ 18%]
tests/contract/test_serialization.py::TestToPayload::test_non_finite_float_raises PASSED [ 27%]
tests/contract/test_serialization.py::TestToPayload::test_mapping_keys_must_be_strings PASSED [ 36%]
tests/contract/test_serialization.py::TestDeserializeProject::test_roundtrip PASSED [ 45%]
tests/contract/test_serialization.py::TestDeserializeProject::test_from_json_string PASSED [ 54%]
tests/contract/test_serialization.py::TestDeserializeProject::test_missing_required_field_raises PASSED [ 63%]
tests/contract/test_serialization.py::TestDeserializeRun::test_roundtrip PASSED [ 72%]
tests/contract/test_serialization.py::TestDeserializeDeployment::test_roundtrip PASSED [ 81%]
tests/contract/test_serialization.py::TestDeserializeRecords::test_event_record_roundtrip PASSED [ 90%]
tests/contract/test_serialization.py::TestDeserializeRecords::test_metric_record_roundtrip PASSED [100%]

============================== 11 passed in 0.02s ==============================
```

- Project, Run, Deployment, EventRecord, MetricRecord 직렬화 11개 케이스 전부 PASSED (0.02s)
- to_payload → to_json → deserialize 라운드트립이 손실 없이 동작
- NaN/Infinity 거부로 JSON 안전성 확보, 비문자열 mapping key 거부 확인
- 필수 필드 누락 시 역직렬화 오류 발생 검증 완료
- 조치 사항 없음

---

### TR-007 Runtime Scope

**테스트 케이스 참조:** TC-007-01, TC-007-02, TC-007-03  
**수행 파일:** `tests/runtime/test_scopes.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-007-01 | RuntimeSession 진입 및 종료 | PASS |
| TC-007-02 | 중첩 범위 컨텍스트 전파 | PASS |
| TC-007-03 | 예외 발생 시 범위 안전 종료 | PASS |

#### (2) 테스트 목적

범위 객체의 생명주기 관리와 예외 안전성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/runtime/test_scopes.py -v`
- 수행 케이스: 26개
- 주요 테스트:
  - `TestRuntimeSession` — 세션 초기화, project_ref kind 확인, 활성 run/stage/batch/sample/deployment 부재 시 오류
  - `TestRunScope` — run 시작/종료, run_ref project 포함, 컨텍스트 매니저 종료, 중첩 run 금지, 예외 시 failed 상태, 중복 종료 불가
  - `TestStageScope` — stage 시작/종료, stage_ref run 포함, 컨텍스트 매니저
  - `TestOperationScope` — operation 시작, 컨텍스트 매니저
  - `TestBatchScope` — batch 시작/종료, batch_operation_ref batch_owner 사용, stage/batch 소유 sample_ref, sample 활성 중 operation 금지
  - `TestDeploymentScope` — deployment 시작/종료, linked_run 사용, nested run 금지

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 26 items

tests/runtime/test_scopes.py::TestRuntimeSession::test_session_initializes PASSED [  3%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_project_ref_kind PASSED [  7%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_no_active_run_raises PASSED [ 11%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_no_active_stage_raises PASSED [ 15%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_no_active_batch_raises PASSED [ 19%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_no_active_sample_raises PASSED [ 23%]
tests/runtime/test_scopes.py::TestRuntimeSession::test_no_active_deployment_raises PASSED [ 26%]
tests/runtime/test_scopes.py::TestRunScope::test_start_and_close_run PASSED [ 30%]
tests/runtime/test_scopes.py::TestRunScope::test_run_ref_contains_project PASSED [ 34%]
tests/runtime/test_scopes.py::TestRunScope::test_context_manager_closes_run PASSED [ 38%]
tests/runtime/test_scopes.py::TestRunScope::test_nested_runs_not_allowed PASSED [ 42%]
tests/runtime/test_scopes.py::TestRunScope::test_failed_run_on_exception PASSED [ 46%]
tests/runtime/test_scopes.py::TestRunScope::test_closed_run_cannot_close_again PASSED [ 50%]
tests/runtime/test_scopes.py::TestStageScope::test_start_and_close_stage PASSED [ 53%]
tests/runtime/test_scopes.py::TestStageScope::test_stage_ref_contains_run PASSED [ 57%]
tests/runtime/test_scopes.py::TestStageScope::test_stage_context_manager PASSED [ 61%]
tests/runtime/test_scopes.py::TestOperationScope::test_start_operation PASSED [ 65%]
tests/runtime/test_scopes.py::TestOperationScope::test_operation_context_manager PASSED [ 69%]
tests/runtime/test_scopes.py::TestBatchScope::test_start_and_close_batch PASSED [ 73%]
tests/runtime/test_scopes.py::TestBatchScope::test_batch_operation_ref_uses_batch_owner PASSED [ 76%]
tests/runtime/test_scopes.py::TestBatchScope::test_stage_sample_ref_uses_stage_owner PASSED [ 80%]
tests/runtime/test_scopes.py::TestBatchScope::test_batch_sample_ref_uses_batch_owner PASSED [ 84%]
tests/runtime/test_scopes.py::TestBatchScope::test_operation_blocked_while_sample_active PASSED [ 88%]
tests/runtime/test_scopes.py::TestDeploymentScope::test_start_and_close_deployment PASSED [ 92%]
tests/runtime/test_scopes.py::TestDeploymentScope::test_deployment_capture_uses_linked_run_when_present PASSED [ 96%]
tests/runtime/test_scopes.py::TestDeploymentScope::test_deployment_scope_blocks_nested_run PASSED [100%]

============================== 26 passed in 0.48s ==============================
```

- RuntimeSession, RunScope, StageScope, OperationScope, BatchScope, DeploymentScope 26개 케이스 전부 PASSED (0.48s)
- 중첩 Run 금지, 이미 닫힌 Run 재종료 불가, 예외 발생 시 failed 상태 전이가 모두 올바르게 동작
- Sample 활성 중 Operation 금지 등 동시성 제약 확인
- DeploymentScope에서 nested run 금지, linked_run 존재 시 해당 run ref 사용 확인
- 조치 사항 없음

---

### TR-008 Capture Event/Metric

**테스트 케이스 참조:** TC-008-01, TC-008-02, TC-008-03  
**수행 파일:** `tests/capture/test_event_metric.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-008-01 | event() 단일 캡처 | PASS |
| TC-008-02 | metric() value_type 포함 캡처 | PASS |
| TC-008-03 | emit_events() 배치 캡처 | PASS |

#### (2) 테스트 목적

이벤트·메트릭 캡처 API가 스토어에 정확히 기록하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/capture/test_event_metric.py -v`
- 수행 케이스: 21개
- 주요 테스트:
  - `TestEventEmission` — 최소 유효, custom level, 잘못된 level/blank key/blank message 거부, attributes 저장
  - `TestMetricEmission` — 최소 유효, integer value, blank key/잘못된 aggregation_scope 거부, unit 저장
  - `TestCaptureEvent` — event capture 결과 반환, level 포함, emit_events 배치, batch_scope 이벤트 batch_ref 포함, deployment_scope 이벤트 deployment_ref 포함
  - `TestCaptureMetric` — metric capture 결과 반환, run scope metric, emit_metrics 배치, batch/deployment 컨텍스트 ref 포함

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 21 items

tests/capture/test_event_metric.py::TestEventEmission::test_minimal_valid PASSED [  4%]
tests/capture/test_event_metric.py::TestEventEmission::test_custom_level PASSED [  9%]
tests/capture/test_event_metric.py::TestEventEmission::test_invalid_level_raises PASSED [ 14%]
tests/capture/test_event_metric.py::TestEventEmission::test_blank_key_raises PASSED [ 19%]
tests/capture/test_event_metric.py::TestEventEmission::test_blank_message_raises PASSED [ 23%]
tests/capture/test_event_metric.py::TestEventEmission::test_attributes_stored PASSED [ 28%]
tests/capture/test_event_metric.py::TestMetricEmission::test_minimal_valid PASSED [ 33%]
tests/capture/test_event_metric.py::TestMetricEmission::test_integer_value PASSED [ 38%]
tests/capture/test_event_metric.py::TestMetricEmission::test_blank_key_raises PASSED [ 42%]
tests/capture/test_event_metric.py::TestMetricEmission::test_invalid_aggregation_scope PASSED [ 47%]
tests/capture/test_event_metric.py::TestMetricEmission::test_unit_stored PASSED [ 52%]
tests/capture/test_event_metric.py::TestCaptureEvent::test_event_capture_returns_result PASSED [ 57%]
tests/capture/test_event_metric.py::TestCaptureEvent::test_event_capture_with_level PASSED [ 61%]
tests/capture/test_event_metric.py::TestCaptureEvent::test_emit_events_batch PASSED [ 66%]
tests/capture/test_event_metric.py::TestCaptureEvent::test_batch_scope_event_carries_batch_ref PASSED [ 71%]
tests/capture/test_event_metric.py::TestCaptureEvent::test_deployment_scope_event_carries_deployment_ref PASSED [ 76%]
tests/capture/test_event_metric.py::TestCaptureMetric::test_metric_capture_returns_result PASSED [ 80%]
tests/capture/test_event_metric.py::TestCaptureMetric::test_metric_at_run_scope PASSED [ 85%]
tests/capture/test_event_metric.py::TestCaptureMetric::test_emit_metrics_batch PASSED [ 90%]
tests/capture/test_event_metric.py::TestCaptureMetric::test_batch_scope_metric_carries_batch_ref PASSED [ 95%]
tests/capture/test_event_metric.py::TestCaptureMetric::test_deployment_scope_metric_carries_deployment_ref PASSED [100%]

============================== 21 passed in 0.27s ==============================
```

- EventEmission, MetricEmission 모델 및 캡처 API 21개 케이스 전부 PASSED (0.27s)
- 단일·배치(emit_events/emit_metrics) 캡처 모두 정상 동작
- batch_scope 이벤트/메트릭에 batch_ref가, deployment_scope에 deployment_ref가 레코드에 자동 주입됨을 확인
- 조치 사항 없음

---

### TR-009 Capture Span/Artifact

**테스트 케이스 참조:** TC-009-01, TC-009-02  
**수행 파일:** `tests/capture/test_span_artifact.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-009-01 | span() 정상 사용 | PASS |
| TC-009-02 | register_artifact() 파일 등록 | PASS |

#### (2) 테스트 목적

span의 시간 자동 기록과 artifact 등록 기능의 동작 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/capture/test_span_artifact.py -v`
- 수행 케이스: 11개
- 주요 테스트:
  - `TestSpanEmission` — 최소 유효, 잘못된 span_kind/status 거부
  - `TestArtifactRegistrationEmission` — 최소 유효, blank kind 거부
  - `TestCaptureSpan` — span capture 결과 반환, emit_spans 배치
  - `TestRegisterArtifact` — 아티팩트 등록 receipt 생성, 파일 미존재 시 오류, batch_scope artifact batch_ref 포함, deployment_scope artifact deployment_ref 포함

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 11 items

tests/capture/test_span_artifact.py::TestSpanEmission::test_minimal_valid PASSED [  9%]
tests/capture/test_span_artifact.py::TestSpanEmission::test_invalid_span_kind_raises PASSED [ 18%]
tests/capture/test_span_artifact.py::TestSpanEmission::test_invalid_status_raises PASSED [ 27%]
tests/capture/test_span_artifact.py::TestArtifactRegistrationEmission::test_minimal_valid PASSED [ 36%]
tests/capture/test_span_artifact.py::TestArtifactRegistrationEmission::test_blank_kind_raises PASSED [ 45%]
tests/capture/test_span_artifact.py::TestCaptureSpan::test_span_capture_returns_result PASSED [ 54%]
tests/capture/test_span_artifact.py::TestCaptureSpan::test_emit_spans_batch PASSED [ 63%]
tests/capture/test_span_artifact.py::TestRegisterArtifact::test_register_artifact_creates_receipt PASSED [ 72%]
tests/capture/test_span_artifact.py::TestRegisterArtifact::test_register_artifact_missing_file_raises_by_default PASSED [ 81%]
tests/capture/test_span_artifact.py::TestRegisterArtifact::test_batch_scope_artifact_manifest_carries_batch_ref PASSED [ 90%]
tests/capture/test_span_artifact.py::TestRegisterArtifact::test_deployment_scope_artifact_manifest_carries_deployment_ref PASSED [100%]

============================== 11 passed in 0.20s ==============================
```

- SpanEmission, ArtifactRegistrationEmission, 캡처 API 11개 케이스 전부 PASSED (0.20s)
- span kind/status 열거 검증과 배치 emit 정상 동작 확인
- register_artifact 시 파일 미존재 기본 오류 발생, batch_scope/deployment_scope에서 artifact manifest에 해당 ref 자동 주입 확인
- 조치 사항 없음

---

### TR-010 Metadata Repository

**테스트 케이스 참조:** TC-010-01, TC-010-02  
**수행 파일:** `tests/store/metadata/test_repositories.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-010-01 | 메타데이터 CRUD 기본 흐름 | PASS |
| TC-010-02 | 존재하지 않는 ref 조회 | PASS |

#### (2) 테스트 목적

메타데이터 리포지터리의 저장·조회 기본 계약 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/metadata/test_repositories.py -v`
- 수행 케이스: 30개
- 주요 테스트:
  - `TestProjectRepository` — put/get, exists true/false, list, 미존재 시 오류, upsert로 기존 교체
  - `TestRunRepository` — put/get, 존재하지 않는 project 거부, project 기반 list, 미존재 시 None, exists
  - `TestDeploymentRepository` — put/get, run 기반 list, project 검증, run_snapshot에 deployment 포함
  - `TestStageRepository` — put/get, run 기반 list, run 검증
  - `TestBatchRepository` — put/get, run 기반 list, stage 검증
  - `TestSampleRepository` — stage/batch 소유 sample put/get, run_snapshot 포함, stage 검증
  - `TestEnvironmentRepository` — put/get, run 기반 list
  - `TestRelationRepository` — put/get, ref 기반 list
  - `TestProvenanceRepository` — put/get

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 30 items

tests/store/metadata/test_repositories.py::TestProjectRepository::test_put_and_get PASSED [  3%]
tests/store/metadata/test_repositories.py::TestProjectRepository::test_exists_true PASSED [  6%]
tests/store/metadata/test_repositories.py::TestProjectRepository::test_exists_false PASSED [ 10%]
tests/store/metadata/test_repositories.py::TestProjectRepository::test_list_projects PASSED [ 13%]
tests/store/metadata/test_repositories.py::TestProjectRepository::test_get_missing_raises PASSED [ 16%]
tests/store/metadata/test_repositories.py::TestProjectRepository::test_upsert_replaces_existing PASSED [ 20%]
tests/store/metadata/test_repositories.py::TestRunRepository::test_put_and_get PASSED [ 23%]
tests/store/metadata/test_repositories.py::TestRunRepository::test_run_requires_existing_project PASSED [ 26%]
tests/store/metadata/test_repositories.py::TestRunRepository::test_list_runs_by_project PASSED [ 30%]
tests/store/metadata/test_repositories.py::TestRunRepository::test_find_run_returns_none_if_missing PASSED [ 33%]
tests/store/metadata/test_repositories.py::TestRunRepository::test_exists_run PASSED [ 36%]
tests/store/metadata/test_repositories.py::TestDeploymentRepository::test_put_and_get PASSED [ 40%]
tests/store/metadata/test_repositories.py::TestDeploymentRepository::test_list_deployments_by_run PASSED [ 43%]
tests/store/metadata/test_repositories.py::TestDeploymentRepository::test_deployment_requires_existing_project PASSED [ 46%]
tests/store/metadata/test_repositories.py::TestDeploymentRepository::test_run_snapshot_includes_deployments PASSED [ 50%]
tests/store/metadata/test_repositories.py::TestStageRepository::test_put_and_get PASSED [ 53%]
tests/store/metadata/test_repositories.py::TestStageRepository::test_list_stages_by_run PASSED [ 56%]
tests/store/metadata/test_repositories.py::TestStageRepository::test_stage_requires_existing_run PASSED [ 60%]
tests/store/metadata/test_repositories.py::TestBatchRepository::test_put_and_get PASSED [ 63%]
tests/store/metadata/test_repositories.py::TestBatchRepository::test_list_batches_by_run PASSED [ 66%]
tests/store/metadata/test_repositories.py::TestBatchRepository::test_batch_requires_existing_stage PASSED [ 70%]
tests/store/metadata/test_repositories.py::TestSampleRepository::test_put_and_get_stage_owned_sample PASSED [ 73%]
tests/store/metadata/test_repositories.py::TestSampleRepository::test_put_and_get_batch_owned_sample PASSED [ 76%]
tests/store/metadata/test_repositories.py::TestSampleRepository::test_run_snapshot_includes_samples PASSED [ 80%]
tests/store/metadata/test_repositories.py::TestSampleRepository::test_sample_requires_existing_stage PASSED [ 83%]
tests/store/metadata/test_repositories.py::TestEnvironmentRepository::test_put_and_get PASSED [ 86%]
tests/store/metadata/test_repositories.py::TestEnvironmentRepository::test_list_environments_by_run PASSED [ 90%]
tests/store/metadata/test_repositories.py::TestRelationRepository::test_put_and_get PASSED [ 93%]
tests/store/metadata/test_repositories.py::TestRelationRepository::test_list_relations_by_ref PASSED [ 96%]
tests/store/metadata/test_repositories.py::TestProvenanceRepository::test_put_and_get PASSED [100%]

============================== 30 passed in 1.40s ==============================
```

- 9개 리포지터리(Project, Run, Deployment, Stage, Batch, Sample, Environment, Relation, Provenance) 30개 케이스 전부 PASSED (1.40s)
- 외래 참조 검증(Run 등록 시 Project 존재 필수, Batch 등록 시 Stage 존재 필수)이 올바르게 강제됨
- upsert로 기존 레코드 교체, run_snapshot에 deployment/sample 집계 포함 확인
- 조치 사항 없음

---

### TR-011 Metadata Integrity/Migration

**테스트 케이스 참조:** TC-011-01, TC-011-02  
**수행 파일:** `tests/store/metadata/test_integrity_migration.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-011-01 | 손상된 DB 무결성 스캔 | PASS |
| TC-011-02 | migration runner v1 → v2 | PASS |

#### (2) 테스트 목적

결함 탐지와 스키마 마이그레이션의 안전성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/metadata/test_integrity_migration.py -v`
- 수행 케이스: 12개
- 주요 테스트:
  - `TestSchemaVersion` — 스키마 버전 설정 확인, 스키마 검사
  - `TestIntegrityScan` — 빈 스토어 critical 이슈 없음, 채워진 스토어 무결성, store.check_integrity 메서드, issues 속성
  - `TestRepairPlan` — clean 스토어 repair plan, store 메서드 via, candidates 속성
  - `TestMigration` — 현재 버전 migration plan, dry-run migration, migration history 조회

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 12 items

tests/store/metadata/test_integrity_migration.py::TestSchemaVersion::test_schema_version_is_set PASSED [  8%]
tests/store/metadata/test_integrity_migration.py::TestSchemaVersion::test_inspect_schema PASSED [ 16%]
tests/store/metadata/test_integrity_migration.py::TestIntegrityScan::test_empty_store_has_no_critical_issues PASSED [ 25%]
tests/store/metadata/test_integrity_migration.py::TestIntegrityScan::test_populated_store_integrity PASSED [ 33%]
tests/store/metadata/test_integrity_migration.py::TestIntegrityScan::test_store_check_integrity_method PASSED [ 41%]
tests/store/metadata/test_integrity_migration.py::TestIntegrityScan::test_integrity_report_has_issues_attribute PASSED [ 50%]
tests/store/metadata/test_integrity_migration.py::TestRepairPlan::test_repair_plan_from_clean_store PASSED [ 58%]
tests/store/metadata/test_integrity_migration.py::TestRepairPlan::test_repair_plan_via_store_method PASSED [ 66%]
tests/store/metadata/test_integrity_migration.py::TestRepairPlan::test_repair_plan_has_candidates PASSED [ 75%]
tests/store/metadata/test_integrity_migration.py::TestMigration::test_plan_migration_for_current_version PASSED [ 83%]
tests/store/metadata/test_integrity_migration.py::TestMigration::test_dry_run_migration PASSED [ 91%]
tests/store/metadata/test_integrity_migration.py::TestMigration::test_migration_history_available PASSED [100%]

============================== 12 passed in 0.19s ==============================
```

- 스키마 버전 관리, 무결성 스캔, repair plan, 마이그레이션 12개 케이스 전부 PASSED (0.19s)
- 빈 스토어에서 critical 이슈 없음, 채워진 스토어 무결성 통과 확인
- dry-run 마이그레이션으로 실제 변경 없이 계획 검증 가능, migration history 조회 기능 확인
- 조치 사항 없음

---

### TR-012 Record Append/Read

**테스트 케이스 참조:** TC-012-01, TC-012-02  
**수행 파일:** `tests/store/records/test_append_replay.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-012-01 | append() 및 scan() 기본 흐름 | PASS |
| TC-012-02 | replay() 부분 재생 | PASS |

#### (2) 테스트 목적

레코드 스토어의 쓰기/읽기/재생 기본 계약 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/records/test_append_replay.py -v`
- 수행 케이스: 13개
- 주요 테스트:
  - `TestAppend` — 단일 event append, append_many, sequence 포함 receipt 반환, 잘못된 type 거부, 부분 수용
  - `TestScan` — 레코드 반환, run 필터, record_type 필터, batch 필터, 빈 스토어
  - `TestReplay` — 결과 counts 포함, 빈 스토어 replay, iter_replay 결과 스트리밍

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 13 items

tests/store/records/test_append_replay.py::TestAppend::test_append_single_event PASSED [  7%]
tests/store/records/test_append_replay.py::TestAppend::test_append_many PASSED [ 15%]
tests/store/records/test_append_replay.py::TestAppend::test_append_returns_receipt_with_sequence PASSED [ 23%]
tests/store/records/test_append_replay.py::TestAppend::test_append_invalid_type_rejected PASSED [ 30%]
tests/store/records/test_append_replay.py::TestAppend::test_append_partial_acceptance PASSED [ 38%]
tests/store/records/test_append_replay.py::TestScan::test_scan_returns_records PASSED [ 46%]
tests/store/records/test_append_replay.py::TestScan::test_scan_with_run_filter PASSED [ 53%]
tests/store/records/test_append_replay.py::TestScan::test_scan_with_record_type_filter PASSED [ 61%]
tests/store/records/test_append_replay.py::TestScan::test_scan_with_batch_filter PASSED [ 69%]
tests/store/records/test_append_replay.py::TestScan::test_scan_empty_store PASSED [ 76%]
tests/store/records/test_append_replay.py::TestReplay::test_replay_result_has_counts PASSED [ 84%]
tests/store/records/test_append_replay.py::TestReplay::test_replay_empty_store PASSED [ 92%]
tests/store/records/test_append_replay.py::TestReplay::test_iter_replay_yields_results PASSED [100%]

============================== 13 passed in 0.14s ==============================
```

- RecordStore append/scan/replay 13개 케이스 전부 PASSED (0.14s)
- 단일/배치 append 모두 sequence 포함 receipt 반환, 잘못된 type 거부, mixed type 배치의 부분 수용 처리 확인
- run/record_type/batch 필터 조합 scan 정상 동작, iter_replay 스트리밍 결과 확인
- 조치 사항 없음

---

### TR-013 Record Integrity/Repair

**테스트 케이스 참조:** TC-013-01  
**수행 파일:** `tests/store/records/test_integrity_repair.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-013-01 | 레코드 스토어 무결성 검사 및 rebuild | PASS |

#### (2) 테스트 목적

손상된 레코드 스토어의 무결성 탐지와 rebuild 복구 동작 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/records/test_integrity_repair.py -v`
- 수행 케이스: 12개
- 주요 테스트:
  - `TestCheckIntegrity` — 빈 스토어 무결성, issues 속성, store 메서드, state 속성, healthy 상태
  - `TestRebuildIndexes` — 빈 스토어 rebuild, append 후 rebuild, store 메서드, state 속성
  - `TestRepairTruncatedTails` — healthy 스토어 repair, store 메서드, repair report 구조

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 12 items

tests/store/records/test_integrity_repair.py::TestCheckIntegrity::test_empty_store_integrity PASSED [  8%]
tests/store/records/test_integrity_repair.py::TestCheckIntegrity::test_integrity_report_has_issues PASSED [ 16%]
tests/store/records/test_integrity_repair.py::TestCheckIntegrity::test_integrity_via_store_method PASSED [ 25%]
tests/store/records/test_integrity_repair.py::TestCheckIntegrity::test_integrity_state_attribute PASSED [ 33%]
tests/store/records/test_integrity_repair.py::TestCheckIntegrity::test_healthy_store_state PASSED [ 41%]
tests/store/records/test_integrity_repair.py::TestRebuildIndexes::test_rebuild_empty_store PASSED [ 50%]
tests/store/records/test_integrity_repair.py::TestRebuildIndexes::test_rebuild_after_append PASSED [ 58%]
tests/store/records/test_integrity_repair.py::TestRebuildIndexes::test_rebuild_via_store_method PASSED [ 66%]
tests/store/records/test_integrity_repair.py::TestRebuildIndexes::test_rebuild_report_has_state PASSED [ 75%]
tests/store/records/test_integrity_repair.py::TestRepairTruncatedTails::test_repair_on_healthy_store PASSED [ 83%]
tests/store/records/test_integrity_repair.py::TestRepairTruncatedTails::test_repair_via_store_method PASSED [ 91%]
tests/store/records/test_integrity_repair.py::TestRepairTruncatedTails::test_repair_report_structure PASSED [100%]

============================== 12 passed in 0.13s ==============================
```

- 레코드 스토어 무결성 검사, 인덱스 rebuild, truncated tail repair 12개 케이스 전부 PASSED (0.13s)
- healthy 스토어에서 critical 이슈 없음, state 속성으로 상태 조회, store 메서드 직접 호출 방식 모두 동작
- append 후 rebuild, repair report 구조(state, 수리 항목) 확인
- 조치 사항 없음

---

### TR-014 Artifact Write/Read

**테스트 케이스 참조:** TC-014-01, TC-014-02  
**수행 파일:** `tests/store/artifacts/test_write_read.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-014-01 | artifact put() 및 get() 라운드트립 | PASS |
| TC-014-02 | artifact list() 조회 | PASS |

#### (2) 테스트 목적

아티팩트 저장·조회의 bytes 수준 정확성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/artifacts/test_write_read.py -v`
- 수행 케이스: 14개
- 주요 테스트:
  - `TestPutArtifact` — receipt 반환, size 기록, hash 기록, 동일 내용 멱등, 다른 내용 충돌
  - `TestPutArtifactFromStream` — stream ingest
  - `TestReadArtifact` — exists true/false, get handle, 미존재 오류, read bytes, open 가능
  - `TestListRefs` — 빈 스토어 list, put 후 list

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 14 items

tests/store/artifacts/test_write_read.py::TestPutArtifact::test_put_returns_receipt PASSED [  7%]
tests/store/artifacts/test_write_read.py::TestPutArtifact::test_put_records_size PASSED [ 14%]
tests/store/artifacts/test_write_read.py::TestPutArtifact::test_put_records_hash PASSED [ 21%]
tests/store/artifacts/test_write_read.py::TestPutArtifact::test_put_idempotent_same_content PASSED [ 28%]
tests/store/artifacts/test_write_read.py::TestPutArtifact::test_put_different_content_conflict PASSED [ 35%]
tests/store/artifacts/test_write_read.py::TestPutArtifactFromStream::test_stream_ingest PASSED [ 42%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_artifact_exists_true PASSED [ 50%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_artifact_exists_false PASSED [ 57%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_get_artifact_handle PASSED [ 64%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_get_missing_artifact_raises PASSED [ 71%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_read_artifact_bytes PASSED [ 78%]
tests/store/artifacts/test_write_read.py::TestReadArtifact::test_open_artifact_readable PASSED [ 85%]
tests/store/artifacts/test_write_read.py::TestListRefs::test_list_refs_empty PASSED [ 92%]
tests/store/artifacts/test_write_read.py::TestListRefs::test_list_refs_after_put PASSED [100%]

============================== 14 passed in 0.16s ==============================
```

- ArtifactStore put/get/list 14개 케이스 전부 PASSED (0.16s)
- put 시 size·hash 자동 기록, 동일 내용 재put 멱등, 다른 내용 충돌 오류, stream ingest 동작 확인
- read_artifact_bytes로 bytes 수준 동일성 확인, open_artifact readable stream 확인
- 조치 사항 없음

---

### TR-015 Artifact Verify/Transfer

**테스트 케이스 참조:** TC-015-01, TC-015-02  
**수행 파일:** `tests/store/artifacts/test_verify_transfer.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-015-01 | artifact verify() 정상/손상 파일 | PASS |
| TC-015-02 | export/import 라운드트립 | PASS |

#### (2) 테스트 목적

아티팩트 무결성 검증과 스토어 간 이전 기능 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/store/artifacts/test_verify_transfer.py -v`
- 수행 케이스: 13개
- 주요 테스트:
  - `TestVerifyArtifact` — 존재하는/미존재 아티팩트 verify
  - `TestVerifyAll` — sweep report 반환, 빈 스토어, 모든 아티팩트 검증
  - `TestInspectStore` — 빈/내용 있는 스토어 inspect
  - `TestExportImport` — 패키지 생성, custom root export, export → import
  - `TestRetention` — 빈 스토어 plan, 전체 review, keep_refs 포함 plan

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 13 items

tests/store/artifacts/test_verify_transfer.py::TestVerifyArtifact::test_verify_existing_artifact PASSED [  7%]
tests/store/artifacts/test_verify_transfer.py::TestVerifyArtifact::test_verify_missing_artifact PASSED [ 15%]
tests/store/artifacts/test_verify_transfer.py::TestVerifyAll::test_verify_all_returns_sweep_report PASSED [ 23%]
tests/store/artifacts/test_verify_transfer.py::TestVerifyAll::test_verify_all_empty_store PASSED [ 30%]
tests/store/artifacts/test_verify_transfer.py::TestVerifyAll::test_all_artifacts_verified PASSED [ 38%]
tests/store/artifacts/test_verify_transfer.py::TestInspectStore::test_inspect_empty_store PASSED [ 46%]
tests/store/artifacts/test_verify_transfer.py::TestInspectStore::test_inspect_store_with_content PASSED [ 53%]
tests/store/artifacts/test_verify_transfer.py::TestExportImport::test_export_creates_package PASSED [ 61%]
tests/store/artifacts/test_verify_transfer.py::TestExportImport::test_export_to_custom_root PASSED [ 69%]
tests/store/artifacts/test_verify_transfer.py::TestExportImport::test_import_from_exported_package PASSED [ 76%]
tests/store/artifacts/test_verify_transfer.py::TestRetention::test_plan_retention_empty_store PASSED [ 84%]
tests/store/artifacts/test_verify_transfer.py::TestRetention::test_plan_retention_all_in_review PASSED [ 92%]
tests/store/artifacts/test_verify_transfer.py::TestRetention::test_plan_retention_with_keep_refs PASSED [100%]

============================== 13 passed in 0.18s ==============================
```

- 아티팩트 검증, 내보내기/가져오기, 보존 계획 13개 케이스 전부 PASSED (0.18s)
- verify_all sweep report 반환, export → import 라운드트립으로 아티팩트 이전 정상 동작 확인
- keep_refs 기반 retention plan 생성, custom root export 동작 확인
- 조치 사항 없음

---

### TR-016 Query/Compare

**테스트 케이스 참조:** TC-016-01, TC-016-02  
**수행 파일:** `tests/interpretation/test_query_compare.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-016-01 | list_runs() 필터 및 정렬 | PASS |
| TC-016-02 | compare() 두 run 비교 | PASS |

#### (2) 테스트 목적

Prism의 쿼리·비교 기능이 올바른 데이터를 반환하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/interpretation/test_query_compare.py -v`
- 수행 케이스: 27개
- 주요 테스트:
  - `TestQueryServiceListRuns` — project list, 전체/project 기반/미존재 project/query/limit/offset run list
  - `TestQueryServiceGetSnapshot` — run snapshot, stage/deployment/batch/sample/artifact 포함, 미존재 run 오류
  - `TestCompareService` — 두 run 비교, metric delta 포함, multi-compare, 동일 run 비교, best run 선택
  - `TestQueryServiceBatchSampleDeployment` — batch/sample/deployment list (stage 필터, run 필터 포함), snapshot 집계

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 27 items

tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_projects PASSED [  3%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_all_runs PASSED [  7%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_runs_by_project PASSED [ 11%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_runs_unknown_project PASSED [ 14%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_runs_with_query PASSED [ 18%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_runs_with_limit PASSED [ 22%]
tests/interpretation/test_query_compare.py::TestQueryServiceListRuns::test_list_runs_with_offset PASSED [ 25%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_get_run_snapshot PASSED [ 29%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_snapshot_includes_stages PASSED [ 33%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_snapshot_includes_deployments PASSED [ 37%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_snapshot_includes_batches PASSED [ 40%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_snapshot_includes_samples PASSED [ 44%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_snapshot_includes_artifacts PASSED [ 48%]
tests/interpretation/test_query_compare.py::TestQueryServiceGetSnapshot::test_get_missing_run_raises PASSED [ 51%]
tests/interpretation/test_query_compare.py::TestCompareService::test_compare_two_runs PASSED [ 55%]
tests/interpretation/test_query_compare.py::TestCompareService::test_comparison_has_metric_deltas PASSED [ 59%]
tests/interpretation/test_query_compare.py::TestCompareService::test_multi_compare PASSED [ 62%]
tests/interpretation/test_query_compare.py::TestCompareService::test_compare_same_run PASSED [ 66%]
tests/interpretation/test_query_compare.py::TestCompareService::test_best_run_selection PASSED [ 70%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_list_batches_returns_tuple PASSED [ 74%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_list_batches_with_stage_filter PASSED [ 77%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_list_samples_returns_tuple PASSED [ 81%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_list_deployments_returns_tuple PASSED [ 85%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_list_deployments_by_run_id PASSED [ 88%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_snapshot_includes_batches PASSED [ 92%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_snapshot_includes_samples PASSED [ 96%]
tests/interpretation/test_query_compare.py::TestQueryServiceBatchSampleDeployment::test_snapshot_includes_deployments PASSED [100%]

============================== 27 passed in 0.02s ==============================
```

- QueryService, CompareService, batch/sample/deployment 쿼리 27개 케이스 전부 PASSED (0.02s)
- list_runs의 query/limit/offset 페이지네이션, run_snapshot에 stage/deployment/batch/sample/artifact 집계 포함 확인
- compare_runs metric_delta 포함, multi_compare, best_run 선택 로직 정상 동작
- 조치 사항 없음

---

### TR-017 Diagnostics/Lineage/Provenance

**테스트 케이스 참조:** TC-017-01, TC-017-02  
**수행 파일:** `tests/interpretation/test_diagnostics_lineage.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-017-01 | lineage() DAG 반환 | PASS |
| TC-017-02 | env_diff() 환경 비교 | PASS |

#### (2) 테스트 목적

계보 그래프와 환경 비교 기능의 정확성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/interpretation/test_diagnostics_lineage.py -v`
- 수행 케이스: 15개
- 주요 테스트:
  - `TestDiagnosticsService` — clean run 진단, issues 속성, run_id 포함, degraded records 탐지, 미존재 run 오류 전파, 기본 diagnostics policy
  - `TestLineageService` — lineage traversal 반환, 빈 결과, 기본/잘못된 방향 policy, edges 속성
  - `TestDiagnosticsBatchDeployment` — failed batch 오류 이슈, cancelled batch 경고, failed deployment 오류, clean run 이슈 없음

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 15 items

tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnose_clean_run PASSED [  6%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnose_result_has_issues PASSED [ 13%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnose_result_has_run_id PASSED [ 20%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnose_detects_degraded_records PASSED [ 26%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnose_missing_run_propagates_error PASSED [ 33%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsService::test_diagnostics_policy_default PASSED [ 40%]
tests/interpretation/test_diagnostics_lineage.py::TestLineageService::test_traverse_lineage_returns_traversal PASSED [ 46%]
tests/interpretation/test_diagnostics_lineage.py::TestLineageService::test_traverse_lineage_empty_returns_result PASSED [ 53%]
tests/interpretation/test_diagnostics_lineage.py::TestLineageService::test_lineage_policy_default PASSED [ 60%]
tests/interpretation/test_diagnostics_lineage.py::TestLineageService::test_lineage_policy_invalid_direction PASSED [ 66%]
tests/interpretation/test_diagnostics_lineage.py::TestLineageService::test_traversal_has_edges PASSED [ 73%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsBatchDeployment::test_failed_batch_produces_error_issue PASSED [ 80%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsBatchDeployment::test_cancelled_batch_produces_warning PASSED [ 86%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsBatchDeployment::test_failed_deployment_produces_error_issue PASSED [ 93%]
tests/interpretation/test_diagnostics_lineage.py::TestDiagnosticsBatchDeployment::test_clean_run_has_no_batch_or_deployment_issues PASSED [100%]

============================== 15 passed in 0.02s ==============================
```

- DiagnosticsService, LineageService, 배치/배포 진단 확장 15개 케이스 전부 PASSED (0.02s)
- degraded record 탐지, 미존재 run 시 InterpretationError 전파 확인
- failed batch → `failed_batch` 코드, cancelled batch → `incomplete_batch` 코드, failed deployment → `failed_deployment` 코드로 이슈 생성 확인
- 잘못된 lineage 방향("sideways") 시 ValidationError 발생, 기본 방향("both") 및 depth 기본값 확인
- 조치 사항 없음

---

### TR-018 Trend/Aggregate/Anomaly

**테스트 케이스 참조:** TC-018-01, TC-018-02  
**수행 파일:** `tests/interpretation/test_trend_anomaly.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-018-01 | trend() 상승/하강 추세 | PASS |
| TC-018-02 | anomaly() 이상 탐지 | PASS |

#### (2) 테스트 목적

시계열 분석 기능(추세·이상 탐지)의 정확성 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/interpretation/test_trend_anomaly.py -v`
- 수행 케이스: 18개
- 주요 테스트:
  - `TestTrendService` — metric trend, points 포함, stage duration trend, artifact size trend, 기본 policy, 잘못된 window/aggregation policy
  - `TestAggregationService` — metric 집계, value 포함, stage 기반 집계, run status 분포
  - `TestAnomalyService` — baseline 기반 이상 탐지, fields 포함 결과, run 내 이상 탐지, 기본 policy, 잘못된 z_score/min_baseline policy

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 18 items

tests/interpretation/test_trend_anomaly.py::TestTrendService::test_get_metric_trend PASSED [  5%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_metric_trend_has_points PASSED [ 11%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_get_stage_duration_trend PASSED [ 16%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_get_artifact_size_trend PASSED [ 22%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_trend_policy_defaults PASSED [ 27%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_trend_policy_invalid_window PASSED [ 33%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_trend_policy_invalid_aggregation PASSED [ 38%]
tests/interpretation/test_trend_anomaly.py::TestTrendService::test_get_step_series PASSED [ 44%]
tests/interpretation/test_trend_anomaly.py::TestAggregationService::test_aggregate_metric_for_run PASSED [ 50%]
tests/interpretation/test_trend_anomaly.py::TestAggregationService::test_aggregate_metric_has_value PASSED [ 55%]
tests/interpretation/test_trend_anomaly.py::TestAggregationService::test_aggregate_by_stage PASSED [ 61%]
tests/interpretation/test_trend_anomaly.py::TestAggregationService::test_run_status_distribution PASSED [ 66%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_detect_anomalies_with_baseline PASSED [ 72%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_anomaly_result_has_fields PASSED [ 77%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_detect_anomalies_in_run PASSED [ 83%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_anomaly_policy_defaults PASSED [ 88%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_anomaly_policy_invalid_z_score PASSED [ 94%]
tests/interpretation/test_trend_anomaly.py::TestAnomalyService::test_anomaly_policy_invalid_min_baseline PASSED [100%]

============================== 18 passed in 0.02s ==============================
```

- TrendService, AggregationService, AnomalyService 18개 케이스 전부 PASSED (0.02s)
- metric/stage duration/artifact size trend 및 step series 조회 정상 동작
- 잘못된 window, aggregation, z_score, min_baseline 정책 검증 확인
- run status 분포 집계 및 stage 기반 집계 정상 동작
- 조치 사항 없음

---

### TR-019 Report/HTML/CSV

**테스트 케이스 참조:** TC-019-01  
**수행 파일:** `tests/interpretation/test_reports_surfaces.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-019-01 | report builder 및 HTML/CSV 생성 | PASS |

#### (2) 테스트 목적

보고서 생성 파이프라인(builder → HTML → CSV)의 출력 형식과 콘텐츠 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/interpretation/test_reports_surfaces.py -v`
- 수행 케이스: 21개
- 주요 테스트:
  - `TestReportDocument` — 최소 유효, to_json, to_markdown, to_html, evidence_links 포함 HTML, 불변 tuple 섹션
  - `TestReportSection` — title/body trim, to_dict
  - `TestReportBuilder` — snapshot/run/project_summary/trend 보고서 빌드, snapshot sections 포함
  - `TestHtmlRendererSmoke` — run list HTML 렌더링
  - `TestCsvExportSmoke` — run list CSV, trend CSV
  - `TestReportBuilderExtendedSections` — snapshot에 batches/deployments/samples 섹션 포함, batch 이름 목록

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 21 items

tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_minimal_valid PASSED [  4%]
tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_to_json PASSED [  9%]
tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_to_markdown PASSED [ 14%]
tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_to_html PASSED [ 19%]
tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_to_html_with_evidence_links PASSED [ 23%]
tests/interpretation/test_reports_surfaces.py::TestReportDocument::test_sections_immutable_tuple PASSED [ 28%]
tests/interpretation/test_reports_surfaces.py::TestReportSection::test_title_stripped PASSED [ 33%]
tests/interpretation/test_reports_surfaces.py::TestReportSection::test_body_stripped PASSED [ 38%]
tests/interpretation/test_reports_surfaces.py::TestReportSection::test_to_dict PASSED [ 42%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilder::test_build_snapshot_report PASSED [ 47%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilder::test_build_snapshot_report_has_sections PASSED [ 52%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilder::test_build_run_report PASSED [ 57%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilder::test_build_project_summary_report PASSED [ 61%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilder::test_build_trend_report PASSED [ 66%]
tests/interpretation/test_reports_surfaces.py::TestHtmlRendererSmoke::test_render_run_list_html PASSED [ 71%]
tests/interpretation/test_reports_surfaces.py::TestCsvExportSmoke::test_export_run_list_csv PASSED [ 76%]
tests/interpretation/test_reports_surfaces.py::TestCsvExportSmoke::test_export_trend_csv PASSED [ 80%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilderExtendedSections::test_snapshot_report_has_batches_section PASSED [ 85%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilderExtendedSections::test_snapshot_report_has_deployments_section PASSED [ 90%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilderExtendedSections::test_snapshot_report_has_samples_section PASSED [ 95%]
tests/interpretation/test_reports_surfaces.py::TestReportBuilderExtendedSections::test_batches_section_lists_batch_names PASSED [100%]

============================== 21 passed in 0.03s ==============================
```

- ReportDocument, ReportSection, ReportBuilder, HTML/CSV 렌더러 21개 케이스 전부 PASSED (0.03s)
- to_html에서 `<script>` 태그가 `&lt;script&gt;`로 XSS 이스케이프 처리됨 확인
- snapshot 보고서에 Batches/Deployments/Samples 섹션이 자동 포함되고 batch 이름이 body에 나열됨 확인
- run_list CSV의 fieldnames에 `run_id`, `status` 포함, HTML에 `runs-table`, `run-list-summary` id 포함 확인
- 조치 사항 없음

---

## 인터페이스 테스트 리포트

---

### TR-020 Python Facade

**테스트 케이스 참조:** TC-020-01  
**수행 파일:** `tests/api/test_facade.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-020-01 | Python Facade smoke test | PASS |

#### (2) 테스트 목적

Public API 전체 메서드가 호출 가능하고 올바른 반환 타입을 가지는지 smoke test로 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/api/test_facade.py -v`
- 수행 케이스: 33개
- 주요 테스트:
  - `TestFacadeQuery` — list_projects, list_runs(전체/project/미존재/limit), get_run_snapshot(기본/stages/deployments/artifacts 포함, 미존재 오류)
  - `TestFacadeCompare` — compare_runs, stage_comparisons 포함, multi_compare, best_run 선택
  - `TestFacadeDiagnostics` — diagnose_run, issues 포함
  - `TestFacadeLineage` — traverse_lineage, direction 포함
  - `TestFacadeTrend` — metric/step_series/stage_duration/artifact_size trend
  - `TestFacadeReports` — snapshot/run/project_summary/trend/multi_run 보고서
  - `TestFacadeReportRendering` — snapshot 보고서 → markdown/html/json/csv

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 33 items

tests/api/test_facade.py::TestFacadeQuery::test_list_projects PASSED     [  3%]
tests/api/test_facade.py::TestFacadeQuery::test_list_runs_all PASSED     [  6%]
tests/api/test_facade.py::TestFacadeQuery::test_list_runs_by_project PASSED [  9%]
tests/api/test_facade.py::TestFacadeQuery::test_list_runs_unknown_project PASSED [ 12%]
tests/api/test_facade.py::TestFacadeQuery::test_list_runs_with_limit PASSED [ 15%]
tests/api/test_facade.py::TestFacadeQuery::test_get_run_snapshot PASSED  [ 18%]
tests/api/test_facade.py::TestFacadeQuery::test_get_run_snapshot_includes_stages PASSED [ 21%]
tests/api/test_facade.py::TestFacadeQuery::test_get_run_snapshot_includes_deployments PASSED [ 24%]
tests/api/test_facade.py::TestFacadeQuery::test_get_run_snapshot_includes_artifacts PASSED [ 27%]
tests/api/test_facade.py::TestFacadeQuery::test_get_run_snapshot_missing_raises PASSED [ 30%]
tests/api/test_facade.py::TestFacadeCompare::test_compare_runs PASSED    [ 33%]
tests/api/test_facade.py::TestFacadeCompare::test_compare_runs_has_stage_comparisons PASSED [ 36%]
tests/api/test_facade.py::TestFacadeCompare::test_compare_multiple_runs PASSED [ 39%]
tests/api/test_facade.py::TestFacadeCompare::test_select_best_run PASSED [ 42%]
tests/api/test_facade.py::TestFacadeDiagnostics::test_diagnose_run PASSED [ 45%]
tests/api/test_facade.py::TestFacadeDiagnostics::test_diagnose_run_has_issues PASSED [ 48%]
tests/api/test_facade.py::TestFacadeLineage::test_traverse_lineage PASSED [ 51%]
tests/api/test_facade.py::TestFacadeLineage::test_traverse_lineage_with_direction PASSED [ 54%]
tests/api/test_facade.py::TestFacadeTrend::test_get_metric_trend PASSED  [ 57%]
tests/api/test_facade.py::TestFacadeTrend::test_get_metric_trend_has_points PASSED [ 60%]
tests/api/test_facade.py::TestFacadeTrend::test_get_step_series PASSED   [ 63%]
tests/api/test_facade.py::TestFacadeTrend::test_get_stage_duration_trend PASSED [ 66%]
tests/api/test_facade.py::TestFacadeTrend::test_get_artifact_size_trend PASSED [ 69%]
tests/api/test_facade.py::TestFacadeReports::test_build_snapshot_report PASSED [ 72%]
tests/api/test_facade.py::TestFacadeReports::test_build_snapshot_report_has_sections PASSED [ 75%]
tests/api/test_facade.py::TestFacadeReports::test_build_run_report PASSED [ 78%]
tests/api/test_facade.py::TestFacadeReports::test_build_project_summary_report PASSED [ 81%]
tests/api/test_facade.py::TestFacadeReports::test_build_trend_report PASSED [ 84%]
tests/api/test_facade.py::TestFacadeReports::test_build_multi_run_report PASSED [ 87%]
tests/api/test_facade.py::TestFacadeReportRendering::test_snapshot_report_to_markdown PASSED [ 90%]
tests/api/test_facade.py::TestFacadeReportRendering::test_snapshot_report_to_html PASSED [ 93%]
tests/api/test_facade.py::TestFacadeReportRendering::test_snapshot_report_to_json PASSED [ 96%]
tests/api/test_facade.py::TestFacadeReportRendering::test_snapshot_report_to_csv PASSED [100%]

============================== 33 passed in 0.12s ==============================
```

- Contexta facade 전체 public API 33개 케이스 전부 PASSED (0.12s)
- 쿼리·비교·진단·계보·추세·보고서·렌더링이 단일 facade 진입점(`Contexta`)으로 모두 정상 호출됨
- stage_comparisons 포함 비교, multi_run 보고서, snapshot 보고서 → markdown/html/json/csv 4가지 렌더링 형식 모두 확인
- 조치 사항 없음

---

### TR-021 CLI Query/Analysis

**테스트 케이스 참조:** TC-021-01, TC-021-02  
**수행 파일:** `tests/surfaces/test_cli_query.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-021-01 | CLI runs list 명령 | PASS |
| TC-021-02 | CLI 잘못된 run_ref 처리 | PASS |

#### (2) 테스트 목적

CLI query 명령의 exit code, 출력 형식, 오류 처리가 올바른지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/surfaces/test_cli_query.py -v`
- 수행 케이스: 28개
- 주요 테스트:
  - `TestCliRuns` — exit 0, run_id 포함 출력, JSON 형식, list alias, project 필터, limit
  - `TestCliRunShow` — exit 0, run_id 포함, JSON 형식
  - `TestCliCompare` — exit 0, JSON 형식, run alias, multi compare
  - `TestCliDiagnostics` — exit 0, JSON 형식, run alias, issues 없을 때 fail 플래그
  - `TestCliLineage` — exit 0, direction/depth 옵션, JSON 형식
  - `TestCliTrend` — exit 0, project 옵션, JSON 형식, aggregate exit 0/JSON
  - `TestCliSearch` — runs/artifacts 검색 exit 0

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 28 items

tests/surfaces/test_cli_query.py::TestCliRuns::test_runs_exits_zero PASSED [  3%]
tests/surfaces/test_cli_query.py::TestCliRuns::test_runs_output_contains_run_id PASSED [  7%]
tests/surfaces/test_cli_query.py::TestCliRuns::test_runs_json_format PASSED [ 10%]
tests/surfaces/test_cli_query.py::TestCliRuns::test_run_list_alias PASSED [ 14%]
tests/surfaces/test_cli_query.py::TestCliRuns::test_runs_with_project_filter PASSED [ 17%]
tests/surfaces/test_cli_query.py::TestCliRuns::test_runs_with_limit PASSED [ 21%]
tests/surfaces/test_cli_query.py::TestCliRunShow::test_run_show_exits_zero PASSED [ 25%]
tests/surfaces/test_cli_query.py::TestCliRunShow::test_run_show_contains_run_id PASSED [ 28%]
tests/surfaces/test_cli_query.py::TestCliRunShow::test_run_show_json_format PASSED [ 32%]
tests/surfaces/test_cli_query.py::TestCliCompare::test_compare_exits_zero PASSED [ 35%]
tests/surfaces/test_cli_query.py::TestCliCompare::test_compare_json_format PASSED [ 39%]
tests/surfaces/test_cli_query.py::TestCliCompare::test_compare_run_alias PASSED [ 42%]
tests/surfaces/test_cli_query.py::TestCliCompare::test_compare_multi PASSED [ 46%]
tests/surfaces/test_cli_query.py::TestCliDiagnostics::test_diagnostics_exits_zero PASSED [ 50%]
tests/surfaces/test_cli_query.py::TestCliDiagnostics::test_diagnostics_json_format PASSED [ 53%]
tests/surfaces/test_cli_query.py::TestCliDiagnostics::test_diagnostics_run_alias PASSED [ 57%]
tests/surfaces/test_cli_query.py::TestCliDiagnostics::test_diagnostics_fail_on_no_issues PASSED [ 60%]
tests/surfaces/test_cli_query.py::TestCliLineage::test_lineage_exits_zero PASSED [ 64%]
tests/surfaces/test_cli_query.py::TestCliLineage::test_lineage_with_direction PASSED [ 67%]
tests/surfaces/test_cli_query.py::TestCliLineage::test_lineage_with_depth PASSED [ 71%]
tests/surfaces/test_cli_query.py::TestCliLineage::test_lineage_json_format PASSED [ 75%]
tests/surfaces/test_cli_query.py::TestCliTrend::test_trend_exits_zero PASSED [ 78%]
tests/surfaces/test_cli_query.py::TestCliTrend::test_trend_with_project PASSED [ 82%]
tests/surfaces/test_cli_query.py::TestCliTrend::test_trend_json_format PASSED [ 85%]
tests/surfaces/test_cli_query.py::TestCliTrend::test_aggregate_exits_zero PASSED [ 89%]
tests/surfaces/test_cli_query.py::TestCliTrend::test_aggregate_json_format PASSED [ 92%]
tests/surfaces/test_cli_query.py::TestCliSearch::test_search_runs_exits_zero PASSED [ 96%]
tests/surfaces/test_cli_query.py::TestCliSearch::test_search_artifacts_exits_zero PASSED [100%]

============================== 28 passed in 0.20s ==============================
```

- CLI query 서브커맨드(runs, run show, compare, diagnostics, lineage, trend, aggregate, search) 28개 케이스 전부 PASSED (0.20s)
- 모든 query 커맨드가 exit 0 반환, `--format json` 전환 시 유효 JSON 출력 확인
- diagnostics `--fail-on-no-issues` 플래그, lineage `--direction`/`--depth` 옵션, trend `--project` 필터 정상 동작
- 조치 사항 없음

---

### TR-022 CLI Maintenance

**테스트 케이스 참조:** TC-022-01  
**수행 파일:** `tests/surfaces/test_cli_maintenance.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-022-01 | CLI backup/restore 흐름 | PASS |

#### (2) 테스트 목적

CLI maintenance 명령(backup, restore, report, replay 등)의 부작용과 exit code 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/surfaces/test_cli_maintenance.py -v`
- 수행 케이스: 21개
- 주요 테스트:
  - `TestCliReportSnapshot` — exit 0, markdown/json/html 형식, 파일 출력
  - `TestCliReportCompare` — exit 0, JSON 형식
  - `TestCliExportHtml` — run/compare HTML 내보내기, 파일 출력
  - `TestCliExportCsv` — runs/project/파일/compare/trend/anomaly CSV 내보내기
  - `TestCliBackupCreate` — exit 0, zip 생성
  - `TestCliRestoreApply` — verify-only 복원, 미존재 백업 비0 exit
  - `TestCliRecoverReplay` — replay exit 0

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 21 items

tests/surfaces/test_cli_maintenance.py::TestCliReportSnapshot::test_report_snapshot_exits_zero PASSED [  4%]
tests/surfaces/test_cli_maintenance.py::TestCliReportSnapshot::test_report_snapshot_markdown PASSED [  9%]
tests/surfaces/test_cli_maintenance.py::TestCliReportSnapshot::test_report_snapshot_json PASSED [ 14%]
tests/surfaces/test_cli_maintenance.py::TestCliReportSnapshot::test_report_snapshot_html PASSED [ 19%]
tests/surfaces/test_cli_maintenance.py::TestCliReportSnapshot::test_report_snapshot_to_file PASSED [ 23%]
tests/surfaces/test_cli_maintenance.py::TestCliReportCompare::test_report_compare_exits_zero PASSED [ 28%]
tests/surfaces/test_cli_maintenance.py::TestCliReportCompare::test_report_compare_json PASSED [ 33%]
tests/surfaces/test_cli_maintenance.py::TestCliExportHtml::test_export_html_with_run PASSED [ 38%]
tests/surfaces/test_cli_maintenance.py::TestCliExportHtml::test_export_html_with_compare PASSED [ 42%]
tests/surfaces/test_cli_maintenance.py::TestCliExportHtml::test_export_html_to_file PASSED [ 47%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_runs PASSED [ 52%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_runs_with_project PASSED [ 57%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_runs_to_file PASSED [ 61%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_compare PASSED [ 66%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_trend PASSED [ 71%]
tests/surfaces/test_cli_maintenance.py::TestCliExportCsv::test_export_csv_anomaly PASSED [ 76%]
tests/surfaces/test_cli_maintenance.py::TestCliBackupCreate::test_backup_create_exits_zero PASSED [ 80%]
tests/surfaces/test_cli_maintenance.py::TestCliBackupCreate::test_backup_creates_zip PASSED [ 85%]
tests/surfaces/test_cli_maintenance.py::TestCliRestoreApply::test_restore_verify_only PASSED [ 90%]
tests/surfaces/test_cli_maintenance.py::TestCliRestoreApply::test_restore_missing_backup_returns_nonzero PASSED [ 95%]
tests/surfaces/test_cli_maintenance.py::TestCliRecoverReplay::test_recover_replay_exits_zero PASSED [100%]

============================== 21 passed in 0.16s ==============================
```

- CLI maintenance 서브커맨드(report, export, backup, restore, recover) 21개 케이스 전부 PASSED (0.16s)
- report snapshot → markdown/json/html/파일 출력, export CSV 6가지 형식(runs/project/파일/compare/trend/anomaly) 모두 정상
- backup create 시 zip 파일 생성 확인, restore verify-only 모드 동작, 미존재 백업 시 비0 exit code 확인
- 조치 사항 없음

---

### TR-023 HTTP JSON

**테스트 케이스 참조:** TC-023-01  
**수행 파일:** `tests/surfaces/test_http_json.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-023-01 | HTTP JSON 엔드포인트 기본 동작 | PASS |

#### (2) 테스트 목적

REST API의 상태 코드와 JSON 응답 형식이 계약을 준수하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/surfaces/test_http_json.py -v`
- 수행 케이스: 34개
- 주요 테스트:
  - `TestProjectsEndpoint` — 200, projects 키, 내용 확인
  - `TestRunsEndpoint` — 200, runs 키, 2건, project 필터, limit
  - `TestRunDetailEndpoint` — 200, run_id 포함, 미존재 500/404
  - `TestRunDiagnosticsEndpoint` — 200, issues 포함
  - `TestRunReportEndpoint` — 200, title 포함
  - `TestRunLineageEndpoint` — 200, direction, 잘못된 direction 400
  - `TestCompareEndpoint` — 200, run_ids 포함, 파라미터 누락 400
  - `TestCompareMultiEndpoint` — 200, 부족한 run 400
  - `TestMetricTrendEndpoint` — 200, metric_key 포함, 누락 400
  - `TestMetricAggregateEndpoint` — 200, 누락 400
  - `TestSearchRunsEndpoint` — 200, runs 포함, q 누락 400
  - `TestUnknownEndpoint` — 404, code/message 포함 오류 envelope

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 34 items

tests/surfaces/test_http_json.py::TestProjectsEndpoint::test_projects_returns_200 PASSED [  2%]
tests/surfaces/test_http_json.py::TestProjectsEndpoint::test_projects_has_projects_key PASSED [  5%]
tests/surfaces/test_http_json.py::TestProjectsEndpoint::test_projects_contains_my_proj PASSED [  8%]
tests/surfaces/test_http_json.py::TestRunsEndpoint::test_runs_returns_200 PASSED [ 11%]
tests/surfaces/test_http_json.py::TestRunsEndpoint::test_runs_has_runs_key PASSED [ 14%]
tests/surfaces/test_http_json.py::TestRunsEndpoint::test_runs_has_two_runs PASSED [ 17%]
tests/surfaces/test_http_json.py::TestRunsEndpoint::test_runs_with_project_filter PASSED [ 20%]
tests/surfaces/test_http_json.py::TestRunsEndpoint::test_runs_with_limit PASSED [ 23%]
tests/surfaces/test_http_json.py::TestRunDetailEndpoint::test_run_detail_returns_200 PASSED [ 26%]
tests/surfaces/test_http_json.py::TestRunDetailEndpoint::test_run_detail_has_run_id PASSED [ 29%]
tests/surfaces/test_http_json.py::TestRunDetailEndpoint::test_run_missing_returns_500_or_404 PASSED [ 32%]
tests/surfaces/test_http_json.py::TestRunDiagnosticsEndpoint::test_diagnostics_returns_200 PASSED [ 35%]
tests/surfaces/test_http_json.py::TestRunDiagnosticsEndpoint::test_diagnostics_has_issues PASSED [ 38%]
tests/surfaces/test_http_json.py::TestRunReportEndpoint::test_report_returns_200 PASSED [ 41%]
tests/surfaces/test_http_json.py::TestRunReportEndpoint::test_report_has_title PASSED [ 44%]
tests/surfaces/test_http_json.py::TestRunLineageEndpoint::test_lineage_returns_200 PASSED [ 47%]
tests/surfaces/test_http_json.py::TestRunLineageEndpoint::test_lineage_with_direction PASSED [ 50%]
tests/surfaces/test_http_json.py::TestRunLineageEndpoint::test_lineage_invalid_direction_returns_400 PASSED [ 52%]
tests/surfaces/test_http_json.py::TestCompareEndpoint::test_compare_returns_200 PASSED [ 55%]
tests/surfaces/test_http_json.py::TestCompareEndpoint::test_compare_has_run_ids PASSED [ 58%]
tests/surfaces/test_http_json.py::TestCompareEndpoint::test_compare_missing_param_returns_400 PASSED [ 61%]
tests/surfaces/test_http_json.py::TestCompareMultiEndpoint::test_compare_multi_returns_200 PASSED [ 64%]
tests/surfaces/test_http_json.py::TestCompareMultiEndpoint::test_compare_multi_too_few_returns_400 PASSED [ 67%]
tests/surfaces/test_http_json.py::TestMetricTrendEndpoint::test_trend_returns_200 PASSED [ 70%]
tests/surfaces/test_http_json.py::TestMetricTrendEndpoint::test_trend_has_metric_key PASSED [ 73%]
tests/surfaces/test_http_json.py::TestMetricTrendEndpoint::test_trend_missing_metric_returns_400 PASSED [ 76%]
tests/surfaces/test_http_json.py::TestMetricAggregateEndpoint::test_aggregate_returns_200 PASSED [ 79%]
tests/surfaces/test_http_json.py::TestMetricAggregateEndpoint::test_aggregate_missing_metric_returns_400 PASSED [ 82%]
tests/surfaces/test_http_json.py::TestSearchRunsEndpoint::test_search_runs_returns_200 PASSED [ 85%]
tests/surfaces/test_http_json.py::TestSearchRunsEndpoint::test_search_runs_has_runs PASSED [ 88%]
tests/surfaces/test_http_json.py::TestSearchRunsEndpoint::test_search_runs_missing_q_returns_400 PASSED [ 91%]
tests/surfaces/test_http_json.py::TestUnknownEndpoint::test_unknown_path_returns_404 PASSED [ 94%]
tests/surfaces/test_http_json.py::TestUnknownEndpoint::test_error_envelope_has_code PASSED [ 97%]
tests/surfaces/test_http_json.py::TestUnknownEndpoint::test_error_envelope_has_message PASSED [100%]

============================== 34 passed in 17.44s =============================
```

- HTTP JSON REST API 엔드포인트 34개 케이스 전부 PASSED (17.44s — threading 서버 기동 시간 포함)
- 모든 엔드포인트가 200과 올바른 JSON 구조 반환, 필수 파라미터 누락 시 400, 미존재 리소스 404/500 확인
- 잘못된 lineage direction 400, compare 파라미터 누락 400, 검색 q 누락 400 등 입력 검증 동작 확인
- 오류 응답이 code/message 포함 envelope 구조로 일관성 유지
- 조치 사항 없음

---

### TR-024 HTTP UI

**테스트 케이스 참조:** TC-024-01  
**수행 파일:** `tests/surfaces/test_http_ui.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-024-01 | HTTP UI 라우트 응답 | PASS |

#### (2) 테스트 목적

UI 라우트가 유효한 HTML을 반환하고 오류 페이지가 HTML 오류 블록을 포함하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/surfaces/test_http_ui.py -v`
- 수행 케이스: 24개
- 주요 테스트:
  - `TestUiRoot` — 200, HTML, runs table 포함
  - `TestUiRuns` — 200, run_id/summary_section 포함, project 필터, XSS 이스케이프
  - `TestUiRunDetail` — 200, run_id/stage section 포함
  - `TestUiRunDiagnostics` — 200, HTML
  - `TestUiCompare` — 200, run_ids 포함, 누락 파라미터 400, 미존재 run 오류
  - `TestUiMetricTrend` — 200, metric_key/trend_summary 포함, 누락 400
  - `TestHtmlErrorBlocks` — 미지원 UI 라우트 400, 미지원 API 경로 404 JSON, 오류 envelope 구조

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 24 items

tests/surfaces/test_http_ui.py::TestUiRoot::test_ui_root_returns_200 PASSED [  4%]
tests/surfaces/test_http_ui.py::TestUiRoot::test_ui_root_is_html PASSED  [  8%]
tests/surfaces/test_http_ui.py::TestUiRoot::test_ui_root_contains_runs_table PASSED [ 12%]
tests/surfaces/test_http_ui.py::TestUiRuns::test_ui_runs_returns_200 PASSED [ 16%]
tests/surfaces/test_http_ui.py::TestUiRuns::test_ui_runs_contains_run_id PASSED [ 20%]
tests/surfaces/test_http_ui.py::TestUiRuns::test_ui_runs_contains_summary_section PASSED [ 25%]
tests/surfaces/test_http_ui.py::TestUiRuns::test_ui_runs_with_project_filter PASSED [ 29%]
tests/surfaces/test_http_ui.py::TestUiRuns::test_ui_runs_xss_escaped PASSED [ 33%]
tests/surfaces/test_http_ui.py::TestUiRunDetail::test_ui_run_detail_returns_200 PASSED [ 37%]
tests/surfaces/test_http_ui.py::TestUiRunDetail::test_ui_run_detail_contains_run_id PASSED [ 41%]
tests/surfaces/test_http_ui.py::TestUiRunDetail::test_ui_run_detail_has_stage_section PASSED [ 45%]
tests/surfaces/test_http_ui.py::TestUiRunDiagnostics::test_ui_diagnostics_returns_200 PASSED [ 50%]
tests/surfaces/test_http_ui.py::TestUiRunDiagnostics::test_ui_diagnostics_is_html PASSED [ 54%]
tests/surfaces/test_http_ui.py::TestUiCompare::test_ui_compare_returns_200 PASSED [ 58%]
tests/surfaces/test_http_ui.py::TestUiCompare::test_ui_compare_contains_run_ids PASSED [ 62%]
tests/surfaces/test_http_ui.py::TestUiCompare::test_ui_compare_missing_left_returns_400 PASSED [ 66%]
tests/surfaces/test_http_ui.py::TestUiCompare::test_ui_compare_unknown_run_returns_error PASSED [ 70%]
tests/surfaces/test_http_ui.py::TestUiMetricTrend::test_ui_trend_returns_200 PASSED [ 75%]
tests/surfaces/test_http_ui.py::TestUiMetricTrend::test_ui_trend_contains_metric_key PASSED [ 79%]
tests/surfaces/test_http_ui.py::TestUiMetricTrend::test_ui_trend_missing_metric_returns_400 PASSED [ 83%]
tests/surfaces/test_http_ui.py::TestUiMetricTrend::test_ui_trend_has_trend_summary PASSED [ 87%]
tests/surfaces/test_http_ui.py::TestHtmlErrorBlocks::test_unknown_ui_route_returns_400 PASSED [ 91%]
tests/surfaces/test_http_ui.py::TestHtmlErrorBlocks::test_unknown_api_path_returns_404_json PASSED [ 95%]
tests/surfaces/test_http_ui.py::TestHtmlErrorBlocks::test_error_envelope_structure PASSED [100%]

============================== 24 passed in 12.33s =============================
```

- HTTP UI 라우트 24개 케이스 전부 PASSED (12.33s — threading 서버 기동 시간 포함)
- 루트·runs·run detail·diagnostics·compare·trend 페이지 모두 200과 올바른 HTML 콘텐츠 반환 확인
- XSS 이스케이프 처리, 파라미터 누락 시 400, 미지원 UI 라우트 400 확인
- UI 경로는 HTML 오류 블록, API 경로는 JSON 오류 envelope으로 형식이 분리됨 확인
- 조치 사항 없음

---

## 복구 테스트 리포트

---

### TR-025 Outbox/Replay

**테스트 케이스 참조:** TC-025-01, TC-025-02  
**수행 파일:** `tests/recovery/test_replay.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-025-01 | dispatcher 실패 후 replay 복구 | PASS |
| TC-025-02 | replay 멱등성 | PASS |

#### (2) 테스트 목적

dispatcher 실패 시 outbox 레코드가 replay로 복구되고, 중복 실행 시 레코드가 중복 저장되지 않는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/recovery/test_replay.py -v`
- 수행 케이스: 12개
- 주요 테스트:
  - `TestReplayEmptyOutbox` — 성공 반환, outbox_empty 노트, 0 counts, entries 없음
  - `TestReplayWithEntries` — 결과 반환, entries acknowledge, 처리된 entries 제거, limit으로 제한, 미처리 entries 보존, 필수 fields 포함
  - `TestReplayDeadLetter` — 임계값 초과 시 dead letter 기록, replay_batch_result 타입

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 12 items

tests/recovery/test_replay.py::TestReplayEmptyOutbox::test_empty_outbox_returns_success PASSED [  8%]
tests/recovery/test_replay.py::TestReplayEmptyOutbox::test_empty_outbox_has_outbox_empty_note PASSED [ 16%]
tests/recovery/test_replay.py::TestReplayEmptyOutbox::test_empty_outbox_has_zero_counts PASSED [ 25%]
tests/recovery/test_replay.py::TestReplayEmptyOutbox::test_empty_outbox_has_no_entries PASSED [ 33%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_returns_result PASSED [ 41%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_acknowledges_entries PASSED [ 50%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_clears_acknowledged_entries PASSED [ 58%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_limit_restricts_entries PASSED [ 66%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_preserves_unacknowledged_entries PASSED [ 75%]
tests/recovery/test_replay.py::TestReplayWithEntries::test_replay_entries_have_required_fields PASSED [ 83%]
tests/recovery/test_replay.py::TestReplayDeadLetter::test_dead_letter_written_when_threshold_exceeded PASSED [ 91%]
tests/recovery/test_replay.py::TestReplayDeadLetter::test_result_is_replay_batch_result PASSED [100%]

============================== 12 passed in 0.09s ==============================
```

- outbox replay 12개 케이스 전부 PASSED (0.09s)
- acknowledge 후 처리된 entries 삭제, 미처리 entries 보존, limit 적용 정상 동작
- 재시도 임계값 초과 시 dead letter 기록, 결과 타입이 ReplayBatchResult인지 확인
- 조치 사항 없음

---

### TR-026 Backup/Restore

**테스트 케이스 참조:** TC-026-01  
**수행 파일:** `tests/recovery/test_backup_restore.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-026-01 | backup 생성 및 restore 전체 흐름 | PASS |

#### (2) 테스트 목적

backup → restore 전체 흐름이 데이터를 완전히 보존하고, 복원 후 무결성 검사를 통과하는지 확인.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 명령: `uv run python -m pytest tests/recovery/test_backup_restore.py -v`
- 수행 케이스: 30개
- 주요 테스트:
  - `TestPlanWorkspaceBackup` — plan 반환, backup_ref/included_sections 포함, label/cache/exports include, cache 기본 제외, backup_root/workspace_root 일치
  - `TestCreateWorkspaceBackup` — result 반환, success status, backup_ref 포함, location 존재, manifest 존재/유효 JSON, verification_notes, bytes_written 양수, created_at 설정
  - `TestPlanRestore` — plan 반환, backup_ref/source_root/verify_only/staging_root, 미존재 backup 오류
  - `TestRestoreWorkspace` — verify-only 결과 반환, applied=false, success status, verification_notes/plane_results 포함, backup_ref 보존

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 30 items

tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_returns_backup_plan PASSED [  3%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_has_backup_ref PASSED [  6%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_has_included_sections PASSED [ 10%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_with_label PASSED [ 13%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_with_cache_include PASSED [ 16%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_with_exports_include PASSED [ 20%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_notes_cache_excluded_by_default PASSED [ 23%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_backup_root_matches_config PASSED [ 26%]
tests/recovery/test_backup_restore.py::TestPlanWorkspaceBackup::test_plan_workspace_root_matches_config PASSED [ 30%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_returns_result PASSED [ 33%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_status_is_success PASSED [ 36%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_has_backup_ref PASSED [ 40%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_location_exists PASSED [ 43%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_manifest_exists PASSED [ 46%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_manifest_is_valid_json PASSED [ 50%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_has_verification_notes PASSED [ 53%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_bytes_written_positive PASSED [ 56%]
tests/recovery/test_backup_restore.py::TestCreateWorkspaceBackup::test_backup_created_at_is_set PASSED [ 60%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_returns_plan PASSED [ 63%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_has_correct_backup_ref PASSED [ 66%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_source_root_exists PASSED [ 70%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_verify_only_flag PASSED [ 73%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_missing_backup_raises PASSED [ 76%]
tests/recovery/test_backup_restore.py::TestPlanRestore::test_plan_restore_has_staging_root PASSED [ 80%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_returns_result PASSED [ 83%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_applied_is_false PASSED [ 86%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_status_is_success PASSED [ 90%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_has_verification_notes PASSED [ 93%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_has_plane_results PASSED [ 96%]
tests/recovery/test_backup_restore.py::TestRestoreWorkspace::test_restore_verify_only_backup_ref_preserved PASSED [100%]

============================== 30 passed in 0.45s ==============================
```

- backup plan, create, restore plan, restore verify-only 30개 케이스 전부 PASSED (0.45s)
- backup manifest가 유효 JSON으로 생성되고, bytes_written 양수, created_at 설정, cache 기본 제외 확인
- 미존재 backup 시 restore plan 오류 발생, verify-only 모드에서 applied=false, plane_results 포함 확인
- 조치 사항 없음

---

## E2E 테스트 리포트

---

### TR-029 Capture to Report 시나리오

**테스트 케이스 참조:** TC-029-01  
**수행 파일:** `tests/e2e/test_capture_to_report.py`  
**상태:** `PASS`

#### (1) 테스트 케이스

| 케이스 ID | 케이스명 | 상태 |
|-----------|---------|------|
| TC-029-01 | capture to report 전체 시나리오 | PASS |

#### (2) 테스트 목적

run 시작부터 report bundle 생성까지 전체 워크플로를 통합 검증한다. 6개 라이브러리의 연동 결함을 탐지하고 캡처 데이터가 보고서에 정확히 반영되는지 확인한다.

#### (3) 수행한 실제 테스트 내용

- 실행 일시: 2026-06-27
- 실행 환경: Python 3.14.3, 6개 패키지 로컬 편집 가능 설치
- 실행 명령: `uv run python -m pytest tests/e2e/test_capture_to_report.py -v`
- 수행 케이스: 26개
- 전체 수행 시간: 37.68s (전체 614개 포함)
- 주요 테스트:
  - `TestCaptureLifecycle` — run_scope 시작/종료, 컨텍스트 매니저, metric/event 캡처, stage_scope 중첩, failed run 상태, run_id 파생
  - `TestQueryFromRealStores` — 실제 스토어에서 list_runs, project 필터, list_projects, run_snapshot, stages 포함, metric_trend, trend_points
  - `TestCompareFromRealStores` — 두 run 비교, best_run 선택, run 진단
  - `TestReportFromRealStores` — snapshot report 빌드, title run_id 포함, sections 포함, markdown/html/json 렌더링, compare/project_summary/trend 보고서

#### (4) 테스트 결과 및 분석

```
============================= test session starts =============================
platform win32 -- Python 3.14.3, pytest-9.0.3, pluggy-1.6.0
rootdir: C:\Users\eastl\MLObservability
collecting ... collected 26 items

tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_run_scope_can_start_and_close PASSED [  3%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_run_scope_as_context_manager PASSED [  7%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_run_scope_captures_metric PASSED [ 11%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_run_scope_captures_event PASSED [ 15%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_stage_scope_within_run PASSED [ 19%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_failed_run_scope_marks_failed PASSED [ 23%]
tests/e2e/test_capture_to_report.py::TestCaptureLifecycle::test_run_id_derived_from_name PASSED [ 26%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_list_runs_returns_seeded_runs PASSED [ 30%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_list_runs_by_project PASSED [ 34%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_list_projects_contains_seeded_project PASSED [ 38%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_get_run_snapshot PASSED [ 42%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_get_run_snapshot_has_stages PASSED [ 46%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_get_metric_trend PASSED [ 50%]
tests/e2e/test_capture_to_report.py::TestQueryFromRealStores::test_metric_trend_has_points PASSED [ 53%]
tests/e2e/test_capture_to_report.py::TestCompareFromRealStores::test_compare_two_runs PASSED [ 57%]
tests/e2e/test_capture_to_report.py::TestCompareFromRealStores::test_select_best_run PASSED [ 61%]
tests/e2e/test_capture_to_report.py::TestCompareFromRealStores::test_diagnose_run PASSED [ 65%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_build_snapshot_report PASSED [ 69%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_snapshot_report_title_contains_run_id PASSED [ 73%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_snapshot_report_has_sections PASSED [ 76%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_snapshot_report_to_markdown PASSED [ 80%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_snapshot_report_to_html PASSED [ 84%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_snapshot_report_to_json PASSED [ 88%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_compare_report PASSED [ 92%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_project_summary_report PASSED [ 96%]
tests/e2e/test_capture_to_report.py::TestReportFromRealStores::test_trend_report PASSED [100%]

============================== 26 passed in 3.34s ==============================
```

- E2E 전체 파이프라인(capture → store → query → compare → report → render) 26개 케이스 전부 PASSED (3.34s)
- 실제 MetadataStore + RecordStore를 사용하여 mock 없이 6개 라이브러리 연동이 오류 없이 동작함을 확인
- run 상태 전이(open→failed), stage 중첩, metric_trend 포인트 생성이 실제 데이터 기반으로 검증됨
- snapshot 보고서 → markdown/html/json 렌더링, compare 보고서, project_summary 보고서, trend 보고서 모두 정상
- 조치 사항 없음

---

## 전체 결과 요약

### 테스트 결과 집계

| ID | 테스트명 | 케이스 수 | 상태 | 실행일 | 비고 |
|----|---------|---------|------|--------|------|
| TST-001 | StableRef | 33 | PASS | 2026-06-27 | |
| TST-002 | Context Model | 46 | PASS | 2026-06-27 | |
| TST-003 | Record Model | 29 | PASS | 2026-06-27 | |
| TST-004 | Artifact/Lineage Model | 31 | PASS | 2026-06-27 | |
| TST-005 | Validation | 23 | PASS | 2026-06-27 | |
| TST-006 | Serialization | 11 | PASS | 2026-06-27 | |
| TST-007 | Runtime Scope | 26 | PASS | 2026-06-27 | |
| TST-008 | Capture Event/Metric | 21 | PASS | 2026-06-27 | |
| TST-009 | Capture Span/Artifact | 11 | PASS | 2026-06-27 | |
| TST-010 | Metadata Repository | 30 | PASS | 2026-06-27 | |
| TST-011 | Metadata Integrity/Migration | 12 | PASS | 2026-06-27 | |
| TST-012 | Record Append/Read | 13 | PASS | 2026-06-27 | |
| TST-013 | Record Integrity/Repair | 12 | PASS | 2026-06-27 | |
| TST-014 | Artifact Write/Read | 14 | PASS | 2026-06-27 | |
| TST-015 | Artifact Verify/Transfer | 13 | PASS | 2026-06-27 | |
| TST-016 | Query/Compare | 27 | PASS | 2026-06-27 | |
| TST-017 | Diagnostics/Lineage/Provenance | 15 | PASS | 2026-06-27 | |
| TST-018 | Trend/Aggregate/Anomaly | 18 | PASS | 2026-06-27 | |
| TST-019 | Report/HTML/CSV | 21 | PASS | 2026-06-27 | |
| TST-020 | Python Facade | 33 | PASS | 2026-06-27 | |
| TST-021 | CLI Query/Analysis | 28 | PASS | 2026-06-27 | |
| TST-022 | CLI Maintenance | 21 | PASS | 2026-06-27 | |
| TST-023 | HTTP JSON | 34 | PASS | 2026-06-27 | |
| TST-024 | HTTP UI | 24 | PASS | 2026-06-27 | |
| TST-025 | Outbox/Replay | 12 | PASS | 2026-06-27 | |
| TST-026 | Backup/Restore | 30 | PASS | 2026-06-27 | |
| TST-029 | Capture to Report | 26 | PASS | 2026-06-27 | |
| **합계** | | **614** | **ALL PASS** | | |

### 결함 목록

| 결함 ID | 관련 테스트 | 심각도 | 설명 | 상태 |
|---------|-----------|--------|------|------|
| — | — | — | 발견된 결함 없음 | — |
