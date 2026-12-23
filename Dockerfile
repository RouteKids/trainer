# --- 1. Зависимости ---
FROM node:22-bookworm-slim AS deps
WORKDIR /app

# В package-lock.json адреса корпоративного Artifactory Ozon, снаружи они
# недоступны, поэтому lock сюда не копируется и сборка ставит зависимости
# из package.json по публичному реестру.
COPY package.json ./
RUN npm install \
      --no-package-lock \
      --registry=https://registry.npmjs.org \
      --no-audit --no-fund

# --- 2. Сборка ---
FROM node:22-bookworm-slim AS builder
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# --- 3. Рантайм ---
FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
