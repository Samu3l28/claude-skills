---
name: virtual-exe
description: Cria e instala uma máquina virtual normal no VirtualBox (Windows, Linux etc.) a partir de uma ISO, analisando o PC para escolher memória, núcleos e disco, e pedindo autorização a cada download. Use quando o usuário disser "virtual.exe", "virtual exe", "cria uma vm", "instala uma vm" ou "quero uma máquina virtual".
---

# virtual.exe — VM no VirtualBox a partir de uma ISO

Objetivo: o usuário só escolhe a ISO (ou o sistema), e o resto é feito por você: análise do PC, criação da VM, instalação automática do sistema e ajustes finais. Mantenha simples, sem Hyper-V nem GPU-P.

Fale em português, de forma direta. **Peça autorização antes de cada download** (dizendo nome, origem e tamanho) e antes de qualquer coisa que reinicie o PC ou mexa em configuração do Windows.

## 1. Analisar a máquina

Rode e resuma para o usuário:

```powershell
Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors,VirtualizationFirmwareEnabled
[math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory/1GB)
(Get-CimInstance Win32_ComputerSystem).HypervisorPresent
Get-PSDrive -PSProvider FileSystem | ForEach-Object { "{0}: {1} GB livres" -f $_.Name, [math]::Round($_.Free/1GB) }
```

- `VirtualizationFirmwareEnabled = False` → pare e explique como ligar a virtualização (SVM/VT-x) na BIOS.
- `HypervisorPresent = True` → avise que o VirtualBox funciona, mas fica um pouco mais lento (modo Hyper-V/tartaruga verde).
- Escolha o disco com mais espaço livre (não use o C se outro disco tiver bem mais espaço) e confirme com o usuário.

## 2. VirtualBox

Procure o `VBoxManage.exe`: `Get-Command VBoxManage`, `C:\Program Files\Oracle\VirtualBox\`, ou o registro (`HKLM:\SOFTWARE\Oracle\VirtualBox` → `InstallDir`). Já existe uma instalação em `G:\VirtualBox` nesta máquina.

Se não estiver instalado, pergunte em qual disco instalar e peça autorização para baixar (~180 MB, Oracle via winget). Para instalar fora do C:
1. `winget download --id Oracle.VirtualBox -e -d <pasta temp>`
2. Extraia com `<instalador>.exe --extract --path <pasta> --silent`.
3. `msiexec /i <...amd64.msi> INSTALLDIR="X:\VirtualBox\" /qn /norestart`, elevado com `Start-Process -Verb RunAs`.

O instalador `.exe` com `--msiparams` falhou nesta máquina; o MSI direto funcionou. Depois, crie `X:\VirtualBox VMs` e rode `VBoxManage setproperty machinefolder "X:\VirtualBox VMs"`.

## 3. A ISO

Pergunte ao usuário:
- Se ele já tem a ISO: procure com `Get-ChildItem <discos> -Recurse -Filter *.iso -Depth 4` e confirme qual.
- Se não tem: pergunte o sistema (Windows 11, Windows 10, Ubuntu, Linux Mint, Debian, Fedora...) e ofereça baixar **só do site oficial**:
  - **Windows 11:** `microsoft.com/pt-br/software-download/windows11`. O link é temporário e gerado pelo site, então use o Claude in Chrome: selecionar edição, Baixar Agora, idioma Português (Brasil), Confirmar, clicar em "64-bits Baixar". O arquivo cai em Downloads com nome tipo `Win11_*.iso` ou `Windows11_Client_*.iso`. Espere terminar e mova para `X:\ISOs`.
  - **Linux:** página de download oficial da distro. Confira o SHA256 publicado pelo site.
- Diga o tamanho antes (Windows ~8 GB, Ubuntu ~6 GB) e só baixe com o "sim" do usuário.

Detecte o sistema da ISO: `VBoxManage unattended detect --iso=<iso>`. Isso mostra o OS TypeId, as edições (índices) e se a instalação automática é suportada.

## 4. Dimensionar a VM (o que compensa)

| PC | RAM da VM | Núcleos da VM | Disco |
|---|---|---|---|
| ≤ 8 GB de RAM | 2–3 GB (Linux leve) / 4 GB (Windows, avisar que fica apertado) | metade dos núcleos | 40–60 GB |
| 16 GB | 4–6 GB | metade | 60–80 GB |
| ≥ 32 GB | 8 GB | 4 (ou metade, o que for menor) | 80 GB |

Regras:
- Nunca passe de metade da RAM nem deixe o PC com menos de 2 núcleos.
- O disco é dinâmico (VDI Standard), então só cresce conforme o uso.
- Apresente a proposta em uma tabela curta e siga se o usuário concordar.

