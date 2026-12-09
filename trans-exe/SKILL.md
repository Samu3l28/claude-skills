---
name: trans-exe
description: Transforma um app de navegador (HTML/JS, site, PWA, React/Vite etc.) em programa de computador Windows (.exe instalador + portátil) usando Electron, do mesmo jeito que foi feito no Mural de Estudos. Use quando o usuário disser "trans.exe", "trans exe", "transforma em exe", "vira exe" ou "faz o executável".
---

# trans.exe — app de navegador → .exe

Referência pronta: o projeto `C:\Users\rando\mural-estudos` (Electron + electron-builder). Siga o mesmo padrão. O arquivo `modelo/main.js` nesta pasta da skill é o main do Electron usado lá.

## Passos

1. **Entender o app**: ache o ponto de entrada.
   - HTML puro: o `index.html` da raiz.
   - Com bundler (Vite, React, etc.): rode `npm run build` e use a pasta gerada (`dist/` ou `build/`). Nesse caso, mude a saída do electron-builder para `release/` para não colidir. Para Vite, coloque `base: "./"` no config para os caminhos funcionarem em `file://`.
   - Se o app depende de servidor/backend, avise o usuário: o .exe só leva a parte do navegador.

2. **Criar `electron/main.js`**: copie `modelo/main.js` e ajuste título, `backgroundColor`, tamanho da janela e o caminho do arquivo carregado. Mantenha: uma instância só, sem menu, links externos abrindo no navegador, `contextIsolation` e `sandbox` ligados.

3. **package.json** (crie com `npm init -y` se não existir) com:
   - `"main": "electron/main.js"`, `productName`, `version`, `description`, `"author": "Samuel Ribeiro"`.
   - Scripts: `"start": "electron ."`, `"dist:win": "electron-builder --win nsis portable"`.
   - `npm i -D electron electron-builder` (versões atuais).
   - Bloco `build` igual ao do Mural: `appId` (`app.<nome>.desktop`), `directories.output` (`dist` ou `release`), `buildResources: "build"`, `files` listando só o que o app precisa + `electron/**`, `win.icon: "build/icon.ico"`, NSIS com `oneClick: false` e `allowToChangeInstallationDirectory: true`, e nomes `<Nome>-${version}-instalador.${ext}` e `<Nome>-${version}-portatil.exe`.

4. **Ícone**: `build/icon.png` (512×512) e `build/icon.ico` (com 256 incluso). Use o ícone que o app já tiver (favicon, `icons/`, manifest). Se não tiver nenhum, gere um simples com as cores do app. Converta para .ico (ex.: `npx png-to-ico build/icon.png > build/icon.ico`).

5. **Testar**: `npm start` deve abrir a janela com o app funcionando. Se o app usa service worker, `localStorage` ou fetch para caminhos relativos, confira que funciona em `file://`.

6. **Gerar**: `npm run dist:win` (rode em segundo plano; pode demorar). Confira se os dois .exe saíram na pasta de saída.

7. **.gitignore**: garanta `node_modules/` e a pasta de saída (`dist/` ou `release/`).

8. **Resposta**: diga onde estão os arquivos, com links:
   - **Instalador** (`...-instalador.exe`): instala com atalho no menu Iniciar.
   - **Portátil** (`...-portatil.exe`): roda direto, sem instalar.
   Avise que o Windows SmartScreen pode mostrar "o Windows protegeu o computador" porque o .exe não é assinado (clique em "Mais informações" → "Executar assim mesmo").
   Ofereça em seguida: "sobe no itch.io" (canal `windows`, mandando o portátil ou um zip do `win-unpacked`) e "sobe no git" (sem os .exe no repositório).

## Atualizações
Se o projeto já tem Electron (já passou por trans.exe), só aumente a `version` no package.json e rode `npm run dist:win` de novo.
