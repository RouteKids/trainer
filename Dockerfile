# Статику собираем локально (`npm run build` → папка out/), на сервер она
# приезжает rsync'ом. Node и npm на VPS не нужны — образ только раздаёт файлы.
# Вариант со сборкой на сервере — в Dockerfile.node.

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY out /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1/ >/dev/null 2>&1 || exit 1
