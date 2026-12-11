import re,struct,uuid,sys
def parse(path):
    t=open(path,encoding='utf-8-sig').read()
    out=[]
    for m in re.finditer(r'\[([^\]]+)\]\s*\n"Data"=hex:([0-9a-fA-F,\\\s]+)',t):
        b=bytes(int(x,16) for x in re.sub(r'[\\\s]','',m.group(2)).split(',') if x)
        out.append((m.group(1),b))
    return out
def dec(b):
    L,ver,nc=struct.unpack_from('<III',b,0); p=12; cats=[]
    for _ in range(nc):
        g=uuid.UUID(bytes_le=b[p:p+16]); p+=16; n,=struct.unpack_from('<I',b,p); p+=4; cols=[]
        for _ in range(n):
            ln,=struct.unpack_from('<I',b,p); p+=4; name=b[p:p+ln].decode(); p+=ln
            bt=b[p]; p+=1; bg=None
            if bt: bg=b[p:p+4].hex(); p+=4
            ft=b[p]; p+=1; fg=None
            if ft: fg=b[p:p+4].hex(); p+=4
            cols.append((name,bt,bg,ft,fg))
        cats.append((g,cols))
    return cats
if __name__=='__main__':
    for key,b in parse(sys.argv[1]):
        for g,cols in dec(b):
            print(key.split(chr(92))[-1],g,len(cols))
            for c in cols: print('   ',c)
