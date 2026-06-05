@echo off
:: Configura o encoding do terminal para UTF-8 para exibir os acentos corretamente
chcp 65001 > nul

echo =======================================================
echo [DEPLOY] Enviando atualizações do Blog para o GitHub...
echo =======================================================

:: Adiciona todas as modificações na pasta Blog
git add .

:: Faz o commit com a data e hora do deploy
git commit -m "Atualização automática do blog: %date% às %time%"

:: Envia para o GitHub Pages (branch main)
git push origin main

echo =======================================================
echo 🎉 [SUCESSO] Site publicado no GitHub Pages com sucesso!
echo =======================================================
pause
