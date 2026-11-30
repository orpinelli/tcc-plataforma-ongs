/** Remove acentos e converte para minúsculas (usado em buscas). */
export function normalizarTexto(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Gera o endereço da página a partir do nome. Ex.: "Lar Esperança" -> "lar-esperanca". */
export function gerarSlug(texto: string) {
  return normalizarTexto(texto)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
