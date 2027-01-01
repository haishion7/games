"""Independent answer oracles. No use of the generator's answer or explanation."""
import re, json
from fractions import Fraction
from decimal import Decimal, ROUND_HALF_UP
from datetime import date
from primary import build, ROOT

def rounded(value,place):
    return int(Decimal(value).quantize(Decimal(place),rounding=ROUND_HALF_UP))

def solve(code,a,b,c):
    if code in (501,601,803):
        if c:return rounded(a,'1E2')*rounded(b,'1E1')
        return sum([a]*b)
    if code in (502,603,701):
        if code==502 and c:return rounded(Decimal(a*b)/1000,'1')
        return int(str(a)+str(b).zfill(3))
    if code==503:return a+b+a+b
    if code==504:return 2*(2*a+1)-2*(a+2)
    if code in (505,702):return next(k for k in range(1,1000) if k*b==a)
    if code in (506,707):return sum([b]*a)-c
    if code==507:return len(range(0,a*b+1,b))
    if code==508:return [('Translation','平移'),('Rotation','旋转'),('Line symmetry','轴对称')][a]
    if code==509:return Fraction(b,a)
    if code==510:return ['<','=','>'][1+(b/a>c/a)-(b/a<c/a)]
    if code in (511,609):return sum([c]*b)
    if code==602:return a*b+a*c
    if code in (604,605):return sum([c]*b)+a
    if code==606:return f'({a}+{b})×({c}+{4-c})'
    if code==607:return (date(2024,5,b)-date(2024,4,a)).days+1
    if code in (608,613,812):return a*b+c*b
    if code==610:return Fraction(a,10)
    if code in (611,612,706,711):return len(range(b,a))
    if code==703:return (list(range(1,a+1))*55)[b-1]
    if code==704:
        return len({[(x,y),(0,y),(x,0)][c] for x in range(a) for y in range(b)})
    if code==705:return (2*a)//2
    if code==708:return [('Red','红色'),('Same chance','一样可能'),('Blue','蓝色')][0 if a>b else 2 if a<b else 1]
    if code==709:return 3*a+6*b+6*c
    if code==710:return {0:('Parallel','平行'),45:('Intersect at 45°','相交成45°'),90:('Perpendicular','垂直')}[a]
    if code==712:return a*c+b*c
    if code==801:
        p=complex(a,b);pivot=6j
        t=[p+2,pivot+(p-pivot)*1j,12-p.conjugate()][c]
        return f'({int(t.real)},{int(t.imag)})'
    if code==802:return rounded(a*10000+b,'1E4')
    if code==804:return int(str(a)*3)
    if code==805:return Fraction(a*100,100)*10**8//1000
    if code==806:return next(x for x in range(a+1) if x-(a-x)==b)
    if code==807:return a*b+a*c
    if code==808:return [('Equilateral triangle','等边三角形'),('Parallelogram','平行四边形'),('Trapezoid','梯形')][a]
    if code==809:return 180*a-360
    if code==810:return f'({a},{b})'
    if code==811:return int(f'{a}{b}{c}'[2:4])
    raise ValueError(code)

def check(chapters):
    count=0
    for sid,ch in chapters.items():
        if sid[1] not in '34':continue
        for row in ch['rows']+[ch['example']]:
            _,code,a,b,c=row['model']
            assert code==(int(sid[1])*2-2+int(sid[3]))*100+int(sid[-2:])
            expected=solve(code,a,b,c)
            if code==606:
                assert (a+b)*(c+4-c)==24 and a+b+c+4-c!=24 and (a+b)*c+4-c!=24
            for j,lang in enumerate(('en','zh-CN')):
                labels=[x[lang] for x in row['labels']]
                if isinstance(expected,(int,Fraction)):labels=list(map(Fraction,labels))
                assert len(set(labels))==3
                assert labels[int(row['answer'])]==(expected[j] if isinstance(expected,tuple) else expected),row
                assert row['explanation'][lang].endswith(row['labels'][int(row['answer'])][lang])
            for field in [row['prompt'],row['hint'],row['explanation'],*row['labels']]:
                tokens=r'\d+(?:\.\d+)?|[÷×+−]|\b(?:kg|cm|mL|km)\b'
                assert re.findall(tokens,field['en'])==re.findall(tokens,field['zh-CN']),field
            count+=1
    assert count==48*65
    print('PASS',count,'examples and tasks, both locales, 48 independent checks')

if __name__=='__main__':
    check(json.loads((ROOT/'primary.json').read_text()))
    for seed in (0,42,123):check(build(seed))
