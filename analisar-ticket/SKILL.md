---
name: analisar-ticket
description: Faz a análise completa de um ticket de suporte (Jira, RZ Business/Adaptive) para o analista atender em ~10 minutos. Lê o ticket, os relacionados e os casos parecidos (Jira e Discord), pesquisa legislação ou documentação na web quando precisa, consulta o RZ do cliente instalado na AppData só para leitura, cruza planilhas e monta a pasta do cliente em E:\Suporte N2\Clientes com a análise, a mensagem pronta e o roteiro da conversa. Serve para qualquer tipo de ticket: fiscal ou parametrização, erro ou bug, dúvida de uso, dados ou banco, instalação ou lentidão. Use quando o usuário disser "analisa o ticket ADP-XXXX", "analisar ticket", "faz a análise do chamado", "olha esse ticket pra mim", "prepara o atendimento do ADP-...", "como eu oriento o cliente nesse ticket" ou colar uma chave de ticket (ADP-, SAD-, PI-...) pedindo análise, mesmo sem dizer "skill".
---

# Analisar ticket

O analista quer chegar ao atendimento sabendo **o que o cliente tem, o que o sistema faz hoje, o que precisa mudar e o que falar**. A meta é transformar um atendimento de 30 a 60 minutos em 10. Isso só funciona se a análise for **confiável**: cada afirmação precisa dizer de onde veio (ticket, sistema, legislação, suposição).

Responda sempre em pt-BR.

## Regras que valem o tempo todo

Estas regras existem porque a análise mexe em sistema de cliente e em canais que o cliente vê. Um erro aqui custa mais do que o tempo economizado.

- **Sistema do cliente é só leitura.** Nunca clique em Salvar, Gravar, Excluir, Aplicar ou Transmitir.
  - Se uma janela de edição abrir (por duplo clique, por exemplo), leia o que precisa e feche com **Cancelar**.
  - Se algo abriu sem querer, conte ao usuário que foi cancelado.
  - Exportar um grid para planilha é permitido, porque só gera um arquivo.
- **Nada sai sem o OK do usuário.** Não comente no Jira, não mude status, não mande mensagem ao cliente, no Discord nem por e-mail. A skill entrega rascunhos.
- **Dados sensíveis.** Tickets às vezes trazem senha, telefone, certificado ou CPF. Não repita esses dados na análise, na pasta nem no chat.
- **Separe fato de suposição.** Use marcações como "conferido no sistema", "segundo o ticket", "fonte: Portaria X" ou "a confirmar com a contabilidade". Se a análise inicial disser uma coisa e o sistema mostrar outra, registre a correção em vez de esconder.
- **Mouse do usuário.** No controle de tela cheia, se aparecer "mouse button is down" ou "pointer is not where Claude moved it", o usuário provavelmente está usando o mouse. Pare, avise e espere, em vez de insistir.

## Fluxo

Mantenha o usuário informado em uma linha a cada etapa, porque ele acompanha de longe. Use a lista de tarefas do app com estas etapas.

### 1. Ler o ticket e o contexto

Use o conector Atlassian. Chame `getAccessibleAtlassianResources` uma vez; o site é `adaptivesoft.atlassian.net`.

- `getJiraIssue` com `view: "evidence"` e `fields` incluindo `attachment`. Depois `listJiraIssueComments`.
- **Tickets relacionados:** links, "veio do ADP-...", tickets anteriores do mesmo cliente. Busque com `searchJiraIssuesUsingJql`.
  - Use `Organizations = <id>` em vez de `organization`, que não existe.
  - Por texto: `text ~ "palavra"`.
