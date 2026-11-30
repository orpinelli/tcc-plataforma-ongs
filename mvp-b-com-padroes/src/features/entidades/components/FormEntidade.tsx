"use client";

import { useState } from "react";
import { Alerta, AreaTexto, Avatar, Botao, Campo } from "@/components/atoms";
import { Cartao, CampoFormulario } from "@/components/molecules";
import { useAcaoFormulario } from "@/hooks/useAcaoFormulario";
import { gerarSlug } from "@/lib/texto";
import { salvarEntidade } from "../actions";
import type { Entidade } from "../modelo";

/** Campos de texto simples do formulário, definidos uma única vez. */
const camposContato = [
  { nome: "emailContato", rotulo: "E-mail de contato" },
  { nome: "telefone", rotulo: "Telefone" },
] as const;

type Opcional = { nome: "latitude" | "longitude" | "anoFundacao" | "site"; rotulo: string; modo?: "decimal" | "numeric"; exemplo?: string };

const coordenadas: Opcional[] = [
  { nome: "latitude", rotulo: "Latitude", modo: "decimal" },
  { nome: "longitude", rotulo: "Longitude", modo: "decimal" },
];
const complementos: Opcional[] = [
  { nome: "anoFundacao", rotulo: "Ano de fundação", modo: "numeric" },
  { nome: "site", rotulo: "Site", exemplo: "https://" },
];

function CampoLocalizacao({ nome, rotulo, modo, exemplo, erros, valor }: Opcional & { erros?: string[]; valor?: string | number | null }) {
  return (
    <CampoFormulario id={nome} rotulo={rotulo} erros={erros}>
      <Campo id={nome} name={nome} inputMode={modo} defaultValue={valor ?? ""} placeholder={exemplo} />
    </CampoFormulario>
  );
}

export function FormEntidade({ entidade }: { entidade?: Entidade }) {
  const { aoEnviar, pendente, erros, mensagemErro } = useAcaoFormulario(salvarEntidade);
  const [slug, setSlug] = useState(entidade?.slug ?? "");

  return (
    <Cartao className="p-6">
      <form onSubmit={aoEnviar} className="space-y-4">
        {entidade && (
          <div className="flex items-center gap-4">
            <Avatar imagem={entidade.logoUrl} nome={entidade.nome} tamanho="g" />
            <CampoFormulario id="logo" rotulo="Logo (PNG, JPG ou WebP, até 1 MB)" erros={erros.logo} className="flex-1">
              <Campo id="logo" name="logo" type="file" accept="image/jpeg,image/png,image/webp" />
            </CampoFormulario>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <CampoFormulario id="nome" rotulo="Nome da entidade" erros={erros.nome}>
            <Campo id="nome" name="nome" defaultValue={entidade?.nome} onChange={(e) => !entidade && setSlug(gerarSlug(e.target.value))} />
          </CampoFormulario>
          <CampoFormulario id="slug" rotulo={`Endereço da página (/${slug || "nome"})`} erros={erros.slug}>
            <Campo id="slug" name="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
          </CampoFormulario>
          <CampoFormulario id="causa" rotulo="Causa" erros={erros.causa}>
            <Campo id="causa" name="causa" defaultValue={entidade?.causa} placeholder="Ex.: Idosos, Educação" />
          </CampoFormulario>
          <div className="grid grid-cols-3 gap-2">
            <CampoFormulario id="cidade" rotulo="Cidade" erros={erros.cidade} className="col-span-2">
              <Campo id="cidade" name="cidade" defaultValue={entidade?.cidade} />
            </CampoFormulario>
            <CampoFormulario id="uf" rotulo="UF" erros={erros.uf}>
              <Campo id="uf" name="uf" maxLength={2} defaultValue={entidade?.uf} />
            </CampoFormulario>
          </div>
          {camposContato.map((c) => (
            <CampoFormulario key={c.nome} id={c.nome} rotulo={c.rotulo} erros={erros[c.nome]}>
              <Campo id={c.nome} name={c.nome} defaultValue={entidade?.[c.nome]} />
            </CampoFormulario>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <CampoFormulario id="endereco" rotulo="Endereço" erros={erros.endereco} className="sm:col-span-2">
            <Campo id="endereco" name="endereco" defaultValue={entidade?.endereco} />
          </CampoFormulario>
          {coordenadas.map((c) => (
            <CampoLocalizacao key={c.nome} {...c} erros={erros[c.nome]} valor={entidade?.[c.nome]} />
          ))}
          <p className="text-xs text-suave sm:col-span-2">Dica: no Google Maps, clique com o botão direito no local para copiar as coordenadas.</p>
          {complementos.map((c) => (
            <CampoLocalizacao key={c.nome} {...c} erros={erros[c.nome]} valor={entidade?.[c.nome]} />
          ))}
        </div>
        <CampoFormulario id="descricao" rotulo="Descrição curta" erros={erros.descricao}>
          <AreaTexto id="descricao" name="descricao" rows={2} defaultValue={entidade?.descricao} />
        </CampoFormulario>
        <CampoFormulario id="historia" rotulo="História" erros={erros.historia}>
          <AreaTexto id="historia" name="historia" rows={5} defaultValue={entidade?.historia} />
        </CampoFormulario>
        {mensagemErro && <Alerta>{mensagemErro}</Alerta>}
        <Botao type="submit" disabled={pendente}>
          {pendente ? "Salvando..." : entidade ? "Salvar alterações" : "Enviar cadastro"}
        </Botao>
      </form>
    </Cartao>
  );
}