## 5. Criar a VM

```powershell
$v='<VBoxManage>'; $n='<Nome>'; $dir="<pasta VMs>\$n"
& $v createvm --name $n --ostype <TypeId> --register
& $v modifyvm $n --memory <MB> --cpus <N> --vram 128 --graphicscontroller vboxsvga --ioapic on --nic1 nat --audio-driver default --audio-enabled on --clipboard-mode bidirectional --drag-and-drop bidirectional --mouse usbtablet --usb-xhci on
& $v createmedium disk --filename "$dir\$n.vdi" --size <MB> --format VDI --variant Standard
& $v storagectl $n --name SATA --add sata --controller IntelAhci --portcount 3 --bootable on
& $v storageattach $n --storagectl SATA --port 0 --device 0 --type hdd --medium "$dir\$n.vdi"
& $v storageattach $n --storagectl SATA --port 1 --device 0 --type dvddrive --medium emptydrive
```

- **Windows 11:** acrescente `--firmware efi --tpm-type 2.0 --chipset ich9`, depois `modifynvram $n inituefivarstore`, `enrollmssignatures`, `enrollorclpk`. Confira `<TrustedPlatformModule type="v2_0">` no `.vbox`.
- **Linux:** EFI é opcional; BIOS padrão funciona.

## 6. Instalar o sistema automaticamente

1. Pergunte o nome de usuário e a **senha** da conta da VM. **Nunca invente a senha**, o usuário escolhe. Avise que ela fica salva nos arquivos da VM, então não deve repetir a senha de uma conta real. O VirtualBox não aceita senha vazia.
2. Grave a senha num arquivo temporário e use `--password-file`. Apague o arquivo depois.
3. Rode:

```powershell
& $v unattended install $n --iso=<iso> --image-index=<edição; Windows: Pro> --user=<usuario> --full-user-name=<usuario> --password-file=<arquivo> --locale=pt_BR --country=BR --time-zone='E. South America Standard Time' --hostname=<nome>.local --install-additions --start-vm=gui
```

   - Fuso: use o do PC (`(Get-TimeZone).Id`). Para Linux, use o formato IANA (`America/Sao_Paulo`).
4. Se a ISO não suportar instalação automática, ligue a VM com a ISO no DVD e passe ao usuário os passos do instalador.

## 7. Acompanhar

- **Tela:** `VBoxManage controlvm $n screenshotpng <scratchpad>\vmN.png`, depois leia a imagem.
  - Se der `E_FAIL`, a tela da VM apagou. Mande um Shift (`controlvm $n keyboardputscancode 2a aa`) e tente de novo.
- **Esperar:** `Start-Sleep` longo é bloqueado. Use um loop em segundo plano (`run_in_background`) que confira `guestproperty get $n /VirtualBox/GuestInfo/OS/LoggedInUsers` a cada 30 s, por até ~80 min.
  - Se a propriedade não aparecer (Guest Additions ainda não instaladas), confira pela screenshot se já chegou na área de trabalho.
- **Windows:** costuma levar de 30 a 60 minutos e reinicia algumas vezes. Avise o usuário para não fechar a janela da VM.

## 8. Ajustes finais

1. Desligue com `controlvm $n acpipowerbutton`. Pode ser preciso apertar duas vezes, e a primeira às vezes é ignorada.
2. Se a janela travar em **"[Parando]"** e o `VBox.log` já mostrar "End of statistics", a VM já desligou. Encerre os processos `VirtualBoxVM` dela; o estado fica `aborted`, sem dano.
3. Com a VM desligada:
   - Tire a ISO: `storageattach ... --medium emptydrive`.
   - Se o usuário quiser jogos leves: `modifyvm $n --vram 256 --accelerate-3d on`.
4. Ofereça tirar um **snapshot** "limpo" (`VBoxManage snapshot $n take Limpo`). É útil para testar coisas suspeitas e voltar depois.

## 9. Entregar

Resuma em poucas linhas:
- Nome da VM, sistema e edição.
- RAM, núcleos e disco (com a pasta).
- Usuário (não repita a senha se o usuário não pedir).
- Se as Guest Additions estão ativas.
- Como abrir a VM: atalho "Oracle VirtualBox", depois dois cliques na VM.

Avisos que valem dar quando fizer sentido:
- **Segurança:** copiar/colar e arrastar ligados nos dois sentidos são a principal ponte para vírus. Para testes suspeitos, desligue-os e use snapshot.
- **Jogos:** o VirtualBox não usa a placa de vídeo de verdade. Jogos pesados e jogos com anti-cheat não rodam bem ou são bloqueados.
