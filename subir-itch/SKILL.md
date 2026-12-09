---
name: subir-itch
description: Publica o jogo/projeto atual no itch.io do usuário. Use quando o usuário disser "sobe no itch", "sobe no itch.io", "publica no itch", "manda pro itch" ou parecido.
---

# Subir no itch.io

O usuário quer o projeto atual publicado na página dele no itch.io, sem repetir instruções.

## Configuração salva
Leia `~/.claude/skills/subir-itch/config.md`. Ele guarda o usuário do itch.io e preferências. Se não existir ou estiver sem o usuário, pergunte **uma vez** o nome de usuário do itch.io e salve lá.

## Passos

1. **Gerar a build**:
   - Jogo web (HTML/JS, Phaser, etc.): a pasta com `index.html` na raiz é a build. Se tiver bundler (`npm run build`), rode e use `dist/`/`build/`.
   - Godot: exporte para Web (`godot --headless --export-release "Web" build/web/index.html`) se houver preset; senão Windows. Unity/Flutter/outros: use a build existente ou gere com o comando do projeto; se não der, pergunte.
   - Compacte em `.zip` (o `index.html` precisa ficar na raiz do zip para jogo HTML).
2. **Canal**: `html5` para web, `windows`, `linux`, `mac` ou `android` conforme a build.
3. **Enviar com butler (preferido)**:
   - Verifique `butler -V`. Se não estiver instalado, peça permissão para baixar o butler do site oficial (`https://itch.io/docs/butler/installing.html`, download em broth.itch.zone) e instalar em `%USERPROFILE%\bin`.
   - Se `butler` não estiver logado, peça ao usuário rodar `butler login` (abre o navegador para ele autorizar). **Não** digite senha nem chave de API.
   - `butler push <arquivo.zip> <usuario>/<nome-do-jogo>:<canal> --userversion <versão>`
4. **Página do jogo**: o butler só envia arquivos — a página precisa existir. Se `butler push` reclamar que o jogo não existe:
   - Use o Chrome (Claude in Chrome) em `https://itch.io/game/new` com a conta do usuário já logada.
   - Preencha título, URL (kebab-case), descrição curta em português, tipo (HTML ou downloadable), gênero/tags, e para HTML marque "This file will be played in the browser" e tamanho do viewport.
   - Antes de clicar em salvar/publicar, mostre o resumo ao usuário e espere o "ok". Visibilidade padrão: **Public**, a menos que o usuário peça rascunho.
   - Depois rode o `butler push` de novo (ou envie o zip pelo formulário).
5. **Resposta**: devolva o link `https://<usuario>.itch.io/<nome-do-jogo>`. Se o projeto tem repositório no GitHub, ofereça colocar o link do itch no README.

## Regras
- Nunca preencha senha, dados de pagamento ou chave de API — isso é com o usuário.
- Publicar uma página nova é público: confirme com o usuário antes do clique final, a menos que ele já tenha dito claramente para publicar.
