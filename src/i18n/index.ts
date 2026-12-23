import type { Lang } from "./config";
import { en } from "./en";
import { es } from "./es";
import { pt, type Dict } from "./pt";

const dicts: Record<Lang, Dict> = { pt, en, es };

export function getDict(lang: Lang) {
  return dicts[lang];
}

export type { Dict, Lang };
