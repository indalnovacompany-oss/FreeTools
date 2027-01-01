import {
  CATEGORIES,
  TOOLS,
  CategoryId,
  CategoryMeta,
  ToolDefinition,
  getCategoryById,
  getCategoryHref,
  getToolHref,
} from "./tools";
import {
  COUNTRIES,
  COUNTRY_TOOLS,
  CountryMeta,
  CountrySlug,
  CountryToolItem,
  getCountryBySlug,
  getCountryToolHref,
} from "./countryTools";
import type { LocaleCode } from "./locales";
import { getLocalizedToolName } from "./toolTranslations";

export const CATEGORY_ALIASES: Record<CategoryId, string[]> = {
  pdf: ["pdf", "pdfs", "document", "documents", "doc", "docs"],
  image: ["image", "images", "photo", "photos", "pic", "dng", "heic", "heif", "jpg", "jpeg", "png", "webp", "gif", "raw"],
  money: ["money", "finance", "financial", "loan", "interest", "tax", "seller", "banking"],
  calc: ["calc", "calculator", "calculators", "student", "study", "daily", "math", "marks", "grade"],
  text: ["text", "string", "words", "writing", "font", "fonts", "bio"],
  util: ["util", "utility", "utilities", "timer", "qr", "barcode"],
  dev: ["dev", "developer", "ai", "llm", "api", "css", "sql", "jwt", "cron", "regex", "hash", "ssl", "docker", "security", "crypto"],
};

export const COUNTRY_ALIASES: Record<CountrySlug, string[]> = {
  us: ["us", "usa", "america", "united states", "american"],
  germany: ["germany", "de", "deutschland", "german"],
  spain: ["spain", "es", "espana", "spanish"],
  turkey: ["turkey", "tr", "turkiye", "turkish"],
  canada: ["canada", "ca", "canadian"],
  australia: ["australia", "au", "aussie", "australian"],
  brazil: ["brazil", "br", "brasil", "brazilian"],
  japan: ["japan", "jp", "nippon", "nihon", "japanese"],
  "south-korea": ["south korea", "korea", "kr", "korean", "hanguk"],
};

/** Lowercase and strip accents so "bafoeg" / "bafog" matches "BAföG", "matricula" matches "Matrícula". */
export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Expand German umlauts (ä→ae, ö→oe, ü→ue) for alternate transliterations like "bafoeg". */
function foldUmlauts(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss");
}

function textMatches(haystack: string, needle: string): boolean {
  if (!needle) return false;
  const normHay = normalizeText(haystack);
  const normNeedle = normalizeText(needle);
  if (normHay.includes(normNeedle)) return true;
  return foldUmlauts(haystack).includes(normNeedle);
}

function textEquals(a: string, b: string): boolean {
  return normalizeText(a) === normalizeText(b) || foldUmlauts(a) === normalizeText(b);
}

function textStartsWith(haystack: string, needle: string): boolean {
  return (
    normalizeText(haystack).startsWith(normalizeText(needle)) ||
    foldUmlauts(haystack).startsWith(normalizeText(needle))
  );
}

export interface ScoredToolShortcut {
  kind: "core" | "country";
  id: string;
  label: string;
  href: string;
  icon?: string;
  category?: CategoryId;
  countryCode?: string;
  countryName?: string;
  score: number;
}

export interface UnifiedSearchResults {
  query: string;
  matchedCategories: CategoryMeta[];
  hasExactCategory: boolean;
  matchedCountries: CountryMeta[];
  hasExactCountry: boolean;
  coreTools: ToolDefinition[];
  countryTools: CountryToolItem[];
  quickTools: ScoredToolShortcut[];
  topActionHref: string | null;
}

