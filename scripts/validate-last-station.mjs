import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (url) => readFile(new URL(url, import.meta.url), 'utf8');
const content = JSON.parse(await read('../src/data/last-station-content.json'));

function parseCsv(input) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const text = input.replace(/^\uFEFF/, '');
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted && character === '"' && text[index + 1] === '"') { cell += '"'; index += 1; }
    else if (character === '"') quoted = !quoted;
    else if (!quoted && character === ',') { row.push(cell); cell = ''; }
    else if (!quoted && character === '\n') { row.push(cell.replace(/\r$/, '')); rows.push(row); row = []; cell = ''; }
    else cell += character;
  }
  if (cell || row.length) { row.push(cell.replace(/\r$/, '')); rows.push(row); }
  return rows;
}

assert.equal(content.strings.length, 100, 'The chapter should retain all 100 string IDs.');
assert.equal(new Set(content.strings.map((entry) => entry.string_id)).size, 100, 'String IDs should remain unique.');
for (const entry of content.strings) {
  for (const field of ['scene_en_GB', 'scene_pt_BR', 'context_en_GB', 'context_pt_BR', 'interlocutor_en_GB', 'interlocutor_pt_BR', 'intent_en_GB', 'intent_pt_BR', 'notes_en_GB', 'notes_pt_BR']) {
    assert.equal(typeof entry[field], 'string', `${entry.string_id} must include ${field}.`);
  }
  if (entry.type === 'exploration') assert.ok(entry.object_en_GB && entry.object_pt_BR, `${entry.string_id} should identify its inspected object in both languages.`);
}

const catalogue = parseCsv(await read('../public/downloads/the-last-station/localization-en-ptbr.csv'));
const [headers, ...rows] = catalogue;
assert.equal(rows.length, content.strings.length, 'Exported catalogue should have one row per displayed entry.');
const exportedById = new Map(rows.map((row) => [row[headers.indexOf('string_id')], Object.fromEntries(headers.map((header, index) => [header, row[index]]))]));
for (const entry of content.strings) {
  const exported = exportedById.get(entry.string_id);
  assert.ok(exported, `Missing exported ${entry.string_id}.`);
  for (const field of headers) assert.equal(exported[field], String(entry[field] ?? ''), `${entry.string_id} export is out of sync for ${field}.`);
}

const glossaryCsv = parseCsv(await read('../public/downloads/the-last-station/glossary.csv'));
assert.equal(glossaryCsv.length - 1, content.glossary.length, 'Exported glossary should match the canonical data.');
const en = await read('../dist/portfolio/the-last-station/index.html');
const pt = await read('../dist/pt-br/portfolio/the-last-station/index.html');
assert.match(en, /<html[^>]*lang="en"/i);
assert.match(pt, /<html[^>]*lang="pt-BR"/i);
assert.match(en, /Narrative sequence/);
assert.match(pt, /Sequência narrativa/);
assert.match(en, /Scene context/);
assert.match(pt, /Contexto da cena/);
assert.match(en, /“Love” is a familiar form of address/);
assert.match(pt, /“Love” é um tratamento familiar/);
assert.match(en, /First translation/);
assert.match(pt, /Primeira tradução/);
assert.match(en, /Ah, já chegou\?/);
assert.match(pt, /Ah, já chegou\?/);
assert.match(en, /href="\/portfolio\/clockwork-menus\/"/);
assert.match(pt, /href="\/pt-br\/portfolio\/clockwork-menus\/"/);
assert.match(en, /lang="en-GB"/);
assert.match(en, /lang="pt-BR"/);
assert.match(pt, /lang="en-GB"/);
assert.match(pt, /lang="pt-BR"/);

console.log('Static case-study test passed: 100 IDs, bilingual narrative metadata, catalogue/glossary sync, HTML language tags, revision examples, sequence filter and localized next-case links.');
