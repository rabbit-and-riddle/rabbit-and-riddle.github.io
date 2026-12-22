import { readFile, writeFile } from 'node:fs/promises';

const sourceUrl = new URL('../src/data/last-station-content.json', import.meta.url);
const content = JSON.parse(await readFile(sourceUrl, 'utf8'));
const outputDirectory = new URL('../public/downloads/the-last-station/', import.meta.url);

const fields = [
  'string_id', 'chapter', 'sequence_id', 'scene_en_GB', 'scene_pt_BR', 'type', 'speaker',
  'interlocutor_en_GB', 'interlocutor_pt_BR', 'context_en_GB', 'context_pt_BR',
  'intent_en_GB', 'intent_pt_BR', 'object_en_GB', 'object_pt_BR', 'en_GB', 'pt_BR',
  'notes_en_GB', 'notes_pt_BR', 'status',
];
const encode = (value) => {
  const text = String(value ?? '');
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};
const csv = [fields.join(','), ...content.strings.map((entry) => fields.map((field) => encode(entry[field])).join(','))].join('\r\n') + '\r\n';
const glossary = ['en_GB,pt_BR,status', ...content.glossary.map((entry) => [entry.en_GB, entry.pt_BR, entry.status].map(encode).join(','))].join('\r\n') + '\r\n';
const outputs = [
  [new URL('localization-en-ptbr.csv', outputDirectory), `\uFEFF${csv}`],
  [new URL('glossary.csv', outputDirectory), `\uFEFF${glossary}`],
];

if (process.argv.includes('--check')) {
  for (const [url, expected] of outputs) {
    const actual = await readFile(url, 'utf8');
    if (actual !== expected) throw new Error(`${url.pathname} is out of sync with src/data/last-station-content.json. Run npm run sync:last-station.`);
  }
  console.log(`Export sync passed for ${content.strings.length} strings and ${content.glossary.length} glossary terms.`);
} else {
  await Promise.all(outputs.map(([url, value]) => writeFile(url, value, 'utf8')));
  console.log(`Exported ${content.strings.length} strings and ${content.glossary.length} glossary terms from src/data/last-station-content.json.`);
}
