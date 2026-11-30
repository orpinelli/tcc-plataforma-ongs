"use client";

import Link from "next/link";
import { Alerta, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { cadastrar } from "../actions";

export function FormCadastro() {
  const { aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(cadastrar);

  return (
    <Cartao className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-bold text-gray-900">Criar conta</h1>
      <p className="mt-1 text-sm text-gray-600">Depois você cadastra os dados da sua entidade.</p>
      <form onSubmit={aoEnviar} className="mt-6 space-y-4">
        <CampoFormulario id="nome" rotulo="Seu nome" erros={erros.nome}>
          <Campo id="nome" name="nome" />
        </CampoFormulario>
        <CampoFormulario id="email" rotulo="E-mail" erros={erros.email}>
          <Campo id="email" name="email" type="email" />
        </CampoFormulario>
        <CampoFormulario id="senha" rotulo="Senha" erros={erros.senha}>
          <Campo id="senha" name="senha" type="password" />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente} largo>
          {pendente ? "Criando..." : "Criar conta"}
        </Botao>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">
        Já tem conta?{" "}
        <Link href="/entrar" className="font-medium text-emerald-700 hover:underline">
          Entrar
        </Link>
      </p>
    </Cartao>
  );
}
