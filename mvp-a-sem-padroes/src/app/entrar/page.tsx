"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Entrar() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (!email.includes("@")) {
      setErro("Informe um e-mail válido.");
      return;
    }
    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres.");
      return;
    }
    setCarregando(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
    setCarregando(false);
    if (error) {
      setErro("E-mail ou senha incorretos.");
      return;
    }
    router.push("/painel");
    router.refresh();
  }

  return (
    <div className="mx-auto mt-36 mb-20 max-w-sm rounded-2xl border border-borda bg-white p-8">
      <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Entrar</h1>
      <p className="mt-1 text-sm text-apoio">Acesse o painel da sua entidade.</p>
      <form onSubmit={enviar} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-tinta/80">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="senha" className="mb-1 block text-sm font-medium text-tinta/80">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none"
          />
        </div>
        {erro && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={carregando}
          className="w-full rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-px disabled:opacity-60"
        >
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-apoio">
        Ainda não tem conta?{" "}
        <Link href="/cadastrar" className="font-medium text-tinta hover:underline">
          Cadastre-se
        </Link>
      </p>
    </div>
  );
}
