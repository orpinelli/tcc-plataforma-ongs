"use client";

import Link from "next/link";
import { Alerta, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { entrar } from "../actions";

export function FormLogin() {
  const { aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(entrar);

  return (
    <Cartao className="mx-auto mt-36 mb-20 max-w-sm p-8">
      <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Entrar</h1>
      <p className="mt-1 text-sm text-apoio">Acesse o painel da sua entidade.</p>
      <form onSubmit={aoEnviar} className="mt-6 space-y-4">
        <CampoFormulario id="email" rotulo="E-mail" erros={erros.email}>
          <Campo id="email" name="email" type="email" />
        </CampoFormulario>
        <CampoFormulario id="senha" rotulo="Senha" erros={erros.senha}>
          <Campo id="senha" name="senha" type="password" />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Entrando..." : "Entrar"}
        </Botao>
      </form>
      <p className="mt-4 text-center text-sm text-apoio">
        Ainda não tem conta?{" "}
        <Link href="/cadastrar" className="font-medium text-tinta hover:underline">
          Cadastre-se
        </Link>
      </p>
    </Cartao>
  );
}
