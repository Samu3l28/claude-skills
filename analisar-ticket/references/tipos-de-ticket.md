# Tipos de ticket: o que pesquisar, onde olhar, o que entregar

Leia só a seção do tipo identificado. Se o ticket misturar tipos, junte as seções.

## Fiscal / parametrização

**Pergunta central:** a regra mudou (ou o cliente acha que está errada) e o sistema precisa de atualização ou só de configuração?

- **Pesquisar:**
  - a norma citada (portaria, convênio, protocolo, nota técnica), com vigência e o que muda;
  - quem é afetado (remetente ou destinatário, regime, UF).
- **No sistema:**
  - a classe fiscal que os itens afetados **realmente usam**. Agrupe o grid de itens por Classe Fiscal e exporte;
  - as regras dessa classe para a UF e as naturezas em jogo (CFOP, CST/CSOSN, MVA);
  - se a classe é compartilhada com outras UFs ou operações;
  - o cadastro de um item de exemplo, aba Fiscal.
- **Cruzar** a lista do cliente (NCM/CEST) com os itens exportados. O NCM da norma pode ter 4, 6 ou 8 dígitos, então compare por prefixo. Chame o resultado de lista de candidatos.
- **Entregar:**
  - tabela "hoje → depois" por campo;
  - passo a passo com a data da troca;
  - o que não mexer;
  - perguntas para a contabilidade.
- **Armadilhas:**
  - presumir o "hoje" sem olhar a base. Já aconteceu de supor CSOSN 201/202 quando o real era 500 com 6401/6404;
  - alterar o item quando a mudança é só para uma UF;
  - trocar antes da data de vigência.

## Erro / bug

**Pergunta central:** é defeito do sistema, dado ruim ou uso errado? Dá para reproduzir?

- **Pesquisar:**
  - a mensagem de erro ou o código de rejeição (Portal NF-e, documentação);
  - tickets SAD e PI com o mesmo erro, porque às vezes já existe correção numa versão nova.
- **No sistema:**
  - a versão do cliente (barra de status) comparada com a versão em que a correção saiu;
  - tentar reproduzir **na base de treinamento ou homologação**, nunca na do cliente se o passo grava algo;
  - logs na pasta da instância, se o ticket falar em travamento.
- **Entregar:**
  - passos para reproduzir;
  - o resultado esperado e o obtido;
  - se já existe ticket de DEV ou correção;
  - texto para o DEV no formato `subir-dev` (Título, Problema, Análise, Teste realizado, Esperado), sem enviar;
  - contorno para o cliente, se houver.

## Dúvida de uso

**Pergunta central:** onde fica e como se faz, no menor número de passos.

- **No sistema:** faça o caminho na base de treinamento ou na do cliente, só navegando, e anote menus e nomes de botões exatamente como aparecem.
- **Entregar:**
  - passo a passo numerado com os nomes da tela;
  - mensagem curta para o cliente;
  - se não existir a função, diga isso e sugira a alternativa ou uma melhoria (PI).

## Dados / banco

**Pergunta central:** quais registros estão errados, desde quando e por quê? Qual a correção segura?

- **No sistema:** filtros e relatórios para delimitar os registros; exporte para planilha.
- **SQL:**
  - só consultas (`SELECT`) para análise;
  - scripts de correção vão na subpasta `Scripts SQL` (ex.: `02 - Scripts SQL`) como **proposta**, com conferência antes e depois e a indicação de fazer backup. Use a numeração (`01 - conferencia antes.sql`, `02 - ...`, `03 - conferencia depois.sql`);
  - não execute UPDATE, DELETE nem INSERT.
- **Entregar:**
  - planilha com os registros afetados;
  - causa provável;
  - proposta de correção e o que o cliente precisa validar.

## Instalação / ambiente

**Pergunta central:** é rede, banco, máquina, certificado ou versão?

- **Olhar:** versão, launcher, logs (`log_*.txt`), certificado (validade e senha), conexão com o banco, `pg_stat_activity` se for lentidão no PostgreSQL.
- **Entregar:**
  - diagnóstico com a evidência;
  - os comandos ou passos que o analista vai executar com o cliente;
  - o que precisa de acesso remoto.
- **Cuidado:** certificados e senhas que aparecem em nomes de arquivo ou no ticket não vão para a análise.