export function matchCategories(
  rawQuery: string,
  localizedNames?: Partial<Record<CategoryId, string>>
): { categories: CategoryMeta[]; hasExact: boolean } {
  const q = normalizeText(rawQuery.trim());
  if (q.length < 2) return { categories: [], hasExact: false };

  const exact: CategoryMeta[] = [];
  const partial: CategoryMeta[] = [];

  for (const cat of CATEGORIES) {
    const local = localizedNames?.[cat.id] || "";
    const aliases = CATEGORY_ALIASES[cat.id] || [];
    const isExact =
      textEquals(cat.id, q) ||
      textEquals(cat.shortName, q) ||
      textEquals(cat.name, q) ||
      (local !== "" && textEquals(local, q)) ||
      aliases.some((a) => textEquals(a, q));

    if (isExact) {
      exact.push(cat);
      continue;
    }

    const isPartial =
      textMatches(cat.id, q) ||
      textMatches(cat.shortName, q) ||
      textMatches(cat.name, q) ||
      (local !== "" && textMatches(local, q)) ||
      (q.length >= 3 && aliases.some((a) => textStartsWith(a, q)));

    if (isPartial) partial.push(cat);
  }

  return { categories: [...exact, ...partial], hasExact: exact.length > 0 };
}

export function matchCountries(rawQuery: string): { countries: CountryMeta[]; hasExact: boolean } {
  const q = normalizeText(rawQuery.trim());
  if (q.length < 2) return { countries: [], hasExact: false };

  const exact: CountryMeta[] = [];
  const partial: CountryMeta[] = [];

  for (const c of COUNTRIES) {
    const aliases = COUNTRY_ALIASES[c.slug] || [];
    const isExact =
      textEquals(c.slug, q) ||
      textEquals(c.code, q) ||
      textEquals(c.name, q) ||
      aliases.some((a) => textEquals(a, q));

    if (isExact) {
      exact.push(c);
      continue;
    }

    if (q.length >= 3) {
      const isPartial =
        textMatches(c.name, q) ||
        textMatches(c.slug, q) ||
        aliases.some((a) => textStartsWith(a, q));
      if (isPartial) partial.push(c);
    }
  }

  return { countries: [...exact, ...partial], hasExact: exact.length > 0 };
}

function scoreCoreTool(
  tool: ToolDefinition,
  q: string,
  localeCode: LocaleCode,
  localizedCatNames: Partial<Record<CategoryId, string>>,
  matchedCategoryIds: Set<CategoryId>
): number {
  const localName = getLocalizedToolName(tool, localeCode);
  const cat = getCategoryById(tool.category);
  const localCat = localizedCatNames[tool.category] || "";
  const slugWords = tool.slug.replace(/-/g, " ");

  let score = 0;

  if (textEquals(tool.name, q) || textEquals(localName, q) || textEquals(slugWords, q)) {
    score = 100;
  } else if (textStartsWith(tool.name, q) || textStartsWith(localName, q) || textStartsWith(slugWords, q)) {
    score = 80;
  } else if (textMatches(tool.name, q) || textMatches(localName, q)) {
    score = 65;
  } else if (textMatches(slugWords, q)) {
    score = 55;
  } else if (tool.seoKeywords.some((k) => textEquals(k, q))) {
    score = 50;
  } else if (tool.seoKeywords.some((k) => textMatches(k, q))) {
    score = 40;
  } else if (textMatches(tool.shortDesc, q) || textMatches(tool.longDesc, q)) {
    score = 25;
  } else if (
    matchedCategoryIds.has(tool.category) ||
    textMatches(cat.name, q) ||
    (localCat !== "" && textMatches(localCat, q))
  ) {
    score = 15;
  }

  // Slight boost for popular tools on ties
  if (score > 0 && tool.popular) score += 2;
  return score;
}

function scoreCountryTool(
  ct: CountryToolItem,
  q: string,
  matchedCountrySlugs: Set<CountrySlug>
): number {
  const c = getCountryBySlug(ct.country);
  const slugWords = ct.slug.replace(/-/g, " ");
  const countryAliases = COUNTRY_ALIASES[ct.country] || [];

  if (textEquals(ct.name, q) || textEquals(slugWords, q)) return 100;
  if (textStartsWith(ct.name, q) || textStartsWith(slugWords, q)) return 80;
  if (textMatches(ct.name, q)) return 65;
  if (textMatches(slugWords, q)) return 55;
  if (textMatches(ct.shortDesc, q) || textMatches(ct.description, q)) return 30;
  if (
    matchedCountrySlugs.has(ct.country) ||
    (c && textMatches(c.name, q)) ||
    (q.length >= 3 && countryAliases.some((a) => textMatches(a, q)))
  ) {
    return 15;
  }
  return 0;
}

