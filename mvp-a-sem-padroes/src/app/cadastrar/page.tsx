"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Cadastrar() {
  const router = useRouter();
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro("");
    if (nome.trim().length < 3) {
      setErro("Informe seu nome completo.");
      return;
    }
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
    const { data, error } = await supabase.auth.signUp({ email, password: senha, options: { data: { nome: nome.trim() } } });
    setCarregando(false);
    if (error) {
      setErro("Não foi possível criar a conta: " + error.message);
      return;
    }
    if (!data.session) {
      setErro("Conta criada. Confirme seu e-mail antes de entrar.");
      return;
    }
    router.push("/painel");
    router.refresh();
  }

  return (
    <div className="mx-auto mt-36 mb-20 max-w-sm rounded-2xl border border-borda bg-white p-8">
      <h1 className="text-[clamp(28px,2.4vw,40px)] font-medium tracking-[-0.03em] text-tinta">Criar conta</h1>
      <p className="mt-1 text-sm text-apoio">Depois você cadastra os dados da sua entidade.</p>
      <form onSubmit={enviar} className="mt-6 space-y-4">
        <div>
          <label htmlFor="nome" className="mb-1 block text-sm font-medium text-tinta/80">
            Seu nome
          </label>
          <input
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full rounded-xl border border-borda bg-white px-3 py-2 text-sm focus:border-tinta focus:outline-none"
          />
        </div>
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
          {carregando ? "Criando..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-apoio">
        Já tem conta?{" "}
        <Link href="/entrar" className="font-medium text-tinta hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
