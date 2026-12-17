---
name: organizacao
description: Organiza pastas e arquivos do PC do usuário no padrão dele, sem quebrar nenhum programa. Mapeia os discos, manda pastas vazias para a lixeira, troca nomes sem sentido (tipo "AQ", "coisa_trem", "Nova pasta", "dowloads") por nomes claros, junta material de suporte N2 em E:\Suporte N2 no padrão de subpastas numeradas e dá títulos aos "novo 12.txt" do Notepad++. Use quando o usuário disser "organizacao", "organização", "organiza meus discos", "organiza essa pasta", "arruma minhas pastas", "limpa as pastas vazias" ou parecido.
---

# Organização de pastas e arquivos

Responda em português. O usuário é analista de suporte N2 (sistema RZ Business / Adaptive) e quer o PC arrumado, mas **sem prejudicar nenhum app, jogo ou arquivo**. A regra de ouro: simular antes, mostrar o plano, só executar depois do "pode".

## 1. Mapear

- Liste os discos (`Get-PSDrive -PSProvider FileSystem`) e a raiz de cada um. Se o usuário apontou uma pasta, trabalhe só nela.
- Para cada pasta candidata, veja os primeiros itens e a quantidade. Evite `du` em pastas grandes (é lento); conte itens com `ls -A | wc -l`.
- Abra o começo dos arquivos de texto soltos (`head -c 300`) para saber o que são antes de dar nome.

## 2. O que NÃO mexer (nunca mova, renomeie ou apague)

- Sistema e programas: `Windows`, `Program Files*`, `ProgramData`, `AppData`, `Arquivos de Programas RFB` (SPED), `$Recycle.Bin`, `System Volume Information`, `Recovery`, `PerfLogs`, `inetpub`, `WpSystem`, `WindowsApps`, `WUDownloadCache`, `vmbcdfix`, pastas de drivers (`AMD`, `Intel`) e `C:\LOG` (o software da XPG grava lá).
- Jogos, launchers e emuladores: `SteamLibrary`, `XboxGames`, `Riot Games`, `Jogos*`, `Hydra`, `PS3`, `PCSX2`, `Emulador`, `Netmarble` e qualquer pasta com `.exe` de jogo.
- SDKs e ferramentas de dev: `flutter`, `Android`, `obs-studio`, `VirtualBox*`, `Hyper-V`, `Autodesk`, `miniconda3`, `go`, `.claude`, `E:\claude-skills` (é a pasta de skills do Claude por junção).
- Instalações do RZ: qualquer pasta com `RZService.exe`, `RZBusiness*.manifest` ou `AliasRZ.ini` (ex.: `C:\Nova pasta`), mesmo com nome feio, porque o Adaptive Launcher pode apontar para ela. `C:\Spk Sistemas` também fica.
- Projetos de programação: pasta com `.git`, `.venv`/`venv`, `.idea`, `node_modules`, `.dart_tool`, `package.json`, `pubspec.yaml`, `go.mod`, `main.py`. **Um `.venv` quebra se a pasta for movida ou renomeada.** Dentro de projeto nenhuma pasta vazia é apagada.
- Pastas padrão do Windows (`Music`, `Videos`, `Pictures`, `Documents`, `Desktop`, `Downloads`), mesmo vazias.
- Coisas pessoais (quadrinhos, currículo, fotos): pode juntar e renomear se o nome for sem sentido, mas não apagar.
- Antes de renomear uma pasta da raiz de um disco, confira se algum serviço (`Get-CimInstance Win32_Service`) ou atalho `.lnk` do Menu Iniciar/Área de Trabalho aponta para ela. Se apontar, deixe.

## 3. Pastas vazias

- Vazia = não tem nenhum arquivo real em nenhum nível (`desktop.ini` e `Thumbs.db` não contam). Varra só áreas de usuário e pule tudo da seção 2.
- Pastas `scoped_dir*` são restos de download do navegador: se o arquivo de dentro for cópia idêntica de outro já guardado, vão para a lixeira.
- **Sempre para a lixeira**, nunca exclusão definitiva:
  ```powershell
  Add-Type -AssemblyName Microsoft.VisualBasic
  [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteDirectory('<pasta>','OnlyErrorDialogs','SendToRecycleBin')
  [Microsoft.VisualBasic.FileIO.FileSystem]::DeleteFile('<arquivo>','OnlyErrorDialogs','SendToRecycleBin')
  ```
- Uma pasta que ficou vazia depois de mover o conteúdo só vai para a lixeira **depois** de conferir de novo que está vazia.

## 4. Nomes padrão

| Nome sem sentido / duplicado | Vira |
|---|---|
| `dowload`, `dowloads`, `AQ`, pastas só com instaladores | `E:\Downloads` (instaladores em `E:\Downloads\Instaladores`) |
| `trabalho`, `Trabalhos` (docs pessoais de trabalho, PDI) | `E:\Documentos de trabalho` |
| `DSA`, `Estudo de GO`, `Python` solto, certificados de curso | `E:\Estudos\<assunto>` |
| `N2`, `area2`, `coisa_trem`, `trem e coisa`, `C:\Notepad++` com material de suporte | `E:\Suporte N2\Geral\<NN - Categoria>` |
| Pasta com nome de instância/cliente (banco do RZ) | `E:\Suporte N2\Clientes\<instancia>` |
| Instaladores soltos em `C:\Users\<usuario>` | `C:\Users\<usuario>\Downloads\Instaladores` |

