# Resumo das métricas

Gerado em 01/12/2026, 18:59:17. Comando: `npm run metricas`.

| Grupo | Métrica | MVP A (sem padrões) | MVP B (com padrões) | Melhor |
| --- | --- | ---: | ---: | :---: |
| Tamanho | Arquivos de código | 36 | 164 | — |
| Tamanho | Linhas de código | 2.891 | 3.439 | — |
| Tamanho | Média de linhas por arquivo | 80,3 | 21 | B |
| Tamanho | Maior arquivo (linhas) | 337 | 93 | B |
| Tamanho | Arquivos com mais de 150 linhas | 5 | 0 | B |
| Complexidade | Complexidade ciclomática média | 2,83 | 1,74 | B |
| Complexidade | Complexidade ciclomática máxima | 42 | 15 | B |
| Complexidade | Complexidade cognitiva máxima | 38 | 9 | B |
| Complexidade | Funções com complexidade cognitiva acima de 15 | 2 | 0 | B |
| Duplicação | Código duplicado (%) | 12,48% | 0,88% | B |
| Duplicação | Blocos duplicados | 39 | 5 | B |
| Acoplamento | Média de dependências internas por arquivo | 1,14 | 2,66 | — |
| Acoplamento | Dependências circulares | 0 | 0 | — |
| Acoplamento | Arquivos que acessam o banco diretamente | 26 | 12 | B |
| Reuso | Componentes usados em 2 ou mais arquivos | 0 | 22 | B |
| Reuso | Uso do arquivo mais reutilizado | 16 | 19 | B |

## Escalabilidade: Novo tipo de necessidade "Voluntariado" (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 2 | 1 | B |
| Arquivos novos | 0 | 0 | — |
| Trechos de código alterados | 6 | 1 | B |
| Linhas adicionadas | 12 | 7 | B |
| Linhas removidas | 3 | 0 | B |
| Linhas mudadas em arquivos que já existiam | 15 | 7 | B |
| Maior mudança em um único arquivo (linhas) | 9 | 7 | B |
| Tamanho do maior arquivo alterado (linhas) | 199 | 50 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`, `app/painel/necessidades/GerenciarNecessidades.tsx`

Arquivos alterados no MVP B: `features/necessidades/tipos.ts`

## Escalabilidade: Assistente com IA (RAG: busca semântica + Gemini) (porte grande)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 9 | 19 | A |
| Arquivos novos | 3 | 10 | — |
| Trechos de código alterados | 14 | 44 | A |
| Linhas adicionadas | 260 | 293 | A |
| Linhas removidas | 0 | 17 | A |
| Linhas mudadas em arquivos que já existiam | 15 | 61 | A |
| Maior mudança em um único arquivo (linhas) | 94 | 44 | B |
| Tamanho do maior arquivo alterado (linhas) | 198 | 85 | B |

Arquivos alterados no MVP A: `package.json`, `app/Assistente.tsx`, `app/admin/BotoesStatus.tsx`, `app/api/assistente/indexar/route.ts`, `app/api/assistente/route.ts`, `app/page.tsx`, `app/painel/FormEntidade.tsx`, `app/painel/necessidades/GerenciarNecessidades.tsx`, `app/painel/prestacao-contas/GerenciarPrestacoes.tsx`

Arquivos alterados no MVP B: `package.json`, `app/page.tsx`, `features/admin/actions.ts`, `features/assistente/actions.ts`, `features/assistente/components/Assistente.tsx`, `features/assistente/components/RespostaAssistente.tsx`, `features/assistente/documentos.ts`, `features/assistente/indexador.ts`, `features/assistente/modelo.ts`, `features/assistente/prompt.ts`, `features/assistente/repositorio.ts`, `features/assistente/schemas.ts`, `features/entidades/actions.ts`, `features/entidades/repositorio.ts`, `features/necessidades/actions.ts`, `features/necessidades/tipos.ts`, `features/prestacao-contas/actions.ts`, `hooks/useAcaoFormulario.ts`, `lib/ia/gemini.ts`

## Escalabilidade: E3 · Nova identidade visual, página inicial e busca (porte grande)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 21 | 49 | A |
| Arquivos novos | 2 | 11 | — |
| Trechos de código alterados | 147 | 82 | B |
| Linhas adicionadas | 594 | 616 | A |
| Linhas removidas | 223 | 125 | B |
| Linhas mudadas em arquivos que já existiam | 602 | 318 | B |
| Maior mudança em um único arquivo (linhas) | 177 | 177 | — |
| Tamanho do maior arquivo alterado (linhas) | 198 | 177 | B |

Arquivos alterados no MVP A: `app/Assistente.tsx`, `app/ListaEntidades.tsx`, `app/MaosPontilhadas.tsx`, `app/[slug]/page.tsx`, `app/admin/BotoesStatus.tsx`, `app/admin/page.tsx`, `app/cadastrar/page.tsx`, `app/entidades/page.tsx`, `app/entrar/page.tsx`, `app/error.tsx`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/painel/FormEntidade.tsx`, `app/painel/layout.tsx`, `app/painel/necessidades/GerenciarNecessidades.tsx`, `app/painel/necessidades/page.tsx`, `app/painel/page.tsx`, `app/painel/perfil/page.tsx`, `app/painel/prestacao-contas/GerenciarPrestacoes.tsx`, `app/painel/prestacao-contas/page.tsx`

