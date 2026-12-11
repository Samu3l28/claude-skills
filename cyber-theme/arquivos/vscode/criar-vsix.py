# Monta o neon-cyberpunk.vsix sem baixar nada (o vsix é um zip com manifesto).
# Uso: python criar-vsix.py   e depois: code --install-extension neon-cyberpunk.vsix --force
import zipfile, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
man = '''<?xml version="1.0" encoding="utf-8"?>
<PackageManifest Version="2.0.0" xmlns="http://schemas.microsoft.com/developer/vsx-schema/2011">
 <Metadata>
  <Identity Language="en-US" Id="neon-cyberpunk" Version="1.0.0" Publisher="samuel-local"/>
  <DisplayName>Neon Cyberpunk</DisplayName>
  <Description xml:space="preserve">Tema escuro futurista roxo e ciano.</Description>
  <Categories>Themes</Categories>
  <Properties>
   <Property Id="Microsoft.VisualStudio.Code.Engine" Value="^1.60.0"/>
   <Property Id="Microsoft.VisualStudio.Code.ExtensionKind" Value="ui,workspace"/>
  </Properties>
 </Metadata>
 <Installation><InstallationTarget Id="Microsoft.VisualStudio.Code"/></Installation>
 <Dependencies/>
 <Assets><Asset Type="Microsoft.VisualStudio.Code.Manifest" Path="extension/package.json" Addressable="true"/></Assets>
</PackageManifest>'''
ct = '<?xml version="1.0" encoding="utf-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension=".json" ContentType="application/json"/><Default Extension=".vsixmanifest" ContentType="text/xml"/><Default Extension=".md" ContentType="text/markdown"/><Default Extension=".txt" ContentType="text/plain"/></Types>'
with zipfile.ZipFile('neon-cyberpunk.vsix', 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('extension.vsixmanifest', man); z.writestr('[Content_Types].xml', ct)
    for f in ['package.json', 'README.md', 'LICENSE', 'themes/neon-cyberpunk-color-theme.json']:
        z.write(f, 'extension/' + f)
print('neon-cyberpunk.vsix criado')
