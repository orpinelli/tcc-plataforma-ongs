import { describe, expect, it, vi } from "vitest";
import { extrairFontes, montarPrompt } from "@/features/assistente/prompt";
import { repositorioDoacoes } from "@/features/doacoes/repositorio";
import { eventoDoacaoSchema } from "@/features/doacoes/schemas";
import { necessidadeSchema } from "@/features/necessidades/schemas";
import { descreverProgresso, obterTipo } from "@/features/necessidades/tipos";
import { distanciaKm, formatarDistancia } from "@/lib/geo";
import { mensagemErroBanco, validar } from "@/lib/resultado";

const form = (dados: Record<string, string>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(dados)) f.append(k, v);
  return f;
};

describe("geo", () => {
  it("calcula a distância entre São Paulo e Rio de Janeiro (cerca de 360 km)", () => {
    const km = distanciaKm({ latitude: -23.55, longitude: -46.63 }, { latitude: -22.91, longitude: -43.17 });
    expect(km).toBeGreaterThan(350);
    expect(km).toBeLessThan(370);
  });
  it("formata distâncias curtas e longas", () => {
    expect(formatarDistancia(0.4)).toBe("a menos de 1 km");
    expect(formatarDistancia(1234.4)).toBe("a 1.234 km");
  });
});

describe("Strategy dos tipos de necessidade", () => {
  it("dinheiro descreve em reais e não exige unidade", () => {
    expect(obterTipo("dinheiro").exigeUnidade).toBe(false);
    expect(descreverProgresso({ tipo: "dinheiro", arrecadado: 100, meta: 300, unidade: "" })).toMatch(/R\$\s?100,00 de R\$\s?300,00/);
  });
  it("item descreve com a unidade", () => {
    expect(descreverProgresso({ tipo: "item", arrecadado: 120, meta: 300, unidade: "pacotes" })).toBe("120 de 300 pacotes");
  });
});

describe("validação com Zod", () => {
  it("exige unidade para itens", () => {
    const r = validar(necessidadeSchema, form({ tipo: "item", titulo: "Cobertores", meta: "50", unidade: "" }));
    expect(r.erro?.erros?.unidade?.[0]).toBe("Informe a unidade (ex.: kg, pacotes).");
  });
  it("aceita meta com vírgula e descarta a unidade em dinheiro", () => {
    const r = validar(necessidadeSchema, form({ tipo: "dinheiro", titulo: "Reforma", meta: "1500,50", unidade: "kg" }));
    expect(r.dados).toMatchObject({ meta: 1500.5, unidade: "" });
  });
  it("recusa título curto", () => {
    const r = validar(necessidadeSchema, form({ tipo: "dinheiro", titulo: "ab", meta: "10" }));
    expect(r.erro?.erros?.titulo).toBeDefined();
  });
  it("recusa evento de doação com etapa desconhecida", () => {
    const evento = { necessidadeId: crypto.randomUUID(), etapa: "pago", metodo: "pix", valor: 50 };
    expect(eventoDoacaoSchema.safeParse(evento).success).toBe(false);
  });
  it("traduz erro de chave duplicada do banco", () => {
    expect(mensagemErroBanco({ code: "23505", message: "duplicate" })).toBe("Este endereço já está em uso. Escolha outro.");
  });
});

describe("assistente (RAG)", () => {
  const trechos = [
    { conteudo: "Lar Esperança atende crianças.", entidadeNome: "Lar Esperança", entidadeSlug: "lar-esperanca", similaridade: 0.8 },
    { conteudo: "Lar Esperança precisa de leite.", entidadeNome: "Lar Esperança", entidadeSlug: "lar-esperanca", similaridade: 0.7 },
    { conteudo: "Patas Unidas resgata animais.", entidadeNome: "Patas Unidas", entidadeSlug: "patas-unidas", similaridade: 0.5 },
  ];
  it("numera os trechos no contexto", () => {
    expect(montarPrompt("Quem atende crianças?", trechos)).toContain("[2] Lar Esperança precisa de leite.");
  });
  it("lista cada entidade uma única vez, na ordem de relevância", () => {
    expect(extrairFontes(trechos).map((f) => f.slug)).toEqual(["lar-esperanca", "patas-unidas"]);
  });
});

describe("Repository", () => {
  it("grava o evento de doação na tabela certa, marcado como MVP B", async () => {
    const insert = vi.fn().mockResolvedValue({ error: null });
    const db = { from: vi.fn(() => ({ insert })) };
    await repositorioDoacoes(db as never).registrar({ necessidadeId: "n1", etapa: "inicio", metodo: "", valor: 50 });
    expect(db.from).toHaveBeenCalledWith("doacoes_simuladas");
    expect(insert).toHaveBeenCalledWith({ mvp: "B", necessidade_id: "n1", etapa: "inicio", metodo: "", valor: 50 });
  });
});
