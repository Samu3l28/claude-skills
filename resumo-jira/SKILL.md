---
name: resumo-jira
description: Faz um resumo rápido de como estão os tickets do usuário no Jira (o que precisa de ação, o que espera o N2 ou o cliente, plantões e o que foi fechado recentemente). Use quando o usuário disser "como estão meus tickets", "resumo do jira", "meus chamados", "o que tem pra mim no jira", "tô de folga mas queria ver o jira" ou parecido.
---

# Resumo dos tickets no Jira

O usuário quer bater o olho e saber como estão os tickets dele, sem abrir o Jira. Responda em português, curto e organizado pelo que pede ação primeiro.

## Passos

1. **Site:** use o conector Atlassian (`mcp__Atlassian_MCP__*`; carregue os schemas com ToolSearch se necessário). Chame `getAccessibleAtlassianResources` uma vez e use o `cloudId` do site com Jira. Se houver mais de um site, pergunte qual.

2. **Busca única** com `searchJiraIssuesUsingJql`:
   - JQL: `assignee = currentUser() AND (statusCategory != Done OR updated >= -14d) ORDER BY statusCategory ASC, priority DESC, updated DESC`
   - `fields`: `["summary", "status", "priority", "updated", "duedate", "project", "issuetype"]`
   - `maxResults`: 100. Se vier `nextPageToken`, pagine até o fim.
   - Se o resultado for grande demais e for salvo em arquivo, extraia com `jq`:
     `jq -r '.issues.nodes[] | [.key, .fields.issuetype.name, .fields.status.name, .fields.status.statusCategory.name, .fields.priority.name, (.fields.duedate // "-"), .fields.updated[0:10], .fields.summary] | @tsv' ARQUIVO`

3. **Agrupe** pelos status (os nomes podem variar; use o bom senso):
   - 🔔 **Precisam de você**: o cliente respondeu (ex.: "Nova Resposta") ou o ticket voltou para o usuário. Destaque prioridade Alta/Muito alta e o que foi atualizado hoje.
   - ⏳ **Esperando o N2 / outra equipe**: ex.: "Aguardando atendimento N2", "Escalated".
   - 🕐 **Esperando o cliente**: ex.: "Waiting for customer".
   - 📅 **Escala e plantões**: tickets de escala/plantão, com a data (duedate), do mais próximo ao mais distante.
   - ✅ **Encerrados nos últimos 14 dias**: só a quantidade e os de prioridade Alta ou maior.

4. **Formato da resposta:**
   - Cada ticket em uma linha: **CHAVE**, prioridade quando for Alta ou maior, e o título encurtado.
   - Datas no formato dd/mm.
   - Termine com uma linha de conclusão: tem algo urgente ou dá para deixar para depois? Se o usuário disse que está de folga, seja tranquilizador e não sugira trabalho que não seja urgente.

## Regras

- **Só leitura.** Não comente, não mude status e não atribua tickets, a menos que o usuário peça.
- Não despeje o JSON nem a tabela crua; mostre só o resumo.