Arquivos alterados no MVP B: `app/admin/page.tsx`, `app/entidades/page.tsx`, `app/error.tsx`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `app/painel/layout.tsx`, `components/atoms/Alerta.tsx`, `components/atoms/BarraProgresso.tsx`, `components/atoms/Botao.tsx`, `components/atoms/Rotulo.tsx`, `components/atoms/Selo.tsx`, `components/atoms/Titulo.tsx`, `components/atoms/estilos.ts`, `components/molecules/Cartao.tsx`, `components/molecules/CartaoIndicador.tsx`, `components/molecules/EstadoVazio.tsx`, `components/molecules/Tabela.tsx`, `components/organisms/Cabecalho.tsx`, `components/organisms/MaosPontilhadas.tsx`, `components/organisms/MenuPainel.tsx`, `components/organisms/Rodape.tsx`, `components/organisms/index.ts`, `components/templates/ModeloPagina.tsx`, `features/admin/components/TabelaEntidadesAdmin.tsx`, `features/assistente/components/Assistente.tsx`, `features/assistente/components/RespostaAssistente.tsx`, `features/auth/components/FormCadastro.tsx`, `features/auth/components/FormLogin.tsx`, `features/entidades/components/CabecalhoEntidade.tsx`, `features/entidades/components/CartaoEntidade.tsx`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/entidades/containers/ResumoPainelContainer.tsx`, `features/institucional/components/ChamadaOng.tsx`, `features/institucional/components/ComoFunciona.tsx`, `features/institucional/components/Destaques.tsx`, `features/institucional/components/Hero.tsx`, `features/institucional/components/Transparencia.tsx`, `features/institucional/components/estilos.ts`, `features/institucional/containers/PaginaInicialContainer.tsx`, `features/institucional/modelo.ts`, `features/institucional/repositorio.ts`, `features/necessidades/components/CartaoNecessidade.tsx`, `features/necessidades/components/FormNecessidade.tsx`, `features/necessidades/components/ItemGestaoNecessidade.tsx`, `features/prestacao-contas/components/FormPrestacao.tsx`, `features/prestacao-contas/components/TabelaPrestacoes.tsx`, `lib/formatadores.ts`, `providers/NotificacaoProvider.tsx`

## Escalabilidade: E4 · Simulação de doação (Pix ou cartão) (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 2 | 17 | A |
| Arquivos novos | 1 | 12 | — |
| Trechos de código alterados | 3 | 20 | A |
| Linhas adicionadas | 183 | 273 | A |
| Linhas removidas | 0 | 5 | A |
| Linhas mudadas em arquivos que já existiam | 6 | 19 | A |
| Maior mudança em um único arquivo (linhas) | 177 | 40 | B |
| Tamanho do maior arquivo alterado (linhas) | 177 | 44 | B |

Arquivos alterados no MVP A: `app/[slug]/BotaoDoar.tsx`, `app/[slug]/page.tsx`

Arquivos alterados no MVP B: `components/atoms/estilos.ts`, `components/molecules/Modal.tsx`, `components/molecules/index.ts`, `features/doacoes/actions.ts`, `features/doacoes/components/BotaoDoar.tsx`, `features/doacoes/components/EtapaCartao.tsx`, `features/doacoes/components/EtapaConcluida.tsx`, `features/doacoes/components/EtapaEscolha.tsx`, `features/doacoes/components/EtapaPix.tsx`, `features/doacoes/components/RodapeEtapa.tsx`, `features/doacoes/hooks/useFluxoDoacao.ts`, `features/doacoes/modelo.ts`, `features/doacoes/repositorio.ts`, `features/doacoes/schemas.ts`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/necessidades/components/CartaoNecessidade.tsx`, `features/necessidades/components/ListaNecessidades.tsx`

