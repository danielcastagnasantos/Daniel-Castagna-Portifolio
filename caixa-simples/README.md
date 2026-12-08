# Caixa Simples

App para lançar **entradas** e **saídas** do caixa, em **dinheiro** ou **cartão**, em qualquer data (caixas antigos e novos), com categoria e especificação. Mostra quanto tem de **dinheiro em caixa** (tudo desde o começo) e o cartão separado, mais o resumo de hoje, da semana, do mês, do ano ou de tudo.

Exemplo: hoje vendeu 340 de manhã; caixas dos últimos dias somam 860 → **1.200 em caixa**; saída de 800 em mercadoria → **sobram 400**. (Este exemplo é um dos testes automáticos.)

## Como usar
- **+ Entrou / − Saiu**: responda quanto foi, se foi em dinheiro ou cartão, quando (Hoje, Ontem ou outro dia, para caixas antigos), de quê (Venda, Caixa anterior, Mercadoria… ou "Outro" para digitar) e, se quiser, uma observação (Manhã, Tarde…).
- Toque em um lançamento para **editar** ou **excluir** (a exclusão pede confirmação e o registro continua guardado no banco).
- Cada dia mostra o **dinheiro no caixa no fim do dia**. **Baixar planilha (Excel)** gera um CSV do período (abre no Excel).
- Sem internet nada é salvo e o app avisa; tentar de novo não duplica.

## Boletos (foto → vencimento, valor e código para copiar)
Na aba **Boletos**: toque em **+ Foto do boleto**, tire a foto (ou escolha/arraste uma imagem) e o app **lê sozinho**:
- **o dia que vence** (com o dia da semana), o **valor** e o **código** (linha digitável, pronta para colar no app do banco — botão **Copiar código**);
- a lista fica organizada por data: **Vencidos**, **Vencem hoje**, **Próximos** e **Já pagos**, com aviso vermelho no menu;
- **Paguei este boleto**: escolha dinheiro do caixa, cartão ou banco/Pix. Em dinheiro/cartão o app já lança a **saída "Boleto"** no caixa (tudo numa operação só; "Desfazer pagamento" devolve).
- O mesmo boleto não entra duas vezes. A foto fica guardada (privada) junto do boleto.

Como lê: primeiro o **desenho do código de barras**; se não achar, os **números impressos** (OCR). Tudo roda no próprio aparelho — a foto não vai para sites de terceiros. Um número só é aceito se os **dígitos verificadores fecharem** (um erro de leitura nunca vira código errado sem avisar; se um dígito estiver borrado e puder ser consertado com segurança, o app avisa "confira"). Se não conseguir, peça outra foto ou use "digitar o número". Boletos de **convênio** (água, luz, imposto — 48 dígitos) também são lidos, mas o código não traz a data: o app procura "Vencimento" no texto da foto ou pede o dia.
Dicas de foto: boleto reto, boa luz, sem sombra, código de barras inteiro e bem nítido (tire de perto, com a folha ocupando a tela).

**Ativar no banco (uma vez):** SQL Editor do Supabase → cole e rode `supabase/boletos.sql` (depois do `setup.sql`). Sem isso o caixa funciona normal e a aba Boletos mostra um aviso.

## Publicar (resumo)
1. **Supabase:** crie um projeto (pode reaproveitar o que você já tem), abra **SQL Editor** e rode `supabase/setup.sql` **uma vez** e, para os boletos, `supabase/boletos.sql` **uma vez**.
2. Libere as pessoas: `insert into public.acesso (email) values ('seu@email.com'), ('pai@email.com');` e crie o login de cada uma em **Authentication > Users > Add user** (e-mail + senha, marque "Auto Confirm User"). Desligue "Allow new users to sign up".
3. **Vercel:** novo projeto, Root Directory `caixa-simples`, variáveis `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (só a chave publicável; este app não usa a secret key).
4. No celular: abra o endereço → "Adicionar à tela inicial".

## Segurança
Só e-mails em `acesso` leem ou gravam algo (regra no banco, RLS). Ninguém apaga de verdade nem altera o autor. Valores em centavos inteiros (sem float).

## Testes
```bash
npm test            # lógica (saldos, CSV, dinheiro/data, leitura e validação de boletos, leitor de código de barras) + testes de banco em PostgreSQL real (RLS, pagar boleto atômico, bucket de fotos)
npm run test:e2e    # navegador (Chromium) contra um servidor de teste que imita o Supabase; gera "fotos" de boletos (código de barras ITF, torta, de lado, de cabeça para baixo, só texto)
```
Os testes de banco precisam de um PostgreSQL local (`TEST_DATABASE_URL`, padrão `postgres://postgres:postgres@127.0.0.1:5432/postgres`). O e2e não usa o Supabase de verdade: o login real e o RLS real só são exercitados pelos testes de banco e pelo seu uso.

**Limite honesto dos testes de boleto:** as fotos dos testes são desenhadas por programa (código de barras ITF verdadeiro, com dígitos verificadores corretos), não fotos de boletos reais de banco. Foto real borrada, com reflexo ou dobrada pode não ser lida — nesse caso o app não inventa nada e pede outra foto/número.
