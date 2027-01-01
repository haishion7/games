// Pure state transitions, with time injected so scheduling can be replayed.
const day=86400000
function migrate(data,now){
 if(!data||!data.skills||typeof data.skills!=='object')data={skills:{},k:0,avatar:0}
 if(!Number.isInteger(data.k)||data.k<0||data.k>=ids.length)data.k=0
 for(const [id,v] of Object.entries(data.skills)){
  if(!v||typeof v!=='object'||Array.isArray(v)){delete data.skills[id];continue}
  if(!Number.isInteger(v.won)||v.won<0||v.won>3)v.won=0
  v.round??=0
  v.interval??=0
  if(v.won&&!v.due)v.due=now+day
 }
 data.version=2
 return data
}
function battle(v,event,now,thresholds){
 const p=v.phase,len=p===1?4:20,goal=Math.ceil(thresholds[p]*len)
 const reset=()=>Object.assign(v,{n:0,score:0,miss:false,ok:false,hint:false,review:false})
 if(event==='go'&&!p){v.phase=1;reset();return}
 if(!p)return
 if(event==='finish'&&v.n===len){
  if(v.score<goal)v.round++
  else v.phase=(p+1)%5
  reset()
  return p===4&&!v.phase?'complete':'continue'
 }
 if(v.n>=len)return
 if(event==='next'&&v.ok){v.n++;v.ok=v.miss=v.hint=false;return}
 if(v.ok)return
 if(event==='wrong'){v.miss=true;return}
 if(event!=='correct')return
 v.ok=true
 if(!v.miss)v.score++
 if(p>=2&&v.n===len-1&&v.score>=goal&&v.won<p-1){
  v.won=p-1
  v.due??=now+day
  return 'reward'
 }
}
function schedule(v,first,now){
 if(!v.due||v.due>now)return
 v.interval=first?Math.min(3,(v.interval||0)+1):0
 v.due=now+[1,3,7,14][v.interval]*day
 v.reviews=(v.reviews||0)+1
}

