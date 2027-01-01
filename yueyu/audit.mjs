// 在仓库根目录运行 node yueyu/audit.mjs。仅在完成文本复核后添加 --freeze 更新快照。
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {lessons} from './course.js'
import {volumes} from './volumes.js'
import {drills} from './drills.js'
import {catalog} from './data.js'
import {sampleLines} from './notebook.js'
const path=name=>new URL(name,import.meta.url)
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
const source=readFileSync(path('study.js'),'utf8')
const [onsets,rimes]=['initials','finals'].map(name=>new Set(source.split('const '+name+' = [')[1].split(']')[0].match(/[a-z]+/g)))
const vocabulary=new Set(),patterns=new Set(),examples=new Set()
const sounds=new Map(),readings=new Map(),summary=[]
const nonempty=x=>typeof x==='string'&&x.trim().length>0
const pair=x=>Array.isArray(x)&&x.length===2&&x.every(nonempty)
const han=x=>x.match(/\p{Script=Han}/gu)||[]
const changes=new Set(['間尺','記得帶間尺。','郵局','消防局','街市隔籬係郵局。'])
let syllables=0,wordCount=0,exampleCount=0
function inspect(entry,ref,course=false){
  assert(entry.length===4&&entry.every(nonempty),ref)
  const [text,simple,jyutping]=entry
  const chars=han(text),parts=jyutping.split(' ')
  assert.equal(chars.length,parts.length,ref)
  assert.equal(han(simple).length,parts.length,ref)
  if(course)syllables+=parts.length
  parts.forEach((s,i)=>{
    const letter=chars[i]
    assert(/^[a-z]+[1-6]$/.test(s),ref+' '+s)
    const stem=s.slice(0,-1)
    assert(['',...onsets].some(x=>stem.startsWith(x)&&rimes.has(stem.slice(x.length))),ref+' '+s)
    if(/[ptk][245]$/.test(s))assert(changes.has(text)&&['尺cek2','局guk2'].includes(letter+s),ref+' '+s)
    if(!course)return
    if(!readings.has(letter))readings.set(letter,new Map())
    const map=readings.get(letter)
    if(!map.has(s))map.set(s,text)
  })
  const key=[text,jyutping]
  const id='yue-'+digest(key).slice(0,16)
  if(!sounds.has(id))sounds.set(id,{id,text,jyutping,locale:'yue-HK',status:'pending',refs:[]})
  const saved=sounds.get(id)
  assert.deepEqual([saved.text,saved.jyutping],key)
  saved.refs.push(ref)
}
assert.equal(lessons.length,72)
assert.equal(volumes.length*6,lessons.length)
for(const [i,l] of lessons.entries()){
  const n=i+1
  assert(['title','goal','tip','compare','end'].every(k=>pair(l[k])),String(n))
  assert(l.words.length>=4&&l.examples.length>=2&&l.quiz.length===2)
  assert(l.quiz.every(q=>q.length===4&&q.every(pair)&&q[1].every((v,k)=>v!==q[2][k])))
  assert(drills.some(d=>d.n===n))
  if(i>=12)assert(l.patterns.length===4&&l.words.length===12&&l.examples.length===4)
  l.words.forEach((row,j)=>{
    inspect(row,'lesson-'+n+'/word-'+(j+1),true)
    vocabulary.add(row[0]);wordCount++
  })
  l.examples.forEach((row,j)=>{
    inspect(row,'lesson-'+n+'/example-'+(j+1),true)
    examples.add(row[0]);exampleCount++
    if(l.patterns){
      const frame=l.patterns[j]
      assert(pair(frame))
      frame.forEach((v,k)=>{
        const [left,right,...extra]=v.split('＿＿')
        assert(!extra.length&&row[k].startsWith(left)&&row[k].endsWith(right)&&row[k].length>left.length+right.length)
        if(j<2)assert.equal(v.replace('＿＿',l.quiz[j][1][k]),row[k])
      })
      patterns.add(frame[0])
    }
  })
  summary.push([n,l.title[0],l.words.length,l.examples.length,l.patterns?.length||0,l.quiz.length,drills.filter(d=>d.n===n).length])
}
assert(vocabulary.size>=700&&vocabulary.size<=900&&patterns.size>=200)
for(const [ref,v] of Object.entries({...catalog.words,...catalog.sentences}))
  inspect([v.hant,v.hans,v.jyutping,v.meaning],ref)
for(const d of drills)if(d.voice)inspect(d.voice,'practice/'+d.id)
for(const [i,line] of sampleLines.entries()){
  inspect([line.text,line.simple,line.jyutping,line.meaning],'original/'+i+'/written')
  inspect([line.spoken,line.spokenSimple,line.spokenJyutping,line.meaning],'original/'+i+'/spoken')
}
const requests=[...sounds.values()]
const poly=[...readings].filter(([,m])=>m.size>1)
const manifest={version:1,entries:{},status:'pending',requests}
const totals={lessons:lessons.length,wordCount,uniqueWords:vocabulary.size,exampleCount,uniqueExamples:examples.size,patterns:patterns.size,syllables,variableReadings:poly.length,quiz:summary.length*2,drills:drills.length,refs:requests.reduce((s,r)=>s+r.refs.length,0),audio:requests.length}
const freeze={version:1,totals,content:digest({lessons,volumes,drills,sampleLines,catalog}),audio:digest(requests)}
const report=['# 第五阶段内容校验','',
 '本表按课程实际数据生成。词汇按繁体词面去重，句型按明确标出替换位的繁体框架去重。前十二课未标位的例句不计入句型。独立例句按完整繁体原文统计。','',
 '每条词句校验繁简汉字数、拼音音节数、声韵和调号。普通话释义检查非空，语义仍需人工把关。音频按繁体文本和粤拼共同去重，只纳入课程、首页、练习听读及原创短诗的书面和口语版本。不读取用户导入内容。','',
 '| 课 | 课题 | 词卡 | 例句 | 明示句型 | 随堂题 | 练习库 |','|---:|---|---:|---:|---:|---:|---:|',
 ...summary.map(r=>'| '+r.join(' | ')+' |'),
 '| 合计 | 12 卷 | '+[wordCount,exampleCount,patterns.size,totals.quiz,drills.length].join(' | ')+' |','',
 '## 同一字在课程中出现不同读音的语境','',
 '本表包括词汇变调和语气变化，不等同于词典中所有多音字。每个读音列出一个实际例子。入声常见调号为 1、3、6，口语变调另外核查。间尺的尺和邮局、消防局的局保留口语变调。','',
 ...poly.map(([ch,map])=>'- '+ch+'　'+[...map].map(([j,x])=>j+'（'+x+'）').join('、')),''].join('\n')
for(const [name,content] of [['audio-manifest.json',JSON.stringify(manifest,null,2)+'\n'],['content-lock.json',JSON.stringify(freeze,null,2)+'\n'],['CONTENT_AUDIT.md',report]]){
  if(process.argv.includes('--freeze'))writeFileSync(path(name),content)
  else assert(readFileSync(path(name),'utf8')===content,name+' 與校驗快照不符')
}
console.log(totals)
