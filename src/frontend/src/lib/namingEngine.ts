export interface NamingConfig {
  label: string;
  prefixes: string[];
  suffixes: string[];
}

export type CategoryKey =
  | "creative"
  | "tech"
  | "professional"
  | "manufacturing"
  | "agriculture"
  | "retail"
  | "other";

export const NAMING_CONFIG: Record<CategoryKey, NamingConfig> = {
  creative: {
    label: "Creative & Design",
    prefixes: [
      "Vivid",
      "Bold",
      "Canvas",
      "Art",
      "Vision",
      "Nova",
      "Spark",
      "Echo",
    ],
    suffixes: [
      "studio",
      "lab",
      "flow",
      "craft",
      "wave",
      "design",
      "canvas",
      "gallery",
    ],
  },
  tech: {
    label: "Tech & AI",
    prefixes: [
      "Cyber",
      "Data",
      "Bit",
      "Logic",
      "Neural",
      "Pixel",
      "Cloud",
      "Nexus",
    ],
    suffixes: [
      "io",
      "tech",
      "base",
      "node",
      "byte",
      "labs",
      "systems",
      "ai",
      "hub",
    ],
  },
  professional: {
    label: "Professional Services",
    prefixes: [
      "Apex",
      "Prime",
      "Elite",
      "Nova",
      "Summit",
      "Sterling",
      "Pinnacle",
    ],
    suffixes: [
      " & Co",
      " Group",
      " Global",
      " Partners",
      " Advisors",
      " Capital",
      " Associates",
    ],
  },
  manufacturing: {
    label: "Manufacturing",
    prefixes: ["Prime", "Flex", "Titan", "Advanced", "Precision", "Core"],
    suffixes: [
      "works",
      "forge",
      "systems",
      "tech",
      "solutions",
      "industries",
      "dynamics",
    ],
  },
  agriculture: {
    label: "Agriculture & Food",
    prefixes: ["Green", "Pure", "Fresh", "Vital", "Harvest", "Root", "Earth"],
    suffixes: [
      "harvest",
      "fields",
      "grow",
      "earth",
      "market",
      "fresh",
      "roots",
      "fare",
    ],
  },
  retail: {
    label: "Retail & Commerce",
    prefixes: ["Zenith", "Peak", "Quest", "Bright", "Luxe", "Swift", "Bold"],
    suffixes: [
      "mart",
      "shop",
      "hub",
      "zone",
      "square",
      "place",
      "outlet",
      "express",
    ],
  },
  other: {
    label: "Other Sectors",
    prefixes: ["Pure", "Zen", "Vital", "Soul", "Trust", "Core", "Flex"],
    suffixes: [
      "well",
      "life",
      "center",
      "care",
      "solutions",
      "health",
      "link",
      "way",
    ],
  },
};

export const CATEGORY_KEYS: CategoryKey[] = [
  "creative",
  "tech",
  "professional",
  "manufacturing",
  "agriculture",
  "retail",
  "other",
];

function titleCase(str: string): string {
  return str
    .split(" ")
    .map((word) => {
      if (word.startsWith("&")) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(" ");
}

function hasTripleLetters(str: string): boolean {
  for (let i = 0; i < str.length - 2; i++) {
    if (
      str[i].toLowerCase() === str[i + 1].toLowerCase() &&
      str[i].toLowerCase() === str[i + 2].toLowerCase()
    ) {
      return true;
    }
  }
  return false;
}

function dropVowels(word: string): string {
  return word.replace(/[aeiou]/gi, "");
}

function dropTrailingVowel(word: string): string {
  return word.replace(/[aeiou]$/i, "");
}

function safeCombine(a: string, b: string): string | null {
  const combined = `${a}${b}`;
  if (hasTripleLetters(combined)) return null;
  return combined;
}

export function generateNames(
  keywords: string[],
  categoryKey: string,
): string[] {
  const config = NAMING_CONFIG[categoryKey as CategoryKey];
  if (!config) return [];

  const keyword1 = keywords[0]?.trim() ?? "";
  const keyword2 = keywords[1]?.trim() ?? "";

  if (!keyword1) return [];

  const results = new Set<string>();

  const { prefixes, suffixes } = config;

  // Method A: Prefix + first keyword
  for (const prefix of prefixes) {
    const name = safeCombine(prefix, keyword1);
    if (name) results.add(titleCase(name));
  }

  // Method A: first keyword + suffix
  for (const suffix of suffixes) {
    const name = safeCombine(keyword1, suffix);
    if (name) results.add(titleCase(name));
  }

  // Method B: Portmanteau — first 3-4 chars of keyword1 + keyword2 (if two provided)
  if (keyword2) {
    const sliceLen = Math.min(Math.ceil(keyword1.length / 2), 4);
    const blend = `${keyword1.slice(0, sliceLen)}${keyword2}`;
    const blendName = safeCombine("", blend);
    if (blendName) results.add(titleCase(blendName));

    // Reverse portmanteau
    const sliceLen2 = Math.min(Math.ceil(keyword2.length / 2), 4);
    const blend2 = `${keyword2.slice(0, sliceLen2)}${keyword1}`;
    const blendName2 = safeCombine("", blend2);
    if (blendName2) results.add(titleCase(blendName2));
  }

  // Method B: first 3-4 chars of keyword + suffix
  for (const suffix of suffixes.slice(0, 4)) {
    const sliceLen = Math.min(Math.ceil(keyword1.length / 2), 4);
    const blend = `${keyword1.slice(0, sliceLen)}${suffix}`;
    const blended = safeCombine("", blend);
    if (blended) results.add(titleCase(blended));
  }

  // Method C: Vowel-drop — remove vowels from keyword + suffix
  const vowelDropped = dropVowels(keyword1);
  if (vowelDropped && vowelDropped !== keyword1) {
    for (const suffix of suffixes.slice(0, 3)) {
      const name = safeCombine(vowelDropped, suffix);
      if (name) results.add(titleCase(name));
    }
  }

  // Method C: remove trailing vowel + 'ify'
  const trailingDropped = dropTrailingVowel(keyword1);
  const ifyName = safeCombine(trailingDropped, "ify");
  if (ifyName && ifyName !== `${keyword1}ify`) {
    results.add(titleCase(ifyName));
  }

  // If keyword2 provided, add prefix + keyword2 combos (partial)
  if (keyword2) {
    for (const prefix of prefixes.slice(0, 3)) {
      const name = safeCombine(prefix, keyword2);
      if (name) results.add(titleCase(name));
    }

    for (const suffix of suffixes.slice(0, 3)) {
      const name = safeCombine(keyword2, suffix);
      if (name) results.add(titleCase(name));
    }
  }

  return Array.from(results).filter(Boolean);
}