## Escalabilidade: E5 · Transparência com gráficos (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 1 | 5 | A |
| Arquivos novos | 0 | 3 | — |
| Trechos de código alterados | 3 | 6 | A |
| Linhas adicionadas | 52 | 98 | A |
| Linhas removidas | 3 | 0 | B |
| Linhas mudadas em arquivos que já existiam | 55 | 3 | B |
| Maior mudança em um único arquivo (linhas) | 55 | 57 | A |
| Tamanho do maior arquivo alterado (linhas) | 180 | 57 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`

Arquivos alterados no MVP B: `components/molecules/Graficos.tsx`, `components/molecules/index.ts`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/prestacao-contas/components/GraficosTransparencia.tsx`, `features/prestacao-contas/graficos.ts`

## Escalabilidade: E6 · Campanhas com prazo (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 4 | 11 | A |
| Arquivos novos | 2 | 9 | — |
| Trechos de código alterados | 5 | 14 | A |
| Linhas adicionadas | 222 | 224 | A |
| Linhas removidas | 0 | 1 | A |
| Linhas mudadas em arquivos que já existiam | 49 | 14 | B |
| Maior mudança em um único arquivo (linhas) | 146 | 34 | B |
| Tamanho do maior arquivo alterado (linhas) | 226 | 57 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`, `app/painel/campanhas/GerenciarCampanhas.tsx`, `app/painel/campanhas/page.tsx`, `app/painel/layout.tsx`

Arquivos alterados no MVP B: `app/painel/campanhas/page.tsx`, `components/organisms/MenuPainel.tsx`, `features/campanhas/actions.ts`, `features/campanhas/components/CartaoCampanha.tsx`, `features/campanhas/components/FormCampanha.tsx`, `features/campanhas/components/ListaCampanhas.tsx`, `features/campanhas/containers/GestaoCampanhasContainer.tsx`, `features/campanhas/modelo.ts`, `features/campanhas/repositorio.ts`, `features/campanhas/schemas.ts`, `features/entidades/containers/PaginaEntidadeContainer.tsx`

## Escalabilidade: E7 · Mural de novidades (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 6 | 15 | A |
| Arquivos novos | 3 | 11 | — |
| Trechos de código alterados | 7 | 18 | A |
| Linhas adicionadas | 191 | 230 | A |
| Linhas removidas | 0 | 1 | A |
| Linhas mudadas em arquivos que já existiam | 27 | 16 | B |
| Maior mudança em um único arquivo (linhas) | 91 | 38 | B |
| Tamanho do maior arquivo alterado (linhas) | 247 | 68 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`, `app/layout.tsx`, `app/novidades/page.tsx`, `app/painel/layout.tsx`, `app/painel/novidades/GerenciarNovidades.tsx`, `app/painel/novidades/page.tsx`

