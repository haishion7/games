// Visuals are generated from the same operands as each localized question.
function illustration(row){
 const [type,a,b,c]=row.model
 if(['array','place','ruler','clock','chart'].includes(type))
  return '<div class="visual">'+diagram(type,a,b)+'</div>'
 const box=html=>'<div class="visual">'+html+'</div>'
 const repeated=(n,t)=>Array.from({length:n},()=>t).join('')
 const badge=n=>'<span class="note">'+n+'</span>'
 const svg=(content,desc)=>box('<svg viewBox="0 0 300 122" role="img" aria-label="'+desc+'">'+content+'</svg>')
 const blue='#167c9e',green='#158679',orange='#ee9b26'
 const path=(d,color=blue)=>'<path fill="'+color+'" stroke="#1e4160" stroke-width="2" d="'+d+'"/>'
 const color=b?orange:green
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="16" fill="#20385b">'+t+'</text>'
 const circle=(x,y,r,col)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'"/>'
 switch(type){
 case 'summit':return box(summitView(row.model))
 case 'quest':return box(questView(row.model))
 case 'digits':return box(row.model.slice(1).map((n,j)=>badge(T(['1000s','100s','10s','1s'],['千','百','十','个'])[j]+' · '+n)).join(''))
 case 'parallel':return svg([0,1,2].map(i=>'<g transform="translate('+100*i+' 10)">'+path(i===a?'M10 72L30 12H90L70 72Z':i===(a+1)%3?'M10 72L30 12H70L90 72Z':'M10 72L50 12L90 72Z',green)+text(50,98,'ABC'[i])+'</g>').join(''),T('One slanted parallelogram, one trapezoid and one triangle','一个斜平行四边形、一个梯形和一个三角形'))
 case 'formula':return box('<b class="equation">'+a+'</b>')
 case 'column':return box('<div class="column">'+a+'<br>'+b+' '+c+'</div>')
 case 'money':return box(badge(a+' '+T(b,c)))
 case 'pay':return box(repeated(a,badge('¥5'))+repeated(b,badge('¥1')))
 case 'segments':return box(repeated(b,'<span class="segment">'+a+'</span>')+' cm')
 case 'break':return box(frame(10)+frame(a-10))
 case 'strips':return box([a,b,c].map((n,i)=>'<div class="strip">'+String.fromCharCode(65+i)+'<span style="width:'+n*8+'%" aria-label="'+n+'"></span></div>').join(''))
 case 'tiles':return box('<div class="tiles">'+[...a].map((v,i)=>'<span style="color:'+[blue,'#a74b22',green][i%3]+'">'+v+'</span>').join('')+'</div>')
 case 'position':return box('<div class="equation">'+[a+'　'+b,b+'　'+a,a+'<br>'+b,b+'<br>'+a][c]+'</div>')
 case 'dots':return box('<div class="dots">'+repeated(a,'<i></i>')+'</div><small>'+T('Rows of 10','每满行10个')+'</small>')
 case 'fruit':return box('<div class="fruit">'+repeated(a,'<i></i>')+repeated(b,'<i class="pear"></i>')+'</div>'+a+' '+(c||'+')+' '+b+' = ?')
 case 'solid':{
  const w=a===3?126:76,x=137-w/2,y=36,h=a===3?60:76
  const shapes=path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',blue)+path('M'+x+' '+y+'l26 -23h'+w+'l-26 23Z','#91e0d2')+path('M'+(x+w)+' '+y+'l26 -23v'+h+'l-26 23Z','#225273')
  return svg(a===1?circle(150,61,52,blue)+circle(135,44,17,'#83dce1'):a===2?path('M96 24V97 A54 17 0 0 0 204 97 V24Z')+'<ellipse cx="150" cy="24" rx="54" ry="17" fill="#8ee6d6" stroke="#173751" stroke-width="2"/>':shapes,
   T(['All square faces','Curved all around','Two circular ends','Long box'][a],['六个面都是正方形','整个表面弯曲','两端是圆形','长盒子'][a]))
 }
 case 'polygon':{
  const pts=Array.from({length:a},(_,i)=>{const t=2*Math.PI*i/a+b/60;return [150+53*Math.sin(t),61-53*Math.cos(t)]})
  return svg(path('M'+pts.join('L')+'Z',green)+circle(...pts[0],6,orange),T(a+' edges',a+'条边'))
 }
 case 'tangram':{
  const [u,v]=[['M100 11H200L100 111Z','M200 11V111H100Z'],['M150 11L50 111H150Z','M150 11L250 111H150Z'],['M150 11H250L150 111Z','M150 11L50 111H150Z']][a]
  return svg('<g transform="rotate('+(b?180:0)+' 150 61)">'+path(u,green)+path(v,orange)+'<path stroke="white" stroke-dasharray="5 4" stroke-width="3" d="'+(a?'M150 11V111':'M200 11L100 111')+'"/></g>',T(['Four square corners','Three sides','Slanted with parallel sides'][a],['四个直角','三条边','斜的，两组对边平行'][a]))
 }
 case 'cart':{
  const car=side=>side?path('M0 70V42H17L30 20H70L85 42H108V70Z',color)+path('M25 42L35 25H68L78 42Z','#ccf1ff')+circle(22,71,11,'#263850')+circle(86,71,11,'#263850')+circle(100,54,6,'white')+circle(7,54,5,'#ca3341'):path('M15 70V42L23 20H85L93 42V70Z',color)+path('M22 42L28 25H80L86 42Z','#ccf1ff')+circle(30,57,7,a?'#ca3341':'white')+circle(78,57,7,a?'#ca3341':'white')
  return svg('<g transform="translate(10 8)">'+car(true)+'</g>'+text(63,110,T('Front →','车头 →'))+'<g transform="translate(170 8)">'+car(a===1)+'</g>',T(['White headlights','Two wheels','Red lights'][a],['白色前灯','两个轮子','红色尾灯'][a]))
 }
 case 'compass':{
  const [dx,dy]=[[0,-1],[1,0],[0,1],[-1,0],[1,-1],[1,1],[-1,1],[-1,-1]][a]
  return svg(path('M130 74L150 44L170 74Z',orange)+(b?path('M137 24L150 4L163 24Z',green)+path('M148 24H152V33H148Z','#775338')+text(190,22,T('Tree','树')):text(32,21,T('N ↑','北 ↑')))+'<g transform="translate('+(150+dx*72)+' '+(60+dy*42)+')">'+path('M-4 14V-13L17 -6L-4 1','#ed5042')+'</g>',T('Flag offset '+dx+', '+(-dy),'旗子横向、向上偏移 '+dx+'，'+(-dy)))
 }
 case 'angle':return svg('<path fill="none" stroke="'+blue+'" stroke-width="5" d="M226 101H146L'+(146+b*Math.cos(a*Math.PI/180))+' '+(101-b*Math.sin(a*Math.PI/180))+'"/>'+path('M54 68H84V98H54Z','#fae1a2'),T('Angle beside a square corner: '+a+' degrees','与方角比较，角度为'+a+'度'))
 }
 throw Error('Unknown model '+type)
}
function choicesFor(row,attr,cls){
 const values=row.labels?['0','1','2']:[row.answer,...row.distractors.map(d=>d.value)]
 if(!row.labels)values.push(...values.splice(0,(row.seed+Number(row.id.split('.').pop())*7+ids.indexOf(row.skill))%3))
 return values.map(v=>'<button class="'+cls+'" data-'+attr+'="'+v+'">'+(row.labels?tr(row.labels[v]):v)+'</button>').join('')
}
function example(index){
 const id=ids[index],row=chapters[id].example||bank[id][2]
 return '<details class="example" '+(index>=6?'open':'')+'><summary>'+T('Worked example','例题讲解')+'</summary><p>'+tr(row.prompt)+'</p>'+modelFor(index,row)+'<p class="good">'+tr(row.explanation)+'</p></details>'
}
const books=['g1t1','g1t2','g2t1','g2t2','g3t1','g3t2','g4t1','g4t2','g5t1','g5t2','g6t1','g6t2']
function bookName(i){return T('Grade '+(1+(i>>1))+' · Term '+(i%2+1),['一年级上册','一年级下册','二年级上册','二年级下册','三年级上册','三年级下册','四年级上册','四年级下册','五年级上册','五年级下册','六年级上册','六年级下册'][i])}
function worldName(i){return i>=10?T('Diamond Sky','钻石天穹'):i>=8?T('Ruby Canyon','红宝峡谷'):i>=6?T('Sapphire Ridge','蓝宝石峰'):i>=4?T('Amethyst Lagoon','紫晶湖'):i<2?T('Dawn Valley','晨光矿谷'):T('Green Cavern','铜绿洞厅')}
function trail(){
 const id=ids[k],book=chapters[id].book,semester=books.indexOf(book)
 const list=order.filter(v=>chapters[v].book===book)
 const count=list.filter(v=>db.skills[v]?.won===3).length
 return '<div class="trail"><button id="atlas">'+T('Explore map','查看地图')+' ↗</button><label>'+T('World map','世界地图')+' <select id="book">'+books.map((b,i)=>'<option value="'+i+'" '+(i===semester?'selected':'')+'>'+bookName(i)+'</option>').join('')+'</select></label><div class="pathway">'+list.map((v,j)=>{
 const i=ids.indexOf(v),done=db.skills[v]?.won===3
 return '<button data-skill="'+i+'" aria-pressed="'+(v===id)+'" class="'+(v===id?'active':done?'mastered':'')+'"><b>'+(done?'✓':String(j+1).padStart(2,'0'))+'</b>'+names[i]+'</button>'
 }).join('')+'</div><small>'+T('Boss wins','已过首领')+' '+count+' / '+list.length+'</small>'+
 (chapters[id].prerequisites.length?'<button id="prep">'+T('Review prerequisites','先修复习')+' · '+chapters[id].prerequisites.length+'</button>':'')+
 (semester>=8?'<button id="finalBoss">♛ '+T('Cumulative boss','累计首领')+' '+(db.crowns?.[book]?'✓':'')+'</button>':'')+(order.some(v=>db.skills[v]?.won)?'<button id="mix">'+T('Mixed review','综合复习')+'</button>':'')+'</div>'
}
function navigate(i){
 delete db.lab;delete db.spaced
 select(i)
 $('article').scrollIntoView({block:'nearest'})
 $('article').tabIndex=-1;$('article').focus({preventScroll:true})
}
function atlas(book){
 const d=$('dialog'),levels=order.filter(id=>chapters[id].book===books[book])
 d.className=''
 d.setAttribute('aria-label',bookName(book))
 const pts=levels.map((id,i)=>[20+((Math.floor(i/3)%2)?2-i%3:i%3)*30,43+Math.floor(i/3)*67])
 const height=pts.at(-1)[1]+48
 d.innerHTML='<div class="row"><button id="prevTerm" '+(book===0?'disabled':'')+' aria-label="'+T('Previous term','上册地图')+'">◀</button><b>'+bookName(book)+'</b><button id="nextTerm" '+(book===books.length-1?'disabled':'')+' aria-label="'+T('Next term','下册地图')+'">▶</button></div><h2>'+worldName(book)+'</h2>'+
 '<div class="atlas '+(book>=10?'sky':book>=8?'canyon':book>=6?'ridge':book>=4?'lagoon':book>=2?'mine':'')+'" style="height:'+height+'px"><svg viewBox="0 0 100 '+height+'" preserveAspectRatio="none"><polyline points="'+pts.map(v=>v.join(',')).join(' ')+'" stroke="#ffda79" fill="none" stroke-width="2" stroke-dasharray="3 2"/></svg>'+
 levels.map((id,i)=>'<button class="'+(db.skills[id]?.won===3?'mastered':id===ids[k]?'active':'')+'" style="left:'+pts[i][0]+'%;top:'+pts[i][1]+'px" aria-label="'+names[ids.indexOf(id)]+'" data-node="'+ids.indexOf(id)+'">'+(db.skills[id]?.won===3?'✓':i+1)+'</button>').join('')+'</div><p id="destination" role="status">'+T('Pick a stop to visit its lesson.','点选站点进入课程。')+'</p><form method="dialog"><button>'+T('Close','关闭')+'</button></form>'
 for(const el of d.querySelectorAll('[data-node]')){
  el.onfocus=el.onmouseenter=()=>$('#destination').textContent=names[+el.dataset.node]
  el.onclick=()=>{d.close();navigate(+el.dataset.node)}
 }
 $('#prevTerm').onclick=()=>atlas(book-1)
 $('#nextTerm').onclick=()=>atlas(book+1)
 if(!d.open)d.showModal()
 d.scrollTop=0
}

