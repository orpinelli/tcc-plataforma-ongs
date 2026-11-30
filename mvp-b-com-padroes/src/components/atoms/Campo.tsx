import type { ComponentProps } from "react";
import { classeCampoBase } from "./estilos";

type Opcoes = { compacto?: boolean };
const classes = (compacto: boolean | undefined, extra: string) => `${classeCampoBase} ${compacto ? "py-1.5" : "py-2"} ${extra}`;

export function Campo({ compacto, className = "", ...props }: ComponentProps<"input"> & Opcoes) {
  return <input className={classes(compacto, className)} {...props} />;
}

export function AreaTexto({ className = "", ...props }: ComponentProps<"textarea">) {
  return <textarea className={classes(false, className)} {...props} />;
}

export function Selecao({ className = "", ...props }: ComponentProps<"select">) {
  return <select className={classes(false, className)} {...props} />;
}
