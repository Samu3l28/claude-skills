# Modelos dos arquivos da pasta do cliente

Adapte as seções ao tipo de ticket. Corte o que não se aplica, mas não invente conteúdo para preencher.

## Análise <TICKET>.md

```markdown
# <TICKET> – <assunto curto>: análise e orientação

**Cliente:** <nome> (instância `<instancia>`). Solicitante: <nome>
**Produto:** RZ Business / <módulo>
**Status:** <status>, prazo do SLA <data/hora>
**Conferido no sistema em:** <data>. Empresa <n>, versão <x>. Nada foi alterado.

## 1. O que o cliente tem
Tabela: regime, operação, pedido do cliente com as palavras dele, prazo ou vigência.
### Histórico
Tickets anteriores e relacionados, quem atendeu e o que já foi respondido.

## 2. Casos de referência
Ticket ou Discord parecido, o que foi decidido, e uma tabela comparando com este caso.

## 3. O que está configurado hoje (conferido no sistema)
Tabelas com o que foi visto, telas e caminhos, e o cruzamento de dados.
Termine com **Conclusões** numeradas. Se algo contradiz a suposição inicial, diga isso.

## 4. Orientação técnica
Tabela "hoje → depois", passo a passo, o que NÃO mexer, pontos de atenção.

## 5. Pendências
- [x] o que foi conferido
- [ ] o que depende do cliente, da contabilidade ou do DEV

## 6. Mensagem para o cliente
(a mesma do arquivo Mensagem para o cliente.md)

**Fontes:** links da legislação ou da documentação, com a data.
```

## Mensagem para o cliente.md

- Tom cordial e direto, em pt-BR, tratando o cliente pelo nome.
- Comece pela conclusão: precisa de atualização ou não, e o que muda.
- Use os números e itens reais do cliente (códigos, nomes de itens, CFOPs). Isso mostra que a base foi olhada.
- Separe "como está hoje", "o que fazer e quando" e "o que confirmar com a contabilidade".
- Termine oferecendo um acesso ou agendamento, com uma pergunta.
- Sem jargão interno, como nomes de tabelas, JQL ou "N2".

## Roteiro da conversa.md

```markdown
# Roteiro da conversa: <cliente> (<TICKET>)
**Contato:** ... | **Assunto:** ... | **Prazo do SLA:** ...

## 1. Abrir a conversa (1 min)
A mensagem principal em uma frase.

## 2. O que encontramos (2 min)
3 a 5 bullets com os achados conferidos.

## 3. Perguntas para o cliente ou a contabilidade
Numeradas, cada uma com o motivo e o arquivo a enviar, se houver.

## 4. Passo a passo (se o próprio cliente for fazer)
Caminho exato das telas, campo por campo, e o teste final.

## 5. Depois da conversa
- [ ] registrar no ticket o que foi combinado
- [ ] próximos passos
```

## Planilha para o cliente (01 - Planilhas)

- Aba principal com cabeçalho em negrito, filtro e primeira linha congelada.
- Aba **Leia-me** com a origem dos dados, a data, o critério do cruzamento e as limitações (ex.: "lista de candidatos, casamento por NCM").
- Use `scripts/csv_para_xlsx.ps1`.