Nomes novos: em português, sem gíria, dizendo o que tem dentro ("Prints Hub de Comentarios", "Anotacoes pessoais"). Evite acento em nome de pasta nova.

## 5. Padrão do suporte N2 (`E:\Suporte N2`)

- `Clientes\<instancia>`: subpastas numeradas só com as categorias usadas, nesta ordem: Planilhas, Scripts SQL, Notas e XMLs, Arquivos SPED, Relatorio SPK, Logs e erros, Documentos, Evidencias, Arquivos bancarios, Arquivos do sistema, Senhas e acessos, Certificado, Backup do banco, e `99 - Versoes antigas e duplicados`. Cliente com vários tickets ganha uma pasta `ADP-XXXXX` por ticket. Backups e certificados ficam no nível da instância. Anotações e mensagens na raiz.
- `Geral` (o que não é de um cliente): `01 - Scripts SQL`, `02 - Logs e erros`, `03 - Notas e XMLs`, `04 - Mensagens e anotacoes`, `05 - Procedimentos`, `06 - Planilhas`, `07 - Documentos`, `08 - Evidencias`, `09 - Senhas e acessos`, `10 - Certificado`, `11 - Treinamentos RZ (legendas)`, `12 - Backups sem cliente identificado`, `13 - Arquivos SPED`, `14 - Arquivos do sistema` (.glc), `15 - Programas e instaladores RZ` (Adaptive Launcher, ConnectUs, RZSeparador, PGBackupRestore), `99 - Versoes antigas e duplicados`.
- `E:\Downloads` (pessoal) fica em subpastas: `Instaladores`, `Jogos e emuladores`, `Programas e SDKs`, `Documentos pessoais`, `Imagens`, `Audios e videos`, `Recebidos do WhatsApp`. `Drvdata` e `Telegram Desktop` ficam onde estão (programas gravam neles).
- Compactado (.rar/.zip/.7z) cujo conteúdo já está extraído ao lado: pergunte se guarda junto ou manda para a lixeira (o usuário já preferiu lixeira).
- Se a pasta já tem uma categoria (`03 - Logs e erros`), use essa com o número dela. Categoria nova pega o próximo número livre.
- Arquivos `novo N.txt` / `novo N.sql` do Notepad++: leia o começo e dê um título que diga o que é (ex.: `Erro FireDAC VAL_TOTAL_CBS.txt`, `Aliquotas IBS e CBS.txt`). Se for só uma senha ou acesso, vai para `Senhas e acessos` com nome neutro (`Senha (novo 50).txt`); **nunca repita senha no chat**. Texto que é XML ganha extensão `.xml`; consulta SQL ganha `.sql`. Arquivo vazio vai para a lixeira.
- Jogos e anotações pessoais misturados no meio ficam de fora do Suporte N2 (vão para `E:\Documentos de trabalho\Anotacoes pessoais` ou ficam onde estão).

## 6. Como executar

1. Escreva um script Python no scratchpad com um mapa explícito (origem → destino/novo nome) e um modo simulação (padrão) e um modo `exec`. Rode com `python -I` e `sys.stdout.reconfigure(encoding="utf-8")` (nomes com acento quebram a saída em cp1252).
2. Regras do script:
   - Nunca sobrescreva: se o destino existe e o arquivo é **idêntico** (tamanho + md5), a origem vai para a lixeira como duplicada. Se é diferente, ganha ` (2)`.
   - Entre discos diferentes (C: → E:), copie, confira o tamanho e só então apague a origem.
   - Renomear dentro do mesmo disco é `os.rename` (instantâneo).
   - Lixeira só no final e só para o que, conferido de novo, não tem arquivo real.
3. Mostre ao usuário um resumo do plano (tabela "hoje → vai para", lista do que vai para a lixeira, lista do que **não** vai ser mexido e por quê) e pergunte se pode executar.
4. Depois do "pode", rode em `exec`, confira as sobras (pastas que ficaram com arquivos, duplicados encontrados) e resolva.
5. Grave um log em `E:\Suporte N2\_log_organizacao_<AAAA-MM-DD>.txt` com cada `[MOVER]`, `[RENOMEAR]` e `[LIXEIRA]`.
6. Antes de mexer em planilhas ou docs, confira se o Office tem o arquivo aberto (arquivos `.~lock.*#` recentes ou processos `soffice`/`EXCEL`/`WINWORD`). Locks antigos sem processo aberto podem ir para a lixeira.

## 7. Resposta final

Curta: o que foi para a lixeira, o que foi renomeado/juntado e onde ficou, o que ficou de fora de propósito e por quê, e onde está o log. Avise sobre efeitos colaterais conhecidos (ex.: abas do Notepad++ apontando para caminhos antigos). Tudo que foi para a lixeira pode ser restaurado por lá.
