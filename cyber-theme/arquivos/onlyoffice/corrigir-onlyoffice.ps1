# Corrige a leitura de temas personalizados nos editores do ONLYOFFICE 10 (procura o tema numa lista).
# Guarda os originais em .\backup-onlyoffice antes de alterar. Rodar como administrador.
$ErrorActionPreference = 'Stop'
$base   = 'C:\Program Files\ONLYOFFICE\DesktopEditors\editors\web-apps\apps'
$backup = Join-Path $PSScriptRoot 'backup-onlyoffice'
$log    = Join-Path $PSScriptRoot 'corrigir-onlyoffice.log'
$files  = @(
  'documenteditor\main\index.html',
  'pdfeditor\main\index.html',
  'presentationeditor\main\index.html',
  'spreadsheeteditor\main\index.html',
  'spreadsheeteditor\main\index_internal.html',
  'visioeditor\main\index.html'
)
$old = 'if(map_themes&&map_themes[theme.id]){window.uitheme.colors=map_themes[theme.id].colors}'
$new = 'var _lt=map_themes&&(Array.isArray(map_themes)?map_themes.find(function(t){return t&&t.id==theme.id}):map_themes[theme.id]);if(_lt){window.uitheme.colors=_lt.colors}'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$out = @()
try {
  foreach ($rel in $files) {
    $path = Join-Path $base $rel
    $text = [System.IO.File]::ReadAllText($path, $utf8)
    if ($text.Contains($new)) { $out += "ja corrigido: $rel"; continue }
    if (-not $text.Contains($old)) { $out += "trecho nao encontrado: $rel"; continue }
    $dest = Join-Path $backup $rel
    New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
    if (-not (Test-Path $dest)) { Copy-Item $path $dest }
    [System.IO.File]::WriteAllText($path, $text.Replace($old, $new), $utf8)
    $out += "corrigido: $rel"
  }
} catch { $out += "ERRO: $($_.Exception.Message)" }
$out | Set-Content -Path $log -Encoding UTF8
