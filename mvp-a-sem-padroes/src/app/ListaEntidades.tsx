"use client";

import Link from "next/link";
import { useState } from "react";

type Entidade = {
  id: string;
  slug: string;
  nome: string;
  causa: string;
  descricao: string;
  cidade: string;
  uf: string;
  logo_url: string;
  latitude: number | null;
  longitude: number | null;
  necessidadesAbertas: number;
};

export default function ListaEntidades({ entidades }: { entidades: Entidade[] }) {
  const [busca, setBusca] = useState("");
  const [causa, setCausa] = useState("");
  const [uf, setUf] = useState("");
  const [cidade, setCidade] = useState("");
  const [posicao, setPosicao] = useState<{ latitude: number; longitude: number } | null>(null);
  const [erroLocal, setErroLocal] = useState("");

  const causas = Array.from(new Set(entidades.map((e) => e.causa))).sort();
  const porEstado: Record<string, number> = {};
  for (const e of entidades) if (e.uf) porEstado[e.uf] = (porEstado[e.uf] ?? 0) + 1;
  const ufs = Object.keys(porEstado).sort();
  const estadosPorQuantidade = Object.entries(porEstado).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const cidades = Array.from(new Set(entidades.filter((e) => e.uf === uf).map((e) => e.cidade))).sort();

  function distancia(e: Entidade) {
    if (!posicao || e.latitude == null || e.longitude == null) return null;
    const rad = Math.PI / 180;
    const dLat = (e.latitude - posicao.latitude) * rad;
    const dLon = (e.longitude - posicao.longitude) * rad;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(posicao.latitude * rad) * Math.cos(e.latitude * rad) * Math.sin(dLon / 2) ** 2;
    return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function pertoDeMim() {
    setErroLocal("");
    if (posicao) return setPosicao(null);
    if (!navigator.geolocation) return setErroLocal("Não foi possível obter sua localização. Escolha o estado e a cidade.");
    navigator.geolocation.getCurrentPosition(
      (p) => setPosicao({ latitude: p.coords.latitude, longitude: p.coords.longitude }),
      () => setErroLocal("Não foi possível obter sua localização. Escolha o estado e a cidade."),
      { timeout: 10000 },
    );
  }

  const termo = busca
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
  const filtradas = entidades.filter((e) => {
    if (causa && e.causa !== causa) return false;
    if (uf && e.uf !== uf) return false;
    if (cidade && e.cidade !== cidade) return false;
    if (!termo) return true;
    const texto = (e.nome + " " + e.cidade + " " + e.descricao)
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase();
    return texto.includes(termo);
  });
  if (posicao) {
    filtradas.sort((a, b) => (distancia(a) ?? Infinity) - (distancia(b) ?? Infinity));
  }

  let resumo = filtradas.length === 1 ? "1 organização encontrada" : filtradas.length + " organizações encontradas";
  if (cidade) resumo += " em " + cidade + " - " + uf;
  else if (uf) resumo += " em " + uf;
  if (posicao) resumo += " · ordenadas pela distância até você";

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar por nome, cidade ou descrição"
          aria-label="Buscar entidades"
          className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none"
        />
        <select
          value={causa}
          onChange={(e) => setCausa(e.target.value)}
          aria-label="Filtrar por causa"
          className="rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none sm:w-56"
        >
          <option value="">Todas as causas</option>
          {causas.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <select
          value={uf}
          onChange={(e) => {
            setUf(e.target.value);
            setCidade("");
          }}
          aria-label="Filtrar por estado"
          className="rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none sm:w-48"
        >
          <option value="">Todos os estados</option>
          {ufs.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <select
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          disabled={!uf}
          aria-label="Filtrar por cidade"
          className="rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none disabled:cursor-not-allowed disabled:bg-fundo sm:w-64"
        >
          <option value="">Todas as cidades</option>
          {cidades.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <button
          onClick={pertoDeMim}
          aria-pressed={posicao !== null}
          className={
            posicao
              ? "rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px"
              : "rounded-full border border-borda bg-white px-5 py-2.5 text-sm font-medium text-tinta transition hover:-translate-y-px"
          }
        >
          {posicao ? "Perto de mim ✓" : "Perto de mim"}
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {estadosPorQuantidade.map(([u, quantidade]) => (
          <button
            key={u}
            onClick={() => {
              setUf(uf === u ? "" : u);
              setCidade("");
            }}
            aria-pressed={uf === u}
            className={
              uf === u
                ? "rounded-full border border-tinta bg-tinta px-3 py-1 text-xs font-medium text-white"
                : "rounded-full border border-borda bg-white px-3 py-1 text-xs font-medium text-apoio hover:border-tinta"
            }
          >
            {u} · {quantidade}
          </button>
        ))}
      </div>

      {erroLocal ? (
        <p className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erroLocal}</p>
      ) : (
        <p className="mb-4 text-sm text-apoio">{resumo}</p>
      )}

      {filtradas.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-borda bg-white p-8 text-center text-suave">
          Nenhuma entidade encontrada.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtradas.map((e) => (
            <Link
              key={e.id}
              href={"/" + e.slug}
              className="rounded-2xl border border-borda bg-white p-5 transition hover:border-tinta"
            >
              <div className="flex items-start justify-between gap-3">
              <span className="flex h-12 w-12 text-sm shrink-0 items-center justify-center overflow-hidden rounded-full bg-tinta font-semibold text-white">
                {e.logo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={e.logo_url} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden>{e.nome.split(" ").filter((p) => p.length > 2).slice(0, 2).map((p) => p[0]).join("").toUpperCase()}</span>
                )}
              </span>
                <span className="inline-block rounded-full bg-tinta px-2.5 py-0.5 text-xs font-medium text-white">{e.causa}</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-tinta">{e.nome}</h2>
              <p className="mt-1 text-sm text-suave">
                {e.cidade}
                {e.uf ? " - " + e.uf : ""}
                {distancia(e) !== null &&
                  " · " + ((distancia(e) as number) < 1 ? "a menos de 1 km" : "a " + Math.round(distancia(e) as number).toLocaleString("pt-BR") + " km")}
              </p>
              <p className="mt-3 line-clamp-3 text-sm text-tinta/80">{e.descricao}</p>
              <p className="mt-4 text-sm font-medium text-tinta">
                {e.necessidadesAbertas === 0
                  ? "Sem necessidades abertas"
                  : e.necessidadesAbertas === 1
                    ? "1 necessidade aberta"
                    : e.necessidadesAbertas + " necessidades abertas"}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
