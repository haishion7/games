import { volumes,volumeTitle } from './volumes.js'
import {lessons} from './course.js'
import {bindSpeech} from './speech.js'

const initials = ['b p m f d t g k','n l ng h gw kw w z c s j']
const soundExamples = [
  ['包 baau1、拋 paau1、米 mai5、飯 faan6、刀 dou1、拖 to1、街 gaai1、開 hoi1。','包 baau1、抛 paau1、米 mai5、饭 faan6、刀 dou1、拖 to1、街 gaai1、开 hoi1。'],
  ['你 nei5、梨 lei4、牙 ngaa4、海 hoi2、瓜 gwaa1、跨 kwaa3、話 waa6、早 zou2、草 cou2、三 saam1、人 jan4。','你 nei5、梨 lei4、牙 ngaa4、海 hoi2、瓜 gwaa1、跨 kwaa3、话 waa6、早 zou2、草 cou2、三 saam1、人 jan4。']
]
const finals = [
  'aa a e i o u oe yu', 'm ng',
  'aai aau ai au ei eu iu oi ou ui eoi',
  'aam aan aang am an ang em en eng im in ing on ong um un ung oeng eon yun',
  'aap aat aak ap at ak ep et ek ip it ik ot ok up ut uk oet oek eot yut'
]
const tones = [
  ['詩','诗','si1',5,5], ['史','史','si2',3,5], ['試','试','si3',3,3],
  ['時','时','si4',2,1], ['市','市','si5',1,3], ['事','事','si6',2,2]
]
const number = n => String(n).padStart(2,'0')
export const idFor = n => 'lesson-' + number(n)
export const validIds = lessons.map((_,i) => idFor(i+1))
export function study({n, review, settings, progress, save, t, solved}) {
  const root = document.querySelector('main')
  const tr = pair => t(...pair)
  const done = progress.completed
  const count = () => done.length + ' / ' + lessons.length
  const next = lessons.findIndex((_,i) => !done.includes(idFor(i+1))) + 1
  const link = i => '#' + (review?'review':'lesson') + i
  if (!n) {
    const row = (lesson,i) => `<a href="${link(i+1)}"><span>${number(i+1)}</span>
      <strong>${tr(lesson.title)}</strong><b aria-label="${done.includes(idFor(i+1))?t('已完成','已完成'):t('未完成','未完成')}">${done.includes(idFor(i+1))?'✓':'›'}</b></a>`
    const rows = lessons.map(row)
    root.innerHTML = `<header class="shelf"><div><small>${t('已完成','已完成')} · ${count()}</small>
      <h1>${review?t('課後複習','课后复习'):t('粵語十二卷','粤语十二卷')}</h1>
      <a class="go" href="${link(next||1)}">${review||!next?t('開始複習','开始复习'):t('繼續學習','继续学习')} →</a>
      </div><img src="./street.svg" alt=""></header>
      <label class="jump">${t('跳至','跳至')}<select id="volume">${volumes.map((v,i)=>`<option value="${i}">${volumeTitle(i,t)}</option>`).join('')}</select></label>
      <div class="volumes">${volumes.map((v,i)=>
        `<div><h2 tabindex="-1" id="book${i}"><svg aria-hidden="true" viewBox="0 0 48 48"><path d="${v[2]}"/></svg>${volumeTitle(i,t)}</h2>${rows.slice(i*6,i*6+6).join('')}</div>`).join('')}</div>`
    const jump=root.querySelector('#volume')
    jump.insertAdjacentHTML('afterbegin',`<option value="" selected disabled>${t('選擇一卷','选择一卷')}</option>`)
    jump.onchange=()=>{
      const header=root.querySelector('#book'+jump.value)
      header.focus()
      header.scrollIntoView()
      jump.value=''
    }
    return
  }
  const lesson = lessons[n-1]
  const id = idFor(n)
  const tags = text => `<div class="tags">${text.split(' ').map(x=>`<span>${x}</span>`).join('')}</div>`
  function chart() {
    if (n<=2) return tags(initials[n-1]) + '<p>'+tr(soundExamples[n-1])+'</p>' + (n===2 ? t('另有零聲母，如「愛」oi3。部分地區或說話者會把 n 讀作 l，或省去開頭的 ng。本課以 nei5、ngo5 作示範。','另有零声母，如「爱」oi3。部分地区或说话者会把 n 读作 l，或省去开头的 ng。本课以 nei5、ngo5 作示范。') : '')
    if (n===3) return tags(finals[0]) + t('另記韻腹 eo（如水 seoi2）及成音節鼻音','另记韵腹 eo（如水 seoi2）及成音节鼻音') + tags(finals[1])
    if (n===4) return `<details><summary>${t('展開韻母表（含少見韻）','展开韵母表（含少见韵）')}</summary>`+
      [t('複元音','复元音'),t('鼻音韻尾','鼻音韵尾'),t('入聲韻尾','入声韵尾')].map((label,i)=>label+tags(finals[i+2])).join('')+'</details>'
    if (n===5) return `<div class="tones">${tones.map(([a,b,j,start,end])=>
      `<div><svg viewBox="0 0 60 48" aria-hidden="true"><path d="M4 8h52M4 24h52M4 40h52" stroke="#cad8d1" stroke-width="1"/>
      <path d="M6 ${48-start*8} L54 ${48-end*8}"/></svg>${t(a,b)} ${j}<br>${start} → ${end}</div>`).join('')}</div>`+
      t('線從左往右讀，5 最高，1 最低。數字表示相對音高。','线从左往右读，5 最高，1 最低。数字表示相对音高。')
    return ''
  }
  const cards = lesson.words.concat(lesson.examples)
  function card(item,index) {
    const [, ,jyutping,meaning] = item
    const syllables = jyutping.split(' ')
    const text = settings.spelling==='hide' ? tr(item) : tr(item).replace(/\p{Script=Han}/gu, c =>
      `<ruby>${c}<rt>${syllables.shift()}</rt></ruby>`)
    return `<div class="entry"><div><div lang="yue">${text}</div>
      ${settings.meaning==='show'?`<div class="meaning" lang="zh-Hans">${meaning}</div>`:''}</div>
      <button data-say="${index}" aria-label="${t('朗讀','朗读')+tr(item)}">${t('聽','听')}</button></div>`
  }
  const heading = tr(lesson.title)
  document.title = heading + ' · ' + document.title
  root.innerHTML = `<div class="course"><small>${t('第','第')}${number(n)}${t('課','课')} · ${count()}</small>
    <h1>${heading}</h1><p>${tr(lesson.goal)}</p>
    ${review ? `<a href="#lesson${n}">${t('查看課文','查看课文')} →</a>` :
    `<div class="panel">${tr(lesson.tip)}${chart()}</div>
    <div class="contrast"><small>${t('粵普對照','粤普对照')}</small><div>${tr(lesson.compare)}</div></div>
    <h2>${t('詞卡','词卡')}</h2><p id="voice"></p>
    <div class="cards">${lesson.words.map(card).join('')}</div>
    <h2>${lesson.patterns?t('例句與句型','例句与句型'):'例句'}</h2>
    ${lesson.patterns?`<p>${t('試把橫線換成別的詞，再讀一次。','试把横线换成别的词，再读一次。')}</p>`:''}
    ${lesson.examples.map((item,i)=>(lesson.patterns?`<div class="pattern">${tr(lesson.patterns[i])}</div>`:'')+card(item,i+lesson.words.length)).join('')}
    <div class="panel"><button id="record">${t('錄音跟讀','录音跟读')}</button>
    <p>${t('只在本機回放。離開課文或更改設定後清除。','只在本机回放。离开课文或更改设置后清除。')}</p>
    <div id="mediaStatus" role="status"></div><audio controls hidden></audio></div>`}
    <h2>${t('隨堂練習','随堂练习')}</h2>
    ${lesson.quiz.map(([prompt,yes,no],i) => `<div class="panel question"><p>${i+1}. ${tr(prompt)}</p>
       ${((n+i)%2?[yes,no]:[no,yes]).map(option=>`<button>${tr(option)}</button>`).join('')}
       <div role="status"></div></div>`).join('')}
    <div class="contrast"><small>${t('本課小結','本课小结')}</small><div>${tr(lesson.end)}</div></div>
    <div id="result" role="status">${done.includes(id)?t('已完成，可再次複習。','已完成，可再次复习。'):t('答對兩題即可完成本課。','答对两题即可完成本课。')}</div>
    <div class="steps"><a href="${review?'#reviews':'#learn'}">${t('返回目錄','返回目录')}</a>
    <a class="go" href="${n===lessons.length?'#practice':link(n+1)}">${n===lessons.length?t('回到複習','回到复习'):t('下一課','下一课')} →</a></div></div>`
  root.querySelectorAll('.question').forEach((box,i) => {
    box.querySelectorAll('button').forEach(button => button.onclick = () => {
      const [,answer,,explanation] = lesson.quiz[i]
      const correct = button.textContent===tr(answer)
      box.querySelector('[role=status]').textContent = (correct?t('答對了！','答对了！'):t('再試一次。','再试一次。'))+tr(explanation)
      if (!correct) return
      button.className = 'correct'
      solved.add(i)
      box.querySelectorAll('button').forEach(b=>b.disabled=true)
      if (solved.size===lesson.quiz.length) {
        if (!done.includes(id)) done.push(id)
        save()
        root.querySelector('.course>small').textContent = number(n)+' · '+count()
        root.querySelector('#result').textContent = t('本課完成！','本课完成！')+' '+count()
      }
    })
    if (solved.has(i)) {
      const answer = tr(lesson.quiz[i][1])
      Array.from(box.querySelectorAll('button')).find(b=>b.textContent===answer).click()
    }
  })
  if (!review) return bindSpeech(root,settings,t,cards)
}
