"""Audit the whole manifest and check final four books independently."""
from fractions import Fraction as F
import json,re
from primary import ROOT,SOURCE,LEGACY,build

def expected(k,a,b,c,m):
    if k==901:return -a+b
    if k==902:return F(a*c,2)+F(b*c,2)
    if k==903:return (a*b+5)//10-c
    if k==904:return '<=>'[1+(a>b)-(a<b)]
    if k==905:return F(a+(-b if m else b),100)
    if k==906:return F(a*c,1000)/(F(c,10) if m else 1)
    if k==907:return F(5000-a*c,100)
    if k==908:return a+c
    if k==909:return a*a//4
    if k==910:return f'{a}x + {b}'
    if k==911:return sum(a-1 for _ in range(b-1))
    if k==912:return sum([F(a,100)]*c)
    if k in (1001,1209):return next(x for x in range(20) if x*b+c==a*b+c)
    if k==1002:return a+b+c-a
    if k==1003:return (a+b)*2-a
    if k==1004:
        if m:return next(x for x in range(a,a*b+1,a) if x%b==0)
        return max(x for x in range(1,a+1) if not (a%x or b%x))
    if k==1005:return [('Even','偶数'),('Odd','奇数')][(a%2 and b%2) if m else (a%2!=b%2)]
    if k==1006 and m:return '<=>'[1+(F(a,b)>F(1,c))-(F(a,b)<F(1,c))]
    if k in (1006,1007):return F(a*c,b*c)
    if k==1008:return F(a*(b+c)+(-b if m else b),b*(b+c))
    if k==1009:return F(314*a*(a if m else 2),100)
    if k==1010:return 2*F(a*b,2)
    if k==1011:return F(c*b-a,b)
    if k==1101:return sum([a*b,b*c,c*a]*2) if m else sum([a*b]*c)
    if k==1102:return sum(sum(v in (0,a-1) for v in (x,y,z))==2 for x in range(a) for y in range(a) for z in range(a))
    if k==1103:return F(a,b)*(b*c)
    if k==1104:return F(a,b)/F(1,c)
    if k==1105:
        u,v=F(a,b),F(a+c,b+1)
        return '<=>'[1+(u>v)-(u<v)]
    if k==1106:return F(a*(b+c),b+c)
    if k==1107:return F(b*c-a,b*c)
    if k in (1108,1201):return F(10*a,100)*10*b
    if k==1109:return F(a*b,10*b)*100
    if k==1110:return 100-F(10-a,10)*100
    if k==1202:return F(314*a*a*b,300 if m else 100)
    if k==1203:return F(a,a+b)*c*(a+b)
    if k==1204:return F(a*100*b,100)
    if k==1205:return F(a*b*a*c,b*c)
    if k==1206:return 'ABC'[c%3]
    if k==1207:return [('Direct','正比例'),('Inverse','反比例')][m]
    if k==1208:return F(b,c)*a*c
    if k==1210:return abs(a+c-a)*b
    if k==1211:return 1-F(10*a,100)
    if k==1212:return min(10*(p*c+s*b) for p in (0,1) for s in range(a+1) if p*b+s>=a)
    if k==1213:return '1:'+str(min(x for x in (200,400,800) if F(a*100,x)<=10))
    raise ValueError(k)

def audit(d):
    assert list(d)==[s['id'] for s in SOURCE['skills']] and len(d)==137
    count=multi=0
    for s in SOURCE['skills']:
        sid=s['id'];ch=d[sid]
        assert (ch['book'],ch['page'],ch['pdf'],ch['prerequisites'],ch['title'],ch['skill'])==(s['book'],s['printedStart'],s['pdfStart'],s['prerequisites'],s['title'],s['skill'])
        assert all(x in d for x in ch['prerequisites'])
        rows=LEGACY.get(sid) or ch['rows']
        assert len(rows)==64
        for q in rows:
            assert all(q[f][lang].strip() for f in ('prompt','hint','explanation') for lang in ('en','zh-CN'))
        if sid[1] not in '56':continue
        for q in rows+[ch['example']]:
            _,k,a,b,c,m=q['model']
            assert k==100*(2*int(sid[1])-2+int(sid[3]))+int(sid[-2:])
            ans=expected(k,a,b,c,m)
            for j,lang in enumerate(('en','zh-CN')):
                options=[v[lang] for v in q['labels']]
                if isinstance(ans,(int,F)):options=list(map(F,options))
                valid=[str(i) for i,v in enumerate(options) if v==(ans[j] if isinstance(ans,tuple) else ans)]
                assert valid==q.get('accepted',[q['answer']]) and q['answer'] in valid and len(valid)<3,q
            for field in [q['prompt'],q['hint'],q['explanation'],*q['labels']]:
                tokens=r'\d+(?:\.\d+)?|[÷×+−%¥]|cm[²³]?|(?<![a-z])m²'
                assert re.findall(tokens,field['en'])==re.findall(tokens,field['zh-CN']),field
            count+=1
            multi+=len(valid)>1
    assert count==2990 and multi==17
    print('PASS 137 mappings, 2990 independent checks, 17 equivalent-answer cases')
if __name__=='__main__':
    audit(json.loads((ROOT/'primary.json').read_text()))
    for seed in (0,42,123):audit(build(seed))
