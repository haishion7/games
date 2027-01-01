"""Grades 5–6. Numeric labels are exact, including non-reduced alternatives."""
from decimal import Decimal as D, ROUND_HALF_UP
from fractions import Fraction as F
from math import gcd, lcm

def summit(code,i,r,ask,pick):
    n=r.randint
    a,b,c=n(3,9),n(2,6),n(2,5)
    mode=i%2
    def model():return ['summit',code,a,b,c,mode]
    def calc(p,h,y,why,*wrong):
        # Compare rational values before formatting to avoid equivalent distractors.
        seen={F(y)}
        opts=[]
        step=D('.01') if isinstance(y,D) else F(1,6) if isinstance(y,F) else 1
        for v in (*wrong,y+step,y+2*step,y+3*step):
            if F(v) not in seen:
                seen.add(F(v))
                opts.append(str(v))
            if len(opts)==2:break
        return ask(p,h,str(y),why,model(),opts)
    def choose(p,h,items,j,why):return pick(p,h,items,j,why,model())
    compare=['<','=','>']
    if code==901:
        return calc(f'A diver is {a} m below sea level and rises {b} m. Signed height in m?|潜水员在海面下{a} m，上升{b} m。现在的高度是多少 m？','Sea level is zero. Up is positive.|海面为零，向上为正。',b-a,f'−{a} + {b}',a+b,a-b)
    if code==902:
        a+=b
        return calc(f'Trapezoid with bases {a} and {b} cm and height {c} cm. Area in cm²?|梯形两底为{a}和{b} cm，高{c} cm，面积是多少 cm²？','Join two copies to make a parallelogram. Halve its area.|两份拼成平行四边形，面积再减半。',D((a+b)*c)/2,f'({a} + {b}) × {c} ÷ 2 = {(a+b)*c} ÷ 2',(a+b)*c,a*b)
    if code==903:
        a=n(31,95)
        return calc(f'An approximately rectangular garden measures {D(a)/10} m by {b} m. Remove a {c} m² path. Estimate planted area to the nearest m² (half up).|近似长方形花园长{D(a)/10} m、宽{b} m，扣除{c} m²的小路。种植面积约多少 m²？四舍五入到个位。','Round only after subtracting.|先扣除小路，最后取整。',int((D(a)*b/10-c).quantize(D(1),rounding=ROUND_HALF_UP)),f'{D(a)/10} × {b} − {c} = {D(a)*b/10-c} m²',int(D(a)*b/10),int(D(a)*b/10+c))
    if code in (904,905,906,907,912):
        a=n(110,799);x=D(a)/100
        b=n(11,99);y=D(b)/100
        if code==904:
            b=a+r.choice([-1,0,1])*n(1,8)
            return choose(f'{x:.2f} □ {D(b)/100:.3f}','Pad with zeros to compare thousandths.|末尾补零，比较千分位。',compare,1+(a>b)-(a<b),f'{a*10} □ {b*10}')
        if code==905:
            op='−' if mode else '+'
            return calc(f'{x} {op} {y} = ?','Align decimal points. Compute in hundredths.|小数点对齐，按百分之一计算。',x-y if mode else x+y,f'({a} {op} {b}) ÷ 100',x+y if mode else x-y,x+y*10)
        if code==906:
            y=D(c)/10
            return calc(f'{x*y} ÷ {y} = ?' if mode else f'{x} × {y} = ?','Scale both terms of division equally.|被除数和除数同时扩大相同倍数。' if mode else 'Multiply as integers, then restore decimal places.|先按整数乘，再还原小数位数。',x if mode else x*y,f'{x*y*10} ÷ {c}' if mode else f'{a} × {c} ÷ 1000',x*10 if mode else x*c,x/10 if mode else x*y/10)
        if code==907:return calc(f'Budget ¥50. Buy {c} packs at ¥{x} each. Yuan left?|预算¥50，买{c}包，每包¥{x}。剩多少元？','Subtract the full cost.|先求总价，再求余额。',50-c*x,f'50 − {c} × {x} = 50 − {c*x}',50-x,c*x)
        return calc(f'A = xy. If x = {x} m and y = {c} m, find A in m².|A = xy。已知 x = {x} m，y = {c} m，求 A，单位 m²。','Substitute both lengths.|代入两条边长。',x*c,f'{x} × {c} = {a*c} ÷ 100',x+c,2*(x+c))
    if code==908:
        return calc('A and B each played two rounds. How many more points did A score in total?|A、B各比两轮，A总分多多少？','Sum each series, then compare.|分组求和，再比较。',a+c,f'({a+b} + {b+c}) − ({b} + {b})',a,b+c)
    if code==909:
        a=n(6,16)
        return calc(f'Whole centimetre sides, perimeter {2*a} cm. Largest rectangle area in cm²?|边长为整厘米，周长{2*a} cm，长方形最大面积是多少 cm²？','List pairs with the same sum. Compare their products.|依次列举和相同的数对，比较乘积。',max(x*(a-x) for x in range(1,a)), ' → '.join(f'{x}×{a-x}' for x in range(1,a//2+1)),a-1,2*a)
    if code==910:
        return choose(f'Each box has {a} beads. Add {b} loose beads. Total for x boxes plus the loose beads?|每盒{a}颗，另有{b}颗散珠。x盒加上散珠共几颗？','The loose beads are added once.|散珠只加一次。',[f'{a}x + {b}',f'{a}(x + {b})',f'{a+b}x'],0,f'x × {a} + {b}')
    if code==911:
        return calc(f'A rectangle spans {a} columns of pins and {b} rows including endpoints. Area in unit squares?|钉板上长方形含端点跨{a}列、{b}行钉子，面积是多少格？','Count gaps between pins.|每行每列都数间隔。',(a-1)*(b-1),f'({a} − 1) × ({b} − 1) = {a-1} × {b-1}',a*b,a*(b-1))
    if code in (1001,1209):
        return calc(f'{b} identical bags plus {c} loose gems total {a*b+c}. Gems per bag?|{b}个同样的袋子加{c}颗散珠共{a*b+c}颗，每袋几颗？','Set up an equation. Undo addition first.|先列方程，再减去散珠数。',a,f'{b}x + {c} = {a*b+c} → {b}x = {a*b} → {a} × {b} + {c} = {a*b+c}',a*b,a*b+c)
    if code in (1002,1003):
        return calc('Read the graph. How much did the value increase from A to C?|读折线图，从A到C增加了多少？' if code==1002 else 'Plot the final garlic height in cm. It grew by the same amount each day. A, B and C are consecutive days.|蒜苗每天长高相同长度。A、B、C为连续三天，C点应标在几 cm？','Subtract start from end.|终点值减起点值。' if code==1002 else 'Repeat the first increase.|再加一次第一天到第二天的增量。',b+c if code==1002 else a+2*b,f'{a+b+c} − {a}' if code==1002 else f'{a+b} − {a} = {b} → {a+b} + {b}',b,a+b)
    if code==1004:
        a*=c;b*=c
        return calc(f'Least positive common multiple of {a} and {b}?|{a}和{b}的最小公倍数是多少？' if mode else f'Greatest common factor of {a} and {b}?|{a}和{b}的最大公因数是多少？','Compare the two lists of multiples.|列出两组倍数，找最小的公倍数。' if mode else 'List shared divisors.|列出能同时整除两数的数。',lcm(a,b) if mode else gcd(a,b),f'{a} × {b} ÷ {gcd(a,b)}' if mode else ', '.join(str(d) for d in range(1,min(a,b)+1) if a%d==b%d==0),a*b,a+b)
    if code==1005:
        t=f'{a} × {b}' if mode else f'{a} + {b}'
        return choose(f'Parity of {t}?|{t} 的奇偶性？','One even factor makes an even product. In addition, check whether the parities match.|有偶因数则积为偶数。相加时看奇偶性是否相同。',['Even|偶数','Odd|奇数','Cannot tell|不能确定'],(a*b if mode else a+b)%2,f'{t} = {a*b if mode else a+b}')
    if code in (1006,1007,1008,1011,1103,1104,1107):
        b=n(3,10);a=n(1,b-1);x=F(a,b)
        if code==1006:
            if mode:
                return choose(f'{a}/{b} □ 1/{c}','Compare cross products.|交叉相乘比较。',compare,1+(a*c>b)-(a*c<b),f'{a} × {c} □ {b} × 1')
            if i%4==0:
                row=ask(f'Pick any fraction equal to {a}/{b}.|任选一个与{a}/{b}相等的分数。','Scale both parts equally.|分子分母同乘一个数。',f'{a*2}/{b*2}',f'{a}/{b} = {a*3}/{b*3}',model(),[f'{3*a}/{3*b}',f'{a+1}/{b}'])
                row['equivalent']=True
                return row
            return calc(f'Simplify {a*c}/{b*c}.|约分 {a*c}/{b*c}。','Divide by the greatest common factor.|分子分母同除以最大公因数。',x,f'÷ {gcd(a*c,b*c)}',F(b,a),F(a,b+1))
        if code==1007:return calc(f'Drop from {b*c} cm, bounce to {a*c} cm. Fraction of starting height?|从{b*c} cm落下，反弹到{a*c} cm。反弹高度是原来的几分之几？','Use starting height as denominator.|原高度作分母。',x,f'{a*c} ÷ {b*c} = {a}/{b}',1/x,1-x)
        if code==1008:
            op='−' if mode else '+'
            return calc(f'{a}/{b} {op} 1/{b+c} = ?','Use a shared denominator.|先通分，再加减。',x-F(1,b+c) if mode else x+F(1,b+c),f'({a*(b+c)} {op} {b}) / {b*(b+c)}',F(a+1,2*b+c),F(a+1,b))
        if code==1011:return calc(f'x + {a}/{b} = {c}. Find x.|x + {a}/{b} = {c}，求 x。','Subtract the fraction from both sides.|等式两边同时减去这个分数。',c-x,f'{c*b}/{b} − {a}/{b}',c+x,F(c-a,b))
        if code==1103:return calc(f'{a}/{b} × {b*c} = ?','Divide by the denominator first.|先除以分母。',a*c,f'{b*c} ÷ {b} × {a} = {c} × {a}',b*c,c)
        if code==1104:return calc(f'{a}/{b} ÷ 1/{c} = ?','Multiply by the reciprocal.|乘除数的倒数。',x*c,f'{a}/{b} × {c} = {a*c}/{b}',x/c,c/x)
        return calc(f'1 − {a}/{b} × 1/{c} = ?','Multiply before subtracting.|先乘再减。',1-x/c,f'1 − {a}/{b*c}',(1-x)/c,x/c)
    if code in (1009,1202):
        pi=D('3.14')
        if code==1009:
            return calc(f'Radius {a} cm. Use π = 3.14. Area in cm²?|半径{a} cm，取π = 3.14，面积是多少 cm²？' if mode else f'Radius {a} cm. Use π = 3.14. Circumference in cm?|半径{a} cm，取π = 3.14，周长多少 cm？','Area uses radius squared. Circumference uses diameter.|面积用半径平方，周长用直径。',pi*a*(a if mode else 2),f'3.14 × {a} × '+str(a if mode else 2),pi*a,pi*a*4)
        b*=3
        solid='cone' if mode else 'cylinder'
        zh='圆锥' if mode else '圆柱'
        return calc(f'A {solid} has radius {a} cm and height {b} cm. Use π = 3.14. Volume in cm³?|{zh}底面半径{a} cm，高{b} cm，取π = 3.14，体积是多少 cm³？','Base area times height. Divide by three for cones.|底面积乘高，圆锥还要除以三。',pi*a*a*b/(3 if mode else 1),f'3.14 × {a}² = {pi*a*a} → {pi*a*a} × {b} ÷ '+str(3 if mode else 1),pi*a*b,pi*a*a*b*(1 if mode else 3))
    if code==1010:
        return calc(f'Two matching right triangles have legs {a} and {b} cm each. Combined area in cm²?|两个相同直角三角形的直角边各为{a}和{b} cm。总面积是多少 cm²？','Join the hypotenuses to make a rectangle.|沿斜边拼成长方形。',a*b,f'2 × ({a} × {b} ÷ 2)',2*a*b,a+b)
    if code==1101:
        return calc(f'Box {a} × {b} × {c} cm. Surface area in cm²?|长方体尺寸{a} × {b} × {c} cm。表面积多少 cm²？' if mode else f'Box {a} × {b} × {c} cm. Volume in cm³?|长方体尺寸{a} × {b} × {c} cm。体积多少 cm³？','Sum three pairs of faces for surface area. Stack equal layers for volume.|表面积算三对面，体积算每层个数乘层数。',2*(a*b+b*c+a*c) if mode else a*b*c,f'2 × ({a*b} + {b*c} + {a*c})' if mode else f'{a} × {b} × {c} = {a*b} × {c}',a*b,a+b+c)
    if code==1102:
        return calc(f'Paint all faces of an {a} × {a} × {a} cube. How many unit cubes have exactly two painted faces?|给{a} × {a} × {a}的大正方体表面涂色。恰好两面涂色的小方块有几个？','Count edge cubes except corners.|数棱上的小方块，去掉顶点。',12*(a-2),f'12 × ({a} − 2) = 12 × {a-2}',12*a,8)
    if code==1105:
        a+=b
        return choose(f'Compare leaf length-to-width ratios {a}:{b} □ {a+c}:{b+1}.|比较两片树叶的长宽比 {a}:{b} □ {a+c}:{b+1}。','Compare length per unit width.|比较每单位宽对应的长度。',compare,1+(a>b*c)-(a<b*c),f'{a} × {b+1} □ {b} × {a+c}')
    if code==1106:
        return calc(f'One large bag holds as much as {b} small bags. One large and {c} small hold {a*(b+c)} gems. How many per small bag?|一大袋相当于{b}小袋。一大袋和{c}小袋共{a*(b+c)}颗，每小袋几颗？','Replace the large bag first.|先把大袋替换成小袋。',a,f'{a*(b+c)} ÷ ({b} + {c}) = {a*(b+c)} ÷ {b+c}',a*b,b+c)
    if code in (1108,1109,1110,1201,1211):
        if code==1108:return calc(f'{10*a}% of {10*b} seats are filled. How many seats are occupied?|{10*a}%的座位有人坐，共{10*b}个座位。坐了多少人？','Multiply capacity by the percentage.|总座位乘百分率。',a*b,f'{10*b} × {a}/10',10*b-a*b,10*a*b)
        if code==1109:return calc(f'{a*b} of {10*b} homes have internet. What percent have access?|{a*b}户已联网，共{10*b}户，联网率是百分之几？','Divide connected homes by all homes.|联网户数除以总户数。',10*a,f'{a*b} ÷ {10*b} = {a}/10 → {10*a}%',100-10*a,a)
        if code==1110:return calc(f'Red to blue is {a}:{10-a}. What percent are red?|红蓝之比为{a}:{10-a}。红色占百分之几？','Divide by the sum of both parts.|红色份数除以总份数。',10*a,f'{a} ÷ ({a} + {10-a}) = {a}/10 → {10*a}%',100-10*a,a)
        if code==1201:return calc(f'The pie shows {10*b} votes. How many are in the shaded sector?|扇形图表示{10*b}票，深色部分有几票？','Multiply the total by the share.|总票数乘占比。',a*b,f'{10*b} × {10*a}% = {b} × {a}',10*b-a*b,a)
        return calc('Spin once uniformly. Probability of the light sector as a fraction?|均匀转动一次，指向浅色部分的可能性用分数怎么表示？','Use the remaining share.|用整体减去深色占比。',F(10-a,10),f'1 − {10*a}% = {100-10*a}%',F(a,10),F(1,a))
    if code==1203:
        return calc(f'A:B = {a}:{b}. Total {c*(a+b)}. Find A.|A:B = {a}:{b}，共{c*(a+b)}，求A。','Divide by total parts. Multiply by A’s parts.|先求每份，再乘A的份数。',a*c,f'{c*(a+b)} ÷ {a+b} × {a} = {c} × {a}',b*c,c)
    if code==1204:
        return calc(f'Scale 1:{100*b}. Map distance {a} cm. Real distance in m?|比例尺1:{100*b}，图上{a} cm，实际多少 m？','Multiply by the scale denominator. Convert cm to m.|乘比例尺分母，再把 cm 换成 m。',a*b,f'{a} × {100*b} ÷ 100 = {a*b*100} ÷ 100',a*b*100,a+b)
    if code==1205:
        return calc(f'All side lengths grow by a factor of {a}. Area multiplier?|所有边长变成原来的{a}倍。面积变成几倍？','Scale both dimensions.|长和宽都扩大。',a*a,f'{a} × {a}',a,2*a)
    if code==1206:
        a=n(3,8)*10
        return choose(f'From O, travel {a}° east of north for {b} km. Choose the point.|从O向北偏东{a}°走{b} km，选出终点。','Measure clockwise from north, then check distance.|从北顺时针量角，再核对距离。',['A','B','C'],c%3,f'↑ ↻ {a}° → {b} km')
    if code==1207:
        return choose('What relationship fits the table?|表中两行数据成什么比例？','Test y ÷ x and x × y.|分别检查 y ÷ x 和 x × y。',['Direct|正比例','Inverse|反比例','Neither|都不是'],mode,f'x × y = {6*a}' if mode else f'y ÷ x = {a}')
    if code==1208:
        return calc(f'A {b} m pole casts a {c} m shadow. A tree nearby casts a {a*c} m shadow at the same time on level ground. Height in m?|{b} m高的杆影长{c} m。同一时刻同一平地上树影长{a*c} m。树高多少 m？','Equal sun angle gives the same height-to-shadow ratio.|同一时刻，高与影长的比相等。',a*b,f'{a*c} ÷ {c} × {b} = {a} × {b}',a*c,b*c)
    if code==1210:
        return calc(f'From ({a},{b}) move east to ({a+c},{b}). Each grid step is {b} m. Distance in m?|从({a},{b})向东到({a+c},{b})，每格{b} m，走了多少 m？','Find the change in column, then convert.|先求列数差，再换算。',b*c,f'({a+c} − {a}) × {b} = {c} × {b}',c,a*b)
    if code==1212:
        return calc(f'{a} visitors. Singles cost ¥{b*10} each. A group pass for up to {b} costs ¥{c*10}. Buy at most one pass. Minimum cost in yuan?|{a}人出游，单票每人¥{b*10}，团票可供最多{b}人使用，每张¥{c*10}，限买一张团票。最低费用多少元？','Compare all singles with a pass plus remaining singles.|比较全买单票与团票加补票。',min(a*b,c+max(0,a-b)*b)*10,f'{a*b*10} ↔ {c*10} + {max(0,a-b)} × {10*b}',a*b*10,c*10+max(0,a-b)*10*b,c*10)
    if code==1213:
        a=n(11,65)
        scale=next(s for s in (2,4,8) if a<=s*10)
        return choose(f'Draw a {a} m wall on a 10 cm strip. Which scale gives the longest drawing that fits?|{a} m的墙要画在10 cm纸条上。哪个比例尺能画下且画得最长？', 'Convert to cm and divide by each denominator.|先换成 cm，再分别除以比例尺分母。',['1:200','1:400','1:800'],[2,4,8].index(scale),' / '.join(f'{D(a)/s} cm' for s in (2,4,8)))
    raise ValueError(code)
