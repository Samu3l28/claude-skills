---
name: cyber-theme
description: Aplica o tema Neon Cyberpunk do usuário (roxo e ciano sobre fundo violeta escuro, com grade neon e brilho) em qualquer coisa — uma página/app HTML, um site no Chrome, o Claude Code, o claude.ai, o Chrome, o VS Code, o Visual Studio ou o OnlyOffice. Use quando o usuário digitar "cyber,theme", "cyber theme", "cyber.theme", "cybertheme", "tema cyber", "coloca o tema neon/cyberpunk" ou parecido.
---

# Cyber Theme (Neon Cyberpunk)

O usuário digita só **cyber,theme** (às vezes com um caminho, link ou nome de programa) e quer o tema dele aplicado, sem explicar nada. Responda sempre em português do Brasil.

## 1. Descobrir o alvo

Pela mensagem e pelo contexto, decida onde aplicar:
- **Caminho de arquivo/pasta** (HTML, React, Vite, Tailwind...) → seção *Página ou app*.
- **Link de site** (https://...) → seção *Site no Chrome (Stylus)*.
- **Nome de programa** (VS Code, Visual Studio, Chrome, OnlyOffice, Claude Code, claude.ai) → a seção dele.
- **Nada indicado** → se a pasta de trabalho atual é um projeto web, aplique nele. Se não for, pergunte numa linha onde aplicar.

## 2. Paleta (use sempre estas cores)

| Papel | Cor |
|---|---|
| Fundo mais escuro / base | `#0a0716` |
| Superfícies | `#0d0a1c`, `#110c22`, `#17112e`, `#1d1538` |
| Linhas/bordas | `#2e2650` (ou roxo `rgba(176,77,255,.22–.35)`) |
| Texto principal / secundário | `#efeaff` / `#c9bff0` |
| Texto apagado / bem apagado | `#9d92cc` / `#6a5f9e` |
| Ciano (destaque, foco, números) | `#22e6ff` (claro `#7ff3ff`) |
| Roxo (marca, botões, bordas) | `#b04dff` (claro `#cf94ff`) |
| Rosa (detalhes, palavras-chave) | `#ff4fd8` |
| Verde (sucesso/concluído) | `#3dffa8` |
| Amarelo (aviso/tipos) | `#ffc23d` / `#f5ee5a` |
| Vermelho (erro) | `#ff3d7f` |

Assinatura visual: fundo com dois halos (roxo no canto superior esquerdo, ciano no inferior direito) e grade roxa de 40px. Títulos em degradê ciano → roxo → rosa. Cartões escuros semitransparentes com borda roxa que acende em ciano no hover. Botões em degradê roxo com brilho. Foco em ciano.

Os arquivos prontos ficam em `arquivos/`, na pasta desta skill (`~/.claude/skills/cyber-theme/arquivos`).

## 3. Página ou app (HTML/CSS/React/Tailwind)

1. Leia o CSS do projeto e veja como as cores estão feitas: variáveis, classes Tailwind, tema claro/escuro.
2. Antes de mexer, guarde uma cópia do arquivo de estilo (`<nome>.antes-neon.<ext>`), ou garanta que está no git.
3. Troque **só o visual**. Lógica, textos e dados não mudam.
   - Se houver variáveis CSS, remapeie para a paleta. Use `arquivos/web/neon-base.css` como base.
   - Se não houver, reescreva as cores no próprio CSS. `arquivos/web/neon-trilha-exemplo.css` é um exemplo completo de página refeita: cabeçalho, cartões, barra de progresso e checkboxes.
   - Tailwind: ajuste o `tailwind.config` (cores) ou sobrescreva classes `bg-white`, `text-gray-*` e `border-gray-*`.
   - Deixe o tema só escuro (`color-scheme: dark`) e mantenha o contraste legível.
4. Confira abrindo no navegador embutido. Arquivo fora da pasta da sessão: sirva com `python -m http.server <porta> --bind 127.0.0.1` em segundo plano e abra `http://127.0.0.1:<porta>/`. Tire um print e depois pare o servidor.
5. Se a página for um artifact publicado, avise que o tema só aparece lá depois de publicar de novo.

## 4. Site no Chrome (Stylus)

O Stylus já está instalado no Chrome do usuário. Os estilos prontos estão em `arquivos/stylus/`:

| Arquivo | Site | Como o tema funciona |
|---|---|---|
| `claude-ai-neon.user.css` | claude.ai | variáveis do site |
| `talkaio-neon.user.css` | app.talkaio.com | classes do app |
| `whatsapp-neon.user.css` | web.whatsapp.com | tokens `--WDS-*` |
| `gmail-neon.user.css` | mail.google.com | classes ofuscadas fixas (`.nH`, `.zA`, `.AD`, `.a3s`...) |
| `google-chat-neon.user.css` | chat.google.com (separado e dentro do Gmail) | variáveis `--gm3-sys-color-*` |
| `jira-neon.user.css` | atlassian.net | tokens `--ds-*` |
| `jira-chat-neon.user.css` | Chat for JSM (iframe `chat-api.spartez-software.com`) | tokens `--ds-*` + fundo transparente com `:where()` + cores por coluna |

Lições que valem para qualquer site:
- **Conteúdo em iframe de outro domínio** (como o Chat for JSM dentro do Jira) não pega o estilo do site principal. Ache o domínio do iframe (`new URL(iframe.src).hostname`) e escreva um estilo para ele. Se o iframe não abre sozinho, baixe o bundle JS público do app e tire dele as classes e cores.
- Para apagar fundos brancos fixos em massa, use `:where(body *:not(...)) { background-color: transparent !important; background-image: none !important; }`. O `:where()` deixa peso zero, então as regras específicas de baixo ganham.
- **Não use `background-color: inherit` em tudo**: peças invisíveis por cima do texto viram tarjas e cortam letras. Deixe sólido só os cartões que escondiam menus atrás deles.
1. Abra o site no Chrome (claude-in-chrome) e investigue com JS: framework, variáveis CSS (`:root`), classes de cor usadas e fundos grandes.
2. Escreva um `<site>-neon.user.css` com cabeçalho `==UserStyle==` e `@-moz-document domain("<dominio>")`. Sobrescreva com `!important`.
3. Faça uma prévia injetando um `<style id="neon-preview">` via JS e tire um print.
   - **Não abra conversas ou mensagens** de apps de atendimento: isso marcaria como lidas.
4. Para instalar, sirva a pasta com `python -m http.server 8765 --bind 127.0.0.1` em segundo plano e abra `http://127.0.0.1:8765/<arquivo>.user.css` numa aba nova. O Stylus abre a página de instalação.
   - **Esse clique é do usuário.** O Chrome não deixa automação clicar em páginas de extensão. Peça: "clique em **Instalar estilo** na aba que abriu".
5. Depois do "pronto": recarregue o site, confira, feche a aba de instalação e pare o servidor.
6. Guarde o `.user.css` em `arquivos/stylus/` para a próxima vez.

## 5. Programas

- **Claude Code (app/terminal):** o mod está em `arquivos/claude-code/` (`.claude-plugin`, `hooks/register.tsx` com paleta, cena de fundo e estilo das mensagens).
  - Copie para `~/.claude/mods/neon-cyberpunk`.
  - Garanta em `~/.claude/settings.json`: `"env": {"CLAUDE_CODE_PLUGIN_DIRS": "<essa pasta>"}`, preservando o resto.
  - Vale a partir da próxima sessão.
- **claude.ai:** `arquivos/stylus/claude-ai-neon.user.css`, instalado pelo fluxo do Stylus acima.
- **Chrome (moldura, abas, nova guia):** a extensão de tema está em `arquivos/chrome/`.
  - Copie para `Documentos\Tema Chrome Neon Cyberpunk` (não apague essa pasta depois).
  - O usuário carrega em `chrome://extensions` → Modo desenvolvedor → **Carregar sem compactação**.
  - Para atualizar, apague o `Cached Theme.pak` da pasta e peça `chrome://restart`.
- **VS Code (ícone azul):**
  1. `python arquivos/vscode/criar-vsix.py`, que monta o vsix sem baixar nada.
  2. `code --install-extension arquivos/vscode/neon-cyberpunk.vsix --force`.
  3. Em `%APPDATA%\Code\User\settings.json`, faça um backup e troque só `"workbench.colorTheme"` para `"Neon Cyberpunk"`.
- **Visual Studio 2026 (ícone roxo):**
  1. `powershell -ExecutionPolicy Bypass -File arquivos/visualstudio/criar-vsix.ps1`. Ele gera o `.pkgdef` recolorindo o tema Escuro instalado e monta o vsix com System.IO.Packaging.
     - Zip comum do Python é recusado.
     - No manifesto, `Prerequisites` vem **depois** de `Assets`.
  2. Abra o `VSIXInstaller.exe` (`C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\`) com o .vsix, sem `/quiet`. Se o VS estiver aberto, o próprio instalador pede para fechar. Não feche o VS à força.
  3. O usuário escolhe em **Ferramentas → Tema → Neon Cyberpunk**.
  4. Se falhar, leia o log mais novo em `%TEMP%\dd_VSIXInstaller_*.log`.
- **OnlyOffice:**
  1. Copie `arquivos/onlyoffice/theme-neon-cyberpunk.json` para `%LOCALAPPDATA%\ONLYOFFICE\DesktopEditors\uithemes\`.
  2. Defina `HKCU\Software\ONLYOFFICE\DesktopEditors\UITheme` = `theme-neon-cyberpunk`.
  3. No OnlyOffice 10, os editores só aplicam o tema depois dos scripts `corrigir-onlyoffice.ps1` e `corrigir-pagina-escura.ps1`. Eles precisam de administrador: peça autorização antes e rode elevado. Os scripts fazem backup sozinhos.

## 6. Resposta

Em português, curto:
- O que mudou.
- Onde ficou o backup.
- Qualquer clique que o usuário ainda precise dar.
- O que não deu para conferir.
