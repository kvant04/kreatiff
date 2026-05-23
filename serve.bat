@echo off
rem Необязательно: только если нужен адрес http:// в браузере (разработка).
rem С флешки достаточно двойного щелчка по index.html или «Открыть сайт.bat».
cd /d "%~dp0"
echo.
python serve.py
echo.
pause
