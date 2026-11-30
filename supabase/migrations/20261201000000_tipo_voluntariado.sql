-- Experimento de escalabilidade: novo tipo de necessidade "voluntariado".
alter table public.necessidades drop constraint necessidades_tipo_check;
alter table public.necessidades add constraint necessidades_tipo_check check (tipo in ('dinheiro', 'item', 'voluntariado'));
