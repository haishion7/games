const cn=document.documentElement.lang==='zh-CN', T=(en,zh)=>cn?zh:en, tr=x=>x[document.documentElement.lang]
let chapters,order
const names=T(['Count crystals','Compare numbers','Split a number','Add & subtract','Tens & ones','Make ten'],['数水晶','比较大小','分与合','十以内加减','十和一','凑十法'])
const phases=T(['Learn','Practice','Juvenile','Adult','Boss'],['学习','练习','幼体','成年体','首领'])
const targets=[0,0,.75,.8,.9], $=s=>document.querySelector(s)
const gem='<i class="gem" aria-hidden="true"></i>'
let key='mathcraft:v1:local',identity
let db={k:0,avatar:0,skills:{}},bank,ids,s,k,q,worker,timer,ready=false,readyForUpdates=false,temporary=false
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{temporary=true}identity.changed(db)}
function select(i){
 db.current=ids[i];k=db.k=i
 s=db.skills[ids[k]]??={phase:0,n:0,score:0,won:0,x:[5,4,3,2,4,0][k]??0,round:0,interval:0}
 render()
}
function frame(blue,gold=0){
 return '<div class="frame" role="img" aria-label="'+T(blue+' blue, '+gold+' gold',blue+'颗蓝色，'+gold+'颗金色')+'">'+
 Array.from({length:10},(_,i)=>'<i>'+(i<blue?gem:i<blue+gold?'<i class="gem gold"></i>':'')+'</i>').join('')+'</div>'
}
function line(x){return '<div class="line">'+Array.from({length:11},(_,i)=>'<span class="'+(i===x?'on':'')+'">'+i+'</span>').join('')+'</div>'}
function split(){
 compute('split',8,s.x,y=>{$('#sum').textContent=s.x+' + '+y+' = 8'})
}
function lesson(){
 if(k>=6){
  const chapter=chapters[ids[k]]
  return '<h1>'+names[k]+'</h1><p>'+tr(chapter.skill)+'</p><p>'+tr(chapter.example.hint)+'</p>'+example(k)+(['quest','summit'].includes(chapter.example.model[0])?investigate(chapter.example):'')+(s.review?'':'<button class="primary" id="go">'+T('Start practice','开始练习')+' →</button>')
 }
 const x=s.x, max=[10,10,8,10,10,3][k]
 const hint=T(['Add or remove crystals. Count each row once. A full row holds five.','Move along the number line. Numbers get bigger to the right. Compare with 6.','Change the blue group. The two groups always make eight.','Start at 4. Hop right to add one or left to take one away.','Keep the full ten. Change the ones in the second frame.','Move three gold gems into the top frame. Seven and three make ten.'],['加减水晶，每行数一次。一行满了就是5颗。','移动数轴上的标记，越往右数越大。和6比一比。','改变蓝色宝石的数量，两种颜色合起来总是8颗。','从4出发，向右一格加1，向左一格减1。','保留满满的一框十，改变第二框的个数。','把3颗金色宝石移到上框。7和3凑成10。'])[k]
 const image=[frame(x),line(x),frame(x,8-x),line(x),frame(10)+frame(x),frame(7,x)+frame(0,5-x)][k]
 const eq=[x+' / 10',x+(x<6?' < ':x>6?' > ':' = ')+'6',x+' + '+(8-x)+' = 8','4 '+(x<4?'− ':'+ ')+Math.abs(x-4)+' = '+x,'10 + '+x+' = '+(10+x),(7+x)+' + '+(5-x)+' = 12'][k]
 return '<h1>'+names[k]+'</h1><p>'+hint+'</p>'+image+'<div class="row"><button id="minus" aria-label="'+T('Decrease','减少')+'" '+(!x?'disabled':'')+'>−</button><b id="sum" aria-live="polite">'+eq+'</b><button id="plus" aria-label="'+T('Increase','增加')+'" '+(x===max?'disabled':'')+'>+</button></div>'+(k<6?example(k):'')+(s.review?'':'<button class="primary" id="go">'+T('Start practice','开始练习')+' →</button>')
}
function modelFor(k,q){
 if(q.model)return illustration(q)
 return k===0?frame(q.a):k===1?line(q.a):k===2?frame(q.b,q.a-q.b):k===3?line(q.a):k===4?frame(10)+frame(q.b):frame(q.a)+frame(0,q.b)
}
function task(){
 const p=s.phase, len=p===1?4:20,goal=Math.ceil(targets[p]*len)
 if(s.n===len){
  const passed=s.score>=goal
  return '<h1>'+(passed?T('Well done!','挑战成功！'):T('Try another round','再练一轮吧'))+'</h1><p>'+T('First try','首次答对')+' '+s.score+' / '+len+(passed&&p>=2?' · '+gem+T(' Collection updated',' 藏品已更新'):'')+'</p><button class="primary" id="finish">'+(passed?(p===4?T('Next skill','下一项技能'):phases[p+1]):T('Retry','重新挑战'))+' →</button>'
 }
 q=bank[ids[k]][((p===1?0:4+(p-2)*20)+s.n+7*s.round)%64]
 const model=modelFor(k,q)
 return '<p>'+(p===1?(s.n<2?T('Guided practice','引导练习'):T('On your own','独立练习')):phases[p])+' · '+(s.n+1)+' / '+len+(p>1?' · '+T('First try','首答')+' '+s.score+' / '+goal:'')+'</p><h1>'+tr(q.prompt)+'</h1>'+model+
 (s.ok?'<p class="good" role="status">'+(p>1?T('Hit! ','击中！'):T('Correct! ','答对了！'))+tr(q.explanation)+'</p><button class="primary" id="next">'+T('Continue','继续')+' →</button>':
 '<div class="row">'+choicesFor(q,'answer','choice')+'</div><button id="hint">'+T('Hint','提示')+'</button><p class="oops" role="status">'+(s.miss?T('Try again. ','再试试。'):'')+(s.miss||s.hint||p===1&&s.n<2?tr(q.hint):'')+'</p>')
}
function render(focus){
 cancelSolve()
 save()
 const semester=books.indexOf(chapters[ids[k]].book)
 const due=ids.filter(id=>db.skills[id]?.due<=Date.now())
 const p=s.phase
 $('header').innerHTML='<strong>'+gem+' '+T('MathCraft','数学矿工')+' <em>'+T('Gem Quest','宝石探险')+'</em></strong><nav><button id="museum">'+T('Museum','博物馆')+' '+ids.reduce((a,id)=>a+(db.skills[id]?.won||0),0)+'/'+ids.length*3+'</button><a href="'+T('cn/','./')+'">'+T('中文','EN')+'</a></nav>'
 identity.mount()
 $('main').innerHTML='<div class="scene"><canvas width="360" height="92" aria-hidden="true"></canvas><div class="badge">'+(db.lab?T('Math lab','数学实验室'):db.spaced?.boss?T('Cumulative boss','累计首领'):db.spaced?T('Recall','间隔复习'):p<2?worldName(semester):phases[p]+' · '+(semester>=10?T('Star Fox','星狐'):semester>=8?T('Ember Cub','火苗熊'):semester>=6?T('Frost Owl','霜羽鸮'):semester>=4?T('Crystal Crab','晶甲蟹'):semester>1?T('Moss Bat','苔藓蝠'):T('Jelly','果冻兽'))+'<progress aria-label="HP" max="20" value="'+(20-s.n-(s.ok?1:0))+'"></progress>')+'</div></div><section><div class="questMenu" role="group" aria-label="'+T('Quest controls','探险选项')+'">'+
 '<button id="lab">✦ '+T('Math lab','数学实验室')+'</button>'+(due.length?'<button class="due" data-due="'+due[0]+'">'+T('Recall','间隔复习')+' · '+due.length+'</button>':'')+
 trail()+
 '<button id="avatar">'+T('Switch miner','切换矿工')+'</button></div><article><div class="tabs">'+phases.map((v,i)=>'<span class="'+(i===p?'now':'')+'">'+v+'</span>').join('')+'</div>'+(p?(s.review?lesson():task())+'<p><button id="review">'+(s.review?T('Resume','返回挑战'):T('Review lesson','复习本课'))+'</button></p>':lesson())+(temporary?'<p>'+T('Session only','仅本次有效')+'</p>':'')+'</article></section>'
 $('#book').onchange=e=>navigate(ids.indexOf(order.find(v=>chapters[v].book===books[+e.target.value])))
 const node=$('[data-skill="'+k+'"]'),track=$('.pathway')
 track.scrollTop=node.offsetTop-track.offsetTop-50
 paint($('canvas'),db.spaced?.boss?4:p,s.ok&&p>1,db.avatar,semester>>1)
 if(!db.lab&&!db.spaced&&s.ok&&p>1)$('canvas').className='hit'
 if(db.lab)lab()
 else if(db.spaced)spaced()
 else if((!p||s.review)&&k===2)split()
 if($('#explore'))$('#explore').oninput=e=>$('.explore output').innerHTML=investigate(chapters[ids[k]].example,+e.target.value)
 if(focus)$(focus)?.focus({preventScroll:true})
}
function accepts(row,value){return (row.accepted||[row.answer]).includes(value)}
document.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||!bank)return
 if(b.dataset.due){
  delete db.lab
  const id=b.dataset.due
  db.spaced={skill:id,index:((db.skills[id].reviews||0)*13+5)%64}
  return render('[data-recall]')
 }
 if(b.dataset.recall&&db.spaced&&!db.spaced.done){
  const r=db.spaced
  if(accepts(bank[r.skill][r.index],b.dataset.recall)){
   r.done=true
   if(r.boss){
    if(!r.miss)r.score++
    if(r.pos===r.queue.length-1&&r.score>=Math.ceil(targets[4]*r.queue.length)){
     db.crowns??={};db.crowns[r.boss]=true
    }
   }else if(db.skills[r.skill])schedule(db.skills[r.skill],!r.miss,Date.now())
  }else r.miss=true
  return render(r.done&&r.queue&&r.pos+1<r.queue.length?'#moreMix':r.done?'#resume':'[data-recall]')
 }
 if(b.dataset.skill)return navigate(+b.dataset.skill)
 if(b.dataset.answer){
  battle(s,accepts(q,b.dataset.answer)?'correct':'wrong',Date.now(),targets)
  return render(s.ok?'#next':'.choice')
 }
 switch(b.id){
 case 'prep':case 'finalBoss':{
  delete db.lab
  const current=chapters[ids[k]],term=books.indexOf(current.book)
  const boss=b.id==='finalBoss'?current.book:null
  const turn=db.rounds?.[boss||ids[k]]||0
  db.rounds??={};db.rounds[boss||ids[k]]=turn+1
  const queue=boss?Array.from({length:10},(_,j)=>{
   const book=books[Math.round(j*term/9)]
   const pool=order.filter(v=>chapters[v].book===book)
   return pool[(turn+j)%pool.length]
  }):current.prerequisites.slice().sort((x,y)=>(db.skills[x]?.won||0)-(db.skills[y]?.won||0))
  db.spaced={skill:queue[0],queue,pos:0,index:boss?44+turn%20:turn%4,boss,prep:!boss,score:0}
  render('[data-recall]');$('article').scrollIntoView({block:'nearest'});return
 }
 case 'mix':{
  delete db.lab
  const pool=order.filter(v=>db.skills[v]?.won)
  const turn=db.mixTurn||0
  db.mixTurn=turn+1
  const queue=Array.from({length:Math.min(5,pool.length)},(_,i)=>pool[(turn+Math.floor(i*pool.length/Math.min(5,pool.length)))%pool.length])
  db.spaced={skill:queue[0],queue,pos:0,index:(turn*7+3)%64}
  return render('[data-recall]')
 }
 case 'moreMix':{
  const r=db.spaced
  db.spaced={...r,skill:r.queue[r.pos+1],pos:r.pos+1,miss:false,done:false}
  return render('[data-recall]')
 }
 case 'lab':delete db.spaced;db.lab??={kind:'line',index:0};render('#tool');$('article').scrollIntoView({block:'nearest'});return
 case 'resume':delete db.spaced;return render('#lab')
 case 'atlas':return atlas(books.indexOf(chapters[ids[k]].book))
 case 'museum':return gallery()
 case 'avatar':db.avatar^=1;break
 case 'plus':case 'minus':s.x+=b.id==='plus'?1:-1;return render('#'+b.id)
 case 'review':s.review=!s.review;return render('#review')
 case 'hint':s.hint=true;break
 case 'go':case 'next':case 'finish':
  if(battle(s,b.id,Date.now(),targets)==='complete')return navigate(ids.indexOf(order[(order.indexOf(ids[k])+1)%order.length]))
  break
 default:return
 }
 render($('#finish')&&s.phase?'.choice':b.id==='avatar'?'#avatar':'.choice')
 if($('#finish'))$('#finish').focus()
}
const engine=document.createElement('script')
engine.src='engine.js?v=6'
const trailCode=document.createElement('script')
trailCode.src='trails.js?v=6'
Promise.all([import('./account.js?v=7'),fetch('bank.json').then(r=>r.json()),new Promise((resolve,reject)=>{
 engine.onload=resolve;engine.onerror=reject;document.head.append(engine)
}),fetch('primary.json?v=6').then(r=>r.json()),new Promise((resolve,reject)=>{
 trailCode.onload=resolve;trailCode.onerror=reject;document.head.append(trailCode)
})]).then(async ([account,data,_,manifest])=>{
 identity=account
 const suffix=await identity.start()
 if(suffix===null)return
 key+=suffix
 try{db=JSON.parse(localStorage.getItem(key))||db}catch{temporary=true}
 chapters=manifest;order=Object.keys(chapters)
 bank=data
 for(const id of order)if(chapters[id].rows)bank[id]=chapters[id].rows
 ids=Object.keys(bank)
 for(const id of ids.slice(6))names.push(tr(chapters[id].title))
 if(suffix)await identity.connect(key,db.current?db:null,value=>{
  db=value
  if(readyForUpdates)select(ids.indexOf(db.current))
 })
 db=migrate(db,Date.now())
 readyForUpdates=true
 select(ids.includes(db.current)?ids.indexOf(db.current):db.k)}).catch(()=>{$('main').textContent=T('Reload to load the questions.','请刷新页面重新加载题库。')})
