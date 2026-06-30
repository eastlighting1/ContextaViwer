import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import mermaid from "mermaid";
import {
  ArrowDown,
  BookOpenText,
  CaretDown,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Code,
  Copy,
  Database,
  DownloadSimple,
  FileText,
  Files,
  List,
  MagnifyingGlass,
  Rows,
  SidebarSimple,
  Table as TableIcon,
  TerminalWindow,
  X,
} from "@phosphor-icons/react";
import { DOCUMENTS, GROUPS, SQL_EXAMPLES } from "./catalog.js";
import {
  extractHeadings,
  headingId,
  loadAllSearchDocuments,
  loadGlossaryHighlights,
  loadMarkdown,
  loadTable,
} from "./data.js";
import { runQuery } from "./db.js";

const PAGE_SIZE = 25;
const TABLE_DOCUMENT_IDS = ["srs", "glossary", "wbs"];

function routeFromHash() {
  const match = window.location.hash.match(/^#\/([^/]+)(?:\/(.+))?/);
  const id = match?.[1] || "overview";
  return {
    id: id === "overview" || DOCUMENTS[id] ? id : "overview",
    anchor: match?.[2] ? decodeURIComponent(match[2]) : null,
  };
}

function navigate(id, anchor) {
  const target = `#/${id}${anchor ? `/${encodeURIComponent(anchor)}` : ""}`;
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = target;
  }
}

function AppIcon({ doc, size = 18 }) {
  if (doc.type === "table") return <TableIcon size={size} weight="duotone" />;
  if (doc.id.startsWith("test-")) return <CheckCircle size={size} weight="duotone" />;
  return <FileText size={size} weight="duotone" />;
}

function Sidebar({ currentId, open, onClose }) {
  return (
    <>
      {open && <button className="sidebar-scrim" aria-label="메뉴 닫기" onClick={onClose} />}
      <aside className={`sidebar ${open ? "is-open" : ""}`}>
        <button className="brand" onClick={() => navigate("overview")}>
          <span className="brand-mark"><Files size={21} weight="fill" /></span>
          <span>
            <strong>Contexta</strong>
            <small>Artifact Viewer</small>
          </span>
        </button>

        <nav className="document-nav" aria-label="산출물 문서">
          <button
            className={`nav-overview ${currentId === "overview" ? "is-active" : ""}`}
            onClick={() => { navigate("overview"); onClose(); }}
          >
            <BookOpenText size={18} weight="duotone" />
            <span>읽기 안내</span>
          </button>
          {GROUPS.map((group) => (
            <section className="nav-group" key={group.id}>
              <header>
                <span>{group.label}</span>
                <small>{group.caption}</small>
              </header>
              {group.documents.map((id) => {
                const doc = DOCUMENTS[id];
                return (
                  <button
                    key={id}
                    className={`nav-document ${currentId === id ? "is-active" : ""}`}
                    onClick={() => { navigate(id); onClose(); }}
                  >
                    <AppIcon doc={doc} />
                    <span>{doc.short}</span>
                    <CaretRight className="nav-caret" size={14} />
                  </button>
                );
              })}
            </section>
          ))}
        </nav>
      </aside>
    </>
  );
}

function Topbar({ currentId, onOpenSidebar, onOpenSearch }) {
  const doc = DOCUMENTS[currentId];
  return (
    <header className="topbar">
      <button className="icon-button mobile-only" onClick={onOpenSidebar} aria-label="문서 메뉴 열기">
        <SidebarSimple size={21} />
      </button>
      <div className="breadcrumbs">
        <span>AI-DLC for Student</span>
        <CaretRight size={13} />
        <strong>{doc?.short || "읽기 안내"}</strong>
      </div>
      <button className="search-trigger" onClick={onOpenSearch}>
        <MagnifyingGlass size={18} />
        <span>전체 문서 검색</span>
        <kbd>⌘ K</kbd>
      </button>
    </header>
  );
}

