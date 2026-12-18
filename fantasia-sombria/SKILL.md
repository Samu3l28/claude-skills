---
name: fantasia-sombria
description: Aplica o tema Dourado Sombrio do usuário (fantasia sombria original — dourado envelhecido sobre pedra escura, luz dourada no alto, títulos em Cinzel, cantos ornamentais) em uma página ou app web, com sons sintetizados opcionais (sino ao concluir, impacto e coro na vitória, fogueira, ambiente de vento). Use quando o usuário digitar "fantasia sombria", "tema dourado", "dark fantasy", "tema souls", "tema soulslike", "tema elden", "coloca o tema dourado" ou parecido, ou pedir som nesse estilo.
---

# Fantasia Sombria (Tema Dourado Sombrio)

Tema **original**, criado para o painel "Meus planos de estudo". É só **inspirado no clima** de jogos de fantasia sombria: **nunca** use logo, arte, nomes, textos ou músicas de jogos. Se o usuário citar um jogo ("tema do Elden Ring"), avise numa linha que o tema é original, no mesmo clima. Responda sempre em português do Brasil.

## 1. Descobrir o alvo

- **Caminho de arquivo/pasta** (HTML, React, Vite, Tailwind...) → aplique nele.
- **Link de um site publicado do usuário** (ex.: `*.vercel.app`) → ache a pasta local do projeto: procure `.vercel/project.json` com o `projectName` do link, inclusive em `%LOCALAPPDATA%\Claude-Data\...\scratch-workspaces`.
- **Nada indicado** → se a pasta atual é um projeto web, aplique nela. Se não for, pergunte numa linha onde aplicar.

## 2. Paleta e fontes

| Papel | Cor |
|---|---|
| Fundo base / superfícies | `#0c0a07`, `#14110c`, `#17130d`, cartões `rgba(22,18,13,.86)` |
| Linhas | `#3a3022` ou ouro `rgba(201,164,92,.35–.45)` |
| Texto principal / secundário / apagado | `#ece3cf` / `#cdbf9f` / `#9a8d72` |
| Ouro (bordas, ícones) | `#c9a45c` |
| Ouro claro (números, destaque) | `#ecce80`, brilho `#fff3cf` |
| Brasa / concluído / perigo | `#e8b766` / `#bece80` / `#c4553c` |

- Títulos: **Cinzel** (com `letter-spacing:.02em`). Texto: **EB Garamond** (17–18px).
- Fontes: `https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap`.

## 3. Aplicar numa página

O kit está em `arquivos/tema-dourado.css`. Ele tem variáveis, fundo de pedra com luz dourada e estas classes prontas:
- `.grad`, `.cartao` (com cantos ornamentais), `.botao`;
- `.barra > i`, checkbox em losango, `.abas`;
- `.vitoria` (faixa de "chefe derrotado") e `.sons`.

1. Leia o CSS atual do projeto e mapeie as variáveis e cores dele.
2. Se o projeto tem variáveis próprias (como no cyber-theme), **troque os valores** pela paleta acima e substitua os `rgba(...)` fixos das cores antigas pelas equivalentes douradas. Mantenha a estrutura e as classes do usuário.
3. Se não tem nada pronto, copie o `tema-dourado.css` para o projeto e use as classes.
4. Tire a grade neon, os brilhos ciano e os degradês coloridos. O brilho agora é dourado, suave e com sombra escura embaixo.
5. Faça uma prévia: sirva a pasta com `python -m http.server <porta> --bind 127.0.0.1` em segundo plano, abra no navegador embutido e tire print das telas principais. Use `?v=2` na URL se aparecer a versão antiga em cache.

## 4. Sons (opcional, quando o usuário pedir som)

O motor de som está em `arquivos/sons.js`. É tudo sintetizado com Web Audio, original e sem arquivos de áudio.
1. Inclua o arquivo, ou cole o conteúdo no `<script>` se a página for um HTML único.
2. Chame nos eventos da página:

| Função | Quando chamar |
|---|---|
| `SomDourado.marcar()` | ao concluir um item |
| `SomDourado.desmarcar()` | ao desmarcar |
| `SomDourado.vitoria()` | ao terminar uma etapa ou derrotar um chefe |
| `SomDourado.reliquia()` | ao mostrar uma recompensa |
| `SomDourado.fogueira()` | ao fechar a vitória ou descansar |

3. Botões de liga/desliga: qualquer `<button data-som="efeitos">` ou `<button data-som="ambiente">` funciona sozinho. Ele mostra `aria-pressed` e salva a escolha no navegador. Os ícones (alto-falante e vento) estão no exemplo abaixo.
4. Os efeitos começam ligados e o ambiente desligado. O navegador só toca som depois de um clique do usuário.

```html
<span class="sons">
  <button type="button" data-som="efeitos" aria-label="Efeitos sonoros"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button>
  <button type="button" data-som="ambiente" aria-label="Som ambiente"><svg viewBox="0 0 24 24"><path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h8"/></svg></button>
</span>
```

## 5. Publicar

- Se o projeto tem git: faça commit com uma mensagem clara e dê push. O usuário pediu para subir quando pedir o tema publicado.
- Se tem `.vercel/`: rode `vercel --prod --yes` na pasta e confira `readyState: READY` e o `Aliased` para o link de produção.
- Pare o servidor de prévia que você abriu.
- Diga ao usuário para apertar **Ctrl + F5** se ainda vir o visual antigo.

## Referência

Exemplo completo aplicado: repositório `Samu3l28/meus-planos-de-estudo` (`index.html`), com tema, almas, chefes, relíquias e sons.
