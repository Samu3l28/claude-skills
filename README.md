# Claude Skills

Minhas skills pessoais para o Claude Code: atalhos que fazem uma tarefa inteira a partir de uma frase.

| Skill | Como chamar | O que faz |
|---|---|---|
| [virtual-exe](virtual-exe/SKILL.md) | `virtual.exe` | Cria e instala uma VM no VirtualBox a partir de uma ISO, dimensionando pelo PC e pedindo autorização a cada download |
| [trans-exe](trans-exe/SKILL.md) | `trans.exe` | Transforma um app de navegador (HTML/JS, React, Vite...) em programa Windows (.exe) com Electron |
| [subir-git](subir-git/SKILL.md) | "sobe no git" | Sobe o projeto atual para o GitHub (gitignore, README, commit e repositório) |
| [subir-vercel](subir-vercel/SKILL.md) | "sobe na vercel" | Publica ou atualiza o projeto web na Vercel pela CLI e devolve o link .vercel.app |
| [subir-itch](subir-itch/SKILL.md) | "sobe no itch" | Publica o jogo/projeto atual no itch.io com o butler |
| [postar-linkedin](postar-linkedin/SKILL.md) | "posta no linkedin" | Escreve e publica um post no LinkedIn divulgando o projeto |
| [android-emulator-setup](android-emulator-setup/SKILL.md) | "configura o celular virtual" | Instala e configura um emulador Android (Pixel 7, Android 35, Play Store) no Windows |
| [resumo-jira](resumo-jira/SKILL.md) | "como estão meus tickets" | Resume os tickets do usuário no Jira: o que precisa de ação, o que espera N2/cliente, plantões e o que foi fechado |
| [analisar-ticket](analisar-ticket/SKILL.md) | "analisa o ticket ADP-XXXX" | Analisa um ticket de qualquer tipo (Jira, casos parecidos, web e RZ do cliente só para leitura) e monta a pasta do cliente com a análise, a mensagem e o roteiro do atendimento |
| [encerrar-ticket](encerrar-ticket/SKILL.md) | "encerra o ADP-XXXX" | Encerra o ticket no padrão: título [CATEGORIA], Cliente, Sistema, Canal, Produto, Empresa e o resumo da ação, preenchidos antes de resolver, e confere no final |
| [organizacao](organizacao/SKILL.md) | "organizacao" | Mapeia os discos, manda pastas vazias para a lixeira, troca nomes sem sentido e organiza o material de suporte em `E:\Suporte N2` sem quebrar apps |
| [cyber-theme](cyber-theme/SKILL.md) | `cyber,theme` | Aplica o tema Neon Cyberpunk (roxo e ciano no escuro) em páginas, sites (Stylus), Claude Code, claude.ai, Chrome, VS Code, Visual Studio e OnlyOffice |
| [fantasia-sombria](fantasia-sombria/SKILL.md) | `tema dourado` | Aplica o tema Dourado Sombrio (fantasia sombria original: dourado sobre pedra escura) em páginas web, com sons sintetizados opcionais |

## Instalação

No meu PC, o repositório fica em `E:\claude-skills`, e a pasta de skills do Claude Code é uma junção apontando para lá:

```powershell
git clone https://github.com/Samu3l28/claude-skills E:\claude-skills
cmd /c mklink /J "$env:USERPROFILE\.claude\skills" E:\claude-skills
```

Também dá para clonar direto em `"$env:USERPROFILE\.claude\skills"`.

Cada pasta tem um `SKILL.md` com o nome, a descrição (que diz ao Claude quando usar) e os passos.
