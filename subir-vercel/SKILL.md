---
name: subir-vercel
description: Publica (ou atualiza) o projeto web atual na Vercel do usuário, gerando o link .vercel.app. Use quando o usuário disser "sobe na vercel", "sobe pra vercel", "publica na vercel", "deploy na vercel", "coloca no ar", "manda pro vercel" ou parecido.
---

# Subir na Vercel

O usuário quer o projeto atual no ar na Vercel, sem precisar explicar nada. Faça tudo de ponta a ponta e devolva o link.

## Como o usuário já trabalha (siga o mesmo caminho)

- A **Vercel CLI** está instalada (`vercel`, via npm) e logada na conta **samu3l28**. O time/escopo é `samuel-ribeiros-projects-a005358c`.
- Os projetos sobem **pela CLI**, sem ligar ao GitHub (Git "Not connected"). Exemplos: `mural-estudos` → https://mural-estudos.vercel.app, `tradutor-pdf`, `quiz`, `casa_da_chuva`.
- Cada projeto ligado tem a pasta `.vercel/` (com `project.json`). Ela fica no `.gitignore` e **nunca** vai para o Git.
- Arquivos que não são do site saem do envio com um `.vercelignore` (modelo do Mural de Estudos: `electron/`, `build/`, `dist/`, `node_modules/`, `*.md`, `package.json` quando o site é só HTML estático).

## Passos

1. **Pasta do projeto**: use a pasta de trabalho atual. Se for uma pasta temporária ou sem projeto, pergunte qual subir.
2. **Login**: rode `vercel whoami`. Se não estiver logado, peça ao usuário para rodar `vercel login` no terminal dele. Não digite senha, token ou código.
3. **Tipo de projeto** (decide o que a Vercel vai servir):
   - **HTML estático** (index.html na raiz, sem build): sobe como está. Se houver `package.json` só por causa do Electron, crie/ajuste o `.vercelignore` para não tentar rodar build (inclua `package.json` e `package-lock.json`, como no Mural).
   - **Vite / React / Next / Astro etc.**: deixe a Vercel detectar o framework. Antes de subir, rode o build localmente (`npm run build`) para pegar erros cedo.
   - **App Electron, jogo Godot/Unity exportado para web etc.**: suba só a pasta da versão web (ex.: `build/web`), com `vercel <pasta>`.
   - Não é site (programa de PC, script, app só Windows)? Diga que a Vercel não serve para isso e sugira o itch.io ou o GitHub Releases.
4. **Segredos**: nunca envie `.env`, chaves ou tokens. Confira que estão no `.vercelignore`/`.gitignore`. Se o app precisar de variáveis de ambiente, liste quais são e pergunte os valores ao usuário, depois use `vercel env add`.
5. **`.gitignore`**: garanta que tem `.vercel` (o Mural tem o commit "Ignorar pasta .vercel").
6. **Primeira vez ou atualização**:
   - Se já existe `.vercel/project.json`: é atualização, vá direto para o envio.
   - Se não existe: veja se já há um projeto com esse nome em `vercel project ls`. Se houver, pergunte se é o mesmo (aí `vercel link --yes --project <nome>`); senão, o envio cria um novo com o nome da pasta em kebab-case.
7. **Envio para produção**: `vercel --prod --yes` (ou `vercel <pasta> --prod --yes`). Rode em segundo plano se demorar.
8. **Conferir**: abra o link de produção (HTTP 200) e, se for um app, dê uma olhada rápida que a página carrega sem erro no console.
9. **Resposta**: devolva o link de produção (`https://<projeto>.vercel.app`, ou o que o `vercel --prod` mostrar) e uma linha do que subiu. Se o projeto também estiver no GitHub ou no itch.io, ofereça colocar o link da Vercel no README / no campo "homepage" do repositório (`gh repo edit --homepage <url>`).

## Observações

- A saída da CLI no PowerShell vem misturada com avisos (`RemoteException`, `claude-code-hint`); ignore essas linhas e leia o resto.
- Não apague projetos nem deployments na Vercel sem o usuário pedir.
- Domínio próprio: só configure se o usuário pedir (`vercel domains add`).