export function getUnifiedSearchResults(
  rawQuery: string,
  localeCode: LocaleCode,
  localizedCatNames: Partial<Record<CategoryId, string>>
): UnifiedSearchResults {
  const trimmed = rawQuery.trim();
  const q = normalizeText(trimmed);

  if (!q) {
    return {
      query: "",
      matchedCategories: [],
      hasExactCategory: false,
      matchedCountries: [],
      hasExactCountry: false,
      coreTools: TOOLS,
      countryTools: [],
      quickTools: [],
      topActionHref: null,
    };
  }

  const { categories: matchedCategories, hasExact: hasExactCategory } = matchCategories(
    trimmed,
    localizedCatNames
  );
  const { countries: matchedCountries, hasExact: hasExactCountry } = matchCountries(trimmed);

  const matchedCategoryIds = new Set(matchedCategories.map((c) => c.id));
  const matchedCountrySlugs = new Set(matchedCountries.map((c) => c.slug));

  const scoredCore = TOOLS.map((tool) => ({
    tool,
    score: scoreCoreTool(tool, q, localeCode, localizedCatNames, matchedCategoryIds),
  }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const scoredCountry = COUNTRY_TOOLS.map((ct) => ({
    tool: ct,
    score: scoreCountryTool(ct, q, matchedCountrySlugs),
  }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  const combinedQuick: ScoredToolShortcut[] = [
    ...scoredCore.map((e) => ({
      kind: "core" as const,
      id: `core-${e.tool.id}`,
      label: getLocalizedToolName(e.tool, localeCode),
      href: getToolHref(e.tool),
      icon: e.tool.icon,
      category: e.tool.category,
      score: e.score,
    })),
    ...scoredCountry.map((e) => {
      const c = getCountryBySlug(e.tool.country);
      return {
        kind: "country" as const,
        id: `country-${e.tool.id}`,
        label: e.tool.name,
        href: getCountryToolHref(e.tool),
        countryCode: c?.code || "US",
        countryName: c?.name,
        score: e.score,
      };
    }),
  ]
    .filter((item) => item.score >= 25)
    .sort((a, b) => b.score - a.score);

  // If the query is an exact category or country name (like "pdf", "money", "germany"),
  // keep the shortcut strip focused on the category/country hub button.
  const quickTools =
    hasExactCategory || hasExactCountry ? [] : combinedQuick.slice(0, 3);

  let topActionHref: string | null = null;
  if (hasExactCategory && matchedCategories.length > 0) {
    topActionHref = getCategoryHref(matchedCategories[0].id);
  } else if (hasExactCountry && matchedCountries.length > 0) {
    topActionHref = `/country/${matchedCountries[0].slug}`;
  } else if (combinedQuick.length > 0) {
    topActionHref = combinedQuick[0].href;
  } else if (matchedCategories.length > 0) {
    topActionHref = getCategoryHref(matchedCategories[0].id);
  } else if (matchedCountries.length > 0) {
    topActionHref = `/country/${matchedCountries[0].slug}`;
  } else if (scoredCore.length > 0) {
    topActionHref = getToolHref(scoredCore[0].tool);
  } else if (scoredCountry.length > 0) {
    topActionHref = getCountryToolHref(scoredCountry[0].tool);
  }

  return {
    query: trimmed,
    matchedCategories,
    hasExactCategory,
    matchedCountries,
    hasExactCountry,
    coreTools: scoredCore.map((e) => e.tool),
    countryTools: scoredCountry.map((e) => e.tool),
    quickTools,
    topActionHref,
  };
}
