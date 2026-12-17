# Navegar no RZ Business com computer use

Notas práticas aprendidas em atendimentos reais. O RZ é um app Delphi, e boa parte da tela não aceita clique em segundo plano.

## Acesso

- `request_access` com o **caminho completo** do exe da instância, por exemplo `%APPDATA%\RZBusiness\<instancia>\RzBusiness.exe`.
  - Pedir só "RzBusiness" pode liberar a instância errada, porque há várias: rzsuporte, rztreinamento2, homologação.
  - Confira em `list_granted_applications` se o `bundleId` é o da instância certa.
- **Tela de seleção de empresa:** os grids Delphi recusam clique em segundo plano. Filtre pelo campo de texto, que aceita `app_type`, e, se precisar, peça `request_full_control`, dizendo ao usuário por quê.
- **Monitor:** o RZ costuma abrir no monitor "LG FHD (2)". Se o screenshot não mostrar o RZ, use `switch_display`.
- **Coordenadas:** com `scale` menor que 1 no screenshot, as coordenadas de clique continuam no frame cheio (por exemplo, 1456x819). Converta o ponto da imagem reduzida (x / escala) antes de clicar. Errar isso faz o clique cair em outro lugar.
- Ao terminar: `release_full_control` e `app_release`.

## O que funciona em segundo plano e o que não funciona

| Ação | Segundo plano (`app_*`) | Precisa de tela cheia |
|---|---|---|
| Screenshot da janela | sim | |
| Digitar em campo de texto simples | sim | |
| Clicar em aba de formulário, grid, cabeçalho de grupo | | sim |
| Duplo clique em linha de grid | | sim |
| Teclas (setas, PageDown) | | sim |

## Padrões de tela

- **Abas do topo** ("Início", "Cadastro de ...") alternam entre as telas abertas.
- **Grids agrupados:**
  - o grupo é definido pelo cabeçalho arrastado para a faixa acima do grid (ex.: "Regime Empresa", "Estado de Destino");
  - clique na seta `>` do grupo para expandir ou recolher.
- **Rolagem de grid:** a roda do mouse anda poucas linhas e PageDown às vezes não funciona.
  - O que funciona: clicar numa linha (só seleciona) e usar `key "down"` ou `"up"` com `repeat` (ex.: 30).
  - A seleção pula para o fim se passar do último registro. Volte com `up`.
- **Duplo clique numa linha de regra ou item abre a janela de EDIÇÃO.** Pode ler as abas, mas feche com **Cancelar**. O botão Cancelar fica no canto inferior direito, ao lado de Salvar. Confira antes de clicar.
- **Ícone de grade (⊞) na barra de ferramentas do cadastro:** alterna entre o formulário e o grid de pesquisa.
- **"Exportar Para Planilha"** (canto superior direito do grid):
  - abre "Salvar como";
  - digite o caminho completo no campo Nome (ex.: o scratchpad) e pressione Enter;
  - exporta todas as linhas, com as colunas visíveis e os grupos.
- **Barra de status (rodapé):** empresa, usuário, instância e versão. Registre isso na análise.

## Onde fica cada coisa (vá completando)

### Fiscal

- **Cadastro de Classe Fiscal de Produtos:**
  - abas Configurações e NCM;
  - grid de regras por Regime Empresa → Estado de Destino, com as colunas Estado de Origem, Natureza de Operação, Tipo Pessoa, CFOP, Trib. ICMS, CST, CSOSN, MVA e Vlr Pauta ST;
  - o grupo de destino da própria UF também guarda as regras de **entrada** (1xxx/2xxx).
  - **Janela de edição da regra:**
    - abas Impostos Estaduais, Impostos Federais e IBS e CBS;
    - o bloco "Substituição Tributária (Sobrepõe Config. Cad. Item)" tem MVA, Pauta e Alíq. Interna.
  - **Botões:** Novo, Alterar, Excluir, Duplicar Classe Fiscal, Aplicar Permissão Crédito SN para Todos, Duplicar config. por Estado e Histórico de Alterações.
- **Cadastro de Item → aba Fiscal:**
  - sub-aba **Produto**: Origem, NCM, CEST, Classe Fiscal e Tributação IPI;
  - sub-aba **Substituição Tributária**: Não tributado / Com recolhimento / Sem recolhimento na NF, Tributação Interna, MVA, Pauta e o "ICMS ST sobre última nota de entrada";
  - outras sub-abas: Sped, Pis/Cofins, Unidade Tributável, Combustível e ANVISA.
- **Cadastro de Item → Configurações por Empresa:** só estoque e FCI. Não há classe por empresa.
- **Grid do Cadastro de Item:** colunas NCM e CEST. Agrupe por Classe Fiscal arrastando o cabeçalho.
- **Classe fiscal × item:**
  - a classe define CSOSN, CST e CFOP por UF de origem e destino, natureza e tipo de pessoa;
  - o item só aponta para a classe e vale para todas as UFs;
  - para mudar a regra de **uma UF**, mexa na classe, não no item.
- **NF de entrada:** o campo **ICMS ST N.D.** aparece esmaecido, mas aceita digitação. Use para ST pago fora da nota que precisa compor o custo (caso SAD-12525).

### Outras áreas

Acrescente aqui as telas de vendas, financeiro, NF-e, SPED, estoque etc. conforme forem usadas.