const models={
 line:['Number line','数轴','Start','起点','Jumps','步数',0,9,1,10,(a,b)=>a+b],
 array:['Arrays','点阵','Rows','行数','Columns','列数',1,6,1,8,(a,b)=>a*b],
 place:['Place value','数位积木','Tens','十位','Ones','个位',1,9,0,9,(a,b)=>10*a+b],
 clock:['Clock','钟表','Hour','小时','Five-minute steps','分针大格',1,12,0,11,(a,b)=>5*b],
 ruler:['Ruler','直尺','Start','起点','End','终点',0,9,1,10,(a,b)=>b-a],
 fraction:['Fraction bars','分数条','Shaded','涂色份数','Parts','总份数',1,10,2,10,(a,b)=>{
  const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(a,b)
  return b===d?String(a/d):a/d+'/'+b/d
 }],
 balance:['Balance','天平','Left (g)','左盘（克）','Right (g)','右盘（克）',1,10,1,10,(a,b)=>Math.abs(a-b)],
 geometry:['Geometry','几何','Width (cm)','宽（厘米）','Height (cm)','高（厘米）',1,8,1,6,(a,b)=>2*(a+b)],
 chart:['Bar chart','条形图','Blue','蓝色','Gold','金色',1,10,1,10,(a,b)=>a+b],
 split:['Split','分与合','Whole','整体','Part','部分',1,10,0,10,(a,b)=>a-b]
}
function calculate(kind,a,b){
 const m=models[kind]
 if(!Object.hasOwn(models,kind)||![a,b].every(Number.isInteger)||a<m[6]||a>m[7]||b<m[8]||b>m[9]||
    (kind==='fraction'&&a>b)||(kind==='ruler'&&a>=b)||(kind==='line'&&a+b>10)||(kind==='split'&&b>a))throw RangeError()
 return String(m[10](a,b))
}
function diagram(kind,a,b){
 const blue='#1474aa',gold='#f1a529',ink='#243957',mint='#087969'
 let svg=''
 const rect=(x,y,w,h,c)=>svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'"/>'
 const label=(x,y,t)=>svg+='<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+ink+'" font-size="13">'+t+'</text>'
 const line=(x,y,u,v,c=ink,w=3)=>svg+='<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="'+w+'"/>'
 const grid=(cols,rows,size,c)=>{for(let i=0;i<cols*rows;i++)rect(160-cols*size/2+i%cols*size,81-rows*size/2+Math.floor(i/cols)*size,size-2,size-2,c)}
 switch(kind){
 case 'line':case 'ruler':
  rect(10,78,300,47,kind==='line'?'#e1eee8':'#f6cf78')
  for(let i=0;i<=10;i++){rect(19+28*i,78,2,20,ink);label(20+28*i,115,i)}
  rect(20+28*a,56,28*(kind==='line'?b:b-a),17,blue)
  if(kind==='line')for(let i=0;i<b;i++)label(34+28*(a+i),47,'→')
  else label(160,41,'cm')
  break
 case 'array':grid(b,a,23,blue);break
 case 'geometry':grid(a,b,22,mint);label(160,162,a+' cm');label(53,85,b+' cm');break
 case 'place':
  for(let i=0;i<a;i++)for(let j=0;j<10;j++)rect(35+i*24,12+14*j,19,13,blue)
  for(let i=0;i<b;i++)rect(270,12+14*i,13,13,gold)
  break
 case 'fraction':
  for(let i=0;i<b;i++){rect(12+i*296/b,60,296/b-3,50,i<a?blue:'#c4d4d6');if(i<a)rect(12+i*296/b,60,296/b-3,6,ink)}
  break
 case 'chart':
  for(let i=0;i<=10;i++){line(57,140-12*i,275,140-12*i,'#becfc9',1);label(42,144-12*i,i)}
  rect(88,140-12*a,52,12*a,blue);rect(190,140-12*b,52,12*b,gold)
  label(114,157,T('Blue','蓝色'));label(216,157,T('Gold','金色'));break
 case 'clock':{
  svg+='<circle cx="160" cy="82" r="78" fill="#fff" stroke="'+mint+'" stroke-width="5"/>'
  const pt=(n,r)=>[160+r*Math.sin(n*Math.PI/6),82-r*Math.cos(n*Math.PI/6)]
  for(let i=1;i<=12;i++){const [x,y]=pt(i,62);label(x,y+4,i)}
  line(160,82,...pt(a+b/12,36),ink,7);line(160,82,...pt(b,53),blue,4);break
 }
 case 'balance':{
  const tilt=Math.sign(a-b)*19
  rect(155,65,10,80,ink);rect(126,143,68,7,ink)
  line(60,65+tilt,260,65-tilt)
  for(const [x,y,n,c] of [[60,65+tilt,a,blue],[260,65-tilt,b,gold]]){
   line(x,y,x-32,y+48,ink,2);line(x,y,x+32,y+48,ink,2)
   rect(x-35,y+47,70,9,c);label(x,y+41,n+' g')
  }break
 }
 }
 return '<svg viewBox="0 0 320 166" aria-hidden="true">'+svg+'</svg>'
}
let requestId=0,active=0,unavailable=false
function cancelSolve(){
 if(active)worker?.postMessage({version:2,type:'cancel',id:active})
 active=0;clearTimeout(timer)
}
function stop(){
 cancelSolve();worker?.terminate();worker=null;ready=false;unavailable=true
}
function compute(kind,a,b,done){
 cancelSolve()
 const expected=calculate(kind,a,b)
 done(expected,false)
 if(unavailable)return
 try{
  if(!worker){
   worker=new Worker('split.js?v=2')
   worker.onerror=stop
  }
  const id=active=++requestId
  worker.onmessage=({data})=>{
   if(data.id!==active||active!==id)return
   if(data.error||data.value!==expected){stop();return}
   clearTimeout(timer);ready=true;active=0;done(data.value,true)
  }
  timer=setTimeout(stop,ready?2000:8000)
  worker.postMessage({version:2,id,type:'solve',kind,a,b})
 }catch{stop()}
}

