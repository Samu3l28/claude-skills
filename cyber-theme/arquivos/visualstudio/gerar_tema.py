# Gera o tema "Neon Cyberpunk" do Visual Studio a partir do tema Escuro instalado.
import struct, uuid, colorsys, os, sys
from vsdec import parse, dec
VS = r'C:\Program Files\Microsoft Visual Studio\18\Community\Common7\IDE\CommonExtensions'
DARK = '1ded0138-47ce-435e-84ef-9ec1f439b749'
GUID = '6e30c0de-c7b3-4e0e-9a5d-2b9e0b4e7c11'
FILES = [r'Platform\Theme.Dark.pkgdef', r'Platform\Shell.Dark.pkgdef', r'Platform\ShellInternal.Dark.pkgdef',
         r'Platform\EditorOverride.Dark.pkgdef', r'Platform\Decorative.Dark.pkgdef', r'Platform\EditorColors.pkgdef',
         r'Microsoft\VBCSharp\LanguageServices\VisualStudio2019.pkgdef']

def rgba(h): return bytes.fromhex(h if len(h) == 8 else h + 'ff')

def recolor(b):
    r, g, bl, a = b[0] / 255, b[1] / 255, b[2] / 255, b[3]
    h, l, s = colorsys.rgb_to_hls(r, g, bl)
    hd = h * 360
    if s < 0.12 or max(r, g, bl) - min(r, g, bl) < 0.06:      # cinzas
        if l < 0.5:  h2, s2, l2 = 258 / 360, 0.48, l * 0.72      # fundos -> violeta profundo
        else:        h2, s2, l2 = 255 / 360, 0.55, min(1, l * 1.0)  # textos -> lavanda clara
    elif 185 <= hd <= 250:                                       # azuis -> roxo neon
        h2, s2, l2 = 280 / 360, min(1, s * 1.15 + 0.1), l
    elif 160 <= hd < 185:                                        # ciano/turquesa -> ciano neon
        h2, s2, l2 = 188 / 360, min(1, s + 0.2), l
    else:
        h2, s2, l2 = h, min(1, s * 1.15), l
    r, g, bl = colorsys.hls_to_rgb(h2, l2, s2)
    return bytes([round(r * 255), round(g * 255), round(bl * 255), a])

