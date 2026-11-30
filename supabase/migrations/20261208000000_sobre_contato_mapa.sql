-- =============================================================
-- E9: "Sobre a ONG", contato e mapa de localização.
-- =============================================================

alter table public.entidades
  add column endereco      text not null default '' check (char_length(endereco) <= 200),
  add column latitude      double precision check (latitude between -90 and 90),
  add column longitude     double precision check (longitude between -180 and 180),
  add column ano_fundacao  int check (ano_fundacao between 1800 and 2100),
  add column site          text not null default '' check (site = '' or site ~ '^https?://');

-- Latitude e longitude andam juntas.
alter table public.entidades
  add constraint entidades_coordenadas_juntas check ((latitude is null) = (longitude is null));
