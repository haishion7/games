// The save contains only skill ranks and cumulative victories. All exhibits
// and their stable IDs are derived, so opening a case cannot grant duplicates.
function collection(progress,course){
 const entries=Object.keys(course)
 const rank=id=>{
  const n=progress.skills[id]?.won
  return Number.isInteger(n)&&n>=1&&n<=3?n:0
 }
 const cases=books.filter(b=>b.endsWith('1')).map(book=>{
  const grade=book.slice(0,-2)
  const levels=entries.filter(id=>course[id].book.startsWith(grade+'t'))
  const first=levels.filter(id=>course[id].book===book)
  const steps=[levels,first,levels].map((list,i)=>{
   const goal=i?list.length:1
   const wins=Math.min(goal,list.filter(id=>rank(id)>i).length)
   return {id:grade+'.exhibit.'+i,goal,wins,earned:goal>0&&wins===goal,
    next:list.find(id=>rank(id)<=i)}
  })
  return {levels,steps,grade}
 })
 const trophies=entries.flatMap(id=>Array.from({length:rank(id)},(_,i)=>id+'.tier.'+(i+1)))
 const finals=books.slice(8)
 const crowns=finals.filter(b=>progress.crowns?.[b]===true)
 const exhibits=cases.flatMap(g=>g.steps.filter(s=>s.earned).map(s=>s.id))
 const complete=finals.length>0&&crowns.length===finals.length
 return {cases,trophies,exhibits,finals,crowns,complete,rank}
}

const minerals=[
 ['Quartz','石英','Quartz is a mineral made of silicon dioxide.','石英是一种矿物，成分是二氧化硅。','#b8ecff','#5184b0','#ecfaff'],
 ['Malachite','孔雀石','Malachite is a green copper carbonate mineral. Polishing can reveal bands.','孔雀石是绿色的含铜碳酸盐矿物，抛光后可看到条带。','#41d393','#077161','#a2ffd0'],
 ['Amethyst','紫水晶','Amethyst is a purple variety of quartz.','紫水晶是紫色的石英品种。','#c598ff','#7234b1','#f5cdff'],
 ['Sapphire','蓝宝石','Blue sapphire is a gem variety of the mineral corundum.','蓝色蓝宝石是刚玉的宝石品种。','#458fff','#2646ad','#9fddff'],
 ['Ruby','红宝石','Ruby is red corundum. Traces of chromium give it its red color.','红宝石是红色的刚玉。微量铬使它呈现红色。','#ff657b','#9b214c','#ffbfad'],
 ['Diamond','钻石','Diamond is a mineral made of carbon. A polished gem may have many flat faces.','金刚石是由碳组成的矿物。经切磨的钻石可以有许多平整的刻面。','#8de6ef','#477da7','#fffffb']
]

// Original 16-pixel silhouettes. The third slot is a game badge.
function specimen(g,tier,open){
 const rock=['......xx......','.....xwwx.....','....xwlldx....','....xllmdx.xx.','.xx.xllmdxxwlx','xwlxxlmmdxlmdx','xllmxlmmdxlmdx','xmmmxmmmdxmmdx','xmmmdxmddxmddx','.xmmddddddddx.','..xxxxxxxxxx..']
 const band=['....xxxx......','...xwllmxxx...','.xxlmmdmllmx..','xwmdmmddmllmx.','xlmllmmdmmmdx.','xmlddllmddlmmx','xdmmlldlllmmdx','.xddmmdmmdddx.','..xmmdddddxx..','...xxxxxxx....']
 const cab=['....xxxxxx....','..xxwllllmxx..','.xwwllmmllmmx.','xwllmddddmllmx','xllmdmllmdmmlx','xlmdmlddlmdmlx','xmmdlmmmlmddmx','.xmmddddddmmx.','..xxmmdddxxx..','....xxxxxx....']
 const facet=['...xxxxxxxx...','..xwwllllmmx..','.xwlmllllmdmx.','xlllmwlllmddmx','xmmmlmmmmldddx','.xdmlmmmlmddx.','..xdmlmmlmdx..','...xdmlmldx...','....xdmldx....','.....xddx.....','......xx......']
 const badge=['.....yyyy.....','...yywwllyy...','..ywllmmlmmy..','.ywlmmyymmdmy.','.ylmmyyyymdmy.','.ymywwyyyyydy.','.ymmdyyyydmdy.','..ymyyddyydd..','...yddmmddy...','...rryyyyrr...','..rrr....rrr..','..rr......rr..']
 const rough=['....xxxx......','...xwllmxxx...','..xwlmmmlmmx..','.xlllmmmmdmmx.','.xmmllmmmddmx.','xllmmllmdddmx.','xmmmdmmmddmmdx','.xmmdmddddmdx.','..xddddddxxx..','...xxxxxx.....']
 const rows=tier===2?badge:tier===1?(g===1?cab:facet):g===1?band:g===0||g===2?rock:rough
 const [m,d,l]=minerals[g].slice(4)
 const colors={m,d,l,x:'#102039',w:'#fff',y:'#ffca47',r:'#ec6049'}
 const art=rows.map((row,y)=>[...row].map((ch,x)=>ch==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+(open?colors[ch]:ch==='x'?'#4b6682':'#354e68')+'"/>').join('')).join('')
 return '<svg viewBox="-1 -1 16 14" shape-rendering="crispEdges" aria-hidden="true">'+art+'</svg>'
}

