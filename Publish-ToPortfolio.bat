@echo off
title Md Towfiq — Deploy Portfolio to GitHub Pages
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\publish-portfolio.ps1"
pause
