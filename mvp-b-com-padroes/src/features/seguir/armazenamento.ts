/**
 * Armazenamento das ONGs seguidas no navegador (localStorage).
 * Funciona como uma pequena "store" observável: os componentes assinam as mudanças.
 */
export type OngSeguida = { slug: string; nome: string; causa: string; cidade: string; uf: string };

const CHAVE = "conecta-ongs:seguindo";
const VAZIA: OngSeguida[] = [];
const ouvintes = new Set<() => void>();
let cache: { bruto: string | null; lista: OngSeguida[] } = { bruto: null, lista: VAZIA };

export function lerSeguidas(): OngSeguida[] {
  const bruto = localStorage.getItem(CHAVE);
  if (bruto !== cache.bruto) cache = { bruto, lista: bruto ? JSON.parse(bruto) : VAZIA };
  return cache.lista;
}

export const lerNoServidor = () => VAZIA;

function gravar(lista: OngSeguida[]) {
  localStorage.setItem(CHAVE, JSON.stringify(lista));
  ouvintes.forEach((avisar) => avisar());
}

export function assinar(avisar: () => void) {
  ouvintes.add(avisar);
  window.addEventListener("storage", avisar);
  return () => {
    ouvintes.delete(avisar);
    window.removeEventListener("storage", avisar);
  };
}

export const seguir = (ong: OngSeguida) => gravar([...lerSeguidas(), ong]);
export const deixarDeSeguir = (slug: string) => gravar(lerSeguidas().filter((o) => o.slug !== slug));
