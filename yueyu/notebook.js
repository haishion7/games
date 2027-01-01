import {songs} from './songs.js'
import {today,updateRecord} from './drills.js'

export const sampleLines=[
  {text:'誰在窗邊等雨停？',simple:'谁在窗边等雨停？',jyutping:'seoi4 zoi6 coeng1 bin1 dang2 jyu5 ting4',meaning:'谁在窗边等雨停？',word:'誰',gloss:'谁，口语常说「邊個」',grammar:'誰是問人的主語，放在句首。',literary:'用問句開場，先讓人看見窗邊的身影。',spoken:'邊個喺窗邊等雨停呀？',spokenSimple:'边个喺窗边等雨停呀？',spokenJyutping:'bin1 go3 hai2 coeng1 bin1 dang2 jyu5 ting4 aa3'},
  {text:'小巷為何亮如晝？',simple:'小巷为何亮如昼？',jyutping:'siu2 hong6 wai6 ho4 loeng6 jyu4 zau3',meaning:'小巷为什么亮得像白天？',word:'為何',gloss:'为什么，口语常说「點解」',grammar:'為何問原因，口語把點解放在形容詞前。',literary:'「如晝」把夜色與白天相比，突出巷子的明亮。',spoken:'條巷點解咁光嘅？',spokenSimple:'条巷点解咁光嘅？',spokenJyutping:'tiu4 hong6 dim2 gaai2 gam3 gwong1 ge2'},
  {text:'一盞燈不肯睡。',simple:'一盏灯不肯睡。',jyutping:'jat1 zaan2 dang1 bat1 hang2 seoi6',meaning:'一盏灯迟迟不肯睡去。',word:'不',gloss:'否定意愿，口语用「唔」',grammar:'不放在肯前面。口語用唔肯，睡覺常說瞓覺。',literary:'把燈寫成不肯睡的人，回應上一句的疑問。',spoken:'盞燈仲唔肯瞓。',spokenSimple:'盏灯仲唔肯瞓。',spokenJyutping:'zaan2 dang1 zung6 m4 hang2 fan3'}
]
const variants=[
  ['谁是问人的主语，放在句首。','用问句开场，先让人看见窗边的身影。','谁','谁，口语常说「边个」'],
  ['为何问原因，口语把点解放在形容词前。','「如昼」把夜色与白天相比，突出巷子的明亮。','为何','为什么，口语常说「点解」'],
  ['不放在肯前面。口语用唔肯，睡觉常说瞓觉。','把灯写成不肯睡的人，回应上一句的疑问。','不','否定意愿，口语用「唔」']
]
sampleLines.forEach((row,i)=>{[row.grammarSimple,row.literarySimple,row.wordSimple,row.glossSimple]=variants[i]})
export const labels={
  text:['原文','原文'],simple:['簡體原文','简体原文'],jyutping:['粵拼','粤拼'],meaning:['普通話釋義','普通话释义'],
  word:['重點詞','重点词'],gloss:['詞義','词义'],grammar:['語法','语法'],literary:['文學表達','文学表达'],
  spoken:['口語改寫','口语改写'],spokenSimple:['簡體口語','简体口语'],spokenJyutping:['口語粵拼','口语粤拼'],
  wordSimple:['簡體重點詞','简体重点词'],glossSimple:['簡體詞義','简体词义'],grammarSimple:['簡體語法','简体语法'],literarySimple:['簡體文學表達','简体文学表达']
}
export function normalizeLine(input){
  if(typeof input==='string')input={text:input}
  if(!input||typeof input.text!=='string'||!input.text.trim())throw Error()
  const row={}
  for(const key of Object.keys(labels)){
    const v=input[key]??''
    if(typeof v!=='string'||v.length>1200)throw Error()
    row[key]=v.trim()
  }
  return row
}
export function parseLines(text,json){
  const source=text.replace(/^\uFEFF/,'').trim()
  const data=json?JSON.parse(source):source.split(/\r\n?|\n/).filter(s=>s.trim())
  const rows=Array.isArray(data)?data:data?.lines
  if(!Array.isArray(rows)||!rows.length||rows.length>500)throw Error()
  return rows.map(normalizeLine)
}

// 每個使用者和曲目使用獨立鍵。匯入文字、標注及複習卡不進入帳戶請求。
export async function openNotebook(identity){
  const books=new Map()
  const key=id=>identity+'/'+id
  let db
  try{
    db=await new Promise((resolve,reject)=>{
      const request=indexedDB.open('yueyu-notes',1)
      request.onupgradeneeded=()=>request.result.createObjectStore('books')
      request.onsuccess=()=>resolve(request.result)
      request.onerror=request.onblocked=()=>reject(Error())
    })
    const tx=db.transaction('books')
    const store=tx.objectStore('books')
    for(const id of ['demo',...songs.map(s=>s.id)]){
      const read=store.get(key(id))
      read.onsuccess=()=>{if(read.result)books.set(id,read.result)}
    }
    await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onabort=reject})
  }catch{db=null}
  function book(id){
    if(!books.has(id))books.set(id,{lines:id==='demo'?structuredClone(sampleLines):[],index:0,star:false,updated:0})
    return books.get(id)
  }
  function put(id){
    if(!db)return false
    const fail=()=>{
      db=null
      document.querySelector('#warning').textContent='本機儲存失敗，請先備份。'
    }
    try{
      const tx=db.transaction('books','readwrite')
      tx.onabort=fail
      tx.objectStore('books').put(book(id),key(id))
      tx.commit?.()
      return true
    }catch{fail();return false}
  }
  function cards(){
    const list=[]
    for(const [id,b] of books) b.lines.forEach((line,i)=>{
      if(!line.review)return
      list.push({id,i,line,due:line.review.due<=today(),answer(ok){
        line.review=updateRecord(line.review,ok)
        put(id)
      }})
    })
    return list
  }
  return {books,book,put,cards,available:()=>!!db}
}
