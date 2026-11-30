// Funções compartilhadas pelos scripts (compatíveis com Windows, macOS e Linux).
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const MVPS = [
  { id: "A", pasta: "mvp-a-sem-padroes", nome: "MVP A (sem padrões)", porta: 3001 },
  { id: "B", pasta: "mvp-b-com-padroes", nome: "MVP B (com padrões)", porta: 3002 },
];

/** Lê um arquivo no formato CHAVE=valor. */
export function lerEnv(arquivo) {
  if (!fs.existsSync(arquivo)) return {};
  const env = {};
  for (const linha of fs.readFileSync(arquivo, "utf8").split(/\r?\n/)) {
    const m = linha.match(/^\s*([A-Z0-9_]+)\s*=\s*"?(.*?)"?\s*$/);
    if (m) env[m[1]] = m[2];
  }
  return env;
}

export const lerEnvRaiz = () => lerEnv(path.join(RAIZ, ".env"));

export function escreverEnv(arquivo, valores) {
  const conteudo = Object.entries(valores)
    .map(([k, v]) => `${k}=${v}`)
    .join("\n");
  fs.writeFileSync(arquivo, conteudo + "\n");
}

/** Executa um comando e espera terminar. Retorna o código de saída. */
export function executar(comando, opcoes = {}) {
  const r = spawnSync(comando, { cwd: RAIZ, stdio: "inherit", shell: true, ...opcoes });
  return r.status ?? 1;
}

/** Executa um comando e devolve a saída como texto. */
export function capturar(comando, opcoes = {}) {
  const r = spawnSync(comando, { cwd: RAIZ, encoding: "utf8", shell: true, ...opcoes });
  return { codigo: r.status ?? 1, saida: (r.stdout ?? "") + (r.stderr ?? "") };
}

/** Abre um arquivo ou endereço no navegador padrão. */
export function abrirNoNavegador(alvo) {
  const cmd = process.platform === "win32" ? `start "" "${alvo}"` : process.platform === "darwin" ? `open "${alvo}"` : `xdg-open "${alvo}"`;
  spawn(cmd, { shell: true, stdio: "ignore", detached: true }).unref();
}
