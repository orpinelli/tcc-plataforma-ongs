import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import BotaoDoar from "@/app/[slug]/BotaoDoar";

// O componente chama o Supabase diretamente: o teste precisa imitar a cadeia
// createClient() → from(tabela) → insert(dados) → then().
const insert = vi.fn(() => ({ then: (f: () => void) => f() }));
const from = vi.fn(() => ({ insert }));
vi.mock("@/lib/supabase/client", () => ({ createClient: () => ({ from }) }));

beforeEach(() => {
  insert.mockClear();
  from.mockClear();
});

describe("fluxo de doação simulada", () => {
  it("tela: doação por Pix de R$ 100", async () => {
    const usuario = userEvent.setup();
    render(<BotaoDoar necessidadeId="n1" titulo="Reforma da cozinha" />);
    await usuario.click(screen.getByRole("button", { name: "Doar" }));
    await usuario.click(screen.getByRole("button", { name: "R$ 100" }));
    await usuario.click(screen.getByRole("button", { name: /Pix/ }));
    await usuario.click(screen.getByRole("button", { name: "Simular pagamento" }));
    expect(screen.getByText("Doação simulada concluída")).toBeTruthy();
    expect(from).toHaveBeenCalledWith("doacoes_simuladas");
    expect(insert).toHaveBeenLastCalledWith({ mvp: "A", necessidade_id: "n1", etapa: "concluida", metodo: "pix", valor: 100 });
  });
});
