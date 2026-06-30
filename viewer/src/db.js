import * as duckdb from "@duckdb/duckdb-wasm";

let databasePromise;

function quoteIdentifier(value) {
  return `"${String(value).replace(/"/g, '""')}"`;
}

function quoteValue(value) {
  if (value === null || value === undefined || value === "") return "NULL";
  return `'${String(value).replace(/'/g, "''")}'`;
}

async function createDatabase(tables) {
  const bundles = duckdb.getJsDelivrBundles();
  const bundle = await duckdb.selectBundle(bundles);
  const workerUrl = URL.createObjectURL(new Blob([
    `importScripts("${bundle.mainWorker}");`,
  ], { type: "text/javascript" }));
  const worker = new Worker(workerUrl);
  const logger = new duckdb.ConsoleLogger(duckdb.LogLevel.WARNING);
  const db = new duckdb.AsyncDuckDB(logger, worker);
  await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
  URL.revokeObjectURL(workerUrl);
  const connection = await db.connect();

  for (const [name, table] of Object.entries(tables)) {
    const columns = table.headers.map((header) => `${quoteIdentifier(header)} VARCHAR`).join(", ");
    await connection.query(`CREATE TABLE ${quoteIdentifier(name)} (${columns});`);
    for (let offset = 0; offset < table.rows.length; offset += 40) {
      const values = table.rows.slice(offset, offset + 40).map((row) => (
        `(${table.headers.map((header) => quoteValue(row[header])).join(", ")})`
      )).join(", ");
      await connection.query(
        `INSERT INTO ${quoteIdentifier(name)} (${table.headers.map(quoteIdentifier).join(", ")}) VALUES ${values};`,
      );
    }
  }

  return { db, connection };
}

export function initializeDatabase(tables) {
  if (!databasePromise) databasePromise = createDatabase(tables);
  return databasePromise;
}

export function isReadOnlyQuery(query) {
  const normalized = query.trim().replace(/^--.*$/gm, "").trim();
  return /^(SELECT|WITH|EXPLAIN|SHOW|DESCRIBE)\b/i.test(normalized)
    && !/\b(INSERT|UPDATE|DELETE|DROP|ALTER|CREATE|COPY|ATTACH|DETACH|INSTALL|LOAD|CALL)\b/i.test(normalized);
}

export async function runQuery(tables, sql) {
  if (!isReadOnlyQuery(sql)) {
    throw new Error("이 데모에서는 SELECT, WITH, EXPLAIN, SHOW, DESCRIBE 쿼리만 실행할 수 있습니다.");
  }
  const { connection } = await initializeDatabase(tables);
  const result = await connection.query(sql);
  const columns = result.schema.fields.map((field) => field.name);
  const rows = result.toArray().map((row) => {
    const json = typeof row.toJSON === "function" ? row.toJSON() : row;
    return Object.fromEntries(columns.map((column) => {
      const value = json[column];
      return [column, typeof value === "bigint" ? value.toString() : value];
    }));
  });
  return { columns, rows };
}
