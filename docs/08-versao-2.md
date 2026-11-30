# Versão 2: novas funcionalidades e Painel v2

Cada funcionalidade foi feita nos dois MVPs em um commit próprio, para medir a escalabilidade (`docs/03-metricas.md`).

| Exp. | Funcionalidade | Onde aparece |
| --- | --- | --- |
| E3 | Nova identidade visual, página inicial institucional, busca em `/entidades` | Todas as telas |
| E4 | Doação simulada (Pix ou cartão, sem dados reais) | Botão **Doar** nas necessidades abertas |
| E5 | Gráficos de transparência (por categoria e por mês) | Página da ONG |
| E6 | Campanhas com prazo | Página da ONG e **Painel › Campanhas** |
| E7 | Mural de novidades | `/novidades`, página da ONG e **Painel › Novidades** |
| E8 | Seguir ONGs (salvo no navegador) | Botão **Seguir** e `/seguindo` |
| E9 | Sobre a ONG, contato (telefone, WhatsApp, e-mail, endereço) e mapa | Página da ONG e **Dados da entidade** |
| E10 | Galeria de fotos (Supabase Storage, até 3 MB) | Página da ONG e **Painel › Galeria** |

## Doação simulada
- Nenhum código Pix é gerado e os campos do cartão ficam bloqueados.
- Cada etapa (abriu, escolheu o meio, concluiu) vira uma linha em `doacoes_simuladas`, sem dados pessoais.

## Painel v2
| Página | O que mostra |
| --- | --- |
| Escalabilidade | Somatório dos experimentos, linhas mudadas em arquivos existentes e tamanho do maior arquivo alterado |
| Evolução | Seis métricas de arquitetura medidas no fim de cada experimento |
| Uso real | Tempo de carregamento por página, funil da doação e novos conteúdos |
| Entrega | Último deploy, duração do build (API da Vercel) e JavaScript enviado ao navegador |

## Banco
Migrações `20261205` a `20261210` (já aplicadas no Supabase da nuvem). Dados de exemplo novos em `scripts/seed.mjs` e `supabase/seed-nuvem.sql`.

## Diferenças de arquitetura que surgiram
- **Acesso ao banco:** no A, as telas falam com o Supabase pelo navegador; no B, pelas Server Actions. Por isso o B envia menos JavaScript.
- **Upload de fotos:** no A, direto do navegador para o Storage; no B, pela Server Action (limite configurado em `next.config.ts`).
- **Seguir ONGs:** no A, cada tela lê o `localStorage`; no B, uma pequena *store* observável com `useSyncExternalStore` mantém os componentes sincronizados.
