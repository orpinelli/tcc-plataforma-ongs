// Define a senha de uma conta de acesso, sem deixá-la no código nem no histórico do terminal.
// Uso: node scripts/definir-senha.mjs admin@conectasocial.test
// Requer no .env da raiz: SUPABASE_URL e SUPABASE_SERVICE_ROLE_KEY.
import { createClient } from "@supabase/supabase-js";
import { lerEnvRaiz } from "./util.mjs";

const email = process.argv[2];
if (!email) {
  console.error("Uso: node scripts/definir-senha.mjs <e-mail>");
  process.exit(1);
}

const env = { ...lerEnvRaiz(), ...process.env };
const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

/** Lê a senha no terminal sem mostrar o que é digitado. */
function lerSenha(pergunta) {
  return new Promise((resolve) => {
    process.stdout.write(pergunta);
    const entrada = process.stdin;
    entrada.setRawMode?.(true);
    entrada.resume();
    let texto = "";
    entrada.on("data", (buffer) => {
      for (const c of buffer.toString("utf8")) {
        if (c === "\r" || c === "\n") {
          entrada.setRawMode?.(false);
          entrada.pause();
          process.stdout.write("\n");
          return resolve(texto);
        }
        if (c === "\u0003") process.exit(1);
        texto = c === "\u007f" ? texto.slice(0, -1) : texto + c;
      }
    });
  });
}

const { data, error } = await supabase.auth.admin.listUsers({ perPage: 1000 });
if (error) throw error;
const usuario = data.users.find((u) => u.email === email);
if (!usuario) {
  console.error("Conta não encontrada:", email);
  process.exit(1);
}

const nova = await lerSenha("Nova senha (mínimo 8 caracteres): ");
if (nova.length < 8) {
  console.error("A senha precisa ter pelo menos 8 caracteres.");
  process.exit(1);
}
const { error: e } = await supabase.auth.admin.updateUserById(usuario.id, { password: nova });
if (e) throw e;
console.log("Senha atualizada para", email);
