/**
 * Import SC-300 practice-quiz markdown from the repo's "question bank/" tree
 * into the seed bank (supabase/seed/content/mcq.json).
 *
 * Adapted from the DP-600 study app's tools/import/md-quiz.ts. The shared,
 * exam-agnostic machinery is kept verbatim in spirit: stable UUIDv5 ids (so
 * re-running is idempotent), length caps, the module/path/order tag scheme,
 * and the answer-letter-distribution linter. The parser is tuned to the
 * SC-300 house format and the MODULES table is SC-300's 18 modules.
 *
 * Source format (one file per Microsoft Learn module), e.g.:
 *
 *   # SC-300 — Module 1: Implement initial configuration of Microsoft Entra ID
 *
 *   - **Learning path:** [..](..)
 *   - **Module:** [implement-initial-configuration-of-azure-active-directory](..)   ← bold + linked
 *     — or —
 *   - Module: implement-manage-external-identities                                  ← plain + bare
 *   - Units covered: …
 *
 *   ## Questions
 *   **Q1.** <question>
 *   - A. <option>
 *   - B. <option>
 *   - C. <option>
 *   - D. <option>
 *   …
 *
 *   ## Answer key
 *   **Q1: B.** <rationale>
 *   - A: <why A is wrong>. C: … D: …
 *   - Source: [<title>](<url>)
 *
 * The domain is NOT stated in the file — it is derived from the module slug via
 * MODULES → primaryPath → PATH_DOMAIN (LP1's modules all resolve to
 * user-identities). Every question becomes a four-option `mcq` filed at
 * difficulty 2 (the files are flat exam-style sets with no recall/scenario
 * split). IDs are UUIDv5 over "<idStem>#<question number>".
 *
 * Usage:
 *   pnpm -C tools import:md               # write the seed file
 *   pnpm -C tools import:md -- --dry-run  # report only, write nothing
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOLS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = resolve(TOOLS_DIR, '..');
// The authored markdown lives in "question bank/<LP*>/<module>.md" at the repo
// root (note the space). Scanned recursively so every learning-path subfolder
// is picked up.
const KNOWLEDGE_DIR = resolve(REPO_ROOT, 'question bank');
const CONTENT_DIR = resolve(REPO_ROOT, 'supabase', 'seed', 'content');

type Domain =
  | 'user-identities'
  | 'authentication-access'
  | 'workload-identities'
  | 'identity-governance';

/** Learning-path id (exams.config.json → learningPaths) → skill-area domain. */
const PATH_DOMAIN: Record<string, Domain> = {
  idmgmt: 'user-identities',
  authaccess: 'authentication-access',
  appaccess: 'workload-identities',
  governance: 'identity-governance',
};

interface ModuleInfo {
  title: string;
  paths: string[];
  primaryPath: string;
  /** Stem the question ids are hashed from — pinned so renaming a file keeps ids. */
  idStem: string;
  /** Study-order number across the whole bank; drives the `order:` tag. */
  order: number;
}

/**
 * The 18 SC-300 modules, keyed by the Learn module slug. Titles, slugs, paths
 * and order follow the four SC-300-aligned learning paths on Microsoft Learn
 * (see docs/question-bank/MODULES.md). `topic` becomes the module title.
 */