Arquivos alterados no MVP B: `app/novidades/page.tsx`, `app/painel/novidades/page.tsx`, `components/organisms/Cabecalho.tsx`, `components/organisms/MenuPainel.tsx`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/novidades/actions.ts`, `features/novidades/components/CartaoNovidade.tsx`, `features/novidades/components/FormNovidade.tsx`, `features/novidades/components/ListaNovidades.tsx`, `features/novidades/containers/GestaoNovidadesContainer.tsx`, `features/novidades/containers/MuralContainer.tsx`, `features/novidades/modelo.ts`, `features/novidades/repositorio.ts`, `features/novidades/schemas.ts`, `lib/formatadores.ts`

## Escalabilidade: E8 · Seguir ONGs (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 4 | 8 | A |
| Arquivos novos | 2 | 5 | — |
| Trechos de código alterados | 5 | 10 | A |
| Linhas adicionadas | 97 | 120 | A |
| Linhas removidas | 1 | 3 | A |
| Linhas mudadas em arquivos que já existiam | 9 | 14 | A |
| Maior mudança em um único arquivo (linhas) | 56 | 35 | B |
| Tamanho do maior arquivo alterado (linhas) | 251 | 72 | B |

Arquivos alterados no MVP A: `app/[slug]/BotaoSeguir.tsx`, `app/[slug]/page.tsx`, `app/layout.tsx`, `app/seguindo/page.tsx`

Arquivos alterados no MVP B: `app/seguindo/page.tsx`, `components/organisms/Cabecalho.tsx`, `features/entidades/components/CabecalhoEntidade.tsx`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/seguir/armazenamento.ts`, `features/seguir/components/BotaoSeguir.tsx`, `features/seguir/components/ListaSeguindo.tsx`, `features/seguir/hooks/useSeguindo.ts`

## Escalabilidade: E9 · Sobre, contato e mapa (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 2 | 10 | A |
| Arquivos novos | 0 | 4 | — |
| Trechos de código alterados | 11 | 16 | A |
| Linhas adicionadas | 177 | 167 | B |
| Linhas removidas | 13 | 13 | — |
| Linhas mudadas em arquivos que já existiam | 190 | 84 | B |
| Maior mudança em um único arquivo (linhas) | 97 | 32 | B |
| Tamanho do maior arquivo alterado (linhas) | 330 | 95 | B |

Arquivos alterados no MVP A: `app/[slug]/page.tsx`, `app/painel/FormEntidade.tsx`