// Numbers come from Python. Explorations are separate from the graded response.
function questView([_,code,a,b,c]){
 const range=n=>Array.from({length:n},(_,i)=>i)
 const strip=(m,n)=>'<div class="parts">'+range(n).map(i=>'<i class="'+(i<m?'filled':'')+'"></i>').join('')+'</div>'
 const svg=(body,desc,h=130)=>'<svg viewBox="0 0 300 '+h+'" role="img" aria-label="'+desc+'">'+body+'</svg>'
 const line=(x,y,u,v,color='#246386',w=2)=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+color+'" stroke-width="'+w+'"/>'
 const dot=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#c54115"/>'
 const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" fill="#123553">'+t+'</text>'
 const table=(labels,vals)=>'<table><tr>'+labels.map(t=>'<th>'+t+'</th>').join('')+'</tr><tr>'+vals.map(t=>'<td>'+t+'</td>').join('')+'</tr></table>'
 const bars=(x,y)=>[x,y].map((v,i)=>'<div class="strip">'+'AB'[i]+'<span style="width:'+65*v/Math.max(x,y)+'%"></span>'+v+'</div>').join('')
 const grid=(x,y,z=0)=>'<div class="squareGrid" style="max-width:'+((x+z)*16)+'px">'+range(y).map(()=>strip(x,x+z)).join('')+'</div>'
 switch(code){
 case 501:case 601:case 803:return '<div class="column">'+a+'<br>× '+b+'</div>'
 case 505:case 702:return a+' ÷ '+b+' = □　→　□ × '+b+' = '+a
 case 502:case 603:case 701:{
  const [big,small]=code===502?['kg','g']:code===701?['L','mL']:c?['t','kg']:['km','m']
  if(code===502&&c)return a+' × '+b+' g'
  return a+' '+big+' + '+(code===701?'?':b)+' '+small+svg('<rect x="102" y="10" width="72" height="110" fill="#fff" stroke="#185465"/><rect x="103" y="'+(120-b*.11)+'" width="70" height="'+b*.11+'" fill="#54bcca"/>'+range(11).map(i=>line(103,120-i*11,i%5?117:136,120-i*11)+(i%5?'':text(213,124-i*11,100*i+' '+small))).join(''),b+' '+small)
 }
 case 503:case 608:case 613:case 812:return grid(a,b,c)
 case 504:return grid(2*a,1)+'<br>'+grid(a,2)
 case 507:return '●'+' ─ ●'.repeat(a)
 case 508:return ['▲ → ▲','▲ ↻ ▶','◀ ┊ ▶'][a]
 case 509:case 510:case 511:case 609:return strip(b,a)+(code===510?'<br>'+strip(c,a):c?'× '+c:'')
 case 610:return Math.floor(a/10)+' + '+strip(a%10,10)
 case 611:case 612:case 706:case 711:case 712:return bars(a,b)
 case 705:return table(['A','B'],[2*a,2*b])
 case 506:case 707:return table(T(['Trays','Per tray','Removed'],['盘数','每盘','取走']),[a,b,c])
 case 604:return table(T(['Sold','Bags left','Per bag'],['卖出','剩余袋数','每袋']),[a,b,c])
 case 607:return '4 / '+a+'　→　4 / 30　→　5 / '+b
 case 602:return a+' × '+b+' + '+a+' × '+c
 case 605:return a+' + ('+b+' × '+c+')'
 case 606:return [a,b,c,4-c].map(v=>'<span class="note">'+v+'</span>').join('')
 case 703:return range(a).map(i=>'<span class="note">'+(i+1)+'</span>').join('')+' …'
 case 704:return svg(range(a).map(i=>range(b).map(j=>{
  const x=78+i*22,y=100-j*19
  return '<g transform="translate('+x+' '+y+')"><path d="M0 0l10 -8h22l-10 8Z" fill="#bfede6" stroke="#164462"/><path d="M22 0l10 -8v19l-10 8Z" fill="#3382a4" stroke="#164462"/><rect width="22" height="19" fill="#77d7c2" stroke="#164462"/></g>'
 }).join('')).join(''),T(a+' wide, '+b+' tall, one deep',a+'列，'+b+'层，一排厚'))
 case 708:return '<span style="color:#b42924">'+'●'.repeat(a)+'</span> <span style="color:#154492">'+'●'.repeat(b)+'</span>'
 case 709:return '['+a+' + ('+b+' + '+c+') × 2] × 3'
 case 710:return svg(line(55,93,245,93)+(!a?line(55,32,245,32):line(a===90?150:120,123,a===90?150:240,3))+text(196,81,a+'°'),a+'°')
 case 801:case 810:return svg(range(13).map(i=>line(46+i*17,10,46+i*17,214,'#9bbaba',1)+line(46,214-17*i,250,214-17*i,'#9bbaba',1)+text(46+17*i,230,i)+text(30,218-17*i,i)).join('')+(code===801&&c===2?line(148,10,148,214):code===801&&c===1?dot(46,112):'')+text(46+17*a,219-17*b,'★'),T('Star at ','星标位于 ')+a+', '+b,238)
 case 802:return a+'　'+String(b).padStart(4,'0')
 case 804:return a+' × 1　→　'+a+' × 11　→　'+a+' × 111'
 case 805:return '100 → '+a+'00 g　·　100000000 → ? kg'
 case 806:return 'A'+strip((a-b)/2,(a+b)/2)+'B<div style="width:'+100*(a-b)/(a+b)+'%">'+strip(1,1)+'</div>'
 case 807:return a+' × ('+b+' + '+c+')'
 case 808:return svg('<path fill="#48b7a0" stroke="#164462" d="'+['M150 10L90 114H210Z','M91 110H193L222 22H120Z','M62 110H238L188 22H112Z'][a]+'"/>',T(['Three equal sides','Two parallel pairs','One parallel pair'],['三边等长','两组平行边','一组平行边'])[a])
 case 809:{
  const pts=range(a).map(i=>[150+57*Math.sin(i*2*Math.PI/a),65-57*Math.cos(i*2*Math.PI/a)])
  return svg('<polygon points="'+pts.join(' ')+'" fill="#a2e9d5" stroke="#145068"/>'+pts.slice(2,-1).map(p=>line(...pts[0],...p)).join(''),a+T(' sides','条边'))
 }
 case 811:return a+' · '+b+' · '+c
 default:throw Error(code)
 }
}
function investigate(row,change){
 if(row.model[0]==='summit')return summitTool(row,change)
 const [,code,a,b,c]=row.model
 const tool={
  501:[T('Multiplier','乘数'),1,9,b,v=>a+' × '+v+' = '+(a*v)],
  601:[T('Multiplier','乘数'),10,99,b,v=>a+' × '+Math.floor(v/10)*10+' + '+a+' × '+v%10+' = '+a*v],
  803:[T('Multiplier','乘数'),10,99,b,v=>a+' × '+v+' = '+a*v],
  505:[T('Quotient','商'),1,Math.ceil(a/b)+5,10,v=>b+' × '+v+' = '+b*v],
  702:[T('Trial quotient','试商'),1,Math.ceil(a/b)+5,10,v=>b+' × '+v+' = '+b*v+'　'+(b*v>a?'＞':b*v<a?'＜':'＝')+' '+a],
  610:[T('Tenths','十分之一的个数'),1,99,a,v=>questView(['',610,v,10,0])+' = '+v+'/10 = '+v/10],
  809:[T('Sides','边数'),3,10,a,v=>questView(['',809,v,0,0])+(v-2)+' × 180° = '+(v-2)*180+'°'],
  804:[T('Key in a digit','输入一位数'),1,9,a,v=>v+' × 111 = '+111*v]
 }[code] || (
 [509,510,511,609].includes(code)?[T('Shaded parts','涂色份数'),0,a,b,v=>questView(['',code,a,v,c])+v+'/'+a]:
 [502,603,701].includes(code)?[T('Scale divisions','刻度格数'),0,10,b/100,v=>questView(['',code,a,100*v,c])+' → '+(a*1000+100*v)+' '+(code===701?'mL':code===502?'g':c?'kg':'m')]:
 [503,608,613,812].includes(code)?[T('Height','高'),1,10,b,v=>questView(['',code,a,v,c])+(code===503?2*(a+v)+' cm':(a+c)*v+' cm²')]:
 [611,612,705,706,711,712].includes(code)?[T('Bar A','A柱'),1,a+5,a,v=>questView(['',611,v,b,0])+(code===705?v+' × 2 = '+2*v:'')]:
 [801,810].includes(code)?[T('Column','列'),1,code===801?5:10,a,v=>{
  const t=[[v+2,b],[6-b,6+v],[12-v,b]][c]
  return questView(['',code,v,b,c])+'('+v+','+b+')'+(code===801?' → ('+t.join(',')+')':'')
 }]:null)
 if(!tool)return ''
 const [label,min,max,value,draw]=tool
 if(change!==undefined)return draw(change)
 return '<div class="explore"><label>'+T('Try it','动手试试')+' · '+label+' <input id="explore" type="range" min="'+min+'" max="'+max+'" value="'+value+'"></label><output>'+draw(value)+'</output></div>'
}

