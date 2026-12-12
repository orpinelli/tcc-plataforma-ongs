# Como testar as telas

Faça o roteiro no MVP A (http://localhost:3001) e repita no MVP B (http://localhost:3002). O resultado deve ser igual.

As senhas das contas não ficam no repositório. Defina-as com `node scripts/definir-senha.mjs <e-mail>` (ou `SENHA_CONTAS` no `.env`, no Supabase local).

## Visitante (sem login)
- [ ] A página inicial mostra os 2 clubes cadastrados: Rotary Club Limeira-Inovação e Rotaract Club Araras-União.
- [ ] Buscar "uniao" (sem acento) mostra só o **Rotaract Club Araras-União**.
- [ ] Filtrar por SP e pela cidade Araras mostra "1 organização encontrada em Araras - SP".
- [ ] Abrir **Rotaract Club Araras-União**: aparecem história, endereço no mapa, link do Instagram e as novidades públicas.
- [ ] Os clubes não têm necessidades nem prestação de contas cadastradas: a página mostra os estados vazios.
- [ ] Endereço inexistente (ex.: `/nao-existe`) mostra página 404.

## Clube (`rotaract.araras.uniao@conectasocial.test`)
- [ ] Senha errada mostra "E-mail ou senha incorretos".
- [ ] O painel mostra os indicadores.
- [ ] **Necessidades:** criar um "Item" sem unidade dá erro; com unidade, salva. Use dados reais do clube ou apague o teste depois.
- [ ] Informar o total arrecadado igual à meta marca como "Concluída".
- [ ] **Prestação de contas:** registrar e excluir um gasto; o total muda.
- [ ] **Dados da entidade:** alterar um campo e conferir na página pública.

## Nova organização
- [ ] Criar conta em **Cadastre-se**.
- [ ] Cadastrar com o nome "Rotaract Club Araras-União": deve avisar que o endereço já está em uso.
- [ ] Trocar o nome e enviar: status "Aguardando aprovação".

## Administrador (`admin@conectasocial.test`)
- [ ] Vai direto para **Administração**.
- [ ] Aprovar a organização nova: ela passa a aparecer na página inicial.

## Testes automáticos de ponta a ponta
`npm run testes:e2e` roda os mesmos cenários nos dois MVPs. Como os clubes não publicam necessidades, os testes criam uma entidade temporária ("Entidade de teste (E2E)") e a apagam no fim (`testes/e2e/dados-teste.ts`).

## Verificação automática do código
```bash
npm run verificar
```
Confere TypeScript, ESLint e build de produção dos dois MVPs.
