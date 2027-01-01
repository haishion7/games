const cn=document.documentElement.lang==='zh-CN', T=(en,zh)=>cn?zh:en, tr=x=>x[document.documentElement.lang]
const names=T(['Count crystals','Compare numbers','Split a number','Add & subtract','Tens & ones','Make ten'],['数水晶','比较大小','分与合','十以内加减','十和一','凑十法'])
const phases=T(['Learn','Practice','Juvenile','Adult','Boss'],['学习','练习','幼体','成年体','首领'])
const targets=[0,0,.75,.8,.9], key='mathcraft:v1:local', $=s=>document.querySelector(s)
const gem='<i class="gem" aria-hidden="true"></i>'
let db={k:0,avatar:0,skills:{}},bank,ids,s,k,q,worker,timer,ready=false,temporary=false
try{db=JSON.parse(localStorage.getItem(key))||db}catch{temporary=true}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{temporary=true}}
function select(i){
 k=db.k=i
 s=db.skills[ids[k]]??={phase:0,n:0,score:0,won:0,x:[5,4,3,2,4,0][k],round:0}
 render()
}
function frame(blue,gold=0){
 return '<div class="frame" role="img" aria-label="'+T(blue+' blue, '+gold+' gold',blue+'颗蓝色，'+gold+'颗金色')+'">'+
 Array.from({length:10},(_,i)=>'<i>'+(i<blue?gem:i<blue+gold?'<i class="gem gold"></i>':'')+'</i>').join('')+'</div>'
}
function line(x){return '<div class="line">'+Array.from({length:11},(_,i)=>'<span class="'+(i===x?'on':'')+'">'+i+'</span>').join('')+'</div>'}
function split(){
 if(!worker){
  try{
   worker=new Worker('split.js')
   worker.onerror=stop
   worker.onmessage=({data:[a,b,y]})=>{
    clearTimeout(timer);ready=true
    if(k===2&&(!s.phase||s.review)&&b===s.x&&y===a-b)$('#sum').textContent=b+' + '+y+' = '+a
   }
  }catch{return}
 }
 clearTimeout(timer);timer=setTimeout(stop,ready?2000:8000)
 worker.postMessage([8,s.x])
}
function stop(){worker?.terminate();worker=null;ready=false;clearTimeout(timer)}
function lesson(){
 const x=s.x, max=[10,10,8,10,10,3][k]
 const hint=T(['Add or remove crystals. Count each row once. A full row holds five.','Move along the number line. Numbers get bigger to the right. Compare with 6.','Change the blue group. The two groups always make eight.','Start at 4. Hop right to add one or left to take one away.','Keep the full ten. Change the ones in the second frame.','Move three gold gems into the top frame. Seven and three make ten.'],['加减水晶，每行数一次。一行满了就是5颗。','移动数轴上的标记，越往右数越大。和6比一比。','改变蓝色宝石的数量，两种颜色合起来总是8颗。','从4出发，向右一格加1，向左一格减1。','保留满满的一框十，改变第二框的个数。','把3颗金色宝石移到上框。7和3凑成10。'])[k]
 const image=[frame(x),line(x),frame(x,8-x),line(x),frame(10)+frame(x),frame(7,x)+frame(0,5-x)][k]
 const eq=[x+' / 10',x+(x<6?' < ':x>6?' > ':' = ')+'6',x+' + '+(8-x)+' = 8','4 '+(x<4?'− ':'+ ')+Math.abs(x-4)+' = '+x,'10 + '+x+' = '+(10+x),(7+x)+' + '+(5-x)+' = 12'][k]
 return '<h1>'+names[k]+'</h1><p>'+hint+'</p>'+image+'<div class="row"><button id="minus" aria-label="'+T('Decrease','减少')+'" '+(!x?'disabled':'')+'>−</button><b id="sum" aria-live="polite">'+eq+'</b><button id="plus" aria-label="'+T('Increase','增加')+'" '+(x===max?'disabled':'')+'>+</button></div>'+(s.review?'':'<button class="primary" id="go">'+T('Start practice','开始练习')+' →</button>')
}
function task(){
 const p=s.phase, len=p===1?4:20,goal=Math.ceil(targets[p]*len)
 if(s.n===len){
  const passed=s.score>=goal
  return '<h1>'+(passed?T('Well done!','挑战成功！'):T('Try another round','再练一轮吧'))+'</h1><p>'+T('First try','首次答对')+' '+s.score+' / '+len+(passed&&p>=2?' · '+gem+T(' Collection updated',' 藏品已更新'):'')+'</p><button class="primary" id="finish">'+(passed?(p===4?T('Next skill','下一项技能'):phases[p+1]):T('Retry','重新挑战'))+' →</button>'
 }
 q=bank[ids[k]][((p===1?0:4+(p-2)*20)+s.n+7*s.round)%64]
 const options=[q.answer,...q.distractors.map(d=>d.value)]
 const offset=(q.seed+s.n*7+k+p+Math.floor(s.n/3))%3
 options.push(...options.splice(0,offset))
 const model=k===0?frame(q.a):k===1?line(q.a):k===2?frame(q.b,q.a-q.b):k===3?line(q.a):k===4?frame(10)+frame(q.b):frame(q.a)+frame(0,q.b)
 return '<p>'+phases[p]+' · '+(s.n+1)+' / '+len+(p>1?' · '+T('First try','首答')+' '+s.score+' / '+goal:'')+'</p><h1>'+tr(q.prompt)+'</h1>'+model+
 (s.ok?'<p class="good" role="status">'+(p>1?T('Hit! ','击中！'):T('Correct! ','答对了！'))+tr(q.explanation)+'</p><button class="primary" id="next">'+T('Continue','继续')+' →</button>':
 '<div class="row">'+options.map(v=>'<button class="choice" data-answer="'+v+'">'+v+'</button>').join('')+'</div><button id="hint">'+T('Hint','提示')+'</button><p class="oops" role="status">'+(s.miss?T('Try again. ','再试试。'):'')+(s.miss||s.hint?tr(q.hint):'')+'</p>')
}
function render(focus){
 save()
 const p=s.phase
 $('header').innerHTML='<strong>'+gem+' '+T('MathCraft','数学矿工')+' <em>'+T('Gem Quest','宝石探险')+'</em></strong><nav><button id="museum">'+T('Museum','博物馆')+' '+Object.values(db.skills).reduce((a,v)=>a+v.won,0)+'/18</button><a href="'+T('cn/','./')+'">'+T('中文','EN')+'</a></nav>'
 $('main').innerHTML='<div class="scene"><canvas width="360" height="92" aria-hidden="true"></canvas><div class="badge">'+(p<2?T('01 · Dawn Valley','01 · 晨光矿谷'):phases[p]+' · '+T('Jelly','果冻兽')+'<progress aria-label="HP" max="20" value="'+(20-s.n-(s.ok?1:0))+'"></progress>')+'</div></div><section><aside>'+
 names.map((n,i)=>'<button data-skill="'+i+'" class="'+(i===k?'active':'')+'" aria-pressed="'+(i===k)+'"><b>0'+(i+1)+'</b>'+n+(db.skills[ids[i]]?.won===3?' ✓':'')+'</button>').join('')+
 '<button id="avatar">'+T('Switch miner','切换矿工')+'</button></aside><article><div class="tabs">'+phases.map((v,i)=>'<span class="'+(i===p?'now':'')+'">'+v+'</span>').join('')+'</div>'+(p?(s.review?lesson():task())+'<p><button id="review">'+(s.review?T('Resume','返回挑战'):T('Review lesson','复习本课'))+'</button></p>':lesson())+(temporary?'<p>'+T('Session only','仅本次有效')+'</p>':'')+'</article></section>'
 paint($('canvas'),p,s.ok&&p>1,db.avatar)
 if(s.ok&&p>1)$('canvas').className='hit'
 if((!p||s.review)&&k===2)split()
 if(focus)$(focus)?.focus({preventScroll:true})
}
function reset(){Object.assign(s,{n:0,score:0,miss:false,ok:false,hint:false})}
function museum(){
 const d=$('dialog')
 d.innerHTML='<h2>'+T('Quartz gallery','石英展厅')+'</h2><p>'+T('Quartz is silicon dioxide (SiO₂). You can find it in all three major rock types.','石英的成分是二氧化硅（SiO₂）。岩浆岩、沉积岩和变质岩中都能找到它。')+'</p><p>'+T('Win each battle tier to collect a specimen for that skill.','每项技能的三场战斗各解锁一件藏品。')+'</p>'+
 names.map((n,i)=>'<b>'+n+'</b><div class="row">'+T(['Rough','Polished','Master'],['原石','抛光石','大师晶体']).map((v,j)=>'<div class="spec">'+((db.skills[ids[i]]?.won||0)>j?'<i></i>':'◇ ')+v+'</div>').join('')+'</div>').join('')+'<form method="dialog"><button>'+T('Close','关闭')+'</button></form>'
 d.showModal();d.scrollTop=0
}
document.onclick=e=>{
 const b=e.target.closest('button')
 if(!b||!bank)return
 if(b.dataset.skill){select(+b.dataset.skill);$('article').scrollIntoView({block:'nearest'});return}
 if(b.dataset.answer){
  if(s.ok)return
  s.ok=b.dataset.answer===q.answer
  if(!s.ok)s.miss=true
  else{
   if(!s.miss)s.score++
   if(s.phase>=2&&s.n===19&&s.score>=Math.ceil(20*targets[s.phase]))s.won=Math.max(s.won,s.phase-1)
  }
  return render(s.ok?'#next':'.choice')
 }
 switch(b.id){
 case 'museum':return museum()
 case 'avatar':db.avatar^=1;break
 case 'plus':case 'minus':s.x+=b.id==='plus'?1:-1;return render('#'+b.id)
 case 'review':s.review=!s.review;return render('#review')
 case 'go':s.phase=1;reset();break
 case 'hint':s.hint=true;break
 case 'next':s.n++;s.miss=s.hint=s.ok=false;break
 case 'finish':
  if(s.score>=Math.ceil(20*targets[s.phase])){
   if(s.phase===4){s.phase=0;reset();return select((k+1)%6)}
   s.phase++
  }else s.round++
  reset();break
 default:return
 }
 render($('#finish')&&s.phase?'.choice':b.id==='avatar'?'#avatar':'.choice')
 if($('#finish'))$('#finish').focus()
}
fetch('bank.json').then(r=>r.json()).then(data=>{bank=data;ids=Object.keys(bank);select(db.k)}).catch(()=>{$('main').textContent=T('Reload to load the questions.','请刷新页面重新加载题库。')})
