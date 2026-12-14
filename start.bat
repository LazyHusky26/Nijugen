@echo off
setlocal
cd /d "%~dp0"
title Nijugen

rem Port: an environment value wins, then .env, then 3001
if not defined PORT if exist .env for /f "usebackq tokens=1,* delims==" %%a in (".env") do if /i "%%a"=="PORT" set "PORT=%%b"
if not defined PORT set "PORT=3001"
set "URL=http://localhost:%PORT%"

where bun >nul 2>nul
if errorlevel 1 (
  echo Nijugen needs a free program called Bun to run.
  echo A download page will open. Install Bun, then double-click start.bat again.
  start "" https://bun.sh
  pause
  exit /b 1
)

rem Already running? Just open it
curl.exe -s -f http://127.0.0.1:%PORT%/api/health 2>nul | "%SystemRoot%\System32\find.exe" "Nijugen" >nul
if not errorlevel 1 (
  echo Nijugen is already running at %URL%
  if not defined NJ_NO_BROWSER start "" "%URL%"
  "%SystemRoot%\System32\timeout.exe" /t 3 >nul
  exit /b 0
)

if not exist node_modules (
  echo First start: getting things ready. This takes a minute...
  call bun install > install.log 2>&1
  if errorlevel 1 ( type install.log & goto :fail )
  del install.log
)

echo Preparing Nijugen...
call bun run build > build.log 2>&1
if errorlevel 1 ( type build.log & goto :fail )
del build.log

rem Opens the browser once the site answers
if not defined NJ_NO_BROWSER start "" /b powershell -NoProfile -WindowStyle Hidden -Command "for($i=0;$i -lt 40;$i++){try{Invoke-WebRequest -UseBasicParsing http://127.0.0.1:%PORT%/api/health -TimeoutSec 1|Out-Null;Start-Process '%URL%';break}catch{Start-Sleep -Milliseconds 500}}"

echo.
echo Nijugen is starting at %URL%
echo Keep this window open while you use it. Close this window to stop Nijugen.
echo.
call bun server/index.js
if errorlevel 1 goto :fail
exit /b 0

:fail
echo.
echo Something went wrong. The message above says what.
echo If another program is using port %PORT%, set a different PORT in a file named .env
pause
exit /b 1
