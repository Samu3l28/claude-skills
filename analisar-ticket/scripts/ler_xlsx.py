"""Le um .xlsx sem depender de openpyxl e grava cada aba como texto.

Uso: python -I ler_xlsx.py <arquivo.xlsx> <saida.txt>
Formato da saida: "## <nome da aba>" e, por linha, "A1=valor | B1=valor | ...".
Datas do Excel saem como numero serial (ex.: 46419 = 01/02/2027).
"""
import re, sys, zipfile, xml.etree.ElementTree as ET

NS = {'m': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
REL = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id'


def main(src, dst):
    z = zipfile.ZipFile(src)
    ss = []
    if 'xl/sharedStrings.xml' in z.namelist():
        for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall('m:si', NS):
            ss.append(''.join(t.text or '' for t in si.iter('{%s}t' % NS['m'])))
    rels = {}
    if 'xl/_rels/workbook.xml.rels' in z.namelist():
        for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels')):
            rels[r.get('Id')] = 'xl/' + r.get('Target').lstrip('/').replace('xl/', '')
    wb = ET.fromstring(z.read('xl/workbook.xml'))
    with open(dst, 'w', encoding='utf-8') as out:
        for sh in wb.find('m:sheets', NS):
            path = rels.get(sh.get(REL))
            if not path or path not in z.namelist():
                continue
            out.write('## %s\n' % sh.get('name'))
            for row in ET.fromstring(z.read(path)).iter('{%s}row' % NS['m']):
                vals = []
                for c in row.findall('m:c', NS):
                    v, t = c.find('m:v', NS), c.get('t')
                    if t == 's' and v is not None:
                        val = ss[int(v.text)]
                    elif t == 'inlineStr':
                        val = ''.join(x.text or '' for x in c.iter('{%s}t' % NS['m']))
                    else:
                        val = v.text if v is not None else ''
                    vals.append('%s=%s' % (c.get('r'), val))
                out.write(' | '.join(vals) + '\n')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])