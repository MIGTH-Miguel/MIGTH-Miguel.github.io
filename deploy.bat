@echo off
echo =======================================================
echo [DEPLOY] Enviando atualizacoes do Blog para o GitHub...
echo =======================================================

:: Adiciona todas as modificacoes na pasta Blog
git add .

:: Faz o commit com a data e hora do deploy (ASCII)
git commit -m "Atualizacao automatica do blog: %date% %time%"

:: Envia para o GitHub Pages (branch main)
git push origin main

echo =======================================================
echo [SUCESSO] Site publicado no GitHub Pages com sucesso!
echo =======================================================
pause
