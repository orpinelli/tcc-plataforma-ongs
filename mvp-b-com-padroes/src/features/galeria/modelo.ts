export type Foto = { id: string; caminho: string; legenda: string; url: string };

export const BALDE = "galeria";
export const TAMANHO_MAXIMO = 3 * 1024 * 1024;

/** Tipos aceitos e a extensão usada no nome do arquivo. */
export const TIPOS_IMAGEM = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;
export type TipoImagem = keyof typeof TIPOS_IMAGEM;
