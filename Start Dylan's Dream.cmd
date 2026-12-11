@echo off
title Dylan's Dream - Local Website
cd /d "%~dp0"

echo Starting Dylan's Dream...
echo.
echo Your browser will open at http://127.0.0.1:5173/
echo Keep this window open while you use the website.
echo Close this window or press Ctrl+C to stop the website.
echo.

start "" "http://127.0.0.1:5173/"
"C:\Users\dcuna\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd" dev --host 127.0.0.1

echo.
echo The website has stopped.
pause
