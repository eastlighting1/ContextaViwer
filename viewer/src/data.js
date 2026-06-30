import { DOCUMENTS } from "./catalog.js";

const tableCache = new Map();
const markdownCache = new Map();

const WBS_REMOVED_IDS = new Set([
  "IMP-154", "IMP-155", "IMP-156",
  "TST-027", "TST-028", "TST-030",
  "MIG-001", "MIG-002", "MIG-003", "MIG-004", "MIG-005", "MIG-006",
  "DOC-013", "DOC-014",
]);

const WBS_REPAIRS = {
  "IMP-149": [
    "IMP-149", "구현", "Surface", "CLI", "artifact/maintenance command 구현",
    "`artifact register`, `backup create`, `restore apply`, `recover replay` command를 구현한다.",
    "surfaces/cli/main.py",
  ],
  "IMP-150": [
    "IMP-150", "구현", "Recovery", "복구", "recovery result model 구현",
    "RecoveryResult, BackupResult, RestoreResult, replay-related result model을 구현한다.",
    "recovery/models.py",
  ],
  "TST-006": [
    "TST-006", "검증", "QA", "단위 테스트", "serialization 테스트",
    "payload/json serialize and canonical read tests are added.",
    "tests/contract/test_serialization.py",
  ],
};

function assetUrl(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}

async function fetchText(path) {
  const response = await fetch(assetUrl(path));
  if (!response.ok) throw new Error(`문서를 불러오지 못했습니다 (${response.status})`);
  return response.text();
}

function parseTsv(raw, doc) {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r/g, "");
  const lines = normalized.split("\n").filter(Boolean);
  const sourceHeaders = lines.shift().split("\t");
  const headers = sourceHeaders.filter((header) => !doc.hiddenColumns.includes(header));

  const rows = lines.flatMap((line) => {
    const id = line.split(/[\t`]/)[0];
    if (doc.id === "wbs" && WBS_REMOVED_IDS.has(id)) return [];

    const values = doc.id === "wbs" && WBS_REPAIRS[id]
      ? WBS_REPAIRS[id]
      : line.split("\t");

    const row = {};
    sourceHeaders.forEach((header, index) => {
      if (!doc.hiddenColumns.includes(header)) row[header] = values[index] ?? "";
    });
    return [row];
  });

  return { headers, rows };
}

function linkTraceIds(markdown, target, pattern) {
  return markdown.replace(pattern, (match) => `[${match}](#/${target}/${match})`);
}

function curateMarkdown(raw, id) {
  let content = raw;

  if (id === "test-reports") {
    // 요약 대시보드의 단위 테스트 부분합 오기 정정: 본문 19개 단위 리포트·하단 집계표·pytest
    // 출력이 모두 406으로 일치하므로 375 → 406. 합계 614 는 본문과 정합하므로 그대로 둔다.
    content = content.replace(
      "| 단위 테스트 | 375 | 375 | 0 | 0 | 0 |",
      "| 단위 테스트 | 406 | 406 | 0 | 0 | 0 |",
    );
    content = linkTraceIds(content, "test-cases", /TC-\d{3}-\d{2}/g);
  }

  if (id === "test-cases") {
    // 시나리오 참조 ID 체계 통일(S### → TST-###) 후 시나리오 문서로 추적 링크.
    content = content.replace(/S(\d{3})-\d{2}/g, "TST-$1");
    content = linkTraceIds(content, "test-scenarios", /TST-\d{3}/g);
  }

  return content;
}

export async function loadTable(id) {
  if (tableCache.has(id)) return tableCache.get(id);
  const doc = DOCUMENTS[id];
  const promise = fetchText(doc.path).then((raw) => parseTsv(raw, doc));
  tableCache.set(id, promise);
  return promise;
}

export async function loadMarkdown(id) {
  if (markdownCache.has(id)) return markdownCache.get(id);
  const doc = DOCUMENTS[id];
  const promise = fetchText(doc.path).then((raw) => curateMarkdown(raw, id));
  markdownCache.set(id, promise);
  return promise;
}

// P3: 본문 첫 등장 지점에 용어 정의를 연결할 핵심 용어 화이트리스트.
// 키는 용어사전의 `영문 용어`, 값은 본문에 실제로 등장하는 표기 변형(별칭).
// 너무 일반적인 용어(Run, Report, Metric 등)는 과링크를 피하려 제외한다.
const GLOSSARY_HIGHLIGHT = {
  "Stable Reference": ["StableRef"],
  "Boundary Plane": ["boundary plane"],
  "Truth Ownership": ["truth ownership"],
  "Canonical Contract": ["canonical contract"],
  "Degraded Marker": ["degraded marker"],
  "Honest Degradation": ["honest degradation"],
  "Strict Replay": ["strict replay"],
  "Tolerant Replay": ["tolerant replay"],
  "Replay": [],
  "Lineage": [],
  "Provenance": [],
  "Outbox": [],
  "Quarantine": [],
  "Surface": [],
  "Guest Representation": ["guest representation"],
  "Mapping Policy": ["mapping policy"],
  "Staged Ingest": ["staged ingest"],
  "Scope Preservation": ["scope preservation"],
};

let glossaryHighlightCache = null;
export async function loadGlossaryHighlights() {
  if (glossaryHighlightCache) return glossaryHighlightCache;
  const table = await loadTable("glossary");
  const byEnglish = new Map(table.rows.map((row) => [row["영문 용어"], row]));
  const entries = [];
  for (const [english, aliases] of Object.entries(GLOSSARY_HIGHLIGHT)) {
    const row = byEnglish.get(english);
    if (!row) continue;
    const korean = row["한글 용어"];
    const label = korean ? `${english} · ${korean}` : english;
    for (const form of [english, ...aliases]) {
      entries.push({ form, label, def: row["정의"] });
    }
  }
  entries.sort((a, b) => b.form.length - a.form.length);
  glossaryHighlightCache = entries;
  return entries;
}

export async function loadAllSearchDocuments() {
  const entries = await Promise.all(Object.values(DOCUMENTS).map(async (doc) => {
    if (doc.type === "table") {
      const table = await loadTable(doc.id);
      return {
        id: doc.id,
        text: table.rows.map((row) => Object.values(row).join(" ")).join("\n"),
      };
    }
    return { id: doc.id, text: await loadMarkdown(doc.id) };
  }));
  return Object.fromEntries(entries.map((entry) => [entry.id, entry.text]));
}

export function extractHeadings(markdown) {
  return markdown
    .split("\n")
    .map((line) => line.match(/^(#{2,3})\s+(.+)$/))
    .filter(Boolean)
    .map((match) => ({
      level: match[1].length,
      text: match[2].replace(/[*_`]/g, ""),
      id: headingId(match[2]),
    }));
}

export function headingId(value) {
  const text = String(value).replace(/[*_`]/g, "");
  const traceId = text.match(/(?:TST-\d{3}|TC-\d{3}-\d{2}|TR-\d{3})/i)?.[0];
  if (traceId) return traceId.toUpperCase();
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-|-$/g, "");
}
