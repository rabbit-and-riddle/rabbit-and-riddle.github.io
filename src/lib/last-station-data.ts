import editorialContent from '@/data/last-station-content.json';

export type LocalizationString = {
  string_id: string; chapter: string; scene: string; type: string; speaker: string; context: string;
  en_GB: string; pt_BR: string; notes: string; status: string;
  sequence_id: string; scene_en_GB: string; scene_pt_BR: string;
  context_en_GB: string; context_pt_BR: string;
  interlocutor_en_GB: string; interlocutor_pt_BR: string;
  intent_en_GB: string; intent_pt_BR: string;
  object_en_GB: string; object_pt_BR: string;
  notes_en_GB: string; notes_pt_BR: string;
};

export type GlossaryTerm = { en_GB: string; pt_BR: string; status: string };

// Editorial data transcribed from the supplied CSV files. Source files are also available under /downloads/the-last-station/.
export const localizationStrings: LocalizationString[] = editorialContent.strings;

export const glossaryTerms: GlossaryTerm[] = editorialContent.glossary;
export const reviewHistory = editorialContent.reviewHistory;

export const lastStationMetrics = (() => {
  const codePoints = (value: string) => Array.from(value).length;
  let sourceCharacters = 0;
  let targetCharacters = 0;
  let expansion = 0;
  let reduction = 0;
  let equal = 0;
  for (const entry of localizationStrings) {
    const sourceLength = codePoints(entry.en_GB);
    const targetLength = codePoints(entry.pt_BR);
    sourceCharacters += sourceLength;
    targetCharacters += targetLength;
    if (targetLength > sourceLength) expansion += 1;
    else if (targetLength < sourceLength) reduction += 1;
    else equal += 1;
  }
  const counts = (key: keyof Pick<LocalizationString, "type" | "speaker" | "status">) =>
    Object.fromEntries([...new Set(localizationStrings.map((entry) => entry[key]))].map((value) => [value || "unspecified", localizationStrings.filter((entry) => (entry[key] || "unspecified") === (value || "unspecified")).length]));
  return {
    totalEntries: localizationStrings.length,
    dialogueEntries: localizationStrings.filter((entry) => entry.type === "dialogue").length,
    explorationEntries: localizationStrings.filter((entry) => entry.type === "exploration").length,
    entriesWithNotes: localizationStrings.filter((entry) => entry.notes.trim()).length,
    sourceCharacters, targetCharacters, characterDelta: targetCharacters - sourceCharacters,
    expansion, reduction, equal,
    expansionPercent: sourceCharacters ? ((targetCharacters - sourceCharacters) / sourceCharacters) * 100 : 0,
    byType: counts("type"), bySpeaker: counts("speaker"), byStatus: counts("status"),
    byDialogueSpeaker: Object.fromEntries([...new Set(localizationStrings.filter((entry) => entry.type === "dialogue").map((entry) => entry.speaker || "unspecified"))].map((speaker) => [speaker, localizationStrings.filter((entry) => entry.type === "dialogue" && (entry.speaker || "unspecified") === speaker).length])),
    glossaryTerms: glossaryTerms.length,
  };
})();
