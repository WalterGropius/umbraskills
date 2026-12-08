// Obsah webu umbraskills.com — jediné místo pro texty, ceny a skupiny.
// Struktura podle podkladů Míši a Martina (říjen 2026): 4 oblasti × 2 skupiny,
// malé uzavřené skupiny (1–3 účastníci) s moderátorem a AI jako dalším členem podpory.

export const site = {
  name: "umbraskills",
  domain: "umbraskills.com",
  url: "https://umbraskills.com",
  tagline: "Skupiny · lidé · AI · růst",
  // Schránka na doméně umbraskills.com zatím není — do jejího založení vede kontakt na Míšu.
  email: "svobodova.michaela@gmail.com",
  phone: "+420 603 811 922",
  operator: "Mgr. Michaela Krajíčková Svobodová, Ph.D.",
};

export const introCallHref = `mailto:${site.email}?subject=${encodeURIComponent(
  "umbraskills – úvodní hovor 15 minut zdarma"
)}`;

export const groupHref = (title: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`umbraskills – zájem o skupinu: ${title}`)}`;

export type Scene = "summit" | "pair" | "lake" | "lotus" | "peak-group" | "meditate" | "path" | "dawn";

export type TierId = "premium" | "standard";

export const tiers: Record<TierId, { label: string; price: number; text: string }> = {
  premium: {
    label: "Prémiová hladina",
    price: 900,
    text: "Hlubší práce s emocemi, vztahy a osobním rozvojem.",
  },
  standard: {
    label: "Standardní hladina",
    price: 700,
    text: "Praktické dovednosti pro klidnější život.",
  },
};

export type Group = {
  id: string;
  area: AreaId;
  title: string;
  subtitle: string;
  hook: string;
  points: string[];
  changes: string[];
  cta: string;
  tier: TierId;
  scene: Scene;
};

export type AreaId = "vztahy" | "emoce" | "prace" | "odolnost";

export const areas: {
  id: AreaId;
  title: string;
  short: string;
  want: string;
  lead: string;
  recommended: string;
  icon: "heart" | "mind" | "people" | "lotus";
  scene: Scene;
  cta: string;
}[] = [
  {
    id: "vztahy",
    title: "Vztahy a osobní hranice",
    short: "Vztahy a hranice",
    want: "Chci změnit náročné vztahy.",
    lead: "Manipulace, toxické vztahy, zdravá komunikace a asertivita.",
    recommended: "2 skupiny",
    icon: "heart",
    scene: "pair",
    cta: "Chci zlepšit své vztahy",
  },
  {
    id: "emoce",
    title: "Emoce a vysoká citlivost",
    short: "Emoce a citlivost",
    want: "Chci lépe rozumět sobě.",
    lead: "Hypersenzitivita, sebepoznání a praktické zvládání emocí.",
    recommended: "1–2 skupiny",
    icon: "mind",
    scene: "lotus",
    cta: "Chci proměnit citlivost ve výhodu",
  },
  {
    id: "prace",
    title: "Práce, komunikace a leadership",
    short: "Práce a leadership",
    want: "Chci lépe komunikovat a vést lidi.",
    lead: "Emoční inteligence, vedení lidí, týmová komunikace a konflikty.",
    recommended: "1–2 skupiny",
    icon: "people",
    scene: "peak-group",
    cta: "Chci se stát lepším lídrem",
  },
  {
    id: "odolnost",
    title: "Odolnost a životní rovnováha",
    short: "Stres a rovnováha",
    want: "Chci získat zpět svou energii.",
    lead: "Stres, prevence vyhoření, osobní rozvoj a náročná životní období.",
    recommended: "1–2 skupiny",
    icon: "lotus",
    scene: "meditate",
    cta: "Chci získat zpět svou energii",
  },
];

export const groups: Group[] = [
  {
    id: "toxicky-vztah",
    area: "vztahy",
    title: "Jak ven z toxického vztahu",
    subtitle: "Podpůrná skupina",
    hook: "Ať jde o partnera, rodiče, šéfa nebo kolegu — vztahy s lidmi s rysy narcismu a manipulace mají ničivou dynamiku. Oni se nezmění. Pravidla ale můžete změnit vy.",
    points: [
      "Zastavit manipulaci a bezpečně komunikovat.",
      "Získat zpět svou sebehodnotu.",
      "Uvědomit si, že to dá zvládnout.",
    ],
    changes: [
      "Pochopíte dynamiku vztahu a přestanete pochybovat o sobě.",
      "Získáte nástroje, jak změnit svou reakci a chránit svou energii.",
      "Vymaníte se z bludného kruhu vyčerpání.",
      "Budete odcházet s úlevou, že v tom nejste sami.",
    ],
    cta: "Chci získat zpět svou sílu",
    tier: "premium",
    scene: "summit",
  },
  {
    id: "komunikace-asertivita",
    area: "vztahy",
    title: "Zdravá komunikace a asertivita",
    subtitle: "Postavte se za sebe",
    hook: "Nedokážete se domluvit s partnerem, dětmi nebo v práci a řešíte pořád stejné spory? Pro ty, kterým to v komunikaci drhne, ale nechtějí jít hned k psychologovi.",
    points: [
      "Zvládnout i emočně vypjaté rozhovory.",
      "Používat konkrétní komunikační postupy.",
      "Obnovit respekt, klid a pohodu ve vztazích.",
    ],
    changes: [
      "Naučíte se klidně a jasně říkat své potřeby — bez agrese i manipulace.",
      "Vyhnete se vyčerpávajícím hádkám doma i v práci.",
      "Ušetříte si spoustu nervů a vnitřního neklidu.",
      "Vrátíte do vztahů vzájemný respekt.",
    ],
    cta: "Chci se naučit zdravě komunikovat",
    tier: "premium",
    scene: "dawn",
  },
  {
    id: "hsp",
    area: "emoce",
    title: "Průvodce světem vysoce citlivých lidí (HSP)",
    subtitle: "Z citlivosti síla",
    hook: "Slyšíte, že „všechno moc prožíváte“ a open space vás vysává? Vysoká citlivost není chyba, ale dar — pod vedením jedné z prvních expertek na HSP v Česku.",
    points: [
      "Naučit se pracovat se svou citlivostí.",
      "Proměnit citlivost ve svou největší sílu.",
      "Žít s klidem a radostí.",
    ],
    changes: [
      "Vystoupíte z role „přecitlivělého“ a získáte zdravou ochrannou kůži.",
      "Nastavíte si funkční filtry vůči okolnímu světu.",
      "Přestanete se bát svých emocí a přijmete je.",
      "Využijete empatii pro vlastní radost, ne k vyčerpání.",
    ],
    cta: "Chci proměnit citlivost ve výhodu",
    tier: "premium",
    scene: "lotus",
  },
  {
    id: "emocni-inteligence",
    area: "emoce",
    title: "Posílení emoční inteligence",
    subtitle: "Klid v každodenním životě",
    hook: "Vysoké IQ vám zajistí diplom, ale teprve emoční inteligence přináší klidný život a pevné vztahy.",
    points: [
      "Porozumět vlastním emocím a přestat s nimi bojovat.",
      "Zvládat emoce bez přetížení.",
      "Využívat emoce ve prospěch sebe i okolí.",
    ],
    changes: [
      "Získáte vnitřní klid a budete si sami sobě dobrým rádcem.",
      "Najdete oporu, když prožíváte náročné období.",
      "Hlouběji porozumíte svým vnitřním procesům.",
      "Naučíte se vědomě prožívat i obyčejné dny.",
    ],
    cta: "Chci najít svůj vnitřní klid",
    tier: "standard",
    scene: "lake",
  },
  {
    id: "lidri",
    area: "prace",
    title: "Emoční inteligence pro lídry a manažery",
    subtitle: "Lepší vedení, silnější týmy",
    hook: "Jste špička v oboru, vedete lidi, a přesto narážíte? Skupina pro profesionály a lídry, kterým chybí pevné sociálně-emoční dovednosti.",
    points: [
      "Doplnit klíčové sociálně-emoční dovednosti.",
      "Překonat bariéry v týmu i v rodině.",
      "Být lídrem, za kterým lidé chtějí jít.",
    ],
    changes: [
      "Zjistíte, že lídra z vás neudělá IQ ani dřina, ale emoční inteligence.",
      "Natrénujete novou komunikaci s lidmi na stejné úrovni.",
      "Naučíte se řešit i napjaté konflikty a propojit tým.",
      "Lidé za vámi půjdou sami od sebe, ne z povinnosti.",
    ],
    cta: "Chci se stát lídrem, kterého tým respektuje",
    tier: "premium",
    scene: "peak-group",
  },
  {
    id: "komunikace-konflikty",
    area: "prace",
    title: "Efektivní komunikace a konflikty",
    subtitle: "Spolupráce bez bariér",
    hook: "Porady, které nikam nevedou, napětí mezi kolegy a konflikty, o kterých se nemluví. Naučte se je otevřít a vyřešit dřív, než vás vyčerpají.",
    points: [
      "Pojmenovat problém bez obviňování.",
      "Vést těžký rozhovor s klidem a strukturou.",
      "Domluvit se i s náročnými kolegy.",
    ],
    changes: [
      "Rozpoznáte, co se v konfliktu skutečně děje.",
      "Získáte postupy pro zpětnou vazbu a vyjednávání.",
      "Ochráníte se před manipulací na pracovišti.",
      "Spolupráce v týmu bude lehčí a rychlejší.",
    ],
    cta: "Chci řešit konflikty s klidem",
    tier: "standard",
    scene: "path",
  },
  {
    id: "stres-vyhoreni",
    area: "odolnost",
    title: "Zvládání stresu a prevence vyhoření",
    subtitle: "Více energie, méně tlaku",
    hook: "Pro všechny „tahače“ z korporátů, vlastních firem i pomáhajících profesí, kteří dlouhodobě jedou nadoraz.",
    points: [
      "Včas rozpoznat bod zlomu na psychice, těle i ve vztazích.",
      "Ovládnout techniky první pomoci při stresu.",
      "Získat nástroje pro dlouhodobou rovnováhu.",
    ],
    changes: [
      "Jasně uvidíte, kde na „žebříčku vyhoření“ stojíte.",
      "Poznáte, že sdílení ve skupině je silnější než boj o samotě.",
      "Odejdete s plánem, jak bezpečně zpomalit.",
      "Vrátíte si ztracenou energii a vnitřní klid.",
    ],
    cta: "Chci zastavit vyhoření",
    tier: "standard",
    scene: "meditate",
  },
  {
    id: "zivotni-zmeny",
    area: "odolnost",
    title: "Osobní rozvoj a životní změny",
    subtitle: "Nové začátky s jistotou",
    hook: "Rozchod, nová práce, stěhování, odchod dětí z domova nebo jen pocit, že „takhle už ne“. Změna je těžší, když na ni člověk zůstane sám.",
    points: [
      "Ujasnit si, co doopravdy chcete.",
      "Udělat první kroky bez paralyzujícího strachu.",
      "Opřít se o skupinu, která drží palce.",
    ],
    changes: [
      "Proměníte nejistotu v plán.",
      "Pojmenujete své silné stránky a zdroje.",
      "Naučíte se zvládat strach z neznámého.",
      "Vykročíte do nové etapy s jistotou.",
    ],
    cta: "Chci vykročit s jistotou",
    tier: "standard",
    scene: "path",
  },
];

export const structure = [
  { icon: "people", title: "1–3 účastníci", text: "Bezpečný a důvěrný prostor." },
  { icon: "cap", title: "Moderátor — odborník", text: "Vede proces, pracuje s kazuistikami a skupinovou dynamikou." },
  { icon: "spark", title: "AI jako další člen podpory", text: "Analýza, otázky, shrnutí, cvičení, zpětná vazba." },
  { icon: "lock", title: "Uzavřená skupina", text: "Diskrétnost, důvěra, bezpečí." },
  { icon: "video", title: "Online setkávání", text: "Flexibilně odkudkoliv." },
] as const;

export const aiRoles = [
  { title: "Empatický partner v dialogu", text: "Klade relevantní otázky a pomáhá objevovat nové perspektivy." },
  { title: "Simulace kazuistik a scénářů", text: "Moderátor zadá situaci, AI ji pomůže rozebrat a navrhne možné postupy." },
  { title: "Odborné znalosti 24/7", text: "Teoretické rámce, techniky a cvičení na míru — i mezi setkáními." },
  { title: "Neutrální a nesoudící přítomnost", text: "Pomáhá členům otevřeněji sdílet a zpracovávat témata." },
  { title: "Personalizovaná podpora", text: "Podle průběhu skupiny nabízí cvičení, reflexi a podněty." },
];

export const sessionUses = [
  { title: "Analýza situace", text: "Možné příčiny, dynamika vztahů, varovné signály a otázky k doplnění." },
  { title: "Různé perspektivy", text: "Pohled z různých rolí — partner, šéf, dítě, pozorovatel." },
  { title: "Modelové rozhovory", text: "Náročné situace si můžete bezpečně vyzkoušet nanečisto." },
  { title: "Okamžité shrnutí", text: "Po setkání stručné shrnutí, hlavní témata, uvědomění a doporučení." },
  { title: "Cvičení na míru", text: "Konkrétní techniky, krátké meditace, pracovní listy a úkoly do praxe." },
];

export const avatars = [
  { name: "Empatický průvodce", tone: "rose", traits: ["Naslouchá a klade otázky", "Pomáhá s emocemi", "Podporuje sebepoznání"] },
  { name: "Strategický konzultant", tone: "steel", traits: ["Analyzuje situace", "Navrhuje postupy", "Přináší různé perspektivy"] },
  { name: "Praktický kouč", tone: "gold", traits: ["Dává cvičení a úkoly", "Podporuje změnu návyků", "Sleduje pokrok"] },
] as const;

export const benefits = [
  { title: "Bezpečný prostor", text: "Otevřeně, bez odsuzování, v respektu." },
  { title: "Podpora odborníků", text: "Zkušenosti, které mají skutečný dopad." },
  { title: "Okamžité nástroje", text: "Co funguje, to můžete hned použít." },
  { title: "Viditelný pokrok", text: "Přehledná shrnutí a konkrétní výsledky." },
];

export const steps = [
  { n: "01", title: "15 minut zdarma", text: "Krátký online hovor. Dostanete rychlou podporu a jednoduchou techniku, kterou můžete použít hned." },
  { n: "02", title: "Vyberete skupinu", text: "Společně najdeme skupinu, která sedí vaší situaci — nebo individuální konzultaci." },
  { n: "03", title: "Setkáváme se online", text: "Malá uzavřená skupina, moderátor a AI podpora. 1× týdně, z pohodlí domova." },
  { n: "04", title: "Odcházíte se změnou", text: "Shrnutí po každém setkání, cvičení do praxe a na konci osvědčení o absolvování." },
];

export const credentials = [
  "Ph.D. v oblasti prevence a nápravy sociálně-zdravotní problematiky dětí a mládeže",
  "Pětiletý výcvik ve skupinové psychoanalytické psychoterapii",
  "Linka důvěry, prevence ohrožení rodiny, výuka na JU a UK",
  "Vlastní praxe od roku 2009: krizová intervence, poradenství, skupiny",
];

export const faq = [
  {
    q: "Je to terapie?",
    a: "Ne. Skupiny mají edukační, rozvojový, poradenský a podpůrný charakter — učíme dovednosti a pracujeme s prevencí. Nenahrazují psychoterapii ani psychiatrickou péči. Když je potřeba víc, doporučíme ověřené terapeuty.",
  },
  {
    q: "Co přesně dělá AI?",
    a: "AI je další člen podpory, ne terapeut ani moderátor. Pomáhá s otázkami, shrnutím, cvičeními a modelovými situacemi. Setkání vždy vede člověk — odborník — a ten také rozhoduje, co AI ve skupině dělá.",
  },
  {
    q: "Co se děje s tím, co ve skupině řeknu?",
    a: "Skupina je uzavřená a platí mlčenlivost. Shrnutí ze setkání vidíte jen vy. Data zpracováváme jen s vaším souhlasem; pro vylepšování programů používáme pouze anonymizované, souhrnné údaje bez osobních informací.",
  },
  {
    q: "Jak a kde se setkáváme?",
    a: "Online, 1× týdně. Odkaz do místnosti přijde e-mailem. Stačí počítač nebo telefon s kamerou a klidné místo.",
  },
  {
    q: "Kolik to stojí?",
    a: "Setkání ve skupině stojí 700 nebo 900 Kč podle hladiny. Pro pravidelné účastníky připravujeme zvýhodněný balíček 10 setkání. Individuální konzultace od 1 500 Kč / 60 minut. Úvodní 15minutový hovor je zdarma.",
  },
  {
    q: "Dostanu potvrzení o absolvování?",
    a: "Ano. Po absolvování skupiny dostanete osvědčení o rozvoji se zpětnou vazbou na své silné stránky — hodí se do osobního i profesního portfolia.",
  },
];

export const groupById = (id: string) => groups.find((g) => g.id === id);
export const groupsInArea = (area: AreaId) => groups.filter((g) => g.area === area);
