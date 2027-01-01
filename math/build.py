"""Build the pilot bank, model exercises, shared fixtures and trusted worker."""
import argparse, json, random, re
from fractions import Fraction
from pathlib import Path
from models import RULES, solve
from generate import generate, normalize, bi, schema, Draft202012Validator

ROOT=Path(__file__).parent
# Each template shares the same variables and requested measurement across locales.
REGISTRY={
'line':('Start at {a}. Hop {b} steps right. Where do you land?', '从{a}出发，向右跳{b}格，落在哪个数上？','Count jumps, not marks.','数跳过的格数。','{a} + {b}',lambda a,b:a),
'array':('{a} rows of {b} gems. How many gems?', '{a}行，每行{b}颗，一共几颗？','Add equal rows.','把相同的每行数量相加。','{a} × {b}',lambda a,b:a+b),
'place':('{a} tens and {b} ones make what number?', '{a}个十和{b}个一组成几？','Each rod is ten.','每根长条有十格。','{a} × 10 + {b}',lambda a,b:a+b),
'clock':('The short hand is at or past {a}. The long hand moved {b} big steps from the top. How many minutes past the hour?', '现在是{a}点多或整点，分针从顶端走了{b}大格，过了整点几分钟？','Each big step is five minutes.','一大格是五分钟。','{b} × 5',lambda a,b:b),
'ruler':('From {a} cm to {b} cm. How long in cm?', '从{a}厘米到{b}厘米，长几厘米？','Subtract the start mark.','用终点刻度减去起点刻度。','{b} − {a}',lambda a,b:b),
'fraction':('{a} of {b} equal parts are shaded. What fraction is shaded?', '{b}等份中涂了{a}份，涂色部分占几分之几？','Put all equal parts below the line.','分母是总份数。','{a} ÷ {b}',lambda a,b:Fraction(b,a)),
'balance':('The pans hold {a} g and {b} g. How many grams must the lighter side gain to balance?', '两盘分别重{a}克和{b}克，轻的一侧需加几克才能平衡？','Find the difference.','求两盘质量的差。','|{a} − {b}|',lambda a,b:a+b),
'geometry':('A rectangle measures {a} cm by {b} cm. What is its perimeter in cm?', '长方形的两条邻边分别长{a}厘米和{b}厘米，周长是几厘米？','Trace all four sides.','沿四条边走一圈。','2 × ({a} + {b})',lambda a,b:a*b),
'chart':('Blue has {a} votes and gold has {b}. How many votes in all?', '蓝色有{a}票，金色有{b}票，共有几票？','Add the two bar heights.','把两根柱子表示的票数相加。','{a} + {b}',lambda a,b:abs(a-b))}
# Independent checks use counting, place notation and inverse relations.
CHECK={
'line':lambda a,b:len(range(a))+len(range(b)),
'array':lambda a,b:sum(b for _ in range(a)),
'place':lambda a,b:int(f'{a}{b}'),
'clock':lambda a,b:sum(5 for _ in range(b)),
'ruler':lambda a,b:len(range(a,b)),
'fraction':lambda a,b:sum([Fraction(1,b)]*a),
'balance':lambda a,b:max(a,b)-min(a,b),
'geometry':lambda a,b:a+b+a+b,
'chart':lambda a,b:sum((a,b)),
'split':lambda a,b:len(range(b,a))}
schema=json.loads(json.dumps(schema))
schema['properties'].update(skill={'enum':list(REGISTRY)},version={'const':2},difficulty={'enum':[1,2,3]})
validator=Draft202012Validator(schema)

def pairs(kind):
    l,h,m,n,valid,_=RULES[kind]
    return [(a,b) for a in range(l,h+1) for b in range(m,n+1) if valid(a,b)]

