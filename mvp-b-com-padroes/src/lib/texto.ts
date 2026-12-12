/** Remove acentos e converte para minúsculas (usado em buscas). */
export function normalizarTexto(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Gera o endereço da página a partir do nome. Ex.: "Rotaract Club Araras-União" -> "rotaract-club-araras-uniao". */
export function gerarSlug(texto: string) {
  return normalizarTexto(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Iniciais das duas primeiras palavras relevantes. Ex.: "Conecta Social" -> "CS". */
export function iniciais(nome: string) {
  return nome
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}
