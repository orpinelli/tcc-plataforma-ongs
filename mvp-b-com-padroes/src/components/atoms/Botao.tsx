import Link from "next/link";
import type { ComponentProps } from "react";

const variantes = {
  primario: "bg-tinta font-medium text-white transition hover:-translate-y-px",
  secundario: "border border-borda bg-white font-medium text-tinta transition hover:-translate-y-px",
  perigo: "border border-red-200 text-red-700 hover:bg-red-50",
};
const tamanhos = { md: "px-5 py-2.5", sm: "px-3.5 py-1.5" };

type Estilo = { variante?: keyof typeof variantes; tamanho?: keyof typeof tamanhos; largo?: boolean };

const classes = ({ variante = "primario", tamanho = "md", largo }: Estilo, extra = "") =>
  `rounded-full text-sm disabled:opacity-60 ${variantes[variante]} ${tamanhos[tamanho]} ${largo ? "w-full" : ""} ${extra}`;

export function Botao({ variante, tamanho, largo, className, ...props }: ComponentProps<"button"> & Estilo) {
  return <button className={classes({ variante, tamanho, largo }, className)} {...props} />;
}

export function BotaoLink({ variante, tamanho, largo, className, ...props }: ComponentProps<typeof Link> & Estilo) {
  return <Link className={classes({ variante, tamanho, largo }, className)} {...props} />;
}
