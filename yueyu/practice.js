import {volumes,volumeTitle} from './volumes.js'
import {drills,modes,skills,topics,grammar,sounds,today,updateRecord,validatedRecords} from './drills.js'
import {lessons} from './course.js'
import {validIds} from './study.js'
import {bindSpeech} from './speech.js'

function shuffle(items){
  const out=items.slice()
  for(let i=out.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[out[i],out[j]]=[out[j],out[i]]
  }
  return out
}
const norm=s=>s.normalize('NFKC').replace(/[\s，。！？,.!?、]/gu,'')
const dateText=day=>new Date(day*86400000).toISOString().slice(0,10)
export function practice({notes,progress,save,settings,t,solved}){
  const root=document.querySelector('main')
  const $=selector=>root.querySelector(selector)
  const tr=x=>Array.isArray(x)?t(...x):x
  const button=(id,label)=>`<button id="${id}">${label}</button>`
  const fields=[
    ['volume',['卷','卷'],volumes.map((_,i)=>volumeTitle(i,t))],
    ['n',['課','课'],lessons.map((l,i)=>(i+1)+' · '+tr(l.title))],
    ['topic',['主題','主题'],topics],['grammar',['語法','语法'],grammar],['sound',['發音','发音'],sounds]
  ]
  let filters={},cleanup,queue,index,daily
  const records=()=>progress.records
  const due=d=>records()[d.id]?.due<=today()
  const wrong=d=>records()[d.id]?.wrong
  const badge=()=>Object.values(records()).filter(r=>r.hits).length
  function pool(){
    return drills.filter(d=>(!filters.wrong||wrong(d))&&fields.every(([k])=>
      !filters[k]||Number(filters[k])===(k==='volume'?Math.ceil(d.n/6):k==='n'?d.n:d[k]==null?-1:d[k]+1)))
  }
  function refresh(){
    const list=pool()
    const lyricDue=fields.some(([k])=>filters[k])?[]:notes.cards().filter(c=>c.due&&(!filters.wrong||c.line.review.wrong))
    $('#match').textContent=list.length+t(' 項練習',' 项练习')
    $('#types').innerHTML=modes.map((name,i)=>{
      const count=list.filter(d=>i===14?due(d):d.mode===i).length+(i===14?lyricDue.length:0)
      return `<button data-mode="${i}" ${!count&&i!==14?'disabled':''}><small>${i===14?'☀':String(i+1).padStart(2,'0')}</small>
        ${tr(name)} <b>${count}</b></button>`
    }).join('')
    root.querySelectorAll('[data-mode]').forEach(el=>el.onclick=()=>{
      const mode=Number(el.dataset.mode)
      daily=mode===14
      queue=daily?list.filter(due).sort((a,b)=>records()[a.id].due-records()[b.id].due):shuffle(list.filter(d=>d.mode===mode))
      if(daily)queue.unshift(...lyricDue)
      if(!queue.length&&daily) queue=list.filter(d=>d.mode===4||d.mode===8).slice(0,3)
      if(!queue.length){$('#match').textContent=t('沒有到期題，請放寬篩選。','没有到期题，请放宽筛选。');return}
      index=0
      show()
    })
  }
  function home(){
    cleanup?.()
    cleanup=null
    const stars=badge()
    const schedule=drills.filter(d=>records()[d.id]).sort((a,b)=>records()[a.id].due-records()[b.id].due)
    root.innerHTML=`<div class="practice"><small>${t('阿晴的練習簿','阿晴的练习簿')}</small>
      <h1>${t('今日練習','今日练习')}</h1>
      <div class="contrast"><strong>★ ${stars}</strong> · ${t('到期','到期')} ${drills.filter(due).length+notes.cards().filter(c=>c.due).length} · ${t('錯題','错题')} ${drills.filter(wrong).length}
      <div>${stars>=3?t('🍵 早茶貼紙','🍵 早茶贴纸'):t('答對三道不同題目可得貼紙','答对三道不同题目可得贴纸')}</div>
      ${stars>=5?`<div class="postcard">${t('嶺南明信片 · 得閒飲茶！','岭南明信片 · 得闲饮茶！')}<img src="./street.svg" alt=""></div>`:t('五顆星可得明信片','五颗星可得明信片')}
      </div>
      ${notes.cards().length?button('songCards',t('歌詞詞卡','歌词词卡')+' · '+notes.cards().length):''}
      <details class="panel"><summary>${t('學習記錄與複習日程','学习记录与复习日程')}</summary>
      ${skills.map((name,i)=>{
        const stats=drills.filter(d=>d.skill===i).map(d=>records()[d.id]).filter(Boolean)
        return `<div>${tr(name)} · ${t('答對','答对')} ${stats.reduce((s,r)=>s+r.hits,0)} / ${stats.reduce((s,r)=>s+r.tries,0)}</div>`
      }).join('')}
      <p>${t('發音只供錄音回聽，未評分。','发音只供录音回听，未评分。')}</p>
      <p>${t('答對後隔 1、3、7、14、30 天複習。答錯可即時重試，不扣星。沒有到期題時，先做暖身題。','答对后隔 1、3、7、14、30 天复习。答错可即时重试，不扣星。没有到期题时，先做热身题。')}</p>
      ${schedule.map(d=>`<p>${dateText(records()[d.id].due)} · ${d.n} · ${tr(modes[d.mode])} ${wrong(d)?t('待重試','待重试'):''}</p>`).join('')}</details>
      <div class="steps"><a href="#reviews">${t('按課複習','按课复习')} →</a><label><input type="checkbox" id="wrong" ${filters.wrong?'checked':''}>${t('只看錯題','只看错题')}</label></div>
      <details class="panel"><summary>${t('篩選題目','筛选题目')}</summary>
      ${fields.map(([key,name,options])=>`<label>${tr(name)}<select name="${key}"><option value="">全部</option>${options.map((v,i)=>
        `<option value="${i+1}" ${Number(filters[key])===i+1?'selected':''}>${tr(v)}</option>`).join('')}</select></label>`).join('')}</details>
      <div class="steps"><span id="match" role="status"></span>${button('clear',t('清除篩選','清除筛选'))}</div>
      <div id="types"></div>
      <details class="panel"><summary>${t('備份與重置','备份与重置')}</summary>
      <p>${t('只處理本機當前粵語課程及練習進度，不含錄音或帳戶資料。','只处理本机当前粤语课程及练习进度，不含录音或账户资料。')}</p>
      ${button('download',t('匯出進度','导出进度'))}${button('upload',t('匯入進度','导入进度'))}${button('reset',t('重置進度','重置进度'))}
      <input type="file" accept=".json" hidden><div role="status" id="fileStatus"></div></details></div>`
    if($('#songCards'))$('#songCards').onclick=()=>{
      queue=notes.cards()
      daily=false
      index=0
      show()
    }
    $('#wrong').onchange=e=>{filters.wrong=e.target.checked;refresh()}
    root.querySelectorAll('select').forEach(el=>el.onchange=()=>{filters[el.name]=el.value;refresh()})
    $('#clear').onclick=()=>{filters={};home()}
    $('#download').onclick=()=>{
      const a=document.createElement('a')
      a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'yueyu-1',progress})],{type:'application/json'}))
      a.download='粵語進度-'+dateText(today())+'.json'
      a.click()
      setTimeout(()=>URL.revokeObjectURL(a.href),5000)
    }
    function replace(value){
      if(!confirm(t('確定取代本機目前的粵語進度？請先匯出備份。','确定替换本机目前的粤语进度？请先导出备份。'))) return
      Object.assign(progress,value)
      solved.clear()
      save()
      filters={}
      home()
    }
    $('#reset').onclick=()=>replace({seen:[],completed:[],records:{}})
    const file=$('input[type=file]')
    $('#upload').onclick=()=>file.click()
    file.onchange=async()=>{
      try{
        const data=file.files[0]
        if(!data||data.size>500000) throw Error()
        const {format,progress:p}=JSON.parse(await data.text())
        if(format!=='yueyu-1'||![p.completed,p.seen].every(Array.isArray)||!p.records||Array.isArray(p.records)||typeof p.records!=='object'||
           p.completed.some(id=>!validIds.includes(id))||p.seen.some(id=>id!=='sentence-tea')) throw Error()
        const records=validatedRecords(p.records)
        if(Object.keys(records).length!==Object.keys(p.records).length)throw Error()
        if(file.isConnected)replace({seen:[...new Set(p.seen)],completed:[...new Set(p.completed)],records})
      }catch{if(file.isConnected)$('#fileStatus').textContent=t('無法讀取這份備份。','无法读取这份备份。')}
      file.value=''
    }
    refresh()
  }
  function show(){
    cleanup?.()
    cleanup=null
    window.scrollTo(0,0)
    const d=queue[index]
    if(!d) return home()
    if(d.line){
      const row=d.line
      root.innerHTML=`<div class="course practice"><small>${index+1} / ${queue.length}</small>
        <h1>${t('歌詞詞卡','歌词词卡')}</h1>
        <div class="panel"><h2></h2>${button('reveal',t('查看詞義','查看词义'))}
        <div id="recall" hidden><p></p>${button('again',t('再溫習','再温习'))}${button('known',t('記得','记得'))}</div>
        <div id="feedback" role="status"></div></div>
        <div class="steps">${button('menu',t('返回練習','返回练习'))}<a href="#${d.id}">${t('回到原文','回到原文')}</a>${button('next',t('下一項','下一项'))}</div></div>`
      $('h2').textContent=t(row.word,row.wordSimple||row.word)
      $('#recall p').textContent=t(row.gloss,row.glossSimple||row.gloss)
      $('.steps a').onclick=()=>{
        notes.book(d.id).index=d.i
        notes.put(d.id)
      }
      $('#reveal').onclick=()=>{$('#recall').hidden=false;$('#reveal').hidden=true}
      for(const key of ['again','known'])$('#'+key).onclick=()=>{
        d.answer(key==='known')
        $('#again').disabled=$('#known').disabled=true
        $('#feedback').textContent=t('下次複習 ','下次复习 ')+dateText(row.review.due)
      }
      $('#menu').onclick=home
      $('#next').onclick=()=>{index++;show()}
      return
    }
    const listen=d.mode<2
    const record=d.mode===6
    let played=false,finished=false
    root.innerHTML=`<div class="course practice"><small>${daily?tr(modes[14])+' · ':''}${index+1} / ${queue.length} · ${tr(lessons[d.n-1].title)}</small>
      <h1>${tr(modes[d.mode])}</h1><div class="panel">
      <h2>${listen?t('先聽，再選答案。','先听，再选答案。'):tr(d.prompt)}</h2>
      ${d.voice?`<p id="voice"></p><button data-say="0">${t('聽示範','听示范')}</button>
        <div ${record?'':'hidden'}>${settings.spelling==='show'?d.voice[2]:''}<p>${t('只在本機回放，離開即清除，不評分。','只在本机回放，离开即清除，不评分。')}</p>
        ${button('record',t('開始錄音','开始录音'))}<audio controls hidden></audio></div><p role="status" id="mediaStatus"></p>`:''}
      <div id="answers"></div><div id="feedback" role="status"></div></div>
      <div class="steps">${button('menu',t('返回練習','返回练习'))}<button class="go" id="next">${t('跳過','跳过')}</button></div></div>`
    const answers=$('#answers'),feedback=$('#feedback')
    $('#menu').onclick=()=>{home();window.scrollTo(0,0)}
    $('#next').onclick=()=>{index++;show()}
    if(d.voice)cleanup=bindSpeech(root,settings,t,[d.voice],()=>{
      played=true
      answers.inert=false
      answers.querySelectorAll('button').forEach(b=>b.disabled=false)
    })
    if(record){ $('#next').textContent=t('下一句','下一句'); return }
    function mark(ok,unknown=false){
      if(finished||listen&&!played)return
      const note=tr(d.note)
      if(unknown){
        feedback.textContent=t('其他講法留待核對，不計分。參考：','其他讲法留待核对，不计分。参考：')+note
        return
      }
      const r=records()[d.id]=updateRecord(records()[d.id],ok)
      save()
      feedback.textContent=ok?t('答對了！','答对了！')+note+' · '+t('下次複習 ','下次复习 ')+dateText(r.due):
        t('再試一次。','再试一次。')+note
      if(ok){
        finished=true
        answers.querySelectorAll('button,input').forEach(b=>b.disabled=true)
        $('#next').textContent=index+1===queue.length?t('完成','完成'):t('下一題','下一题')
      }
    }
    if(d.parts){
      const parts=d.parts.map(tr)
      const join=d.mode===3?' ':''
      let order=shuffle(parts)
      if(order.join(join)===parts.join(join))order.push(order.shift())
      answers.innerHTML=`<p>${t('依次點選，再核對。','依次点选，再核对。')}</p><div id="line"></div><div id="tiles"></div>
        ${button('undo',t('重排','重排'))}${button('check',t('核對','核对'))}`
      const selected=[]
      $('#check').disabled=true
      for(const part of order){
        const tile=document.createElement('button')
        tile.textContent=part
        tile.onclick=()=>{
          tile.disabled=true
          selected.push(part)
          $('#line').textContent=selected.join(join)
          $('#check').disabled=selected.length!==parts.length
        }
        $('#tiles').append(tile)
      }
      $('#undo').onclick=()=>{
        selected.length=0
        $('#line').textContent=''
        $('#check').disabled=true
        root.querySelectorAll('#tiles button').forEach(el=>el.disabled=false)
      }
      $('#check').onclick=()=>mark(selected.join(join)===parts.join(join))
    }else if(d.accept){
      answers.innerHTML=`<form><input required maxlength="48" aria-label="粵語"><button>${t('核對','核对')}</button></form>`
      $('form').onsubmit=e=>{
        e.preventDefault()
        const value=norm($('input').value)
        if(!value)return
        const ok=d.accept.includes(value) || (d.id==='where' && /^你去[邊边](度|處|处|樹|树)?[呀啊呢]?$/.test(value))
        mark(ok,!ok&&!['佢','你','我','你哋','佢哋','我去食飯','我去食饭'].includes(value))
      }
    }else{
      for(const option of shuffle(d.options)){
        const b=document.createElement('button')
        b.textContent=tr(option)
        b.disabled=listen
        b.onclick=()=>{
          const ok=option===d.options[0]
          b.className=ok?'correct':'retry'
          mark(ok)
        }
        answers.append(b)
      }
    }
  }
  home()
  return ()=>cleanup?.()
}
