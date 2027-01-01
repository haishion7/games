import { lessons } from './course.js'

// 題號獨立於畫面排序。每組選項的首項是參考答案，顯示時打亂。
export const modes = [
 ['聽音選圖','听音选图'],['聽音選詞','听音选词'],['聲調辨析','声调辨析'],
 ['音節拼讀','音节拼读'],['詞義配對','词义配对'],['粵拼配對','粤拼配对'],
 ['跟讀錄音','跟读录音'],['句子排序','句子排序'],['填詞及助詞','填词及助词'],
 ['普通話轉粵語','普通话转粤语'],['粵語理解','粤语理解'],['情景對話','情景对话'],
 ['識字','识字'],['閱讀理解','阅读理解'],['每日複習','每日复习']
]
export const skills = [['聽力','听力'],['詞彙','词汇'],['語法','语法'],['閱讀','阅读']]
export const topics = [['人物','人物'],['日常','日常'],['出行','出行'],['交流','交流']]
export const grammar = [['代詞','代词'],['判斷與否定','判断与否定'],['語序','语序'],['體貌','体貌'],['疑問','疑问'],['語氣','语气']]
export const sounds = [['聲母','声母'],['韻母','韵母'],['入聲','入声'],['聲調','声调'],['拼讀','拼读']]
const themes = [0,0,1,1,2,3,1,0,1,1,2,3]
const phonetics = [0,0,1,2,3,4]
export const drills = []
function add(id,mode,n,data) {
  drills.push({id,mode,n,topic:themes[n-1]??[0,0,1,1,1,2,1,3,3,3][Math.floor((n-13)/6)],grammar:null,sound:null,
    skill:[0,0,1,1,1,1,null,2,2,2,3,2,3,3][mode],...data})
}
function others(rows,key) {
  return [...new Set(rows.slice(1).map(x=>x[key]).filter(v=>v!==rows[0][key]))].slice(0,2)
}
lessons.forEach(({words,examples,quiz},i)=>{
  const n=i+1
  const word=words[0]
  const answer=word[2].split(' ')[0].slice(-1)
  if(n>12) quiz.forEach(([prompt,yes,no,note],k)=>{
    const grammar=/(我哋|佢哋|你哋|細佬|家姐)/.test(prompt[0])?0:/係|唔係|喺|冇/.test(prompt[0])?1:/緊|咗|未|過/.test(prompt[0])?3:/？/.test(prompt[0])?4:/喇|啦|呀/.test(prompt[0])?5:2
    add('context'+n+'-'+k,8,n,{prompt,options:[yes,no],note,grammar})
  })
  add('tone'+n,2,n,{sound:3,prompt:[word[0]+' · 首字是第幾調？',word[1]+' · 首字是第几调？'],options:[answer,...'123456'.split('').filter(x=>x!==answer)],note:[word[2],word[2]]})
  add('spell'+n,3,n,{sound:4,parts:examples[0][2].split(' '),prompt:examples[0],note:[examples[0][3],examples[0][3]]})
  words.forEach((row,j)=>{
    const rotated=[...words.slice(j),...words.slice(0,j)]
    const tag= /[ptk][136]/.test(row[2])?2:phonetics[i]
    add('meaning'+n+'-'+j,4,n,{prompt:row,options:[row[3],...others(rotated,3)],note:[row[2],row[2]]})
    add('jyut'+n+'-'+j,5,n,{prompt:row,options:[row[2],...others(rotated,2)],note:[row[3],row[3]],sound:tag??4})
  })
  add('repeat'+n,6,n,{prompt:examples[0],voice:examples[0],sound:4})
  add('understand'+n,10,n,{prompt:examples[0],options:[examples[0][3],examples[1][3]],note:[examples[0][2],examples[0][2]]})
  add('wordAudio'+n,1,n,{voice:word,options:words.slice(0,3),note:[word[2]+' · '+word[3],word[2]+' · '+word[3]]})
})
// 以普通話語境限定空格，只提供意思不同的選項。
const blanks=[
  ['＿＿怕凍。','＿＿怕冻。','我怕冷。','我','佢'],
  ['＿＿去公園。','＿＿去公园。','我们去公园。',['我哋','我哋'],'佢哋'],
  ['你有＿＿書？','你有＿＿书？','你有没有书？','冇','唔'],
  ['我＿＿書，佢飲茶。','我＿＿书，佢饮茶。','我看书，他喝茶。','睇',['飲','饮']],
  ['你去＿＿？','你去＿＿？','你去哪儿？',['邊度','边度'],['邊個','边个']],
  ['好耐＿＿見。','好耐＿＿见。','好久不见。','冇','有'],
  ['我＿＿去買嘢。','我＿＿去买嘢。','我明天去买东西。',['聽日','听日'],['尋日','寻日']],
  ['佢＿＿屋企。','佢＿＿屋企。','他在家。','喺',['係','系']],
  ['佢高＿＿我。','佢高＿＿我。','他比我高。',['過','过'],'畀'],
  ['佢去＿＿香港。','佢去＿＿香港。','她曾经去过香港。',['過','过'],['緊','紧']],
  ['你食咗＿＿？','你食咗＿＿？','你吃了没有？','未','唔'],
  ['得兩蚊＿＿。','得两蚊＿＿。','才两块钱而已。','啫','咩']
]
blanks.forEach(([hant,hans,context,yes,no],i)=>{
  add('blank'+(i+1),8,i+1,{grammar:[0,0,1,null,4,1,null,1,2,3,4,5][i],
    prompt:[hant+'（'+context+'）',hans+'（'+context+'）'],options:[yes,no],
    note:[hant.replace('＿＿',Array.isArray(yes)?yes[0]:yes),hans.replace('＿＿',Array.isArray(yes)?yes[1]:yes)]})
})
add('picture',0,3,{voice:['書','书','syu1','书'],options:['📖','☂️','🍎'],note:['書 · syu1','书 · syu1']})
add('rain',0,10,{voice:['雨遮','雨遮','jyu5 ze1','雨伞'],options:['☂️','🍎','🍵'],note:['雨遮 · 雨傘','雨遮 · 雨伞']})
add('morning',1,6,{voice:lessons[5].words[3],options:[['多謝','多谢'],['早晨','早晨'],['唔該','唔该']],note:['多謝 · do1 ze6','多谢 · do1 ze6']})
add('pronouns',1,2,{voice:lessons[1].words[2],options:[lessons[1].words[2],...lessons[1].words.slice(0,2)],note:['佢哋 · 他們','佢哋 · 他们'],grammar:0})
add('compare',7,9,{grammar:2,prompt:['他比我高','他比我高'],parts:['佢','高',['過','过'],'我'],note:['比較對象放在過後面。','比较对象放在过后面。']})
add('gift',7,9,{grammar:2,prompt:['把书给我','把书给我'],parts:['畀','本',['書','书'],'我'],note:['物件放在人前面。','物件放在人前面。']})
add('aspect',8,10,{grammar:3,prompt:['我食＿＿飯。（正在吃）','我食＿＿饭。（正在吃）'],options:[['緊','紧'],'咗',['過','过']],note:['緊表示正在進行。','紧表示正在进行。']})
add('particle',8,12,{grammar:5,prompt:['你唔知＿＿？（意外反問）','你唔知＿＿？（意外反问）'],options:['咩','啫'],note:['咩可以表達意外。','咩可以表达意外。']})
add('where',9,5,{grammar:4,prompt:['你去哪儿？','你去哪儿？'],accept:['你去邊度','你去边度','你去邊','你去边','你去邊處','你去边处','你去邊樹','你去边树','你去邊度呀','你去边度呀','你去邊度啊','你去边度啊'],note:['你去邊度？ · nei5 heoi3 bin1 dou6','你去边度？ · nei5 heoi3 bin1 dou6']})
add('we',9,2,{grammar:0,prompt:['我们','我们'],accept:['我哋','我地'],note:['常用寫法是我哋。','常用写法是我哋。']})
add('hello',11,6,{prompt:['朝早見到鄰居，點打招呼？','朝早见到邻居，点打招呼？'],options:['早晨','晚安'],note:['朝早即早上。','朝早即早上。']})
add('reply',11,11,{grammar:4,prompt:['朋友問「食咗未？」你還沒吃。','朋友问「食咗未？」你还没吃。'],options:['未食','食咗'],note:['未放在動詞前。','未放在动词前。']})
add('loc',12,8,{grammar:1,prompt:['辨認表示位置的字','辨认表示位置的字'],options:['喺',['係','系'],'咁'],note:['喺 · hai2 · 在','喺 · hai2 · 在']})
add('they',12,1,{grammar:0,prompt:['哪個字表示「他或她」？','哪个字表示「他或她」？'],options:['佢','你','我'],note:['佢 · keoi5','佢 · keoi5']})
add('story',13,7,{prompt:['阿晴尋日買咗書，聽日去公園睇。佢幾時睇書？','阿晴寻日买咗书，听日去公园睇。佢几时睇书？'],options:[['聽日','听日'],['尋日','寻日'],'今日'],note:['尋日買，聽日先睇。','寻日买，听日先睇。']})
add('visit',13,8,{prompt:['阿樂喺屋企。阿晴去咗茶樓。邊個冇出街？','阿乐喺屋企。阿晴去咗茶楼。边个冇出街？'],options:[['阿樂','阿乐'],'阿晴'],note:['屋企就是家。','屋企就是家。']})

export function today(date=new Date()){
  return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
}
export const intervals=[1,3,7,14,30]
export function updateRecord(previous,ok,day=today()){
  const r=previous||{hits:0,tries:0,step:-1}
  if(!ok) return {...r,wrong:true,tries:r.tries+1,due:day,step:-1}
  const step=r.due>day?r.step:Math.min(r.step+1,4)
  return {hits:r.hits+1,tries:r.tries+1,step,wrong:false,due:r.due>day?r.due:day+intervals[step]}
}
export function validatedRecords(source){
  const clean={}
  for(const d of drills){
    const r=source?.[d.id]
    if(!r) continue
    if(d.skill===null||![r.hits,r.tries,r.due,r.step].every(Number.isSafeInteger)||
      r.hits<0||r.hits>r.tries||r.tries>1e8||r.due<0||r.due>1e6||r.step< -1||r.step>4||
      typeof r.wrong!=='boolean'||r.wrong!==(r.step===-1)) throw Error()
    clean[d.id]={hits:r.hits,tries:r.tries,step:r.step,due:r.due,wrong:r.wrong}
  }
  return clean
}
