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
    slug: "the-hollow-star",
    number: "I",
    title: "The Hollow Star",
    cover: "narrative",
    categories: ["narrative", "cultural"],
    source: "English",
    target: "Português brasileiro",
    kind: { en: "Narrative Localization", pt: "Localização Narrativa" },
    summary: { en: "A mysterious fantasy scene exploring voice, omen and culturally resonant imagery.", pt: "Uma cena de fantasia misteriosa explorando voz, presságio e imagens culturalmente ressonantes." },
    context: { en: "An original, self-written fantasy vignette: a lone cartographer finds a star hidden beneath the floor of an abandoned observatory. The scene relies on restrained wonder rather than exposition.", pt: "Uma vinheta de fantasia original e autoral: uma cartógrafa solitária encontra uma estrela escondida sob o piso de um observatório abandonado. A cena depende de encantamento contido, não de exposição." },
    objectives: { en: "Preserve the narrator’s quiet cadence, distinguish the cartographer’s practical voice from the star’s archaic presence, and keep recurring celestial terminology coherent.", pt: "Preservar a cadência contida da narração, distinguir a voz prática da cartógrafa da presença arcaica da estrela e manter coerente a terminologia celeste recorrente." },
    challenges: { en: "English allows compact ambiguity around “hollow” and “falling.” The Portuguese lines need to retain both the physical image and its emotional suggestion without explaining the mystery away.", pt: "O inglês permite ambiguidade compacta em “hollow” e “falling”. As falas em português precisam preservar a imagem física e sua sugestão emocional sem explicar o mistério." },
    results: { en: "A compact scene study demonstrating voice differentiation, intentional adaptation of an idiom, variable preservation and documented alternatives.", pt: "Um estudo de cena compacto demonstrando diferenciação de voz, adaptação intencional de expressão idiomática, preservação de variáveis e alternativas documentadas." },
    skills: { en: ["Character voice", "Narrative rhythm", "Idiom adaptation", "Variable handling"], pt: ["Voz de personagem", "Ritmo narrativo", "Adaptação de expressões", "Tratamento de variáveis"] },
    samples: [
      { id: "omen", speaker: "THE CARTOGRAPHER", label: { en: "An impossible direction", pt: "Uma direção impossível" }, original: "Every map says the sky is above us. Every map is wrong tonight.", translation: "Todos os mapas dizem que o céu está acima de nós. Esta noite, todos estão errados.", note: { en: "“This night” becomes the more natural “esta noite.” Repeating “todos” preserves the parallel structure and makes the reversal land cleanly.", pt: "“Esta noite” é mais natural que uma equivalência literal. A repetição de “todos” preserva o paralelismo e faz a inversão final soar limpa." }, emphasis: "Esta noite, todos estão errados.", variables: [], charLimit: 86 },
      { id: "star", speaker: "THE HOLLOW STAR", label: { en: "The star speaks", pt: "A estrela fala" }, original: "Do not mourn the falling stars, {playerName}. We are only going home.", translation: "Não lamente as estrelas cadentes, {playerName}. Estamos apenas voltando para casa.", note: { en: "“Going home” becomes “voltando para casa,” which carries return and belonging. The variable remains untouched and wrapped for easy inspection.", pt: "“Going home” vira “voltando para casa”, que carrega retorno e pertencimento. A variável permanece intacta e destacada para inspeção." }, emphasis: "voltando para casa", variables: ["{playerName}"], charLimit: 92 },
      { id: "idiom", speaker: "NARRATOR", label: { en: "A quiet revelation", pt: "Uma revelação silenciosa" }, original: "The truth had been under her nose all along—three floorboards down, to be exact.", translation: "A verdade estivera diante de seus olhos o tempo todo — três tábuas abaixo, para ser exata.", note: { en: "The idiom is adapted rather than translated literally; the precise, absurd measurement keeps the narrator’s dry humor.", pt: "A expressão é adaptada em vez de traduzida literalmente; a medida precisa e absurda mantém o humor seco da narradora." }, emphasis: "diante de seus olhos", variables: [], charLimit: 100 },
    ],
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

export function filterProjects(category: string | undefined) {
  if (!category || category === "all") return projects;
  return projects.filter((project) => project.categories.includes(category as ProjectCategory));
}

export function localized(value: Localized, lang: Language) {
  return value[lang];
}