const MODULES: Record<string, ModuleInfo> = {
  // Path idmgmt → user-identities
  'implement-initial-configuration-of-azure-active-directory': {
    title: 'Implement initial configuration of Microsoft Entra ID',
    paths: ['idmgmt'], primaryPath: 'idmgmt', order: 1,
    idStem: 'SC-300_implement-initial-configuration-of-azure-active-directory',
  },
  'create-configure-manage-identities': {
    title: 'Create, configure, and manage identities',
    paths: ['idmgmt'], primaryPath: 'idmgmt', order: 2,
    idStem: 'SC-300_create-configure-manage-identities',
  },
  'implement-manage-external-identities': {
    title: 'Implement and manage external identities',
    paths: ['idmgmt'], primaryPath: 'idmgmt', order: 3,
    idStem: 'SC-300_implement-manage-external-identities',
  },
  'implement-manage-hybrid-identity': {
    title: 'Implement and manage hybrid identity',
    paths: ['idmgmt'], primaryPath: 'idmgmt', order: 4,
    idStem: 'SC-300_implement-manage-hybrid-identity',
  },
  // Path authaccess → authentication-access
  'secure-aad-users-with-mfa': {
    title: 'Secure Microsoft Entra users with multifactor authentication',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 5,
    idStem: 'SC-300_secure-aad-users-with-mfa',
  },
  'manage-user-authentication': {
    title: 'Manage user authentication',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 6,
    idStem: 'SC-300_manage-user-authentication',
  },
  'plan-implement-administer-conditional-access': {
    title: 'Plan, implement, and administer Conditional Access',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 7,
    idStem: 'SC-300_plan-implement-administer-conditional-access',
  },
  'manage-azure-active-directory-identity-protection': {
    title: 'Manage Microsoft Entra Identity Protection',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 8,
    idStem: 'SC-300_manage-azure-active-directory-identity-protection',
  },
  'implement-access-management-for-azure-resources': {
    title: 'Implement access management for Azure resources',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 9,
    idStem: 'SC-300_implement-access-management-for-azure-resources',
  },
  'deploy-configure-microsoft-entra-global-secure-access': {
    title: 'Deploy and Configure Microsoft Entra Global Secure Access',
    paths: ['authaccess'], primaryPath: 'authaccess', order: 10,
    idStem: 'SC-300_deploy-configure-microsoft-entra-global-secure-access',
  },
  // Path appaccess → workload-identities
  'plan-design-integration-of-enterprise-apps-for-sso': {
    title: 'Plan and design the integration of enterprise apps for SSO',
    paths: ['appaccess'], primaryPath: 'appaccess', order: 11,
    idStem: 'SC-300_plan-design-integration-of-enterprise-apps-for-sso',
  },
  'implement-monitor-integration-of-enterprise-apps-for-sso': {
    title: 'Implement and monitor the integration of enterprise apps for SSO',
    paths: ['appaccess'], primaryPath: 'appaccess', order: 12,
    idStem: 'SC-300_implement-monitor-integration-of-enterprise-apps-for-sso',
  },
  'implement-app-registration': {
    title: 'Implement app registration',
    paths: ['appaccess'], primaryPath: 'appaccess', order: 13,
    idStem: 'SC-300_implement-app-registration',
  },
  'register-apps-use-microsoft-entra-id': {
    title: 'Register apps using Microsoft Entra ID',
    paths: ['appaccess'], primaryPath: 'appaccess', order: 14,
    idStem: 'SC-300_register-apps-use-microsoft-entra-id',
  },
  // Path governance → identity-governance
  'plan-implement-entitlement-management': {
    title: 'Plan and implement entitlement management',
    paths: ['governance'], primaryPath: 'governance', order: 15,
    idStem: 'SC-300_plan-implement-entitlement-management',
  },
  'plan-implement-manage-access-review': {
    title: 'Plan, implement, and manage access review',
    paths: ['governance'], primaryPath: 'governance', order: 16,
    idStem: 'SC-300_plan-implement-manage-access-review',
  },
  'plan-implement-privileged-access': {
    title: 'Plan and implement privileged access',
    paths: ['governance'], primaryPath: 'governance', order: 17,
    idStem: 'SC-300_plan-implement-privileged-access',
  },
  'monitor-maintain-azure-active-directory': {
    title: 'Monitor and maintain Microsoft Entra ID',
    paths: ['governance'], primaryPath: 'governance', order: 18,
    idStem: 'SC-300_monitor-maintain-azure-active-directory',
  },
};

/** Title → slug index, for files whose "Module:" slug is missing or unknown. */
const TITLE_TO_SLUG = new Map<string, string>(
  Object.entries(MODULES).map(([slug, info]) => [normalizeTitle(info.title), slug]),
);

const LIMITS = { mcqQuestion: 600, mcqOption: 240, explanation: 1200 } as const;

/** Every imported item is a four-option MCQ; the files carry no difficulty signal. */
const DIFFICULTY: 1 | 2 | 3 = 2;

interface ParsedQuestion {
  number: number;
  prompt: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
}

interface ParsedAnswer {
  number: number;
  verdict: string; // 'A'–'D'
  explanation: string;
}