Arquivos alterados no MVP B: `features/entidades/components/CabecalhoEntidade.tsx`, `features/entidades/components/ContatoEntidade.tsx`, `features/entidades/components/FormEntidade.tsx`, `features/entidades/components/MapaEntidade.tsx`, `features/entidades/components/SobreEntidade.tsx`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/entidades/contato.ts`, `features/entidades/modelo.ts`, `features/entidades/repositorio.ts`, `features/entidades/schemas.ts`

## Escalabilidade: E10 · Galeria de fotos (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 5 | 12 | A |
| Arquivos novos | 3 | 9 | — |
| Trechos de código alterados | 7 | 15 | A |
| Linhas adicionadas | 197 | 209 | A |
| Linhas removidas | 0 | 1 | A |
| Linhas mudadas em arquivos que já existiam | 18 | 16 | B |
| Maior mudança em um único arquivo (linhas) | 113 | 39 | B |
| Tamanho do maior arquivo alterado (linhas) | 345 | 93 | B |

Arquivos alterados no MVP A: `app/[slug]/Galeria.tsx`, `app/[slug]/page.tsx`, `app/painel/galeria/GerenciarGaleria.tsx`, `app/painel/galeria/page.tsx`, `app/painel/layout.tsx`

Arquivos alterados no MVP B: `next.config.ts`, `app/painel/galeria/page.tsx`, `components/organisms/MenuPainel.tsx`, `features/entidades/containers/PaginaEntidadeContainer.tsx`, `features/galeria/actions.ts`, `features/galeria/components/FormFoto.tsx`, `features/galeria/components/Galeria.tsx`, `features/galeria/components/GradeFotosGestao.tsx`, `features/galeria/containers/GestaoGaleriaContainer.tsx`, `features/galeria/modelo.ts`, `features/galeria/repositorio.ts`, `features/galeria/schemas.ts`

## Escalabilidade: E11 · Logo das ONGs (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 5 | 12 | A |
| Arquivos novos | 0 | 1 | — |
| Trechos de código alterados | 12 | 23 | A |
| Linhas adicionadas | 70 | 81 | A |
| Linhas removidas | 5 | 10 | A |
| Linhas mudadas em arquivos que já existiam | 75 | 74 | B |
| Maior mudança em um único arquivo (linhas) | 33 | 17 | B |
| Tamanho do maior arquivo alterado (linhas) | 355 | 107 | B |

Arquivos alterados no MVP A: `app/ListaEntidades.tsx`, `app/[slug]/page.tsx`, `app/entidades/page.tsx`, `app/page.tsx`, `app/painel/FormEntidade.tsx`

Arquivos alterados no MVP B: `components/atoms/Avatar.tsx`, `components/atoms/index.ts`, `features/entidades/actions.ts`, `features/entidades/components/CabecalhoEntidade.tsx`, `features/entidades/components/CartaoEntidade.tsx`, `features/entidades/components/FormEntidade.tsx`, `features/entidades/modelo.ts`, `features/entidades/repositorio.ts`, `features/entidades/schemas.ts`, `features/institucional/components/Destaques.tsx`, `features/institucional/repositorio.ts`, `lib/texto.ts`

## Escalabilidade: E12 · Busca por localidade (porte médio)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 2 | 9 | A |
| Arquivos novos | 0 | 3 | — |
| Trechos de código alterados | 9 | 24 | A |
| Linhas adicionadas | 116 | 169 | A |
| Linhas removidas | 1 | 21 | A |
| Linhas mudadas em arquivos que já existiam | 117 | 99 | B |
| Maior mudança em um único arquivo (linhas) | 113 | 54 | B |
| Tamanho do maior arquivo alterado (linhas) | 219 | 109 | B |

Arquivos alterados no MVP A: `app/ListaEntidades.tsx`, `app/entidades/page.tsx`

Arquivos alterados no MVP B: `features/entidades/components/CartaoEntidade.tsx`, `features/entidades/components/FiltroLocalidade.tsx`, `features/entidades/components/ListaEntidades.tsx`, `features/entidades/hooks/useFiltroEntidades.ts`, `features/entidades/modelo.ts`, `features/entidades/repositorio.ts`, `features/institucional/repositorio.ts`, `hooks/useLocalizacaoUsuario.ts`, `lib/geo.ts`

## Escalabilidade: E13 · Atalhos do administrador (porte pequeno)

| Métrica | MVP A | MVP B | Melhor |
| --- | ---: | ---: | :---: |
| Arquivos alterados | 1 | 5 | A |
| Arquivos novos | 0 | 2 | — |
| Trechos de código alterados | 2 | 6 | A |
| Linhas adicionadas | 15 | 26 | A |
| Linhas removidas | 1 | 2 | A |
| Linhas mudadas em arquivos que já existiam | 16 | 6 | B |
| Maior mudança em um único arquivo (linhas) | 16 | 17 | A |
| Tamanho do maior arquivo alterado (linhas) | 104 | 64 | B |

Arquivos alterados no MVP A: `app/layout.tsx`

Arquivos alterados no MVP B: `app/layout.tsx`, `components/organisms/AtalhosAdmin.tsx`, `components/organisms/Cabecalho.tsx`, `components/organisms/index.ts`, `lib/sites.ts`
