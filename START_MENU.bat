@echo off
chcp 65001 >nul
cd /d "%~dp0"
start "" http://127.0.0.1:3000
python -m http.server 3000 --bind 0.0.0.0
