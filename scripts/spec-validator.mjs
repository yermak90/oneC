import { readFileSync, readdirSync, statSync } from "fs";
import { join } from "path";

const SPEC = JSON.parse(readFileSync("spec/onec_spec.v1.json", "utf8"));

function walk(dir) {
  const files = readdirSync(dir);
  return files.flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function grep(files, pattern) {
  const rx = new RegExp(pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  return files.some(p => {
    const ext = p.split(".").pop();
    if (!["ts","tsx","js","json","yml","yaml","prisma"].includes(ext)) return false;
    try { return rx.test(readFileSync(p, "utf8")); } catch { return false; }
  });
}

const codeFiles = walk("apps").concat(walk("packages")).concat(walk("prisma").concat(["prisma/schema.prisma"]));

// 1) Проверка базовой инфраструктуры
const infraChecks = [
  ["NestJS bootstrap", "apps/api/src/main.ts"],
  ["Swagger/OpenAPI", "apps/api/src/main.ts"],
  ["Prisma schema", "prisma/schema.prisma"],
  ["Web client", "apps/web/index.html"]
].map(([name, path]) => ({ name, ok: statSync(path, { throwIfNoEntry: false })?.isFile?.() || false }));

// 2) Проверка ENUMS/CONSTANTS в schema.prisma
const enums = (SPEC.enums || []).map(e => e.name);
const enumChecks = enums.map(n => ({ name:`enum:${n}`, ok: grep(codeFiles, `enum ${n}`) }));

// 3) Каталоги / Документы / Регистры по упоминаниям в коде
const catalogs = (SPEC.catalogs || []).map(c => c.name);
const documents = (SPEC.documents || []).map(d => d.name);
const registers = (SPEC.registers || []).map(r => r.name);

const catChecks = catalogs.map(n => ({ name:`catalog:${n}`, ok: grep(codeFiles, n) }));
const docChecks = documents.map(n => ({ name:`document:${n}`, ok: grep(codeFiles, n) }));
const regChecks = registers.map(n => ({ name:`register:${n}`, ok: grep(codeFiles, n) }));

// 4) Быстрый smoke по OpenAPI (если сгенерён)
let openapiOk = false;
try {
  const openapi = JSON.parse(readFileSync("apps/api/openapi.json","utf8"));
  openapiOk = !!openapi?.paths;
} catch { /* no-op */ }

const report = {
  summary: {
    infra_ok: infraChecks.every(c=>c.ok),
    enums_ok: enumChecks.every(c=>c.ok),
    catalogs_coverage: catChecks.filter(c=>c.ok).length + "/" + catChecks.length,
    documents_coverage: docChecks.filter(c=>c.ok).length + "/" + docChecks.length,
    registers_coverage: regChecks.filter(c=>c.ok).length + "/" + regChecks.length,
    openapi_present: openapiOk
  },
  details: {
    infra: infraChecks,
    enums: enumChecks,
    catalogs: catChecks,
    documents: docChecks,
    registers: regChecks
  }
};

const missing = [...infraChecks, ...enumChecks, ...catChecks, ...docChecks, ...regChecks].filter(x=>!x.ok);
if (missing.length) {
  console.error("SPEC CHECK: FAIL\nMissing/Not found:", missing);
  console.log(JSON.stringify(report, null, 2));
  process.exit(1);
} else {
  console.log("SPEC CHECK: OK");
  console.log(JSON.stringify(report, null, 2));
}