- **Casos parecidos já resolvidos:** busque pelo assunto (ex.: "ICMS ST SP", "rejeição 778", "lentidão") nos últimos meses, em ADP e SAD. Um caso parecido costuma trazer a resposta pronta e mostra como o time já tratou o assunto.
- **Discord** (#suporte-rz e afins), pelo navegador, se o usuário estiver logado:
  - busque pelo número do ticket (ex.: "12525") ou pelo assunto;
  - a sintaxe `from:` costuma falhar, então prefira palavras-chave.
- **Anexos:** veja se já estão em `Downloads`. Compare pelo nome e pelo tamanho com o campo `attachment`. Se não estiverem, peça ao usuário para baixar ou peça permissão, informando o nome e o tamanho do arquivo.

Ao final, saiba responder: quem é o cliente (nome, regime, UF, instância), o que ele pediu com as palavras dele, o que já foi respondido e o que ele está esperando agora.

### 2. Classificar o ticket

Escolha o tipo e leia a referência correspondente em `references/tipos-de-ticket.md`. Ela diz o que pesquisar, onde olhar no sistema e o que entregar.

| Tipo | Sinais |
|---|---|
| Fiscal / parametrização | CST, CSOSN, CFOP, ST, DIFAL, NCM, CEST, portaria, "a contabilidade disse" |
| Erro / bug | mensagem de erro, rejeição SEFAZ, "parou de funcionar", Access Violation, depois de atualizar |
| Dúvida de uso | "como faço", "onde fica", relatório, configuração de tela |
| Dados / banco | valores errados, notas sumidas, ajuste em massa, SPED/arquivo com dados incorretos |
| Instalação / ambiente | lentidão, não abre, certificado, banco, launcher, rede |

Um ticket pode ter dois tipos. Por exemplo, um fiscal pode virar bug se o sistema não tiver o campo necessário.

### 3. Pesquisar na web (só o necessário)

Pesquise quando a resposta depende de regra externa: legislação, portaria, nota técnica da NF-e, código de rejeição, mudança de leiaute.

- Prefira fontes oficiais, como SEFAZ, Portal da NF-e e CONFAZ.
- Registre o link e a data de vigência.
- Não pesquise o que o ticket ou o caso parecido já responde.

### 4. Consultar o sistema do cliente

As instalações ficam em `%APPDATA%\RZBusiness\<instancia>\RzBusiness.exe`. Há outras em `C:\ProgramData\RZBusiness\` (treinamento e homologação).

Antes de clicar, leia `references/rz-navegacao.md`. Ela explica como pedir acesso, em qual monitor o RZ abre, o que funciona em segundo plano, como navegar nos grids e o que exportar.

- Confirme na barra de status a empresa, a instância e a versão.
- Olhe **o que o ticket precisa**. Faça poucas e boas consultas, não um tour pelo sistema.
- Quando precisar cruzar muitos registros (itens × NCM, notas × período), **exporte o grid** e cruze por script em vez de ler tela por tela.
- Ao terminar, devolva a tela com `release_full_control` e libere o app com `app_release`.

### 5. Cruzar dados (quando houver planilha ou lista)

Use `scripts/ler_xlsx.py`, que lê xlsx sem openpyxl, e um script de cruzamento no scratchpad. Para entregar ao cliente ou à contabilidade, converta o resultado em xlsx formatado com `scripts/csv_para_xlsx.ps1`, que usa o Excel instalado.

- Explique o critério do cruzamento na própria planilha, numa aba "Leia-me".
- Se o cruzamento for aproximado (por prefixo de NCM, por exemplo), chame o resultado de **lista de candidatos** e não de lista confirmada.

### 6. Montar a pasta do cliente

Todo o material de suporte fica centralizado em `E:\Suporte N2`. A pasta do cliente é `E:\Suporte N2\Clientes\<instancia>`, com o **nome da instância** (o nome do banco, ex.: `viarural`, `geracaomateriaismoveis`). Não use a Área de Trabalho.

**Onde colocar os arquivos deste ticket:**
- **Cliente novo** (a pasta não existe): crie a pasta da instância e coloque os arquivos direto nela.
- **Cliente que já tem pasta:** crie `<instancia>\<TICKET>\` (ex.: `ADP-101983\`) e monte a estrutura abaixo dentro dela, para não misturar com tickets anteriores. Backups do banco e certificados ficam no nível da instância, porque servem para todos os tickets.
- Nunca apague nem sobrescreva nada que já esteja lá. Se um nome repetir, acrescente ` (2)`.

**Padrão das subpastas** (o mesmo de todas as pastas em `Clientes`): subpastas numeradas por tipo, criando **só as que forem usadas**, numeradas em sequência nesta ordem:

| Subpasta | O que vai |
|---|---|
| `Planilhas` | o que pode ir para o cliente ou a contabilidade, exportações do sistema |
| `Scripts SQL` | consultas e scripts de correção (proposta) |
| `Notas e XMLs` | XML de NF-e/NFC-e/CT-e/MDF-e, tx2 de NFS-e, DANFE |
| `Arquivos SPED` | EFD ICMS/IPI e afins |
| `Logs e erros` | logs do sistema, mensagens de erro, logs SQL (json) |
| `Documentos` | PDFs, notas técnicas, legislação |
| `Evidencias` | prints e vídeos |
| `Apoio` | CSV bruto, scripts de cruzamento (.py) e outros arquivos de trabalho |
| `Backup do banco` | `.backup`, dumps e os `.rar`/`.7z` deles (só no nível da instância) |
| `Certificado` | `.pfx` / `.p12` (só no nível da instância) |
| `99 - Versoes antigas e duplicados` | versões anteriores e cópias (sempre 99) |

Se a pasta da instância já tiver uma categoria (ex.: `03 - Logs e erros`), reaproveite essa pasta com o número que ela já tem. Se for criar uma categoria nova numa pasta que já existe, use o próximo número livre.

Os textos do atendimento ficam soltos na raiz da pasta do ticket (ou da instância, se o cliente for novo):

```
Clientes\<instancia>\                 (ou Clientes\<instancia>\<TICKET>\)
├── Roteiro da conversa.md        ← o que o analista lê antes de falar com o cliente
├── Mensagem para o cliente.md    ← texto pronto para colar
├── Análise <TICKET>.md           ← análise completa com as fontes
├── 01 - Planilhas\
├── 02 - Scripts SQL\
└── ...                           ← só as categorias usadas
```

Use os modelos em `references/modelos.md`. Se o ticket for de bug, inclua também o texto para o DEV no formato da skill `subir-dev`.

### 7. Fechar no chat

Responda em até cerca de 15 linhas, nesta ordem:

1. **Conclusão em uma frase:** o que é e se precisa de atualização ou apenas de parametrização ou orientação.
2. **O que foi conferido no sistema:** os 2 a 4 achados que sustentam a conclusão.
3. **O que muda ou o que fazer.**
4. **O que depende do cliente ou da contabilidade.**
5. **Onde está a pasta** e o que abrir primeiro (o roteiro).

Termine com **uma** pergunta só se houver uma decisão do usuário, por exemplo publicar a resposta no Jira ou subir para o DEV.

## Aprender com cada ticket

Quando descobrir algo reutilizável, proponha ao usuário acrescentá-lo à referência certa, com uma linha de contexto. Exemplos: um caminho de tela do RZ, uma armadilha do grid, um padrão de JQL ou um tipo de ticket novo. É assim que a skill fica mais rápida com o tempo.
