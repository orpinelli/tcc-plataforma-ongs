-- Funções de gatilho (trigger) não precisam ser chamadas pela API.
-- eh_admin, eh_dono e resumo_monitoramento continuam liberadas de propósito:
-- as duas primeiras são usadas nas regras de segurança (RLS) e só informam sobre o próprio usuário;
-- a última devolve apenas números agregados para o painel do TCC.
revoke execute on function public.criar_perfil_novo_usuario() from public, anon, authenticated;
revoke execute on function public.proteger_status_entidade() from public, anon, authenticated;
