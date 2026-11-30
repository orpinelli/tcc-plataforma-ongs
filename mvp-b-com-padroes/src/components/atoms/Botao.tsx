import Link from "next/link";
import type { ComponentProps } from "react";

const variantes = {
  primario: "bg-emerald-600 font-medium text-white hover:bg-emerald-700",
  secundario: "border border-gray-300 text-gray-700 hover:bg-gray-50",
  perigo: "border border-red-200 text-red-700 hover:bg-red-50",
};
const tamanhos = { md: "px-4 py-2", sm: "px-3 py-1.5" };

type Estilo = { variante?: keyof typeof variantes; tamanho?: keyof typeof tamanhos; largo?: boolean };

const classes = ({ variante = "primario", tamanho = "md", largo }: Estilo, extra = "") =>
  `rounded-md text-sm disabled:opacity-60 ${variantes[variante]} ${tamanhos[tamanho]} ${largo ? "w-full" : ""} ${extra}`;

export function Botao({ variante, tamanho, largo, className, ...props }: ComponentProps<"button"> & Estilo) {
  return <button className={classes({ variante, tamanho, largo }, className)} {...props} />;
}

export function BotaoLink({ variante, tamanho, largo, className, ...props }: ComponentProps<typeof Link> & Estilo) {
  return <Link className={classes({ variante, tamanho, largo }, className)} {...props} />;
}
