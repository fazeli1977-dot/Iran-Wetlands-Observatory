@echo off
cd /d "%~dp0"
where py >nul 2>nul && (py -3 run_observatory_local.py) || (python run_observatory_local.py)
pause
