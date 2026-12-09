---
name: android-emulator-setup
description: Instala e configura um celular Android virtual (emulador do Android Studio) no Windows, passo a passo, criando o AVD "Celular_Virtual" (Pixel 7, Android 35, Google Play) com atalho na área de trabalho. Use quando o usuário pedir para configurar, instalar ou recriar o emulador/celular virtual Android.
---

# Celular Android virtual no Windows

Execute em PowerShell, uma etapa por vez, verificando o resultado antes de seguir. Responda em português.

## Regras
- Antes de baixar algo grande, aceitar licenças ou mexer em configuração do sistema (PATH, JAVA_HOME, features do Windows), pergunte (AskUserQuestion). Alterar só variáveis de **usuário**, nunca de sistema.
- Se um passo falhar: mostre o erro, explique a causa provável e tente corrigir antes de seguir.
- Nunca digite senhas da conta Google; o usuário faz o login na janela do emulador.

## 1. Verificação inicial (não altera nada)
Descubra o que já existe **antes** de instalar; o SDK costuma estar fora do padrão (ex.: `D:\Android\Sdk`).
- Variáveis `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `ANDROID_AVD_HOME`; pastas `%LOCALAPPDATA%\Android\Sdk` e `C:\Program Files\Android\Android Studio` (e o mesmo em outros drives).
- Conteúdo do SDK: `platform-tools`, `emulator`, `cmdline-tools\latest`, `platforms\android-35`, `system-images\android-35\google_apis_playstore\x86_64`. Confirme com `sdkmanager --list_installed`.
- Virtualização: `Get-CimInstance Win32_Processor` (`VirtualizationFirmwareEnabled`) e `emulator -accel-check` (deve dizer WHPX/AEHD usável). Se estiver desativada, explique como ativar Intel VT-x / AMD-V (SVM) na BIOS e **pare até o usuário confirmar**.
- RAM (mín. 8 GB no PC) e disco livre (mín. ~15 GB) no drive do SDK/AVD.
- `Get-WindowsOptionalFeature` exige admin; não dependa dele, o `-accel-check` basta.

## 2. Instalação (só o que faltar)
- Android Studio: `winget install Google.AndroidStudio` (ou só Command-line Tools, se o usuário preferir algo leve). Pergunte antes de baixar.
- Pacotes via `sdkmanager`: `platform-tools`, `emulator`, `"platforms;android-35"`, `"system-images;android-35;google_apis_playstore;x86_64"`.
- Licenças (`sdkmanager --licenses`) só depois de avisar. Se a pasta `licenses` já existe, normalmente não é preciso.
- `avdmanager`/`sdkmanager` exigem Java. Sem `java` no PATH, use o JDK embutido do Android Studio: `<AndroidStudio>\jbr`. Com a aprovação do usuário, defina `JAVA_HOME` (usuário) e adicione `<SDK>\emulator` ao PATH do usuário (sem duplicar). Defina as mesmas variáveis na sessão atual.

## 3. Criar o AVD
```powershell
"no" | avdmanager create avd -n Celular_Virtual -k "system-images;android-35;google_apis_playstore;x86_64" -d pixel_7
```
Confira o `ANDROID_AVD_HOME` (o AVD fica lá). Faça backup do `config.ini` (`.bak`) e ajuste/insira estas chaves (sem BOM, UTF-8):
- `hw.ramSize=4096`
- `disk.dataPartition.size=8G`
- `hw.keyboard=yes`
- `hw.gpu.enabled=yes` e `hw.gpu.mode=auto`
- `PlayStore.enabled=yes` — o avdmanager pode gerar `no`, o que quebra a Play Store; sempre verifique.

Valide com `emulator -list-avds`. Não mexa em AVDs já existentes.

## 4. Ligar e testar
- Inicie desacoplado: `Start-Process emulator.exe -ArgumentList '-avd','Celular_Virtual'` com `ANDROID_AVD_HOME`/`ANDROID_HOME` definidos, redirecionando o log para a pasta temporária.
- Aguarde com laço: `adb shell getprop sys.boot_completed` = `1` (até ~4 min no primeiro boot).
- `adb devices` deve mostrar `emulator-5554  device`.
- Tire um print (`adb exec-out screencap -p` para um arquivo e leia a imagem) para confirmar a tela inicial e avise o usuário.

## 5. Facilidades
Crie `Celular Virtual.bat` na área de trabalho real (`[Environment]::GetFolderPath('Desktop')`; com OneDrive pode ser `...\OneDrive\Área de Trabalho`), em ASCII:
```bat
@echo off
set ANDROID_HOME=<SDK>
set ANDROID_SDK_ROOT=<SDK>
set ANDROID_AVD_HOME=<AVD_HOME>
start "" "<SDK>\emulator\emulator.exe" -avd Celular_Virtual
```
Explique em poucas linhas:
- **Conta Google:** Play Store ou Configurações > Contas; o usuário digita a senha.
- **APK:** `adb install arquivo.apk` ou arrastar para a janela.
- **Print:** ícone da câmera na barra lateral ou `adb exec-out screencap -p > print.png`.
- **Girar:** botões de rotação ou `Ctrl+Seta Esquerda/Direita`.
- **Desligar:** botão de energia > Desligar, `adb emu kill` ou fechar a janela (salva o estado).

## Resumo final
Entregue: o que foi instalado/já existia, onde ficou (SDK, AVD, atalho), variáveis alteradas, ajustes no `config.ini` e como abrir o celular virtual de novo.