function summitView([_,code,a,b,c,m]){
 const seq=n=>Array.from({length:n},(_,i)=>i)
 const svg=(body,desc)=>'<svg viewBox="0 0 300 150" role="img" aria-label="'+desc+'">'+body+'</svg>'
 const line=(x,y,X,Y,col='#1d6884')=>'<line x1="'+x+'" y1="'+y+'" x2="'+X+'" y2="'+Y+'" stroke="'+col+'" stroke-width="2"/>'
 const txt=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="14" fill="#143553">'+t+'</text>'
 const circle=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f7b559" stroke="#185467" stroke-width="2"/>'
 const strip=(x,n)=>'<div class="parts">'+seq(n).map(i=>'<i class="'+(i<x?'filled':'')+'"></i>').join('')+'</div>'
 const table=rows=>'<table>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</table>'
 const shape=d=>'<path d="'+d+'" fill="#8fd8cb" stroke="#195470" stroke-width="2"/>'
 switch(code){
 case 901:return svg(line(15,75,285,75)+seq(18).map(i=>line(22+i*16,69,22+i*16,81)+txt(22+i*16,100,i-10)).join('')+circle(182-a*16,75,6)+txt(150,45,'→ +'+b),'-'+a+' → +'+b)
 case 902:return svg(shape('M40 116L80 28H'+(80+b*18)+'L'+(40+a*18)+' 116Z')+line(80,28,80,116)+txt(80+b*9,21,b)+txt(40+a*9,137,a)+txt(93,77,c),a+', '+b+', '+c)
 case 903:return a/10+' × '+b+' − '+c
 case 904:case 905:return table([['1','0.1','0.01','0.001'],...[a,b].map(v=>[...String(v).padStart(3,'0'),'0'])])
 case 906:return m?a*c/1000+' ÷ '+c/10:a/100+' × '+c/10
 case 907:return '¥50 − '+c+' × ¥'+a/100
 case 908:return svg([a+b,b,b+c,b].map((v,j)=>{
 const x=55+45*j+25*(j>>1)
 return '<rect x="'+x+'" y="'+(120-v*6)+'" width="30" height="'+v*6+'" fill="'+(j%2?'#a15a30':'#157d81')+'"/>'+txt(x+15,114-v*6,v)+txt(x+15,139,j%2?'B':'A')
 }).join(''),[a+b,b,b+c,b].join(', '))
 case 909:return 'x + y = '+a+'　·　x × y'
 case 910:return '□ × x + '+b
 case 911:return svg(seq(a).map(i=>seq(b).map(j=>circle(150+(i-(a-1)/2)*23,75+(j-(b-1)/2)*23,4)).join('')).join(''),a+' × '+b)
 case 912:return 'A = '+a/100+' × '+c
 case 1001:case 1209:return b+'x + '+c+' = '+(a*b+c)
 case 1002:case 1003:{
  const v=code===1002?[a,a+b,a+b+c]:[a,a+b]
  return svg(line(27,125,278,125)+line(27,125,27,10)+v.map((y,i)=>{
   const x=65+85*i
   return (i?line(x-85,125-v[i-1]*5,x,125-y*5):'')+circle(x,125-y*5,4)+txt(x,116-y*5,y)
  }).join('')+seq(3).map(i=>txt(65+85*i,143,'ABC'[i])).join('')+(code===1003?txt(235,62,'?'):''),v.join(' → '))
 }
 case 1004:return a+'　·　'+b
 case 1005:return a+(m?' × ':' + ')+b
 case 1006:case 1007:case 1008:case 1011:case 1103:case 1104:case 1107:
  return strip(a,b)+(code===1008?strip(1,b+c):[1104,1107].includes(code)||code===1006&&m?strip(1,c):'')
 case 1009:return svg(circle(150,75,64)+line(150,75,214,75)+txt(180,68,a+' cm'),'r = '+a)
 case 1010:return svg(shape('M65 25H235V125H65Z')+line(65,25,235,125)+txt(150,19,a)+txt(48,80,b),a+' × '+b)
 case 1101:case 1102:return svg(shape('M62 52H190V127H62Z')+shape('M62 52L107 20H235L190 52Z')+shape('M190 52L235 20V95L190 127Z')+txt(126,145,a)+txt(230,48,code===1101?b:a)+txt(46,95,code===1101?c:a),code===1101?[a,b,c].join(' × '):a+'³')
 case 1105:return table([['A',a,b],['B',a+c,b+1]])
 case 1106:return '□ × ('+b+' + '+c+') = '+a*(b+c)
 case 1108:case 1109:case 1110:return strip(a,10)
 case 1201:case 1211:return '<div class="pie" style="--share:'+10*a+'%"></div><b>■ '+10*a+'%</b>'
 case 1202:return svg(shape(m?'M150 12L80 116H220Z':'M80 34H220V116H80Z')+'<ellipse cx="150" cy="116" rx="70" ry="20" fill="#8ed2de" stroke="#195470"/>'+(m?'':'<ellipse cx="150" cy="34" rx="70" ry="20" fill="#c5ecef" stroke="#195470"/>')+line(150,116,220,116)+line(150,116,150,m?12:34)+txt(184,111,a)+txt(132,80,b),'r = '+a+', h = '+b)
 case 1203:return strip(a,a+b)
 case 1204:return '1 : '+100*b+' = '+a+' : x'
 case 1205:return '1 × 1　→　'+a+' × '+a
 case 1206:{
  const dx=Math.sin(a*Math.PI/180),dy=-Math.cos(a*Math.PI/180)
  const pts=[[dx*90,dy*90],[-dx*90,dy*90],[dx*48,dy*48]]
  return svg(line(150,120,150,15)+txt(150,12,T('N','北'))+txt(150,142,'O')+pts.map(([x,y],j)=>line(150,120,150+x,120+y,'#68989b')+circle(150+x,120+y,4)+txt(150+x+(x<0?-20:20),122+y+(j===2?12:0),'ABC'[(c+j)%3]+' '+(j===2?b-1:b)).replace('font-size="14"','font-size="12"')).join(''),T('North up, distances in km','上北，距离单位千米'))+' km'
 }
 case 1207:return table([['x',1,2,3],['y',...(m?[6*a,3*a,2*a]:[a,2*a,3*a])]])
 case 1208:return b+' : '+c+' = x : '+a*c
 case 1210:return '('+a+', '+b+') → ('+(a+c)+', '+b+')'
 case 1212:return table([['× 1','¥'+b*10],['≤ '+b,'¥'+c*10]])
 case 1213:return a*100+' cm　→　≤ 10 cm'
 default:throw Error(code)
 }
}
function summitTool(row,change){
 const [,code,a,b,c,m]=row.model
 let tool
 if(code===901)tool=[T('Rise','上升'),0,9,b,v=>'−'+a+' + '+v+' = '+(v-a)]
 if(code===1001||code===1209)tool=['x',1,12,a,v=>b+' × '+v+' + '+c+' = '+(v*b+c)+'　'+(v===a?'✓':'≠ '+(a*b+c))]
 if(code===1101)tool=[T('Height','高'),1,10,c,v=>'V = '+a*b*v+' cm³　S = '+2*(a*b+(a+b)*v)+' cm²']
 if([1201,1211,1108,1109,1110].includes(code))tool=[T('Tenths','十分之一的个数'),1,9,a,v=>summitView(['',1201,v,b,c,m])+' = '+v+'/10']
 if([1006,1007,1008,1103,1104,1107,1011].includes(code))tool=[T('Numerator','分子'),0,b,a,v=>summitView(['',code,v,b,c,m])+v+'/'+b+' = '+2*v+'/'+2*b]
 if([904,905,906,912].includes(code))tool=[T('Hundredths','百分之一的个数'),1,999,a,v=>v+' ÷ 100 = '+v/100]
 if(code===1003)tool=[T('Day C','第 C 天'),0,24,a+b,v=>summitView(['',1002,a,b,v-a-b,m])+'　'+(v-a-b)]
 if(code===1203)tool=[T('Per part','每份数量'),1,10,c,v=>'A = '+a*v+'　B = '+b*v+'　A + B = '+(a+b)*v]
 if(code===1213)tool=[T('Scale denominator in hundreds','比例尺分母的百位数'),1,8,2,v=>'1:'+100*v+' → '+a+'/'+v+' cm '+(v*10>=a?'✓':'＞ 10 cm')]
 if(!tool)return ''
 const [name,min,max,start,draw]=tool
 if(change!==undefined)return draw(change)
 return '<div class="explore"><label>'+T('Explore','动手试试')+' · '+name+'<input id="explore" type="range" min="'+min+'" max="'+max+'" value="'+start+'"></label><output>'+draw(start)+'</output></div>'
}
