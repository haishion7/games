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
const books=['g1t1','g1t2','g2t1','g2t2']
function bookName(i){return T('Grade '+(1+(i>>1))+' · Term '+(i%2+1),['一年级上册','一年级下册','二年级上册','二年级下册'][i])}
function worldName(i){return i<2?T('Dawn Valley','晨光矿谷'):T('Green Cavern','铜绿洞厅')}
function trail(){
 const id=ids[k],book=chapters[id].book,semester=books.indexOf(book)
 const list=order.filter(v=>chapters[v].book===book)
 const count=list.filter(v=>db.skills[v]?.won===3).length
 return '<div class="trail"><button id="atlas">'+T('Explore map','查看地图')+' ↗</button><label>'+T('World map','世界地图')+' <select id="book">'+books.map((b,i)=>'<option value="'+i+'" '+(i===semester?'selected':'')+'>'+bookName(i)+'</option>').join('')+'</select></label><div class="pathway">'+list.map((v,j)=>{
 const i=ids.indexOf(v),done=db.skills[v]?.won===3
 return '<button data-skill="'+i+'" aria-pressed="'+(v===id)+'" class="'+(v===id?'active':done?'mastered':'')+'"><b>'+(done?'✓':String(j+1).padStart(2,'0'))+'</b>'+names[i]+'</button>'
 }).join('')+'</div><small>'+T('Boss wins','已过首领')+' '+count+' / '+list.length+'</small></div>'
}
function navigate(i){
 delete db.lab;delete db.spaced
 select(i)
 $('article').scrollIntoView({block:'nearest'})
 $('article').tabIndex=-1;$('article').focus({preventScroll:true})
}
function gallery(){
 const d=$('dialog')
 d.innerHTML='<form method="dialog"><button>'+T('Close','关闭')+'</button></form><h2>'+T('Gem museum','宝石博物馆')+'</h2>'+
 [0,2].map(g=>{
 const levels=order.filter(v=>chapters[v].book[1]===String(1+g/2))
 const medals=[levels.some(v=>db.skills[v]?.won>=1),levels.filter(v=>chapters[v].book.endsWith('1')).every(v=>db.skills[v]?.won>=2),levels.every(v=>db.skills[v]?.won===3)]
 return '<section class="gallery '+(g?'copper':'')+'"><h3>'+worldName(g)+' · '+(g?T('Malachite','孔雀石'):T('Quartz','石英'))+'</h3><p>'+(g?T('Malachite is a green copper carbonate mineral.','孔雀石是一种绿色的含铜碳酸盐矿物。'):T('Quartz is silicon dioxide.','石英的成分是二氧化硅。'))+'</p><div class="row">'+T(['Rough','Polished','Master'],['原石','抛光石','大师展签']).map((n,i)=>'<div class="spec">'+(medals[i]?'<i></i>':'◇ ')+n+'</div>').join('')+'</div><small>'+T('Win one juvenile battle, beat all term 1 adults, then beat every boss in this grade.','首次战胜幼体、上册成年体全胜、全年级首领全胜，依次解锁。')+'</small><details><summary>'+T('Skill trophies','技能藏品')+'</summary>'+levels.map(v=>'<div>'+names[ids.indexOf(v)]+' '+[1,2,3].map(t=>(db.skills[v]?.won||0)>=t?gem:'◇').join(' ')+'</div>').join('')+'</details></section>'
 }).join('')
 d.showModal();d.scrollTop=0
}

function atlas(book){
 const d=$('dialog'),levels=order.filter(id=>chapters[id].book===books[book])
 const pts=levels.map((id,i)=>[20+((Math.floor(i/3)%2)?2-i%3:i%3)*30,43+Math.floor(i/3)*67])
 const height=pts.at(-1)[1]+48
 d.innerHTML='<div class="row"><button id="prevTerm" '+(book===0?'disabled':'')+' aria-label="'+T('Previous term','上册地图')+'">◀</button><b>'+bookName(book)+'</b><button id="nextTerm" '+(book===3?'disabled':'')+' aria-label="'+T('Next term','下册地图')+'">▶</button></div><h2>'+worldName(book)+'</h2>'+
 '<div class="atlas '+(book>=2?'mine':'')+'" style="height:'+height+'px"><svg viewBox="0 0 100 '+height+'" preserveAspectRatio="none"><polyline points="'+pts.map(v=>v.join(',')).join(' ')+'" stroke="#ffda79" fill="none" stroke-width="2" stroke-dasharray="3 2"/></svg>'+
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
