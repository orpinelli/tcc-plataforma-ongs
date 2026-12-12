import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BotaoDoar from "./BotaoDoar";
import BotaoSeguir from "./BotaoSeguir";
import Galeria from "./Galeria";

export default async function PaginaEntidade({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: entidade } = await supabase.from("entidades").select("*").eq("slug", slug).eq("status", "aprovada").maybeSingle();
  if (!entidade) notFound();

  const { data: necessidades } = await supabase
    .from("necessidades")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("status")
    .order("criado_em", { ascending: false });

  const { data: campanhas } = await supabase
    .from("campanhas")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("termina_em", { ascending: false });
  const hoje = new Date().toISOString().slice(0, 10);
  const digitos = (entidade.telefone ?? "").replace(/\D/g, "");

  const { data: novidades } = await supabase
    .from("novidades")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("criado_em", { ascending: false });

  const { data: prestacoes } = await supabase
    .from("prestacoes_contas")
    .select("*")
    .eq("entidade_id", entidade.id)
    .order("data", { ascending: false });

  const { data: fotos } = await supabase.from("fotos").select("*").eq("entidade_id", entidade.id).order("criado_em", { ascending: false });
  const galeria = (fotos ?? []).map((f) => ({
    id: f.id,
    legenda: f.legenda,
    url: supabase.storage.from("galeria").getPublicUrl(f.caminho).data.publicUrl,
  }));

  let totalGasto = 0;
  for (const p of prestacoes ?? []) totalGasto += Number(p.valor);

  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  const porCategoria: Record<string, number> = {};
  const porMes: Record<string, number> = {};
  for (const p of prestacoes ?? []) {
    porCategoria[p.categoria] = (porCategoria[p.categoria] ?? 0) + Number(p.valor);
    const mes = p.data.slice(0, 7);
    porMes[mes] = (porMes[mes] ?? 0) + Number(p.valor);
  }
  const categorias = Object.entries(porCategoria).sort((a, b) => b[1] - a[1]);
  const maiorCategoria = categorias.length > 0 ? categorias[0][1] : 0;
  const ultimosMeses = Object.entries(porMes).sort().slice(-6);
  let maiorMes = 0;
  for (const [, v] of ultimosMeses) if (v > maiorMes) maiorMes = v;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 pt-32 pb-20">
      <section className="rounded-2xl border border-borda bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-block rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">{entidade.causa}</span>
          <BotaoSeguir ong={{ slug: entidade.slug, nome: entidade.nome, causa: entidade.causa, cidade: entidade.cidade, uf: entidade.uf }} />
        </div>
        <div className="mt-4 flex items-center gap-4">
          <span className="flex h-16 w-16 text-lg shrink-0 items-center justify-center overflow-hidden rounded-full bg-tinta font-semibold text-white">
                {entidade.logo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={entidade.logo_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden>{String(entidade.nome).split(" ").filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join("").toUpperCase()}</span>
                )}
              </span>
          <h1 className="text-[clamp(32px,3vw,52px)] font-medium tracking-[-0.03em] text-tinta">{entidade.nome}</h1>
        </div>
        <p className="mt-1 text-sm text-suave">
          {entidade.cidade}
          {entidade.uf ? " - " + entidade.uf : ""}
        </p>
        <p className="mt-4 text-tinta/80">{entidade.descricao}</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-borda bg-white p-6 md:col-span-2">
          <h2 className="text-lg font-semibold text-tinta">Sobre a organização</h2>
          <p className="mt-2 whitespace-pre-line text-tinta/80">{entidade.historia || entidade.descricao}</p>
          {(entidade.ano_fundacao || entidade.site) && (
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-apoio">
              {entidade.ano_fundacao && <span>Fundada em {entidade.ano_fundacao}</span>}
              {entidade.site && (
                <a href={entidade.site} target="_blank" rel="noopener noreferrer" className="font-medium text-tinta hover:underline">
                  Visitar o site
                </a>
              )}
            </div>
          )}
        </div>
        <div className="rounded-2xl border border-borda bg-white p-6">
          <h2 className="text-lg font-semibold text-tinta">Contato</h2>
          {!entidade.telefone && !entidade.email_contato && !entidade.endereco ? (
            <p className="mt-3 text-sm text-suave">Nenhum contato informado.</p>
          ) : (
            <dl className="mt-3 space-y-3 text-sm">
              {entidade.telefone && (
                <div>
                  <dt className="text-suave">Telefone</dt>
                  <dd className="mt-0.5">
                    <a href={"tel:+55" + digitos} className="font-medium text-tinta hover:underline">
                      {entidade.telefone}
                    </a>
                  </dd>
                </div>
              )}
              {digitos.length >= 10 && (
                <div>
                  <dt className="text-suave">WhatsApp</dt>
                  <dd className="mt-0.5">
                    <a href={"https://wa.me/55" + digitos} target="_blank" rel="noopener noreferrer" className="font-medium text-tinta hover:underline">
                      Conversar no WhatsApp
                    </a>
                  </dd>
                </div>
              )}
              {entidade.email_contato && (
                <div>
                  <dt className="text-suave">E-mail</dt>
                  <dd className="mt-0.5">
                    <a href={"mailto:" + entidade.email_contato} className="font-medium text-tinta hover:underline">
                      {entidade.email_contato}
                    </a>
                  </dd>
                </div>
              )}
              {entidade.endereco && (
                <div>
                  <dt className="text-suave">Endereço</dt>
                  <dd className="mt-0.5 text-tinta/80">{entidade.endereco}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </section>

      {entidade.latitude != null && entidade.longitude != null && (
        <section>
          <h2 className="mb-4 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">Onde estamos</h2>
          <div className="overflow-hidden rounded-2xl border border-borda bg-white">
            <iframe
              title={"Mapa: " + entidade.nome}
              src={
                "https://www.openstreetmap.org/export/embed.html?bbox=" +
                (entidade.longitude - 0.01) + "," + (entidade.latitude - 0.006) + "," + (entidade.longitude + 0.01) + "," + (entidade.latitude + 0.006) +
                "&layer=mapnik&marker=" + entidade.latitude + "," + entidade.longitude
              }
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
          <a
            href={"https://www.openstreetmap.org/?mlat=" + entidade.latitude + "&mlon=" + entidade.longitude + "#map=16/" + entidade.latitude + "/" + entidade.longitude}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-apoio hover:text-black hover:underline"
          >
            Ver mapa ampliado
          </a>
        </section>
      )}

      {galeria.length > 0 && (
        <section>
          <h2 className="mb-4 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">Galeria</h2>
          <Galeria fotos={galeria} />
        </section>
      )}

      {campanhas && campanhas.length > 0 && (
        <section>
          <h2 className="mb-4 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">Campanhas</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {campanhas.map((c) => {
              const percentual = Math.min(100, Math.round((Number(c.arrecadado) / Number(c.meta)) * 100));
              const dias = Math.round((Date.parse(c.termina_em) - Date.parse(hoje)) / 86400000);
              let prazo = "Faltam " + dias + " dias";
              if (dias < 0) prazo = "Encerrada";
              else if (dias === 0) prazo = "Termina hoje";
              else if (dias === 1) prazo = "Falta 1 dia";
              return (
                <div key={c.id} className="rounded-2xl border border-borda bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-tinta">{c.titulo}</h3>
                    {dias < 0 ? (
                      <span className="shrink-0 rounded-full border border-borda bg-fundo px-2.5 py-0.5 text-xs font-medium text-apoio">{prazo}</span>
                    ) : (
                      <span className="shrink-0 rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">{prazo}</span>
                    )}
                  </div>
                  {c.descricao && <p className="mt-2 text-sm text-apoio">{c.descricao}</p>}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-borda">
                    <div className="h-full rounded-full bg-tinta" style={{ width: percentual + "%" }} />
                  </div>
                  <p className="mt-2 text-sm text-tinta/80">
                    {Number(c.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
                      " de " +
                      Number(c.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    <span className="ml-2 text-suave">({percentual}%)</span>
                  </p>
                  <p className="mt-1 text-xs text-suave">Termina em {new Date(c.termina_em + "T00:00:00").toLocaleDateString("pt-BR")}</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">O que precisamos</h2>
        {!necessidades || necessidades.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">
            Nenhuma necessidade cadastrada no momento.
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {necessidades.map((n) => {
              const percentual = Math.min(100, Math.round((Number(n.arrecadado) / Number(n.meta)) * 100));
              return (
                <div key={n.id} className="rounded-2xl border border-borda bg-white p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-tinta">{n.titulo}</h3>
                    {n.tipo === "dinheiro" ? (
                      <span className="rounded-full border border-borda bg-white px-2.5 py-0.5 text-xs font-medium text-tinta">Dinheiro</span>
                    ) : (
                      <span className="rounded-full border border-borda bg-fundo px-2.5 py-0.5 text-xs font-medium text-apoio">Item</span>
                    )}
                  </div>
                  {n.descricao && <p className="mt-2 text-sm text-apoio">{n.descricao}</p>}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-borda">
                    <div className="h-full rounded-full bg-tinta" style={{ width: percentual + "%" }} />
                  </div>
                  <p className="mt-2 text-sm text-tinta/80">
                    {n.tipo === "dinheiro"
                      ? Number(n.arrecadado).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) +
                        " de " +
                        Number(n.meta).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
                      : Number(n.arrecadado).toLocaleString("pt-BR") + " de " + Number(n.meta).toLocaleString("pt-BR") + " " + n.unidade}
                    <span className="ml-2 text-suave">({percentual}%)</span>
                  </p>
                  {n.status === "concluida" && <p className="mt-2 text-sm font-medium text-tinta">Meta atingida. Obrigado!</p>}
                  {n.status === "aberta" && (
                    <div className="mt-4">
                      <BotaoDoar necessidadeId={n.id} titulo={n.titulo} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {novidades && novidades.length > 0 && (
        <section>
          <h2 className="mb-4 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">Novidades</h2>
          <div className="space-y-4">
            {novidades.map((n) => (
              <article key={n.id} className="rounded-2xl border border-borda bg-white p-5">
                <p className="text-xs text-suave">{new Date(n.criado_em).toLocaleDateString("pt-BR")}</p>
                <h3 className="mt-2 font-semibold text-tinta">{n.titulo}</h3>
                <p className="mt-2 whitespace-pre-line text-sm text-apoio">{n.texto}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-1 text-[clamp(22px,1.8vw,30px)] font-medium tracking-tight text-tinta">Prestação de contas</h2>
        {categorias.length > 0 && (
          <div className="my-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-borda bg-white p-5">
              <h3 className="text-sm font-medium text-tinta">Gastos por categoria</h3>
              <div className="mt-4 space-y-3">
                {categorias.map(([categoria, valor]) => (
                  <div key={categoria} title={categoria + ": " + valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}>
                    <div className="flex justify-between text-xs text-apoio">
                      <span>{categoria}</span>
                      <span>{valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-fundo">
                      <div className="h-full rounded-full bg-tinta" style={{ width: Math.max(2, Math.round((valor / maiorCategoria) * 100)) + "%" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-borda bg-white p-5">
              <h3 className="text-sm font-medium text-tinta">Gastos por mês</h3>
              <div className="mt-4 flex h-40 items-end gap-2">
                {ultimosMeses.map(([mes, valor]) => (
                  <div
                    key={mes}
                    className="flex h-full flex-1 flex-col items-center justify-end gap-1"
                    title={meses[Number(mes.slice(5, 7)) - 1] + "/" + mes.slice(2, 4) + ": " + valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                  >
                    <div className="w-full max-w-10 rounded-t-md bg-tinta" style={{ height: Math.max(2, Math.round((valor / maiorMes) * 85)) + "%" }} />
                    <span className="text-[11px] text-suave">{meses[Number(mes.slice(5, 7)) - 1] + "/" + mes.slice(2, 4)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
        <p className="mb-3 text-sm text-apoio">
          Total aplicado: <strong>{totalGasto.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</strong>
        </p>
        {!prestacoes || prestacoes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">
            Nenhum gasto registrado ainda.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-borda bg-white">
            <table className="w-full text-left text-sm">
              <thead className="bg-fundo text-apoio">
                <tr>
                  <th className="px-4 py-2 font-medium">Data</th>
                  <th className="px-4 py-2 font-medium">Descrição</th>
                  <th className="px-4 py-2 font-medium">Categoria</th>
                  <th className="px-4 py-2 text-right font-medium">Valor</th>
                </tr>
              </thead>
              <tbody>
                {prestacoes.map((p) => (
                  <tr key={p.id} className="border-t border-borda">
                    <td className="px-4 py-2">{new Date(p.data + "T00:00:00").toLocaleDateString("pt-BR")}</td>
                    <td className="px-4 py-2">{p.descricao}</td>
                    <td className="px-4 py-2">{p.categoria}</td>
                    <td className="px-4 py-2 text-right">{Number(p.valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
