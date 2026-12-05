@echo off
setlocal
cd /d "%~dp0" || exit /b 1

if /i "%~1"=="web" goto web

set "APP_DIR=%~dp0src-tauri\target\release"
if not exist "%APP_DIR%\mathphys-lab.exe" (
    echo [ERROR] Desktop executable not found: "%APP_DIR%\mathphys-lab.exe"
    echo Build it once with: pnpm desktop:build --no-bundle
    goto failed
)

start "" /d "%APP_DIR%" "%APP_DIR%\mathphys-lab.exe"
if errorlevel 1 goto failed
exit /b 0

:web
if not exist "dist\index.html" goto missing_web
if not exist "dist\sw.js" goto missing_web
if not exist "node_modules\.bin\vite.cmd" (
    echo [ERROR] Browser preview dependencies are missing.
    echo Run: pnpm install --frozen-lockfile
    goto failed
)

echo Press Ctrl+C to stop the local preview.
call "node_modules\.bin\vite.cmd" preview --host 127.0.0.1 --port 4173 --strictPort --open
if errorlevel 1 goto failed
exit /b 0

:missing_web
echo [ERROR] Browser build not found. Run: pnpm build

:failed
echo MathPhys Lab could not start. See the message above.
pause
exit /b 1
