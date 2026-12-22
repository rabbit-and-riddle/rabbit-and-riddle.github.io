import type { Language } from "./i18n-data";

export type Localized = { en: string; pt: string };
export type ProjectCategory = "narrative" | "ui" | "cultural" | "lqa" | "technical";
export type CoverVariant = "narrative" | "ui" | "lqa";

export type Sample = {
  id: string;
  speaker: string;
  label: Localized;
  original: string;
  translation: string;
  note: Localized;
  emphasis: string;
  variables: string[];
  charLimit: number;
  before?: string;
};

export type Project = {
  slug: string;
  number: string;
  title: string;
  titlePt?: string;
  cover: CoverVariant;
  categories: ProjectCategory[];
  source: string;
  target: string;
  kind: Localized;
  summary: Localized;
  context: Localized;
  objectives: Localized;
  challenges: Localized;
  results: Localized;
  skills: { en: string[]; pt: string[] };
  samples: Sample[];
};

export const projects: Project[] = [
  {
    slug: "the-last-station",
    number: "I",
    title: "The Last Station",
    titlePt: "A Última Estação",
    cover: "narrative",
    categories: ["narrative", "cultural"],
    source: "EN-GB",
    target: "PT-BR",
    kind: { en: "Narrative Localization", pt: "Localização Narrativa" },
    summary: {
      en: "A narrative mystery set in a rural English railway station in November 1986, following an employee during the final weeks before its closure.",
      pt: "Uma aventura narrativa de mistério ambientada em uma estação ferroviária no interior da Inglaterra, em novembro de 1986, acompanhando uma funcionária durante as últimas semanas antes de seu fechamento.",
    },
    context: {
      en: "A narrative mystery at a rural English railway station in November 1986. The CSV supplies scene context in Brazilian Portuguese only, so the workbench labels that field accordingly instead of presenting it as an English source context.",
      pt: "Uma aventura narrativa de mistério ambientada em uma estação ferroviária no interior da Inglaterra, em novembro de 1986, acompanhando uma funcionária durante as últimas semanas antes de seu fechamento.",
    },
    objectives: {
      en: "Use natural Brazilian Portuguese while preserving the British setting, names, currency and cultural references. Follow the style guide’s character-voice directions and keep variables, tags and placeholders intact if present.",
      pt: "Usar português brasileiro natural preservando o cenário britânico, os nomes, a moeda e as referências culturais. Seguir as orientações de voz de personagem do guia de estilo e manter variáveis, tags e placeholders intactos quando presentes.",
    },
    challenges: {
      en: "The style guide calls out British voices, period and railway terminology, date and time conventions, currency formatting, fidelity, orthography and readability. It explicitly says not to impose character limits without UI specifications.",
      pt: "O guia de estilo destaca vozes britânicas, época e terminologia ferroviária, convenções de data e horário, formatação de moeda, fidelidade, ortografia e legibilidade. Ele orienta explicitamente a não impor limites de caracteres sem especificações de interface.",
    },
    results: {
      en: "The supplied files contain 100 draft-review strings and 30 provisional glossary terms. The style guide says the CSV incorporates proposed revisions with minor fidelity and orthographic adjustments. Review and historical validation remain pending.",
      pt: "Os arquivos fornecidos contêm 100 strings em rascunho para revisão e 30 termos provisórios no glossário. O guia de estilo informa que o CSV incorpora revisões propostas, com pequenos ajustes de fidelidade e ortografia. A revisão e a validação histórica continuam pendentes.",
    },
    skills: {
      en: ["Narrative localization", "Character voice", "Cultural adaptation", "Terminology management"],
      pt: ["Localização narrativa", "Voz de personagem", "Adaptação cultural", "Gestão terminológica"],
    },
    samples: [],
  },
  {
    slug: "clockwork-menus",
    number: "II",
    title: "Clockwork Menus",
    cover: "ui",
    categories: ["ui", "technical"],
    source: "English",
    target: "Português brasileiro",
    kind: { en: "Game UI Localization", pt: "Localização de UI de Jogos" },
    summary: { en: "A fictional clockwork RPG interface studied through tight labels, variables and player feedback.", pt: "Uma interface fictícia de RPG mecânico estudada por rótulos concisos, variáveis e feedback ao jogador." },
    context: { en: "A demonstration settings and inventory interface for an imaginary clockwork RPG. Narrow buttons, status messages and item descriptions create competing demands for clarity and space.", pt: "Uma interface demonstrativa de configurações e inventário para um RPG mecânico imaginário. Botões estreitos, mensagens de estado e descrições de itens criam demandas concorrentes por clareza e espaço." },
    objectives: { en: "Keep controls scannable, respect declared character limits, preserve dynamic values and avoid ambiguous abbreviations wherever space allows.", pt: "Manter controles fáceis de percorrer, respeitar limites de caracteres declarados, preservar valores dinâmicos e evitar abreviações ambíguas sempre que houver espaço." },
    challenges: { en: "Portuguese UI labels often expand beyond English. “Reset All Progress” is especially demanding because shortening it must not weaken the destructive-action warning.", pt: "Rótulos de UI em português costumam ser mais longos que o inglês. “Reset All Progress” é especialmente difícil porque encurtar não pode enfraquecer o aviso de ação destrutiva." },
    results: { en: "A set of interface specimens demonstrating expansion checks, variable visibility, before-and-after revision and a simulated game presentation.", pt: "Um conjunto de espécimes de interface demonstrando verificação de expansão, visibilidade de variáveis, revisão antes e depois e apresentação simulada no jogo." },
    skills: { en: ["UI concision", "Character limits", "Placeholder safety", "Destructive-action language"], pt: ["Concisão de UI", "Limites de caracteres", "Segurança de placeholders", "Linguagem para ações destrutivas"] },
    samples: [
      { id: "reset", speaker: "SETTINGS / SAVE DATA", label: { en: "A dangerous button", pt: "Um botão perigoso" }, original: "Reset All Progress", translation: "Apagar Todo o Progresso", before: "Resetar Tudo", note: { en: "The first draft was shorter but lost the crucial object: progress. The revision states exactly what will be erased and fits the declared limit.", pt: "O primeiro rascunho era mais curto, mas perdia o objeto crucial: progresso. A revisão diz exatamente o que será apagado e cabe no limite declarado." }, emphasis: "Todo o Progresso", variables: [], charLimit: 25 },
      { id: "autosave", speaker: "SYSTEM MESSAGE", label: { en: "A dynamic status", pt: "Um estado dinâmico" }, original: "Autosave complete · {slot}", translation: "Salvamento automático concluído · {slot}", before: "Auto-save feito · {slot}", note: { en: "The revised message avoids the informal hybrid “auto-save feito.” The separator and {slot} token stay in their original positions.", pt: "A mensagem revisada evita o hibridismo informal “auto-save feito”. O separador e o token {slot} permanecem em suas posições originais." }, emphasis: "Salvamento automático concluído", variables: ["{slot}"], charLimit: 42 },
      { id: "item", speaker: "INVENTORY / KEY ITEM", label: { en: "A compact item description", pt: "Uma descrição compacta de item" }, original: "Winds one forgotten memory. Single use.", translation: "Dá corda a uma memória esquecida. Uso único.", note: { en: "The clockwork metaphor is preserved with “dá corda.” A concise sentence split keeps the inventory tone mechanical and readable.", pt: "A metáfora mecânica é preservada com “dá corda”. A divisão em frases concisas mantém o tom mecânico e legível do inventário." }, emphasis: "Dá corda", variables: [], charLimit: 48 },
    ],
  },
  {
    slug: "the-crooked-path",
    number: "III",
    title: "The Crooked Path",
    cover: "lqa",
    categories: ["lqa", "narrative"],
    source: "English",
    target: "Português brasileiro",
    kind: { en: "Localization Quality Assurance", pt: "Garantia de Qualidade de Localização" },
    summary: { en: "An issue-led study of broken variables, truncated instructions and inconsistent dialogue.", pt: "Um estudo orientado por problemas de variáveis quebradas, instruções truncadas e diálogos inconsistentes." },
    context: { en: "A fictional forest-adventure build containing deliberately seeded localization defects. The study records how each issue appears to the player, why it matters and how a correction could be verified.", pt: "Uma build fictícia de aventura na floresta contendo defeitos de localização inseridos deliberadamente. O estudo registra como cada problema aparece ao jogador, por que importa e como verificar a correção." },
    objectives: { en: "Separate linguistic and presentation defects, make every finding reproducible, and propose corrections without losing the original intent.", pt: "Separar defeitos linguísticos e de apresentação, tornar cada achado reproduzível e propor correções sem perder a intenção original." },
    challenges: { en: "A visibly wrong string may have more than one cause. The review distinguishes source wording, translation choice, token handling and interface constraints instead of treating every issue as a mistranslation.", pt: "Uma string visivelmente errada pode ter mais de uma causa. A revisão distingue texto de origem, escolha de tradução, tratamento de token e restrições de interface em vez de tratar tudo como erro de tradução." },
    results: { en: "An illustrative QA workflow showing categorized findings, corrected strings, retained variables and explicit before-and-after comparisons.", pt: "Um fluxo ilustrativo de QA mostrando achados categorizados, strings corrigidas, variáveis preservadas e comparações explícitas de antes e depois." },
    skills: { en: ["Issue triage", "Reproduction notes", "Truncation review", "Regression checks"], pt: ["Triagem de problemas", "Notas de reprodução", "Revisão de truncamento", "Verificações de regressão"] },
    samples: [
      { id: "door", speaker: "FOREST GATE / PROMPT", label: { en: "A broken instruction", pt: "Uma instrução quebrada" }, original: "Hold {interact} to open the gate", translation: "Segure {interact} para abrir o portão", before: "Segure {interact para abrir o por...", note: { en: "The before state has a malformed token and a truncated instruction. The correction restores the variable boundary and uses a complete, natural action phrase.", pt: "O estado anterior tem um token malformado e uma instrução truncada. A correção restaura os limites da variável e usa uma ação completa e natural." }, emphasis: "{interact} para abrir o portão", variables: ["{interact}"], charLimit: 34 },
      { id: "companion", speaker: "MOTH COMPANION", label: { en: "A voice inconsistency", pt: "Uma inconsistência de voz" }, original: "This way, friend. The briars only bite strangers.", translation: "Por aqui, amigo. Os espinhos só mordem estranhos.", before: "Venha, usuário. As plantas atacam pessoas desconhecidas.", note: { en: "“Friend” establishes the companion’s warm register; “usuário” breaks the fiction. “Briars” remains a threat with personality rather than a generic plant description.", pt: "“Amigo” estabelece o registro acolhedor do companheiro; “usuário” rompe a ficção. Os espinhos continuam uma ameaça com personalidade, não uma descrição genérica de plantas." }, emphasis: "Por aqui, amigo.", variables: [], charLimit: 52 },
      { id: "quantity", speaker: "INVENTORY / FEEDBACK", label: { en: "A quantity mismatch", pt: "Uma divergência de quantidade" }, original: "{count} moonseed(s) added", translation: "{count} semente(s) lunar(es) adicionada(s)", before: "{count} semente de lua adicionado", note: { en: "This intentionally exposes a pluralization problem rather than hiding it. The current specimen flags the remaining agreement issue for engine-specific plural rules; it is not a final approved string.", pt: "Este caso expõe intencionalmente um problema de pluralização. O espécime sinaliza a concordância pendente para regras de plural específicas da engine; não é uma string final aprovada." }, emphasis: "semente(s) lunar(es) adicionada(s)", variables: ["{count}"], charLimit: 36 },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectTitle(project: Project, lang: Language) {
  return lang === "pt" ? project.titlePt ?? project.title : project.title;
}

export function filterProjects(category: string | undefined) {
  if (!category || category === "all") return projects;
  return projects.filter((project) => project.categories.includes(category as ProjectCategory));
}

export function localized(value: Localized, lang: Language) {
  return value[lang];
}
