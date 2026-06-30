# Contexta Artifact Viewer

GitHub Pages에서 실행되는 Contexta AI-DLC 산출물 데모 뷰어입니다.

## Local preview

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
```

`dist/` 디렉터리를 정적 호스팅하면 됩니다. 저장소 루트의 Pages workflow는 `main` 브랜치에 push될 때 이 빌드를 자동 배포합니다.

## Demo scope

- 9개 산출물 탐색과 전체 문서 검색
- SRS, Glossary, WBS 테이블 검색·필터·상세 보기
- 브라우저 내부 DuckDB-Wasm 기반 읽기 전용 SQL
- Markdown, GFM table, Mermaid 렌더링
- Test Scenario → Case → Report 추적 링크
