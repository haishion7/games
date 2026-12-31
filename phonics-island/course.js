// All additions are append-only so saved question IDs retain their meaning.
const plazaLessons=new Map()
const plazaSymbols={"mop": "🧹", "ram": "🐏", "sea": "🌊", "soap": "🧼", "sock": "🧦", "tip": "✏️", "tug": "🪢", "toes": "🦶", "ten": "🔟", "fan": "🌀", "cab": "🚕", "man": "👨", "mad": "😠", "sam": "👦", "mom": "👩", "dad": "👨", "pin": "📌", "fog": "🌫️", "fast": "⚡", "lip": "👄", "dig": "⛏️", "bib": "👶", "pit": "🕳️", "tan": "🟫", "clam": "🐚", "cot": "🛏️", "hop": "🐇", "dish": "🍽️", "damp": "💧", "drum": "🥁", "den": "🦊", "camp": "⛺", "cob": "🌽", "bun": "🥯", "tub": "🛁", "goat": "🐐", "gate": "🚪", "gift": "🎁", "gold": "🥇", "bus": "🚌", "pen": "🖊️", "egg": "🥚", "pig": "🐷", "dog": "🐶", "bat": "⚾", "rat": "🐀", "sad": "😢", "nap": "💤", "jam": "🍓", "hat": "🧢", "cup": "🥤", "milk": "🥛", "mud": "🐾", "pad": "📝", "hen": "🐔", "kitten": "🐱", "moon": "🌙", "key": "🔑", "sun": "☀️", "rain": "🌧️", "bed": "🛏️", "pot": "🍲", "hot": "🌡️", "cat": "🐱", "van": "🚐", "bag": "🎒", "mat": "🟨", "ant": "🐜", "tag": "🏷️", "pan": "🍳", "map": "🗺️", "hug": "🤗", "mug": "☕", "apple": "🍎", "hill": "⛰️", "yard": "🏡", "train": "🚂", "kit": "🧰", "tooth": "🦷", "peach": "🍑", "snow": "❄️", "king": "👑", "queen": "👑", "soup": "🍲", "help": "🤝", "hand": "🖐️", "tree": "🌳", "duck": "🦆", "rabbit": "🐇", "water": "💧", "juice": "🧃", "ham": "🍖", "tent": "⛺", "boy": "👦", "girl": "👧", "flower": "🌷", "cake": "🎂", "pizza": "🍕", "play": "🛝", "toy": "🧸", "car": "🚗", "kitchen": "🍳", "bird": "🐦", "fries": "🍟", "run": "🏃", "jump": "🤾", "sit": "🪑", "bicycle": "🚲", "unicycle": "🎪", "tricycle": "🛺", "rainbow": "🌈", "unicorn": "🦄", "feet": "🦶", "shoe": "👟", "sand": "🏖️", "pear": "🍐", "lamp": "💡", "fish": "🐟", "foot": "🦶", "frog": "🐸", "nest": "🪺", "nut": "🥜", "cow": "🐄", "red": "🔴", "grapes": "🍇", "turtle": "🐢", "pink": "🩷", "wet": "💦", "robot": "🤖", "clock": "🕒", "crab": "🦀", "ship": "🚢", "horse": "🐴", "coin": "🪙", "pencil": "✏️", "orange": "🍊", "table": "🍽️", "playground": "🛝", "sky": "🌤️", "ear": "👂", "star": "⭐", "kite": "🪁", "phone": "📱", "park": "🏞️", "ball": "⚽", "home": "🏠", "house": "🏠", "garden": "🌻", "store": "🏪", "farm": "🚜", "sandwich": "🥪", "teeth": "🦷", "tiger": "🐅", "smile": "😊", "baby": "👶", "zoo": "🦒", "fox": "🦊", "door": "🚪", "room": "🛋️", "me": "🙋", "you": "👉", "cap": "🧢", "sunset": "🌅", "chair": "🪑", "raincoat": "🧥"}
Object.assign(plazaSymbols,{am:'🙋',here:'📍',cold:'🥶',chase:'🏃',sat:'🪑',feet:'🦶',at:'📍',an:'1️⃣',in:'📥',on:'⬆️',it:'👉',up:'⬆️',yes:'👍',no:'👎',and:'➕',us:'👫',his:'👦',her:'👧',is:'👉',he:'👦',was:'⏮️',are:'👫',these:'👇',those:'👉',us:'👫',bye:'👋',hi:'👋',said:'💬'})
Object.assign(islandProps,{
 map:'<path d="M6 21L36 8L64 20L94 7V81L64 94L36 82L6 94Z" fill="#fff0ab"/><path d="M36 9V82M64 20V94" stroke="#dabe71"/><path d="M6 61Q23 51 40 60T94 38" fill="none" stroke="#48c7e2" stroke-width="9"/><path d="M18 72Q70 81 44 42T77 30" fill="none" stroke-dasharray="4 5"/><path d="M68 20L82 34M82 20L68 34" stroke="#dd463b" stroke-width="6"/>',
 mug:'<path d="M64 31C105 12 104 80 65 72" fill="none" stroke-width="11"/><path d="M8 19H74V74Q74 92 41 92T8 74Z" fill="#299ed4"/><ellipse cx="41" cy="19" rx="33" ry="9" fill="#ebfcff"/><path d="M35 52Q18 30 17 52Q20 60 35 70Q60 52 49 47Q40 42 35 52" fill="#fff4ca"/>',
 moon:'<path d="M71 12A43 43 0 1 0 87 74A40 40 0 0 1 71 12Z" fill="#ffe270"/><path d="M73 33L77 43L87 46L77 51L73 62L69 51L57 46L69 43Z" fill="#fffcdf"/>',
 mud:'<path d="M9 52Q0 32 25 35Q43 9 55 34Q92 18 85 51Q111 70 73 73Q61 94 35 76Q-6 80 9 52Z" fill="#985b37"/><path d="M21 54Q51 36 73 50M37 63L59 62" stroke="#da9966" fill="none"/>',
 milk:'<path d="M30 9H70V25L83 42V93H17V42L30 25Z" fill="#fff"/><path d="M30 9H70V25H30ZM18 43H82V79H18Z" fill="#59b8e9"/><path d="M50 48Q24 73 50 73Q75 73 50 48Z" fill="white"/>'
})
Object.assign(plazaSymbols,{spill:'💦',bright:'🌟',shoes:'👟',spill:'💦',drinks:'🥤',thirsty:'🥵',wear:'👕',puppy:'🐶',teddy:'🧸',playing:'🎲',playful:'🎾',enjoy:'😄',party:'🎉',reign:'👑',queen:'👸',stand:'🧍',plant:'🪴',window:'🪟',take:'🤲',market:'🏪',sleeping:'💤',yawn:'🥱',tired:'😴',laugh:'😆',hurt:'🩹',smell:'👃',touch:'✋',read:'📖',pack:'🧳',dress:'👗',frog:'🐸',quiet:'🤫',water:'💧',give:'🎁',milk:'🥛'})
const plazaTokens=line=>line.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g)||[]
const plazaVoiceIndex=new Map()
for(const line of Object.keys(lineBook)){
 if(!sentenceSource(line)||/\ba [aeiou]\w*\b/i.test(line)||/["“”]|I can read |card says|word is |Can you spell /i.test(line))continue
 const tokens=plazaTokens(line)
 for(const en of new Set(tokens)){
  if(!plazaVoiceIndex.has(en))plazaVoiceIndex.set(en,[])
  plazaVoiceIndex.get(en).push({line,tokens})
 }
}
const futureExtension=new Map(lessons.flatMap((l,k)=>l.bonus.map(w=>[w.en,k+1])))
const plazaIcon=en=>plazaSymbols[en]||taskArt[en]||plazaSymbols[en.replace(/s$/,'')]||taskArt[en.replace(/s$/,'')]
const originalTaskArt=taskPicture
taskPicture=function(item,j){
 if(!plazaLessons.has(j)||item[2]==='dip'&&j===19)return originalTaskArt(item,j)
 const line=item[0],words=plazaTokens(line),keys=item[3]==='spell'?item[4]:[item[2]]
 const scene=plazaLessons.get(j)
 const others=words.filter(w=>!keys.includes(w)&&plazaIcon(w)&&!['me','you','my','this','that','these','they','at','day'].includes(w))
 const props=keys.slice()
 const context=(j===3&&words.includes('sam')?'sam':null)||others.reverse().find(other=>!['at','in','on','up','from','my','it','am','is','and','so','you','me','go','not','get'].includes(other)&&plazaIcon(other)!==(plazaIcon(keys[0])||item.icon))
 if(props.length===1&&context&&!(j===3&&keys[0]==='star'&&context==='bright'))props.push(context)
 const night=/\b(night|moon|dark|star|sleep|bed|evening)\b/i.test(line)
 const sea=/\b(sea|boat|ocean|fish|swim|ship|pond|shore|fin|wave|river)\b/i.test(line)
 const room=/\b(bed|room|desk|table|book|cup|plate|pot|lamp|cook|bag|box|mug|pen|class|kitchen)\b/i.test(line)
 const head='<svg viewBox="0 0 320 155" aria-hidden="true"><rect width="320" height="155" fill="'+(night?'#41527f':room?'#ffeac8':'#bce9ff')+'"/>'
 const wall=room?'<rect x="21" y="13" width="69" height="68" rx="6" fill="#b3e6ff" stroke="white" stroke-width="6"/><path d="M54 12v70M21 46h69" stroke="white" stroke-width="4"/>':
 '<circle cx="36" cy="28" r="17" fill="'+(night?'#fff4cb':'#ffce52')+'"/><path d="M195 37q10-19 26-10q17-30 39 1q23-2 26 13H195Z" fill="#fff" opacity=".8"/>'
 const floor='<path d="M0 104 Q75 88 155 104T320 99V155H0Z" fill="'+(sea?'#45bade':room?'#ecb580':night?'#6874a4':'#a9d974')+'"/>'+ (sea?'<path d="M0 132q24 12 48 0t48 0t48 0t48 0t48 0t48 0" fill="none" stroke="#d1fbff" stroke-width="5"/>':'')
 function draw(en,cx,size,k){

  const art=j===2&&en==='mop'?'<path d="M64 6L47 66" stroke="#195b7c" stroke-width="9" stroke-linecap="round"/><path d="M37 61Q9 66 8 90Q32 101 90 90Q80 63 58 61Z" fill="#f8fcff" stroke="#589ab2" stroke-width="3"/><path d="M34 71L25 90M46 71L44 94M57 71L64 91M65 71L79 88" stroke="#96cbd6" stroke-width="4"/><rect x="32" y="54" width="33" height="14" rx="5" fill="#ed6830"/>' :islandProps[en]
  const phrase=plazaIcon(en)||item.icon||scene.symbol
  let glyph=phrase
  if(!plazaIcon(en)&&Array.from(glyph).length>3)size=Math.min(45,size)
  const shade='<ellipse cx="'+cx+'" cy="130" rx="'+size*.43+'" ry="9" fill="#44332b" opacity=".13"/>'
  const eyes=en==='cat'?'<path d="M34 36v4M66 36v4" stroke-width="6"/>':''
  return shade+(art?'<g transform="translate('+(cx-size/2)+' '+(133-size*.9)+') scale('+size/100+')" stroke="#523832" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+art+eyes+'</g>':'<text x="'+cx+'" y="119" text-anchor="middle" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif" font-size="'+Math.round(size*.79)+'">'+glyph+'</text>')
 }
 if(j===29)return head+wall+floor+picture29(keys[0],words)+"</svg>"
 if(j===28)return head+wall+floor+picture28(keys[0],words)+"</svg>"
 if(j===27)return head+wall+floor+picture27(keys[0],words)+"</svg>"
 if(j===25)return head+wall+floor+picture25(keys[0],words)+"</svg>"
 if(j===24)return head+wall+floor+picture24(keys[0],words)+"</svg>"
 if(j===23)return head+wall+floor+picture23(keys[0],words)+"</svg>"
 if(j===22)return head+wall+floor+picture22(keys[0],words)+"</svg>"
 if(j===21)return head+wall+floor+picture21(keys[0],words)+"</svg>"
 if(j===20)return head+wall+floor+picture20(keys[0],words)+"</svg>"
 if(j===19)return head+wall+floor+picture19(keys[0],words)+"</svg>"
 if(j===18)return head+wall+floor+picture18(keys[0],words)+"</svg>"
 if(j===17)return head+wall+floor+picture17(keys[0],words)+"</svg>"
 if(j===16)return head+wall+floor+picture16(keys[0],words)+"</svg>"
 if(j===15)return head+wall+floor+picture15(keys[0],words)+"</svg>"
 if(j===14)return head+wall+floor+picture14(keys[0],words)+"</svg>"
 if(j===13)return head+wall+floor+picture13(keys[0],words)+"</svg>"
 if(j===12)return head+wall+floor+picture12(keys[0],words)+"</svg>"
 if(j===11)return head+wall+floor+picture11(keys[0],words)+"</svg>"
 if(j===10)return head+wall+floor+picture10(keys[0],words)+"</svg>"
 if(j===9)return head+wall+floor+picture9(keys[0],words)+"</svg>"
 if(j===8)return head+wall+floor+picture8(keys[0],words)+"</svg>"
 if(j===7)return head+wall+floor+picture7(keys[0],words)+"</svg>"
 if(j===6)return head+wall+floor+picture6(keys[0],words)+"</svg>"
 if(j===5)return head+wall+floor+picture5(keys[0],words)+"</svg>"
 if(j===4){
  const detail=campScene4(keys[0],words)
  if(detail)return head+wall+floor+detail+'</svg>'
 }
 if(j===3&&words.includes('bag')&&['star','sock'].includes(keys[0])){
  const bag='<g transform="translate(86 1) scale(1.45)" stroke="#523832" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+islandProps.bag+'</g>'
  const detail=keys[0]==='star'?'<text x="158" y="115" font-size="46" text-anchor="middle">⭐</text>':'<text x="160" y="80" font-size="66" text-anchor="middle">🧦</text><path d="M104 69Q157 84 214 69L214 114Q155 130 104 114Z" fill="#e94945" stroke="#582d25" stroke-width="3"/>'
  return head+wall+floor+bag+detail+'</svg>'
 }
 return head+wall+floor+props.map((en,k)=>draw(en,props.length===1?160:k?228:98,props.length===1?125:k?89:115,k)).join('')+'</svg>'
}
// Rotate a shuffled list of distinct lines. Each trio mixes speaking, meaning and syntax.
// A line only returns after all other lines have appeared, then in a different mode.
function mixedMissions(challenges,review){
 const cards=shuffle([...challenges])
 const groups=[]
 for(let i=0;i<cards.length;i+=3)groups.push(shuffle(['speak','respond','order']))
 const tasks=[]
 for(let round=0;round<3;round++){
  for(const [i,scene] of cards.entries()){
   const kind=groups[Math.floor(i/3)][(i%3+round)%3]
   if(kind==='speak'){
    const item=scene.item.slice()
    item[3]=i<3&&round===0?'read':'speak'
    tasks.push({item,situation:scene.cue})
   }else tasks.push({...scene,kind})
  }
 }
 // A final listening and reading pass, excluding exact duplicates of a previous reading.
 for(const ref of review.slice().sort((a,b)=>cards.findIndex(x=>x.item[0]===a[0])-cards.findIndex(x=>x.item[0]===b[0]))){
  const item=ref.slice();item[3]=tasks.some(t=>t.item[0]===ref[0]&&!t.kind&&t.item[3]==='read')?'speak':'read'
  tasks.push({item})
 }
 return tasks
}
function extendPlaza(j,symbol,example,quiz,goal){
 const l=lessons[j-1],banks=dailyBanks.get(j),original=banks.flat()
 plazaLessons.set(j,{symbol,goal})

 const all=new Map([...l.words,...l.study,...l.bonus,...heartList[j]].map(w=>[w.en,w]))
 for(const t of original){
  for(const w of t[6]||[t[5]])if(w&&!all.has(w.en))all.set(w.en,w)
 }
 if(pilots.has(j)){
  // Preserve the hand-written missions, add a specific worked transfer example.
  pilotDemos[j]=[quiz,example,goal]
  return
 }
 const basic=[...all.values()].filter(w=>voicePack[w.en]&&pronunciations[w.en]&&w.raw&&w.cn)
 const seen=new Set(original.map(t=>t[0]))
 const review=challengeGroups(j).flat().filter(t=>!seen.has(t[0]))
 const taken=new Set([...seen,...review.map(t=>t[0])])
 const picks=[],pool=new Map()
 function gather(w,rank){
  if(!w||!w.cn||!w.raw||!voicePack[w.en])return
  for(const {line,tokens} of plazaVoiceIndex.get(w.en)||[]){
   if(taken.has(line)||tokens.length>(j<=18?6:j<=41?8:12))continue
   if(j<19&&tokens.some(t=>t.length>6))continue
   const score=rank+tokens.length+(line.endsWith('?')?-2:0)
   if(!pool.has(line)||pool.get(line).score>score)pool.set(line,{line,w,score})
  }
 }
 const active=new Set(original.flatMap(t=>t[3]==='spell'?t[4]:[t[2]]))
 for(const w of basic)gather(w,active.has(w.en)?4:0)
 for(const t of original)if(t.icon&&!plazaIcon(t[2])&&!t[6])plazaSymbols[t[2]]=t.icon
 const prior=[j-1,j-4,j-10,1].filter(x=>x>0&&x<j)
 for(const [k,num] of prior.entries())for(const w of lessons[num-1].study)gather(w,20+k*10)
 const used=new Map()
 while(pool.size&&picks.length<22){
  const score=x=>x.score+(used.get(x.w.en)||0)*7
  const next=[...pool.values()].reduce((a,b)=>score(a)<=score(b)?a:b)
  picks.push(next);pool.delete(next.line);used.set(next.w.en,(used.get(next.w.en)||0)+1)
 }
 const challenges=[]
 const asEntry=(line,w,type)=>entry(line,lineBook[line][1],w,type)
 // An unfamiliar frame plus a changed response format. Retain the lesson's own audio.
 const sources=[]
 for(const {line,w} of picks.splice(0,3))sources.push(asEntry(line,w,'read'))
 for(const t of review){
  const tokens=plazaTokens(t[0])
  const w=all.get(t[2])&&tokens.includes(t[2])?all.get(t[2]):basic.find(x=>tokens.includes(x.en))
  if(w&&!sources.some(x=>x[0]===t[0]))sources.push(asEntry(t[0],w,'read'))
 }
 while(sources.length<9&&picks.length){const {line,w}=picks.shift();sources.push(asEntry(line,w,'read'))}
 // Select a focused example for each distinct rule when a previous lesson's
 // word or a function word would otherwise crowd out the main pattern.
 const additional={41:['A fish can swim.','My frog can hop.','Watch the frog.'],49:['A shell is on the ship.','The twig is thin.','A fish hides by a shell.']}
 for(const line of additional[j]||[]){
  if(!lineBook[line]||sources.some(t=>t[0]===line)||seen.has(line))continue
  const w=l.study.find(t=>plazaTokens(line).includes(t.en))
  if(w)sources.push(asEntry(line,w,'read'))
 }
 for(const [i,item] of sources.entries()){
  const alternatives=sources.filter(t=>t[0]!==item[0]&&t[1]!==item[1])
  alternatives.sort((a,b)=>Number(b[2]===item[2])-Number(a[2]===item[2]))
  const cue=(item[0].endsWith('?')?'想一想该怎么问。':'找出符合情境的一句。')+item[1]
  challenges.push({item,cue,choices:[item[0],...alternatives.slice(0,2).map(t=>t[0])]})
 }
 for(const {line,w} of picks){
  if(banks.flat().length>=Math.max(26,original.length+6))break
  if((futureExtension.get(w.en)||0)>j)continue
  const types=['letter','read','speak','spell']
  const ks=[0,1,2,3].filter(k=>k!==0||/[A-Z]/.test(w.raw))
  const rank=k=>banks[k].length+Number(banks[k].some(x=>x[2]===w.en))*6
  const k=ks.sort((a,b)=>rank(a)-rank(b))[0]
  const item=k===3?doubleTask(line,lineBook[line][1],[w]):asEntry(line,w,types[k])
  item.icon=plazaIcon(w.en)||plazaTokens(line).map(plazaIcon).find(Boolean)||symbol
  if(!all.has(w.en))item.spaced=true
  banks[k].push(item)
 }
 const puzzles=[]
 const answer=all.get(example)
 const add=(cue,w,why,others)=>{
  const choices=[w.en,...others.filter(x=>x.en!==w.en&&x.cn!==w.cn).slice(0,2).map(x=>x.en)]
  puzzles.push({cue,choices,why,item:entry(w.en,w.cn,w,'pick')})
 }
 add(quiz,answer,goal,basic)
 for(const [i,w] of l.study.entries()){
  const near=basic.filter(a=>a.en!==w.en&&a.cn!==w.cn)
  const pieces=w.raw.match(/[A-Z]+/g)||[]
  const missing=w.raw.replace(/[A-Z]+/g,'＿')
  const other=near.find(x=>x.en.length===w.en.length&&[...w.en].filter((c,k)=>c!==x.en[k]).length===1)
  const group=l.groups[w.key]?.label||l.topic
  if(other){
   const k=[...w.en].findIndex((c,i)=>c!==other.en[i])
   add('把 '+other.en+' 的第 '+(k+1)+' 个字母换成 '+w.en[k]+'，找出新词。',w,other.en+' → '+w.en+'（'+w.cn+'）。再读一遍，留意'+group+'。',[other,...near.filter(x=>x!==other)])
  }else{
   add('根据意思「'+w.cn+'」补全 '+missing+'，选出完整单词。',w,w.en+' · '+group+'。留意 '+pieces.join(' … ').toLowerCase()+' 的写法。',near)
  }
 }
 pilots.set(j,{basic,puzzles,challenges,goal,transferDeck:()=>mixedMissions(challenges,review)})
 pilotDemos[j]=[quiz,example,goal]
}
extendPlaza(2,"🗺️","mat","把 map 最后的 p 换成 t，会得到什么？","map → mat。双唇闭合发 /m/，再试着听 am 末尾的 /m/。")
extendPlaza(3,"☀️","bus","哪个词表示公交车，末尾有蛇吐气一样的声音？","bus 的 s 在末尾，sit 的 s 在开头，都是 /s/。")
extendPlaza(4,"⛺","mat","哪个词表示垫子，读完时舌尖要碰到上齿龈？","mat 末尾的 t 发 /t/，top 把这个音放在开头。")
extendPlaza(5,"🧩","mat","在 at 前加上 /m/，得到什么词？","at 是元音加辅音，mat 在前面多了一个辅音。")
extendPlaza(6,"🍳","pan","把 pat 最后一个音换成 /n/，选出锅。","pan 的开头要闭唇送气，和 tap 结尾的 p 比较。")
extendPlaza(7,"🐟","fin","和 fan 开头相同，表示鱼鳍的是哪个词？","fin 和 fan 以 /f/ 开头，上牙轻触下唇。")
extendPlaza(8,"🐟","pin","哪个词中间的元音和 in 开头相同，意思是别针？","pin 和 in 都含短 i，试着去掉开头的 /p/。")
extendPlaza(9,"🪺","net","哪个词以鼻音 /n/ 开头，可以用来捕鱼？","net 的 n 在词首，fan 的 n 在词尾。")
extendPlaza(10,"🧳","pin","把 pan 的短 a 换成短 i。","pan → pin。开头和结尾不变，只换中间的元音。")
extendPlaza(11,"🍓","jam","哪个词表示果酱，末尾要闭上双唇？","jam 末尾是 am，fan 末尾是 an。比较双唇和舌尖。")
extendPlaza(12,"🍲","pot","和 hot 押韵，能用来煮汤的是什么？","hot → pot，保留短 o 和末尾的 t。")
extendPlaza(13,"🐕","dog","哪个词表示小狗，开头发音时喉咙会振动？","dog 开头的 d 和 red 末尾的 d 都读 /d/。")
extendPlaza(14,"🧢","cap","把 cat 最后一个音换成 /p/，得到什么？","cap 和 cat 开头的 c 都读 /k/。")
extendPlaza(15,"🐞","sun","哪个词中间的元音和 up 开头一样，在天上发光？","sun 的 u 读短音 /ʌ/，对照 up 和 mud。")
extendPlaza(16,"🎁","bag","哪个词表示包，最后的音和 gum 开头一样？","bag 的 g 在末尾，gum 的 g 在开头，都读 /ɡ/。")
extendPlaza(17,"📦","web","哪个词表示网，读完时双唇合上发出 /b/？","web 尾音与 bed 开头都是 /b/，不要在词尾加元音。")
extendPlaza(18,"🖊️","pen","哪个词和 bed 中间的音相同，能用来写字？","pen 里的 e 和 egg 开头一样读 /ɛ/。")
extendPlaza(19,"🍟","bed","把 bud 中间的 u 换成 e，读哪个词？","bud → bed，先听清短元音，再拼出首尾音。")
extendPlaza(20,"🐈","cats","把一只 cat 变成多只，词尾听起来像漏气声。","cat 末尾的 /t/ 是清音，cats 的 s 读 /s/。")
extendPlaza(21,"🐶","dogs","一只 dog 变成多只，哪个词读到最后喉咙还在振动？","dog 的尾音是浊音，dogs 的 s 读 /z/。")
extendPlaza(22,"🧒","kid","表示小孩，开头发音和 cat 一样，后面跟 i。","kid 用 k 表示 /k/，比较 cat 里的 c。")
extendPlaza(23,"🐔","hen","先轻轻哈气，再读 en，哪只动物出现了？","hen 的 h 读 /h/，开头轻轻呼气。")
extendPlaza(24,"🐀","rat","把 cat 的开头换成 /r/，得到一种小动物。","rat 和 cat 只换了开头，舌头不要碰上齿龈。")
extendPlaza(25,"🐸","frog","青蛙这个词开头有两个辅音，先发 f 再发什么？","frog 开头连读 /fr/，两个音之间不加元音。")
extendPlaza(26,"🪵","log","把 dog 的开头换成 l，得到一截木头。","log 开头的 l 要让舌尖碰到上齿龈。")
extendPlaza(27,"🔔","bell","什么词以两个 l 结尾，摇一摇会响？","bell 结尾的 ll 只表示一个 /l/。")
extendPlaza(28,"🕸️","web","把 wet 的尾音换成 /b/，变成蜘蛛结的东西。","web 和 wet 都要先把嘴唇收圆，再滑向短 e。")
extendPlaza(29,"🍓","jam","面包上涂什么？开头的声音和 jet 一样。","jam 里的 j 读 /dʒ/，先堵住气流再放开。")
extendPlaza(30,"🍠","yam","哪种食物以 yes 的第一个音开头？","yam 里的 y 是辅音 /j/，紧接着读 am。")
extendPlaza(31,"🦊","fox","哪个词表示狐狸，最后一个字母发两个音？","fox 的 x 连读 /k/ 和 /s/，别漏掉最后的气声。")
extendPlaza(32,"📝","quiz","表示小测验，词首的 q 和 u 要连在一起读。","quiz 开头的 qu 读 /kw/，和 quit 比较词尾。")
extendPlaza(33,"🚐","van","把 fan 的首音换成对应的浊音，会开来什么车？","van 的 v 读 /v/，位置和 f 相近，喉咙要振动。")
extendPlaza(34,"🦓","zoo","哪里能看到很多动物？开头的声音像蜜蜂嗡嗡叫。","zoo 里的 z 和 dogs 末尾的 s 都读 /z/。")
extendPlaza(35,"🚩","flag","哪个词表示旗子，元音和 bag 里的相同？","flag 保留短 a，开头的 f 和 l 连起来读。")
extendPlaza(36,"🏊","swim","哪个动作能在水里做，元音和 sit 相同？","swim 的 s 和 w 连起来读，中间是短 i。")
extendPlaza(37,"🛑","stop","看见红灯要做什么？元音和 hot 一样。","stop 保留短 o，开头两个音都要读清。")
extendPlaza(38,"🦀","crab","哪个海边小动物的元音和 bag 相同？","crab 中的 a 是短音，和 fish、hot 的元音不同。")
extendPlaza(39,"🥁","drum","乐队里哪件乐器的元音和 cup 一样？","drum 把 d、r 连起来，再读短 u 和 m。")
extendPlaza(40,"⛺","tent","露营时住的东西，哪个词的元音和 pen 相同？","tent 中间读短 e，尾部的 n 和 t 都要保留。")
extendPlaza(41,"🖐️","hand","哪个身体部位和 flag 中的元音一样？","hand 中间是短 a，注意鼻音 n 和末尾 d。")
extendPlaza(42,"🧗","cliff","哪个词指悬崖，词尾两个字母只发一个摩擦音？","cliff 末尾的 ff 只读一次 /f/。")
extendPlaza(43,"⚽","ball","在 all 前面加 b，会得到哪件玩具？","ball 和 call 共享 all，比较 roll 中的 oll。")
extendPlaza(44,"🎒","pack","收拾行李时用哪个动词？短 a 后面听见 /k/。","pack 的 ck 一起表示一个 /k/。")
extendPlaza(45,"🚢","ship","哪个词表示轮船，开头是让人安静的声音？","ship 开头的 sh 和 fish 末尾的 sh 都读 /ʃ/。")
extendPlaza(46,"👇","this","指手边的一件东西，哪个词以浊 th 开头？","this 要让气流从舌尖和牙齿间通过，同时振动声带。")
extendPlaza(47,"🛁","bath","哪个词表示洗澡，尾音与 thin 开头相同？","bath 末尾的 th 读清音 /θ/，与 this 的浊音不同。")
extendPlaza(48,"🍟","chip","把 ship 开头的 sh 换成 ch，得到什么词？","chip 开头读 /tʃ/，先阻住气流，再放开。")
extendPlaza(49,"🐝","buzz","蜜蜂的嗡嗡声，结尾有两个相同的字母。","buzz 结尾的 zz 表示一个 /z/，和 miss 的清音比较。")
extendPlaza(50,"📱","phone","哪件物品能用来打电话？开头听到 /f/。","phone 的 ph 读 /f/，不要拆成两个音。")
extendPlaza(51,"💍","ring","在 ing 前加 r，变成戴在手指上的东西。","ring 末尾的 ng 是一个鼻音 /ŋ/。")
extendPlaza(52,"🩷","pink","哪个词表示粉色，最后能听见鼻音再接 /k/？","pink 末尾的 nk 读 /ŋk/，和 ring 的结尾比较。")
extendPlaza(53,"🪑","bench","公园里可以坐的长椅，哪个词末尾有 ch？","bench 里 n 后接 ch，末尾读 /ntʃ/。")
extendPlaza(54,"🦸","cape","给 cap 加一个不发音的 e，帽子变成什么？","cape 里 a 读字母名，末尾 e 不用读。")
extendPlaza(55,"🪁","kite","给 kit 加一个不发音的 e，什么能飞起来？","kit 中的短 i 变成 kite 中的 /aɪ/。")
extendPlaza(56,"📝","note","给 not 加一个不发音的 e，变成便条。","note 里的 o 读 /oʊ/，与 not 的元音对比。")
extendPlaza(57,"🎂","cake","蛋糕这个词中，哪个元音靠末尾的 e 读出长音？","cake 里的 a 读 /eɪ/，再比较 kite 里的 i。")
extendPlaza(58,"🎵","flute","哪件乐器有 u e，却没有开头的 /j/ 滑音？","flute 里的 u e 读 /uː/，与 cube 中的 /juː/ 比较。")
extendPlaza(59,"🪢","rope","跳绳时用的东西，哪个词中有 o e？","rope 里的 o 读长音，末尾的 e 不发音。")
extendPlaza(60,"🧊","rice","在 ice 前加 r，得到什么主食？","rice 和 ice 都以 /aɪs/ 结尾，ce 读 /s/。")
extendPlaza(61,"📖","page","把 cage 的开头换成 p，得到书里的一页。","page 末尾的 ge 读 /dʒ/，与 cage 押韵。")
extendPlaza(62,"🏠","home","哪个词表示家，元音和 rope 相同？","home 里的 o 读 /oʊ/，再听听 love 的例外读音。")
extendPlaza(63,"📦","boxes","不止一个 box，要加什么词尾？","box 末尾有咝音，boxes 要多读一个音节 /ɪz/。")
extendPlaza(64,"🦘","jumped","昨天跳过，哪个词的 ed 听起来是 /t/？","jump 末尾是清音 /p/，所以 jumped 的 ed 读 /t/。")
extendPlaza(65,"📖","reading","正在看书，用 read 的哪一种形式？","read 保留原来的拼写，后面加 ing。")
extendPlaza(66,"🚦","go","哪个表示走的词以元音结尾，读出字母名？","go 是开音节，和闭音节 hop 的 o 比较。")
extendPlaza(67,"🌅","sunset","太阳落山时，把 sun 和 set 合成什么词？","sunset 可以拆成两个熟悉的小词，再合起来读。")
extendPlaza(68,"🤖","robot","哪个机器人的英文可以拆成 ro 和 bot？","robot 的第一个音节是开音节，第二个是闭音节。")
extendPlaza(69,"⚾","catch","接住球的动作，短 a 后面用三个字母表示 /tʃ/。","catch 末尾的 tch 只读一个音。")
extendPlaza(70,"🌉","bridge","哪个词表示桥，短 i 后接 /dʒ/？","bridge 末尾 dge 一起读，和 badge 的结尾对比。")
extendPlaza(71,"🥪","lunch","中午吃的那一餐，为什么结尾不用 tch？","lunch 在 ch 前有辅音 n，不是短元音直接接 /tʃ/。")
extendPlaza(72,"🥶","cold","哪个词表示冷，o 被辅音挡住却仍读长音？","cold 里的 old 常读 /oʊld/，可以和 gold 对比。")
extendPlaza(73,"🪰","fly","表示飞，哪个单音节词把 y 读成 /aɪ/？","fly 和 dry 都以 y 表示长 i。")
extendPlaza(74,"🐶","puppy","小狗这个词，最后的 y 和 happy 结尾相同。","puppy 有两个音节，末尾的 y 读 /i/。")
extendPlaza(75,"🍎","apple","哪个水果的最后一个音节含有 ple？","apple 可以按 ap 和 ple 分开读，再连起来。")
extendPlaza(76,"🕯️","badge","佩戴的徽章，哪个词以 dge 结尾？","badge 的 dge 表示 /dʒ/，和 cage 末尾的 ge 比较。")
extendPlaza(77,"🚗","car","在 ar 前加 c，什么能开上路？","car 里的 ar 连读，和 farm 里的 ar 对比。")
extendPlaza(78,"🌽","corn","哪个词表示玉米，和 fork 有相同的带 r 元音？","corn 里的 or 和 more 里的 ore 可以发相同的音。")
extendPlaza(79,"⭐","star","哪个词表示星星，带 r 的部分和 car 相同？","star 用 ar，storm 用 or，先听元音再拼写。")
extendPlaza(80,"🌿","fern","哪种植物的元音和 her 相同？","fern 里的 er 要合成一个带 r 元音。")
extendPlaza(81,"🐦","bird","哪个词表示鸟，用 ir 拼出与 turn 相同的元音？","bird 用 ir，turn 用 ur，听起来相同但拼写不同。")
extendPlaza(82,"👕","shirt","哪件上衣把带 r 元音拼成 ir？","shirt 和 her 的元音相近，记住各自的拼写。")
extendPlaza(83,"🚜","farm","哪个词指农场，元音和 star 相同？","farm 里是 ar，和 corn 里的 or 区别开。")
extendPlaza(84,"🌧️","rain","下雨时用哪个词？听到长 a 在词中。","rain 把 ai 放在 n 前，play 在词尾用 ay。")
extendPlaza(85,"🌳","tree","选出表示树的词，结尾两个相同的元音只读一个长音。","tree 里的 ee 读 /iː/，再和 team 中的 ea 比较。")
extendPlaza(86,"⛵","boat","把 goat 的首音换成 /b/，得到哪种交通工具？","boat 和 goat 都用 oa 表示长 o。")
extendPlaza(87,"💡","light","把 night 的首音换成 /l/，什么能照亮房间？","light 用 igh 表示长 i，gh 不另发音。")
extendPlaza(88,"🔑","key","哪个词表示钥匙，和 see 押韵却不用 ee？","key 词尾的 ey 和 see 的 ee 都读 /iː/。")
extendPlaza(89,"📚","book","哪个词表示书，元音和 look 相同？","book 里的 oo 是较短的 /ʊ/，与 moon 对比。")
extendPlaza(90,"🌙","moon","天上哪样东西的元音和 food 相同？","moon 和 food 里的 oo 都读 /uː/，比 book 里的音更长。")
extendPlaza(91,"🍇","fruit","哪类食物用 ui 表示与 grew 相同的元音？","fruit 里的 ui 和 grew 里的 ew 都能读 /uː/。")
extendPlaza(92,"🍲","food","book 和 food 都写 oo，哪个词指食物？","food 中的 oo 读 /uː/，book 中的 oo 读 /ʊ/。")
extendPlaza(93,"⏸️","pause","需要暂停视频，哪个词和 sauce 用相同的元音组合？","pause 和 sauce 都有 au，比较 saw 的 aw。")
extendPlaza(94,"🍞","bread","哪种食物的 ea 和 head 里的 ea 同音？","bread 和 head 中的 ea 都读 /ɛ/，不同于 team。")
extendPlaza(95,"🪙","coin","哪个词表示硬币，双元音放在两个辅音之间？","coin 在词中用 oi，boy 在词末用 oy。")
extendPlaza(96,"🐭","mouse","把 house 开头的 h 换成 m，哪种小动物出现了？","mouse 和 house 用 ou 表示滑动的 /aʊ/。")
extendPlaza(97,"👥","team","哪个词表示队伍，元音和 see 相同？","team 用 ea 表示长 e。听清元音，再选择拼法。")
extendPlaza(98,"🦵","knee","哪个身体部位开头写 k 却不读它？","knee 以 kn 开头，发音从 /n/ 开始。")
extendPlaza(99,"🐶","dogs","哪个复数词指多只狗，末尾读 /z/？","dog 末尾是浊音，所以 dogs 的 s 读 /z/，和 cats 对比。")
extendPlaza(100,"📏","taller","只比较两个人的身高，较高的那位用哪个词？","两者比较用 taller，一组中最高用 tallest。")
extendPlaza(101,"🐢","slowly","请同伴走得慢一点，用哪个词描述走的方式？","slow 加 ly 变成 slowly，说明动作是怎样完成的。")
extendPlaza(102,"🧩","careless","哪个词表示不小心，和 careful 意思相反？","care 加 less 表示缺少小心，和 ful 比较。")
extendPlaza(103,"🔓","unlock","门已经锁上，要做相反的动作，用哪个词？","un- 接 lock 表示解锁，指反向的动作。")
extendPlaza(104,"📖","reread","这页没看懂，再读一遍用哪个词？","re- 表示再次，reread 就是再读。pre- 则表示预先。")
extendPlaza(105,"💬","disagree","你和同伴意见不一样，给 agree 加什么前缀？","dis- 可以表示否定，disagree 就是不同意。")
extendPlaza(106,"🎲","unfair","分玩具时有人多拿了，给 fair 加什么表示不公平？","un- 加在 fair 前表示否定，注意和 re- 的意思区分。")
extendPlaza(107,"🛑","stopped","昨天停了下来，把 stop 变成过去式。","stop 末尾短元音后只有一个辅音字母，先双写 p 再加 ed。")
extendPlaza(108,"🐘","bigger","两个箱子中更大的一个，给 big 加 er 怎么写？","big 先双写末尾的 g，再加 er。")
extendPlaza(109,"🛠️","making","正在做手工，把 make 变成 ing 形式。","make 去掉不发音的 e 再加 ing。")
extendPlaza(110,"👶","babies","婴儿不止一个时，baby 的结尾怎样变？","辅音字母加 y 结尾，变复数时把 y 换成 i 再加 es。")
extendPlaza(111,"🩺","doctor","哪种职业名称以 or 结尾，能帮人看病？","doctor 末尾的 or 是弱读，比较 dollar 末尾的 ar。")
extendPlaza(112,"🪑","chair","哪个词表示椅子，元音和 hair 相同？","chair 里的 air 和 care 里的 are 可以读成同一个音。")
extendPlaza(113,"👂","hear","哪个动作要用到耳朵？在 ear 前面加 h。","hear 里的 ear 和 near 相同，比较 bear 的不同读音。")
extendPlaza(114,"⚖️","vein","叶脉和 receive 都写 ei，哪个词的 ei 读长 a？","vein 里的 ei 读 /eɪ/，receive 里的 ei 读 /iː/。")
extendPlaza(115,"🪁","flew","昨天风筝飞起来了，哪个词中 ew 和 grew 同音？","flew 里的 ew 读 /uː/，和 few 里的 /juː/ 比较。")
extendPlaza(116,"🍞","dough","做面包前先揉什么？末尾 ough 和 though 同音。","dough 中的 ough 读 /oʊ/，through 中的 ough 读 /uː/。")
extendPlaza(117,"🏙️","city","哪个词表示城市，开头的 c 和 cat 不同音？","city 的 c 在 i 前读 /s/，cat 的 c 在 a 前读 /k/。")
extendPlaza(118,"🧑‍🍳","chef","哪种职业在厨房工作？开头的 ch 读得像 sh。","chef 读 /ʃ/ 开头，比较 chin 的 /tʃ/ 和 school 里的 /k/。")
extendPlaza(119,"🚉","station","等火车要去哪里？词尾和 nation 押韵。","station 里的 tion 读 /ʃən/，和 vision 的 sion 比较。")
extendPlaza(120,"🖼️","picture","哪个词表示图片，和 nature 结尾的读音一样？","picture 里的 ture 在美式英语中常读 /tʃər/。")
extendPlaza(121,"🎭","actor","在舞台上表演的人，把 act 变成职业名称。","act 加 or 是 actor，比较 teach 加 er 的 teacher。")
extendPlaza(122,"🟢","greenish","这片叶子有点绿，但不是纯绿色。","green 加 ish 表示略带绿色，不表示更绿。")
extendPlaza(123,"🌞","sunny","太阳出来了，把 sun 变成描述天气的形容词。","sun 双写 n 再加 y，比较 rain 直接加 y。")
extendPlaza(124,"❤️","happiness","把 happy 变成表示幸福的名词。","happy 把 y 变成 i 再加 ness，表示一种状态。")
extendPlaza(125,"💳","payment","给商店付的钱或付款这个行为，用哪个名词？","pay 加 ment 变成 payment，表示行为或结果。")
extendPlaza(126,"🚰","washable","衣服标签上写着可以水洗，用哪个单词？","wash 加 able 表示能洗的，和 readable 的构词方式相同。")
extendPlaza(127,"🚲","bicycle","哪种车的前缀告诉你它有两个轮子？","bi- 表示二，uni- 表示一，tri- 表示三。")
extendPlaza(128,"🧑‍🏫","teacher","哪个词从 teach 变来，表示做这件事的人？","teach 加 er 是 teacher，比较 act 加 or 的 actor。")

// Lesson 26: only the new initial-l word is scored in exploration.
// Advanced rounds reuse the complete context, including a familiar word.
const contexts26=[
 ['lift','Lift one leg.','抬起一条腿。','⬆️'],
 ['lamp','The lamp is on the log.','灯在原木上。','💡'],
 ['lost','I lost the lid.','我把盖子弄丢了。','🔍'],
 ['left','My left leg hurts.','我的左腿疼。','⬅️'],
 ['list','Let me see your list.','让我看看你的清单。','📋'],
 ['lock','Let me lock the door.','让我来锁门。','🔒'],

 ['leaf','A leaf fell on my lap.','一片叶子落在我的膝上。','🍃'],
 ['lift','Can you lift the lid?','你能把盖子揭起来吗？','⬆️'],
 ['lamp','Put the lamp by the log.','把灯放在原木旁。','💡'],
 ['lost','Help me find the lost lid.','帮我找找丢失的盖子。','🔍'],
 ['left','Lift your left leg.','抬起你的左腿。','⬅️'],
 ['lion','The lion sits on a log.','狮子坐在一根原木上。','🦁'],

 ['lump','I have a lump on my lip.','我的嘴唇上起了个包。','👄'],
 ['lion','Let the lion out.','把狮子放出来。','🦁'],
 ['leaf','A leaf is on the lid.','盖子上有一片叶子。','🍃'],
 ['list','The list is on my lap.','清单在我的膝上。','📋'],
 ['lock','The lid has a lock.','盖子上有一把锁。','🔒'],
 ['lamp','Let me turn on the lamp.','让我来开灯。','💡'],

 ['lost list','I lost the list on my lap.','我把放在膝上的清单弄丢了。','🔍'],
 ['lift','Let us lift the log.','我们一起抬起这根原木吧。','⬆️'],
 ['left','The log is on the left.','原木在左边。','⬅️'],
 ['leaf','Look at the leaf on the log.','看看原木上的叶子。','🍃'],
 ['lamp','Let me turn off the lamp.','让我来关灯。','💡'],
 ['lion','The lion has a cut on its leg.','狮子的腿上有一道伤口。','🦁']
]
function installContexts26(){
 const words=new Map(lessons[25].bonus.map(w=>[w.en,w]))
 for(const [en,cn] of Object.entries({lift:'抬起',left:'左边',lock:'锁'}))words.set(en,{en,cn,raw:'L'+en.slice(1)})
 const banks=[[],[],[],[]]
 const challenges=contexts26.map(([keys,line,cn,icon],i)=>{
  const k=Math.floor(i/6),targets=keys.split(' ').map(key=>words.get(key)),w=targets[0]
  lineBook[line]??=[3000+i,cn]
  const item=k===3?doubleTask(line,cn,targets):entry(line,cn,w,['letter','read','speak'][k])
  item.icon=icon
  banks[k].push(item)
  return {item:entry(line,cn,w,'read'),cue:cn,choices:[line,...[1,2].map(d=>contexts26[(i+d)%contexts26.length][1])]}
 })
 dailyBanks.set(26,banks)
 Object.assign(pilots.get(26),{challenges,transferDeck:()=>mixedMissions(challenges,[])})
}
installContexts26()

// Keep the assessed word separate from its spoken sentence, even on retries.
const basicScenes26={
 leg:['Touch your leg.','Lift one leg.','My left leg hurts.'],
 lamp:['Turn on the lamp.','Let me turn off the lamp.'],
 lip:['My lip hurts.','I have a lump on my lip.','I bit my lip.'],
 log:['Hop over the log.','The bug is on a log.','The lion sits on a log.','Let us lift the log.'],
 lap:['The cat is on my lap.','A leaf fell on my lap.','The list is on my lap.'],
 let:['Let us run.','Let me see your list.','Let me lock the door.'],
 lot:['I see a lot of cats.','We have a lot of fun.','I read a lot of books.'],
 lid:['Put the lid on.','I lost the lid.','Can you lift the lid?'],
 lump:['Add a lump of sugar.','I have a lump on my lip.'],
 lost:['I lost my red pen.','I lost the lid.'],
 list:['I lost my shopping list.','Let me see your list.'],
 lion:['What does a lion eat?','The lion sits on a log.'],
 leaf:['The frog is on a leaf.','A leaf fell on my lap.'],
 look:['Look at the cat.','Look at the leaf on the log.']
}
for(const [i,[line,cn]] of [...lines26,['I bit my lip.','我咬到了嘴唇。'],['We have a lot of fun.','我们玩得很开心。'],['I read a lot of books.','我读很多书。']].entries()){
 lineBook[line]??=[3030+i,cn]
}
function contextualDeck26(deck,j){
 const scenes=guidedUnits.get(j).scenes
 const used=new Set()
 return deck.map(t=>{
  const [original,,en]=t.item
  const options=(scenes[en]||[]).filter(line=>!used.has(line))
  const line=original!==en?original:shuffle(options.length?options:[...scenes[en]])[0]
  used.add(line)
  return {...t,item:[line,lineBook[line][1],...t.item.slice(2)]}
 })
}

// Lesson 1 starts with a familiar object and changes a single detail at a time.
const unit1={
 goal:'找出 apple 和 cat 里的短音 /æ/。先听词首，再听词中，最后读一读 a cat 里的 a。',
 question:'哪个词里有短音 /æ/？',
 hint:'发 /æ/ 时嘴角轻轻展开，下巴放低。比较两个词里的元音。',
 pairs:[['up','向上'],['end','末尾'],['cut','剪'],['bug','小虫'],['met','遇见过'],['it','它'],['red','红色的'],['pen','钢笔'],['sit','坐']],
 heart:['a','an','i'],
 title:'鹿<ruby>蜀<rt>shǔ</rt></ruby>',
 lore:'<b>鹿<ruby>蜀<rt>shǔ</rt></ruby> · <ruby>杻<rt>niǔ</rt></ruby>阳之山</b><small>《山海经·南山经》</small><span>鹿蜀长得像马，头是白色的，尾巴是红色的。身上的花纹像老虎，叫声像有人在唱歌。</span><span>“其状如马而白首，其文如虎而赤尾，其音如<ruby>谣<rt>yáo</rt></ruby>。”</span>',
 lines:[
 ['Eat an apple.','吃个苹果吧。'],['An ant can run.','蚂蚁会跑。'],['This is a cat.','这是一只猫。'],['My bag is red.','我的包是红色的。'],['Sit on the mat.','坐在垫子上。'],['I am at home.','我在家。'],['I see a rat.','我看见一只老鼠。'],['Wash the pan.','洗一洗平底锅。'],['I feel sad.','我感到难过。'],['I have a cat.','我有一只猫。']
 ],
 rows:[
 ['hat','The cat has a hat.','小猫有一顶帽子。'],
 ['tag','The bag has a tag.','包上有个标签。'],
 ['jam','The jam is in the pan.','果酱在平底锅里。'],
 ['bat','The bat is on the mat.','球棒在垫子上。'],
 ['van','The cat is in a van.','猫在面包车里。'],
 ['nap','A cat can nap.','猫会打盹。'],
 ['nap','My cat can nap.','我的猫会打盹。'],
 ['van','My bag is in the van.','我的包在面包车里。'],
 ['hat','My cat sits on a hat.','我的猫坐在一顶帽子上。'],
 ['jam','Put the jam in the pan.','把果酱放进平底锅里。'],
 ['tag','Look at the tag.','看看这个标签。'],
 ['bat','Put the bat on the mat.','把球棒放在垫子上。'],
 ['hat','The cat is in a hat.','小猫戴着一顶帽子。'],
 ['bat','My bat is by the bag.','我的球棒在包旁边。'],
 ['tag','My bag has a tag.','我的包上有个标签。'],
 ['nap','The cat takes a nap.','小猫打了个盹。'],
 ['van','Look at the van.','看看这辆面包车。'],
 ['jam','I like apple jam.','我喜欢苹果酱。'],
 ['hat','The hat is on the mat.','帽子在垫子上。'],
 ['van','A bag is in the van.','面包车里有个包。'],
 ['jam','Sam has jam in a pan.','山姆的平底锅里有果酱。'],
 ['tag','A tag is on my bag.','我的包上有个标签。'],
 ['nap','My cat needs a nap.','我的猫需要打个盹。'],
 ['bat','My bat is on the mat.','我的球棒在垫子上。']
 ],
 scenes:{apple:['Pick an apple.'],ant:['An ant is on the bag.'],cat:['I like the cat.'],bag:['I pack my bag.'],mat:['The cat sits on a mat.'],at:['Look at the cat.'],rat:['The rat is on the mat.'],pan:['I need a pan.'],sad:['The cat is sad.']},
 extra:[['The rat is on the mat.','老鼠在垫子上。'],['The cat is sad.','小猫很难过。']]
}

const guidedUnits=new Map([[26,{lines:lines26,pairs:pairs26,heart:['look','book','cook'],scenes:basicScenes26,
 goal:'听出词首的 /l/，把它和后面的音拼起来，再读一读特殊词 look。',
 question:'哪个词以 /l/ 开头？',hint:'两个词的结尾一样。注意第一个音，发 /l/ 时舌尖轻抵上牙龈。'}]])
function installGuided(j,u){
 const l=lessons[j-1],banks=[[],[],[],[]]
 const words=new Map([...l.bonus,...(u.extensions||[])].map(w=>[w.en,w]))
 const remember=(line,cn,i)=>{lineBook[line]??=[3200+180*(j-1)+i,cn]}
 for(const [i,[line,cn]] of [...u.lines,...u.extra].entries())remember(line,cn,i)
 function add(en,line){
  const pool=u.scenes[en]??=[]
  if(!pool.includes(line))pool.push(line)
 }
 l.study.forEach((w,i)=>add(w.en,u.lines[i][0]))
 const challenges=u.rows.map(([key,line,cn,icon],i)=>{
  const k=Math.floor(i*4/u.rows.length),w=words.get(key)
  remember(line,cn,80+i)
  const item=k===3?doubleTask(line,cn,[w]):entry(line,cn,w,['letter','read','speak'][k])
  item.icon=icon||plazaIcon(key)||'🌟'
  banks[k].push(item)
  add(key,line)
  const alternatives=u.rows.filter(([en])=>en!==key)
  return {item:entry(line,cn,w,'read'),cue:cn,choices:[line,...[0,1].map(d=>alternatives[(i+d)%alternatives.length][1])]}
 })
 dailyBanks.set(j,banks)
 const pilot=pilots.get(j)
 Object.assign(pilot,{challenges,transferDeck:()=>mixedMissions(challenges,[])})
 guidedUnits.set(j,u)
}
installGuided(1,unit1)

// Lesson 2 reuses short a and changes who owns, sees or asks for an object.
installGuided(2,{
 goal:'第 1 关读过 mat 和 at。闭唇哼 /m/，把它放在 at 前面读 mat，再放在短 a 后面读 am。',
 question:'哪个词里有闭唇哼出的 /m/？',
 hint:'听开头还是结尾要闭唇。读 mat 先合唇再张开；读 am 先张开，最后合唇，不加“呃”。',
 pairs:[['cap','鸭舌帽'],['cat','猫'],['at','在'],['sad','难过的'],['fan','扇子'],['sat','坐过']],
 heart:['me','he','we'],
 title:'<ruby>狌<rt>xīng</rt>狌<rt>xīng</rt></ruby>',
 lore:'<b><ruby>狌<rt>xīng</rt>狌<rt>xīng</rt></ruby> · 招摇之山</b><small>《山海经·南山经》</small><span>招摇山上有一种像大猴子的动物，最显眼的是一对白耳朵。它能趴着走，也能像人一样站起来跑。</span><span>“其状如<ruby>禺<rt>yú</rt></ruby>而白耳，伏行人走。”</span><span>这里的“走”是跑的意思。</span>',
 lines:[
 ['This is my map.','这是我的地图。'],['The cat sits on a mat.','小猫坐在垫子上。'],['I am Sam.','我是山姆。'],
 ['I am mad.','我生气了。'],['A man has a map.','一位男士有一张地图。'],['Sam has a cat.','山姆有一只猫。'],['Look at me.','看看我。']
 ],
 rows:[
 ['mop','The man has a mop.','这位男士有一把拖把。'],
 ['mug','Sam has a mug.','山姆有一个杯子。'],
 ['mud','Mud is on the mat.','垫子上有泥。'],
 ['milk','Sam likes milk.','山姆喜欢牛奶。'],
 ['moon','Sam sees the moon.','山姆看见了月亮。'],
 ['ram','The man sees a ram.','这位男士看见了一只公羊。'],
 ['mug','The mug is on my mat.','杯子在我的垫子上。'],
 ['ram','Sam sees a ram.','山姆看到一只公羊。'],
 ['mop','Sam has a mop.','山姆有一把拖把。'],
 ['moon','I am looking at the moon.','我正在看月亮。'],
 ['milk','Give me some milk, please.','请给我一些牛奶。'],
 ['mud','Sam is in the mud.','山姆站在泥里。'],
 ['moon','Show me the moon.','指给我看月亮。'],
 ['mud','My mat has mud on it.','我的垫子沾了泥。'],
 ['mug','Pass me the mug.','请把杯子递给我。'],
 ['mop','Get me a mop.','帮我拿一把拖把。'],
 ['ram','A ram is by the man.','一只公羊在那位男士旁边。'],
 ['milk','Sam has some milk.','山姆有一些牛奶。'],
 ['mug','I put a map by the mug.','我把地图放在杯子旁。'],
 ['ram','Sam, look at the ram!','山姆，看看那只公羊！'],
 ['moon','Sam, look at the moon!','山姆，看看月亮！'],
 ['mop','The mop is by the mat.','拖把在垫子旁。'],
 ['mud','I am in the mud.','我站在泥里。'],
 ['milk','Pass me the milk.','请把牛奶递给我。']
 ],
 scenes:{map:['I see a map.'],mat:['Sit on the mat.'],am:['I am here.'],mad:['Sam is mad.'],man:['A man is in the cab.'],sam:['Sam has a red bag.'],me:['Look at me.','Pass me the mug.']},
 extra:[['Sam is mad.','山姆生气了。']]
})

// Lesson 3: hear /s/ at both ends, then contrast the voiced s of "is".
const newWords3=[{en:'sand',raw:'Sand',cn:'沙子'},{en:'us',raw:'uS',cn:'我们（作宾语）'}]
lessons[2].bonus.push(...newWords3)
pilots.get(3).basic.push(newWords3[1])
installGuided(3,{
 goal:'把第 2 关 mat 开头的 /m/ 换成 /s/，读 sat。再听 bus，找找 /s/ 跑到了哪里。',
 question:'哪个词有轻轻送气的 /s/？',
 hint:'听 sat 和 mat 时注意开头，听 bus 和 buzz 时注意结尾。手指轻放在喉咙上，/s/ 不振动，/z/ 会振动。',
 pairs:[['jam','果酱'],['mat','垫子'],['hit','击打'],['gap','缝隙'],['buzz','嗡嗡声'],['mad','生气的'],['lip','嘴唇'],['yet','还（没）']],
 heart:['is','it','at'],
 title:'<ruby>旋<rt>xuán</rt>龟<rt>guī</rt></ruby>',
 lore:'<b><ruby>旋<rt>xuán</rt>龟<rt>guī</rt></ruby> · 怪水</b><small>《山海经·南山经》</small><span>还记得鹿蜀住的<ruby>杻<rt>niǔ</rt></ruby>阳山吗？怪水从那里流出。传说水里住着一种龟，头像鸟，尾巴像蛇，叫声像劈开木头。</span><span>“其状如龟而鸟首<ruby>虺<rt>huǐ</rt></ruby>尾，其名曰旋龟，其音如判木。”</span>',
 lines:[
 ['I am Sam.','我是山姆。'],['Sam sat on a mat.','山姆坐在了垫子上。'],['Sit on the mat.','坐在垫子上。'],
 ['Steam is a gas.','水蒸气是一种气体。'],['We can go by bus.','我们可以坐公交车去。'],['I feel sad.','我感到难过。'],
 ['Sip your milk.','小口喝牛奶。'],['Yes, I do.','是的，我愿意。'],['This is my map.','这是我的地图。']
 ],
 rows:[
 ['sun','The sun is up.','太阳升起来了。'],
 ['sock','Sam has a sock.','山姆有一只袜子。'],
 ['soap','Sam needs soap.','山姆需要肥皂。'],
 ['sand','We sit on the sand.','我们坐在沙子上。'],
 ['star','Sam can draw a star.','山姆会画星星。'],
 ['us','Sit with us.','和我们一起坐吧。'],
 ['sea','We sit by the sea.','我们坐在海边。'],
 ['star','Sam sees a star.','山姆看到了一颗星星。'],
 ['sun','We sit in the sun.','我们坐在阳光下。'],
 ['soap','Pass Sam the soap.','把肥皂递给山姆。'],
 ['sock','Where is my sock?','我的袜子在哪里？'],
 ['us','Sam sat with us.','山姆和我们坐在了一起。'],
 ['sand','The sand is hot.','沙子很烫。'],
 ['sock','My sock is wet.','我的袜子湿了。'],
 ['sea','Sam sees the sea.','山姆看见了大海。'],
 ['soap','The soap is by the sink.','肥皂在洗手池旁边。'],
 ['star','The star is bright.','这颗星星很亮。'],
 ['sun','The sun is warm.','阳光暖洋洋的。'],
 ['us','Sam is with us.','山姆和我们在一起。'],
 ['sand','Sam sat on the sand.','山姆坐在了沙子上。'],
 ['sea','The bus is by the sea.','公交车在海边。'],
 ['sun','Sam sat in the sun.','山姆坐在阳光下。'],
 ['sock','My sock is in the bag.','我的袜子在包里。'],
 ['star','A star is on my bag.','我的包上有一颗星星图案。']
 ],
 scenes:{sam:['Sam has a red bag.'],sat:['Dad sat down.'],sit:['Please sit down.'],gas:['Water can be a gas.'],bus:['I read a book on the bus.'],sad:['The cat is sad.'],sip:['Take a sip of water.'],yes:['Say yes.'],is:['My bag is red.','This is a cat.']},
 extra:[['Water can be a gas.','水也可以是气体。'],['Take a sip of water.','喝一小口水。']]
})

// Lesson 4: keep the final stop in at/sat/mat, then move /t/ to the start.
const extra4=[{raw:'neT',en:'net',cn:'球网'},{raw:'weT',en:'wet',cn:'湿的'}]
lessons[3].bonus.push(...extra4,pilots.get(4).basic.find(w=>w.en==='tree'))
pilots.get(4).basic.push(...extra4)
heartList[4][0].tip='t 照常读 /t/，单读 to 时 o 读 /uː/。在 go to 里，to 也常轻读成 /tə/'
installGuided(4,{
 goal:'读一读前几关的 at、mat、sat，听听最后的 /t/。再把 /t/ 放到开头，用手指轻拍桌面，读 tap。',
 question:'哪个词有短促的 /t/？',
 hint:'听 sat 和 Sam 时，注意最后舌尖有没有抵住上牙龈。听 tap 和 map 时，留意开头是舌尖动，还是双唇合上。',
 pairs:[['am','是'],['sam','山姆'],['map','地图'],['mop','拖把'],['map','地图'],['fan','扇子'],['man','男人'],['pin','大头针']],
 heart:['to','go','no'],
 title:'<ruby>鯥<rt>lù</rt></ruby>',
 lore:'<b><ruby>鯥<rt>lù</rt></ruby> · <ruby>柢<rt>dǐ</rt></ruby>山</b><small>《山海经·南山经》</small><span>还记得旋龟的蛇尾巴吗？柢山也有一条长着蛇尾巴的怪鱼。它像牛，长着翅膀，传说还住在山坡上。</span><span>“有鱼<ruby>焉<rt>yān</rt></ruby>，其状如牛，陵居，蛇尾有翼。”</span><span>“陵居”就是住在山丘上。</span>',
 lines:[
 ['I am at home.','我在家。'],['Sam sat on a mat.','山姆坐在了垫子上。'],['Sit on the mat.','坐在垫子上。'],
 ['Touch the top of the box.','摸摸盒子顶部。'],['Tap the lid.','轻拍盖子。'],['The hen is fat.','这只母鸡胖乎乎的。'],
 ['My bag is tan.','我的包是棕褐色的。'],['Open the tin.','打开锡罐。'],['Run to the hut.','跑到小屋那里去。']
 ],
 rows:[
 ['tent','A mat is in the tent.','帐篷里有一张垫子。'],
 ['wet','The mat is wet.','垫子湿了。'],
 ['toy','My toy is on the mat.','我的玩具在垫子上。'],
 ['toes','Tap your toes.','用脚尖轻点地面。'],
 ['net','Look at the net.','看看球网。'],
 ['ten','Count to ten.','数到十。'],
 ['tree','Put the mat under the tree.','把垫子放到树下。'],
 ['tip','Look at the tip of the pencil.','看看铅笔尖。'],
 ['tent','Sam sat in the tent.','山姆坐在帐篷里。'],
 ['wet','My mat is wet, too.','我的垫子也湿了。'],
 ['tug','I like to tug on the rope.','我喜欢用力拉绳子。'],
 ['toy','Look at my toy.','看看我的玩具。'],
 ['ten','I can count to ten.','我能数到十。'],
 ['toes','Look at your toes.','看看你的脚趾。'],
 ['net','Sam sat by the net.','山姆坐在球网旁。'],
 ['tree','Look at the tall tree.','看看那棵高高的树。'],
 ['tip','Point to the tip of the pencil.','指一指铅笔尖。'],
 ['tent','Run to the tent.','跑到帐篷那里去。'],
 ['toy','My toy is in the tin.','我的玩具在锡罐里。'],
 ['tree','Sam sat under a tree.','山姆坐在一棵树下。'],
 ['net','Run to the net.','跑到球网那里去。'],
 ['tug','Use two hands to tug on the rope.','用双手用力拉绳子。'],
 ['wet','The tan bag is wet.','棕褐色的包湿了。'],
 ['tent','Put the mat in the tent.','把垫子放进帐篷里。']
 ],
 scenes:{at:['Look at the cat.'],sat:['Dad sat down.'],mat:['Where is my mat?'],top:['The cat is at the top of the tree.'],tap:['Tap the tin.'],fat:['The cat is fat.'],tan:['My hat is tan.'],tin:['Tap the tin.'],to:['Count to six.']},
 extra:[['The cat is at the top of the tree.','猫在树顶上。'],['Tap the tin.','轻拍锡罐。'],['The cat is fat.','小猫胖乎乎的。'],['My hat is tan.','我的帽子是棕褐色的。']]
})

function campScene4(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const mat=(x,y,k)=>'<g transform="translate('+x+' '+y+') scale('+k+')" stroke="#6e3a23" stroke-width="2">'+islandProps.mat+'</g>'
 const arrow='<path d="M188 37L226 65M207 66L226 65L222 47" stroke="#bf3724" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
 if(key==='tip')return '<g stroke="#6d3e22" stroke-width="3"><rect x="46" y="69" width="153" height="34" rx="6" fill="#ffc448"/><path fill="#ffdeb0" d="M199 69L248 86L199 103Z"/><path fill="#333" d="M230 80L248 86L230 92Z"/><rect x="44" y="69" width="26" height="34" rx="5" fill="#ff8f73"/></g>'+arrow
 if(key==='tug')return '<path d="M63 81H257" stroke="#69391b" stroke-width="17"/><path d="M63 81H257" stroke="#fbb852" stroke-width="13" stroke-dasharray="9 3"/>'+icon('✊',112,104,58)+icon('✊',178,104,58)+'<path d="M164 33H77l15 -13M77 33l15 13" fill="none" stroke="#bb381b" stroke-width="6"/>'
 if(key==='toy'&&has('tin'))return '<ellipse cx="160" cy="78" rx="59" ry="15" fill="#394c65"/>'+icon('🧸',160,95,85)+'<path d="M101 78Q160 103 219 78V130Q160 150 101 130Z" fill="#86cadc" stroke="#395069" stroke-width="4"/>'+icon('⭐',160,125,27)
 if(key==='toy'&&has('mat'))return mat(68,-6,1.84)+icon('🧸',160,106,93)
 if(key==='wet')return (has('bag')?'<g transform="translate(91 0) scale(1.4)" stroke="#633f2b" stroke-width="3">'+islandProps.bag.replace(/#[a-f0-9]{6}/gi,'#d8ad7e')+'</g>':mat(66,-6,1.85))+icon('💦',156,93,68)
 if(key==='tent'&&!has('run'))return '<path fill="#ef783b" stroke="#8a3f26" stroke-width="4" d="M48 134L157 15L268 134Z"/><path fill="#443a52" d="M86 132L157 38L231 132Z"/>'+(has('mat')?mat(108,55,1):icon('👦',158,131,58))
 if(key==='tree'&&(has('mat')||has('sam')))return icon('🌳',123,133,134)+(has('mat')?mat(146,53,1.1):icon('👦',180,130,52))
 if(key==='net'&&has('sam'))return icon('🥅',116,130,118)+icon('👦',220,130,65)
 return ''
}

// Keep word keys lowercase for recording and progress.
function lessonLabel(en){return (n===11&&['sam','pam'].includes(en)||n===9&&['nan','tim','pam'].includes(en)||n===8&&en==='i'||n===6&&['pam','sam'].includes(en)||n===5&&['i','sam'].includes(en))?en[0].toUpperCase()+en.slice(1):en}
const extra5=[{raw:'cAp',en:'cap',cn:'鸭舌帽'},{raw:'hAm',en:'ham',cn:'火腿'}]
lessons[4].bonus.find(w=>w.en==='pat').raw='pAt'
lessons[4].bonus.push(...extra5)
pilots.get(5).basic.push(...extra5)
for(const [en,cue,choices,why] of [
 ['at','从 mat 去掉开头的 /m/，还剩什么？',['at','am','mat'],'留下 /æ/ 和 /t/，合起来就是 at。'],
 ['pat','把 tap 的首尾两个音交换，读哪个词？',['pat','tap','cap'],'短 a 留在中间，/p/ 在前，/t/ 在后。'],
 ['ham','把 /h/、/æ/、/m/ 连起来读。',['ham','am','man'],'先轻轻呼气，最后闭唇哼 /m/。']
]){
 const w=pilots.get(5).basic.find(v=>v.en===en)
 pilots.get(5).puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(5,{
 goal:'把第 4 关的 at 拆成 /æ/ 和 /t/。前面添 /m/ 就是 mat，换成 /s/ 就是 sat。再去掉 /s/，读回 at。每听到一个音，就点一下手指。',
 question:'听一听，哪个音变了？',
 hint:'先数一数有几个音。两个音变成三个音时，听听开头多了什么。音的个数相同时，分别比一比开头和结尾。',
 pairs:[['sam','山姆'],['mat','垫子'],['sat','坐了'],['sam','山姆'],['am','是'],['pat','轻拍'],['ham','火腿']],
 heart:['i','it','in'],
 title:'<ruby>类<rt>lèi</rt></ruby>',
 lore:'<b><ruby>类<rt>lèi</rt></ruby> · <ruby>亶<rt>dǎn</rt>爰<rt>yuán</rt></ruby>之山</b><small>《山海经·南山经》</small><span>从上一关的<ruby>柢<rt>dǐ</rt></ruby>山向东走四百里，山上有很多水，却不长草木。这里的“类”像一只野猫，脖子上还长着一圈长毛。</span><span>“其状如<ruby>狸<rt>lí</rt></ruby>而有<ruby>髦<rt>máo</rt></ruby>，其名曰类。”</span>',
 lines:[
 ['I am Sam.','我是山姆。'],['Look at the mat.','看看垫子。'],['The cat is on the mat.','小猫在垫子上。'],['Sam sat on the mat.','山姆坐在了垫子上。'],
 ['I see an ant.','我看见一只蚂蚁。'],['Tap the mat.','轻拍垫子。'],['Sam has a bag.','山姆有一个包。'],['I like my bag.','我喜欢我的包。']
 ],
 rows:[
 ['cap','Sam has a cap.','山姆有一顶鸭舌帽。'],
 ['man','Look at the man.','看看那个男人。'],
 ['cab','I see a cab.','我看见一辆出租车。'],
 ['pat','I can pat the dog.','我可以轻拍小狗。'],
 ['ham','I like ham.','我喜欢吃火腿。'],
 ['fan','Sam has a fan.','山姆有一把扇子。'],
 ['man','The man sat down.','那个男人坐了下来。'],
 ['fan','Look at my fan.','看看我的扇子。'],
 ['cap','My cap is on the mat.','我的鸭舌帽在垫子上。'],
 ['cab','Sam sat in a cab.','山姆坐进了一辆出租车。'],
 ['ham','Sam likes ham.','山姆喜欢吃火腿。'],
 ['pat','I pat my cat.','我轻拍我的小猫。'],
 ['cab','Look at the cab.','看看那辆出租车。'],
 ['ham','I see ham on the plate.','我看见盘子里有火腿。'],
 ['fan','I have a fan.','我有一把扇子。'],
 ['pat','Can I pat the dog?','我能轻拍一下小狗吗？'],
 ['man','I see a man.','我看见一个男人。'],
 ['cap','I like my cap.','我喜欢我的鸭舌帽。'],
 ['pat','Sam can pat the cat.','山姆可以轻拍小猫。'],
 ['cap','Put the cap on the mat.','把鸭舌帽放在垫子上。'],
 ['ham','I have ham and an egg.','我有火腿和一个鸡蛋。'],
 ['fan','Put the fan on the mat.','把扇子放在垫子上。'],
 ['cab','I am in a cab.','我在出租车里。'],
 ['man','The man sat under a tree.','那个男人坐在了一棵树下。']
 ],
 scenes:{i:['I like my bag.'],mat:['It is a mat.'],sat:['Sam sat.','Sam sat on a mat.','Dad sat down.'],at:['I am at home.'],sam:['Sam sat in the tent.'],an:['I have an apple.'],tap:['Tap the tin.'],am:['I am at home.']},
 extra:[['It is a mat.','这是一张垫子。'],['Sam sat.','山姆坐下了。'],['I have an apple.','我有一个苹果。']]
})

function picture5(key,words){
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const mat=words.includes('mat'),sam=words.includes('sam')
 const background=mat?'<g transform="translate(50 -24) scale(2.2)" stroke="#664125" stroke-width="2">'+islandProps.mat+'</g>':sam?icon('👦',66,122,68):''
 const x=sam?193:160
 if(key==='pat')return background+icon(words.includes('dog')?'🐶':'🐱',x,137,92)+icon('🫳',x,56,61)
 if(key==='fan')return background+'<g transform="translate('+x+' 123)" stroke="#763926" stroke-width="3"><path d="M0 0L-83 -56A100 100 0 0 1 83 -56Z" fill="#ff896c"/>'+[-56,-28,0,28,56].map(a=>'<path transform="rotate('+a+')" d="M0 0V-96"/>').join('')+'<circle r="6" fill="gold"/></g>'
 if(key==='ham')return background+'<ellipse cx="'+x+'" cy="106" rx="89" ry="28" fill="white" stroke="#518eaf" stroke-width="4"/><ellipse cx="'+x+'" cy="88" rx="59" ry="34" fill="#ff958b" stroke="#ab433b" stroke-width="6"/><ellipse cx="'+(x+19)+'" cy="87" rx="11" ry="8" fill="ivory"/>'+(words.includes('egg')?icon('🍳',87,116,62):'')
 if(key==='man')return (words.includes('tree')?icon('🌳',100,134,130):'')+icon('👨',words.includes('tree')?202:x,125,99)
 if(key==='cab')return icon('🚕',160,133,125)+(sam?icon('👦',163,83,33):'')
 return background+icon('🧢',x,115,98)
}

// Lesson 6: hear the lip closure at either edge of a short word.
const cup6={raw:'cuP',en:'cup',cn:'杯子'}
lessons[5].bonus.push(cup6)
pilots.get(6).basic.push(cup6)
for(const [en,cue,choices,why] of [
 ['map','把 mat 最后的 /t/ 换成 /p/。',['map','mat','pan'],'开头和短 a 不变。读到结尾，双唇合上，读 map。'],
 ['tap','把 pat 的首尾音交换。哪个词的 /p/ 跑到了最后？',['tap','pat','pad'],'先用舌尖发 /t/，读短 a，再闭唇收尾。'],
 ['cup','哪个词只有结尾有 /p/？',['cup','pup','pot'],'cup 只在最后闭唇发 /p/。pup 的开头和结尾都有 /p/。']
]){
 const w=pilots.get(6).basic.find(v=>v.en===en)
 pilots.get(6).puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(6,{
 goal:'还记得 pat 和 tap 吗？手掌放在嘴前，读 pat 时感受开头的一小股气。读 tap 时，等到最后才合上嘴唇。再听 pup，数数嘴唇合了几次。',
 question:'听一听，/p/ 在哪里？',
 pairHints:['pat 开头送气，mat 开头闭唇哼 /m/。','开头变了，后面的 /æ/ 和 /n/ 保持不变。','tap 最后闭唇，pat 开头闭唇。试着对调两个音。','听结尾，map 用双唇收住，mat 用舌尖收住。','Pam 开头用嘴唇短促送气，Sam 开头从牙缝送气。','pad 的开头要闭唇，dad 的开头用舌尖。','nap 只在结尾读 /p/，pup 的开头和结尾都有 /p/。'],
 hint:'听到 /p/ 就用两根手指碰一下，模仿嘴唇合拢。留意有的词没有 /p/，有的词首尾都有。',
 pairs:[['mat','垫子'],['man','男人'],['pat','轻拍'],['mat','垫子'],['sam','山姆'],['dad','爸爸'],['pup','小狗']],
 heart:['put','pot','pat'],
 title:'<ruby>猼<rt>bó</rt>訑<rt>yí</rt></ruby>',
 lore:'<b><ruby>猼<rt>bó</rt>訑<rt>yí</rt></ruby> · 基山</b><small>《山海经·南山经》</small><span>离开“类”的家，往东三百里就是基山。山里有一种像羊的怪兽，长着九条尾巴、四只耳朵。找找它的眼睛，竟然长在背上！</span><span>“其状如羊，九尾四耳，其目在背。”</span>',
 lines:[
 ['Pat the dog.','轻拍小狗。'],['Look at the pan.','看看这口平底锅。'],['Tap the lid.','轻拍盖子。'],['I have a map.','我有一张地图。'],
 ['Pam has a cap.','帕姆有一顶鸭舌帽。'],['Sit on the pad.','坐在软垫上。'],['I need a nap.','我需要小睡一会儿。'],['Put the map in the bag.','把地图放进包里。']
 ],
 rows:[
 ['pin','Pam has a pin.','帕姆有一枚别针。'],
 ['cup','Tap the cup.','轻敲杯子。'],
 ['pup','I can pat the pup.','我可以轻拍小狗。'],
 ['pen','Put the pen on the map.','把钢笔放在地图上。'],
 ['pig','The pig needs a nap.','这只猪需要小睡一会儿。'],
 ['pot','I see a pan and a pot.','我看见一口平底锅和一口深锅。'],
 ['pen','Pam has a pen.','帕姆有一支钢笔。'],
 ['pup','The pup is on the pad.','小狗在软垫上。'],
 ['pot','Tap the pot with a spoon.','用勺子轻敲深锅。'],
 ['cup','Put the cup on the mat.','把杯子放在垫子上。'],
 ['pin','The pin is on the map.','别针在地图上。'],
 ['pig','Pam can pat the pig.','帕姆可以轻拍小猪。'],
 ['pot','Pam has a pot.','帕姆有一口深锅。'],
 ['pig','Can I pat the pig?','我能轻拍小猪吗？'],
 ['pen','Can you put the pen in the bag?','你能把钢笔放进包里吗？'],
 ['pin','Pam can see a pin.','帕姆能看见一枚别针。'],
 ['cup','Pam has a red cup.','帕姆有一个红杯子。'],
 ['pup','The pup takes a nap.','小狗睡了一小觉。'],
 ['pup','Pam has a pup.','帕姆有一只小狗。'],
 ['cup','Can you put the cup on the mat?','你能把杯子放在垫子上吗？'],
 ['pig','Pam can see a pig.','帕姆能看见一只猪。'],
 ['pot','Put the lid on the pot.','把盖子盖在深锅上。'],
 ['pen','Tap the map with a pen.','用钢笔轻点地图。'],
 ['pin','Pam has a big pin.','帕姆有一枚大别针。']
 ],
 scenes:{put:['Put the map in the bag.','Put the cap on the mat.'],pan:['I see a pan and a pot.'],pot:['The pot is hot.'],tap:['Tap the mat.'],pat:['I can pat the dog.'],map:['Put the map in the bag.'],nap:['The pup takes a nap.'],pam:['Pam has a pen.'],pad:['The pup is on the pad.']},
 extra:[['The pot is hot.','这口深锅很烫。']]
})

function picture6(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const side=has('pam')||has('pan')||has('bag')||has('spoon')
 const x=side?209:160
 const base=has('map')?icon('🗺️',160,139,140):has('pad')||has('mat')?'<ellipse cx="160" cy="119" rx="114" ry="24" fill="#ffb947" stroke="#8e5826" stroke-width="4"/>':''
 const prop=has('bag')?'🎒':has('pan')?'🍳':has('spoon')?'🥄':has('pam')?'👧':''
 const cup='<g transform="translate('+x+' 78)" stroke="#802e2a" stroke-width="4"><circle cx="35" cy="0" r="22" fill="none" stroke-width="10"/><path d="M-41 -37H41L34 37Q0 50 -34 37Z" fill="#ee4841"/><ellipse cy="-37" rx="41" ry="9" fill="#ffc9ac"/></g>'
 const main=key==='cup'?cup:icon(({pig:'🐷',pup:'🐶',pin:'🧷',pen:'🖊️',pot:'🍲'})[key],x,116,has('map')?74:100)
 const lid=has('lid')?'<path d="M109 52Q160 13 211 52Z" fill="#83beca" stroke="#395069" stroke-width="4"/><circle cx="160" cy="28" r="7" fill="#395069"/>':''
 return base+(prop?icon(prop,75,121,80):'')+main+lid+(has('nap')?icon('💤',238,52,45):has('pat')?icon('🫳',x,46,52):has('tap')&&!side?icon('👆',235,100,49):'')
}

// Lesson 7: sustain /f/, contrast /p/ and hear the voiced ending of "of".
const puff7={raw:'puFF',en:'puff',cn:'一小股气或烟'},finger7={raw:'Finger',en:'finger',cn:'手指'}
const pilot7=pilots.get(7)
lessons[6].bonus.push(finger7,puff7)
pilot7.basic.push(puff7,finger7)
for(const [en,cue,choices,why] of [
 ['fan','把 pan 的开头换成可以拉长的 /f/。',['fan','pan','fin'],'保留 an，只把双唇换成上牙轻碰下唇。'],
 ['fin','把 pin 的第一个音换成 /f/。',['fin','pin','fan'],'中间仍读短音 /ɪ/，结尾仍读 /n/。'],
 ['puff','哪个词只有结尾发 /f/？',['puff','fish','of'],'puff 的 /f/ 在最后。fish 的 /f/ 在开头，of 的 f 读 /v/。'],
 ['of','哪个词结尾的 f 要让喉咙振动？',['of','off','if'],'of 结尾读 /v/。off 和 if 都以 /f/ 收尾。']
]){
 const w=pilot7.basic.find(v=>v.en===en)
 pilot7.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(7,{
 goal:'还记得第 6 关的 pan 和 pin 吗？把开头短促的 /p/ 换成可以拉长的 /f/，读成 fan 和 fin。再听 if，找找 /f/ 跑到了哪里。',
 question:'听听气流在哪里变了。',
 pairHints:['fat 的开头可以一直吹气，pat 先闭唇再放开。','fit 和 pit 只换开头。试着把 fit 的第一个音拉长。','if 结尾是牙齿轻碰下唇，it 结尾用舌尖收住。','fan 和 pan 都以 an 结尾。只有 fan 开头可以持续吹气。','听 fin 和 pin 的开头，注意是唇齿相碰还是双唇相碰。','手指轻放在喉咙上。off 结尾的 /f/ 不振动，of 结尾的 /v/ 会振动。'],
 pairs:[['pat','轻拍'],['pit','坑'],['it','它'],['pan','平底锅'],['pin','别针'],['of','……的']],
 heart:['of','off','if'],
 title:'虎<ruby>蛟<rt>jiāo</rt></ruby>',
 lore:'<b>虎<ruby>蛟<rt>jiāo</rt></ruby> · <ruby>垠<rt>yín</rt></ruby>水</b><small>《山海经·南山经》</small><span>名字里有个“虎”，它会像老虎一样吼叫吗？传说它住在流向大海的河里，身子像鱼，尾巴像蛇，叫声却像<ruby>鸳<rt>yuān</rt>鸯<rt>yāng</rt></ruby>。</span><span>“其状鱼身而蛇尾，其音如<ruby>鸳<rt>yuān</rt>鸯<rt>yāng</rt></ruby>。”</span>',
 lines:[
 ['The cat is fat.','小猫胖乎乎的。'],['These shoes fit me.','这双鞋我穿着正合适。'],['Clap if you can hear me.','如果你能听见我说话，就拍拍手。'],
 ['I have a fan.','我有一把扇子。'],['I see a fin.','我看见一片鱼鳍。'],['Turn off the light.','把灯关掉。'],['I have a cup of milk.','我有一杯牛奶。']
 ],
 rows:[
 ['fish','The fish has a fin.','这条鱼有一片鱼鳍。'],
 ['frog','I see a fat frog.','我看见一只胖乎乎的青蛙。'],
 ['finger','Take the ring off your finger.','把戒指从手指上摘下来。'],
 ['puff','I see a puff of smoke.','我看见一小股烟。'],
 ['fog','I see a lot of fog.','我看见了浓雾。'],
 ['fast','Wave the fan fast.','快速摇动扇子。'],
 ['fun','It is fun to make a fan.','做扇子很有趣。'],
 ['puff','I feel a puff of air.','我感觉到一股气流。'],
 ['finger','Does the ring fit your finger?','这枚戒指戴在你的手指上合适吗？'],
 ['fun','It is fun to draw a fat cat.','画一只胖猫很有趣。'],
 ['fish','Look at the fin of the fish.','看看这条鱼的鱼鳍。'],
 ['fast','The fat cat can run fast.','这只胖猫跑得很快。'],
 ['frog','The frog jumps off the log.','青蛙从木头上跳下来。'],
 ['fog','Slow down if you see fog.','如果看见雾，就慢下来。'],
 ['frog','Wave if you see a frog.','如果看见青蛙，就挥挥手。'],
 ['fish','Can you draw a fat fish?','你能画一条胖乎乎的鱼吗？'],
 ['puff','Can you blow out a puff of air?','你能吹一口气吗？'],
 ['fun','Is it fun to wave a fan?','摇扇子好玩吗？'],
 ['fast','Clap fast if you can.','试试能不能快速拍手。'],
 ['fog','What a lot of fog!','好大的雾呀！'],
 ['finger','Can you point to the fin with one finger?','你能用一根手指指向鱼鳍吗？'],
 ['fast','Run fast if you hear the bell.','如果听到铃声，就快跑。'],
 ['fog','The car came out of the fog.','汽车从雾中开了出来。'],
 ['fish','Draw a picture of a fish.','画一幅鱼的画。'],
 ['fun','It is fun to jump off the mat.','从垫子上跳下来很有趣。'],
 ['finger','Lift your finger off the map.','把手指从地图上抬起来。'],
 ['puff','A puff of wind blew my hat off.','一阵风吹掉了我的帽子。'],
 ['frog','Can you draw a picture of a frog?','你能画一幅青蛙的画吗？']
 ],
 scenes:{foot:['Lift your foot off the mat.'],of:['I have a cup of milk.','Draw a picture of a fish.'],fish:['A fish can swim.'],fin:['The fish has a fin.'],fat:['I see a fat frog.'],if:['Wave if you see a frog.'],off:['Turn off the fan.'],fit:['Does the shoe fit your foot?'],fan:['Sam has a fan.']},
 extra:[['Lift your foot off the mat.','把脚从垫子上抬起来。'],['Does the shoe fit your foot?','这只鞋合你的脚吗？'],['A fish can swim.','鱼会游泳。'],['Turn off the fan.','关掉风扇。']]
})
function picture7(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 if(key==='fog')return icon(has('car')?'🚗':'🌳',162,126,111)+[40,65,90,115].map((y,i)=>'<path d="M'+(i%2?27:60)+' '+y+'h225" stroke="#eef5fa" stroke-width="16" stroke-linecap="round" opacity=".8"/>').join('')
 if(key==='puff')return icon(has('hat')?'🧢':has('smoke')?'🏠':'😗',has('hat')?225:87,116,88)+icon('💨',has('hat')?90:212,94,83)
 if(key==='finger')return icon(has('map')?'🗺️':has('fin')?'🐟':'💍',108,122,102)+icon('👈',227,94,78)
 const fan='<path d="M90 116L22 57Q90 -14 158 57Z" fill="#ff8765" stroke="#773414" stroke-width="3"/><path d="M90 116L55 34M90 116V23M90 116L125 34" stroke="#773414" stroke-width="3"/>'
 const draw=has('draw')||has('picture')
 const obj=has('cat')?'🐈':has('clap')?'👏':has('mat')?'🤸':has('shoe')?'👟':has('sock')?'🧦':has('log')?'🪵':has('bell')?'🔔':has('tree')?'🌳':has('box')?'📦':draw?'🖍️':has('wave')?'👋':''
 const side=has('fan')?fan:obj?icon(obj,77,118,72):''
 if(key==='fast')return (has('fan')?'<g transform="translate(104 0)">'+fan+'</g>':has('cat')||has('clap')?icon(obj,191,118,100):icon('🏃',192,122,110))+icon('💨',78,103,58)
 const ch=({fish:'🐟',frog:'🐸',fun:'😄'})[key]
 return side+icon(ch,side?219:160,121,side?94:115)
}

// Lesson 8: keep the consonants and change the vowel.
const extra8=[{en:'lid',raw:'lId',cn:'盖子'},{en:'bin',raw:'bIn',cn:'收纳箱'}]
lessons[7].bonus.push(...extra8)
const pilot8=pilots.get(8)
pilot8.basic.push(...extra8)
for(const [en,cue,choices,why] of [
 ['fin','把 fan 的中间音换成 /ɪ/。',['fin','fan','fit'],'保留 /f/ 和 /n/，只换元音。鱼鳍就是 fin。'],
 ['pit','把 pat 的 /æ/ 换成短音 /ɪ/。',['pit','pat','pin'],'开头闭唇，结尾舌尖收住。中间嘴张小一点，读 pit。'],
 ['sit','给 it 前面加一个 /s/，读哪个词？',['sit','sip','it'],'把 /s/ 和 /ɪ/、/t/ 连起来，读 sit。'],
 ['in','把 pin 的第一个音拿走，还剩什么？',['in','pin','it'],'去掉 /p/，再把 /ɪ/ 和 /n/ 连起来。']
]){
 const w=pilot8.basic.find(v=>v.en===en)
 pilot8.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(8,{
 goal:'还记得上关的 fan 和 fin 吗？开头和结尾不变，只换中间的音。先读 sat，再把嘴张小一点，读 sit。试试看，pat 能变成什么？',
 question:'短音 /ɪ/ 藏在哪里？',
 pairHints:['ink 和 in 开头都有 /ɪ/。ink 的最后还要用舌根收住 /k/。','听开头，读 in 时嘴比读 an 时张得小。','sat 和 sit 两头一样。短 i 比短 a 的舌位高。','把 pan 的短 a 换成短 i，平底锅就变成别针。','先吹气发 /f/，再听中间是 /ɪ/ 还是 /æ/。','it 和 at 只换开头的元音，最后都是 /t/。','if 和 it 都以短 i 开头。听结尾是吹气还是舌尖收住。','从 pat 到 pit，只把中间的音换成 /ɪ/。','sip 和 sit 都有 /ɪ/。sip 结尾要闭唇。','tin 和 tan 都有 /t/ 和 /n/，听中间的元音。','tap 变成 tip 时，嘴张小一点，舌头放松。'],
 pairs:[['in','在里面'],['an','一个'],['sat','坐了'],['pan','平底锅'],['fat','胖的'],['at','在'],['it','它'],['pat','轻拍'],['sit','坐'],['tan','棕褐色的'],['tap','轻拍']],
 heart:['i','it','in'],
 title:'<ruby>灌<rt>guàn</rt>灌<rt>guàn</rt></ruby>',
 lore:'<b><ruby>灌<rt>guàn</rt>灌<rt>guàn</rt></ruby> · 青丘山</b><small>《山海经·南山经》</small><span>上一关的虎<ruby>蛟<rt>jiāo</rt></ruby>叫起来像水鸟。青丘山上也有一种声音特别的鸟，长得像<ruby>斑鸠<rt>bān jiū</rt></ruby>，叫起来却像有人在大声喝止。</span><span>“其状如<ruby>鸠<rt>jiū</rt></ruby>，其音若<ruby>呵<rt>hē</rt></ruby>，名曰灌灌。”</span>',
 lines:[
 ['My pen has blue ink.','我的钢笔里有蓝墨水。'],['The cat is in the box.','小猫在盒子里。'],['Sit on the mat.','坐在垫子上。'],
 ['I see a pin.','我看见一枚别针。'],['Will it fit in my bag?','我的包里装得下它吗？'],['It is a fish.','它是一条鱼。'],
 ['Wave if you see a frog.','如果看见青蛙，就挥挥手。'],['The pup is in a pit.','小狗在坑里。'],['Sip the milk.','小口喝牛奶。'],
 ['Open the tin can.','打开锡罐。'],['Touch the tip of your nose.','摸摸你的鼻尖。'],['I can sit here.','我可以坐在这里。']
 ],
 rows:[
 ['lip','I have milk on my lip.','我的嘴唇上沾了牛奶。'],
 ['dig','I can dig a pit.','我会挖坑。'],
 ['bib','The bib is in the bag.','围嘴在包里。'],
 ['kit','I have an art kit.','我有一套画具。'],
 ['lid','Put the lid on the tin can.','盖上锡罐的盖子。'],
 ['bin','The ball is in the bin.','球在收纳箱里。'],
 ['lid','Can you lift the lid of the tin can?','你能掀起锡罐的盖子吗？'],
 ['bin','Will the toy fit in the bin?','这个玩具放得进收纳箱吗？'],
 ['lip','I can touch my lip.','我能摸到自己的嘴唇。'],
 ['kit','My pen is in the art kit.','我的钢笔在画具套装里。'],
 ['dig','The pup can dig in the sand.','小狗会在沙子里挖洞。'],
 ['bib','I see milk on the bib.','我看见围嘴上沾了牛奶。'],
 ['bib','Can you put the bib in the bag?','你能把围嘴放进包里吗？'],
 ['lip','Wipe your lip if it is wet.','如果嘴唇湿了，就擦一擦。'],
 ['bin','Put the block in the bin.','把这块积木放进收纳箱里。'],
 ['dig','Can you dig a pit in the sand?','你能在沙子里挖个坑吗？'],
 ['lid','I see a red lid.','我看见一个红盖子。'],
 ['kit','Can you find the art kit in the box?','你能找到盒子里的画具套装吗？'],
 ['kit','Put the art kit in the bag.','把画具套装放进包里。'],
 ['bib','Is it a blue bib?','这是一条蓝色的围嘴吗？'],
 ['dig','I like to dig in the sand.','我喜欢在沙子里挖洞。'],
 ['bin','I sit next to the bin.','我坐在收纳箱旁边。'],
 ['lip','I wipe my lip after a sip.','我喝了一小口后擦了擦嘴唇。'],
 ['lid','Will this lid fit the tin can?','这个盖子能盖上这个锡罐吗？']
 ],
 scenes:{i:['I can sit here.','I see a pin.'],six:['I see six fish.'],fin:['Look at the fin.','I see a fin on the fish.'],fish:['A fish can swim.','I see a fin on the fish.'],tin:['Put the lid on the tin can.'],in:['The ball is in the bin.'],if:['Wipe your lip if it is wet.'],sit:['I sit next to the bin.'],fit:['Will this lid fit the tin can?'],pit:['I can dig a pit.'],it:['Will it fit in my bag?'],sip:['I wipe my lip after a sip.']},
 extra:[['I see six fish.','我看见六条鱼。'],['Look at the fin.','看看鱼鳍。'],['I see a fin on the fish.','我看见鱼身上有一片鱼鳍。']]
})

function picture8(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const item=has('bag')?'🎒':has('milk')?'🥛':has('sip')?'🥤':has('wet')?'💧':has('touch')?'👉':has('pen')?'🖊️':has('box')?'📦':''
 const side=item?icon(item,66,116,69):''
 const x=side?201:160
 if(key==='lip')return side+icon('👄',x,110,102)
 if(key==='kit')return side+icon('🎨',x,120,100)+icon('🖌️',x+40,75,53)
 if(key==='bib')return side+icon('👶',x,75,73)+'<path d="M'+(x-44)+' 69q44 30 88 0v35q0 36 -44 36t-44 -36Z" fill="#5bc9ee" stroke="#1b6889" stroke-width="4"/>'+icon('⭐',x,123,31)
 if(key==='dig')return '<ellipse cx="161" cy="115" rx="122" ry="30" fill="#efbf75"/><ellipse cx="171" cy="114" rx="58" ry="19" fill="#844628"/><g transform="translate(166 105) rotate(27)" stroke="#613719" stroke-width="4"><rect x="-6" y="-88" width="12" height="67" fill="#ffae31"/><path d="M-25 -30H25V-9L0 6L-25 -9Z" fill="#57c3e6"/></g>'+icon(has('pup')?'🐶':'🏖️',85,109,62)
 if(key==='lid')return '<path d="M100 75V126Q160 150 220 126V75Z" fill="#89bdd0" stroke="#295572" stroke-width="3"/><ellipse cx="160" cy="75" rx="60" ry="12" fill="#315469"/><g transform="rotate(-12 160 37)" stroke="#83312c" stroke-width="3"><rect x="96" y="27" width="128" height="17" rx="8" fill="#de473f"/><ellipse cx="160" cy="28" rx="64" ry="12" fill="#ff7962"/></g>'
 return (has('sit')?icon('🧒',60,122,65):'')+icon(has('ball')?'⚽':has('toy')?'🧸':'🧱',169,91,77)+'<path d="M85 66H255L243 135H97Z" fill="#65cfbd" stroke="#26776f" stroke-width="4"/><rect x="140" y="82" width="60" height="12" rx="5" fill="#26776f"/>'
}

// Lesson 9: compare the tongue and lip closures, then transfer /n/ to both edges.
const chin9={en:'chin',raw:'chiN',cn:'下巴'}
lessons[8].bonus.push(chin9)
const pilot9=pilots.get(9)
pilot9.basic.push(chin9)
for(const [en,cue,choices,why] of [
 ['nap','把 map 开头的 /m/ 换成 /n/。',['nap','map','nip'],'保持短 a 和结尾的 /p/，先让舌尖抵住上牙龈。'],
 ['pin','在 in 前加 /p/，读哪个词？',['pin','pit','in'],'先双唇轻轻放气，再接上 /ɪ/ 和 /n/。'],
 ['pan','把 Pam 最后的 /m/ 换成 /n/。',['pan','pam','pin'],'中间仍是短 a。收尾时嘴唇分开，舌尖抵住上牙龈。'],
 ['nan','哪个词开头和结尾都能听见 /n/？',['nan','man','nap'],'读 Nan 时，舌尖抬起两次，中间读短 a。']
]){
 const w=pilot9.basic.find(v=>v.en===en)
 pilot9.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(9,{
 goal:'从第 8 关的 in 开始，听听 pin 和 tin 最后相同的鼻音。再把 /n/ 放到开头，读 nap。试着找出一个开头和结尾都有 /n/ 的词。',
 question:'听听 /n/ 在开头还是结尾。',
 pairHints:['nap 和 map 只换开头。读 nap 时嘴唇分开，读 map 时先闭唇。','net 开头舌尖抬起，met 开头双唇合拢。','pin 用鼻音收尾，pit 最后短促收住气流。','fan 和 fat 都以 /f/ 开头。只有 fan 最后能用鼻子哼出声。','Nan 和 man 结尾相同。Nan 的开头还要再发一次 /n/。','nip 开头抬起舌尖，sip 开头让气流穿过牙缝。','man 先闭唇，再用舌尖收尾。mat 最后没有鼻音。','听完短 i，tin 用舌尖收尾，Tim 用双唇收尾。','pan 最后嘴唇分开，Pam 最后双唇合拢。'],
 pairs:[['map','地图'],['met','遇见了'],['pit','坑'],['fat','胖的'],['man','男人'],['sip','小口喝'],['mat','垫子'],['tim','蒂姆'],['pam','帕姆']],
 heart:['no','go','now'],
 title:'<ruby>狸<rt>lí</rt></ruby>力',
 lore:'<b><ruby>狸<rt>lí</rt></ruby>力 · <ruby>柜<rt>jǔ</rt></ruby>山</b><small>《山海经·南山经》南次二经</small><span>听见汪汪声，你会猜是小狗吗？柜山的狸力长得像小猪，脚上还有突起的硬刺，叫起来却像狗。传说它出现的地方常有人动土修建房屋。</span><span>“其状如<ruby>豚<rt>tún</rt></ruby>，有距，其音如狗<ruby>吠<rt>fèi</rt></ruby>。”</span>',
 lines:[
 ['I need a nap.','我需要小睡一会儿。'],['I have a net.','我有一张网。'],['The pin is on the map.','别针在地图上。'],
 ['I like my fan.','我喜欢我的扇子。'],['Nan is in the garden.','奶奶在花园里。'],['The pup may nip my sock.','小狗可能会轻咬我的袜子。'],
 ['The man sat down.','那个男人坐了下来。'],['Open the tin can.','打开锡罐。'],['The pan is hot.','平底锅很烫。'],['No, thank you.','不用了，谢谢你。']
 ],
 rows:[
 ['nod','Nod if you see a fan.','如果你看见扇子，就点点头。'],
 ['now','I need a nap now.','我现在需要小睡一会儿。'],
 ['name','Write your name on the fan.','在扇子上写下你的名字。'],
 ['nose','The man has a red nose.','那个男人有个红鼻子。'],
 ['nest','Nan can see a nest.','奶奶能看见一个鸟巢。'],
 ['nut','Put the nut in the tin can.','把坚果放进锡罐里。'],
 ['chin','The man has milk on his chin.','那个男人的下巴上沾了牛奶。'],
 ['nest','The net is near the nest.','网在鸟巢附近。'],
 ['chin','Nan can touch her chin.','奶奶能摸到自己的下巴。'],
 ['nut','Nan has a nut.','奶奶有一颗坚果。'],
 ['now','Can I use the net now?','我现在可以用这张网吗？'],
 ['nose','Nan can touch her nose.','奶奶能摸到自己的鼻子。'],
 ['nod','Nod if you need a nap.','如果你想小睡一会儿，就点点头。'],
 ['name','The man can spell his name.','那个男人会拼写自己的名字。'],
 ['name','Can you tell Nan your name?','你能告诉奶奶你的名字吗？'],
 ['nut','Will the nut fit in the tin can?','锡罐里能放得下这颗坚果吗？'],
 ['nod','Nod if you see a pin.','如果你看见别针，就点点头。'],
 ['chin','Can you put the fan under your chin?','你能把扇子放在下巴下面吗？'],
 ['nest','Can you show Nan the nest?','你能把鸟巢指给奶奶看吗？'],
 ['now','Can we see Nan now?','我们现在能去看奶奶吗？'],
 ['nose','Can you hide your nose with a fan?','你能用扇子遮住鼻子吗？'],
 ['now','Put the fan away now.','现在把扇子收起来。'],
 ['nose','The man can wiggle his nose.','那个男人会动鼻子。'],
 ['nest','Nan found a nest in the tree.','奶奶在树上发现了一个鸟巢。'],
 ['name','My name is on the net.','网上写着我的名字。'],
 ['chin','The man can touch his chin.','那个男人能摸到自己的下巴。'],
 ['nut','I see a nut in the pan.','我看见平底锅里有一颗坚果。'],
 ['nod','Nod if you see a net.','如果你看见网，就点点头。']
 ],
 scenes:{no:['No, thank you.'],net:['My net is by the nest.'],nest:['Look at the nest.','My net is by the nest.'],nan:['Nan has a nut.'],pin:['Nod if you see a pin.'],fan:['Write your name on the fan.'],man:['The man has a red nose.'],pan:['I see a nut in the pan.'],tin:['Put the nut in the tin can.'],nap:['I need a nap now.']},
 extra:[['My net is by the nest.','我的网在鸟巢旁边。'],['Look at the nest.','看看鸟巢。']]
})
function picture9(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const side=has('nan')?'👵':has('net')?'🥅':has('pin')?'🧷':has('nap')?'💤':has('pan')?'🍳':has('tin')?'🥫':has('man')?'👨':''
 const fan='<path d="M73 117L14 57Q73 -4 132 57Z" fill="#ff9166" stroke="#773414" stroke-width="3"/><path d="M73 117L45 38M73 117V28M73 117L102 38" stroke="#773414" stroke-width="3"/>'
 const left=has('fan')?fan:icon(side,72,113,75)
 const arrow='<path d="M276 47V98M261 82L276 98L291 82" fill="none" stroke="#cf4720" stroke-width="7" stroke-linecap="round"/>'
 if(key==='nod')return left+icon('🙂',207,116,91)+arrow+'<path d="M261 62L276 46L291 62" fill="none" stroke="#cf4720" stroke-width="7"/>'
 if(key==='chin')return left+icon('🙂',210,116,100)+'<path d="M211 146V118M198 131L211 118L224 131" fill="none" stroke="#ce3422" stroke-width="6"/>'
 if(key==='name')return left+'<rect x="138" y="43" width="158" height="75" rx="12" fill="white" stroke="#147b91" stroke-width="6"/><text x="217" y="95" font-size="40" text-anchor="middle" fill="#14566c">Sam</text>'+icon('✏️',273,57,38)
 if(key==='nest')return left+'<path d="M125 104H298" stroke="#8f5728" stroke-width="15"/>'+icon('🥚',211,85,60)+'<path d="M151 68Q211 86 271 68Q211 155 151 68Z" fill="#c58b40" stroke="#75411e" stroke-width="6"/>'
 return left+icon(({now:'⏰',nut:'🌰',nose:'👃'})[key],211,120,99)
}

// Lesson 10: move one sound at a time, then transfer short a and i to new words.
const extra10=[{en:'rat',raw:'rAt',cn:'老鼠'},{en:'rag',raw:'rAg',cn:'抹布'},{en:'gap',raw:'gAp',cn:'空隙'},{en:'rip',raw:'rIp',cn:'撕破'}]
lessons[9].bonus.push(...extra10)
const pilot10=pilots.get(10)
pilot10.basic.push(...extra10)
for(const [en,cue,choices,why] of [
 ['fit','从 pan 到 pin，再到 fin。最后把 /n/ 换成 /t/。',['fit','fin','fan'],'保留 /f/ 和 /ɪ/，只换尾音。fit 的意思是合适、装得下。'],
 ['pit','把 pin 的最后一个音换成 /t/。',['pit','pat','pin'],'中间的 /ɪ/ 不变，结尾不再用鼻音。'],
 ['rag','只换 rat 的最后一个音，找出抹布。',['rag','rat','rip'],'保留 /r/ 和 /æ/，最后用舌根发 /ɡ/。'],
 ['gap','把 map 的开头换成 /ɡ/。',['gap','map','nap'],'只换开头，仍然读短 a，结尾闭唇发 /p/。'],
 ['sip','把 sit 的尾音换成 /p/。',['sip','sit','tap'],'开头的 /s/ 和中间的 /ɪ/ 不变，结尾双唇合拢。']
]){
 const w=pilot10.basic.find(v=>v.en===en)
 pilot10.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(10,{
 goal:'还记得上关的 pan 和 pin 吗？先换中间的音，再换开头，最后换结尾。每次只动一个音，试着把平底锅 pan 变成合适的 fit。',
 question:'比较两个词，哪个音变了？',
 pairHints:['map 和 mat 只换最后的音。先闭唇读 /p/，再用舌尖读 /t/。','从 fan 到 fin，开头和结尾不动，中间嘴张小一点。','tap 和 tip 只换中间音。短 a 张口大，短 i 张口小。','sit 和 sat 只换元音。听听短 i 和短 a。','pin 和 pan 的开头都闭唇，结尾都用舌尖。听中间音。','tin 和 tan 都用 /t/ 开头、/n/ 收尾，听元音。','pan 和 fan 只换开头。双唇放开读 /p/，上牙碰下唇读 /f/。','nap 和 map 只换开头。/n/ 抬起舌尖，/m/ 合起双唇。','fin 和 fit 只换结尾。/n/ 能哼出来，/t/ 短促收住。','sip 和 sit 的尾音不同。前者闭唇，后者用舌尖。'],
 pairs:[['mat','垫子'],['fin','鱼鳍'],['tip','尖端'],['sat','坐了'],['pan','平底锅'],['tan','棕褐色的'],['fan','扇子'],['map','地图'],['fit','合适'],['sit','坐']],
 heart:['said','sat','sit'],
 title:'<ruby>鴸<rt>zhū</rt></ruby>',
 lore:'<b><ruby>鴸<rt>zhū</rt></ruby> · <ruby>柜<rt>jǔ</rt></ruby>山</b><small>《山海经·南山经》南次二经</small><span>还记得上关叫声像狗的<ruby>狸<rt>lí</rt></ruby>力吗？同一座山上还住着一种像老鹰的鸟。仔细看它的脚，竟然像人的手！传说它一叫，就像在喊自己的名字。</span><span>“其状如<ruby>鸱<rt>chī</rt></ruby>而人手。”</span>',
 lines:[
 ['Can you find the park on the map?','你能在地图上找到公园吗？'],['Pass me the fan.','请把扇子递给我。'],['Tap the map.','轻点地图。'],['Sit next to me.','坐在我旁边。'],
 ['The pin is on the map.','别针在地图上。'],['Open the tin can.','打开锡罐。'],['The egg is in the pan.','鸡蛋在平底锅里。'],['I need a nap.','我需要小睡一会儿。'],
 ['Look at the fin of the fish.','看看这条鱼的鱼鳍。'],['Take a sip of water.','喝一小口水。'],['Mom said yes.','妈妈说可以。']
 ],
 rows:[
 ['rat','A rat ran past the fan.','一只老鼠从扇子旁跑了过去。'],
 ['pit','The man said to dig a pit.','那个男人说要挖一个坑。'],
 ['rag','Wipe the pan with a rag.','用抹布擦平底锅。'],
 ['fit','Will the fan fit in my bag?','我的包里装得下这把扇子吗？'],
 ['gap','I see a gap in the fan.','我看见扇子上有一道缝。'],
 ['rip','Do not rip the map.','别把地图撕破了。'],
 ['fit','Will the pin fit in the box?','盒子里放得下这枚别针吗？'],
 ['gap','The pin fell into a gap.','别针掉进了一道缝里。'],
 ['rat','The rat takes a nap.','老鼠睡了一小觉。'],
 ['rip','The pin can rip the bag.','别针可能会把包划破。'],
 ['pit','Sit by the sand pit.','坐在沙坑旁边。'],
 ['rag','The rag is next to the pan.','抹布就在平底锅旁边。'],
 ['rag','Can you wipe the tin can with a rag?','你能用抹布擦擦锡罐吗？'],
 ['rat','Tap the rat on the map.','点一下地图上的老鼠。'],
 ['fit','Can the map fit in this bag?','这个包能装下地图吗？'],
 ['pit','Can you find the pit on the map?','你能在地图上找到那个坑吗？'],
 ['rip','Did you rip the fan?','你把扇子撕破了吗？'],
 ['gap','Can the pin fit in the gap?','别针能放进这道缝里吗？'],
 ['gap','Mom said to leave a gap.','妈妈说要留一道空隙。'],
 ['rip','Did the pin rip the map?','是别针把地图划破了吗？'],
 ['pit','Dad said to fill the pit.','爸爸说要把坑填上。'],
 ['rat','I see a rat by the pan.','我看见一只老鼠在平底锅旁边。'],
 ['rag','Dad said to get a rag.','爸爸说去拿一块抹布。'],
 ['fit','Will this lid fit the pan?','这个盖子能盖上平底锅吗？']
 ],
 scenes:{said:['Mom said yes.','Dad said no.'],bag:['Will the fan fit in my bag?'],mat:['Get the mat.','I sit on a mat.'],sit:['I can sit.','I sit on a mat.'],pin:['Will the pin fit in the box?'],map:['Tap the map.'],fan:['Will the fan fit in my bag?'],pan:['Will this lid fit the pan?'],tin:['Can you wipe the tin can with a rag?'],nap:['The rat takes a nap.'],tap:['Tap the rat on the map.']},
 extra:[['Dad said no.','爸爸说不行。'],['Get the mat.','把垫子拿来。'],['I can sit.','我会坐。'],['I sit on a mat.','我坐在一张垫子上。']]
})
function picture10(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const fan='<path d="M78 116L16 61Q78 -9 140 61Z" fill="#ff9d52" stroke="#773414" stroke-width="3"/><path d="M78 116L50 39M78 116V28M78 116L106 39" stroke="#773414" stroke-width="3"/>'
 const prop=has('fan')?fan:icon(has('map')?'🗺️':has('tin')?'🥫':has('pan')?'🍳':has('nap')?'💤':has('sand')?'🏖️':has('dig')||has('fill')?'👷':has('said')?has('mom')?'👩':'👨':'🧷',78,118,82)
 const arrow='<path d="M211 23V62L199 50M211 62L223 50" stroke="#ba2a26" stroke-width="6" stroke-linecap="round" fill="none"/>'
 if(key==='rat')return prop+icon('🐀',208,120,98)
 if(key==='pit')return prop+arrow+'<ellipse cx="212" cy="96" rx="64" ry="28" fill="#d5a265"/><ellipse cx="212" cy="96" rx="50" ry="21" fill="#5e3927"/>'
 if(key==='rag')return prop+'<path d="M158 45Q206 25 261 47L276 120Q224 102 169 128Z" fill="#69d4c6" stroke="#277978" stroke-width="4"/><path d="M162 63Q206 43 266 65M166 105Q217 83 272 101" stroke="white" fill="none" stroke-width="6"/>'+icon('✨',258,59,38)
 if(key==='fit')return (has('lid')?icon('🍳',212,117,94)+'<ellipse cx="78" cy="82" rx="56" ry="15" fill="#95c5d0" stroke="#34536a" stroke-width="4"/><circle cx="78" cy="65" r="11" fill="#34536a"/>':prop+icon(has('box')?'📦':'🎒',212,123,100)) +icon('✅',273,56,41)
 if(key==='gap')return prop+arrow+'<path d="M139 72h56v48h-56ZM228 72h56v48h-56Z" fill="#ce8c4e" stroke="#73452c" stroke-width="4"/>'
 return prop+'<path d="M144 39H202L181 78L205 76L172 130H144ZM224 39H278V130H196L229 64L207 65Z" fill="#fff2c0" stroke="#82412e" stroke-width="4"/>'
}

// Lesson 11: compare the nasal endings before changing the onset.
const candy11={en:'candy',raw:'cANdy',cn:'糖果'}
lessons[10].bonus.push(candy11)
const pilot11=pilots.get(11)
pilot11.basic.push(candy11)
for(const [en,cue,choices,why] of [
 ['an','从 fan 去掉开头的 /f/，留下哪两个音？',['an','am','fan'],'留下 /æ/ 和 /n/。舌尖抬起，双唇分开。'],
 ['am','从 ham 去掉开头的 /h/，还剩哪个词？',['am','an','ham'],'先读短 a，再闭唇哼 /m/。'],
 ['pan','把 Pam 最后的 /m/ 换成 /n/。',['pan','pam','pin'],'保留 /p/ 和短 a，最后舌尖抵住上牙龈。'],
 ['clam','哪个词和 jam 一样，最后要合起双唇？',['clam','plan','tan'],'clam 和 jam 都以 /æm/ 结尾。plan 和 tan 以 /æn/ 结尾。'],
 ['plan','给 pan 的 /p/ 后面加上 /l/，读哪个词？',['plan','pan','clam'],'先连读 /p/ 和 /l/，再接上 an，读 plan。']
]){
 const w=pilot11.basic.find(v=>v.en===en)
 pilot11.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(11,{
 goal:'拿一面小镜子，慢慢读 am 和 an。哪一次最后合上嘴唇？给它们都加上 /p/，听听人名 Pam 怎么变成平底锅 pan。',
 question:'听开头和结尾，哪里换了音？',
 pairHints:['am 最后双唇合拢，an 最后舌尖抬起。','jam 和 ham 都以 am 结尾。听听开头是 /dʒ/ 还是 /h/。','ham 开头轻轻呼气，ram 开头舌头往后缩。','读完 an，双唇仍分开。读完 am，双唇合拢。','man 和 fan 末尾都是 an。先闭唇发 /m/，再试试上牙碰下唇发 /f/。','fan 和 pan 只换开头。/f/ 可以拉长，/p/ 很短。','ram 和 Sam 只换开头。听听有没有 /s/ 的气流。','Sam 开头有 /s/，am 直接从短 a 开始。','pan 和 Pam 只换结尾。听到 /m/ 就把双唇合上。','can 和 fan 的结尾都是 an，开头分别是 /k/ 和 /f/。'],
 pairs:[['an','一个'],['ham','火腿'],['ram','公羊'],['am','是'],['fan','扇子'],['pan','平底锅'],['sam','山姆'],['am','是'],['pam','帕姆'],['fan','扇子']],
 heart:['any','an','many'],
 title:'<ruby>猾<rt>huá</rt>褢<rt>huái</rt></ruby>',
 lore:'<b><ruby>猾<rt>huá</rt>褢<rt>huái</rt></ruby> · <ruby>尧<rt>yáo</rt></ruby>光山</b><small>《山海经·南山经》南次二经</small><span>上关的<ruby>鴸<rt>zhū</rt></ruby>叫起来像在喊自己的名字。这次听见咚咚的砍木头声，会是谁呢？传说这种怪兽长得像人，身上有像猪一样的硬毛，住在洞里，冬天会冬眠。</span><span>“穴居而冬<ruby>蛰<rt>zhé</rt></ruby>，其名曰<ruby>猾<rt>huá</rt>褢<rt>huái</rt></ruby>。”</span>',
 lines:[
 ['I am Sam.','我是山姆。'],['I like jam.','我喜欢果酱。'],['Put the ham in the pan.','把火腿放进平底锅里。'],
 ['I see an egg.','我看见一个鸡蛋。'],['The man has a map.','那个男人有一张地图。'],['Pass me the fan.','请把扇子递给我。'],
 ['The ram is on the hill.','公羊在山坡上。'],['Sam said yes.','山姆说可以。'],['Here is a pan.','这里有一口平底锅。'],
 ['Open the tin can.','打开锡罐。'],['Is there any jam left?','还有果酱吗？']
 ],
 rows:[
 ['tan','Sam has a tan hat.','山姆有一顶棕褐色的帽子。'],
 ['swam','Sam swam in the pool.','山姆在泳池里游了泳。'],
 ['plan','Sam has a plan.','山姆有个计划。'],
 ['clam','Sam found a clam.','山姆找到了一只蛤蜊。'],
 ['hand','Hold the fan in your hand.','把扇子拿在手里。'],
 ['candy','Is there any candy left?','还有糖果吗？'],
 ['clam','The man found a clam in the sand.','那个男人在沙子里找到了一只蛤蜊。'],
 ['tan','The man has a tan bag.','那个男人有一个棕褐色的包。'],
 ['hand','Sam has jam on his hand.','山姆手上沾了果酱。'],
 ['candy','Sam put the candy in a tin can.','山姆把糖果放进了锡罐。'],
 ['swam','The man swam past the boat.','那个男人从船旁游了过去。'],
 ['plan','Sam said it was a good plan.','山姆说这是个好计划。'],
 ['plan','Does Sam have a plan?','山姆有计划吗？'],
 ['hand','Will the fan fit in my hand?','我的手能握住这把扇子吗？'],
 ['candy','Does Sam have any candy?','山姆有糖果吗？'],
 ['swam','Who swam with Sam?','谁和山姆一起游了泳？'],
 ['clam','Did Sam find a clam on the beach?','山姆在海滩上找到蛤蜊了吗？'],
 ['tan','Is the ram tan?','这只公羊是棕褐色的吗？'],
 ['swam','Sam swam to the boat.','山姆游到了船边。'],
 ['candy','The candy is in the can.','糖果在罐子里。'],
 ['tan','Sam put on a tan cap.','山姆戴上了一顶棕褐色的鸭舌帽。'],
 ['hand','Sam will hold my hand.','山姆会牵着我的手。'],
 ['plan','The man made a plan.','那个男人制订了一个计划。'],
 ['clam','Sam drew a clam shell.','山姆画了一个蛤蜊壳。']
 ],
 scenes:{any:['Is there any jam left?','Is there any candy left?'],pan:['Put the jam in the pan.','Put the ham in the pan.'],jam:['Sam has jam on his hand.'],sam:['Sam said it was a good plan.'],fan:['Hold the fan in your hand.'],can:['The candy is in the can.'],man:['The man made a plan.'],ram:['Is the ram tan?'],an:['I see an ant.'],am:['I am at home.']},
 extra:[['Put the jam in the pan.','把果酱放进平底锅里。'],['I see an ant.','我看见一只蚂蚁。'],['I am at home.','我在家。']]
})
function picture11(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const person=has('man')?'👨':'👦'
 if(key==='tan'){
  const shape=has('ram')?'<ellipse cx="163" cy="78" rx="73" ry="46"/><path d="M122 102v31M188 102v31" stroke-width="14"/>':has('bag')?'<rect x="99" y="53" width="123" height="81" rx="14"/><path d="M136 53V39Q160 6 184 39V53" fill="none" stroke-width="9"/>':'<path d="M97 97Q95 29 160 29T223 97Z"/><path d="M'+(has('cap')?150:67)+' 97H251Q256 117 204 117H125Z"/>'
  return '<g fill="#d4a574" stroke="#835132" stroke-width="4">'+shape+'</g>'+(has('ram')?icon('🐏',216,107,70):'')
 }
 if(key==='swam')return '<path d="M0 98Q40 83 80 98T160 98T240 98T320 98V155H0Z" fill="#44b9e7"/>'+icon('🏊',125,122,106)+icon(has('boat')?'⛵':has('who')?'❓':'💦',243,93,58)
 if(key==='plan')return icon(person,76,117,72)+'<rect x="133" y="19" width="121" height="119" rx="10" fill="ivory" stroke="#89512e" stroke-width="5"/>'+[48,78,108].map(y=>'<path d="M148 '+y+'l7 7 12 -16" stroke="#14865d" stroke-width="5" fill="none"/><path d="M180 '+y+'h57" stroke="#33628e" stroke-width="5"/>').join('')+icon('✏️',256,109,46)
 if(key==='clam')return icon(has('drew')?'🖍️':has('beach')||has('sand')?'🏖️':person,76,120,76)+'<path d="M137 105Q115 19 212 22T288 105Q222 142 137 105Z" fill="#ffcdbd" stroke="#964b5c" stroke-width="4"/>'+[153,182,213,244,271].map(x=>'<path d="M211 118L'+x+' '+(32+Math.abs(x-213)*.45)+'" stroke="#cf7e78" stroke-width="4"/>').join('')
 if(key==='candy')return icon(has('can')?'🥫':person,79,123,78)+icon('🍬',207,116,95)
 const palm=icon('🖐️',170,128,109)
 if(has('jam'))return palm+'<ellipse cx="171" cy="96" rx="19" ry="12" fill="#ba1648"/>'
 if(has('fan'))return palm+'<path d="M190 115L195 28Q268 28 277 73Z" fill="#fa9451" stroke="#773414" stroke-width="3"/><path d="M190 115L226 33M190 115L253 45" stroke="#773414" stroke-width="3"/>'
 return icon('🤝',160,120,106)
}

// Lesson 12: keep /ɑ/ consistent in all transfer targets. Review off separately.
const extra12=[{en:'jog',raw:'jOg',cn:'慢跑'},{en:'job',raw:'jOb',cn:'工作；任务'},{en:'rod',raw:'rOd',cn:'杆；钓竿'}]
const pilot12=pilots.get(12)
lessons[11].bonus=lessons[11].bonus.filter(w=>w.en!=='log').concat(extra12)
pilot12.basic=pilot12.basic.filter(w=>w.en!=='log').concat(extra12)
for(const [en,cue,choices,why] of [
 ['pot','把 pat 的短 a 换成短 o。',['pot','pat','pit'],'开头闭唇，最后舌尖收住。中间下巴放低，读 /ɑ/。'],
 ['top','从 tap 到 tip，再把中间音换成 /ɑ/。',['top','tip','tap'],'只换中间的音，开头和结尾不变。'],
 ['hop','把 hot 最后的 /t/ 换成 /p/。',['hop','hot','pop'],'保留 /h/ 和短 o，最后双唇合上，读 hop。'],
 ['job','把 jog 的尾音换成 /b/。',['job','jog','sob'],'开头仍是 /dʒ/，最后闭唇发 /b/，表示一项任务。']
]){
 const w=pilot12.basic.find(v=>v.en===en)
 pilot12.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(12,{
 soundWords:['pat','pit','pot','tap','tip','top'],
 goal:'上关用 pan 煎火腿，今天换一口深锅 pot。先读 pat、pit、pot，再试着读 tap、tip、top。用手指点三下，找出每次变的是哪个音。',
 question:'听一听，哪里换了音？',
 pairHints:['ox 开头就是短 o。box 前面多了一个 /b/。','hat 的 /æ/ 舌头靠前，hot 的 /ɑ/ 舌头稍靠后。','pit 嘴张得小，pot 要放低下巴。','dot 和 hot 都以 ot 结尾。听开头是舌尖抵住牙龈，还是轻轻呼气。','in 和 on 都以鼻音 /n/ 结束，先听开头的元音。','复习第 7 关。if 和 off 都以 /f/ 收尾，off 在本课音标中标作 /ɔ/，嘴唇可以稍圆。','map 和 mop 开头闭唇，结尾也闭唇。只改变中间的音。','pop 和 pot 的开头都要闭唇。听最后是双唇还是舌尖收住。','tip 和 top 的开头与结尾都一样。读 top 时下巴放低。','not 和 hot 都有短 o。not 先用鼻子哼 /n/，hot 先呼气。'],
 pairs:[['box','盒子'],['hat','帽子'],['pit','坑'],['hot','热的'],['in','在里面'],['if','如果'],['map','地图'],['pot','锅'],['tip','尖端'],['hot','热的']],
 heart:['do','go','no'],
 title:'<ruby>彘<rt>zhì</rt></ruby>',
 lore:'<b><ruby>彘<rt>zhì</rt></ruby> · 浮玉山</b><small>《山海经·南山经》南次二经</small><span>还记得第 9 关叫起来像狗的<ruby>狸<rt>lí</rt></ruby>力吗？浮玉山上也有一种会这样叫的怪兽。它身子像老虎，却拖着一条牛尾巴。</span><span>“其状如虎而牛尾，其音如<ruby>吠<rt>fèi</rt></ruby>犬，其名曰<ruby>彘<rt>zhì</rt></ruby>。”</span>',
 lines:[
 ['I see an ox.','我看见一头公牛。'],['The pot is hot.','锅很烫。'],['Put the lid on the pot.','把盖子盖在锅上。'],['Put a dot on the map.','在地图上点一个点。'],
 ['The fan is on the table.','扇子在桌上。'],['Turn off the light.','把灯关掉。'],['Get the mop.','把拖把拿来。'],['The bubble went pop.','泡泡啪的一声破了。'],
 ['Put the lid on top.','把盖子盖在上面。'],['It is not hot.','它不烫。'],['What do you see?','你看见了什么？']
 ],
 rows:[
 ['cot','The cat is on the cot.','小猫在小床上。'],
 ['hop','Hop on one foot.','单脚跳。'],
 ['sob','I hear a sob on the bus.','我在公交车上听到一声抽泣。'],
 ['jog','We jog on the path.','我们在小路上慢跑。'],
 ['job','My job is to mop the floor.','我的任务是拖地。'],
 ['rod','The fishing rod is on the boat.','钓竿在船上。'],
 ['job','I did a good job with the mop.','我把地拖得很干净。'],
 ['rod','Put the fishing rod on the grass.','把钓竿放在草地上。'],
 ['hop','The frog can hop off the rock.','青蛙能从石头上跳下来。'],
 ['cot','Put the blanket on the cot.','把毯子放在小床上。'],
 ['jog','We do not jog in the hot sun.','我们不在烈日下慢跑。'],
 ['sob','Do you hear a sob?','你听见抽泣声了吗？'],
 ['hop','Can you hop on the dot?','你能跳到圆点上吗？'],
 ['cot','Do you see a cot in the tent?','你看见帐篷里的小床了吗？'],
 ['rod','Do you see my fishing rod?','你看见我的钓竿了吗？'],
 ['sob','Did you hear a sob on the train?','你在火车上听到抽泣声了吗？'],
 ['job','What job do you do at home?','你在家做什么家务？'],
 ['jog','Do you like to jog?','你喜欢慢跑吗？'],
 ['jog','I jog on the beach.','我在沙滩上慢跑。'],
 ['sob','The baby began to sob on the plane.','宝宝在飞机上开始抽泣。'],
 ['job','We can do the job together.','我们可以一起完成任务。'],
 ['rod','My rod is on the sand.','我的钓竿在沙子上。'],
 ['cot','The dog is not on the cot.','小狗不在小床上。'],
 ['hop','Hop off the mat.','从垫子上跳下来。']
 ],
 scenes:{do:['What do you see?','Do you like to jog?'],pot:['Get the pot.','The pot is hot.'],hot:['It is hot.','We do not jog in the hot sun.'],on:['The cat is on the cot.'],off:['Hop off the mat.'],dot:['Can you hop on the dot?'],not:['The dog is not on the cot.'],mop:['My job is to mop the floor.']},
 extra:[['Get the pot.','把锅拿来。'],['It is hot.','它很烫。']]
})
function picture12(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 if(key==='cot'){
  const bed='<g stroke="#7d4925" stroke-width="7" stroke-linejoin="round"><path d="M67 71V139M254 71V139"/><rect x="67" y="88" width="187" height="28" rx="8" fill="#fffcef"/></g><rect x="76" y="74" width="58" height="17" rx="8" fill="white"/>'
  return (has('tent')?icon('⛺',160,126,121):'')+bed+(has('blanket')?'<rect x="138" y="75" width="110" height="47" rx="8" fill="#38a89f"/>':has('cat')?icon('🐱',168,88,70):has('dog')?icon('🐶',31,133,46):'')
 }
 if(key==='hop'){
  const base=has('dot')?'<ellipse cx="210" cy="131" rx="47" ry="12" fill="#ed4436"/>':has('rock')?icon('🪨',71,134,63):has('mat')?'<ellipse cx="70" cy="129" rx="63" ry="13" fill="#2cb9a6"/>':''
  return base+'<path d="M85 101Q131 4 203 91l-17 -5M203 91l-2 -19" fill="none" stroke="#245e85" stroke-width="5" stroke-dasharray="8 4"/>'+icon(has('frog')?'🐸':has('foot')?'🦶':'🐰',204,72,63)
 }
 if(key==='rod')return icon(has('boat')?'⛵':has('sand')?'🏖️':has('grass')?'🌱':'🐟',77,126,72)+'<path d="M120 130Q170 7 251 23" stroke="#713c23" stroke-width="8" fill="none"/><path d="M250 24V120q-15 20 -20 -4" fill="none" stroke="#265479" stroke-width="3"/><circle cx="145" cy="104" r="13" fill="#fdaf27" stroke="#693918" stroke-width="3"/>'
 if(key==='sob')return icon(has('bus')?'🚌':has('train')?'🚆':has('plane')?'✈️':'👂',76,111,72)+icon('😢',209,121,104)
 if(key==='job')return icon(has('together')?'🤝':'📋',76,116,78)+'<g transform="rotate(19 212 81)"><path d="M209 14V99" stroke="#83461e" stroke-width="10"/><path d="M174 97H244L255 133H163Z" fill="#69d4db" stroke="#24608a" stroke-width="4"/><path d="M193 99L186 132M210 99V132M227 99L234 132" stroke="#24608a" stroke-width="4"/></g>'
 return icon(has('sun')?'☀️':has('beach')?'🏖️':'🌳',76,122,84)+icon('🏃',201,128,108)+(has('not')?icon('🚫',201,128,107):'')
}

// Lesson 13: contrast initial and final /d/ with /t/.
const pilot13=pilots.get(13), end13={en:'end',raw:'enD',cn:'末端；尽头'}
lessons[12].bonus.push(end13)
pilot13.basic.push(end13)
heartList[13]=heartList[13].map(w=>({...w,cn:'做；也用来提问',tip:'开头 d 读 /d/，特别记住 oe 读 /ʌ/，s 读 /z/。问你用 Do you …?，问一只小狗用 Does the dog …?'}))
for(const [en,cue,choices,why] of [
 ['dip','把 tip 开头的清音换成同位置的浊音。',['dip','tip','did'],'舌尖位置不变，把 /t/ 换成 /d/，读 dip。'],
 ['sad','把 sat 的尾音换成 /d/，表示难过。',['sad','sat','mad'],'保留 /s/ 和短 a，只换尾音。'],
 ['mad','把 mat 最后的 /t/ 换成浊音。',['mad','mat','sad'],'开头闭唇发 /m/，末尾用 /d/ 收住。'],
 ['end','哪个词以 /nd/ 收尾，表示尽头？',['end','den','bed'],'听 end 的最后两个音。先从鼻子出气发 /n/，再用 /d/ 收尾。']
]){
 const w=pilot13.basic.find(v=>v.en===en)
 pilot13.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(13,{
 soundWords:['tip','dip','sat','sad'],
 goal:'还记得上关的 dot 吗？听听开头的 /d/，再到 red 的末尾找它。读 dad 和 did 时，听见几次 /d/？试试把 tip 变成 dip，再把 sat 变成 sad。',
 question:'听一听，哪个音换了？',
 pairHints:['dad 两头都是 /d/，mad 开头要闭唇。','did 末尾用舌尖收住，dip 末尾闭唇。','dog 和 log 的开头不同，读 log 时舌尖抵住，气从两侧出来。','red 和 bed 都以 /d/ 收尾，bed 开头先闭唇。','先听 bed 的 /b/，再听 red 的 /r/。','tip 开头有一股气，dip 开头是浊音。','dot 先用舌尖挡气，hot 开头直接呼气。','保留短 a，比较 mad 和 mat 的尾音。','sad 的尾音是 /d/，sat 的尾音是 /t/。'],
 pairs:[['mad','生气的'],['dip','蘸'],['log','原木'],['bed','床'],['red','红色'],['tip','尖端'],['hot','热的'],['mat','垫子'],['sat','坐过']],
 heart:['does','do','did'],
 title:'<ruby>䍺<rt>huàn</rt></ruby>',
 lore:'<b><ruby>䍺<rt>huàn</rt></ruby> · <ruby>洵<rt>xún</rt></ruby>山</b><small>《山海经·南山经》南次二经</small><span>上关的<ruby>彘<rt>zhì</rt></ruby>会像狗一样叫。这一回，看看这只像羊的小兽。古书里说，它连嘴巴都没有！</span><span>“其状如羊而无口，不可杀也，其名曰<ruby>䍺<rt>huàn</rt></ruby>。”</span>',
 lines:[
 ['Dad is home.','爸爸到家了。'],['Did you see Dad?','你看见爸爸了吗？'],['The dog runs.','小狗跑起来了。'],['My hat is red.','我的帽子是红色的。'],['It is time for bed.','该睡觉了。'],['Dip a fry in ketchup.','拿一根薯条蘸点番茄酱。'],['Draw a red dot.','画一个红点。'],['Are you mad at me?','你在生我的气吗？'],['The dog looks sad.','小狗看起来很难过。'],['Does the dog like to dig?','小狗喜欢挖土吗？']
 ],
 rows:[
 ['den','The dog sees a fox in its den.','小狗看见一只狐狸在洞里。'],
 ['dish','Dad has a dish.','爸爸拿着一个盘子。'],
 ['damp','The dog is damp.','小狗身上湿湿的。'],
 ['drum','Dad taps the drum.','爸爸轻轻敲鼓。'],
 ['duck','Does the duck swim?','鸭子会游泳吗？'],
 ['end','The dog is at the end of the path.','小狗在小路尽头。'],
 ['duck','Did you see the duck in the pond?','你看见池塘里的鸭子了吗？'],
 ['end','Draw a red dot at the end of the line.','在线的末端画个红点。'],
 ['den','Did you see the fox in its den?','你看见洞里的狐狸了吗？'],
 ['dish','Put the dish on the red mat.','把盘子放到红垫子上。'],
 ['damp','My red hat is damp.','我的红帽子有点湿。'],
 ['drum','Did you hear the drum?','你听见鼓声了吗？'],
 ['drum','Dad has a red drum.','爸爸有一面红鼓。'],
 ['duck','The dog sees a duck.','小狗看见一只鸭子。'],
 ['end','Dad is at the end of the path.','爸爸在小路尽头。'],
 ['den','Does the fox sleep in its den?','狐狸在洞里睡觉吗？'],
 ['dish','The dish has a red dot.','盘子上有一个红点。'],
 ['damp','The bed is damp.','床有点潮。'],
 ['damp','Did you get your hat damp?','你把帽子弄湿了吗？'],
 ['den','The dog is by the den.','小狗在兽穴旁边。'],
 ['drum','Tap the red drum.','轻轻敲一敲红鼓。'],
 ['end','Put a dot at the end of the line.','在线的末端点一个点。'],
 ['dish','Dad put the dish on the mat.','爸爸把盘子放到了垫子上。'],
 ['duck','Does the duck see the dog?','鸭子看见小狗了吗？']
 ],
 scenes:{does:['Does the dog like to dig?','Does the duck swim?'],dig:['I can dig.','A dog can dig.'],did:['Did you hear the drum?'],dad:['Dad taps the drum.'],dog:['The dog sees a duck.'],red:['Tap the red drum.'],dot:['The dish has a red dot.'],bed:['The bed is damp.']},
 extra:[['I can dig.','我会挖土。'],['A dog can dig.','狗会挖土。']]
})
function picture13(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const dot='<circle cx="233" cy="97" r="10" fill="#ed382e"/>'
 const friend=has('dog')?'🐶':has('dad')?'👨':''
 if(key==='den')return '<path d="M91 133Q169 -99 296 133Z" fill="#946342"/><path d="M134 133Q181 -34 252 133Z" fill="#462e25"/>'+icon(friend,55,132,61)+icon(has('fox')?'🦊':'',191,125,64)+icon(has('sleep')?'💤':'',238,65,38)
 if(key==='dish')return (has('mat')?'<rect x="97" y="89" width="198" height="50" rx="9" fill="'+(has('red')?'#dc4532':'#49a998')+'"/>':'')+icon(friend,60,117,78)+'<ellipse cx="195" cy="97" rx="83" ry="31" fill="white" stroke="#5b9abb" stroke-width="6"/><ellipse cx="195" cy="97" rx="58" ry="20" fill="#d9f2fa"/>'+(has('dot')?dot:'')
 if(key==='damp')return (has('hat')?'<path d="M90 106V91a61 60 0 0 1 122 0v15Z" fill="#df4433"/><rect x="89" y="98" width="157" height="13" rx="6" fill="#ac241c"/>':icon(has('bed')?'🛏️':'🐶',154,129,105))+icon('💧',93,122,35)+icon('💧',216,101,37)+icon('💧',202,134,24)
 if(key==='drum')return icon(friend||'🎵',68,101,68)+icon('🥁',199,126,109)+icon('🎶',259,46,35)
 if(key==='duck')return '<ellipse cx="190" cy="118" rx="113" ry="26" fill="#63ccec"/>'+icon(friend,52,121,64)+icon('🦆',192,125,100)
 return has('line')?'<path d="M38 97H233" stroke="#364762" stroke-width="5"/>'+dot+icon('👇',232,76,50):'<path d="M20 155L208 89H247L146 155" fill="#be8c57"/>'+icon('🌳',91,97,79)+icon(friend,229,90,73)
}

// Lesson 14: transfer the initial /k/ across three short vowels.
const pilot14=pilots.get(14), extra14=[{en:'cub',raw:'Cub',cn:'幼兽'},{en:'clap',raw:'Clap',cn:'拍手'}]
lessons[13].bonus.push(...extra14)
pilot14.basic.push(...extra14)
heartList[14]=heartList[14].map(w=>({...w,tip:'come 的 c 还是 /k/，特别记住 o 像 cup 中的 u，读 /ʌ/。闭唇发 /m/，末尾 e 不出声。'}))
for(const [en,cue,choices,why] of [
 ['cot','把上关 dot 的开头换成 /k/，找出小床。',['cot','dot','cod'],'舌头后部发 /k/，保留短 o 和 /t/。'],
 ['cub','把 cup 最后的清音换成同位置的浊音。',['cub','cup','cut'],'最后双唇合上，/p/ 换成 /b/，读 cub。'],
 ['clap','在 cap 的 /k/ 后加一个 /l/，变成拍手。',['clap','cap','camp'],'先发 /k/，舌尖马上抬起发 /l/，两个音之间不停顿。'],
 ['camp','在 cap 的短 a 后面加一个闭唇鼻音。',['camp','clap','cap'],'先闭嘴哼 /m/，再松开双唇发 /p/。']
]){
 const w=pilot14.basic.find(v=>v.en===en)
 pilot14.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(14,{
 soundWords:['dot','cot','cat','cut'],
 goal:'上关的圆点 dot，换掉开头就变成小床 cot。再把中间音换成短 a，读出第 1 关的小猫 cat。试着读 cut，提前听一听下关的短 u。以前见过表示罐子的 can，今天用 Can you …? 问“你能……吗？”',
 question:'听一听，换的是开头、中间还是结尾？',
 pairHints:['cat 的开头用舌头后部发 /k/，mat 要先闭唇。','cup 和 cap 的开头和结尾一样，听中间的 /ʌ/ 和 /æ/。','cot 用舌头后部起音，dot 用舌尖起音。','cap 末尾闭唇，cat 末尾用舌尖收住。','can 和 pan 都用 /n/ 收尾，听开头是 /k/ 还是 /p/。','复习上关的 /d/。cod 以浊音结尾，cot 以清音 /t/ 结尾。','cop 和 cup 都以 /p/ 收尾，读 cop 时下巴放低一些。','cut 和 cat 都有 /k/ 和 /t/，短 u 舌头放松，短 a 嘴张得更宽。'],
 pairs:[['mat','垫子'],['cap','帽子'],['dot','圆点'],['cat','猫'],['pan','平底锅'],['cot','小床'],['cup','杯子'],['cat','猫']],
 heart:['come','some','home'],
 title:'<ruby>蛊<rt>gǔ</rt></ruby><ruby>雕<rt>diāo</rt></ruby>',
 lore:'<b><ruby>蛊雕<rt>gǔ diāo</rt></ruby> · 鹿吴之山</b><small>《山海经·南山经》南次二经</small><span>上关的<ruby>䍺<rt>huàn</rt></ruby>没有嘴。这一回，泽更水里传来了像小宝宝一样的声音。仔细看，原来是一只头上长角、模样像大雕的怪兽！</span><span>“其状如雕而有角，其音如<ruby>婴<rt>yīng</rt></ruby>儿之音。”</span>',
 lines:[
 ['The cat sits on a mat.','小猫坐在垫子上。'],['My cup is red.','我的杯子是红色的。'],['The dog is on the cot.','小狗在小床上。'],['Dad has a red cap.','爸爸有一顶红帽子。'],['Can you see the cat?','你能看见小猫吗？'],['Does the cat like cod?','小猫喜欢吃鳕鱼吗？'],['The cop helps Dad.','警察帮助爸爸。'],['Cut the paper.','把纸剪开。'],['Come and see the cat.','过来看看小猫吧。']
 ],
 rows:[
 ['cub','Can you see the cub?','你能看见那只幼兽吗？'],
 ['camp','My cot is at camp.','我的小床在营地里。'],
 ['clap','Can you clap?','你会拍手吗？'],
 ['cost','How much does the cap cost?','这顶帽子多少钱？'],
 ['cob','Dad cut the corn off the cob.','爸爸把玉米粒从玉米棒上切了下来。'],
 ['club','Come to our art club.','来参加我们的美术社团吧。'],
 ['club','Can I join the chess club?','我能加入国际象棋社团吗？'],
 ['cub','Does the cub like cod?','这只幼兽喜欢吃鳕鱼吗？'],
 ['camp','Did you take your cup to camp?','你把杯子带到营地去了吗？'],
 ['clap','Can you clap twice?','你能拍两下手吗？'],
 ['cost','How much does this cup cost?','这个杯子多少钱？'],
 ['cob','Can you eat corn on the cob?','你能直接啃玉米棒吗？'],
 ['cob','Can I have corn on the cob?','我能吃一根玉米棒吗？'],
 ['club','Can we start a book club?','我们能办一个读书会吗？'],
 ['cost','Does the red cap cost more?','红帽子更贵吗？'],
 ['cub','The cub is on the cot.','幼兽在小床上。'],
 ['camp','Come to camp with me.','和我一起来营地吧。'],
 ['clap','I can clap to the music.','我能跟着音乐拍手。'],
 ['clap','Can you clap with me?','你能和我一起拍手吗？'],
 ['cost','Does the cup cost less?','这个杯子更便宜吗？'],
 ['club','Come to our music club.','来参加我们的音乐社团吧。'],
 ['cob','Can you see the corn on the cob?','你能看到玉米棒上的玉米粒吗？'],
 ['camp','I left my cap at camp.','我把帽子落在营地了。'],
 ['cub','The cub can swim.','幼兽会游泳。']
 ],
 scenes:{cat:['A cat sits.','Can you see the cat?'],cap:['It is a cap.','The cat has a cap.'],can:['Can you clap?'],come:['Come and see the cat.','Come to camp with me.'],cod:['Does the cub like cod?'],cup:['How much does this cup cost?'],cot:['My cot is at camp.'],cut:['Dad cut the corn off the cob.']},
 extra:[['A cat sits.','一只猫坐着。'],['It is a cap.','这是一顶帽子。'],['The cat has a cap.','小猫有一顶帽子。']]
})
function picture14(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const cot='<path d="M92 90V141M255 90V141M92 119H255" fill="none" stroke="#805031" stroke-width="9"/><rect x="97" y="97" width="153" height="19" rx="7" fill="#f7fffe" stroke="#4fa79e" stroke-width="3"/>'
 const item=has('cup')?icon('☕',86,116,80):'<path d="M33 94a53 51 0 0 1 106 0h22v11H32Z" fill="#e44332"/>'
 if(key==='camp')return icon('⛺',213,127,114)+(has('cot')?'<g transform="translate(-55 28) scale(.85)">'+cot+'</g>':has('cap')||has('cup')?item:icon('🙋',69,125,74))
 if(key==='cub')return (has('cot')?cot:has('swim')?'<ellipse cx="160" cy="106" rx="139" ry="29" fill="#55cded"/>':has('cod')?icon('🐟',247,125,64):icon('🌲',72,121,78))+icon('🐻',170,has('cot')?96:110,72)+(!has('cot')?icon('🐾',146,134,26):'')
 if(key==='cost')return item+icon('🏷️',222,99,72)+icon('🪙',204,137,37)+icon('🪙',244,137,37)+(has('less')?icon('⬇️',279,52,32):has('more')?icon('⬆️',279,52,32):'')
 if(key==='club')return icon('🧒',51,118,66)+icon(has('book')?'📚':has('music')?'🎵':has('chess')?'♟️':'🎨',156,115,87)+icon('👧',263,118,66)
 if(key==='clap')return has('twice')||has('with')?icon('👏',88,119,90)+icon('👏',228,119,90):icon('👏',159,127,112)+(has('music')?icon('🎵',258,73,49):'')
 return icon('🌽',160,128,113)+(has('cut')?icon('👨',54,111,64)+icon('🔪',248,110,63):has('eat')?icon('😋',60,114,73):'')
}

// Lesson 15: short u at the start and in the middle. Contrast push.
const pilot15=pilots.get(15), bump15={en:'bump',raw:'bUmp',cn:'凸起；颠簸处'}
lessons[14].bonus.push(bump15)
pilot15.basic.push(bump15)
heartList[15]=heartList[15].map(w=>({...w,tip:'读 push 时双唇稍圆，u 读短短的 /ʊ/，和 cup 里放松嘴唇的 /ʌ/ 不同。最后 sh 一起读 /ʃ/，像提醒大家安静。'}))
for(const [en,cue,choices,why] of [
 ['cup','把上关 cap 的短 a 换成短 u。',['cup','cap','cut'],'先发 /k/，放松嘴唇读 /ʌ/，最后双唇合上发 /p/。'],
 ['fun','把 fan 中间的音换成 up 开头的音。',['fun','fan','sun'],'保留 /f/ 和 /n/，只把 /æ/ 换成 /ʌ/。'],
 ['hut','把上关 cut 开头的 /k/ 换成 /h/。',['hut','cut','nut'],'开头轻轻呼气，后面仍读 /ʌ/、/t/。'],
 ['bump','哪个词中间有短 u，结尾先闭唇哼 /m/ 再发 /p/？',['bump','bun','bus'],'听最后两个音。双唇合上哼 /m/，再松开读 /p/。']
]){
 const w=pilot15.basic.find(v=>v.en===en)
 pilot15.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(15,{
 soundWords:['cap','cup','cat','cut','cup','push'],
 goal:'上关的帽子 cap 怎么变成杯子 cup？听完再试试 cat 和 cut。听 up 的开头和 pup 的中间，找到相同的短 u。最后听 push，它的 u 有什么不同？',
 question:'短 u 在哪里？听听哪个音变了。',
 pairHints:['up 和 pup 都有 /ʌ/ 和 /p/。pup 的开头还要先闭一次嘴唇。','sun 和 fun 都以 un 结尾。听开头是 /s/ 还是上牙轻碰下唇的 /f/。','mud 和 mad 都以 /d/ 收尾。读 mud 时嘴巴比 mad 放松。','bus 用 /s/ 收尾，bun 用鼻音 /n/ 收尾。','us 和 up 都以短 u 开头。听最后是气流声还是双唇收住。','um 结尾闭唇哼 /m/，us 结尾让气从牙缝出来。','上关的 cap 和 cup 只差中间音。读 cup 时嘴唇放松。','fan 的短 a 嘴张得更宽，fun 的短 u 嘴唇放松。','pop 的短 o 下巴放低，pup 的短 u 嘴巴自然张开。','复习第 12 关的 not。听中间是短 o 还是短 u。'],
 pairs:[['pup','小狗'],['fun','有趣的'],['mad','生气的'],['bun','小面包'],['up','向上'],['us','我们'],['cap','帽子'],['fan','扇子'],['pop','啪的一声'],['not','不']],
 heart:['push','pull','rush'],
 title:'<ruby>瞿<rt>qú</rt></ruby>如',
 lore:'<b><ruby>瞿<rt>qú</rt></ruby>如 · <ruby>祷<rt>dǎo</rt></ruby>过之山</b><small>《山海经·南山经》南次三经</small><span>上关的<ruby>蛊雕<rt>gǔ diāo</rt></ruby>叫起来像小宝宝。这只白头、人脸的鸟，叫起来却像在喊自己的名字。再数数它的脚，居然有三只！</span><span>“白首三足，人面，其名曰<ruby>瞿<rt>qú</rt></ruby>如。其鸣自号也。”</span>',
 lines:[
 ['Put your hands up.','把双手举起来。'],['The sun is up.','太阳升起来了。'],['The pup is in the mud.','小狗在泥里。'],['Here comes the bus.','公交车来了。'],['Come with us.','和我们一起来吧。'],['Um, let me think.','嗯，让我想想。'],['Can you fill my cup?','你能把我的杯子装满吗？'],['This is fun!','这真好玩！'],['The pup is wet.','小狗身上湿了。'],['I see a nut.','我看见一颗坚果。'],['Push the door open.','把门推开。']
 ],
 rows:[
 ['bun','Put the bun by the cup.','把小面包放在杯子旁边。'],
 ['hut','The pup is by the hut.','小狗在小屋旁边。'],
 ['tub','The pup is in the tub.','小狗在浴盆里。'],
 ['run','Can the pup run?','小狗会跑吗？'],
 ['bug','A bug sits in the sun.','一只小虫在晒太阳。'],
 ['bump','The bus goes over a bump.','公交车驶过一处凸起。'],
 ['bug','Can you see the bug on the cup?','你能看见杯子上的小虫吗？'],
 ['run','Come and run with us.','来和我们一起跑吧。'],
 ['bump','Did the bus hit a bump?','公交车刚才颠了一下吗？'],
 ['bun','Can you pass us a bun?','你能递给我们一个小面包吗？'],
 ['hut','Does the bus stop by the hut?','公交车在小屋旁边停吗？'],
 ['tub','Can you put the pup in the tub?','你能把小狗放进浴盆里吗？'],
 ['tub','The cup is in the tub.','杯子在浴盆里。'],
 ['bump','The pup sees a bump in the road.','小狗看见路上有一处凸起。'],
 ['hut','The sun is above the hut.','太阳在小屋上方。'],
 ['bug','A bug is on the nut.','坚果上有一只小虫。'],
 ['run','The pup can run in the mud.','小狗能在泥地里跑。'],
 ['bun','Pick up the bun.','拿起小面包。'],
 ['run','It is fun to run.','跑步真好玩。'],
 ['bun','Dad got us a bun.','爸爸给我们买了一个小面包。'],
 ['bug','The pup sees a bug.','小狗看见一只小虫。'],
 ['tub','Fill up the tub.','把浴盆装满水。'],
 ['bump','The bus went over a big bump.','公交车驶过一处很高的凸起。'],
 ['hut','We can see the hut from the bus.','我们从公交车上能看到小屋。']
 ],
 scenes:{push:['Push the door open.'],bug:['A bug hops.'],sun:['A bug sits in the sun.'],up:['The sun is up.','Pick up the bun.'],us:['Come and run with us.'],bus:['Did the bus hit a bump?'],cup:['Put the bun by the cup.'],pup:['The pup sees a bug.'],mud:['The pup can run in the mud.','My boots are in the mud.','The sun dries the mud.'],nut:['A bug is on the nut.','Find a nut.'],fun:['It is fun to run.']},
 extra:[['A bug hops.','一只小虫跳起来。'],['My boots are in the mud.','我的靴子陷在泥里。'],['The sun dries the mud.','太阳晒干了泥土。'],['Find a nut.','找一颗坚果。']]
})
function picture15(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const pup=icon('🐶',68,115,66)
 if(key==='hut')return icon('🛖',211,133,104)+(has('sun')?icon('☀️',206,51,48):has('bus')?icon('🚌',75,123,75):pup)
 if(key==='bun')return '<path d="M124 109C121 37 242 37 242 109Q238 133 183 133T124 109Z" fill="#efaa48" stroke="#a05b29" stroke-width="4"/><path d="M147 91l17 -22M171 89l17 -22M196 89l14 -17" stroke="#ffe6a6" stroke-width="7" stroke-linecap="round"/>'+(has('cup')?icon('☕',75,122,62):has('dad')?icon('👨',67,113,74):has('up')?icon('🖐️',174,58,48):icon('🤲',81,113,66))
 if(key==='tub')return (has('pup')?icon('🐶',165,91,74):has('cup')?icon('☕',153,97,60):icon('💧',152,67,55))+'<path d="M57 83H264Q257 137 220 137H104Q67 137 57 83Z" fill="#eaffff" stroke="#427c98" stroke-width="5"/><path d="M54 84H266" stroke="#5ecdeb" stroke-width="13" stroke-linecap="round"/>'+icon('🫧',230,76,41)
 if(key==='run')return (has('mud')?'<ellipse cx="180" cy="132" rx="107" ry="14" fill="#996537"/>':'')+icon(has('pup')?'🐕':'🏃',159,122,94)+(has('us')?icon('🏃‍♀️',257,122,65):'')+'<path d="M47 65h51M32 80h55M58 95h39" stroke="#3485a6" stroke-width="5" stroke-linecap="round"/>'
 if(key==='bug')return (has('sun')?icon('☀️',71,73,70):has('pup')?pup:icon(has('cup')?'☕':'🌰',174,144,83))+icon('🐞',177,has('sun')||has('pup')?121:73,has('sun')||has('pup')?78:50)
 return '<path d="M0 119H144Q191 '+(has('big')?'25':'62')+' 245 119H320V149H0Z" fill="#726d79"/><path d="M145 117Q191 '+(has('big')?'23':'60')+' 244 117" fill="none" stroke="#ffc63c" stroke-width="9"/>'+(has('pup')?pup:icon('🚌',has('hit')?104:190,has('hit')?111:has('big')?73:88,73))
}

// Lesson 16: initial and final hard g, contrasting with /k/.
const pilot16=pilots.get(16),extra16=[{raw:'fiG',en:'fig',cn:'无花果'},{raw:'waG',en:'wag',cn:'摇摆（尾巴）'}]
lessons[15].bonus.push(...extra16)
pilot16.basic.push(...extra16)
heartList[16]=heartList[16].map(w=>({...w,tip:'give 的 g 读 /ɡ/，i 还是 pig 里的短 /ɪ/。下唇轻碰上牙发 /v/，最后的 e 不出声。听听 give 和 five 中间哪里不同。'}))
for(const [en,cue,choices,why] of [
 ['gum','在上关 um 前加上 /ɡ/，变成可以嚼的东西。',['gum','um','gap'],'开头用舌头后部发 /ɡ/，再读短 u，最后闭唇哼 /m/。'],
 ['gap','把 cap 开头的 /k/ 换成同位置的浊音。',['gap','cap','gas'],'保留短 a 和末尾的 /p/，把开头换成 /ɡ/。'],
 ['fig','把 pig 开头的 /p/ 换成 /f/，找出一种水果。',['fig','pig','dig'],'上牙轻碰下唇吹气，保留短 i 和结尾的 /ɡ/。'],
 ['tag','把 tap 末尾的 /p/ 换成 bug 最后的音。',['tag','tap','bag'],'最后用舌头后部收住，读 /ɡ/，得到 tag。']
]){
 const w=pilot16.basic.find(v=>v.en===en)
 pilot16.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(16,{
 soundWords:['um','gum','cap','gap','bug','bag'],
 goal:'上关的 bug 在哪里发 /ɡ/？把中间的短 u 换成短 a，读 bag。再给 um 加个开头，变成 gum。听听 cap 和 gap，找找舌头在哪儿挡住气。',
 question:'听听哪个音变了，/ɡ/ 在哪里？',
 pairHints:['um 直接从短 u 开始，gum 在前面加了 /ɡ/。','gap 和 cap 的开头发音位置一样，cap 开头的气更明显。','dig 用舌头后部收尾，dip 用双唇收尾。','bag 的 g 发浊音 /ɡ/，back 最后的 ck 一起发清音 /k/。','got 和 cot 都有短 o，听词首是 /ɡ/ 还是 /k/。','gas 的末尾能听到气流声，gap 的末尾双唇合上。','pig 的尾音用舌头后部，pin 的尾音用舌尖抵住上牙龈，气从鼻子出来。','dog 和 dig 两头的音相同，中间分别是 /ɔ/ 和 /ɪ/。','tag 和 tap 都以 /t/ 开头。最后是舌头后部收住还是双唇收住？'],
 pairs:[['um','嗯'],['cap','帽子'],['dip','蘸'],['back','背部'],['cot','小床'],['gap','缝隙'],['pin','别针'],['dig','挖'],['tap','轻拍']],
 heart:['give','five','gave'],
 title:'<ruby>凤皇<rt>fèng huáng</rt></ruby>',
 lore:'<b><ruby>凤皇<rt>fèng huáng</rt></ruby> · 丹<ruby>穴<rt>xué</rt></ruby>之山</b><small>《山海经·南山经》南次三经</small><span>上关的<ruby>瞿<rt>qú</rt></ruby>如会喊自己的名字。这一关的神鸟却能边唱边跳。它的羽毛有五彩花纹，古书中也写作“凤<ruby>凰<rt>huáng</rt></ruby>”。传说它一出现，天下就会安宁。</span><span>“其状如鸡，五采而文，名曰凤凰。”</span>',
 lines:[
 ['Dad has some gum.','爸爸有一些口香糖。'],['I see a gap in the fence.','我看见围栏有一道缝。'],['Can the dog dig in the mud?','小狗能在泥里挖土吗？'],['Put the cup in the bag.','把杯子放进包里。'],['I got a red cap.','我得到了一顶红帽子。'],['The balloon is full of gas.','气球里充满了气体。'],['The pig is in the mud.','小猪在泥地里。'],['My dog can run.','我的狗会跑。'],['The tag is on the bag.','标签在包上。'],['Give me the bag, please.','请把包递给我。']
 ],
 rows:[
 ['goat','The goat sees a pig.','山羊看见一只小猪。'],
 ['gate','The dog is by the gate.','小狗在大门旁边。'],
 ['gold','We dig for gold.','我们挖金子。'],
 ['gift','I got a gift.','我收到了一份礼物。'],
 ['get','Can you get my bag?','你能帮我把包拿来吗？'],
 ['fig','A fig is in the bag.','包里有一颗无花果。'],
 ['wag','Can the dog wag its tail?','小狗会摇尾巴吗？'],
 ['fig','Give me a fig, please.','请给我一颗无花果。'],
 ['get','Can the dog get the ball?','小狗能把球捡回来吗？'],
 ['wag','Did the dog wag its tail?','小狗刚才摇尾巴了吗？'],
 ['goat','The goat can see the gap.','山羊能看见那道缝。'],
 ['gold','Is there gold in the bag?','包里有金子吗？'],
 ['gate','Can the pig fit through the gate?','小猪能穿过大门吗？'],
 ['gift','Put the tag on the gift.','把标签贴到礼物上。'],
 ['gate','There is a gap under the gate.','大门下面有一道缝。'],
 ['wag','Look at the dog wag its tail!','看，小狗在摇尾巴！'],
 ['gift','The gift is in the bag.','礼物在包里。'],
 ['fig','Does the pig like the fig?','小猪喜欢这颗无花果吗？'],
 ['goat','The dog runs by the goat.','小狗从山羊旁边跑过。'],
 ['get','Get the tag for the bag.','去拿那个包的标签。'],
 ['gold','Dad and I dig for gold.','爸爸和我一起挖金子。'],
 ['get','Can you get the gum?','你能把口香糖拿来吗？'],
 ['gift','Can you give Dad a gift?','你能送给爸爸一份礼物吗？'],
 ['gold','Put the gold in the bag.','把金子放进包里。'],
 ['gate','Did the dog run to the gate?','小狗跑到大门那儿了吗？'],
 ['wag','Does the pig wag its tail?','小猪会摇尾巴吗？'],
 ['goat','Give the goat some grass.','给山羊喂点草。'],
 ['fig','I got a fig for my snack.','我拿了一颗无花果当点心。']
 ],
 scenes:{give:['Give me the bag, please.','Can you give Dad a gift?'],get:['Can you get it?'],dog:['The dog can get it.','Can the dog wag its tail?'],gum:['Can you get the gum?','Can I get some gum?','Keep gum away from the dog.'],gap:['There is a gap under the gate.'],dig:['We dig for gold.','Can we dig here?'],bag:['Can you get my bag?'],got:['I got a gift.'],pig:['The goat sees a pig.'],tag:['Put the tag on the gift.']},
 extra:[['Can you get it?','你能把它拿来吗？'],['The dog can get it.','小狗能把它拿回来。'],['Can I get some gum?','我能拿点口香糖吗？'],['Keep gum away from the dog.','把口香糖放到小狗碰不到的地方。'],['Can we dig here?','我们能在这里挖吗？']]
})
function picture16(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const bag=icon('🎒',70,123,74)
 const gum='<g transform="rotate(-15 183 84)"><rect x="134" y="60" width="110" height="48" rx="6" fill="#ec95ad" stroke="#b94c6b" stroke-width="3"/><path d="M150 61v46M225 61v46" stroke="white" stroke-width="6"/><circle cx="186" cy="84" r="17" fill="#fff2de"/></g>'
 const gate='<g stroke="#734020" stroke-width="6" fill="#c48c4c"><path d="M128 137V33H142V137M276 137V33H290V137"/><path d="M144 47H274V103H144Z"/><path d="M144 47L274 103M274 47L144 103"/></g>'
 if(key==='goat')return icon('🐐',213,128,107)+(has('gap')?'<path d="M12 120V55H47V120M85 120V55H119V120" fill="#b07d49"/><path d="M66 21V61l-9 -10M66 61l9 -10" stroke="#db5345" stroke-width="5" fill="none"/>':icon(has('pig')?'🐷':has('grass')?'🌱':'🐕',72,121,65))
 if(key==='gate')return gate+(has('gap')?'<path d="M58 121H189l-14 -10M189 121l-14 10" stroke="#e95040" stroke-width="6" fill="none"/>':icon(has('pig')?'🐖':'🐕',66,131,78))
 if(key==='gift')return icon('🎁',192,128,104)+(has('tag')?icon('🏷️',226,110,49):has('bag')?bag:icon(has('dad')?'👨':'🤲',67,115,70))
 if(key==='gold')return (has('bag')?bag:icon('⛏️',95,117,84))+icon('🪙',192,132,57)+icon('🪙',243,130,52)+icon('🪙',215,86,55)+(has('dad')?icon('👨',42,75,49):'')
 if(key==='get')return (has('ball')?icon('🐕',56,120,72):icon('🫴',63,116,63))+'<path d="M148 82H106l12 -9M106 82l12 9" fill="none" stroke="#177ca0" stroke-width="5"/>'+(has('gum')?gum:icon(has('ball')?'🎾':has('tag')?'🏷️':'🎒',218,120,79))
 if(key==='wag')return icon(has('pig')?'🐖':'🐕',135,132,106)+'<path d="M210 51q26 20 4 49M224 37q41 31 8 77" stroke="#008a97" stroke-width="6" fill="none" stroke-linecap="round"/>'
 return (has('bag')?bag:icon(has('pig')?'🐷':has('snack')?'🍽️':'🤲',69,119,72))+'<path d="M204 26Q200 49 171 72C120 144 278 149 236 77Q207 47 212 26Z" fill="#753e86"/><path d="M208 44Q202 65 181 83C149 130 256 134 226 84Z" fill="#ee756d" stroke="#ffefc7" stroke-width="6"/><path d="M196 94h5m9 -8h5m-7 21h5" stroke="#ffe7ac" stroke-width="5"/>'
}

// Lesson 17: initial and final b, with /p/ as a contrast.
const pilot17=pilots.get(17),extra17=[{raw:'riB',en:'rib',cn:'肋骨；排骨'},{raw:'Bit',en:'bit',cn:'一点儿'}]
lessons[16].bonus.push(...extra17)
pilot17.basic.push(...extra17)
heartList[17]=heartList[17].map(w=>({...w,tip:'be 开头合唇发 /b/，末尾的 e 读字母名 /iː/。听 be、me、he，换开头，保留相同的长音。'}))
for(const [en,cue,choices,why] of [
 ['big','把上关 pig 开头的清音换成同位置的浊音。',['big','pig','bag'],'先合上双唇发 /b/，保留短 i 和 /ɡ/。'],
 ['cub','把 cup 最后的 /p/ 换成 /b/。',['cub','cup','cab'],'开头和短 u 不动，双唇合上，用 /b/ 收尾。'],
 ['cab','把 cap 最后的清音换成同位置的浊音，找出一种车。',['cab','cap','cub'],'短 a 保持不变，最后换成 /b/。'],
 ['rib','把 bib 开头的 /b/ 换成 /r/，保留末尾的 /b/。',['rib','bib','bit'],'先读 /r/，接上短 i，再闭唇收尾，读 rib。']
]){
 const w=pilot17.basic.find(v=>v.en===en)
 pilot17.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(17,{
 soundWords:['pig','big','cup','cub','cap','cab'],
 goal:'上关读 bag 和 bug 时找的是尾音，今天听它们开头的 /b/。把 pig 变成 big，再把 cup 变成 cub。读 bib 时，数一数双唇合上几次。bed 和 web 里还能提前听到下关的短 e。',
 question:'听一听，换了开头还是结尾？',
 pairHints:['pat 开头的气比较强，bat 轻轻打开双唇，后面都是短 a 和 /t/。','big 和 pig 都有短 i，听听开头哪个送气更明显。','bag 的中间是短 a，bug 的中间是短 u，开头和结尾都一样。','bed 开头双唇合上，red 开头舌头往后收。','tub 开头用舌尖，cub 开头用舌头后部。两个词最后都闭唇。','web 末尾合上双唇，wet 末尾用舌尖抵住上牙龈。','bin 和 pin 都用鼻音 /n/ 收尾。听开头的 /b/ 和 /p/。','bug 的短 u 嘴巴放松，bag 的短 a 嘴张得更宽。','cub 和 cup 的嘴唇动作相似，听最后是浊音 /b/ 还是清音 /p/。','bib 两头都闭唇，big 最后用舌头后部收住。','cab 和 cap 中间都是短 a。cab 的尾音和 bat 的开头一样。'],
 pairs:[['pat','轻拍'],['pig','猪'],['bug','小虫'],['red','红色'],['cub','幼兽'],['wet','湿的'],['pin','别针'],['bag','包'],['cup','杯子'],['big','大的'],['cap','帽子']],
 heart:['be','me','he'],
 title:'<ruby>颙<rt>yóng</rt></ruby>',
 lore:'<b><ruby>颙<rt>yóng</rt></ruby> · 令丘之山</b><small>《山海经·南山经》南次三经</small><span>上关的凤皇能唱歌跳舞。这只像猫头鹰的鸟却会喊自己的名字。看看它像人的脸，数数看，竟然有四只眼睛！</span><span>“其状如<ruby>枭<rt>xiāo</rt></ruby>，人面四目而有耳，其名曰<ruby>颙<rt>yóng</rt></ruby>。”</span>',
 lines:[
 ['Hit the ball with the bat.','用球棒击球。'],['That pig is big.','那只猪很大。'],['This is my bag.','这是我的包。'],['My bag is on the bed.','我的包在床上。'],['The duck is in the tub.','小鸭子在浴盆里。'],['A bug is in the web.','一只小虫落在蜘蛛网上。'],['Put the toys in the bin.','把玩具放进收纳箱里。'],['I see a bug on a leaf.','我看到叶子上有一只小虫。'],['The cub can swim.','幼兽会游泳。'],['The baby has a bib.','宝宝有一条围嘴。'],['Dad got in a cab.','爸爸上了一辆出租车。'],['Be kind to the pup.','要善待小狗。']
 ],
 rows:[
 ['book','Put the book in the bag.','把书放进包里。'],
 ['box','The bat is in the box.','球棒在盒子里。'],
 ['bus','The bus is big.','这辆公交车很大。'],
 ['boat','The cub is in the boat.','小熊在船里。'],
 ['bike','My bag is on the bike.','我的包在自行车上。'],
 ['rib','Dad got a rib on a big plate.','爸爸拿到了一块用大盘子装的排骨。'],
 ['bit','The bag is a bit big.','这个包有点大。'],
 ['bit','Move the bed a bit.','把床稍微挪一下。'],
 ['bike','Is the bike too big for me?','这辆自行车对我来说太大了吗？'],
 ['book','Can you give me the book on the bed?','你能把床上的书递给我吗？'],
 ['rib','Can I have a rib from that big plate?','我能从那个大盘子里拿一块排骨吗？'],
 ['boat','The boat is in the tub.','小船在浴盆里。'],
 ['bus','Did you leave your bag on the bus?','你把包落在公交车上了吗？'],
 ['box','Put the box in the bin.','把盒子放进收纳箱里。'],
 ['bus','A cab is behind the bus.','公交车后面有一辆出租车。'],
 ['boat','Look at that big boat!','看那艘大船！'],
 ['bit','The bib is a bit wet.','围嘴有点湿。'],
 ['box','There is a bug in the box.','盒子里有一只小虫。'],
 ['rib','This rib is too big for my plate.','这块排骨太大，我的盘子装不下。'],
 ['book','The book is about a cub.','这本书讲的是一只小熊。'],
 ['bike','I see a bug on my bike.','我看到我的自行车上有一只小虫。'],
 ['box','The box is under the bed.','盒子在床底下。'],
 ['book','Can you find the book in my bag?','你能找到我包里的书吗？'],
 ['bike','Be careful on your bike.','骑自行车时要小心。'],
 ['bit','The tub is a bit small.','这个浴盆有点小。'],
 ['bus','We can take the bus or a cab.','我们可以坐公交车或打车。'],
 ['rib','Cut the rib on the big plate.','把大盘子上的排骨切开。'],
 ['boat','Can you see the bag in the boat?','你能看见船里的包吗？']
 ],
 scenes:{be:['Be kind to the pup.','Be careful on your bike.'],bed:['I see a bed.'],bag:['Put the book in the bag.'],bat:['The bat is in the box.'],bug:['There is a bug in the box.'],big:['Look at that big boat!'],bin:['Put the box in the bin.'],tub:['The boat is in the tub.'],cab:['A cab is behind the bus.'],cub:['The book is about a cub.'],bib:['The bib is a bit wet.']},
 extra:[['I see a bed.','我看见一张床。']]
})
function picture17(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const bag=icon('🎒',162,131,83)
 const bed='<path d="M61 37V136M257 54V136M61 74H257" stroke="#804f30" stroke-width="9"/><rect x="65" y="55" width="189" height="24" rx="8" fill="#e9ffff" stroke="#4598bc" stroke-width="4"/>'
 const tub='<path d="M55 82H267Q257 137 220 137H106Q67 137 55 82Z" fill="#edffff" stroke="#418699" stroke-width="5"/><path d="M51 84H270" stroke="#61cdea" stroke-width="13" stroke-linecap="round"/>'
 if(key==='book')return has('bag')?bag+icon('📕',163,70,60):has('bed')?bed+icon('📕',162,56,52):icon('📖',161,127,124)+icon('🐻',131,93,37)
 if(key==='boat')return has('tub')?icon('⛵',165,93,78)+tub:'<path d="M15 123Q160 100 305 123" stroke="#53cdef" stroke-width="24" fill="none"/>'+icon(has('cub')?'🐻':has('bag')?'🎒':'⛵',159,85,73)+'<path d="M51 82H271L233 121H88Z" fill="#ec703a" stroke="#894c28" stroke-width="4"/>'
 if(key==='bus')return icon('🚌',has('cab')?206:165,130,has('big')?130:105)+(has('cab')?icon('🚕',62,131,71):has('bag')?icon('🎒',169,90,36):'')
 if(key==='bike')return icon('🚲',167,132,120)+icon(has('bag')?'🎒':has('bug')?'🐞':has('careful')?'⛑️':'🧒',has('big')?55:121,has('big')?120:68,47)
 if(key==='rib')return '<ellipse cx="185" cy="103" rx="110" ry="36" fill="white" stroke="#3281a1" stroke-width="4"/><path d="M122 108Q199 106 241 40" stroke="#fff3c8" fill="none" stroke-width="20" stroke-linecap="round"/><path d="M142 88Q195 85 211 53" stroke="#ad4b27" fill="none" stroke-width="46" stroke-linecap="round"/>'+(has('dad')?icon('👨',51,102,62):icon(has('cut')?'🔪':'🍴',52,109,53))
 if(key==='box')return has('bed')?bed+icon('📦',162,141,60):icon('📦',158,134,89)+(has('bat')?'<path d="M101 110L202 23" stroke="#a8632c" stroke-width="18" stroke-linecap="round"/>':has('bin')?icon('🧺',242,136,72):icon('🐞',161,73,42))
 return (has('bed')?bed:has('tub')?'<g transform="translate(42 23) scale(.72)">'+tub+'</g>':has('bib')?'<path d="M112 35H137Q155 85 176 35H203L211 100Q158 150 104 100Z" fill="#ffc466" stroke="#e09424" stroke-width="5"/>'+icon('💧',162,99,30):bag)+'<path d="M246 34h33m-32 0 8 -7m-8 7 8 7m23 -7 -8 -7m8 7 -8 7" fill="none" stroke="#197d98" stroke-width="4"/>'
}

// Lesson 18: keep the original study indices; compare short e with a and i.
pronunciations.bad='b æ d'
const pilot18=pilots.get(18)
heartList[18]=heartList[18].map(w=>({...w,cn:'这个、那个（指特定的人或物）',tip:'the 开头的 th 要把舌尖轻放在上下牙之间，发出带振动的 /ð/。在 the bed 里 e 常轻读 /ə/，在 the egg 里常读 /i/。它们都不是 bed 中的短 e。'}))
for(const [en,cue,choices,why] of [
 ['bed','把 bad 的短 a 换成短 e。',['bed','bad','red'],'双唇合上发 /b/，嘴张小一些发 /ɛ/，最后用 /d/ 收尾。'],
 ['pen','把 pin 的短 i 换成短 e。',['pen','pin','pet'],'嘴比读 pin 时稍微张大些，开头和鼻音结尾不变。'],
 ['peg','把上关复习过的 pig 中间的音换成 /ɛ/。',['peg','pig','pen'],'保留 /p/ 和 /ɡ/，中间用 egg 开头的音。'],
 ['met','把 mat 的短 a 换成短 e，找出表示遇见过的词。',['met','mat','net'],'先闭唇哼 /m/，接上 /ɛ/ 和 /t/。']
]){
 const w=pilot18.basic.find(v=>v.en===en)
 pilot18.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(18,{
 soundWords:['bad','bed','web','pan','pen','pin'],
 goal:'上关学过 bed 和 web。听听它们中间的短 e，再听 egg、end 和人名 Ed 的开头。只换中间音，把 pan 变成 pen，再变成 pin。人名 Ed 的首字母要大写。',
 question:'听听短 e 在开头还是中间。',
 pairHints:['egg 和 Ed 都以 /ɛ/ 开头，egg 的两个 g 合起来只发一个 /ɡ/。','bed 的嘴比 bad 张得小。两头都是 /b/ 和 /d/。','pen 的下巴比 pin 稍低一些。','pet 和 pit 都用 /t/ 收尾，听中间是 /ɛ/ 还是 /ɪ/。','end 和 and 都以 /nd/ 结尾。听开头是短 e 还是短 a。','Ed 前面加上 /b/ 就是 bed。','bet 和 bat 的嘴形不一样，短 e 张口小一些。','den 开头用舌尖，pen 开头用双唇。','fed 开头上牙轻碰下唇，bed 开头合唇。','get 用舌头后部起音，pet 要先闭唇。','met 和 mat 的中间音不同，短 a 张口更大。','net 和 ten 把开头和结尾换了位置，短 e 没变。','peg 和 pig 都以 /ɡ/ 结尾，短 e 比短 i 张口稍大。','set 的中间是短 e，sit 是短 i。','ten 和 tin 都用鼻音收尾，听中间的元音。'],
 pairs:[['ed','埃德'],['bad','不好的'],['pin','别针'],['pit','坑'],['and','和'],['bed','床'],['bat','球棒'],['pen','钢笔'],['bed','床'],['pet','宠物'],['mat','垫子'],['ten','十'],['pig','猪'],['sit','坐'],['tin','金属罐']],
 heart:['the','he','be'],
 title:'九尾狐',
 lore:'<b>九尾狐 · 青<ruby>丘<rt>qiū</rt></ruby>之山</b><small>《山海经·南山经》</small><span>上关的<ruby>颙<rt>yóng</rt></ruby>有四只眼睛。这回要数尾巴了！青丘山上的小兽长得像狐狸，身后却有九条尾巴。听它一叫，你可能以为旁边有个小宝宝。</span><span>“其状如狐而九尾，其音如<ruby>婴<rt>yīng</rt></ruby>儿。”</span>',
 lines:[
 ['I had an egg for lunch.','我午饭吃了一个鸡蛋。'],['My bag is on the bed.','我的包在床上。'],['Get a pen.','拿一支钢笔。'],['My pet is a dog.','我的宠物是一只狗。'],['Stop at the end of the path.','在小路尽头停下。'],['Ed has a dog.','埃德养了一只狗。'],['I bet you can do it!','我敢说你能做到！'],['The fox is in its den.','狐狸在洞里。'],['I fed the dog.','我喂了狗。'],['Can you get my bag?','你能帮我把包拿来吗？'],['I met Ed at camp.','我在营地遇见了埃德。'],['The fish is in the net.','鱼在网里。'],['Hang the bag on the peg.','把包挂在木钉上。'],['I got a set of pens.','我得到了一套钢笔。'],['I can count to ten.','我能数到十。'],['The egg is in the cup.','鸡蛋在杯子里。']
 ],
 rows:[
 ['red','My pen is red.','我的钢笔是红色的。'],
 ['bent','The peg is bent.','木钉弯了。'],
 ['best','Ed is my best friend.','埃德是我最好的朋友。'],
 ['beg','Does your pet beg for food?','你的宠物会讨吃的吗？'],
 ['pest','A pest is on the net.','网上有一只害虫。'],
 ['sent','Ed sent me a card.','埃德寄给我一张卡片。'],
 ['sent','Dad sent Ed a gift.','爸爸给埃德寄了一份礼物。'],
 ['pest','Can you get that pest off the leaf?','你能把那只害虫从叶子上弄走吗？'],
 ['beg','Did the dog beg for an egg?','小狗刚才讨鸡蛋吃了吗？'],
 ['best','Which pen do you like best?','你最喜欢哪支钢笔？'],
 ['bent','Can you see the bent peg?','你能看见那根弯曲的木钉吗？'],
 ['red','Can you give me the red pen?','你能把那支红钢笔递给我吗？'],
 ['best','My pet is my best friend.','我的宠物是我最好的朋友。'],
 ['red','The red bag is on the bed.','红色的包在床上。'],
 ['sent','Ed sent me a photo of his pet.','埃德发给我一张他家宠物的照片。'],
 ['bent','One end of the stick is bent.','木棍的一端弯了。'],
 ['pest','Ed found a pest on the plant.','埃德在植物上发现了一只害虫。'],
 ['beg','My pet can beg for a treat.','我的宠物会讨零食吃。'],
 ['bent','Get the bent stick.','把那根弯木棍拿来。'],
 ['sent','I sent Ed a book.','我给埃德寄了一本书。'],
 ['red','Ed has a red cap.','埃德有一顶红帽子。'],
 ['pest','Ed caught a pest in the net.','埃德用网捉到了一只害虫。'],
 ['beg','Did you see Ed teach the dog to beg?','你看到埃德教小狗讨食了吗？'],
 ['best','Which pet do you like best?','你最喜欢哪种宠物？']
 ],
 scenes:{the:['The egg is in the cup.','The red bag is on the bed.'],desk:['The pen is on the desk.','I left my pen on the desk.'],den:['The den is damp.'],sent:['I sent my best friend a card.'],pest:['That fly is a pest!'],red:['It is red.'],bed:['The red bag is on the bed.'],pen:['My pen is red.'],pet:['My pet is my best friend.'],peg:['The peg is bent.'],ed:['Ed sent me a card.'],net:['A pest is on the net.'],egg:['The egg is in the cup.','Put the egg in the pan.'],end:['One end of the stick is bent.']},
 extra:[['Put the egg in the pan.','把鸡蛋放进平底锅。'],['I left my pen on the desk.','我把钢笔落在了书桌上。'],['The den is damp.','兽穴里很潮湿。'],['I sent my best friend a card.','我给最好的朋友寄了一张卡片。'],['That fly is a pest!','那只苍蝇是害虫！'],['It is red.','它是红色的。'],['The pen is on the desk.','钢笔在书桌上。']]
})
function picture18(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const pen=(x,y,color)=>'<g transform="translate('+x+' '+y+') rotate(34)"><rect x="-10" y="-54" width="20" height="92" rx="6" fill="'+color+'" stroke="#452f2a" stroke-width="2"/><path d="M-10 38L0 60L10 38Z" fill="#f0cb73" stroke="#493c25" stroke-width="2"/><path d="M0 48v10M-10 -28h20" stroke="#422721" stroke-width="3"/></g>'
 if(key==='red')return has('bag')?icon('🛏️',157,130,123)+icon('🎒',176,84,62):has('cap')?icon('👦',159,128,86)+'<path d="M115 65a44 40 0 0 1 88 0h22v9H115Z" fill="#dc3029"/>':pen(166,73,'#ed3930')+(has('give')?icon('🤲',71,131,64):'')
 if(key==='bent')return (has('peg')?'<rect x="61" y="21" width="37" height="118" rx="6" fill="#915331"/>':'')+'<path d="M95 95H168L239 37" stroke="#c88641" stroke-width="'+(has('peg')?26:13)+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M168 22V66l-10 -11m10 11 10 -11" fill="none" stroke="#b23f29" stroke-width="5"/>'
 if(key==='best')return (has('pen')?pen(74,81,'#e45f46')+pen(160,81,'#4196dc')+pen(246,81,'#51b685'):icon(has('which')?'🐱':'🧒',79,118,76)+icon(has('pet')?'🐶':'👦',231,118,76))+icon('❤️',165,54,40)
 if(key==='beg')return icon('🐶',92,120,88)+icon('🐾',141,135,34)+icon('🤲',239,113,69)+icon(has('egg')?'🥚':has('food')?'🥣':'🦴',238,65,49)
 if(key==='sent')return icon(has('dad')?'👨':'👦',56,119,69)+'<path d="M103 89H192l-14 -11m14 11 -14 11" fill="none" stroke="#3489b0" stroke-width="6"/>'+icon(has('book')?'📕':has('gift')?'🎁':has('photo')?'🖼️':'💌',246,118,82)+(has('photo')?icon('🐶',247,96,37):'')
 const mesh=Array.from({length:7},(_,i)=>'<path d="M'+(79+27*i)+' 26v108M79 '+(26+18*i)+'h162" stroke="#427d94" stroke-width="3"/>').join('')
 return (has('net')?mesh:icon(has('leaf')?'🍃':'🪴',155,134,117))+icon('🐛',157,110,65)
}

// Lesson 19: transfer all five short vowels to new situations.
const pilot19=pilots.get(19),extra19=[{raw:'wEb',en:'web',cn:'蜘蛛网'},{raw:'jEt',en:'jet',cn:'喷气式飞机'}]
lessons[18].bonus.find(w=>w.en==='pad').cn='便签本'
pilot19.basic.find(w=>w.en==='pad').cn='便签本'
lessons[18].bonus.push(...extra19)
pilot19.basic.push(...extra19)
heartList[19]=heartList[19].map(w=>({...w,tip:'was 表示过去的情况。a 在句中常轻读 /ə/，重读时美式英语常读 /ʌ/，末尾 s 读 /z/。听 was 和 mat，别把两个 a 读成一样。'}))
pilot19.basic.push(heartList[19][0])
for(const [en,cue,choices,why] of [
 ['pen','把 pan 的短 a 换成上关刚学的短 e。',['pen','pan','pin'],'保留 /p/ 和 /n/，嘴比 pan 张小一点，读 pen。'],
 ['pad','把花苞 bud 的开头换成 /p/，中间换成短 a。',['pad','bud','bed'],'最后仍读 /d/。把 /p/、/æ/、/d/ 连起来。'],
 ['jet','把第 18 关的 pet 开头换成 /dʒ/，找出飞机。',['jet','pet','wet'],'短 e 和末尾的 /t/ 不变，只替换开头。'],
 ['mop','把 map 的短 a 换成短 o。',['mop','map','mud'],'开头和结尾都要合唇，读中间音时下巴放低。']
]){
 const w=pilot19.basic.find(v=>v.en===en)
 pilot19.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(19,{
 soundWords:['pan','pen','pin','mat','mop','mud'],
 goal:'还记得上关的 pan、pen、pin 吗？只换中间音，就能从锅变成钢笔再变成别针。再听 mat、mop、mud，找出相同的开头和不同的元音。今天还要用 was 说一说刚才发生的事。',
 question:'元音在哪里？听听它换成了哪个音。',
 pairHints:['cat 的短 a 嘴张得宽，cut 的短 u 嘴唇放松。','at 和 it 都以元音起头。听开头是 /æ/ 还是 /ɪ/。','上关的 bed 和 bad 都用 /d/ 收尾，bed 嘴张得小一些。','pen 的短 e 比 pin 的短 i 张口稍大。','sit 和 sat 都有 /s/ 和 /t/，听短 i 和短 a。','in 和 on 都用 /n/ 收尾，读 on 时下巴放低。','hot 与 hut 开头都轻轻呼气，短 o 比短 u 张口大。','on 和 in 的元音都在开头，听哪个要放低下巴。','sun 和 fun 都以短 u 和 /n/ 收尾，开头分别是 /s/ 和 /f/。','up 以短 u 开头，cup 在它前面加了 /k/。','mat 和 met 的元音分别是短 a 和短 e。','wet 和 wit 都先收圆嘴唇发 /w/，听短 e 和短 i。','fin 和 fan 都先用上牙轻碰下唇，短 i 嘴张得小。','mop 和 map 只换了中间的元音，听短 o 和短 a。','mud 和 mad 都用 /d/ 收尾，泥巴 mud 中间是短 u。'],
 pairs:[['cut','切'],['it','它'],['bad','不好的'],['pin','别针'],['sat','坐过'],['on','在上面'],['hut','小屋'],['in','在里面'],['fun','有趣的'],['cup','杯子'],['met','遇见了'],['wit','机智'],['fan','扇子'],['map','地图'],['mad','生气的']],
 heart:['was','has','is'],
 title:'赤<ruby>鱬<rt>rú</rt></ruby>',
 lore:'<b>赤<ruby>鱬<rt>rú</rt></ruby> · 英水</b><small>《山海经·南山经》</small><span>上关九尾狐住的青丘山，也是英水的源头。顺着水流找一找，水里有一种长着人脸的鱼。它的叫声像一对<ruby>鸳鸯<rt>yuān yāng</rt></ruby>。</span><span>“其中多赤<ruby>鱬<rt>rú</rt></ruby>，其状如鱼而人面，其音如<ruby>鸳鸯<rt>yuān yāng</rt></ruby>。”</span>',
 lines:[
 ['The cat is on the mat.','小猫在垫子上。'],['Look at the cat.','看看那只小猫。'],['Make the bed.','把床铺好。'],['Get a pen.','拿一支钢笔。'],['Please sit down.','请坐下。'],['The pen is in my bag.','钢笔在我的包里。'],['The pot is hot.','锅很烫。'],['The cup is on the table.','杯子在桌上。'],['I see the sun.','我看见太阳了。'],['Roll up the mat.','把垫子卷起来。'],['Sit on the mat.','坐在垫子上。'],['My dog is wet.','我的狗身上湿了。'],['Can you see the fin?','你能看到鱼鳍吗？'],['Get the mop.','把拖把拿来。'],['A pig sits in the mud.','一只猪坐在泥里。'],['The mat was wet.','垫子刚才是湿的。']
 ],
 rows:[
 ['dip','Dip your fries in ketchup.','把薯条蘸一蘸番茄酱。'],
 ['pad','Put the pen on the pad.','把钢笔放在便签本上。'],
 ['web','The web is wet.','蜘蛛网湿了。'],
 ['cod','The cat likes cod.','小猫喜欢吃鳕鱼。'],
 ['bud','Look at this little bud.','看看这朵小花苞。'],
 ['jet','Look up at the jet.','抬头看看那架喷气式飞机。'],
 ['jet','Can you see the jet in the sky?','你能看见天空中的喷气式飞机吗？'],
 ['bud','The bud was wet.','花苞刚才是湿的。'],
 ['pad','Can you give me the pad on the bed?','你能把床上的便签本递给我吗？'],
 ['dip','Can I dip a fry in ketchup?','我可以拿一根薯条蘸番茄酱吗？'],
 ['cod','The cod was hot.','鳕鱼刚才很烫。'],
 ['web','A bug is in the web.','一只小虫落在蜘蛛网上。'],
 ['web','Look at the web in the sun.','看看阳光下的蜘蛛网。'],
 ['cod','Can you see the fin on the cod?','你能看见鳕鱼的鱼鳍吗？'],
 ['jet','The jet was up in the sky.','那架喷气式飞机刚才在天上。'],
 ['pad','Draw a cat on the pad.','在便签本上画一只猫。'],
 ['bud','The bud is in the sun.','花苞在阳光下。'],
 ['dip','I dip my fries in ketchup.','我吃薯条时蘸番茄酱。'],
 ['bud','Draw a bud on the pad.','在便签本上画一个花苞。'],
 ['web','The web was on the gate.','蜘蛛网刚才在大门上。'],
 ['dip','Do you dip your fries in ketchup?','你吃薯条时蘸番茄酱吗？'],
 ['pad','My pad was in my bag.','我的便签本刚才在包里。'],
 ['jet','The jet is up high.','喷气式飞机飞得很高。'],
 ['cod','Put the cod on the plate.','把鳕鱼放到盘子里。']
 ],
 scenes:{sit:['Sit on the bed.'],mop:['Mop up the milk.'],sun:['The sun is hot.'],was:['The mat was wet.','The cod was hot.'],pig:['A pig runs.','A pig sits in the mud.'],mud:['It is mud.','The dog rolls in mud.'],dog:['My dog is wet.'],cup:['The cup is on the table.'],pen:['Put the pen on the pad.'],wet:['The web is wet.'],fin:['Can you see the fin on the cod?'],cat:['The cat likes cod.'],up:['Look up at the jet.'],hot:['The cod was hot.'],bed:['Can you give me the pad on the bed?']},
 extra:[['Sit on the bed.','坐到床上。'],['Mop up the milk.','把洒出来的牛奶拖干净。'],['The sun is hot.','太阳很晒。'],['The dog rolls in mud.','小狗在泥里打滚。'],['A pig runs.','一只猪在跑。'],['It is mud.','这是泥巴。']]
})
function picture19(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const sun=icon('☀️',59,69,57)
 const bud='<path d="M167 136V65M167 118Q132 115 124 87Q157 88 167 118M167 100Q178 70 205 78Q195 102 167 100" stroke="#32864e" stroke-width="5" fill="#62b74c"/><path d="M167 77Q123 69 167 19Q207 68 167 77" fill="#e85272" stroke="#ac324d" stroke-width="3"/>'
 if(key==='pad'||has('draw'))return (has('bed')?icon('🛏️',69,126,79):has('bag')?icon('🎒',69,126,76):'')+'<rect x="113" y="20" width="113" height="119" rx="7" fill="#fff9c0" stroke="#c59041" stroke-width="4"/><path d="M114 39H226" stroke="#dbad50" stroke-width="4"/>'+(has('cat')?icon('🐱',170,110,62):has('bud')?'<g transform="translate(66 35) scale(.62)">'+bud+'</g>':icon('🖊️',174,120,73))
 if(key==='bud')return bud+(has('sun')?sun:has('wet')?icon('💧',193,74,27):icon('👀',75,117,48))
 if(key==='jet')return icon('☁️',68,116,65)+icon('✈️',164,102,92)+icon('☁️',264,125,68)+(has('look')?icon('👀',125,146,42):'')
 if(key==='cod')return (has('cat')?icon('🐱',60,121,68):has('fin')?icon('👇',198,59,43):'<ellipse cx="171" cy="112" rx="105" ry="26" fill="white" stroke="#4496a3" stroke-width="5"/>')+icon('🐟',193,120,85)+(has('hot')?icon('♨️',125,65,49):'')
 return (has('gate')?'<path d="M72 140V29H270V140M72 140L270 29" fill="none" stroke="#875531" stroke-width="10"/>':'')+icon('🕸️',170,126,114)+(has('sun')?sun:has('wet')?icon('💧',205,99,32):has('bug')?icon('🐞',164,92,40):'')
}

// Individually recorded vowel models with a short lead-in for mobile playback.
guidedUnits.get(19).wordAudio={"at":"//NoxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVkjCDodJ801HCOQ6F8ehGG+LeS9dDcH4d4GQpBHwFsK87gLgCYYgCA8Ti//NoxDQAAANIAAAAAFltCEARHRIUHYln8BIJjpgobEszsYGDIkHjZmv9hxOJCg7EsnvEgmMiQeJxLJ9iQTIjhzTM/9hZqxzV6/6cdg0UHYlk+xIJjIkKE4lmdiQTHTBxOJZPsSCZUwPITM/9hxsmKGzMz84cbEhQdiWZ2MCZUwcbM1+HB5zFNvfDAwiWONr38WLKrHLr38Yc1Y42Zr8WHlREd8CxbLc7DZDLYfD4fgYiPlcmATMGANKUlgCCLt+Zdg2Bi0i+GAuAShyikbNQRTI0Ih5gMAvH//NoxPUwQxl8D09gASirSw8n9M+rh0wZFQBAq059c7licN9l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M2ttvvRcdMHx9rLK4+dk5UsnR+hFZBXMnh+VlS66Rk4NqnMLjyaJpqOvQxFZ2zLRVMT15xSj09s0ttOTjK1bmRvYuXWqAMICiGYDsdE4JTAhkw8TlIdzAEhCNkgNWiqCIYnz4IlkrL3T06jl//NoxCcwM8ZliGJN5ZMWamPJT1lwyd1a6tXSdRsu1W40ZPTYug1UCEB5HEqMlxkhuR1oZIR8ytdrLNOTRrYPZSCNBdbx0jElgTw+AqB0SSa4ZGSWPlUNb//W1teMaInxqUrhBE1cYrWVBJtDRUyRE05FibVWZypbZk1HKynz80JbOcl3wGHPgMOI53ngyXp8dsqq/cijndqrSLHHqJOjQqXf5TwvxBYISNRWwQoDSGpTJREBD0a3PJI4+HhaLU15RsJT9NKWrX+VDWPyoawykNUFBUAgrl////NoxDEgW24o1kmGWf/5dv5GoYGDQ/9goUIakGBo9jk12Wykaz8mv9kMvcgIKDQy/ls/IUFDQ1h39qTfz/45BgrkyxyOsFCDqsHC0S0zaKG4LJJplqdtwwab9FaUVUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","sit":"//NoxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVSVapu4uCoU5By5u2BQNY9CEKc0zrnYFBKLYcCLHrOuMnFBBBoWDsQye8SCZUkHjZmf+sW//NoxDQAAANIAAAAAEJgobEsn2JBMQwaFgrg3EdoQBEQwID4OYA4VnQIAMUiAWE4lk9okCREcOQr38WLKrHLr35YWLH5ospq9f+/MzN73Wc2Zr7LDg8P/OCQeQksn2M32DBZp2ZtEtWcCQeQksnxr32Fjmr1/r/osc2795mZmZm6zrr3/o5qyl17/sOaYONmZ/Y4MHMpSlJmZv+UpOzR/6LHJbPh8o4T/OF3iBUgAskYmwLIAyMexOAuMli9l8vhODg47DdQHgoCmgbU8g7y+ISCkxki59Ro//NoxP8006Eo9U9gAGhcNBfC/D4BwlD8iZgaEXJ9M4M/IkI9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qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxOotg4UtnngTQaqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","in":"//NoxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVfb/ckkkADDBcVk8iAkTBAwRo0cgoCDBASXNuiAUIG/BAxk5+e1CHnOee5z8IeGTm2kQEkRQ4jFZOkFAwSbCEIZPVCd6goJLIxXJG2ogYtGjRsddG3SBBYoYXFZPIgJMQMWvNIYIjnyREYfAMEB5YAd////////0RHPAIjIfgIV03C83CaTSc3jcXkZCvGgMEIC8xER77pIAegMDAGDPvJhMHUqceAmbDCkfDW1ULM9cgUUA//NoxLMfoemo/0lIAwn9UhD8OGFiwbuVBk8zg4LSZtLGf9N9Cw0mxTSYtMVjsLgUrDQkChEA/73/MehEwUCjOY5HBQYyCDJn2QuQ8mf//1gYaRhtRnGhhQeCmhnBWnMVzJJ2hfmItKpOfbqWLBoA9GypwdQVxraJHEkcYnHp1pjUL9VYXyxutLHslzuNpbpJwyHGzq69MPts32kzHohP0TQz4FTMo7CHpS1rMNQ3Jq/7/+f/7z7+dsyueTMYjMgk8x+ES4BmcamBioZwHQBChj4wGbBsbBPd//NoxP9YRA66X57hIo1r8+W8Y3Yil//////////8FB4wwBg4PoCAwANtIYfgxdD7loC4jyPXQWbljd6vf/KxlvDn////////////+1++28MTkoilO4k5bmXfvuvKJx+MbfL9+3y/hzX8u5ayuXuJhSVSccgJNyMQ1TbjJAkZcpdLpTDLDAN1xZazlfDGwt8MC/MZvQAIlTcVsqjAAfAjTNpXLA5xMlFGnwwH+oX193ffW/dqjb+83e//NmF7XOKSvYus3eRdU1ia1vimbWt901a2KVjNrLaR//NoxGksuy7GV9h4Aq54NP8fMGuosfUL5h7r//TNfePitq5wySyOb1veT7zm8k28Zy8m3BlneS21m/gZ/rTXrbeq//2xv5pudnrHRF1KFWvN4NFc+94uMBCAB4AKtDlEF0i8zD6MzYPQsnr7cTCxYkFDNSIOBaejBpWBhpz5KwMLhIQtgIZnJhr5VATHQCIOVDiwhgQQoepdhtwCSFiOpRQ04pZt68BoUTK6ynFLEjvU+hCFq1Qn6c52KVGzJdXC4FOQUcItIwRKi+XZ6oSny3P0NR75BJo5//NoxIE/hBKOxtvTNKjifSoQlENTUfhe+QpPhsBDgea7JsP8oYp9KVZHz4gnMLMLMHxmKTZxo2XzWVELKRIKRKKpjgNqDwmDTIuePhkUlNBmKF8C6xpoi1GrrKNRpP20o72+Xh6+6lSSx/K6V2xXqF3lfZ57/3/dkshepUt3vamVrZ3B0ln7JPsyQAowEBo5VjU67wnJIk7QZHbcQDZRYirXLKAtwJJpXA7hoQGaSExJrOMoQFmTAReW4TxOhGZIG35rsm9wT/TeMVhqNwtG3RFtFsvzDXEK//NoxE436zKKJNPZGDVZC+xGukdOA2VDIwCyBgAvmFlL2JuGcMaHRkL4XadtYzTQ5SxVdQ/x/KFiVYs5CwaLgew9gLAGqkoStTikYYGjwBCQjLpO/PCdbjhIYT6HGhKvQm0EpRpzMB/AZ0sDgIo9qWLnagqxMLFCc6+FfA6ZMfNFj1228nt7rbPzO2ybWZCbQVIH5RleyqrVSeY4RIA1YIOQUcbAAG57ZupnYN1oFuBhaPkySkESKaEra3pELDCpQrIAzrYqeIuSnyuLDOU2QwmEZY1oo50X//NoxDkro06i9srHPeJXt4VX7nJV+4xLp+w/JVUJlrI1QQuqKUxoYpolZNdzkIyNqAgl+rJtbiUHwLrnTg7xuPpaqBNrcojV3MNr4VbdygVOmoIHTe6R+arSTD0O6fXsHGLUga5dn/Z/f9WaTdGdnBU8x8fw9rf2EcSlPR8yNeNmybWAQeB4bjNsKCh/HeZwDQ2oGuUQmyIrZ+SMCBhixiPEq5Iso2OjAcLU1JQuwYGJCQddqcLqIjawqrnTGZN/09R/uZ/UltNWrxiRuTFd7lEGvzSXY3KJ//NoxFU8WypxQNvT5bf2lmocYWps16HG7xYCBKA1+ZublrkxmW25UvFMGGsJ+Qv9LsZ65HGvQ1bjV5OZTZrczTPAYCCJhMFcqWNVV1PUTKgDVI5xfM0OEczNLFYk9rL5nVrA/o3KU3Ua1qZTjdI5Hx1sfINkyFfGori+sj19lhdaBCyqzaB6FmD8QoR3Jak/I5eRjKpLN/dNkFa3Xq38z7TbmLsWJedY7ipEI+7sSUMKAbOIzQMCgdAQcvIWlIRBJhslzKl3GAoQGK4Wvq3FpLWQsArTqOji//NoxC408/5gKOsNdSsEiRS3YZfloc5Yo5QgRUqhVDj8Uypf3Vsa1H51nnLstq2u3Iko+ecjqehqLqpByKJa45s2jUpl2PH0t3ovdodKpNl1uWL5gMo2YrDigGVGsvKHWsU260fdsS2KByefWxQus3vSUrp6tLv0a1c/VnYKNZRszLz1LQ3MSQY7SDMyItWt65m65fn3PPa6LZ3ymLxbXUbNeWSdeRWaZ/MpZ0o1iZeg1W4AjCIhYhCQ3YdrIonrBeAgzbe3EYIpMCVVEjVZlZzCYkky9ysF//NoxCUs4r5qUuJHbU6jwr+9esQGu2/f1L2Uw/vVMwFAyBK9qYa9OZYfLZ292ptKW/35od9TmK99kZIBu5vJTBi5yKswzYSYyrFM/i5Yf99C6d9whFB5VMUSlDphRS1QgF4RTFFCBjVaCFRJbv8FVVwzmChNXMIaMoMEKNhA6gvyiuq30zfuMjzZWP5/5H3CjqHe2UmtJCFTEMqKgr9/1vt1tslrdv9IthBzuxmqm7XeCOQ87p1AvK2BicOFg4kyiV0YmYvnd5Ziqj+08IStr0ww/Fsfep3O//NoxDwhmoq+XsvK0hGdDhPk28XNFQkHlWZhZ4wR2oKjVU4IPQWG6bo+0O0QRG1ervlbzJe6slP1R5tjC7OZBhGgsOUdgPjHgYlXZJN8++l0yp+Q2bd91RBzhKl1bySSSTHtXJbZ+CBy5fxKu+4LV1y35S2QoCylyaUPLDN5ugtRFpBF+FRxNhmICrq6kilLZTi7aqyTZ/5c2MIW3ewwrREYXr5pJD/spTpKZVcpdVLwwGKgKlMNsufFhQWfGlWDFHpaPWqhuMFehA64iQdPC6nOnz6HinWz//NoxIAg4c6PHspG8Kgo6bXEGcOpGS74MFRxF2BwtSJawo+o0mFK3eoIy7tObCIoGQHJ0AjDZUrzr1EDayNYpA2oy3TaCaOiRucITuN3M4wjQDRg9OcNWO5z26qUfUCaKIlSmVhdROFup3OfqrqTI6XXTLMTLZGcfxu0Rd9iD4i//j/vs0ZOzmN/rPtoy+uhtVF4XkX8Zcdu+Y1qgIRmRQ9OEoGJRR1ri7sCz1ZIigiqTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxMcnyxpYKOJMuKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqQKjkkkdkktsrm5Sg1G0ddW4+tdy07zS662L2QI4akBCsKAk1JtfaiSoCrH/quoCJL1ASwwo4BOAorGsZSaNVmpNH3/+UKaWKpt4aYWPRFeVLeWloSCowCiUiEgqdoTEoa8rJeyd1u+/EUO1MQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVllYVlXqLhFzRGBRVWRRdYBRdO4KoCyxC//NoxJ8aqdqOXmDE+qIAkgEG0JiGaVCyGftketuDhuQ7b+KThuSisqqWKljqi6i68Jw3JRksqsqNDIeGxg4VLFRoPjBcocVWVSXUXUhOl/9P1RUVEVFRUVEVFRUOT//1MYREhESGjAmICQiJCIUFhAJhAJCIkNGCYgJiCKioqHb/qiov/1RFRUVFRFRUVLMZUVFQ/9UMUyoqDRgkIiQiMGiAmIJMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxOMrrBUhlMJK9KqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","on":"//NoxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVUCq6rZFN+kEhaRNRZYBGZSgJYKI5pc8ynAy22LcAoDql3FLHrUDU3hbgNc//NoxDQAAANIAAAAAI6JocCLHrJe5CuBICwPlYnEMZG85zrjIe5tiGMkqfUa4J2jz8HoMhhJWS98TtHognB0QTnFzQur9jV7PIrFZEgUzf4pqGrJmND2eEnEMcMU1//mGyafq9nwwKyaBT336UpH3AeRMv38f/33//////////7vNQ38fCsVkQQFAxLvBCUD4IHAfEY4EC5//+UWH1HPKLB9QIK07D8/D87H8jH8fgZCvuAOAEMMUcGVEAAPtRM4EesyIiNAcAhE1vp0GpssgZzwhQQBmuBg//NoxPYwaq1kVVh4AJSRQyEcw7Iow1sEoQAdDb1skic/A5p8HhhYahpsXxtOl69+MH7h+G+mQYzmHoFgAGygQjCQGm4T9DjE5fQRR+K/TdxxDPwpzY9BTp5rjIwazI0M2m3UUGmNA/////xAAhg8EhQBokBJEA4GAwwtDefpY3cqU9P/Pw+xXn5eYtguXEEYdmT5tmXopmY6FmiZnmHoHGeIr6v2bkYlMbmqlSxY/C9X7b1ywYDiiZPjOClwMnzfMwxXNLCcAQcGDQKGbR9GagvGD4UmUA8T//NoxP9YE962X57oI7qns3ZT2xLOSy3/////////+YRAFIVNUc3fMIgGW2leYXAwgScdFdg8XLwQzK838naKgopylxv4c1/////////////xV+5y5LH8jE5Vn7HInF4cu2+xiWb13Cv6MX1gWknqiMKRZaClI7tJH8dkJAINpsZRSkVZBVtqaVS6jWQuKrhrUfLpp0oU5Q1cLAZfveQJIPSwy1Y1OMdad4frxfVEqnzxOC2JlDXusHYW6M9rqA4Kqf401MsX/2VDlv9sZWauaQDQY22LWJum//NoxGk3dArCN9h4Ai38CuYuLel64rWzRGvWsRirFhNUJOP4r1lex1RGbVhKEzK48V5XYX0gdMNCX7suaKvFkguKfiPpZWtznzmPO/heJBZVAuX283vEz/jVb+PTDys/3nT/cX4/zrf+pvje/jNNYix8xs09YnzXEOelLbzfWN2ntogjsAWzfVWVQyDRhSji2FaHUJZtRC3pbJ24jDjmJtpnCC0OBwKPCRVi0ArwMzDyZBZ3naX2ZFAIavIeqNzBI0EzbZUSyzPM00Qur3I+5AQNLm59EwCB//NoxFY5UyaaBNYYmP24qSkhpbcWIZ7ntrykTe9temVW9u6aPF0B4hkEKXaOJx6H6qwwKY7CLQzCdUP4impmI6CYDtYvks2JBHEkkCgRCoJoGSKOgIJwFEMnHIUFk3AFJpZbIpLD0lSTV7CcnHV33EMsvwn8DKxXqxmMlH9jLI+atnXgt0/SCyIyIQfjS8XNxThpjST1A2OH6WXlqogTdbMgAKUAK93tXKFY5iMjW2/xzKh429Cbe5gUWNcFACzt24gDGgwKD8NUpAM40i54BG0OVWtoggqq//NoxDsse0qzHsvNDL+xuC2zV1uAT8ynf3lVnSy/DyG91/qASj31SW+9GkkuZKWv+WDJVsPX/7PVb4cijOkBKFQQIktrCCJ1msYokWiQ6ajSIQhcUkuLyq2/v3dzZIo3Gy7w/mXZ27Nn7N9ZymjWs205otp8SUhK52QcehcnaJVDjR4xioADeWbUtdIx6EDNqBdRF6jGjYeJodpvozBx+TxVrCsqMxiIu1p/5p2hEHAKd5fkLdSQCEkJ2ZXEYKAmwedL+bJZbQz5RKqC6F820Aqxj83LLMGq//NoxFQ6k06BAN6ZPIo1jbjU8lnWv91QyazrvYLk3N7pGy17G9/Gtf+/l2X/W3Fst/ludx/VqPwLe3V4xhxYrnyGBCAdR3oPru8XXci1z3RLPROIQy2F0igU8UPVZYksu11pqnj8Ib61XxxhiF4XvnXAv7wrWEFl/0LRgc9WSmohrrjVXtgYadeu1V9ibROpI9pDzwZUTVQ0g1B+FrM8odUkahWQg8S1QiV2gd3eWV2N1CVAiku99PmyY46SZheC+13JIpiP67zOA5U9EJ14S1z5W89x9ypd//NoxDQngyK7HsJRQPzr+I1Q9/MFzurZ2ZGBsS5VKGVqCAFBCudxcVN4IJWvMFxa9x6r8StfNz///evyltx31wpvcuyqsJO0QHBYsPOYtIOvWGjieZ3rtpVorKnZZ4uYe7+vqMbbnzowI6g6lnh3NGkCzoOCJRMAhy8pmGioLnf/oQyxTJrwqfmRBQXBWdRWLgg9Wi1uIxcdATOxoSAn1kiNBka6aAOkQDNUpAFAJlSFmJY5aFhppQY2AJ0x8QjYsxJ5KeV9TGFkIyKJdWocWygcgBeXylsJ//NoxGFAK3pxQNvZd3nC3P2Yu76Fp42IVCt8OlUrt1XDXNXPxBx60ra2cvI9ayYp7eIwNtYNYb5RLp21uyaCFCZCTFSEGCCsRfrkgDnMkwy4FUK6IUUIhJWH+OMng5hE12jjxURlOFGhpqdsM/05RTLS7Wmhho+J46I2RsJBybHip7FSlefNOMVb36wXK7FY2JeP4Kqztb+dzkVNrezPGYrH8limyQ1DLR/qiSKCrJRIlOIluSLm/0DiAeurhx+DgZQYLKQE2SYQ6T+7HFHUbmKzUNR4IJd+//NoxCsoS0ayXsvRCtV7bdi6x+2KQIUzx/Q/S8ai9dlSqpv2g+s7OBoBg24TFk/cT10w9IyBJOt5J3ERVq1HV/p/ynypFvqKn7QSnGULVvAsfU8ipLpZqf8x/tX9v3BRCsOGPR9cvJaZse0vcxnraXDLk0dYpVlBHUMI2gGadLHlkA/Vgr9ijRUiTcn0Ma+aLpmahJp+CwrejimUvlgwiaOwdu2MqboaAtLzChFRS2S7nkfdhYOid6fztpft7DzzA5AZd33SKfV6wrSwWlcDNRraQ57f+Tlb//NoxFQsw062XssRLv69FMxWOb/BY12uounaCOJ//7/l65QsrdjRQR7moXpYHjyoQbFidhQEggksF4Wihexc28gj+Bg5IkeQXVZZ/PBIpPfFfKHddHjzGQWkvgWGOW68/ArhJcPdHnrrpdAdcJaXZYp/L9JP5fUr/QsaVTzgmeJiqfilvAKI8c40xCrtmSGM0JSy0jJk80oyrBUhmLpHayZqxvOElPBi2hoi1n0bW/7yIP5x9dgbefmDei+3ZfY/pcpgBrKFGXjcxvR+UdeDdnMUVdlV+f7c//NoxGwfky6/HsPEnMngkVlt7UmQ63BOcbOW6/v/+pUA0wBSqvYcMKCh0R2NDia+EoMTFlfP5NQCKhCuHk3MRF3pfe1BAFBHto96uwNveF1ls525BqObxh33AlD69hCCz0WLh4sLANrqYJHdM5EteTt4w75iamv/9v9a/KtDqEoCpl+0wyqbbZR0z+rl5LokW4uGVpuPqGnFUAfFkSqiFWBpWZCzeZJD/02QWPLJFdQ86SKpucp7a+wk1EZedbUqTEFNRTQuMKqqqqqqqqqqqqqqqgDFUC/k//NoxLgnyvJ9TNoTOLos9oKCx7Efi0alZmu8LSU6YOrQyVQQGSyG7GoHQNS7fWSTCS6n96qTKXG8vvLBRTNjA6LqxlLWtjYh2pseOMDJkMzTzVrcdjxe6VxlXCEdxqyR9x3dJXM3H5aGT4rxyPdKpGm+Dkruarm0jrUdCrImUeQ4LRDuzUaUvgYbRu36NEbf36icbl6vJ/uWjZ32XesA7e38nq1MQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVUMVxgwIhvbT+qOCAanuoMLZGlIiv8JRGzubRyg//NoxNAm6rJpoOaQPWUDf5PD9GwYLqUlPP9bVKUCjWU3WV/MfvcqajkQZQu0y4jC7SNGFoOFXGyOKNBSBFDB0FNmEXdaioxOTHFPsfF8IK8e7V9f9uaOgcaBElirPHcc2kNrdJEPDd0I7NKfL3c/JQ4aLi9icdXBFUvCW3Q36GKa0Rd6ZkJHULpdp/y5rQlxV2Po6V5Mt73FajH0u4wa09VV4210yIJkh12F3xwbHaayaCEhgsAoAi5gJGAOETJpNebkWqaGIYtPQVOhEE8roA5Kk8sKS7BW//NoxOcstBZhsuYQPIZnkKo0ZJZyqykKrmXdW3aOWj6gLnhkU1jyVMuMpdHEY82DgVBBovakIqRy4ty9bNXUtUp7KfxRv4kUvcifeiy19e6ommalnTMRapeGdE0rNTVyRCj0KKg1RMjAIDIwTqRGSa9ZYJYSgVWaTrMSUT6T+srUeTpW0dWlelpJk2QlLK3sTxDNJfyg3KcoQ2NSnBOo9e1k1N/xqSFRoDVMFJiUMrRBQEwrM/wEzY8RlgCDL9qoMTkDpROcVWX+16LuLQOU2V+VgnrfBntB//NoxP80JA5QSOMSudiVWzuOSyRPrIHChuWzr/VKPiqiOCGSEimhSFxYUgWA544jqE/mXCU2cilF1y9TjH3GEpu6aK4rNf1Omv61WKWY1ZITFXUx9jLfbDMUk3IrzkKjS6FQ6p7IkJpkLCo0KSFQRD4Z1ITMoVJw1lbU2k1JTjW3v+pdOF1i2ARIZ4x7dAbSqkXZtLeCTVVl2NQpM4DGoyuO51VMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxPgw0/ZQQNJHXVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUGqNuxy2ySfDx2kQNh2ne2t747bXFonB3GBOmvviLmkjzYm21umnKvbDtFAnDyfNYuey+b0ZHK39HL/pq6t5UIBFhJQUWiSKSNzf5Oi8r///15anw3DntVIrcHA7vHgJHJB1a3KzxKFf4aDqf/papMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxKMbmnJxvliNiqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxDQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","up":"//NoxAAAAANIAAAAAExBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQTmcDmASib8Juoo5GQsawgVTPrYFiGXWff56vgkQ5Nj6sFlTaiA2AXNNdk0xUjjMWNhI//NoxDQAAANIAAAAAHgAA4C0KMHOLGfANgFQYhyIRBY4+GBkhoY4MaHqOycQxwxTX/+HivnYEMZIKfUcfO8U8N+/fxNXfv94p6e990ePHjPHgMDJEzffve/pSmaUze+//TXvff//9/8ay81d/HxAiZeTQ1e/wwMmoGob/cBgVjIz7gKxkmhx9vwsCA0HwwJw+U4nHB8QHBP85y5QMCc+HyjhP62R2q02i1XPZWq5aq1iWzHjA6A4MOkpGHgsAupYGAGGvCdWZTABRgGAXJxsrozDNCzGgsiw//NoxP0yMtVUAVl4AADwuL52zGjTPW6s4KOcRoAVoHwztnkZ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vhvbmpWLXk2V8ofqrM202sMdCKpMQU1FNC4wqqqqqqqqqqqqqqoAPgi5HHWzVTQAyM+HI4C0kRWTOLGqkWjIETUFaCl50jSt//NoxNcorAZVdNMQfcmTFokhJRZQEegsiSNKcso/KfEjS4trYso8s404sw9BKtInHqSNKgkCmLInWibC0TrUkaXm//93bvlEQYSBoB0adQUCgZBaLa///ynZ6OLMTUkbG67bmycaaUegkRFJokTj1JPjP3xI04so+0Tk0Tj1Em2WvN/Z8p4SIigJNWzUnFllPF5Us0lHwlLb/9dtROKTRJGlWjVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxO0uPBYBntYMCFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxDQAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"}

// Lesson 20: hear the final /s/ in plurals and third-person verbs.
const pilot20=pilots.get(20)
const gloss20={cats:'几只猫',maps:'几张地图',cups:'几个杯子',hats:'几顶帽子',caps:'几顶鸭舌帽',pots:'几口锅',dots:'几个圆点',bats:'几只蝙蝠',taps:'轻敲',sits:'坐着',ducks:'几只鸭子',books:'几本书',socks:'几只袜子',pets:'几只宠物',mats:'几张垫子'}
for(const w of [...lessons[19].study,...lessons[19].bonus,...pilot20.basic])if(gloss20[w.en])w.cn=gloss20[w.en]
for(const {item} of pilot20.puzzles)if(gloss20[item[2]])item[1]=gloss20[item[2]]
heartList[20]=heartList[20].map(w=>({...w,tip:'has 表示“有”。把手放在喉咙上听，has 末尾的 s 发带振动的 /z/。再听 hats，/t/ 后面接的是清音 /s/。'}))
for(const [en,cue,choices,why] of [
 ['cups','把一个 cup 变成两个，选出正确的词。',['cups','cup','caps'],'保留短 u，双唇打开后马上接 /s/，读 cups。'],
 ['books','哪一个词表示不止一本书？',['books','book','bats'],'book 最后的 /k/ 后直接接 /s/，不增加一拍。'],
 ['sits','一只猫坐着。The cat 后面选哪个动作？',['sits','sit','cats'],'一只猫用 The cat sits. 多只猫用 The cats sit.'],
 ['has','哪个词的 s 在喉咙里有振动？',['has','hats','cats'],'has 的尾音是 /z/。hats 和 cats 的 /t/ 后面都接清音 /s/。']
]){
 const w=pilot20.basic.find(v=>v.en===en)
 pilot20.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(20,{
 soundWords:['cat','cats','cup','cups','book','books'],
 goal:'上关的 cat、cup 现在各多了一个。听一听，哪里多出 /s/？名词加 s 可以表示不止一个。再听 The cat sits. 和 The cats sit.，找找 s 跑到了哪个词上。',
 question:'听到词尾轻轻的 /s/ 了吗？',
 pairHints:['cat 只有一只，cats 有好几只。读完 /t/ 马上送出细细的气流。','map 变 maps，嘴唇发完 /p/ 就接 /s/。','cup 和 cups 都只有一拍，听最后有没有 /s/。','hat 变 hats，舌尖松开后让气从牙缝出来。','cap 和 caps 中间都是短 a。最后多了 /s/ 就是好几顶。','pot 的 /t/ 后面接 /s/，不加元音。','一个圆点是 dot，几个就是 dots。听 /t/ 后的气流。','第 17 关的 bat 指球棒，也可以指蝙蝠。多只蝙蝠是 bats，末尾读 /ts/。'],
 pairs:[['cat','一只猫'],['map','一张地图'],['cup','一个杯子'],['hat','一顶帽子'],['cap','一顶鸭舌帽'],['pot','一口锅'],['dot','一个圆点'],['bat','一只蝙蝠']],
 heart:['has','is','have'],
 title:'<ruby>羬<rt>qián</rt></ruby>羊',
 lore:'<b><ruby>羬<rt>qián</rt></ruby>羊 · 钱来之山</b><small>《山海经·西山经》</small><span>告别英水里的赤<ruby>鱬<rt>rú</rt></ruby>，我们来到长满松树的钱来山。看，一只羊走过来了。它一甩尾巴，你才发现那条尾巴竟然像马尾一样！</span><span>“其状如羊而马尾，名曰<ruby>羬<rt>qián</rt></ruby>羊。”</span>',
 lines:[
 ['The cats sit.','几只猫坐着。'],['We have two maps.','我们有两张地图。'],['Put the cups on the mat.','把杯子都放到垫子上。'],['We have three hats.','我们有三顶帽子。'],['The caps are red.','这些鸭舌帽是红色的。'],['The pots are hot.','这几口锅都很烫。'],['Draw two dots.','画两个圆点。'],['Bats fly at night.','蝙蝠在夜里飞。'],['Sam has a cat.','山姆有一只猫。']
 ],
 rows:[
 ['mats','The cats sit on mats.','几只猫坐在垫子上。'],
 ['sits','A cat sits by the cups.','一只猫坐在杯子旁边。'],
 ['taps','Dad taps the pots.','爸爸轻敲那几口锅。'],
 ['ducks','The ducks have hats on.','鸭子们戴着帽子。'],
 ['books','Ed has two books.','埃德有两本书。'],
 ['socks','My socks have dots on them.','我的袜子上有圆点。'],
 ['pets','My cats are my pets.','我养的猫是我的宠物。'],
 ['socks','Dad has red socks.','爸爸有一双红袜子。'],
 ['books','Put the maps in the books.','把地图夹到书里。'],
 ['ducks','Sam has two ducks.','山姆养了两只鸭子。'],
 ['pets','Ed has three pets.','埃德养了三只宠物。'],
 ['mats','Put the cups on the mats.','把杯子放到垫子上。'],
 ['taps','Ed taps two cups with a spoon.','埃德用勺子轻敲两个杯子。'],
 ['sits','The cat sits on the maps.','那只猫坐在地图上。'],
 ['books','The books are about bats.','这些书讲的是蝙蝠。'],
 ['taps','Sam taps the dots on the screen.','山姆轻点屏幕上的圆点。'],
 ['sits','Dad sits by the cats.','爸爸坐在猫咪旁边。'],
 ['mats','The mats have red dots.','垫子上有红色圆点。'],
 ['pets','Does Sam have cats as pets?','山姆养猫当宠物吗？'],
 ['ducks','Can you see the ducks in caps?','你能看见戴鸭舌帽的鸭子吗？'],
 ['socks','Put the socks next to the hats.','把袜子放在帽子旁边。'],
 ['ducks','The ducks sit by the cats.','鸭子们坐在猫咪旁边。'],
 ['pets','My pets wear hats.','我的宠物都戴着帽子。'],
 ['socks','The socks are under the caps.','袜子在鸭舌帽下面。'],
 ['books','Can you put the maps on the books?','你能把地图放到书上吗？'],
 ['sits','Ed sits next to the pots.','埃德坐在那几口锅旁边。'],
 ['mats','The hats are on the mats.','帽子在垫子上。'],
 ['taps','Dad taps the cups.','爸爸轻敲杯子。']
 ],
 scenes:{has:['Sam has a cat.','Ed has two books.'],cats:['The cats nap.','The cats sit on mats.'],mats:['I see two mats.'],sits:['The cat sits.'],books:['Put your books away.'],maps:['Put the maps in the books.'],cups:['Dad taps the cups.'],bats:['The books are about bats.'],dots:['The mats have red dots.'],socks:['Where are my socks?'],ducks:['Ducks can quack.'],taps:['Dad taps on the door.']},
 extra:[['The cats nap.','猫咪们在打盹。'],['I see two mats.','我看见两张垫子。'],['The cat sits.','那只猫坐着。'],['Put your books away.','把你的书收好。'],['Where are my socks?','我的袜子在哪里？'],['Ducks can quack.','鸭子会嘎嘎叫。'],['Dad taps on the door.','爸爸轻轻敲门。']]
})
function picture20(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const pair=(ch,y,size)=>icon(ch,90,y,size)+icon(ch,228,y,size)
 const dots=(x,y)=>[0,1,2].map(i=>'<circle cx="'+(x+i*15-15)+'" cy="'+y+'" r="5" fill="#ed3731"/>').join('')
 const hats=pair(has('caps')?'🧢':'👒',53,46)
 if(key==='mats')return [90,228].map(x=>'<ellipse cx="'+x+'" cy="116" rx="63" ry="22" fill="#94ddd1" stroke="#357f77" stroke-width="4"/>'+(has('dots')?dots(x,116):icon(has('cups')?'☕':has('cats')?'🐈':'👒',x,114,64))).join('')
 if(key==='ducks')return pair('🦆',128,83)+(has('caps')||has('hats')?hats:has('cats')?icon('🐱',155,136,38)+icon('🐱',283,136,38):icon('👦',160,56,47))
 if(key==='pets')return icon(has('cats')?'🐱':'🐶',79,118,65)+icon('🐱',237,118,65)+(has('three')?icon('🐰',158,117,63):has('hats')?hats:icon('❤️',157,70,46))
 if(key==='books')return pair(has('in')?'📖':'📕',131,73)+(has('maps')?pair('🗺️',has('in')?96:64,48):has('bats')?pair('🦇',106,43):icon('👦',155,64,54))
 if(key==='socks')return [83,230].map(x=>'<path d="M'+(x-13)+' 59h33v52q0 26 -49 22q-25 -11 0 -27l16 -4Z" fill="'+(has('red')?'#e74937':'#f7df88')+'" stroke="#92583d" stroke-width="4"/>'+(has('dots')?dots(x+3,84):'')).join('')+(has('hats')?icon('👒',155,111,53)+icon('👒',294,111,42):has('caps')?hats:has('dad')?icon('👨',158,57,41):'')
 if(key==='sits')return (has('maps')?pair('🗺️',136,68):pair(has('pots')?'🍲':has('cats')?'🐈':'☕',128,58))+(has('cat')?icon('🐈',160,103,72):icon('🪑',158,136,70)+icon(has('dad')?'👨':'👦',162,72,52))
 if(has('dots'))return '<rect x="66" y="16" width="185" height="119" rx="12" fill="#e0f8fa" stroke="#435277" stroke-width="8"/>'+dots(159,68)+icon('👆',169,128,57)
 return pair(has('pots')?'🍲':'☕',131,76)+icon(has('dad')?'👨':'👦',161,64,52)+icon(has('spoon')?'🥄':'👇',94,61,48)+icon('💥',102,79,24)
}

// Isolated models for the suffix contrast.
guidedUnits.get(20).wordAudio={"has":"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","sits":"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","cups":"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"}

// Lesson 21: contrast final /s/ and /z/ after consonants and vowels.
const pilot21=pilots.get(21),extra21=[{raw:'beeS',en:'bees',cn:'几只蜜蜂'},{raw:'cowS',en:'cows',cn:'几头奶牛'}]
lessons[20].bonus.push(...extra21)
pilot21.basic.push(...extra21)
const gloss21={dogs:'几只狗',pens:'几支笔',bags:'几个包',beds:'几张床',cans:'几个罐子',legs:'几条腿',bugs:'几只虫子',eggs:'几个鸡蛋',fans:'几把扇子',pigs:'几只小猪'}
for(const w of [...lessons[20].study,...lessons[20].bonus,...pilot21.basic])if(gloss21[w.en])w.cn=gloss21[w.en]
for(const p of pilot21.puzzles){
 const en=p.item[2]
 if(gloss21[en]){
  p.item[1]=gloss21[en]
  p.cue=p.cue.replace(/「[^」]+」/,'「'+gloss21[en]+'」')
 }
 if(en==='goes')Object.assign(p,{cue:'他去上学。He ___ to school. 选出 go 的正确形式。',choices:['goes','go','plays'],why:'说他去，用 goes。在 go 后写 es，元音 /oʊ/ 后面只加一个 /z/ 音。'})
}
heartList[21]=heartList[21].map(w=>({...w,tip:'his 表示“他的”。先轻轻呼气发 /h/，接短 i，再像 is 一样用 /z/ 收尾。his 里的 s 是单词本身的一部分，和几个人、几个东西没有关系。'}))
for(const [en,cue,choices,why] of [
 ['dogs','上关的 cats 末尾是 /s/。哪个词末尾是 /z/？',['dogs','cats','cups'],'dog 最后是浊音 /ɡ/，接着振动发 /z/。'],
 ['runs','一只狗跑起来。The dog 后面用哪个动作词？',['runs','run','dogs'],'一只狗用 The dog runs. 多只狗用 The dogs run. 两句里的 s 都读 /z/。'],
 ['bees','把一只 bee 变成好几只蜜蜂。',['bees','bee','beds'],'长元音 /iː/ 后直接加 /z/，不多读一拍。'],
 ['his','要说“他的包”，在 bags 前加哪个词？',['his','he','has'],'his bags 是他的几个包。两个词都用 /z/ 收尾。']
]){
 const w=pilot21.basic.find(v=>v.en===en)
 pilot21.puzzles.push({cue,choices,why,item:entry(en,w.cn,w,'pick')})
}
installGuided(21,{
 soundWords:['cats','dogs','pen','pens','play','plays'],
 goal:'上关的 cats 用 /s/ 收尾，今天的 dogs 用 /z/ 收尾。再听 The dog runs. 和 The dogs run. 找一找，哪一句是好几只狗一起跑？',
 question:'听听原词后面有没有多出 /z/。',
 pairHints:['dog 加上 /z/ 变成 dogs。先听 /ɡ/，再听最后的嗡嗡声。','pen 的 /n/ 用鼻音收住，pens 还要接上 /z/。','bag 发完 /ɡ/，接着发 /z/，几个包就是 bags。','play 以 /eɪ/ 结尾。说他玩，用 plays，最后加 /z/。','see 的长音 /iː/ 后直接接 /z/，就变成 sees。','bed 的 /d/ 后面接 /z/，舌尖轻轻松开，读 beds。','这里的 can 是一个罐子。多几个罐子要在 /n/ 后加 /z/。','leg 是一条腿。说两条腿，听 legs 最后的 /ɡz/。','go 变 goes，拼写加 es，读音只加 /z/，仍是一拍。'],
 pairs:[['dog','一只狗'],['pen','一支笔'],['bag','一个包'],['play','玩'],['see','看见'],['bed','一张床'],['can','一个罐子'],['leg','一条腿'],['go','去']],
 heart:['his','has','is'],
 title:'<ruby>䳋渠<rt>tóng qú</rt></ruby>',
 lore:'<b><ruby>䳋渠<rt>tóng qú</rt></ruby> · 松果之山</b><small>《山海经·西山经》</small><span>从上关<ruby>羬<rt>qián</rt></ruby>羊住的钱来山往西走，就到了松果山。找找树下那只像山鸡的鸟，它身上黑黑的，脚却是红色的！</span><span>“其名曰<ruby>䳋渠<rt>tóng qú</rt></ruby>，其状如山鸡，黑身赤足。”</span>',
 lines:[
 ['The dogs run.','几只狗在跑。'],['I have six pens.','我有六支笔。'],['Pick up the bags.','把包都拿起来。'],['Sam plays with his dog.','山姆和他的狗一起玩。'],['Ed sees two cats.','埃德看见两只猫。'],['Make the beds.','把几张床都铺好。'],['Put the cans in the bin.','把罐子放进箱子里。'],['A dog has four legs.','一只狗有四条腿。'],['He goes to school.','他去上学。'],['These are his bags.','这些是他的包。']
 ],
 rows:[
 ['bugs','Ed sees two bugs.','埃德看见两只虫子。'],
 ['eggs','Put the eggs in his bag.','把鸡蛋放进他的包里。'],
 ['fans','His fans are made of paper.','他的扇子是纸做的。'],
 ['runs','His dog runs.','他的狗在跑。'],
 ['pigs','The pigs and dogs run.','小猪和小狗在跑。'],
 ['bees','How many legs do bees have?','蜜蜂有几条腿？'],
 ['cows','Sam sees two cows.','山姆看见两头奶牛。'],
 ['bees','Ed sees bees on the flowers.','埃德看见花上的蜜蜂。'],
 ['pigs','His pigs dig in the mud.','他的小猪在泥里挖土。'],
 ['runs','Sam runs with his dogs.','山姆带着他的狗一起跑。'],
 ['cows','The cows and dogs are by the gate.','奶牛和狗都在大门旁边。'],
 ['fans','Put the fans on the beds.','把扇子放到床上。'],
 ['bugs','How many legs do bugs have?','昆虫有几条腿？'],
 ['eggs','How many eggs are in his bag?','他的包里有几个鸡蛋？'],
 ['eggs','Ed sees eggs in the nest.','埃德看见鸟窝里的蛋。'],
 ['bugs','The bugs are on the cans.','虫子在罐子上。'],
 ['cows','His cows eat grass.','他的奶牛吃草。'],
 ['fans','The fans are in the bags.','扇子装在包里。'],
 ['bees','Sam sees bees by the tree.','山姆看见树旁的蜜蜂。'],
 ['pigs','The pigs sniff the bags.','小猪闻了闻那些包。'],
 ['runs','His cat runs up the hill.','他的猫跑上了小山。'],
 ['fans','Put the pens by the fans.','把笔放在扇子旁边。'],
 ['runs','Ed runs to his dad.','埃德跑向爸爸。'],
 ['bees','Can you see the bees on his hat?','你能看见他帽子上的蜜蜂吗？'],
 ['eggs','His eggs are in a bowl.','他的鸡蛋在碗里。'],
 ['pigs','Ed sees pigs on the farm.','埃德在农场看见小猪。'],
 ['cows','How many legs do cows have?','奶牛有几条腿？'],
 ['bugs','Sam sees bugs on a leaf.','山姆看见叶子上的虫子。']
 ],
 scenes:{his:['These are his bags.','His dog runs.'],runs:['The dog runs.'],dogs:['The pigs and dogs run.'],pigs:['The pigs dig.'],legs:['How many legs do bees have?','How many legs do cows have?'],sees:['Ed sees two bugs.'],bags:['The fans are in the bags.'],pens:['Put the pens by the fans.'],beds:['Put the fans on the beds.'],cans:['The bugs are on the cans.']},
 extra:[['The dog runs.','那只狗在跑。'],['The pigs dig.','小猪们在挖土。']]
})
function picture21(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const pair=(ch,y,size)=>[90,230].map(x=>icon(ch,x,y,size)).join('')
 const child=icon('👦',160,55,42)
 if(key==='runs')return (has('hill')?'<path d="M0 149L320 73V155H0Z" fill="#78b265"/>':has('dad')?icon('👨',252,119,61):'')+icon(has('cat')?'🐈':has('dogs')||has('dad')?'🏃':'🐕',154,115,83)+(has('dogs')?pair('🐕',136,43):'')+'<path d="M30 64h66M47 80h39M62 96h40" stroke="#258ca2" stroke-width="5" stroke-linecap="round"/>'
 if(key==='fans')return (has('beds')?pair('🛏️',138,88):has('bags')?pair('🎒',140,78):has('pens')?pair('🖊️',136,53):child)+[90,230].map(x=>'<g transform="translate('+x+' 78)"><path d="M0 20L-47 -15Q0 -78 47 -15Z" fill="#ed775b" stroke="#a84630" stroke-width="3"/><path d="M0 20L-27 -29M0 20V-39M0 20L27 -29" stroke="#ffcd81" stroke-width="3"/><path d="M0 32V18" stroke="#834928" stroke-width="6"/></g>').join('')
 if(key==='eggs')return (has('nest')?icon('🪹',160,143,113):has('bowl')?icon('🥣',158,141,116):icon('🎒',160,145,105))+icon('🥚',140,74,45)+icon('🥚',181,74,45)
 if(key==='pigs'||key==='cows'){
  const base=has('mud')?'<ellipse cx="154" cy="125" rx="145" ry="18" fill="#925935"/>':has('grass')?pair('🌱',148,36):has('farm')?icon('🏡',160,65,57):has('gate')?'<path d="M16 128V25H302V128M16 128L302 25" stroke="#88542c" stroke-width="7" fill="none"/>':has('sees')?child:''
  return base+pair(key==='pigs'?'🐖':'🐄',121,79)+(has('dogs')?icon('🐕',138,137,41)+icon('🐕',182,137,41):has('bags')?icon('🎒',40,134,43)+icon('🎒',180,134,43):'')
 }
 if(has('legs'))return [90,230].map(x=>'<g transform="translate('+x+' 77)" stroke="#52351d" stroke-width="5" stroke-linecap="round">'+[-1,0,1].map(i=>'<path d="M-47 '+i*31+'L0 '+i*16+'L47 '+i*31+'" fill="none"/>').join('')+'<ellipse rx="26" ry="40" fill="'+(key==='bees'?'#ffcb41':'#ff7154')+'"/><path d="M-20 -11H20M-20 8H20" stroke-width="9"/><circle cy="-38" r="14" fill="#50341b"/></g>').join('')
 if(key==='bees')return (has('hat')?icon('👒',160,141,110):has('tree')?icon('🌳',160,141,102):pair('🌷',145,68))+pair('🐝',67,50)
 return (has('cans')?pair('🥫',139,76):has('leaf')?icon('🍃',157,138,127):child)+pair('🐞',has('cans')?74:112,53)
}

// Isolated models for voiced endings.
guidedUnits.get(21).wordAudio={"leg":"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","eggs":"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","his":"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uT6sbsktT6HwT8lEnSLQXc4nMsO1yri9WBZGkP8zC9R1Ab5xF5Y3pbjZKknwsJJhLExBTUU0LjCqqqqqqqqqqqqqqqqqqqqq//NoxP85/BZ6UHpfXKqqqqqqqqqqqqqqqqqqqqqqqqqqqqq/fba3XWSNkQGwpxOC7R56rS0Za5YYzMqXRBwMBRrsCkn/YsvhIlm7aaHzm4kQGm4f9D5P3Iqa0ySjaMnRyq2BAz0uY7oKD05l29+lfZ/zI+ayVXeMclL6XqsImuGyX4fD/9VC/kx1YqWf9WcB0izCnWXGvyriwiR6deSVaiJVA0hMQU4yTG5JItQYBZSdHCKg/w0glKcIKXxpxCUyeVTafxlMTkJoHUSdefiCclBDiBqBE10+//NoxLUgQvLGXnpGuo0gHh2VF4tQQE4lL4TgehGHURXVB0ZWKdVwkuD8PTR+w22crFYkmtjJ6xkSjYhG1ZKohFp5l1r8jiaamO6EEFqjhBXUmaDo7ZjvUVVaKYOgamippIqVDa1//GlwPWjmJRxBBbEWzWULMdwU6ipq9VBTXtc1U/7T5MDaKD4lFN2KOZcoeSasbSHQfNc8MLVHIqK1clPmBYVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVGRcfNF+OcAchBTuR4hKUjVbmaV7IZN1JSd//NoxP0yO/ZyXHsQ3UHyV3LiDHUxUwmNIVq6E9gXQmLh1RdC48crAFABGry2lrLnmfaPjlSSowUikai6JyRuORgsJ5GKrZrSgEAgExLauXIqNIgEwKEqJa8nAJc+c//aqqpnK7m/a2ZmZw7ODBSTz3/Yk/9F639UWRxtnN8sSlqeZ885eNWznavVUWi2c0JbcqfzVEtqSitmc///lFnkjhz4uKprTgtybq2Ju7sK+BxTY804MHQr4g+IuGAi4GNAM3GjnRnSqZKvGGMYqxAFhMeVjRTMHbhv//NoxOUsC/Y4XHsMnYom0vhoUeY7KBaXMKkjM4c15iOJKzjTo3R1NHiDHJEQyBhMaZZCGotZtiECsk080MmRzDzBiaDJRjY5nHxoWJkSYCEKVsaYywhh6tIOJGRIGMOmDQBRGQohGjAh4w5kxRAFBEz4TTXbjslnjJETSLzPvDJQzBxhiODIhkXpsEA2nPC+OdjNjwMl1EfYwfM0mg5M09B49ik7NY2WkyO4RbzAbDP5akxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxP82EahMAMb0lKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"}

installGuided(22,{
 goal:'还记得第 14 关的 cat 和 cot 吗？听 kid、Ken 和 cup，开头都是 /k/。找出紧跟它的元音，再选 k 或 c。接着听上关的句式，看谁在做动作。',
 question:'哪个词开头是短短的 /k/？',
 pairs:[['lid','盖子'],['bit','一点'],['pet','宠物'],['bat','球棒'],['pup','小狗'],['pen','笔'],['pick','挑选'],['nut','坚果'],['map','地图']],
 pairHints:['lid 换掉 /l/，读 kid。','bit 换掉 /b/，读 kit。','kept 开头是 /k/，结尾连读 /pt/。','bat 和 cat 的结尾相同，听谁先从舌根放气。','pup 要先合唇，cup 从舌根放气。','pen 换掉 /p/，读人名 Ken。','pick 和 kick 都以 /k/ 结尾，kick 开头也发 /k/。','nut 从鼻子出声，cut 从舌根放气。','map 闭唇起音，cap 用 /k/ 起音。'],
 heart:['know','now','knee'],
 title:'<ruby>冉遗<rt>rǎn yí</rt></ruby>之鱼',
 lore:'<b><ruby>冉遗<rt>rǎn yí</rt></ruby>之鱼 · 英<ruby>鞮<rt>dī</rt></ruby>之山</b><small>《山海经·西山经》</small><span>英<ruby>鞮<rt>dī</rt></ruby>山流出一条小河。河里有一种鱼，长着蛇一样的头，眼睛像马耳朵。数数看，它还有六只脚！</span><span>“是多<ruby>冉遗<rt>rǎn yí</rt></ruby>之鱼，鱼身蛇首六足，其目如马耳。”</span>',
 extensions:[{en:'kettle',raw:'Kettle',cn:'水壶'}],
 lines:[
 ['The kid runs.','那个孩子在跑。'],['This is my art kit.','这是我的美术工具包。'],['I kept the map.','我留着那张地图。'],['The cat runs.','那只猫在跑。'],['Fill the cup.','把杯子装满。'],['Ken runs with his dog.','肯和他的狗一起跑。'],['Kick the ball.','踢一下球。'],['Cut the paper.','剪开这张纸。'],['Put on your cap.','戴上你的帽子。'],['I know the way.','我认识路。']
 ],
 rows:[
 ['key','Ken has a key.','肯有一把钥匙。'],
 ['kitten','The kitten sits in a cap.','小猫坐在一顶帽子里。'],
 ['king','The king has a cat.','国王有一只猫。'],
 ['kite','The kid has a kite.','那个孩子有一只风筝。'],
 ['kiss','Give the cat a kiss.','亲亲那只猫。'],
 ['kettle','The cup is by the kettle.','杯子在水壶旁边。'],
 ['kite','Ken runs with his kite.','肯拿着风筝跑。'],
 ['kettle','Pour water from the kettle into the cup.','把水壶里的水倒进杯子里。'],
 ['key','The key is in my kit.','钥匙在我的工具包里。'],
 ['kiss','The kid blows a kiss.','那个孩子送出一个飞吻。'],
 ['king','The king can kick the ball.','国王会踢球。'],
 ['kitten','Ken sees a kitten in a box.','肯看见箱子里有一只小猫。'],
 ['king','The king wears a red cap.','国王戴着一顶红帽子。'],
 ['kiss','Ken gives his dog a kiss.','肯亲了亲他的狗。'],
 ['kitten','The cat and the kitten run.','大猫和小猫在跑。'],
 ['key','I kept the key in my bag.','我把钥匙放在了包里。'],
 ['kettle','Ken fills the kettle.','肯把水壶装满水。'],
 ['kite','Can you cut out a paper kite?','你能剪出一只纸风筝吗？'],
 ['kitten','The kid feeds the kitten.','那个孩子给小猫喂食。'],
 ['kite','The kite is above the cat.','风筝在猫的上方。'],
 ['kettle','Do you know where the kettle is?','你知道水壶在哪里吗？'],
 ['king','The kid draws a king.','那个孩子画了一位国王。'],
 ['kiss','Give the kid a goodnight kiss.','给那个孩子一个晚安吻。'],
 ['key','Is the key under your cap?','钥匙在你的帽子下面吗？']
 ],
 scenes:{know:['Do you know where the kettle is?'],kept:['I kept the key in my bag.'],kick:['The king can kick the ball.'],kit:['The key is in my kit.'],cut:['Can you cut out a paper kite?'],cap:['The king wears a red cap.'],cup:['The cup is by the kettle.'],cat:['The cat and the kitten run.'],ken:['Ken runs with his kite.'],kid:['The kid feeds the kitten.']},
 extra:[]
})
function picture22(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const child=icon('👦',63,105,66)
 const motion='<path d="M22 58h54M36 74h40M49 90h27" stroke="#2389ac" stroke-width="5" stroke-linecap="round"/>'
 if(key==='key')return (has('cap')?icon('🧢',160,70,75):has('kit')?icon('🧰',160,139,103):has('bag')?icon('🎒',160,137,106):child)+icon('🔑',has('ken')?202:160,has('cap')?135:has('ken')?110:68,65)
 if(key==='kitten')return (has('run')?motion+icon('🐈',143,119,84):has('feeds')?child+icon('🥣',153,131,52):has('box')?child+icon('📦',211,143,98):'<path d="M106 75Q110 142 166 139Q225 138 228 75H106L48 87Z" fill="#3c8ec0"/>')+icon('🐱',has('cap')?166:220,has('box')||has('cap')?79:108,59)
 if(key==='king')return (has('draws')?child+icon('✏️',130,129,43):'')+icon('🤴',has('draws')?218:141,119,91)+(has('ball')?icon('⚽',238,130,54):has('cat')?icon('🐈',232,127,61):has('cap')?'<path d="M92 57Q104 -11 177 30L186 55H210V62H92Z" fill="#d83531"/>':'')
 if(key==='kite')return (has('above')?icon('🐈',204,146,62):has('cut')?icon('✂️',85,114,72):has('runs')?motion+icon('🏃',117,134,75):child)+icon('🪁',205,84,80)
 if(key==='kiss')return (has('goodnight')?icon('🌙',255,58,52):'')+icon('😘',103,110,81)+icon('💕',167,65,40)+(has('blows')?'':icon(has('cat')?'🐱':has('dog')?'🐶':'👦',224,125,63))
 return (has('fills')?child+icon('🚰',185,65,56):has('know')?icon('❓',244,78,48):icon('☕',223,135,68))+'<g transform="translate('+(has('fills')?168:111)+' '+(has('fills')?104:82)+') rotate('+(has('pour')?30:0)+')" stroke="#295d75" stroke-width="6"><path d="M-38 0Q-68 -84 14 -32" fill="none"/><path d="M-27 -19L-45 32Q0 46 40 32L34 15L61 -20H48L27 -6L21 -19Z" fill="#59caca"/><path d="M-31 -23H26M-4 -26V-35"/></g>'
}
guidedUnits.get(22).wordAudio={...{"lid":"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/C5fD6CkCMMVItRB93nEBQ7MsqW8pDK5itlLbUu5TSiU7icNxN93vgNY8DsvXOzeUUU+5DWIo1+rLcZBEJjtFTQZQ1auUht2fl+8bMvq38tdlEQlUULjrrkZeNFNt28TTSvS8Zo/5cjWGGU7//NoxP9NHBZRv5vAANsYzNJqf3Od1Xr7x1S53fp72dq7T56q01Hb19ZFCTOgiYmpB8EOoXzZfPpjsTdeB4+49NFK9Wn7e2xNDPDvpfNE4qQkDUbmqxKVi4XjKAgqWjolIcIqmjLjFCUkhpVVWAaBgBwAUSmTqDFjLwCxAJV49RHSwI4vzMaKqOQloC6ZyFCyi3ksOEzkLllgq6IUROkcrlEJxtWxpNFveUj2OdcEFSJPhXSwltQ4T9idsza4caCubWWC6gIlOq5zY2krlpkj4jY0hCOeRK49//NoxJVFW/aSf5l4AZokNNORls3mBGEoMYpIKrw3xEdfahVz2M8gyNmUfqPI4wK4y9Ysubu6mOR+b480SrycHUTQ8CENsXF2WtV+MyzUbi3TM1594zTMGExK1TYfGy1lAdBK3E41t+QtBF7YGxXnOpEcyv3KEnlM3TbWJZJ4jL7ag1zBtStseWDCfMUtKgCI3K0245EopQ2rgWm0fjk0WodvSoTS/IrmtmoQoY9pa11n1RWZuqctSDKV4aJPVKPtCSjIyqjiQ1EhflOe6rAbx4shpnzO3Qnr//NoxEpALAZ2X5l4ARFgWVUdSAhNy+RpyfzrpFnnEOdOJ7PVhxLoZJvk4ExiR9wI2lGzKJJzt7bmBdPK5DFN9UfLhSqnbNEhUaX0iscGaN4z5mN4d6cxDiSQc+aPaC1HMyKdOtkDESLp04syeURfnUZ9XaqiKU34MHxfPeTNY2NPlfPqLfWIcWOtSPu7yw275nzLSDDk08TtXml3p7FVatmnzXPrjV8dxix0U3d7EmtFmv80zr+XtbBK6ljy+PJPSFhsVQf0kpXJJE5SyIVCoVAkTSQs5/Sy//NoxBQcmdaBv8kwAiapEia2KFCh1zSJEiRIzv/nP+xxIKS1jiU/mzMz/5kiRnDiJEjPqt7yajONVZ/////VEiRIkSn9zSJEiRDpUFQVO8l8SuEUqCoKuxF//LA0jgqDWIg5wVDuVCQNP6nq/WRav8BEJg5FQmigVigawdBYFQeDUUB2IAlltS8zBDBCmJQ4j0QROHs4O0iEhwQgnR5LLP+WWWWMFDBQQMIHCAgYIGCBo6EyyywGFDBQQMEHCAwcssdHv//JalnKLKKLKLKeLiN/7OzycaUW//NoxGwn61k89GDNNVHmFllFlFxcW7f////s7O0kTjRQGBCxAsSKEigMQeIAxIoSBAYg8w8sososqwNb/9MSqHVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","kept":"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","kiss":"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","key":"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IQPSkgUEJC3PNez6EJ3oPpch4ii1OoxDbipWu4/b/5//+udV/5/JjiIuBvzB1pBzKaw2aXUU1AUCcAa/Dc4XXNqxzry9hCSxgp8BrUOLWxKHGHmQsvCQE7rJW+TYl9JDLiye9MKVAL98SR2y//NoxOotY9Z2ONsQ/XhvXta2+tyY3Al1TWPd/vGP/jFtV1XHz9f/PzfM33Z9PfMZXRnFBzyoodyPJ6QkuKydRpIU8bWV9ZslNFQu1dNO1yrP0iFKGLkQaJkOLE1SlJC0iaehKqiEUDcGxS3mU2XJYDQ8s9YZRE0j6qceIhKrBEs8i+YhvY3D16r7nr/c+369bft2Qn7ypVtV/ued/1XrbpF1Y+2WmpPVHABAJW0vaYQBwsGTza0MchwRgIIDxgUbNOZCv1lTfLtbsupxXYWfCWrMyiW2ZXqc//NoxP8zlBZgUNvS/H821q0Rvu08WlrWfxIMW1PnOocBijZzqSD84rF/3/jPx6wZN4s99LQnksJTNw+VpUwlwHSJyJHYoJskvMw5kn5ApR1tTYqFt3ZJ+SJk7H2hkoQooEcSVCFVAZbxIXpVCnCllkSwyrfp1xpRrYtNmkkV9i2micyy6E4S+TayWxv+MdhmXuwgw+rpJVW5JN+439bTqK1VqlohqOq8ykxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxPsy2+ZMKOPS3aqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqiA45JLbJJJJGJCcDQhEspEpY+SxQxz0RNeUrQsqsqoXSfo8pcKYxlCtQ1WQ0pS//K3mmfZuMGFUSCHASNj4dASiqpQ6JBEwEKe4OCIqCuGoaILOh06IgqCp38GolrDRUYdJbnLt/Ev0ibyJYO02fJcGEoQgaGTBLfFqS+yCJDiVQIhpiLXZI47+JDkyKpWKpCE0TBUJo8EtYvSJzhi8ENP7//NoxKEbKeaKXkiHEuZmZ7Jndz+n65u0v3urjkvJkOBlcVR6GkTBMHswNnn5JCKRoupNIqcOlTh1JdReC68HmSYUgMDoODBGQI2HsolSqS7DbKIhLHF1G3SjKKtTz+6u6/9RpNNKebklViJVK5IRECoPA8B4wXOFRoHQOB4FxATmD5KiVTUmw0hIiEaGi6iOE4Tqrr5///9yUaTVSurSThd1PNZREJY4XUDGqkxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxP80w/14AMMSvVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","map":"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Lc2C7kQzseEdcNPS02GX+dRYjY2Dm28DFTXHNQMKuMBhmZssJXu6EUcx+6gGeAIQmYWJSFQufJXYVOqNQGQ1LMvh+gikCCVQMFBhysIKqAgYiBuxShlUzKexOB3njG7s9LHcLSgZY0WEOIGI//NoxKNP9Ap6X5rIATMBAQRgowN7cb2MpuU2Vy7L4vMTkUp+2r1unRNUGaQhGxEv7ATfpHEobRlIz2NBds4SqZp3Sm4e1Yll23P1Ocz/WNPL1dMbetxWvMuZe2i0XSjaumGp6RbKr/3e/nzeNWlob9yxOV+37GdPWpJZnfv4cx7xezBWMs4fNQZ0VhHMYczGGXFbZlUrdRxXifeHdW+c3qmy3cuU0q3crJYe1AGB1wwhyQjKRkOtLJ9Zb37BZTTRaPYTtOu39oLhYZQiZodrIdmRqDwqcfOQ//NoxC4kw8qFtc9AAXMNiCHaYGwPLGnwIJw4+LYcMaaf5mmnNuK52jq1qnGjBZzXWBrS79W3N9b9/X39Q/VrdVtzpajBIrUMheq54j/++ORonMHRHT10MlVGbqUYTcXpTV/H3c/9fV99z1MDzYGtiZPwIt+zcqV10boQ1l8j5yjKJUNEeFFU0CyKICQssYUBmJUPOSi0TrZEzrWpLPM/wyWs1osa2zJp4qm+d00FNSgkGMCeOvbPn2ZnOlRAGh9cjIHFS/5H9ly2y75cPtbZDqrrqpfn//9W//NoxGYgQ7qWXnmGnaO0Y/ypRvhBYbVWrl/kbw6XP/nnnSAhWR512hmnye+06zmJFymvP0rc07CSwKHxLFmzBIPRUDpAToBcEkYIqSRSWaERMdFgSTWvd8NsUoYJgk0QqDRUcMLFgAQjh6o46DlXhp9VKH0LD9B9/t5KzHJutrAtZu1Oq0lsUzLzzDWUfPsvx7LaqIQjGqMFh6ow1SrjbbXtVq4ZliRWmXKrtf+FU32bl15FVpm5WtslRtfKCBy00yqb/GiPmGgdTEFNRTQuMFVVVVVVVVVV//NoxLAoK45QyspQfVVVVVVVVVVVVVVVAoPv3NLUW4M0ALgFJB8SkUNSfGtQkSTbkQUZu2OrGpRQ1I8mBuJhk1yCgnEhnEtTWGsqCoylGq+s4YkE/8NYwWl/6tDWGJDGuoJxIYwEMCcjzWWk1I/JUAgpHHWqGNSaiVJjUuG16R/trDVgcQyak1LWGvmtL///9YKAaJh/ndWcjVgrrw7kGQ4klpVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxMAi4/YgVMpGFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","K":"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VTKU5nuPBUSvuio7/iTLNRSNXG6R7ZhoYySjCmmOiUeyRxJrdB1aDTWQtKixmRgGIxjt1ZdDLmdOiT/VjulTM+pLMjbcwmRLnVhxuBsCzQJAU6ZaVdsvZVi3t+lMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxLkhQq7CXspLClVVVWMk5LbaimnZHa0p09aCwI6gqAG2yoDH7r+jCV6X5E0kCBYJhqtGnno71M/TlSyuUBAODeeG0rG94Zzi5w2E6qrd9OSlX/1kv7mQzk1GigmKqRxIwRDgwYrjRu5FjpzW3Iju6Icre7qUrFard/6PMrnYxqq+R07tcwuTHhwVQYOBRdXd2cyGRy3JZC1IpRJ+3zdLIupMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqSEVqgApA/ZjAUHT8jEwwEm2BtBQnkQg30sjy//NoxMgk2562XsGLDgyNEr/xSXytwZZhZ3GWfe1OTUJkzodR1nl0cVZ5nt/rOvZ+V3pmjudPVvszOTmY5bLNlxYgD5CB0QwIiCwEwGrKVp8UgqJGryoJwfqYmIxJPjheyniKwYKGn5NE1UlXf/Kf749xjF9DwejX5as3OVUcuzpSpJZjQUVdtmMR1I4riR85RyBsLH7cTXac0QDwNsM3kloSkVpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxOYsYy5xktsM/KqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmGY7Jf827HJF2prsAaoBHQlk8GLJK2skRMh8iGCJaYp2poaiKiqkalqBoifnsUh4epNkRMocjJE1cZSlqGOf9VdlI6OUOmMqGM//KjS1YSepVLiIFFREV1l5jSlR+YRZQ6h3mcpfb9vR0d/0forbKPLGDwSOxLe3/YWf5FMQU1FNC4wqqqqqqqqqqqqqqpQpAS0FZhIoGKmEsGzHxuYfxpsh1iVBVBUgwa3SonJAyaN//NoxLAfAy6yXnpKnj4daLoijxoCNgstAkapL7PnDrzUTo3Nluz73USPR///q3CoBRkkNue5qORrf4ymzbK2qwRKwyK08tI+KSpgTKslkZKWciTc0qlPKv+V5WrJoDQpONoVs33jUau4b7yUVkpwnmx+1/9jK6WTUbZaQljo2gXUflrJzZrYyuH//+SjVbGtZptlClN0o1JW82MpxqVSvJX2SKpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxO0uFBYgXsmSnKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"},
 at:guidedUnits.get(19).wordAudio.at,sit:guidedUnits.get(19).wordAudio.sit,in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,
 has:guidedUnits.get(20).wordAudio.has,sits:guidedUnits.get(20).wordAudio.sits,his:guidedUnits.get(21).wordAudio.his}

installGuided(23,{
 goal:'还记得 at 吗？开头轻轻送一口气，就读成 hat。再把上关 cat 的 /k/ 换成 /h/。听听 hour，开头还有这口气吗？',
 soundWords:['cat','hat','at','hour'],
 question:'哪个词开头像给镜子哈气一样，发了 /h/？',
 pairs:[['at','在'],['pop','砰的一声'],['pen','笔'],['jam','果酱'],['mug','马克杯'],['pot','锅']],
 pairHints:['先读 at，再轻轻送气读 hat。','pop 先闭唇，hop 一开口就能呼出气。','pen 要先闭唇，hen 直接把气送到短 e 上。','jam 和 ham 都以 am 结尾，ham 开头只要轻轻哈气。','mug 闭唇哼，hug 张开嘴送气。','pot 和 hot 的结尾一样。听开头，是双唇打开还是轻轻哈气？'],
 heart:['hour','hot','hat'],
 title:'肥<ruby>遗<rt>yí</rt></ruby>',
 lore:'<b>肥<ruby>遗<rt>yí</rt></ruby> · 英山</b><small>《山海经·西山经》</small><span>英山有一种像小<ruby>鹌鹑<rt>ān chún</rt></ruby>的鸟，身子黄黄的，嘴巴红红的。书里还有同名的蛇，认出这只鸟要看它的嘴和羽毛。</span><span>“有鸟焉，其状如<ruby>鹑<rt>chún</rt></ruby>，黄身而赤<ruby>喙<rt>huì</rt></ruby>，其名曰肥<ruby>遗<rt>yí</rt></ruby>。”</span>',
 extensions:pilots.get(23).basic.filter(w=>['hand','hut'].includes(w.en)),
 lines:[
 ['Ken has a hat.','肯有一顶帽子。'],['Can you hop on one foot?','你能单脚跳吗？'],['The hen runs.','母鸡在跑。'],['I like ham and eggs.','我喜欢火腿和鸡蛋。'],['Give me a hug.','抱抱我。'],['The soup is hot.','汤很烫。'],['We played for an hour.','我们玩了一个小时。']
 ],
 rows:[
 ['hill','The hen runs up the hill.','母鸡跑上小山。'],
 ['hand','Use one hand to hold your hat.','用一只手拿着帽子。'],
 ['hut','The hen is in the hut.','母鸡在小屋里。'],
 ['hum','Can you hum and hop?','你能一边哼歌一边跳吗？'],
 ['hip','Put one hand on your hip and pick up your hat.','一只手叉腰，另一只手捡起帽子。'],
 ['hit','The ball hit my hat.','球碰到了我的帽子。'],
 ['hand','Can you hop with one hand up?','你能举起一只手单脚跳吗？'],
 ['hut','It is hot in the hut.','小屋里很热。'],
 ['hit','The rain hit my hat.','雨点打在我的帽子上。'],
 ['hill','Can you hop up the hill?','你能单脚跳上小山吗？'],
 ['hip','My hip hurts when I hop.','我单脚跳时胯部会疼。'],
 ['hum','I hum as I cook the ham.','我一边煎火腿一边哼歌。'],
 ['hum','I hum to my hen.','我哼歌给母鸡听。'],
 ['hit','The ball hit the hot sand.','球落在滚烫的沙地上。'],
 ['hill','It is hot on the hill.','山上很热。'],
 ['hip','With one hand on your hip, hop!','一只手叉腰，单脚跳！'],
 ['hut','I left my hat in the hut.','我把帽子落在小屋里了。'],
 ['hand','The hen eats from my hand.','母鸡从我手心里啄食。'],
 ['hip','Tap your hip and hop twice.','拍拍胯，单脚跳两下。'],
 ['hit','Did the ball hit the red hat?','球碰到那顶红帽子了吗？'],
 ['hand','Put a slice of ham in my hand.','把一片火腿放在我手里。'],
 ['hum','We hum as we hug.','我们拥抱时一起哼歌。'],
 ['hut','We ate ham in the hut.','我们在小屋里吃了火腿。'],
 ['hill','I lost my hat on the hill.','我在山上弄丢了帽子。']
 ],
 scenes:{hat:['Ken has a hat.','I left my hat in the hut.'],hop:['Can you hop up the hill?'],hen:['The hen runs up the hill.'],hot:['It is hot in the hut.'],ham:['We ate ham in the hut.'],hug:['We hum as we hug.'],hour:['We played for an hour.']},
 extra:[]
})
function picture23(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const heat=icon('🌡️',55,88,60)
 const hen=icon('🐔',153,104,65)
 const hat=icon('🧢',160,99,76)
 const hop='<path stroke="#246995" stroke-width="4" d="M112 134h92M96 111l-6 -17m132 17l6 -17"/>'
 if(key==='hip'||(key==='hand'&&has('hop'))){
  const arm=key==='hand'?'M181 60L201 41V14':'M181 60L211 74L186 89'
  return (has('hop')?hop:'')+'<g stroke="#633e30" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+arm+'M142 60L119 80L105 68M150 91L137 119M173 91L194 106L212 96"/></g><rect x="135" y="48" width="53" height="49" rx="14" fill="#188aa5"/>'+icon(has('hurts')?'😣':'🙂',161,50,46)+(key==='hip'?'<circle cx="184" cy="90" r="12" fill="#ffbf36" stroke="#b84018" stroke-width="4"/><path d="M257 90H201l15 -10v20l-15 -10" fill="#a6371f" stroke="#a6371f" stroke-width="4"/>':'')+(has('hat')?icon('🧢',67,134,57):has('twice')?icon('×2',67,108,32):'')
 }
 if(key==='hand')return icon('🫴',156,139,98)+(has('hen')?icon('🐔',221,75,68)+icon('🌾',170,92,30):has('ham')?icon('🥩',155,82,55):hat)
 if(key==='hum')return icon(has('hug')?'🫂':'😊',109,116,76)+icon('🎶',192,54,45)+icon(has('ham')?'🍳':has('hen')?'🐔':has('hop')?'🏃':'🎵',228,131,59)
 if(key==='hut')return '<path d="M73 66L160 9L247 66V140H73Z" fill="#f6da99" stroke="#805024" stroke-width="6"/><path d="M55 73L160 6L265 73" stroke="#b05127" stroke-width="13" fill="none"/>'+(has('hot')?icon('🌡️',160,128,73):has('hen')?hen:has('hat')?hat:icon('🥪',161,126,66))
 if(key==='hill')return '<path d="M0 144Q186 17 320 63V155H0Z" fill="#68b15e"/>'+(has('hot')?heat:has('hen')?hen:has('hop')?icon('🏃',142,88,70):hat)
 return (has('sand')?heat+'<path d="M0 113Q180 83 320 110V155H0Z" fill="#f3cf7b"/>':has('red')?'<path d="M110 115Q134 39 208 90L221 114H264L249 123H110Z" fill="#d83531"/>':icon('🧢',171,138,83))+(has('rain')?icon('🌧️',158,69,74):icon('⚽',145,81,54)+icon('💥',169,98,30))
}
guidedUnits.get(23).wordAudio={...{"hat":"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","hour":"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","did":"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4rNSJ15TLn+qls0Ky0CRDXGAJCJ8Fo5ZD7uxlzZcwWZaC19zYDfKtDkAQZD9LEZPF5A4QCGX7CAPJI4aTEXokWy+B2ZxDURkERux/VXkZdK9IGTWae/a7dn6S3Z+X0c/QqZr3TEUAVwrue2v//NoxP9QBBZJn5zAADQlsnRMSQ89h+asdyw7jY+5dzmauN6ter//6/PeFjPuXc6lW7fy9eEhbx+6NIhExHBZjzu4iI6bryxmC1EkGBsnadoszu7q0M/3/n88iARjSCUErglawqAt+hJiDDz4ZJtHIwAWFhtc6E8sCBAVL4aTWWBPLTOlRdINaiR7KauUjkbSI5M2i2SVDVlM2sSmjlUvgGGaXUrhbjL1aPFmlT+d2lynffyMQ45bT5h8I09DyrlYLDVG5NmZcezRe9cNxSWU9iNwFTVHXZSr//NoxIpIG/KKf5jAAYV6/NE2HktpVh2ms8ldjKfxnoZaBVlLtyZozgLBIaOi5bxw412F1+Ts5Kpdcr2eVPyqVK+FrmfdW3s1W5TXNy2UzsWnohToYKZY/+ru8qtWko4lb0pjn++95zHe+Z71xVeA2lttLIpiudmLgMjY7UjEZfaCXhjL9O440zFa1q9Vx3Yyxma1r9fVltinl1q7O401q4oKdIqAIHObWOONXS2X1NScxlCOuTGY1E3apr9yXR53miMuvSSlm9W7hB4mm6CEQQ9BsdZxQs3F//NoxDQh+1aWX9hAANcjZ5Lh+UvWo0S4i7U0PTW2Z9aUdLkrH7bNU1/8/qaNarabaVqOW++545/////mZZpmkn+P/r///hlji6uZ5a6L3tqSIuKrIA8w8VWtqShim1NP3wyviKVLy6XWZgLqn0Wsl2r/YAg/PGluwLdx+liUakVS/MBhMFxRVaisjMHLR79+WiMLSS2VFXTEu4b7RKpgmUzvmz/7G1rOWVu/0b9LLuVCwgsEHDOGyuQ5jUKaqt6/zfqcpo7FCpYpr/2flTeR6GylKwCVZWrR//NoxHciO7Js/MmE+ViyPNZ1TobmvqD7pu5XCNN/zExBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqBqTbjbskbk7lzFIHzNIrWrL0RhiJ4VE/X+aIR1xqpaxvpMGMTGpf5hQTgMalOHmFpcP/qhmYwolaWsFEmD509/hV5YkHQmZb/GHjvkgaB3kv/2tnnZFMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxIoVge55vmBGfqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","an":"//NoxAAUarIo/0MQAoBbkSFc/fhbu8DvoVd93+IXkbyEkJnf/U55z/9GnA/PoQkhP/1O8/oRpCf8/5zvoSpCNU5///U55z6EIygAYLn///iBwIROfEYfKAgNBCD/4IJ6GMwpm23S5uFQWp17140xwwoY4mlA8d9Y4tDJX6LQWEw00w+4kCnQ44pogYpm85rZZQeUwAhK3BYKHvVIHACEQIEDQhBAVgDPkUoSEAui9DkGuuPCYbZK8YMAQhucsrr1WPLopGmuTjLhAMHgAWIDwVOegeW27vGe//NoxHlKLBLKX5rRAkhi8shykwsJwu4WbX5D95+cngpmYfK9b+3U44l7/moYnoeZajWCgkhYPu9q9p5bsv+SOI8lP8gld+L4fcQQNdcx3I2xyvRye/LICfrkuxr4yvmd7l67L4f1yWY9z7z//3dSMRGexh9I3rrzL/TlLG6S1Nt/HX7p5Hc53HHP/z3bt/n3WH/+H/3DljfYzQPdJZHKn8r4xCBHftUncrMCWblWtK6bK3Tbt8wzx7lbq3rFhoMyEkl6gAnN1M5bOW7BKU5kbd1aWaYEI0pW//NoxBspWu7HH9h4AMC1pduBkUWm3vxZG+1rb2I8Dxp9fSHCvmSy1zIfu9V140Wuv4DvP/xBt/7zxf/iBv/4w+jf94u9f5hzva6vtgvXWvCe1/owL81rYzHZYtb0U7c9rm8ea1t0eS1+PAdRa5xEfzQoWYb57S27McsXFt2dM3+MS4tbH3XG/uGz4OsqdVuz1qUVFXei3SpiEwgEqaAAZQxKXVLseIYQzjHVaWDoIldF7C7yAYOPB0Lm3/uyomwbWd/t4GiuTcvqAD4aq/3BkJjedUMNh1T4//NoxEAu2rqe9svNHDMarZ+Vw+tr9duOdXs1P6W+W5hZfmQ7RYiFKKXuxaH0utMZCC/OO47Ab5+q3UNJhRH4ulVEYTKLChUODhOnEdSqh5Y2iLF/fuEtrXbGNtImQeKBiWwRBu6M6qiW7GzM1T6xzzL1NItYV4dC1662yakExW5ujJvGJGSB4xWtKxpy8Kk5SIiWxLdMFkylXHWNwqhm94ymmoXwICwj+HrNNVlY0vUxu0DoGgI6+X3GxBDbQN24w8IsmUCY2euu8N/mfz7PJba51AEb31YX//NoxE8qE+a6VspLcg5H10B+v4IDVf8RhGP/o1X87Jq/6RD88bKIdr3olroYCUNV8XWDN1XUIa219FVSoMApaRgR9RJ/VtZzaWH75dc0/NPUgdk1RNUfo61/rQqXc7H0VpxldTGkFcgJEzFABymADtrAuTiGDPh5XK9cesAtTnFVIQO7CT5qWJnwUZym09jLKQhkyWnjCbYGPCwGa66gXGmbHL+aDTuG+AyLTpkN2QK3p2ONfqRiOI+MtpJW/bd1RZauu4vBTVrsQnEjy/QOIs6n7EoZYj8x//NoxHE7zBaKTtMNqCkeMreJYUBpZs3BDb+xfFaGuHh9i5gcCqHQNR9LYhgsHIHRJcHgSTLGoRMHUlFU1PCuZJTFa+OB2ittEhMb+xea9LQSmMQxKdTWZOWPTLavRRM0VNnoWj71aJlftcZjxVXyVflMexL74qY6cX6idfaqpZifgvshPhvFS9+2XSogDDAADH/b0wwsxdUMA1OWn0DmhABZZE9Q2HFXClsvYQCAQYKgarPQEQj0kYdt2GYIaw7f5chlYZ+r+GC53VpeVH8f9xZ3sNpzs8ZN//NoxEwuMy6SJtJHqSOaTkYKyl0aduCEhJdDVdM777wFPU1apMzUZlvO+McrclL3rlr8sa+yk0S9U6gVUNQKIUQhCoyiJDAaJmoNuaahcLjGvy/vJFYJTYYy8vLtadbjEawv/hWfJrwTaaNNpxG4ZnYx/udx9+bs3+qBvKEopak5K2NbeSEBNLdDKyCQCaXIV+w66OjgWjNOLsRdv9jsKbON4NmJv4XkF4Kkugu3jQXLoL24gFx0uYICW4451UHCTJu/Y9f9U7FWqk1nxONxrZBJ1qd6+mfj//NoxF4his62VsPOr+y3MHS3PbzTa0alCpJuQ3193VdA31w9e3i+Wseu3hyeLb7fX7qXvspVQEKjrDwCgSl0r5SbsHVg0B+6afReFroRF3EOs4B6Rajb2QR8KZjzp+Kc0637EyvN5Egaz20rc4HDJHunQeL9Ba7saSAsa6jg1InNQlrR/T5LdE+b6p1RklQjKE7IPG9DOcc//dDXnDzR484JiJwVvEaqkqbQVQLtQLJlhela2YdHd4tOywWeyhVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVV//NoxKIiEnai/sPOlFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWKZEHM3fZPvvDP6AwJYY3FhFlRaCGTV4dbox5dV3AECtwgBlY04rjAoWrIAwqmpfMbUMKdJVY0pgpaUs6MhmrkkfZTt+bvasxbNCiWo/7f+3lbS+hlMnkpllqTQM9YGcwWc19N9304y0acDJxY/oUhMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxKQcAt6uXsFEsFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVSGM4t2bTWSOO5jnyNHnktyJSu7ElCG0vyiaMcC9aaB0QiDxkBxykfcU1R2rIMJyj0iwByqsYNUFRqRY0jnkqobUyNKEKq6dnvYWeCqxszyzX3B8KDxylM0iBRMNUYrAw5O0Yrz9T41xyj69AspDqVs02mDC8JpOtfrq36VMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxLAe8X6WfsvQ5FVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVCVpMqYv/f7feG8qv0Jk2sGmpOz70IDUzoo7V1NGQtCafAhYAL4IIDtYgsOtoxd+7EUg+UasSr6vUW3KKFNVCDTHHZelHMZ7u9lqhzqxrtuqsrfrYy5vuTflS6WlXl30d5vqgVcNhwcaxKLBJS1J9u1NT+6WLMeqwgSspD4SNpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxLMfqpKnHsMEzKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqrD+XS2W22Syyr3GVg0g36TAS1EMTMBamFTZ5qGka0VAIirHqGAtThkXFMrAdI2cqAgINyL8xlyHE5XOAjNWa+qnAYIHvkar+vrDMEuEuPqC5Op2ev/Vpe1LK4ZgaGrQ4oYVCvO1uV/rxMyofcu5VSS7gW0AExIoNVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxKwd6qapvsMGNlVVVVVVVVVVVVVVVVVVVVVVVVVVAL++OSSSTVNccoUCBmt0hdSgt8l31q8ZvKWq/r/w+qesY/4e1VSwwEx6hQEBAqJh+sLarzWrDTZkdBZWVjGcqS/oYzlaowDCxWNERVjKxuhlKhpf5WlQxyzGKUqPQxsrGloyOQPOUpfQ1H39HQyh0cY1TGURZlYCoYFRp1+CtglliypMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqphqpZarg5jlN4wTOMNSKtKjhEmE9CFBShLAk4X//NoxLcgi3ZxnsDKvoGmI0IaI8LqNIZY5BvkINRCk6pl9cN7AzzxYUGSWBeZ6xMK6X1wxqxnclaxNpRZh5kX///k07Ozs81JRZR8LSInCQIsw8yHZ2dtRIgwkUBiBZAekRONKLMPQzXZ2f7Us7O25NGlFlHxezTs7Pmf//5RI040osxMMEgIFFAYgWCBY4icaUWYeYT//2KYKCBgg5BYooYGCB1MQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxOcsq5zNlHmFeFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","ate":"//NoxAAQ8FIs90IQAkA62luXc/nACTuhCKACC4P1OKHIYwwUcHyhwMfqOAgXHAgUcHyhwMYIFNU58H1HAxkCjuc2KyjgxiAoc//8o7hj+cBBUhSZTR8mqjLQaFZrOrmGwo1jI2WtMWhnHoDOjgFBZsxulqXocsxMljwGqErw4hc8jKgJoISswcyOGDVmM7vmoEYJdGzMeBJtnhIbFa4pYXYuyBBAQGYIzhy6FjK8XTvvHclm55rECFpH9jA0EMgmWLT3Yt1Rulfx/JyHLH1HSBAQ8Iudx34Y//NoxIdLjA6uX5vIAmRCG5ZHrkOWaT8oYnGuSzlJSxhqSN5eN63wSQhNSzAccp1pu6yOxKX7ylmdJLOQ5KJY/imboP9GeufLX/l7KIdbWJ0coitmplKJbKIruHLEOY25Zh85n8sx7xv2SMQZimuuiMv28blv2/FF2w+1HD9zKzy/892m5h//FN9sY52P+xhz9c7rCA3fhMtp9x+/VpY3jUvYXOVKljkxdy5l/fs4W+Z4542kqrVVAo7yiTtZG/tishOTOARoF1UXkico8oj9C+jmR9TNatml//NoxCMkarLSV9hYArPtwfEBoh3QRQNASk1twUCBNjZ8MA+RkvlMvJptfMIt/QRh1+xhs75PrEo7UvNHe9A5ctrg62vZLubt7pbxG2nWubpS79j+P31xEbYt8zDevhv3Lri61EFZUKXm0P/pSQGtRS/aKbMVbMHFtzBExcAA4CgF/qrhGDDB1xaX5pqrVGIgFeDh7GH2OgIkMhuwggBQS2J43+c0yEGTCkEPQAnIghWrO37jttiiPNWKSWS+1zOnpoOd61Y7E4ecmHa8bh+JMOcaHrF593qk//NoxFw78w6FQNsN5PD1iajDxw47Vh+LDOHHRNTRbjEgsBEgSkYiK1aeUzehk6uWuu+oImmgIQlLKblHWdpCOypyrHKEvEJ7PFnNtGYbHoSQ8SEsliccKyaaqF44PB6IwlSZxFo6OIyYUR9uf3PBLWE0smPGEaBRWiEtYuUnpE85h62zY1bvm/KO122TeYCjDIoN49nNpc5hge1B7O2sbFXAAEgebNjZ67Ah0HwXGls4qua/IGtg7J43aOP8BdNLfi2xkvcmFJ8GosBXMTNfDpRPYvyxQYuL//NoxDcw+tqRhMvS/MBji1r8zvX2MyPdYzBb5H0aNt/Es9rCmfQsQlMrmtOsqlKksjzHycRriLDhOQvRrljIMX5ROKED0HyeyHR2I/5ztSrUyMcKZ82fGGo95lNDBbE9VtVPFc69n0SKjDB9QmPn22U09bNtOanbmslU3xW/j9VLHrW4EKhYNyQdDw2ZHFZBrEKQAIqTv5FDnq7G7JbGwUpbLbWUwrYQNgAtDdp6qgUlJrn/lbtiEcAoIDnJbR9EJ8zKca88DoPR6XFhKJTkzY1Jp1lH0TZz//NoxD4hsa7OX1lYAidx5+6TVF8e27rhzPmaqPbPUf/1NbWvq4Qa9sWbljRcitzS65POC+YCClGRQHjoAZa6E1CiUodXUn3FiiqNDeU6W2Yx5weoYHphSKW67bXYqEtKN220AxCkNILqL9IIUNYBA39VMQnFoUq4VFAwLmlEkySFw+pVQhYUWfZGgAHYUtynUuvvKzZFh94NYVPRKQrdhrF/aZy5qHJVYfZ6Zp8ZU2GUL5fJVF1WeO3Mv4/sy7cl5+VzU7Q/ru9T8E3O9u6jEZdpw5Q7EWda//NoxIJDJAa1v5jAAzc1ydjMIfqksTNFWbV/ndeGxLqWK9noDqRWk7WrwHGXWbJfoMs5rVWzNVZdfo57VyaouYz9WGarDVoU8/X3jKpimvXcu6g6P61d7rK7/77j7y4/elsumK96V0Ev5M0n8vWPr497X3hnVxor+q2M9Ur5/nds5bqWtfby3bxyvXs89cvd7nVsWuX/OVqcZy22sBJOYakr4khUGkTnejEwjjdpa8PmtUC1o3B6IVut9u1GTYlicHQYdj5eHAHKSUVKN0T8+aOcSm7LXJAz//NoxEAgWbqtv9hoAkGk1B5kYInDTRekgykU0DvrSbZK9lrqSWybqSPPDR6UawrFk7haNWcuLDCD3UkNaymsKjncXzdDVV+nk5/Hhrfy1YWnbv9G5G4gOhnxEIcRETgsTIhUXAye1NCSwfC2aURDqC0RAqKxZnHuyodxgvogqws6B4yqoiORRhv6GepSlyo02paurdQ60ScvNTNoYzCTx7iruv4ierO+dQJac8dxLSqEoFcVhJQGUaFQEKmVGgoSWlSdigykrLTIAYHgt5YaZMCzj5dItsdd//NoxIkdGgKxv0koAtph4OG/8Xhl4FHGSRz4M3Haiaii7UrUXxqSKfr06LaUAOGezy/KzDOFuT3bEVGDB0CLCrwUCpbvUk7S0VLQ3fyPgEb2borqLJIVpS7MRsW5RKsKOWWpmAw6CdcaLwIygbYTumjcZjMrf6A2YPrOfDs9nGJfUsl4GdpFuMwROhfJfMJHDVp6InBjqy/V3khiTfWJdNyt87za2pmvFC2jmpXohBABpip4hHHIn5LRVKWHm3l8ZgmFwA5Tpuq+8ajEois9hKM+x2LUj7Q5//NoxN9NZBY0NZjAABCRP9AidD0s3X+4lVlbWkuB4jJ3EQoqW9XZuO3IvhSUe6WJ3IjbvXZqjpKeWxyHJVE6OO8ltm3lnjTx+lgXrOWJF8A9iAdyAjiaa95HBFuHYs6jWGdwqprdtuzu8QzRv7vbbLEmCwZyGWqleu+iYk5YuWI0CiII5UyJ6moAagtKHRyBl0fRcXRQB1Rq1nJ4BlnnZmyW6rGueiUzBog1CDuUljJTsu1HJVda5MSJgcjLYsjTjQfXswv6WKxmQz0MvdOydqjgs7LWIPqb//NoxHRJ/A7Sf5jJAiFKqyITsxailtFPY23Ph51JTFoihPUwkrNoTqCVgEjLXOzU/KZ+5Qdzzr1ZG5bOKVE9YhECk0y1YWfV2/Dp3GB8zuSr7+eW948zfvs/LLtX//XxqrIl0Shj+T8O6wJqL/l/HxdT+Zd/u95ZVu0n1ccrH5b5z9Xaa5UrxjkAu1DqDhehQcuIr1HMt5AMXU7LbsnljsO5vOvUm8sZBqzZu28ed7+u40VNl+8I7qeuX69JS1L/U7ttbttbLI0CXoIXTRVFBFEq4/OmUbyV//NoxBciIhbWX8xIAqNBZhRYqkKgmwuQtwRE7bGJ2c1MUIUqQwj6hvq4ur5JNGnM23KMkChgpJ2VNZXIL6juSLNtf5smJ86fUVUA2XJyonFA3LVZRtRqbkp3KMpKuFCwUCVqtCGh5wbBsMDjWpVcSh3BoSnHyS1/5IqVSAQEhbLe25rGGoSSDAd1pwUjgf05yRCM8Yrl3eliXMpjo5UxYaWYaxDYTMk4xUIQhoT3R5tkorkGoMctYOm2alLNG0HRh1cNatwetTjK+JRLjynJNIskWEYFolNk//NoxFklA7aeXmIHNe5tBWYDRjGFGQEbR8gVNUb/1/isxvGpIGdWq/6//5Q63KakRRkFH+zQC2W8jXilt8PVKTNqGAjyG4+KZTjaTrKhbCgrfFYY794zzNy9Gcpn7LWqSa6vgEGdDdLnUYWRKgt2rNvKc95yjjn3f+xSWEQ6Ubej0djK5ykNR5W6IuoqiFeQ4I7vWMGsUrMjlrL/06ZWdRdR5WJFjMhhIWf+qLihgkHaTsJiVREXU9AkA0Cqep61Gv8XTEFNRTQuMFVVVVVVVVVVVVVVVVVV//NoxJAewp6OXnmK0FVVVQwHhyRhJjtbC6p5ACxKZjBUYJhk8qZaaIg1MKlGjR4nAMAYCkRChixrkXmULmUU00LE7YtYfA11mrXKYWzw0AsEVjBGqV1Nk5dhptNbXDCz0s3/xet01HMSg2RWpHOKw0XCt3Gvx3xcfX2MOJNVaKuvmma//vmvaO67okhDiQEJS0GnhoDDhKdKtuvSWHjX755e5KpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxMgkywJg9HpQXKqqqqqqqqqqQ5rtt2WS2YKc1nq7g6V41teUOFSho0SC4Qh0PWmi/pvnWLnaaWLri1/qxUQjxJkt8qtMcSj/uVFW6sa1bAQcTQMgEeEnLlEGAk1JGlJokikiMJGotrb/lSzvGz6eaZ23P6l87bn7ZTmLAIoOR0jC875RQ4jGzlO/rSLblVs+nyn2W2TpmsYUxXHJK4o/Te5MQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxMMjs55ZnkCNi6qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","H":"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"},
 at:guidedUnits.get(19).wordAudio.at,in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,up:guidedUnits.get(19).wordAudio.up,
 has:guidedUnits.get(20).wordAudio.has,eggs:guidedUnits.get(21).wordAudio.eggs}

// Keep the legacy vocabulary IDs while replacing the robbery prompt in play.
const pilot24=pilots.get(24),extra24=[{en:'rest',raw:'Rest',cn:'休息'},{en:'race',raw:'Race',cn:'比赛'}]
lessons[23].bonus=lessons[23].bonus.filter(w=>w.en!=='rob').concat(extra24)
pilot24.basic=pilot24.basic.filter(w=>w.en!=='rob').concat(extra24)
for(const w of [...lessons[23].bonus,...pilot24.basic])if(w.en==='rush')w.cn='赶忙'
for(const w of extra24){
 const entry24=catalogue.find(x=>x.en===w.en)
 if(entry24&&!entry24.levels.includes(24)){entry24.levels.push(24);entry24.levels.sort((a,b)=>a-b);entry24.j=entry24.levels[0]}
}
const retired24=catalogue.find(w=>w.en==='rob')
retired24.levels=retired24.levels.filter(j=>j!==24)
retired24.j=retired24.levels[0]
catalogue.sort((a,b)=>a.j-b.j)
installGuided(24,{
 goal:'上关学了 hat 和 hug。这次只换开头，hat 变成 rat，hug 变成 rug。再听 red、rip、rot，找出相同的开头音。',
 soundWords:['hat','rat','hug','rug'],
 question:'哪个词一开口就在发 /r/？',
 pairs:[['bed','床'],['hat','帽子'],['sun','太阳'],['sip','抿一口'],['bag','包'],['ham','火腿'],['hot','热的'],['bib','围嘴']],
 pairHints:['bed 双唇先合拢，red 嘴唇稍向前，舌头往后收。','hat 轻轻呼气，rat 的开头能感觉到喉咙振动。','sun 有嘶嘶声，run 从 /r/ 滑到短 u。','听开头，把 sip 的 /s/ 换成 /r/ 就是 rip。','bag 要先闭唇，rag 开头嘴唇不碰。','ham 和 ram 结尾相同，ram 开头舌头往后收。','hot 轻轻哈气，rot 从 /r/ 滑进短 o。','bib 两头都闭唇，rib 只在结尾闭唇。'],
 heart:['are','red','run'],
 title:'<ruby>毫彘<rt>háo zhì</rt></ruby>',
 lore:'<b><ruby>毫彘<rt>háo zhì</rt></ruby> · 竹山</b><small>《山海经·西山经》</small><span>从上关的英山往西走，就到竹山了。山里有一种像小猪的动物，身上的白毛粗得像古人固定头发的<ruby>簪<rt>zān</rt></ruby>子，毛尖却是黑的。</span><span>“其状如<ruby>豚<rt>tún</rt></ruby>而白毛，大如<ruby>笄<rt>jī</rt></ruby>而黑端，名曰<ruby>毫彘<rt>háo zhì</rt></ruby>。”</span>',
 lines:[
 ['My hat is red.','我的帽子是红色的。'],['The rat hid in a box.','老鼠躲进了箱子。'],['I run with my dog.','我和我的狗一起跑。'],['Rip the paper in half.','把纸撕成两半。'],['Wipe the table with a rag.','用抹布擦桌子。'],['The ram has two horns.','公羊有两只角。'],['Apples can rot.','苹果会腐烂。'],['A rib is a bone.','肋骨是一种骨头。'],['Where are my red socks?','我的红袜子在哪里？']
 ],
 rows:[
 ['rug','The rat is on the rug.','老鼠在地毯上。'],
 ['rain','We run in the rain.','我们在雨中奔跑。'],
 ['rock','The ram stands on a rock.','公羊站在一块石头上。'],
 ['race','The race starts at the red flag.','比赛从红旗处开始。'],
 ['rest','We run and then we rest.','我们先跑步，然后休息。'],
 ['rush','We are late, so we rush to the bus.','我们迟到了，赶忙跑向公交车。'],
 ['rock','The rat hides behind a rock.','老鼠躲在一块石头后面。'],
 ['rest','Let us rest under the red umbrella.','我们在红伞下休息吧。'],
 ['race','Are you ready for the race?','你准备好参加比赛了吗？'],
 ['rug','My red socks are on the rug.','我的红袜子在地毯上。'],
 ['rush','We are ready, so we do not need to rush.','我们都准备好了，不用赶时间。'],
 ['rain','My red hat keeps off the rain.','我的红帽子能挡雨。'],
 ['rain','The ram is out in the rain.','公羊在外面淋雨。'],
 ['rush','Do not rush past the red light.','别闯红灯。'],
 ['rug','Can you roll up the red rug?','你能把红地毯卷起来吗？'],
 ['rest','The ram stops to rest.','公羊停下来休息。'],
 ['rock','Run to the big rock.','跑到那块大石头旁。'],
 ['race','Can you run the whole race?','你能跑完全程吗？'],
 ['race','The dogs are in a race.','小狗们在参加比赛。'],
 ['rock','I found a red rock.','我找到了一块红色的石头。'],
 ['rain','The dogs are wet from the rain.','小狗们被雨淋湿了。'],
 ['rush','The kids are in a rush to get home.','孩子们急着回家。'],
 ['rest','Do you need a rest after the run?','跑完步你需要休息一下吗？'],
 ['rug','Put the red shoes by the rug.','把红鞋放在地毯旁边。']
 ],
 scenes:{are:['Are you ready for the race?'],red:['My red socks are on the rug.'],rat:['The rat hides behind a rock.'],ram:['The ram stops to rest.'],run:['We run in the rain.']},
 extra:[]
})
function picture24(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const run=icon('🏃',86,127,77)
 const rest=icon('💤',223,53,40)
 if(key==='rain')return [65,160,255].map(x=>icon('🌧️',x,69,65)).join('')+(has('dogs')?icon('🐕',102,140,70)+icon('🐕',210,140,70):has('hat')?'<path d="M91 120L125 82H183L217 120H252V132H62V120Z" fill="#be3038"/>':icon(has('ram')?'🐏':'🏃',161,139,71))
 if(key==='rush')return has('light')?'<rect x="135" y="7" width="50" height="139" rx="13" fill="#253a50"/><circle cx="160" cy="33" r="19" fill="red"/><circle cx="160" cy="77" r="19" fill="#735e35"/><circle cx="160" cy="121" r="19" fill="#245348"/>':has('ready')?icon('🎒',111,120,86)+icon('✅',215,104,69):run+icon(has('home')?'🏠':'🚌',231,129,88)+icon('⏰',158,53,46)
 if(key==='rock')return (has('rat')?icon('🐀',126,88,66):has('run')?run:'')+'<path d="M118 132L134 88L170 67L218 71L247 98L255 132Z" fill="'+(has('red')?'#cf4437':'#768498')+'" stroke="#49392f" stroke-width="4"/><path d="M138 91L182 78L202 89L166 104Z" fill="white" opacity=".4"/>'+(has('ram')?icon('🐏',185,73,67):'')
 if(key==='rest')return (has('umbrella')?'<path d="M161 48V128M52 52Q157 -44 270 52Z" fill="#e43838" stroke="#763629" stroke-width="5"/>':has('run')?run:'')+icon(has('ram')?'🐏':'😌',177,135,73)+rest
 if(key==='race')return '<path d="M0 146L320 117M0 102L320 73" stroke="white" stroke-width="4"/>'+icon(has('dogs')?'🐕':'🏃',81,111,70)+icon(has('dogs')?'🐕':'🏃',166,137,72)+icon(has('red')?'🚩':'🏁',263,95,73)
 const rug='<rect x="40" y="69" width="240" height="68" rx="8" fill="'+(has('socks')?'#198783':'#c33641')+'" stroke="#fff1cc" stroke-width="7"/><path d="M55 82H264V124H55Z" stroke="#ffc971" stroke-width="4" fill="none"/>'
 return rug+(has('roll')?'<rect x="44" y="53" width="50" height="87" rx="15" fill="#a32532"/><ellipse cx="69" cy="128" rx="24" ry="13" fill="#ffd690" stroke="#8f2933" stroke-width="6"/>':has('shoes')?icon('👠',112,64,55)+icon('👠',185,64,55):has('socks')?'<path d="M133 44v48l-18 15M198 44v48l-18 15" stroke="#ff443b" stroke-width="27" stroke-linecap="round" fill="none"/>':icon('🐀',159,114,72))
}
guidedUnits.get(24).wordAudio={...{"rat":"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BAEcS4ZdKLFPT26Sk5+uS+ntw5DkC6o41Twl+WLvm/T+IoLgVA3OBRAGMkKBQwWLucW4MYIEhJiwplThtMR/FQlNjE5D8bty//NoxP9SvBZpvY/QAMpLFPb/P+0lJhbzzYPk09uDEEV3LgNFRNBMRkj2Q6uxyMGWUV4xBYDHz6ZjWBGTIdAMgMmVMyDAIkzK0SmmjmnFQm+JKnVKWzQ+Kw1yy22zW2XgerEWISfS8lmMRrjjI3HZI+QLJQYUkR+2RXu9+TWIHc3DcOKr4sWakB+tU8+bzzZ97wnjHnwX0erPS8CDH2xqNnxTOvutb/0p9ZYZovewkMiqBWkvQ8gQHw5DBEDLen6QHn1iJ/8Zr/7Zvv4xvPtWHr+XXxesd9u8//NoxH8xpAbCXcl4Ayw9hVhKm+v/r51b/dLbgvZm5mkhWhK6eC9VsJmfQp8SSwrTZzNPeeFfOZXr2mc2jOWaWjWlYounzCyK9ZYnV8y0h6r9V14xJd7/XhXf6NQA5dDqtNl7MSQ9VKLo+sybhQKRQII7HtjvNdmsLB66ak5k6vZ63aw3ZreZSZdnIN//lx+UqRoXTDMWsamMb65s0O65tUP2sNkLDATk5hRUtDZfNzfX+j/m0Mqh2xn1+1Csb0QVLMJPa/REfmcSDzwFHsPGjeuy5jCWBFpW//NoxIMh22aqfGDLiV3/w79qTEFNRTQuMKqqqqqqqmnahJq01a2WErjJzRKarl0DzK3l0sxVae/cesfCllXNHqS8goTM5Rxqjq3zLSjn/847EiR4SUlOz3++qmNef5n+t/7z6qrxqErAMbLbW+n1mV6GUraGVit5n/WpWhWqWUM5Uf1LdXR/hmAhRWcKJQuX+kuhitNmeZy5cMJcJXAqJavCR6pMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgGB//NoxLkhE66GXmGE/JutjSgChNJBmeK4vxNDRdrtmYIL0vT623cq0y1DBDDT+matJUNi4gysBg46f/mTKwUEDDodhkwULKEFjGXssssBhf81DBQYJ0eWW7pZQT2KwME5G1hl//kZMFDAnQyYBDBQaWVnZ3jc/9S8WpIiSEgQEfF5s1Ls//k40sp4uNn///Zo0uLzcoFEGX5ONKPQRTBNNCwTTTVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxM0mG84NlmDNW1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","rip":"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","rib":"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","are":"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8C1fcJvcGGrrhc16SGWY3zOX+1stUPyao7Lf7kmxo+GWITJ0MPGEv0AnwHFoK59ef/96VnOs0PGDa3//+HT6yqQxmGcD2aXtB3VQrOPAg+3R1d8wmrRi9FKsUexMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUCgMAKNtzV2TYjtQT+//NoxMQkAvq6PsJHMqFJ+ogiOArDq5SUKBrHj7uqog5F95/ey9rz1sBJQmXC+FdKq86UqzHvInnPXkQ5/H7Cy6Y35IgE49ULb1bLvXXTkrWOGczTRw7E/mviFso44iKsl+pOIjkuHm0e5lIivS269nWIzEcLFR5Gv2sirSYezuMKYsQF1aMVCpjwJsj+Ar92QU7ubff8e++2/98T36usX0xd9qFMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxNgo8tqJ/svK9VVVVVVVVVVVVVVVQhcZ9xSySSitTek3CbRF5TBW5ZTfWrsw6J2MTKSEP1vYOVSKWUI+tMNZjmUh9mfCZNflTEmutYdMXYHMAiKCYQ6EaN3iiiRDATaH+2K1kpJG88j7pyqORZ/8v8/OteXuE9RJKczNeeRXQcTBKq3QIKRvgNyCyg6bWMYHYxI7g1Dc6YMZLDNNDaK2LSpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxMAi2tamPsMGnqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqISlUljctttvrVdCFD+R8BXUfXVMJmhyNvhRuwunyliIII5zSgFgXPbMxIqKqpJqrsLHX7Socm86qqqtQSKipJsCzTeomrTZf/KUv283Q1S//UBYz+UqGMahS8uGLQ1FEig+CpEiVUDX6h4abW6JQVOh2eWCtTy3klKpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAcbVu2+4ChrJiDFC//NoxK4eYqqeXnoE9sIyaOJAJ5qWjlqGCBukcVqtQobDcEMDbD9++uVszBA3Rc0acaaUWU5xZRZZl5uURFChaC0TjSiy4vP///82adij43Kk400q41vn//807NcaikRFAYGYfF5s0zt////mzRpxZZiakkSQkUKAyCakiJxZZTs7OUWW1xubLIv///RUX/o7GKYRGDRpBcVFhESEQkEgmIC7LBNMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxNcovAWofmGLXVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","R":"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"},
 at:guidedUnits.get(19).wordAudio.at,in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,up:guidedUnits.get(19).wordAudio.up,
 has:guidedUnits.get(20).wordAudio.has,hat:guidedUnits.get(23).wordAudio.hat}

const gloss25={trap:'捕捉动物的笼子',from:'从、来自',grab:'抓住、拿起',drop:'使掉落、掉落'}
for(const w of [...lessons[24].study,...lessons[24].bonus,...pilots.get(25).basic,...catalogue.filter(x=>x.j===25)])if(gloss25[w.en])w.cn=gloss25[w.en]
installGuided(25,{
 goal:'上关的 rip 是“撕”，前面添上 /t/ 就是 trip“旅行”。再试试 fog → frog、cab → crab。听一听，哪两个词是在中间加了 /r/？',
 soundWords:['rip','trip','fog','frog','cab','crab'],
 question:'找找 /r/ 在哪里。它前面还有别的辅音吗？',
 pairs:[['sip','抿一口'],['sun','太阳'],['fog','雾'],['cab','出租车'],['gum','口香糖'],['rip','撕'],['hat','帽子'],['crab','螃蟹'],['green','绿色'],['crop','庄稼']],
 pairHints:['sip 换掉开头的 /s/，读 rip。','run 一开始舌头就往后收，没有 /s/ 的嘶嘶声。','fog 的 /f/ 后面插入 /r/，雾就变成了青蛙。','cab 的 /k/ 后接 /r/，一口气读 crab。','gum 只有一个开头音。drum 先发 /d/，再马上接 /r/。','rip 前面多一个 /t/，读 trip，仍然只有一拍。','复习上关的 hat 和 rat。rat 开头只有 /r/。','crab 和 grab 都有 /r/。比较前面的 /k/ 和 /ɡ/，后者喉咙会振动。','grin 和 green 都从 /ɡ/ 滑向 /r/，grin 的 i 短，green 的 ee 长。','drop 和 crop 都有 /r/，听清它前面是 /d/ 还是 /k/。'],
 heart:['write','white','ride'],
 title:'<ruby>嚻<rt>xiāo</rt></ruby>',
 lore:'<b><ruby>嚻<rt>xiāo</rt></ruby> · <ruby>羭<rt>yú</rt></ruby>次之山</b><small>《山海经·西山经》</small><span>山上住着一种像猴子的动物。它的两条胳膊特别长，最拿手的本领是把东西扔出去。你能学它做个投球的动作吗？</span><span>“其状如<ruby>禺<rt>yú</rt></ruby>而长臂，善投，其名曰<ruby>嚻<rt>xiāo</rt></ruby>。”</span>',
 lines:[
 ['Rip the paper in half.','把纸撕成两半。'],['Run to the red flag.','跑到红旗那儿。'],['The frog is on a rock.','青蛙在石头上。'],['A crab digs in the sand.','一只螃蟹在沙里挖洞。'],['I can play the drum.','我会打鼓。'],['We are going on a trip.','我们要去旅行了。'],['The rat hid in a box.','老鼠躲进了箱子。'],['Grab your hat.','拿上你的帽子。'],['I grin when I win.','我赢的时候会咧嘴笑。'],['Do not drop the cup.','别把杯子弄掉了。'],['Write your name here.','在这里写上你的名字。']
 ],
 rows:[
 ['grass','The frog is in the grass.','青蛙在草丛里。'],
 ['brush','Grab a brush.','拿一把刷子。'],
 ['trap','The crab is in the trap.','螃蟹在笼子里。'],
 ['print','Print a picture of a frog.','打印一张青蛙的图片。'],
 ['from','Run from the tree to the flag.','从树旁跑到旗子那儿。'],
 ['crop','We saw a corn crop on our trip.','我们旅行时看到了一片玉米。'],
 ['from','Where is the crab from?','这只螃蟹来自哪里？'],
 ['grass','Can you run on the grass?','你能在草地上跑吗？'],
 ['print','Can you print a map for our trip?','你能为这次旅行打印一张地图吗？'],
 ['trap','The rat ran past the trap.','老鼠跑过了捕鼠笼。'],
 ['crop','A rat can damage a crop.','老鼠会损坏庄稼。'],
 ['brush','Do not drop the brush.','别把刷子弄掉了。'],
 ['crop','A frog can help protect a crop from bugs.','青蛙能帮忙保护庄稼不受虫害。'],
 ['trap','Where is the crab trap?','捕蟹笼在哪里？'],
 ['brush','The brush is by the drum.','刷子在鼓旁边。'],
 ['grass','My drum is on the grass.','我的鼓放在草地上。'],
 ['print','Let us print a photo of the crab.','我们把螃蟹的照片打印出来吧。'],
 ['from','I got a drum from Dad.','爸爸送了我一面鼓。'],
 ['trap','A frog jumped out of the trap.','一只青蛙跳出了笼子。'],
 ['from','This photo is from our trip.','这张照片是我们旅行时拍的。'],
 ['crop','The rat hid in the corn crop.','老鼠躲进了玉米地里。'],
 ['brush','Grab the red brush.','拿那把红刷子。'],
 ['grass','The rat ran into the grass.','老鼠跑进了草丛里。'],
 ['print','Print a picture of a drum.','打印一张鼓的图片。']
 ],
 scenes:{frog:['The frog is in the grass.'],crab:['Where is the crab from?'],trip:['This photo is from our trip.'],rat:['The rat ran into the grass.'],run:['Run from the tree to the flag.'],grab:['Grab the red brush.'],drum:['I got a drum from Dad.'],drop:['Do not drop the brush.'],write:['Write your name here.']},
 extra:[]
})
function picture25(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const animal=has('frog')?'🐸':has('crab')?'🦀':has('rat')?'🐀':has('drum')?'🥁':has('map')?'🗺️':'🏃'
 if(key==='grass'||key==='crop'){
  const crop=key==='crop'
  const plants=y=>[34,94,154,214,274].map(x=>icon(crop?'🌽':'🌱',x,y,crop?59:45)).join('')
  return plants(90)+icon(has('trip')?'🚌':animal,159,114,76)+plants(151)+(has('bugs')?icon('🐛',233,60,37):'')
 }
 if(key==='print')return icon('🖨️',85,114,80)+'<rect x="165" y="15" width="111" height="124" rx="7" fill="white" stroke="#3c718f" stroke-width="4"/>'+icon(animal,220,103,68)
 if(key==='trap'){
  const cage='<g stroke="#435363" stroke-width="4" fill="none"><rect x="117" y="64" width="114" height="72" rx="8"/><path d="M120 85H230M120 112H230M144 64V136M173 64V136M202 64V136"/></g>'
  return (has('where')?icon('❓',264,78,55):'')+icon(animal,has('rat')?66:172,has('frog')?59:124,has('frog')?49:64)+cage
 }
 if(key==='brush')return (has('drum')?icon('🥁',230,128,77):has('drop')?icon('⚠️',235,99,49):icon('🖐️',92,125,62))+'<g transform="translate(156 76) rotate(32)"><rect x="-9" y="0" width="18" height="78" rx="9" fill="'+(has('red')?'#d82c30':'#226f90')+'"/><path d="M-28 5V-56H28V5Z" fill="'+(has('red')?'#ed3e39':'#ffbd49')+'"/><path d="M-28 -9H28V11H-28Z" fill="#96aabc"/></g>'
 if(has('tree'))return icon('🌳',64,121,84)+icon('🏃',156,122,64)+icon('🚩',253,115,70)
 if(has('trip'))return icon('📷',71,114,73)+icon('🏞️',212,125,98)
 return icon(has('dad')?'👨':'🌊',78,117,73)+icon('➡️',157,96,37)+icon(animal,240,120,72)
}
guidedUnits.get(25).wordAudio={...{"fog":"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","trip":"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","crab":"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","print":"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UQiLrtfLUJzoyO0XreNiC0p+fn8zeYt63FHI/MLsJWHRaCJOdMB0HyLkI+MECHqKg8oCsWyfp0nElq2ErDa0BXXuslbrOX2RlgtobYKd2GOl1y/adEOuPPrgL9KDLuIQYW5DBCq6na7FhGmTTWGmF82CsOjbM2AseULlluWxecguB3fl650x2Ds0VvUvUwbD//NoxJxQxBLGf5jAAgK6j5zj5qWMqUy1ev760h8FI32IRSFMoZI49NYlbA1L52LySMQxIYTG4q7zmLEVBuK/TQFlf1X3aceAH4L4O4/Fun67cafhXkP0kgcZ0WjzVPF3si8GuOieJEAgm9WpuW2M8eYzdXLG3t/fic+y+1SSzCxJobl793Zfypg8jtz8Zb6ni2LO5RNwTNy6Fw27jkRilbrNS6MzUt7Sf9+5LJNLpBDf3t/fZHhykusjIAMiFXTmQPJEDcmE0HtdAjUVjC5ZpZVuCzBVe2is//NoxCQp8/6u+clIALYKoshl1/cIVCeT2l88FJ6u7xTc/5sM957zM////rv2cPu+eJQlFO3I4StZ/uv9//9//Jdb+/+pqJphImVCzDQqKhQZAYiFipATfPK8nGSFCQldUXLPWlOMUxS7ZsJmUCcXHjRE1smlN3PcIw1Dbqa8aTr5KNR92s1myuW5NVTahaoCpXd4Zd7/Y4oCmFCU+TCWDhOqhFRDHPahMhARGdCUxiSzZdGyKYAOYjKrUOQ1JMufGm+fV5PbWqqrXOCpzvDeu1U1X1Zofs3V//NoxEchQy6u/kmG2IzGFAV2wuoYV9ElhRPFNc/Uv/YNP2P41dV/21I1Uuf9+N7NnszKq//w1QCPOPFhKt2IlqK/OgqVLAVR6CoaB4GbdJ7AJS8JMDJ0KRbvRHRKWYHRBkhKJoBCQUbJE8AouCkQVQMixJIkkWqq3lgFAkDJPIKi1dtauDLIkUNNMS7US381RyWvP9a+Vst5yvMmkUpw0j3//+///98eWrfPmZ9V6rtv0jeHJVSWAyqeexJ8mW3Kr/e1VszJaL4SSqkoQ38r7qKsOi/4T38j//NoxI0loxpllHsMCaIVldx4orCy8FVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ7/ljlt8G8YaED46TBIhURuihJBUKiyDQqKGqxVvFxUuZgIWFouRd8YLmeKmfQBRUkaCoqKGnrFW4sLhkZ1CxLQKmVipkJN0Cot1kTIsLEQkh/9jheZGCwq7F1MQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxI8WsB4Y/npCAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","drum":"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","grass":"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"},
 in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,map:guidedUnits.get(22).wordAudio.map,hat:guidedUnits.get(23).wordAudio.hat,
 rip:guidedUnits.get(24).wordAudio.rip,rat:guidedUnits.get(24).wordAudio.rat,are:guidedUnits.get(24).wordAudio.are}

for(const w of [...lessons[26].bonus,...pilots.get(27).basic])if(['hall','ball'].includes(w.en))w.raw=w.en[0]+'ALL'
const extra27=[{en:'tall',raw:'tALL',cn:'高的'},{en:'yell',raw:'yeLL',cn:'大喊'}]
lessons[26].bonus=lessons[26].bonus.filter(w=>w.en!=='pill').concat(extra27)
pilots.get(27).basic.push(...extra27)
const yell27=catalogue.find(w=>w.en==='yell')
if(!yell27.levels.includes(27)){yell27.levels.unshift(27);yell27.j=27;catalogue.sort((a,b)=>a.j-b.j)}
installGuided(27,{
 goal:'从 leg 到 bell，听 /l/ 从开头移到结尾。再比较 pal 和 salt，听 a 的变化。最后读 ball 和 walk，哪个词里的 l 没有发声？',
 soundWords:['leg','bell','pal','salt','ball','walk'],
 question:'听词尾，哪个词有 /l/？后面还跟着别的音吗？',
 pairs:[['bed','床'],['fit','合身'],['pat','轻拍'],['sat','坐下了'],['miss','想念'],['hip','胯部'],['ten','十'],['gap','缝隙'],['bet','打赌'],['met','见过']],
 pairHints:['bed 末尾是 /d/。读 bell 时舌尖轻抵上牙后，保持 /l/ 一小会儿。','fit 的 /t/ 很短，fill 用 /l/ 收尾，两个 l 只发一次音。','把 pat 最后的 /t/ 换成 /l/，就读成 pal。','sat 的 a 是 /æ/，salt 里听到 /ɔ/，再连读 /l/ 和 /t/。','miss 结尾像漏气，milk 先抬舌尖，再用舌头后部发 /k/。','hip 的元音是短 i。help 先读短 e，舌尖抬起发 /l/，再闭唇收尾。','ten 的 /n/ 从鼻子出气，tell 的 /l/ 让气从舌头两边出去。','gap 最后要合唇，gal 用 /l/ 收住，嘴唇不合拢。','bet 和 felt 都用 /t/ 收尾，felt 先发 /f/，短 e 后还多了 /l/。','在 met 的 /ɛ/ 和 /t/ 之间加 /l/，就变成 melt。'],
 heart:['walk','wall','work'],
 title:'<ruby>葱聋<rt>cōng lóng</rt></ruby>',
 lore:'<b><ruby>葱聋<rt>cōng lóng</rt></ruby> · 符<ruby>禺<rt>yú</rt></ruby>之山</b><small>《山海经·西山经》</small><span>符<ruby>禺<rt>yú</rt></ruby>山上有许多像羊的动物。想认出它们，就看脖子上那一圈红色的长毛，古人把这样的毛叫作“<ruby>鬣<rt>liè</rt></ruby>”。</span><span>“其兽多<ruby>葱聋<rt>cōng lóng</rt></ruby>，其状如羊而赤<ruby>鬛<rt>liè</rt></ruby>。”</span>',
 lines:[
 ['Ring the bell.','摇一摇铃。'],['Fill the cup with milk.','把杯子装满牛奶。'],['Sam is my pal.','山姆是我的伙伴。'],['Pass the salt, please.','请把盐递给我。'],['I like cold milk.','我喜欢喝冷牛奶。'],['Can you help me?','你能帮帮我吗？'],['Tell me a story.','给我讲个故事吧。'],['That gal is my sister.','那个女孩是我的姐姐。'],['I felt the wind.','我感受到了风。'],['Ice can melt.','冰会融化。'],['Let us walk to school.','我们走路去学校吧。']
 ],
 rows:[
 ['silk','I felt the soft silk.','我摸了摸柔软的丝绸。'],
 ['hall','The bell rings in the hall.','大厅里响起了铃声。'],
 ['ball','My pal has a red ball.','我的伙伴有一个红球。'],
 ['well','We walk to the well.','我们走到水井旁。'],
 ['yell','My pal can yell for help.','我的伙伴会大声呼救。'],
 ['tall','Fill the tall glass with milk.','把高玻璃杯装满牛奶。'],
 ['well','My pal draws a well.','我的伙伴画了一口井。'],
 ['tall','My pal is tall.','我的伙伴个子很高。'],
 ['hall','Please walk in the hall.','请在大厅里慢走。'],
 ['silk','My pal has a silk scarf.','我的伙伴有一条丝巾。'],
 ['yell','Do not yell when the bell rings.','铃响时不要大喊。'],
 ['ball','Can you help me find my ball?','你能帮我找找我的球吗？'],
 ['ball','I roll the ball to my pal.','我把球滚给我的伙伴。'],
 ['yell','We yell for our pal at the race.','我们在比赛时大声为伙伴加油。'],
 ['tall','Can you help me reach the tall shelf?','你能帮我够到高架子吗？'],
 ['well','The bell is near the well.','铃在井旁边。'],
 ['silk','Help me fold the silk.','帮我把丝绸叠好。'],
 ['hall','Tell me where the hall is.','告诉我大厅在哪里。'],
 ['tall','We walk past a tall tree.','我们从一棵高树旁走过。'],
 ['ball','The gal kicks the ball.','那个女孩踢球。'],
 ['silk','I felt the silk ribbon.','我摸了摸丝带。'],
 ['hall','My pal is in the hall.','我的伙伴在大厅里。'],
 ['well','We walk past an old well.','我们从一口老井旁走过。'],
 ['yell','I can hear my pal yell.','我能听见伙伴在大喊。']
 ],
 scenes:{pill:['The pill is in a bottle.'],bell:['The bell rings in the hall.'],pal:['My pal is tall.'],fill:['Fill the tall glass with milk.'],milk:['Fill the tall glass with milk.'],help:['Help me fold the silk.'],gal:['The gal kicks the ball.'],felt:['I felt the soft silk.'],tell:['Tell me where the hall is.'],walk:['We walk to the well.']},
 extra:[['The pill is in a bottle.','药丸在瓶子里。']]
})
function picture27(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const pal=icon('🧒',61,111,63)
 const bell=icon('🔔',162,73,63)
 if(key==='silk')return (has('pal')?pal:icon('🖐️',73,98,53))+(has('ribbon')?icon('🎀',204,120,94):has('scarf')?icon('🧣',192,133,108):'<g fill="#bc86eb" stroke="#7751a7" stroke-width="4"><path d="M110 39Q178 10 242 42L267 114Q194 91 126 125Z"/><path d="M110 39Q192 61 200 90L126 125Z" fill="#ecd6ff"/><path d="M186 31Q207 41 228 98" stroke="#fff" fill="none"/></g>')
 if(key==='well')return (has('draws')?icon('✏️',68,120,64):has('bell')?icon('🔔',57,95,56):icon('🚶',57,130,67))+'<g stroke="#614029" stroke-width="5"><path d="M130 112V48H247V112M102 49L187 7L275 49Z" fill="#dd6944"/><path d="M188 50V101"/><path d="M119 95V132Q185 154 258 132V95Z" fill="#bf996a"/><ellipse cx="188" cy="95" rx="70" ry="14" fill="#56c5da"/><path d="M170 65H205L200 91H175Z" fill="#dfad53"/></g>'
 if(key==='hall')return '<path d="M0 0H320L232 42H88Z" fill="#d2b288"/><path d="M0 155L88 104V42L0 0M320 155L232 104V42L320 0" fill="#fbd9ad"/><path d="M0 155L88 104H232L320 155" fill="#b48163"/><path d="M16 9V144M62 32V120M258 32V120M304 9V144" stroke="#fff6de" stroke-width="17"/>'+(has('bell')?bell:icon(has('walk')?'🚶':has('where')?'❓':'🧒',160,120,68))
 if(key==='ball')return (has('find')?icon('🔍',88,107,75):has('kicks')?icon('🏃‍♀️',84,126,78):pal)+(has('roll')?'<path d="M245 89H166L188 75M166 89L188 103" stroke="#2274ae" stroke-width="6" fill="none"/>':'')+(has('red')?'<circle cx="201" cy="91" r="43" fill="#ec3f40"/><circle cx="187" cy="72" r="11" fill="#ff9995"/>':icon('⚽',has('roll')?119:207,137,67))
 if(key==='yell')return icon('🗣️',100,120,87)+icon(has('race')?'🏁':has('help')?'🆘':has('bell')?'🔔':'👂',234,119,73)+'<path d="M157 60l23 -15M162 75h26M157 90l23 15" stroke="#df692a" stroke-width="6" stroke-linecap="round"/>'+(has('not')?'<circle cx="101" cy="84" r="55" stroke="#c33" fill="none" stroke-width="7"/><path d="M61 44L141 124" stroke="#c33" stroke-width="7"/>':'')
 if(has('glass'))return icon('🥛',164,137,126)
 return icon('🧒',69,134,48)+(has('tree')?icon('🌳',200,132,126):has('shelf')?'<path d="M139 135V22H256V135M139 61H256M139 99H256" fill="#f4d197" stroke="#875334" stroke-width="8"/>'+icon('📚',193,57,36):icon('🧍',185,139,123))+'<path d="M284 23V134M274 33L284 20L294 33M274 123L284 136L294 123" fill="none" stroke="#166683" stroke-width="5"/>'
}
guidedUnits.get(27).wordAudio={...{"silk":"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","yell":"//NoxAAmDBWMNVgwACi1W0YjEsoWBoSy5al68DGMt+/yXiDjBJly4vj395///EZ3vf///d2xO2j2fbH32jvf932MIIOACE3bGIYYhj3v+Xd74iHjHvWIIOQQy73/tH///u//////7u2u97R+8Rnu7tiafiMe/exEY93+960Rn73d3dxEd7JpsTT8RGe4x75hBByBDLu733f////e+0ZZBBydlECDqjA2HQIxILRaKhmMBgKcbQICA6c2ngAYQ48hpsumyjYdEQRgMexvAycFFmGKRWnj/wVA//NoxDI5JBZ2X5x4ALgjAHQks3/4/41KDQEscDv//xKWYGQ/CSKZXv///zrV8dnV8dYbjSwyb///7zXiQ7lzhwdRX6uFs////6F0DTo/jyx0MdFiBrMLdcv7+B/////+oIjY4Rx5oZUvcSOp4cQ0HBDCuY4S6b4RdP//////+Sssajfx8zqCPvKoX1XktEuj+/9L//cW2v/////////3jxSMlGd/e+dlgix1YrJnWIkOHZ5W8LNY7aoeoLStd32qYAWuv++lktu91f+VEgkmaXLLu1F6iYUq//NoxBguTA7KX9hYA/1QJuPbnSV++iXzSWwAgQBsY2qQ6A6z5EIJAgCQ6lrfn0UhwCUHC8mIj+UqGiY76vzdiZqboH5tn/vzZ3ZQaHLcXTb2W1Z736rIhtJsuO7h1qwgclBc2Ue449FjNM8dSXXu00jM6cYxrIh18r5y546ZH9cfcR/8tmpm5Umfm6qOXsbC0UjDVT66izyYbksyRPkwl9KzuWNEGHbOHDc3iGrqVWA6VQ/WMSutkayZz5H5GSMCxEGFX3zADUy8TDBZKBl8rgBTOBF+WDoI//NoxCkynBaFiNoY2BLpDDkaJrOH3LaS5/XNUkX6rV3I2dLSaeuZkrbXwLGYGiQTDstiUIpPXrGGO+d/6zHSmZRmJ/KYnj+V5LMylAYLIT+whiSI8aQkDgJ4jAgoXiWOeCUIipwwIA5una+9Jgmk3na5O7M1m98pNJns6Kdv89/z031jpmjl75077XZl18kNcQxLYJlBpeKxhCfrxohJChqJhtkt26+Hp0gXaPIESmA311mb/pgUDvK27klJAoUG45Uak51K3YyYwOHnTWSkHC8RedYRfpgY//NoxCk1w86yftsFsckROw0tQQhbDFMEkIxLO1coYhfcOdpIcit/7mGUsfx/8M8Ig1h3Jm1jc3Dksg6RzF6hh+XwxE9YxON4tja9DzotDDgCBgOZUq4nHNkeE8F1gjluyl/DgkGFzC7BgYGB4UzFNVfeiw7o+vfR3UKmLOs3aW/C3V9swM431b3IzVfE7d+yk8YpTdaK66Ng4dXwLGMr92K0rM6xnRTa9/////R0vZCKyq8o8DvKltwMJ4SUptrY0gHFzCX7rNIEAZC7dPyYdgGAjOjCzS1m//NoxB0wMyLSXtPRMqhlToCRlhAbZid86Zg6ev6eNmWuGl5lC4CEAJAwVgbcgEADg5gxKB7kPqqwxJ4ED1b45TvIsO+SoO/dG9R2X22rUcioorWa1494DKon2KtqFgwDGebj1o+LzFrrbUdCq9UWH5A9bIFCxCGm1i5IjLVV2lXfTwNW7+F+orrvrdGu7e16r7DQTCxMiglKv+JH/x236GaXQ0HBZdD60se2lPy3y1JGiUcblcQABUcn1O88qMJk2qsTeRSsX7HJe7sRFLJdQS5rDokO5HLC//NoxCckImbSXsMFKkaK3mqiLwc2F26V5wYITQ32NPQUBC7M8PbvuXWHYjfH1xzVZMBwCFKy24AXoHEt2AjdSl5H9yt0FG6mNyS8jehW6mNkA1AS3AIUpoPA0BQMJYmEtjYYBqa25UqxiIu++5sQOac0MpdU6XqBI1SCMlqbBc+tu/wKcNr/DWFWBRgbw1j1BNMsdjbAZJ00zUkYC8orQMp85q73gnBI1TedTsxi0yc4k5Lh+z4gmwoWKf6tGe6+8sXscraMBPoqdyGfaX6voqPhzfEeN5pV//NoxGEg+orPHniHiM4ZNldSzBKxmciiSjyiXjSyMuaUOcVVZ1OH2q/RYyzTlb/VcDOTaMSlpRe9jK7q6kOqH91pSUJMQXVfibRDZbPjjnBND+d5gGmP1DXHXEVRqGxm09w5mJms8LYjXtdaULChsWSS8zFG8nzF1SvyWxjGdmQzIj1mTsytVP/ZnapVQzuKBDodWCtZVN3R6KxWtlpo/RW5yumGHyp2JcjirTLos8//9T+rW6VVSICCdrWZUqif5ImqoY/rsmjOEqtYquAI0zOEuxuHSwId//NoxKghkr7C/sPEuFymLSS+HwZAAnVeyrTSyqMnVT1JpYqG0j5aT0UPhFSXTIdAlLdIzS07UIyVn4krH+kKq3uTLMPb/u+4x/hcc9Rr+9ihzt7GNQXQoVSMYKjpKXBMUE3wgVWaRJMspInrsSuME6akkq0uRGhOgXihTSWeqZQmlaLWgfGLaiFJlgzPPKvf376lv+e6n98pY0sHEof7k7m9tOSVTEFNRTQuMFWMAOMTTWfhhDGRRwYPqFBxCVWCZEdjOGAZZTxEA3zYDYpKIHIDR7zhECkM//NoxOwuE1KFUNZSXFk7TQgmK0XMyqZBwWi5fTkLxQfUtwwDjS1r9DMWIs/AfFMv4gka2JGFRLKtaxacFSsXPeXQouX0tssdN3tbqrZt//54/5X/6xCKeCibB0ywGm8e8kfi0ZIcQyUeaWVAMSDsNBWsjhuP7xqopqqWArdFoRpqJo60GO7S9f/UtS6SaHyRa5+G5XR12FQpTjnY6Utj+/ElwrJMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxPYwg151WtJNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWjOSTSb/223Mk7H7nkQclhrtwC9jO2sBlOPHwdwK7465OBGMuYI5Dj32IiM3PlgKQZ60x7+PX+SNMMTi1LLv+yGNuVnZVd6kU1in2Ov//M9mMcinCFRj5XaUpmOawg7hSB5Hdn9v70NBsKGJnQyaCuntvCSf/0uRsV0IVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVSEJW0dsi1yW/QTwwEibIPOL//NoxK8eosbSXnpFDhr8dIByYCLQliQgzM5iN7nboIJbNHp/oyMHM0UuhhhxeaHqtWJWnmyN1EAv2w7bw4DWl9oJxH4BGaSTWEqS0okydFJL1pbcppzeyLuzzjO56HOiTfU+TZ8fNlT4yprz9zC/Uz1NyMJGx/Tev9f/tHbXfYPUUxsBLJ3lM7R0WOsdR9Ye/dWN+pp103tvaywX6DPwGijRsFhMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVYDIk1bbHEkw//NoxNwqAwZ6PN5MPejEBULZA/WJFH31NOS/J0dsFMCNERssHI216g1UTQ8h5CY3aoelvoUiRdSLymrehYZfQlK+XTHkF9MkhiLramTWuIj1DfdTxe1KBTPbb32ZhnK2e9OXrv/m542drJV77U88tIWtNboR9iNvXKyIxCPe961mgqnsppd/2be0v3b815mfrbQENAGw9acdA/AxPy2P2fbSudRMQU1FNC4wqqqqqqqqqqoAl9maYGCAwhpniQmKCqVOE/MCwNJCV0ZPIn7UyZWXsQ/0Y1K5//NoxNMnuyZ5vtMMfUU07bN4VniOUzfFYTlHCwx2WnUUKO9blFPojygYKuCQV3Iqo0ijzjlsaSp0UZaqz0ck5GWk1FiSVc2teZliRLnU//z7haPYluZSUyiarXmjiWkSJF5IyxJKiyRLZnKqu1bVT5lGTiRLTSKXlE1HgwCUSSJa5FHlgEAoHJa093nGrXrfL5LVyM4cS2SKWmoyxxKoJEtcjKpMQU1FNC4wqgXZ3ccZuGAma4IXxMk10iQNKhiC/n9iXezEZJl7j5iXAPCkfZKpZLxscxLv//NoxPAu9A5VSNPMfKkovmq7HjE6Kx2TRQUJQXJzkYJPCQKWgkRbcSfZOJhIo9RKCTonLNUDIAItDcSIijEpxrIikjiWkUTiVgEDCSSZFt6IKYHIwceNBgIOElXjEhK5Isue/otVS2//+W2W2WSsiYkRFKBlkWvKk2EvlFqBsO2f/UydaJSRoYBGBT5/vo60adrRKRBk0WbZbKmEpaSRS58lJAtMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxPcwvA4cHMsMeVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","tall":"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","find":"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JwbrafEf6/z83F/f/w8fdQ/JrHOOGCzNqaq8M36ppLDpmLtYYWum8lG//67q66k36cVINpjpRhBBaNEUYDYWfeiTWjlibUpM//NoxJclW9qyXclAAEFNRZ2izJAmWioAyhDNEGUljSZ0Uti1nidI9gjmWIZLLIQRYcx3s2ibHP8zEB5iF1RFlMo/vi+e4KWjgRD2BzZQtlr6xOrRDczHdfet7GlSOJDouVOhyEvVI3lJs6Ua0mNijR4YWzLwwryjH/6kxqXSoJwEjEgzMiFHecpThzv69I7ox7ZsKtAROFWjbRjVodUgorJdaWoIAhKWaIoWNeWBEA4Ehh/kMWdK+qQdIFzIcSEeI/hwmIuz+TiPFlOGZOFeYocIaJclCjk6//NoxMgk0+aRvkoHUYTKnmMV5psc0FEOd4rLVUsSwfsV4zyVgKQuM6kGmhRJCHDoWA9PlMbRaPljUJ6axuvJ1GtrizzR8rOOittWjZdCEh8VQ2KoSGZaRuHKJsnFlUJy91gvtPJF81tHn7FdxvHL42fWOLn0Jwf1foVrn3qtPej5rZ7a/y38a/21JicEsCKpWPpzASjcxtY+QjJ5qdegfqtah1l0eWT2Iulh4Gzx7AuflbRlbDRIfYvOVp1bzJJHNmo4xqFjTEFNRTQuMFVVVVVVVVVVVVVV//NoxP87O+5Y7MPYnVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVL+Tt9LbjmyyJEGnoXSRUmhqUpSIhSS5aGEriiFS7AqJuiXaImvaFLWVcaq1QQFBVn+3Y4CVGAkaN1Sil8pWlvlZENylKQOgUqoHlK1JWVtHKW+X/pSrIaqGlLrK308rVLysYzllQWc1SuX9TfqVxEViIsIg61K3Fnyoa/ERMQU1FNC4wqqqqqqqqqgfrS3C06SpkNInUGwlCCOQ8icQw4BuDAGIEgKg8FoWB2IAVkYSS//NoxLEfO25tvkjLSFDyJxDKhLJhqfHKZDSJ1is+MTpKhJzheoLJkVS8Uy4VzA/VHq5KhQsJ0iElTJUJOw+ak0QhxHoTyAPZIH8fiaSi6Ui+VDMwRClljo5rLLDJWWWVHNZZZZ//zNtzc3PdWnSVMhoSdY+8taZghSJ0iZKmSoSdh81EkQhxHoTSAPZIJ5sYnSVCTpE6RMy0zBCw+iMTIql4plxMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxPEvQ1Sw1GDZxKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","pal":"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","gal":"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"},
 in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,at:guidedUnits.get(19).wordAudio.at,has:guidedUnits.get(20).wordAudio.has,leg:guidedUnits.get(21).wordAudio.leg,an:guidedUnits.get(23).wordAudio.an}

const gloss28={wish:'愿望、希望',web:'蜘蛛网',wag:'摇摆、摇动',walk:'走路、遛狗'}
for(const w of [...lessons[27].study,...lessons[27].bonus,...pilots.get(28).basic,...catalogue.filter(x=>x.j===28)])if(gloss28[w.en])w.cn=gloss28[w.en]
installGuided(28,{
 goal:'上关的 walk 和 wall 开头都要把嘴唇收圆。今天听 wet 和 web，找一找最后一个音。再听 win 和 who，哪个词开头只有轻轻的气声？',
 soundWords:['walk','wall','wet','web','win','who'],
 question:'听一听，哪个词开头要先把嘴唇收圆？',
 pairs:[['pet','宠物'],['pin','别针'],['bed','床'],['pig','小猪'],['bag','包'],['sit','坐']],
 pairHints:['pet 先闭紧双唇再放开，wet 收圆双唇，中间留个小口。','pin 和 win 都以 /ɪn/ 收尾。读 win 时让嘴唇从圆到松。','bed 先合唇再放开，web 先收圆，最后才合唇发 /b/。','pig 换掉 /p/，收圆嘴唇滑到短 i，读 wig。','bag 换掉 /b/，嘴唇收圆再张大，读 wag。','sit 先发嘶嘶声，wit 先收圆嘴唇，结尾都用舌尖收住。'],
 heart:['who','how','what'],
 title:'<ruby>数斯<rt>shù sī</rt></ruby>',
 lore:'<b><ruby>数斯<rt>shù sī</rt></ruby> · 涂途之山</b><small>《山海经·西山经》</small><span>这座山上长着许多桂树。书里说有一种鸟看起来像猛<ruby>禽<rt>qín</rt></ruby>，脚却像人的脚。想象一下，它落在地上会留下什么样的脚印？</span><span>“有鸟焉，其状如<ruby>鸱<rt>chī</rt></ruby>而人足，名曰<ruby>数斯<rt>shù sī</rt></ruby>。”</span>',
 lines:[
 ['My hat is wet.','我的帽子湿了。'],['Can we win this race?','我们能赢得这场比赛吗？'],['A spider spins a web.','蜘蛛在织网。'],['I put on a red wig.','我戴上一顶红色的假发。'],['Dogs wag their tails.','狗会摇尾巴。'],['Her quick wit made us laugh.','她的机智把我们逗笑了。'],['Who is at the door?','谁在门口？']
 ],
 rows:[
 ['wind','The wind blew my wig off.','风吹掉了我的假发。'],
 ['wash','Wash the wet socks.','把湿袜子洗一洗。'],
 ['wall','A spider made a web on the wall.','蜘蛛在墙上织了一张网。'],
 ['wave','Who can wave to Dad?','谁能向爸爸挥挥手？'],
 ['wish','I wish I could win the race.','我希望自己能赢得比赛。'],
 ['walk','We walk on the beach and get wet.','我们在海滩上散步，身上弄湿了。'],
 ['wave','Wave to the kid in a wig.','向戴假发的孩子挥挥手。'],
 ['wall','Who painted the wall red?','谁把墙刷成了红色？'],
 ['walk','My shoes get wet when I walk in the rain.','我在雨里走时鞋子会湿。'],
 ['wish','Who wants to make a wish?','谁想许个愿？'],
 ['wind','The web sways in the wind.','蜘蛛网在风中摇摆。'],
 ['wash','Who can wash the cups?','谁能洗杯子？'],
 ['walk','Who can walk the dog?','谁能去遛狗？'],
 ['wind','Who can hear the wind?','谁能听见风声？'],
 ['wash','I wash my wig in the sink.','我在水槽里洗假发。'],
 ['wish','I wish I had a blue wig.','我希望有一顶蓝色的假发。'],
 ['wall','The paint on the wall is wet.','墙上的油漆还没干。'],
 ['wave','I wave and the dogs wag their tails.','我挥挥手，小狗们就摇起尾巴。'],
 ['wish','I wish my feet were not wet.','真希望我的脚没湿。'],
 ['wash','My hands get wet when I wash the dishes.','我洗碗时双手会弄湿。'],
 ['wave','Who will wave the flag?','谁来挥旗？'],
 ['wind','My wet socks dry in the wind.','我的湿袜子在风中晾干。'],
 ['walk','Who will walk to school with me?','谁愿意跟我一起走路去学校？'],
 ['wall','I see a web by the wall.','我看见墙边有一张蜘蛛网。']
 ],
 scenes:{who:['Who can walk the dog?','Who will wave the flag?'],wet:['We walk on the beach and get wet.'],web:['The web sways in the wind.'],wig:['I wish I had a blue wig.'],wag:['I wave and the dogs wag their tails.'],win:['I wish I could win the race.']},
 extra:[]
})
function picture28(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const wig='<path d="M122 94Q78 45 130 29Q169 -8 198 33Q247 38 205 103L191 65L171 45L146 65Z" fill="'+(has('blue')?'#3668e3':'#a74576')+'" stroke="#473252" stroke-width="4"/>'
 const head=icon('🙂',164,113,76)+wig
 const wet=icon('💧',227,128,37)
 if(key==='wall')return '<rect x="14" y="12" width="292" height="131" rx="8" fill="'+(has('red')?'#e75348':'#eb986f')+'"/><path d="M14 54H306M14 98H306M100 12V54M205 12V54M52 54V98M157 54V98M260 54V98M100 98V143M205 98V143" stroke="#fff1d1" stroke-width="5"/>'+(has('web')?icon('🕸️',has('by')?252:152,123,100)+(has('spider')?icon('🕷️',182,126,41):''):icon('🖌️',154,115,86)+(has('wet')?wet:icon('❓',221,95,38)))
 if(key==='wind')return icon('💨',62,103,76)+(has('wig')?'<g transform="translate(58 3) rotate(13 161 60)">'+wig+'</g>':has('socks')?'<path d="M98 40H306" stroke="#573917" stroke-width="5"/>'+icon('🧦',204,117,83):icon(has('web')?'🕸️':'👂',210,124,100))
 if(key==='wash')return '<path d="M53 84H263L247 135H70Z" fill="#66cbed" stroke="#306999" stroke-width="5"/>'+icon('🚰',82,77,58)+(has('wig')?wig:icon(has('socks')?'🧦':has('cups')?'☕':'🍽️',171,115,76))+(has('hands')?icon('🖐️',221,122,49):wet)
 if(key==='wave')return icon('👋',61,97,61)+(has('wig')?head:has('dogs')?icon('🐕',154,128,65)+icon('🐕',235,136,65):icon(has('flag')?'🚩':'👨',205,123,88))
 if(key==='wish')return icon('💫',59,65,48)+(has('wig')?head:has('feet')?icon('🦶',156,120,81)+wet:icon(has('race')?'🏆':'🎂',166,125,93))+(has('race')?icon('🏁',257,104,49):'')
 return (has('beach')?'<path d="M0 120Q65 94 164 128T320 100V155H0Z" fill="#3daadd"/>'+icon('🏖️',62,108,77)+wet:has('rain')?icon('🌧️',73,80,65)+icon('👟',199,143,52):icon(has('dog')?'🐕':'🏫',235,128,74))+icon('🚶',134,136,98)
}
guidedUnits.get(28).wordAudio={...{"wig":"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","off":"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a6R5UcWjrTlU8rmi6uRV05jeXNqVStu0FcpqpO3zjOYzVIhTG0kQYY79B25SNtzjhVzZ9659+3/0MB6iTEFNRVVVVSrbnLCRjf3RZlMT841aSBQI0/jsOotg+UPDZcTMuRH2ywnICEFmXsk4//NoxP8zxBZtgHmYPBoDgTBsqsy1iT0CDoGEoTnJHr0JEKURBeI1yiba1LrCNoNvDADo1O7zXPtynfntcqTJgIWTFlKfAGDnQWtJXAlJ8w00m1BZVYmFIvA7aQ6ULPyCr0gJT1D9yTKBCBSyHRTmyQTPLKWzH0m+IU6EwommYhrbzLSYYljMxO4a1NtbzaTbnfvKBY88lb60pvvpbYx+oGEGNdVMQU1FNC4wVVVVVVVVVVVVVWra3ojMghskxLiQ8Uh+fjEO8fZ5DAOVcN7i2Mo5VMcSlCrL//NoxPQv1BZ+SHpMvGnMK+d0NHhLTsftyWUCqR6laVElopghWqOYfMhmR4LETBQVAQRhkmaLnnxtEsIiZHcZGkk2trVttqV0qzUfly+x4pQBosgAEGXLoEVNSSLIvLa5sbrzM0+d82Kptw7SJRbajHLCejdtyMxvnnPlfN0k6Pd57Z32aeEsJEpmTYvfl5aPbHZtmWaZZJzUckILk+D+VVX/4KpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqEScdaZUrlmwT//NoxO4uW6KCUnpNNRto+F0yTRsmSNYgnpysfMToTzBWXkvNbU6uuJPAEiaDBVUWNfHNKOJc6zEi1WdIcmgIh7d8XqaV81AtarfzRT0DouHslM1Yw2NfKOsos3QeHrontrTDA9GC1rxa+tf8KULCwnD0PrBS6MdBwqUWcsHXXxDNar/NbWTRIUlpdaVF8NLLkFqRaaSTvComhtLk4zstLpgqbVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxNQnyu6CXmGRCVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVFKv9vSW3XMDDf1xSkZNSbZyZZZKR/91z8mUGEFiQwcYCtL/6SwymrWk2mqo/0/0QykFBQRyNcsziQwI7KztWzqjlRzKRxIYOMBI6sjt/SyTKyOVP5U0t3KDI5UdarduUMQKgKLYLB5mMApJMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxJ8aw2ZtngjEvlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","wash":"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","sink":"//NoxAAl6/2gD0lAAWRFoAYbbggyeoATJ0iAkYXbpG3UMXRo6Fxd4FA4BoYWDQGhki4Nwbh+QAuEbBwHlFnwDcP7QUMr/79K0RE3d3py3tBQyQ4FKd3v/+Xe93f0SpFDBEkXFxd93/T/05d73d74SpRP9KkyneyBQyRQzd3////RPl3ve4TLFz4Fz7ROXdK3vSpFEl3hElEqXd9HuE3Fz4Fz7ABCstm0+uF2u230+nzGQq3gJWU6vHRrt64fDi+1C1Mxyp4jchxBB5JsdnlwzWUSYQLCenYv//NoxDM5K/a+X4+YIpNF8dRiSxEjInSAJ/jbFbkTDIh4sEuRMrkSD11NZPD2gsZAOeALcHbBscAUPJ9zA0IEdayfoAGhEbh9AEACygNPAEAMiXC4QVisaEHJo8TV3/4uAPkDpg5QzFxkcXQ/cY4PUFodB1UygThBK0//+JQFKE4H8CzAqhjx7JyQQT+J7FjHAnTOHUVNW5sXDQi///+SpJkQIuT5CGZMCDyHjNjnpUC4bqTNzdl2RN8mz5pekMVr6rf2WEBVnN10fZtFSGTc1N8DZwRp6jYI//NoxBkznBaeXcl4ANykeodtyj7rX2pN49c78DETL+d5ekSe8SJiW3+dbg79r/NvXGv77///xjW/r/H+v8fV843/utc59czxqzZ1/vWL61qtsyS3pdtpTUld0vTGZ85l+c5z8xrePmBp5E3fWcY1DxTE8CWeE43eSx1JO4qZdMU0dgh1YlhX6w3s8JQQWCIWAup+IBXuG149R/sjmSwG2YpPy6Jo60PMIkh7EPT5xDgE0kgnWf6ELtdj/GOGeF+DfBzqicuKqamP9F4DtWuDsmz5JK18wP7T//NoxBUklA67HHpGvb/UsaEcdRdVqCNwqLt/LXu9TSZSmnXPpJq1DWU1bhKGE66yZOvAyOmrx8rWRq0wywxVS0klMjUEEhZ+mXp5kfmkR1pqSf5u/Yd9MHIvmzZHXlj6cpf/5dK///OcuenyulxBggifEsEDdOjbmBBAhx+2t4UgynBJF3Y6w4WC6i3Q0EtpSEoeMs1O3meRL1sXRQ2cYfg7ljjZkvjhyW6L7N5jbK+8Lq5pRaCJ9fGtpDR55/f9GZtxHXUdhUKn0raQuHyI5QpWOy6sWtt1//NoxE06rBJ9gGMfXFrZ476Z/R+YXslVmHXotgWxgVqpP748h0es+0rKe3dm7355i2TdUwNfTatHTy85iiSJndUVSrID7hJqyXVjwklSFfQ6eQrGQhFRBQhKVIy+fXYjefHSQmKQcgocpcVgfzefxmiwhsAJwxCTp4mJwhqiUg7SBgIJSk+UIrp4qouaIJzFSR5K9eMtThAVwp1TEiSxEWoUy5oAxVKgT6RNQeWOsRPdg+EAgEmdd2ChxiAAuMwpIJIynPp1KGvECgEVtQKMSGpQpo5Fl4G0//NoxC0ztBaSANYSVIYlEYlkoawGCpOYUpAox7k5AgckzmzMKQm6kb50pCYrFYXSgmCYJrUSMoDKyvsgPX8YqLCkF256gJEArRqLrtp9J6stWgKo7U/WfJ/Iszg3eQjOkt9fYZPfcIo9S2mcn4wQotU95iq0XSr5D17/leeP27yUr60vBMUx7l0KBAREQ8wTIAFEQiAyAY2lNI0yhTU2KjZmbwqWJrzCK1nor+UqfSKTd9JHKgtLtcqnpUJpgWL5rvJBq2XRjiLSwqAwxomOyyzTCw2FOMvN//NoxCk1Upam9O7eUIdIBVmOVXzxh04uEMzHDHhgyw4EoAMPgICg5gCQPAV4xBYgfo1RbCTDhLccx4HKh7g+S6jV7xrpdhXatupY7PEWXORZXnSliMauVSciGKfyQLsWh/pdJoQkHF/ZP0iOCcWG6IhjDXLmtVfLMFsoyMbqAwYmvffx4GqU9f67t9fH9s69sZr//aDTfhwosR9Tv6wYGw+GDUOgnKGaxWECYyqZ354OraeUvo/eOvoVgYMwf+iUuCDQ9KevARhNTy7DsyVE5atBajjgQC5N//NoxB4kkqa+zsJHFLpWBozDAS6Msdtyk6v7bgNrwhDJUUEJYmRLF0npJQv1VT2OfPlVeSu/Hx2fZRIzrDBKIqQrwgeixbK1Ri63iiDg2YSHgTfJDv+U8YszYyz3vm1sJDKQ2+kRb8p9UGJIhKCUWQBl1PCL4RFFVqv+vRFLF897FSBgGAfkH6zGODyWjMqT5ZmNRncuocAQ9GRQfF2wclS2xnBCPrLbxB2IQ7bz5Y6ZhPl3ze9ZmF75ml61nbT00u7Xp+tpYhr+qXysqkah9CZVAQC0nMTk//NoxFYlgtKmhMMG/HMvRmJjMZzjRdVDytdJjeLoypXqrTEgjVEW45RVp3YXHWiPYMJOspEREI/MW3rO+/+Pe5JbydwiWPuq/2/Dva+BtFufy/EAqfuLr/KqGKLdJGKDCNZFHLPojIDDR94LKHrNcrkGtfWbqTRJE2B9946Mt5/1LNAV2qjFKJgz83Q3QPf8z7LscdqTiPtFOTEPajCUawv6s81L7/1fyb+6wwR4iDpFJIUOvBE6ZLFSrlh0AA8dRLFQgoApeKNavJ/od7qcykxBTUU0LjCq//NoxIsgqla+/sFHLKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqmKLddf/gGnqTBwhkRAdGFJMEpW1+o6LIygkdwd4va8dXCVs9bXGcmmMMWt2ii7U54aFqyZS8u35tnXSrwvclJS/iznKSkIpOeGniUcBniIQrWEsNQ1Dsst6k8lXDUFXQaNiwKjH2WdWHCIBhxYqVSfoqZVq2exMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxKodgRaqXg4SHKqqqqqqqqqqqqqqqqqqqqqqqqqqAIUlk1t1ttvzGinwYY+yBHK9aLOShVpKSkLcJ8X5+zdQ7kQDCwmXQNQANKe9DrTn7soR6zhWnQIVsYUKSqnZNclU67RQwEIHNzRViKDM8jyBiYBRAz7GXza2ERHlXzn5FfmuVMvkvl8ONzuYN3mbdKjBIVO6DliRzd8XQFHmVSUBrchBhJEbgqhYHM+bzoLM8L3P8uTQAUHCgjNDRw4xYjMaBSUIIhIwwfMiF0oGmg0GDgZSlpsx//NoxLcgwrq+XnpG6kMoa8CwbAdAyB4HRBgIgmk43QJx8dpkbLrtOrSisiTXZs86zTNUl9yrZbG56rdLNZHasbZ2n1wl9KoaJqd/slF2idb0a91De+bi1rRbvadmHTw5508+X+62MPdbTVL4s9nnNSnaiccrDqbbF4NWxNP2zDrcvMutqh5rpdfq9tai1jEoc+oaidejb4ttbUYmIuJuXHwE0FoAItGEQFlVOpuUSptkkSRg91WVBE6YixZe4sXNQAxTOXOaPrw7jMf/uGzXOPbYS0/nOc5q//NoxP8yo/pECVtYAcH1AMMnWeOA493vn97dtnXKCpwK+Glm0lr/3h8v1Tz+VEJPGIADgAiIBKLD44f//nZsWKTOfviQgFNNMMlTOd1OI/78uczvXa1arQu+veA2HqxxSjlaQwCQAbZmWHkgFTDksOIQ4osu1d1dxrPG1drxCxSX7L6TtfHVSHw+AzxTuYFDTfLDITVVGhwSKEFtIGh9V8Nb3Xq5dw597tJUn7ed7O5Yq4YV+20vFYFdIAHdjKc5dsqimaOkmaY5CABlEs9/+/7vHuPN8y/H//NoxP9J7BZeX5nIAH/65/85j3nP5+e+bz7/pUJqJoIaRN+HIogxBNNPtvVA3nWPA7+Ofdi9iWtu9tv13m+WIECEBAwA9S9VcmG9yNCSWDwoqsrdMxW03ZsCNwRAm+BBzTf7aQwV+mtgrJdZVZYRMN2H6emGMOphkxS1LwKP8qVYvStca5B7SHVZ+kig1ArpOFTO3AL6xq/RwbBlDPMrl0kZ00lwC+0XrY3MJPbeGBodg1/msoTFpUDAmxJJOmrlYZLVsMimL0/CIfgJ4X/3qflksaM19mUT//NoxKJMXBaKXZjAABYq+myK2tIU1mpXGXViUpbHORVw56xT/dw1hTyyGHvym6e7MUkilFluzmvFFpp/pXTSS870XiMrwiMZtU9N2kjV+Z3dtxqMz0Ayqmpq+VeK44VoJswZDMDQbDFR/lgXRZrSx1yY84r+Q1dhxyt/WwpZy/U3df+1qnxt1c6Xsvq4XqaxY5Viudymlk3expsb6ipcp7dqyBaHhhSFZgnQREGAhk4UDgZvxsRlodZSq1Sk54vMBvAeqwsetnCRShBHWHsB0cHaKaacPgdU//NoxDsoS8aaXcxAAamilCUPaPDrHuV1AcipixNsquICy5C1a5S1fRsliG4mNKUQAXDxKfjhbLo7jZp56tZTra6ureLh1tdq9WnS+5hdVmuPWalUuFi5iYum2Zr/v/uPbVrmaG6Q0zV86+M4o0KPm77NONUAh2+QBYGRs1V5GkNWpKHt0aky+VNZaI98NPNGnFZayaAItTQ07sifVOwpC6oBWuHQ6drbTpSEdCS5W2+hRWhDVStSszjGRsHb2K9+Mo1pRqGKpjV6hhssBRrMc/zPY9Kh++ZX//NoxGQ87BZdlMvS/EhzC+jKZaVJysiujNiefshupwoTpBkg3UQpA5vp+iUOVSIEhNkmBkiNoqCwqA0fchiqk0Kipm1wysQjrzwaTToi1pB3CIhDLGSTXJWUlXLuZFLIeY0lAKwWFTcyYVE2rViidS/RGmnoZUKn9Vy2q5TXiqSwZRK9VaWwaKkrxCgNClgsJtEQaZlqGbK0vJEhcgGEXZYkinIBPF/EJJKxE+CPCxM6iZmFQoaodYTyynjSc3sz58+YFQJEwqJtWmtJFPBECTfpZpXBkAIZ//NoxDstg7ZZvnpG/XKoWSIVNe4rIpIk2EW4qhQxgREy4VFTyFjYrAMAJmUrQsxVcqhQspCppMEW2cshcildoQET0mNqAlG9iY6pKoUCFcYCNVawCMuBgpM1UBAYqrAwEOv/QEgwq5bNVXhqpeTQ432BlVSDAQUSGXY+BjWiVYCmoUXdTwr3ihFJZIjJroBDlQCX66Gnt4NzV6xljky1D/rA7LLHI2qGTLLS/1a2ORkyyH//P+VgYIE6GRqwOoZGTK0DhBZGTX///8jVgoIE6fxQQKoZeZLK//NoxFAfM2XxHsMGIV5NbLPrAwaOhkayWZGTLY5GTLI6f/+Rq1lpf6sFBwwNX+f//tWqqGq7le3cqkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","W":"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jRtJs7F+9er7uHRStrXerK7SbhAgbBmAmPyyHFDQqhD5s/MpgIVC4KBZKETEzDBgLSDaWBQCSgkHUVhjK080zzA4aaZORRtT//NoxPwyA/aGft5WXQQHyOEX2XsEWAlbBJGytggzVljuTlMWqTYm5I6ZUGgMgWTvOkaZBwxjjSMYYPRXvrRuNWseP9RYZZy+DoGzmY8+cbp572uwuguV45P1rFm/Mfb5TwGtSNy+thuZvTkpv35By/ZnooWa/tY7tHb3166q2YjMPfwklxQhp4ixCv59MctroOMy2vPVoTl8woJ7ZdQ3ZeUOOrTlhEeszDM/tZmtZbYczGPejs+wPeSzRjThiGyiq++rdb2jLyZliHtrvrsp12L3mkMv3pqF//NoxP9AFBZc9OYY/GaVEK02hTSc5hAIsQ1SsFiMKCJho8BhsqEKSzat60KUIlOAqmOgUqlED00je2yQRcVDMgB6BFNWmRSfOZJldKjpIyslLPSq7NyWXupR0zGy7f7H91SLoY5eofHM3zbtdpMSUW5ayu7WqLaatqXvf91Eui41t92c6mlTy8Mdd/DGtuUrneSWJZ6ZhELLI1qf3m66wL5r+RLtVu+T1DbKfbjXZed9yKppAABcZVXyrkMjrvUMIJT80cGDp+X+g0YiKDeKA4kOUTSi0eGi//NoxMkpMrZwM1tYAfMYoYmhFRrpCYgRFozCgszplTICgRm85ei+ra00qHGMSNEpfI7tWSYlEdfmPaYKqo1RKdAVcgGdgNTLLLW5SusBGBB4ce3JpKSRn5A94MaMEYeRq2YZgF3aAoDeKKrBw6wxh8OxSA2UwQp93/1//V21pkg8WrfkxNW9k8mY0rtsrDo8z1dEuSpxq7pcMeVvZ3F3Mhthz8Q6YpIwQ1ptUIF0xl4X5UVXdMiBdJNEWdZ7lv/q1cWkvrFd4tRaQsRbq1UOi+IKX1aet/XS//NoxO9N485WPZvIAazXXcbDK2eINrZwSRAwr7p4pa2C4Lu2fq8lO7z7SqvhulwyfOnkHKvKncqk32Zl9rdfKl7Xe2HH7lkeo5Vu9frWrv5du8x+sNWQAp3W26y7lQVGA0WBp4lcJXB0qs7PHRKCqgacDTyp0FRgdEpUFazold+4liVYK///UDRU6Crv/BUeCp0RHgaDqwVKgq7BrLKPf//1nRKdg0pMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxIIUGAYVv8AQAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"},
 in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,at:guidedUnits.get(19).wordAudio.at,sit:guidedUnits.get(19).wordAudio.sit,cups:guidedUnits.get(20).wordAudio.cups,hat:guidedUnits.get(23).wordAudio.hat}

// Append word IDs to keep existing progress compatible.
const extra29=[{raw:'Jacket',en:'jacket',cn:'夹克衫'},{raw:'Jeep',en:'jeep',cn:'吉普车'}]
Object.assign(pronunciations,{jacket:'dʒ æ k ɪ t',jeep:'dʒ iː p'})
for(const w of extra29){
 if(!vocabIds.includes(w.en))vocabIds.push(w.en)
 if(!catalogue.some(v=>v.en===w.en))catalogue.push({en:w.en,cn:w.cn,j:29,levels:[29]})
}
catalogue.sort((a,b)=>a.j-b.j)
lessons[28].bonus.push(...extra29)
pilots.get(29).basic.push(...extra29)
installGuided(29,{
 goal:'上关的 wet 换个开头就变成 jet。再试试 ham → jam。最后读 jog 和 job，这次变的是开头还是结尾？',
 soundWords:['wet','jet','ham','jam','jog','job'],
 question:'哪个词的开头有 /dʒ/？',
 pairs:[['ham','火腿'],['wet','湿的'],['bump','碰撞'],['log','原木'],['sob','抽泣'],['mug','马克杯']],
 pairHints:['ham 开头轻轻哈气，jam 要先挡气再放开，喉咙振动。','wet 要先收圆嘴唇，jet 用舌头挡气再放开，结尾都是 /ɛt/。','bump 先闭唇，jump 先用舌头挡气。两词都在 /mp/ 收尾。','log 开头舌尖抵住上牙后面，气从两边走。jog 开头先挡气再放开。','sob 先发嘶嘶声，job 开头喉咙会振动。结尾都闭唇发 /b/。','mug 先合唇哼出 /m/，jug 先发 /dʒ/。后面都是 /ʌɡ/。'],
 heart:['juice','jug','jet'],
 title:'<ruby>鹦䳇<rt>yīng wǔ</rt></ruby>',
 lore:'<b><ruby>鹦䳇<rt>yīng wǔ</rt></ruby> · 黄山</b><small>《山海经·西山经》</small><span>书里的黄山长着许多竹子。山里有一种长得像猫头鹰的鸟，羽毛青绿，嘴巴鲜红。它有像人一样的舌头，还会说话。你想教它说哪个英语单词？</span><span>“其状如<ruby>鸮<rt>xiāo</rt></ruby>，青羽赤<ruby>喙<rt>huì</rt></ruby>，人舌能言，名曰<ruby>鹦䳇<rt>yīng wǔ</rt></ruby>。”</span>',
 lines:[
 ['I like jam on toast.','我喜欢在烤面包上抹果酱。'],['A jet flies over our school.','一架喷气机飞过学校上空。'],['Who can jump?','谁会跳？'],['I jog with Dad.','我和爸爸一起慢跑。'],['My job is to feed the cat.','我的任务是喂猫。'],['Fill the jug with water.','把水罐装满水。'],['May I have some juice?','我可以喝点果汁吗？']
 ],
 rows:[
 ['jar','The jam is in a jar.','果酱装在罐子里。'],
 ['join','Can I join you for a jog?','我能和你一起慢跑吗？'],
 ['jacket','Put on your jacket before we jog.','慢跑前穿上夹克衫。'],
 ['joy','We jump for joy.','我们高兴得跳起来。'],
 ['jeep','I see a jet from the jeep.','我从吉普车里看到一架喷气机。'],
 ['joke','Tell me a joke about a jet.','给我讲个关于喷气机的笑话吧。'],
 ['jeep','Put the jug in the jeep.','把水罐放进吉普车。'],
 ['joke','Dad tells a joke as we jog.','我们慢跑时爸爸讲了个笑话。'],
 ['jar','Can you open the jar of jam?','你能打开这罐果酱吗？'],
 ['join','Will you join us for some juice?','你愿意和我们一起喝点果汁吗？'],
 ['joy','I jump for joy when we win.','我们赢的时候，我高兴得跳起来。'],
 ['jacket','There is jam on my jacket.','我的夹克衫上沾了果酱。'],
 ['jacket','My jacket got wet on our jog.','我们慢跑时我的夹克衫湿了。'],
 ['joy','It is a joy to jog with my dog.','和我的狗一起慢跑真开心。'],
 ['join','Who will join me for a jog?','谁愿意和我一起慢跑？'],
 ['jar','The jar is next to the jug.','罐子在水罐旁边。'],
 ['joke','We laugh at a joke over juice.','我们喝果汁时听了个笑话，笑了起来。'],
 ['jeep','My job is to wash the jeep.','我的任务是洗吉普车。'],
 ['join','Join us as we jump rope.','来和我们一起跳绳吧。'],
 ['jar','My job is to fill each jar with jam.','我的任务是给每个罐子装满果酱。'],
 ['jeep','We stop the jeep to watch a jet.','我们停下吉普车看喷气机。'],
 ['jacket','I wear a red jacket when I jog.','我慢跑时穿一件红夹克衫。'],
 ['joke','The joke about the jam made me laugh.','那个讲果酱的笑话把我逗笑了。'],
 ['joy','The kids jump for joy at the park.','孩子们在公园里高兴得跳起来。']
 ],
 scenes:{job:['My job is to wash the jeep.'],jet:['I see a jet from the jeep.'],jump:['Join us as we jump rope.'],jog:['I jog with Dad.','Who will join me for a jog?'],jug:['The jar is next to the jug.'],juice:['Will you join us for some juice?'],jam:['Can you open the jar of jam?']},
 extra:[]
})
function picture29(key,words){
 const has=w=>words.includes(w)
 const icon=(ch,x,y,size)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+size+'">'+ch+'</text>'
 const jar=x=>'<g transform="translate('+x+' 85)" stroke="#774033" stroke-width="4"><rect x="-38" y="-39" width="76" height="89" rx="15" fill="#fff5d9"/><rect x="-33" y="-20" width="66" height="64" rx="12" stroke="none" fill="#d53956"/><rect x="-36" y="'+(has('open')?-70:-52)+'" width="72" height="15" rx="5" fill="#f6be42"/></g>'+icon('🍓',x,112,37)
 const jug=x=>'<g transform="translate('+x+' 86)" stroke="#235877" stroke-width="5"><path d="M14 -25Q85 -26 21 29" fill="none"/><path d="M-44 -38H24Q15 -19 35 27Q36 59 -32 45Q-48 39 -32 -11Z" fill="#80cef6"/></g>'
 const jet=icon('✈️',206,66,64)
 if(key==='jar')return has('each')?jar(92)+jar(222):has('jug')?jar(89)+jug(214):jar(162)
 if(key==='jacket')return '<path d="M135 22L97 42L65 106L93 120L116 83V139H206V83L228 120L257 106L224 42L185 22Q162 56 135 22Z" fill="'+(has('red')?'#db413e':'#25769c')+'" stroke="#233d55" stroke-width="5"/><path d="M161 40V139M122 99L146 116M200 99L177 116" stroke="#fff1bd" stroke-width="5"/>'+(has('jam')?'<path d="M177 62q-10 -17 16 -9q21 27 -10 33Z" fill="#ed3955"/>':has('wet')?icon('💧',182,80,38)+icon('🌧️',55,62,58):icon('🏃',42,130,49))
 if(key==='jeep')return (has('wash')?icon('🧽',228,80,58)+icon('💦',110,65,53):has('jug')?jug(73):jet)+icon('🚙',has('jug')?205:156,140,109)+(has('stop')?icon('🛑',49,103,43):'')
 if(key==='joke')return icon('😂',89,119,86)+icon('💬',220,105,103)+icon(has('jet')?'✈️':has('juice')?'🧃':has('jam')?'🍓':'🏃',220,78,38)
 if(key==='joy')return (has('park')?icon('🌳',58,130,87):has('win')?icon('🏆',60,117,64):has('dog')?icon('🐕',66,127,70):'')+icon('😄',163,87,70)+'<path d="M164 89v24l-28 16M164 113l28 16M164 105l-48 -38M164 105l48 -38" fill="none" stroke="#683d24" stroke-width="8" stroke-linecap="round"/>'+icon('🎉',250,75,58)
 const symbol=has('juice')?'🧃':has('rope')?'🧒':'🏃'
 return [82,240].map(x=>(has('rope')?'<ellipse cx="'+x+'" cy="78" rx="57" ry="70" stroke="#df5b26" stroke-width="5" fill="none"/>':'')+icon(symbol,x,117,75)).join('')+icon('➕',161,89,33)
}
guidedUnits.get(29).wordAudio={...{"jar":"//NoxAAkS6XAV08YAQGHAEqxMv7H4LYEcFgYRbCwLsg5c1tSIZMnFZEzd+/vgDFnEQQlRK76JQghN3A3gd9EKvu/EREoAldz09E64G8AxZoiJ/56IlCCCru57+nXfcW+gAACKAABOBu//7u5oBizQAAEKom56FUQq4cW8AxeiJ+56IieiJ13eO+hbvHfiIn6J9cWnP+OeHvgAHh7wAiqkVk21+22+3v7+Vg1OxrQxXUluAXkfgeRKU+bVLPujAVuVZvyEmAqll3LHpqi4fLLNdbVL6niQ45+//NoxDk54/q+X5h4AqMME/SdOpoDI8f7+6aUiSUamZ0mqrxWBhjRNeZ/Oq0SdcMtpRgv05T31hsjYiYeaZJY79XQR/oW0K9DCEHBq0N8yYgRZL+PSjyt83/lc0sTw1GvB0MjCWOJre492tjUbh8enxS/v7789PtuLAGm5GRSZVsqjhI7B0HQ8eY1DgOveHPmPrOr3349PjV77///53m4ecjAU5K0eUREu14SRKNC4dKBkmgTU1AzikbOvHoQGy7bbWta/AZJsAyNySYFgTmkz87OZ0znTnZS//NoxBwzDBbGXcFgAGZvaZn87V+Tffntyb/eNxtfAeTzd5btjhLXuN2pjZALqtiFXggHpbKgNBKHxxoOAOA0Qzm5XVuNn+kAUhgYSsG4+CQcnHtlIxjPSW+wjUiRp2mQFQ9wFjGfseZE29pwnXn5SKqhaji9eYbFrZsBArsMlZsqICwcA8bNy46s9aXFitIsMYXcNyCH6EiJZrYuFlcX1WInbme/NBzCtOhlw5N4x8epS92nfs45R9fF+RK6VWiYeJhmWWAHjEomQSAxggA5jCGpv92RykzZ//NoxBoxSg7fGu5E9qlqoZElEYVDqYABEYYgWZDGkZYB0ZJmmYZlAYqDWZuCiY6iEYPC6YPJsaEHkZJBEIACFQ5MKQuOmUIjch45E7DogkFK+DVzuM4jS1Trvh+/aqxukoaOnj0mXYwxnFmvK3QLqGMMBm3Khx43ogVw6laVyyI26jz/nQVs49/b1aUpW5Db3zfTMZuDOpBI8MKnUvLdc7lXCKFFhsSmYaKnQ7DdXLFXFnypZyw1Dapod1bXW1kkG2UwLdaiAhMZEMZtnmBcXAYPlgLBgYmc//NoxB8wuRrW/Ob0VjIuAsYGgwQXKWpfAgQMeeDSK06qFMqEVepoFtDRoIzesNjLAUBBAGIyg2qEMsbRbLIqmf0xqUitgrYAlTlMLMGFMoUBAcRgkzmiDos0qEwEYxi8hBg4i9k1JJSyp92cz8GxuGIvDtKLhtooNIB02GXAAyMFBQyUCbFtcZBw3Q6PURQKTJNpkJLSlt/SmMcwmTR/VPMNMSLJx7HsGCQiCwkNM/RdqFlYrRRkCJXyn6/bF8KWPx2zdjckQKAOCmq2IpsJkSW302BJAJ0Y//NoxCcf2qrO/sPGfLvdzfEiLEzR/DL+qXs3P8Ieez30gHIdp0uOPem/wggT0ji/10PnDEz/v/w1WoHCNITovkRqWcsP5b5mTqyroarVMp/CyLsqSFWO5A9Ro2lgSs96en/v/22qyasqh9iVY3CGYD/ZIoTHW3+2iG8cYq/cS/TVne44wGTS1d77dAANeut0r1o+LW+5ZAAmgjPlrAFDPrQJ5NregOgz4dqDtO/2a16hxM1+Oa/jd8U87cqqGQ7r6eyTvslJv5a+cq8CKYE2csbfJm9D1rxW//NoxHIjeurKNsLHNvz6pHF4ec16HihhwvJciBgVpp5QrgZ/7dM3Yp2FKvnKlRUkV5a/yQYeWz/noeBLUP2+3SqOox3PPJQ1C6z36iHCBs925oUHRFe6cpsFsP1n+rsuFhb+F7FwpFvXisHzH54RkeoxmxMPIlRMHbUTGF0FQMbkDor1N9/INL1Ei6Dg0r4QAUVyEP5FLqYpWyKbO7WzsbVCmXD4oHnoFNCoo5C7NqaWIlUwysNlRppgkEwFTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxK8lAu7CNsnLYlVVgg04AAQBbhjW+aHKgc1S0m9EIAYJE8MZIZiBpAs2pYD6VBIGq7y2Ch6Lv9m0wpBTayeBGeWdrYzIkS9kPbqwALC43t+BsRbk6oaFpuJbWoPUbPBcPsVJwUG2wvj20PTqc/Qv5T6E3cocrYzJTnRSf0VvEteQKxqnG4WKtg24Yg5gwAfWE0yTJ0siKjvIi9FyECqJ4WVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxMklIuKiTsqFcFVVVVVVVVVVVVVVVVVVVVVVVVVVgcj0bKvpu3l3X6UaGiU+q0dRrIi2udqF5gNb6WAWfmO64aXLUoByIX/Ll5UN7HeJ4Bn/IG1qgcCGdfICYp1ZBB0/Cx/jLr6GjrWRFA02Pg2/hw97t83o/S/VF1ONNkIUZnOj+b3Ej5BQIshIoZ8ecddhhB5loY8QRTunqIyr8Atq+WVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVaT70kYAU//NoxLcgouLKVsILMm1bhubn46EHDRsD5zL/gwcDYNJlNO9AADU3RveZGUCsmWFE7C8zCCABgaDHJx9I6p9fs7YdhTBbkvllBLIfba3y9iNFU5YV7exI/HYy/hCa4Shb0RAijeeu/u2bFbah57VD060Wd2Gs1iALIOIgaKJnJ6t914uCoaQ47uMe1V6xVv/ne50fb1la6LqdUTjbPv3Mv/qTdqVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVIJCBxLIFlKz8atK6JmXv//NoxNEnI6LCXsoLTxl5gIj2Gxp42wlpI/UAwU15UERloKEJpI7eysqXA5WQ/jUCwrLYdrSpVBf8kbEdNqLG8r56HU5afkjJqhrp9wvCbRZMvjpexcMCKjQp3h+McWuYC4Rz59fbuNv+Wlt+5xNkQvkHvlbqz9ylLMFMZxYEAiWZUf36L/fDKFLUM7K6HMOZwj4OG5lZIkEC5ooLN7+pVHbJWnlMQU1FVQCA6+/YUPNtqhIfb2YgYABYRHKYwPD6qhiIyvxrjpKoi1QDhY1DjwILn9OUGw9x//NoxNopcuae9svFMOICMF6voqz7hg0Hyvt5P1ptFO3Z5ACyyPSlc4MDZq9cvfAwACQsiRYE+lwhBCAcpEzxdhbaDqCnYmEDP2908/j6OC8gxzw8BsaPFJFh8pRZ00XrxdTXabcdwdaPZTTZgciqC4eHhBZsGUIunY2Pnr/j/lrq5EE55yzdLzOW3FaccgXIochS031NoHdbwMSF0BNwsKTqZpVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVWI625YSpZZb//NoxPoxUv51Qt5QvPup9RHFCBYejiQWmQiYS9buWh5aX08rnTGTbW/dnBwEaYhqRPO0RBm+7zhSMRDPNDtfUANCp86egI+KUu4oo57jZ+UOsRFYRLqJjcgJy3l35yIajdPk4Z6bypvuU+dyqb5atRR0g446D83EcvG/WzTF3GdvTe9rKWXR+QWt2LnKPFiZBvFFrrun7aiFboWbImxczMtiFypMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqIJGWd0AXWyT/yrtyPGIKxRi0hZGU//NoxNMniua2XsnNThgyyXDoiAKlsiGCUz85UsFBUMpOIvzYaOvG1P2pIu4fHgyT6OKswWJoM9RE97LSyE13goIix9HYZJdltgxKKIgrfci/0jUUUKbZfILmlIvM2yCspUm4VBj7O5vaJ3rRJvhJi8bZm4Y5+rzlhqxj/3LvJO9VUuxaO/5M6UvvnGLVspsI/6peaf7fNHS9avXk3WGvfy/rbZpMQU1FNC4wqqqqqqqqqqqqqgAq4AAu6calmMCMhOi4TQwV/n/WaXMBRjFlhXxZiBBFJGxE//NoxOAq4uaG3tJNDaZQ7L2b+mpYmBZBI0NMhYnoVhmSsMWKlv1l0hbdMYVT4LEsmHrXA1FoervND59pqJlVYnmglnxgffUETC5ShBHDZwzNa7aCKPs5/WHSd6zG+aQboyicCkJfaNy0fMGLkq5r7kMl38xjsklWwWq5nrpTZJ5to+9K/jJ+f3m1J/xLrKzoPV+n922S9wd+yExPDF0H9N0+UapMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxO4uY6pqNNsM9aqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgN11t0l332/pSoHoNvciuDUeqFRN0SKW9V2ERM1srQ5JOBEJtVQs+OYUZm6oY1lAQQCXxjX2qlKAgIEKwwEx7f//FVV6JhwyjM3Wb/4GUmBgIl1VJY6VdFzolS2WDqn4KyIi8tj++DQlDQld+CpU6We0Y+IlgrVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxKsdmhK6XlpGXlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVgdpSubf/7kaaFIzJref5kR+v6dBEfkZk7QgiIyGtr9hIhrxGZNPMiBkdn/9U/0Szs5QwMGQ6eq//6FRFI7OTLZZf/zJlYKCEZkyAm8VFv4szUL8VFv6lMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxIsVsvY9vgiHylVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV","jog":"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","joy":"//NoxAAkS6XAV08YAQGHAEqxMv7H4LYEcFgYRbCwLsg5c1tSIZMnFZEzd+/vgDFnEQQlRK76JQghN3A3gd9EKvu/EREoAldz09E64G8AxZoiJ/56IlCCCru57+nXfcW+gAACKAABOBu//7u5oBizQAAEKom56FUQq4cW8AxeiJ+56IieiJ13eO+hbvHfiIn6J9cWnP+OeHvgAHh7wAiqkVb21+2++/uz+Vg1OphHJDDKydpwGQKCCTWzCzk9O6Ops344SgRyy7ljwNUSD5KqpzL2P1DqeJDj//NoxDk7k/66X494Ap+owoTlIU6dNisZFHPqeBEUh7Ieimc71FDcVIpY1P9Q9v1Ko7p1Fi/YInvrDY5QokjJpQQXN+rm0Y6FtCfQwXAsGrP3zJRsiyX3HgRHlb5v9yraWJAUjXIaCoYR/xNb3Hu1q9D3D09PaJfV/e/nifbcPwIOtEsiTKtlQuEeWDILgwMmNQ4Dr3fz1j6zW8fe49PjV771/r/qdSLeICXOdzPZAztRbFiaBM8iagTRNQM4gRs68foqDAjlttsiBfwGQW0MjckmDgTnJn52//NoxBUxfBbCXcFgAHM6Zzpzs6Zm/zM/nbeZvvz25N/v7kL8B5PXvLdscJa9yHMxsuJVeQq5EhaWyoJAlFhxocBEERDZuV33G18lweRgslYNywSFrE3KRjGemb7EakmavTIoyvAeZD9nMibe04hXqykcomUcXrzjYtbNgaFelUzZwiWDwPjaspOrPWlxY+kWGMNcNy6O6EiMzWyQ1aTqsiduf780DsB6dDIBybxj49Sj7aZTdpxZR9eojpEfuVioeIl1SVgZYQwAADhQCUwbQFzTohmNGBWk//NoxBozikbTGPbGv9B8xQwvw6BkP0wBwUDBBAfMKYPowyAKjEDFTMGMQwwughzuC01kkIHcIvgdiGQj4yAGAAIVHl5NkMUDk9VblPSunUwQrqUFJ3sQaZe7UlNZcjLJXf5Su2qdg8TdtgDQUe1mJDr+cmLTr44Uc3SRHsQk9eX1rleNff75UlVFAQEvdBSk0Pgq8+HGAizYKJ4cFMezhRNYfk/i0Vxv+CuheN6DYq+C9NCvF/l/ywsWMn/jk7orxao2ZCsaERNKrFNASm4sEJjWZB4iNoCH//NoxBYt6tqbAu7WfHTTaGzaQCoAczGGQIxpSyMvU4/yepib6cOFkhETAwBBi8VRo6UHL3MomqkgdSXc4ATkAAQnbPzdA6bcFLw4Jo60qpYZay4pHbSR4lDqGrbxmpOZbYtEEE27buxmW+rA3Ajke+Kkl21zacj/5sbL9+wlG9RVkkEkBX/hMkhuyYbJ4//e00d/tKN2+Lhl3MutvO2LOH1uTmY+Q0quRQq45q7fTYAEP3KJ+xK1MDC4M5NMLtrnS5VoaGYAVHxLYsO2obur7KpMJyo0NOK///NoxCkwmt6FSNvTUHukUrMRN1+0tNLJ9JQyp0huAZZOzzAgKIAoage7ZrQztCNHF8aptILUH2q1KV7/jGHj2bX32NunvWnhuNa/G2BOzQ/CwwEbVTPilHigi4+N4esUa+PqNQm/h0gZAMb3FwoIREE1xREA4DAMbkxCSVoZRkliL/KnP1VatPGt2E25Se8GgeFyFwXAz1MfYRbSKNltN6TZgP7ePUqsQ4xpyVpKSUHbWdSC037PJRBMhmBQknH9lr4ezggEISyTqxn2WIdxIIcKjxzeB2BA//NoxDEiGj7OXsJFKiYDLualAGAQRbu0gA8VPumEb1cvYW21tzm+n6iFQ6yFHX+71OQWBCji0EC2Id+/uv8tk1VCXIOFChNA9o3/GAAciI2rVxd3bc9L3IUK3Tykn5xwss/h/RWGGjY17/W5/6nO4bIBIwZ+/jxlwEQKfJ/qlDH1tO9TW4hJmNF0T7KtlcnEkm55cCgRw51tcDQ3esGEIAGsrmMwYElNUnz67mhkUr8u5nTM3MoIRAZgw0EHMvkM75z/up22HzKuDNjIQrhn8u0alzQ4CRo+//NoxHMgQlbO3sMG6LZJdXQ17Ja/4k1J1bnpgmBiDfmTN+lTuCWAb5Ak8dAZBIgX6RzvJyhNN8/Bzlhm+FIgHKusKxcHUro0BSLJbmlmgsYIQMlj6co5KH1J+ONEMbK/fqdmezVPWnncmmgnK9PZ89/c9ppxc1lnG0k7zvzH+fG7////5H3/tDt4BEggtFO0EacJxVPnCTQTMoPhlAZJKYEFkTljlpZ3/9SHtcpupUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxL0k4mLKvovMnMatMm1eJTtZblDH6ReCgTju59xQ4FiJ9tRnp0zDmoo/4NH4WSfqnwvM+GA4c1p6LsNaK5ZkXR42/2fJcVDJPCZxwsWYDGOUPZwaiOj4vvNogSLSKzvIDJ3X7ehJHqolHPp9W9Pu3lLZ43scUHA4qaqFBhHqP/b3H7zjBI8bl0dDx8ubom1idrUII6cfUh9bhgAFi7nTGE1MQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV7s9qSnAVvHOynspFnD1Y//NoxMslsyLWVsvPDh8cHgGFkyLz8YCAymcXi99eYVGpbRVLETT+ZNR9zIYEi104SBxU3rUOyy7M8vPet90hOjyMnksKe/CQllyA4VfIFCyoTdI0PQ5rLDsQChs3DqsnjdrgwXm0QajcJOqy6dUyHrbnhIWeTRglY8afJ09JLPHx1HM1Y1yDUiUlpl4RfjufJcygmGqGf+VSKAzCYCJGTxcKiipMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqLPPJzREElS2qlDhHw//NoxNopSyK+TsMRDLXA71hGvcf8PsGPYY1+PCmIGvtSDFIcAci1TWsF4izbl/nlQr54UtLKV1lafqhYySAMWYW24qj7ra2iW0/LHSapIghCVxiwrSyQHNw8Ef9jvjc78aD8W10Kc+hv8FLS+9d9j/4GxcXijRUqIjZ1Gmqui/EQ9dOPXjFypiyA7IHlD0FOu+m/k2jpd0m2K/6BzVYUnTce1VVCjBBKgNDOMxMtGMheM6CL8tarEgcsgYIC6C63QAKwWIKUNgYSSkiwTjHa2b6DwGey5tHh//NoxNgoyyLKXsPRJnHZ+7EXYXdc6DabosP4ObG/mE0//Z2rO/iGTnWM1RI6cXeugJoF8nk7EP4LcTCd/URUyVFClXx4j/VOnpoh+ImZsUz0Hs8kjM5G4Hy21Fpn1F0klvXizGFL4WHp5Ravo5dTw3KzN4huaq2g3ivVstF45nkaNVRKt9bwQrNDK0IsXZxYLLCmKyIQkk/U0NZlrPQ49ER7/IMoThOsYnqVTEGMhCNAM70ujNA7JxVoslnqXJZI9ZcSA3geExclGmMKSbRlQQSkd61cCeHj//NoxP80UxqORNPTPD1pKEGR3zXqGm/dmi6/7Lr/FLf/suv+wM2/731b2UiHOXjMBQi4tHbyoANS9NS7aQqAbybbKCOE9H68qSMriQtDyGh6oV26PTTfdZULkRNuLlCpLXXRT3F2iEljVoAsTcuBbAJGmQDlhsM0oSmhUa6ZtDKdE8BNLWIqIoRIyJMz1nUFRAhjDNzDSGozLPexY0oKDmNtDqoCggMRdpK8qSmOQGhGBImLRbKYOEgJVfSQ5FuzIDQoB2dsVfxDmpJ/bVI4aQN7W7ktoM9Y//NoxPYwSvqJpNPS/FJDs7hBJN4VsIK4dwrUUUuDjvd+BV9D/b1kvyqdmYOA0wTqpkBzj+AeSlWBZy1LiSlxJ4OBBCap0/B6DqN8sKhY40FFKpwisTbaaHO9YXrAyWixpNafK1tgRLsiuYVXSO6YTrjNaTQ0yHUJSmkPpghzqxmVVp3Cdth4Y4Tk52vLIkpIUGNM47jTXnAxkOmb1qGNqo/RV8V6qkxBTUU0LjCqqqqqqqqqqqqqqqqqqkiBldwAD191LpUBHDciyN9XHmQYjV7I4tQs9NkF//NoxP8zEwp+QNifKIEuwN6DSYSmjNKwUCIwTmHzUDKLe8Xx8dxwrF/claY2penqumkMV/mh1e+zNpmbPTXJTKJjdjHG5WbLgCl6dxOVhdUyWmRLWQLxQbC7FrRyo36IRk716W25V42wSiH5pHamKTPQPwkoBKS6BhMCSOgjyM3qmJJlkMqoJYcXBh9GwRWKnxEXeI00U0jfzhxJUsoyWG2gQDVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NoxOgs6vKFtNMNGFVVaSgr110bjdvdTOUuEkDU6lhouj6UVA84dRi4JjMmH2zi4Bgu7GBkOTJvVQ5Fhg9WJIta82TdSlgp6aYZTphY+GtGKFrYYeUpLB9QzYabLm80osTl1V9/el2k+tNK1zTVTE0jTHNcNdps0rquv9d8f991cNrEPQty1M6S3NkiAcKtY2kuGjqu4u+UIJytI2wQsNJixZpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxMklO4q2XsMQUqqqqqqqqqqqqqqqqqqqqqqqqkL5JZLG43LmDVSpUSYrjRdNjSy0wCLUAjFonboKqsO3Ko3KmZZy//M3buYz0N1bRxVHKg8OjAYplOHRVA85ejh0YLFgCJgVDGVjVQGEWNm6saxkepUNUyloZQ6xSoZyshv//QyOjlGOUtSoLKweV6h1kNKpUeXMhvzIa3UsqC0NesJuSSpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NoxLkhI76FvnmKdqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq","juice":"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","sob":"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","J":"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41mygMKbjRBkqHDvMIidpRQ71j/W+VPR+odEx8RGC9qsnuRkmnR1QqWIPsYaFrXwTd/9tv/UjNJMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqhAggPJ9IgFvvS2vacEyMkWGxi9cVXM+//NoxLEfKvbCXsMLBjBCRFBiqMGBdJD5QVMSAZMyhHa7hftSxctz95qy4VLs9ayXqDyhCfM9R2eNrrSPGdv5RqO3XsnddVcTHUJUtCwJIBJCKFjDFYydKI7ZOoJiEB4rNUVlDpedcbLlTa1abFbUpdVQu3iJ14XcPi2giiZR3Cj531if5HisJ9sGMbubEUNDHKJH39rJo8B9apdJozLzonGA2ioACAAKaBLrMXcBiBxQmbiXmAgaa7vDhWbsChcFRLclyDAT4BC6BjtTdK2FrlJy0pjSbfDq//NoxOIrUx6K/NLHPKVPMk+oMC8TO7wWD0rnVfjsMT7pa0m/jUnx/TGPvFq7xakGBEhPGpOkzJAPkekCiTdgO8skybipPNIKYkwYhMA6CHF8di0NyGqEcXQhDEanXSmn2yN2I7ySsHV6Lhigtto0Z6s1c6r0JlZZYMkbWY9nzbrMv1nFZbxb/Lt6xUngR7skO8HxswKXhxybDDVi0Rf4iZvTQTNmhZU9AAxBRSCEAHmAMBUF4wEESDAIBKMTUd7kaNPMCAwZxWjHhFwIAGW4ykwegMDEzJcH//NoxP8zux5qUVt4AICkv/RR0QpRlKRQS2U8w6lw2aIOZEEYBGDi1G1liMM75l7NlkN6nwvjXOWnS/X/74QfEmEwBTar2c31cnX//+06HxCGFQ6TyhxoRdd/XdZCkKWVCwX////wGMOKiFURvWRg55pWpuZh75RZFUIhAPYtcxhkEEzKBQYDCoD62W9b1d2w9RQwQ0eWmJfGbCDRsiQocQANMg2NCeQqC4BSlIlpqqqdLoqZLZTIXbzLXf/KrvlasY0KNKUEBZYSElnDFJCEKZUsNIDDujHi//NoxPtR48YtlZ7QAAVImwBgAu4UbprCGV5SpB5uLXF/Nap19K29////3vV3fNeXEirNnpV4vVxspJMQFEYo4dJLHHWxJ3ccXDW5qt2a1TV5VayxlUurRqGlZiudpOORg3RNRwqgSYFUcR2iao8SUTFwP40ixHqJqjj9OmZPGkomtDUnme1ftVc0jJxLDktkjLVjVv////+/v//////5nKpjktNI4cSYBAKwUAhLAxEjPolskXIo5SVPO///////9tY5LZIyxJiRLTSKLHT/63vPmfVbKLmo//NoxH4h8vVxn88wAOHEqc0edV+WPFVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"},
 in:guidedUnits.get(19).wordAudio.in,on:guidedUnits.get(19).wordAudio.on,at:guidedUnits.get(19).wordAudio.at,wash:guidedUnits.get(28).wordAudio.wash}