def validate(row):
    validator.validate(row)
    kind,a,b=row['skill'],row['a'],row['b']
    if (a,b) not in pairs(kind) or Fraction(row['answer'])!=CHECK[kind](a,b):
        raise ValueError('invalid solution')
    answers=[row['answer']]+[x['value'] for x in row['distractors']]
    if len(set(map(normalize,answers)))!=3:raise ValueError('ambiguous')
    for field in ('prompt','hint','explanation'):
        en,zh=(row[field][k] for k in ('en','zh-CN'))
        if sorted(re.findall(r'\d+',en))!=sorted(re.findall(r'\d+',zh)):
            raise ValueError('translation operands')
    en,zh,*_=REGISTRY[kind]
    if row['prompt']!=bi(en.format(a=a,b=b),zh.format(a=a,b=b)):raise ValueError('template drift')

def question(kind,a,b,seed,difficulty):
    en,zh,h,z,eq,wrong=REGISTRY[kind]
    y=solve(kind,a,b)
    errors={}
    for value,tag in [(wrong(a,b),kind+'-wrong-operation'),(Fraction(y)+1,'one-extra'),(Fraction(y)+2,'two-extra')]:
        if normalize(value)!=y:errors.setdefault(normalize(value),tag)
    relation=eq.format(a=a,b=b)+' = '+y
    row=dict(id=f'{kind}.v2.{seed}.{a}.{b}',skill=kind,version=2,seed=seed,a=a,b=b,difficulty=difficulty,
        prompt=bi(en.format(a=a,b=b),zh.format(a=a,b=b)),hint=bi(h,z),explanation=bi(h+' '+relation,z+relation),
        answer=y,distractors=[dict(value=v,misconception=t) for v,t in list(errors.items())[:2]],fallback='numeric')
    validate(row)
    return row

def unique(rows):
    if len({r['id'] for r in rows})!=len(rows) or len({(r['skill'],r['a'],r['b']) for r in rows})!=len(rows):
        raise ValueError('duplicate')

def activities(seed):
    out={}
    for kind in REGISTRY:
        pool=sorted(pairs(kind),key=lambda ab:sum(ab))
        rng=random.Random(f'{kind}.v2.{seed}')
        rows=[]
        for j in range(3):
            group=pool[j*len(pool)//3:(j+1)*len(pool)//3]
            rows.extend(question(kind,a,b,seed,j+1) for a,b in rng.sample(group,4))
        unique(rows)
        out[kind]=rows
    return out

def audit_pilot(bank):
    # Version 1 deliberately reuses small fact families. Check the immutable IDs,
    # admissible operands and inverse operations without changing saved order.
    rules={
      'g1t1s01':lambda a,b,y:1<=a<=10 and b==0 and y==a,
      'g1t1s05':lambda a,b,y:0<=min(a,b)<max(a,b)<=10 and y in (a,b) and y>=a and y>=b,
      'g1t1s08':lambda a,b,y:1<=b<a<=10 and b+y==a,
      'g1t1s09':lambda a,b,y:0<=y<=10 and 0<a<=10 and y-a==b,
      'g1t1s11':lambda a,b,y:a==10 and 1<=b<=10 and y-10==b,
      'g1t1s12':lambda a,b,y:0<a<10 and 0<b<10 and 10<y<=18 and y-10==b-(10-a)}
    seen=set()
    if set(bank)!=set(rules):raise ValueError('missing pilot skill')
    for kind,rows in bank.items():
        for row in rows:
            if row['id'] in seen or not rules[kind](row['a'],row['b'],Fraction(row['answer'])):
                raise ValueError('invalid pilot')
            seen.add(row['id'])

def build(seed,dest):
    dest.mkdir(exist_ok=True,parents=True)
    pilot=generate(seed)
    audit_pilot(pilot)
    for file,obj in [('bank.json',pilot),('activities.json',activities(seed))]:
        (dest/file).write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':'))+'\n')
    kernel=json.dumps((ROOT/'models.py').read_text())
    (dest/'split.js').write_text('const kernel='+kernel+'\n'+(ROOT/'worker.source.js').read_text())

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--seed',type=int,default=17)
    cli.add_argument('--out',type=Path,default=ROOT)
    args=cli.parse_args()
    build(args.seed,args.out)
