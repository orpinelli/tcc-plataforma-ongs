import type { Entidade } from "./modelo";

export type ItemContato = { rotulo: string; texto: string; link?: string; externo?: boolean };

/** Monta a lista de formas de contato a partir dos dados da entidade (só as preenchidas). */
export function itensDeContato(e: Entidade): ItemContato[] {
  const digitos = e.telefone.replace(/\D/g, "");
  const itens: (ItemContato | false)[] = [
    !!e.telefone && { rotulo: "Telefone", texto: e.telefone, link: `tel:+55${digitos}` },
    digitos.length >= 10 && { rotulo: "WhatsApp", texto: "Conversar no WhatsApp", link: `https://wa.me/55${digitos}`, externo: true },
    !!e.emailContato && { rotulo: "E-mail", texto: e.emailContato, link: `mailto:${e.emailContato}` },
    !!e.endereco && { rotulo: "Endereço", texto: e.endereco },
  ];
  return itens.filter((i): i is ItemContato => !!i);
}

/** URLs do OpenStreetMap: mapa incorporado e mapa ampliado. */
export function urlsDoMapa(latitude: number, longitude: number) {
  const bbox = [longitude - 0.01, latitude - 0.006, longitude + 0.01, latitude + 0.006].join(",");
  return {
    incorporado: `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`,
    ampliado: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`,
  };
}
