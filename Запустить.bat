@echo off
chcp 65001 >nul
cd /d "%~dp0"
set PORT=3010

if not exist node_modules (
  echo Первый запуск: устанавливаю зависимости. Это займёт 2-4 минуты...
  call npm install
  if errorlevel 1 goto error
)

echo.
echo Тренажёр запускается: http://localhost:%PORT%
echo Чтобы остановить - закройте это окно или нажмите Ctrl+C.
echo.

start "" cmd /c "timeout /t 6 >nul & start http://localhost:%PORT%"
call npm run dev
goto :eof

:error
echo.
echo Не удалось установить зависимости. Проверьте интернет и попробуйте снова.
pause
