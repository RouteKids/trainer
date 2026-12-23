#!/bin/bash
# Двойной клик по этому файлу запускает тренажёр и открывает браузер.
cd "$(dirname "$0")" || exit 1

PORT=3010

if [ ! -d node_modules ]; then
  echo "Первый запуск: устанавливаю зависимости. Это займёт 2–4 минуты…"
  npm install || {
    echo
    echo "Не удалось установить зависимости. Проверьте интернет и попробуйте снова."
    read -n 1 -s -r -p "Нажмите любую клавишу, чтобы закрыть…"
    exit 1
  }
fi

if lsof -i :$PORT >/dev/null 2>&1; then
  echo "Порт $PORT уже занят. Возможно, тренажёр уже запущен: http://localhost:$PORT"
  echo "Если это другое приложение — закройте его или запустите вручную: npm run dev -- -p 3020"
  read -n 1 -s -r -p "Нажмите любую клавишу, чтобы закрыть…"
  exit 1
fi

echo
echo "Тренажёр запускается: http://localhost:$PORT"
echo "Чтобы остановить — нажмите Ctrl+C или закройте это окно."
echo

( sleep 6; open "http://localhost:$PORT" ) &

npm run dev
