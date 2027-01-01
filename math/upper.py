"""Grades 3–4. Keep operands in the model for the independent verifier."""
from fractions import Fraction
from decimal import Decimal

def quest(code,i,r,ask,pick):
    n=r.randint
    a,b,c=n(3,9),n(2,8),n(2,6)
    def model(*xs):return ['quest',code,*xs]
    def num(x,y,z,p,h,value,steps,*wrong):
        return ask(p,h,value,steps,model(x,y,z),wrong)
    if code in (501,601,803):
        a=n(101 if code==803 else 12,98 if code==601 else 499)
        b=n(2,9) if code==501 else n(12,69)
        x=a//10*10 if code==501 else b//10*10
        y,z=(a-x,b) if code==501 else (b-x,a)
        if code==803 and i%3==1:
            u,v=(a+50)//100*100,(b+5)//10*10
            return num(a,b,1,f'Estimate {a} × {b}. Round to hundreds and tens respectively.|估算 {a} × {b}。分别四舍五入到百位和十位。','Round each factor first.|先分别取近似数。',u*v,f'{a} ≈ {u}, {b} ≈ {v} → {u} × {v}',u*(v+10),(u+100)*v)
        return num(a,b,0,f'{a} × {b} = ?','Split into tens and ones. Add both products.|分成整十数和个位数，两个积相加。',a*b,f'{x} × {z} + {y} × {z} = {x*z} + {y*z}',x*z,y*z)
    if code in (502,603,701):
        unit,small=('kg','g') if code==502 else ('L','mL') if code==701 else [('km','m'),('t','kg')][i%2]
        b=n(1,9)*100
        h=f'1 {unit} = 1000 {small}. Multiply, then add.|1 {unit} = 1000 {small}。先乘再加。'
        if code==502 and i%3==1:
            return num(a,b,1,f'{a} bags of {b} g each. Total mass to the nearest kg? (Round halves up.)|{a}袋各{b} g，合计约几 kg？四舍五入到整千克。',h.split('.')[0]+'|1 kg = 1000 g。',(a*b+500)//1000,f'{a} × {b} = {a*b} g → {Decimal(a*b)/1000} kg',a*b,a*b//100)
        p=f'{a} {unit} + {b} {small} = ? {small}'
        if code==701:p=f'Add the liquid in the cup to {a} L. Total in mL?|把杯中的液体加入{a} L水里，共多少 mL？'
        return num(a,b,int(unit=='t'),p,h,a*1000+b,f'{a} × 1000 + {b} = {a*1000} + {b}',a*100+b,a+b)
    if code in (503,608,613,812):
        if code==503:return num(a,b,0,f'Rectangle {a} cm by {b} cm. Perimeter in cm?|长方形长宽为{a} cm 和 {b} cm，周长多少 cm？','Count each side twice.|长和宽各有两条。',2*(a+b),f'({a} + {b}) × 2 = {a+b} × 2',a+b,a*b)
        c=0 if code==608 else c
        return num(a,b,c,f'Adjacent strips of widths {a} and {c} cm, both {b} cm high. Total area in cm²?|两条相邻长方形宽{a}和{c} cm，高均为{b} cm，总面积多少 cm²？' if c else f'{a} cm by {b} cm. Area in cm²?|长{a} cm，宽{b} cm，面积是多少 cm²？','Combine widths, then multiply by height.|先合并宽度，再乘高。',(a+c)*b,f'({a} + {c}) × {b} = {a*b} + {c*b}' if c else f'{b} × {a} = '+' + '.join([str(a)]*b),a*b,2*(a+b+c))
    if code==504:
        a=max(a,4)
        return num(a,2,0,f'Compare {2*a} unit tiles in a row with a 2 × {a} block. How much longer is the row’s perimeter?|{2*a}个单位方格排成一行，比拼成2 × {a}的长方形周长多多少？','Only count outside edges. Subtract the shorter perimeter.|只数外边，两个周长相减。',2*a-2,f'2 × ({2*a} + 1) − 2 × ({a} + 2) = {4*a+2} − {2*a+4}',2*a,4*a+2)
    if code in (505,702):
        b=n(2,9) if code==505 else n(12,39)
        a=b*n(11,999//b)
        t=(a//b)//10*10
        return num(a,b,0,f'{a} ÷ {b} = ?','Try whole tens, then divide the rest. Multiply to check.|先试商整十数，余下的再除，最后乘回去验算。',a//b,f'{a} − {b} × {t} = {a-b*t} → {t} + {(a-b*t)//b} = {a//b} → {a//b} × {b} = {a}',a//b+10,a//b%10)
    if code in (506,604,707):
        if code==604:return num(a,b,c,f'After selling {a} stones, {b} bags of {c} remain. How many at first?|卖出{a}颗石子，还剩{b}袋，每袋{c}颗。原有几颗？','Find what remains and add back the sale.|先算剩下的，再加回卖出的。',a+b*c,f'{b} × {c} + {a} = {b*c} + {a}',b*c,abs(b*c-a))
        return num(a,b,c,f'{a} trays hold {b} gems each. Remove {c} gems in total. How many remain?|{a}盘宝石，每盘{b}颗，一共取走{c}颗。还剩几颗？','Multiply for the total. Subtract once.|盘数乘每盘数量，再减一次。',a*b-c,f'{a} × {b} − {c} = {a*b} − {c}',a*b,a*b+c)
    if code==507:
        return num(a,b,0,f'{a} straight gaps of {b} m each. A post at each end and each join. How many posts?|直路分成{a}段，每段{b}米，端点和连接处各立一根柱子。需要几根？','Start with a post. Each gap adds one.|起点有一根，每段再添一根。',a+1,f'1 + {a}',a,a-1)
    if code==508:
        j=i%3
        return pick(['Move right without turning. Which motion?|不转向，往右移动，是什么运动？','Spin around a pin. Which motion?|绕钉子转动，是什么运动？','Fold across a line to match halves. What property?|沿直线对折两半重合，有什么性质？'][j],'Check direction, pivot or fold.|看方向、固定点或折痕。',['Translation|平移','Rotation|旋转','Line symmetry|轴对称'],j,['Same direction and distance|方向、距离相同','A fixed center|中心不动','Matching mirror halves|两边镜像重合'][j],model(j,0,0))
    if code in (509,510,511,609):
        a=n(3,10);b=n(1,a-1)
        if code==509:return ask('What fraction of this strip is shaded? Keep the shown denominator.|涂色部分占整条的几分之几？用图中等份数作分母。','Count equal parts, then colored parts.|先数总份数，再数涂色份数。',f'{b}/{a}',f'{b} ÷ {a}',model(a,b,0),[f'{a}/{b}',f'{b}/{a+1}'])
        if code==510:
            c=n(1,a-1)
            return pick(f'{b}/{a} □ {c}/{a}','Compare colored lengths with identical wholes.|整条等长，比较涂色长度。',['<','=','>'],1+(b>c)-(b<c),f'{b} ? {c}',model(a,b,c))
        return num(a,b,c,f'{c} boxes of {a} stones. How many stones are {b}/{a} of all stones?|{c}盒石子，每盒{a}颗。总数的{b}/{a}是几颗？','Find the total, divide into equal groups, then take groups.|算总数，平均分，再取相应份数。',int(Fraction(b,a)*a*c),f'{c} × {a} = {a*c} → {a*c} ÷ {a} × {b}',a*c,c)
    if code==602:
        return num(a,b,c,f'{a} × {b} = {a*b}. Find {a} × ({b} + {c}).|已知 {a} × {b} = {a*b}，求 {a} × ({b} + {c})。','Each new group adds the same amount.|每多一组，就多一份相同的数量。',a*(b+c),f'{a*b} + {a} × {c} = {a*b} + {a*c}',a*b+c,a*b)
    if code in (605,709):
        if code==605:return num(a,b,c,f'{a} + {b} × {c} = ?','Multiply before adding.|先乘后加。',a+b*c,f'{b} × {c} = {b*c} → {a} + {b*c}',(a+b)*c,b*c)
        return num(a,b,c,f'[{a} + ({b} + {c}) × 2] × 3 = ?','Work from the inner brackets outward.|先小括号，再中括号，最后乘。',3*(a+2*(b+c)),f'({a} + {b+c} × 2) × 3 = {a+2*(b+c)} × 3',6*(a+b+c),a+6*(b+c))
    if code==606:
        a=n(1,5);b=6-a;c=n(1,3);d=4-c
        return ask('Which expression makes 24?|哪个算式得到24？','Look for factors 6 and 4.|试着凑成6和4。',f'({a}+{b})×({c}+{d})','6 × 4 = 24',model(a,b,c),[f'{a}+{b}+{c}+{d}',f'({a}+{b})×{c}+{d}'])
    if code==607:
        a=n(1,27);b=n(1,20)
        return num(a,b,0,f'From April {a} to May {b}, counting both dates. How many days?|从四月{a}日到五月{b}日（含首尾）共几天？','April has 30 days. Include the starting day.|四月有30天，包括起始日。',31-a+b,f'30 − {a} + 1 = {31-a} → {31-a} + {b}',30-a+b,32-a+b)
    if code==610:
        a=n(1,99)
        return ask(f'{a}/10 = ?','Move the decimal point one place left.|小数点向左移动一位。',str(Decimal(a)/10),f'{a} ÷ 10',model(a,10,0),[str(a),str(Decimal(a)/100)])

    if code in (611,612,705,706,711,712):
        a=n(3,12);b=n(1,a-1)
        if code==705:
            return num(a,b,0,'Plot A and B. Each block stands for 2 votes. How many blocks for A?|画出A、B的条形图。每格2票，A要画几格？','Divide votes by the scale.|票数除以每格票数。',a,f'{2*a} ÷ 2',2*a,b)
        if code==712:return num(a,b,c,f'Each crate holds {c} stones. The chart shows crates. How many stones altogether?|图中是箱数，每箱{c}颗石子。共有几颗？','Add the bars, then multiply.|柱子数值相加，再乘每箱颗数。',(a+b)*c,f'({a} + {b}) × {c} = {a+b} × {c}',a+b,a*c)
        p={611:'How many more votes for A than B?|A比B多几票？',612:'How many minutes faster is route B than A?|路线B比A快几分钟？',706:'A is after exercise, B before. How much did the pulse rise in beats per minute?|A是运动后，B是运动前。每分钟心跳增加几次？',711:'A and B are distances in cm down two ramps. How many cm farther did the ball roll on A?|两种坡度下小球滚动的距离如图，单位 cm。A坡比B坡多滚多少 cm？'}[code]
        if code==706:a+=80;b+=80
        return num(a,b,0,p,'Match labels, then subtract the smaller reading.|对准标签，用大数减小数。',a-b,f'A − B = {a} − {b}',a+b,b)
    if code==703:
        a=n(3,6);b=n(7,55)
        return num(a,b,0,f'Colors 1 through {a} repeat. Starting at 1, which color is at position {b}?|颜色编号1到{a}循环排列。从1开始，第{b}个是什么编号？','Zero remainder means the last color.|余数为零就选一轮的最后一个。',1+(b-1)%a,f'{b} = {a} × {b//a} + {b%a}',1+b%a,1+(b-2)%a)
    if code==704:
        a=n(2,5);b=n(2,5);c=i%3
        return num(a,b,c,['How many squares in the front view?|从正面看有几个方格？','How many squares from the side?|从侧面看有几个方格？','How many squares from above?|从上面看有几个方格？'][c],'A solid wall one cube deep. Count visible faces from the chosen direction.|方块墙只有一层厚，从指定方向数看到的方格。',[a*b,b,a][c],[f'{a} × {b}',f'1 × {b}',f'{a} × 1'][c],a*b,b,a)
    if code==708:
        return pick(f'Random draw from {a} red and {b} blue identical-size beads. Which is more likely?|从{a}颗红珠和{b}颗蓝珠中任摸一颗，珠子大小相同。哪种更可能？','Compare counts when each bead is equally likely.|每颗机会相同，比较数量。',['Red|红色','Same chance|一样可能','Blue|蓝色'],1+(a<b)-(a>b),f'{a} : {b}',model(a,b,0))
    if code==710:
        a=[0,45,90][i%3]
        return pick('What is the relationship between these lines?|图中两条直线有什么关系？','Check the smaller angle. Parallel lines never meet.|看较小的夹角。平行线永不相交。',['Parallel|平行','Intersect at 45°|相交成45°','Perpendicular|垂直'],a//45,f'{a}°',model(a,0,0))
    if code==801:
        a=n(1,5);b=n(1,5);c=i%3
        p=[f'Move ({a},{b}) right 2 units.|将点({a},{b})向右平移2格。',
           f'Rotate ({a},{b}) around (0,6) counterclockwise by 90°.|将点({a},{b})绕(0,6)逆时针旋转90°。',
           f'Reflect ({a},{b}) across column 6.|将点({a},{b})沿第6列对称翻折。']
        x,y=[(a+2,b),(6-b,6+a),(12-a,b)][c]
        return ask(p[c],['Only the column changes.|只变列数。','Turn the downward distance to the right and the rightward distance up.|向下的距离转向右，向右的距离转向上。','Keep the distance to column 6.|到第6列的距离不变。'][c],f'({x},{y})',[f'{a}+2={x}',f'6−{b}={x}, 6+{a}={y}',f'6+(6−{a})={x}'][c],model(a,b,c),[f'({a},{b})',f'({x},{y+1})'])
    if code==802:
        a=n(12,98);b=n(1,9999)
        return num(a,b,0,f'Round {a*10000+b} to the nearest 10000 (half up).|把{a*10000+b}四舍五入到最接近的10000的倍数。','Group from the right in fours. Check the thousands digit.|从右往左每四位分级，观察千位。',(a+(b>=5000))*10000,f'{a} × 10000 + {b} → {b//1000} '+('≥' if b>=5000 else '<')+' 5',a*10000,(a+1)*10000,(a-1)*10000)
    if code==804:
        a=n(2,8)
        return num(a,b,0,f'Calculator check: {a} × 11 = {a*11}. What is {a} × 111?|用计算器核对：{a} × 11 = {a*11}。求 {a} × 111。','Add the hundreds contribution.|再加上百位部分。',a*111,f'{a} × 100 + {a*11} = {a*100} + {a*11}',a*11,a*101)
    if code==805:
        return num(a,100,0,f'100 sheets weigh {a}00 g. Estimate the mass of 100000000 sheets in kg.|100张纸重{a}00 g。估计100000000张纸重多少 kg？','Scale up by batches and convert grams to kilograms.|按批放大，再把克换算成千克。',a*100000,f'100000000 ÷ 100 = 1000000 → {a}00 × 1000000 ÷ 1000',a*10000,a*1000000)
    if code==806:
        return num(a*2+b,b,0,f'A and B have {2*a+b} stones together. A has {b} more. How many does A have?|A、B共有{2*a+b}颗石子，A比B多{b}颗。A有几颗？','Remove the extra, halve, then restore it.|去掉多的，平分后再加回来。',a+b,f'({2*a+b} − {b}) ÷ 2 = {a} → {a} + {b}',a,a*2+b)
    if code==807:
        return num(a,b,100-b,f'{a} × {b} + {a} × {100-b} = ?','Factor out the common multiplier.|提取相同的乘数。',100*a,f'{a} × ({b} + {100-b}) = {a} × 100',100+a,a*(100-b))
    if code==808:
        j=i%3
        return pick('Identify the shape.|辨认图形。','Count parallel pairs or check equal sides and angles.|数平行边的组数，或看等边和等角。',['Equilateral triangle|等边三角形','Parallelogram|平行四边形','Trapezoid|梯形'],j,['3 equal sides, each angle 60°|3边等长，每个角60°','2 parallel pairs|2组对边平行','1 parallel pair|只有1组对边平行'][j],model(j,0,0))
    if code==809:
        a=n(4,9)
        return num(a,0,0,f'Sum of interior angles in degrees for a convex polygon with {a} sides?|凸多边形有{a}条边，内角和是多少度？','Draw diagonals from one vertex. Each triangle contributes 180°.|从一个顶点连对角线，每个三角形贡献180°。',(a-2)*180,f'{a} − 2 = {a-2} → {a-2} × 180',a*180,(a-1)*180)
    if code==810:
        b=a%8+1
        return ask('Where is the star (column, row)?|星星在哪个位置（列，行）？','Read across first, then up.|先读列，再读行。',f'({a},{b})',f'→ {a}, ↑ {b}',model(a,b,0),[f'({b},{a})',f'({a},{b+1})'])
    if code==811:
        a,b,c=r.sample(range(11,99),3)
        return num(a,b,c,f'Code {a}{b}{c} uses two digits each for zone, shelf and bin. Which shelf?|编码{a}{b}{c}依次用两位表示区域、货架、箱号。货架号是多少？','Group in pairs. Read the middle pair.|每两位一组，读中间一组。',b,f'{a} · {b} · {c}',a,c)
    raise ValueError(code)