function gallery(){
 const d=$('dialog'),c=collection(db,chapters)
 const title=T('Gem museum','宝石博物馆')
 d.className='museum'
 d.setAttribute('aria-label',title)
 const stages=T(['Rough','Polished','Master badge'],['原石','抛光石','大师徽章'])
 const rules=T(['First juvenile win','Term 1 adult wins','Boss wins this grade'],['首次战胜幼体','上册成年体胜场','全年级首领胜场'])
 d.innerHTML='<div class="caseHead"><h2>'+title+'</h2><form method="dialog"><button>'+T('Close','关闭')+'</button></form></div>'+
 '<div class="ledger">'+T('Exhibits','展品')+' '+c.exhibits.length+' / '+c.cases.length*3+'　♛ '+T('Crowns','王冠')+' '+c.crowns.length+' / '+c.finals.length+(c.complete?'<div class="grand">'+T('Diamond crown','钻石王冠')+' ✦</div>':'')+'</div>'+
 '<p>'+T('Minerals are natural materials. Some are cut or polished into gems. Earn badges by completing quests.','矿物是天然物质。有些矿物可以切磨成宝石。完成挑战还能获得游戏徽章。')+'</p>'+
 c.cases.map(({levels,steps,grade},g)=>{
  const [en,zh,ef,zf]=minerals[g]
  const next=steps.find(t=>!t.earned)
  return '<section class="gallery"><h3><span>0'+(g+1)+' · '+worldName(g*2)+'</span> '+T(en,zh)+'</h3><p>'+T(ef,zf)+'</p><div class="shelf">'+steps.map((t,i)=>{
   const art=specimen(g,i,t.earned)
   return '<div class="spec" data-exhibit="'+t.id+'">'+(t.earned?'<i>'+art+'</i>':art)+'<b>'+stages[i]+'</b><small>'+rules[i]+'</small><strong>'+(t.earned?'✓ '+T('Earned','已获得'):t.wins+' / '+t.goal)+'</strong></div>'
  }).join('')+'</div>'+
  (next?.next?'<button class="visit" data-visit="'+next.next+'">'+T('Next','下一站')+' · '+names[ids.indexOf(next.next)]+' →</button>':'')+
  '<details><summary>'+T('Skill trophies','技能藏品')+' · '+levels.reduce((sum,id)=>sum+c.rank(id),0)+' / '+levels.length*3+'</summary>'+levels.map(id=>'<div><span>'+bookName(books.indexOf(chapters[id].book))+' · '+names[ids.indexOf(id)]+'</span><span aria-label="'+c.rank(id)+' / 3" role="img">'+[1,2,3].map(n=>c.rank(id)>=n?gem:'◇').join(' ')+'</span></div>').join('')+'</details></section>'
 }).join('')
 d.querySelectorAll('[data-visit]').forEach(el=>el.onclick=()=>{d.close();navigate(ids.indexOf(el.dataset.visit))})
 d.onclose=()=>{if(!d.open){d.replaceChildren();d.className=''}}
 d.showModal();d.scrollTop=0
}
