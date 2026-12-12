# Cuzinho e Cuzão — hospedagem online (fora do Muse)

Esta pasta é o jogo multiplayer completo, pronto para hospedar. Foi testada
nesta máquina: servidor no ar, sala criada com 5 jogadores de verdade,
cada um só vendo as próprias cartas, rodada de definição jogada até o fim
(63 jogadas, 3 vitórias instantâneas com K) e placar oficial respeitado.

## O que tem aqui

- `server.ts` — servidor HTTP (Bun) que serve o jogo e responde `POST /actions`
  (criar sala, entrar, jogar, passar, placar). Reutiliza o código do jogo.
- `public/` — o jogo (tela) já compilado.
- `vendor/actions.js` — as regras do jogo no servidor.
- `Dockerfile` + `render.yaml` — deploy no Render (plano gratuito).
- `build-online-apk.sh` — gera o APK online depois que a URL pública existir.

## Como colocar no ar (precisa do Victor — 10 min)

Não dá para fazer isso sem uma conta do Victor: toda hospedagem pública
pede login. O caminho mais simples e gratuito é o Render:

1. **Criar conta grátis no Render** (https://render.com) — pode entrar com
   GitHub ou e-mail. **Não pede cartão** no plano gratuito.
2. **Colocar esta pasta num repositório GitHub** (ex.: `cuzinho-e-cuzao-online`)
   e conectar o Render a ele (New → Web Service → escolher o repositório).
   O Render detecta o `render.yaml` e usa o plano Free + Docker sozinho.
3. **Esperar o deploy** (alguns minutos). O Render dá uma URL pública, tipo
   `https://cuzinho-e-cuzao.onrender.com` — esse é o endereço do jogo.
4. **Testar a URL no navegador**: abrir e criar uma sala. Depois gerar o APK
   online com essa URL (abaixo).

## Depois da URL: gerar o APK online

```bash
PUBLIC_URL="https://cuzinho-e-cuzao.onrender.com" \
KEYSTORE_PASS="<senha do keystore usada no APK v1.0/v1.1>" \
./build-online-apk.sh
```

Isso gera `cuzinho-e-cuzao-online.apk` (pacote separado
`com.mestre.cuzinhoecucao.online`, versão 1.2) — um WebView que abre direto
a URL pública, com internet liberada. Cada amigo instala esse APK e joga
pelo aplicativo, sem abrir navegador. O APK offline v1.1 continua existindo
separado, para jogar contra bots sem internet.

## Limites do plano gratuito do Render (pesquisado em 2026-12-11)

- **$0 por mês, sem cartão.** 750 horas/mês — cobre 1 serviço ligado o mês todo.
- **Dorme após 15 minutos sem ninguém jogar.** A primeira pessoa a abrir
  depois disso espera uns 30–60 segundos até o servidor acordar; depois
  fica rápido. Enquanto alguém está jogando, não dorme.
- **Sem disco persistente no plano grátis.** O banco de dados (salas e o
  placar oficial de vitórias) vive num arquivo dentro do servidor e **pode
  se perder quando o servidor reinicia ou é atualizado**. Na prática: uma
  noite de jogo funciona normal; o placar acumulado de várias semanas pode
  zerar depois de um reinício. Para placar permanente seria preciso disco
  pago ou banco externo — passo futuro, se o Victor quiser.
- Servidor pequeno (512 MB, 0.1 CPU): suficiente para o jogo, que é leve
  (polling a cada 800 ms, sem vídeo nem download pesado).

## O que foi tentado e NÃO funcionou (para não repetir)

- **Túnel Cloudflare rápido (trycloudflare.com):** a saída de internet
  desta máquina bloqueia `api.trycloudflare.com` (403) — o túnel nem é criado.
- **localhost.run / serveo (túnel por SSH):** SSH de saída é bloqueado pelo
  proxy da máquina (conexão resetada na porta 3128).
- **localtunnel:** instala, mas o processo fica travado sem devolver URL
  (provavelmente o websocket é bloqueado pelo mesmo proxy).
- **Tailscale:** a máquina não está conectada a nenhuma rede do Victor, e
  o cliente Tailscale daqui só faz conexões de saída — não hospeda nada.
- **Vercel / Cloudflare:** conectores existem, mas **não estão conectados** —
  o Victor precisaria aprovar a conexão. Além disso, Vercel é serverless
  (o jogo precisa de processo sempre ligado; os bots só andam quando alguém
  faz polling), então o Render é a escolha melhor.
- **Railway:** plano grátis existe (US$ 1/mês de crédito após teste de US$ 5
  por 30 dias, sem cartão), mas o crédito não cobre um servidor ligado o
  mês todo — o Render gratuito é melhor para este jogo.

## Rodar localmente (teste)

```bash
bun install
PORT=8787 bun server.ts
# abrir http://localhost:8787 — criar sala, entrar com outro navegador/aba
```
