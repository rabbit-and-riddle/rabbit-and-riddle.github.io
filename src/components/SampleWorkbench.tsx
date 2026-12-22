import { useState } from "react";
import { Check, Code2, Columns2, Languages, MessageSquareText } from "lucide-react";
import { localized, type Sample } from "@/lib/portfolio";
import type { Language } from "@/lib/i18n-data";

function Highlighted({ text, emphasis }: { text: string; emphasis: string }) {
  if (!emphasis || !text.includes(emphasis)) return <>{text}</>;
  const [before, after] = text.split(emphasis);
  return <>{before}<mark>{emphasis}</mark>{after}</>;
}

function VariableText({ children }: { children: string }) {
  const pieces = children.split(/(\{[^}]+\})/g);
  return <>{pieces.map((piece, index) => piece.startsWith("{") ? <code key={index}>{piece}</code> : <span key={index}>{piece}</span>)}</>;
}

function Count({ value, limit, label, limitLabel, within, over }: { value: string; limit: number; label: string; limitLabel: string; within: string; over: string }) {
  const fits = value.length <= limit;
  return <span className={`character-count ${fits ? "fits" : "over"}`}>{value.length} / {limit} {label} · {fits ? within : over}<span className="sr-only">{limitLabel}</span></span>;
}

export function SampleWorkbench({ samples, lang = "en", workbench, sampleLabel, demonstrationLabel }: { samples: Sample[]; lang?: Language; workbench: { compare: string; focus: string; original: string; translation: string; notes: string; variables: string; characters: string; limit: string; within: string; over: string; before: string; after: string; preview: string; choice: string }; sampleLabel: string; demonstrationLabel: string }) {
  const [activeId, setActiveId] = useState(samples[0]?.id ?? "");
  const [mode, setMode] = useState<"compare" | "focus">("compare");
  const [focusLang, setFocusLang] = useState<"en" | "pt">("pt");
  const active = samples.find((sample) => sample.id === activeId) ?? samples[0];
  if (!active) return null;
  const t = workbench;

  const originalPanel = (
    <div className="translation-panel original-panel">
      <div className="translation-panel-head"><span>{t.original}</span><Count value={active.original} limit={active.charLimit} label={t.characters} limitLabel={t.limit} within={t.within} over={t.over} /></div>
      <blockquote><VariableText>{active.original}</VariableText></blockquote>
    </div>
  );
  const translationPanel = (
    <div className="translation-panel translated-panel">
      <div className="translation-panel-head"><span>{t.translation}</span><Count value={active.translation} limit={active.charLimit} label={t.characters} limitLabel={t.limit} within={t.within} over={t.over} /></div>
      <blockquote><VariableText>{active.translation}</VariableText></blockquote>
    </div>
  );

  return (
    <div className="workbench">
      <div className="workbench-tabs" role="tablist" aria-label={t.choice}>
        {samples.map((sample, index) => <button key={sample.id} role="tab" aria-selected={active.id === sample.id} className={active.id === sample.id ? "active" : ""} onClick={() => setActiveId(sample.id)}><span>0{index + 1}</span>{localized(sample.label, lang)}</button>)}
      </div>
      <div className="workbench-toolbar">
        <div className="view-buttons" role="group" aria-label={t.choice}>
          <button className={mode === "compare" ? "active" : ""} aria-pressed={mode === "compare"} onClick={() => setMode("compare")}><Columns2 size={15} />{t.compare}</button>
          <button className={mode === "focus" ? "active" : ""} aria-pressed={mode === "focus"} onClick={() => setMode("focus")}><Languages size={15} />{t.focus}</button>
        </div>
        {mode === "focus" && <div className="view-buttons"><button className={focusLang === "en" ? "active" : ""} onClick={() => setFocusLang("en")}>EN</button><button className={focusLang === "pt" ? "active" : ""} onClick={() => setFocusLang("pt")}>PT-BR</button></div>}
      </div>
      <div className={`translation-comparison ${mode === "focus" ? "single" : ""}`}>
        {(mode === "compare" || focusLang === "en") && originalPanel}
        {(mode === "compare" || focusLang === "pt") && translationPanel}
      </div>
      <div className="sample-details">
        <div className="translator-note"><MessageSquareText size={19} /><div><h3>{t.notes}</h3><p><Highlighted text={localized(active.note, lang)} emphasis={active.emphasis} /></p></div></div>
        <div className="variable-list"><Code2 size={18} /><div><h3>{t.variables}</h3>{active.variables.length ? <div>{active.variables.map((variable) => <code key={variable}>{variable}</code>)}</div> : <p>—</p>}</div></div>
      </div>
      {active.before && <div className="before-after"><div><span>{t.before}</span><p>{active.before}</p></div><div><span>{t.after}</span><p><Highlighted text={active.translation} emphasis={active.emphasis} /></p></div></div>}
      <div className="game-preview">
        <div className="game-preview-top"><span>{t.preview}</span><span>16:9 · UI STUDY</span></div>
        <div className="game-world" aria-label={t.preview}>
          <div className="game-moon" /><div className="game-hills" /><div className="game-character" />
          <div className="dialogue-box"><span className="dialogue-speaker">{active.speaker}</span><p>{focusLang === "en" && mode === "focus" ? active.original : active.translation}</p><span className="dialogue-next">◆</span></div>
        </div>
        <div className="preview-check"><Check size={14} />{sampleLabel} · {demonstrationLabel}</div>
      </div>
    </div>
  );
}
