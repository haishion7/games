"""Grade 1–6 manifest-driven authoring. Never reorder the six legacy bank IDs."""
import argparse, json, random, re
from pathlib import Path
from fractions import Fraction
from jsonschema import Draft202012Validator
from summit import summit
from upper import quest
from generate import bi, normalize
ROOT=Path(__file__).parent
BOOKS=('g1t1','g1t2','g2t1','g2t2','g3t1','g3t2','g4t1','g4t2','g5t1','g5t2','g6t1','g6t2')
SOURCE=json.loads((ROOT/'../docs/math/curriculum.json').read_text())
SKILLS=[s for s in SOURCE['skills'] if s['book'] in BOOKS]
LEGACY=json.loads((ROOT/'bank.json').read_text())
TEXT={'type':'object','properties':{k:{'type':'string','minLength':1} for k in ('en','zh-CN')},'required':['en','zh-CN']}
SCHEMA=Draft202012Validator({'type':'object','properties':{**{k:TEXT for k in ('prompt','hint','explanation')},
 'labels':{'type':'array','items':TEXT,'minItems':3,'maxItems':3},'answer':{'enum':['0','1','2']},
 'model':{'type':'array'},'level':{'enum':[0,1,2,3]}},'required':['prompt','hint','explanation','labels','answer','model','level']})

def pair(x):
    return bi(*x.split('|')) if isinstance(x,str) and '|' in x else bi(str(x),str(x))

