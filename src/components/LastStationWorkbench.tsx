import { useEffect, useMemo, useState } from "react";
import { localizationStrings, type GlossaryTerm, type LocalizationString } from "@/lib/last-station-data";
import type { Language } from "@/lib/i18n-data";

type Labels = {
  samples: string;
  source: string; target: string; chapter: string; scene: string; sequence: string; allSequences: string;
  speaker: string; type: string; interlocutor: string; intent: string; inspectedObject: string;
  dialogue: string; exploration: string; search: string; allSpeakers: string; allTypes: string;
  unspecified: string; speakerControl: string; stringContext: string; notes: string; noNotes: string; original: string;
  firstTranslation: string; revisedTranslation: string; rationale: string; revisionNotice: string;
  translation: string; compare: string; focus: string; showEnglish: string; showPortuguese: string;
  characters: string; expansion: string; reduction: string; equalLength: string;
  resultCount: string; entry: string; page: string; previous: string; next: string; noResults: string;
  glossary: string; glossarySearch: string; term: string; projectTerm: string; status: string;
  alphabetical: string; statusDraft: string; statusProvisional: string; decimalLocale: string;
  demoLabel: string; demoButtonEn: string; demoButtonPt: string; demoNotice: string;
};

const pageSize = 8;
const codePointLength = (value: string) => Array.from(value).length;

function speakerName(value: string, language: Language, labels: Labels) {
  if (!value) return labels.unspecified;
  if (language === "pt" && value === "Central") return labels.speakerControl;
  if (language === "en") {
    if (value === "Passageiro") return "Passenger";
    if (value === "Mulher") return "Woman";
    if (value === "Central") return "Control";
  }
  return value;
}

function typeName(value: string, labels: Labels) {
  return value === "dialogue" ? labels.dialogue : labels.exploration;
}

function statusName(value: string, labels: Labels) {
  return value === "draft_review" ? labels.statusDraft : value.replaceAll("_", " ");
}

function EntryText({ value }: { value: string }) {
  const parts = value.split(/(\{[^}]+\})/g);
  return <>{parts.map((part, index) => part.startsWith("{") && part.endsWith("}") ? <code key={index}>{part}</code> : <span key={index}>{part}</span>)}</>;
}

function CharacterDifference({ entry, labels }: { entry: LocalizationString; labels: Labels }) {
  const source = codePointLength(entry.en_GB);
  const target = codePointLength(entry.pt_BR);
  const delta = target - source;
  const percent = source ? new Intl.NumberFormat(labels.decimalLocale, { maximumFractionDigits: 1 }).format(Math.abs((delta / source) * 100)) : "0";
  const direction = delta > 0 ? labels.expansion : delta < 0 ? labels.reduction : labels.equalLength;
  const sign = delta > 0 ? "+" : delta < 0 ? "−" : "";
  return <p className="last-station-difference" aria-label={`${source} ${labels.characters} EN-GB, ${target} ${labels.characters} PT-BR, ${direction}`}>
    {source} {labels.characters} → {target} {labels.characters}
    <span className={delta > 0 ? "is-expanded" : delta < 0 ? "is-reduced" : "is-equal"}>
      {direction}{delta !== 0 ? ` · ${sign}${Math.abs(delta)} (${percent}%)` : ""}
    </span>
  </p>;
}

