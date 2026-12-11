# Faz o ONLYOFFICE ligar a página escura (se ela estava ligada) ao abrir um documento com tema personalizado escuro.
# Guarda o original em .\backup-onlyoffice antes de alterar. Rodar como administrador.
$ErrorActionPreference = 'Stop'
$rel    = 'common\main\lib\controller\Themes.js'
$path   = Join-Path 'C:\Program Files\ONLYOFFICE\DesktopEditors\editors\web-apps\apps' $rel
$backup = Join-Path (Join-Path $PSScriptRoot 'backup-onlyoffice') $rel
$log    = Join-Path $PSScriptRoot 'corrigir-pagina-escura.log'
$old = "                check_launched_custom_theme();`n            }"
$new = "                check_launched_custom_theme();`n" +
       "                if ( this.api && this.api.asc_setContentDarkMode && this.isDarkTheme() ) {`n" +
       "                    this.api.asc_setContentDarkMode(this.isContentThemeDark());`n" +
       "                    Common.NotificationCenter.trigger('contenttheme:dark', this.isContentThemeDark());`n" +
       "                }`n            }"
$utf8 = New-Object System.Text.UTF8Encoding($false)
try {
  $text = [System.IO.File]::ReadAllText($path, $utf8)
  $eol = if ($text.Contains("`r`n")) { "`r`n" } else { "`n" }
  $o = $old.Replace("`n", $eol); $n = $new.Replace("`n", $eol)
  if ($text.Contains($n)) { $msg = 'ja corrigido' }
  elseif (-not $text.Contains($o)) { $msg = 'trecho nao encontrado' }
  else {
    New-Item -ItemType Directory -Force -Path (Split-Path $backup) | Out-Null
    if (-not (Test-Path $backup)) { Copy-Item $path $backup }
    [System.IO.File]::WriteAllText($path, $text.Replace($o, $n), $utf8)
    $msg = 'corrigido'
  }
} catch { $msg = "ERRO: $($_.Exception.Message)" }
"$msg`: $rel" | Set-Content -Path $log -Encoding UTF8
