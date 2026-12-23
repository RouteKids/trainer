# --- 1. Сборка статики ---
# Debian-образ вместо alpine: на musl npm периодически падает с "Exit handler never called"
FROM node:22-bookworm-slim AS build
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1 \
    CI=true \
    npm_config_fund=false \
    npm_config_audit=false

# Сначала только манифесты — слой с зависимостями кэшируется между сборками
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# --- 2. Раздача статики ---
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/out /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1