let activities
const toolsList=Object.keys(models).slice(0,9)
function lab(){
 const L=db.lab, kind=L.kind, m=models[kind], area=$('article')
 area.className='lab'
 area.innerHTML='<div class="row"><label>'+T('Math lab','数学实验室')+' <select id="tool">'+toolsList.map(v=>'<option value="'+v+'" '+(v===kind?'selected':'')+'>'+T(...models[v])+'</option>').join('')+'</select></label><button id="leave">'+T('Back to quest','返回探险')+'</button></div><div id="work"></div>'
 $('#tool').onchange=e=>{db.lab={kind:e.target.value,index:0};render('#tool')}
 if(!activities){
  $('#work').innerHTML='<h1>'+T('Loading…','加载中…')+'</h1>'
  fetch('activities.json').then(r=>r.json()).then(data=>{activities=data;if(db.lab===L){lab();$('#tool').focus({preventScroll:true})}}).catch(()=>{if(db.lab===L)$('#work').textContent=T('Reload to retry','请刷新重试')})
  return
 }
 const row=activities[kind][L.index]
 L.a??=row.a;L.b??=row.b
 const control=(name,title,lo,hi)=>'<label>'+title+' <output id="v'+name+'"></output><input id="'+name+'" type="range" min="'+lo+'" max="'+hi+'" value="'+L[name]+'"></label>'
 const opts=[row.answer,...row.distractors.map(d=>d.value)]
 opts.push(...opts.splice(0,(row.seed+L.index+row.b)%3))
 $('#work').innerHTML='<div class="tabs">'+[false,true].map(v=>'<button data-mode="'+Number(v)+'" class="'+(!!L.quiz===v?'active':'')+'">'+(v?T('Challenge','小挑战'):T('Explore','动手试'))+'</button>').join('')+'</div><div id="picture"></div>'+
 (L.quiz?'<small>'+T('Level ','难度 ')+row.difficulty+' · '+(L.index+1)+'/12</small><h1>'+tr(row.prompt)+'</h1><div class="row">'+opts.map(v=>'<button data-pick="'+v+'">'+v+'</button>').join('')+'</div><p id="feedback" role="status"></p><button id="another" class="primary">'+T('Next','下一题')+' →</button>':
 '<div class="controls">'+control('a',T(m[2],m[3]),m[6],m[7])+control('b',T(m[4],m[5]),m[8],m[9])+'</div><h1 id="result" aria-live="polite"></h1><p>'+tr(row.hint)+'</p>')
 function draw(){
  const {a,b}=L.quiz?row:L
  $('#picture').innerHTML=diagram(kind,a,b)
  if(L.quiz){
   $('#another').disabled=!L.solved
   $('#feedback').textContent=L.solved?tr(row.explanation):L.missed?tr(row.hint):''
   return
  }
  for(const n of ['a','b']){$('#'+n).value=L[n];$('#v'+n).textContent=L[n]}
  compute(kind,a,b,(value,py)=>{
   const fmt={line:a+' + '+b,array:a+' × '+b,place:a+' × 10 + '+b,clock:a+':'+value.padStart(2,'0'),ruler:b+' − '+a,fraction:a+' / '+b,balance:T('Difference','相差'),geometry:T('Perimeter','周长'),chart:a+' + '+b}
   $('#result').textContent=fmt[kind]+(kind==='clock'?'':' = '+value)+(['geometry','ruler'].includes(kind)?' cm':kind==='balance'?' g':'')
  })
 }
 if(!L.quiz)for(const n of ['a','b'])$('#'+n).oninput=e=>{
  L[n]=Number(e.target.value)
  if(kind==='line'&&L.a+L.b>10)L[n==='a'?'b':'a']=10-L[n]
  if(kind==='fraction'&&L.a>L.b)L[n==='a'?'b':'a']=L[n]
  if(kind==='ruler'&&L.a>=L.b){if(n==='a')L.b=L.a+1;else L.a=L.b-1}
  draw();save()
 }
 area.onclick=e=>{
  const el=e.target.closest('button')
  if(!el)return
  e.stopPropagation()
  if(el.id==='leave'){delete db.lab;render('#lab');return}
  if(el.dataset.mode){L.quiz=!!Number(el.dataset.mode);render('[data-mode="'+el.dataset.mode+'"]');return}
  if(el.dataset.pick&&!L.solved){
   L.solved=el.dataset.pick===row.answer;L.missed=!L.solved
   draw();save();if(L.solved)$('#another').focus()
  }
  if(el.id==='another'&&L.solved){
   L.index=(L.index+1)%12;L.solved=L.missed=false;L.a=L.b=null;render('[data-pick]')
  }
 }
 draw();save()
}
function spaced(){
 const r=db.spaced,row=bank[r.skill][r.index]
 const title=r.boss?T('Cumulative boss','累计首领'):r.prep?T('Prerequisites','先修复习'):T('Mixed review','综合复习')
 const goal=r.boss?Math.ceil(targets[4]*r.queue.length):0
 const result=r.boss&&r.done&&r.pos===r.queue.length-1
 $('article').innerHTML=(r.boss?'<p>♛ '+T('First try','首答')+' '+r.score+' / '+goal+' '+(result?(r.score>=goal?T('Crown earned!','获得王冠！'):T('Try again','再试一轮')):'')+'</p>':'')+'<h1>'+(r.queue?title+' '+(r.pos+1)+' / '+r.queue.length:T('Recall','间隔复习'))+' · '+names[ids.indexOf(r.skill)]+'</h1><p>'+tr(row.prompt)+'</p>'+modelFor(ids.indexOf(r.skill),row)+
 (r.done?'<p role="status">'+tr(row.explanation)+'</p>':'<div class="row">'+choicesFor(row,'recall','recall')+'</div><p role="status">'+(r.miss?tr(row.hint):'')+'</p>')+
 (r.done&&r.queue&&r.pos+1<r.queue.length?'<button id="moreMix">'+T('Next question','下一题')+'</button>':'')+
 '<button id="resume">'+T('Back to quest','返回探险')+'</button>'
}
