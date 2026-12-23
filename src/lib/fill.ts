/** Troca {nome} pelos valores: fill("Foto de {name}", { name: "Lucas" }). */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (all, key) => String(values[key] ?? all));
}
