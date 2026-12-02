import { act, render, renderHook, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BotaoDoar } from "@/features/doacoes/components/BotaoDoar";
import { useFluxoDoacao } from "@/features/doacoes/hooks/useFluxoDoacao";

// Único dublê necessário: a Server Action que grava a etapa.
const registrarEtapaDoacao = vi.fn();
vi.mock("@/features/doacoes/actions", () => ({ registrarEtapaDoacao: (e: unknown) => registrarEtapaDoacao(e) }));

beforeEach(() => registrarEtapaDoacao.mockClear());

describe("fluxo de doação simulada", () => {
  it("hook: percorre escolha → pix → concluída e registra as três etapas", () => {
    const { result } = renderHook(() => useFluxoDoacao("n1"));
    act(() => result.current.abrir());
    act(() => result.current.escolherMetodo("pix"));
    act(() => result.current.concluir());
    expect(result.current.etapa).toBe("concluida");
    expect(registrarEtapaDoacao.mock.calls.map(([e]) => e.etapa)).toEqual(["inicio", "metodo", "concluida"]);
  });

  it("tela: doação por Pix de R$ 100", async () => {
    const usuario = userEvent.setup();
    render(<BotaoDoar necessidadeId="n1" titulo="Reforma da cozinha" />);
    await usuario.click(screen.getByRole("button", { name: "Doar" }));
    await usuario.click(screen.getByRole("button", { name: "R$ 100" }));
    await usuario.click(screen.getByRole("button", { name: /Pix/ }));
    await usuario.click(screen.getByRole("button", { name: "Simular pagamento" }));
    expect(screen.getByText("Doação simulada concluída")).toBeTruthy();
    expect(registrarEtapaDoacao).toHaveBeenLastCalledWith({ necessidadeId: "n1", etapa: "concluida", metodo: "pix", valor: 100 });
  });
});
