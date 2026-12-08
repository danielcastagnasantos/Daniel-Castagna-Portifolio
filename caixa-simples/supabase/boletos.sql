-- =====================================================================
-- Caixa Simples — BOLETOS (rodar UMA vez no SQL Editor do Supabase, DEPOIS do setup.sql)
-- =====================================================================
-- Guarda cada boleto (vencimento, valor, código de barras, linha digitável) e a foto dele.
-- Quem pode ver/mexer: só os e-mails da tabela `acesso`, igual aos lançamentos.
-- "Pagar" um boleto faz tudo de uma vez só: marca como pago E lança a saída no caixa.

create table public.boletos (
  id uuid primary key default gen_random_uuid(),
  vencimento date not null,
  valor_centavos bigint check (valor_centavos is null or (valor_centavos > 0 and valor_centavos <= 100000000000)),
  codigo_barras text not null check (codigo_barras ~ '^[0-9]{44}$'),
  linha_digitavel text not null check (linha_digitavel ~ '^([0-9]{47}|[0-9]{48})$'),
  beneficiario text check (length(beneficiario) <= 100),                -- "quem cobra" (digitado)
  foto_path text check (length(foto_path) <= 200),                      -- arquivo no bucket privado "boletos"
  pago_em date,
  pago_forma text check (pago_forma in ('dinheiro', 'cartao', 'banco')),
  pago_valor_centavos bigint check (pago_valor_centavos is null or pago_valor_centavos > 0),
  lancamento_id uuid references public.lancamentos (id),                -- a saída criada ao pagar (dinheiro/cartão)
  criado_por uuid not null default auth.uid() references auth.users (id),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  excluido_em timestamptz,
  check ((pago_em is null) = (pago_forma is null))
);
-- o mesmo boleto não entra duas vezes
create unique index boletos_linha_unica on public.boletos (linha_digitavel) where excluido_em is null;
create index boletos_vencimento_idx on public.boletos (vencimento) where excluido_em is null;

create trigger boletos_atualizado before update on public.boletos
  for each row execute function public.toca_atualizado_em();

alter table public.boletos enable row level security;
revoke all on public.boletos from anon, authenticated;
grant select on public.boletos to authenticated;
grant insert (id, vencimento, valor_centavos, codigo_barras, linha_digitavel, beneficiario, foto_path) on public.boletos to authenticated;
-- pagamento NÃO pode ser alterado direto (só pelas funções abaixo, que mexem no caixa junto)
grant update (vencimento, valor_centavos, beneficiario, foto_path, excluido_em) on public.boletos to authenticated;

create policy bol_ler on public.boletos for select to authenticated using ((select public.tem_acesso()));
create policy bol_criar on public.boletos for insert to authenticated
  with check ((select public.tem_acesso()) and criado_por = (select auth.uid()));
create policy bol_alterar on public.boletos for update to authenticated
  using ((select public.tem_acesso())) with check ((select public.tem_acesso()));

-- ---------------------------------------------------------------------
-- Pagar: marca o boleto como pago e (se saiu do caixa) lança a saída — tudo ou nada.
-- Repetir a chamada com o mesmo p_lancamento_id não duplica nada.
-- ---------------------------------------------------------------------
create function public.pagar_boleto(p_id uuid, p_data date, p_forma text, p_valor_centavos bigint, p_lancamento_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare b public.boletos%rowtype;
begin
  if not public.tem_acesso() then raise exception 'sem acesso' using errcode = '42501'; end if;
  if p_forma not in ('dinheiro', 'cartao', 'banco') then raise exception 'forma inválida' using errcode = '22023'; end if;
  if p_valor_centavos is null or p_valor_centavos <= 0 then raise exception 'valor inválido' using errcode = '22023'; end if;
  if p_data is null or p_data > (now() at time zone 'America/Sao_Paulo')::date then raise exception 'data inválida' using errcode = '22023'; end if;

  select * into b from public.boletos where id = p_id and excluido_em is null for update;
  if not found then raise exception 'boleto não encontrado' using errcode = 'P0002'; end if;
  if b.pago_em is not null then
    if p_forma <> 'banco' and b.lancamento_id = p_lancamento_id then return; end if;   -- repetição do mesmo envio
    if p_forma = 'banco' and b.pago_forma = 'banco' then return; end if;
    raise exception 'este boleto já foi pago' using errcode = '23505';
  end if;

  if p_forma <> 'banco' then
    if p_lancamento_id is null then raise exception 'falta o identificador do lançamento' using errcode = '22023'; end if;
    insert into public.lancamentos (id, data, tipo, forma, valor_centavos, categoria, descricao, criado_por)
    values (p_lancamento_id, p_data, 'saida', p_forma, p_valor_centavos, 'Boleto',
            nullif(trim(coalesce(b.beneficiario, '')), ''), auth.uid());
  end if;

  update public.boletos
     set pago_em = p_data, pago_forma = p_forma, pago_valor_centavos = p_valor_centavos,
         lancamento_id = case when p_forma = 'banco' then null else p_lancamento_id end
   where id = p_id;
end $$;

-- Desfazer: volta o boleto para "a pagar" e tira a saída do caixa (continua guardada como excluída).
create function public.desfazer_pagamento_boleto(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
declare b public.boletos%rowtype;
begin
  if not public.tem_acesso() then raise exception 'sem acesso' using errcode = '42501'; end if;
  select * into b from public.boletos where id = p_id and excluido_em is null for update;
  if not found then raise exception 'boleto não encontrado' using errcode = 'P0002'; end if;
  if b.pago_em is null then return; end if;
  if b.lancamento_id is not null then
    update public.lancamentos set excluido_em = now() where id = b.lancamento_id and excluido_em is null;
  end if;
  update public.boletos set pago_em = null, pago_forma = null, pago_valor_centavos = null, lancamento_id = null where id = p_id;
end $$;

revoke all on function public.pagar_boleto(uuid, date, text, bigint, uuid) from public, anon;
revoke all on function public.desfazer_pagamento_boleto(uuid) from public, anon;
grant execute on function public.pagar_boleto(uuid, date, text, bigint, uuid) to authenticated;
grant execute on function public.desfazer_pagamento_boleto(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- Fotos dos boletos: bucket PRIVADO. Só quem tem acesso vê; só grava na pasta com o próprio id; ninguém apaga/troca.
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('boletos', 'boletos', false, 6291456, array['image/jpeg'])
on conflict (id) do update set public = false, file_size_limit = 6291456, allowed_mime_types = array['image/jpeg'];

create policy boletos_fotos_ler on storage.objects for select to authenticated
  using (bucket_id = 'boletos' and (select public.tem_acesso()));
create policy boletos_fotos_gravar on storage.objects for insert to authenticated
  with check (bucket_id = 'boletos' and (select public.tem_acesso()) and (storage.foldername(name))[1] = (select auth.uid())::text);
