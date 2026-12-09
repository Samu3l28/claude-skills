---
name: subir-git
description: Sobe o projeto atual para o GitHub do usuário (conta Samu3l28). Use quando o usuário disser "sobe no git", "sobe pro github", "manda pro git", "publica no github" ou parecido.
---

# Subir no Git (GitHub)

O usuário quer o projeto atual no GitHub dele, sem precisar explicar nada. Faça tudo de ponta a ponta.

## Se for uma skill do Claude → repositório único `claude-skills`

Todas as skills do usuário moram num lugar só. **Nunca crie um repositório novo para uma skill.**
- **No PC:** `E:\claude-skills`, que é o repositório git. `C:\Users\rando\.claude\skills` é só uma junção (atalho) que aponta para lá.
- **No GitHub:** https://github.com/Samu3l28/claude-skills

Quando o usuário criar ou alterar uma skill e pedir para subir (ou disser "sobe a skill"):

1. **Lugar certo:** confira se a pasta da skill está em `E:\claude-skills\<nome-da-skill>\SKILL.md`. Se estiver em outro lugar, mova para lá.
2. **README:** atualize a tabela do `E:\claude-skills\README.md`, com uma linha por skill (link, como chamar, o que faz). Adicione as novas e ajuste as alteradas.
3. **Segredos:** revise os arquivos da skill. Nada de senha, token ou chave. A pasta `synced/` é do app e já está no `.gitignore`, então nunca suba.
4. **Commit e envio:** `git -C E:\claude-skills add -A`, depois um commit em português do tipo "Adiciona skill X" ou "Atualiza skill X: ...", e por fim `git -C E:\claude-skills push`.
5. **Resposta:** devolva o link da skill no GitHub: `https://github.com/Samu3l28/claude-skills/tree/main/<nome-da-skill>`.

## Passos (projetos normais)

1. **Pasta do projeto**: use a pasta de trabalho atual. Se for uma pasta temporária/sem projeto, pergunte qual pasta subir.
2. **Repositório git**:
   - Se não for repo: `git init -b main`.
   - Crie um `.gitignore` adequado ao tipo do projeto (node_modules, build/, dist/, .env, *.apk, Library/ da Unity, .godot/, etc.) se não existir.
   - **Nunca** commite segredos (.env, chaves, tokens, credentials). Se achar algum, avise e deixe fora.
3. **README**: se não existir `README.md`, crie um curto em português: nome, descrição de 1–2 linhas, como rodar/jogar, tecnologias. Se o projeto já estiver no itch.io, inclua o link.
4. **Commit**: `git add -A` e commit com mensagem clara em português descrevendo o que tem no projeto (ou o que mudou, se já houver commits). Termine a mensagem com a linha de atribuição indicada pelo sistema.
5. **Remoto**:
   - Se já tem `origin`: só `git push` (use `-u origin <branch>` se a branch ainda não tiver upstream).
   - Se não tem: crie com `gh repo create <nome-do-projeto-em-kebab-case> --public --source . --remote origin --push --description "<descrição curta>"`. Público é o padrão (é portfólio). Se o usuário disser "privado", use `--private`.
   - Se o nome já existir na conta, pergunte se é o mesmo projeto (aí adicione como remoto) ou escolha outro nome.
6. **Resposta**: devolva o link do repositório (`gh repo view --json url -q .url`) e um resumo de uma linha do que foi enviado.

## Observações
- O `gh` já está logado na conta **Samu3l28**. Se der erro de autenticação, peça ao usuário rodar `gh auth login` — não digite senha/token.
- Não force push (`--force`) sem o usuário pedir.
