import sqlite3,json,sys
c=sqlite3.connect(sys.argv[1])
U={'ysec':1e-24,'zsec':1e-21,'asec':1e-18,'psec':1e-12,'nsec':1e-9,'usec':1e-6,'msec':1e-3,'sec':1,'minute':60,'hour':3600,'day':86400,'year':3.15576e7,'kyear':3.15576e10,'Myear':3.15576e13,'Gyear':3.15576e16,'Tyear':3.15576e19,'Pyear':3.15576e22,'Eyear':3.15576e25,'Zyear':3.15576e28,'Yyear':3.15576e31}
out={}; n=0; skip=0
for Z,A,rad,hl,u,ab in c.execute('select atomic_number,mass_number,is_radioactive,half_life,half_life_unit,abundance from isotopes order by 1,2'):
    N=A-Z
    if rad==0 and ab is not None: k=0; t=None
    elif hl is not None and u in U:
        t=hl*U[u]
        k=1 if t>=3.15576e7 else 2 if t>=86400 else 3 if t>=60 else 4 if t>=1 else 5
    else: skip+=1; continue
    out.setdefault(Z,{})[N]=(k,t); n+=1
print(n,'skip',skip, 'estables',sum(1 for z in out for N in out[z] if out[z][N][0]==0), file=sys.stderr)
# compacto: por Z, N minimo y cadena de clases ('.' = sin dato)
fil=[]
for Z in range(1,119):
    d=out.get(Z,{})
    if not d: fil.append([0,'']); continue
    a,b=min(d),max(d); fil.append([a,''.join(str(d[N][0]) if N in d else '.' for N in range(a,b+1))])
# semividas exactas para Z<=8 (ampliacion) y para isotopos naturales notables
vid={}
for Z in range(1,119):
    for N,(k,t) in out.get(Z,{}).items():
        if k>0 and (Z<=8 or t>3.15576e7*1e3 or Z in (6,19,92,90,43,61,94,95,88,86,84,27,55,53,38)) : vid[f'{Z}-{N}']=float('%.4g'%t)
print('const ISOTOPOS = '+json.dumps(fil,separators=(',',':'))+';')
print('const SEMIVIDA = '+json.dumps(vid,separators=(',',':'))+';')
