<#
Converte um CSV (separado por ;) em .xlsx formatado, usando o Excel instalado.
Cabeçalho em negrito, filtro, primeira linha congelada, colunas ajustadas e uma aba "Leia-me" opcional.

Uso:
  powershell -File csv_para_xlsx.ps1 -Csv entrada.csv -Xlsx saida.xlsx [-Aba "Dados"] [-LeiaMe "linha 1","linha 2"] [-ColunasTexto "D","E"]

-ColunasTexto: colunas que devem ficar como texto (NCM, CEST, códigos com zero à esquerda).
#>
param(
  [Parameter(Mandatory)][string]$Csv,
  [Parameter(Mandatory)][string]$Xlsx,
  [string]$Aba = 'Dados',
  [string[]]$LeiaMe = @(),
  [string[]]$ColunasTexto = @()
)
$rows = Import-Csv $Csv -Delimiter ';' -Encoding UTF8
$cols = $rows[0].PSObject.Properties.Name
$data = New-Object 'object[,]' ($rows.Count + 1), $cols.Count
for ($j = 0; $j -lt $cols.Count; $j++) { $data[0, $j] = $cols[$j] }
for ($i = 0; $i -lt $rows.Count; $i++) {
  for ($j = 0; $j -lt $cols.Count; $j++) { $data[($i + 1), $j] = $rows[$i].($cols[$j]) }
}
$xl = New-Object -ComObject Excel.Application
$xl.Visible = $false; $xl.DisplayAlerts = $false
try {
  $wb = $xl.Workbooks.Add(); $ws = $wb.Worksheets.Item(1); $ws.Name = $Aba
  foreach ($c in $ColunasTexto) { $ws.Range("${c}:${c}").NumberFormat = '@' }
  $last = $ws.Cells($rows.Count + 1, $cols.Count)
  $ws.Range($ws.Cells(1, 1), $last).Value2 = $data
  $hdr = $ws.Range($ws.Cells(1, 1), $ws.Cells(1, $cols.Count))
  $hdr.Font.Bold = $true; $hdr.Interior.Color = 0xE6D8C4
  $ws.Range($ws.Cells(1, 1), $last).AutoFilter() | Out-Null
  $ws.Columns.AutoFit() | Out-Null
  foreach ($col in $ws.UsedRange.Columns) { if ($col.ColumnWidth -gt 60) { $col.ColumnWidth = 60 } }
  $ws.Activate(); $xl.ActiveWindow.SplitRow = 1; $xl.ActiveWindow.FreezePanes = $true
  if ($LeiaMe.Count) {
    $ws2 = $wb.Worksheets.Add([Type]::Missing, $ws); $ws2.Name = 'Leia-me'
    for ($i = 0; $i -lt $LeiaMe.Count; $i++) { $ws2.Cells.Item($i + 1, 1).Value2 = $LeiaMe[$i] }
    $ws2.Cells.Item(1, 1).Font.Bold = $true
  }
  $ws.Activate()
  $wb.SaveAs([IO.Path]::GetFullPath($Xlsx), 51); $wb.Close($false)
} finally {
  $xl.Quit(); [Runtime.InteropServices.Marshal]::ReleaseComObject($xl) | Out-Null
}
"Gerado: $Xlsx ($($rows.Count) linhas)"