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
    <div className="mx-auto max-w-sm rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-gray-900">Criar conta</h1>
      <p className="mt-1 text-sm text-gray-600">Depois você cadastra os dados da sua entidade.</p>
      <form onSubmit={enviar} className="mt-6 space-y-4">
        <div>
          <label htmlFor="nome" className="mb-1 block text-sm font-medium text-gray-700">
            Seu nome
          </label>
          <input
            id="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">
            E-mail
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        <div>
          <label htmlFor="senha" className="mb-1 block text-sm font-medium text-gray-700">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
          />
        </div>
        {erro && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        <button
          type="submit"
          disabled={carregando}
          className="w-full rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
        >
          {carregando ? "Criando..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-gray-600">
        Já tem conta?{" "}
        <Link href="/entrar" className="font-medium text-emerald-700 hover:underline">
          Entrar
        </Link>
      </p>
    </div>
  );
}