# cores fixas: (nome) -> (fundo, texto); None = deixa como estiver
K = 'ff4fd8'; C = '22e6ff'; P = 'b04dff'; G = '3dffa8'; Y = 'f5ee5a'; O = 'ff9a3d'; T = 'efeaff'; M = '6a5f9e'
OV = {
 'ShellInternal': {'EnvironmentBackground': ('0a0716', None), 'EnvironmentBody': ('0a0716', None), 'EnvironmentBorder': (P, None),
   'EnvironmentHeader': ('110c22', None), 'EnvironmentHeaderInactive': ('0e0a1c', None), 'EnvironmentIndicator': (C + '60', None),
   'EnvironmentLayeredBackground': ('0000004d', None), 'EnvironmentLogo': (P, None), 'EnvironmentTab': ('17112e', None),
   'EnvironmentTabInactive': ('110c22', None)},
 'Shell': {'AccentFillDefault': (C, None), 'AccentFillSecondary': (C + 'e5', None), 'AccentFillTertiary': (C + 'cc', None),
   'SolidBackgroundFillTertiary': ('110c22', None), 'SolidBackgroundFillQuaternary': ('17112e', None),
   'SurfaceBackgroundFillDefault': ('17112e', None), 'TextFillSecondary': ('efeaffcc', None)},
 'Text Editor Text Manager Items': {'Plain Text': ('0d0a1c', T), 'Selected Text': ('5a2a8a', None), 'Inactive Selected Text': ('3a2260', None),
   'Indicator Margin': ('0d0a1c', None), 'Visible Whitespace': (None, '2e2650')},
 'EDITOR': {'Keyword': (None, K), 'keyword - control': (None, K), 'Comment': (None, M), 'String': (None, G), 'string - verbatim': (None, G),
   'Number': (None, O), 'Literal': (None, O), 'Identifier': (None, T), 'local name': (None, T), 'Operator': (None, 'cf94ff'),
   'operator - overloaded': (None, 'cf94ff'), 'punctuation': (None, 'c9bff0'), 'Preprocessor Keyword': (None, O), 'preprocessor text': (None, 'ffc28a'),
   'Type': (None, Y), 'class name': (None, Y), 'struct name': (None, Y), 'enum name': (None, Y), 'interface name': (None, 'fff59a'),
   'delegate name': (None, Y), 'module name': (None, Y), 'type parameter name': (None, Y), 'User Types': (None, Y),
   'User Types(Value types)': (None, Y), 'User Types(Interfaces)': (None, 'fff59a'), 'User Types(Delegates)': (None, Y),
   'User Types(Enums)': (None, Y), 'User Types(Type parameters)': (None, Y), 'Method': (None, C), 'method name': (None, C),
   'extension method name': (None, C), 'parameter name': (None, 'ffb3f0'), 'Line Number': (None, '4a3f7a'), 'Selected Line Number': (None, C),
   'brace pair level one': (None, C), 'brace pair level two': (None, K), 'brace pair level three': (None, Y),
   'Selected Text': ('5a2a8a', None), 'Inactive Selected Text': ('3a2260', None),
   'XML Name': (None, K), 'XAML Name': (None, K), 'XML Attribute': (None, Y), 'XAML Attribute': (None, Y),
   'XML Attribute Value': (None, G), 'XAML Attribute Value': (None, G), 'XML Comment': (None, M), 'XAML Comment': (None, M),
   'Markup Node': (None, K), 'Markup Attribute': (None, Y), 'Markup Attribute Value': (None, G),
   'XML Delimiter': (None, 'c9bff0'), 'XAML Delimiter': (None, 'c9bff0'), 'xml doc comment - comment': (None, M), 'xml doc comment - text': (None, M)},
}
EDITOR_CATS = {'Text Editor MEF Items', 'Text Editor Language Service Items', 'Roslyn Text Editor MEF Items'}

def encode(cats):
    body = b''
    for g, cols in cats:
        body += uuid.UUID(g).bytes_le + struct.pack('<I', len(cols))
        for name, bt, bg, ft, fg in cols:
            n = name.encode()
            body += struct.pack('<I', len(n)) + n + bytes([bt]) + (bg if bt else b'') + bytes([ft]) + (fg if ft else b'')
    data = struct.pack('<II', 11, len(cats)) + body
    return struct.pack('<I', len(data) + 4) + data

sections = {}
for f in FILES:
    for key, b in parse(os.path.join(VS, f)):
        if DARK not in key.lower(): continue
        catname = key.split(chr(92))[-1]
        cats = []
        for g, cols in dec(b):
            new = []
            for name, bt, bg, ft, fg in cols:
                bgb = bytes.fromhex(bg) if bg else None; fgb = bytes.fromhex(fg) if fg else None
                if bt == 1: bgb = recolor(bgb)
                if ft == 1: fgb = recolor(fgb)
                ov = OV.get(catname, {}).get(name) or (OV['EDITOR'].get(name) if catname in EDITOR_CATS else None)
                if ov:
                    if ov[0]: bt, bgb = 1, rgba(ov[0])
                    if ov[1]: ft, fgb = 1, rgba(ov[1])
                new.append((name, bt, bgb, ft, fgb))
            cats.append((str(g), new))
        sections[catname] = cats          # o último ganha, como no Visual Studio

def hexdump(b):
    return '"Data"=hex:' + ','.join('%02x' % x for x in b)

lines = ['[$RootKey$\\Themes\\{%s}]' % GUID, '@="Neon Cyberpunk"', '"Name"="Neon Cyberpunk"', '"FallbackId"="{%s}"' % DARK, '']
for catname, cats in sections.items():
    lines += ['[$RootKey$\\Themes\\{%s}\\%s]' % (GUID, catname), hexdump(encode(cats)), '']
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'pacote', 'NeonCyberpunk.pkgdef')
os.makedirs(os.path.dirname(out), exist_ok=True)
open(out, 'w', encoding='utf-8').write('\r\n'.join(lines))
print(len(sections), 'categorias,', sum(len(c) for cs in sections.values() for _, c in cs), 'cores ->', out)
