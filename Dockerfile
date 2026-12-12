# Cuzinho e Cuzão — servidor standalone (Docker, para Render Free)
FROM oven/bun:1

WORKDIR /app

# Dependências primeiro (cache de build)
COPY package.json ./
RUN bun install

# Código + cliente já compilado + bundle de ações do jogo
COPY server.ts ./
COPY public ./public
COPY vendor ./vendor

# Banco SQLite local (efêmero no plano gratuito do Render — ver README)
RUN mkdir -p data

EXPOSE 8080
CMD ["bun", "server.ts"]
