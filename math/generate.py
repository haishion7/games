import argparse, json, random, unicodedata
from fractions import Fraction
from pathlib import Path
from jsonschema import Draft202012Validator

root = Path(__file__).parent
schema = json.loads((root.parent/'docs/math/challenge.schema.json').read_text())
schema['properties'].update(a={'type':'integer'}, b={'type':'integer'})
validator = Draft202012Validator(schema)

def bi(en, zh):
    return {'en':en, 'zh-CN':zh}

def normalize(value):
    return str(Fraction(unicodedata.normalize('NFKC',str(value)).strip()))

def generate(seed):
    rng=random.Random(seed)
    bank={}
    for k,code in enumerate([1,5,8,9,11,12]):
        skill=f'g1t1s{code:02}'
        rows=bank[skill]=[]
        for i in range(64):
            a=rng.randint(2,9)
            b=rng.randint(1,10-a)
            if k==0:
                a=i%10+1
                b=0
                y=a
                p=bi('How many crystals are in the frame?','框里有几颗水晶？')
                h=bi('Count each crystal once, row by row.','从上到下逐行数，每颗只数一次。')
                eq=' + '.join(['1']*a)
            elif k==1:
                b=rng.randrange(a)
                if i%2:a,b=b,a
                y=max(a,b)
                p=bi(f'Which is greater, {a} or {b}?',f'{a}和{b}，哪个数更大？')
                h=bi('Find both numbers. The one farther right is greater.','在数轴上找到两个数，右边的数更大。')
                eq=f'{min(a,b)} < {y}'
            elif k==2:
                b=rng.randrange(1,a)
                y=a-b
                p=bi(f'You have {a} gems. {b} are blue. How many are gold?',f'共有{a}颗宝石，其中{b}颗是蓝色的，其余金色的有几颗？')
                h=bi('Start at the blue count and count up to the total.','从蓝色的数量接着数到总数，看看还差几颗。')
                eq=f'{b} + {y} = {a}'
            elif k==3:
                if i%2:
                    b=rng.randint(1,a)
                    y=a-b
                    p=bi(f'You give away {b} of {a} gems. How many remain?',f'有{a}颗宝石，送出{b}颗，还剩几颗？')
                    h=bi('Move left one step per gem you give away.','每送出一颗，向左走一格。')
                    eq=f'{a} − {b}'
                    b=-b
                else:
                    y=a+b
                    p=bi(f'What is {a} + {b}?',f'{a} 加 {b} 等于几？')
                    h=bi('Start at the first number and hop right.','从第一个数开始，向右跳。')
                    eq=f'{a} + {b}'
            elif k==4:
                a,b=10,i%10+1
                y=a+b
                p=bi(f'A full frame holds ten. Add {b} more. How many now?',f'满框有10颗，再放{b}颗，共有几颗？')
                h=bi('Count on from ten. Two full frames make twenty.','从10接着数，两满框就是20。')
                eq=f'10 + {b}'
            else:
                a=rng.randint(6,9)
                b=rng.randint(11-a,9)
                y=a+b
                p=bi(f'You mined {a} gems and found {b} more. How many in all?',f'你挖到{a}颗宝石，又找到{b}颗，一共有几颗？')
                h=bi(f'Move {10-a} into the first frame to make ten.',f'移{10-a}颗到第一框，先凑成10。')
                eq=f'{a} + {b} = 10 + {y-10}'
            if k not in (1,2):eq+=f' = {y}'
            bad={}
            for n,tag in [(min(a,b),'smaller') if k==1 else (10,'stops-at-ten') if k==5 else (a,'ignores-change'),(y-1,'one-short'),(y+1,'one-extra'),(y+2,'two-extra')]:
                if 0<=n<=20 and n!=y:bad[n]=tag
            row=dict(version=1,id=f'{skill}.{seed}.{i}',skill=skill,seed=seed,a=a,b=b,prompt=p,hint=h,
                     explanation=bi(h['en']+' '+eq,h['zh-CN']+eq),answer=normalize(y),
                     distractors=[dict(value=str(n),misconception=t) for n,t in list(bad.items())[:2]],fallback='numeric')
            validator.validate(row)
            assert len({normalize(v) for v in [y,*[d['value'] for d in row['distractors']]]})==3
            rows.append(row)
    return bank

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--seed',type=int,default=17)
    cli.add_argument('--out',type=Path,default=root/'bank.json')
    args=cli.parse_args()
    args.out.write_text(json.dumps(generate(args.seed),ensure_ascii=False,separators=(',',':'))+'\n')