def make(code,i,r):
    level=0 if i<4 or i==64 else 1+(i-4)//20
    N=r.randint
    def ask(p,h,answer,why,model=(),wrong=()):
        choices=[answer]
        tags=['correct']
        extras=list(wrong)
        if isinstance(answer,int):
            extras.extend([answer-1,answer+1,answer+2])
        for j,v in enumerate(extras):
            if isinstance(v,int) and v<0:continue
            if v not in choices:
                choices.append(v)
                tags.append('alternate-model' if j<len(wrong) else 'count-offset')
            if len(choices)==3:break
        labels=list(map(pair,choices))
        clue,reason=pair(h),pair(why)
        return dict(prompt=pair(p),hint=clue,labels=labels,answer='0',model=list(model),level=level,
                    misconception=tags,explanation={k:reason[k]+'  ·  '+labels[0][k] for k in clue})
    def pick(p,h,items,j,why,model):
        return ask(p,h,items[j],why,model,[v for v in items if v!=items[j]])
    if code>=900:return summit(code,i,r,ask,pick)
    if code>=500:return quest(code,i,r,ask,pick)
    a,b=N(2,5+level),N(1,5+level)
    if code==102:
        vals=r.sample(range(1,11),3)
        longest=i%2
        return pick('Which strip is longest?|哪根最长？' if longest else 'Which strip is shortest?|哪根最短？',
            'Line up the left ends. Compare the right ends.|左端对齐，看右端。',list('ABC'),vals.index((max if longest else min)(vals)),
            ' < '.join(map(str,sorted(vals)))+(' · max|'+ ' < '.join(map(str,sorted(vals)))+' · 最大' if longest else ' · min|'+' < '.join(map(str,sorted(vals)))+' · 最小'),['strips',*vals])
    if code==103:
        counts=[a,b,N(1,4)]
        j=i%3
        names=['circles|圆形','squares|正方形','triangles|三角形']
        symbols=list('●■▲')
        bag=[s for n,s in zip(counts,symbols) for _ in range(n)]
        r.shuffle(bag)
        return ask(f'How many {names[j].split("|")[0]}?|有几个{names[j].split("|")[1]}？','Sort by shape, not position.|按形状分，不看位置。',counts[j],symbols[j]*counts[j],['tiles',''.join(bag)], [len(bag)])
    if code==104:
        j=i%4
        x,y=r.sample(list('★◆●■'),2)
        directions=['Left|左','Right|右','Above|上','Below|下']
        return pick(f'Where is {x} relative to {y}?|{x}在{y}的哪一边？','Start at the second shape. Look toward the first.|先找第二个图形，再看第一个。',directions,j,['←','→','↑','↓'][j],['position',x,y,j])
    if code in (106,107,202):
        solids=['Cube|正方体','Sphere|球','Cylinder|圆柱','Cuboid|长方体']
        j=i%4
        if code==106:
            return pick('Name this solid.|这是什么立体图形？','Look at flat faces and curved surfaces.|看看平面和曲面。',solids,j,
                ['Six equal squares|六个一样的正方形','Round all over|表面都是弯的','Two circular ends|两端是圆形','Long box with flat faces|长盒子，各面平平的'][j],['solid',j])
        if code==107:
            opts=['Stacks flat|能平稳叠放','Rolls in any direction|能向各方向滚','Stacks upright, rolls on its side|立起能叠，横放能滚']
            return pick('How does this block move or stack?|它怎样滚动或叠放？','Flat faces stack. Curved surfaces roll.|平面可以叠，曲面能滚。',opts,[0,1,2,0][j],solids[j],['solid',j])
        j=[0,2,3][i%3]
        return pick('Trace the bottom face. What shape do you get?|描出底面，得到什么图形？','Look only at the face on the table.|只看接触桌子的面。',['Square|正方形','Circle|圆形','Long rectangle|长方形'],[0,2,3].index(j),solids[j],['solid',j])
    if code==110:
        if i%2:
            a,b=max(a,b)+1,min(a,b)
            return pick('Which question fits the subtraction?|哪句话适合用图下的减法算式？','Compare two groups by finding the difference.|用减法求两组相差多少。',
                ['How many fruits in all?|两种水果一共几个？','How many more red ones?|红色比另一种多几个？','How many baskets?|有几个篮子？'],1,
                f'{a} − {b} = {a-b}',['fruit',a,b,'−'])
        return pick('Which question matches the picture and the sum?|哪句话符合图意和加法算式？',
            'A sum puts two groups together.|把两组物品合起来用加法。',
            [f'How many fruits in all?|两种水果一共几个？','How many more red ones?|红色比另一种多几个？','How many trees?|有几棵树？'],0,
            f'{a} + {b} = {a+b}',['fruit',a,b])
    if code==113:
        a=N(11,17);b=N(1,min(3,20-a))
        return ask(f'{a} + {b} = ?','Keep the ten. Add the ones.|保留一个十，先加个位。',a+b,f'10 + ({a-10} + {b})',['place',1,a-10],[a-10+b])
    if code==201:
        a=N(11,18);b=N(a-9,9)
        return ask(f'{a} − {b} = ?','Take from 10. Add the ones back.|用10减，再加回个位。',a-b,f'(10 − {b}) + {a-10}',['break',a,b],[10-b])
    if code==203:
        a=N(1,9);b=N(0,9)
        if i%2:
            return ask(f'Which digit is in the tens place of {10*a+b}?|{10*a+b}的十位上是几？','Read the second digit from the right.|从右边数第二位是十位。',a,f'{a*10} + {b}',['place',a,b],[b,10*a])
        return ask(f'{a} tens and {b} ones. What number?|{a}个十和{b}个一是多少？','One rod has ten blocks.|每根长条有十格。',10*a+b,f'{a*10} + {b}',['place',a,b],[10*b+a,a+b])
    if code==204:
        n=N(2,8)*10+N(-3,3)
        return ask('About how many dots? Pick the nearest ten.|大约有几个点？选最接近的整十数。','Each full row holds 10.|每满一行有10个。',round(n/10)*10,f'{n}',['dots',n],[round(n/10)*10-10,round(n/10)*10+10])
    if code in (205,208,407):
        limit=999 if code==407 else 99
        while True:
            a=N(100 if limit>100 else 11,limit-1);b=N(2,89 if limit==99 else 498)
            minus=i%2
            y=a-b if minus else a+b
            change=a%10<b%10 if minus else a%10+b%10>=10
            if 0<=y<=limit and (code==407 or change==(code==208)):break
        op='−' if minus else '+'
        h={205:'Align ones with ones, tens with tens.|个位对个位，十位对十位。',208:'Trade ten ones for one ten, or reverse the trade.|满十进一，不够减就退一作十。',407:'Line up places. Check by reversing the operation.|对齐数位，用逆运算验算。'}[code]
        check=f'{y} {"+" if minus else "−"} {b} = {a}'
        steps=check
        if code in (205,208):
            r1=b//10*10
            middle=a-r1 if minus else a+r1
            steps=f'{a} {op} {r1} = {middle} · {middle} {op} {b%10} = {y}'
        return ask(f'{a} {op} {b} = ?',h,y,steps,['column',a,op,b],[y+10,y-10])
    if code==206:
        u,v,m=[('yuan|元','jiao|角',10),('jiao|角','fen|分',10),('yuan|元','fen|分',100)][i%3]
        if m==100:a=1
        u,z=u.split('|');v,w=v.split('|')
        return ask(f'{a} {u} = ? {v}|{a}{z}等于多少{w}？',f'1 {u} = {m} {v}|1{z} = {m}{w}',a*m,' + '.join([str(m)]*a),['money',a,u,z],[a,a+10])
    if code==207:
        a,b=N(1,3),N(1,4)
        return ask(f'{a} 5-yuan notes and {b} 1-yuan notes. How many yuan?|{a}张5元和{b}张1元，共几元？','Count the 5s, then the 1s.|先数5元，再数1元。',5*a+b,' + '.join(['5']*a+[str(b)]),['pay',a,b],[a+b])
    if code==209:
        a=N(2,42);b=N(2,49)
        return ask(f'Pay 100 yuan for toys priced {a} and {b} yuan. Change in yuan?|买{a}元和{b}元的玩具，付100元，找回几元？','Add both prices before finding change.|先算总价，再算找零。',100-a-b,f'100 − ({a} + {b})',['formula',f'100 − ({a} + {b})'],[a+b,100-a])
    if code==301:
        a=N(12,42);b=N(10,28);c=N(2,24)
        x,y,z=(a+b+c,a,b) if i%2 else (a,b,c)
        op='−' if i%2 else '+'
        return ask(f'{x} {op} {y} {op} {z} = ?','Work from left to right.|从左到右依次计算。',c if i%2 else a+b+c,f'{b+c if i%2 else a+b} {op} {z}',['formula',f'{x} {op} {y} {op} {z}'],[b+c if i%2 else a+b])
    if code==302:
        if i%2:
            j=(i//2)%3
            return pick('Which shape is a parallelogram?|哪一个是平行四边形？','Find four sides with both pairs of opposite sides parallel.|找四条边，两组对边分别平行。',list('ABC'),j,'Two pairs of parallel sides|两组对边分别平行',['parallel',j])
        n=3+(i//2)%4
        return ask('How many sides does the polygon have?|这个多边形有几条边？','Start at the dot. Count each straight edge once.|从圆点出发，每条直边只数一次。',n,' + '.join(['1']*n),['polygon',n,N(0,35)])
    if code==303:
        j=i%3
        return pick('Join the two triangles along the seam. What do they make?|沿虚线拼好两块三角板，会得到什么图形？','Trace just the outside edge.|只沿着外边线看。',['Square|正方形','Triangle|三角形','Slanted parallelogram|斜平行四边形'],j,['Four equal sides and square corners|四边相等，四个直角','Three outer edges|外面有三条边','Two pairs of parallel sides, slanted corners|两组对边平行，角是斜的'][j],['tangram',j,i%2])
    if code in (304,305,308,310):
        a=N(2,6 if code!=308 else 9);b=N(2,6) if code!=308 else N(7,9)
        if code==310:
            x,y=r.sample(range(2,7),2)
            return pick(f'{x} boxes hold {y} gems each. Which expression gives the total?|{x}盒，每盒{y}颗。求总数用哪个算式？' if i%2 else f'Share {x*y} gems equally among {x} miners. Which expression gives each share?|{x*y}颗平均分给{x}人，每人几颗，怎样列式？','Equal groups use multiplication. Sharing uses division.|求几个相同数的和用乘法，平均分用除法。',[f'{x} × {y}',f'{x*y} ÷ {x}',f'{x} + {y}'],0 if i%2 else 1,f'{x} × {y} = {x*y}',['array',x,y])
        if code==305 or code==308 and i%2:
            return ask(f'Share {a*b} gems equally among {a} miners. How many each?|{a*b}颗宝石平均分给{a}人，每人几颗？','Find the missing factor.|想一想，几乘分得的份数等于总数？',b,f'{a} × {b} = {a*b}',['formula',f'{a*b} ÷ {a}'],[a,a*b-a])
        return ask(f'{a} rows of {b}. How many gems?|每行{b}颗，有{a}行，共几颗？','Add equal groups or multiply.|每行一样多，可以用乘法。',a*b,' + '.join([str(b)]*a),['array',a,b],[a+b,a*b-b])
    if code==306:
        if i%2:
            return ask(f'{a} m = ? cm|{a}米等于多少厘米？','1 m = 100 cm|1米 = 100厘米',a*100,' + '.join(['100']*a),['formula',f'{a} m'],[10*a,a])
        end=N(a+1,10)
        return ask('How long is the blue bar in cm?|蓝条长几厘米？','Subtract the start mark.|终点刻度减起点刻度。',end-a,f'{end} − {a}',['ruler',a,end],[end])
    if code==307:
        a=N(3,9);b=N(2,6)
        return ask(f'One finger is about {a} cm long. Estimate {b} finger lengths in cm.|一指长约{a}厘米，{b}指长约几厘米？','Repeat the same length without gaps.|同样长的一段接一段，不留缝隙。',a*b,f'{a} × {b}',['segments',a,b],[a+b])
    if code==309:
        j=i%3
        return pick('Which view of the cart is shown on the right?|右边是从哪一面看到的小车？','Look for headlights, wheels or rear lights.|找找前灯、车轮或尾灯。',['Front|正面','Side|侧面','Back|背面'],j,['White headlights|白色前灯','Two round wheels|两个圆轮','Red tail lights|红色尾灯'][j],['cart',j,i%2])
    if code==401:
        a=N(2,9);b=N(1,8);c=N(1,a-1);n=a*b+c
        return ask(f'Pack {n} gems in bags of {a}. Full bags and leftovers?|{n}颗宝石，每{a}颗装一袋。装满几袋，余几颗？','The remainder must be less than a full bag.|余数要比每袋的数量小。',f'{b} R {c}|{b}袋余{c}颗',f'{a} × {b} + {c} = {n}',['dots',n],[f'{b+1} R {c}|{b+1}袋余{c}颗',f'{b} R {c+1}|{b}袋余{c+1}颗'])
    if code==402:
        a=N(1,12);b=N(0,11)
        if i%3==1:
            return ask('What time is it?|钟面上是几时几分？','Read the short hand first. Each big step of the long hand is 5 minutes.|先看时针，再看分针，每大格5分钟。',f'{a}:{5*b:02}',f'{b} × 5 = {5*b}',['clock',a,b],[f'{a%12+1}:{5*b:02}',f'{a}:{(5*b+5)%60:02}'])
        if i%3:
            return ask('How many minutes past the hour?|钟面上是几分？','Each big step is 5 minutes.|分针每走一大格是5分钟。',5*b,f'{b} × 5',['clock',a,b],[a,b])
        u,v,z,w=[('hours','minutes','小时','分钟'),('minutes','seconds','分钟','秒')][i%2]
        a=N(2,5)
        return ask(f'{a} {u} = ? {v}|{a}{z}是多少{w}？',f'1 {u[:-1]} = 60 {v}|1{z} = 60{w}',a*60,' + '.join(['60']*a),['formula',f'{a} {"h" if i%2==0 else "min"}'],[a*10,a+60])
    if code in (403,404):
        j=i%8 if code==403 else 1+i%3
        dirs=['North|北','East|东','South|南','West|西','Northeast|东北','Southeast|东南','Southwest|西南','Northwest|西北']
        t=N(0,3) if code==404 else 0
        target=(j+t)%4 if code==404 else j
        ref=dirs[t].split('|')
        return pick('Which way from the tent to the flag?|从帐篷到旗子是什么方向？' if code==403 else f'The tree is {ref[0].lower()} of camp. Which way is the flag from camp?|树在营地的{ref[1]}面，从营地看旗子在哪个方向？',
            'Read clockwise: north, east, south, west.|顺时针依次是北、东、南、西。',dirs,target,
            f'Top is {ref[0].lower()}|图的上方是{ref[1]}',['compass',j,code==404])
    if code==405:
        a,b=r.sample(range(1000,10000),2)
        if i%3==0:
            x,y,z,w=r.sample(range(1,10),4)
            return ask(f'{x} thousands, {y} hundreds, {z} tens and {w} ones. Which number?|{x}个千、{y}个百、{z}个十和{w}个一组成多少？','Write one digit in each place.|每个数位写一个数字。',1000*x+100*y+10*z+w,f'{1000*x} + {100*y} + {10*z} + {w}',['digits',x,y,z,w],[1000*x+100*z+10*y+w,1000*w+100*z+10*y+x])
        if i%2:b=(a//100)*100+(a+N(1,98))%100
        return ask(f'Which is greater, {a} or {b}?|{a}和{b}，哪个数大？','Compare thousands first, then hundreds, tens and ones.|从千位开始逐位比较。',max(a,b),f'{min(a,b)} < {max(a,b)}',['formula',f'{a}   ·   {b}'],[min(a,b),min(a,b)-1])
    if code==406:
        u,v,m=[('dm','cm',10),('cm','mm',10),('dm','mm',100)][i%3]
        zh={'dm':'分米','cm':'厘米','mm':'毫米'}
        return ask(f'{a} {u} = ? {v}|{a}{zh[u]}是多少{zh[v]}？',f'1 {u} = {m} {v}|1{zh[u]} = {m}{zh[v]}',a*m,' + '.join([str(m)]*a),['formula',f'{a} {u}'],[a,a*(100 if m==10 else 10)])
    if code==408:
        j=i%3
        return pick('Compare the angle with a square corner.|这个角和直角比，谁大？','Look at the opening, not the arm length.|看张开的大小，不看边长。',['Smaller|比直角小','Equal|一样大','Larger|比直角大'],j,['Narrower opening|开口更小','Square corner|正好是直角','Wider opening|开口更大'][j],['angle',[N(25,72),90,N(110,158)][j],N(45,75)])
    if code==409:
        bag=list('●'*a+'▲'*b);r.shuffle(bag)
        shape='●' if i%2 else '▲'
        return ask(f'How many {shape} marks?|记录中有几个{shape}？','Group matching marks and tally each once.|同类归在一起，每个记一次。',a if i%2 else b,shape*(a if i%2 else b),['tiles',''.join(bag)],[a+b])
    if code in (410,411):
        if code==410 or i%2:
            return ask('Each friend chose one color. How many voted?|每位朋友只选一种颜色，共几人投票？' if code==410 else 'How many more votes did the taller bar get?|较高的柱子多几票？' if a!=b else 'What is the difference in votes?|两种票数相差几票？',
                'Add both groups.|把两组人数相加。' if code==410 else 'Subtract the smaller count.|大数减小数。',a+b if code==410 else abs(a-b),
                f'{a} + {b}' if code==410 else f'{max(a,b)} − {min(a,b)}',['chart',a,b],[a,b])
        return ask(f'{a*b} tickets in piles of {b}. How many piles?|{a*b}张票，每{b}张一叠，共几叠？','Divide the total by the size of a pile.|总数除以每叠张数。',a,f'{a*b} ÷ {b}',['formula',f'{a*b} ÷ {b}'],[b])
    raise ValueError(code)

def verify(row):
    SCHEMA.validate(row)
    for lang in ['en','zh-CN']:
        values=[v[lang] for v in row['labels']]
        assert len(set(values))==3
        if all(v.isdecimal() for v in values):
            assert len(set(map(normalize,values)))==3
        assert row['explanation'][lang].endswith(values[int(row['answer'])])
    for field in ('prompt','hint','explanation'):
        assert sorted(re.findall(r'\d+',row[field]['en']))==sorted(re.findall(r'\d+',row[field]['zh-CN'])),row

def build(seed=17):
    chapters={}
    for skill in SKILLS:
        sid=skill['id']
        code=(BOOKS.index(skill['book'])+1)*100+int(sid[-2:])
        r=random.Random(f'{seed}.{sid}.v3')
        entry=chapters[sid]=dict(book=skill['book'],title=skill['title'],skill=skill['skill'],page=skill['printedStart'],pdf=skill['pdfStart'])
        entry['prerequisites']=skill['prerequisites']
        if sid in LEGACY:continue
        rows=[]
        for i in range(65):
            for _ in range(30):
                row=make(code,i,r)
                if not rows or (rows[-1]['model'],rows[-1]['prompt'])!=(row['model'],row['prompt']):break
            idx=r.randrange(3)
            for field in ('labels','misconception'):
                row[field].insert(idx,row[field].pop(0))
            row.update(answer=str(idx),seed=seed,id=f'{sid}.v3.{seed}.{i}')
            if row.pop('equivalent',False):
                row['accepted']=[str(j) for j,opt in enumerate(row['labels']) if normalize(opt['en'])==normalize(row['labels'][idx]['en'])]
                for j in row['accepted']:row['misconception'][int(j)]='correct'
            verify(row)
            rows.append(row)
        entry.update(rows=rows[:64],example=rows[64])
    return chapters

if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('--seed',type=int,default=17)
    cli.add_argument('--out',type=Path,default=ROOT/'primary.json')
    args=cli.parse_args()
    args.out.write_text(json.dumps(build(args.seed),ensure_ascii=False,separators=(',',':'))+'\n')
