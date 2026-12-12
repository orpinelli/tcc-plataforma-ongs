import { NextResponse } from "next/server";

// Consulta leve diária (agendada em vercel.json) para o plano gratuito do Supabase
// não pausar o banco por inatividade, o que derruba os dois MVPs e o painel.

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !chave) return NextResponse.json({ ok: false, erro: "Supabase não configurado." }, { status: 503 });

  const inicio = Date.now();
  try {
    const r = await fetch(`${url}/rest/v1/entidades?select=slug&limit=1`, {
      headers: { apikey: chave, Authorization: `Bearer ${chave}` },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    return NextResponse.json({ ok: r.ok, status: r.status, ms: Date.now() - inicio }, { status: r.ok ? 200 : 502 });
  } catch (erro) {
    return NextResponse.json({ ok: false, erro: String(erro) }, { status: 502 });
  }
}
