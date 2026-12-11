# Gera o tema a partir do tema Escuro instalado e monta o NeonCyberpunk.vsix do Visual Studio.
# Precisa usar System.IO.Packaging (zip comum é recusado pelo VSIXInstaller).
# Uso: powershell -ExecutionPolicy Bypass -File criar-vsix.ps1   e depois abrir o .vsix (VSIXInstaller) com o VS fechado.
$ErrorActionPreference = 'Stop'
$dir = $PSScriptRoot
python (Join-Path $dir 'gerar_tema.py')
Add-Type -AssemblyName WindowsBase
$out = Join-Path $dir 'NeonCyberpunk.vsix'
if (Test-Path $out) { Remove-Item $out }
$pkg = [System.IO.Packaging.Package]::Open($out, [System.IO.FileMode]::Create)
$parts = @(@('/extension.vsixmanifest', 'text/xml', (Join-Path $dir 'extension.vsixmanifest')),
           @('/NeonCyberpunk.pkgdef', 'text/plain', (Join-Path $dir 'pacote\NeonCyberpunk.pkgdef')))
foreach ($f in $parts) {
  $p = $pkg.CreatePart((New-Object Uri($f[0], [UriKind]::Relative)), $f[1], [System.IO.Packaging.CompressionOption]::Normal)
  $b = [System.IO.File]::ReadAllBytes($f[2]); $s = $p.GetStream(); $s.Write($b, 0, $b.Length); $s.Close()
}
$pkg.Close()
"Criado: $out"