export function LastStationWorkbench({ lang, labels, glossary }: { lang: Language; labels: Labels; glossary: GlossaryTerm[] }) {
  const [query, setQuery] = useState("");
  const [speaker, setSpeaker] = useState("all");
  const [kind, setKind] = useState("all");
  const [sequence, setSequence] = useState("all");
  const [page, setPage] = useState(1);
  const [activeId, setActiveId] = useState(localizationStrings[0]?.string_id ?? "");
  const [mode, setMode] = useState<"compare" | "focus">("compare");
  const [focus, setFocus] = useState<"en" | "pt">(lang === "pt" ? "pt" : "en");
  const [previewLanguage, setPreviewLanguage] = useState<"en" | "pt">(lang === "pt" ? "pt" : "en");
  const [termQuery, setTermQuery] = useState("");

  const speakers = useMemo(() => [...new Set(localizationStrings.map((entry) => entry.speaker || ""))].sort((a, b) => speakerName(a, lang, labels).localeCompare(speakerName(b, lang, labels), lang === "pt" ? "pt-BR" : "en-GB")), [lang, labels]);
  const types = useMemo(() => [...new Set(localizationStrings.map((entry) => entry.type))].sort(), []);
  const sequences = useMemo(() => [...new Map(localizationStrings.map((entry) => [entry.sequence_id, { id: entry.sequence_id, en: entry.scene_en_GB, pt: entry.scene_pt_BR }])).values()], []);
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(lang === "pt" ? "pt-BR" : "en-GB");
    return localizationStrings.filter((entry) => {
      const matchesSpeaker = speaker === "all" || (speaker === "__unspecified" ? !entry.speaker : entry.speaker === speaker);
      const matchesType = kind === "all" || entry.type === kind;
      const matchesSequence = sequence === "all" || entry.sequence_id === sequence;
      const searchable = [entry.string_id, entry.scene_en_GB, entry.scene_pt_BR, entry.context_en_GB, entry.context_pt_BR, entry.interlocutor_en_GB, entry.interlocutor_pt_BR, entry.intent_en_GB, entry.intent_pt_BR, entry.speaker, entry.en_GB, entry.pt_BR, entry.notes_en_GB, entry.notes_pt_BR].join(" ").toLocaleLowerCase(lang === "pt" ? "pt-BR" : "en-GB");
      return matchesSpeaker && matchesType && matchesSequence && (!normalized || searchable.includes(normalized));
    });
  }, [kind, lang, query, sequence, speaker]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visiblePage = Math.min(page, pageCount);
  const pageEntries = filtered.slice((visiblePage - 1) * pageSize, visiblePage * pageSize);
  const active = filtered.find((entry) => entry.string_id === activeId) ?? pageEntries[0];
  const sortedTerms = useMemo(() => [...glossary].sort((a, b) => a.en_GB.localeCompare(b.en_GB, "en-GB")), [glossary]);
  const filteredTerms = useMemo(() => {
    const normalized = termQuery.trim().toLocaleLowerCase(lang === "pt" ? "pt-BR" : "en-GB");
    return normalized ? sortedTerms.filter((term) => `${term.en_GB} ${term.pt_BR}`.toLocaleLowerCase(lang === "pt" ? "pt-BR" : "en-GB").includes(normalized)) : sortedTerms;
  }, [lang, sortedTerms, termQuery]);

  useEffect(() => {
    if (!active || !pageEntries.some((entry) => entry.string_id === activeId)) setActiveId(pageEntries[0]?.string_id ?? "");
  }, [activeId, pageEntries, active]);

  const setFilter = (setter: (value: string) => void, value: string) => {
    setter(value);
    setPage(1);
  };

  return <div className="last-station-workbench">
    <section className="last-station-browser" aria-label={labels.samples}>
      <div className="last-station-controls">
        <label className="last-station-search"><span>{labels.search}</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={labels.search} /></label>
        <label><span>{labels.sequence}</span><select value={sequence} onChange={(event) => setFilter(setSequence, event.target.value)}><option value="all">{labels.allSequences}</option>{sequences.map((item) => <option key={item.id} value={item.id}>{lang === "pt" ? item.pt : item.en}</option>)}</select></label>
        <label><span>{labels.speaker}</span><select value={speaker} onChange={(event) => setFilter(setSpeaker, event.target.value)}><option value="all">{labels.allSpeakers}</option><option value="__unspecified">{labels.unspecified}</option>{speakers.filter(Boolean).map((value) => <option key={value} value={value}>{speakerName(value, lang, labels)}</option>)}</select></label>
        <label><span>{labels.type}</span><select value={kind} onChange={(event) => setFilter(setKind, event.target.value)}><option value="all">{labels.allTypes}</option>{types.map((value) => <option key={value} value={value}>{typeName(value, labels)}</option>)}</select></label>
      </div>

      <p className="last-station-result-count" aria-live="polite">{filtered.length} {labels.resultCount} · {labels.page} {visiblePage} / {pageCount}</p>
      {pageEntries.length ? <div className="last-station-entry-list" aria-label={`${labels.page} ${visiblePage}`}>
        {pageEntries.map((entry) => {
          const originalIndex = localizationStrings.findIndex((item) => item.string_id === entry.string_id);
          const selected = active?.string_id === entry.string_id;
          return <button type="button" className={`last-station-entry ${selected ? "active" : ""}`} aria-pressed={selected} key={entry.string_id} onClick={() => setActiveId(entry.string_id)}>
            <span className="last-station-entry-index">{String(originalIndex + 1).padStart(3, "0")}</span>
            <span className="last-station-entry-heading"><strong>{entry.string_id}</strong><small>{speakerName(entry.speaker, lang, labels)} · {typeName(entry.type, labels)}</small></span>
            <span className="last-station-entry-scene" lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? entry.scene_pt_BR : entry.scene_en_GB}</span>
          </button>;
        })}
      </div> : <p className="last-station-empty">{labels.noResults}</p>}

      <nav className="last-station-pagination" aria-label={labels.page}>
        <button type="button" disabled={visiblePage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>{labels.previous}</button>
        <span>{labels.page} {visiblePage} / {pageCount}</span>
        <button type="button" disabled={visiblePage >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>{labels.next}</button>
      </nav>
    </section>

    {active ? <article className="last-station-active" aria-live="polite">
      <header className="last-station-active-head">
        <div><p className="eyebrow">{labels.chapter} {active.chapter} · {labels.scene} <span lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.scene_pt_BR : active.scene_en_GB}</span></p><h3>{active.string_id}</h3></div>
        <div className="last-station-badges"><span>{speakerName(active.speaker, lang, labels)}</span><span>{typeName(active.type, labels)}</span><span>{statusName(active.status, labels)}</span></div>
      </header>

      <section className="last-station-context">
        <p><strong>{labels.stringContext}</strong><span lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.context_pt_BR : active.context_en_GB}</span></p>
        <p><strong>{labels.interlocutor}</strong><span lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.interlocutor_pt_BR : active.interlocutor_en_GB}</span></p>
        <p><strong>{labels.intent}</strong><span lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.intent_pt_BR : active.intent_en_GB}</span></p>
        {!!active.object_en_GB && <p><strong>{labels.inspectedObject}</strong><span lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.object_pt_BR : active.object_en_GB}</span></p>}
      </section>
      <div className="last-station-view-controls" role="group" aria-label={labels.samples}>
        <div>
          <button type="button" className={mode === "compare" ? "active" : ""} aria-pressed={mode === "compare"} onClick={() => setMode("compare")}>{labels.compare}</button>
          <button type="button" className={mode === "focus" ? "active" : ""} aria-pressed={mode === "focus"} onClick={() => setMode("focus")}>{labels.focus}</button>
        </div>
        {mode === "focus" && <div>
          <button type="button" className={focus === "en" ? "active" : ""} aria-pressed={focus === "en"} aria-label={labels.showEnglish} onClick={() => setFocus("en")}>EN-GB</button>
          <button type="button" className={focus === "pt" ? "active" : ""} aria-pressed={focus === "pt"} aria-label={labels.showPortuguese} onClick={() => setFocus("pt")}>PT-BR</button>
        </div>}
      </div>

      <div className={`last-station-comparison ${mode === "focus" ? "single" : ""}`}>
        {(mode === "compare" || focus === "en") && <section className="last-station-language-panel" lang="en-GB"><h4>{labels.original}</h4><blockquote><EntryText value={active.en_GB} /></blockquote><p>{codePointLength(active.en_GB)} {labels.characters}</p></section>}
        {(mode === "compare" || focus === "pt") && <section className="last-station-language-panel translated" lang="pt-BR"><h4>{labels.translation}</h4><blockquote><EntryText value={active.pt_BR} /></blockquote><p>{codePointLength(active.pt_BR)} {labels.characters}</p></section>}
      </div>
      <CharacterDifference entry={active} labels={labels} />
      {(lang === "pt" ? active.notes_pt_BR : active.notes_en_GB).trim() ? <section className="last-station-localization-note"><h4>{labels.notes}</h4><p lang={lang === "pt" ? "pt-BR" : "en-GB"}>{lang === "pt" ? active.notes_pt_BR : active.notes_en_GB}</p></section> : <p className="last-station-no-note">{labels.noNotes}</p>}

      <section className="station-interface" aria-label={labels.demoLabel}>
        <div className="station-interface-heading"><span>{labels.demoLabel}</span><span>EN-GB ↔ PT-BR</span></div>
        <div className="station-platform-art" aria-hidden="true">
          <svg viewBox="0 0 720 150" role="presentation"><path d="M0 115H720M0 132H720M0 142H720M70 115v35m80-35v35m80-35v35m80-35v35m80-35v35m80-35v35m80-35v35m80-35v35"/><path d="M84 112V35h95v77m-83 0V57h71v55m-71-18h71M109 57v55m25-55v55m26-55v55"/><path d="M223 106V47h82v59m-70 0V60h58v46M230 75h45"/><circle cx="531" cy="55" r="37"/><path d="M531 24v31l20 13m-37-13h34m-17-37v7m0 60v7m-37-37h7m60 0h7"/><path d="M375 91h114v30H375zM390 91V74h85v17m-91 30h97"/></svg>
          <div className="station-board"><span>THE LAST STATION</span><strong>23:47</strong><small>PLATFORM 1 · NOVEMBER 1986</small></div>
          <div className="station-dialogue"><span>{speakerName(active.speaker, lang, labels)}</span><p lang={previewLanguage === "en" ? "en-GB" : "pt-BR"}>{previewLanguage === "en" ? active.en_GB : active.pt_BR}</p></div>
        </div>
        <div className="station-interface-footer"><p>{labels.demoNotice}</p><div role="group" aria-label={labels.demoLabel}><button type="button" aria-pressed={previewLanguage === "en"} onClick={() => setPreviewLanguage("en")} aria-label={`EN-GB — ${labels.demoButtonEn}`}>EN-GB</button><button type="button" aria-pressed={previewLanguage === "pt"} onClick={() => setPreviewLanguage("pt")} aria-label={`PT-BR — ${labels.demoButtonPt}`}>PT-BR</button></div></div>
      </section>
    </article> : null}

    <section className="last-station-glossary">
      <div className="last-station-glossary-heading"><div><h3>{labels.glossary}</h3><p>{labels.alphabetical}</p></div><label><span>{labels.glossarySearch}</span><input type="search" value={termQuery} onChange={(event) => setTermQuery(event.target.value)} placeholder={labels.glossarySearch} /></label></div>
      <div className="last-station-glossary-list"><div className="last-station-glossary-row glossary-head"><span>{labels.term} · EN-GB</span><span>{labels.term} · PT-BR</span><span>{labels.status}</span></div>{filteredTerms.length ? filteredTerms.map((term) => <div className="last-station-glossary-row" key={term.en_GB}><span lang="en-GB">{term.en_GB}</span><span lang="pt-BR">{term.pt_BR}</span><span>{labels.statusProvisional}</span></div>) : <p className="last-station-empty">{labels.noResults}</p>}</div>
    </section>
  </div>;
}
