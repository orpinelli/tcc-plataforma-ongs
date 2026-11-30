# Padrões aplicados no MVP B

O MVP A faz tudo dentro das páginas. O MVP B separa responsabilidades com os padrões abaixo.

| Padrão | Onde está no MVP B | Como o MVP A faz | Ganho esperado |
| --- | --- | --- | --- |
| **Organização por funcionalidade** | `src/features/<funcionalidade>/` | Tudo em `src/app/` | Encontrar e mudar uma funcionalidade sem mexer nas outras |
| **Atomic Design** | `src/components/atoms`, `molecules`, `organisms`, `templates` | Classes CSS repetidas em cada tela | Reuso e visual consistente |
| **Container / Presentational** | `features/*/containers` (buscam dados) + `features/*/components` (só desenham) | Página busca e desenha no mesmo arquivo | Componentes simples e reutilizáveis |
| **Repository** | `features/*/repositorio.ts` | `.from("tabela")` espalhado nas telas | Banco isolado: trocar o Supabase afeta poucos arquivos |
| **Custom Hooks** | `hooks/useAcaoFormulario.ts`, `features/entidades/hooks/useFiltroEntidades.ts` | `useState` e lógica repetidos em cada formulário | Lógica comum escrita uma vez |
| **Provider (Context API)** | `providers/NotificacaoProvider.tsx` | Mensagens só dentro de cada formulário | Avisos em qualquer tela sem repassar props |
| **Strategy** | `features/necessidades/tipos.ts` | `if (tipo === "dinheiro") ... else ...` em vários arquivos | Novo tipo = uma entrada nova |
| **Validação por schema (Zod)** | `features/*/schemas.ts` | `if` manuais em cada formulário | Regras em um só lugar, validadas no servidor |
| **Camada de acesso à sessão** | `features/auth/sessao.ts`, `features/entidades/acesso.ts` | `getUser()` repetido nas páginas | Autorização padronizada |

## Exemplo rápido: Strategy

Para criar o tipo "Voluntariado":

- **MVP B:** 1 arquivo, 1 trecho (`features/necessidades/tipos.ts`).
- **MVP A:** 2 arquivos, 6 trechos (selo, texto, rótulo e opção, cada um em mais de um lugar).

Veja com `git diff main...experimento/novo-tipo-voluntariado`.

## Regra de justiça da comparação

- Mesmas telas, mesmos textos, mesmo banco, mesma pilha (Next.js 16, React 19, TypeScript, Tailwind, Supabase).
- O MVP A não foi piorado de propósito: é o código que um desenvolvedor escreveria seguindo só a documentação do Next.js e do Supabase.