interface BankItem {
  id: string;
  type: 'mcq';
  domain: Domain;
  topic: string;
  difficulty: 1 | 2 | 3;
  source: 'bank';
  tags: string[];
  content: Record<string, unknown>;
}

const warnings: string[] = [];
const warn = (msg: string): void => {
  warnings.push(msg);
};

/** RFC 4122 §4.3 name-based UUIDv5 (SHA-1), so ids are stable across runs. */
function uuidv5(name: string, namespace: string): string {
  const nsBytes = Buffer.from(namespace.replace(/-/g, ''), 'hex');
  const hash = createHash('sha1').update(nsBytes).update(Buffer.from(name, 'utf8')).digest();
  const bytes = Buffer.from(hash.subarray(0, 16));
  bytes[6] = (bytes[6]! & 0x0f) | 0x50; // version 5
  bytes[8] = (bytes[8]! & 0x3f) | 0x80; // RFC 4122 variant
  const hex = bytes.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Fixed namespace for this bank — arbitrary but must never change. */
const NS = '6f9619ff-8b86-d011-b42d-00c04fc964ff';

/** Strip the markdown the schemas forbid and list markers, leaving plain text. */
function plain(md: string): string {
  return md
    .replace(/^\s*[-*]\s+/gm, '') // drop list-item markers (distractor/source bullets)
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[(.+?)\]\((.+?)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTitle(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function capped(value: string, limit: number, label: string): string {
  if (value.length <= limit) return value;
  warn(`${label}: ${value.length} chars exceeds ${limit}; truncated at a word boundary`);
  const cut = value.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * The module slug appears as a bullet in one of these shapes:
 *   - **Module:** [implement-...](url)      (bold + linked)
 *   - Module: implement-...                  (plain + bare)
 *   - **Learn module:** implement-...
 */
function parseModuleSlug(body: string): string | undefined {
  return body.match(/^\s*-?\s*\*{0,2}(?:Learn module|Module):\*{0,2}\s*\[?([a-z0-9][a-z0-9-]+)\]?/im)?.[1];
}

/** "# SC-300 — Module 3: Implement and manage external identities" → the title part. */
function parseHeadingTitle(body: string): string | undefined {
  const heading = body.match(/^#\s+(.+)$/m)?.[1];
  if (!heading) return undefined;
  const afterColon = heading.match(/Module\s*\d+\s*[:–—-]\s*(.+)$/i)?.[1];
  return plain(afterColon ?? heading);
}

/** Resolve the module (hence topic + domain + tags) for a file. */
function resolveModule(file: string, body: string): { slug?: string; info?: ModuleInfo; topic: string } {
  const slug = parseModuleSlug(body);
  if (slug && MODULES[slug]) return { slug, info: MODULES[slug], topic: MODULES[slug]!.title };

  // Fall back to the file heading's title.
  const headingTitle = parseHeadingTitle(body);
  const bySlugMiss = slug && !MODULES[slug] ? ` (module "${slug}" is not in MODULES)` : '';
  if (headingTitle) {
    const viaTitle = TITLE_TO_SLUG.get(normalizeTitle(headingTitle));
    if (viaTitle) return { slug: viaTitle, info: MODULES[viaTitle], topic: MODULES[viaTitle]!.title };
  }
  warn(`${file}: could not map to a known module${bySlugMiss}; filing under the file heading with no path/domain tag`);
  return { slug, info: undefined, topic: headingTitle ?? file.replace(/\.md$/, '') };
}

function parseQuestions(body: string, file: string): ParsedQuestion[] {
  const start = body.match(/^##\s+Questions\s*$/im);
  if (!start) {
    warn(`${file}: no "## Questions" section; skipped`);
    return [];
  }
  const end = body.match(/^##\s+Answer key/im)?.index ?? body.length;
  const chunk = body.slice(start.index! + start[0].length, end);

  const out: ParsedQuestion[] = [];
  const qRe = /^\*\*Q(\d+)\.\*\*\s*([\s\S]*?)(?=^\*\*Q\d+\.\*\*|$(?![\s\S]))/gm;
  for (const m of chunk.matchAll(qRe)) {
    const number = Number(m[1]);
    const raw = m[2]!.trim();
    // Options may be written as "- A. foo" (dash list) or "A. foo".
    const optRe = /^\s*(?:-\s*)?([A-D])\.\s+(.+)$/gm;
    const options = {} as Record<'A' | 'B' | 'C' | 'D', string>;
    let promptEnd = raw.length;
    for (const o of raw.matchAll(optRe)) {
      if (o.index! < promptEnd) promptEnd = o.index!;
      options[o[1] as 'A'] = plain(o[2]!);
    }
    const missing = (['A', 'B', 'C', 'D'] as const).filter((k) => !options[k]);
    if (missing.length > 0) {
      warn(`${file} Q${number}: missing option(s) ${missing.join(', ')}; skipped`);
      continue;
    }
    out.push({ number, prompt: plain(raw.slice(0, promptEnd)), options });
  }
  return out;
}

function parseAnswers(body: string, file: string): Map<number, ParsedAnswer> {
  const map = new Map<number, ParsedAnswer>();
  const keyStart = body.match(/^##\s+Answer key.*$/im);
  if (!keyStart) {
    warn(`${file}: no "## Answer key" section; every question in this file is unanswerable`);
    return map;
  }
  const chunk = body.slice(keyStart.index! + keyStart[0].length);
  // "**Q1: B.** rationale" or "**Q1. B.** rationale" (colon or period after the
  // number), optionally with the answer restated after a dash. Rationale runs to
  // the next answer, the next "## " heading, a "---" rule, or end of input.
  const re =
    /^\*\*Q(\d+)[.:]\s*([A-D])(?:\s*[—–-]\s*[^*\n]*?)?\.?\*\*\s*([\s\S]*?)(?=^\*\*Q\d+[.:]|^##\s|^---|$(?![\s\S]))/gm;
  for (const m of chunk.matchAll(re)) {
    const number = Number(m[1]);
    map.set(number, { number, verdict: m[2]!, explanation: plain(m[3] ?? '') });
  }
  return map;
}

function buildItems(file: string, relDir: string, body: string): BankItem[] {
  const { slug, info, topic } = resolveModule(file, body);

  const orderTag = info ? `order:${info.order}` : undefined;
  const pathTags = (info?.paths ?? []).map((p) => `path:${p}`);
  const moduleTag = slug ? `module:${slug}` : undefined;
  const primaryPathTag = info?.primaryPath ? `primary-path:${info.primaryPath}` : undefined;
  const domain: Domain | undefined = info ? PATH_DOMAIN[info.primaryPath] : undefined;
  if (!domain) {
    warn(`${file}: no domain (unmapped module); items skipped. Put it under a known module in MODULES.`);
    return [];
  }

  const questions = parseQuestions(body, file);
  const answers = parseAnswers(body, file);
  const items: BankItem[] = [];

  for (const q of questions) {
    const a = answers.get(q.number);
    if (!a) {
      warn(`${file} Q${q.number}: no answer-key entry; skipped`);
      continue;
    }
    if (!/^[A-D]$/.test(a.verdict)) {
      warn(`${file} Q${q.number}: answer "${a.verdict}" is not A–D; skipped`);
      continue;
    }
    const id = uuidv5(`${info!.idStem}#${q.number}`, NS);
    const tags = [
      domain,
      slugify(topic),
      `level-${DIFFICULTY}`,
      ...(orderTag ? [orderTag] : []),
      ...(moduleTag ? [moduleTag] : []),
      ...pathTags,
      ...(primaryPathTag ? [primaryPathTag] : []),
    ];
    const options = Object.fromEntries(
      (['A', 'B', 'C', 'D'] as const).map((k) => [
        k,
        capped(q.options[k], LIMITS.mcqOption, `${relDir}/${file} Q${q.number} option ${k}`),
      ]),
    ) as Record<'A' | 'B' | 'C' | 'D', string>;

    items.push({
      id,
      type: 'mcq',
      domain,
      topic,
      difficulty: DIFFICULTY,
      source: 'bank',
      tags,
      content: {
        question: capped(q.prompt, LIMITS.mcqQuestion, `${relDir}/${file} Q${q.number} question`),
        options,
        correct: a.verdict,
        explanation: capped(a.explanation, LIMITS.explanation, `${relDir}/${file} Q${q.number} explanation`),
      },
    });
  }
  return items;
}

/**
 * Correct-answer distribution linter. Warns when one letter is correct in more
 * than 40% of items (from 5), or never correct (from 8) — a skewed key lets a
 * learner guess their way up the score.
 */
function answerSpread(items: BankItem[], label: string): string {
  const letters = (['A', 'B', 'C', 'D'] as const).map(
    (l) => [l, items.filter((i) => i.content.correct === l).length] as const,
  );
  if (items.length >= 5) {
    for (const [l, n] of letters) {
      if (n / items.length > 0.4) warn(`${label}: ${l} is correct in ${n} of ${items.length} items (> 40%) — rebalance`);
      if (items.length >= 8 && n === 0) warn(`${label}: ${l} is never the correct answer — rebalance`);
    }
  }
  return letters.map(([l, n]) => `${l} ${n}`).join(' · ');
}

/** Recursively collect "<relDir>/<file>" markdown paths under question bank/. */
function walk(dir: string, rel = ''): Array<{ abs: string; relDir: string; file: string }> {
  const out: Array<{ abs: string; relDir: string; file: string }> = [];
  for (const entry of readdirSync(dir).sort()) {
    const abs = join(dir, entry);
    if (statSync(abs).isDirectory()) {
      out.push(...walk(abs, rel ? `${rel}/${entry}` : entry));
    } else if (entry.endsWith('.md') && entry !== 'README.md') {
      out.push({ abs, relDir: rel || '.', file: entry });
    }
  }
  return out;
}

function main(): void {
  const dryRun = process.argv.includes('--dry-run');

  let files: Array<{ abs: string; relDir: string; file: string }>;
  try {
    files = walk(KNOWLEDGE_DIR);
  } catch {
    files = [];
  }

  if (files.length === 0) {
    console.log(`No .md quiz files under ${KNOWLEDGE_DIR} — the bank is empty.`);
    if (dryRun) return console.log('--dry-run: no files written.');
    writeFileSync(resolve(CONTENT_DIR, 'mcq.json'), '[]\n');
    return console.log('Wrote 0 → supabase/seed/content/mcq.json');
  }

  const all: BankItem[] = [];
  for (const { abs, relDir, file } of files) {
    const items = buildItems(file, relDir, readFileSync(abs, 'utf8'));
    console.log(
      `${`${relDir}/${file}`.padEnd(52).slice(0, 52)} ${String(items.length).padStart(3)} items  → ${items[0]?.domain ?? '—'}`,
    );
    if (items.length > 0) console.log(`${''.padEnd(52)} answers ${answerSpread(items, `${relDir}/${file}`)}`);
    all.push(...items);
  }

  // Duplicate-id guard (repeated question numbers under one module).
  const seen = new Set<string>();
  for (const item of all) {
    if (seen.has(item.id)) warn(`duplicate id ${item.id} — check for repeated question numbers`);
    seen.add(item.id);
  }

  // The same question twice in one module — usually a pasted repeat.
  const prompts = new Map<string, string>();
  for (const item of all) {
    const key = `${item.topic}|${String(item.content.question).toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const other = prompts.get(key);
    if (other) warn(`"${item.topic}": items ${other} and ${item.id} ask the same question`);
    prompts.set(key, item.id);
  }

  console.log(`\nTotal: ${all.length} mcq`);
  console.log(`  answers ${answerSpread(all, 'whole bank')}`);
  const byDomain = new Map<string, number>();
  for (const i of all) byDomain.set(i.domain, (byDomain.get(i.domain) ?? 0) + 1);
  for (const [d, n] of [...byDomain].sort()) console.log(`  ${d.padEnd(22)} ${n}`);

  if (warnings.length > 0) {
    console.log(`\n${warnings.length} warning(s):`);
    for (const w of warnings) console.log(`  ! ${w}`);
  }

  if (dryRun) return console.log('\n--dry-run: no files written.');
  writeFileSync(resolve(CONTENT_DIR, 'mcq.json'), `${JSON.stringify(all, null, 2)}\n`);
  console.log(`\nWrote ${all.length} → supabase/seed/content/mcq.json`);
  console.log('code-review.json left untouched (no code snippets in the source files).');
}

main();
