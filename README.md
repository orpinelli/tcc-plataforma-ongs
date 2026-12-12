# TCC — Padrões de projeto no front-end (Conecta Social: plataforma para ONGs e clubes de serviço)

MBA USP/Esalq · Desenvolvimento Web Front-end.

Dois MVPs com **as mesmas telas e o mesmo banco**. Muda só a organização do código:

| Pasta | O que é | Endereço |
| --- | --- | --- |
| `mvp-a-sem-padroes/` | Implementação direta, sem padrões de projeto | http://localhost:3001 |
| `mvp-b-com-padroes/` | Mesma plataforma, aplicando padrões de projeto | http://localhost:3002 |
| `painel-tcc/` | Painel: métricas, arquitetura animada e uso real | http://localhost:3003 |

Os dois MVPs têm um **assistente com IA (RAG)** que responde perguntas sobre as organizações com base no banco.

Os dados são reais e públicos: o **Rotary Club Limeira-Inovação** e o **Rotaract Club Araras-União**, ambos do Distrito 4590. Fontes e divergências: [docs/11-clubes-de-servico.md](docs/11-clubes-de-servico.md).

**Pergunta do estudo:** os padrões de projeto deixam o front-end mais organizado, escalável e fácil de manter?

---

## Caminho das pedras

### 1. Instale (uma vez)
- [Node.js 22 LTS](https://nodejs.org) (versão 20 ou superior)
- [Git](https://git-scm.com)
- [Docker Desktop](https://www.docker.com/products/docker-desktop) (para o Supabase local)
- Opcional: VS Code + extensão **Draw.io Integration** (para abrir os diagramas)

### 2. Baixe o projeto
```bash
git clone <endereço-do-repositório>
cd tcc-plataforma-ongs
npm install
```

### 3. Suba tudo com um comando
Abra o Docker Desktop e rode:
```bash
npm run iniciar
```
Esse comando inicia o Supabase, cria as chaves, cadastra os clubes e abre os dois MVPs no navegador.
A primeira vez demora alguns minutos. Para encerrar: `Ctrl + C`.

> Sem Docker? Use o Supabase na nuvem: veja [docs/04-supabase.md](docs/04-supabase.md).

### 4. Entre com uma conta de acesso
As contas usam o domínio reservado `conectasocial.test` (não recebem e-mail). Como os clubes são reais, as senhas **não ficam no repositório**: no Supabase local, defina `SENHA_CONTAS` no `.env` antes do seed; em qualquer ambiente, use `node scripts/definir-senha.mjs <e-mail>`.

| E-mail | Papel |
| --- | --- |
| `admin@conectasocial.test` | Administrador (aprova entidades) |
| `rotary.limeira.inovacao@conectasocial.test` | Responsável pelo Rotary Club Limeira-Inovação |
| `rotaract.araras.uniao@conectasocial.test` | Responsável pelo Rotaract Club Araras-União |

Roteiro de teste das telas: [docs/02-como-testar.md](docs/02-como-testar.md).

### 5. (Opcional) Ative o assistente com IA
Acrescente `GEMINI_API_KEY=sua-chave` ao `.env` e rode `npm run env` e `npm run rag:indexar`. Detalhes: [docs/06-assistente-rag.md](docs/06-assistente-rag.md).

### 6. Gere as métricas (resultado do TCC)
```bash
npm run escalabilidade
npm run metricas
```
O relatório abre no navegador. Arquivos em `metricas/resultados/`. Para ver no painel: `npm run dev:painel`.

### 7. Leve para o TCC
[docs/05-para-o-tcc.md](docs/05-para-o-tcc.md) diz o que vai em cada capítulo.

---

## Comandos

| Comando | Para que serve |
| --- | --- |
| `npm run iniciar` | Sobe Supabase local + dados + os dois MVPs |
| `npm run iniciar:nuvem` | Mesmo, usando o Supabase da nuvem (`.env`) |
| `npm run dev` | Só os dois MVPs (Supabase já rodando) |
| `npm run dev:painel` | Painel de monitoramento (porta 3003) |
| `npm run seed` | Recria as contas e os clubes cadastrados |
| `npm run rag:indexar` | Prepara o assistente com IA (precisa da `GEMINI_API_KEY`) |
| `npm run verificar` | TypeScript + ESLint + build dos dois MVPs |
| `npm run metricas` | Mede o código e gera o relatório |
| `npm run escalabilidade` | Mede quanto código mudou para criar um recurso novo |
| `npm run sonar:iniciar` / `sonar:analisar` | SonarQube (opcional) |
| `npm run supabase:parar` | Desliga o Supabase local |

## Onde está cada coisa

```
tcc-plataforma-ongs/
├── mvp-a-sem-padroes/     MVP A (Next.js + React + TypeScript)
├── mvp-b-com-padroes/     MVP B (mesma pilha, com padrões)
├── painel-tcc/            Painel de monitoramento (Vercel)
├── supabase/migrations/   Banco: tabelas e regras de segurança (comum aos dois)
├── scripts/               iniciar, seed, gerar .env, verificar
├── metricas/              Coleta de métricas, escalabilidade, SonarQube
│   └── resultados/        relatorio.html, resumo.md, metricas.json
└── docs/                  Documentação curta + diagramas (draw.io)
```

| Quero... | Vá em |
| --- | --- |
| Ver os padrões aplicados | [docs/01-padroes.md](docs/01-padroes.md) |
| Testar as telas | [docs/02-como-testar.md](docs/02-como-testar.md) |
| Entender as métricas | [docs/03-metricas.md](docs/03-metricas.md) |
| Configurar o Supabase | [docs/04-supabase.md](docs/04-supabase.md) |
| Escrever o TCC | [docs/05-para-o-tcc.md](docs/05-para-o-tcc.md) |
| Entender o assistente (RAG) | [docs/06-assistente-rag.md](docs/06-assistente-rag.md) |
| Publicar na Vercel / Supabase | [docs/07-publicacao.md](docs/07-publicacao.md) |
| Ver a arquitetura | [docs/arquitetura.md](docs/arquitetura.md) e `docs/diagramas/arquitetura.drawio` |

## Problemas comuns

| Sintoma | Solução |
| --- | --- |
| `npm run iniciar` falha no passo 1 | Abra o Docker Desktop e espere ele ficar "running" |
| Porta 3001/3002 em uso | Feche o outro programa ou rode `npm run dev:a` / `dev:b` separadamente |
| Tela "Não foi possível carregar" | Supabase desligado: `npm run supabase:iniciar` |
| Login não funciona após `supabase db reset` | Rode `npm run seed` |
