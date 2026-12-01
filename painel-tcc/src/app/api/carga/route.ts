import { NextResponse } from "next/server";
import { executarCarga, LIMITES, listarTestes, salvarTeste } from "@/lib/carga";

// Tempo máximo da função na Vercel: teste de até 30 s + margem para as últimas respostas.
export const maxDuration = 60;

export async function POST(request: Request) {
  const corpo = await request.json().catch(() => ({}));
  const usuarios = Number(corpo.usuarios);
  const duracao = Number(corpo.duracao);
  if (!LIMITES.usuarios.includes(usuarios) || !LIMITES.duracoes.includes(duracao)) {
    return NextResponse.json({ erro: "Escolha uma das opções de usuários e duração." }, { status: 400 });
  }

  // Um teste por vez, com intervalo mínimo, para não sobrecarregar os sites publicados.
  const [ultimo] = await listarTestes(1);
  const decorrido = ultimo ? (Date.now() - new Date(ultimo.criado_em).getTime()) / 1000 : Infinity;
  if (decorrido < LIMITES.intervaloMinimoS) {
    const faltam = Math.ceil(LIMITES.intervaloMinimoS - decorrido);
    return NextResponse.json({ erro: `Aguarde ${faltam} s: há um intervalo de ${LIMITES.intervaloMinimoS / 60} min entre testes.` }, { status: 429 });
  }

  const resultado = await executarCarga(usuarios, duracao);
  await salvarTeste(resultado);
  return NextResponse.json(resultado);
}