function Overview() {
  return (
    <main className="overview-page">
      <section className="overview-hero">
        <p className="eyebrow">AI-DLC FOR STUDENT · 실제 적용 후기</p>
        <h1>명세로 시작해<br />검증으로 끝낸 기록</h1>
        <p className="hero-summary">
          Contexta는 연구 과정의 기록·파일·실험 결과를 재현 가능한 증거로 남기는 ML observability 도구입니다.
          이 뷰어는 실제 개발에 사용한 9개 산출물을 발표 흐름에 맞춰 읽을 수 있게 정리했습니다.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => navigate("srs")}>
            SRS부터 읽기 <CaretRight size={17} weight="bold" />
          </button>
        </div>
      </section>

      <section className="reading-path" aria-labelledby="reading-path-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">READING PATH</p>
            <h2 id="reading-path-title">산출물을 읽는 순서</h2>
          </div>
          <p>형식은 달라도 하나의 질문으로 이어집니다.</p>
        </div>
        <div className="path-grid">
          {GROUPS.map((group, index) => (
            <article className="path-card" key={group.id}>
              <div className="path-number">0{index + 1}</div>
              <p className="path-caption">{group.caption}</p>
              <h3>{group.label}</h3>
              <div className="path-documents">
                {group.documents.map((id) => {
                  const doc = DOCUMENTS[id];
                  return (
                    <button key={id} onClick={() => navigate(id)}>
                      <AppIcon doc={doc} size={17} />
                      <span>{doc.short}</span>
                      <CaretRight size={13} />
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="proof-strip">
        <div><strong>96</strong><span>요구사항</span></div>
        <div><strong>100</strong><span>정의된 용어</span></div>
        <div><strong>254</strong><span>큐레이션된 태스크</span></div>
        <div><strong>614</strong><span>통과 테스트</span></div>
        <p>숫자는 규모를 보여주고,<br />문서 간 연결은 맥락을 보여줍니다.</p>
      </section>
    </main>
  );
}

function DocumentHeader({ doc, view, setView }) {
  const group = GROUPS.find((item) => item.documents.includes(doc.id));
  return (
    <header className="document-header">
      <div>
        <p className="eyebrow">{group?.label} · {doc.countLabel}</p>
        <h1>{doc.koreanTitle}</h1>
        <p className="document-title-en">{doc.title}</p>
        <p className="document-description">{doc.description}</p>
      </div>
      {doc.type === "table" && (
        <div className="view-switcher" role="tablist" aria-label="문서 보기 방식">
          <button className={view === "table" ? "is-active" : ""} onClick={() => setView("table")}>
            <Rows size={16} /> 테이블
          </button>
          <button className={view === "sql" ? "is-active" : ""} onClick={() => setView("sql")}>
            <TerminalWindow size={16} /> SQL
          </button>
        </div>
      )}
    </header>
  );
}

function LoadingState({ label = "문서를 정리하고 있습니다" }) {
  return (
    <div className="loading-state">
      <span className="loading-dot" />
      <p>{label}</p>
    </div>
  );
}

function ErrorState({ error }) {
  return (
    <div className="error-state">
      <X size={26} weight="bold" />
      <strong>내용을 표시할 수 없습니다</strong>
      <p>{error?.message || "알 수 없는 오류가 발생했습니다."}</p>
    </div>
  );
}

function FilterSelect({ label, value, options, onChange }) {
  return (
    <label className="filter-select">
      <span>{label}</span>
      <div>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">전체</option>
          {options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <CaretDown size={13} />
      </div>
    </label>
  );
}

function DetailDrawer({ row, onClose }) {
  if (!row) return null;
  const id = row["추적 ID"] || row["번호"] || row["한글 용어"];
  return (
    <>
      <button className="drawer-scrim" aria-label="상세 닫기" onClick={onClose} />
      <aside className="detail-drawer">
        <header>
          <div>
            <p className="eyebrow">ROW DETAIL</p>
            <h2>{id}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="닫기"><X size={20} /></button>
        </header>
        <dl>
          {Object.entries(row).map(([key, value]) => (
            <div key={key}>
              <dt>{key}</dt>
              <dd>{value || <span className="empty-value">비어 있음</span>}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </>
  );
}

function TableDocument({ doc }) {
  const [table, setTable] = useState(null);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ column: null, direction: "asc" });
  const [page, setPage] = useState(1);
  const [selectedRow, setSelectedRow] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setTable(null);
    setError(null);
    setQuery("");
    setFilters({});
    setPage(1);
    loadTable(doc.id)
      .then((result) => { if (!cancelled) setTable(result); })
      .catch((reason) => { if (!cancelled) setError(reason); });
    return () => { cancelled = true; };
  }, [doc.id]);

  const filterOptions = useMemo(() => {
    if (!table) return {};
    return Object.fromEntries(doc.filters.map((column) => [
      column,
      [...new Set(table.rows.map((row) => row[column]).filter(Boolean))].sort((a, b) => a.localeCompare(b, "ko")),
    ]));
  }, [doc.filters, table]);

  const filteredRows = useMemo(() => {
    if (!table) return [];
    const needle = query.trim().toLocaleLowerCase("ko");
    const rows = table.rows.filter((row) => {
      if (needle && !Object.values(row).some((value) => String(value).toLocaleLowerCase("ko").includes(needle))) return false;
      return Object.entries(filters).every(([column, value]) => !value || row[column] === value);
    });
    if (!sort.column) return rows;
    return [...rows].sort((a, b) => {
      const result = String(a[sort.column] || "").localeCompare(String(b[sort.column] || ""), "ko", { numeric: true });
      return sort.direction === "asc" ? result : -result;
    });
  }, [filters, query, sort, table]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const visibleRows = filteredRows.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => setPage(1), [query, filters]);

  function toggleSort(column) {
    setSort((current) => ({
      column,
      direction: current.column === column && current.direction === "asc" ? "desc" : "asc",
    }));
  }

  if (error) return <ErrorState error={error} />;
  if (!table) return <LoadingState />;

  return (
    <section className="table-document">
      <div className="table-toolbar">
        <div className="table-search">
          <MagnifyingGlass size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`${doc.koreanTitle}에서 검색`}
            aria-label={`${doc.koreanTitle} 검색`}
          />
          {query && <button onClick={() => setQuery("")} aria-label="검색어 지우기"><X size={15} /></button>}
        </div>
        <div className="table-filters">
          {doc.filters.map((column) => (
            <FilterSelect
              key={column}
              label={column}
              value={filters[column] || ""}
              options={filterOptions[column] || []}
              onChange={(value) => setFilters((current) => ({ ...current, [column]: value }))}
            />
          ))}
        </div>
      </div>

      <div className="table-meta">
        <span><strong>{filteredRows.length.toLocaleString()}</strong> / {table.rows.length.toLocaleString()} rows</span>
        <span>행을 선택하면 전체 내용을 볼 수 있습니다.</span>
      </div>

      <div className="data-table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              {table.headers.map((header) => (
                <th key={header}>
                  <button onClick={() => toggleSort(header)}>
                    {header}
                    {sort.column === header && <ArrowDown className={sort.direction === "asc" ? "is-ascending" : ""} size={12} />}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, index) => (
              <tr key={`${row["번호"] || row["추적 ID"] || row["한글 용어"]}-${index}`} onClick={() => setSelectedRow(row)}>
                {table.headers.map((header) => (
                  <td key={header} className={String(row[header] || "").length > 80 ? "is-long" : ""}>
                    {row[header] || <span className="empty-cell">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!visibleRows.length && (
          <div className="empty-table">
            <MagnifyingGlass size={25} />
            <p>조건에 맞는 행이 없습니다.</p>
          </div>
        )}
      </div>

      <footer className="pagination">
        <button disabled={page === 1} onClick={() => setPage((value) => value - 1)}><CaretLeft size={16} /> 이전</button>
        <span>{page} / {pageCount}</span>
        <button disabled={page === pageCount} onClick={() => setPage((value) => value + 1)}>다음 <CaretRight size={16} /></button>
      </footer>
      <DetailDrawer row={selectedRow} onClose={() => setSelectedRow(null)} />
    </section>
  );
}

function resultToCsv(result) {
  if (!result) return "";
  const escape = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  return [result.columns.map(escape).join(","), ...result.rows.map((row) => result.columns.map((column) => escape(row[column])).join(","))].join("\n");
}

function SqlConsole() {
  const [tables, setTables] = useState(null);
  const [query, setQuery] = useState(SQL_EXAMPLES[0].query);
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);
  const editorRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all(TABLE_DOCUMENT_IDS.map(async (id) => [DOCUMENTS[id].tableName, await loadTable(id)]))
      .then((entries) => {
        if (!cancelled) {
          setTables(Object.fromEntries(entries));
          setStatus("ready");
        }
      })
      .catch((reason) => { if (!cancelled) { setError(reason); setStatus("error"); } });
    return () => { cancelled = true; };
  }, []);

  async function execute() {
    if (!tables || status === "running") return;
    const started = performance.now();
    setStatus("running");
    setError(null);
    try {
      const output = await runQuery(tables, query);
      output.duration = performance.now() - started;
      setResult(output);
      setStatus("success");
    } catch (reason) {
      setError(reason);
      setStatus("error");
    }
  }

  function downloadCsv() {
    const blob = new Blob([resultToCsv(result)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "contexta-query-result.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  function handleEditorKeyDown(event) {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      execute();
    }
  }

  return (
    <section className="sql-console">
      <div className="sql-intro">
        <div>
          <span className="sql-status"><span /> Browser database</span>
          <h2>산출물에 직접 질문해 보세요</h2>
          <p>SRS, Glossary, WBS가 브라우저 안의 읽기 전용 DuckDB에 등록됩니다. 데이터는 외부로 전송되지 않습니다.</p>
        </div>
        <div className="schema-pills">
          {TABLE_DOCUMENT_IDS.map((id) => <code key={id}>{DOCUMENTS[id].tableName}</code>)}
        </div>
      </div>

      <div className="sql-workbench">
        <div className="sql-editor-panel">
          <header>
            <span><Code size={16} /> query.sql</span>
            <small>Ctrl / ⌘ + Enter</small>
          </header>
          <textarea
            ref={editorRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleEditorKeyDown}
            spellCheck="false"
            aria-label="SQL 쿼리"
          />
          <footer>
            <span>SELECT · WITH · EXPLAIN · SHOW · DESCRIBE</span>
            <button className="run-button" onClick={execute} disabled={!tables || status === "running"}>
              <CaretRight size={16} weight="fill" />
              {status === "running" || status === "loading" ? "준비 중" : "쿼리 실행"}
            </button>
          </footer>
        </div>

        <aside className="query-examples">
          <p>EXAMPLE QUERIES</p>
          {SQL_EXAMPLES.map((example) => (
            <button key={example.label} onClick={() => { setQuery(example.query); editorRef.current?.focus(); }}>
              <Database size={16} weight="duotone" />
              <span>{example.label}</span>
              <CaretRight size={13} />
            </button>
          ))}
          <div className="sql-note">
            <strong>읽기 전용</strong>
            <span>데모 원본을 바꾸는 명령은 실행되지 않습니다.</span>
          </div>
        </aside>
      </div>

      <section className="query-result">
        <header>
          <div>
            <span className={`result-indicator ${status}`} />
            <strong>Query result</strong>
            {result && !error && <small>{result.rows.length} rows · {result.duration.toFixed(1)} ms</small>}
          </div>
          {result?.rows.length > 0 && (
            <button onClick={downloadCsv}><DownloadSimple size={16} /> CSV</button>
          )}
        </header>
        {error ? (
          <pre className="query-error">{error.message}</pre>
        ) : result ? (
          <div className="result-table-wrap">
            <table>
              <thead><tr>{result.columns.map((column) => <th key={column}>{column}</th>)}</tr></thead>
              <tbody>
                {result.rows.map((row, index) => (
                  <tr key={index}>{result.columns.map((column) => <td key={column}>{String(row[column] ?? "")}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="result-placeholder">
            <TerminalWindow size={28} weight="duotone" />
            <p>쿼리를 실행하면 결과가 여기에 표시됩니다.</p>
          </div>
        )}
      </section>
    </section>
  );
}

let mermaidSequence = 0;
mermaid.initialize({
  startOnLoad: false,
  securityLevel: "strict",
  theme: "neutral",
  fontFamily: "Pretendard, Noto Sans KR, sans-serif",
});

function MermaidDiagram({ chart }) {
  const [svg, setSvg] = useState("");
  const [error, setError] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const id = `mermaid-${Date.now()}-${mermaidSequence++}`;
    mermaid.render(id, chart)
      .then((result) => { if (!cancelled) setSvg(result.svg); })
      .catch((reason) => { if (!cancelled) setError(reason); });
    return () => { cancelled = true; };
  }, [chart]);
  if (error) return <pre className="mermaid-error">{chart}</pre>;
  return <div className="mermaid-diagram" dangerouslySetInnerHTML={{ __html: svg }} />;
}

function childrenText(children) {
  if (Array.isArray(children)) return children.map(childrenText).join("");
  if (children && typeof children === "object" && "props" in children) return childrenText(children.props.children);
  return String(children ?? "");
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// P3: 본문 텍스트에서 핵심 용어의 첫 등장을 찾아 <gloss> 노드로 감싸는 rehype 플러그인.
// 코드/링크/제목 안은 건드리지 않고, 같은 용어는 문서당 한 번만 표시한다.
function glossaryHighlightPlugin(entries) {
  const SKIP = new Set(["code", "pre", "a", "h1", "h2", "h3"]);
  return () => (tree) => {
    const used = new Set();

    const splitText = (value) => {
      const out = [];
      let rest = value;
      while (rest) {
        let best = null;
        for (const entry of entries) {
          if (used.has(entry.label)) continue;
          const match = new RegExp(`\\b${escapeRegExp(entry.form)}\\b`, "i").exec(rest);
          if (!match) continue;
          if (best === null || match.index < best.index) {
            best = { index: match.index, text: match[0], ...entry };
          }
        }
        if (!best) { out.push({ type: "text", value: rest }); break; }
        if (best.index > 0) out.push({ type: "text", value: rest.slice(0, best.index) });
        out.push({
          type: "element",
          tagName: "gloss",
          properties: { term: best.label, def: best.def },
          children: [{ type: "text", value: best.text }],
        });
        used.add(best.label);
        rest = rest.slice(best.index + best.text.length);
      }
      return out;
    };

    const visit = (node) => {
      if (!node.children) return;
      const next = [];
      for (const child of node.children) {
        if (child.type === "element") {
          if (!SKIP.has(child.tagName)) visit(child);
          next.push(child);
        } else if (child.type === "text") {
          next.push(...splitText(child.value));
        } else {
          next.push(child);
        }
      }
      node.children = next;
    };

    visit(tree);
  };
}

function GlossaryTerm({ node, children }) {
  const term = node?.properties?.term;
  const def = node?.properties?.def;
  return (
    <span className="gloss-term" tabIndex={0}>
      {children}
      <span className="gloss-popover" role="tooltip">
        <strong>{term}</strong>
        <span>{def}</span>
      </span>
    </span>
  );
}

function MarkdownDocument({ doc, anchor }) {
  const [content, setContent] = useState(null);
  const [error, setError] = useState(null);
  const [glossary, setGlossary] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setContent(null);
    setError(null);
    loadMarkdown(doc.id)
      .then((result) => { if (!cancelled) setContent(result); })
      .catch((reason) => { if (!cancelled) setError(reason); });
    return () => { cancelled = true; };
  }, [doc.id]);

  useEffect(() => {
    let cancelled = false;
    loadGlossaryHighlights().then((entries) => { if (!cancelled) setGlossary(entries); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!content || !anchor) return;
    const timer = window.setTimeout(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [anchor, content]);

  const rehypePlugins = useMemo(
    () => (glossary?.length ? [glossaryHighlightPlugin(glossary)] : []),
    [glossary],
  );

  if (error) return <ErrorState error={error} />;
  if (!content) return <LoadingState />;

  const headings = extractHeadings(content);
  const heading = (Tag) => function MarkdownHeading({ children }) {
    const text = childrenText(children);
    return <Tag id={headingId(text)}>{children}</Tag>;
  };

  return (
    <div className="markdown-layout">
      <article className="markdown-body">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={rehypePlugins}
          components={{
            gloss: GlossaryTerm,
            h1: heading("h1"),
            h2: heading("h2"),
            h3: heading("h3"),
            pre: ({ children }) => children,
            code: ({ className, children }) => {
              const language = /language-(\w+)/.exec(className || "")?.[1];
              const value = String(children).replace(/\n$/, "");
              if (language === "mermaid") return <MermaidDiagram chart={value} />;
              if (!className) return <code>{children}</code>;
              return <pre className={`code-block ${className || ""}`}><code>{children}</code></pre>;
            },
            table: ({ children }) => <div className="markdown-table-wrap"><table>{children}</table></div>,
            a: ({ href, children }) => {
              if (href?.startsWith("#/")) {
                const match = href.match(/^#\/([^/]+)(?:\/(.+))?/);
                return <a href={href} onClick={(event) => { event.preventDefault(); navigate(match[1], match[2]); }}>{children}</a>;
              }
              return <a href={href} target="_blank" rel="noreferrer">{children}</a>;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </article>
      <aside className="table-of-contents">
        <p><List size={15} /> 이 문서의 목차</p>
        <nav>
          {headings.slice(0, 34).map((item, index) => (
            <button
              key={`${item.id}-${index}`}
              className={item.level === 3 ? "is-nested" : ""}
              onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            >
              {item.text}
            </button>
          ))}
        </nav>
      </aside>
    </div>
  );
}

function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [documents, setDocuments] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    inputRef.current?.focus();
    loadAllSearchDocuments().then(setDocuments);
  }, [open]);

  const results = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase("ko");
    if (!needle || !documents) return [];
    return Object.values(DOCUMENTS).flatMap((doc) => {
      const text = documents[doc.id] || "";
      const index = text.toLocaleLowerCase("ko").indexOf(needle);
      if (index < 0 && !`${doc.title} ${doc.koreanTitle}`.toLocaleLowerCase("ko").includes(needle)) return [];
      const start = Math.max(0, index - 55);
      const snippet = index >= 0 ? text.slice(start, start + 170).replace(/[#*|`\n]/g, " ") : doc.description;
      return [{ doc, snippet }];
    });
  }, [documents, query]);

  if (!open) return null;
  return (
    <div className="search-modal" role="dialog" aria-modal="true" aria-label="전체 문서 검색">
      <button className="modal-scrim" onClick={onClose} aria-label="검색 닫기" />
      <div className="search-dialog">
        <header>
          <MagnifyingGlass size={22} />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="요구사항, 용어, 테스트 ID 검색"
          />
          <button onClick={onClose} aria-label="검색 닫기"><X size={19} /></button>
        </header>
        <div className="search-results">
          {!query ? (
            <div className="search-hint">
              <span>예시</span>
              <button onClick={() => setQuery("reproducibility")}>reproducibility</button>
              <button onClick={() => setQuery("REQ-001")}>REQ-001</button>
              <button onClick={() => setQuery("복구")}>복구</button>
            </div>
          ) : !documents ? (
            <LoadingState label="9개 문서를 검색할 준비를 하고 있습니다" />
          ) : results.length ? results.map(({ doc, snippet }) => (
            <button key={doc.id} className="search-result" onClick={() => { navigate(doc.id); onClose(); }}>
              <AppIcon doc={doc} />
              <span><strong>{doc.koreanTitle}</strong><small>{snippet}</small></span>
              <CaretRight size={15} />
            </button>
          )) : (
            <div className="no-results">“{query}”가 포함된 문서를 찾지 못했습니다.</div>
          )}
        </div>
      </div>
    </div>
  );
}

function DocumentPage({ doc, anchor }) {
  const [view, setView] = useState("table");
  useEffect(() => setView("table"), [doc.id]);
  return (
    <main className={`document-page ${doc.type === "markdown" ? "is-markdown" : ""}`}>
      <DocumentHeader doc={doc} view={view} setView={setView} />
      {doc.type === "table"
        ? (view === "table" ? <TableDocument doc={doc} /> : <SqlConsole />)
        : <MarkdownDocument doc={doc} anchor={anchor} />}
    </main>
  );
}

export function App() {
  const [route, setRoute] = useState(routeFromHash);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (!window.location.hash) navigate("overview");
    const onHashChange = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="app-shell">
      <Sidebar currentId={route.id} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Topbar currentId={route.id} onOpenSidebar={() => setSidebarOpen(true)} onOpenSearch={() => setSearchOpen(true)} />
        {route.id === "overview"
          ? <Overview />
          : <DocumentPage doc={DOCUMENTS[route.id]} anchor={route.anchor} />}
      </div>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
