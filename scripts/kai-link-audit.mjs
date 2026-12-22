#!/usr/bin/env node
// Ask Kai (the docs chatbot) a set of questions and check every link it gives.
//
//   node scripts/kai-link-audit.mjs [--base https://help.keboola.com] [--dist dist]
//                                   [--questions file.txt] [--out answers.json]
//
// --questions reads one question per line instead of the built-in list;
// --out saves each question with its answer text and links.
//
// Each question spends AI quota on the shared token, and /api/chat allows 20
// questions per IP in 10 minutes, so keep the list at 20 or fewer. For a
// help.keboola.com link it checks the live URL and, with --dist, the local
// build (redirect pages count). Exits 1 when a link is broken
// or a question got no answer.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const BASE = opt('--base', 'https://help.keboola.com').replace(/\/$/, '');
const DIST = opt('--dist', '');
const QUESTIONS_FILE = opt('--questions', '');
const OUT = opt('--out', '');

const BUILT_IN = [
  'How does CDC work in Keboola? Is it based on Debezium?',
  'How do I set up the MS SQL extractor with CDC mode?',
  'How do I set up PostgreSQL log-based CDC?',
  'How do I load data incrementally from MySQL?',
  'How do I create a Snowflake SQL transformation?',
  'How do I run a dbt project in Keboola?',
  'How do I schedule a flow to run every hour?',
  'How do I share a bucket with another project?',
  'What is the difference between a workspace and a transformation?',
  'How do I write data to Google BigQuery?',
  'How do I extract data from Google Analytics 4?',
  'How do I create a Storage API token with limited access?',
  'How do I set up notifications when a job fails?',
  'How does pay-as-you-go billing work and what is a PPU?',
  'How do I build a Streamlit data app?',
  'How do I use branches for development in Keboola?',
  'How do I send data to Salesforce?',
  'How does Kai, the AI assistant, work and what does it cost?',
  'How do I read e-mail attachments with the IMAP connector query syntax?',
  'How do I use the AWS Cost and Usage Reports connector?',
];
const QUESTIONS = QUESTIONS_FILE
  ? readFileSync(QUESTIONS_FILE, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)
  : BUILT_IN;

// Markdown links and bare keboola.com URLs in the answer text.
const TEXT_LINK = /\]\((\/[^)\s]+)\)|https?:\/\/[a-z0-9.-]*keboola\.com[^\s)\]"'>`]*/gi;

async function ask(question) {
  const res = await fetch(`${BASE}/api/chat`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: BASE, 'user-agent': 'docs-link-audit' },
    body: JSON.stringify({ message: question }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`); // 429 past the limit, 5xx: not an answer
  let text = '';
  let sources = [];
  for (const line of (await res.text()).split('\n')) {
    if (!line.startsWith('data: ')) continue;
    const ev = JSON.parse(line.slice(6));
    if (ev.type === 'text-delta') text += ev.text;
    if (ev.type === 'sources') sources = ev.items.map((i) => i.url);
    if (ev.type === 'error') throw new Error(ev.message);
  }
  const inText = [...text.matchAll(TEXT_LINK)].map((m) => (m[1] ? BASE + m[1] : m[0].replace(/[.,;:!?*]+$/, '')));
  return { text, sources, inText };
}

async function check(url) {
  const problems = [];
  try {
    const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'docs-link-audit' } });
    if (res.status !== 200) problems.push(`live ${res.status}`);
  } catch (e) {
    problems.push(`live ${e.message}`);
  }
  const u = new URL(url);
  if (DIST && u.hostname === 'help.keboola.com') {
    const isFile = /\.[a-z0-9]+$/i.test(u.pathname);
    const file = isFile ? `${DIST}${u.pathname}` : `${DIST}${u.pathname.replace(/\/$/, '')}/index.html`;
    if (!existsSync(file)) problems.push('missing from build');
  }
  return problems;
}

const links = new Map();
const answers = [];
let failed = 0;
for (const q of QUESTIONS) {
  try {
    const a = await ask(q);
    answers.push({ q, ...a });
    for (const url of [...a.sources, ...a.inText]) links.set(url, [...(links.get(url) ?? []), q]);
    process.stdout.write('.');
  } catch (e) {
    failed++;
    console.log(`\n! ${q}: ${e.message}`);
  }
}
if (OUT) writeFileSync(OUT, JSON.stringify(answers, null, 1));
console.log(`\n${links.size} distinct links from ${QUESTIONS.length} questions`);

let broken = 0;
for (const [url, qs] of links) {
  const problems = await check(url);
  if (!problems.length) continue;
  broken++;
  console.log(`BROKEN ${url} (${problems.join(', ')}) from: ${qs[0]}`);
}
if (failed) console.log(`${failed} of ${QUESTIONS.length} questions got no answer`);
console.log(broken ? `${broken} broken` : 'all links found resolve');
process.exit(broken || failed ? 1 : 0);
