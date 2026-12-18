---
name: encerrar-ticket
description: Encerra (resolve) um ticket de atendimento do Jira da Adaptive (ADP-, SAD-...) no padrão do usuário — título "[CATEGORIA] ...", Cliente, Sistema utilizado, Canal, Produto Adaptive, Empresa e o "Resumo da Solicitação e Ação Realizada" escrito a partir da conversa — e confere tudo no final. Use quando o usuário disser "encerra o ADP-XXXX", "encerra esse ticket", "fecha esse chamado", "resolve esse ticket no padrão", "finaliza o atendimento" ou colar um link de ticket pedindo para encerrar, mesmo sem dizer "skill".
---

# Encerrar ticket no padrão

O usuário atende clientes do RZ Business e encerra muitos tickets por dia. Ele quer o ticket fechado do jeito certo de primeira, sem precisar corrigir na tela do Jira. Responda em português.

Modelos já encerrados no padrão: ADP-102559, ADP-102636, ADP-102637, ADP-102759, ADP-102642.

## Regra de ouro

**Preencher os campos ANTES de resolver.** Depois que o ticket vai para "Resolvido", o título e a descrição ficam travados. Para corrigir, seria preciso reabrir e resolver de novo, e aí a automação manda a pesquisa de satisfação ao cliente uma segunda vez.

## Passos

1. **Conector:** use o Atlassian MCP (carregue os schemas com ToolSearch, todos numa chamada só: `getJiraIssue`, `listJiraIssueComments`, `editJiraIssue`, `transitionJiraIssue`, `searchJiraIssuesUsingJql`, `executeRead`). O `cloudId` é `adaptivesoft.atlassian.net`.

2. **Ler o ticket:**
   - `getJiraIssue` com `view: "evidence"`: tipo, status, título, organização, CNPJ, relator e os campos já preenchidos.
   - `listJiraIssueComments` (`orderBy: "created"`): a conversa inteira, para entender o pedido, o que foi feito e se o cliente confirmou.
   - `executeRead` com `listJiraIssueTransitions` e `expand: "transitions.fields"`: o id da transição **Resolver** (hoje é 951) e os campos que a tela dela aceita.
   - Se o atendimento **não terminou** (o cliente não confirmou, ficou algo pendente ou combinaram de retomar), avise o usuário e pergunte antes de encerrar.

3. **Descobrir o que falta:**
   - **Organização/Empresa:** se a organização estiver vazia, procure tickets anteriores do mesmo relator ou CNPJ (`searchJiraIssuesUsingJql`, com `statusCategory = Done`) e use a organização deles. Um contato pode pertencer a uma organização de outro nome (ex.: financeiro@casadachuva.com.br → uberagromaq).
   - **Produto Adaptive:** escolha a subcategoria pelo assunto. Na dúvida, veja como foram classificados os tickets parecidos já encerrados (ex.: certificado → "Fiscal » Configurar certificado digital"; relatório → "Relatórios Nativos"; atualização → "Atualização de sistema").
   - **Cliente:** o primeiro nome do contato. Se o chat não disser, use o setor (ex.: "Financeiro") e avise o usuário.

4. **Editar ANTES de resolver** (`editJiraIssue`, por id):
   | Campo | Id | Valor |
   |---|---|---|
   | Título | `summary` | `[CATEGORIA] descrição curta`, ex.: `[FISCAL] Instalação de certificado digital na estação do financeiro`. Categorias usadas: FISCAL, RELATÓRIOS, ATUALIZAÇÃO, FATURAMENTO, CADASTROS, ACESSO, COMPRAS, VENDAS, ESTOQUE, FINANCEIRO, SERVIÇO |
   | Título da Issue | `customfield_10463` | o mesmo texto do título |
   | Cliente | `customfield_10231` | primeiro nome do contato |
   | Sistema utilizado | `customfield_10261` | `Rz Business` |
   | Organizations | `customfield_10002` | só se estiver vazio: lista com o id numérico, ex.: `[434]` (não use `{"id": ...}`) |

   Se o tipo for **Suporte** (ex.: "Esclarecimento de dúvidas"), a tela do Resolver não tem os campos abaixo. Preencha Canal, Produto, Empresa e Resumo também neste passo.

5. **Resolver** (`transitionJiraIssue` com `transition: {"id": "951"}` e `fields`):
   | Campo | Id | Valor |
   |---|---|---|
   | Resolução | `Resolução` | `{"name": "Concluído"}` |
   | Canal de Atendimento | `customfield_11019` | `{"name": "Whatsapp"}` quando o título original é "WhatsApp: ...", senão `{"name": "Chat"}` (ou Telefone) |
   | Produto Adaptive | `customfield_10210` | `"RZ Business / <subcategoria>"` |
   | Empresa: | `customfield_11025` | nome da organização, ex.: `uberagromaq` |
   | Resumo da Solicitação e Ação Realizada/Correção | `customfield_11283` | um parágrafo: quem pediu (`Cliente (Nome - Empresa)`), o que pediu, o que foi analisado e feito, e o resultado ("Cliente confirmou que deu certo") |

   - Se o Jira recusar um campo por não estar na tela, mande esse campo pelo `editJiraIssue` antes e tente de novo.
   - **"O campo Comentário é obrigatório"** (acontece no tipo Suporte): mande o comentário como **nota interna** em `update`, para o cliente não receber nada:
     ```json
     {"comment": [{"add": {
       "body": {"type": "doc", "version": 1, "content": [{"type": "paragraph", "content": [{"type": "text", "text": "Encerrado: <resumo curto>"}]}]},
       "properties": [{"key": "sd.public.comment", "value": {"internal": true}}]
     }}]}
     ```

6. **Conferir:** `getJiraIssue` com os campos acima. Confirme o status "Resolvido" e que nenhum campo do padrão ficou vazio.

## Resposta ao usuário

- Uma linha com o link do ticket e o status final.
- Lista curta com o valor de cada campo do padrão.
- Avise do que foi deduzido ou ficou diferente do padrão: um Cliente que não estava no chat, uma organização vinda de ticket anterior ou um comentário obrigatório que virou nota interna.

## Regras

- Não mande comentário público ao cliente sem o usuário pedir. A automação já envia a mensagem de "atendimento finalizado".
- Não reabra um ticket já resolvido sem perguntar. Isso dispara a pesquisa de novo.
- Não invente o que foi feito: o resumo sai só da conversa do ticket e do que o usuário contou.
- Não coloque senhas nem IDs de acesso remoto no resumo.
