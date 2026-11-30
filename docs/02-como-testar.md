# Como testar as telas

Faça o roteiro no MVP A (http://localhost:3001) e repita no MVP B (http://localhost:3002). O resultado deve ser igual.

Senha de todas as contas: `Tcc@2026`.

## Visitante (sem login)
- [ ] A página inicial mostra 3 entidades (a "Cozinha Solidária" está pendente e não aparece).
- [ ] Buscar "ribeirao" (sem acento) mostra só a **Patas Unidas**.
- [ ] Abrir **Lar Esperança**: aparecem história, necessidades com barra de progresso e prestação de contas (total R$ 4.971,15).
- [ ] Endereço inexistente (ex.: `/nao-existe`) mostra página 404.

## Entidade (`lar.esperanca@exemplo.org`)
- [ ] Senha errada mostra "E-mail ou senha incorretos".
- [ ] O painel mostra os indicadores.
- [ ] **Necessidades:** criar um "Item" sem unidade dá erro; com unidade, salva.
- [ ] Informar o total arrecadado igual à meta marca como "Concluída".
- [ ] **Prestação de contas:** registrar e excluir um gasto; o total muda.
- [ ] **Dados da entidade:** alterar o telefone e conferir na página pública.

## Nova entidade
- [ ] Criar conta em **Cadastre-se**.
- [ ] Cadastrar a entidade com o nome "Lar Esperança": deve avisar que o endereço já está em uso.
- [ ] Trocar o nome e enviar: status "Aguardando aprovação".

## Administrador (`admin@exemplo.org`)
- [ ] Vai direto para **Administração**.
- [ ] Aprovar a entidade nova: ela passa a aparecer na página inicial.

## Verificação automática do código
```bash
npm run verificar
```
Confere TypeScript, ESLint e build de produção dos dois MVPs.
